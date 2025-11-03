/* ===== cookies ===== */
function setCookie(name, value, days) {
    var d = new Date();
    d.setTime(d.getTime() + (days || 365) * 24 * 60 * 60 * 1000);
    var expires = "expires=" + d.toUTCString();
    document.cookie = name + "=" + encodeURIComponent(value) + ";" + expires + ";path=/;SameSite=Lax";
}
function getCookie(name) {
    var arr = ("; " + document.cookie).split("; " + name + "=");
    if (arr.length === 2) return decodeURIComponent(arr.pop().split(";").shift());
    return null;
}

/* ===== Angular ===== */
var app = angular.module("Index", ['angular.filter']).config([
    '$compileProvider',
    function ($compileProvider) {
        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent):/);
    }
]);

app.filter("trust", ['$sce', function ($sce) { return function (htmlCode) { return $sce.trustAsHtml(htmlCode); }; }]);
app.filter('unsafe', function ($sce) { return function (val) { return $sce.trustAsHtml(val); }; });
app.filter('trim', function () { return function (s) { return (s || '').toString().trim(); }; });

app.directive('compileHtml', function ($compile) {
    return { restrict: 'AE', link: function (s, e, a) { a.$observe('ngBindHtml', function () { if (a.ngBindHtml) { $compile(e[0].children)(s); } }); } };
});

/* ===== Small helpers ===== */
function pageSubtypeId() {
    if (window.ProjectSubTypeId && String(window.ProjectSubTypeId).trim()) return String(window.ProjectSubTypeId);
    var mode = (window.PageMode || '').toString().toLowerCase();
    switch (mode) {
        case 'condos': return '';
        case 'apartment': return '4';
        case 'plots': return '18';
        case 'bungalow': return '1';
        default: return null;
    }
}
function isSubtypePage() { return !!pageSubtypeId(); }

/* ===== AccessToken helpers ===== */
function setAccessTokenCookie(token) {
    if (!token) return;
    setCookie('AccessToken', token, 30);
    try { localStorage.setItem('AccessToken', token); } catch (e) { }
}
function getAccessTokenCookie() {
    return getCookie('AccessToken') || localStorage.getItem('AccessToken') || '';
}
window.AccessToken = { set: setAccessTokenCookie, get: getAccessTokenCookie };

function fetchAccessToken() {
    return new Promise(function (resolve) {
        try {
            angular.element(document.body).injector().get('$http')
                .get('/Home/GetAccessToken')
                .then(function (resp) {
                    var res = resp && resp.data;
                    var t = (res && res.token) ? res.token : '';
                    if (t) setAccessTokenCookie(t);
                    resolve(t);
                })
                .catch(function () { resolve(''); });
        } catch (e) { resolve(''); }
    });
}

/** Ensure we have a token (cookie/localStorage or server), then call cb(token). */
function withAccessToken(cb) {
    try {
        var t = getAccessTokenCookie();
        if (t) { cb(t); return; }
    } catch (e) { /* ignore */ }
    fetchAccessToken().then(cb);
}
/** Build RealState URL with SearchID + AccessToken */
function buildRealStateUrl(type, search_id, token) {
    var base = "https://www.grapevine.work/workplace/RealState?Redirected_from=Osprey"
        + "&Type=" + encodeURIComponent(type || "Projects")
        + "&SearchID=" + encodeURIComponent(search_id || "");
    if (token) base += "&AccessToken=" + encodeURIComponent(token);
    return base;
}

/* ===== Owl helpers ===== */
app.directive('owlCarousel2', ['$timeout', function ($timeout) {
    return {
        restrict: 'A', link: function (scope, element) {
            function initOwl() {
                var $el = $(element);
                if ($el.hasClass('owl-loaded')) { $el.trigger('destroy.owl.carousel'); $el.find('.owl-stage-outer').children().unwrap(); $el.removeClass('owl-center owl-loaded owl-text-select-on'); }
                $el.owlCarousel({
                    loop: true, autoplay: false, rewind: false, margin: 10, responsiveClass: true, autoHeight: true, autoplayTimeout: 8000, smartSpeed: 800, nav: true, dots: false,
                    responsive: { 0: { items: 1 }, 600: { items: 2 }, 1024: { items: 3 }, 1366: { items: 4 } }
                });
            }
            scope.$watch(function () { return element.children().length; }, function (n) { if (n > 0) { $timeout(initOwl, 0); } });
        }
    };
}]);

