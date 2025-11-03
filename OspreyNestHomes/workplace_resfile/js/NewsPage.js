var refreshnews = 0;
var App = angular.module("NewsPage", ['angular.filter']).config([
    '$compileProvider',
    function ($compileProvider) {
        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent):/);

    }
]);

App.filter("trust", ['$sce', function ($sce) {
    return function (htmlCode) {
        return $sce.trustAsHtml(htmlCode);
    }
}]);
App.filter('unsafe', function ($sce) {
    return function (val) {
        return $sce.trustAsHtml(val);
    };
});

App.directive('compileHtml', function ($compile) {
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

App.controller("NewsPageController", function ($scope, $http, $timeout, $filter, $compile, NewsPageFactory) {
    $scope.LogUserDetail = { ContactID: "", AgencyID: "", DevelperID: "", EntityFeedChannelID: "", LoginFeedChannelID: "" };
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
                if (response.EntityTypeID == "2") {
                    $scope.LogUserDetail.AgencyID = response.EntityID;
                }
                else if (response.EntityTypeID == "1") {
                    $scope.LogUserDetail.DevelperID = response.EntityID;
                }
            }
        })
    }
    LoginUserDetails();
    $scope.crm_get_feed_news = function (ActionType, NewsSourceFeedChannelID, NewsSourceGroupTypeID, NewsSourceGroupCategoryID, FeedID, ShowOnFeed, LanguageIDList, LocalNewsCityIDList,
       HomeLocationLocalityID, RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, PageID, PageSize, PreferredNewsSources) {
        NewsPageFactory.crm_get_feed_news(ActionType, NewsSourceFeedChannelID, NewsSourceGroupTypeID, NewsSourceGroupCategoryID, FeedID, ShowOnFeed, LanguageIDList, LocalNewsCityIDList,
        HomeLocationLocalityID, RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, PageID, PageSize, PreferredNewsSources).then(function mySuccess(response) {
            refreshnews = 0;
            if (ActionType == "Get Group Types") {
                $scope.News_Type = JSON.parse(response.ActionResult.result[0]).table;
                if (($scope.selected_group == "" || $scope.selected_group == undefined) && $scope.News_Type!=undefined) {
                   
                        $scope.selected_group = $scope.News_Type[0];
                    
                }
                if (NewsSourceGroupTypeID == "0" && $scope.News_Type != undefined) {
                    NewsSourceGroupTypeID = $scope.News_Type[0].communitygrouptypeid;
                }
                $scope.crm_get_feed_news("Get News", "0", NewsSourceGroupTypeID, "0", "0", "0", "", "",
   "0", RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, "1", "20", "");

            }
            else if (ActionType == "Get News") {

                if (FeedID != "0" && FeedID!=null && FeedID!=undefined) {
                    var news = JSON.parse(response.ActionResult.result[0]).table;
                    if (news!=undefined && news.length > 0) {
                        $scope.single_new = news[0];
                        $("#grpv_singlenews").modal("open");
                        var FeedChannelID = $("#user_FeedChannelID").val();

                        crm_Insert_Feed_Views(FeedID, FeedChannelID);
                        GetAllReactionsOfFeed(feedid, "0");
                    }
                  
                    //setTimeout(function () {
                    //    $('.grapevineSinglenewsslider').carousel({ indicators: true })
                    //}, 500)
                }
                else {
                    if (PageID == "1") {
                        $scope.News_By_Type = JSON.parse(response.ActionResult.result[0]).table;
                    }
                    else {
                        $scope.News_By_Type = $scope.News_By_Type.concat(JSON.parse(response.ActionResult.result[0]).table);
                    }
                    $scope.PageNo = PageID;
                }
                
                
                setTimeout(function () {
                    dom_pxvalue();
                    matcarousel($('.grapevinenewsslider'))
                    matcarousel($("#SliderView"));
                       

                }, 1000);


            }
            else if (ActionType == "Get Subscription Settings") {
                if (NewsSourceFeedChannelID == "0") {
                    $scope.News_Group_Sources = JSON.parse(response.ActionResult.result[0]).table1;
                    $scope.crm_get_feed_news("Get Subscription Settings", $scope.News_Group_Sources[0].newssourcefeedchannelid, NewsSourceGroupTypeID, "0", "0", "0", "", "",
              "0", RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, "1", "20", "");
                }

                if (NewsSourceFeedChannelID != "0") {
                    $scope.News_Group_Categories = JSON.parse(response.ActionResult.result[0]).table;
                }

            }
            else if (ActionType == "Get Settings") {
                $scope.SelectedLanguage = JSON.parse(response.ActionResult.result[0]).table1;
                var LanguageObj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });
                $scope.LanguageName = "";
                if (LanguageObj.length > 0) {
                    LanguageSetting = 2;
                }
                else {
                    LanguageSetting = 1;
                }
                $.each(LanguageObj, function (i) {
                    if ($scope.LanguageName == "") {
                        $scope.LanguageName = LanguageObj[i].description;
                    }
                    else if ($scope.LanguageName != undefined) {
                        $scope.LanguageName = $scope.LanguageName + ", " + LanguageObj[i].description;
                    }
                })
                $scope.SelectedCity = JSON.parse(response.ActionResult.result[0]).table3;
                $scope.SelectedSources = JSON.parse(response.ActionResult.result[0]).table2;
            }
            else if (ActionType == "Get Live News") {
                $scope.LiveNews = JSON.parse(response.ActionResult.result[0]).table;
            }
        });
    }
    function LoadNewsPageData() {
        GetnewsSettings();
        $("#news_ads_img").attr("src", "");
        $("#news_ads_text").html("");
        $("#news_ads_text").attr("FeedID", "0");
        crm_get_Feed_ad(0);
        setTimeout(function img() {
            if ($("#news_ads_img").attr("src") != "") {
                $("#ads-type_img").modal("open");
            }
            else {
                setTimeout(img, 1000);
            }
        }, 1000)

        GetFeedNews("");
    }
    if (window.location.href.indexOf("NewsPage") != -1) {
        LoadNewsPageData();
    }
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    $(document).ready(function () {
        var FeedID = urlParam("FeedID");
        //alert(FeedID);
        if (FeedID != "0" && FeedID != null && FeedID != undefined) {
            $scope.crm_get_feed_news("Get News", "0", "0", "0", FeedID, "0", "", "",
              "0", "1", "0", "0", "0", "1", "20", "");
        }
        
    })

    $(document).on("click", ".GetNewsSetting", function () {
        GetnewsSettings();
        
    });
    function GetnewsSettings(){
        var RecentFlag = "0", TrendingFlag = "0", FollowingFlag = "0", AllNewsFlag = "0";

        if ($scope.NewsType == "Latest") {
            RecentFlag = "1";
        }
        else if ($scope.NewsType == "Trending") {
            TrendingFlag = "1";
        }
        else if ($scope.NewsType == "Following") {

            FollowingFlag = "1";
        }
        else if ($scope.NewsType = "All News") {
            AllNewsFlag = "1";
        }


        $scope.crm_get_feed_news("Get Settings", "0", "0", "0", "0", "0", "", "",
   "0", RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, "1", "20", "");
    }
    function crm_get_Feed_ad(AspectRatioID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/crm_get_Feed_ad",
            data: { LoginFeedChannelID: LoginFeedChannelID, AspectRatioID: AspectRatioID },
            async: true,
            success: function (response) {

                if (response._Feed_ObjectFilePath.length > 0) {


                    var AdsImageMusic = response._Feed_ObjectFilePath[0].FeedObjectFilePath;
                    var AdsButtonMusic = response.AdsButtonName;
                    var FeedID = response.FeedID;
                    var FeedChannelTitle = response.AdFeedTitle;
                    var FeedByContact_Img = response.AdFeedLogoPic;
                    $(".AdsUserName").html(FeedChannelTitle);
                    $(".AdsUserImage").attr("src", FeedByContact_Img);
                    $("#news_ads_img").attr("src", AdsImageMusic);
                    $("#news_ads_text").html(AdsButtonMusic);
                    $("#news_ads_text").attr("FeedID", FeedID);

                    $("#AdsImageMusic").attr("src", AdsImageMusic);
                    $("#AdsButtonMusic").html(AdsButtonMusic);
                    $("#AdsButtonMusic").attr("FeedID", FeedID);

                }
            }
        });
    }
    $(window).scroll(function (e) {
        var classname = "";
         if (!$(".RowView").hasClass("hide")) {
            classname = "RowView";
        }
        else if (!$(".CardView").hasClass("hide")) {
            classname = "CardView";
        }
         var windowheight = $(window).height();
         var documentheight = $(document).height();
         var scrolltop = $(window).scrollTop();
         var x = scrolltop + windowheight + 5;
         if (x == documentheight || x > documentheight) {

             //$("body").addClass("bottomloader");
             var PageNo = $scope.PageNo;
             PageNo = parseInt(PageNo) + 1;

             var RecentFlag = "0", TrendingFlag = "0", FollowingFlag = "0", AllNewsFlag = "0";

             if ($scope.NewsType == "Latest") {
                 RecentFlag = "1";
             }
             else if ($scope.NewsType == "Trending") {
                 TrendingFlag = "1";
             }
             else if ($scope.NewsType == "Following") {

                 FollowingFlag = "1";
             }
             else if ($scope.NewsType = "All News") {
                 AllNewsFlag = "1";
             }

             if (refreshnews == 0) {
                 refreshnews = 1;
                 M.toast({ html: "loading" }, 1000);
                 //alert(x);
                 //alert(documentheight);
                 var NewsSourceGroupTypeID = $scope.selected_group.communitygrouptypeid;
                 $scope.crm_get_feed_news("Get News", "0", NewsSourceGroupTypeID, "0", "0", "0", "", "",
        "0", RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, PageNo, "20", "");

             }



         }
    })
    $(".SliderView").scroll(function (e) {
        var containerwidth = $(".SliderView").width();
        var scrolled_left = $(".SliderView").scrollLeft();
        var scrolled_width = document.getElementById("SliderView").scrollWidth;
        var comparevalue = containerwidth + scrolled_left;
        if (comparevalue == scrolled_width) {
            //$("body").addClass("bottomloader");
            var PageNo = $scope.PageNo;
            PageNo = parseInt(PageNo) + 1;

            var RecentFlag = "0", TrendingFlag = "0", FollowingFlag = "0", AllNewsFlag = "0";

            if ($scope.NewsType == "Latest") {
                RecentFlag = "1";
            }
            else if ($scope.NewsType == "Trending") {
                TrendingFlag = "1";
            }
            else if ($scope.NewsType == "Following") {

                FollowingFlag = "1";
            }
            else if ($scope.NewsType = "All News") {
                AllNewsFlag = "1";
            }

            if (refreshnews == 0) {
                refreshnews = 1;
                var NewsSourceGroupTypeID = $scope.selected_group.communitygrouptypeid;
                $scope.crm_get_feed_news("Get News", "0", NewsSourceGroupTypeID, "0", "0", "0", "", "",
       "0", RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, PageNo, "20", "");

            }

        }
    });
    $(document).on("click", ".SaveNewsSettings[SaveFor='News']", function () {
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
       
            $scope.crm_get_feed_news("Update Settings", "0", "0", "0", "0", "0", LanguageIDList, LocalNewsCityIDList,
            HomeLocationLocalityID, "0", "0", "0", "0", "1", "10", PreferredNewsSources);
        
       

    });
    //$(".RowView,.CardView").scroll(function (e) {
    //    var windowheight = $("#grapevinenews").height();
    //    var documentheight = 0;
    //    documentheight = $(this).height();
    //    var scrolltop = $(this).scrollTop();
    //    var x = scrolltop + windowheight + 5;
    //    if (x == documentheight || x > documentheight) {
    //        $("body").addClass("bottomloader");
    //        var PageNo = $scope.PageNo;
    //        PageNo = parseInt(PageNo) + 1;
    //        var RecentFlag = "0", TrendingFlag = "0", FollowingFlag = "0", AllNewsFlag = "0";
    //        if ($scope.NewsType == "Latest") {
    //            RecentFlag = "1";
    //        }
    //        else if ($scope.NewsType == "Trending") {
    //            TrendingFlag = "1";
    //        }
    //        else if ($scope.NewsType == "Following") {
    //            FollowingFlag = "1";
    //        }
    //        else if ($scope.NewsType = "All News") {
    //            AllNewsFlag = "1";
    //        }
    //        if (refreshnews == 0) {
    //            refreshnews = 1;
    //            //alert(x);
    //            //alert(documentheight);
    //            var NewsSourceGroupTypeID = $scope.selected_group.communitygrouptypeid;
    //            $scope.crm_get_feed_news("Get News", "0", NewsSourceGroupTypeID, "0", "0", "0", "", "",
    //   "0", RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, PageNo, "20", "");
    //        }
    //    }
    //});
    var LanguageSetting = 0;

    $scope.GetSingleLiveNews = function () {
        $scope.SingleLiveNews = this.x;

        $("iframe[name='newslivetv']").removeAttr("src");
        $("#newslivetvplayer video").remove();
        if (this.x.liveiframe.indexOf("m3u8") != -1) {
            $("iframe[name='newslivetv']").addClass("hide");
            $("#newslivetvplayer").attr("video_reciever_self", this.x.liveiframe);
            $("#newslivetvplayer").removeClass("hide");
            videoSelfplay($("#newslivetvplayer"), 0, "on");
        }
        else {
            $("#newslivetvplayer").addClass("hide");
            $("iframe[name='newslivetv']").removeClass("hide");
            $("iframe[name='newslivetv']").attr("src", this.x.liveiframe);

        }
    }
    $(document).on("click", ".SelectViewType", function () {
        var ViewType = $(this).attr("ViewType");
        if (ViewType == "1") {
            $(".RowView").removeClass("hide");
            $(".CardView").addClass("hide");
            $(".SliderView").addClass("hide");
            ViewType = "2";
            $(".SelectViewType[ViewType='2']").removeClass("hide");
            $(this).addClass("hide");
            $(".SelectViewType[ViewType='3']").addClass("hide");
        }
        else if (ViewType == "2") {
            ViewType = "3";
            $(".RowView").addClass("hide");
            $(".CardView").removeClass("hide");
            $(".SliderView").addClass("hide");
            $(".SelectViewType[ViewType='3']").removeClass("hide");
            $(this).addClass("hide");
            $(".SelectViewType[ViewType='1']").addClass("hide");
        }
        else if (ViewType == "3") {
            ViewType = "1";
            $(".RowView").addClass("hide");
            $(".CardView").addClass("hide");
            $(".SliderView").removeClass("hide");
            $(".SelectViewType[ViewType='1']").removeClass("hide");
            $(this).addClass("hide");
            $(".SelectViewType[ViewType='2']").addClass("hide");
            matcarousel($("#SliderView"));
               
            
        }
        crm_update_feed_user_preferences("", "0", "0", "0", "0", "0", "0", "0", "0", ViewType);
    });
    function crm_update_feed_user_preferences(FeedByID, LastUsedMediaButtonID, LastUsedActivityButtonID, LastUsedListingButtonID, LastUsedListingCategoryID, LastUsedListingTopicID, LastUsedVisibilityID, UpdateAudio, AudioStatus, LastUsedNewsViewTypeID, LastUsedEntityFeedChannelID) {
        if (LastUsedEntityFeedChannelID == undefined || LastUsedEntityFeedChannelID == null || LastUsedEntityFeedChannelID == "" || LastUsedEntityFeedChannelID == "undefined") {
            LastUsedEntityFeedChannelID = "0";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_user_preferences",
            data: {
                FeedByID: FeedByID,
                LastUsedMediaButtonID: LastUsedMediaButtonID,
                LastUsedActivityButtonID: LastUsedActivityButtonID,
                LastUsedListingButtonID: LastUsedListingButtonID,
                LastUsedListingCategoryID: LastUsedListingCategoryID,
                LastUsedListingTopicID: LastUsedListingTopicID,
                LastUsedVisibilityID: LastUsedVisibilityID,
                UpdateAudio: UpdateAudio,
                AudioStatus: AudioStatus,
                LastUsedNewsViewTypeID: LastUsedNewsViewTypeID, LastUsedEntityFeedChannelID: LastUsedEntityFeedChannelID
            },
            async: true,
            success: function () {

            }
        })
    }

    function GetUserSavedPreferencesJson() {
        $.ajax({
            type: "GET",
            url: "/workplace/GetUserSavedPreferencesJson",
            async: false,
            data: {},
            success: function (response) {


                var ViewType = response.LastUsedNewsViewTypeID;
                if (ViewType == "1") {
                    $(".RowView").addClass("hide");
                    $(".CardView").addClass("hide");
                    $(".SliderView").removeClass("hide");
                    setTimeout(function () { matcarousel($("#SliderView")) },5000);

                    $(".SelectViewType[ViewType='1']").removeClass("hide");
                    $(".SelectViewType[ViewType='2']").addClass("hide");
                    $(".SelectViewType[ViewType='3']").addClass("hide");
                     
                }
                else if (ViewType == "2") {

                    $(".RowView").removeClass("hide");
                    $(".CardView").addClass("hide");
                    $(".SliderView").addClass("hide");
                    $(".SelectViewType[ViewType='2']").removeClass("hide");
                    $(".SelectViewType[ViewType='3']").addClass("hide");
                    $(".SelectViewType[ViewType='1']").addClass("hide");
                    
                }
                else if (ViewType == "3") {

                    $(".RowView").addClass("hide");
                    $(".CardView").removeClass("hide");
                    $(".SliderView").addClass("hide");
                    $(".SelectViewType[ViewType='3']").removeClass("hide");
                    $(".SelectViewType[ViewType='1']").addClass("hide");
                    $(".SelectViewType[ViewType='2']").addClass("hide");
                    
                   
                }
                else {
                    $(".RowView").addClass("hide");
                    $(".CardView").addClass("hide");
                    $(".SliderView").removeClass("hide");
                    
                    $(".SelectViewType[ViewType='1']").removeClass("hide");
                    $(".SelectViewType[ViewType='2']").addClass("hide");
                    $(".SelectViewType[ViewType='3']").addClass("hide");
                    alert(4)
                }



            }
        })
    }
    $(document).on("click", ".GetFeedNews", function () {
        $("#news_ads_img").attr("src", "");
        $("#news_ads_text").html("");
        $("#news_ads_text").attr("FeedID", "0");
        //crm_get_Feed_ad(0);
        setTimeout(function img() {
            if ($("#news_ads_img").attr("src") != "") {
                $("#ads-type_img").modal("open");
            }
            else {
                setTimeout(img, 1000);
            }
        }, 1000)
        
        GetFeedNews($(this));
       

    });
    $(document).on("click", ".SelectSharePostToEntities,.SelectSharePostToEntitiesFilter,.SelectShareToEntitiesFilter", function (e) {
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        var ParticipantName = $(this).attr("ParticipantName");
        var From = $(this).attr("From");
        var type = $(this).attr("type");
        var FeedID = $(this).attr("FeedID");
        var LinkUrl = $(this).attr("LinkUrl");
        $(".DatingMessageSend").attr("FeedID", FeedID);
        $(".DatingMessageSend").attr("LinkUrl", LinkUrl);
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
        else if (From == "Dating" || From == "RealState" || From == "Offers" || From == "Vehicle" || From == "Jobs") {
            
            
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
            //crm_get_Feed_Stories(SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID)
            //crm_get_Feed_Stories("1", "1", "0", "1", "0", "40", 0, 0);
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
        //GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, "1", SearchString, "1", "20");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".DatingMessageSend", function (e) {
        var FeedID = $(this).attr("FeedID");
        var LinkUrl = $(this).attr("LinkUrl");
        var TextMessage = "https://www.grapevine.work/workplace/NewsPage?FeedID=" + FeedID;
        //var MetaTags = GetMetaTagValueJson(LinkUrl);
        var FeedObjectTypeID = "15";
        var FeedByID = "1";
        var FeedVisibilityID = "4";
        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = "";
        var Type = "MeesageFeed";
        var ParticipantTypeID = "1";
        
        $("#onfriendstimeline").find(".ShareToEntity:checked").each(function () {
            FeedID = get_sequence_FeedID(1);
            var FeedChannelID = $(this).attr("FeedChannelID");
            crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", "", FeedID, "1");
        });
    });
    function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID, IsPosted) {
        return new Promise((resolve) => {
            var Link = FormatText;
            if (FeedObjectTypeID == "15") {
                FormatText = "";
            }
            $.ajax({
                type: "POST",
                url: "/workplace/crm_Insert_Feed_Post",
                data: {
                    FeedChannelID: FeedChannelID, WorkTeamID: WorkTeamID, FormatText: FormatText, FeedObjectTypeID: FeedObjectTypeID, FeedByID: FeedByID,
                    FeedVisibilityID: FeedVisibilityID, ApplicationFeedEventType_ID: ApplicationFeedEventType_ID,
                    Target_ID: Target_ID, BOTID: BOTID, FeedByContactid: FeedByContactid, MemberContactID: MemberContactID,
                    Type: Type, VisibilityExceptFriendList: VisibilityExceptFriendList,
                    VisibilitySpecificFriendList: VisibilitySpecificFriendList, IsMessageFeed: IsMessageFeed
                    , IsPosted: IsPosted, ActivityID: ActivityID, ListingID: ListingID, CustomFriendListID: CustomFriendListID, FeedID: FeedID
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
                            var Title=$scope.Title;
                            var Description=$scope.Description;
                            var Images=$scope.Images;
                            $.ajax({
                                type: "GET",
                                url: "/workplace/crm_feed_insert_LinkShare",
                                data: {
                                    LinkURL: Link, Blocked: "0", FeedID: FeedID
                                    , website: website, Title: Title, Description: Description, Images: Images, WebsiteName: "Grapevine"
                                },
                                async: false,
                                success: function (response) {
                                }

                            })
                        }
                    }

                }
            })
            resolve(FeedID);
        });
    }

    function GetMetaTagValueJson(LinkURL) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetMetaTagValueJson",
            data: { LinkURL: LinkURL },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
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
    function FeedPopUps() {

        $.ajax({
            type: "GET",
            url: "/PartialPage/FeedPopUps",
            data: {},
            async:false,
            success: function (response) {
                response = $compile(response)($scope);
                $("#NewsPage").append(response);
                $(".modal").each(function () {
                    //$(this).modal();
                    basicModal($(this));
                })


            }
        });

    }
    FeedPopUps()
    $(document).on("keyup", ".txtSelectShareToEntitiesFilter,.SelectSharePostToEntitiesFilter", function () {
        var ParticipantTypeID = $(this).next().attr("ParticipantTypeID");
        var ParticipantName = $(this).next().attr("ParticipantName");
        var From = $(this).next().attr("From");
        var type = $(this).next().attr("type");
        var FeedID = $("#SharePost").attr("FeedID");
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
        if (ParticipantTypeID == "0") {
            FeedTypeID = "1";
        }
        var SearchString = "";
        if (type == "filter") {
            SearchString = $(this).val();
        }
        GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, "1", SearchString, "1", "20");
    });
    function GetAllSharePostToEntities(ParticipantTypeID, ShareToPostHeader, From, FeedTypeID, WhereOneCanPostOnly, SearchString, PageNo, PageSize) {
        $http.get("/workplace/GetSharePostToEntities?ParticipantTypeID=" + ParticipantTypeID + "&Type=" + From + "&FeedTypeID=" + FeedTypeID + "&WhereOneCanPostOnly=" + WhereOneCanPostOnly + "&SearchString=" + SearchString + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
            if (From == "Share") {
                $scope.ShareToEntity = response.data;
                //$("#ShareToEntity").html(response);
                $(".pageloader").removeClass("showloader");
                $(".sharepost_popup").attr("IsMessageFeed", FeedTypeID);
                if (ShareToPostHeader == "Share On Messages") {
                    FeedTypeID = "1";
                }
                $("#ShareToEntity").attr("FeedTypeID", FeedTypeID);
            }
            else {
                refreshsuggested = 0;
                if (PageNo == "1") {
                    $scope.SharePostToEntities = response.data;
                }
                else {
                    $scope.SharePostToEntities._Feed_Channel_List = $scope.SharePostToEntities._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                }

                $("#TaggedShareToEntity").html("");
                $("#onfriendstimeline").modal("open");
                $(".pageloader").removeClass("showloader");
                // $("#SharePostToEntities").html(response);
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

    $scope.ShareNewsFeed = function (value) {
        var FeedID = "";
        var LinkUrl = "";
        $scope.Title = "";
        $scope.Description = "";
        $scope.Images = "";
        if (value == 0) {
            FeedID = this.x.feedid;
            LinkUr = this.x.link;
            $scope.Title = this.x.title;
            $scope.Description = this.x.description;
            $scope.Images = this.x.image.split("~")[0];
        }
        else {
            FeedID = this.feedid;
            LinkUr = this.link;
            $scope.Title = this.title;
            $scope.Description = this.description;
            $scope.Images = this.image.split("~")[0];
        }
        var url = "intent://ShareToAnother&https://www.grapevine.work/workplace/NewsPage?FeedID=" + FeedID + "#Intent;scheme=https;";
        $(".ShareFeed").attr("FeedID", FeedID);
        $("#ShareListing_Option").modal("open");
        $("#ShareListing_Option").attr("FeedID", FeedID);

        $(".SelectSharePostToEntities").attr("FeedID", FeedID);
        $(".ShareOfferMoreOption").attr("href", url);
    }

    //$(document).on("click", ".ShareNewsFeed", function () {
    //    var FeedID = $(this).attr("FeedID");
    //    var LinkUrl = $(this).attr("LinkUrl");
    //    $scope.Title = $(this).attr("Title");
    //    $scope.Description = $(this).attr("Description");
    //    $scope.Images = $(this).attr("Images");
      

    //    //window.location.href = url;
    //});
    function GetFeedNews(Btn) {
        var ActionType = "Get Group Types";

        var LiveNews = "0",
            RecentFlag = "1",
            TrendingFlag = "0",
            FollowingFlag = "0",
            AllNewsFlag = "0",
            homebutton = "btn";
        if (Btn != "") {
            LiveNews = Btn.attr("LiveNews"),
            RecentFlag = Btn.attr("RecentFlag"),
            TrendingFlag = Btn.attr("TrendingFlag"),
            FollowingFlag = Btn.attr("FollowingFlag"),
            AllNewsFlag = Btn.attr("AllNewsFlag");
             homebutton = "";
        }

        if ((RecentFlag == "1" || RecentFlag == "0") && TrendingFlag == "0" && FollowingFlag == "0" && AllNewsFlag == "0" && LiveNews != "1") {
            $scope.NewsType = "Latest";
        }
        else if (TrendingFlag == "1") {
            $scope.NewsType = "Trending";
        }
        else if (FollowingFlag == "1") {
            $scope.NewsType = "Following";
        }
        else if (AllNewsFlag == "1") {
            $scope.NewsType = "All News";
        }
        else if (LiveNews == "1") {
            ActionType = "Get Live News";
        }
 
        if (homebutton == "btn") {
            GetUserSavedPreferencesJson();
            $scope.selected_group = "";

        }
        var GroupTypeID = "0";
        if ($scope.selected_group != "" && $scope.selected_group != undefined) {
            GroupTypeID = $scope.selected_group.communitygrouptypeid;
        }
        $scope.crm_get_feed_news(ActionType, "0", GroupTypeID, "0", "0", "0", "", "",
       "0", RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, "0", "20", "");

        $scope.crm_get_feed_news("Get Settings", "0", "0", "0", "0", "0", "", "",
"0", RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, "1", "20", "");
        LanguageSetting = 0;
        setTimeout(function run() {
            if (LanguageSetting == 1) {
                $("#select_languages_mini").modal("open");
                
            }
            else if (LanguageSetting == 0) {
                setTimeout(run, 100);
            }
            else
            {
                $(".SaveNewsSettings").attr("SaveFor", "News");
            }
        }, 1000)
    }
    var mytapped1 = false;
    $(document).on("click", ".Get_Single_News_Type_Detail", function (e) {
        var GroupTypeID = $(this).attr("communitygrouptypeid");

        if (!mytapped1) {
            mytapped1 = setTimeout(function () {
                mytapped1 = null
                var RecentFlag = "0", TrendingFlag = "0", FollowingFlag = "0", AllNewsFlag = "0";

                if ($scope.NewsType == "Latest") {
                    RecentFlag = "1";
                }
                else if ($scope.NewsType == "Trending") {
                    TrendingFlag = "1";
                }
                else if ($scope.NewsType == "Following") {

                    FollowingFlag = "1";
                }
                else if ($scope.NewsType = "All News") {
                    AllNewsFlag = "1";
                }
                var index = $scope.News_Type.findIndex(x=>x.communitygrouptypeid == GroupTypeID);
               
                    $scope.selected_group = $scope.News_Type[index];
               
                    $scope.crm_get_feed_news("Get News", "0", GroupTypeID, "0", "0", "0", "", "",
           "0", RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, "1", "20", "");

            }, 200);
        } else {
            clearTimeout(mytapped1);
            mytapped1 = null
            var index = $scope.News_Type.findIndex(x=>x.communitygrouptypeid == GroupTypeID);
            
                $scope.selected_group = $scope.News_Type[index];
          
            var RecentFlag = "0", TrendingFlag = "0", FollowingFlag = "0", AllNewsFlag = "0";

            if ($scope.NewsType == "Latest") {
                RecentFlag = "1";
            }
            else if ($scope.NewsType == "Trending") {
                TrendingFlag = "1";
            }
            else if ($scope.NewsType == "Following") {

                FollowingFlag = "1";
            }
            else if ($scope.NewsType = "All News") {
                AllNewsFlag = "1";
            }
            $scope.crm_get_feed_news("Get Subscription Settings", "0", GroupTypeID, "0", "0", "0", "", "",
                "0", RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, "1", "20", "");

        }
        e.preventDefault()
    });
    $scope.Get_Single_News = function () {

        $scope.single_new = this.x;
        var feedid = this.x.feedid;
        var FeedChannelID = $("#user_FeedChannelID").val();

        crm_Insert_Feed_Views(feedid, FeedChannelID);
        setTimeout(function () {
            $('.grapevineSinglenewsslider').carousel({ indicators: true });
            GetAllReactionsOfFeed(feedid, "0");
        }, 500)
        
        

    }
    function GetAllReactionsOfFeed(FeedID, ObjectID) {
        $.ajax({
            type:"GET",
            url: "/workplace/GetAllReactionsOfFeed",
            data: { FeedID: FeedID, ObjectID: ObjectID },
            async:false,
            success: function (response) {
                $(".reactions[FeedID='" + FeedID + "'][ObjectID='" + ObjectID + "']").html(response);
            }
            
        })
    }
    $(document).on("change", ".checkCommunityGroupType", function () {
        var ActionType = "";
        var sources = $(this).attr("sources");
        if (sources == "yes") {
            $(".checkCommunityGroupType[sources='yes']").removeAttr("checked");
            $(".checkCommunityGroupType[sources='yes']").prop("checked", false);

            $(this).prop("checked", true);
        }

        var NewsSourceGroupCategoryID = $(this).attr("categoryid");
        var NewsSourceFeedChannelID = $(this).attr("NewsSourceFeedChannelID");

        var NewsSourceGroupTypeID = $scope.selected_group.communitygrouptypeid;
        if ($(this).prop("checked")) {
            ActionType = "Add Subscription Settings";
        }
        else {
            ActionType = "Remove Subscription Settings";
        }
        var RecentFlag = "0", TrendingFlag = "0", FollowingFlag = "0", AllNewsFlag = "0";

        if ($scope.NewsType == "Latest") {
            RecentFlag = "1";
        }
        else if ($scope.NewsType == "Trending") {
            TrendingFlag = "1";
        }
        else if ($scope.NewsType == "Following") {

            FollowingFlag = "1";
        }
        else if ($scope.NewsType = "All News") {
            AllNewsFlag = "1";
        }
        if (sources != "yes" && (NewsSourceFeedChannelID == "0" || ActionType == "Add Subscription Settings" || ActionType == "Remove Subscription Settings")) {
            $scope.crm_get_feed_news(ActionType, NewsSourceFeedChannelID, NewsSourceGroupTypeID, NewsSourceGroupCategoryID, "0", "0", "", "",
        "", RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, "1", "20", "");
        }
        else {
            $scope.crm_get_feed_news("Get Subscription Settings", NewsSourceFeedChannelID, NewsSourceGroupTypeID, "0", "0", "0", "", "",
       "0", RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, "1", "20", "");
        }


    })

   
});
App.factory('NewsPageFactory', function ($http, $timeout, $q) {
    return {
        crm_get_feed_news: function (ActionType, NewsSourceFeedChannelID, NewsSourceGroupTypeID, NewsSourceGroupCategoryID, FeedID, ShowOnFeed, LanguageIDList, LocalNewsCityIDList,
        HomeLocationLocalityID, RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, PageID, PageSize, PreferredNewsSources) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'NewsSourceFeedChannelID': NewsSourceFeedChannelID, 'NewsSourceGroupTypeID': NewsSourceGroupTypeID,
                'NewsSourceGroupCategoryID': NewsSourceGroupCategoryID, 'FeedID': FeedID, 'ShowOnFeed': ShowOnFeed, 'LanguageIDList': LanguageIDList,
                'LocalNewsCityIDList': LocalNewsCityIDList, 'HomeLocationLocalityID': HomeLocationLocalityID, 'RecentFlag': RecentFlag,
                'TrendingFlag': TrendingFlag, 'FollowingFlag': FollowingFlag, 'AllNewsFlag': AllNewsFlag, 'PageID': PageID, 'PageSize': PageSize,
                'PreferredNewsSources': PreferredNewsSources
            });
            $http({ method: 'POST', url: '/workplace/crm_get_feed_news', data: dataValue, async: false }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
    }
})