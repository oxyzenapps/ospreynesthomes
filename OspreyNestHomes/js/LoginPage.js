var app = angular.module("Login", ['angular.filter']).config([
    '$compileProvider', '$httpProvider',
    function ($compileProvider, $httpProvider) {
        // Perf: trim Angular's debug DOM hooks (no effect on your code)
        if ($compileProvider.debugInfoEnabled) $compileProvider.debugInfoEnabled(false);

        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent):/);

        // Perf: batch multiple $http callbacks into a single digest tick
        $httpProvider.useApplyAsync(true);

        // Slightly larger in-flight queue coalescing window (optional)
        if ($httpProvider.defaults && $httpProvider.defaults.headers) {
            // no-op; placeholder to show we didn't alter defaults unexpectedly
        }
    }
]);

app.filter("trust", ['$sce', function ($sce) {
    return function (htmlCode) { return $sce.trustAsHtml(htmlCode); };
}]);

app.filter('unsafe', function ($sce) {
    return function (val) { return $sce.trustAsHtml(val); };
});

app.directive('compileHtml', function ($compile) {
    return {
        restrict: 'AE',
        link: function (scope, element, attr) {
            attr.$observe('ngBindHtml', function () {
                if (attr.ngBindHtml) { $compile(element[0].children)(scope); }
            });
        }
    };
});

