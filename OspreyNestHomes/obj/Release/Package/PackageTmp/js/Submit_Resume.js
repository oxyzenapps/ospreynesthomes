// Submit_Resume.js — drop-in replacement
(function (angular) {
    'use strict';

    // --- Workplace + local endpoints ---
    var base = 'https://www.grapevine.work/workplace';
    var endpoints = {
        saveUserResponse: base + '/SaveUserResponse',
        sendFileToFtp: base + '/SendFileToFTP',
        sendMsg: base + '/SendMessageNotification',
        sendEmailRemote: base + '/SendEmailListingJob',   // optional FYI
        sendEmailLocal: 'http://localhost:58980/workplace/SendResumeEmailFromOsprey'  
        //sendEmailLocal: 'http://localhost:58980/workplace/SendResumeEmailFromOsprey'          // your MVC action
    };

    // Wrap jQuery.ajax in a real Promise (so .then/.catch work on jQuery 1.12)
    function ajaxP(opts) {
        return new Promise(function (resolve, reject) {
            $.ajax(opts).done(resolve).fail(reject);
        });
    }

    function toast(msg) {
        if (window.M && M.toast) M.toast({ html: msg }, 1500);
        else alert(msg);
    }

    angular.module('Index')
        .controller('SubmitResumeCtrl', ['$scope', '$timeout', function ($scope, $timeout) {

            $scope.user = { name: '', email: '', mobile: '' };

            // --------- helpers ----------
            function getSelectedJob() {
                try { var raw = sessionStorage.getItem('selectedJob'); return raw ? JSON.parse(raw) : null; }
                catch (e) { return null; }
            }
            function detectJobTitle() {
                var sel = getSelectedJob();
                return (sel && (sel.ListingTitle || sel.designation || sel.title)) ||
                    ($('#job_title').val() || $('#SendJobButton').attr('data-jobtitle') || 'Job Application');
            }
            function getSelectedListingID() {
                var sel = getSelectedJob();
                return sel && (sel.ListingID || sel.id) ? (sel.ListingID || sel.id) : null;
            }
            function getListingByFeedChannelID() {
                var sel = getSelectedJob();
                return sel && (sel.ListingByFeedChannelID || sel.JobBrandbyFeedChannelID || sel.FeedChannelID) || null;
            }
            function getUserFeedChannelID() {
                var v = $('#user_FeedChannelID').val();
                return (v === undefined || v === null || v === '' ? 25 : v);
            }

            // --------- main submit ----------
            $scope.submitResume = function () {
                var fileEl = document.getElementById('fupload');
                var hasFile = fileEl && fileEl.files && fileEl.files.length > 0;

                if (!$scope.user.name || !$scope.user.email || !$scope.user.mobile || !hasFile) {
                    toast('Please fill out all fields and attach your resume.');
                    return;
                }

                var ListingID = getSelectedListingID() || $('#SendJobButton').attr('ListingID');
                if (!ListingID) {
                    toast('Unable to detect the job/listing.');
                    return;
                }

                var ResponseName = $scope.user.name;
                var ResponseEmail = $scope.user.email;
                var ResponseMobile = $scope.user.mobile;
                var ResponseByFeedChannelID = getUserFeedChannelID();

                // STEP 1: Save Apply on grapevine.work/workplace/SaveUserResponse
                ajaxP({
                    url: endpoints.saveUserResponse,
                    type: 'GET',
                    data: {
                        ListingID: ListingID,
                        ResponseByFeedChannelID: ResponseByFeedChannelID,
                        ResponsebyListingID: '0',
                        ResponseButtonID: '20',
                        ResponseStatusID: '1',
                        ResponseByResponseStatusID: '0',
                        Starred: '0',
                        LabelID: '1',
                        ResponseText: '',
                        ResponseName: ResponseName,
                        ResponseEmail: ResponseEmail,
                        ResponseMobile: ResponseMobile
                    },
                    crossDomain: true
                })
                    // STEP 2: Upload resume to grapevine (FTP endpoint)
                    .then(function (ResponseID) { return uploadResumeToGrapevine(ListingID, ResponseID); })
                    // STEP 3: Send local email with attachment via your HomeController
                    .then(function () {
                        return sendLocalEmailWithAttachment(
                            ResponseName, ResponseEmail, ResponseMobile, detectJobTitle()
                        );
                    })
                    // Success UI + optional notification
                    .then(function () {
                        toast('Applied.');
                        try { $('#jobapplication').modal('close'); } catch (_) { }

                        // best-effort in-app notification
                        var toChannel = $('#SendJobButton').attr('ListingByFeedChannelID') || getListingByFeedChannelID();
                        if (toChannel) {
                            ajaxP({
                                url: endpoints.sendMsg,
                                type: 'GET',
                                data: {
                                    User_FeedChannelID: getUserFeedChannelID(),
                                    FeedChannelID: toChannel,
                                    Message: 'You have received an application from ' + ResponseName + ' for the following Listing:',
                                    Type: 'Jobs',
                                    FeedID: '0',
                                    ParticipantTypeID: '',
                                    FeedChannel_Name: '',
                                    CustomListID: '0',
                                    NotificationImage: '',
                                    Title: ''
                                },
                                crossDomain: true
                            }).catch(function () { });
                        }

                        // reset form
                        $timeout(function () {
                            $scope.user = { name: '', email: '', mobile: '' };
                            if (fileEl) fileEl.value = '';
                        });
                    })
                    .catch(function (err) {
                        console.error('Submit flow failed:', err);
                        // try to bubble server JSON error (from SendResumeEmail) if present
                        try {
                            var msg = (err && err.responseText) ? JSON.parse(err.responseText).error : null;
                            toast(msg || 'We could not complete your application email. Your Apply was saved; please try again.');
                        } catch (e) {
                            toast('We could not complete your application email. Your Apply was saved; please try again.');
                        }
                    });
            };

            // --------- upload to grapevine FTP endpoint ----------
            function uploadResumeToGrapevine(ListingID, ResponseID) {
                return new Promise(function (resolve, reject) {
                    var fileEl = document.getElementById('fupload');
                    if (!fileEl || !fileEl.files || fileEl.files.length === 0) return resolve();

                    var fd = new FormData();
                    for (var i = 0; i < fileEl.files.length; i++) fd.append(fileEl.files[i].name, fileEl.files[i]);

                    ajaxP({
                        url: endpoints.sendFileToFtp + '?FolderPath=' + encodeURIComponent('Wallpaper/' + ListingID),
                        type: 'POST',
                        data: fd,
                        processData: false,
                        contentType: false,
                        crossDomain: true
                    })
                        .then(function (response) {
                            // If your page defines crm_update_feed_listing_ResponseDocuments, update it
                            try {
                                var res = (typeof response === 'string') ? JSON.parse(response) : response;
                                if (Array.isArray(res) && typeof window.crm_update_feed_listing_ResponseDocuments === 'function') {
                                    res.forEach(function (r) {
                                        var url = r.FileUrl || '';
                                        window.crm_update_feed_listing_ResponseDocuments(
                                            ListingID, ResponseID, 'Resumes',
                                            url.replace('https://cdn.grapevine.work/grapevine.work', '')
                                        );
                                    });
                                }
                            } catch (e) { /* ignore parse issues */ }
                            resolve();
                        })
                        .catch(reject);
                });
            }

            // --------- send local email with attachment (/Home/SendResumeEmail) ----------
            function sendLocalEmailWithAttachment(name, email, mobile, jobTitle) {
                return new Promise(function (resolve, reject) {
                    var fileEl = document.getElementById('fupload');
                    var fd = new FormData();
                    fd.append('name', name);
                    fd.append('email', email);
                    fd.append('mobile', mobile);
                    fd.append('jobPosition', jobTitle); // matches controller param

                    if (fileEl && fileEl.files && fileEl.files.length) {
                        fd.append('resume', fileEl.files[0], fileEl.files[0].name); // controller reads Request.Files["resume"]
                    }

                    ajaxP({
                        url: endpoints.sendEmailLocal,
                        type: 'POST',
                        data: fd,
                        processData: false,
                        contentType: false,
                        crossDomain: true
                    })
                        .then(function (res) {
                            try { res = (typeof res === 'string') ? JSON.parse(res) : res; } catch (_) { }
                            if (res && res.success) resolve(res);
                            else reject(res || { success: false, error: 'Unknown email error' });
                        })
                        .catch(reject);
                });
            }

        }]);

})(window.angular);
