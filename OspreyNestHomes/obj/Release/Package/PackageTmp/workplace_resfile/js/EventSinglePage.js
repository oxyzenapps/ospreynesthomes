////var app = angular.module("Event", ['angular.filter']);

var app = angular.module("Event", ['angular.filter']).config([
    '$compileProvider',
    function ($compileProvider) {
        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent):/);
    }
]);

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

app.controller("EventPage", function ($scope, $http, $timeout, $filter, EventPageFactory, $compile, $rootScope) {
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var full_month = ["January", "Feburary", "March",
    "April", "May", "June",
    "July", "August", "September",
    "October", "November", "December"];
    Date.prototype.toShortFormat = function () {
        var day = this.getDate();
        var month_index = this.getMonth();
        var year = this.getFullYear();
        return day + "-" + month[month_index] + "-" + year;
    }
    var today = new Date();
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
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        var GoogleApiKey = $("#GoogleApiKey").val();
        script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000";
        script.type = "text/javascript";
        document.getElementsByTagName("head")[0].appendChild(script);
    }
    loadGoogleChartsAPI();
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
                $("#Latitude").val($scope.LoginInfo.loginInfo[0].Latitude);
                $("#Longitude").val($scope.LoginInfo.loginInfo[0].Longitude);
                $("#user_address").val($scope.LoginInfo.loginInfo[0].Address);
                $("#user_name").val($scope.LoginInfo.loginInfo[0].name);
                $("#user_image").val($scope.LoginInfo.loginInfo[0].image);
                $("#User_DeviceID").val($scope.LoginInfo.loginInfo[0].DeviceID);
                $("#user_mobile").val($scope.LoginInfo.loginInfo[0].mobile);
                $("#user_email").val($scope.LoginInfo.loginInfo[0].email);
                $("#User_gender").val($scope.LoginInfo.loginInfo[0].gender);
                $("#GoogleApiKey").val($scope.LoginInfo.loginInfo[0].GoogleApiKey);
                $("#customer_applicant").val($scope.LoginInfo.loginInfo[0].ContactID);
                $rootScope.CDN_PATH = $scope.LoginInfo.loginInfo[0].CDN_ROOT_PATH;
                $rootScope.ffmpegpath = $scope.LoginInfo.loginInfo[0].ffmpegpath;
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
                

            }
        });

    }
    $scope.GetLoginInfo();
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
    LoadChat_Message_Partial();
    $(document).ready(function () {
        if (window.location.href.indexOf("EventSinglePage") != -1) {
            $("#singlepage_discoverevent").modal("open");
            var FeedChannelID = urlParam("FeedChannelID"), FeedID = urlParam("FeedID"), ActivityTypeID = urlParam("ActivityTypeID"), ActivityID = urlParam("ActivityID");
            if (!FeedChannelID) {
                FeedChannelID = "0";
            }

            GetAllActivitiesOnActivityID(FeedID, FeedChannelID, ActivityTypeID, ActivityID, "0");
            GetAllActivitiesOnActivityID("0", FeedChannelID, ActivityTypeID, "0", "1");
            Get_Feed_FileObjectPathJson("0", "0", ActivityID);
            GetEventFeedDetail(FeedID);
            FeedChannelID = parseInt(FeedChannelID);
            if (!FeedChannelID) {
                FeedChannelID = $("#user_FeedChannelID").val();
            }
            
            SearchFriendsPartial("", "0", "1", "1", "3", "1");
            SearchFriendsPartial("", "0", "1", "1", "20", "1");
            //$compile(ele.contents())(scope);
            dom_pxvalue($("#slider_height"));
            //slideritemevent()
        }
    });

    $(document).on("click", ".ShareEventToStory", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedID = urlParam("FeedID");
        var NewFeedID = Insert_Crm_Feed_SharePost(FeedID, FeedChannelID, "", "4", "", "0");
        crm_insert_feed_stories("Insert", FeedChannelID, NewFeedID, "72", "0");
        M.toast({ html: "Story created..!!" }, 1000);
        setTimeout(function () {
            $("#toast-container").hide();
        }, 1000)
    });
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
        
                $("#sharepostwithother").attr("ShareTo", "Feed");
            
            GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, "1", SearchString, "1", "20");
        
        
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

    $(document).on("click", ".gotopost", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var ActivityID = $(this).attr("ActivityID");
        var customer_applicant = $("#customer_applicant").val();
        var ActivityTypeName = $(this).attr("ActivityTypeName");
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&ContactID=" + customer_applicant + "&ActivityID=" + ActivityID + "&FeedID=0&Page=EventSinglePage-" + ActivityTypeName + "&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        $(".pageloader").removeClass("showloader");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohome");
            var Post_Feed = $("iframe[name=gravine_browser]").contents().find("#Post_Feed");
            var SaveAsDraft = $("iframe[name=gravine_browser]").contents().find("#SaveAsDraft");
            var discardpostingpostfromback = $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback");

            $(SaveAsDraft).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
            })

            $(discardpostingpostfromback).click(function () {
                if (!$(Post_Feed).hasClass("enable-valid-enable")) {
                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                }
            })
            $(backtohomefromiframe).click(function () {
                var SavePost = $(backtohomefromiframe).attr("SavePost");
                if (!SavePost) {
                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                }
            });
            $(Post_Feed).click(function () {
                $(".pageloader").addClass("showloader");
                setTimeout(function () {
                    $("#gravine_browser_iframe").html("");
                    $("body").css("overflow", "scroll");
                    $("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");
                    $.ajax({
                        type: "GET",
                        url: "/workplace/GetAllFeeds",
                        data: { FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ActivityID: ActivityID, ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
                        async: true,
                        success: function (response) {
                            $("#EventFeeds").html(response);
                            $(".pageloader").removeClass("showloader");
                        }
                    });
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                }, 5000);
            });
        };
    });

    function SearchFriendsPartial(SearchString, Requested, FeedChannelParticipantTypeID, PageID, PageSize, SortOption) {
        $http.get("/workplace/SearchAllFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=0&PageID=" + PageID +
            "&PageSize=" + PageSize + "&SortOption=" + SortOption+"&IsFriendOnly=1").then(function mySuccess(response)  {
                if (PageSize == "3") {
                    $scope.usersallfriends_top_3 = response.data;
                }
                else {
                    $scope.usersallfriends = response.data;
                }
            });
    }

    $("#Event_InviteStudents").scroll(function (e) {
        if ($("#Event_InviteStudents").hasClass("open")) {
            var windowheight = $("#Event_InviteStudents").height();
            var searchfriends = $("#Event_InviteStudents").attr("SearchType");
            var documentheight = $(this).find(".modal-content").height();
            var scrolltop = $("#Event_InviteStudents").scrollTop();
            var x = windowheight + scrolltop + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $scope.StudentPageNo;
                PageNo = parseInt(PageNo) + 1;
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    $scope.GetAllStudentsList("", "1", PageNo, "20");
                }
            }
        }
    })
  

    $scope.GetAllStudentsList = function (SearchString, FeedChannelParticipantTypeID, PageNo, PageSize) {


        $http.get("/workplace/GetAllChatParticipants?SearchString=" + SearchString +
            "&FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&WhereOneCanPostOnly=1&PageNo=" + PageNo + "&PageSize=" + PageSize + "&SortOption=2").then(function mySuccess(response) {
            if (PageNo == "1") {
                $scope.StudentsList = response.data;
            }
            else {
                $scope.StudentsList._Feed_Channel_List = $scope.StudentsList._Feed_Channel_List.concat(response.data._Feed_Channel_List);
            }
            if (response.data._Feed_Channel_List.length > 0) {
                $scope.StudentPageNo = PageNo;
            }
            refreshsuggested = 0;
            

        });
    }
    $scope.Insert_FeedClass_Information = function (ActionType, FeedChannelID, ActivityID, ClassCategoryID, WhattoExpect, Requirements, LinkedGroupFeedChannelIDs) {
        $http.get("/workplace/crm_insert_feed_activity_classes_information?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&ActivityID=" + ActivityID +
            "&ClassCategoryID=" + ClassCategoryID + "&WhattoExpect=" + WhattoExpect + "&Requirements=" + Requirements + "&LinkedGroupFeedChannelIDs=" + LinkedGroupFeedChannelIDs).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.Get_ClassInfo = [];
                    if (obj.table.length>0) {
                        $scope.Get_ClassInfo= obj.table;
                    }

                    $scope.Get_ClassInfo1 = [];
                    if (obj.table1.length > 0) {
                        $scope.Get_ClassInfo1 = obj.table1;
                    }
                    $scope.Get_ClassInfo2 = [];
                    if (obj.table2.length > 0) {
                        $scope.Get_ClassInfo2 = obj.table2;
                    }
                   
                }
            });
    }

    $(document).on("click", ".interestedbtn1", function (e) {
        $(".InterestedCount").data('count', 0);
        $(".interestedbtn2").trigger("click");
        $(".InterestedCount").html(function () {
            var $this = $(this),
                count = $this.data('count') + 1;
            $this.data('count', count);
            return count;
        });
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
        e.stopImmediatePropagation();
    });
    function GetEventFeedDetail(FeedID) {
        var Result = "";

        var ContactID = $("#customer_applicant").val();
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=" + ContactID + "&EntityTypeID=&EntityID=&FeedChannelID=0&ContactID=&FeedBy=&PageNo=1&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=0&ObjectTypeID=0&Isposted=1&ExcludeContactID=&DateUpto=0",
            async: false,
            success: function (response) {
                if (response._AllFeeds.length > 0) {
                    $scope.Result = response._AllFeeds[0];
                    $scope.Result._Feed_Like_Reactions.ShareCount;
                }

            }
        })
        return Result;

    }
    $scope.GetAttendingUsers = function () {
        var obj = this.x;
        var FeedChannelID = obj.FeedChannelID;
        var activityid = obj.ActivityID;
        var FeedID = obj.FeedID;
        var ActivityTypeID = obj.ActivityTypeID;
        crm_insert_Feed_Activity_Response_Users(FeedChannelID, activityid, "0",
                 "0", "0", "Get", FeedID, ActivityTypeID, "1", "50", "");
    }
    $(document).on("click", ".AddFriends", function (e) {
        var ContactID = $(this).attr("ParticipantID");
        var FeedChannelID = $(this).attr("ChannelID");
        var Button = $(this);
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/InsertInvitations",
            data: { ToApplicantID: ContactID, FeedChannelID: "0", UserFeedChannelID: "0" },
            async: false,
            success: function (response) {
                
                    $(Button).addClass("CancelFriends");
                    $(Button).removeClass("blue-text");
                    $(Button).addClass("grey-text");
                    
                    $(Button).removeClass("AddFriends");
                    $(Button).html('<i class="material-icons modal-trigger grey-text f16px mr5px">cancel</i>Cancel');
              
            }
        });
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".CancelFriends", function (e) {
        var ContactID = $(this).attr("ParticipantID");
        var FeedChannelID = $(this).attr("ChannelID");
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        var Button = $(this);
        
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Cancel_invite",
            data: { ContactID: ContactID, FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID },
            async: false,
            success: function (response) {

                $(Button).addClass("AddFriends");
                $(Button).removeClass("grey-text");
                $(Button).addClass("blue-text");
               
                $(Button).removeClass("CancelFriends");
                $(Button).html('<i class="fa fa-user-plus mr5px"></i>Add Friend');
            }
        });
        e.stopImmediatePropagation();
    });
    $scope.StartOnlineEvent = function () {
        var obj = this.x;
        var media_server = obj.OnlineDeliveryMethod;
        var FeedID = obj.FeedID;
        var activityid = obj.ActivityID;
        var EventByLoginID = obj.EventByLoginID;
        var FeedChannelID = obj.FeedChannelID;
        var PageFeedChannelID = "0";
        var FeedByContactid = $("#customer_applicant").val();
        var FeedByContactName = $("#user_name").val();
        var FeedObjectTypeID = "0";
        var ActivityTypeID=obj.ActivityTypeID;
        var CanStart = crm_feed_can_start_activity(activityid);
        if (CanStart == 0) {
            M.toast({ html: "Event scheduled for a later date/time." }, 200);
            return false;
        }
        if (ActivityTypeID == "10") {
            FeedObjectTypeID = "57";
        }
        else if (ActivityTypeID == "11") {
            FeedObjectTypeID = "105";
        }
        else if (ActivityTypeID == "12") {
            FeedObjectTypeID = "110";
        }
        else if (ActivityTypeID == "13") {
            FeedObjectTypeID = "32";
        }

        var ObjectID = "";
        var MyRole = "Admin";
        if (EventByLoginID != "1") {
            MyRole = "Publisher";
        }
        var Signal = "";
        if (FeedObjectTypeID == "57") {
            Signal = "LCA";
            if (EventByLoginID != "1") {
                MyRole = "Subscriber";
            }
            
        }
        else if (FeedObjectTypeID == "105") {
            Signal = "LCV";
            if (EventByLoginID != "1") {
                MyRole = "Subscriber";
            }
        }
        else if (FeedObjectTypeID == "110") {
            Signal = "LAM";
            media_server = "ms";
        }
        else if (FeedObjectTypeID == "32") {
            Signal = "MEET";
            media_server = "ms";
        }

        var StartDate = today.toShortFormat();
        var FormatAmPm = formatAMPM(new Date());
        StartDate = StartDate + " " + FormatAmPm;
        var Description = obj.ActivityDetails;
        var ActivityTypeName = obj.ActivityTypeName;
        
        if (FeedID != "0" && FeedID != undefined) {
            if (EventByLoginID == "1") {
                var obj =$scope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts;
                $.each(obj, function (i) {
                    var FeedChannel_ID = obj[i].FeedChannelID;
                    
                    SendEventNotification(FeedID, FeedChannel_ID);

                })
                

                crm_insert_Feed_Activity_Response_Users(FeedChannelID, activityid, "0",
                 "0", "0", "Get", FeedID, ActivityTypeID, "1", "50","Notification");

                ObjectID = get_sequence_FeedID(3);
                
                var m3u8File = "/" + FeedID + "/master.m3u8";
                var BacthFileName = "SPINLIVE.bat";
                if (media_server == "nonms" || media_server == "ms") {
                    m3u8File = "/" + FeedID + "/" + ObjectID + ".webm";
                    BacthFileName = "SPINLIVEWEBRTC.bat";
                }
                //crm_insert_feed_objects(FeedID, m3u8File, "", "0.0", "2", "0.0", "", ObjectID, "");
                crm_insert_feed_objects(FeedID, m3u8File, "", "0.0", "2", "0.0", "", "0.0", "0.0", ObjectID);
                var ffmpeg_path = $rootScope.CDN_PATH + $rootScope.ffmpegpath;
                var rtmpLink = '"-"';
                var filename_type = "webm";
                if (media_server == "rtmp") {
                    rtmpLink = '"rtmp://cdn.grapevine.work:1935/live/' + FeedID + '"';
                    filename_type = "flv";
                }
                var BatchFileParametres = '"' + ffmpeg_path + '"' + ' ' + rtmpLink + ' ' + '"' + $rootScope.CDN_PATH + '\\grapevine.work\\' + FeedID + '"' + ' ' + '"'
                    + ObjectID + '"' + ' ' + '"' + filename_type + '"';
                crm_insert_feed_video_process_jobs(FeedID, ObjectID, BacthFileName, BatchFileParametres);
            }
            
            
            //var globalChannel = 'grapevine-webrtc-' + FeedID;
            FeedChannelID = $("#user_FeedChannelID").val();
                window.location.href = "/Grapevine/VideoCall.html?MyFeedChannelID=" + FeedChannelID
                    + "&UserFeedChannelID=" + PageFeedChannelID + "&MyRole=" + MyRole
                    + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate
                    + "&LiveSessionDescription=" + Description + "&media_server=" + media_server
                    + "&ObjectID=" + ObjectID;
            

            return;
        }
        
    }
    function crm_feed_can_start_activity(ActivityID) {
        var result = 0;
        $.ajax({
            type: "GET",
            url: "workplace/crm_feed_can_start_activity",
            data: { ActivityID: ActivityID },
            async: false,
            success: function (response) {
                result = parseInt(response);
            }
        });
        return result;
    }


    var geocoder = "";
    var map = "";
    function SetmapToLocation(Latitude, Longitude) {
        setTimeout(function run() {
            //geocoder = new google.maps.Geocoder();
            var latlng = new google.maps.LatLng(Latitude, Longitude);
            //geocoder.geocode({ 'address': address }, function (results, status) {
            //geocoder.geocode({ 'latLng': latlng }, function (results, status) {
            //    if (status === 'OK') {
            Latitude = parseFloat(Latitude);
            Longitude = parseFloat(Longitude);

            map = new google.maps.Map(document.getElementById('eventmap'), {
                center: { lat: Latitude, lng: Longitude },
                zoom: 13
            });
            map.setOptions({ draggable: false });
            var marker = new google.maps.Marker({
                map: "",
                //position: results[0].geometry.location
                position: latlng

            });
            $('<div/>').addClass('centerMarker').appendTo(map.getDiv())
        },1000);
      


    }

    function GetAllActivitiesOnActivityID(FeedID, FeedChannelID, ActivityTypeID, ActivityID,IsCoHosts) {
        EventPageFactory.GetAllActivitiesOnActivityID(FeedChannelID, FeedID, ActivityTypeID, IsCoHosts).then(function (response) {
            if (FeedID != "0") {
                $scope.GetAllActivitiesOnActivityID = response;

                if (response.length > 0) {
                    $.each(response, function (i) {
                        SetmapToLocation(response[i]._crm_FeedLocation.Latitude, response[i]._crm_FeedLocation.Longitude)
                        
                    })
                }
                $scope.Insert_FeedClass_Information("Get", FeedChannelID, ActivityID, "0", "", "", "");
                setTimeout(function () {
                    $.ajax({
                        type: "GET",
                        url: "/workplace/GetAllFeeds",
                        data: { FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ActivityID: ActivityID, ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
                        async: true,
                        success: function (response) {
                            $("#EventFeeds").html(response);
                            $(".pageloader").removeClass("showloader");
                        }
                    });
                    FeedChannelID = parseInt(FeedChannelID);
                    if (!FeedChannelID) {
                        FeedChannelID = $("#user_FeedChannelID").val();
                    }

                    var url = "https://www.grapevine.work/workplace/EventSinglePage?FeedChannelID=" + FeedChannelID + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID + "&ActivityID=" + ActivityID + "&PageFrom=".replace(/&/g, '%');
                    var Link = crm_insert_feed_Short_url("Insert", url, "");
                    $(".ShareUrl").attr("Url", Link);
                    $(".CodedUrlLink[btnType='EventSinglePage']").attr("href", "intent://ShareToAnother&" + Link + "#Intent;scheme=https;");

                    $("#ActivityChecklistDiv").attr("FeedChannelID", FeedChannelID);
                    $("#ActivityChecklistDiv").attr("ActivityID", ActivityID);
                    $(".ShareFeed[btnType='EventPage']").attr("FeedID", FeedID);
                    $(".gotopost").attr("FeedID", FeedID);
                    $(".gotopost").attr("FeedChannelID", FeedChannelID);
                    $(".gotopost").attr("ActivityID", ActivityID);
                    $(".gotopost").attr("ActivityTypeName", $scope.GetAllActivitiesOnActivityID[0].ActivityTypeName);
                    ReturnPartial("_ActivityDocuments");
                }, 2000);
            }
            else {
                $scope.CoHostsEvents = response;
            }
           
        });
    }
    function Get_Feed_FileObjectPathJson(FeedID, ObjectID, ActivityID) {
        EventPageFactory.Get_Feed_FileObjectPathJson(FeedID, ObjectID, ActivityID).then(function (response) {
            $scope.GetAllActivitiesObject = response;
        });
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
    
    $(document).on("change", "#UploadEventAlbumPhotos", function () {
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {
                var ActivityID = $("#UploadEventAlbumPhotos").attr("ActivityID");

                var TextMessage = "";

                fileUpload = $("#UploadEventAlbumPhotos").get(0);
                var files = fileUpload.files;
                var FeedChannelID = urlParam("FeedChannelID");
                if (!FeedChannelID) {
                    FeedChannelID = $("#user_FeedChannelID").val();
                }
                // Create FormData object
                var fileData = new FormData();
                var FeedObjectTypeID = "5";
                var FeedByID = "1";
                var FeedVisibilityID = "4";
                var ApplicationFeedEventType_ID = "1";
                var Target_ID = "1";
                var BOTID = "0";
                var FeedByContactid = "";
                var Type = "Photos";
                FeedID = get_sequence_FeedID(1);
                crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "0", Type, ActivityID ,"0","0",FeedID);
                

                for (var i = 0; i < files.length; i++) {

                    fileData.append(files[i].name, files[i]);
                }
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
                    //url: '/workplace/UploadFiles?FeedID=' + FeedID + '&type=0&ObjectSourceID=2',
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        
                        var ObjectID = get_sequence_FeedID(3);


                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            crm_insert_feed_objects(FeedID, url, "", ImageFileLength, "2", "0.0", "", "0", "0", ObjectID);
                        });
                        FeedID = urlParam("FeedID");
                        GetAllActivitiesOnActivityID(FeedID, FeedChannelID, "2", ActivityID);
                        Get_Feed_FileObjectPathJson("0", "0", ActivityID);
                    }
                });

            }
        });
    })
    
   
    function crm_insert_feed_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, VideoType, Width, Height, ObjectID) {
        if (!ObjectSourceID) {
            ObjectSourceID = "0";
        }
        if (!Width) {
            Width = "0";
        }
        if (!Height) {
            Height = "0";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_objects",
            data: {
                WebsiteID: "9", FeedID: FeedID,
                FeedObjectFilePath: FeedObjectFilePath,
                FeedChannelID: FeedChannelID, FileSize: FileSize,
                ObjectSourceID: ObjectSourceID,
                PlayDuration: PlayDuration,
                VideoType: VideoType,
                videoWidth: Width, videoHeight: Height,
                ObjectID: ObjectID

            },
            async: false,
            success: function (response) {

            },
            error: function (response) {

            }
        });
    }
    $(document).on("click", ".GetFeedDetailsOfEvent", function () {
        FeedID = $(this).attr("FeedID");
        GetAllFeedsDetailsForJson(FeedID);
    })
    function GetAllFeedsDetailsForJson(FeedID) {
        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() +
            "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=0&ContactID=&FeedBy=&PageNo=1&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=0&ActivityID=0&ListingID=0").then(function mySuccess(response) {
            $scope.AllFeeds = response.data;
        });
    }
   

    function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID) {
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
                    , IsPosted: "1", ActivityID: ActivityID, ListingID: ListingID, CustomFriendListID: CustomFriendListID, FeedID: FeedID
                },
                async: false,
                success: function (response) {
                    //alert('inserted');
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
                                    //if (BackToPage != "") {
                                    //    var backurl = urlParam("backpage");
                                    //    if (backurl.indexOf("~") != -1) {
                                    //        window.location.href = backurl.replace(/~/g, "&");
                                    //    }
                                    //    else {
                                    //        window.location.href = backurl.replace(/!/g, "&");
                                    //    }
                                    //}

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
                        //
                    }



                }

            })
            //return FeedID;
            resolve(true);
        })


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
   
    function FeedPopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/FeedPopUps",
            data: {},
            success: function (response) {
                response = $compile(response)($scope);
                $("#FeedPopup").append(response);
                var Length = $("#FeedPopup").find(".modal").length;
                $("#FeedPopup").find(".modal").each(function (i) {
                    //$(this).modal();
                    basicModal($(this));
                    if (i == Length - 1) {
                        IsFeedPopupLoaded = true;
                    }
                });
                //ReturnPartial("_WatchVideos");
                

                //scroll_feedpost();
            }
        });
    }

    FeedPopUps();
    ReturnPartial("_ActivityPagePopUps");
    function ReturnPartial(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            //async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                var html = $(".AppendPartial[PageName='" + PageName + "']").html();
                if (!html) {
                    $(".AppendPartial[PageName='" + PageName + "']").html(result);
                    basicModal($(".AppendPartial[PageName='" + PageName + "']").find(".modal"));
                }
                setTimeout(function () {
                    if (PageName == "_PhotosAlbums") {
                        $(".PhotosAlbum").find(".tabs").tabs();
                    }
                }, 1000)

            }
        });
    }

    $scope.GetFeeds = function (FeedChannelID, ActivityID) {
        var PageName = "Event";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { PageName: PageName, FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: "1", SearchID: "0", FeedID: "0", ActivityID: ActivityID, ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "0" },
            async: true,
            success: function (response) {
                $(".EventAllFeeds").html(response);
                $(".pageloader").removeClass("showloader");
                CountLoad = 0;
                if ($(".EventAllFeeds").find(".FeedLocation").length > 0) {
                    $(".EventAllFeeds").find(".FeedLocation").each(function () {
                        var Latitude = $(this).attr("Latitude");
                        var Longitude = $(this).attr("Longitude");
                        var address = $(this).attr("address");
                        SetmapToLocation(Latitude, Longitude, address, $(this));
                    });
                }
            }
        });
    }
    //$(document).on("click", ".GetAlbumPhoto", function (e) {
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    GetAllAlbums("0", "0", "3", "", FeedChannelID, "1", "1", "10", "", "", "", "0");
    //    GetAllAlbums("0", "", "2", "", FeedChannelID, "1", "1", "10", "", "", "", "0");
    //    GetAllAlbums("0", "", "1", "", FeedChannelID, "1", "1", "5", "", "", "", "0");
    //    ReturnPartial("_PhotosAlbums");
    //});
     //$scope.SelectAlbum = function () {
    //    var AlbumID = this.x.AlbumID;
    //    var AlbumName = this.x.AlbumName;
    //    $(".DeleteAlbum").attr("AlbumID", AlbumID);
    //    $(".DeleteAlbum").attr("AlbumName", AlbumName);
    //    var FeedID = this.x.FeedID;
    //    var VisibilityID = this.x.VisibilityID;
    //    var AlbumDescription = this.x.AlbumDescription;
    //    var Contributors = this.x.Contributors;
    //    var ExceptFriendList = this.x.ExceptFriendList;
    //    var SpecificFriendList = this.x.SpecificFriendList;
    //    var MemberContactID = "";
    //    $("#AlbumName").val(AlbumName);
    //    $("#AlbumDescription").val(AlbumDescription);
    //    $(".SelectContributorsGroupType").removeClass("fwcheck");
    //    $(".SelectContributorsGroupType[grouptypeid='" + VisibilityID + "']").addClass("fwcheck");
    //    if (VisibilityID == "3" || VisibilityID == "10" || VisibilityID == "11") {
    //        $("#AddContributors").prop("checked", true);
    //        $(".contributorPrivacygroup").addClass("hide");
    //        $(".contributorPrivacy").removeClass("hide");
    //        MemberContactID = Contributors.split(",");
    //        $.each(MemberContactID, function (i) {
    //            $(".ContributorsFriends[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
    //        });
    //    }
    //    else if (VisibilityID == "5") {
    //        $("#AddContributors").prop("checked", false);
    //        $(".contributorPrivacygroup").removeClass("hide");
    //        $(".contributorPrivacy").addClass("hide");
    //        $(".ShareGroupPrivacyType").prop("checked", false);
    //        $(".ShareGroupPrivacyType[value='5']").prop("checked", true);
    //        MemberContactID = ExceptFriendList.split(",");
    //        $.each(MemberContactID, function (i) {
    //            $(".FriendsExcept[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
    //        });
    //    }
    //    else if (VisibilityID == "6") {
    //        $("#AddContributors").prop("checked", false);
    //        $(".contributorPrivacygroup").removeClass("hide");
    //        $(".contributorPrivacy").addClass("hide");
    //        $(".ShareGroupPrivacyType").prop("checked", false);
    //        $(".ShareGroupPrivacyType[value='6']").prop("checked", true);
    //        MemberContactID = SpecificFriendList.split(",");
    //        $.each(MemberContactID, function (i) {
    //            $(".SpecificFriends[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
    //        });
    //    }
    //    else if (VisibilityID == "8") {
    //        $("#AddContributors").prop("checked", false);
    //        $(".contributorPrivacygroup").removeClass("hide");
    //        $(".contributorPrivacy").addClass("hide");
    //        $(".ShareGroupPrivacyType").prop("checked", false);
    //        $(".ShareGroupPrivacyType[value='6']").prop("checked", true);
    //        MemberContactID = SpecificFriendList.split(",");
    //        $.each(MemberContactID, function (i) {
    //            $(".SpecificFriends[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
    //        });
    //    }
    //    else {
    //        $("#AddContributors").prop("checked", false);
    //        $(".contributorPrivacygroup").removeClass("hide");
    //        $(".contributorPrivacy").addClass("hide");
    //        $(".ShareGroupPrivacyType").prop("checked", false);
    //        $(".ShareGroupPrivacyType[value='" + VisibilityID + "']").prop("checked", true);
    //    }
    //    //var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
    //    GetAllAlbums(AlbumID, "0", "4", AlbumName, "0", "1", "1", "20");
    //    GetAllFeedsDetailsForJson(FeedID);
    //    if (AlbumID == "0") {
    //        $(".FeedBack_OfAlbum").addClass("hide-im");
    //    }
    //    else {
    //        $(".FeedBack_OfAlbum").removeClass("hide-im");
    //    }
    //}
    $(document).on("click", ".BindReportReason", function () {
        var ActionType = "Get Reasons";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_insert_feed_reportFeed(ActionType, "0", "0", LoginFeedChannelID, "0", "0", "");
        var FeedID = $(this).attr("FeedID");
        var ListingByFeedChannelID = $(this).attr("FeedChannelID");
        $("#SubmitReport").attr("FeedID", FeedID);
        $("#SubmitReport").attr("ListingByFeedChannelID", ListingByFeedChannelID);
        $scope.ReportSubReason = [];
        $("#SubmitReport").addClass("disabled");
    });
    $(document).on("click", ".BindReportSubReason", function () {
        var FeedReportReasonID = $(this).attr("FeedReportReasonID");
        var FeedReportReasonText = $(this).attr("FeedReportReasonText");
        var ActionType = "Get SubReasons";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_insert_feed_reportFeed(ActionType, "0", "0", LoginFeedChannelID, FeedReportReasonID, "0", "");
        $("#report_somethingelse").modal("close");
        if ($("#ReportReasonDiv").find('[FeedReportReasonID="' + FeedReportReasonID + '"]').length == 0) {

            $("#ReportReasonDiv").find(".ReasonDiv").eq(0).before("<div class='grey lighten-4 cr_toggle brds5px overflow_hidden black-text bold4 mb5px mr5px ReasonDiv'>" +
                "<input type='radio' name='ReportReason' class='cr_input ReportReason' checked FeedReportReasonID='" + FeedReportReasonID + "' FeedReportReasonText='" + FeedReportReasonText + "' >" +
                "<div class='cr_default padding5px'>" + FeedReportReasonText + "</div>" +
                "<div class='cr_active white-text blue black-text padding5px'>" + FeedReportReasonText + "</div>" +
                "</div >");
        } else {
            $("#ReportReasonDiv").find('[FeedReportReasonID="' + FeedReportReasonID + '"]').attr("checked", "checked");
        }
        $("#SubmitReport").removeClass("disabled");
    });
    $(document).on("change", ".ReportReason", function () {
        if ($(".ReportReason").prop("checked") == true) {
            var FeedReportReasonID = $(".ReportReason:checked").attr("FeedReportReasonID");
            var ActionType = "Get SubReasons";
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            crm_insert_feed_reportFeed(ActionType, "0", "0", LoginFeedChannelID, FeedReportReasonID, "0", "");
            $("#SubmitReport").removeClass("disabled");
        }
    });
    $(document).on("click", "#SubmitReport", function () {
        var ActionType = "Insert";
        var FeedID = $(this).attr("FeedID");
        var FeedChannelID = $(this).attr("ListingByFeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedReportReasonID = $(".ReportReason:checked").attr("FeedReportReasonID");
        var FeedReportSubReasonID = $(".ReportSubReason:checked").attr("FeedReportSubReasonID");
        var ReportReasonText = "";
        crm_insert_feed_reportFeed(ActionType, FeedID, FeedChannelID, LoginFeedChannelID, FeedReportReasonID, FeedReportSubReasonID, ReportReasonText);
    });
    function crm_insert_feed_reportFeed(ActionType, FeedID, FeedChannelID, LoginFeedChannelID, FeedReportReasonID, FeedReportSubReasonID, ReportReasonText) {
        $http.get("/workplace/crm_insert_feed_reportFeed?ActionType=" + ActionType + "&FeedID=" + FeedID + "&FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&FeedReportReasonID=" + FeedReportReasonID + "&FeedReportSubReasonID=" + FeedReportSubReasonID + "&ReportReasonText=" + ReportReasonText).then(function mySuccess(response) {
            if (ActionType == "Get Reasons") {
                $scope.ReportReason = response.data._ReportReasonList;
            }
            else if (ActionType == "Get SubReasons") {
                $scope.ReportSubReason = response.data._ReportReasonSubList;
            }
            else if (ActionType == "Get") {
                $scope.ReportList = response.data._ReportList;
            }
            else if (ActionType == "Insert") {
                M.toast({ html: "Report Submitted." }, 1000);
                $("#morereport_Grapevine").modal("close");
            }
        });
    }



    $(document).on("click", ".EditEvent", function (e) {
        var FeedID = $(this).attr("FeedID");
        var ActivityID = $(this).attr("ActivityID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var ActivityTypeID = $(this).attr("ActivityTypeID");
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllActivities",
            data: { FeedChannelID: FeedChannelID, FeedID: FeedID, ActivityTypeID: ActivityTypeID },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    if (response[0].ActivityTypeID == "2" || response[0].ActivityTypeID == "4") {
                        CreateEventPartial();
                        $("#CreateEvent").attr("ActivityID", ActivityID);
                        $("#CreateEvent").attr("ActivityTypeID", ActivityTypeID);
                        $("#CreateEvent").attr("FeedChannelID", FeedChannelID);
                        $("#CreateEvent").html("Save");
                        $("#event_create_tab_create_now").modal("open");
                        $("#EventImage").attr("src", response[0].ActivityImagePath);
                        var FileName = response[0].ActivityImagePath.split("/");
                        FileName = FileName[FileName.length - 1];
                        $("#EventImage").attr("FileName", FileName);
                        $("#Attendees").val(response[0].Attendees);
                        $("#EventName").val(response[0].ActivityDetails);
                        $("#EventDescription").val(response[0].ActivityDescription);
                        var ScheduleDateTime = GetDateAndTime(response[0].ScheduleDateTime, response[0].EventWeekName, "Date");
                        $("#EventStartDate").val(ScheduleDateTime);
                        var EventStartTime = GetDateAndTime(response[0].ScheduleDateTime, response[0].EventWeekName, "Time");
                        $("#EventStartTime").val(EventStartTime);

                        var EventEndDate = GetDateAndTime(response[0].ExpiryDateTime, response[0].EventEndWeekName, "Date");
                        $("#EventEndDate").val(EventEndDate);
                        var EventEndTime = GetDateAndTime(response[0].ExpiryDateTime, response[0].EventEndWeekName, "Time");
                        $("#EventEndTime").val(EventEndTime);

                        $("#EventLocation").val(response[0]._crm_FeedLocation.Place);
                        $("#LocationAutoComplete").attr("Latitude", response[0]._crm_FeedLocation.Latitude);

                        $("#LocationAutoComplete").attr("Longitude", response[0]._crm_FeedLocation.Longitude);
                        $("#LocationAutoComplete").val(response[0]._crm_FeedLocation.Place);
                        if (response[0].GuestCanInviteFriends == 1) {
                            $("#GuestCanInvite").prop("checked", true);
                        }
                        var Cohosts = "";
                        $.each(response[0]._EventCo_Hosts, function (i) {
                            if (Cohosts == "") {
                                Cohosts = response[0]._EventCo_Hosts[i].FeedChannelTitle;
                            }
                            else {
                                Cohosts = Cohosts + "," + response[0]._EventCo_Hosts[i].FeedChannelTitle;
                            }
                        });
                        $(".SelectedCoHosts").val(Cohosts);
                    }
                    else if (response[0].ActivityTypeID == "1") {
                        CreatePollPartial();
                        $(".CreatePollHeader").html("Update Poll");
                        $("#CreatePoll").attr("ActivityID", ActivityID);
                        $("#CreatePoll").attr("ActivityTypeID", ActivityTypeID);
                        $("#CreatePoll").attr("FeedChannelID", FeedChannelID);
                        $("#CreatePoll").html("Save");
                        $("#event_create_tab_create_poll").modal("open");



                        $("#PollImages").attr("src", response[0].ActivityImagePath);
                        var FileName = response[0].ActivityImagePath.split("/");
                        FileName = FileName[FileName.length - 1];
                        $("#PollImages").attr("FileName", FileName);
                        $("#Attendees").val(response[0].Attendees);
                        $("#ActivityDetails").val(response[0].ActivityDetails);
                        $("#ActivityDescription").val(response[0].ActivityDescription);
                        $("#ActivityQuestion").val(response[0].ActivityQuestion);
                        var ScheduleDateTime = GetDateAndTime(response[0].ScheduleDateTime, response[0].EventWeekName, "Date");
                        $("#ActivityStartDate").val(ScheduleDateTime);
                        var EventStartTime = GetDateAndTime(response[0].ScheduleDateTime, response[0].EventWeekName, "Time");
                        $("#ActivityStartTime").val(EventStartTime);

                        var EventEndDate = GetDateAndTime(response[0].ExpiryDateTime, response[0].EventEndWeekName, "Date");
                        $("#ActivityEndDate").val(EventEndDate);
                        var EventEndTime = GetDateAndTime(response[0].ExpiryDateTime, response[0].EventEndWeekName, "Time");
                        $("#ActivityEndTime").val(EventEndTime);


                        $("#ActivityCurrency").val(response[0].Currency);
                        if (response[0].PaidActivity == "True") {
                            $("#PaidPoll").prop("checked", true);
                        }
                        if (response[0].AddOptionbyOthers == "True") {
                            $("#AllowPeopleOption").prop("checked", true);
                        }
                        if (response[0].AllowMultipleAnswers == "True") {
                            $("#AllowMembers").prop("checked", true);
                        }
                        $("#ActivityAmount").val(response[0].ParticipationAmount);
                        if (response[0]._PollOptions.length > 0) {
                            $(".PollOption").remove();
                            $.each(response[0]._PollOptions, function (i) {
                                $("#AddPollOption").parent().parent().before(" <div class='d-flex alignv paddingleft5px mb12'>" +
       "               <div class='border1pxf1 brds5px d-flex alignv  padding5px fg1'>" +
      "     <input type='text' placeholder='Option " + response[0]._PollOptions[i].OptionID + "' value='" + response[0]._PollOptions[i].OptionText + "' class='border_none shadow_none padding12pxlr-im fg1 mb0-im PollsOption'>" +
                    "  </div>" +
                   "   <a href='#!' optionid=" + response[0]._PollOptions[i].OptionID + " class='f18px c_light_black ml5px linkactive DeleteOption'><i class='material-icons vam'>close</i></a>" +
                  "</div>");
                            });
                        }


                    }

                   // SearchFriendsPartial("", "0", "0", "1", "20");
                }
            }
        })
        e.stopImmediatePropagation();
    });

    //$(document).on("click", ".SavePost", function (e) {
    //    var posttype = $(this).attr("posttype");
    //    if (posttype == "SavePost" || posttype == "SavePostToPlayList" || posttype == "SaveEvent" || posttype == "SavePostProfileAlbum") {
    //        $("#post_saved_to").modal("open");
    //        var AlbumTypeID = $(this).attr("AlbumTypeID");
    //        if (posttype == "SavePost" || posttype == "SaveEvent") {
    //            AlbumTypeID = "2";
    //        }
    //        if (posttype == "SavePostProfileAlbum") {
    //            setTimeout(function () {
    //                $(".SavePostOnAlbum").attr("PageName", "ProfileAlbum");
    //            }, 2000)
    //        }
    //        GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "10", "", "0");
    //        $("#post_saved_to").attr("AlbumTypeID", AlbumTypeID);
    //        if (posttype == "SaveEvent") {
    //            setTimeout(function () {
    //                $(".SavePostOnAlbum").attr("PageName", "EventSinglePage");
    //            }, 2000)
    //        }
    //    }
    //    e.stopImmediatePropagation();
    //});

    //$(document).on("click", ".ShareUrl", function (e) {
    //    var GrpvShareobj = "";
    //    var Url = $(this).attr("Url");
    //    GrpvShareobj = { title: 'Event', text: "", url: Url }
    //    GrpvShare(GrpvShareobj);
    //});
    $(document).on("click", ".SavePost", function (e) {
        var posttype = $(this).attr("posttype");
        if (posttype == "SavePost" || posttype == "SavePostToPlayList" || posttype == "SaveEvent" || posttype == "SavePostProfileAlbum") {
            $("#post_saved_to").modal("open");
            var AlbumTypeID = $(this).attr("AlbumTypeID");
            if (posttype == "SavePost") {
                AlbumTypeID = "2";
            }
            if (posttype == "SavePostProfileAlbum") {
                setTimeout(function () {
                    $(".SavePostOnAlbum").attr("PageName", "ProfileAlbum");
                }, 2000)
            }
            GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "10", "", "0");
            $("#post_saved_to").attr("AlbumTypeID", AlbumTypeID);
            if (posttype == "SaveEvent") {
                setTimeout(function () {
                    $(".SavePostOnAlbum").attr("PageName", "EventSinglePage");
                }, 2000)
            }
        }
        e.stopImmediatePropagation();
    });

    $(document).on("click", ".CopyAppLink", function (e) {
        var link = $(this).attr("link");
        var btnType = $(this).attr("btnType");
        if (btnType == "copy") {
            copyTextToClipboard(link.trim(), "Link");
        }
        else {
            window.open(link);
        }
        e.stopImmediatePropagation();
    });



    $(document).on("change", ".SinglePollOptionCheckGroup", function () {
        var Type = $(this).attr("type");
        var FeedID = $(this).attr("FeedID");
        var FeedChannelID = "";
        var ActivityID = "";
        var OptionText = $(this).attr("OptionText");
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
                $(".SinglePollOptionCheckGroup:checked").each(function () {
                    if (FeedChannelID == "") {
                        FeedChannelID = $(this).attr("FeedChannelID");
                    }
                    else {
                        FeedChannelID = $(this).attr("FeedChannelID");
                    }
                    if (ActivityID == "") {
                        ActivityID = $(this).attr("ActivityID");
                    }
                    else {
                        ActivityID = $(this).attr("ActivityID");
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
                if (FeedChannelID == "") {
                    FeedChannelID = $(this).attr("FeedChannelID");
                }
                else {
                    FeedChannelID = $(this).attr("FeedChannelID");
                }
                if (ActivityID == "") {
                    ActivityID = $(this).attr("ActivityID");
                }
                else {
                    ActivityID = $(this).attr("ActivityID");
                }
                if (OptionID == "") {
                    OptionID = $(this).attr("OptionID");
                }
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
        });
    });
    $(document).on("change", "#FileBtnEventCover", function (e) {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#FileBtnEventCover").get(0);
            var files = fileUpload.files;
            $("#EventCoverPhoto").attr("src", URL.createObjectURL(files[0]));
        });
    });
    $(document).on("Click", "#UploadEventCover", function () {
        if (window.FormData !== undefined) {
            var extn = [];
            var FeedID = urlParam("FeedID");
            var ActivityID = urlParam("ActivityID");
            var ActivityTypeID = urlParam("ActivityTypeID");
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

            else if (ActivityTypeID == "12") {
                FeedObjectTypeID = "110";
            }
            else if (ActivityTypeID == "13") {
                FeedObjectTypeID = "32";
            }
            else if (ActivityTypeID == "14") {
                FeedObjectTypeID = "20";
            }
            else if (ActivityTypeID == "15") {
                FeedObjectTypeID = "111";
            }
            var fileUpload = $("#FileBtnEventCover").get(0);
            if (fileUpload) {
                files = fileUpload.files;
            }
            var fileData = new FormData();
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
                extn.push(files[i].name.split(".")[1]);
            }
            if (files.length > 0) {

                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    async: false,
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

                            crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", "0.0", "0");
                            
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
    });



    $(document).on("click", ".inviteStudents", function () {
        var btn = $(this);
        var FeedChannel_ID = $(this).attr("FeedChannel_ID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var ActivityID = urlParam("ActivityID");
        var type = "Add";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Activity_Response",
            data: {
                FeedChannelID: LoginFeedChannelID, ActivityID: ActivityID,
                ResponsebyFeedChannelID: FeedChannel_ID,
                OptionID: "0", PaymentID: "0", type: type, ActivityTypeID: "0"
            },
            async: false,
            success: function (response) {
                if (type == "Add") {
                    $(btn).addClass("disabled");
                    var FeedID = urlParam("FeedID");
                    var NewFeedID = Insert_Crm_Feed_SharePost(FeedID, FeedChannel_ID, "", "4", "", "0");

                    var FileUrl = $scope.GetAllActivitiesOnActivityID[0].ActivityImagePath;
                    var FeedTagString = $scope.GetAllActivitiesOnActivityID[0].ActivityDetails;
                    var LoginName = $("#user_name").val();
                    var description = "Hi " + FeedChannelTitle + ", " + LoginName + " has invited you to the event.";
                    var message = description + "!" + FileUrl + "!" + FeedTagString + "!Event";

                    SendShareMessageNotification(LoginFeedChannelID, FeedChannel_ID, message, "EventInvitation", FeedID, "0");
                }
            }
        });
    });

    $(document).on("change", ".invite_to_event", function () {
        var chkProp = $(this).prop("checked");
        var type = "";
        if (chkProp) {
            type = "Add";
        }
        else {
            type = "delete";
        }
        var FeedChannel_ID = $(this).attr("FeedChannel_ID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var ActivityID = urlParam("ActivityID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Activity_Response",
            data: {
                FeedChannelID: LoginFeedChannelID, ActivityID: ActivityID,
                ResponsebyFeedChannelID: FeedChannel_ID,
                OptionID: "0", PaymentID: "0", type: type, ActivityTypeID: "0"
            },
            async: false,
            success: function (response) {
                if (type == "Add") {
                    var FeedID = urlParam("FeedID");
                    var NewFeedID = Insert_Crm_Feed_SharePost(FeedID, FeedChannel_ID, "", "4", "", "0");

                    var FileUrl = $scope.GetAllActivitiesOnActivityID[0].ActivityImagePath;
                    var FeedTagString = $scope.GetAllActivitiesOnActivityID[0].ActivityDetails;
                    var LoginName = $("#user_name").val();
                    var description = "Hi " + FeedChannelTitle + ", " + LoginName + " has invited you to the event.";
                    var message = description + "!" + FileUrl + "!" + FeedTagString + "!Event";

                    SendShareMessageNotification(LoginFeedChannelID, FeedChannel_ID, message, "EventInvitation", FeedID, "0");
                }
            }
        });
        
    });

    function crm_insert_Feed_Activity_Response_Users(FeedChannelID, ActivityID, ResponsebyFeedChannelID,
                 OptionID, PaymentID, type, FeedID, ActivityTypeID, PageID, PageSize, RecordType) {
        //$http.get("/workplace/crm_insert_Feed_Activity_Response_Users?FeedChannelID=" + FeedChannelID + "&ActivityID=" + ActivityID
        //    + "&ResponsebyFeedChannelID=" + ResponsebyFeedChannelID + "&OptionID=" + OptionID + "&PaymentID=" + PaymentID + "&type=" + type
        //    + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
        //        var obj = JSON.parse(response.data.ActionResult.result[0]);
        //        $scope.AttendingUsers = obj.table;
        //        if (type == "Get" || RecordType == "Notification") {
        //            var obj = $scope.AttendingUsers;
        //            $.each(obj, function (i) {
        //                var FeedChannel_ID = obj[i].responsebyfeedchannelid;
        //                SendEventNotification(FeedID, FeedChannel_ID);
        //            })

        //        }
        //    });

        $.ajax({
            type:"GET",
            url: "/workplace/crm_insert_Feed_Activity_Response_Users?FeedChannelID=" + FeedChannelID + "&ActivityID=" + ActivityID
            + "&ResponsebyFeedChannelID=" + ResponsebyFeedChannelID + "&OptionID=" + OptionID + "&PaymentID=" + PaymentID + "&type=" + type
            + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize,
            data: {},
            async: false,
            success: function (response) {
                var obj = JSON.parse(response.ActionResult.result[0]);
                $scope.AttendingUsers = obj.table;
                if (type == "Get" && RecordType == "Notification") {
                    var obj = $scope.AttendingUsers;
                    $.each(obj, function (i) {
                        var FeedChannel_ID = obj[i].responsebyfeedchannelid;
                        SendEventNotification(FeedID, FeedChannel_ID);
                    })

                }
            }
        })
      
    }

    function SendEventNotification(FeedID, FeedChannel_ID) {
        var FileUrl = $scope.GetAllActivitiesOnActivityID[0].ActivityImagePath;
        var FeedTagString = $scope.GetAllActivitiesOnActivityID[0].ActivityDetails;
        var ActivityTypeName = $scope.GetAllActivitiesOnActivityID[0].ActivityTypeName;
        var media_server = $scope.GetAllActivitiesOnActivityID[0].OnlineDeliveryMethod;
        var FeedObjectTypeID = "0";
        var ActivityTypeID = $scope.GetAllActivitiesOnActivityID[0].ActivityTypeID;
        if (ActivityTypeID == "10") {
            FeedObjectTypeID = "57";
        }
        else if (ActivityTypeID == "11") {
            FeedObjectTypeID = "105";
        }
        else if (ActivityTypeID == "12") {
            FeedObjectTypeID = "110";
        }
        else if (ActivityTypeID == "13") {
            FeedObjectTypeID = "32";
        }

        var LoginName = $("#user_name").val();        
        var FeedChannelID = $("#user_FeedChannelID").val();
        var description = LoginName + " Is Starting " + ActivityTypeName + ",Join now.";
        var message = FeedTagString + "!" + FileUrl + "!" + description + "!" + media_server;

        var Signal = "";
        if (FeedObjectTypeID == "57") {
            Signal = "LCA";
        }
        else if (FeedObjectTypeID == "105") {
            Signal = "LCV";
        }
        else if (FeedObjectTypeID == "110") {
            Signal = "LAM";
        }
        else if (FeedObjectTypeID == "32") {
            FeedObjectTypeID = "MEET";
        }

        if (FeedChannel_ID != FeedChannelID)
        {
            SendShareMessageNotification(FeedChannelID, FeedChannel_ID, message, Signal, FeedID, "0");
        }
        
    }

    function GetDateAndTime(Value, WeekName, Type) {

        Value = Value.replace(WeekName, "").replace(/,/g, "").trim();

        Value = Value.split(" ");
        if (Type == "Date") {
            Value = Value[1] + " " + Value[0] + ", " + Value[2];
        }
        else {
            Value = Value[3] + " " + Value[4];
        }
        return Value;

    }
    function CreateEventPartial() {
        $.ajax({
            type: "GET",
            url: "/workplace/CreateEventPartial",
            data: {},
            async: false,
            success: function (response) {
                $(".EventPartial").html(response);
                $('.datepicker').datepicker({
                    yearRange: [1980, 2020],
                    changeMonth: true,
                    changeYear: true,
                });
                $('.timepicker').timepicker();

            }
        })
    }

    function CreatePollPartial() {
        $.ajax({
            type: "GET",
            url: "/workplace/CreatePollPartial",
            data: {},
            async: false,
            success: function (response) {
                $("#PollPartial").html(response);
            }
        })
    }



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

});
app.factory('EventPageFactory', function ($http, $timeout, $q) {
    return {
        GetAllActivitiesOnActivityID: function (FeedChannelID, FeedID, ActivityTypeID, IsCoHosts) {
            var deferred = $q.defer();
            
            var dataValue = JSON.stringify({ 'FeedChannelID': FeedChannelID, 'FeedID': FeedID, 'ActivityTypeID': ActivityTypeID, 'IsCohost': IsCoHosts });
            $http({ method: 'POST', url: '/workplace/GetAllActivities', data: dataValue }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Get_Feed_FileObjectPathJson: function (FeedID, ObjectID, ActivityID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ObjectID': ObjectID, 'FeedID': FeedID, 'ActivityID': ActivityID });
            $http({ method: 'POST', url: '/workplace/Get_Feed_FileObjectPathJson', data: dataValue }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        }
    }

});