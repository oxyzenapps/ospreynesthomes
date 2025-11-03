var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var full_month = ["January", "Feburary", "March",
    "April", "May", "June",
    "July", "August", "September",
    "October", "November", "December"];
Date.prototype.toShortFormat = function () {



    var day = this.getDate();
    var month_index = this.getMonth();
    var year = this.getFullYear();

    return "" + day + "-" + month[month_index] + "-" + year;
}
Date.prototype.addDays = function (days) {
    var date = new Date(this.valueOf());
    date.setDate(date.getDate() + days);
    return date;
}
function formatAMPM(date) {
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    var strTime = hours + ':' + minutes + ' ' + ampm;
    return strTime;
}
var today = new Date();


//var app = angular.module("Activity", ['angular.filter', 'd-FileUpload']).config([
//'$compileProvider',
//function ($compileProvider) {
//    $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent):/);
//}
//]);

//app.filter("trust", ['$sce', function ($sce) {
//    return function (htmlCode) {
//        return $sce.trustAsHtml(htmlCode);
//    }
//}]);
//app.filter('unsafe', function ($sce) {
//    return function (val) {
//        return $sce.trustAsHtml(val);
//    };
//});

//app.directive('compileHtml', function ($compile) {
//    return {
//        restrict: 'AE',
//        link: function (scope, element, attr) {
//            attr.$observe('ngBindHtml', function () {
//                if (attr.ngBindHtml) {
//                    $compile(element[0].children)(scope);
//                }
//            })
//        }
//    };
//});