app.directive('owlCarousel', ['$timeout', function ($timeout) {
    return {
        restrict: 'A', link: function (scope, element) {
            function initOwl() {
                var $el = $(element);
                if ($el.hasClass('owl-loaded')) { $el.trigger('destroy.owl.carousel'); $el.find('.owl-stage-outer').children().unwrap(); $el.removeClass('owl-center owl-loaded owl-text-select-on'); }
                $el.owlCarousel({
                    loop: true, autoplay: false, rewind: false, margin: 0, responsiveClass: true, autoHeight: true, autoplayTimeout: 8000, smartSpeed: 800, nav: true, dots: false,
                    responsive: { 0: { items: 1 }, 600: { items: 1 }, 1024: { items: 1 }, 1366: { items: 1 } }
                });
            }
            scope.$watch(function () { return element.children().length; }, function (n) { if (n > 0) { $timeout(initOwl, 0); } });
        }
    };
}]);

/* ===== Bootstrap root data ===== */
app.run(function ($rootScope, $timeout) {
    $rootScope.cityData = [];
    $rootScope.searchText = '';

    var cookieCityId = getCookie('FilterCityID');
    var cookieCityName = getCookie('FilterCityName') || localStorage.getItem('FilterCityName');
    $rootScope.FilterCityID = cookieCityId || localStorage.getItem('FilterCityID') || '1262';
    if (cookieCityName) $rootScope.searchText = cookieCityName;

    $rootScope.showDropdown = false;

    $rootScope.selectCity = function (city) {
        if (!city) return;
        var cityName = city.district_name || city.city_name || city.name || '';
        var cid = city.city_id || city.CityID || city.district_id || city.District_ID || city.id || city.ID;

        $rootScope.searchText = cityName;
        $rootScope.FilterCityID = cid ? String(cid) : '0';
        $rootScope.showDropdown = false;

        setCookie('FilterCityID', $rootScope.FilterCityID, 365);
        setCookie('FilterCityName', cityName, 365);
        try { localStorage.setItem('FilterCityID', $rootScope.FilterCityID); localStorage.setItem('FilterCityName', cityName); } catch (e) { }

        var url = window.location.href.split('#')[0]; var sep = url.indexOf('?') === -1 ? '?' : '&';
        window.location.replace(url + sep + '_r=' + Date.now());
    };

    $rootScope.scheduleHide = function () { $timeout(function () { $rootScope.showDropdown = false; }, 150); };
    $rootScope.setUserType = function (type) { if (!type) return; setCookie('UserType', String(type), 365); };
});

