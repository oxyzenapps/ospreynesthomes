(function () {
    'use strict';

    // Reuse or create module
    var app;
    try { app = angular.module('BungalowsApp'); }
    catch (e) { app = angular.module('BungalowsApp', []); }

    // Safe HTML binder
    app.filter('trust', ['$sce', function ($sce) {
        return function (html) { return $sce.trustAsHtml(html || ''); };
    }]);

    // Safe URL binder for iframes
    app.filter('trustUrl', ['$sce', function ($sce) {
        return function (url) { return $sce.trustAsResourceUrl(url || ''); };
    }]);


    // Match Flats: strip visual pipes
    app.filter('stripPipes', function () {
        return function (val) {
            if (!val) return val;
            return String(val).replace(/\s*\|\s*/g, ' ');
        };
    });

    // Generic owl initializer for lists
    app.directive('owlCarousel', ['$timeout', function ($timeout) {
        return {
            restrict: 'A',
            link: function (scope, element, attrs) {
                function init(itemsCount) {
                    if ($(element).data('owl.carousel')) {
                        $(element).trigger('destroy.owl.carousel');
                        $(element).removeClass('owl-loaded');
                        $(element).find('.owl-stage-outer').children().unwrap();
                    }
                    $(element).owlCarousel({
                        items: 3,
                        margin: 16,
                        loop: false,   // loop when >1 slide
                        autoplay: true,
                        autoplayTimeout: 3000,
                        autoplayHoverPause: true,
                        dots: true,
                        nav: false,
                        smartSpeed: 600,
                        responsive: { 0: { items: 1 }, 600: { items: 2 }, 992: { items: 3 } }
                    });
                }

                // default watches ProjPhotos
                scope.$watchCollection('ProjPhotos', function (val) {
                    var len = (val && val.length) || 0;
                    if (!len) return;
                    $timeout(function () { init(len); }, 0);
                });

                // allow arbitrary source via attribute
                if (attrs.source) {
                    scope.$watchCollection(attrs.source, function (val) {
                        var len = (val && val.length) || 0;
                        if (!len) return;
                        $timeout(function () { init(len); }, 0);
                    });
                }
            }
        };
    }]);

    app.controller('BungalowSinglePageCtrl', ['$scope', '$http', '$timeout', function ($scope, $http, $timeout) {

        // ---------- STATE ----------
        $scope.loading = true;
        $scope.error = null;

        $scope.Proj = { _PropertyDetail1: [{}], _ProjectImg: [], _ProjectDoc: [] };
        $scope.bannerImages = [];
        $scope.ProjPhotos = [];
        $scope.ProjVedios = [];
        $scope.floorPlans2D = [];
        $scope.floorPlans3D = [];

        // Tabs
        $scope.fpAll = [];
        $scope.fpMaster = [];
        $scope.fp2BHK = [];
        $scope.fp3BHK = [];

        // Amenities target
        $scope.amenities = [];
        $scope.hasDynamicAmenities = false;

        // Contact bits
        $scope.derivedEmail = '';
        $scope.displayPhone = '919321634766';

        // Brochure URL for nav link
        $scope.brochureUrl = '';

        // Social links (dynamic)
        $scope.socialLinks = [];

        // FAQ
        $scope.QuesAndAnsList = [];
        $scope.openFaq = {};
        $scope.toggleFAQ = function (i) { $scope.openFaq[i] = !$scope.openFaq[i]; };

        // WhatsApp
        $scope.defaultWhatsAppPhone = '919321634766';
        $scope.whatsAppHref = 'https://api.whatsapp.com/send?phone=' + $scope.defaultWhatsAppPhone;

        function applyWhatsAppHref(href) {
            $scope.whatsAppHref = href;
            try {
                var el = document.getElementById('whatsappLink') || document.querySelector('.btn-whatsapp');
                if (el) el.setAttribute('href', href);
            } catch (_) { }
        }
        function setWhatsAppHrefFromPhone(raw) {
            var digits = (raw || '').toString().replace(/\D/g, '');
            if (digits.length === 11 && digits[0] === '0') digits = digits.slice(1);
            if (digits.length === 10) digits = '91' + digits;
            if (!digits) return;
            applyWhatsAppHref('https://api.whatsapp.com/send?phone=' + digits);
        }

        // ---------- HELPERS ----------
        var COOKIE_KEY_FCID = 'LeadFeedChannelID';
        var COOKIE_KEY_USER_TYPE = 'UserType';
        var COOKIE_DAYS = 365;

        function getParam(name) {
            var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(window.location.search);
            return m && decodeURIComponent(m[1].replace(/\+/g, ' '));
        }
        function getProjectIdFromPath() {
            var m = /\/landingpages\/[^\/]+\/(\d+)(?:\/|$)/i.exec(window.location.pathname || '');
            return m ? m[1] : null;
        }
        function initCarousels() {
            try {
                // Banner
                var $b = $('.banner-carousel');
                if ($b.length) {
                    if ($b.data('owl.carousel')) {
                        $b.trigger('destroy.owl.carousel');
                        $b.find('.owl-stage-outer').children().unwrap();
                    }
                    $b.owlCarousel({
                        items: 1,
                        loop: false,
                        autoplay: true,
                        autoplayTimeout: 4000,
                        dots: false,
                        nav: false,
                        smartSpeed: 600
                    });
                }
                // Photos
                var $p = $('.gallery-carousel');
                if ($p.length) {
                    if ($p.data('owl.carousel')) {
                        $p.trigger('destroy.owl.carousel');
                        $p.find('.owl-stage-outer').children().unwrap();
                    }
                    var pCount = $p.find('.item').length;
                    $p.owlCarousel({
                        items: 3,
                        margin: 16,
                        loop: false,
                        autoplay: true,
                        autoplayTimeout: 3000,
                        autoplayHoverPause: true,
                        dots: true,
                        nav: false,
                        smartSpeed: 600,
                        responsive: { 0: { items: 1 }, 600: { items: 2 }, 992: { items: 3 } }
                    });
                }
                // Photos
                var $p = $('.photos-carousel');
                if ($p.length) {
                    if ($p.data('owl.carousel')) {
                        $p.trigger('destroy.owl.carousel');
                        $p.find('.owl-stage-outer').children().unwrap();
                    }
                    var pCount = $p.find('.item').length;
                    $p.owlCarousel({
                        items: 3,
                        margin: 16,
                        loop: false,
                        autoplay: true,
                        autoplayTimeout: 3000,
                        autoplayHoverPause: true,
                        dots: true,
                        nav: false,
                        smartSpeed: 600,
                        responsive: { 0: { items: 1 }, 600: { items: 2 }, 992: { items: 3 } }
                    });
                }

                // Videos
                var $v = $('.video-carousel');
                if ($v.length) {
                    if ($v.data('owl.carousel')) {
                        $v.trigger('destroy.owl.carousel');
                        $v.find('.owl-stage-outer').children().unwrap();
                    }
                    var vCount = $v.find('.item').length;
                    $v.owlCarousel({
                        items: 3,
                        margin: 16,
                        loop: false,
                        autoplay: true,
                        autoplayTimeout: 3000,
                        autoplayHoverPause: true,
                        dots: true,
                        nav: false,
                        smartSpeed: 600,
                        lazyLoad: true,
                        onTranslate: function () { $v.find('video').each(function () { try { this.pause(); } catch (e) { } }); },
                        responsive: { 0: { items: 1 }, 600: { items: 2 }, 992: { items: 3 } }
                    });
                }

                // Documents
                var $d = $('.documents-carousel');
                if ($d.length) {
                    if ($d.data('owl.carousel')) {
                        $d.trigger('destroy.owl.carousel');
                        $d.find('.owl-stage-outer').children().unwrap();
                    }
                    var dCount = $d.find('.item').length;
                    $d.owlCarousel({
                        items: 5,
                        margin: 16,
                        loop: false,
                        autoplay: true,
                        autoplayTimeout: 3000,
                        autoplayHoverPause: true,
                        dots: true,
                        nav: false,
                        smartSpeed: 600,
                        responsive: { 0: { items: 1 }, 600: { items: 2 }, 992: { items: 5} }
                    });
                }

                // Floor-plan carousels
                $('.location-carousel').each(function () {
                    var $c = $(this);
                    if ($c.data('owl.carousel')) {
                        $c.trigger('destroy.owl.carousel');
                        $c.find('.owl-stage-outer').children().unwrap();
                    }
                    $c.owlCarousel({
                        items: 3,
                        margin: 16,
                        loop: false,
                        autoplay: true,
                        autoplayTimeout: 3000,
                        responsive: { 0: { items: 1 }, 600: { items: 2 }, 992: { items: 3 } }
                    });
                });

                // Smooth scroll hooks (in case theme script misses our new ids)
                $('.smooth-scroll').off('click._sm').on('click._sm', function (e) {
                    var target = $(this).data('scroll');
                    if (!target) return;
                    var $t = $('#' + target);
                    if ($t.length) {
                        e.preventDefault();
                        $('html, body').animate({ scrollTop: $t.offset().top - 80 }, 600);
                    }
                });

            } catch (e) { console.warn('Carousel init skipped:', e); }
        }
        function normalize(s) { return (s || '').toString().toLowerCase(); }
        function categorizeFloorPlans() {
            var all = ($scope.floorPlans2D || []).concat($scope.floorPlans3D || []);
            $scope.fpAll = all.slice();
            var isMaster = function (t) { t = normalize(t); return /\b(master|layout|site)\b/.test(t); };
            var is2 = function (t) { t = normalize(t); return /\b2\s*bhk\b/.test(t) || /\b2bhk\b/.test(t) || /\b2\s*bed/i.test(t); };
            var is3 = function (t) { t = normalize(t); return /\b3\s*bhk\b/.test(t) || /\b3bhk\b/.test(t) || /\b3\s*bed/i.test(t); };
            $scope.fpMaster = all.filter(function (x) { return isMaster(x.Title || x.Caption || ''); });
            $scope.fp2BHK = all.filter(function (x) { return is2(x.Title || x.Caption || ''); });
            $scope.fp3BHK = all.filter(function (x) { return is3(x.Title || x.Caption || ''); });
        }
        function setCookie(name, value, days) {
            var expires = '';
            if (days) {
                var d = new Date();
                d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
                expires = '; expires=' + d.toUTCString();
            }
            document.cookie = name + '=' + encodeURIComponent(value || '') + expires + '; path=/; SameSite=Lax';
        }
        function getCookie(name) {
            var nameEQ = name + '=';
            var ca = document.cookie.split(';');
            for (var i = 0; i < ca.length; i++) {
                var c = ca[i];
                while (c.charAt(0) === ' ') c = c.substring(1, c.length);
                if (c.indexOf(nameEQ) === 0) return decodeURIComponent(c.substring(nameEQ.length, c.length));
            }
            return null;
        }
        function emailOk(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v || ''); }
        function mobileOk(v) { return /^\d{10}$/.test(v || ''); }
        function pickCaseInsensitive(obj /*, keys... */) {
            if (!obj) return null;
            var want = Array.prototype.slice.call(arguments, 1).map(function (k) { return (k || '').toLowerCase(); });
            var keys = Object.keys(obj || {});
            for (var i = 0; i < keys.length; i++) {
                var k = keys[i], low = k.toLowerCase().replace(/[\s_]/g, '');
                for (var j = 0; j < want.length; j++) {
                    var w = want[j].toLowerCase().replace(/[\s_]/g, '');
                    if (low === w) return obj[k];
                }
            }
            return null;
        }
        function slugify(str) {
            return (str || 'Project').toString().trim().toLowerCase()
                .replace(/[\s_]+/g, '-').replace(/[^a-z0-9\-]/g, '').replace(/\-+/g, '-');
        }
        function deriveEmailFromWebsite(website) {
            if (!website) return '';
            var s = String(website).trim().replace(/^mailto:/i, '');
            var host = '';
            try { if (!/^https?:\/\//i.test(s)) s = 'http://' + s; host = new URL(s).hostname || ''; }
            catch (e) { host = s; }
            host = host.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split('/')[0].trim();
            return host ? ('sales@' + host) : '';
        }
        function makeDisplayPhone(raw) {
            var d = (raw || '').toString().replace(/\D/g, '');
            if (d.length === 11 && d[0] === '0') d = d.slice(1);
            if (d.length === 10) d = '91' + d;
            return d || '919321634766';
        }


        // Map Work

        $scope.location = {
            ready: false,
            title: '',
            locality: '',
            city: '',
            lat: null,
            lng: null,
            mapSrc: '',
            openInMapsUrl: ''
        };

        function buildMapsEmbedURL(opts) {
            // Key-less, stable pattern (no 'pb' param)
            if (isFinite(opts.lat) && isFinite(opts.lng)) {
                return 'https://maps.google.com/maps?hl=en&q=' +
                    encodeURIComponent(opts.lat + ',' + opts.lng) +
                    '&z=14&output=embed';
            }
            var q = (opts.query || '').trim();
            return 'https://maps.google.com/maps?hl=en&q=' +
                encodeURIComponent(q) + '&z=14&output=embed';
        }

        function buildOpenInMapsURL(opts) {
            if (isFinite(opts.lat) && isFinite(opts.lng)) {
                return 'https://www.google.com/maps/search/?api=1&query=' +
                    encodeURIComponent(opts.lat + ',' + opts.lng);
            }
            var q = (opts.query || '').trim();
            return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
        }

        function updateLocationFromProject(p0) {
            if (!p0) return;

            var lat = parseFloat(p0.Lattitude || p0.Latitude || p0.latitude || '');
            var lng = parseFloat(p0.Longitude || p0.longitude || '');
            var locality = p0.locality_name || p0.Locality || p0.locality || '';
            var city = p0.City_Name || p0.City || p0.city || '';
            var title = p0.Name || $scope.Proj.Name || 'Project';

            var query = '';
            if (!(isFinite(lat) && isFinite(lng))) {
                var parts = [title, locality, city].filter(Boolean);
                // also try full address fields if present
                var addr = p0.Address || p0.address || p0.Location || '';
                if (addr) parts.push(addr);
                query = parts.join(', ');
            }

            $scope.location.title = title;
            $scope.location.locality = locality;
            $scope.location.city = city;
            $scope.location.lat = isFinite(lat) ? lat : null;
            $scope.location.lng = isFinite(lng) ? lng : null;

            $scope.location.mapSrc = buildMapsEmbedURL({ lat: $scope.location.lat, lng: $scope.location.lng, query: query });
            $scope.location.openInMapsUrl = buildOpenInMapsURL({ lat: $scope.location.lat, lng: $scope.location.lng, query: query });

            $scope.location.ready = true;
        }


        //


        // ---------- GET PROJECT ----------
        var pid = getProjectIdFromPath() || getParam('Project_id') || getParam('ProjectID') || getParam('project_id');
        if (!pid) { $scope.loading = false; $scope.error = 'Missing Project_id in URL.'; return; }

        (function ensureDefaultUserType() {
            var ut = getCookie(COOKIE_KEY_USER_TYPE);
            if (!ut) setCookie(COOKIE_KEY_USER_TYPE, 'Home buyers', COOKIE_DAYS);
            $scope.userType = getCookie(COOKIE_KEY_USER_TYPE) || 'Home buyers';
        })();
        $scope.setUserType = function (type) { if (!type) return; $scope.userType = type; setCookie(COOKIE_KEY_USER_TYPE, type, COOKIE_DAYS); };

        // Phone for WhatsApp/Contact
        fetchProjectPhoneNumber(pid);

        // Load public project content
        $http.get('https://www.grapevine.work/workplace/SingleProjectPage?Project_id=' + pid)
            .then(function (res) {
                $scope.Proj = res.data || {};
                var imgs = Array.isArray($scope.Proj._ProjectImg) ? $scope.Proj._ProjectImg : [];

                // Banners / Photos / Floor plans
                //$scope.bannerImages = imgs.filter(function (it) { return String(it.KnowledgeBaseArticleClassID) === '17'; });
                //$scope.floorPlans2D = imgs.filter(function (it) { return String(it.KnowledgeBaseArticleClassID) === '15'; });
                //$scope.floorPlans3D = imgs.filter(function (it) { return String(it.KnowledgeBaseArticleClassID) === '16'; });
                $scope.bannerImages = imgs.filter(function (it) { return String(it.ContentID) === '89'; });
                $scope.floorPlans2D = imgs.filter(function (it) { return String(it.ContentID) === '109'; });
                $scope.floorPlans3D = imgs.filter(function (it) { return String(it.ContentID) === '110'; });
                //$scope.ProjPhotos = imgs.filter(function (it) {
                //    var id = String(it.KnowledgeBaseArticleClassID || '');
                //    return ['15', '16', '17'].indexOf(id) === -1;
                //});
                categorizeFloorPlans();

                // Derived email + phone
                var p0 = ($scope.Proj && $scope.Proj._PropertyDetail1 && $scope.Proj._PropertyDetail1[0]) || {};
                $scope.derivedEmail = deriveEmailFromWebsite(p0.Website || p0.website || '');
                $scope.displayPhone = makeDisplayPhone(p0.Contact_Phone || p0.Phone || $scope.displayPhone);
                updateLocationFromProject(p0);
                var projectPhone = p0.Contact_Phone || p0.Phone || '';
                if ($scope.whatsAppHref.indexOf($scope.defaultWhatsAppPhone) !== -1 && projectPhone) {
                    setWhatsAppHrefFromPhone(projectPhone);
                }

                // Amenities
                try {
                    var ft = (p0._Features_Type || []);
                    var st = (p0._Features_Subtype || []);
                    var typeIds = ft.filter(function (t) { return String(t.Features_catid) === '1'; })
                        .map(function (t) { return String(t.Feature_typeid); });
                    var list = [];
                    st.forEach(function (row) {
                        if (typeIds.indexOf(String(row.Feature_typeid)) !== -1) {
                            list.push({
                                name: row.name || row.subtypename || row.SubTypeName || 'Amenity',
                                icon_path: row.icon_path || row.Icon_Path || row.full_icon_path || ''
                            });
                        }
                    });
                    $scope.amenities = list;
                    $scope.hasDynamicAmenities = list && list.length > 0;
                } catch (e) { $scope.hasDynamicAmenities = false; }

                // Brochure
                try {
                    var docs = Array.isArray($scope.Proj._ProjectDoc) ? $scope.Proj._ProjectDoc : [];
                    var brochure = docs.find(function (d) {
                        var ct = (d.ContentType || d.contentType || d.Type || '').toString().toLowerCase().trim();
                        return ct === 'main brochure';
                    });
                    if (brochure) {
                        $scope.brochureUrl = brochure.Full_File_Path || brochure.FullFilePath || brochure.FilePath || '';
                    }
                } catch (e) { $scope.brochureUrl = ''; }

                // Social links
                (function fetchSocialLinks(feedChannelId) {
                    if (!feedChannelId) { $scope.socialLinks = []; return; }
                    $http.get('/Home/Show_Insert_SocialMediaContact', { params: { FeedChannelID: feedChannelId } })
                        .then(function (resp) {
                            var payload = resp && resp.data;
                            var list = [];

                            function pushRows(rows) {
                                if (!rows) return;
                                if (Array.isArray(rows)) rows.forEach(function (r) { if (r) list.push(r); });
                                else if (typeof rows === 'object') list.push(rows);
                            }

                            if (Array.isArray(payload)) {
                                pushRows(payload);
                            } else if (payload && payload.ActionResult && payload.ActionResult.result != null) {
                                var r = payload.ActionResult.result;
                                if (Array.isArray(r)) {
                                    r.forEach(function (item) {
                                        if (typeof item === 'string') { try { pushRows(JSON.parse(item)); } catch (_) { } }
                                        else { pushRows(item); }
                                    });
                                } else if (typeof r === 'string') { try { pushRows(JSON.parse(r)); } catch (_) { } }
                                else { pushRows(r); }
                            } else if (typeof payload === 'string') { try { pushRows(JSON.parse(payload)); } catch (_) { } }

                            $scope.socialLinks = (list || []).map(function (row) {
                                var url = row.contact_social_media_url || row.Contact_Social_Media_URL || '';
                                var icon = row.path || row.SocialMediaIconPath || '';
                                return { url: url, icon: icon };
                            }).filter(function (x) { return x.url && x.icon; });
                        })
                        .catch(function () { $scope.socialLinks = []; });
                })((p0 && (p0.FeedChannelID || p0.FeedchannelID)) || ($scope.Proj && $scope.Proj.FeedChannelID));

                // FAQs
                (function fetchFaqs(projectId) {
                    if (!projectId) { $scope.QuesAndAnsList = []; return; }
                    var url = 'https://www.grapevine.work/workplace/OH_Insert_Projects_QuesAns';
                    var params = { ActionType: 'Get', Project_ID: projectId, QuestionID: '0', Question: '', Answer: '', SortOrder: '0' };

                    function coerceRows(input) {
                        function tryParse(str) { try { return JSON.parse(str); } catch (_) { return null; } }
                        if (Array.isArray(input)) return input;
                        if (input && typeof input === 'object') return [input];
                        if (typeof input === 'string') {
                            var s = input.trim(), once = tryParse(s);
                            if (once !== null) {
                                if (Array.isArray(once)) return once;
                                if (once && typeof once === 'object') return [once];
                                if (typeof once === 'string') {
                                    var twice = tryParse(once);
                                    if (Array.isArray(twice)) return twice;
                                    if (twice && typeof twice === 'object') return [twice];
                                }
                            }
                            if (s[0] === '{' && s.indexOf('}{') > -1) {
                                var wrapped = '[' + s.replace(/}\s*{\s*/g, '},{') + ']';
                                var arr = tryParse(wrapped);
                                if (Array.isArray(arr)) return arr;
                            }
                            if (s[0] === '{' && s[s.length - 1] === '}') {
                                var obj = tryParse(s);
                                if (obj && typeof obj === 'object') return [obj];
                            }
                        }
                        return [];
                    }

                    $http.get(url, { params: params }).then(function (response) {
                        var data = response && response.data;
                        var raw = (data && data.ActionResult && data.ActionResult.result != null) ? data.ActionResult.result : data;
                        if (Array.isArray(raw) && raw.length === 1 && typeof raw[0] === 'string') raw = raw[0];
                        var rows = coerceRows(raw);

                        $scope.QuesAndAnsList = (rows || []).map(function (it) {
                            return { question: it.question || it.Question || '', answer: it.answer || it.Answer || '' };
                        }).filter(function (q) { return q.question; });
                    }).catch(function () { $scope.QuesAndAnsList = []; });
                })(p0.Project_id || pid);

                // Photos & Videos
                ProjectPagePhotos(p0.Project_id || pid);
                ProjectPageVedios(p0.Project_id || pid);

                $timeout(initCarousels, 0);
                $timeout(function () {
                    document.body.classList.remove('app-hide');   // <-- PUT IT HERE
                }, 0);
            })
            .catch(function (err) {
                console.error(err);
                $scope.error = 'Failed to load project. Please try again later.';
                document.body.classList.remove('app-hide');
            })
            .finally(function () { $scope.loading = false; });

        // ---------- CONTACT / LEAD ----------
        $scope.form = { name: '', email: '', mobile: '', message: '' };
        $scope.submit = { sending: false, success: null, message: '' };
        $scope.tried = false;

        (function tryPrefillFromCookie() {
            var leadId = getCookie(COOKIE_KEY_FCID);
            if (!leadId) return;
            $http.get('/Home/crm_feed_Get_FeedChannel_Details_Landing', { params: { EntityFeedChannelID: leadId } })
                .then(function (res) {
                    var a = res && res.data || [];
                    if (!a || !a.length) return;
                    var row = a[0] || {};
                    var name = row.name || row.fname || '';
                    var email = row.email || '';
                    var mobile = (row.mobile || '').replace(/\D/g, '').slice(-10);
                    if (name) $scope.form.name = name;
                    if (email) $scope.form.email = email;
                    if (mobile && mobile.length === 10) $scope.form.mobile = mobile;
                }).catch(function (e) { console.warn('Prefill failed', e); });
        })();

        $scope.sendMessage = function () {
            $scope.tried = true;
            $scope.submit.success = null; $scope.submit.message = '';

            var name = ($scope.form.name || '').trim();
            var email = ($scope.form.email || '').trim();
            var mobile = ($scope.form.mobile || '').trim();

            if (!name || !emailOk(email) || !mobileOk(mobile)) {
                $scope.submit.success = false;
                $scope.submit.message = 'Please enter a valid name, email and 10-digit phone.';
                return;
            }

            var p0 = ($scope.Proj && $scope.Proj._PropertyDetail1 && $scope.Proj._PropertyDetail1[0]) || {};
            var entityId =
                pickCaseInsensitive($scope.Proj, 'EntityFeedChannelID') ||
                pickCaseInsensitive(p0, 'EntityFeedChannelID') ||
                pickCaseInsensitive(p0, 'Entity_Feed_ChannelID') ||
                pickCaseInsensitive(p0, 'EntityFeedChannelId') || 0;

            var existingFCID = getCookie(COOKIE_KEY_FCID) || '';

            var params = {
                WebsiteID: 9,
                project_id: getProjectIdFromPath() || getParam('Project_id') || '',
                FirstName: name,
                LastName: '',
                Email: email,
                country_code: '+91',
                Mobile: mobile,
                Tagtypedata: 'ProjectId-' + (getProjectIdFromPath() || '') + '-' + slugify(p0.Name || $scope.Proj.Name),
                SalesChannelID: 2,
                AssociateFeedChannelID: 0,
                Source: 'Google Adwords',
                MediaID: 2,
                EntityFeedChannelID: entityId,
                AgencyFeedChannelID: '',
                AgencyContactFeedChanelID: '',
                Salutation: '',
                LeadFeedChannelID: existingFCID,
                Language: '',
                MessageText: ''
            };

            var qs = Object.keys(params).map(function (k) {
                return k + '=' + encodeURIComponent(params[k] == null ? '' : params[k]);
            }).join('&');
            var url = 'https://www.grapevine.work/OxyzenCRM/CreateLead?' + qs;

            $scope.submit.sending = true;

            $http.get(url, { withCredentials: false })
                .catch(function (err) { console.error('CreateLead error:', err); })
                .finally(function () {
                    $http.get('/Home/GetFeedChannelIdFromPhoneEmail', {
                        params: { countryCode: '+91', PhoneNumber: mobile, Email: email }
                    }).then(function (res) {
                        var d = res && res.data || {};
                        var fcid = d.FeedChannelID || d.FeedchannelID || d.EntityFeedChannelID || d.id || '';
                        if (fcid) setCookie(COOKIE_KEY_FCID, fcid, COOKIE_DAYS);
                        if (!getCookie(COOKIE_KEY_USER_TYPE)) setCookie(COOKIE_KEY_USER_TYPE, 'Home buyers', COOKIE_DAYS);
                    }).finally(function () {
                        $scope.submit.sending = false;
                        $scope.submit.success = true;
                        $scope.submit.message = 'Thank you! Your details have been submitted.';
                        $scope.tried = false;
                    });
                });
        };

        // ---------- PHONE LOOKUP ----------
        function fetchProjectPhoneNumber(projectId) {
            var params = {
                Action: 'Get Project Phone Number',
                AppAccountID: 0, AppID: 0, AppListingID: '',
                ADID: '', AppProjectID: projectId, AppProjectName: '',
                AppProjectCity: '', AppProjectLocality: '', AssociateEmailID: '',
                AssociatePhoneNo: '', AssociateName: '', ToDateTime: '', LeadPhoneNo: '',
                EntityFeedChannelID: 226890, PageFeedChannelID: 0, MessageToFeedChannelID: 0,
                CRMActivityChannelID: '', ListCampaignID: 0, ProjectID: projectId, AssociateFeedchannelID: 0
            };

            $http({ method: 'GET', url: '/Home/GetProjectPhoneNumber', params: params })
                .then(function (res) {
                    var d = res && res.data;

                    var cc = (d && (d.AppMediaAccountID || d.CountryCode)) ||
                        (Array.isArray(d) && d.length && (d[0].AppMediaAccountID || d[0].CountryCode)) || '';
                    var num = (d && (d.AppMediaADID || d.AppMediaADNo)) ||
                        (Array.isArray(d) && d.length && (d[0].AppMediaADID || d[0].AppMediaADNo)) || '';

                    var combined = (String(cc || '').replace(/\D/g, '') || '91') + String(num || '').replace(/\D/g, '');
                    var anyPhone =
                        (d && (d.phone || d.Phone || d.Contact_Phone || d.AssociatePhoneNo)) ||
                        (Array.isArray(d) && d.length && (d[0].phone || d[0].Phone || d[0].Contact_Phone || d[0].AssociatePhoneNo)) || '';

                    var chosen = combined.replace(/\D/g, '');
                    if (chosen.length < 12) chosen = String(anyPhone || '').replace(/\D/g, '');
                    if (chosen.length === 11 && chosen[0] === '0') chosen = chosen.slice(1);
                    if (chosen.length === 10) chosen = '91' + chosen;
                    if (!chosen) chosen = '919321634766';

                    $scope.displayPhone = chosen;
                    setWhatsAppHrefFromPhone(chosen);
                })
                .catch(function (err) {
                    console.warn('WA phone lookup failed', err);
                    $scope.displayPhone = '919321634766';
                });
        }

        // ----------------- PHOTOS & VIDEOS -----------------
        function ProjectPagePhotos(id) {
            $http.get("https://www.grapevine.work/workplace/PopupPartialProjPage?id=" + id).then(function (response) {
                $scope.ProjPhotos = response.data || [];
                $timeout(initCarousels, 0);
            }).catch(function () { $scope.ProjPhotos = []; });
        }

        function ProjectPageVedios(id) {
            var url = "https://www.grapevine.work/workplace/OH_get_Project_articles?ProjectID=" + id + "&KnowledgeBaseFileTypeGroupID=3";
            function tryParse(s) { try { return JSON.parse(s); } catch (_) { return null; } }

            $http.get(url).then(function (response) {
                var raw = response && response.data && response.data.ActionResult && response.data.ActionResult.result;
                var rows = [];

                if (Array.isArray(raw)) {
                    if (raw.length === 1 && typeof raw[0] === 'string') {
                        var once = tryParse(raw[0]);
                        if (Array.isArray(once)) rows = once;
                        else if (typeof once === 'string') {
                            var twice = tryParse(once);
                            rows = Array.isArray(twice) ? twice : (twice ? [twice] : []);
                        } else if (once) rows = [once];
                    } else { rows = raw; }
                } else if (typeof raw === 'string') {
                    var a = tryParse(raw);
                    if (Array.isArray(a)) rows = a;
                    else if (typeof a === 'string') {
                        var b = tryParse(a);
                        rows = Array.isArray(b) ? b : (b ? [b] : []);
                    } else if (a) rows = [a];
                } else if (raw && typeof raw === 'object') { rows = [raw]; }

                $scope.ProjVedios = (rows || []).map(function (v) {
                    return {
                        Full_File_Path: v.Full_File_Path || v.full_file_path || v.FullFilePath || v.File_Path || v.file_path || v.Path || '',
                        title: v.title || v.Title || '',
                        poster: v.poster || v.Poster || v.thumbnail || v.Thumbnail || v.thumb || v.Thumb || ''
                    };
                }).filter(function (v) { return !!v.Full_File_Path; });

                $timeout(initCarousels, 0);
            }).catch(function () { $scope.ProjVedios = []; });
        }

    }]);
})();