app.controller("ActivityPage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    var SelectedCohosts = [];
    var RecipientsMembers = [];
    $scope.main_model = {};
    var desktop = "";
    var isMobile = {
        Android: function () {
            return navigator.userAgent.match(/Android/i);
        },
        BlackBerry: function () {
            return navigator.userAgent.match(/BlackBerry/i);
        },
        iOS: function () {
            return navigator.userAgent.match(/iPhone|iPad|iPod/i);
        },
        Opera: function () {
            return navigator.userAgent.match(/Opera Mini/i);
        },
        Windows: function () {
            return navigator.userAgent.match(/IEMobile/i) || navigator.userAgent.match(/WPDesktop/i);
        },
        any: function () {
            return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
        }
    };
    if (!isMobile.any()) {
        desktop = "Desktop";
    }


    $(document).on("click", ".gobackHome", function () {
        var backurl = urlParam("backpage");
        window.location.href = backurl.replace(/!/g, "&");
    })

    //$(document).on("click", ".getActivityByCalendar", function () {
    //    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    //    //ActivityPagePopUps();
    //    setTimeout(function () {
    //        $("#eventdiscover").modal("open");
    //        GetAllActivities(LoginFeedChannelID, "0", "1", "20", "0", "0", "1")
    //    }, 2000)

    //    AC_setTimeCurrentMonth2(today.getMonth(), today.getFullYear());
    //});
    function AC_setTimeCurrentMonth(Month, Year) {
        var monthname = full_month[Month];
        var html = monthname + "<span class='withdot_before'>" + Year + "</span>";
        $(".nextPrevMonth").attr("nextMonthIndex", Month);
        $(".nextPrevMonth").attr("nextYear", Year);
        $("#Activities_ByMonth").html(html);
        var monthname = full_month[Month];
        Month = Month + 1;
        if (Month < 10) {
            Month = "0" + Month;
        }
        var nextDate = Year + "-" + Month + "-01";
        AC_crm_get_feed_actitivities_calendar(nextDate, "0");
    }

    function AC_crm_get_feed_actitivities_calendar(CalMonth, ActivityTypeID) {
        $http.get("/workplace/crm_get_feed_actitivities_calendar?CalMonth=" + CalMonth + "&ActivityTypeID=" + ActivityTypeID).then(function mySuccess(response) {
            $scope.Activity_Calendar = JSON.parse(response.data.ActionResult.result[0]);
        })
    }

    function crm_insert_feed_activity_settings(FeedChannelID, CityID, LocalityID, AddEventsToCalendar, GetRelevantActivitiesNotification,
        GetRelevantResponsesNotification, ActionType) {
        $http.get("/workplace/crm_insert_feed_activity_settings?FeedChannelID=" + FeedChannelID + "&CityID=" + CityID + "&LocalityID=" + LocalityID + "&AddEventsToCalendar=" + AddEventsToCalendar
            + "&GetRelevantActivitiesNotification=" + GetRelevantActivitiesNotification
            + "&GetRelevantResponsesNotification=" + GetRelevantResponsesNotification + "&ActionType=" + ActionType).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    $rootScope.Activity_Setting = JSON.parse(response.data.ActionResult.result[0])[0];
                }
                else if (ActionType == "Insert") {
                    crm_insert_feed_activity_settings(FeedChannelID, 0, 0, 0, 0, 0, "Get");
                }

            });
    }

    $scope.GetActivityCategory = function (FeedActivityTypeID) {
        $http.get("/workplace/crm_feed_ActivityCategoryProcedure?FeedActivityTypeID=" + FeedActivityTypeID).then(function mySuccess(response) {
            $scope.Activity_Category = JSON.parse(response.data.ActionResult.result[0]);
        })
    }

    function crm_feed_activity_type() {
        $http.get("/workplace/crm_feed_activity_type").then(function mySuccess(response) {
            $scope.Crm_ActivityType = response.data;
        })
    }
    crm_feed_activity_type();
    $scope.GetLoginInfo = function () {
        $.ajax({
            type: "GET",
            url: "/workplace/GetLoginInfo",
            data: {},
            async: false,
            success: function (response) {
                LoginInfo = 1;
                $scope.LoginInfo = response;
                $("#user_FeedChannelID").val($scope.LoginInfo.loginInfo[0].FeedChannelID);
            }
        })
    }


    //------------------set Privacy_Choose as disabled in case of pages/groups/workteams---------------
    var UrlType = urlParam("UrlType");
    if (UrlType == "SinglePageUser" || (window.location.href.indexOf("Feeds_UserGroup") > -1)) {

        $(".Privacy_Choose").html("Public");
        $(".Privacy_Choose").closest('.modal-trigger').addClass("disabled");
    }
    else {
        $(".Privacy_Choose").closest('.modal-trigger').removeClass("disabled");
    }
    //------------------set Privacy_Choose as disabled in case of pages/groups/workteams---------------


    $scope.GetLoginInfo();

    function GetAllActivities(FeedChannelID, ActivityTypeID, ActivityCategoryID, PageNo, PageSize, IsResponded, IsActivityByLoginID, IsCohost,
        FromDatetime, ToDateTime, Local, Online, FriendsOnly, FollowingOnly, GroupEvents, WorkteamEvents, PageEvents, Performance, Classes, Shopping, IsPaid) {
        if (IsResponded == null) {
            IsResponded = 0
        }
        if (IsActivityByLoginID == null) {
            IsActivityByLoginID = 0
        }
        if (IsCohost == null) {
            IsCohost = 0
        }
        if (!FromDatetime) {
            FromDatetime = "1900-01-01"
        }
        if (!ToDateTime) {
            ToDateTime = "2200-01-01";
        }
        if (!Local) {
            Local = 0;
        }
        if (!Online) {
            Online = 0;
        }
        if (!FriendsOnly) {
            FriendsOnly = 0;
        }
        if (!FollowingOnly) {
            FollowingOnly = 0;
        }
        if (!GroupEvents) {
            GroupEvents = 0;
        }
        if (!WorkteamEvents) {
            WorkteamEvents = 0;
        }
        if (!PageEvents) {
            PageEvents = 0;
        }
        if (!Performance) {
            Performance = 0;
        }
        if (!Classes) {
            Classes = 0;
        }
        if (!Shopping) {
            Shopping = 0;
        }
        if (!IsPaid) {
            IsPaid = 0;
        }

        $http.get("/workplace/GetAllActivities?FeedChannelID=" + FeedChannelID + "&FeedID=0&ActivityTypeID=" + ActivityTypeID + "&ActivityCategoryID=" + ActivityCategoryID + "&Password=&PageNo=" + PageNo + "&PageSize=" + PageSize + "&IsResponded=" + IsResponded + "&IsActivityByLoginID=" + IsActivityByLoginID + "&IsCohost=" + IsCohost + "&FromDatetime=" + FromDatetime + "&ToDateTime=" + ToDateTime + "&Local=" + Local + "&Online=" + Online +
            "&FriendsOnly=" + FriendsOnly + "&FollowingOnly=" + FollowingOnly + "&GroupEvents=" + GroupEvents + "&WorkteamEvents=" + WorkteamEvents + "&PageEvents=" + PageEvents + "&Performance=" + Performance + "&Classes=" + Classes + "&Shopping=" + Shopping + "&IsPaid=" + IsPaid).then(function mySuccess(response) {

                $rootScope.GetAllActivities = response.data;
            });
    }

    $scope.GetEventSingleDetail = function () {

        var FeedID = this.x.FeedID;
        var FeedChannelID = this.x.FeedChannelID;
        var ActivityID = this.x.ActivityID;
        var ActivityTypeID = this.x.ActivityTypeID;

        GetAllActivitiesOnActivityID(FeedID, FeedChannelID, ActivityTypeID, ActivityID);
        Get_Feed_FileObjectPathJson("0", "0", ActivityID);
        GetEventFeedDetail(FeedID);
        //$scope.Insert_FeedClass_Information("get", FeedChannelID, ActivityID, "0", "", "", "");

    }


    $(document).on("click", ".CreateActitivityDetail", function (e) {
        var btnType = $(this).attr("btnType");
        
        OpenCreateActivityPopup(btnType)
    });

    function OpenCreateActivityPopup(btnType) {
        if (btnType) {

            var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendtofeedchannelid");
            $(".btnCreateEvent").attr("btnType", btnType);
            $(".btnCreateEvent").attr("SendToFeedChannelID", FeedChannelID);
        }
        else {
            $(".btnCreateEvent").removeAttr("SendToFeedChannelID");
            $(".btnCreateEvent").removeAttr("btnType");
        }
        $("#CreateEvents_page").modal("open");
        crm_feed_activity_type();
    }
    $(document).on("click", ".MyCalenderEvents", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();

        //setTimeout(function () {
        //    GetAllActivities(LoginFeedChannelID, "0", "1", "20", "0", "0", "1")
        //}, 2000)

        AC_setTimeCurrentMonth(today.getMonth(), today.getFullYear());
    });

    $(document).on("click", ".nextPrevMonth", function () {
        var nextMonthIndex = $(this).attr("nextMonthIndex");
        var nextYear = $(this).attr("nextYear");
        var btnType = $(this).attr("btnType");
        nextYear = parseInt(nextYear);
        nextMonthIndex = parseInt(nextMonthIndex);
        if (btnType == "Next") {
            nextMonthIndex = nextMonthIndex + 1;
            if (nextMonthIndex == 12) {
                nextMonthIndex = 0;
                nextYear = nextYear + 1;
            }
        }
        else {
            nextMonthIndex = nextMonthIndex - 1;
            if (nextMonthIndex == -1) {
                nextMonthIndex = 11;
                nextYear = nextYear - 1;
            }
        }
        AC_setTimeCurrentMonth(nextMonthIndex, nextYear);
    });
    $scope.getActivityResponseByCalender = function () {
        var SDate = this.x.sdate;
        var EDate = this.x.edate;
        var e_date = SDate.split("-");
        var year = e_date[0];
        var month = e_date[1];
        var date = e_date[2];
        date = date.split(" ")[0];
        month = parseInt(month);
        var monthname = full_month[month - 1];
        var EventOfDate = "Activity for " + date + "-" + monthname + "-" + year;
        $("#EventsByDateHeader").html(EventOfDate);
        var Past = this.x.past;
        var EventByLoginID = this.x.eventbyloginid;
        var isCoHost = this.x.iscohost;
        var IsResponded = this.x.isresponded;
        var PageNo = "1";
        var PageSize = "20";
        var ActivityTypeID = this.x.activitytypeid;
        $(".SearchEventsByText").attr("EventByLoginID", EventByLoginID);
        $(".SearchEventsByText").attr("isCoHost", isCoHost);
        $(".SearchEventsByText").attr("IsResponded", IsResponded);
        $(".SearchEventsByText").attr("Past", Past);
        GetAllEventResponse("0", ActivityTypeID, PageNo, PageSize, IsResponded, EventByLoginID, isCoHost, SDate, EDate, Past, "");
    }

    $scope.GetCategoryByFilter = function (name, catid) {
        //var Art = 0;
        //var Fitness = 0;
        //var Literature = 0;
        //var Shopping = 0;
        //var Religion = 0;
        //var ActivityCategoryID = $(".SelectInBoxEle:checked").attr("value");
        //if (ActivityCategoryID == "1") {
        //    Art = 1;
        //}
        //if (ActivityCategoryID == "8") {
        //    Fitness = 1;
        //}
        //if (ActivityCategoryID == "14") {
        //    Literature= 1;
        //}
        //if (ActivityCategoryID == "20") {
        //    Shopping= 1;
        //}
        //if (ActivityCategoryID == "19") {
        //    Religion = 1;
        //}
        var ActivityCategoryID = catid;
        $("#searchitemEvents").modal("close");
        $scope.catid = ActivityCategoryID;
        $scope.GetActivitiesByFilter("For You", ActivityCategoryID);

    }

    $(document).on("click", ".search_event", function () {
        $scope.GetActivityCategory(ActivityTypeID);
    });
    function ReturnPartial(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                $(".AppendPartial[PageName='" + PageName + "']").find(".modal").each(function () {
                    //$(this).modal();
                    basicModal($(this));
                });
            }
        });
    }
   
    ReturnPartial("_Channels");
    $(document).ready(function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (window.location.href.indexOf("ActivityPage") != -1) {
            $("#eventdiscover").modal("open");
        }
        var backPage = urlParam("backpage");
        if (backPage.indexOf("Post_Feed") != -1) {
            OpenCreateActivityPopup("");
        }
        
        GetAllActivities(LoginFeedChannelID, "0", "1", "20", "0", "0", "1");

        ReturnPartial("_ActivityEventListing");
        $scope.GetActivitiesByFilter("For You");
        var FeedChannelID = $("#user_FeedChannelID").val();
        crm_insert_feed_activity_settings(FeedChannelID, 0, 0, 0, 0, 0, "Get");

        
    })
    $scope.GetActivitiesByFilter = function (type, CatID) {
        var Local = 0;
        var Online = 0;
        var FriendsOnly = 0;
        var FollowingOnly = 0;
        var GroupEvents = 0;
        var WorkteamEvents = 0;
        var PageEvents = 0;
        var IsCohost = 0;
        var Performance = 0;
        var Classes = 0;
        var Shopping = 0;
        var IsPaid = 0;
        if (type == "Local") {
            Local = 1;
        }
        else if (type == "Online") {
            Online = 1;
        }
        else if (type == "GroupEvents") {
            GroupEvents = 1;
        }
        else if (type == "FriendsOnly") {
            FriendsOnly = 1;
        }
        else if (type == "FollowingOnly") {
            FollowingOnly = 1;
        }
        else if (type == "WorkteamEvents") {
            WorkteamEvents = 1;
        }
        else if (type == "PageEvents") {
            PageEvents = 1;
        }
        else if (type == "Performance") {
            Performance = 1;
        }
        else if (type == "Classes") {
            Classes = 1;
        }
        else if (type == "Shopping") {
            Shopping = 1;
        }

        else if (type == "For You") {
            IsCohost = 1;
        }
        else if (type == "IsPaid") {
            IsPaid = 1;
        }

        var ActivityCategoryID = "0";
        if ($scope.catid) {
            ActivityCategoryID = $scope.catid;
        }
        //GetAllActivities(FeedChannelID, ActivityTypeID, PageNo, PageSize, IsResponded, IsActivityByLoginID, IsCohost,
        //    FromDatetime, ToDateTime, Local, Online, FriendsOnly, FollowingOnly, GroupEvents, WorkteamEvents, PageEvents)
        GetAllActivities(0, "0", ActivityCategoryID, "1", "20", "0", "0", IsCohost, "", "", Local, Online, FriendsOnly, FollowingOnly, GroupEvents,
            WorkteamEvents, PageEvents, Performance, Classes, Shopping, IsPaid);
    }

    $scope.UDF_DateRange = function (SearchType) {

        var MinDate = $scope.main_model.Selected_MinDate;
        if (!MinDate) {
            MinDate = "";
        }
        var MaxDate = $scope.main_model.Selected_MaxDate;
        if (!MaxDate) {
            MaxDate = "";
        }
        var Count = $scope.main_model.Selected_Count;
        if (!Count) {
            Count = "0";
        }
        $http.get("/OxyzenCRM/UDF_DateRange?SearchType=" + SearchType + "&MinDate=" + MinDate + "&MaxDate=" + MaxDate + "&Count=" + Count).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result[0]);
            if (obj.length > 0) {
                $scope.main_model.crm_FromDate = obj[0].fromdate;
                $scope.main_model.crm_ToDate = obj[0].todate;
                $scope.main_model.crm_FromDate_Formatted = obj[0].formattedfromdate;
                $scope.main_model.crm_ToDate_Formatted = obj[0].formattedtodate;

                GetAllActivities(0, "0", "1", "20", "0", "0", "1", $scope.main_model.crm_FromDate, $scope.main_model.crm_ToDate);

            }
        });
    }

    function GetAllEventResponse(FeedChannelID, ActivityTypeID, PageNo, PageSize, IsResponded, IsActivityByLoginID, IsCohost, FromDatetime, ToDateTime, PastActivitiesOnly, SearchString) {
        if (IsResponded == null) {
            IsResponded = 0;
        }
        if (SearchString == null) {
            SearchString = "";
        }
        if (PastActivitiesOnly == null) {
            PastActivitiesOnly = 0;
        }
        if (FromDatetime == null) {
            FromDatetime = "1900-01-01";
        }
        if (ToDateTime == null) {
            ToDateTime = "2200-01-01";
        }
        if (IsActivityByLoginID == null) {
            IsActivityByLoginID = 0
        }
        if (IsCohost == null) {
            IsCohost = 0
        }
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllEventResponse?SearchString=" + SearchString + "&FeedChannelID=" + FeedChannelID + "&FromDatetime=" + FromDatetime + "&ToDateTime=" + ToDateTime + "&FeedID=0&ActivityTypeID=" + ActivityTypeID + "&Password=&PageNo=" + PageNo + "&PageSize=" + PageSize + "&IsResponded=" + IsResponded + "&IsActivityByLoginID=" + IsActivityByLoginID + "&IsCohost=" + IsCohost + "&PastActivitiesOnly=" + PastActivitiesOnly,
            success: function (response) {
                refreshsuggested = 0;
                $("#eventlist_ondate").attr("ActivityTypeID", ActivityTypeID);
                $(".pageloader").removeClass("showloader");
                if (PageSize == "3") {
                    if (IsResponded == 1 && IsActivityByLoginID == 0 && IsCohost == 0) {

                        $("#InvitationRespond").html(response);
                    }
                    else if (IsResponded == 2 && IsActivityByLoginID == 0 && IsCohost == 0) {

                        $("#ActivityAttending").html(response);
                    }
                    else if (IsResponded == 0 && IsActivityByLoginID == 1 && IsCohost == 0) {

                        $("#ActivityByLogin").html(response);
                    }
                    else if (IsResponded == 0 && IsActivityByLoginID == 0 && IsCohost == 0) {

                        $("#ActivityHosting").html(response);
                    }
                    else if (IsResponded == -1 && IsActivityByLoginID == 0 && IsCohost == 0) {

                        $("#PendingInvitations").html(response);
                    }
                }
                else {
                    if (PageNo == "1") {
                        $("#EventsByCalendar").html(response);
                        $("#AllEventActivity").html(response);
                    }
                    else {
                        $("#EventsByCalendar").append(response);
                        $("#AllEventActivity").append(response);
                    }
                }
            }
        });
    }
    function ActivityPagePopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/ActivityPagePopUps",
            data: {},
            async: false,
            success: function (response) {
                response = $compile(response)($scope);
                $("#ActivityPagePopUps").html(response);
                background_img();
                dom_pxvalue();
                screenlavel();
                $("#ActivityPagePopUps").find(".modal").each(function () {
                    //$(this).modal();
                    basicModal($(this));
                })
            }
        });
    }

    $(document).on("click", ".CreateCollection", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var AlbumName = $("#CollectionName").val();
        var FeedChannelID = $("#user_FeedChannelID").val();
        if (AlbumID != "0") {
            AlbumName = $("#UpdateCollectionName").val();
        }
        var AlbumTypeID = $("#post_saved_to").attr("AlbumTypeID");
        if (AlbumTypeID == undefined) {
            AlbumTypeID = "2";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_New_Album",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: "", AlbumObjectTypeID: "0", AlbumVisibilityID: "7", CustomFriendListID: "0", VisibilityExceptFriendList: "", VisibilitySpecificFriendList: "", AlbumTypeID: AlbumTypeID },
            async: false,
            success: function (response) {
                if (AlbumID == "0") {
                    GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID);
                }
                else {
                    GetAllAlbums(AlbumID, "0", "4", "", "0", AlbumTypeID);
                }
            }
        });
        e.stopImmediatePropagation();
    });

    $(document).on("click", ".OpenActivityAction", function () {
        var ActivityID = $(this).attr("ActivityID");
        $(".CancelActivity").attr("ActivityID", ActivityID);
    })



    $(document).on("click", ".CancelActivity", function () {
        var ActivityID = $(this).attr("ActivityID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Feed_Cancel_activity",
            data: { ActivityID: ActivityID },
            async: false,
            success: function (response) {
                M.toast({ html: "Event Cancelled" }, 1000);
            }
        })
    })

    $("#CoHostsFriends").scroll(function (e) {
        if ($("#CoHostsFriends").hasClass("open")) {
            var windowheight = $("#CoHostsFriends").height();
            var documentheight = $(this).find(".modal-content").height();
            var scrolltop = $("#CoHostsFriends").scrollTop();
            var x = windowheight + scrolltop + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $("#CoHostsFriends").find(".Forwardtofriends").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    SearchFriendsPartial("", "0", "1", PageNo, "20");
                }
            }
        }
    });

    $("#SearchFriend, #SearchFriendsForChat, #SearchFriendBroad, #SearchSuggestedBroadCast").keyup(function () {
        var SearchString = $(this).val();
        if (SearchString == "") {
            SearchFriendsPartial(SearchString, "0", "0", "1", "20");
        }
    });

    function GetAllAlbums(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum) {
        if (FeedChannelID == "0") {
            FeedChannelID = urlParam("FeedChannelID");
            if (FeedChannelID == null || FeedChannelID == "null" || FeedChannelID == "") {
                FeedChannelID = $("#user_FeedChannelID").val();
            }
        }
        if (PageID == undefined || PageID == "") {
            PageID = "1";
        }
        if (PageSize == undefined || PageSize == "") {
            PageSize = "20";
        }
        if (SearchString == undefined) {
            SearchString = "";
        }
        if (IncludePublicAlbum == undefined) {
            IncludePublicAlbum = "0";
        }
        if (ExcludeMediaAlbum == undefined) {
            ExcludeMediaAlbum = "0";
        }
        $http.get("/workplace/GetAllAlbums?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum + "&ExcludeMediaAlbum=" + ExcludeMediaAlbum).then(function mySuccess(response) {
            if (AlbumMode == "1") {
                if (AlbumTypeID == "1") {
                    $scope.AlbumDetails = response.data._AlbumDetails;
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemDetails = response.data._AlbumDetails;
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 1000)
                        CountLoad = 0;
                    }
                    else {
                        $scope.SavedItemDetails = $scope.SavedItemDetails.concat(response.data._AlbumDetails);
                        if (ExcludeMediaAlbum == "1") {
                            $scope.PageNoMusicPriPlaylist = response.data._AlbumDetails[0].PageNo;
                        }
                    }
                }
            }
            else if (AlbumMode == "2") {
                if (AlbumTypeID == "1") {
                    $scope.PhotosOfYou = response.data._AllPhotosAndUploads;
                    columnergrid();
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemRecents = response.data._AllPhotosAndUploads;
                        columnergrid();
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 3000)
                    }
                    else {
                        $scope.SavedItemRecents = $scope.SavedItemRecents.concat(response.data._AllPhotosAndUploads);
                    }
                }
            }
            else if (AlbumMode == "3") {
                $scope.AllPhotosAndUploads = response.data._AllPhotosAndUploads;
                columnergrid();
            }
            else if (AlbumMode == "4") {
                if (AlbumTypeID == "1") {
                    $scope.GetAllAlbumsSingle = response.data;
                    columnergrid();
                    if (response.data._AlbumDetails.length > 0) {
                        setTimeout(function () {
                            $(".tabs").tabs();
                            $("#upload_albums_tab_viewscreen").modal("open");
                            if (AlbumID == "0") {
                                $(".FeedBack_OfAlbum").addClass("hide-im");
                            }
                            else {
                                $(".FeedBack_OfAlbum").removeClass("hide-im");
                            }
                        }, 3000)
                    }
                    else {
                        $("#upload_albums_tab_viewscreen").modal("close");
                    }
                }
                else if (AlbumTypeID == "2" || AlbumTypeID == "4" || AlbumTypeID == "6") {
                    if (PageID == "1") {
                        $scope.GetAllCollectionSingle = response.data;
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 3000)
                        CountLoad = 0;
                    }
                    else {
                        $scope.GetAllCollectionSingle._AllPhotosAndUploads = $scope.GetAllCollectionSingle._AllPhotosAndUploads.concat(response.data._AllPhotosAndUploads);
                    }
                }
            }
            $(".CreateNewPlayListShowHide").removeClass("hide");
            $(".ShowHideAddDiv").removeClass("hide");
        });
    }

    function GetEventFeedDetail(FeedID) {
        var Result = "";

        var ContactID = $("#customer_applicant").val();
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=" + ContactID + "&EntityTypeID=&EntityID=&FeedChannelID=0&ContactID=&FeedBy=&PageNo=1&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=0&ObjectTypeID=0&Isposted=1&ExcludeContactID=&DateUpto=0",
            async: false,
            success: function (response) {
                if (response._AllFeeds.length > 0) {
                    $scope.ActivityFeedDetail = response._AllFeeds[0];
                    //$scope.ActivityFeedDetail._Feed_Like_Reactions.ShareCount;
                }

            }
        })
        return Result;
    }

    function getMonday(d) {
        d = new Date(d);

        var day = d.getDay();
        var diff = d.getDate() - day + (day == 0 ? -6 : 1); // adjust when day is sunday
        return new Date(d.setDate(diff));
    }
    function getSunday(d) {
        d = new Date(d);

        var day = d.getDay();
        var diff = d.getDate() - day + (day == 0 ? 6 : 1); // adjust when day is sunday
        diff = diff + 6;
        return new Date(d.setDate(diff));
    }
    //$scope.getthisweek = function () {
    //    //var currentdate = new window.Date();
    //    var FromDate = getMonday(new Date()); // Mon Nov 08 2010
    //    var fromMonth = FromDate.getMonth();
    //    fromMonth = parseInt(fromMonth) + 1;
    //    if (fromMonth < 10) {
    //        fromMonth = "0" + fromMonth;
    //    }
    //    var fromYear = FromDate.getFullYear();
    //    FromDate = FromDate.getDate();
    //    FromDate = fromMonth + "-" + FromDate + "-" + fromYear;
    //    var ToDate = getSunday(new Date(new Date));
    //    var toMonth = ToDate.getMonth();
    //    toMonth = parseInt(toMonth) + 1;
    //    if (toMonth < 10) {
    //        toMonth = "0" + toMonth;
    //    }
    //    var toYear = ToDate.getFullYear();
    //    ToDate = ToDate.getDate();
    //    ToDate = toMonth + "-" + ToDate + "-" + toYear;
    //    GetAllActivities(0, "0", "1", "20", "0", "0", "1", FromDate, ToDate);
    //}

    $(document).on("click", ".ShareUrl", function (e) {
        var GrpvShareobj = "";
        var Url = $(this).attr("Url");
        GrpvShareobj = { title: 'Event', text: "", url: Url }
        copyTextToClipboard(Url, 'Event Link')
        GrpvShare(GrpvShareobj);
    });
    $(document).on("click", ".not_interested", function (e) {
        var feedid = $(this).attr("feedid");
        $(".interestedbtn1[feedid ='" + feedid + "']").prop("checked", false);
    });
    $scope.getData = function () {
        var data = this.y;
        $scope.OptionPopup = data;
    }

    $(document).on("click", ".response_select", function (e) {
        //var Responseid = $(".response_select:checked").val();
        //var name = $(".response_select[value=" + Responseid + "]").attr("value");
        //$(".selected_response").html(name);
        $("#Yourresponse_popup").modal("close");
    });


    $(document).on("change", ".interestedbtn1", function (e) {
        var checked = $(this).prop("checked");
        var count = $(".InterestedCount").attr("count");
        var feedid = $(this).attr("feedid");


        $(".not_interested").attr("feedid", feedid);
        if (checked) {
            count = parseInt(count) + 1;
        }
        else {
            $(this).prop("checked", true);
            count = parseInt(count) - 1;
            $(".InterestedCount").html(count);
            $('#Yourresponse_popup').modal("open");
        }
        $(".InterestedCount").attr("count", count);

        //$(".InterestedCount").data('count', 0);
        //$(".interestedbtn2").trigger("click");
        //$(".InterestedCount").html(function () {
        //    var $this = $(this),
        //        count = $this.data('count') + 1;
        //    $this.data('count', count);
        //    return count;
        //});
    });


    $scope.IsGoing = 0;
    $(document).on("change", ".PollOptionCheckGroup", function () {
        var Type = $(this).attr("type");
        var FeedID = $(this).attr("FeedID");
        var FeedChannelID = "";
        var OptionText = $(this).attr("OptionText");
        var ActivityID = $(this).attr("ActivityID");
        var ResponsebyFeedChannelID = $("#user_FeedChannelID").val();
        var OptionID = "";
        var PaymentID = "0";
        var EntityID = $("#EntityID").val();
        var EntityTypeID = $("#EntityTypeID").val();
        var ContactID = $("#customer_applicant").val();
        var type = "Add";
        var activitytypeid = $(this).attr("activitytypeid");
        if (Type == "radio") {
            FeedChannelID = $(this).attr("FeedChannelID");
            ActivityID = $(this).attr("ActivityID");
            OptionID = $(this).attr("OptionID");
            type = "Add";
        }
        else {
            if ($(this).prop("checked") == true) {
                type = "Add";
                var selector = ".PollOptionCheckGroup[ActivityID='" + ActivityID + "']:checked";
                if (!ActivityID) {
                    ActivityID = "0";
                }
                ActivityID = parseInt(ActivityID);
                if (!ActivityID) {
                    selector = ".PollOptionCheckGroup:checked";
                }
                $(selector).each(function () {
                    if (FeedChannelID == "") {
                        FeedChannelID = $(this).attr("FeedChannelID");
                    }
                    else {
                        FeedChannelID = FeedChannelID + "," + $(this).attr("FeedChannelID");
                    }

                    if (OptionID == "") {
                        OptionID = $(this).attr("OptionID");
                    }
                    else {
                        OptionID = OptionID + "," + $(this).attr("OptionID");
                    }
                })
            }
            else {
                type = "Delete";
                FeedChannelID = $(this).attr("FeedChannelID");

                ActivityID = $(this).attr("ActivityID");

                OptionID = $(this).attr("OptionID");

            }
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Activity_Response",
            data: {
                FeedChannelID: FeedChannelID, ActivityID: ActivityID,
                ResponsebyFeedChannelID: ResponsebyFeedChannelID,
                OptionID: OptionID, PaymentID: PaymentID, type: type, ActivityTypeID: activitytypeid
            },
            async: false,
            success: function (response) {
                if ($rootScope.Activity_Setting.addeventstocalendar) {
                    if (OptionText == "Interested" || OptionText == "Attending")
                        window.location.href = "intent://AddToCalender&FeedChannelID=" + FeedChannelID + "&FeedID=" + FeedID + "&ActivityTypeID=" + activitytypeid
                            + "&ActivityID=" + ActivityID + "#Intent;scheme=https;";
                }
                GetAllActivitiesOnActivityID(FeedID, FeedChannelID, activitytypeid);
            }
        })
    });

    $(document).on("click", ".SelectEventFeed", function (e) {
        var FeedID = $(this).attr("FeedID");
        var feedchannelid = $(this).attr("feedchannelid");
        var ActivityTypeID = $(this).attr("ActivityTypeID");
        var ActivityID = $(this).attr("ActivityID");
        $('#gravine_browser').modal("open");
        $(".pageloader").addClass("showloader");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/EventSinglePage?FeedChannelID=" + feedchannelid + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID + "&ActivityID=" + ActivityID + "&PageFrom=iframe&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            setTimeout(function () {
                $(".pageloader").removeClass("showloader");
                $("iframe[name=gravine_browser]").contents().find(".BackIFrameActivity").removeClass("d-none");
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".BackIFrameActivity");
                $(backtohomefromiframe).click(function () {
                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                });
            }, 5000);
        }
    });
    //    $(document).on("change", ".CreateEvent_Input:checked", function (e) {
    //       $("#EventType_page").modal("open");
    //});

    $(document).on("click", "#toeventdetails_page", function (e) {
        $(".show_eventreview").addClass("hide");
        $(".EndDT").addClass("hide");

        var ActivityTypeID = $(".event_type:checked").val();
        var online_event_type = $(".online_event_type:checked").attr("chkType");
        var createventid = $(".CreateEvent_Input:checked").val();
        if (createventid == "Online") {
            if (!online_event_type) {

                M.toast({ html: "Please select event resource type." }, 1000);
                return false;

            }
        }
        else {
            if (!ActivityTypeID) {

                M.toast({ html: "Please select event resource type." }, 1000);
                return false;

            }
        }
        
            var currentdate = new window.Date();

        var Month = currentdate.getMonth();
        Month = month[Month];
        var Date = currentdate.getDate();

        //var NewDate = currentdate;
        //NewDate.setDate(NewDate.getDate() + 3);
        var EndDate = currentdate.setDate(currentdate.getDate() + 3);
        //var dd = NewDate.getDate();
        //var MM = NewDate.getMonth();
        //MM = month[MM];
        //var yyyy = NewDate.getFullYear();
        if (Date < 10) {
            Date = "0" + Date;
        }
        //if (EndDate < 10) {
        //    EndDate = "0" + EndDate;
        //}

        var year = currentdate.getFullYear();

        SearchFriendsPartial_Activity("", "0", "0", "1", "50");
        var StartDate = Month + " " + Date + ", " + year;

        var EndDate = Month + " " + EndDate + ", " + year;

        var ename = $("#Event_name").val();
        var discription = $(".Event_Description").val();
        var name = $scope.LoginInfo.loginInfo[0].name;
        var image = $scope.LoginInfo.loginInfo[0].image;
        $(".Login_User").html(name);
        $(".Login_UserImage").attr("src", image);

        var pid = $(".privacy_input:checked").text();
        var edate = $("#Event_sDate").val();
        var etime = $("#Event_sTime").val();
        var d3 = edate + " " + etime;
        var createventid = $(".CreateEvent_Input:checked").val();
        var location = $(".Location_Input:checked").val();
        var getlocation = createventid + " " + location;

        var offlocation = $(".EventAddress").html();

        var getofflocation = createventid + " " + offlocation;


        if (online_event_type == "Polls") {
            $("#Createpoll_page").modal("open");
            $(".EventCategoryDiv").addClass("hide");
            //$("#To_Location").removeAttr("href");
            //$("#To_Location").removeClass("modal-trigger");
            //$("#To_Location").attr("onclick", "openSlideScreenbox($('#EventDetailsDescription'))");
            $(".Edit_Poll").next().addClass("hide");
        }
        else {
            $(".EventCategoryDiv").removeClass("hide");
            $("#EventDetails_page").modal("open");
            $(".Edit_Poll").addClass("hide");
            //$("#To_Location").attr("href", "#ClassDetails_page");
            //$("#To_Location").addClass("modal-trigger");
            //$("#To_Location").removeAttr("onclick");

            $("#Event_sDate").val(StartDate);
            $("#Event_eDate").val(EndDate);
            $("#Event_sTime").val("12:00 AM");
            $("#Event_eTime").val("12:00 AM");

            $("#SetCohosts").attr("SelectAction", "SelectCoHosts");
            var ActivityTypeID = $(".event_type:checked").val();
            $(".btnCreateEvent").attr("ActivityTypeID", ActivityTypeID);
            var FeedChannelID = $("#user_FeedChannelID").val();
            if (urlParam("FeedChannelID")) {
                FeedChannelID = urlParam("FeedChannelID");
            }
            $(".btnCreateEvent").attr("FeedChannelID", FeedChannelID);

        }
        //UpdateToLocationButton();
        $scope.GetActivityCategory(ActivityTypeID);
    });
    $(document).on("click", "#SetCohosts[selectaction='SelectCoHosts']", function (e) {
        var Full_Name = "";
        var FeedChannelID = "";
        var contactid = "";
        $(".Forwardtofriends.select_img_link").each(function () {
            if (Full_Name == "") {
                Full_Name = $(this).attr("full_name").split(" ")[0];
                FeedChannelID = $(this).attr("FeedChannelID");
                contactid = $(this).attr("contactid");
            }
            else {
                Full_Name = Full_Name + ", " + $(this).attr("full_name").split(" ")[0];
                FeedChannelID = FeedChannelID + "," + $(this).attr("FeedChannelID");
                contactid = contactid + "," + $(this).attr("contactid");
            }

        });
        $(".setcohostName").html(Full_Name);
        $(".setcohostName").attr("FeedChannelID", FeedChannelID);
        $(".setcohostName").attr("contactid", contactid);
        $("#CoHostsFriends").modal("close");
    });
    $(document).on("change", ".select_category", function (e) {
        //UpdateToLocationButton();
    });
    function UpdateToLocationButton() {
        var CategoryTypeID = $(".select_category:checked").val();
        if (CategoryTypeID == "classes") {
            $("#To_Location").attr("href", "#ClassDetails_page");
            $("#To_Location").addClass("modal-trigger");
            $("#To_Location").removeClass("gonext_screen");
            //$(".toClasses").addClass("hide");
            //$(".toLocation").removeClass("hide");
        }
        else if (CategoryTypeID == "other_category") {
            $("#To_Location").removeAttr("href", "#ClassDetails_page");
            $("#To_Location").removeClass("modal-trigger");
            $("#To_Location").addClass("gonext_screen");

            //$(".toLocation").addClass("hide");
            //$(".toClasses").removeClass("hide");

        }
    }
    $(document).on("click", ".details_page", function (e) {

        $("#EventDetails_page").modal("open");


    });
    //$(document).on("click", "#To_Location", function (e) {
    //    $(".show_eventreview").addClass("hide");
    //    $(".to_classreview").addClass("hide");
    //    var CreateEvent_Input = $(".CreateEvent_Input:checked").attr("value");
    //    var online_event_type = $(".online_event_type:checked").attr("chkType");
    //    var ActivityTypeID = $(".event_type:checked").val();
    //    if (CreateEvent_Input == "Online") {
    //        if (online_event_type == "Polls" || online_event_type == "Online Events") {
    //            $("#InPerson_Location").addClass("hide");
    //            $(".EventShowhide").removeClass("hide");
    //            //$("#EventDetailsLocation").
    //        }
    //    }
    //    else if (ActivityTypeID == "2"
    //            || ActivityTypeID == "3" || ActivityTypeID == "5" || ActivityTypeID == "6" || ActivityTypeID == "7" || ActivityTypeID == "9") {
    //            $(".EventShowhide").addClass("hide");
    //            $(".addlink").addClass("hide");
    //            $("#InPerson_Location").removeClass("hide");
    //        }
    //        else if (ActivityTypeID == "4" || ActivityTypeID == "1" || ActivityTypeID == "8"
    //            || ActivityTypeID == "10" || ActivityTypeID == "11") {
    //            $("#InPerson_Location").addClass("hide");
    //            $(".EventShowhide").removeClass("hide");
    //    }
    //});
    //$(document).on("click", ".eventdetail", function (e) {
    //    $(".show_eventreview").addClass("hide");
    //});

    $(document).on("click", ".eventdetail", function (e) {
        $(".NormalSliderDeta").toggleClass("hide");
        $(".show_eventreview").toggleClass("hide");
        $(".eventnextShowhide").toggleClass("hide");
        $("#EventDetails_page").find(".screen_indicators").toggleClass("hide");
        /* $(".show_eventreview").addClass("hide");*/

    });

    $(document).on("click", ".eventlocation", function (e) {
        $(".NormalSliderLoc").toggleClass("hide");
        $(".show_eventreview").toggleClass("hide");
        $(".todescription").toggleClass("hide");
        $("#EventDetails_page").find(".screen_indicators").toggleClass("hide");
        /*$(".show_eventreview").addClass("hide");*/

    });
    $(document).on("click", ".nextbtn", function () {

        var btnType = $(this).attr("btnType");
        var screen_id = "";
        var CreateEvent_Input = $(".CreateEvent_Input:checked").attr("value");
        if (btnType == "EventDetail") {
            var event = $("#Event_name").val();
            if (event == "") {
                M.toast({ html: "Please enter event name." }, 200);
                return false;
            }
            var Sdate = $(".EventSDT").html().trim();

            if (Sdate == "Select") {
                M.toast({ html: "Please enter start date." }, 200);
                return false;
            }
            var Edate = $(".EventEDT").html().trim();
            var EndDateTime = $(".EndDateTime").attr("clicked");
            if (Edate == "Select" && EndDateTime == "yes") {
                M.toast({ html: "Please enter end date." }, 200);
                return false;
            }
            var Privacy = $(".privacy_input:checked").val();
            if (!Privacy) {
                M.toast({ html: "Please select event privacy." }, 200);
                return false;
            }
            var FeedChannelTitle = $("#EventChannel").html();
            if (!FeedChannelTitle) {
                M.toast({ html: "Please select channel." }, 200);
                return false;
            }
            $(".show_eventreview").addClass("hide");
            $(".to_classreview").addClass("hide");

            var online_event_type = $(".online_event_type:checked").attr("chkType");
            var ActivityTypeID = $(".event_type:checked").val();
            if (CreateEvent_Input == "Online") {
                if (online_event_type == "Polls" || online_event_type == "Online Events") {
                    $("#InPerson_Location").addClass("hide");
                    $(".EventShowhide").removeClass("hide");

                }
            }

            else if (ActivityTypeID == "2"
                || ActivityTypeID == "3" || ActivityTypeID == "5" || ActivityTypeID == "6" || ActivityTypeID == "7" || ActivityTypeID == "9") {
                $(".EventShowhide").addClass("hide");
                $(".addlink").addClass("hide");
                $("#InPerson_Location").removeClass("hide");
            }
            else if (ActivityTypeID == "4" || ActivityTypeID == "1" || ActivityTypeID == "8"
                || ActivityTypeID == "10" || ActivityTypeID == "11") {
                $("#InPerson_Location").addClass("hide");
                $(".EventShowhide").removeClass("hide");
            }

            var CategoryTypeID = $(".select_category:checked").val();
            if (CategoryTypeID == "classes") {
                $("#ClassDetails_page").modal("open");
            }
            else if (CategoryTypeID == "other_category") {
                
                    openSlideScreenbox($('#EventDetailsLocation'));
                

            }
        }


    });

    $(document).on("change", ".Location_Input", function () {
        var value = $(this).attr("value");
        if (value == "10" || value == "11") {
            $("#livewith_option").modal("open");
            $(".StartLive").attr("isEvent", "Yes");
            //$(".todescription").removeClass("gonext_screen");
            //$(".todescription").attr("onclick", "openSlideScreenbox($('#EventDeliveryMethod'))");
        }
        else if (value == "14" || value == "8") {
            $(".streamtext").html("Streams");
            if (value == "8") {
                $(".streamtext").html("Watch Party");
            }
            $("#Online_Location_Streams_popup").modal("open");
        }
        else if (value == "15") {
            $("#Online_Location_Others_popup").modal("open");
        }
        //else {
        //    //$(".todescription").addClass("gonext_screen");
        //    //$(".todescription").removeAttr("onclick");
        //}
        
    })
    $(document).on("click", ".eventdesc", function (e) {
        $(".NormalSliderDesc").toggleClass("hide");
        $(".show_eventreview").toggleClass("hide");
        $(".toevent").toggleClass("hide");
        /*$(".show_eventreview").addClass("hide");*/
        $("#EventDetails_page").find(".screen_indicators").toggleClass("hide");
    });

    $(document).on("click", ".classreview_detail", function (e) {
        $(".normalclassdetailback").toggleClass("hide");
        $(".to_classreview").toggleClass("hide");
        $(".To_ClassLocation").toggleClass("hide");
        /*$(".show_eventreview").addClass("hide");*/
        $("#ClassDetails_page").find(".screen_indicators").toggleClass("hide");
    });
    $(document).on("click", ".classreview_location", function (e) {
        $(".normalclasslocback").toggleClass("hide");
        $(".to_classreview").toggleClass("hide");
        $(".to_classmsg").toggleClass("hide");
        /*$(".show_eventreview").addClass("hide");*/
        $("#ClassDetails_page").find(".screen_indicators").toggleClass("hide");
    });

    $(document).on("click", ".linkoption", function (e) {
        var LinkTypeID = $(".link_input:checked").val();
        if (LinkTypeID == "linktype") {
            $("#linkurl").removeClass("hide");
           
        }
        else if (LinkTypeID == "othertype") {
            $("#otherthenlink").removeClass("hide");
            
        }
        $("#AddYourOwnLink_page").modal("close");
        $(".addlink").addClass("hide");
    });

    $(document).on("click", ".linkchange", function (e) {
        
        $("#linkurl").addClass("hide");
    });
    $(document).on("click", ".otherchange", function (e) {

        $("#otherthenlink").addClass("hide");
    });

    $(document).on("click", ".To_ClassLocation", function (e) {
        $(".to_classreview").addClass("hide");
        var ActivityTypeID = $(".event_type:checked").val();
        var online_event_type = $(".online_event_type:checked").attr("chkType");
        if (online_event_type == "Polls" || online_event_type == "Online Events") {
            $(".inperson_classlocation").addClass("hide");
            $(".online_classlocation").removeClass("hide");
        }
        else {
            $(".online_classlocation").addClass("hide");
            $(".inperson_classlocation").removeClass("hide");
        }
        var class_expectation = $(".class_expectation").val();
        var class_requirements = $(".class_requirements").val();
        if (!class_expectation || !class_requirements) {
            M.toast({ html: "Please enter additional class details" }, 200);
            return false;
        }
        openSlideScreenbox($('#HowwillStudentsJoin_slide'))
        

    });

    $(document).on("click", ".todescription", function () {
        //var location = $(".Location_Input:checked").val();
        //var ind = $scope.Crm_ActivityType.findIndex(x=>x.FeedActivityTypeID == location);
        //if (ind > -1) {
        //    location = $scope.Crm_ActivityType[i].FeedActivityType;
        //}
        var ActivityTypeID = $(".event_type:checked").val();
        var event_type = $(".online_event_type:checked").attr("chkType");
        if (event_type == "Polls") {
            ActivityTypeID = "1";
        }

        var OnlineActivityJoiningLink = "";
        var OnlineDeliveryMethod = "";
        //if (ActivityTypeID == "10" || ActivityTypeID == "11") {
        //    OnlineDeliveryMethod = $(".StartLive[isEvent='Yes']").find("input:checked").parent().attr("media_server");
        //    if (!OnlineDeliveryMethod) {
        //        M.toast({ html: "Please select delivery method to go live." }, 1000);
        //        return false;
        //    }
        //    $(".StartLive[isEvent='Yes']").removeAttr("isEvent");

        //}
        //else if (ActivityTypeID == "14" || ActivityTypeID == "8") {
        //    OnlineActivityJoiningLink = $(".txtEventStreams").val();
        //    if (!OnlineActivityJoiningLink) {
        //        M.toast({ html: "Please add external links first." }, 1000);
        //        return false;
        //    }
        //}
        //else if (ActivityTypeID == "15") {
        //    OnlineActivityJoiningLink = $(".txtEventOthers").val();
        //    M.toast({ html: "Please add details, how peoples will join the event." }, 1000);
        //    return false;
        //}
        openSlideScreenbox($('#EventDetailsDescription'))
    });

        $(document).on("click", "#Save_Poll", function (e) {


            var ActivityDetails = $(".Poll_Details").val();
            var ActivityQuestion = $(".Poll_Question").val();
            var AllowMembers = $("#PollAllowMember").prop("checked");
            if (AllowMembers == true) {
                AllowMembers = "1";
            }
            else {
                AllowMembers = "0";
            }
            var AllowPeopleOption = $("#PollAllowPeople").prop("checked");
            if (AllowPeopleOption == true) {
                AllowPeopleOption = "1";
            }
            else {
                AllowPeopleOption = "0";
            }
            var PaidPoll = $("#PollPaid").prop("checked");
            if (PaidPoll == true) {
                PaidPoll = "1";
            }
            else {
                PaidPoll = "0";
            }
            var ActivityCurrency = $("#PollCurrency").val();
            var ActivityAmount = $("#PollAmount").val();

            $("#EventDetails_page").modal("open");
            $(".EventCategoryDiv").addClass("hide");
            $("#Event_name").val(ActivityDetails);
            $("#Event_name").attr("disabled","disabled");
            var name = $("#user_name").val();
            var image = $("#user_image").val();
            $(".Login_User").html(name);
            $(".Login_UserImage").attr("src", image);
            var EventStartDate = $("#Event_sDate").val();

            var EventStartTime = $("#Event_sTime").val();

            var EventEndDate = $("#Event_eDate").val();
            var EventEndTime = $("#Event_eTime").val();
            $("#SetCohosts").attr("SelectAction", "SelectCoHosts");
            var ActivityTypeID = $(".event_type:checked").val();
            $(".btnCreateEvent").attr("ActivityTypeID", ActivityTypeID);
            var FeedChannelID = $("#user_FeedChannelID").val();
            $(".btnCreateEvent").attr("FeedChannelID", FeedChannelID);

        });
        //$(document).on("click", "#Online_Page", function (e) {
           // $("#EventType_page").modal("open");
       // });

    $(document).on("click", "#Online_Page", function (e) {
        $("#CreateEventsOnline_page").modal("open");
    });

        $(document).on("click", "#InPerson_Page", function (e) {
            $("#CreateEventsInperson_page").modal("open");
        });
        $(document).on("click", ".SaveStartDT", function (e) {

            var SDate = $("#Event_sDate").val();
            var STime = $("#Event_sTime").val();
            var d1 = SDate + " " + STime;
            $(".EventSDT").html(d1);
            $("#EventDetailsStartTimeDate_page").modal("close");
        });
        $(document).on("click", ".SaveEndDT", function (e) {

            var EDate = $("#Event_eDate").val();
            var ETime = $("#Event_eTime").val();
            var d2 = EDate + " " + ETime;
            $(".EventEDT").html(d2);
            $("#EventDetailsEndTimeDate_page").modal("close");
        });
        $(document).on("click", ".SavePrivacy", function (e) {
            var PrivacyTypeID = $(".privacy_input:checked").val();
            var name = $(".privacy_input[value=" + PrivacyTypeID + "]").attr("PName");
            $(".Privacy_Choose").html(name);
            $("#EventPrivacy_page").modal("close");
        });

        //$(document).on("click", ".SavePrivacy", function (e) {
        //    var PrivacyTypeID = $(".privacy_input:checked").val();
        //    var name = $(".privacy_input [value='" + PrivacyTypeID + "']").text();
        //    $(".Privacy_Choose").html(name);
        //    $("#EventPrivacy_page").modal("close")
        //});
        $(document).on("click", ".EventType_Input", function (e) {
            var name = $("#user_name").val();
            var image = $("#user_image").val();
            $(".Login_User").html(name);
            $(".Login_UserImage").attr("src", image);
        });
    $scope.ToEventDetails = function (e) {
        $(".show_eventreview").addClass("hide");
        
        
       var ActivityTypeID = $(".event_type:checked").val();
            $scope.GetActivityCategory(ActivityTypeID);
            var ename = $("#Event_name").val();
          
            var hname = $scope.LoginInfo.loginInfo[0].name;
            var host = "Hosted by" + " " + hname;
            var pid1 = $(".privacy_input:checked").val();
            var pid = $(".privacy_input[value=" + pid1 + "]").attr("PName");
            var edate = $("#Event_sDate").val();
            var etime = $("#Event_sTime").val();
        var d3 = edate + " " + etime;
        
            var createventid = $(".CreateEvent_Input:checked").val();
            var location = $(".Location_Input:checked").val();
            var ind = $scope.Crm_ActivityType.findIndex(x=>x.FeedActivityTypeID == location);
            if (ind > -1) {
                location = $scope.Crm_ActivityType[i].FeedActivityType;
            }
            var offlocation = $(".EventAddress").html();
            var getlocation = createventid + " " + location;
            var getofflocation = createventid + " " + offlocation;
            if (ActivityTypeID == "2"
                || ActivityTypeID == "3" || ActivityTypeID == "5" || ActivityTypeID == "6" || ActivityTypeID == "7" || ActivityTypeID == "9") {
                $(".SetLocation").html(getofflocation);

            }            
            else if (ActivityTypeID == "4" || ActivityTypeID == "1" || ActivityTypeID == "8"
                || ActivityTypeID == "10" || ActivityTypeID == "11" || ActivityTypeID == "12"
                || ActivityTypeID == "13" || ActivityTypeID == "14" || ActivityTypeID == "15") {
                $(".SetLocation").html(getlocation);
        }
        if (!$(".Event_Description").val()) {
            $(".setdescription").html('Add Description');
        }
        else {
            var discription = $(".Event_Description").val();
            $(".setdescription").html(discription);
            }
        
        if (!$(".class_expectation").val()) {
            $(".setexpectation").html('Add Description');
        }
        else {
            var expectation = $(".class_expectation").val();
            $(".setexpectation").html(expectation);
        }
       
            $(".setprivacy").html(pid);
            $(".seteventname").html(ename);
            $(".setdatetime").html(d3);
           
        $(".setcohostname").html(host);
        
    };

    $(document).on("click", ".to_classmsg", function () {
        var ename = $("#Event_name").val();
        var hname = $scope.LoginInfo.loginInfo[0].name;
        var classmsg = "Hellow! I'm" + " " + hname + " " + "and I'll be your instructor for" + " " + ename;
        $(".ClassMsg").html(classmsg);
    });
    
        $(document).on("change", "#Pollpaid", function () {
            if ($(this).prop("checked") == false) {
                $("#PollCurrency").attr("disabled", "disabled");
                $("#PollAmount").attr("disabled", "disabled");
            }
            else {
                $("#PollCurrency").removeAttr("disabled");
                $("#PollAmount").removeAttr("disabled");
            }
        })
   
        $(document).on("change", "#Event_CoverPhoto", function () {
            var path = [];
            resizePhotos(this).then((response) => {
                for (var i = 0; i < $("#Event_CoverPhoto").get(0).files.length; ++i) {
                    path.pussetcohostnameh(URL.createObjectURL($("#Event_CoverPhoto").get(0).files[i]));
                    $("#Event_CoverPhotoSrc").attr("src", path[i]);
                }
            })
        });

        //$(document).on("click", ".EventType_Input", function (e) {
        //    if ($(this).prop("checked")) {
        //        $("#EventDetails_page").modal("open");
        //    }
        //});
    $(document).on("click", ".EndDateTime", function (e) {
       /* EndDT*/
        $(".EndDT").toggleClass("hide");
      /*  $(".EndDT").removeClass("hide");*/
    });

    $scope.Save_ActivitySettings = function (e) {

        var FeedChannelID = $("#user_FeedChannelID").val();
        var Latitude = $("#LocationAutoComplete").attr("Latitude");
        if (Latitude == undefined) {
            Latitude = "0.00";
        }
        var Longitude = $("#LocationAutoComplete").attr("Longitude");
        if (Longitude == undefined) {
            Longitude = "0.00";
        }
        var Place = $("#LocationAutoComplete").attr("Address");

        var CityID = $("#LocationAutoComplete").attr("CityID");
        var LocalityID = $("#LocationAutoComplete").attr("LocalityID");
        
        //var LocalityID = GetLocalityID(Place);
        var AddEventsToCalendar = $("#Add_eventToCalender").prop("checked");
        if (AddEventsToCalendar == true) {
            AddEventsToCalendar = "1";
        }
        else {
            AddEventsToCalendar = "0";
        }
        var GetRelevantActivitiesNotification = $("#Get_NotificationActivities").prop("checked");
        if (GetRelevantActivitiesNotification == true) {
            GetRelevantActivitiesNotification = "1";
        }
        else {
            GetRelevantActivitiesNotification = "0";
        }
        var GetRelevantResponsesNotification = $("#Get_NotificationResponses").prop("checked");
        if (GetRelevantResponsesNotification == true) {
            GetRelevantResponsesNotification = "1";
        }
        else {
            GetRelevantResponsesNotification = "0";
        }
         crm_insert_feed_activity_settings(FeedChannelID, CityID, LocalityID, AddEventsToCalendar, GetRelevantActivitiesNotification, GetRelevantResponsesNotification,"Insert")
    }
    
    $scope.Event_Create = function () {
        var ActivityTypeID = $(".event_type:checked").val();
        var event_type = $(".online_event_type:checked").attr("chkType");
        if (event_type == "Polls") {
            ActivityTypeID = "1";
        }
        var ActivityImagePath = "";
        var ActivityDetails = $("#Event_name").val();
        var AllowMembers = "0";
        var AllowPeopleOption = "0";
        var PaidPoll = "0";
        var ActivityCurrency = "";
        var ActivityAmount = "";

        var EventStartDate = $("#Event_sDate").val();
        EventStartDate = EventStartDate.replace(",", "").split(" ");
        //EventStartDate =["Jul","25","2022"]
        var startMonth = month.findIndex(x => x == EventStartDate[0]);
        startMonth = startMonth + 1;
        var startDate = EventStartDate[1];
        var startYear = EventStartDate[2];
        EventStartDate = startMonth + "-" + startDate + "-" + startYear;
        var EventStartTime = $("#Event_sTime").val();
        var ActivityStartDate = EventStartDate + " " + EventStartTime;

        var EventEndDate = $("#Event_eDate").val();
        EventEndDate = EventEndDate.replace(",", "").split(" ");
        var endMonth = month.findIndex(x => x == EventEndDate[0]);
        endMonth = endMonth + 1;
        var endDate = EventEndDate[1];
        var endYear = EventEndDate[2];
        EventEndDate = endMonth + "-" + endDate + "-" + endYear;
        var EventEndTime = $("#Event_eTime").val();
        var ActivityEndDate = EventEndDate + " " + EventEndTime;

        var FeedVisibilityID = $(".privacy_input:checked").val();
        if (FeedChannelParticiapntTypeID == "7" || FeedChannelParticiapntTypeID == "9" || !FeedVisibilityID) {
            FeedVisibilityID = "4";
        }
        else if (FeedChannelParticiapntTypeID == "15") {
            FeedVisibilityID = "3";
        }
        
        var OnlineActivityJoiningLink = "";
        var OnlineDeliveryMethod = "";
        if (ActivityTypeID == "10" || ActivityTypeID == "11") {
            OnlineDeliveryMethod = $(".StartLive[isEvent='Yes']").find("input:checked").parent().attr("media_server");
            $(".StartLive[isEvent='Yes']").removeAttr("isEvent");
        }
        else if (ActivityTypeID == "14" || ActivityTypeID == "8") {
            OnlineActivityJoiningLink = $(".txtEventStreams").val();
            if (!OnlineActivityJoiningLink) {
                M.toast({ html: "Please add external links first." }, 1000);
                return false;
            }
        }
        else if (ActivityTypeID == "15") {
            OnlineActivityJoiningLink = $(".txtEventOthers").val();
            if (!OnlineActivityJoiningLink) {
                M.toast({ html: "Please add details, how peoples will join the event." }, 1000);
                return false;
            }
            
        }
        var ActivityDescription = $(".Event_Description").val();
        var FeedChannelID = $(".btnCreateEvent").attr("FeedChannelID");
        var FeedChannelParticiapntTypeID = $(".btnCreateEvent").attr("FeedChannelParticiapntTypeID");
        if (FeedChannelParticiapntTypeID == "7" || FeedChannelParticiapntTypeID == "9") {
            FeedVisibilityID = "4";
        }
        else if (FeedChannelParticiapntTypeID == "15") {
            FeedVisibilityID = "3";
        }
        var ActivityCategoryID = $(".SelectInBoxEle:checked").attr("value");

        var Latitude = $("#LocationAutoComplete").attr("Latitude");
        if (Latitude == undefined) {
            Latitude = "0.00";
        }
        var Longitude = $("#LocationAutoComplete").attr("Longitude");
        if (Longitude == undefined) {
            Longitude = "0.00";
        }
        var Place = $("#LocationAutoComplete").attr("Address");
        var GuestCanInvite = "";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if ($("#Guest_InviteFriends").prop("checked") == true) {
            GuestCanInvite = 1;
        }
        else {
            GuestCanInvite = 0;
        }
        var Attendees = "0";
        var TicketLink = $("#Ticket_Link").val();

        var OnlyAdminCanPost = $("#Only_Host").prop("checked");
        if (OnlyAdminCanPost == true) {
            OnlyAdminCanPost = "1";
        }
        else {
            OnlyAdminCanPost = "0";
        }
        var PostToBeApprovedByAdmin = $("#Host_Approval").prop("checked");
        if (PostToBeApprovedByAdmin == true) {
            PostToBeApprovedByAdmin = "1";
        }
        else {
            PostToBeApprovedByAdmin = "0";
        }
        var activityID = $(this).attr("ActivityID");
        if (activityID == undefined) {
            activityID = "0";
        }

        var id = "";
        $(".Forwardtofriends.select_img_link").each(function () {
            if (id == "") {
                id = $(this).attr("feedchannelid");
            }
            else {
                id = id + "," + $(this).attr("feedchannelid");
            }
        })
        var CohostsFeedChannelID = id;
        if (!CohostsFeedChannelID) {
            CohostsFeedChannelID = LoginFeedChannelID;
        }
        else {
            CohostsFeedChannelID = LoginFeedChannelID + "," + CohostsFeedChannelID;
        }
        var EventPassword = "";
        var ActivityQuestion = "";
        if (ActivityTypeID == "1") {
            ActivityDetails = $(".Poll_Details").val();
            ActivityQuestion = $(".Poll_Question").val();
            AllowMembers = $("#PollAllowMember").prop("checked");
            if (AllowMembers == true) {
                AllowMembers = "1";
            }
            else {
                AllowMembers = "0";
            }
            AllowPeopleOption = $("#PollAllowPeople").prop("checked");
            if (AllowPeopleOption == true) {
                AllowPeopleOption = "1";
            }
            else {
                AllowPeopleOption = "0";
            }
            PaidPoll = $("#PollPaid").prop("checked");
            if (PaidPoll == true) {
                PaidPoll = "1";
            }
            else {
                PaidPoll = "0";
            }
            ActivityCurrency = $("#PollCurrency").val();
            ActivityAmount = $("#PollAmount").val();

        }
        var CategoryTypeID = $(".select_category:checked").val();
        if (CategoryTypeID == "classes" && event_type != "Polls") {
            var ClassCategoryID = $(".SelectInBoxEle:checked").attr("value");
            var WhattoExpect = $(".class_expectation").val();
            var Requirements = $(".class_requirements").val();
            $scope.Class.ClassCategoryID = ClassCategoryID;
            $scope.Class.WhattoExpect = WhattoExpect;
            $scope.Class.Requirements = Requirements;
            $scope.Class.LinkedGroupFeedChannelIDs = $scope.GroupFeedChannelID;
        }
        var btnType = $(".btnCreateEvent").attr("btnType");

        var IsMessageFeed = 0;
        if (btnType == "Message") {
            IsMessageFeed = 1;
            FeedChannelID = $(".btnCreateEvent").attr("SendToFeedChannelID");
        }
        if (!ActivityCategoryID) {
            ActivityCategoryID = "0";
        }
        insert_Activity_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidPoll, ActivityCurrency, ActivityAmount,
            ActivityStartDate, ActivityEndDate, AllowPeopleOption, AllowMembers, FeedVisibilityID, "",
            "", "", "", "", Place, Latitude, Longitude,
            "", GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost,
            PostToBeApprovedByAdmin, EventPassword, "0", "New", OnlineDeliveryMethod, ActivityCategoryID, OnlineActivityJoiningLink, CategoryTypeID, IsMessageFeed);

    }

    
    
    $scope.Class = {}
    function insert_Activity_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidActivity, Currency, ParticipationAmount,
            ScheduleDateTime, ExpiryDateTime, AllowMultipleAnswers, AddOptionbyOthers, FeedVisibilityID, VisibilityExceptFriendList,
            VisibilitySpecificFriendList, CustomFriendListID, ObjectSourceID, MemberContactID, Place, Latitude, Longitude,
            ActivityQuestion, GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost,
            PostToBeApprovedByAdmin, EventPassword, CoHostOption, EventTypeToCreate, OnlineDeliveryMethod, ActivityCategoryID,
            OnlineActivityJoiningLink, CategoryTypeID,IsMessageFeed) {
            var FeedID = "";
            var ActivityID = "";
            $.ajax({
                type: "GET",
                url: "/workplace/crm_insert_feed_Activities",
                data: {
                    FeedChannelID: FeedChannelID,
                    ActivityTypeID: ActivityTypeID,
                    ActivityDescription: ActivityDescription,
                    ActivityDetails: ActivityDetails,
                    PaidActivity: PaidActivity,
                    Currency: Currency,
                    ParticipationAmount: ParticipationAmount,
                    ScheduleDateTime: ScheduleDateTime.trim(),
                    ExpiryDateTime: ExpiryDateTime.trim(),
                    AllowMultipleAnswers: AllowMultipleAnswers,
                    AddOptionbyOthers: AddOptionbyOthers,
                    FeedVisibilityID: FeedVisibilityID,
                    VisibilityExceptFriendList: VisibilityExceptFriendList,
                    VisibilitySpecificFriendList: VisibilitySpecificFriendList,
                    CustomFriendListID: CustomFriendListID, ActivityQuestion: ActivityQuestion,
                    CoHostsFeedChannelID: CohostsFeedChannelID,
                    GuestCanInviteFriends: GuestCanInvite, Attendees: Attendees, activityID: activityID,
                    TicketLink: TicketLink, OnlyAdminCanPost: OnlyAdminCanPost,
                    PostToBeApprovedByAdmin: PostToBeApprovedByAdmin,
                    IsPosted: "1",
                    EventPassword: EventPassword,
                    CoHostOption: CoHostOption, FeedID: "0", OnlineDeliveryMethod: OnlineDeliveryMethod,
                    ActivityCategoryID: ActivityCategoryID, OnlineActivityJoiningLink: OnlineActivityJoiningLink,
                    IsMessageFeed: IsMessageFeed
                },
                async: false,
                success: function (response) {                    
                    $("#CreateEvent").removeAttr("ActivityID");
                    response = response.split("-");
                    FeedID = response[0];
                    M.toast({ html: "Event Created Successfully." }, 1000);
                    ActivityID = response[1];
                    var LocalityID = GetLocalityID(Place);
                    var PlaceID = GetPlaceID(Latitude, Longitude);
                    var PlaceName = $("#LocationAutoComplete").val();
                    //if (OnlineDeliveryMethod != "" && OnlineDeliveryMethod != null && OnlineDeliveryMethod != undefined && OnlineDeliveryMethod != "0") {
                    //    return false;
                    //}
                    if ($rootScope.Activity_Setting.addeventstocalendar) {
                        window.location.href = "intent://AddToCalender&FeedChannelID=" + FeedChannelID + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID
                            + "&ActivityID=" + ActivityID + "#Intent;scheme=https;";
                    }
                    Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, PlaceID, "0", PlaceName);
                    if (CategoryTypeID == "classes" && ActivityTypeID!="1") {
                        var ClassCategoryID = $scope.Class.ClassCategoryID;
                        var WhattoExpect = $scope.Class.WhattoExpect;
                        var Requirements = $scope.Class.Requirements;
                        var LinkedGroupFeedChannelIDs = $scope.Class.LinkedGroupFeedChannelIDs;
                        $scope.Insert_FeedClass_Information("Insert", FeedChannelID, ActivityID, ClassCategoryID, WhattoExpect, Requirements, LinkedGroupFeedChannelIDs)
                    }


                    if ( ActivityTypeID == "1") {
                        $(".PollsOption").each(function (i) {
                            crm_insert_Feed_Activity_Option(FeedChannelID, ActivityID, i + 1, $(this).val(), "Add");
                        });
                    }
                    if (EventTypeToCreate == "New") {
                        //if (ActivityTypeID == "1") {
                        //    UploadActivityFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID);
                        //}
                        
                        //else if (ActivityTypeID == "2" || ActivityTypeID == "4"
                        //    || ActivityTypeID == "5" || ActivityTypeID == "6"
                        //    || ActivityTypeID == "7" || ActivityTypeID == "8"
                        //    || ActivityTypeID == "10" || ActivityTypeID == "11"
                        //     || ActivityTypeID == "12" || ActivityTypeID == "13"
                        //     || ActivityTypeID == "14" || ActivityTypeID == "15") {
                            UploadActivityEventFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID, ActivityTypeID, CohostsFeedChannelID, ActivityDetails, ScheduleDateTime);
                        //}
                    }
                    else {
                        var SingleEvent = $scope.GetAllActivitiesOnActivityID[0];
                        var FeedObjectFilePath = SingleEvent.ActivityImagePath;
                        var NewFeedID = FeedID;
                        var OldFeedID = SingleEvent.FeedID;
                        var FeedObjectTypeID = "";
                        if (ActivityTypeID == "1") {
                            FeedObjectTypeID = "17";
                        }
                        else if (ActivityTypeID == "2") {
                            FeedObjectTypeID = "18";
                        }
                        if (ActivityTypeID == "4") {
                            FeedObjectTypeID = "32";

                        }
                        else if (ActivityTypeID == "5") {
                            FeedObjectTypeID = "33";
                        }
                        else if (ActivityTypeID == "6") {
                            FeedObjectTypeID = "34";
                        }
                        else if (ActivityTypeID == "7") {
                            FeedObjectTypeID = "35";
                        }
                        else if (ActivityTypeID == "8") {
                            FeedObjectTypeID = "38";
                        }
                        CopyImageFromOneFolderToSecond(FeedObjectFilePath.replace("https://cdn.grapevine.work/grapevine.work", ""), NewFeedID, OldFeedID, FeedObjectTypeID, ActivityID);
                        UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
                        GetAllActivitiesOnActivityID(FeedID, FeedChannelID, ActivityTypeID, ActivityID);
                        Get_Feed_FileObjectPathJson("0", "0", ActivityID);
                    }
                    //$("#event_create_tab_create_poll").modal("close");
                    

                    $("#CreateEvents_page").modal("close");
                    $("#CreateEventsInperson_page").modal("close");
                    $("#EventDetails_page").modal("close");
                    $("#ClassDetails_page").modal("close");
                    $("#CreateEventsOnline_page").modal("close");


                    $('#gravine_browser').modal("open");
                    $(".pageloader").addClass("showloader");
                    $("iframe[name=gravine_browser]").attr("src", "/workplace/EventSinglePage?FeedChannelID=" + FeedChannelID + "&FeedID=" + FeedID +
                        "&ActivityTypeID=" + ActivityTypeID + "&ActivityID=" + ActivityID + "&PageFrom=iframe&backpage=" + window.location.href);
                    $("body").css("overflow", "hidden");
                    document.getElementById('gravine_browser_iframe').onload = function () {
                        setTimeout(function () {
                            $(".pageloader").removeClass("showloader");
                            $("iframe[name=gravine_browser]").contents().find(".BackIFrameActivity").removeClass("d-none");
                            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".BackIFrameActivity");
                            $(backtohomefromiframe).click(function () {
                                $("body").css("overflow", "scroll");
                                $("#gravine_browser_iframe").html("");
                                $(".pageloader").removeClass("showloader");
                                $('#gravine_browser').modal("close");
                            });
                        }, 5000);
                    }

                }
            });
            return FeedID + "-" + ActivityID;
        }

   
        function Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, PlaceID, CheckInFlag, PlaceName) {
            $.ajax({
                type: "GET",
                url: "/workplace/crm_insert_feed_location",
                data: { FeedID: FeedID, Longitude: Longitude, Latitude: Latitude, LocalityID: LocalityID, Place: Place, PlaceID: PlaceID, CheckInFlag: CheckInFlag, PlaceName: PlaceName },
                async: false,
                success: function (response) {
                }
            })
    }

    //function Insert_FeedClass_Information(ActionType, FeedChannelID, ClassCategoryID, WhattoExpect, Requirements, LinkedGroupFeedChannelIDs) {
    //    $.ajax({
    //        type: "INSERT",
    //        url: "/workplace/crm_insert_feed_activity_classes_information",
    //        data: { Action: ActionType, FeedChannelID: FeedChannelID, ActivityID: ActivityID, ClassCategoryID: "0", WhattoExpect: WhattoExpect, Requirements: Requirements, LinkedGroupFeedChannelIDs: LinkedGroupFeedChannelIDs },
    //        async: false,
    //        success: function (response) {
    //        }
    //    })
    //}

        function GetLocalityID(Place) {
            var LocalityID = "";
            $.ajax({
                type: "GET",
                url: "https://www.oxyzenhomes.com/RentalApp/Property/FindLocalityCity",
                data: { country: "", state: "", City: "", Locality: "", Pincode: "", address: Place },
                async: false,
                success: function (response) {
                    LocalityID = response.LocalityID;
                }
            });
            return LocalityID;
        }
        function GetPlaceID(Latitude, Longitude) {
            var PlaceID = "";
            $.ajax({
                type: "GET",
                url: "/workplace/GetPlaceID",
                data: { Latitude: Latitude, Longitude: Longitude, Place: "", FeedID: "", LocalityID: "", CheckInFlag: "1", PlaceName: "" },
                async: false,
                success: function (response) {
                    PlaceID = response;
                }
            });
            return PlaceID;
        }
        $scope.Insert_FeedClass_Information = function (ActionType, FeedChannelID, ActivityID, ClassCategoryID, WhattoExpect, Requirements, LinkedGroupFeedChannelIDs) {
            $.ajax({
                type:"GET",
                url: "/workplace/crm_insert_feed_activity_classes_information",
                data: {
                    ActionType: ActionType, FeedChannelID: FeedChannelID, ActivityID: ActivityID,
                    ClassCategoryID: ClassCategoryID, WhattoExpect: WhattoExpect, Requirements: Requirements,
                    LinkedGroupFeedChannelIDs: LinkedGroupFeedChannelIDs
                },
                async: false,
                success: function (response) {
                    if (ActionType == "Get") {
                        var obj = $.parseJSON(response.ActionResult.result);
                        $scope.Get_ClassInfo = obj.table;
                    }
                    else if (ActionType == "Insert") {
                        $scope.Insert_FeedClass_Information("Get", FeedChannelID, ActivityID, ClassCategoryID, WhattoExpect, Requirements, LinkedGroupFeedChannelIDs);
                    }
                }
            })
        //$http.get("/workplace/crm_insert_feed_activity_classes_information?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&ActivityID=" + ActivityID +
        //    "&ClassCategoryID=" + ClassCategoryID + "&WhattoExpect=" + WhattoExpect + "&Requirements=" + Requirements +
        //    "&LinkedGroupFeedChannelIDs=" + LinkedGroupFeedChannelIDs).then(function mySuccess(response) {
        //        if (ActionType == "get") {
        //            var obj = $.parseJSON(response.data.ActionResult.result);
        //            $scope.Get_ClassInfo = obj.table;
        //        }
        //        else if (ActionType == "Insert") {
        //            $scope.Insert_FeedClass_Information("Get", FeedChannelID, ActivityID, ClassCategoryID, WhattoExpect, Requirements, LinkedGroupFeedChannelIDs);
        //        }
        //    });
    }
        function crm_insert_Feed_Activity_Option(FeedChannelID, ActivityID, OptionID, OptionText, ActionType, FeedID, activitytypeid) {
            $.ajax({
                type: "GET",
                url: "/workplace/crm_insert_Feed_Activity_Option",
                data: { FeedChannelID: FeedChannelID, ActivityID: ActivityID, OptionID: OptionID, OptionText: OptionText, ActionType: ActionType },
                async: false,
                success: function (response) {
                    GetAllActivitiesOnActivityID(FeedID, FeedChannelID, activitytypeid);
                }
            })
        }
        function UploadActivityFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID, ActivityTypeID) {
            if (window.FormData !== undefined) {
                var extn = [];
                var fileUpload = $("#PollobjectFile").get(0);
                var files = fileUpload.files;
                var fileData = new FormData();
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);
                    extn.push(files[i].name.split(".")[1]);
                }
                if (files.length > 0) {
                    if ($("#PollImages").attr("FileName") != files[0].name) {
                        $.ajax({
                            cache: false,
                            type: "POST",
                            url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
                            data: fileData,
                            processData: false,
                            contentType: false,
                            complete: function (response) {
                                response = JSON.parse(response.responseText);
                                $.each(response, function (i) {
                                    url = response[i].FileUrl;
                                    var ImageFileLength = response[i].ImageFileLength;
                                    var FeedObjectTypeID1 = response[i].FeedObjectTypeID;
                                    FeedObjectTypeID1 = extn[i];
                                    if (extn == "jpg" || extn == "jpeg" || extn == "png") {
                                        FeedObjectTypeID1 = "31";
                                    }
                                    else if (extn == "mp4" || extn == "mkv" || extn == "gif" || extn == "3gp" || extn == "wmv" || extn == "webm" || extn == "m4v") {
                                        FeedObjectTypeID1 = "31";
                                    }
                                    else if (extn == "xlsx" || extn == "xls" || extn == "doc" || extn == "docx" || extn == "ppt" || extn == "pptx" || extn == "txt" || extn == "pdf") {
                                        FeedObjectTypeID1 = "10";
                                    }
                                    else if (extn == "mp3" || extn == "m4a") {
                                        FeedObjectTypeID1 = "13";
                                    }
                                    
                                });
                            }
                        });
                    }
                }
            }
        }
        function UploadActivityEventFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID, ActivityTypeID, CohostsFeedChannelID, ActivityDetails, ScheduleDateTime) {
            if (window.FormData !== undefined) {
                var extn = [];
                var FeedObjectTypeID = "";
                if (ActivityTypeID == "1") {
                    FeedObjectTypeID = "17";
                }
                else if (ActivityTypeID == "2") {
                    FeedObjectTypeID = "18";
                }
                if (ActivityTypeID == "4") {
                    FeedObjectTypeID = "32";
                }
                else if (ActivityTypeID == "5") {
                    FeedObjectTypeID = "33";
                }
                else if (ActivityTypeID == "6") {
                    FeedObjectTypeID = "34";
                }
                else if (ActivityTypeID == "7") {
                    FeedObjectTypeID = "35";
                }
                else if (ActivityTypeID == "8") {
                    FeedObjectTypeID = "38";
                }
                else if (ActivityTypeID == "10") {
                    FeedObjectTypeID = "57";
                }
                else if (ActivityTypeID == "11") {
                    FeedObjectTypeID = "105"; 
                }
                
                else if( ActivityTypeID == "12")
                {
                    FeedObjectTypeID = "110";
                }
                else if(ActivityTypeID == "13")
                {
                    FeedObjectTypeID = "32";
                }
                else if(ActivityTypeID == "14")
                {
                    FeedObjectTypeID = "20";
                }
                else if (ActivityTypeID == "15") {
                    FeedObjectTypeID = "111";
                }
                var fileUpload = $("#EventFiles").get(0);
                var files = [];
                if (fileUpload) {
                    files = fileUpload.files;
                }
                if (files.length == 0) {
                    fileUpload = $("#fileUploadRoom").get(0);
                    if (fileUpload) {
                        files = fileUpload.files;
                    }
                    if (files.length == 0) {
                        fileUpload = $("#EventFiles1").get(0);
                        if (fileUpload) {
                            files = fileUpload.files;
                        }
                    }
                }
                var fileData = new FormData();
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);
                    extn.push(files[i].name.split(".")[1]);
                }
                if (files.length > 0) {
                    if ($("#EventImage").attr("FileName") != files[0].name) {
                        $.ajax({
                            cache: false,
                            type: "POST",
                            url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
                            data: fileData,
                            processData: false,
                            contentType: false,
                            async:false,
                            complete: function (response) {
                                response = JSON.parse(response.responseText);
                                $.each(response, function (i) {
                                    url = response[i].FileUrl;
                                    var ImageFileLength = response[i].ImageFileLength;
                                    var FeedObjectTypeID1 = response[i].FeedObjectTypeID;
                                    extn1 = extn[i];
                                    if (extn1 == "jpg" || extn1 == "jpeg" || extn1 == "png") {
                                        FeedObjectTypeID1 = "31";
                                    }
                                    else if (extn1 == "mp4" || extn1 == "mkv" || extn1 == "gif" || extn1 == "3gp" || extn1 == "wmv" || extn1 == "webm" || extn1 == "m4v") {
                                        FeedObjectTypeID1 = "31";
                                    }
                                    else if (extn1 == "xlsx" || extn == "xls" || extn1 == "doc" || extn1 == "docx" || extn1 == "ppt" || extn1 == "pptx" || extn1 == "txt" || extn1 == "pdf") {
                                        FeedObjectTypeID1 = "10";

                                    }
                                    else if (extn1 == "mp3" || extn1 == "m4a") {
                                        FeedObjectTypeID1 = "13";
                                    }
                                    if (ActivityTypeID == "4") {
                                        var LoginName = $("#user_name").val();
                                        var Message = "You are invited to join the meeting in Room " + ActivityDetails + " by " + LoginName + ". Join the meeting at " + ScheduleDateTime + "!" + url;
                                        var LoginFeedChannelID = $("#user_FeedChannelID").val();
                                        var Signal = "!500.MEET." + LoginFeedChannelID + ".ms." + FeedID;
                                        var NotifToFeedChannel = CohostsFeedChannelID.split(",");
                                        $.each(NotifToFeedChannel, function (i) {
                                            if (NotifToFeedChannel[i] != LoginFeedChannelID) {

                                                SendMessageNotification(LoginFeedChannelID, NotifToFeedChannel[i], Message, Signal.replace("!", "#"), FeedID, "0", url, ActivityDetails)

                                            }
                                        });

                                    }
                                    crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, ObjectSourceID, "0.0", "0");
                                    UpdateCrmFeedObjectTypeID(FeedObjectTypeID1, FeedID);
                                    $.ajax({
                                        type: "GET",
                                        url: "/workplace/UpdatePollImageActivityTypeID",
                                        data: { FeedObjectTypeID: FeedObjectTypeID, ActivityImagePath: url.replace("https://cdn.grapevine.work/grapevine.work", ""), ActivityID: ActivityID, FeedID: FeedID },
                                        async: false,
                                        success: function () {
                                        }
                                    })
                                });

                            }
                        });
                    }
                }
            }
        }
        function CopyImageFromOneFolderToSecond(FeedObjectFilePath, NewFeedID, FeedID, FeedObjectTypeID, ActivityID) {
            $.ajax({
                type: "GET",
                url: "/workplace/CopyImageFromOneFolderToSecond",
                data: { FeedObjectFilePath: FeedObjectFilePath, NewFeedID: NewFeedID, FeedID: FeedID },
                async: false,
                success: function (response) {
                    $.ajax({
                        type: "GET",
                        url: "/workplace/UpdatePollImageActivityTypeID",
                        data: { FeedObjectTypeID: FeedObjectTypeID, ActivityImagePath: response.replace("https://cdn.grapevine.work/grapevine.work", ""), ActivityID: ActivityID, FeedID: NewFeedID },
                        async: false,
                        success: function () {
                        }
                    });
                }
            })
        }
        function UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID) {
            $.ajax({
                type: "GET",
                url: "/workplace/UpdateCrmFeedObjectTypeID",
                data: { FeedObjectTypeID: FeedObjectTypeID, FeedID: FeedID },
                async: false,
                success: function (response) {
                }
            })
        }
        function GetAllActivitiesOnActivityID(FeedID, feedchannelid, ActivityTypeID, ActivityID) {
            $http.get("/workplace/GetAllActivities?FeedChannelID=" + feedchannelid + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID).then(function mySuccess(response) {
                $scope.GetAllActivitiesOnActivityID = response.data;
                crm_get_feed_storage_files(feedchannelid, ActivityID, "3", "0", "0", "0", "1", "10");
                if (response.data.length > 0) {
                    $.each(response.data, function (i) {
                        EventMap(response.data[i]._crm_FeedLocation.Latitude, response.data[i]._crm_FeedLocation.Longitude);
                    })
                }
                if (ActivityID != "0") {
                    InsertCheckList("Get", feedchannelid, ActivityID, "0", "", "0", "0");
                    GetAllFeedsDetailsForJson("0", feedchannelid, "0", "10", "", "0", ActivityID);
                }

                setTimeout(function () {
                    $.ajax({
                        type: "GET",
                        url: "/workplace/GetAllFeeds",
                        data: { FeedChannelID: feedchannelid, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ActivityID: ActivityID, ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
                        async: true,
                        success: function (response) {
                            $("#EventFeeds").html(response);
                            setTimeout(function () { seemoretext() }, 500);
                            $(".pageloader").removeClass("showloader");
                            $('.dropdown-trigger').dropdown();
                        }
                    });
                    if (urlParam("PageFrom") != "iframe") {
                        $("#BackToHome").removeClass("d-none");
                        $(document).on("click", "#BackToHome", function () {
                            window.location.href = "/Grapevine/Index.html";
                        });
                    }
                }, 2000)
            })
        }
                                                          
        function Get_Feed_FileObjectPathJson(FeedID, ObjectID, ActivityID) {
            $http.get("/workplace/Get_Feed_FileObjectPathJson?FeedID=" + FeedID + "&ObjectID=" + ObjectID + "&ActivityID=" + ActivityID).then(function mySuccess(response) {
                $scope.GetAllActivitiesObject = response.data;
            });
        }
        function crm_get_feed_storage_files(FeedChannelID, ActivityID, AlbumTypeID, AlbumID, CloudApplicationID, SeeMore, PageID, PageSize) {
            var result = "";
            if (AlbumID != "0") {
                $.ajax({
                    type: "GET",
                    url: "/workplace/crm_get_feed_storage_files?FeedChannelID=" + FeedChannelID + "&ActivityID=" + ActivityID + "&AlbumTypeID=" + AlbumTypeID + "&AlbumID=" + AlbumID,
                    data: { FeedChannelID: FeedChannelID, ActivityID: ActivityID, AlbumTypeID: AlbumTypeID, AlbumID: AlbumID, CloudApplicationID: CloudApplicationID, SeeMore: SeeMore, PageID: PageID, PageSize: PageSize },
                    async: false,
                    success: function (response) {
                        result = $.parseJSON(response.ActionResult.result).table;
                    }
                })
            }
            else {
                $http.get("/workplace/crm_get_feed_storage_files?FeedChannelID=" + FeedChannelID + "&ActivityID=" + ActivityID + "&AlbumTypeID=" + AlbumTypeID + "&AlbumID=" + AlbumID + "&CloudApplicationID=" + CloudApplicationID + "&SeeMore=" + SeeMore + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
                    if (SeeMore == "0") {
                        $scope.ActivitiesStorageFiles = $.parseJSON(response.data.ActionResult.result).table;
                    }
                    else {
                        $scope.ActivitiesStorageFilesMore = $.parseJSON(response.data.ActionResult.result).table;
                        $("#docattchlist").modal("open");
                        $("#docattchlist").attr("ApplicationID", CloudApplicationID);
                    }

                    setTimeout(function () {
                        $('.dropdown-trigger').dropdown();
                    }, 1000);
                });
            }
            return result;
        }

        function EventMap(lat, long) {
            var mapOptions = {
                zoom: 14,
                center: new google.maps.LatLng(lat, long),
                mapTypeId: google.maps.MapTypeId.ROADMAP,
                radius: 1500,
            };
            setTimeout(function () {
                map = new google.maps.Map(document.getElementById('eventmap'),
                    mapOptions);
                $('<div/>').addClass('centerMarker').appendTo(map.getDiv())
                    .click(function () {
                        var that = $(this);
                        if (!that.data('win')) {
                            that.data('win', new google.maps.InfoWindow({
                                content: 'this is the center'
                            }));
                            that.data('win').bindTo('position', map, 'center');
                        }
                        that.data('win').open(map);
                    });
                var pyrmont = new google.maps.LatLng($("#Latitude").val(), $("#Longitude").val());
                google.maps.event.trigger(map, "resize");
                var placestype = ""
                var request = {
                    location: pyrmont,
                    radius: '1500',
                };
            }, 3000)
        }
        function GetAllFeedsDetailsForJson(FeedID, FeedChannelID, ParticipantTypeID, ObjectTypeID, ExcludeContactID, DateUpto, ActivityID) {
            if (ObjectTypeID == undefined) {
                ObjectTypeID = "0";
            }
            if (ActivityID == undefined) {
                ActivityID = "0";
            }
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() + "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=" + FeedChannelID + "&ContactID=&ActivityID=" + ActivityID + "&FeedBy=&PageNo=1&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=" + ParticipantTypeID + "&ObjectTypeID=" + ObjectTypeID + "&Isposted=1&ExcludeContactID=" + ExcludeContactID + "&DateUpto=" + DateUpto + "&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
                $scope.AllFeeds = response.data;
            });
        }
        function InsertCheckList(ActionType, FeedChannelID, ActivityID, ChecklistID, CheckListItem, CheckListCompletionPercentage, CoHostFeedChannelID, index) {
            $http.get("/workplace/crm_insert_feed_Activity_Checklist?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&ActivityID=" + ActivityID + "&ChecklistID=" + ChecklistID + "&CheckListItem=" + CheckListItem + "&CheckListCompletionPercentage=" + CheckListCompletionPercentage + "&CoHostFeedChannelID=" + CoHostFeedChannelID).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    if (index != "All") {
                        var obj = $.parseJSON(response.data.ActionResult.result);
                        if (index > obj.length) {
                            index = obj.length;
                        }
                        for (var i = 0; i < index; i++) {
                            $scope.EventCheckList = $.parseJSON(response.data.ActionResult.result);
                        }
                    }
                    else {
                        $scope.EventCheckListAll = $.parseJSON(response.data.ActionResult.result);
                    }
                }
                if (ActionType == "Insert" && index == $scope.SelectedCohosts.length - 1) {
                    InsertCheckList("Get", FeedChannelID, ActivityID, "0", "", "0", "0", 4);
                }
            });
    }
    $(document).on("change", ".SelectjobParticipants", function (e) {
        if ($(this).attr("grouptab") == "mytimeline") {
            var FeedChannelID = $("#user_FeedChannelID").val();
            $(".btnCreateEvent").attr("FeedChannelID", FeedChannelID);
            $(".btnCreateEvent").attr("FeedChannelParticiapntTypeID", "1");
            var FeedChannelTitle = $("#user_name").val();
            $("#EventChannel").html(FeedChannelTitle);
            $("#EventChannel").attr("FeedChannel_ID", FeedChannelID);
        }
       
        e.stopImmediatePropagation();
    });
        $(document).on("click", ".SelectGroupPageForManage", function () {
            var FeedChannelParticiapntTypeID = $(this).attr("feedchannelparticiapnttypeid");
            var FeedChannelContactID = $(this).attr("feedchannelcontactid");
            var FeedChannel_ID = $(this).attr("feedchannel_id");
            var FeedChannelTitle = $(this).attr("feedchanneltitle");
            var Logo = $(this).attr("feedchannellogo");
            var alt_firstleter = $(this).attr("firstleter");
            $("#EventChannel").html(FeedChannelTitle);
            $("#EventChannel").attr("FeedChannel_ID", FeedChannel_ID);
            $("#EventChannel").attr("src", Logo);
            $(".btnCreateEvent").attr("FeedChannelID", FeedChannel_ID);
            $(".btnCreateEvent").attr("FeedChannelParticiapntTypeID", FeedChannelParticiapntTypeID);
            $("#ShowAllGroupandPages").modal("close");
        });

    $(document).on("change", "#EventFiles,#EventFiles1", function () {
        var path = [];
        var id=$(this).attr("id");
        resizePhotos(this).then((response) => {
            for (var i = 0; i < $("#" + id).get(0).files.length; ++i) {
                $("#EventImage").attr("src", URL.createObjectURL($("#" + id).get(0).files[i]));
                $("#EventImage1").attr("src", URL.createObjectURL($("#" + id).get(0).files[i]));
                path.push(URL.createObjectURL($("#" + id).get(0).files[i]));
                $("#eventstart").attr("src", path[i]);
            }
        })
    });
    
    $(document).on("click", ".grouplinkedto_classes", function (e) {
        var ContactID = $("#customer_applicant").val();
        $http.get("/workplace/GetAllPrefrencesGroupList?ContactID=" + ContactID+"&EntityTypeID=&EntityID=&ParticipantTypeID=7&SortBy=&SearchString&FeedTypeID=0&ObjectTypeID=0&StarredFeed=0&FeedLabelID=0&PageID=1&PageSize=50&UnreadChat=0&NonContact=0").then(function mySuccess(response) {
            $scope.AllGroupsAndPages = response.data._Feed_Channel_List;
    });

    });
    $(document).on("change", ".groupclass_type", function (e) {
        if ($(".groupclass_type:checked").length > 3) {
            if ($(this).prop("checked")) {
                $(this).prop("checked", false).removeAttr("checked");
                M.toast({ html: "Only 3 groups can be selected." }, 1000);
            }
        }  
    });

    
    $(document).on("click", ".saveGroups_forClass", function (e) {
        var FeedChannelID = "";
        var feedchanneltitle = "";
    
                var Group_ID = "";
                $(".groupclass_type:checked").each(function () {
                    if (Group_ID == "") {
                        Group_ID = $(this).attr("Group_ID");
                        FeedChannelID = $(this).attr("FeedChannelID");
                        feedchanneltitle = $(this).attr("feedchanneltitle");
                    }
                    else {
                        Group_ID = Group_ID + "," + $(this).attr("Group_ID");
                        FeedChannelID = FeedChannelID + "," + $(this).attr("FeedChannelID");
                        feedchanneltitle = feedchanneltitle + "," + $(this).attr("feedchanneltitle");
                    }
                });
        $(".final_classGrouops").html(feedchanneltitle);
        $scope.GroupFeedChannelID = FeedChannelID;
        $("#SelectGroupToLink_page").modal("close");
    });
        //chatmessage.js insertlabel(try understand n perform)
 //var selectedgroups = $(".groupclass_type:checked").val();
 //       var groupID = $(".groupclass_type[value=" + selectedgroups + "]").attr("FeedChannelID");
 //       var groupName = $(".groupclass_type[value=" + selectedgroups + "]").attr("feedchanneltitle");
 //         $(".final_classGrouops").html(name);
 //        $("#SelectGroupToLink_page").modal("close");
 //   });

        $(document).on("click", ".OpenMap", function (e) {
            var Longitude = $(this).attr("Longitude");
            var Latitude = $(this).attr("Latitude");
            var City = $(this).attr("City");
            var Locality = $(this).attr("Locality");
            if (Longitude != "" && Longitude != "0" && Longitude != undefined && Latitude != "" && Latitude != "0" && Latitude != undefined) {
                initializeMap(Latitude, Longitude);
            }
            else if (City != "" && City != "0" && City != undefined) {
                var Latitude = $("#Latitude").val();
                var Longitude = $("#Longitude").val();
                initializeMap(Latitude, Longitude);
            }
            else if (Locality != "" && Locality != "0" && Locality != undefined) {
                var Latitude = $("#Latitude").val();
                var Longitude = $("#Longitude").val();
                initializeMap(Latitude, Longitude);
            }
            else {

                $.ajax({
                    type: "GET",
                    url: "/workplace/GetCurrentLocationProgram",
                    data: {},
                    async: false,
                    success: function (response) {

                    }
                });
                var Latitude = $("#Latitude").val();
                var Longitude = $("#Longitude").val();
                initializeMap(Latitude, Longitude);
            }
            $("#MapPartial").modal("open");
        });
        var infowindow;
        function initializeMap(lat, long) {
            try {
                var mapOptions = {
                    zoom: 14,
                    center: new google.maps.LatLng(lat, long),
                    mapTypeId: google.maps.MapTypeId.ROADMAP,
                    radius: 1500,

                };
                infowindow = new google.maps.InfoWindow();

                setTimeout(function () {

                    if (document.getElementById('mapPagePartialMap') != null) {
                        map2 = new google.maps.Map(document.getElementById('mapPagePartialMap'),
                            mapOptions);

                        $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                            .click(function () {
                                var that = $(this);
                                if (!that.data('win')) {
                                    that.data('win', new google.maps.InfoWindow({
                                        content: 'this is the center'
                                    }));
                                    that.data('win').bindTo('position', map2, 'center');
                                }
                                that.data('win').open(map);
                            });
                        google.maps.event.addListener(map2, 'dragend', function () {
                            var Latitude = map2.getCenter().lat();
                            var Longitude = map2.getCenter().lng();
                            if (Longitude != undefined) {
                                $("#LocationAutoComplete").attr("Latitude", Latitude);
                                $("#LocationAutoComplete").attr("Longitude", Longitude);
                                DragLocation(Latitude, Longitude);
                            }
                        });
                    }
                }, 3000)
            }
            catch (ex) {
            }
        }
        function DragLocation(Latitude, Longitude) {
            $.ajax({
                type: "GET",
                url: "/workplace/ode_Insert_Contact_CurrentLocation",
                data: {
                    PlaceID: "", Formatted_address: "",
                    Placename: "", CityID: "", LocalityID: "",
                    ContactID: "", Latitude: Latitude, Longitude: Longitude,
                    Distance: "", LocationMode: "FeedLocationMode",
                    PlaceIDjson: "", FeedID: "", CheckINFlag: ""
                },
                async: false,
                success: function (response) {
                    var result = $.parseJSON(response.ActionResult.result).table;
                    var PlaceID = result[0].placeid;
                    var Formatted_address = result[0].formatted_address;
                    var Placename = result[0].placename;
                    var CityID = result[0].cityid;
                    var CityName = result[0].cityname;
                    var LocalityID = result[0].localityid;
                    var LocalityName = result[0].localityname;
                    var Pincode = result[0].pincode;
                    var CityLocalityName = CityName;
                    if (LocalityName != "" && LocalityName != undefined) {
                        CityLocalityName = LocalityName + " , " + CityName;
                    }
                    $("#LocationAutoComplete").attr("Address", Formatted_address);
                    $(".EventAddress").html(CityName);
                }
            })
        }

        $scope.bind_Currency = function () {
           
                $http.get("/workplace/bind_Currency").then(function mySuccess(response) {
                
                    $scope.Instrument_Currency = response.data;
                });
            
        }
        $scope.bind_Currency();
        function SearchFriendsPartial_Activity(SearchString, Requested, FeedChannelParticipantTypeID, PageID, PageSize, SortOption) {
            if (PageID == undefined || PageID == "" || PageID == null) {
                PageID = "1";
            }
            if (PageSize == undefined || PageSize == "" || PageSize == null) {
                PageSize = "20";
            }
            if (SortOption == undefined || SortOption == "" || SortOption == null) {
                SortOption = "0";
            }
            if (Requested == "1") {
                $http.get("/workplace/SearchRequestsFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested +
                    "&FeedChannelID=0&PageID=" + PageID + "&PageSize=" + PageSize + "&SortOption=" + SortOption).then(function mySuccess(response) {
                        refreshsuggested = 0;
                        if (PageID == "1") {
                            $scope.SearchedFriends = response.data;
                        }
                        else {
                            refreshsuggested = 0;
                            $("body").removeClass("bottomloader");
                            $scope.SearchedFriends = $scope.SearchedFriends.concat(response.data);
                        }
                    });
                $("#SearchedFriends").find(".AddFriends").parent().addClass("hide");
                $("#SearchedFriends").find(".AddFriends").parent().next().removeClass("hide");
            }
            else {
                $http.get("/workplace/SearchAllFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=0&PageID=" + PageID +
                    "&PageSize=" + PageSize + "&SortOption=" + SortOption).then(function mySuccess(response) {
                        refreshsuggested = 0;
                        if (FeedChannelParticipantTypeID == "15") {
                            $scope.AllLikedPages = response.data;
                        }
                        else {
                            if (PageID == "1") {
                                $rootScope.usersallfriends = response.data;
                                setTimeout(function () {
                                    $.each(SelectedCohosts, function (i) {
                                        $(".Forwardtofriends[FeedChannelID='" + SelectedCohosts[i].FeedChannelID + "']").addClass("select_img_link");
                                    });
                                    $("#broadcastselected").html("");
                                    $("#TaggedRecipientsMembers").html("");
                                    $.each(RecipientsMembers, function (i) {
                                        $(".RecipientsMembers[ContactID='" + RecipientsMembers[i].contactid + "']").prop("checked", true);
                                        $(".BroadCastFriends[ContactID='" + RecipientsMembers[i].contactid + "']").addClass("select_img_link");
                                        $("#TaggedRecipientsMembers").append(" <a href='#!' class='c_black center-align mlr8px-im'>" +
                                            "<img src='" + RecipientsMembers[i].Profile_Pic + "' alt_firstleter='" + RecipientsMembers[i].Full_Name.substring(0, 1) + "' height='35' width='35' class='vamcircle'>" +
                                            "<div class=''>" + RecipientsMembers[i].Full_Name + "</div>" +
                                            "</a>");
                                        $("#broadcastselected").append("<a href='#!' class='c_black center-align mlr8px-im padding5pxtb' removeself>" +
                                            " <span class='img_cross d-inline DeselectList' FeedChannelID='" + RecipientsMembers[i].FeedChannelID + "'>" +
                                            "<img src='" + RecipientsMembers[i].Profile_Pic + "' alt_firstleter='" + RecipientsMembers[i].Full_Name.substring(0, 1) + "' height='50' width='50' class='vamcircle coversize'>" +
                                            " </span>" +
                                            "<div class='text_ellipse2lines'>" + RecipientsMembers[i].Full_Name + "</div>" +
                                            "</a>");
                                    });
                                }, 1000);

                            }
                            else {
                                refreshsuggested = 0;
                                $("body").removeClass("bottomloader");
                                $rootScope.usersallfriends = $rootScope.usersallfriends.concat(response.data);
                            }
                        }
                    });
            }
        }

    

});