/* ===== Controller ===== */
app.controller("IndexPage", function ($scope, $http, $timeout, $filter, $compile, $rootScope, IndexFactory) {
    $scope.MyFeedChannelID = null;

    var filterparameter = [], parameter1 = [], parameter2 = [];
    let refreshsuggested = 0, scdir = 0;

    $scope.FilterCityID = $rootScope.FilterCityID || getCookie('FilterCityID') || localStorage.getItem('FilterCityID') || "1262";

    /* --- City master --- */
    $scope.GetCityDropdownData = function () {
        $http.get("/Home/GetCityDropdownData").then(function (response) {
            var obj = $.parseJSON(response.data.ActionResult.result[0]);
            $rootScope.cityData = obj.table || [];
            if ((!$rootScope.searchText || !$rootScope.searchText.trim()) && $rootScope.FilterCityID && $rootScope.cityData.length) {
                var match = $rootScope.cityData.find(function (c) {
                    var id = c.city_id || c.CityID || c.district_id || c.District_ID || c.id || c.ID;
                    return String(id) === String($rootScope.FilterCityID);
                });
                if (match) {
                    var name = match.district_name || match.city_name || match.name || '';
                    $rootScope.searchText = name;
                    setCookie('FilterCityName', name, 365);
                    try { localStorage.setItem('FilterCityName', name); } catch (e) { }
                }
            }
        });
    };
    $scope.GetCityDropdownData();

    /* --- API wrappers kept as-is for home usage --- */
    $scope.OH_get_search_Developers_List = function (page_no, search_id, sort, listing_status_id, feed_channel_id, my_feed_channel_id) {
        return $http.get("/Home/OH_get_search_Developers_List?page_no=" + encodeURIComponent(page_no) +
            "&OldSearchID=" + encodeURIComponent(search_id || '0') +
            "&sort=" + encodeURIComponent(sort || '') +
            "&listing_status_id=" + encodeURIComponent(listing_status_id || '') +
            "&feed_channel_id=" + encodeURIComponent(feed_channel_id || '') +
            "&my_feed_channel_id=" + encodeURIComponent(my_feed_channel_id || ''))
            .then(function (response) {
                var r0 = response.data.ActionResult && response.data.ActionResult.result ? response.data.ActionResult.result[0] : null;
                var r1 = response.data.ActionResult && response.data.ActionResult.result ? response.data.ActionResult.result[1] : null;
                var r2 = response.data.ActionResult && response.data.ActionResult.result ? response.data.ActionResult.result[2] : null;
                var parsed0 = r0 ? $.parseJSON(r0) : {};
                $scope.TopDevelopers = parsed0.table || parsed0 || [];
                $scope.Dev_Search_ID = r1 ? $.parseJSON(r1) : null;
                $scope.Dev_PageNo = r2 ? $.parseJSON(r2) : 1;
                return $http.get("/Home/GetOxyzenUserEntityFeedChannelID");
            })
            .then(function (response) {
                $scope.MyFeedChannelID = response.data;
                if ($scope.MyFeedChannelID) setCookie('LeadFeedChannelID', $scope.MyFeedChannelID, 365);
                if (!getCookie('UserType')) setCookie('UserType', 'Home buyers', 365);
            })
            .catch(function (error) { console.error("Error while fetching developers:", error); });
    };

    $scope.OH_get_search_Channel_Partners_List = function (page_no, search_id, sort, listing_status_id, feed_channel_id, my_feed_channel_id) {
        return $http.get("/Home/OH_get_search_Channel_Partners_List?page_no=" + encodeURIComponent(page_no) +
            "&OldSearchID=" + encodeURIComponent(search_id || '0') +
            "&sort=" + encodeURIComponent(sort || '') +
            "&listing_status_id=" + encodeURIComponent(listing_status_id || '') +
            "&feed_channel_id=" + encodeURIComponent(feed_channel_id || '') +
            "&my_feed_channel_id=" + encodeURIComponent(my_feed_channel_id || ''))
            .then(function (response) {
                var r0 = response.data.ActionResult?.result?.[0], r1 = response.data.ActionResult?.result?.[1], r2 = response.data.ActionResult?.result?.[2];
                var parsed0 = r0 ? $.parseJSON(r0) : {};
                $scope.ChannelPartners = parsed0.table || parsed0 || [];
                $scope.CP_Search_ID = r1 ? $.parseJSON(r1) : null;
                $scope.CP_PageNo = r2 ? $.parseJSON(r2) : 1;
            })
            .catch(function (error) { console.error("Error while fetching channel partners:", error); });
    };

    $scope.OH_Insert_Project_Display_List = function (ActionType, DisplayType_ID, TargetID, ListingID, SearchIntentID, CityID, RegionID, LocalityID) {
        return $http.get("/Home/OH_Insert_Project_Display_List?ActionType=" + ActionType + "&CityID=" + CityID + "&DisplayType_ID=" + DisplayType_ID + "&TargetID=" + TargetID + "&ListingID=" + ListingID +
            "&SearchIntentID=" + SearchIntentID + "&RegionID=" + RegionID + "&LocalityID=" + LocalityID)
            .then(function (response) {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                if (ActionType == "Get") { $scope.TopDevelopers = obj.table; }
                else if (ActionType == "Get Display Types") { $scope.DisplayTypes = obj.table; }
                else if (ActionType == "Get Search Intents") { $scope.SearchIntentsList = obj.table; }
            })
            .catch(function (error) { console.error("Error while fetching data:", error); });
    };

    /* --- Trendings (common) --- */
    $scope.Trendings = function (pageno, sort, Mode, OldSearchID, Type) {
        var feedId = $scope.MyFeedChannelID;
        if (feedId === undefined || feedId === null || feedId === '') { feedId = 25; }

        $http.get("/Home/OH_get_search_project_List?pageno=" + pageno +
            "&sort=" + (sort || "") +
            "&Mode=" + (Mode || "") +
            "&OldSearchID=" + (OldSearchID || "") +
            "&MyFeedChannelID=" + feedId)
            .then(function (response) {
                refreshsuggested = 0;
                if (pageno == "1") {
                    var obj0 = response.data.ActionResult.result[0];
                    var obj1 = response.data.ActionResult.result[1];
                    var obj2 = response.data.ActionResult.result[2];
                    $scope.Trending_ProjAll = $.parseJSON(obj0);
                    $scope.Trending_Proj = $.parseJSON(obj0).table;
                    $scope.Trending_Proj.Search_ID = $.parseJSON(obj1);
                    $scope.Trending_Proj.pageno = $.parseJSON(obj2);
                    $scope.Filter_Search_ID = $scope.Trending_Proj.Search_ID;
                }
            });
    };

    function Pushfiltervalues(filterid, param1, param2) { filterparameter.push(filterid); parameter1.push(param1); parameter2.push(param2); }

    function Updatefiltervalues(filterparameter, parameter1, parameter2, SearchID, searchforid, From) {
        if (searchforid == "" || searchforid == "0" || searchforid == 0 || searchforid == undefined) { searchforid = 2; }
        var CityID = $scope.FilterCityID;
        var LocalityID = $scope.Main_LocalityID;
        var DistanceInKm = $(".DistanceFilter:checked").attr("value");
        if (!CityID) { CityID = "0"; }
        if (!LocalityID) { LocalityID = "0"; }
        if (!DistanceInKm) { DistanceInKm = "0"; }

        var postData = JSON.stringify({
            filterparameter: filterparameter, parameter1: parameter1, parameter2: parameter2, searchforid: searchforid, SearchID: SearchID,
            CityID: CityID, LocalityID: LocalityID, DistanceInKm: DistanceInKm
        });

        var searchId = null;
        $.ajax({
            type: "POST", url: "/Home/UpdateFilterparameter", data: postData,
            contentType: "application/json; charset=utf-8", dataType: "json", async: false,
            success: function (data) {
                searchId = data;
                if (From == "SearchID") { $scope.Search_Listing = $scope.Search_Listing || {}; $scope.Search_Listing.Search_ID = data; }
            },
            error: function () { searchId = null; }
        });
        return searchId;
    }

    /* --- Loaders for subtype pages --- */
    function loadSubtypeProjects() {
        filterparameter = []; parameter1 = []; parameter2 = [];
        Pushfiltervalues(61, "4", "");           // “Projects” group
        var subId = pageSubtypeId();             // '4' | '18' | '1'
        if (subId) Pushfiltervalues(14, subId, "");
        var trOldSearchId = Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");
        $scope.Trendings("1", "", "", trOldSearchId, "Featured");
    }

    /* --- City change --- */
    $scope.$on('CityChanged', function (evt, data) {
        $scope.FilterCityID = data.id;
        $scope.Trending_Proj = [];
        $scope.Trending_ProjAll = {};
        $scope.OngoingProjects = [];

        if (isSubtypePage()) { loadSubtypeProjects(); return; }

        // Home default chain
        filterparameter = []; parameter1 = []; parameter2 = [];
        Pushfiltervalues(61, "6", "");
        var devOldSearchId = Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");
        $scope.OH_get_search_Developers_List('1', devOldSearchId, '', '4', '0', '25').then(function () {
            filterparameter = []; parameter1 = []; parameter2 = [];
            Pushfiltervalues(61, "6", "");
            var cpOldSearchId = Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");
            $scope.OH_get_search_Channel_Partners_List('1', cpOldSearchId, '', '4', '0', '25');

            filterparameter = []; parameter1 = []; parameter2 = [];
            Pushfiltervalues(61, "4", "");
            var trOldSearchId = Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");
            $scope.Trendings("1", "", "", trOldSearchId, "Featured");

            $scope.OH_Insert_Project_Display_List("Get", 0, 0, 0, 0, $scope.FilterCityID, 0, 0);
        });
    });

    /* --- Initial load --- */
    $timeout(function () {
        if (isSubtypePage()) { loadSubtypeProjects(); return; }
        // Home chain
        filterparameter = []; parameter1 = []; parameter2 = [];
        Pushfiltervalues(61, "6", "");
        var devOldSearchId = Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");
        $scope.OH_get_search_Developers_List('1', devOldSearchId, '', '4', '0', '25').then(function () {
            filterparameter = []; parameter1 = []; parameter2 = [];
            Pushfiltervalues(61, "6", "");
            var cpOldSearchId = Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");
            $scope.OH_get_search_Channel_Partners_List('1', cpOldSearchId, '', '4', '0', '25');

            filterparameter = []; parameter1 = []; parameter2 = [];
            Pushfiltervalues(61, "4", "");
            var trOldSearchId = Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");
            $scope.Trendings("1", "", "", trOldSearchId, "Featured");
        });
    }, 0);

    /* --- Misc kept as-is --- */
    function Homes_Insert_Feed_Views(FeedID, FeedChannelID) {
        return new Promise(function (resolve) {
            try {
                var img = new Image(), done = false;
                img.onload = img.onerror = function () { if (done) return; done = true; resolve(); };
                img.src = "https://www.grapevine.work/workplace/crm_Insert_Feed_Views"
                    + "?FeedID=" + encodeURIComponent(FeedID)
                    + "&FeedChannelID=" + encodeURIComponent(FeedChannelID)
                    + "&_=" + Date.now();
                setTimeout(function () { if (!done) resolve(); }, 1500);
            } catch (e) { resolve(); }
        });
    }

    $scope.Insert_ProjectPropertyDocument = function (P_ID, Type, Mode) {
        if (!Mode) {
            $http.get("https://www.grapevine.work/workplace/Insert_ProjectPropertyDocument?Property_id=" + P_ID).then(function (response) {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                if (Type == "Buy") {
                    if ($(".NewAndForYouListings[value='ForYou']").prop("checked")) { var i = $scope.ForYouListing.findIndex(x => x.propertyid == obj[0].propertyid); $scope.ForYouListing[i].Images = obj; }
                    else if ($(".NewAndForYouListings[value='New']").prop("checked")) { var j = $scope.NewListingSearch.findIndex(x => x.propertyid == obj[0].propertyid); $scope.NewListingSearch[j].Images = obj; }
                    else { var k = $scope.Search_Listing.findIndex(x => x.propertyid == obj[0].propertyid); $scope.Search_Listing[k].Images = obj; }
                } else if (Type == "Rent") {
                    if ($(".NewAndForYouListings[value='ForYou']").prop("checked")) { var i2 = $scope.ForYouRent.findIndex(x => x.propertyid == obj[0].propertyid); $scope.ForYouRent[i2].Images = obj; }
                    else if ($(".NewAndForYouListings[value='New']").prop("checked")) { var j2 = $scope.NewListingRent.findIndex(x => x.propertyid == obj[0].propertyid); $scope.NewListingRent[j2].Images = obj; }
                    else { var k2 = $scope.RentFilterSearch.findIndex(x => x.propertyid == obj[0].propertyid); $scope.RentFilterSearch[k2].Images = obj; }
                } else if (Type == "AllBuy") {
                    var i3 = $scope.BuyListing.findIndex(x => x.propertyid == obj[0].propertyid); $scope.BuyListing[i3].Images = obj;
                } else {
                    var i4 = $scope.Similar_Listing.findIndex(x => x.propertyid == obj[0].propertyid); $scope.Similar_Listing[i4].Images = obj;
                }
            });
        } else if (Mode == "Projects") {
            $http.get("https://www.grapevine.work/workplace/PopupPartialProjPage?id=" + P_ID).then(function (response) {
                var obj = response.data;
                if (Type == "AllProj") { var i = $scope.Proj_Listing.findIndex(x => x.project_id == obj[0].ProjectID); $scope.Proj_Listing[i].Images = obj; }
                else { var j = $scope.FilterProjectSearch.findIndex(x => x.project_id == obj[0].ProjectID); $scope.FilterProjectSearch[j].Images = obj; }
            });
        }
    };

    //function SingleProjectPage(Project_id) {
    //    var iframe = document.getElementById("myIframe");
    //    iframe.src = "https://www.grapevine.work/Home/Projects?ProjectID=" + Project_id;
    //}    

    $scope.SingleProjectOpen = function (Project_id, $event) {
        if ($event && $event.preventDefault) { $event.preventDefault(); $event.stopPropagation(); }

        withAccessToken(function (token) {
            var url = '/Home/SingleProjectFrame'
                + '?ProjectID=' + encodeURIComponent(Project_id)
                + '&Redirected_from=' + encodeURIComponent('Osprey')
                + (token ? '&AccessToken=' + encodeURIComponent(token) : '');
            window.location.href = url;
        });
    };



    /* ================= NEW: See-all handlers (tokenized redirects) ================= */

    
    // 1) See all projects (from "Ongoing Projects" section)
    $scope.openTrendingSeeAll = function ($event) {
        if ($event && $event.stopPropagation) {
            $event.stopPropagation();
            $event.preventDefault();
        }

        // Build the filters for Projects (optionally include subtype)
        filterparameter = []; parameter1 = []; parameter2 = [];
        Pushfiltervalues(61, "4", ""); // Projects group
        var subId = pageSubtypeId();
        if (subId) { Pushfiltervalues(14, subId, ""); }

        var search_id = Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");

        withAccessToken(function (token) {
            // Use GV param names on your local route
            var url = '/Home/AllProjectFrame'
                + '?Redirected_from=' + encodeURIComponent('Osprey')
                + '&Type=' + encodeURIComponent('Projects')
                + '&SearchID=' + encodeURIComponent(search_id)
                + (token ? '&AccessToken=' + encodeURIComponent(token) : '');
            window.location.href = url;
        });
    };


    // 2) See all developers (button under developers carousel)
    $scope.seeAllDevelopers = function () {
        filterparameter = []; parameter1 = []; parameter2 = [];
        Pushfiltervalues(61, "6", ""); // developers context
        var search_id = Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");
        withAccessToken(function (token) {
            window.location.href = buildRealStateUrl("Developers", search_id, token);
        });
    };

    // 3) See all channel partners (button under partners carousel)
    $scope.seeAllChannelPartners = function () {
        filterparameter = []; parameter1 = []; parameter2 = [];
        Pushfiltervalues(61, "6", ""); // same base as CP list chain
        var search_id = Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");
        withAccessToken(function (token) {
            window.location.href = buildRealStateUrl("ChannelPartner", search_id, token);
        });
    };

    /* ================= NEW: Vertical click → filter → redirect ================= */
    // subtypeId mapping (as per your note): Condos = 0, Apartment = 4, Plots = 18, Bungalow/Villas = 1
    //$scope.openVerticalProjects = function (subtypeId, $event) {
    //    if ($event && $event.preventDefault) { $event.preventDefault(); $event.stopPropagation(); }
    //    filterparameter = []; parameter1 = []; parameter2 = [];
    //    Pushfiltervalues(61, "4", "");              // Projects group
    //    Pushfiltervalues(14, subtypeId, '');        // ProjectSubTypeID
    //    var search_id = Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");
    //    withAccessToken(function (token) {
    //        window.location.href = buildRealStateUrl("Projects", search_id, token);
    //    });
    //};

    $scope.openVerticalProjects = function (subtypeId, $event) {
        if ($event && $event.preventDefault) { $event.preventDefault(); $event.stopPropagation(); }

        // build search on your server first
        filterparameter = []; parameter1 = []; parameter2 = [];
        Pushfiltervalues(61, "4", "");       // Projects group
        Pushfiltervalues(14, subtypeId, ''); // ProjectSubTypeID
        var search_id = Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");

        withAccessToken(function (token) {
            // NOTE: we now pass the *Grapevine* param names to your local page
            var localUrl = '/Home/AllProjectFrame'
                + '?Redirected_from=' + encodeURIComponent('Osprey')
                + '&Type=' + encodeURIComponent('Projects')
                + '&SearchID=' + encodeURIComponent(search_id)
                + (token ? '&AccessToken=' + encodeURIComponent(token) : '');
            window.location.href = localUrl;
        });
    };



    /* ================= NEW: Developer/CP filter → redirect (tokenized) ================= */
    $scope.saveDeveloperFilter = function (developer) {
        var developerId = developer && (developer.id || developer.developer_id);
        filterparameter = []; parameter1 = []; parameter2 = [];
        Pushfiltervalues(31, developerId, '');
        var search_id = Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");
        withAccessToken(function (token) {
            window.location.href = buildRealStateUrl("Developers", search_id, token);
        });
    };

    $scope.saveChannelPartnerFilter = function (partner) {
        var partnerId = partner && (partner.id || partner.partner_id || partner.developer_id);
        filterparameter = []; parameter1 = []; parameter2 = [];
        Pushfiltervalues(32, partnerId, '');
        var search_id = Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "1");
        withAccessToken(function (token) {
            window.location.href = buildRealStateUrl("ChannelPartner", search_id, token);
        });
    };

});

/* ===== Factory (kept) ===== */
app.factory('IndexFactory', function ($http) {
    return { saveDeveloperFilter: function (filterData) { return $http.post('/Home/SaveDeveloperFilter', filterData); } };
});