/* ---------------- CONTROLLER ---------------- */
app.controller("LoginPage", function ($scope, $http, $timeout, $filter, $compile, $rootScope, $q, LoginFactory) {
    $scope.LoginData = { mobile_no: '', otp: '' };
    $scope.Profile = { full_name: '', dobDate: null, dobTime: null, gender: '', university: '', photosHint: '' };
    $scope.showRegistration = false;

    $scope.profileReady = false; 

    $scope.Profile = {
        full_name: '',
        dobDate: null,   // <-- bind this to the date input
        dobTime: '',     // <-- bind this to the time input
        gender: '',
        university: ''
    };
    $scope.Genders = [
        { value: 'Male', label: 'Male' },
        { value: 'Female', label: 'Female' },
        { value: 'Other', label: 'Other' }
    ];

    // ----- small helpers kept local (perf: no re-creations in hot paths) -----
    function pad2(n) { n = +n || 0; return (n < 10 ? '0' : '') + n; }
    function timeToDateObj(hh, mm, ss) {
        var d = new Date(1970, 0, 1);
        d.setHours(+hh || 0, +mm || 0, +ss || 0, 0);
        return d;
    }

    // Perf: precompile regexes used by parseDob (avoids recompilation on every call)
    var RE_DMY = /^(\d{1,2})-(\d{1,2})-(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?$/;
    var RE_YMD = /^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2})(?::(\d{2}))?)?$/;

    function parseDob(raw) {
        var out = { date: null, time: '', timeSeconds: '', timeDateObj: null };
        if (!raw) return out;
        var s = String(raw).trim(), m;
        m = s.match(RE_DMY);
        if (m) {
            out.date = new Date(+m[3], +m[2] - 1, +m[1]); // local midnight
            if (m[4] != null) {
                var hh = pad2(m[4]), mm = pad2(m[5]), ss = pad2(m[6] || 0);
                out.time = hh + ':' + mm;
                out.timeSeconds = hh + ':' + mm + ':' + ss;
                out.timeDateObj = timeToDateObj(hh, mm, ss);
            }
            return out;
        }
        m = s.match(RE_YMD);
        if (m) {
            out.date = new Date(+m[1], +m[2] - 1, +m[3]);
            if (m[4] != null) {
                var hh2 = pad2(m[4]), mm2 = pad2(m[5]), ss2 = pad2(m[6] || 0);
                out.time = hh2 + ':' + mm2;
                out.timeSeconds = hh2 + ':' + mm2 + ':' + ss2;
                out.timeDateObj = timeToDateObj(hh2, mm2, ss2);
            }
            return out;
        }
        var d2 = new Date(s);
        if (!isNaN(d2)) {
            out.date = new Date(d2.getFullYear(), d2.getMonth(), d2.getDate());
            var hh3 = pad2(d2.getHours()), mm3 = pad2(d2.getMinutes()), ss3 = pad2(d2.getSeconds());
            out.time = hh3 + ':' + mm3;
            out.timeSeconds = hh3 + ':' + mm3 + ':' + ss3;
            out.timeDateObj = timeToDateObj(hh3, mm3, ss3);
        }
        return out;
    }

    /* hard-limit phone to 10 digits (no digest loops) */
    $scope.limitPhone = function () {
        var s = ($scope.LoginData.mobile_no || '').toString().replace(/\D/g, '').slice(0, 10);
        if ($scope.LoginData.mobile_no !== s) { $scope.LoginData.mobile_no = s; }
    };

    // ---- NEW: photos state ----
    $scope.Photos = []; // {id, url, feedId?, objectId?, imageNo?}

    // helper: refresh from server
    $scope.refreshPhotos = function () {
        if (!$scope.ContactID || $scope._refreshingPhotos) return;
        $scope._refreshingPhotos = true;
        LoginFactory.getContactImages($scope.ContactID).then(function (res) {
            var rows = res && res.data ? res.data : [];
            // Perf: transform in a tight loop; avoid extra closures
            var out = new Array(rows.length);
            for (var i = 0; i < rows.length; i++) {
                var r = rows[i];
                out[i] = {
                    id: r.ObjectID || r.FeedID || ('p' + i),
                    url: r.Banner || r.ImagePath || r.FullPath || r.Url || '',
                    feedId: r.FeedID,
                    objectId: r.ObjectID,
                    imageNo: r.ImageNo
                };
            }
            $scope.Photos = out;
        }).finally(function () {
            $scope._refreshingPhotos = false;
        });
    };

    // if ContactID arrives later, auto-load photos (guard to avoid repeated calls)
    var _lastContactIdForPhotos = null;
    $scope.$watch('ContactID', function (nv) {
        if (nv && nv !== _lastContactIdForPhotos) {
            _lastContactIdForPhotos = nv;
            $scope.refreshPhotos();
        }
    });

    /* -------- OTP boxes (lower grid only) -------- */
    $scope.otpDigits = ['', '', '', '', '', ''];

    // Perf: focus using rAF to avoid sync layout during digest
    function focusOtp(index) {
        $timeout(function () {
            window.requestAnimationFrame(function () {
                var boxes = document.querySelectorAll('.otp-box');
                if (boxes && boxes[index]) { boxes[index].focus(); boxes[index].select && boxes[index].select(); }
            });
        }, 0, false);
    }

    $scope.syncOtp = function () {
        // join is cheap; no extra digest since ng-model already bound
        $scope.LoginData.otp = ($scope.otpDigits.join('')).replace(/\D/g, '').slice(0, 6);
    };

    $scope.distributeFrom = function (startIndex, text) {
        var digits = (text || '').replace(/\D/g, '').slice(0, 6);
        for (var i = 0; i < digits.length && (startIndex + i) < 6; i++) {
            $scope.otpDigits[startIndex + i] = digits[i];
        }
        $scope.syncOtp();
    };

    $scope.onOtpChange = function (index) {
        var v = ($scope.otpDigits[index] || '').replace(/\D/g, '');
        if (v.length > 1) {
            $scope.distributeFrom(index, v);
            focusOtp(Math.min(index + v.length, 5));
            return;
        }
        $scope.otpDigits[index] = v;
        $scope.syncOtp();
        if (v) focusOtp(Math.min(index + 1, 5));
    };

    $scope.onOtpKeydown = function (index, $event) {
        var key = $event.key || $event.keyCode;
        if (key === 'Backspace' || key === 8) {
            if (!$scope.otpDigits[index]) focusOtp(Math.max(index - 1, 0));
            return;
        }
        if (typeof key === 'string' && key.length === 1 && !/[0-9]/.test(key)) {
            $event.preventDefault();
        }
    };

    $scope.onOtpPaste = function ($event, index) {
        var text = ($event.clipboardData || window.clipboardData).getData('text') || '';
        if (!text) return;
        $event.preventDefault();
        $scope.distributeFrom(index, text);
        focusOtp(Math.min(index + text.replace(/\D/g, '').length, 5));
    };

    /* When "continue" to get OTP is clicked, clear boxes & focus */
    $(document).on('click', '.get_otp_btn', function () {
        // Batch updates in one digest
        $scope.$applyAsync(function () {
            for (var i = 0; i < 6; i++) $scope.otpDigits[i] = '';
            $scope.LoginData.otp = '';
        });
        setTimeout(function () { focusOtp(0); }, 120);
    });

    /* -------- API: Send/Verify OTP -------- */
    // Perf: client-side guard to avoid wasteful API calls
    $scope.GetOtp = function () {
        var num = ($scope.LoginData.mobile_no || '').replace(/\D/g, '');
        if (num.length !== 10) {
            if (window.toast) toast('Enter a valid 10-digit number.', 'warn');
            return;
        }
        $http.get("/Home/SendOtp?MobileNo=" + num).then(function (response) {
            if (response.data.ActionResult && response.data.ActionResult.success) {
                toast('OTP sent successfully!', 'success');
            } else {
                toast('Failed to send OTP!', 'error');
            }
        });
    };

    $scope.VerifyOtp = function () {
        var num = ($scope.LoginData.mobile_no || '').replace(/\D/g, '');
        if (num.length !== 10) {
            toast('Enter a valid 10-digit number.', 'warn'); return;
        }
        if (!($scope.LoginData.otp || '').match(/^\d{6}$/)) {
            toast('Please enter the 6-digit OTP.', 'warn');
            focusOtp(0); return;
        }
        // Use POST as before; keep same payload
        $http.post('/Home/VerifyOtp', {
            MobileNo: num,
            otp: $scope.LoginData.otp
        }).then(function (res) {
            if (res.data && res.data.success) {
                toast('Login successful!', 'success');
                // Batch DOM toggles in rAF to avoid layout thrash
                window.requestAnimationFrame(function () {
                    $(".Welcome_page").show();
                    $(".login_section").hide();
                });
            } else {
                toast('Invalid OTP !!', 'error');
                for (var i = 0; i < 6; i++) $scope.otpDigits[i] = '';
                $scope.syncOtp();
                focusOtp(0);
            }
        }, function () { toast('Something went wrong. Please try again.', 'error'); });
    };

    $scope.onGotIt = function () {
        // show Registration section + hide welcome (batch DOM ops)
        $scope.profileReady = false;   // make sure loader shows
        $scope.loadingProfile = true;

        window.requestAnimationFrame(function () {
            $(".Welcome_page").hide();
            $(".login_details_section").show();
        });
        $scope.showRegistration = true;

        // lightweight loading flag
        $scope.loadingProfile = true;

        // Fire requests IN PARALLEL (already optimal)
        var pLogin = LoginFactory.getLoginUserDetail(); // basic info + ContactID
        var pDetail = LoginFactory.getUserDetail();     // detailed profile

        // When BOTH finish, do a SINGLE assignment so all fields appear together
        $q.all([pLogin, pDetail]).then(function (results) {
            var loginRes = results[0] && results[0].data || {};
            var detailRes = results[1] && results[1].data || {};

            // ---- ContactID ----
            var list = loginRes._ListLoginInfo || [];
            var cid =
                loginRes.ContactID ||
                (list.length && (list[0].ContactID || list[0].contact_id)) ||
                detailRes.ContactID || '';

            // ---- Name ----
            var nameFromLogin = list.length && list[0].name;
            var fullName = detailRes.full_name || nameFromLogin || '';

            // ---- DOB / Time ----
            var rawDob = detailRes.dob || detailRes.formatdob || detailRes.rawdob || detailRes.DOB || '';
            var parsed = parseDob(rawDob);

            // ---- Gender / University ----
            var gender = detailRes.gender || '';
            var university = detailRes.university || '';

            // Build the final object first, then assign ONCE
            var finalProfile = {
                full_name: fullName,
                dobDate: parsed.date || null,
                dobTime: parsed.timeDateObj || null,
                gender: gender,
                university: university
            };

            // SINGLE digest update — everything shows up together
            $scope.$evalAsync(function () {
                $scope.Profile = finalProfile;
                $scope.ContactID = cid;
            });

            // Photos fetch is already decoupled & guarded by watcher
        }).catch(function (err) {
            console.error('onGotIt error:', err);
            if (window.toast) toast('Could not load profile details. Please try again.', 'error');
        }).finally(function () {
            $scope.loadingProfile = false;
            $scope.profileReady = true;  // hide loader + render registration
        });
    };

    $scope.redirectToIndex = function () {
        $http.get('/Home/GetLoginUserDetail', { cache: true }).then(function (response) {
            const applicantId = response.data.ContactID;
            if (applicantId) {
                window.location.href = `/Home/Index?applicant_id=${applicantId}`;
            } else {
                toast('Applicant ID not found in session.', 'error');
            }
        }, function () {
            toast('Failed to retrieve applicant ID.', 'error');
        });
    };

    /* -------- Top developers (unchanged) -------- */
    //$scope.OH_Insert_Top_Developers = function (ActionType) {
    //    // cacheable since it's not highly dynamic
    //    $http.get("/Home/OH_Insert_Top_Developers?ActionType=" + encodeURIComponent(ActionType), { cache: true })
    //        .then(function (response) {
    //            if (response.data.ActionResult && response.data.ActionResult.success) {
    //                $scope.TopDevelopers = $.parseJSON(response.data.ActionResult.result[0]);
    //            }
    //        });
    //};
    //$scope.OH_Insert_Top_Developers("Get Top");
});

/* ---------------- FACTORY ---------------- */
app.factory('LoginFactory', function ($http) {
    return {
        // basic profile
        getLoginUserDetail: function () {
            return $http.get('/Home/GetLoginUserDetail', { cache: true });
        },
        getUserDetail: function () {
            return $http.get('/Home/GrapevineUser_Details', { cache: true });
        },
        // load existing featured images for a contact
        getContactImages: function (contactId) {
            return $http.get('/Home/crm_feed_Get_FeedChannel_Details', {
                params: { ContactID: contactId }
            });
        }
    };
});
