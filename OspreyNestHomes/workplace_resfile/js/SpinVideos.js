
var refreshnews = 0;
var globalChannel = "";
var ftpChannel = "";
var SpinChannel = "";
//var App = angular.module("SpinVideos", ['angular.filter']).config([
//    '$compileProvider',
//    function ($compileProvider) {
//        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent):/);

//    }
//]);

app.filter("trust", ['$sce', function ($sce) {
    return function (htmlCode) {
        return $sce.trustAsHtml(htmlCode);
    }
}]);
app.filter('unsafe', function ($sce) {
    return function (val) {
        return $sce.trustAsHtml(val);
    };
});

app.directive('compileHtml', function ($compile) {
    return {
        restrict: 'AE',
        link: function (scope, element, attr) {
            attr.$observe('ngBindHtml', function () {
                if (attr.ngBindHtml) {
                    $compile(element[0].children)(scope);
                }
            })
        }
    };
});
var pubnub = "";
var globalChannel = "";
var SpinChannel = "";
var ftpChannel = "";
app.controller("SpinVideosController", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    $scope.LogUserDetail = { ContactID: "", AgencyID: "", DevelperID: "", EntityFeedChannelID: "", LoginFeedChannelID: "" };
    //openFullscreen($("body")[0]);
    window.location.href = "intent://OpenFullScreenMode&do=true#Intent;scheme=http;";
    function LoginUserDetails() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetLoginUserDetail",
            data: {},
            async: false,
            success: function (response) {
                //ContactID: "APL-5"
                //EntityID: "IND-MUM-00002"
                //EntityTypeID: "2"
              
                $scope.LogUserDetail.ContactID = response.ContactID;
                $scope.LogUserDetail.EntityFeedChannelID = response.EntityFeedChannelID;
                $scope.LogUserDetail.LoginFeedChannelID = response.LoginFeedChannelID;
                $rootScope.CDN_PATH = response._ListLoginInfo[0].CDN_ROOT_PATH;
                $rootScope.ffmpegpath = response._ListLoginInfo[0].ffmpegpath;
                var CDN_PATH = $rootScope.CDN_PATH;
                //alert(CDN_PATH);
                if (response.EntityTypeID == "2") {
                    $scope.LogUserDetail.AgencyID = response.EntityID;
                }
                else if (response.EntityTypeID == "1") {
                    $scope.LogUserDetail.DevelperID = response.EntityID;
                }
                var AndroidDeviceTokens = response._ListLoginInfo[0].DeviceID;
                var AppleDeviceTokens = response._ListLoginInfo[0].AppleDeviceTokens;
                var Latitude = response._ListLoginInfo[0].Latitude;
                var Longitude = response._ListLoginInfo[0].Longitude;
                var obj = {
                    "App_Name": "Grapevine", "Key_Set_Name": "Grapevine", "Publish_Key": "Pub-1",
                    "Subscribe_Key": "Sub-1", "Secret_Key": "Secret-1", "UUID": $scope.LogUserDetail.LoginFeedChannelID,
                    "AndroidDeviceTokens": AndroidDeviceTokens, "AppleDeviceTokens": AppleDeviceTokens,
                    "Purpose": "General"
                    //, "Latitude": Latitude, "Longitude": Longitude
                };
                pubnub.connect(obj);
            }
        })
    }
   
   
    function initializepubnub() {
        //pubnub = new PubNub({
        //    publishKey: 'pub-c-08e3ac34-7c3e-46ea-be2e-ae7b94b2ac1d',
        //    subscribeKey: 'sub-c-d582c810-2da1-11ea-9e12-76e5f2bf83fc',
        //    uuid: $("#user_FeedChannelID").val(),
        //    //cipherKey: cipherKey,
        //    //ssl: true,
        //}); // Your PubNub keys here. Get them from https://dashboard.pubnub.com.
        pubnub = new grapevine_io();
        globalChannel = 'grapevine-channel';
        ftpChannel = "ftp." + $("#user_FeedChannelID").val();
        //SpinChannel = "SPIN-" + $("#user_FeedChannelID").val();
       // box = document.getElementById("box"), input = document.getElementById("TextMessage"), channel = 'grapevine';

        setTimeout(function run() {
            if (pubnub.isConnected) {
                ftpChannel = "ftp." + $("#user_FeedChannelID").val();
                //      SpinChannel = "SPIN-" + $("#user_FeedChannelID").val();
                pubnub.subscribe({
                    channels: [globalChannel, ftpChannel
                        //, SpinChannel
                    ],
                    withPresence: true
                });
                pubnub.addPushNotificationsOnChannels({
                    channels: [globalChannel],
                })
            }
            else {
                setTimeout(run, 100);
            }
        }, 100)

        pubnub.addListener({
            signal: function (s) {
                if (s.channel == ftpChannel) {
                    var perc = parseInt(s.message);
                    $(".FileProgressInPerc").css({ "width": perc + "%" });
                    $(".FileProgressInPerc_").html(perc + "%");
                    if (perc < 100) {
                    }
                    else {
                        $(".FileProgress[progresstype='Loading']").addClass("d-none");
                        $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                        $(".FileProgress[progresstype='Error']").addClass("d-none");
                        setTimeout(function () {
                            $("#filedownload_progress").modal("close");
                        }, 1000)
                    }
                }
            }
        })
    }
    initializepubnub();
    LoginUserDetails();
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }

    if (urlParam("From") == "RealState") {
        setTimeout(function () {
            $("[camera_access]").click();
        },2000)
    }
    $(document).on("change", ".cbSpinLanguage", function () {
        var Language = $(this).attr("Language");
        var LanguageID = $(this).attr("LanguageID");
        $scope.Selected_Spin_Language = Language;
        $scope.Selected_Spin_LanguageID = LanguageID;
        $(".Selected_Spin_Language").html(Language);
    });
    function GetAllSpin_Videos() {
        $("#shortvideos_splash").modal("open");
        //window.location.href = "intent://GetCurrentLocation&FeedID=0#Intent;scheme=http;";
        setTimeout(function () {
            //window.location.href = "intent://SetFullScreen&do=true#Intent;scheme=http;";
            $("#shortvideos_splash").modal("close");
            if (urlParam("Mode") == "Edit") {
                var feed_details = GetFeedDetail(urlParam("FeedID"));
                var fileURL = "";
                var PostSpinText=feed_details.FeedText;
                var _FeedObjectFilePath = feed_details._FeedObjectFilePath;
                $("#PostSpinText").val(PostSpinText);
                $("#shortvedioopost").modal("open");
                $.each(_FeedObjectFilePath, function (i) {
                    fileURL = "https://cdn.grapevine.work/grapevine.work" + _FeedObjectFilePath[i].OriginalFeedObjectFilePath;

                });
                $(".SpinPrivacy").attr("PrivacyID", feed_details.FeedVisibilityID);
                $(".ShareGroupPrivacyType").removeAttr("checked");
                $(".ShareGroupPrivacyType").prop("checked", false);
                $(".ShareGroupPrivacyType[value='" + feed_details.FeedVisibilityID + "']").prop("checked", true);

                $("#sample_spin_video").attr('src', fileURL);
                $("#sample_spin_video").get(0).muted = true
                $("#sample_spin_video").get(0).play();
                var LanguageID = feed_details.LanguageID;
                setTimeout(function run() {
                    if ($scope.SelectedLanguage != undefined && $scope.SelectedLanguage.length > 0) {
                        var LanguageObj = $filter('filter')($scope.SelectedLanguage, { languageid: LanguageID });

                        if (LanguageObj.length > 0) {
                            LanguageSetting = 2;
                          
                            $scope.Selected_Spin_LanguageID = LanguageObj[0].languageid;
                            $scope.Selected_Spin_Language = LanguageObj[0].description;
                        }
                    }
                    else {
                        setTimeout(run, 100);
                    }
                }, 100);
               
              

            }
            else {
                $("#shortvideos").modal("open");
            }
            
            var LatestFlag = $("#shortvideos").attr("LatestFlag");
            var PopularFlag = $("#shortvideos").attr("PopularFlag");
            var SuggestedFlag = $("#shortvideos").attr("SuggestedFlag");
            var Following = $("#shortvideos").attr("Following");

            if (urlParam("OpenFeed") == "Feed" && urlParam("FeedID")) {
                GetAllSpinVideos("0", "1", "0", "", urlParam("FeedID"), "Main", "", "", "50")
            }
            else {
                crm_get_Feed_media("50", LatestFlag, PopularFlag, SuggestedFlag, "0", "1", "0", Following, "106862", "0", "Append", "Main");
    //            crm_get_Feed_media(FeedObjectTypeID, LatestFlag, PopularFlag, SuggestedFlag, SuggestedFeedChannelID,
    //PageNo, SearchID, FollowingFlag, FeedByFeedChannelID, FeedByFeedChannelFlag, appendtype, type, FeedID, SearchString,
    //DonotIncludeFeed)
            }
            
            if (urlParam("OpenCreateForm")=="CreateForm") {
                OpenCameraPopup("shortvideocamera", "", "Spin", true);
            }
            

            NearByLocations();
            SpinSettings();
            //var LoginFeedChannelID = $("#user_FeedChannelID").val();
            //crm_insert_feed_media_user_settings("Get Settings", LoginFeedChannelID, "0", "0", "50");
            //LanguageSetting = 0;
            //setTimeout(function run() {
            //    if (LanguageSetting == 1) {
            //        $("#select_languages_mini").modal("open");
            //        $(".SaveNewsSettings").attr("SaveFor", "Spin");
            //    }
            //    else if (LanguageSetting == 0) {
            //        setTimeout(run, 1000);
            //    }
            //}, 1000);
            //GetAllHashTags("0", "", "100317", "1", "20", 0, 0, "", "50");

        }, 1000);
    }

    $scope.GetLoginInfo = function () {
        $.ajax({
            type: "GET",
            url: "/workplace/GetLoginInfo",
            data: {},
            async: false,
            success: function (response) {
                LoginInfo = 1;
                $scope.LoginInfo = response;
                
                $rootScope.CDN_PATH = $scope.LoginInfo.loginInfo[0].CDN_ROOT_PATH;
                $rootScope.ffmpegpath = $scope.LoginInfo.loginInfo[0].ffmpegpath;
                //var AndroidDeviceTokens = $scope.LoginInfo.loginInfo[0].AndroidDeviceTokens;
                var AndroidDeviceTokens = $scope.LoginInfo.loginInfo[0].DeviceID;
                var AppleDeviceTokens = $scope.LoginInfo.loginInfo[0].AppleDeviceTokens;
                var Latitude = $scope.LoginInfo.loginInfo[0].Latitude;
                var Longitude = $scope.LoginInfo.loginInfo[0].Longitude;
                var obj = {
                    "App_Name": "Grapevine", "Key_Set_Name": "Grapevine", "Publish_Key": "Pub-1",
                    "Subscribe_Key": "Sub-1", "Secret_Key": "Secret-1", "UUID": $scope.LoginInfo.loginInfo[0].FeedChannelID,
                    "AndroidDeviceTokens": AndroidDeviceTokens, "AppleDeviceTokens": AppleDeviceTokens,
                    "Purpose": "General"
                    //, "Latitude": Latitude, "Longitude": Longitude
                };
                pubnub.connect(obj);

            }
        });

    }

    $(document).on("click", ".SelectSharePostToEntities,.SelectSharePostToEntitiesFilter,.SelectShareToEntitiesFilter", function (e) {
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        var ParticipantName = $(this).attr("ParticipantName");
        var From = $(this).attr("From");
        var type = $(this).attr("type");
        var FeedID = $("#SharePost").attr("FeedID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        if (From == "Privacy") {
            $("a[href='#Destination']").html(ParticipantName);
            if (type != "filter") {
                $(".SelectSharePostToEntitiesFilter").attr("ParticipantTypeID", ParticipantTypeID);
                $(".SelectSharePostToEntitiesFilter").attr("ParticipantName", ParticipantName);
                $(".SelectSharePostToEntitiesFilter").attr("From", From);
            }
            if (ParticipantName.trim() == "Share on Grapevine") {
                var FeedChannelID = $("#user_FeedChannelID").val();
                $("#SharePost").attr("FeedChannelID", FeedChannelID);
            }
        }
        else if (From == "Dating") {
            var ListingID = $(this).attr("ListingID");
            $(".DatingMessageSend").attr("ListingID", ListingID)
        }
        else {
            if (type != "filter") {
                $(".SelectShareToEntitiesFilter").attr("ParticipantTypeID", ParticipantTypeID);
                $(".SelectShareToEntitiesFilter").attr("ParticipantName", ParticipantName);
                $(".SelectShareToEntitiesFilter").attr("From", From);
            }
            var FeedObjectType = $(".ShareFeed[FeedID='" + FeedID + "']").attr("FeedObjectType");
            if (FeedObjectType == "Video Clip") {
                $("#SharePostImg").addClass("hide-im");
                $("#SharePostvideo").removeClass("hide-im");
                $("#SharePostvideo").attr("src", $(".ShareFeed[FeedID='" + FeedID + "']").attr("ObjectTypeSrc"));
                $(".SharePostTitle").html($(".ShareFeed[FeedID='" + FeedID + "']").attr("FeedText"));
            }
            else if (FeedObjectType == "Picture") {
                $("#SharePostImg").removeClass("hide-im");
                $("#SharePostvideo").addClass("hide-im");
                $("#SharePostImg").attr("src", $(".ShareFeed[FeedID='" + FeedID + "']").attr("ObjectTypeSrc"));
                $(".SharePostTitle").html($(".ShareFeed[FeedID='" + FeedID + "']").attr("FeedText"));
            }
            else if (FeedObjectType == "Text") {
                $("#SharePostImg").addClass("hide-im");
                $("#SharePostvideo").addClass("hide-im");
                $(".SharePostTitle").html($(".ShareFeed[FeedID='" + FeedID + "']").attr("FeedText"));
            }
            else if (FeedObjectType == "JSON") {
                $("#SharePostImg").removeClass("hide-im");
                $("#SharePostvideo").addClass("hide-im");
                $("#SharePostImg").attr("src", $(".ShareFeed[FeedID='" + FeedID + "']").attr("ApplicationLogo"));
                $(".SharePostTitle").html("");
            }
            else {
                $(".SharePostTitle").html("");
            }
        }
        var FeedTypeID = "0";
        if (ParticipantTypeID == "0" && ParticipantName.trim() != "Message" && ParticipantName.trim() != "Share On Messages") {
            FeedTypeID = "1";
        }
        var SearchString = "";
        if (type == "filter") {
            SearchString = $(this).prev().val();
        }
        $("#sharepostwithother").attr("FeedTypeID", FeedTypeID);
        $("#sharepostwithother").attr("ParticipantTypeID", ParticipantTypeID);
        $("#sharepostwithother").attr("ParticipantName", ParticipantName);
        $("#sharepostwithother").attr("From", From);
        if (ParticipantName.trim() == "Share to Your Story") {
            var ShareText = $("#Share_Text").val();
            var NewFeedID = Insert_Crm_Feed_SharePost(FeedID, FeedChannelID, ShareText, "4", "", "0");
            crm_insert_feed_stories("Insert", FeedChannelID, NewFeedID, "72", "0");
            $("#sharepost").modal("close");
            $rootScope.crm_get_Feed_Stories("1", "1", "0", "0", "0", "40", 0, 0);
            M.toast({ html: "Story created..!!" }, 1000);
            setTimeout(function () {
                $("#toast-container").hide();
            }, 1000)
        }
        else {
            if (ParticipantName.trim() == "Share to a Page's Story") {
                $("#sharepostwithother").attr("ShareTo", "Story");
            }
            else {
                $("#sharepostwithother").attr("ShareTo", "Feed");
            }
            GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, "1", SearchString, "1", "20");
        }
        e.stopImmediatePropagation();
    });
    function GetAllSharePostToEntities(ParticipantTypeID, ShareToPostHeader, From, FeedTypeID, WhereOneCanPostOnly, SearchString, PageNo, PageSize) {
        $http.get("/workplace/GetSharePostToEntities?ParticipantTypeID=" + ParticipantTypeID + "&Type=" + From + "&FeedTypeID=" + FeedTypeID + "&WhereOneCanPostOnly=" + WhereOneCanPostOnly + "&SearchString=" + SearchString + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
            if (From == "Share") {
                $scope.ShareToEntity = response.data;
                $(".pageloader").removeClass("showloader");
                $(".sharepost_popup").attr("IsMessageFeed", FeedTypeID);
                if (ShareToPostHeader == "Share On Messages") {
                    FeedTypeID = "1";
                }
                $("#ShareToEntity").attr("FeedTypeID", FeedTypeID);
            }
            else {
                if (PageNo == "1") {
                    $scope.SharePostToEntities = response.data;
                }
                else {
                    $scope.SharePostToEntities._SuggestedFriends = $scope.SharePostToEntities._SuggestedFriends.concat(response.data._SuggestedFriends);
                }
                $("#TaggedShareToEntity").html("");
                $("#onfriendstimeline").modal("open");
                $(".pageloader").removeClass("showloader");
                $("#ShareToPostHeader").html(ShareToPostHeader);
                if (ShareToPostHeader == "Message") {
                    FeedTypeID = "1";
                }
                $("#ShareToPostHeader").attr("ParticipantTypeID", ParticipantTypeID);
                $("#ShareToPostHeader").attr("FeedTypeID", FeedTypeID);
                $("#ShareToPostHeader").attr("From", From);
                $("#ShareToPostHeader").attr("WhereOneCanPostOnly", WhereOneCanPostOnly);
            }
        });
    }

    $(document).on("click", ".SaveNewsSettings[SaveFor='Spin']", function () {
        var SettingType = $(this).attr("SettingType");
        var LanguageIDList = "";
        var LocalNewsCityIDList = "";
        var HomeLocationLocalityID = "";
        var PreferredNewsSources = "";
        var SaveFor = $(this).attr("SaveFor");
        if (SettingType == "Language") {
            $scope.LanguageName = "";
            $(this).parent().parent().find(".News_Languages:checked").each(function () {
                if (LanguageIDList == "") {
                    LanguageIDList = $(this).attr("languageid");
                    if (SaveFor == "Spin") {
                        $scope.Selected_Spin_LanguageID = $(this).attr("languageid");
                        $scope.Selected_Spin_Language = $(this).attr("language");
                    }

                }
                else {
                    LanguageIDList = LanguageIDList + "," + $(this).attr("languageid");
                }
                if ($scope.LanguageName == "") {
                    $scope.LanguageName = $(this).attr("language");
                }
                else {
                    $scope.LanguageName = $scope.LanguageName + ", " + $(this).attr("language");
                }
            });
        }
        else if (SettingType == "Cities") {
            $(".News_Cities:checked").each(function () {
                if (LocalNewsCityIDList == "") {
                    LocalNewsCityIDList = $(this).attr("CityID");
                }
                else {
                    LocalNewsCityIDList = LocalNewsCityIDList + "," + $(this).attr("CityID");
                }
            });
        }
        else if (SettingType == "Sources") {
            $(".News_Sources:checked").each(function () {
                if (PreferredNewsSources == "") {
                    PreferredNewsSources = $(this).attr("newssourcefeedchannelid");
                }
                else {
                    PreferredNewsSources = PreferredNewsSources + "," + $(this).attr("newssourcefeedchannelid");
                }
            });
        }

        var LoginFeedChannelID = $("#user_FeedChannelID").val();

        crm_insert_feed_media_user_settings("Update Settings", LoginFeedChannelID, LanguageIDList, "0", "50");


    });

    function SpinSettings() {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_insert_feed_media_user_settings("Get Settings", LoginFeedChannelID, "0", "0", "50");
        LanguageSetting = 0;
        setTimeout(function run() {
            if (LanguageSetting == 1) {
                $("#select_languages_mini").modal("open");
                $(".SaveNewsSettings").attr("SaveFor", "Spin");
            }
            else if (LanguageSetting == 0) {
                setTimeout(run, 1000);
            }
        }, 1000);
        var FeedObjectTypeID = "50";
        var parent = $("#latest_spin_trendingmedia").closest("#feedpostwithphoto");
        if (parent.length > 0) {
            FeedObjectTypeID = "6";
        }
        GetAllHashTags("0", "", "100317", "1", "20", 0, 0, "", FeedObjectTypeID);
    }
    //$(document).on("click", ".GetAllSpinVideos", function () {
    function crm_insert_feed_media_user_settings(ActionType, LoginFeedChannelID, LanguageIDList, HomeLocationLocalityID, FeedObjectTypeiD) {
        $http.get("/workplace/crm_insert_feed_media_user_settings?ActionType=" + ActionType + "&LoginFeedChannelID=" + LoginFeedChannelID + "&LanguageIDList=" + LanguageIDList + "&HomeLocationLocalityID=" + HomeLocationLocalityID + "&FeedObjectTypeiD=" + FeedObjectTypeiD).then(function mySuccess(response) {
            if (ActionType == "Get Settings") {
                $scope.SelectedLanguage = JSON.parse(response.data.ActionResult.result[0]).table1;

                var LanguageObj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });

                if (LanguageObj.length > 0) {
                    LanguageSetting = 2;
                    $scope.Selected_Spin_LanguageID = 4;
                    $scope.Selected_Spin_Language = "Hindi";
                    //var id = LanguageObj.findIndex(x=>x.description == "Hindi");
                    //if (id > -1) {
                    //    $scope.Selected_Spin_LanguageID = LanguageObj[id].languageid;
                    //    $scope.Selected_Spin_Language = LanguageObj[id].description;
                    //}
                    //else {
                    //    $scope.Selected_Spin_LanguageID = LanguageObj[0].languageid;
                    //    $scope.Selected_Spin_Language = LanguageObj[0].description;
                    //}
                }
                else {
                    LanguageSetting = 1;
                }
            }


        });
    }

    

    //});
    $("#seeallfeatured").scroll(function (e) {



        var windowheight = $(this).height();

        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $(this).scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $scope.All_Featured_HashTagsPage_SeeMore.PageID;
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                M.toast({ html: "Loading" }, 1000);
                setTimeout(function () {
                    $("#toast-container").remove();
                }, 1000)
                var FeedObjectTypeID = "50";
                var parent = $("#latest_spin_trendingmedia").closest("#feedpostwithphoto");
                if (parent.length > 0) {
                    FeedObjectTypeID = "6";
                }
                GetAllHashTags("0", "", "100317", PageNo, "20", 1, 0, "", FeedObjectTypeID, "SeeMore");
            }

        } else {

        }


    });
    $scope.Get_See_More_FeaturedHashTag = function () {
        var FeedObjectTypeID = "50";
        var parent = $("#latest_spin_trendingmedia").closest("#feedpostwithphoto");
        if (parent.length > 0) {
            FeedObjectTypeID = "6";
        }
        GetAllHashTags("0", "", "100317", "1", "20", 1, 0, "", FeedObjectTypeID, "SeeMore");
    }

    function GetAllHashTags(HashtagID, SearchString, HashTagforFeedChannelID, PageID, PageSize, OnlyFeaturedHashTags, ExcludeZeroCount, type, FeedObjectTypeID, SeeMore) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_HashTags?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&HashtagID=" + HashtagID + "&ExcludeZeroCount=" + ExcludeZeroCount + "&OnlyFeaturedHashTags=" + OnlyFeaturedHashTags + "&SearchString=" + SearchString + "&HashTagforFeedChannelID=" + HashTagforFeedChannelID + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            refreshsuggested = 0;

            if (OnlyFeaturedHashTags == 0) {
                if (type != "Category") {
                    if (HashTagforFeedChannelID == "0") {
                        if (PageID == "1") {
                            $scope.AllHashTags = response.data;
                        }
                        else {
                            $scope.AllHashTags = $scope.AllHashTags.concat(response.data);
                        }

                    }
                    else {
                        if (PageID == "1") {
                            $scope.AllHashTagsPage = response.data;
                            var ind = $scope.AllHashTagsPage.findIndex(x=>x.HashTag == "#awesome");
                            $scope.AllHashTagsPage[ind].status = 1;

                        }
                        else {
                            $scope.AllHashTagsPage = $scope.AllHashTagsPage.concat(response.data);

                        }
                        if ($scope.AllHashTagsPage != undefined && $scope.AllHashTagsPage.length > 0) {
                            $scope.AllHashTagsPage.TotalHashTag = $scope.AllHashTagsPage[$scope.AllHashTagsPage.length - 1].TotalHashTag;
                        }

                    }
                }
                else {
                    if (PageID == "1") {
                        if (PageSize == "5") {
                            $scope.AllHashTagsPageCategory = response.data;
                        }

                        $scope.AllHashTagsPageCategoryMore = response.data;

                    }
                    else {
                        $scope.AllHashTagsPageCategoryMore = $scope.AllHashTagsPageCategoryMore.concat(response.data);

                    }
                    $scope.AllHashTagsPageCategoryMore.PageID = PageID;

                }

            }
            else {
                if (PageID == "1" && SeeMore != "SeeMore") {
                    $scope.All_Featured_HashTagsPage = response.data;
                }
                else if (PageID == "1" && SeeMore == "SeeMore") {
                    $scope.All_Featured_HashTagsPage_SeeMore = $scope.All_Featured_HashTagsPage.concat(response.data);
                    $scope.All_Featured_HashTagsPage_SeeMore.PageID = PageID;
                }
                else if (PageID != "1" && SeeMore != "SeeMore") {
                    $scope.All_Featured_HashTagsPage = $scope.All_Featured_HashTagsPage.concat(response.data);
                }
                else if (PageID != "1" && SeeMore == "SeeMore") {
                    $scope.All_Featured_HashTagsPage_SeeMore = $scope.All_Featured_HashTagsPage_SeeMore.concat(response.data);
                    if (response.data.length > 0) {
                        $scope.All_Featured_HashTagsPage_SeeMore.PageID = PageID;
                    } else {
                        $scope.All_Featured_HashTagsPage_SeeMore.PageID = (PageID - 1);
                    }

                }

            }
            setTimeout(function () {
                $(".tabs").tabs();
                dom_pxvalue();

                $("#spinFeatureddetail").carousel({
                    fullWidth: true,
                    noWrap: true,
                    indicators: true,
                });

            }, 1000);

        });
    }
    function GetFeedDetail(FeedID) {
        var Result = "";

        var ContactID = $("#customer_applicant").val();
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=" + ContactID + "&EntityTypeID=&EntityID=&FeedChannelID=0&ContactID=&FeedBy=&PageNo=1&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=0&ObjectTypeID=0&Isposted=1&ExcludeContactID=&DateUpto=0",
            async: false,
            success: function (response) {
                if (response._AllFeeds.length > 0) {
                    Result = response._AllFeeds[0];
                }

            }
        })
        return Result;

    }
   

    $scope.Remove_HashTag = function () {
        var HashTagID = this.x.HashTagID;
        $(".cbSpinHashtag[HashTagID='" + HashTagID + "']").removeAttr("checked");
        $(".cbSpinHashtag[HashTagID='" + HashTagID + "']").prop("checked", false);
        for (var i = 0; i < $scope.AllHashTagsPage.length; i++) {
            if ($scope.AllHashTagsPage[i].HashTagID == HashTagID) {
                $scope.AllHashTagsPage[i].status = false;
            }
        }

    }
    $(document).on("click", "#filterActivityclear", function (e) {
        var participanttypeid = $(".GetAllGroups.selected").attr("participanttypeid");
        if (participanttypeid == "16" || participanttypeid == undefined) {
            participanttypeid = "0";
        }
        if ($("#grapevine_camera").hasClass("open")) {
            participanttypeid = "0";
        }
        get_SearchGrapevine($(".filterActivityParticipant").val(), "0", "1", participanttypeid, "0", "1", "1", "20");
        e.stopImmediatePropagation();
    });
    //$(document).on("click", ".getHashCategory", function () {
    //    GetAllHashTags("0", "", "100317", "1", "5", 0, 0, "Category", "50");
    //});
    //$scope.GetHashTagChecked = function (HashTagID) {
    //    return false;
    //}

    $scope.GetCreators = function (PageID, PageSize) {
        var SelectedLanguages = [];
        var obj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });
        for (var i = 0; i < obj.length; i++) {
            SelectedLanguages.push(obj[i].languageid);
        }
        SelectedLanguages = SelectedLanguages.join(',');
        var FeedObjectTypeID = "50";
        var parent = $("#latest_spin_trendingmedia").closest("#feedpostwithphoto");
        if (parent.length > 0) {
            FeedObjectTypeID = "6";
        }
        crm_get_feed_media_creators(FeedObjectTypeID, SelectedLanguages, PageID, PageSize);
        if (PageID == 1) {

            GetAllHashTags("0", "", "100317", "1", "20", 1, 0, "", FeedObjectTypeID);
            GetAllHashTags("0", "", "100317", "1", "40", 0, 0, "", FeedObjectTypeID);
            GetAllHashTags("0", "", "100317", "1", "5", 0, 0, "Category", FeedObjectTypeID);

        }
    }


    $("#Spin_AllHashTagCategories").scroll(function (e) {
        var windowheight = $("#Spin_AllHashTagCategories").height();

        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $("#Spin_AllHashTagCategories").scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {

            var PageNo = $scope.AllHashTagsPageCategoryMore.PageID;
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                $scope.Get_SpinHashTagCategories(PageNo, "20");
            }

        } else {

        }


    });

    $scope.Get_SpinHashTagCategories = function (PageNo, PageSize) {
        var FeedObjectTypeID = "50";
        var parent = $("#latest_spin_trendingmedia").closest("#feedpostwithphoto");
        if (parent.length > 0) {
            FeedObjectTypeID = "6";
        }
        GetAllHashTags("0", "", "100317", PageNo, PageSize, 0, 0, "Category", FeedObjectTypeID);
    }
    $scope.GETALL_SPINHASHTAGS = function () {
        var len = $scope.AllHashTagsPage.length;
        var PageID = parseInt($scope.AllHashTagsPage[len - 1].PageNo) + 1;
        var PageSize = 40;
        var FeedObjectTypeID = "50";
        var parent = $("#latest_spin_trendingmedia").closest("#feedpostwithphoto");
        if (parent.length > 0) {
            FeedObjectTypeID = "6";
        }
        GetAllHashTags("0", "", "100317", PageID, PageSize, 0, 0, "", FeedObjectTypeID);
    }


    function crm_get_feed_media_creators(FeedObjectTypeID, LanguageIDList, PageID, PageSize) {
        $http.get("/workplace/crm_get_feed_media_creators?FeedObjectTypeID=" + FeedObjectTypeID + "&LanguageIDList=" + LanguageIDList
            + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (PageID == "1" && PageSize == 3) {
                $scope.Spin_Creators = JSON.parse(response.data.ActionResult.result[0]).table;

            }
            else if (PageID == "1" && PageSize != 3) {
                $scope.Spin_Creators_More = JSON.parse(response.data.ActionResult.result[0]).table;
            }
            else {
                $scope.Spin_Creators_More = $scope.Spin_Creators_More.concat(JSON.parse(response.data.ActionResult.result[0]).table);
            }
            if (JSON.parse(response.data.ActionResult.result[0]).table.length > 0 && $scope.Spin_Creators_More != undefined) {
                $scope.Spin_Creators_More.PageNo = PageID;
            }

        });
    }

    $("#Spin_AllCreators").scroll(function (e) {
        var windowheight = $("#Spin_AllCreators").height();

        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $("#Spin_AllCreators").scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {

            var PageNo = $scope.Spin_Creators_More.PageNo;
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                $scope.GetCreators(PageNo, "20");
            }

        } else {

        }


    });

    var agent = window.navigator.userAgent.toLowerCase();
    var isWebView = agent.includes('wv');
    //Useragent detection from http://stackoverflow.com/questions/21741841/detecting-ios-android-operating-system
    function getMobileOperatingSystem() {
        var userAgent = navigator.userAgent || navigator.vendor || window.opera;
        if (/windows/i.test(userAgent)) {
            isWebView = false;
        }
        if (/linux/i.test(userAgent)) {
            isWebView = false;
        }
        if (/android webview/i.test(agent)) {
            isWebView = true;
        }
        if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
            isWebView = true;
        }
    }
    getMobileOperatingSystem();

    $(document).on("click", ".CloseShortVideos", function () {

        //closeFullscreen();
       // alert(isWebView)
        //if (isWebView) {
            window.location.href = "intent://OpenFullScreenMode&do=false#Intent;scheme=http;";
        //}
        
        var IsSinglePage = window.location.href.startsWith("http://localhost:58980/workplace/SpinVideos")
            || window.location.href.startsWith("https://www.grapevine.work/workplace/SpinVideos")
            || window.location.href.startsWith("https://grapevine.work/workplace/SpinVideos");
        if (IsSinglePage) {
            window.location.href = "/Grapevine/Index.html";
        }
        else {
            $("#shortvideos").modal("close");
            shortvideoclose($("#shortvideos"));
            $("#SpinVideos").html("");
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            pubnub.signal({
                        channel: 'grapevine-channel',
                        message: '#800.DISC.' + LoginFeedChannelID
            });
            if (isWebView) {
                window.location.href = "intent://SetFullScreen&do=false#Intent;scheme=http;";
            }
            
        }
        
        
    })


    $(document).on("click", ".cb_Tending_Spin_Videos", function () {

        var btntype = $(this).attr("btntype");
        var text = $(this).attr("text");
        var value = $(this).attr("value");
        var CurrentCountry = "0";
        var CurrentState = "0";
        var CurrentCity = "0";
        var CurrentLocality = "0";
        var TrendTypeID = "2";
        var TrendingParameterID = "50";
        var FeedObjectTypeID = "50";
        var id = "#shortvideos";
        var parent = $(this).closest("#feedpostwithphoto");
        if (parent.length > 0) {
            id = "#feedpostwithphoto";
            FeedObjectTypeID = "6";
        }
        $(id).attr("btntype", btntype);
        $(id).attr("value", value);
        $('a[href="#latest_spin_trendingmedia"]').html(text + " <i class='material-icons'>expand_more</i>");
        shortvideoclose($(id));
        if (btntype == "Latest") {

            GetAllSpinVideos("0", "1", "0", "", "0", "Main", "", FeedObjectTypeID);
        }
        else {
            if (btntype == "Country") {
                CurrentCountry = value;
            }
            else if (btntype == "State") {
                CurrentState = value;
            }
            else if (btntype == "City") {
                CurrentCity = value;
            }
            else if (btntype == "Locality") {
                CurrentLocality = value;
            }
            else if (btntype == "HashTagCategory") {
                TrendTypeID = "1";
                TrendingParameterID = $(this).attr("TrendingParameterID");
            }
            shortvideoclose($(id));

            var SelectedLanguages = [];
            var obj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });
            for (var i = 0; i < obj.length; i++) {
                SelectedLanguages.push(obj[i].languageid);
            }
            SelectedLanguages = SelectedLanguages.join(',');
            $(id).attr("SelectedLanguages", SelectedLanguages);
            $(id).attr("TrendTypeID", TrendTypeID);
            $(id).attr("TrendingParameterID", TrendingParameterID);
            crm_get_Feed_Trend_Spin_feeds(TrendTypeID, TrendingParameterID, "0", CurrentCountry, CurrentState, CurrentCity, CurrentLocality, "168", "1", "1", "0", FeedObjectTypeID, SelectedLanguages, "Append", "Main", "0");
            $("#latest_spin_trendingmedia").modal("close");
        }

    })

    $(document).on("change", ".GetTrendingSpinFeed", function () {
        $(".GetTrendingSpinFeed").prop("checked", false);
        $(".GetTrendingSpinFeed").removeAttr("checked");
        $(this).prop("checked", true);
        var LatestFlag = $(this).attr("LatestFlag");
        var PopularFlag = $(this).attr("PopularFlag");
        var SuggestedFlag = $(this).attr("SuggestedFlag");
        var Following = $(this).attr("Following");
        var FeedObjectTypeID = "50";
        var btnText = $(this).attr("btnText");
        

        var parent = $(this).closest("#feedpostwithphoto");
        var id = "#shortvideos";
        if (parent.length > 0) {
            id = "#feedpostwithphoto";
            FeedObjectTypeID = "6";
            btnText = btnText.replace("SPINs", "").trim();
        }
        $('a[href="#latest_spin_trendingmedia"]').html(btnText + " <i class='material-icons'>expand_more</i>");
        $(id).attr("LatestFlag", LatestFlag);
        $(id).attr("PopularFlag", PopularFlag);
        $(id).attr("SuggestedFlag", SuggestedFlag);
        $(id).attr("Following", Following);
        var SearchID = $(id).find(".shortvideo_videotimeline").last().attr("SearchID");
        var PageNo = $(id).find(".shortvideo_videotimeline").last().attr("PageNo");
        PageNo = parseInt(PageNo) + 1;
        if (LatestFlag == "1") {
            PageNo = "1";
            SearchID = "0";
        }
        shortvideoclose($(id));
   
        if (id == "#shortvideos") {
            $("#SpinVideos").html("");
        }
        else {
            $("#AllPhotos").html("");
        }
        

        crm_get_Feed_media(FeedObjectTypeID, LatestFlag, PopularFlag, SuggestedFlag, "0", "1", SearchID, Following, "0", "0", "Append", "Main");
        $("#latest_spin_trendingmedia").modal("close");
    });

    function GetFollowingGroupStatus(FeedChannelID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetFollowingGroupStatus",
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    function NearByLocations() {
        $http.get("/workplace/NearByLocations").then(function mySuccess(response) {
            $scope.UsersLocations = JSON.parse(response.data.ActionResult.result[0]).table1[0];
        })
    }

    function ChannelPartial() {
        $.ajax({
            type: "GET",
            url: "/Workplace/ChannelsPartial",
            success: function (response) {
                response = $compile(response)($scope);
                $("#ChannelsSection").append(response);
                basicModal($("#ChannelsSection").find(".modal"));

                //$("#ChannelsSection").find(".modal").each(function (i) {
                //    $(this).modal();

                //});
            }
        });
    }
    ChannelPartial();
    $(document).on("change", "#UploadSpinVideo", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        if (urlParam("From") == "RealState") {
            FeedChannelID = urlParam("FeedChannelID");
        }
        $("#UploadSpinVideo").attr("FeedChannelID", FeedChannelID);
        var UploadTo = $(this).attr("UploadTo");
        if (window.FormData !== undefined) {
            SearchGrapevineResult = 0;
            get_SearchGrapevine("", "0", "1", "0", "0", "1", "1", "20");

            var fileUpload = $("#UploadSpinVideo").get(0);

            var file_name = "";
            var FileSize = "";
            var files = fileUpload.files;
            var files_duration = [];
            var fileData = new FormData();
            for (var i = 0; i < files.length; i++) {
                var fileURL = URL.createObjectURL(files[i]);

                priviewmodal("UploadTrimmedVideo", fileURL);


                $("#grapevine_camera").attr("capture_data", fileURL);
                $("#previewscreen").attr("previewactionclass", "shortvideocamera recorded_camera");
                $("#previewscreen").attr("SelectFrom", "FileUploader");
                $("#previewscreen").attr("UploadTo", UploadTo);
                $(".previewscreen_video").attr('src', fileURL);
                $("#previewscreen").modal();
                $("#previewscreen").modal('open');
                $(".UploadTrimmedVideo").css({"z-index": "9"});
            }

        }
    });
    function GetFilename(url) {
        if (url) {
            var m = url.toString().match(/.*\/(.+?)\./);
            if (m && m.length > 1) {
                return m[1];
            }
        }
        return "";
    }

    $(document).on("click", ".SpinPrivacy", function () {
        var PrivacyID = $(this).attr("PrivacyID");
        $(".ShareGroupPrivacyType").removeAttr("checked");
        $(".ShareGroupPrivacyType").prop("checked", false);
        $(".ShareGroupPrivacyType[value='" + PrivacyID + "']").prop("checked", true);
    })

    $scope.GetFeedChannels = function () {
        //get_SearchGrapevine("", "0", "1", "0", "0", "1", "1", "20");
        $("#ManageResPonsecreate_grapvinelisting").modal("open");
        $(".GetTimeLineType").attr("SpinVideos", "SpinVideos");
        //$("#select_workteam_group").modal();
        //$("#select_workteam_group").modal("open");
    }

    $(document).on("click", "#PostSpinVideo", function () {
        var SelectFrom = $("#previewscreen").attr("SelectFrom");
        var UploadTo = $("#previewscreen").attr("UploadTo");
        var FeedChannelID = $("#UploadSpinVideo").attr("FeedChannelID");
        var fileUpload = $("#UploadSpinVideo").get(0);
        var FeedID = 0;
        var ObjectID = 0;
        if (urlParam("Mode") == "Edit") {
            FeedID = urlParam("FeedID");
        }
        else {
            FeedID = get_sequence_FeedID(1);
            ObjectID = get_sequence_FeedID(3);
        }


        if (FeedID == "0") {
            return false;
        }
        var files_duration = [];
        var fileData = new FormData();
        var FileSize;
        var file_name;
        if (SelectFrom == "FileUploader" && urlParam("Mode") != "Edit") {
            var files = fileUpload.files;
            for (var i = 0; i < files.length; i++) {
                var fileURL = URL.createObjectURL(files[i]);
                vid.src = fileURL;
                vid.ondurationchange = function () {
                    files_duration.push(this.duration);
                };
                file_name = files[i].name;
                fileData.append(files[i].name, files[i]);
                FileSize = files[i].size;
                FileSize = parseFloat(FileSize);
            }

        }
        else if (urlParam("Mode") != "Edit") {
            file_name = FeedID + "_" + Get_RandomNumber() + ".mp4";

            FileSize = VideoRecordingBlobFile.size;
            fileData = video_from_recording(VideoRecordingBlobFile, file_name);
        }

        if (urlParam("Mode") != "Edit") {
            if (FileSize > 100000) {
                $("#filedownload_progress").modal("open");
            }

            FileSize = formatBytes(FileSize, 2);
            if (file_name != undefined) {
                $(".FileProgressFileName").html(file_name);
            }

            if (FileSize != "NaN") {
                $(".FileProgressSize").html(FileSize);
            }

            $(".FileProgress[progresstype='Loading']").removeClass("d-none");
            $(".FileProgress[progresstype='Complete']").addClass("d-none");
            $(".FileProgress[progresstype='Error']").addClass("d-none");
        }

        var FormatText = $("#PostSpinText").val();

        var Language = "#" + $scope.Selected_Spin_Language;

        var HashTags = "";
        var AllHashTagsPage = $filter('filter')($scope.AllHashTagsPage, { status: true });
        for (var i = 0; i < AllHashTagsPage.length; i++) {
            if (HashTags == "") {
                HashTags = AllHashTagsPage[i].HashTag + " ";
            }
            else {
                HashTags = HashTags + AllHashTagsPage[i].HashTag + " ";
            }
        }

        FormatText = FormatText + " " + Language + " " + HashTags;
        if (($scope.ProfileDetail != undefined && $scope.ProfileDetail != "" && $scope.ProfileDetail != null) && ($scope.ProfileDetail.HashTags != undefined && $scope.ProfileDetail.HashTags != "" && $scope.ProfileDetail.HashTags != null)) {
            FormatText = FormatText + " " + $scope.ProfileDetail.HashTags;
        }
        var VisibilityExceptFriendList = "";
        var VisibilitySpecificFriendList = "";
        var CustomFriendListID = "";
        var VisibilityID = $(".SpinPrivacy").attr("PrivacyID");
        if (VisibilityID == "6") {
            $(".SpecificFriends:checked").each(function () {
                if (VisibilitySpecificFriendList == "") {
                    VisibilitySpecificFriendList = $(this).attr("contactid");
                }
                else {
                    VisibilitySpecificFriendList = VisibilitySpecificFriendList + "," + $(this).attr("contactid");
                }
            });
        }
        else if (VisibilityID == "5") {
            $(".FriendsExcept:checked").each(function () {
                if (VisibilityExceptFriendList == "") {
                    VisibilityExceptFriendList = $(this).attr("contactid");
                }
                else {
                    VisibilityExceptFriendList = VisibilityExceptFriendList + "," + $(this).attr("contactid");
                }
            });
        }
        else if (VisibilityID == "8") {
            $(".CustomList:checked").each(function () {
                if (CustomFriendListID == "") {
                    CustomFriendListID = $(this).attr("contactid");
                }
                else {
                    CustomFriendListID = CustomFriendListID + "," + $(this).attr("contactid");
                }
            });
        }
        if (VisibilityID == undefined) {
            VisibilityID = "3";
        }


        var LanguageID = $scope.Selected_Spin_LanguageID;
        if (LanguageID == "0" || LanguageID == null || LanguageID == undefined) {
            LanguageID = "4";
        }
        $("#UploadSpinVideo").val('');
        if (urlParam("Mode") == "Edit") {
            FeedID = urlParam("FeedID");
            crm_Insert_Feed_Post(FeedChannelID, "0", FormatText, "31", "1", VisibilityID, "1", "1",
                   "0", "", "", "", VisibilityExceptFriendList, VisibilitySpecificFriendList, "0", "Text", "0", "0", CustomFriendListID, FeedID, "1", LanguageID);
            window.location.href = "/workplace/SpinVideos";
            return false;
        }
        $.ajax({
            cache: false,
            type: "POST",
            url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
            data: fileData,
            processData: false,
            contentType: false,
            complete: function (response) {
                $("#PostSpinVideo").attr("disabled", false);
                response = JSON.parse(response.responseText);
                var url = response[0].FileUrl;
                var ImageFileLength = response[0].ImageFileLength;
                var IsPosted = "0";
                if (UploadTo == "Story") {
                    IsPosted = "1";
                }
                crm_Insert_Feed_Post(FeedChannelID, "0", FormatText, "31", "1", VisibilityID, "1", "1",
                    "0", "", "", "", VisibilityExceptFriendList, VisibilitySpecificFriendList, "0", "Text", "0", "0", CustomFriendListID, FeedID, IsPosted, LanguageID);
                if (UploadTo == "Story") {
                    crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
                }
                Crm_update_Feed_string(FeedID);
                $(".FileProgressInPerc").css({ "width": "100%" });
                $(".FileProgressInPerc_").html("100%");
                $(".FileProgress[progresstype='Loading']").addClass("d-none");
                $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                $(".FileProgress[progresstype='Error']").addClass("d-none");
                $(".pageloader").removeClass("showloader");

                if (url == "" || url == null || url == undefined) {
                    return false;
                }
                var videoPath = url.replace("https://cdn.grapevine.work/grapevine.work", "");
                videoPath = videoPath.split("/");
                var Filename = videoPath[videoPath.length - 1];
                Filename = Filename.split('.').slice(0, -1).join('.');

                videoPath = videoPath.join("\\");
                var audioPath = "";
                var FeedObjectAccessTypeID = "0";
                var AudioReference = "";
                if ($scope.SingleAudio != undefined && $scope.SingleAudio._FeedObjectFilePath.length > 0) {
                    audioPath = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == 'Audio Clip');
                    FeedObjectAccessTypeID = $scope.SingleAudio._FeedObjectFilePath[audioPath].FeedObjectAccessTypeiD;
                    audioPath = $scope.SingleAudio._FeedObjectFilePath[audioPath].FeedObjectFilePath.replace("https://cdn.grapevine.work/grapevine.work", "");
                    if ($scope.SingleAudio.FeedText.trim() != "") {
                        AudioReference = $scope.SingleAudio.FeedText.trim();
                    }
                    if (FeedObjectAccessTypeID == "1") {
                        audioPath = audioPath.replace("https://cdn.grapevine.work/grapevine.work", "");
                        audioPath = audioPath.split("/");
                        audioPath = audioPath.join("\\");
                    }
                }
                var OutPutVideopath = "/" + FeedID + "/SPIN-" + Filename + ".mp4";
                //var VideoHLSPath = "/" + FeedID + "/" + Filename + ".m3u8";
                var VideoHLSPath = "/" + FeedID + "/master.m3u8";
                var VideoMPDPath = "/" + FeedID + "/" + Filename + ".mpd";
                var VideoImagePath = "/" + FeedID + "/thumbnail.jpg"
                crm_insert_feed_object(FeedID, OutPutVideopath, ImageFileLength, "2", "50", files_duration[0]
                    , "1", "0", VideoImagePath, "", "0", VideoHLSPath, VideoMPDPath, ObjectID, AudioReference);
                OutPutVideopath = OutPutVideopath.split("/");
                OutPutVideopath = OutPutVideopath.join("\\");
                var VideoStartPoint = $(".FirstLoadInteractionDone").attr("croppreviewvideostartpoint");
                VideoStartPoint = parseInt(VideoStartPoint);
                var VideoDuration = $(".FirstLoadInteractionDone").attr("croppreviewvideosduration");
                VideoDuration = parseInt(VideoDuration);
                var minutes, seconds;
                if (VideoStartPoint > 60) {
                    minutes = Math.floor(VideoStartPoint / 60);
                    seconds = VideoStartPoint - minutes * 60;
                }
                else {
                    if (VideoStartPoint < 10) {
                        VideoStartPoint = "0" + VideoStartPoint;
                    }
                    VideoStartPoint = "00:00:" + VideoStartPoint;
                }

                if (minutes < 10) {
                    minutes = "0" + minutes;
                }
                if (seconds < 10) {
                    seconds = "0" + seconds;
                }
                if (minutes != undefined && seconds != undefined) {
                    VideoStartPoint = "00:" + minutes + ":" + seconds;
                }


                var AudioStartPoint = $("#getaudoduration").attr("rangestartpoint");
                if (AudioStartPoint == undefined || AudioStartPoint == "" || AudioStartPoint == null) {
                    AudioStartPoint = "0";
                }
                AudioStartPoint = parseInt(AudioStartPoint);
                var AudioDuration = 60;

                if (AudioStartPoint > 60) {
                    minutes = Math.floor(AudioStartPoint / 60);
                    seconds = AudioStartPoint - minutes * 60;
                }
                else {
                    if (AudioStartPoint < 10) {
                        AudioStartPoint = "0" + AudioStartPoint;
                    }
                    AudioStartPoint = "00:00:" + AudioStartPoint;
                }

                if (minutes < 10) {
                    minutes = "0" + minutes;
                }
                if (seconds < 10) {
                    seconds = "0" + seconds;
                }
                if (minutes != undefined && seconds != undefined) {
                    AudioStartPoint = "00:" + minutes + ":" + seconds;
                }

                if (VideoDuration < AudioDuration) {
                    AudioDuration = VideoDuration;
                }

                if (VideoDuration > AudioDuration) {
                    VideoDuration = AudioDuration;
                }


                var message = {
                    videopath: videoPath,
                    audiopath: audioPath,
                    videostarttime: VideoStartPoint,
                    audiostarttime: AudioStartPoint,
                    durationofvideo: VideoDuration,
                    durationofaudio: AudioDuration,
                    outputfilepath: OutPutVideopath,
                    FeedID: FeedID,
                    TaskTypeID: '1',
                    ObjectID: ObjectID,
                    FeedObjectAccessTypeID: FeedObjectAccessTypeID,
                    Message: "",
                    FileSize: "0.0",
                    AudioReference: AudioReference
                }
                var BacthFileName = "SPIN.bat";
                var ffmpeg_path = $rootScope.CDN_PATH + $rootScope.ffmpegpath;
                var BatchFileParametres = '"' + ffmpeg_path + '"' + ' ' + '"' + VideoStartPoint + '"' + ' ' + '"' + VideoDuration + '"' + ' ' + '"' + $rootScope.CDN_PATH + '\\grapevine.work\\' + FeedID + '"' + ' ' + '"' + Filename + '.mp4"' + ' ' + '"' + AudioStartPoint + '"' + ' ' + '"' + AudioDuration + '"' + ' ' + '"' + audioPath + '"' + ' ' + '"' + ObjectID + '"';
                crm_insert_feed_video_process_jobs(FeedID, ObjectID, BacthFileName, BatchFileParametres);
                $.ajax({
                    type: "GET",
                    url: "https://cdn.grapevine.work/BatchFileApplication/Home/ExecuteBatchFile",
                    data: { FeedID: FeedID, ObjectID: ObjectID },
                    async: false,
                    success: function (response) {
                        var result = response;
                    }
                });

                //if (UploadTo == "Story") {
                //    crm_get_Feed_Stories("1", "1", "0", "1", "0", "40");
                //}

                M.toast({ html: "Your video is under review and will be published in next 5-10  minutes.!!" }, 1000);
                setTimeout(function () {
                    $("#toast-container").remove();
                }, 1000)
                window.location.href = "intent://CheckInFlag=0&FeedID=" + FeedID + "#Intent;scheme=http;";
                $("#previewscreen").modal("close");
                $("#grapevine_camera").modal("close");
                $("#shortvedioopost").modal("close");
                FeedID = 0;
                ObjectID = 0;
            },
            error: function (data) {
                alert("Something Went Wrong...");
                $(".FileProgress[progresstype='Loading']").addClass("d-none");
                $(".FileProgress[progresstype='Complete']").addClass("d-none");
                $(".FileProgress[progresstype='Error']").removeClass("d-none");
            }
        });
    })
    $(document).on("click", "#CancelSpinVideo", function () {
        if (isWebView) {
            window.location.href = "intent://OpenFullScreenMode&do=false#Intent;scheme=http;";
        }
        if (urlParam("Mode") == "Edit") {

            window.location.href = "/Grapevine/Index.html";
        }
        else {
            $("#select_workteam_group").modal("close");
        }
        

    });
     var SearchGrapevineResult = 0;

    function get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, ExFeedChannelParticipantTypeID, WhereOneCanPostOnly, PageNo, PageSize) {
        if (PageNo == undefined) {
            PageNo = "1";
        }
        if (PageSize == undefined) {
            PageSize = "20";
        }
        $http.get("/workplace/Getcrm_feed_search_grapevine?SearchString=" + SearchString + "&Posts=" + Posts + "&FeedChannels=" + FeedChannels + "&ParticipantTypeID=" + ParticipantTypeID + "&ExFeedChannelParticipantTypeID=" + ExFeedChannelParticipantTypeID + "&WhereOneCanPostOnly=" + WhereOneCanPostOnly + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {

            setTimeout(function () {
                SearchGrapevineResult = 1;
            }, 1000);
            if (ParticipantTypeID == "1") {
                if (PageNo == "1") {
                    $scope.SearchFriends = response.data;
                    CountLoad = 0;
                }
                else {
                    if (response.data._Feed_Channel_List.length > 0) {
                        $scope.SearchFriends._Feed_Channel_List = $scope.SearchFriends._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                    }
                }
                $scope.SearchGrapevine = "";
                $(".pageloader").removeClass("showloader");
            }
            else {
                if (PageNo == "1") {
                    $scope.SearchGrapevine = response.data;
           
                    CountLoad = 0;
                }
                else {

                    if (response.data._Feed_Channel_List.length > 0) {
                        $scope.SearchGrapevine._Feed_Channel_List = $scope.SearchGrapevine._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                    }

                }
                $scope.SearchFriends = "";
                refreshsuggested = 0;
                setTimeout(function () {
                    if ($("#shortvideos").hasClass("open") || $("#UploadSpinVideo").attr("UploadTo") == "Story" || urlParam("Mode")=="Edit") {
                        //$(".SelectFeedChannelForActivity").attr("spin", "spin");
                        $(".Cancel").attr("spin", "spin");
                    }
                }, 1000);

                $(".pageloader").removeClass("showloader");
            }

        });

     } 
     var vid = document.createElement('video');

    $(document).on("click", ".grouppagelisting[SpinVideos='SpinVideos']", function () {
        var FeedChannelID = $(this).attr("feedchannel_id");
        
        $("#UploadSpinVideo").attr("FeedChannelID", FeedChannelID);
        if (urlParam("From") == "RealState") {
            FeedChannelID = urlParam("FeedChannelID");
            $("#UploadSpinVideo").attr("FeedChannelID", FeedChannelID);
        }
        $scope.Selected_Spin_Channel = $(this).attr("feedchanneltitle");
        $("#ManageResPonsecreate_grapvinelisting").modal("close");
        $("#ShowAllGroupandPages").modal("close");
    })
    
    function Crm_update_Feed_string(FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/Crm_update_Feed_string",
            data: { FeedID: FeedID },
            async: false,
            success: function (response) {

            }
        });
    }
    function formatBytes(bytes, decimals) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
    function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID, IsPosted, LanguageID) {
        return new Promise((resolve) => {
            var Link = FormatText;
            if (FeedObjectTypeID == "15") {
                FormatText = "";
            }
            $.ajax({
                type: "GET",
                url: "/workplace/crm_Insert_Feed_Post",
                data: {
                    FeedChannelID: FeedChannelID, WorkTeamID: WorkTeamID, FormatText: FormatText, FeedObjectTypeID: FeedObjectTypeID, FeedByID: FeedByID,
                    FeedVisibilityID: FeedVisibilityID, ApplicationFeedEventType_ID: ApplicationFeedEventType_ID,
                    Target_ID: Target_ID, BOTID: BOTID, FeedByContactid: FeedByContactid, MemberContactID: MemberContactID,
                    Type: Type, VisibilityExceptFriendList: VisibilityExceptFriendList,
                    VisibilitySpecificFriendList: VisibilitySpecificFriendList, IsMessageFeed: IsMessageFeed
                    , IsPosted: IsPosted, ActivityID: ActivityID, ListingID: ListingID, CustomFriendListID: CustomFriendListID, FeedID: FeedID, LanguageID: LanguageID
                },
                async: false,
                success: function (response) {
                    FeedID = response;
                    if (FeedObjectTypeID == "15") {
                        var website = "";
                        if (Link != null) {
                            var LinkURL = Link.split('/');
                            $.each(LinkURL, function (i) {
                                if (i <= 2) {
                                    if (website == "") {
                                        website = LinkURL[i] + "//";
                                    }
                                    else {
                                        website = website + LinkURL[i];
                                    }
                                }
                                else {
                                    return;
                                }
                            });
                            $.ajax({
                                type: "GET",
                                url: "/workplace/crm_feed_insert_LinkShare",
                                data: { LinkURL: Link, Blocked: "0", FeedID: FeedID, WebsiteName: website },
                                async: false,
                                success: function (response) {

                                }

                            })
                        }
                    }
                    if (Type == "Text") {
                        var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
                        if (CustomFriendListID != undefined) {
                            FeedChannelID = "0";
                        }
                        if (CustomFriendListID != undefined && CustomFriendListID != "0" && CustomFriendListID != "") {
                            GetAllMessages("0", "0", "1", "", CustomFriendListID, "0");

                        }

                    }



                }

            })
            resolve(FeedID);
        })


    }
    function video_from_recording(File, fname) {

        var formdata = new FormData();
        formdata.append(fname, File);
        return formdata;
    }
    function get_sequence_FeedID(SequenceID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/get_sequence_FeedID",
            async: false,
            data: { SequenceID: SequenceID },
            success: function (response) {

                result = response;
            }
        });
        return result;
    }
    function crm_insert_feed_video_process_jobs(FeedID, ObjectID, BacthFileName, BatchFileParametres) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_video_process_jobs",
            data: { FeedID: FeedID, ObjectID: ObjectID, BacthFileName: BacthFileName, BatchFileParametres: BatchFileParametres, ActionType: "Insert", BatchStatus: 0 },
            async: false,
            success: function (response) {

            }
        })
    }
    $scope.Selected_Spin_Channel = "SPIN";
    $(document).on("click", ".UploadTrimmedVideo", function () {
        $("#PostSpinVideo").attr("disabled", false);
        $("#grapevine_camera").modal("close");
        $("#shortvedioopost").modal();
        $("#shortvedioopost").modal("open");
        $(".SpinPrivacy").attr("PrivacyID", "3");
        $(".SpinPrivacy").html('<img src="https://cdn.grapevine.work/grapevine.work/FeedVisibilityLogo/pri_public.png" height="20" width="20" class="mr5px">Public');
        $(".ShareGroupPrivacyType").removeAttr("checked");
        $(".ShareGroupPrivacyType").prop("checked", false);
        $(".ShareGroupPrivacyType[value='3']").prop("checked", true);
        var SelectFrom = $("#previewscreen").attr("SelectFrom");
        var fileUpload = $("#UploadSpinVideo").get(0);
        $("#UploadSpinVideo").attr("FeedChannelID", "100317");
        if (urlParam("From") == "RealState") {
            FeedChannelID = urlParam("FeedChannelID");
            $("#UploadSpinVideo").attr("FeedChannelID", FeedChannelID);
        }
        
        $scope.Selected_Spin_Channel = "SPIN";
        //$(".cbSpinLanguage").prop("checked", false);
        //$(".cbSpinLanguage[language='English']").prop("checked", true);
       
        if (SelectFrom == "FileUploader") {
            var files = fileUpload.files;
            for (var i = 0; i < files.length; i++) {
                var fileURL = URL.createObjectURL(files[i]);
                $("#sample_spin_video").attr("src", fileURL);

            }

        }
        else {
            var fileURL = URL.createObjectURL(VideoRecordingBlobFile);
            $("#sample_spin_video").attr("src", fileURL);
        }

        return false;


    });



    $(document).on("click", ".GetAllAudioFeeds", function () {
        var Mode = $(this).attr("Mode");
        if (Mode == "Anthem") {
            $("#AddmusicMode").attr("Mode", "Anthem");
        }
        GetAllSpinVideosJson("0", "13", "", "0", "1", "");
    });

    $(document).on("click", ".GetAllSpinVideosJson", function () {
        var tagname = this.nodeName;
        if (tagname == "IMG") {
            $("#shortprofilevideo").modal();
            $("#shortprofilevideo").modal("open");
        }
        $scope.ProfileDetail = "";
        var FeedChannelID = $(this).attr("FeedChannelID");
        var FeedObjectTypeID = $(this).attr("FeedObjectTypeID");
        var ContactID = $(this).attr("ContactID");
        var GetType = $(this).attr("GetType");
        get_LoginUser_detail(FeedChannelID);

        var parent = $("#latest_spin_trendingmedia").closest("#feedpostwithphoto");

        if (parent.length > 0) {
            //id = "#feedpostwithphoto";
            FeedObjectTypeID = "6";
        }
        var FeedByFeedChannel_ID = "0";
        var Feed_ChannelID = "0";
        if (GetType == "FeedBy") {
            FeedByFeedChannel_ID = FeedChannelID;
            Feed_ChannelID = "0";
            FeedChannelID = "0";
        }
        else {
            FeedByFeedChannel_ID = "0";
            Feed_ChannelID = FeedChannelID;
            ContactID = "";
        }
        var SelectedLanguages = [];
        var obj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });
        for (var i = 0; i < obj.length; i++) {
            SelectedLanguages.push(obj[i].languageid);
        }
        SelectedLanguages = SelectedLanguages.join(',');
        crm_get_feed_ObjectCount(Feed_ChannelID, FeedByFeedChannel_ID, FeedObjectTypeID, SelectedLanguages);
        $scope.AllSpinVideos = "";
        if (FeedObjectTypeID == "50") {
            GetAllFeedsDetailsForSpinProfile("50", "0", "0", FeedByFeedChannel_ID, "1", "0", "0", "0", "1", "0");

        }
        else {
            GetAllSpinVideosJson(FeedChannelID, FeedObjectTypeID, ContactID, "0", "1", "", "");
        }


        $("#shortprofilevideo").find(".gotoprofile").removeClass("hide");
        $("#shortprofilevideo").find(".gotoprofile").addClass("d-block");
        $("#shortprofilevideo").find(".spin_profile_message").removeClass("hide");
        $("#shortprofilevideo").find(".spin_profile_message").addClass("d-block");
        $(".SpinProfilePic").removeClass("hide");
        $(".CreateHashTagPost").addClass("hide");
        $("#shortprofilevideo").attr("ProfileType", "User");
    });

    $(document).on("change", "#UploadImageForAudiotory", function () {

        var path = [];
        var extn = [];
        var file_name = "";
        var FileSize = "";
        var FeedID = get_sequence_FeedID(1);
        var ObjectID = "0";
        if ($(this).get(0).files.length > 0) {
            ObjectID = get_sequence_FeedID(3);
            for (var i = 0; i < $(this).get(0).files.length; ++i) {

                path.push(URL.createObjectURL(event.target.files[i]));
                extn.push(event.target.files[i].name.split(".")[1]);
                $("#CollectionImage").attr("src", path[i]);
            }
            if (window.FormData !== undefined) {

                var fileUpload = $("#UploadImageForAudiotory").get(0);

                var files = fileUpload.files;
                var fileData = new FormData();
                for (var i = 0; i < files.length; i++) {
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                    fileData.append(files[i].name, files[i]);
                }
                if (FileSize > 100000) {
                    $("#filedownload_progress").modal("open");
                }
                FileSize = formatBytes(FileSize, 2);
                $(".FileProgressFileName").html(file_name);
                $(".FileProgressSize").html(FileSize);
                $(".FileProgress[progresstype='Loading']").removeClass("d-none");
                $(".FileProgress[progresstype='Complete']").addClass("d-none");
                $(".FileProgress[progresstype='Error']").addClass("d-none");
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        var url = response[0].FileUrl;
                        var ImageFileLength = response[0].ImageFileLength;


                        UploadAudioStory(FeedID, url, ObjectID, ImageFileLength);
                        $(".audioclipdone").removeClass("hide");
                        $("#UploadImageForAudiotory").parent().addClass("hide");
                    }
                });
            }
        }
        else {
            UploadAudioStory(FeedID, "", "0");
            $(".audioclipdone").removeClass("hide");
            $("#UploadImageForAudiotory").parent().addClass("hide");
        }




    });


    function UploadAudioStory(FeedID, url, ObjectID, ImageFileLength) {
        var UploadTo = "Story";
        var FileName = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Audio Clip");
        FileName = $scope.SingleAudio._FeedObjectFilePath[FileName].FeedObjectFilePath;
        var PhotoPath = "";
        if (url != "") {
            PhotoPath = url.replace("https://cdn.grapevine.work/grapevine.work", "");
        }
        var AudioStartPoint = $("#getaudoduration").attr("rangestartpoint");
        var duration = $("#getaudoduration").attr("rangegappluspoint");
        var minutes, seconds;
        if (AudioStartPoint > 60) {
            minutes = Math.floor(AudioStartPoint / 60);
            seconds = AudioStartPoint - minutes * 60;
        }
        else {
            if (AudioStartPoint < 10) {
                AudioStartPoint = "0" + AudioStartPoint;
            }
            AudioStartPoint = "00:00:" + AudioStartPoint;
        }

        if (minutes < 10) {
            minutes = "0" + minutes;
        }
        if (seconds < 10) {
            seconds = "0" + seconds;
        }
        if (minutes != undefined && seconds != undefined) {
            AudioStartPoint = "00:" + minutes + ":" + seconds;
        }

        var FeedChannelID = $("#user_FeedChannelID").val();
        if (urlParam("From") == "RealState") {
            FeedChannelID = urlParam("FeedChannelID");
        }
        var FormatText = "";
        var VisibilityID = "7";
        var VisibilityExceptFriendList = "";
        var VisibilitySpecificFriendList = "";
        var CustomFriendListID = "0";
        crm_Insert_Feed_Post(FeedChannelID, "0", FormatText, "31", "1", VisibilityID, "1", "1",
            "0", "", "", "", VisibilityExceptFriendList, VisibilitySpecificFriendList, "0", "Text", "0", "0", CustomFriendListID, FeedID, "1", "0");

        if (ObjectID != "0") {
            crm_insert_feed_object(FeedID, PhotoPath, ImageFileLength, "2", "5", "0.0"
                , "1", "0", "", "", "0", "", "", ObjectID, "");
        }

        var AudioObjectID = get_sequence_FeedID(3);
        var OutPutVideopath = "/" + FeedID + "/SPIN-" + AudioObjectID + ".mp3";

        crm_insert_feed_object(FeedID, OutPutVideopath, "0.0", "2", "13", duration
            , "1", "0", "", "", "0", "", "", AudioObjectID, "");

        if (UploadTo == "Story") {
            crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
        }

        var BacthFileName = "SPINAUDIO.bat";
        //var ffmpeg_path = "C:\\inetpub\\wwwroot\\cdn.grapevine.work\\www\\ffmpeg\\ffmpeg-4.3.1-2020-10-01-full_build\\bin\\ffmpeg.exe";
        //var BatchFileParametres = '"' + ffmpeg_path + '"' + ' ' + '"' + AudioStartPoint + '"' + ' ' + '"' + duration + '"' + ' ' + '"C:\\inetpub\\wwwroot\\cdn.grapevine.work\\www\\grapevine.work\\"' + ' ' + '"' + FileName + '"' + ' ' + '"' + FeedID + '"' + ' ' + '""' + ' ' + '""' + ' ' + '"' + AudioObjectID + '"';

        var ffmpeg_path = $rootScope.CDN_PATH + $rootScope.ffmpegpath;
        var BatchFileParametres = '"' + ffmpeg_path + '"' + ' ' + '"' + AudioStartPoint + '"' + ' ' + '"' + duration + '"' + ' ' + '"' + $rootScope.CDN_PATH + '\\grapevine.work\\"' + FileName + '"' + ' ' + '"' + FeedID + '"' + ' ' + '""' + ' ' + '""' + ' ' + '"' + AudioObjectID + '"';

        crm_insert_feed_video_process_jobs(FeedID, AudioObjectID, BacthFileName, BatchFileParametres);
        $.ajax({
            type: "GET",
            url: "https://cdn.grapevine.work/BatchFileApplication/Home/ExecuteBatchFile",
            data: { FeedID: FeedID, ObjectID: ObjectID },
            async: false,
            success: function (response) {
                var result = response;
            }
        });


        //if (UploadTo == "Story") {
        //    crm_get_Feed_Stories("1", "1", "0", "1", "0", "40");
        //}
        $("#selectaudio_duration").modal("close");
    }

    function crm_insert_feed_object(FeedID, FeedObjectFilePath, FileSize, ObjectSourceID, FeedObjectTypeID, PlayDuration
        , FeedObjectAccessTypeID, CloudApplicationID, VideoImagePath, Folder, CommentID, VideoHLSPath, VideoMPDPath, ObjectID, AudioReference) {
        var data = {
            FeedID: FeedID, FeedObjectFilePath: FeedObjectFilePath, FileSize: FileSize, ObjectSourceID: ObjectSourceID,
            FeedObjectTypeID: FeedObjectTypeID, PlayDuration: PlayDuration
            , FeedObjectAccessTypeID: FeedObjectAccessTypeID, CloudApplicationID: CloudApplicationID, VideoImagePath: VideoImagePath, Folder: Folder
            , CommentID: CommentID, VideoHLSPath: VideoHLSPath, VideoMPDPath: VideoMPDPath, ObjectID: ObjectID, AudioReference: AudioReference
        };
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_object",
            data: data,
            async: false,
            success: function (response) {

            }
        })
    }

    $scope.GetAudioDetail = function () {
        $scope.SingleAudio = [];
        var _FeedObjectFilePath = [];
        var id = "";
        var Text = "";
        if ($("#addmusic_uploads").hasClass("active")) {
            $scope.SingleAudio = this.x;
            id = this.x.FeedID;
            Text = this.x._FeedObjectFilePath[0].FeedText;
            if (Text == "") {
                Text = this.x._FeedObjectFilePath[0].FileName;
            }

            var index = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Photo");
            if (index == -1) {
                $scope.SingleAudio._FeedObjectFilePath.push({ FeedObjectType: "Photo", FeedObjectFilePath: "https://grapevine.work/workplace_resfile/images/mp3_play_img.gif" });
            }
        }
        else {
            _FeedObjectFilePath.push({ FeedText: this.x.TrackTitle });
            _FeedObjectFilePath.push({ FeedObjectType: "Audio Clip", FeedObjectFilePath: this.x.MediaURL });
            _FeedObjectFilePath.push({ FeedObjectType: "Photo", FeedObjectFilePath: this.x.TrackPic });
            var val = this.x._ArtistDetail.findIndex(x=>x.MediaTagType == "Artist");
            var Artist = this.x._ArtistDetail[val].Artists;
            _FeedObjectFilePath.push({ FeedObjectType: "Artist", FeedText: Artist });
            $scope.SingleAudio._FeedObjectFilePath = _FeedObjectFilePath;
            id = this.x.TrackFeedID;
            Text = this.x.TrackTitle;
        }
        var Mode = $("#AddmusicMode").attr("Mode");
        if (Mode == "Spin") {
            $("#selectaudio_duration").modal("open");
            $(".audioclipdone").attr("actioncallbtnclass", "StoryWithMusic");
            $("#UploadImageForAudiotory").parent().removeClass("hide");
            $("#MyanthemDatingText").html(Text);
            $("#MyanthemDatingText").attr("AnthemID", id);
        }
        else if (Mode == "Anthem") {
            $("#addMusic").modal("close")
            $("#MyanthemDatingText").html(Text);
            $("#MyanthemDatingText").attr("AnthemID", id);
        }
    }



    function crm_get_Feed_trendfeeds_Partial(TrendTypeID, TrendingParameterID, TrendFeedChannelID, CurrentCountry,
        CurrentState, CurrentCity, CurrentLocality, LookbackHours, Isposted, PageNo, SearchID, FeedObjectTypeID, LanguageIDList) {
        var data = {
            TrendTypeID: TrendTypeID, TrendingParameterID: TrendingParameterID, TrendFeedChannelID: TrendFeedChannelID, CurrentCountry: CurrentCountry,
            CurrentState: CurrentState, CurrentCity: CurrentCity, CurrentLocality: CurrentLocality, LookbackHours: LookbackHours,
            Isposted: Isposted, PageNo: PageNo, SearchID: SearchID, FeedObjectTypeID: FeedObjectTypeID, LanguageIDList: LanguageIDList
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_get_Feed_trendfeeds_Partial",
            data: data,
            async: false,
            success: function (response) {
                refreshsuggested = 0;
                response = $compile(response)($scope);
                if (PageNo == "1") {
                    $("#SpinProfileFeeds").html(response);
                }
                else {
                    $("#SpinProfileFeeds").append(response);
                }
            }
        })
    }

    function crm_get_Feed_trendfeeds_JSON(TrendTypeID, TrendingParameterID, TrendFeedChannelID, CurrentCountry,
        CurrentState, CurrentCity, CurrentLocality, LookbackHours, Isposted, PageNo, SearchID, FeedObjectTypeID, LanguageIDList) {
        $http.get("/workplace/crm_get_Feed_trendfeeds_JSON?TrendTypeID=" + TrendTypeID + "&TrendingParameterID=" +
            TrendingParameterID + "&TrendFeedChannelID=" + TrendFeedChannelID + "&CurrentCountry=" +
            CurrentState + "&CurrentCity=" + CurrentCity + "&CurrentLocality=" + CurrentLocality +
            "&LookbackHours=" + LookbackHours + "&Isposted=" + Isposted + "&PageNo=" + PageNo +
            "&SearchID=" + SearchID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&LanguageIDList=" + LanguageIDList).then(function mySuccess(response) {
                refreshsuggested = 0;


                if (PageNo == "1") {
                    $scope.AllSpinVideos = response.data;
                }
                else {
                    $scope.AllSpinVideos._AllFeeds = $scope.AllSpinVideos._AllFeeds.concat(response.data._AllFeeds);
                    $scope.AllSpinVideos.PageNo = PageNo;
                }

            });
    }
    function GetAllFeedsDetailsForSpinProfile(FeedObjectTypeID, LatestFlag, FollowingFlag, FeedByFeedChannelID, FeedByFeedChannelFlag, PopularFlag, SuggestedFlag, SuggestedFeedChannelID, PageNo, SearchID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $("#shortprofilevideo").attr("FeedChannelID", FeedByFeedChannelID);
        var data = {
            FeedObjectTypeID: FeedObjectTypeID,
            LatestFlag: LatestFlag,
            FollowingFlag: FollowingFlag,
            FeedByFeedChannelID: FeedByFeedChannelID,
            FeedByFeedChannelFlag: FeedByFeedChannelFlag,
            PopularFlag: PopularFlag,
            SuggestedFlag: SuggestedFlag,
            SuggestedFeedChannelID: SuggestedFeedChannelID,
            PageNo: PageNo, SearchID: SearchID

        };



        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeedsDetailsForSpinProfile",
            data: data,
            success: function (response) {
                refreshsuggested = 0;
                response = $compile(response)($scope);
                $("#shortvideos_single").attr("FeedChannelID", FeedByFeedChannelID);
                $("#shortvideos_single").attr("ObjectTypeID", FeedObjectTypeID);

                if (PageNo == "1") {
                    $("#SpinProfileFeeds").html(response);
                }
                else {
                    $("#SpinProfileFeeds").append(response);
                }
            }
        })
    }

    function GetAllSpinVideosJson(FeedChannelID, ObjectTypeID, ContactID, SearchID, PageNo, SearchString, GetType) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $("#shortprofilevideo").attr("FeedChannelID", FeedChannelID);
        $("#shortprofilevideo").attr("ContactID", ContactID);

        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=" + SearchID + "&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() + "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=" + FeedChannelID + "&ContactID=" + ContactID + "&ActivityID=0&FeedBy=&PageNo=" + PageNo + "&FeedID=0&SearchString=" + SearchString + "&ParticipantTypeID=0&ObjectTypeID=" + ObjectTypeID + "&Isposted=1&ExcludeContactID=&DateUpto=0&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            $("#shortvideos_single").attr("FeedChannelID", FeedChannelID);
            $("#shortvideos_single").attr("ObjectTypeID", ObjectTypeID);
            $("#shortvideos_single").attr("ContactID", ContactID);
            if (ObjectTypeID == "50") {
                if (PageNo == "1") {
                    $scope.AllSpinVideos = response.data;
                }
                else {
                    $scope.AllSpinVideos._AllFeeds = $scope.AllSpinVideos._AllFeeds.concat(response.data._AllFeeds);
                    $scope.AllSpinVideos.PageNo = PageNo;
                }
            }
            else {
                if (PageNo == "1" && SearchString == "") {
                    $scope.AllSpinAudio = response.data;
                }
                else if (PageNo == "1" && SearchString != "") {
                    $scope.AllSpinSearchedAudio = response.data;
                }
                else {
                    $scope.AllSpinAudio._AllFeeds = $scope.AllSpinAudio._AllFeeds.concat(response.data._AllFeeds);
                    $scope.AllSpinAudio.PageNo = PageNo;
                }
            }

        });



    }
    $(document).on("click", ".MediaAnthem", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_get_Feed_media_details(LoginFeedChannelID, "0", "0", "0", "0", "0", "1", "0", "0", "", "0", "0", "0", "0", "0", "0", "1", "10");

    });

    function crm_get_Feed_media_details(LoginFeedChannelID, PageID, ArtistTypeFlag, ArtistFlag, AlbumFlag, SeasonFlag, TrackFlag, PlaylistFlag, SpotLightFlag, SearchString, FeedAlbumID, PlayListID, SectionID, AudioBitRateFlag, VideoBitRateFlag, VideoResolutionFlag, PageNo, PageSize) {
        if (PageNo == undefined) {
            PageNo = "1";
        }
        if (PageSize == undefined) {
            PageSize = "10";
        }
        $http.get("/workplace/crm_get_Feed_media_details?LoginFeedChannelID=" + LoginFeedChannelID + "&PageID=" + PageID + "&AudioBitRateFlag=" + AudioBitRateFlag + "&VideoBitRateFlag=" + VideoBitRateFlag + "&VideoResolutionFlag=" + VideoResolutionFlag + "&ArtistTypeFlag=" + ArtistTypeFlag + "&ArtistFlag=" + ArtistFlag + "&AlbumFlag=" + AlbumFlag + "&SeasonFlag=" + SeasonFlag + "&TrackFlag=" + TrackFlag + "&PlaylistFlag=" + PlaylistFlag + "&SpotLightFlag=" + SpotLightFlag + "&SearchString=" + SearchString + "&FeedAlbumID=" + FeedAlbumID + "&PlayListID=" + PlayListID + "&SectionID=" + SectionID + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (PageNo == "1" && SearchString == "") {
                $scope.AllMediaAudio = response.data;
            }
            else if (PageNo == "1" && SearchString != "") {
                $scope.AllSpinSearchedAudio = response.data;
            }
            else {
                $scope.AllMediaAudio._MediaTrack = $scope.AllMediaAudio._MediaTrack.concat(response.data._MediaTrack);
                $scope.AllMediaAudio.PageNo = PageNo;
            }

        });
    }
    $scope.SpinSearchedAudio = function () {
        $("#searchmusic").modal();
        $("#searchmusic").modal("open");
        if ($("#addmusic_uploads").hasClass("active")) {
            $scope.AllSpinSearchedAudio = $scope.AllSpinAudio;
            $(".ShohwHideMedia").addClass("hide");
            $(".ShowHideUpload").removeClass("hide");
        }
        else {
            $scope.AllSpinSearchedAudio = $scope.AllMediaAudio;
            $(".ShohwHideMedia").removeClass("hide");
            $(".ShowHideUpload").addClass("hide");
        }
    }
    function crm_get_feed_ObjectCount(FeedChannelID, FeedByFeedChannelID, FeedObjectTypeID, SelectedLanguages) {
        $http.get("/workplace/crm_get_feed_ObjectCount?FeedChannelID=" + FeedChannelID + "&FeedByFeedChannelID=" + FeedByFeedChannelID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&LanguageIDList=" + SelectedLanguages).then(function mySuccess(response) {
            $scope.FeedObjectCount = JSON.parse(response.data.ActionResult.result[0])[0];

        });
    }

    $("#shortprofilevideo").scroll(function (e) {
        var windowheight = $("#shortprofilevideo").height();
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $("#shortprofilevideo").scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $("#shortprofilevideo").find(".Spin_Videos_Feed").last().attr("PageNo");
            var SearchID = $("#shortprofilevideo").find(".Spin_Videos_Feed").last().attr("SearchID");
            var FeedChannelID = $("#shortprofilevideo").attr("FeedChannelID");
            var ContactID = $("#shortprofilevideo").attr("ContactID");
            var ProfileType = $("#shortprofilevideo").attr("ProfileType");
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                var FeedObjectTypeID = "50";
               

                var parent = $("#latest_spin_trendingmedia").closest("#feedpostwithphoto");

                if (parent.length > 0) {
                    //id = "#feedpostwithphoto";
                    FeedObjectTypeID = "6";

                }
                if (ProfileType == "HashTag") {
                    var HashTagID = $("#shortprofilevideo").attr("HashTagID");
                    var SelectedLanguages = [];
                    var obj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });
                    for (var i = 0; i < obj.length; i++) {
                        SelectedLanguages.push(obj[i].languageid);
                    }
                   
                   
                    SelectedLanguages = SelectedLanguages.join(',');

                  
                    crm_get_Feed_trendfeeds_Partial("1", HashTagID, "0", "0", "0", "0", "0", "5000", "1", PageNo, SearchID, FeedObjectTypeID, SelectedLanguages);
                }
                else {
                    GetAllFeedsDetailsForSpinProfile(FeedObjectTypeID, "0", "0", FeedChannelID, "1", "0", "0", "0", PageNo, SearchID);
                }


            }

        }

    });


    $("#addMusic").scroll(function (e) {
        var windowheight = $("#addMusic").height();
        var documentheight = $(this).find(".AllSpinAudio").height();
        if ($("#addmusic_media").hasClass("active")) {
            documentheight = $(this).find(".AllSpinMediaAudio").height();
        }
        var scrolltop = $("#addMusic").scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $("#addMusic").find(".AllSpinAudio").last().attr("PageNo");
            if ($("#addmusic_media").hasClass("active")) {
                PageNo = $("#addMusic").find(".AllSpinMediaAudio").last().attr("PageNo");
            }
            var SearchID = $("#addMusic").find(".AllSpinAudio").last().attr("SearchID");
            var FeedChannelID = "0";
            var ContactID = "";
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                if ($("#addmusic_media").hasClass("active")) {
                    crm_get_Feed_media_details(LoginFeedChannelID, "0", "0", "0", "0", "0", "1", "0", "0", "", "0", "0", "0", "0", "0", "0", PageNo, "10")
                }
                else {
                    GetAllSpinVideosJson(FeedChannelID, "13", ContactID, SearchID, PageNo, "", "");
                }
            }
        }
    });
    $scope.OpenHashTagProfile = function () {
        var obj = this.x;
        var SelectedLanguages = [];
        var HashTagID = obj.HashTagID;
        var scope = { full_name: "", FeedText: obj.FeedText, SelectedLanguages: "", HashTagID: obj.HashTagID, ProfileType: "HashTag", Cover_Photo: obj.FeaturedHashTagImage, Profile_Pic: obj.FeaturedHashTagImage, HashTags: obj.HashTag, hcount: obj.Count, FeedID: obj.FeedID }
        $scope.ProfileDetail = scope;
        obj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });
        for (var i = 0; i < obj.length; i++) {
            SelectedLanguages.push(obj[i].languageid);
        }
        var FeedObjectTypeID = "50";
        SelectedLanguages = SelectedLanguages.join(',');
      


        var parent = $("#latest_spin_trendingmedia").closest("#feedpostwithphoto");

        if (parent.length > 0) {
            //id = "#feedpostwithphoto";
            FeedObjectTypeID = "6";
        }
        crm_get_feed_ObjectCount_For_HashTag(HashTagID, FeedObjectTypeID, SelectedLanguages);
        $scope.ProfileDetail.SelectedLanguages = SelectedLanguages;
        crm_get_Feed_trendfeeds_Partial("1", HashTagID, "0", "0", "0", "0", "0", "5000", "1", "1", "0", FeedObjectTypeID, SelectedLanguages);
        $("#shortprofilevideo").modal();
        $("#shortprofilevideo").modal("open");
        $("#shortprofilevideo").find(".gotoprofile").addClass("hide");
        $("#shortprofilevideo").find(".gotoprofile").removeClass("d-block");
        $("#shortprofilevideo").find(".spin_profile_message").addClass("hide");
        $("#shortprofilevideo").find(".spin_profile_message").removeClass("d-block");
        $(".SpinProfilePic").addClass("hide");
        $(".CreateHashTagPost").removeClass("hide");
        $("#shortprofilevideo").attr("ProfileType", "HashTag");
        $("#shortprofilevideo").attr("HashTagID", HashTagID);
    }
    function crm_get_feed_ObjectCount_For_HashTag(HashTagID, FeedObjectTypeID, LanguageIDList) {
        $http.get("/workplace/crm_get_feed_ObjectCount_For_HashTag?HashTagID=" + HashTagID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&LanguageIDList=" + LanguageIDList).then(function mySuccess(response) {
            $scope.FeedObjectCount = JSON.parse(response.data.ActionResult.result[0])[0];

        });
    }
    ////Music end
    $scope.get_single_video = function (FeedID, PageNo, FeedbyFeedChannelID, SearchID) {
        window.location.href = "intent://SetFullScreen&do=true#Intent;scheme=http;";
        var ProfileType = $scope.ProfileDetail.ProfileType;
        if (ProfileType == "HashTag") {
            var TrendingParameterID = $scope.ProfileDetail.HashTagID;
            var SelectedLanguages = $scope.ProfileDetail.SelectedLanguages;
            $("#shortvideos_single").attr("btntype", ProfileType);
            $("#shortvideos_single").attr("TrendTypeID", "1");
            $("#shortvideos_single").attr("TrendingParameterID", TrendingParameterID);
            $("#shortvideos_single").attr("SelectedLanguages", SelectedLanguages);
            $("#shortvideos_single").attr("SearchID", SearchID);
            crm_get_Feed_Trend_Spin_feeds("1", TrendingParameterID, "0", "", "", "", "", "5000", "1", PageNo, SearchID, "50", SelectedLanguages, "Append", "", FeedID);
        }
        else {
            $("#shortvideos_single").attr("btntype", ProfileType);
            //crm_get_Feed_media(FeedObjectTypeID, LatestFlag, PopularFlag, SuggestedFlag, SuggestedFeedChannelID, PageNo, SearchID,FollowingFlag, FeedByFeedChannelID, FeedByFeedChannelFlag,appendtype,type,FeedID)
            crm_get_Feed_media("50", "0", "0", "0", "0", PageNo, SearchID, "0", FeedbyFeedChannelID, "1", "Append", "", FeedID);
        }


        //crm_get_Feed_Trend_Spin_feeds(TrendTypeID, TrendingParameterID, TrendFeedChannelID, CurrentCountry, CurrentState, CurrentCity, CurrentLocality, LookbackHours, Isposted, PageNo, SearchID, FeedObjectTypeID, LanguageIDList, appendtype)
        $("#shortvideos_single").modal();
        $("#shortvideos_single").modal("open");
    }

    function get_LoginUser_detail(FeedChannelID) {
        $http.get("/workplace/GetUserDetailOverFeedChannelID?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.ProfileDetail = response.data;
            $scope.ProfileDetail.ProfileType = "";
            $scope.isFollowing = GetFollowingGroupStatus(FeedChannelID);

        });
    }

    $(document).on("click", ".GoBackTrend", function () {
        $("#trendingmedia_more").attr("OnlyGlobal", "0"),
        $("#trendingmedia_more").attr("OnlyCountry", "0"),
         $("#trendingmedia_more").attr("OnlyState", "0"),
         $("#trendingmedia_more").attr("OnlyCity", "0"),
        $("#trendingmedia_more").attr("OnlyLocality", "0");
        $(".txt_trends").val("");
    })


    $(document).on("change", ".cb_Get_trendings", function () {
        $(".cb_Get_trendings").prop("checked", false);
        $(".cb_Get_trendings").removeAttr("checked");
        $(this).prop("checked", true);
        var btntype = $(this).attr("btntype");
        var OnlyGlobal = "",
        OnlyCountry = "",
        OnlyState = "",
        OnlyCity = "",
        OnlyLocality = "",
        SearchString = "",
        hours = 0,
        value = $(this).attr("TrendType");
        $(".GetTrendItems").find(".fg1").text($(this).attr("value"));

        if (btntype == "search") {
            OnlyGlobal = $("#trendingmedia_more").attr("OnlyGlobal");
            OnlyCountry = $("#trendingmedia_more").attr("OnlyCountry");
            OnlyState = $("#trendingmedia_more").attr("OnlyState");
            OnlyCity = $("#trendingmedia_more").attr("OnlyCity");
            OnlyLocality = $("#trendingmedia_more").attr("OnlyLocality");
            SearchString = $(".txt_trends").val();
        }
        else {
            OnlyGlobal = $(this).attr("OnlyGlobal");
            OnlyCountry = $(this).attr("OnlyCountry");
            OnlyState = $(this).attr("OnlyState");
            OnlyCity = $(this).attr("OnlyCity");
            OnlyLocality = $(this).attr("OnlyLocality");
        }
        if (value == "couple of hours") {
            hours = 10;
        }
        else if (value == "24 hours") {
            hours = 24;
        }
        else if (value == "7 days") {
            hours = 7 * 24;
        }
        else if (value == "14 days") {
            hours = 14 * 24;
        }
        else if (value == "last month") {
            hours = 30 * 24;
        }
        else if (value == "last year") {
            hours = 365 * 24;
        }

        crm_get_feed_trends("1", "0", "0", OnlyGlobal, OnlyCountry, OnlyState, OnlyCity, OnlyLocality, "0", "0", "0", "0", hours, "1", "20", SearchString);
    })


    $(document).on("click", ".Get_trendings", function () {
        var btntype = $(this).attr("btntype");
        var OnlyGlobal = "",
        OnlyCountry = "",
        OnlyState = "",
        OnlyCity = "",
        OnlyLocality = "",
        SearchString = "",
        hours = 0,
        value = $(".cb_Get_trendings:checked").attr("TrendType");
        if (value == undefined) {
            value = "7 days";
        }

        if (value == "couple of hours") {
            hours = 10;
        }
        else if (value == "24 hours") {
            hours = 24;
        }
        else if (value == "7 days") {
            hours = 7 * 24;
        }
        else if (value == "14 days") {
            hours = 14 * 24;
        }
        else if (value == "last month") {
            hours = 30 * 24;
        }
        else if (value == "last year") {
            hours = 365 * 24;
        }
        if (btntype == "search") {
            OnlyGlobal = $("#trendingmedia_more").attr("OnlyGlobal");
            OnlyCountry = $("#trendingmedia_more").attr("OnlyCountry");
            OnlyState = $("#trendingmedia_more").attr("OnlyState");
            OnlyCity = $("#trendingmedia_more").attr("OnlyCity");
            OnlyLocality = $("#trendingmedia_more").attr("OnlyLocality");
            SearchString = $(this).find(".txt_trends").val();
        }
        else {
            OnlyGlobal = $(this).attr("OnlyGlobal");
            OnlyCountry = $(this).attr("OnlyCountry");
            OnlyState = $(this).attr("OnlyState");
            OnlyCity = $(this).attr("OnlyCity");
            OnlyLocality = $(this).attr("OnlyLocality");
        }

        crm_get_feed_trends("1", "0", "0", OnlyGlobal, OnlyCountry, OnlyState, OnlyCity, OnlyLocality, "0", "0", "0", "0", hours, "1", "20", SearchString);
    });

    function crm_get_feed_trends(TrendTypeID, TrendingParameterID, TrendFeedChannelID, OnlyGlobal, OnlyCountry, OnlyState, OnlyCity, OnlyLocality, CurrentCountry, CurrentState, CurrentCity, CurrentLocality, LookbackHours, PageID, PageSize, SearchString) {
        $http.get("/workplace/crm_get_feed_trends?TrendTypeID=" + TrendTypeID + "&TrendingParameterID=" + TrendingParameterID
                                                    + "&TrendFeedChannelID=" + TrendFeedChannelID +
                                                    "&OnlyGlobal=" + OnlyGlobal + "&OnlyCountry=" + OnlyCountry + "&OnlyState=" + OnlyState + "&onlyCity=" + OnlyCity +
                                                    "&OnlyLocality=" + OnlyLocality + "&CurrentCountry=" + CurrentCountry + "&CurrentState=" + CurrentState +
                                                    "&CurrentCity=" + CurrentCity + "&CurrentLocality=" + CurrentLocality + "&LookbackHours=" + LookbackHours +
                                                    "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString).then(function mySuccess(response) {

                                                        $("#trendingmedia_more").attr("OnlyGlobal", OnlyGlobal);
                                                        $("#trendingmedia_more").attr("OnlyCountry", OnlyCountry);
                                                        $("#trendingmedia_more").attr("OnlyState", OnlyState);
                                                        $("#trendingmedia_more").attr("OnlyCity", OnlyCity);
                                                        $("#trendingmedia_more").attr("OnlyLocality", OnlyLocality);


                                                        if (OnlyGlobal == "0" && OnlyCountry == "0" && OnlyState == "0" && OnlyCity == "0" && OnlyLocality == "0") {
                                                            $scope.Trending = JSON.parse(response.data.ActionResult.result[0]);
                                                            $scope.Trending_Global = [];
                                                            $scope.Trending_Country = [];
                                                            $scope.Trending_State = [];
                                                            $scope.Trending_City = [];
                                                            $scope.Trending_Locality = [];
                                                        }
                                                        else if (OnlyGlobal == "1" && OnlyCountry == "0" && OnlyState == "0" && OnlyCity == "0" && OnlyLocality == "0") {
                                                            $scope.Trending_Global = JSON.parse(response.data.ActionResult.result[0]);
                                                            $scope.Trending_Country = [];
                                                            $scope.Trending_State = [];
                                                            $scope.Trending_City = [];
                                                            $scope.Trending_Locality = [];
                                                        }
                                                        else if (OnlyGlobal == "0" && OnlyCountry == "1" && OnlyState == "0" && OnlyCity == "0" && OnlyLocality == "0") {
                                                            $scope.Trending_Global = [];
                                                            $scope.Trending_Country = JSON.parse(response.data.ActionResult.result[0]);
                                                            $scope.Trending_State = [];
                                                            $scope.Trending_City = [];
                                                            $scope.Trending_Locality = [];
                                                        }
                                                        else if (OnlyGlobal == "0" && OnlyCountry == "0" && OnlyState == "1" && OnlyCity == "0" && OnlyLocality == "0") {
                                                            $scope.Trending_Global = [];
                                                            $scope.Trending_Country = [];
                                                            $scope.Trending_State = JSON.parse(response.data.ActionResult.result[0]);
                                                            $scope.Trending_City = [];
                                                            $scope.Trending_Locality = [];
                                                        }
                                                        else if (OnlyGlobal == "0" && OnlyCountry == "0" && OnlyState == "0" && OnlyCity == "1" && OnlyLocality == "0") {
                                                            $scope.Trending_Global = [];
                                                            $scope.Trending_Country = [];
                                                            $scope.Trending_State = [];
                                                            $scope.Trending_City = JSON.parse(response.data.ActionResult.result[0]);
                                                            $scope.Trending_Locality = [];
                                                        }
                                                        else if (OnlyGlobal == "0" && OnlyCountry == "0" && OnlyState == "0" && OnlyCity == "0" && OnlyLocality == "1") {
                                                            $scope.Trending_Global = [];
                                                            $scope.Trending_Country = [];
                                                            $scope.Trending_State = [];
                                                            $scope.Trending_City = [];
                                                            $scope.Trending_Locality = JSON.parse(response.data.ActionResult.result[0]);
                                                        }
                                                    });
    }

    $scope.GetTrendingFeeds = function () {
        var TrendParameterID = this.x.trendparameterid;
        var level = this.x.level;
        var countryid = this.x.countryid;
        var stateid = this.x.stateid;
        var cityid = this.x.cityid;
        var localityid = this.x.localityid;
        if (level == 1 || level == 2) {
            $scope.TrendingPlace = this.x.country + " Trends";
        }


        else if (level == 3) {
            $scope.TrendingPlace = this.x.state + " Trends";
        }
        else if (level == 4) {
            $scope.TrendingPlace = this.x.city + " Trends";
        }
        else if (level == 5) {
            $scope.TrendingPlace = this.x.locality + " Trends";
        }
        $scope.TrendParameter = this.x.trendparameter;
        $("#searchAllTrendsFeeds").attr("CurrentCountry", countryid);
        $("#searchAllTrendsFeeds").attr("CurrentState", stateid);
        $("#searchAllTrendsFeeds").attr("CurrentCity", cityid);
        $("#searchAllTrendsFeeds").attr("CurrentLocality", localityid);
        crm_get_Feed_Trendfeeds("1", TrendParameterID, "0", countryid, stateid, cityid, localityid, "10000", "1", "1", "0");
    }




    function crm_get_Feed_Trendfeeds(TrendTypeID, TrendingParameterID, TrendFeedChannelID, CurrentCountry, CurrentState, CurrentCity, CurrentLocality, LookbackHours, Isposted, PageNo, SearchID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_get_Feed_Trendfeeds",
            data: {
                TrendTypeID: TrendTypeID, TrendingParameterID: TrendingParameterID, TrendFeedChannelID: TrendFeedChannelID,
                CurrentCountry: CurrentCountry, CurrentState: CurrentState, CurrentCity: CurrentCity, CurrentLocality: CurrentLocality,
                LookbackHours: LookbackHours, Isposted: Isposted, PageNo: PageNo, SearchID: SearchID, FeedObjectTypeID: "0", LanguageIDList: ""
            },
            success: function (response) {
                $("#searchAllTrendsFeeds").attr("TrendingParameterID", TrendingParameterID);
                $("#searchAllTrendsFeeds").attr("TrendFeedChannelID", TrendFeedChannelID);
                $("#searchAllTrendsFeeds").attr("CurrentCountry", CurrentCountry);
                $("#searchAllTrendsFeeds").attr("CurrentState", CurrentState);
                $("#searchAllTrendsFeeds").attr("CurrentCity", CurrentCity);
                $("#searchAllTrendsFeeds").attr("CurrentLocality", CurrentLocality);
                $("#searchAllTrendsFeeds").attr("LookbackHours", LookbackHours);
                refreshsuggested = 0;
                if (PageNo == "1") {
                    $("#searchedAllTrendsFeeds").html(response);
                }
                else {
                    $("#searchedAllTrendsFeeds").append(response);
                }

                setTimeout(function () {
                    view_videoSelfplay()
                }, 500);

            }
        })
    }


    $("#searchAllTrendsFeeds").scroll(function (e) {



        var windowheight = $("#searchAllTrendsFeeds").height();
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $("#searchAllTrendsFeeds").scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $("#searchAllTrendsFeeds").find("#searchedAllTrendsFeeds").find(".PageNo").last().val();
            var SearchID = $("#searchAllTrendsFeeds").find("#searchedAllTrendsFeeds").find(".SearchID").last().val();
            var TrendingParameterID = $("#searchAllTrendsFeeds").attr("TrendingParameterID");
            var TrendFeedChannelID = $("#searchAllTrendsFeeds").attr("TrendFeedChannelID");
            var CurrentCountry = $("#searchAllTrendsFeeds").attr("CurrentCountry");
            var CurrentState = $("#searchAllTrendsFeeds").attr("CurrentState");
            var CurrentCity = $("#searchAllTrendsFeeds").attr("CurrentCity");
            var CurrentLocality = $("#searchAllTrendsFeeds").attr("CurrentLocality");
            var LookbackHours = $("#searchAllTrendsFeeds").attr("LookbackHours");
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                crm_get_Feed_Trendfeeds("1", TrendingParameterID, TrendFeedChannelID, CurrentCountry, CurrentState, CurrentCity, CurrentLocality, LookbackHours, "1", PageNo, SearchID);
            }

        }

    });


    $(document).on("click", ".GetTrendItems", function () {
        var btntype = $(this).attr("btntype");
        if (btntype == "") {
            var OnlyGlobal = $(this).attr("OnlyGlobal"),
            OnlyCountry = $(this).attr("OnlyCountry"),
            OnlyState = $(this).attr("OnlyState"),
            onlyCity = $(this).attr("onlyCity"),
            OnlyLocality = $(this).attr("OnlyLocality");
            $(".cb_Get_trendings").attr("OnlyGlobal", OnlyGlobal);
            $(".cb_Get_trendings").attr("OnlyCountry", OnlyCountry);
            $(".cb_Get_trendings").attr("OnlyState", OnlyState);
            $(".cb_Get_trendings").attr("onlyCity", onlyCity);
            $(".cb_Get_trendings").attr("OnlyLocality", OnlyLocality);
        }
        $(".cb_Get_trendings").attr("btntype", btntype);
        $("#TrendsItems").modal("open");
    });

    $(document).on("click", ".GetUserFollowings", function () {
        var OnlyPages = $(this).attr("OnlyPages"),
            OnlyGroups = $(this).attr("OnlyGroups"),
            OnlyWorkteams = $(this).attr("OnlyWorkteams"),
                OnlyPeople = $(this).attr("OnlyPeople");
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        if (ParticipantTypeID != "0") {
            var index = $scope.LoginUserFollowing.table1.findIndex(x => x.feedchannelparticiapnttypeid == ParticipantTypeID)
            $scope.SelectedFollowing = $scope.LoginUserFollowing.table1[index];
        }

        crm_get_feed_following(OnlyPages, OnlyGroups, OnlyWorkteams, OnlyPeople, "", "1", "20");
    });


    $("#userprofilefollowing_more").scroll(function (e) {
        var windowheight = $("#userprofilefollowing_more").height();
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $("#userprofilefollowing_more").scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $("#userprofilefollowing_more").attr("PageNo");
            var OnlyPages, OnlyGroups, OnlyWorkteams, OnlyPeople;
            if ($scope.SelectedFollowing.feedchannelparticiapnttypeid == 1) {
                OnlyPages = "0", OnlyGroups = "0", OnlyWorkteams = "0", OnlyPeople = "1";
            }
            else if ($scope.SelectedFollowing.feedchannelparticiapnttypeid == 15) {
                OnlyPages = "1", OnlyGroups = "0", OnlyWorkteams = "0", OnlyPeople = "0";
            }
            else if ($scope.SelectedFollowing.feedchannelparticiapnttypeid == 7) {
                OnlyPages = "0", OnlyGroups = "1", OnlyWorkteams = "0", OnlyPeople = "0";
            }
            else if ($scope.SelectedFollowing.feedchannelparticiapnttypeid == 9) {
                OnlyPages = "0", OnlyGroups = "0", OnlyWorkteams = "1", OnlyPeople = "0";
            }

            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                crm_get_feed_following(OnlyPages, OnlyGroups, OnlyWorkteams, OnlyPeople, "", PageNo, "20");
            }

        }

    });


    function crm_get_feed_following(OnlyPages, OnlyGroups, OnlyWorkteams, OnlyPeople, SearchString, PageID, PageSize) {
        $http.get("/workplace/crm_get_feed_following?OnlyPages=" + OnlyPages + "&OnlyGroups=" + OnlyGroups
            + "&OnlyWorkteams=" + OnlyWorkteams + "&OnlyPeople=" + OnlyPeople + "&SearchString=" + SearchString + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
                $("#userprofilefollowing_more").attr("PageNo", PageID);
                refreshsuggested = 0;
                if (OnlyPages == "0" && OnlyGroups == "0" && OnlyWorkteams == "0" && OnlyPeople == "0") {
                    $scope.LoginUserFollowing = JSON.parse(response.data.ActionResult.result[0]);
                }
                else if (OnlyPages == "1" && OnlyGroups == "0" && OnlyWorkteams == "0" && OnlyPeople == "0") {
                    if (PageID == "1") {
                        $scope.LoginUserPageFollowing = JSON.parse(response.data.ActionResult.result[0]);
                    }
                    else {
                        $scope.LoginUserPageFollowing.table2 = $scope.LoginUserPageFollowing.table2.concat(JSON.parse(response.data.ActionResult.result[0]).table2);
                    }

                }
                else if (OnlyPages == "0" && OnlyGroups == "1" && OnlyWorkteams == "0" && OnlyPeople == "0") {
                    if (PageID == "1") {
                        $scope.LoginUserGroupsFollowing = JSON.parse(response.data.ActionResult.result[0]);
                    }
                    else {
                        $scope.LoginUserGroupsFollowing.table2 = $scope.LoginUserGroupsFollowing.table2.concat(JSON.parse(response.data.ActionResult.result[0]).table2);
                    }

                }
                else if (OnlyPages == "0" && OnlyGroups == "0" && OnlyWorkteams == "1" && OnlyPeople == "0") {
                    if (PageID == "1") {
                        $scope.LoginUserWorkteamsFollowing = JSON.parse(response.data.ActionResult.result[0]);
                    }
                    else {
                        $scope.LoginUserWorkteamsFollowing.table2 = $scope.LoginUserWorkteamsFollowing.table2.concat(JSON.parse(response.data.ActionResult.result[0]).table2);
                    }


                }
                else if (OnlyPages == "0" && OnlyGroups == "0" && OnlyWorkteams == "0" && OnlyPeople == "1") {
                    if (PageID == "1") {
                        $scope.LoginUserPeopleFollowing = JSON.parse(response.data.ActionResult.result[0]);
                    }
                    else {
                        $scope.LoginUserPeopleFollowing.table2 = $scope.LoginUserPeopleFollowing.table2.concat(JSON.parse(response.data.ActionResult.result[0]).table2);
                    }


                }
            });
    }

    $(document).on("click", ".SpinMoreOptions", function () {
        var FeedID = $(this).attr("FeedID");

        $(".ShareSpinFeedLink").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/SingleFeed?FeedID=" + FeedID + "#Intent;scheme=https;")
    });
    var url = window.location.href;
    if (!url.startsWith("http://localhost:58980/Grapevine/Index.html") &&
        !url.startsWith("https://www.grapevine.work/Grapevine/Index.html") ) {
        //alert("not index");
        $scope.GetLoginInfo();
        GetAllSpin_Videos();
        LoadChat_Message_Partial();
    }
    else {
        SpinSettings();
    }
    function LoadChat_Message_Partial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetMessagePartial",
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Chat_Message_Partial").html(result);
            }
        })
    }
    
});