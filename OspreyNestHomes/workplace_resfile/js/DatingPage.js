
var Is_pageLoaded = false;
var chatMessageChannel = "";
var LocationSearch;
function pageLoaded() {
    Is_pageLoaded = true;
}
var onlinechatclass = "border4pxinherit text-lighten-2 z-depth-1 green-text";

var app = angular.module("Dating", ['angular.filter']).config([
    '$compileProvider',
    function ($compileProvider) {
        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent):/);
        // Angular before v1.2 uses $compileProvider.urlSanitizationWhitelist(...)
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

app.controller("DatingPage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    $scope.LoginUserImage = $("#user_image").val();
    $(document).ready(function () {
        var ViewFrom = urlParam("ViewFrom");
        var From = urlParam("From");
        if (From == "Dating") {
            var ListingID = urlParam("ListingID");
            OpenDatingNotification(ListingID);
            var selfListingID = urlParam("MyListingID");
            $scope.ListingIDLogin = selfListingID;
            var LoginFeedChannelID = $("#user_FeedChannelID").val();            
            $scope.MoreInformationMode = "Notification";
            $scope.ResponseID = urlParam("ResponseID");
            $scope.ResponseByFeedChannelID = urlParam("ResponseByFeedChannelID");
            $(".ShiftButton").addClass("topleft0px rot_90");
            $(".ShiftButton").removeClass("bottomright0px");
            $http.get("/workplace/GetDatingProfileData?ListingByFeedChannelID=" + LoginFeedChannelID + "&ListingCategoryID=9&ListingID=" + selfListingID).then(function mySuccess(response) {
               $scope.DatingDetailsProfile = response.data;                
            });
            GetDatingDetailsProfile(LoginFeedChannelID, "9", "0");
        }
        else if (From == "Share") {
            OpenDatingNotification(urlParam("ListingID"));
            $(".ShiftButton").addClass("topleft0px rot_90");
            $(".ShiftButton").removeClass("bottomright0px");
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            GetDatingDetailsProfile(LoginFeedChannelID, "9", "0");
            $scope.MoreInformationMode = "Share";
            $(".ProfileSelectionFeedShowHide").removeClass("hide");
            
            //var ListingID = $("#FeedDatingResponseByListingId").attr("ListingID");
            //$scope.ListingIDLogin = ListingID;
            //ListingIDSlider = ListingID;
            //GetDatingDetails(LoginFeedChannelID, ListingID, "0", "1", "0");
            //$("#dateingmatch").modal("open");
            //GetDatingDetailsProfile(LoginFeedChannelID, "9", ListingID);
        }
        else if (From == "Matched") {
            var ListingID = urlParam("ListingID");
            var MyListingID = urlParam("MyListingID");
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            $("#dateingmatch").modal("open");
            $(".tabs").tabs("select", "datingMatchedListing");
            
            GetResponseDating(LoginFeedChannelID, "0", "9", MyListingID, "0", "1", "10", "1","","","11");//1
            GetDatingDetailsProfile(LoginFeedChannelID, "9", MyListingID);//2
        }
        else {
            //$(".tabs").tabs("select", "dateinghome");
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            
            GetDatingDetailsProfile(LoginFeedChannelID, "9", "0");
            $(".ProfileSelectionFeedShowHide").addClass("hide");
            $(".ShiftButton").removeClass("topleft0px rot_90");
            $(".ShiftButton").addClass("bottomright0px");
        }
        AdsVehicle();
    });
    Showgenderandorientation();
    function Showgenderandorientation() {
        $http.get("/workplace/Showgenderandorientation").then(function mySuccess(response) {
            $scope.Showgenderandorientation = response.data;
        });

    }
    $(document).ready(function () {
        setTimeout(function run() {
            if (Is_pageLoaded) {
                LoadAllPartials();
            }
            else {
                setTimeout(run, 100);
            }
        }, 100);
    });
    function LoadAllPartials() {
        loadGoogleChartsAPI();
        LoadChat_Message_Partial();
        GetFeedPopUpsPartial();
        ReturnPartial("_Collection");
        GetAllContactLanguages();
        //$(".tabs").tabs("select", "dateinghome");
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
    function GetFeedPopUpsPartial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetFeedPopUpsPartial",
            async: false,
            data: {},
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Feed_PopUps_Partial").html(result);
                ReturnPartial("_WatchVideos");
            }
        })
    }
    function ReturnPartial(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                basicModal($(".AppendPartial[PageName='" + PageName + "']").find(".modal"));
            }
        });
    }
    $(document).on("click", ".CloseDatingIframe", function () {
        var ViewFrom = urlParam("ViewFrom");
        if (ViewFrom == "Android") {
            var backurl = urlParam("backpage");
            window.location.href = backurl;
        }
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
    function GetUserName(FeedChannelID) {
        var result = "";

        $.ajax({
            type: "GET",
            url: "/workplace/GetUserDetailOverFeedChannelID",
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    } 
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        var GoogleApiKey = $("#GoogleApiKey").val();
        // This script has a callback function that will run when the script has
        // finished loading.
        script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000&callback=initialize";
        script.type = "text/javascript";
        document.getElementsByTagName("head")[0].appendChild(script);
    }

    $(document).on("click", ".gotoMessage", function ()
    {
        $(".pageloader").removeClass("showloader");
        var FeedChannelLogo = $(this).attr("FeedChannelLogo");
        var FeedChannelGroupID = $(this).attr("FeedChannelGroupID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        var participanttypeid = $(this).attr("participanttypeid");
        var FeedChannelBanner = $(this).attr("FeedChannelBanner");
        var User_FeedChannelID = $("#user_FeedChannelID").val();
        var isBlocked = $(this).attr("isBlocked");
        $(".msgchatcontentbox").removeClass("d-none");
        $("#SingleHeader").removeClass("d-none");
        $("#SingleHeader").removeClass("hide");
        $("#GroupHeader").addClass("d-none");
        $("#GroupHeader").addClass("hide");
        $(".SendContactToUser").removeClass("d-none");
        $(".SendContactToUser").removeClass("hide");
        $("#BroadcastHeader").addClass("d-none");
        $("#BroadcastHeader").addClass("hide");
        $("#PageHeader").addClass("d-none");
        $("#PageHeader").addClass("hide");
        $http.get("/workplace/GetUserInfo?ContactID=" + FeedChannelGroupID).then(function mySuccess(response) {
            $scope.GetUserDetails = response.data;
        });
        crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);
        $(".ShareChatProfile").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/User_Profile?FeedChannelID=" + FeedChannelID + "#Intent;scheme=https;");
        if (isBlocked == "0") {
            var html = $(".BlockHtmlPopUp").html();
            html = html.replace("Unblock", "Block");
            $(".BlockHtmlPopUp").html(html);
            $($(".BlockChatUserForMessage")[0]).attr("block", "Block");
            $($(".BlockChatUserForMessage")[0]).html("Block");
            $(".BlockChatUserForMessage[block='Report_Block']").removeClass("hide");
        }
        else {
            var html = $(".BlockHtmlPopUp").html();
            html = html.replace("Block", "Unblock");
            $(".BlockHtmlPopUp").html(html);
            //$(".BlockHtmlPopUp").html("Unblock");
            $($(".BlockChatUserForMessage")[0]).attr("block", "Unblock");
            $($(".BlockChatUserForMessage")[0]).html("Unblock");
            $(".BlockChatUserForMessage[block='Report_Block']").addClass("hide");
        }
        GetChatBackground(User_FeedChannelID);
        GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);

        $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
        $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
        $(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
        $(".MessageBoxUserProfileName").html(FeedChannelTitle);
        $("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
        $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
        $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
        $("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
        $("#SendMessage").attr("participanttypeid", participanttypeid);
        $("#SendMessage").removeAttr("sendToCustomListID");
        $("#SendMessage").attr("isBlocked", isBlocked);
        var MuteNotificationStatus = MuteNotification(User_FeedChannelID, "4", FeedChannelID, "0", "0");
        if (MuteNotificationStatus.FeedChannelNotificationScopeID == "5") {
            $(".MuteNotificationInfo").prop("checked", true);
           
        }
        else {
            $(".MuteNotificationInfo").prop("checked", false);
            
        }
        var pubnubchannel = "";
        if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
            pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
        }
        else {
            pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
        }
        if (participanttypeid == "9" || participanttypeid == "7") {
            pubnubchannel = FeedChannelID;
        }

        ChatMessageChannel = pubnubchannel;
        pubnub_FeedChannelID = pubnubchannel;
        //pubnub.subscribe({ channels: [FeedChannelID], withPresence: true });
        //pubnub.subscribe({ channels: [User_FeedChannelID], withPresence: true });
        $("#typingstatus").addClass("d-none");
        $(".PostFloat_Participant").hide();
        pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
        var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID + "#Intent;scheme=https";
        //href = href.replace("getcontacts", "getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID);
        $(".SendContactToUser").attr("href", href);
        GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
        $("#teammessages").modal("open");
        var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
        if (isBlocked == 0) {
            getOnlineStatus(pubnubchannel, FeedChannelID);
        }
        //window.location.href = "/workplace/Post_Feed?FeedChannelID=0&Page=Profile&ContactID=" + Applicant_ID + "&backpage=" + window.location.href.replace(/#!/g, "").replace("?ParticipantTypeID=" + ParticipantTypeID, "").replace(/&/g, "!") + "&ParticipantTypeID=" + ParticipatTypeID;

    });
    function crm_get_feed_getcommongroups(FeedChannelID1, FeedChannelID2) {
        $http.get("/workplace/crm_get_feed_getcommongroups?FeedChannelID1=" + FeedChannelID1 + "&FeedChannelID2=" + FeedChannelID2).then(function mySuccess(response) {
            $scope.GroupsInCommon = response.data;
        })
    }
    function GetChatBackground(FeedChannelID) {
        $http.get("/workplace/crm_get_Feed_Wallpaper?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.WallpaperLiberary = response.data;
            if (response.data.length > 0) {
                if (response.data[0].WallpaperType == "Image") {

                    $("#teammessages").css("background", "url('" + response.data[0].ImageFilePath + "')");
                }
                else if (response.data[0].WallpaperType == "Solid") {
                    //$("#teammessages").removeAttr("background-img");
                    $("#teammessages").css("background", response.data[0].ColorCode);
                }
                else if (response.data[0].WallpaperType == "Transparent") {
                    $("#teammessages").css("background", "none");
                }
                else if (response.data[0].WallpaperType == "No Wallpaper") {
                    //$("#teammessages").css("background", "url(../images/msgbg.png)");
                }
            }

        });

    }
    function GetAllFeedLabels(LabelGroupID, FeedChannelID, FeedTypeiD, LoginFeedChannelID) {
        $http.get("/workplace/GetAllFeedLabels?LabelGroupID=" + LabelGroupID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&FeedTypeiD=" + FeedTypeiD).then(function mySuccess(response) {
            $scope.AllFeedLabel = response.data;
        })
    }

    function MuteNotification(LoginFeedChanneLID, HomePageButtonID, FeedChannelID, FeedChannelNotificationScopeID, Minutes) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Update_feed_Notificaiton_settings",
            data: { LoginFeedChanneLID: LoginFeedChanneLID, HomePageButtonID: HomePageButtonID, FeedChannelID: FeedChannelID, FeedChannelNotificationScopeID: FeedChannelNotificationScopeID, Minutes: Minutes },
            async: false,
            success: function (response) {
                if (FeedChannelNotificationScopeID == "0") {
                    result = response;
                }

            }
        });
        return result;
    }
    function GetAllMessages(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, type) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllMessages",
            data: { FeedChannelID: FeedChannelID, SearchID: SearchID, PageNo: PageNo, SearchString: SearchString, CustomFriendListID: CustomFriendListID, FeedID: FeedID },
            //async: false,
            success: function (response) {
                result = response;
                if (PageNo != "1") {
                    if (response != "No Record") {
                        $("#AllMessages msgloader").remove();
                        $("#AllMessages").prepend(response);
                        clearTimeout(onscrollmsgload_clear);
                        var onscrollmsgload_clear = setTimeout(function () {
                            $("#teammessages").removeClass("onscrollmsgloading bottomloader");
                            $("#teammessages").removeClass("msgdataloaded");
                        }, 1000);
                        $(".w100_parent").parent().addClass("w100");
                    }

                }
                else {
                    if (FeedID != "0") {
                        if (type == "Reply") {
                            $("#AllMessages").prepend(response);
                        }
                        else {
                            $("#InfoMessage").html(response);
                            $(".w100_parent").parent().addClass("w100");
                        }

                    }
                    else {
                        $("#AllMessages").html(response);
                        $(".w100_parent").parent().addClass("w100");

                    }
                }
                if (!$("#teammessages").hasClass("msgdataloaded")) {
                    $("#teammessages").addClass("msgdataloaded");

                }
                BindJsForHold();
                //MessageFeedLocation();
                setTimeout(function () {
                    seemoretext()
                    dom_pxvalue();
                    $('.materialboxed').materialbox();
                }, 500)
            }
        })

        return result;


    }
    function BindJsForHold() {
        setTimeout(background_img, 100);
        $(function () {

            $(".chatmessage .msg").bind("taphold", tapholdHandler);

            function tapholdHandler(event) {
                $(this).removeClass("msgtouch");
                $(this).find(".msgtouchshadow").remove();

                $(this).addClass("msgselected")
                $(this).closest(".chatmessage").addClass("msg_selected_state");
                if ($(this).find(".msgselectshadow").length < 1) {
                    var Starmsg = $(this).attr("starmsg");
                    if (Starmsg == "1") {
                        $(".StarredMessage").attr("unstared");
                    }
                    else {
                        $(".StarredMessage").removeAttr("unstared");
                    }
                    $(this).append("<div class='msgselectshadow'></div>")
                }

                var lengthselectedmsg = $(this).parent().find(".msgselected").length;
                if (lengthselectedmsg > 0) {
                    $(".userchatheader").css("display", "none");
                    $(".msgeditheader").css("display", "flex");
                    $(".msgselectcount").text(lengthselectedmsg)
                }
                else if (lengthselectedmsg < 1) {


                    $(".userchatheader").css("display", "flex");
                    $(".msgeditheader").css("display", "none");
                }

                if (lengthselectedmsg > 1) {
                    $(".msgdotoptionbtn ,.msgreplybtn").hide()
                    $(".msgcopybtn").show();
                }
                else if (lengthselectedmsg < 2) {
                    $(".msgdotoptionbtn ,.msgreplybtn").show()
                    $(".msgcopybtn").hide();
                }
                if (!$("#GroupHeader").hasClass("hide")) {
                    $(".Infoli").addClass("hide");
                    $(".Copyli").addClass("hide");
                    $(".Privateli").removeClass("hide");
                    $(".MessageToMemberli").removeClass("hide");
                }
                else {
                    $(".Infoli").removeClass("hide");
                    $(".Copyli").removeClass("hide");
                    $(".Privateli").addClass("hide");
                    $(".MessageToMemberli").addClass("hide");
                }
            }
        });
    }
    function crm_Feed_IsBlockedForMessage(FeedChannelID1, FeedChannelID2) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Feed_IsBlockedForMessage",
            data: { FeedChannelID1: FeedChannelID1, FeedChannelID2: FeedChannelID2 },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    function getOnlineStatus(Channel, FeedChannelID) {
        var UserOnlineOnChat = 0;
        pubnub.hereNow({
            channels: [globalChannel, Channel],
            includeUUIDs: true,
            includeState: true
        },
            (status, response) => {
                var result = response.channels[globalChannel];
                var userchatstatus = response.channels[Channel];
                if (userchatstatus == undefined) {
                    UserOnlineOnChat = 0;
                    return;
                }
                else {

                    var userindex = userchatstatus.occupants.findIndex(x => x.uuid == FeedChannelID);
                    if (userindex != -1) {
                        UserOnlineOnChat = 1;
                    }

                }
                var index = 0;
                if (userchatstatus.occupants.length > 1) {
                    index = userchatstatus.occupants.findIndex(x => x.uuid == FeedChannelID);
                }
                else if (result.occupants.length > 0) {
                    index = result.occupants.findIndex(x => x.uuid == FeedChannelID);
                }
                if (index != -1) {
                    $("#typingstatus").show();
                    $("#typingstatus").html("Online");
                    $(".MessageBoxUserProfilePic").addClass(onlinechatclass);
                    $(".MessageBoxUserProfilePic").removeClass("border1pxfff");
                }
                else {
                    $("#typingstatus").hide();
                    $("#typingstatus").html("");
                    $(".MessageBoxUserProfilePic").removeClass(onlinechatclass);
                    $(".MessageBoxUserProfilePic").addClass("border1pxfff");
                }
            });

    }
    $(document).on("click", "#SendMessage", function (e) {
        $("#SendMessage").addClass("disabled");

        PostFeed("SendMessage");

        e.stopImmediatePropagation();
    });
    function user_CanMessage(RecieverFeedChannelID) {
        var result = 0;
        $.ajax({
            type: "GET",
            url: "/workplace/user_CanMessage",
            data: { RecieverFeedChannelID: RecieverFeedChannelID },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    $(document).on("change", ".SendMessage", function (e) {
        if ($(this).prop("checked")) {
            $("#TextMessage").val("&#10084;&#65039;");
            var FeedChannelID = $(this).attr("FeedChannelID");
            var participanttypeid = $(this).attr("participanttypeid");
            var FeedChannelGroupID = $(this).attr("FeedChannelGroupID");
            $("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
            $("#SendMessage").attr("participanttypeid", participanttypeid);
            $("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);

            PostFeed("SendMessage");

        }
        e.stopImmediatePropagation();
    });
    function PostFeed(SendType, userPlace, userLocalityID, userLatitude, userLongitude) {
        var TextMessage = $("#TextMessage").val();

        var FeedID = $("#TextMessage").parent().find(".s_r_msgbox").attr("FeedID");
        var User_FeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
        var CustomListID = $("#SendMessage").attr("sendToCustomListID");
        var FeedChannelGroupID = $("#SendMessage").attr("sendToFeedChannelGroupID");
        var pubnubchannel = "";
        var FeedVisibilityID = "4";

        if (CustomListID != undefined) {
            FeedChannelID = "0";
            FeedChannelGroupID = "0";
            FeedVisibilityID = "8";
            pubnubchannel = CustomListID;
        }
        else {
            var i_can_msg = user_CanMessage(FeedChannelID);
          
            if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
            }
            else {
                pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
            }

        }

        var FeedObjectTypeID = "1";
        var FeedObjectFilePath = "";
        var FeedByID = "1";

        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = "";
        var Type = "MeesageFeed";
        var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
        if (ParticipantTypeID == undefined) {
            ParticipantTypeID = "0";
        }
        if ((ParticipantTypeID != "1" && ParticipantTypeID != "0") && CustomListID == undefined) {
            pubnubchannel = FeedChannelID;
        }
        var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
        if (TextMessage != "") {
            if (FeedID != undefined && FeedID != null && FeedID != "") {
                var ReplyPrivate = $("#TextMessage").parent().find(".s_r_msgbox").attr("ReplyPrivate");
                var feedbyfeedchannelid = "";
                var VisibilityID = "4";
                if (ReplyPrivate != undefined) {
                    feedbyfeedchannelid = $(".chat_mymsg[FeedID='" + FeedID + "']").attr("feedbyfeedchannelid");
                    VisibilityID = "6";
                    feedbyfeedchannelid = User_FeedChannelID + "," + feedbyfeedchannelid;
                }
                if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {
                    TextMessage = TextMessage + "~Reply";

                    SendMessage(pubnubchannel, TextMessage, FeedID);


                }
                TextMessage = TextMessage.replace("~Reply", "");
                Insert_Crm_Feed_Share(FeedID, FeedChannelID, TextMessage, VisibilityID, feedbyfeedchannelid);
                $(".msgeditheader").css("display", "none");
                $(".userchatheader").css("display", "flex");
            }
            else {
                if (TextMessage.match(/^http([s]?):\/\/.*/)) {
                    FeedObjectTypeID = "15";

                }
                FeedID = get_sequence_FeedID(1);
                if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {

                    SendMessage(pubnubchannel, TextMessage, FeedID);


                }
                crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1");
            }



            if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
                if (TextMessage != "") {
                    SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID, "0");

                }

            }
            else {

                if (CustomListID != undefined && (isBlocked == "0" || isBlocked == undefined)) {
                    SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, CustomListID);
                }
                else if (FeedChannelID != "0" && (isBlocked == "0" || isBlocked == undefined)) {
                    SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, "0");
                }
            }
            $("#TextMessage").val("");
            $(".s_r_replybox").remove();
        }
        else if (SendType == "CurrentLocation") {
            FeedID = get_sequence_FeedID(1);
            crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1");

            var Place = $("#user_address").val();
            var LocalityID = GetLocalityID(Place);
            var Latitude = $("#Latitude").val();
            var Longitude = $("#Longitude").val();
            var PlaceID = GetPlaceID(Latitude, Longitude);
            if (LocalityID == null || LocalityID == undefined || LocalityID == "") {
                LocalityID = "0";
            }
            Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, PlaceID, "1", "");
            if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {

                SendMessage(pubnubchannel, "Location", FeedID);

            }

            if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
                if (TextMessage != "") {
                    SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID, "0");
                }
                else {
                    if (isBlocked == "0" || isBlocked == undefined) {
                        SendMessageNotification(User_FeedChannelID, pubnubchannel, "Current Location", "", FeedID, "0");
                    }
                }
            }
            else {
                if (TextMessage == "") {
                    TextMessage = "Current Location";
                }
                if (CustomListID != undefined && (isBlocked == "0" || isBlocked == undefined)) {
                    SendMessageNotification(User_FeedChannelID, "0", TextMessage, "", FeedID, CustomListID);
                }
                else {
                    if (isBlocked == "0" || isBlocked == undefined) {
                        SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, "0");
                    }
                }
            }
            $("#w_chatlocation").modal("close");
        }
        else if (SendType == "Location") {
            FeedID = get_sequence_FeedID(1);
            crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1");
            var PlaceID = GetPlaceID(userLatitude, userLongitude);

            Insert_FeedLocation(FeedID, userPlace, userLatitude, userLongitude, userLocalityID, PlaceID, "1", "");
            if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {
                SendMessage(pubnubchannel, "Location", FeedID);
            }
            if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
                if (TextMessage != "" && (isBlocked == "0" || isBlocked == undefined)) {
                    SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID);
                }
                else {
                    if (isBlocked == "0" || isBlocked == undefined) {
                        SendMessageNotification(User_FeedChannelID, pubnubchannel, "Location", "", FeedID);
                    }
                }
            }
            else {
                if (TextMessage == "") {
                    TextMessage = "Location";
                }
                if (CustomListID != undefined && (isBlocked == "0" || isBlocked == undefined)) {
                    SendMessageNotification(User_FeedChannelID, "0", TextMessage, "", FeedID, CustomListID);
                }
                else {
                    if (isBlocked == "0" || isBlocked == undefined) {
                        SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, "0");
                    }
                }
            }
            $("#w_chatlocation").modal("close");
        }
        $("#SendMessage").removeClass("disabled");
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
    function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID, IsPosted) {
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

    function Insert_Crm_Feed_Share(FeedID, FeedChannelID, ShareText, VisibilityID, VisibilitySpecificFriendList) {


        var VisibilityExceptFriendList = "";
        var CustomFriendListID = "";


        $.ajax({
            type: "GET",
            url: "/workplace/Insert_Crm_Feed_Share",
            data: { FeedID: FeedID, ShareText: ShareText, FeedChannelID: FeedChannelID, VisibilityID: VisibilityID, VisibilityExceptFriendList: VisibilityExceptFriendList, VisibilitySpecificFriendList: VisibilitySpecificFriendList, CustomFriendListID: CustomFriendListID, IsMessageFeed: "1" },
            async: false,
            success: function (response) {
                var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
                if (CustomFriendListID != undefined) {
                    FeedChannelID = "0";
                }
                GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
            }
        });
    }
    function SendMessage(pubnubchannel, url, FeedID) {
        var value = "";
        if (url.trim() != "") {
            value = url;
        }
        else {
            value = input.value;
        }
        pubnub.subscribe({ channels: [pubnubchannel], withpresence: true });
        pubnub.publish({
            message: FeedID + "~" + value,
            channel: pubnubchannel,
            storeinhistory: true,
            ttl: 24
        });
        pubnub.signal({
            channel: globalChannel,
            message: "#600." + FeedID + "~" + value + "." + pubnubchannel.replace(".", "!")
        });
    }
    function SendMessageNotification(User_FeedChannelID, FeedChannelID, Message, type, FeedID, CustomListID, NotificationImage, Title) {
        return new Promise((resolve) => {
            if (type == null || type == undefined || type == "") {
                type = "Message";
            }
            var FeedChannel_Detail = GetUserName(FeedChannelID);
            var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
            var FeedChannel_Name = FeedChannel_Detail.full_name;
            $.ajax({
                type: "GET",
                url: "/workplace/SendMessageNotification",
                data: {
                    User_FeedChannelID: User_FeedChannelID,
                    FeedChannelID: FeedChannelID, Message: Message,
                    Type: type, FeedID: FeedID,
                    ParticipantTypeID: ParticipantTypeID,
                    FeedChannel_Name: FeedChannel_Name,
                    CustomListID: CustomListID,
                    NotificationImage: NotificationImage, Title: Title
                },
                //async: false,
                success: function (response) {

                }
            });
            resolve(true);
        })


    }

    $(document).on("click", ".BindReportReason", function () {
        
        var ActionType = "Get Reasons";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_insert_feed_reportFeed(ActionType, "0", "0", LoginFeedChannelID, "0", "0", "");
        var FeedID = $(this).attr("FeedID");
        var ListingByFeedChannelID = $(this).attr("ListingByFeedChannelID");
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
      
        $("#ReportReasonDiv").find(".ReasonDiv").eq(0).before   ("<div class='grey lighten-4 cr_toggle brds5px overflow_hidden black-text bold4 mb5px mr5px ReasonDiv'>"+
            "<input type='radio' name='ReportReason' class='cr_input ReportReason' checked FeedReportReasonID='" + FeedReportReasonID + "' FeedReportReasonText='" + FeedReportReasonText+"' >"+
            "<div class='cr_default padding5px'>" + FeedReportReasonText +"</div>"+
            "<div class='cr_active white-text blue black-text padding5px'>" + FeedReportReasonText +"</div>"+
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
            else if (ActionType == "Insert"){
                M.toast({ html: "Report Submitted." }, 1000);
                $("#morereport_Grapevine").modal("close");
            }
        });
    }
    $(document).on("click", ".LikedListingByYou", function () {
        var ResponseByListingID = $scope.DatingDetailsProfile._Dating[0].ListingID;
        GetResponseDating("0", "0", "9", "0", ResponseByListingID, "1", "10", "0","","12,15","0");//LikedListingByYou
        var ListingID = ResponseByListingID;
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        GetResponseDating(LoginFeedChannelID, "0", "9", ListingID, "0", "1", "10", "0", "", "12,15","0");//LikedYourListing
        $(".tabs").tabs("select", "dateing_likescount");
    });
    $(document).on("click", ".MessageMatchedListing", function () {
        var ListingID = $scope.ListingIDLogin;
        GetResponseDatingMessage("0", "0", "9", "0", ListingID, "1", "10", "1", "", "", "11");//MatchYourListing
        GetAllFeedsSearch();
    });
    function GetResponseDatingMessage(ListingByFeedChannelID, ResponseByFeedChannelID, ListingCategoryID, ListingID, ResponseByListingID, PageID, PageSize, Matched, ResponseStatusIDList, ResponseByResponseStatusIDList, MatchStatusID) {
        $http.get("/workplace/GetResponseDatingMessage?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingCategoryID=" + ListingCategoryID + "&ListingID=" + ListingID + "&ResponseByListingID=" + ResponseByListingID + "&ResponseStatusIDList=" + ResponseStatusIDList + "&ResponseByResponseStatusIDList=" + ResponseByResponseStatusIDList + "&PageID=" + PageID + "&PageSize=" + PageSize + "&Matched=" + Matched + "&MatchStatusID=" + MatchStatusID).then(function mySuccess(response) {
            refreshsuggested = 0;
                $scope.MessageMatchedListing = response.data;
                setTimeout(function () {
                    $('.datematchingcarousel').carousel({
                        fullWidth: true,
                        indicators: true,
                    });
                    $('.dropdown-trigger').dropdown();

                }, 1000)
                setTimeout(function () {
                    dom_pxvalue();
                }, 1000);
        });
    }

    $(document).on("click", ".MatchedListing", function () {
        var ListingID = $scope.ListingIDLogin;
        GetResponseDating("0", "0", "9", "0", ListingID, "1", "10", "1", "", "", "11");//MatchYourListing
    });
    $(document).on("click", ".RecycleQuery", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var ListingID = $scope.ListingIDLogin;
        $("#Refresh").addClass("fa-spin");
        GetDatingDetails(LoginFeedChannelID, ListingID, "0", "1", "1");
    });
    $("#dateinglikesinfo").scroll(function (e) {
        var windowheight = $("#dateinglikesinfo").height();
        var documentheight = $("#dateinglikesinfo").find(".datedoc:visible").height();
        var scrolltop = $("#dateinglikesinfo").scrollTop();
            var x = windowheight + scrolltop + 5;
            if (x == documentheight || x > documentheight) {
                if ($("#dateing_likessend").hasClass("active")) {
                    $("body").addClass("bottomloader");
                    var PageNo = $("#dateing_likessend").find(".PageNo").last().attr("PageNo");
                    PageNo = parseInt(PageNo) + 1;
                    if (refreshsuggested == 0) {
                        refreshsuggested = 1;
                        var ResponseByListingID = $scope.DatingDetailsProfile._Dating[0].ListingID;

                        GetResponseDating("0", "0", "9", "0", ResponseByListingID, PageNo, "10", "0", "", "12,15","0");//LikedListingByYou
                    }
                }
                else if ($("#dateing_likescount").hasClass("active")) {
                    var PageNo = $("#dateing_likescount").find(".PageNo").last().attr("PageNo");
                    PageNo = parseInt(PageNo) + 1;
                    if (refreshsuggested == 0) {
                        refreshsuggested = 1;
                        var ListingID = $scope.DatingDetailsProfile._Dating[0].ListingID;
                        var LoginFeedChannelID = $("#user_FeedChannelID").val();
                        GetResponseDating(LoginFeedChannelID, "0", "9", ListingID, "0", PageNo, "10", "0", "", "12,15","0");//LikedYourListing
                    }
                }
                    else if ($("#dateing_toppicks").hasClass("active")) {
                        var PageNo = $("#dateing_toppicks").find(".PageNo").last().attr("PageNo");
                        PageNo = parseInt(PageNo) + 1;
                        if (refreshsuggested == 0) {
                            refreshsuggested = 1;
                            var ListingID = $scope.DatingDetailsProfile._Dating[0].ListingID;
                            var LoginFeedChannelID = $("#user_FeedChannelID").val();
                            GetDatingDetails(LoginFeedChannelID, ListingID, "0", PageNo, "0", "1");
                        }
                    }
            } else {
                // $("body").removeClass("bottomloader");
            }
        
    });
    function GetResponseDating(ListingByFeedChannelID, ResponseByFeedChannelID, ListingCategoryID, ListingID, ResponseByListingID, PageID, PageSize, Matched, ResponseStatusIDList, ResponseByResponseStatusIDList, MatchStatusID) {
        $http.get("/workplace/GetResponseDating?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingCategoryID=" + ListingCategoryID + "&ListingID=" + ListingID + "&ResponseByListingID=" + ResponseByListingID + "&ResponseStatusIDList=" + ResponseStatusIDList + "&ResponseByResponseStatusIDList=" + ResponseByResponseStatusIDList + "&PageID=" + PageID + "&PageSize=" + PageSize + "&Matched=" + Matched + "&MatchStatusID=" +MatchStatusID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (Matched == "0") {
                if (ResponseByListingID != "0") {
                    if (PageID == "1") {
                        $scope.LikedListingByYou = response.data;
                    }
                    else {
                        $scope.LikedListingByYou = $scope.LikedListingByYou.concat(response.data);
                    }
                }
                else {
                    if (PageID == "1") {
                        $scope.LikedYourListing = response.data;
                    }
                    else {
                        $scope.LikedYourListing = $scope.LikedYourListing.concat(response.data);
                    }
                }
                setTimeout(function () {
                    dom_pxvalue();
                }, 1000);
            }
            else {
                $scope.MatchedListing = response.data;
                setTimeout(function () {
                    $('.datematchingcarousel').carousel({
                        fullWidth: true,
                        indicators: true,
                    });
                    $('.dropdown-trigger').dropdown();

                }, 1000)
                setTimeout(function () {
                    dom_pxvalue();
                }, 1000);
            }

        });
    }
    function GetDatingUserdetails(FeedChannelID, ListingContractType) {
        $http.get("/workplace/GetDatingUserdetails?FeedChannelID=" + FeedChannelID + "&ListingContractType=" + ListingContractType).then(function mySuccess(response) {
            $scope.SingleMoreInformation._UserEditPagedetails = response.data;
        });
    }
    function GetDatingResponseSingle(ListingID) {
        $http.get("/workplace/GetDatingResponseSingle?ListingID=" + ListingID).then(function mySuccess(response) {
            $scope.SingleMoreInformation = response.data._BindJobListingValueUnit[0];
            $scope.SingleMoreInformation.ResponseByResponseStatusID = $scope.Information.ResponseByResponseStatusID;
            $scope.SingleMoreInformation.ResponseID = $scope.Information.ResponseID;
            $scope.SingleMoreInformation.ResponseStatusID = $scope.Information.ResponseStatusID
            if ($scope.SingleMoreInformation.ListingContractType == 'Marriage') {
                IncomeDetails();
            }
        });
    }
    function GetAllFeedsSearch() {
        var FeedBy = "";
        var FeedChannelID = "0";
        var ParticipantTypeID = "0";
        var PageName = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: {
                PageName: PageName, FeedChannelID: FeedChannelID, FeedBy: FeedBy, ContactID: "",
                FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: ParticipantTypeID,
                ObjectTypeID: "29", FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0"
            },
            async: true,
            success: function (response) {
                $("#dateing_feed").html(response);
                setTimeout(function () {

                    $("#dateing_feed .carousel.carousel-slider").carousel({
                        fullWidth: true,
                        indicators: true,
                    });
                    $("#dateing_feed .carousel.carousel-slider").css("height", "245px");
                }, 500)
            }
        });
    }
    $("#datingcomment").scroll(function (e) {
        if ($(".FeedsDatingActive").hasClass("active")) {
            var windowheight = $("#datingcomment").height();
            var documentheight = $("#dateing_feed").height();
            var scrolltop = $("#datingcomment").scrollTop();

            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {
                var inputlength = $("#dateing_feed").find(".SearchID").length;
                var SearchID = $("#dateing_feed").find(".SearchID")[inputlength - 1];
                SearchID = $(SearchID).val();
                var pageno = $("#dateing_feed").find(".PageNo")[inputlength - 1];
                pageno = $(pageno).val();
                pageno = parseInt(pageno) + 1;
                var FeedChannelID = "0";
                var PageName = "";
                setTimeout(function () {
                    $.ajax({
                        type: "GET",
                        url: "/workplace/GetAllFeeds",
                        data: {
                            PageName: PageName, FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "",
                            FeedID: "0", PageNo: pageno, SearchID: SearchID, SearchString: "", ParticipantTypeID: "0",
                            ObjectTypeID: "29", FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0"
                        },
                        async: false,
                        success: function (response) {
                            $("#dateing_feed").append(response);
                            $("#dateing_feed").removeClass("bottomloader");
                            setTimeout(function () {
                                $("#dateing_feed .carousel.carousel-slider").carousel({
                                    fullWidth: true,
                                    indicators: true,
                                });
                                $("#dateing_feed .carousel.carousel-slider").css("height", "245px");
                            }, 500)
                        }
                    })

                }, 10);
            }
        }

    });
    function Get_Feed_FileObjectPathJson(FeedID, ObjectID, ActivityID) {
        $http.get("/workplace/Get_Feed_FileObjectPathJson?FeedID=" + FeedID + "&ObjectID=" + ObjectID + "&ActivityID=" + ActivityID).then(function mySuccess(response) {
            $scope.GetAllActivitiesObject = response.data;
        });
    }
    function IncomeDetails() {
        var IncomeFrom = $scope.SingleMoreInformation._Dating.FamilyIncomeFrom;
        var IncomeTo = $scope.SingleMoreInformation._Dating.FamilyIncomeTo;
        if (IncomeFrom != 0 && IncomeFrom != null) {
            IncomeFrom = parseInt(IncomeFrom) / 100000;
            $(".dateing_incomemin").html(IncomeFrom);
        }
        if (IncomeTo != 0 && IncomeTo != null) {
            IncomeTo = parseInt(IncomeTo) / 100000;
            $(".dateing_incomemax").html(IncomeTo);
        }
        var AnnualIncome = $scope.SingleMoreInformation._UserEditPagedetails.AnnualIncome;
        if (AnnualIncome != 0 && AnnualIncome != null) {
            AnnualIncome = parseInt(AnnualIncome) / 100000;
            $(".AnnualIncomeProfile").html(", Annual income Rs. " +AnnualIncome + " Lakh");
        }
    }
    $scope.MyProfile = function () {
        $scope.SingleMoreInformation = $scope.DatingDetailsProfile._BindJobListingValueUnit[0];
        //GetDatingUserdetails($scope.SingleMoreInformation.ListingByFeedChannelID, $scope.SingleMoreInformation.ListingContractType);
        $scope.SingleMoreInformation.ResponseByResponseStatusID = "";
        $scope.MoreInformationMode = "";
        $("#datematch_singleprofileinfo").modal("open");
        var ImagesFeedID = $scope.SingleMoreInformation._BindImages;
        $.each(ImagesFeedID, function (i) {
            Get_Feed_FileObjectPathJson(ImagesFeedID[i].FeedID,"0","0");
        });
        if ($scope.SingleMoreInformation.ListingContractType == 'Marriage') {
            IncomeDetails();
        }
    }
    $scope.MoreInformation = function () {
        $scope.SingleMoreInformation = this.x;
        $scope.SingleMoreInformation.ResponseByResponseStatusID = "0";
        $scope.MoreInformationMode = "";
        GetDatingUserdetails($scope.SingleMoreInformation.ListingByFeedChannelID, $scope.SingleMoreInformation.ListingContractType);
        if ($scope.SingleMoreInformation.ListingContractType == 'Marriage') {
            IncomeDetails();
            
        }
        setTimeout(function () { screenlavel($("#datingprofilescreens"))},500)
    }
    $scope.MoreInformationTopPicks = function () {
        $scope.SingleMoreInformation = this.x;
        GetDatingUserdetails($scope.SingleMoreInformation.ListingByFeedChannelID, $scope.SingleMoreInformation.ListingContractType);
        $scope.SingleMoreInformation.ResponseByResponseStatusID = "0";
        $scope.MoreInformationMode = "TopPicks";
        if ($scope.SingleMoreInformation.ListingContractType == 'Marriage') {
            IncomeDetails();
        }
    }
    $scope.SavedProfile = function () {
        $scope.SingleMoreInformation = this.x._Listings._BindJobListingValueUnit[0];
        GetDatingUserdetails($scope.SingleMoreInformation.ListingByFeedChannelID, $scope.SingleMoreInformation.ListingContractType);
        $scope.SingleMoreInformation.ResponseByResponseStatusID = "0";
        $scope.MoreInformationMode = "Saved";
        if ($scope.SingleMoreInformation.ListingContractType == 'Marriage') {
            IncomeDetails();
        }
    }   
    $scope.MatchedFeedMoreInfo = function () {
        $scope.SingleMoreInformation = this.x._BindJobListingValueUnit._BindJobListingValueUnit[0];
        GetDatingUserdetails($scope.SingleMoreInformation.ListingByFeedChannelID, $scope.SingleMoreInformation.ListingContractType);
        $scope.SingleMoreInformation.ResponseByResponseStatusID = this.x.ResponseByResponseStatusID;
        $scope.SingleMoreInformation.ResponseStatusID = this.x.ResponseStatusID;
        $scope.MoreInformationMode = "DatingFeed";
        $scope.ResponseID = this.x.ResponseID;
        $scope.ResponseByFeedChannelID = this.x.ResponseByFeedChannelID;
        if ($scope.SingleMoreInformation.ListingContractType == 'Marriage') {
            IncomeDetails();
        }
    }
    $scope.LikeMoreInformation = function () {
        GetDatingResponseSingle(this.x.ResponseByListingID);
        //$scope.SingleMoreInformation = this.x._BindJobListingValueUnit._BindJobListingValueUnit[0];
        $scope.Information = [];
        $scope.Information.ResponseByResponseStatusID = this.x.ResponseByResponseStatusID;
        $scope.Information.ResponseID = this.x.ResponseID;
        $scope.ResponseByFeedChannelID = this.x.ResponseByFeedChannelID;
        $scope.MoreInformationMode = "Liked";
        $scope.ResponseID = this.x.ResponseID;
        //if ($scope.SingleMoreInformation.ListingContractType == 'Marriage') {
        //    IncomeDetails();
        //}
    }
    $scope.LikeMoreInformationMy = function () {
        GetDatingResponseSingle(this.x.ListingID);
        //$scope.SingleMoreInformation = this.x._BindJobListingValueUnit._BindJobListingValueUnit[0];
        $scope.Information = [];
        $scope.Information.ResponseByResponseStatusID = this.x.ResponseByResponseStatusID;
        $scope.Information.ResponseID = this.x.ResponseID;
        $scope.Information.ResponseStatusID = this.x.ResponseStatusID;
        $scope.MoreInformationMode = "LikeByMe";
        //if ($scope.SingleMoreInformation.ListingContractType == 'Marriage') {
        //    IncomeDetails();
        //}
    }
    $(document).on("click", ".GetTopPicks", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var ListingID = $scope.ListingIDLogin;
        GetDatingDetails(LoginFeedChannelID, ListingID, "0", "1", "0","1");
    });
    function GetDatingDetails(LoginFeedChannelID, MyListingID, ListingID, PageID, Recycleflag, TopPickFlag) {
        if (TopPickFlag == undefined) {
            TopPickFlag = "0";
        }
        $http.get("/workplace/GetDatingMatched?LoginFeedChannelID=" + LoginFeedChannelID + "&MyListingID=" + MyListingID + "&ListingID=" + ListingID + "&PageID=" + PageID + "&Recycleflag=" + Recycleflag + "&TopPickFlag=" + TopPickFlag).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (TopPickFlag == "1") {
                if (PageID == "1") {
                    $scope.TopPicks = response.data;
                }
                else {
                    $scope.TopPicks._BindJobListingValueUnit = $scope.TopPicks._BindJobListingValueUnit.concat(response.data._BindJobListingValueUnit);
                }
                setTimeout(function () {
                    dom_pxvalue();
                }, 1000);
            }
            else {
                $scope.DatingDetails = response.data;
                $(".pageloader").removeClass("showloader");
                $("#Refresh").removeClass("fa-spin");
            }
            setTimeout(function () {
                screenlavel();
                modulebox();
            }, 100);
        });
    }
    $(document).on("click", ".RemoveLanguage", function () {
        var Language = $(this).attr("Language");
        $("#dateing_languages_add").find(".DatingLanguages[Description='" + Language + "']").prop("checked", false);
        $(".LanguageDivShow").find("[Description='" + Language +"']").remove();
        $(this).parent().remove();
    });
    $(document).on("click", ".dateingmatch_profileselection", function () {
        if ($(this).prop("checked") == true) {
            var Expires = $(this).attr("Expires");
            if (Expires == "1") {
                M.toast({ html: "Activate Your Profile." }, 1000);
                return false;
            }
            else {
                var LoginFeedChannelID = $("#user_FeedChannelID").val();
                var ListingID = $(".dateingmatch_profileselection:checked").attr("ListingID")
                $scope.ListingIDLogin = ListingID;
                ListingIDSlider = ListingID;
                GetDatingDetails(LoginFeedChannelID, ListingID, "0", "1", "0");
                $("#dateingmatch").modal("open");
                GetListingContractType("9");
                GetDatingDetailsProfile(LoginFeedChannelID, "9", ListingID);
                $(".ProfileSelectionFeedShowHide").addClass("hide");
            }
        }
        else {
        }
    });
    function GetLoginUserStatus(FeedChannelID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();

        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Get_FeedChannel_Details",
            data: { EntityFeedChannelID: LoginFeedChannelID },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    var Age = response[0].age;
                    if (parseInt(Age) > 17) {
                        $(".MinAgeProfileShow").addClass("hide");
                        $(".CreateProfileShow").removeClass("disabled");
                    }
                    else {
                        $(".MinAgeProfileShow").removeClass("hide");
                        $(".CreateProfileShow").addClass("disabled");
                    }
                }

            }
        });
    }
    function GetDatingDetailsProfile(ListingByFeedChannelID, ListingCategoryID, ListingID) {
        $http.get("/workplace/GetDatingProfileData?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=" + ListingCategoryID + "&ListingID=" + ListingID).then(function mySuccess(response) {

            if (ListingID != "0") {
                $scope.DatingDetailsProfile = response.data;

                if ($scope.DatingDetailsProfile != null) {
                    if ($scope.DatingDetailsProfile._BindJobListingValueUnit[0].ListingContractType == "Marriage") {
                        $(".MatrimonialShowHide").removeClass("hide");
                    }
                    else {
                        $(".MatrimonialShowHide").addClass("hide");
                    }
                    if ($scope.DatingDetailsProfile._Dating.length > 0) {
                        $scope.ListingIDLogin = $scope.DatingDetailsProfile._Dating[0].ListingID;
                        var LookingForGenderID = $scope.DatingDetailsProfile._Dating[0].LookingForGenderID;
                        if (LookingForGenderID == "1") {
                            $(".genderDatingShowMe[value='1']").prop("checked", true);
                        }
                        else if (LookingForGenderID == "2") {
                            $(".genderDatingShowMe[value='2']").prop("checked", true);
                        }
                        else {
                            $(".genderDatingShowMe[value='0']").prop("checked", true);
                        }
                        var HideMyProfile = $scope.DatingDetailsProfile._Dating[0].HideMyProfile;
                        if (HideMyProfile == "True") {
                            $("#ShowMeOnGrapevine").prop("checked", false);
                        }
                        else {
                            $("#ShowMeOnGrapevine").prop("checked", true);
                        }
                        var IncludeInTopPick = $scope.DatingDetailsProfile._Dating[0].IncludeInTopPick;
                        if (IncludeInTopPick == "True") {
                            $("#IncludeInTopPick").prop("checked", false);
                        }
                        else {
                            $("#IncludeInTopPick").prop("checked", true);
                        }
                        var MyGender = $scope.DatingDetailsProfile._Dating[0].MyGender;
                        $(".ShowGender").html(MyGender);
                        var MyGenderID = $scope.DatingDetailsProfile._Dating[0].MyGenderID;
                        if (MyGenderID != "" && MyGenderID != undefined && MyGenderID != null) {
                            $(".genderDating[GenderID='" + MyGenderID + "']").prop("checked", true);
                        }
                        var GenderDescription = $scope.DatingDetailsProfile._Dating[0].GenderDescription;
                        $("#GenderDescriptionDating").val(GenderDescription);
                        var ShowGenderOnProfile = $scope.DatingDetailsProfile._Dating[0].ShowGenderOnProfile;
                        if (ShowGenderOnProfile == "True") {
                            $("#ShowGenderOnProfileDating").prop("checked", true);
                        }
                        else {
                            $("#ShowGenderOnProfileDating").prop("checked", false);
                        }
                        var MyOrientationList = $scope.DatingDetailsProfile._Dating[0].MyOrientationList;
                        $(".ShowMyOrientationList").html(MyOrientationList);
                        var MyOrientationID = [];
                        var MyOrientationIDList = $scope.DatingDetailsProfile._Dating[0].MyOrientationIDList;
                        $(".genderOrientationDating").attr("value", MyOrientationIDList);
                        if (MyOrientationIDList != "" && MyOrientationIDList != undefined && MyOrientationIDList != null) {
                            var MyOrientationID = MyOrientationIDList.split(",");
                            $.each(MyOrientationID, function (i) {
                                $(".genderOrientationDating[OrientatonID='" + MyOrientationID[i] + "']").prop("checked", true);
                            });
                        }
                        var OrientationDescription = $scope.DatingDetailsProfile._Dating[0].OrientationDescription;
                        $("#OrientationDescriptionDating").val(OrientationDescription);
                        var ShowOrientationOnProfile = $scope.DatingDetailsProfile._Dating[0].ShowOrientationOnProfile;
                        if (ShowOrientationOnProfile == "True") {
                            $("#ShowOrientationOnProfileDating").prop("checked", true);
                        }
                        else {
                            $("#ShowOrientationOnProfileDating").prop("checked", false);
                        }
                        var MyRelationshipPreferenceID = [];
                        var MyRelationshipPreferenceIDList = $scope.DatingDetailsProfile._Dating[0].MyRelationshipPreferenceIDList;
                        $(".RelationPrefDating").attr("value", MyRelationshipPreferenceIDList);
                        if (MyRelationshipPreferenceIDList != "" && MyRelationshipPreferenceIDList != undefined && MyRelationshipPreferenceIDList != null) {
                            var MyRelationshipPreferenceID = MyRelationshipPreferenceIDList.split(",");
                            $.each(MyRelationshipPreferenceID, function (i) {
                                $(".RelationPrefDating[GenderID='" + MyRelationshipPreferenceID[i] + "']").prop("checked", true);
                            });
                        }
                        var MyRelationship_PreferencesList = $scope.DatingDetailsProfile._Dating[0].MyRelationship_PreferencesList;
                        $(".ShowRelationPrefList").html(MyRelationship_PreferencesList);
                        var RelationshipPreferenceDescription = $scope.DatingDetailsProfile._Dating[0].RelationshipPreferenceDescription;
                        $("#RelationshipPreferenceDescriptionDating").val(RelationshipPreferenceDescription);
                        var ShowRelationshipPreferenceOnProfile = $scope.DatingDetailsProfile._Dating[0].ShowRelationshipPreferenceOnProfile;
                        if (ShowRelationshipPreferenceOnProfile == "True") {
                            $("#ShowRelationshipPreferenceOnProfileDating").prop("checked", true);
                        }
                        else {
                            $("#ShowRelationshipPreferenceOnProfileDating").prop("checked", false);
                        }
                        var OtherCanSeeMyAge = $scope.DatingDetailsProfile._Dating[0].OtherCanSeeMyAge;
                        if (OtherCanSeeMyAge == "True") {
                            $("#ShowMyAge").prop("checked", true);
                        }
                        else {
                            $("#ShowMyAge").prop("checked", false);
                        }
                        var OtherCanSeeMyDistance = $scope.DatingDetailsProfile._Dating[0].OtherCanSeeMyDistance;
                        if (OtherCanSeeMyDistance == "True") {
                            $("#ShowMyDistance").prop("checked", true);
                        }
                        else {
                            $("#ShowMyDistance").prop("checked", false);
                        }
                        var LookingForGlobalSearch = $scope.DatingDetailsProfile._Dating[0].LookingforGlobalSearch;
                        if (LookingForGlobalSearch == "True") {
                            $("#LookingForGlobalSearch").prop("checked", true);
                        }
                        else {
                            $("#LookingForGlobalSearch").prop("checked", false);
                        }
                        var DiscoveryGlobalSearch = $scope.DatingDetailsProfile._Dating[0].DiscoveryGlobalSearch;
                        if (DiscoveryGlobalSearch == "True") {
                            $("#DiscoveryGlobalSearch").prop("checked", true);
                        }
                        else {
                            $("#DiscoveryGlobalSearch").prop("checked", false);
                        }
                        var PreferredLanguageID = [];
                        var PreferredLanguageIDlist = $scope.DatingDetailsProfile._Dating[0].PreferredLanguageIDlist;
                        if (PreferredLanguageIDlist != "" && PreferredLanguageIDlist != undefined && PreferredLanguageIDlist != null) {
                            var PreferredLanguageID = PreferredLanguageIDlist.split(",");
                            $.each(PreferredLanguageID, function (i) {
                                $(".DatingLanguages[Languageid='" + PreferredLanguageID[i] + "']").prop("checked", true);
                            });
                        }
                        var LookingForProfileTypeID = [];
                        var LookingForProfileType = $scope.DatingDetailsProfile._Dating[0].LookingForProfileType;
                        if (LookingForProfileType != "" && LookingForProfileType != undefined && LookingForProfileType != null) {
                            var LookingForProfileTypeID = LookingForProfileType.split(",");
                            $.each(LookingForProfileTypeID, function (i) {
                                $(".LookingForProfileType[ListingContractTypeID='" + LookingForProfileTypeID[i] + "']").prop("checked", true);
                            });
                        }
                    }
                    var ListingContractType = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].ListingContractType;
                    if (ListingContractType == "Marriage") {
                        var FeedChannelID = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].ListingByFeedChannelID;
                        $http.get("/workplace/GetDatingUserdetails?FeedChannelID=" + FeedChannelID + "&ListingContractType=Marriage").then(function mySuccess(response) {
                            $scope.DatingDetailsProfile._BindJobListingValueUnit[0]._UserEditPagedetails = response.data;
                            MarriageDetails();
                        });
                    }
                    else {
                        var FeedChannelID = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].ListingByFeedChannelID;
                        $http.get("/workplace/GetDatingUserdetails?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
                            $scope.DatingDetailsProfile._BindJobListingValueUnit[0]._UserEditPagedetails = response.data;
                        });
                    }
                }
            }
            else {
                $scope.DatingDetailsAllProfile = response.data;
                GetLoginUserStatus();
                if ($scope.DatingDetailsAllProfile._BindJobListingValueUnit.length < 1) {
                    $(".MoreInfoClick").addClass("disabled");
                    M.toast({ html: "Create Profile." }, 1000);
                }
                var Usergender = $("#User_gender").attr("value");
                if (Usergender = "Male") {
                    $(".genderDating[Gender='Man']").prop("checked", true);
                }
                else if (Usergender = "Female") {
                    $(".genderDating[Gender='Woman']").prop("checked", true);
                }
                else {
                    $(".genderDating[Gender='Transgender']").prop("checked", true);
                }
                $("#FeedDatingResponseByListingId").html($scope.DatingDetailsAllProfile._BindJobListingValueUnit[0].ListingTitle);
                $("#FeedDatingResponseByListingId").attr("ListingID", $scope.DatingDetailsAllProfile._BindJobListingValueUnit[0].ListingID);
                $("#FeedDatingResponseByListingIdImage").attr("src", $scope.DatingDetailsAllProfile._BindJobListingValueUnit[0]._BindImages[0].FeedObjectFilePath);
            }
            $(".UserDatingProfileMobileNumber").html($("#user_mobile").attr("value"));
            $("#UserGenderDating").html($("#User_gender").attr("value"));

        });
    }
    function MarriageDetails() {
            var ContactID = $("#customer_applicant").val();
            BindMatrimonialDetails("Get DietType", ContactID, "0", "0", "0", "0");
            BindMatrimonialDetails("Get EmploymentClass", ContactID, "0", "0", "0", "0");
            BindMatrimonialDetails("Get MaritalStatus", ContactID, "0", "0", "0", "0");

            $(".ValueDatingMatrimonialLocation").attr("LocalityID", $scope.DatingDetailsProfile._Dating[0].FamilyBasedatLocalityID);
            var FamilyBasedatLoclity = $scope.DatingDetailsProfile._Dating[0].FamilyBasedatLoclity;
            var FamilyBasedatCity = $scope.DatingDetailsProfile._Dating[0].FamilyBasedatCity;
            var FamilyBasedatState = $scope.DatingDetailsProfile._Dating[0].FamilyBasedatState;
            var FamilyBasedatCountry = $scope.DatingDetailsProfile._Dating[0].FamilyBasedatCountry;
            var Name = FamilyBasedatLoclity + "," + FamilyBasedatCity + "," + FamilyBasedatState + "," + FamilyBasedatCountry;
            $(".ValueDatingMatrimonialLocation").html(Name);
            $("textarea#FamilyDetails").val("Test");
            var Height = $scope.DatingDetailsProfile._BindJobListingValueUnit[0]._UserEditPagedetails.Height;
            var Weight = $scope.DatingDetailsProfile._BindJobListingValueUnit[0]._UserEditPagedetails.Weight;
            var AnnualIncome = $scope.DatingDetailsProfile._BindJobListingValueUnit[0]._UserEditPagedetails.AnnualIncome;
            $("#ContactInfoHeight").val(Height);
            $("#ContactInfoWeight").val(Weight);
            $("#ContactInfoAnnualIncome").val(AnnualIncome);
            var MotherTongue = $scope.DatingDetailsProfile._Dating[0].MotherTongue;
            if (MotherTongue != null) {
                $(".mothertonguge[Languageid='" + MotherTongue + "']").prop("checked", true);
                var mothertonguge_option = $(".mothertonguge:checked").attr("Description");
                $(".mothertonguge_option").html(mothertonguge_option);
            }
            var HaveHoroscope = $scope.DatingDetailsProfile._Dating[0].HaveHoroscope;
            if (HaveHoroscope != null) {
                $(".horoscope_option[value='" + HaveHoroscope + "']").prop("checked", true);
                var select_horoscope_option = $(".horoscope_option:checked").attr("Text");
                $(".select_horoscope_option").html(select_horoscope_option);
            }
            var HoroscopePath = "";
            var Manglik = $scope.DatingDetailsProfile._Dating[0].Manglik;
            if (Manglik != null) {
                $(".manglik_option[value='" + Manglik + "']").prop("checked", true);
                var select_manglik_option = $(".manglik_option:checked").attr("Text");
                $(".select_manglik_option").html(select_manglik_option);
            }
            var LookingforReligionStrictMatch = $scope.DatingDetailsProfile._Dating[0].LookingforReligionStrictMatch;
            if (LookingforReligionStrictMatch == "True") {
                $("#LookingforReligionStrictMatch").prop("checked", true);
            }
            else {
                $("#LookingforReligionStrictMatch").prop("checked", false);
            }
            var LookingforCasteStrictMatch = $scope.DatingDetailsProfile._Dating[0].LookingforCasteStrictMatch;
            if (LookingforCasteStrictMatch == "True") {
                $("#LookingforCasteStrictMatch").prop("checked", true);
            }
            else {
                $("#LookingforCasteStrictMatch").prop("checked", false);
            }
            var LookingforHoroscopeMatchRequired = $scope.DatingDetailsProfile._Dating[0].LookingforHoroscopeMatchRequired;
            if (LookingforHoroscopeMatchRequired == "True") {
                $("#LookingforHoroscopeMatchRequired").prop("checked", true);
            }
            else {
                $("#LookingforHoroscopeMatchRequired").prop("checked", false);
            }
            var LookingforManglikStrictMatch = $scope.DatingDetailsProfile._Dating[0].LookingforManglikStrictMatch;
            if (LookingforManglikStrictMatch == "True") {
                $("#LookingforManglikStrictMatch").prop("checked", true);
            }
            else {
                $("#LookingforManglikStrictMatch").prop("checked", false);
            }
            var LookingforHeightRangeFrom = $scope.DatingDetailsProfile._Dating[0].LookingforHeightRangeFrom;
            var LookingforHeightRangeTo = $scope.DatingDetailsProfile._Dating[0].LookingforHeightRangeTo;
            var LookingforWeightRangeFrom = $scope.DatingDetailsProfile._Dating[0].LookingforWeightRangeFrom;
            var LookingforWeightRangeTo = $scope.DatingDetailsProfile._Dating[0].LookingforWeightRangeTo;
            var LookingforAnnualIncomeRangeFrom = $scope.DatingDetailsProfile._Dating[0].LookingforAnnualIncomeRangeFrom;
            var LookingforAnnualIncomeRangeTo = $scope.DatingDetailsProfile._Dating[0].LookingforAnnualIncomeRangeTo;
            $("#LookingforHeightRangeFrom").val(LookingforHeightRangeFrom);
            $("#LookingforHeightRangeTo").val(LookingforHeightRangeTo);
            $("#LookingforWeightRangeFrom").val(LookingforWeightRangeFrom);
            $("#LookingforWeightRangeTo").val(LookingforWeightRangeTo);
            if (LookingforAnnualIncomeRangeFrom != 0 && LookingforAnnualIncomeRangeFrom != null) {
                LookingforAnnualIncomeRangeFrom = parseInt(LookingforAnnualIncomeRangeFrom) / 100000;
                $("#LookingforAnnualIncomeRangeFrom").val(LookingforAnnualIncomeRangeFrom);
                $(".dateing_incomemin").html(LookingforAnnualIncomeRangeFrom);
            }
            if (LookingforAnnualIncomeRangeTo != 0 && LookingforAnnualIncomeRangeTo != null) {
                LookingforAnnualIncomeRangeTo = parseInt(LookingforAnnualIncomeRangeTo) / 100000;
                $("#LookingforAnnualIncomeRangeTo").val(LookingforAnnualIncomeRangeTo);
                $(".dateing_incomemax").html(LookingforAnnualIncomeRangeTo);
            }
            var LookingforPreferredCountry = $scope.DatingDetailsProfile._Dating[0].LookingforPreferredCountry;
            if (LookingforPreferredCountry != null) {
                $(".LookingforPreferredCountry[value='" + LookingforPreferredCountry + "']").prop("checked", true);
            }
            var FamilyIncomeFrom = $scope.DatingDetailsProfile._Dating[0].FamilyIncomeFrom;
            if (FamilyIncomeFrom != 0 && FamilyIncomeFrom != null) {
                FamilyIncomeFrom = parseInt(FamilyIncomeFrom) / 100000;
                $("#FamilyIncomeFrom").val(FamilyIncomeFrom);
                $(".dateing_incomerangemin").html(FamilyIncomeFrom);
            }
            var FamilyIncomeTo = $scope.DatingDetailsProfile._Dating[0].FamilyIncomeTo;
            if (FamilyIncomeTo != 0 && FamilyIncomeTo != null) {
                FamilyIncomeTo = parseInt(FamilyIncomeTo) / 100000;
                $(".dateing_incomerangemax").html(FamilyIncomeTo);
                $("#FamilyIncomeTo").val(FamilyIncomeTo);
            }


            var Sister = $scope.DatingDetailsProfile._Dating[0].Sister;
            if (Sister != null) {
                $(".FamilyDetails_sisteris[value='" + Sister + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_sisteris_option"]));
            }
            var SisterMarried = $scope.DatingDetailsProfile._Dating[0].SisterMarried;
            if (SisterMarried != null) {
                $(".FamilyDetails_sisteris_married[value='" + SisterMarried + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_sisteris_married_option"]));
            }
            var Brother = $scope.DatingDetailsProfile._Dating[0].Brother;
            if (Brother != null) {
                $(".FamilyDetails_brotheris[value='" + Brother + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_brotheris_option"]));
            }
            var BrotherMarried = $scope.DatingDetailsProfile._Dating[0].BrotherMarried;
            if (BrotherMarried != null) {
                $(".FamilyDetails_brotheris_married[value='" + BrotherMarried + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_brotheris_married_option"]));
            }
            var FamilyStatus = $scope.DatingDetailsProfile._Dating[0].FamilyStatus;
            if (FamilyStatus != null) {
                $(".FamilyDetails_familystatus[value='" + FamilyStatus + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_familystatus_option"]));
            }
            var FamilyType = $scope.DatingDetailsProfile._Dating[0].FamilyType;
            if (FamilyType != null) {
                $(".FamilyDetails_familytype[value='" + FamilyType + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_familytype_option"]));
            }
            var FamilyValues = $scope.DatingDetailsProfile._Dating[0].FamilyValues;
            if (FamilyValues != null) {
                $(".FamilyDetails_familyvalues[value='" + FamilyValues + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_familyvalues_option"]));
            }
            var LivingWithParents = $scope.DatingDetailsProfile._Dating[0].LivingWithParents;
            if (LivingWithParents != null) {
                $(".FamilyDetails_livingwithparent[value='" + LivingWithParents + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_livingwithparent_option"]));
            }
            var Gothra = $scope.DatingDetailsProfile._Dating[0].Gothra;
            $("#FamilyDetails_Gothra").val(Gothra);
            var Gothra_maternal = $scope.DatingDetailsProfile._Dating[0].Gothra_maternal;
            $("#FamilyDetails_Gothra_maternal").val(Gothra_maternal);

            //LifeStyle
            var DrinkingHabits = $scope.DatingDetailsProfile._Dating[0].DrinkingHabits;
            if (DrinkingHabits != null) {
                $(".lifestyledetails_drinkinghabit[value='" + DrinkingHabits + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_motheris_option"]));
            }
            var Smoking = $scope.DatingDetailsProfile._Dating[0].Smoking;
            if (Smoking != null) {
                $(".lifestyledetails_smokeinghabit[value='" + Smoking + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_fatheris_option"]));
            }
            var ResidentialStatus = $scope.DatingDetailsProfile._Dating[0].ResidentialStatus;
            if (ResidentialStatus != null) {
                $(".lifestyledetails_ResidentialStatus[value='" + ResidentialStatus + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_sisteris_option"]));
            }
            var OpenToPets = $scope.DatingDetailsProfile._Dating[0].OpenToPets;
            if (OpenToPets == "True") {
                $(".lifestyledetails_OpentoPets[value='1']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_sisteris_married_option"]));
            }
            else {
                $(".lifestyledetails_OpentoPets[value='0']").prop("checked", true);
            }
            var Ownahouse = $scope.DatingDetailsProfile._Dating[0].Ownahouse;
            if (Ownahouse == "True") {
                $(".lifestyledetails_OwnaHouse[value='1']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_brotheris_option"]));
            }
            else {
                $(".lifestyledetails_OwnaHouse[value='0']").prop("checked", true);
            }
            var OwnaCar = $scope.DatingDetailsProfile._Dating[0].OwnaCar;
            if (OwnaCar == "True") {
                $(".lifestyledetails_Owncar[value='1']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_brotheris_married_option"]));
            }
            else {
                $(".lifestyledetails_Owncar[value='0']").prop("checked", true);
            }
            var Hiv = $scope.DatingDetailsProfile._Dating[0].Hiv;
            if (Hiv == "True") {
                $(".lifestyledetails_hiv[value='1']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_familystatus_option"]));
            }
            else {
                $(".lifestyledetails_hiv[value='0']").prop("checked", true);
            }
            var Thalassemia = $scope.DatingDetailsProfile._Dating[0].Thalassemia;
            if (Thalassemia != null) {
                $(".lifestyledetails_Thalassemia[value='" + Thalassemia + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_familytype_option"]));
            }
            var Challenged = $scope.DatingDetailsProfile._Dating[0].Challenged;
            if (Challenged != null) {
                $(".lifestyledetails_Challenged[value='" + Challenged + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_familyvalues_option"]));
                if (Challenged != "0") {
                    $(".natureofhandicapshowHide").removeClass("hide");
                }
            }
            var NatureOfHandicap = $scope.DatingDetailsProfile._Dating[0].NatureOfHandicap;
            if (NatureOfHandicap != null) {
                $(".lifestyledetails_natureofhandicap[value='" + NatureOfHandicap + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_familyvalues_option"]));
            }
            var BloodGroup = $scope.DatingDetailsProfile._Dating[0].BloodGroup;
            if (BloodGroup != null) {
                $(".lifestyledetails_bloodgroup[value='" + BloodGroup + "']").prop("checked", true);
                //crinputOnset($([name = "DatingFamilyDetails_familyvalues_option"]));
            }
        }    
    function GetAllContactLanguages() {
        $http.get("/workplace/GetAllContactLanguages").then(function mySuccess(response) {
            $scope.ContactLanguages = response.data;
        });
    }
    $(document).on("click", ".LoadeditDatingProfile", function () {
        var DatingProfileImages = $scope.DatingDetailsProfile._BindJobListingValueUnit[0]._BindImages;
        $("#DatingImagesProfile").html("");
        for (var i = 0; i < 9; i++) {
            if (DatingProfileImages.length > i) {
                $("#DatingImagesProfile").append('<div class="myframe">' +
                    '<img class= "useruploadpic grey lighten-4 modal-trigger"   Index="' + i + '"  src="' + DatingProfileImages[i].FeedObjectFilePath + '" data-target="datematch_addmedia" >' +
                    ' <a href="#datematch_addmedia" Index="' + i + '" class="modal-trigger SetIndexDatingImage yellow lighten-2"> </a>' +
                    '</div>');
            }
            else {
                $("#DatingImagesProfile").append('<div class="myframe">' +
                    '<img src="../workplace_resfile/images/transparent_img.png" class="grey lighten-4 modal-trigger" data-target="datematch_addmedia" Index="' + i + '">' +
                    ' <a href="#datematch_addmedia" Index="' + i + '" FeedID="" ImageNo="" class="modal-trigger SetIndexDatingImage yellow lighten-2"> </a>' +
                    '</div>');
            }
        }
    });
    $(document).on("focusout", "#ListingTitleInfo", function () {
        var ListingDescription = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].ListingDescription;
        var ListingTitle = $("#ListingTitleInfo").val();
        var Expires = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].Expires;
        UpdateListing(ListingTitle, ListingDescription, Expires);
    });
    $(document).on("focusout", "#DatingListingDescription", function () {
        var ListingTitle = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].ListingTitle;
        var ListingDescription = $("#DatingListingDescription").val();
        var Expires = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].Expires;
        UpdateListing(ListingTitle, ListingDescription, Expires);
    });
    $(document).on("click", ".DeactivateAccount", function () {
        var ListingTitle = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].ListingTitle;
        var ListingDescription = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].ListingDescription;
        var Expires = $(this).attr("Expires");
        if (Expires == "1") {
            Expires = "0";
        }
        else {
            Expires = "1";
        }
        UpdateListing(ListingTitle, ListingDescription, Expires);
    });
    $scope.DeactivateProfile = function () {
        $scope.ProfileDating = [];
        $scope.ProfileDating = this.x;
    }
    $(document).on("click", ".DeactivateProfileDating", function () {
        var Expires = $(this).attr("Expires");
        var Data = $scope.ProfileDating;
        var ListingTitle = Data.ListingTitle;
        var ListingDescription = Data.ListingDescription;
        var ListingID = Data.ListingID
        var FeedID = Data.FeedID;
        var FeedChannelID = Data.ListingByFeedChannelID;
        var ScheduleDate = Data.ScheduleDateNormal;
        ScheduleDate = ScheduleDate.replace("-", " ");
        ScheduleDate = ScheduleDate.replace("-", " ");
        ScheduleDate = ScheduleDate.replace("/", " ");
        ScheduleDate = ScheduleDate.replace("/", " ");
        ScheduleDate = ScheduleDate.split(" ");
        ScheduleDate = ScheduleDate[2] + "-" + ScheduleDate[0] + "-" + ScheduleDate[1];//yyyy-mm-dd
        var ExpiryDate = GetTodayDateTime();
        var ListingCategoryID = "9";
        if (Expires == "1") {
            Expires = "0";
            ExpiryDate = "";
        }
        else {
            Expires = "1";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/SaveDatingListing",
            async: false,
            data: {
                ListingId: ListingID, FeedID: FeedID, FeedChannelID: FeedChannelID, ListingCategoryID: ListingCategoryID, ListingTitle: ListingTitle,
                Isposted: "1", ScheduleDate: ScheduleDate, Expires: Expires, ExpiryDate: ExpiryDate, ListingDescription: ListingDescription
            },
            success: function (response) {
                location.reload();
            }
        });
    });
    function UpdateListing(ListingTitle, ListingDescription,Expires) {
        var ListingId = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].ListingID;
        var FeedID = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].FeedID;
        var FeedChannelID = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].FeedChannelID;
        var ListingCategoryID = "9";
        var Isposted = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].Isposted;
        var ScheduleDate = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].ScheduleDateNormal;
        var ExpiryDate = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].ExpiryDateNormal;
        ScheduleDate = ScheduleDate.replace("-", " ");
        ScheduleDate = ScheduleDate.replace("-", " ");
        ScheduleDate = ScheduleDate.replace("/", " ");
        ScheduleDate = ScheduleDate.replace("/", " ");
        ScheduleDate = ScheduleDate.split(" ");
        ScheduleDate = ScheduleDate[2] + "-" + ScheduleDate[0] + "-" + ScheduleDate[1];
        ExpiryDate = GetTodayDateTime();
        if (Expires == "0") {
            ExpiryDate = "";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/SaveDatingListing",
            async: false,
            data: {
                ListingId: ListingId, FeedID: FeedID, FeedChannelID: FeedChannelID, ListingCategoryID: ListingCategoryID, ListingTitle: ListingTitle,
                Isposted: Isposted, ScheduleDate: ScheduleDate, Expires: Expires, ExpiryDate: ExpiryDate, ListingDescription: ListingDescription
            },
            success: function (response) {
                if (Expires == "1") {
                    location.reload();
                }
            }
        });
    }

    $(document).on("click", ".SaveSetting", function () {
        var ListingId = $scope.ListingIDLogin;
        var MyGenderID = $(".genderDating:checked").attr("GenderID");
        var GenderDescription = $("#GenderDescriptionDating").val();
        var ShowGenderOnProfile = $("#ShowGenderOnProfileDating").prop("checked");
        if (ShowGenderOnProfile == true) {
            ShowGenderOnProfile = "1";
        }
        else {
            ShowGenderOnProfile = "0";
        }
        var MyOrientationIDList = "";
        $(".genderOrientationDating:checked").each(function () {
            if (MyOrientationIDList == "") {
                MyOrientationIDList = $(this).attr("OrientatonID");
            }
            else {
                MyOrientationIDList = MyOrientationIDList + "," + $(this).attr("OrientatonID");
            }
        })
        var OrientationDescription = $("#OrientationDescriptionDating").val();
        var ShowOrientationOnProfile = $("#ShowOrientationOnProfileDating").prop("checked");
        if (ShowOrientationOnProfile == true) {
            ShowOrientationOnProfile = "1";
        }
        else {
            ShowOrientationOnProfile = "0";
        }
        var RelationshipPreferenceDescription = $("#RelationshipPreferenceDescriptionDating").val();
        var ShowRelationshipPreferenceOnProfile = $("#ShowRelationshipPreferenceOnProfileDating").prop("checked");
        if (ShowRelationshipPreferenceOnProfile == true) {
            ShowRelationshipPreferenceOnProfile = "1";
        }
        else {
            ShowRelationshipPreferenceOnProfile = "0";
        }
        var MyRelationshipPreferenceIDList = "";
        $(".RelationPrefDating:checked").each(function () {
            if (MyRelationshipPreferenceIDList == "") {
                MyRelationshipPreferenceIDList = $(this).attr("GenderID");
            }
            else {
                MyRelationshipPreferenceIDList = MyRelationshipPreferenceIDList + "," + $(this).attr("GenderID");
            }
        })
        var OtherCanSeeMyAge = $("#ShowMyAge").prop("checked");
        if (OtherCanSeeMyAge == true) {
            OtherCanSeeMyAge = "1";
        }
        else {
            OtherCanSeeMyAge = "0";
        }
        var OtherCanSeeMyDistance = $("#ShowMyDistance").prop("checked");
        if (OtherCanSeeMyDistance == true) {
            OtherCanSeeMyDistance = "1";
        }
        else {
            OtherCanSeeMyAge = "0";
        }
        var HideMyProfile = $("#ShowMeOnGrapevine").prop("checked");
        if (HideMyProfile == true) {
            HideMyProfile = "0";
        }
        else {
            HideMyProfile = "1";
        }
        var MyAnthemFeedID = $("#MyanthemDatingText").attr("AnthemID");
        var LookingForGenderID = $(".genderDatingShowMe:checked").attr("value");
        var LooingForDistanceInKm = $("#DatingDistanceKm").attr("value");
        var LookingforAgeFrom = $("#DatingAgeFrom").val();
        var LookingForAgeTo = $("#DatingAgeTo").val();
        var LookingForGlobalSearch = $("#LookingForGlobalSearch").prop("checked");
        if (LookingForGlobalSearch == true) {
            LookingForGlobalSearch = "1";
            LooingForDistanceInKm = "0";
            OtherCanSeeMyDistance = "0";
        }
        else {
            LookingForGlobalSearch = "0";
        }
        var PreferredLanguageIDList = "";
        $(".DatingLanguages:checked").each(function () {
            if (PreferredLanguageIDList == "") {
                PreferredLanguageIDList = $(this).attr("Languageid");
            }
            else {
                PreferredLanguageIDList = PreferredLanguageIDList + "," + $(this).attr("Languageid");
            }
        });
        var DiscoveryDistanceInKm = $("#DistanceKmDiscovery").val();
        var DiscoveryAgeFrom = $("#AgeFromDiscovery").val();
        var DiscoveryAgeTo = $("#AgeToDiscovery").val();


        var DiscoveryGlobalSearch = $("#DiscoveryGlobalSearch").prop("checked");
        if (DiscoveryGlobalSearch == true) {
            DiscoveryGlobalSearch = "1";
            DiscoveryDistanceInKm = "0";
        }
        else {
            DiscoveryGlobalSearch = "0";
        }
        var MotherTongue = "", HaveHoroscope = "", HoroscopePath = "", Manglik = "", FamilyBasedatLocalityID = "", LookingforReligionStrictMatch = "", LookingforCasteStrictMatch = "";
        var LookingforHoroscopeMatchRequired = "", LookingforManglikStrictMatch = "", LookingforDiet = "", LookingforMaritalStatus = "", LookingforEmploymentType = "";
        var LookingforHeightRangeFrom = "", LookingforHeightRangeTo = "", LookingforWeightRangeFrom = "", LookingforWeightRangeTo = "", LookingforAnnualIncomeRangeFrom = "";
        var LookingforAnnualIncomeRangeTo = "", LookingforPreferredCountry = "", LookingforPreferredCities = "";
        var BloodGroup = "", FamilyIncomeFrom = "", FamilyIncomeTo = "", Gothra = "", Gothra_maternal = "";
        var MotherIs = "", FatherIs = "", Sister = "", SisterMarried = "", Brother = "", BrotherMarried = "", FamilyStatus = "", FamilyType = "", FamilyValues = "", LivingWithParents = "";
        var DrinkingHabits = "", Smoking = "", ResidentialStatus = "", OpenToPets = "", Ownahouse = "", OwnaCar = "", Hiv = "", Thalassemia = "", Challenged = "", NatureOfHandicap = "";

        var ListingContractType = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].ListingContractType;
        if (ListingContractType == "Marriage") {
            MotherTongue = $(".mothertonguge:checked").attr("Languageid");
            HaveHoroscope = $(".horoscope_option:checked").attr("value");
            HoroscopePath = "";
            Manglik = $(".manglik_option:checked").attr("value");
            FamilyBasedatLocalityID = $(".ValueDatingMatrimonialLocation").attr("LocalityID");
            if (FamilyBasedatLocalityID == undefined) {
                FamilyBasedatLocalityID = "0";
            }
            LookingforReligionStrictMatch = $("#LookingforReligionStrictMatch").prop("checked");
            if (LookingforReligionStrictMatch == true) {
                LookingforReligionStrictMatch = "1";
            }
            else {
                LookingforReligionStrictMatch = "0";
            }
            LookingforCasteStrictMatch = $("#LookingforCasteStrictMatch").prop("checked");
            if (LookingforCasteStrictMatch == true) {
                LookingforCasteStrictMatch = "1";
            }
            else {
                LookingforCasteStrictMatch = "0";
            }
            LookingforHoroscopeMatchRequired = $("#LookingforHoroscopeMatchRequired").prop("checked");
            if (LookingforHoroscopeMatchRequired == true) {
                LookingforHoroscopeMatchRequired = "1";
            }
            else {
                LookingforHoroscopeMatchRequired = "0";
            }
            LookingforManglikStrictMatch = $("#LookingforManglikStrictMatch").prop("checked");
            if (LookingforManglikStrictMatch == true) {
                LookingforManglikStrictMatch = "1";
            }
            else {
                LookingforManglikStrictMatch = "0";
            }
            LookingforDiet = "";
            $("#dateing_lookingfor_diet").find(".LookingForDiet:checked").each(function () {
                if (LookingforDiet == "") {
                    LookingforDiet = $(this).attr("value");
                }
                else {
                    LookingforDiet = LookingforDiet + "," + $(this).attr("value");
                }
            });
            LookingforMaritalStatus = "";
            $("#dateing_lookingfor_maritalstatus").find(".LookingForMaritalStatus:checked").each(function () {
                if (LookingforMaritalStatus == "") {
                    LookingforMaritalStatus = $(this).attr("value");
                }
                else {
                    LookingforMaritalStatus = LookingforMaritalStatus +","+ $(this).attr("value");
                }
            });
            LookingforEmploymentType = "";
            $("#dateing_lookingfor_employmenttype").find(".LookingForEmploymentType:checked").each(function () {
                if (LookingforEmploymentType == "") {
                    LookingforEmploymentType = $(this).attr("value");
                }
                else {
                    LookingforEmploymentType = LookingforEmploymentType + "," + $(this).attr("value");
                }
            });
            LookingforHeightRangeFrom = $("#LookingforHeightRangeFrom").val();
            LookingforHeightRangeTo = $("#LookingforHeightRangeTo").val();
            LookingforWeightRangeFrom = $("#LookingforWeightRangeFrom").val();
            LookingforWeightRangeTo = $("#LookingforWeightRangeTo").val();
            LookingforAnnualIncomeRangeFrom = $("#LookingforAnnualIncomeRangeFrom").val();
            LookingforAnnualIncomeRangeFrom = parseInt(LookingforAnnualIncomeRangeFrom) * 100000;
            LookingforAnnualIncomeRangeTo = $("#LookingforAnnualIncomeRangeTo").val();
            LookingforAnnualIncomeRangeTo = parseInt(LookingforAnnualIncomeRangeTo) * 100000;
            LookingforPreferredCountry = $(".LookingforPreferredCountry:checked").attr("value");
            LookingforPreferredCities = $(".lookingforpreferredcitiesText").attr("CitiesID");
            FamilyDetails = $("#FamilyDetails").val();

            MotherIs = $(".FamilyDetails_Motheris:checked").attr("value");
            FatherIs = $(".FamilyDetails_Fatheris:checked").attr("value");

            Sister = $(".FamilyDetails_sisteris:checked").attr("value");
            SisterMarried = $(".FamilyDetails_sisteris_married:checked").attr("value");
            Brother = $(".FamilyDetails_brotheris:checked").attr("value");
            BrotherMarried = $(".FamilyDetails_brotheris_married:checked").attr("value");

            FamilyStatus = $(".FamilyDetails_familystatus:checked").attr("value");
            FamilyType = $(".FamilyDetails_familytype:checked").attr("value");
            FamilyValues = $(".FamilyDetails_familyvalues:checked").attr("value");
            LivingWithParents = $(".FamilyDetails_livingwithparent:checked").attr("value");
            Gothra = $("#FamilyDetails_Gothra").val();
            Gothra_maternal = $("#FamilyDetails_Gothra_maternal").val();
            FamilyIncomeFrom = $("#FamilyIncomeFrom").val();
            FamilyIncomeFrom = parseInt(FamilyIncomeFrom) * 100000;
            FamilyIncomeTo = $("#FamilyIncomeTo").val();
            FamilyIncomeTo = parseInt(FamilyIncomeTo) * 100000;

            //Lifestyle
            DrinkingHabits = $(".lifestyledetails_drinkinghabit:checked").attr("value");
            Smoking = $(".lifestyledetails_smokeinghabit:checked").attr("value");
            ResidentialStatus = $(".lifestyledetails_ResidentialStatus:checked").attr("value");
            OpenToPets = $(".lifestyledetails_OpentoPets:checked").attr("value");
            Ownahouse = $(".lifestyledetails_OwnaHouse:checked").attr("value");
            OwnaCar = $(".lifestyledetails_Owncar:checked").attr("value");
            Hiv = $(".lifestyledetails_hiv:checked").attr("value");
            BloodGroup = $(".lifestyledetails_bloodgroup:checked").attr("value");
            Thalassemia = $(".lifestyledetails_Thalassemia:checked").attr("value");
            Challenged = $(".lifestyledetails_Challenged:checked").attr("value");
            NatureOfHandicap = $(".lifestyledetails_natureofhandicap:checked").attr("value");
        }
        var IncludeInTopPick = $("#IsTopPicks").prop("checked");
        if (IncludeInTopPick == true) {
            IncludeInTopPick = "1";
        }
        else {
            IncludeInTopPick = "0";
        }
        var LookingForProfileType = "";
        $("#LookingProfileType").find(".LookingForProfileType:checked").each(function () {
            if (LookingForProfileType == "") {
                LookingForProfileType = $(this).attr("ListingContractTypeID");
            }
            else {
                LookingForProfileType = LookingForProfileType + "," + $(this).attr("ListingContractTypeID");
            }
        });
        $.ajax({
            type: "GET",
            url: "/workplace/UpdateDatingListing",
            async: false,
            data: {
                ListingId: ListingId, MyGenderID: MyGenderID, GenderDescription: GenderDescription, ShowGenderOnProfile: ShowGenderOnProfile, MyOrientationIDList: MyOrientationIDList,
                OrientationDescription: OrientationDescription, ShowOrientationOnProfile: ShowOrientationOnProfile, RelationshipPreferenceDescription: RelationshipPreferenceDescription,
                ShowRelationshipPreferenceOnProfile: ShowRelationshipPreferenceOnProfile, MyRelationshipPreferenceIDList: MyRelationshipPreferenceIDList, OtherCanSeeMyAge: OtherCanSeeMyAge,
                OtherCanSeeMyDistance: OtherCanSeeMyDistance, HideMyProfile: HideMyProfile, MyAnthemFeedID: MyAnthemFeedID, LookingForGenderID: LookingForGenderID, LooingForDistanceInKm: LooingForDistanceInKm,
                LookingforAgeFrom: LookingforAgeFrom, LookingForAgeTo: LookingForAgeTo, DiscoveryGlobalSearch: DiscoveryGlobalSearch, PreferredLanguageIDList: PreferredLanguageIDList,
                LookingForGlobalSearch: LookingForGlobalSearch, DiscoveryDistanceInKm: DiscoveryDistanceInKm, DiscoveryAgeFrom: DiscoveryAgeFrom, DiscoveryAgeTo: DiscoveryAgeTo,
                MotherTongue: MotherTongue, HaveHoroscope: HaveHoroscope, HoroscopePath: HoroscopePath, Manglik: Manglik, FamilyBasedatLocalityID: FamilyBasedatLocalityID, LookingforReligionStrictMatch: LookingforReligionStrictMatch,
                LookingforCasteStrictMatch: LookingforCasteStrictMatch, LookingforHoroscopeMatchRequired: LookingforHoroscopeMatchRequired, LookingforManglikStrictMatch: LookingforManglikStrictMatch,
                LookingforDiet: LookingforDiet, LookingforMaritalStatus: LookingforMaritalStatus, LookingforEmploymentType: LookingforEmploymentType, LookingforHeightRangeFrom: LookingforHeightRangeFrom,
                LookingforHeightRangeTo: LookingforHeightRangeTo, LookingforWeightRangeFrom: LookingforWeightRangeFrom, LookingforWeightRangeTo: LookingforWeightRangeTo,
                LookingforAnnualIncomeRangeFrom: LookingforAnnualIncomeRangeFrom, LookingforAnnualIncomeRangeTo: LookingforAnnualIncomeRangeTo,
                LookingforPreferredCountry: LookingforPreferredCountry, LookingforPreferredCities: LookingforPreferredCities,
                IncludeInTopPick: IncludeInTopPick, LookingForProfileType: LookingForProfileType, MotherIs: MotherIs, FatherIs: FatherIs, Sister: Sister, SisterMarried: SisterMarried,
                Brother: Brother, BrotherMarried: BrotherMarried, FamilyStatus: FamilyStatus, FamilyType: FamilyType, FamilyValues: FamilyValues, LivingWithParents: LivingWithParents,
                FamilyIncomeFrom: FamilyIncomeFrom, FamilyIncomeTo: FamilyIncomeTo, Gothra: Gothra, Gothra_maternal: Gothra_maternal,
                DrinkingHabits: DrinkingHabits, Smoking: Smoking, ResidentialStatus: ResidentialStatus, OpenToPets: OpenToPets, Ownahouse: Ownahouse, OwnaCar: OwnaCar, Hiv: Hiv,
                Thalassemia: Thalassemia, Challenged: Challenged, NatureOfHandicap: NatureOfHandicap, BloodGroup: BloodGroup
            },
            success: function (response) {
                var LoginFeedChannelID = $("#user_FeedChannelID").val();
                GetDatingDetailsProfile(LoginFeedChannelID, "9", ListingId);
            }
        });
    });
    $(document).on("change", ".FamilyDetails_brotheris", function () {
        $("#DatingFamilyDetails_brotheris").modal("close");
        $("#DatingFamilyDetails_brotheris_married").modal("open");
    });
    $(document).on("change", ".FamilyDetails_sisteris", function () {
        $("#DatingFamilyDetails_sisteris").modal("close");
        $("#DatingFamilyDetails_sisteris_married").modal("open");
    });
    $(document).on("change", ".lifestyledetails_Challenged", function () {
        if ($(this).attr("value") == "0") {
            $("#natureofhandicapshowHide").addClass("hide");
        }
        else {
            $("#natureofhandicapshowHide").removeClass("hide");
        }
    });
    $(document).on("click", ".ShareDatingProfile", function () {
        var ListingID = $(this).attr("ListingID");
        $(".SelectSharePostToEntities").attr("ListingID", ListingID);
        $(".ShareDatingProfileMoreOption").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/Dating?ListingID=" + ListingID + "&From=Share#Intent;scheme=https;");
    });
    $(document).on("click", ".SelectSharePostToEntities,.SelectSharePostToEntitiesFilter,.SelectShareToEntitiesFilter", function (e) {
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        var ParticipantName = $(this).attr("ParticipantName");
        var From = $(this).attr("From");
        var type = $(this).attr("type");
        var FeedID = $("#SharePost").attr("FeedID");
        if (From == "Dating") {
            var ListingID = $(this).attr("ListingID");
            $(".DatingMessageSend").attr("ListingID", ListingID)
        }
        
        var FeedTypeID = "0";
        if (ParticipantTypeID == "0" && ParticipantName.trim() != "Message" && ParticipantName.trim() != "Share On Messages") {
            FeedTypeID = "1";
        }
        var SearchString = "";
        if (type == "filter") {
            SearchString = $(this).prev().val();
        }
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
       // GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, "1", SearchString, "1", "20");
        e.stopImmediatePropagation();
    });
    $("#onfriendstimeline").scroll(function (e) {
        var windowheight = $("#onfriendstimeline").height();
        var searchfriends = $("#onfriendstimeline").attr("SearchType");
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $("#onfriendstimeline").scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $("#onfriendstimeline").find(".ShareToEntity").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                var ParticipantTypeID = $("#ShareToPostHeader").attr("ParticipantTypeID"), ParticipantName = $("#ShareToPostHeader").html().trim();
                var From = $("#ShareToPostHeader").attr("From"), FeedTypeID = $("#ShareToPostHeader").attr("FeedTypeID");
                GetAllSharePostToEntities(ParticipantTypeID, ParticipantName, From, FeedTypeID, "1", "", PageNo, "20");
            }

        } else {
        }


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
    function get_sequence_FeedID(SequenceID) {
        var FeedID = "";
        $.ajax({
            type: "GET",
            url: "/workplace/get_sequence_FeedID",
            async: false,
            data: { SequenceID: SequenceID },
            success: function (response) {
                FeedID = response;
            }
        });
        return FeedID;
    }
    $(document).on("click", ".DatingMessageSend", function (e) {
        var ListingID = $(this).attr("ListingID");
        var TextMessage = "https://www.grapevine.work/workplace/Dating?ListingID="+ListingID+"&From=Share";       
        var FeedObjectTypeID = "15";
        var FeedByID = "1";
        var FeedVisibilityID = "4";
        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = "";
        var Type = "MeesageFeed";
        var ParticipantTypeID = "1";
        var FeedID = get_sequence_FeedID(1);
        $("#onfriendstimeline").find(".ShareToEntity:checked").each(function () {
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
                type: "GET",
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

    $(document).on("click", ".SaveLocation", function () {
        var FeedID = $scope.DatingDetailsProfile._BindJobListingValueUnit[0].FeedID;
        var Latitude = $("#LocationAutoComplete").attr("Latitude");
        if (Latitude == undefined) {
            Latitude = $("#Latitude").val();
        }
        var Longitude = $("#LocationAutoComplete").attr("Longitude");
        if (Longitude == undefined) {
            Longitude = $("#Longitude").val();
        }
        var Place = $("#LocationAutoComplete").val();
        var split = [];
        split = Place.split(",");
        var PlaceName = split[0];
        if (PlaceName == undefined) {
            PlaceName = '';
        }
        var CheckInFlag = $("#LocationAutoComplete").attr("CheckInFlag");
        if (CheckInFlag == undefined) {
            CheckInFlag = 0;
        }

        var PlaceID = getplaceId(Latitude, Longitude, '', '', '', '', '');
        if (PlaceID == undefined) {
            PlaceID = 0;
        }

        var LocalityID = GetLocalityID(Place);
        if (LocalityID == undefined) {
            LocalityID = 0;
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_location",
            async: false,
            data: {
                FeedID: FeedID, Longitude: Longitude, Latitude: Latitude, LocalityID: LocalityID, Place: Place, PlaceID: PlaceID, CheckInFlag: CheckInFlag, PlaceName: PlaceName,
                CityID: "", LocationMode : "FeedLocationMode"
            },
            success: function (response) {
            }
        });
    });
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
    $(document).on("click", ".SetUploadImage", function () {
        var Index = $(this).attr("Index");
        $("#datematch_addphoto").find("[Index]").each(function () {
            $("#datematch_addphoto").find("[Index]").addClass("hide");
        });
        $("#datematch_addphoto").find("[Index='" + Index + "']").removeClass("hide");
    });
    $(document).on("change", "#DatingImage1", function () {
        resizePhotos(this).then((response) => {
            var Index = $("#DatingImage1").attr("Index");
            var fileUpload = $("#DatingImage1").get(0);
            var files = fileUpload.files;
            $("#DatingImage1").parent().addClass("Image");
            $("#DatingImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageDatingsrc").attr("src", URL.createObjectURL(files[0]));
        });
    });
    $(document).on("change", "#DatingImage2", function () {
        resizePhotos(this).then((response) => {
            var Index = $("#DatingImage2").attr("Index");
            var fileUpload = $("#DatingImage2").get(0);
            var files = fileUpload.files;
            $("#DatingImage2").parent().addClass("Image");
            $("#DatingImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageDatingsrc").attr("src", URL.createObjectURL(files[0]));
        });
    });
    $(document).on("change", "#DatingImage3", function () {
        resizePhotos(this).then((response) => {
            var Index = $("#DatingImage3").attr("Index");
            var fileUpload = $("#DatingImage3").get(0);
            var files = fileUpload.files;
            $("#DatingImage3").parent().addClass("Image");
            $("#DatingImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageDatingsrc").attr("src", URL.createObjectURL(files[0]));
        });
    });
    $(document).on("change", "#DatingImage4", function () {
        resizePhotos(this).then((response) => {
            var Index = $("#DatingImage4").attr("Index");
            var fileUpload = $("#DatingImage4").get(0);
            var files = fileUpload.files;
            $("#DatingImage4").parent().addClass("Image");
            $("#DatingImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageDatingsrc").attr("src", URL.createObjectURL(files[0]));
        });
    });
    $(document).on("change", "#DatingImage5", function () {
        resizePhotos(this).then((response) => {
            var Index = $("#DatingImage5").attr("Index");
            var fileUpload = $("#DatingImage5").get(0);
            var files = fileUpload.files;
            $("#DatingImage5").parent().addClass("Image");
            $("#DatingImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageDatingsrc").attr("src", URL.createObjectURL(files[0]));
        });
    });
    $(document).on("change", "#DatingImage6", function () {
        resizePhotos(this).then((response) => {
            var Index = $("#DatingImage6").attr("Index");
            var fileUpload = $("#DatingImage6").get(0);
            var files = fileUpload.files;
            $("#DatingImage6").parent().addClass("Image");
            $("#DatingImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageDatingsrc").attr("src", URL.createObjectURL(files[0]));
        });
    });
    $(document).on("change", "#DatingImage7", function () {
        resizePhotos(this).then((response) => {
            var Index = $("#DatingImage7").attr("Index");
            var fileUpload = $("#DatingImage7").get(0);
            var files = fileUpload.files;
            $("#DatingImage7").parent().addClass("Image");
            $("#DatingImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageDatingsrc").attr("src", URL.createObjectURL(files[0]));
        });
    });
    $(document).on("change", "#DatingImage8", function () {
        resizePhotos(this).then((response) => {
            var Index = $("#DatingImage8").attr("Index");
            var fileUpload = $("#DatingImage8").get(0);
            var files = fileUpload.files;
            $("#DatingImage8").parent().addClass("Image");
            $("#DatingImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageDatingsrc").attr("src", URL.createObjectURL(files[0]));
        });
    });
    $(document).on("change", "#DatingImage9", function () {
        resizePhotos(this).then((response) => {
            var Index = $("#DatingImage9").attr("Index");
            var fileUpload = $("#DatingImage9").get(0);
            var files = fileUpload.files;
            $("#DatingImage9").parent().addClass("Image");
            $("#DatingImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageDatingsrc").attr("src", URL.createObjectURL(files[0]));
        });
    });
    $(document).on("change", ".genderDating", function () {
        var Gender = $(".genderDating:checked").attr("Gender");
        $("#UserGenderDating").html(Gender);
        $(".ShowGender").html(Gender);
    });
    $(document).on("change", ".genderOrientationDating", function () {
        var Orientation = $(".genderOrientationDating:checked").attr("Orientation");
        $(".ShowMyOrientationList").html(Orientation);
    });
    $(document).on("change", ".RelationPrefDating", function () {
        var Gender = $(".RelationPrefDating:checked").attr("Gender");
        $(".ShowRelationPrefList").html(Gender);
    });
    $(document).on("change", ".genderDatingShowMe", function () {
        var GenderText = $(".genderDatingShowMe:checked").attr("GenderText");
        $(".ShowmeText").html(GenderText);
    });
    $(document).on("change", ".LookingForProfileType", function () {
        var LookingForProfileType = "";
        $("#LookingProfileType").find(".LookingForProfileType:checked").each(function () {
            if (LookingForProfileType == "") {
                LookingForProfileType = $(this).attr("ListingContractType");
            }
            else {
                LookingForProfileType = LookingForProfileType + "," + $(this).attr("ListingContractType");
            }
        });
        $(".LookingProfileTypeText").html(LookingForProfileType);
    });
    $(document).on("change", ".datingmatchprofilefor", function () {
        var profilefor = $(".datingmatchprofilefor:checked").attr("ListingContractType");
        $(".profilefor").html(profilefor);
        if (profilefor == "Marriage") {
            $(".ForMarriageProfile").removeClass("hide");
        }
        else {
            $(".ForMarriageProfile").addClass("hide");
        }
    });
    $(document).on("change", ".profilemodeselection", function () {
        var Value = $(this).attr("value");
        if (Value == "1") {
            $("#dating_otherprofileselection").modal("open");
            GetAllChatParticipants("", "1", "1", "20");
            $("#SearchForProfileDating").val("");
        }
    });
    $(document).on("change", ".dating_profileOtheropt", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        var FeedChannelLogo = $(this).attr("FeedChannelLogo");
        $(".NewProfileName").html(FeedChannelTitle);
        $(".NewProfileImage").attr("src", FeedChannelLogo);
        $("#CreateDatingMyLife").attr("FeedChannelID", FeedChannelID);
        $(".NewProfileDiv").removeClass("hide");
    });
    $(document).on("click", ".ContractType", function () {
        GetListingContractType("9");
    });
    $("#dating_otherprofileselection").scroll(function (e) {
        var windowheight = $("#dating_otherprofileselection").height();
        var documentheight = $(this).find(".dating_profileOtherDiv").height();
        var scrolltop = $("#dating_otherprofileselection").scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $("#dating_otherprofileselection").find(".PageNo").last().attr("PageNo");
            var participanttypeid = "1";
            var SearchString = $("#SearchForProfileDating").val();
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                GetAllChatParticipants(SearchString, participanttypeid, PageNo, "20");
            }
        }
    });

    $(document).on("keyup", "#SearchForProfileDating", function () {
        var value = $(this).val().trim();
        var participanttypeid = "1";
        if (value.length > 2) {
            GetAllChatParticipants(value, participanttypeid, "1", "20");
        }
    })
    function GetAllChatParticipants(SearchString, FeedChannelParticipantTypeID, PageNo, PageSize) {
        $http.get("/workplace/GetAllChatParticipants?SearchString=" + SearchString + "&FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&WhereOneCanPostOnly=1&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {

            if (PageNo == "1") {
                $scope.ChatParticipantList = response.data;
            }
            else {
                $scope.ChatParticipantList._Feed_Channel_List = $scope.ChatParticipantList._Feed_Channel_List.concat(response.data._Feed_Channel_List);

            }
            refreshsuggested = 0;

        });

    }
    function GetListingContractType(FeedListCategoryID) {
        $http.get("/workplace/Getcrm_feed_ListingContractType?FeedListCategoryID=" + FeedListCategoryID).then(function mySuccess(response) {
            $scope.ContractType = response.data;
        });
    }
    $(document).on("click", "#CreateDatingMyLife", function () {
        
        var count = 0;
        $("#datematch_addphoto").find(".ImageList").each(function () {
            if (count == 0) {
                if ($(this).hasClass("Image")) {
                    count = 1;
                }
            }            
        });
        if (count == 0) {
            M.toast({ html: "Select Image" }, 1000);
            return false;
        }
        var ListingId = "0";
        var FeedID = "0";
        var FeedChannelID = $("#user_FeedChannelID").val();
        var ListingCategoryID = "9";
        var ListingTitle = $("#DatingListingTitle").val();
        if (ListingTitle == "") {
            M.toast({ html: "Enter Name." }, 1000);
            return false;
        }
        var ListingDescription = "";
        var insertmode = "0";
        var listingcontracttypeid = $(".datingmatchprofilefor:checked").attr("ListingContractTypeID");
        var ActionButtonID = "0";
        var QuestionText = "";
        var Expires = 0;
        var ExpiryDate = "";
        var ScheduleDate = GetTodayDate();
        var ListingTopicsIDList = "1003";
        var Latitude = $("#LocationAutoComplete").attr("Latitude");
        if (Latitude == undefined) {
            Latitude = $("#Latitude").val();
        }
        var Longitude = $("#LocationAutoComplete").attr("Longitude");
        if (Longitude == undefined) {
            Longitude = $("#Longitude").val();
        }
        var Place = "";
        var PlaceName = "";
        var CheckInFlag = 0;

        var place_id = getplaceId(Latitude, Longitude, '', '', '', '', '');
        if (place_id == undefined) {
            place_id = 0;
        }
        var LocalityID = 0;
        var IsPosted = "1";
        var LookingForGenderID = "0";
        var MyGenderID = $(".genderDating:checked").attr("GenderID");
        if (MyGenderID == "1") {
            LookingForGenderID = "2";
        }
        else if (MyGenderID == "2") {
            LookingForGenderID = "1";
        }
        var GenderDescription = $("#GenderDescriptionDating").val();
        var ShowGenderOnProfile = $("#ShowGenderOnProfileDating").prop("checked");
        if (ShowGenderOnProfile == true) {
            ShowGenderOnProfile = "1";
        }
        else {
            ShowGenderOnProfile = "0";
        }
        var ProfileForFeedChannelID = "0";
        var profilemodeselection = $(".profilemodeselection:checked").attr("value");
        if (profilemodeselection == "1") {
            ProfileForFeedChannelID = $(this).attr("FeedChannelID");            
            if (ProfileForFeedChannelID == "0" || ProfileForFeedChannelID == undefined) {
                M.toast({ html: "Select Profile." }, 1000);
                
                $(".profilemodeselection[value='0']").prop("checked", true);

                $(".profilemodeselection[value='1']").removeAttr("checked");
                return false;
            }
            else {
                FeedChannelID = "0";
            }
        }
        else {
            ProfileForFeedChannelID = "0";
        }
        
        $.ajax({
            type: "POST",
            url: "/workplace/SaveDating",
            data: {
                ListingId: ListingId, ProfileForFeedChannelID: ProfileForFeedChannelID, FeedID: FeedID, FeedChannelID: FeedChannelID, ListingCategoryID: ListingCategoryID, ListingTitle: ListingTitle, ListingDescription: ListingDescription,
                ResponseContactFeedChannelID: FeedChannelID, insertmode: insertmode, listingcontracttypeid: listingcontracttypeid, ActionButtonID: ActionButtonID,
                QuestionText: QuestionText, ExpiryDate: ExpiryDate, Expires: Expires, ScheduleDate: ScheduleDate, ListingTopicsIDList: ListingTopicsIDList, Longitude: Longitude,
                Latitude: Latitude, LocalityID: LocalityID, Place: Place, place_id: place_id, CheckInFlag: CheckInFlag, PlaceName: PlaceName, IsPosted: IsPosted,
                MyGenderID: MyGenderID, MyOrientationIDList: "", MyRelationshipPreferenceIDList: "", OtherCanSeeMyAge: "0",
                OtherCanSeeMyDistance: "0", HideMyProfile: "0", LookingForGenderID: LookingForGenderID, LooingForDistanceInKm: "0",
                LookingforAgeFrom: "20", LookingForAgeTo: "30", GenderDescription: GenderDescription, ShowGenderOnProfile: ShowGenderOnProfile,
                OrientationDescription: "", ShowOrientationOnProfile: "0", RelationshipPreferenceDescription: "",
                ShowRelationshipPreferenceOnProfile: "0", LookingForGlobalSearch: "1", DiscoveryDistanceInKm: "0",
                DiscoveryAgeFrom: "20", DiscoveryAgeTo: "30", DiscoveryGlobalSearch: "1", PreferredLanguageIDList: ""
            },
            async: false,
            success: function (response) {
                if (response.ListingId != null && response.FeedID != null) {
                    var ListingId = response.ListingId;
                    $scope.ListingIDLogin = ListingId;
                    UpdateDatingProfilePic(response.FeedID, ListingId);
                    GetDatingDetailsProfile(FeedChannelID, "9", ListingId);
                    GetDatingDetailsProfile(FeedChannelID, "9", "0");
                    $("#datematch_settings").modal("open");
                    $("#dateingmatch_createprofile").modal("close");
                }
                else {
                    M.toast({ html: "Something Went Wrong." }, 1000);
                }
            },
            error: function (data) {
                alert("Something Wrong...");

            }
        });
    });
    function UpdateDatingProfilePic(FeedID, ListingId) {
        $("#datematch_addphoto").find(".ImageList").each(function () {
            if ($(this).hasClass("Image")) {
                var Index = $(this).attr("Index");
                var From = "#DatingImage" + Index;
                var fileUpload = $(From).get(0);
                var FileName = "";
                var files = fileUpload.files;
                if (window.FormData !== undefined) {
                   // Create FormData object
                    var fileData = new FormData();
                    // Looping over all files and add it to FormData object
                    for (var i = 0; i < files.length; i++) {
                        fileData.append(files[i].name, files[i]);

                        FileName = files[i].name;
                    }
                    $.ajax({
                        url: "/workplace/SendFileToFTPByUser?FolderPath=" + FeedID + "&website_id=9&FileName=" + FileName,
                        type: "POST",
                        contentType: false, // Not to set any content header
                        processData: false, // Not to process data
                        data: fileData,
                        success: function (result) {
                            $.ajax({
                                cache: false,
                                type: "POST",
                                url: '/workplace/UploadJobImages?FeedID=' + FeedID + '&type=1&ObjectSourceID=2&ListingId=' + ListingId,
                                data: fileData,
                                processData: false,
                                contentType: false,
                                complete: function (data) {
                                }
                            });
                        },
                        error: function (err) {
                        }
                    });
                }
            }
        });
    }

    $(document).on("change", "#DiscoveryGlobalSearch", function () {
        if ($(this).prop("checked") == true) {
            $(".DiscoveryGlobalSearchDistance").addClass("disabled-content");
            $("#DistanceKmDiscovery").val(0);
        }
        else {
            $(".DiscoveryGlobalSearchDistance").removeClass("disabled-content");
        }
    });
    $(document).on("change", "#LookingForGlobalSearch", function () {
        if ($(this).prop("checked") == true) {
            $(".LookingForGlobalSearch").addClass("disabled-content");
            $("#DatingDistanceKm").val(0);
        }
        else {
            $(".LookingForGlobalSearch").removeClass("disabled-content");
        }
    });
    $(document).on("change", "#globaldatingDiscovery", function () {
        if ($(this).prop("checked") == true) {
            $(".DistanceGlobal").addClass("disabled-content");
            $("#DatingDistanceKmDiscovery").val(0);
        }
        else {
            $(".DistanceGlobal").removeClass("disabled-content");
        }
    });
    $(document).on("change", "#globaldatingShowme", function () {
        if ($(this).prop("checked") == true) {
            $(".globalDistanceShowme").addClass("disabled");
        }
        else {
            $(".globalDistanceShowme").removeClass("disabled");
        }
    });
    $(document).on("change", "#UploadDatingPics", function () {
        var name = [];
        var path = [];
        $(".BigImageShow").html("");
        $(".sliderimgshow").html("");
        var id = $(this).attr("id");
        resizePhotos(this).then((response) => {
            $("#SendImages").attr("UploadTo", "Story");


            for (var i = 0; i < $("#UploadDatingPics").get(0).files.length; ++i) {
                name.push($("#UploadDatingPics").get(0).files[i].name);
                path.push(URL.createObjectURL($("#UploadDatingPics").get(0).files[i]));
                draimgbig(URL.createObjectURL($("#UploadDatingPics").get(0).files[i]));
                if (i == 0) {
                    $(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
                }
                $(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");

                $(".showon_galleryimgscreen > img:first-child").addClass("active");
            }
            $("#SendImages").attr("UploadTo", "DatingPhoto");
            var FeedID = $("#UploadDatingPics").attr("FeedID");
            var ListingId = $("#UploadDatingPics").attr("ListingId");
            $("#SendImages").attr("ListingId", ListingId);
            $("#SendImages").attr("FeedID", FeedID);
            $("#gallerysendpick").modal("open");
        });
    });
    $(document).on("click", ".MediaAnthem", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_get_Feed_media_details(LoginFeedChannelID, "0", "0", "0", "0", "0", "1", "0", "0", "", "0", "0", "0", "0", "0", "0", "1", "10");

    });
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
            $scope.SingleAudio._FeedObjectFilePath.push({ Artists: "" })
        }
        else {
            _FeedObjectFilePath.push({ FeedText: this.x.TrackTitle });
            _FeedObjectFilePath.push({ FeedObjectType: "Audio Clip", FeedObjectFilePath: this.x.MediaURL });
            _FeedObjectFilePath.push({ FeedObjectType: "Photo", FeedObjectFilePath: this.x.TrackPic });
            var val = this.x._ArtistDetail.findIndex(x => x.MediaTagType == "Artist");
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
            $("#MyanthemDatingText").html(Text);
            $("#MyanthemDatingText").attr("AnthemID", id);
            $("#UploadImageForAudiotory").parent().removeClass("hide");
        }
        else if (Mode == "Anthem") {
            $("#addMusic").modal("close")
            $("#MyanthemDatingText").html(Text);
            $("#MyanthemDatingText").attr("AnthemID", id);
        }
    }
    $(document).on("keyup", ".SearchAudioFile", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            if ($("#addmusic_media").hasClass("active")) {
                crm_get_Feed_media_details(LoginFeedChannelID, "0", "0", "0", "0", "0", "1", "0", "0", SearchString, "0", "0", "0", "0", "0", "0", "1", "10")
            }
            else {
                GetAllSpinVideosJson("0", "13", "", "0", "1", SearchString);
            }
        }
    });
    function initializeMap(lat, long) {

        var mapOptions = {
            zoom: 14,
            center: new google.maps.LatLng(lat, long),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };
        setTimeout(function () {

            map = new google.maps.Map(document.getElementById('LocationShowMap'),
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
            map = new google.maps.Map(document.getElementById('mapPagePartialMap'),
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

            map = new google.maps.Map(document.getElementById('LocationShowMap'),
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
        }, 3000)

    }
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
        }
        $("#MapPartial").modal("open");
    });
   
    $scope.SpinSearchedAudio = function () {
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
    $(document).on("change", "#UploadSpinVideo", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $("#UploadSpinVideo").attr("FeedChannelID", FeedChannelID);
        var UploadTo = $(this).attr("UploadTo");
        if (window.FormData !== undefined) {
            SearchGrapevineResult = 0;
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
                $(".previewscreen_video").attr('src', fileURL)
                $("#previewscreen").modal('open');
            }

        }
    });
    $(document).on("click", ".SetListingfeed", function () {
        var FeedID = $(this).attr("FeedID");
        var ListingId = $(this).attr("ListingId");
        $("#PostSpinVideo").attr("FeedID", FeedID);
        $("#PostSpinVideo").attr("ListingId", ListingId);
        var FeedChannelID = $("#user_FeedChannelID").val();
        get_LoginUser_detail(FeedChannelID);
        GetAllHashTags("0", "", "100317", "1", "20", 0, 0);
        crm_insert_feed_media_user_settings("Get Settings", FeedChannelID, "0", "0", "50");

    });
    $("#select_hastag_inshrotvideo").scroll(function (e) {
        var windowheight = $(this).height();
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $(this).scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $(this).find(".AllHashTagsPage").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                GetAllHashTags("0", "", "100317", PageNo, "20", 0, 0);
            }
        } else {}
    });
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
    function crm_insert_feed_media_user_settings(ActionType, LoginFeedChannelID, LanguageIDList, HomeLocationLocalityID, FeedObjectTypeiD) {
        $http.get("/workplace/crm_insert_feed_media_user_settings?ActionType=" + ActionType + "&LoginFeedChannelID=" + LoginFeedChannelID + "&LanguageIDList=" + LanguageIDList + "&HomeLocationLocalityID=" + HomeLocationLocalityID + "&FeedObjectTypeiD=" + FeedObjectTypeiD).then(function mySuccess(response) {
            if (ActionType == "Get Settings") {
                $scope.SelectedLanguage = JSON.parse(response.data.ActionResult.result[0]).table1;

                var LanguageObj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });

                if (LanguageObj.length > 0) {
                    LanguageSetting = 2;
                    $scope.Selected_Spin_LanguageID = LanguageObj[0].languageid;
                    $scope.Selected_Spin_Language = LanguageObj[0].description;
                }
                else {
                    LanguageSetting = 1;
                }
            }
        });
    }

    $(document).on("change", ".cbSpinLanguage", function () {
        var Language = $(this).attr("Language");
        var LanguageID = $(this).attr("LanguageID");
        $scope.Selected_Spin_Language = Language;
        $scope.Selected_Spin_LanguageID = LanguageID;
        $(".Selected_Spin_Language").html(Language);
    });
    function get_LoginUser_detail(FeedChannelID) {
        $http.get("/workplace/GetUserDetailOverFeedChannelID?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.ProfileDetail = response.data;
            $scope.isFollowing = GetFollowingGroupStatus(FeedChannelID);

        });
    }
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
    $(document).on("click", "#PostSpinVideo", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $("#UploadSpinVideo").attr("FeedChannelID", FeedChannelID);
        $("#select_workteam_group").modal("close");

        var SelectFrom = $("#previewscreen").attr("SelectFrom");
        var UploadTo = $("#previewscreen").attr("UploadTo");
        var FeedChannelID = $("#UploadSpinVideo").attr("FeedChannelID");
        var fileUpload = $("#UploadSpinVideo").get(0);
        var FeedID = get_sequence_FeedID(1);
        var ObjectID = get_sequence_FeedID(3);
        var files_duration = [];
        var fileData = new FormData();
        var FileSize;
        var file_name;
        if (SelectFrom == "FileUploader") {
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
        else {
            file_name = FeedID + "_" + Get_RandomNumber() + ".mp4";

            FileSize = VideoRecordingBlobFile.size;
            fileData = video_from_recording(VideoRecordingBlobFile, file_name);
        }
        if (FileSize > 100000) {
            $("#filedownload_progress").modal("open");
        }

        FileSize = formatBytes(FileSize, 2);
        //alert(FileSize);
        $(".FileProgressFileName").html(file_name);
        $(".FileProgressSize").html(FileSize);
        $(".FileProgress[progresstype='Loading']").removeClass("d-none");
        $(".FileProgress[progresstype='Complete']").addClass("d-none");
        $(".FileProgress[progresstype='Error']").addClass("d-none");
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
                var FeedObjectTypeID = response[0].FeedObjectTypeID;
                var ListingID = $scope.ListingIDLogin;
                
                crm_Insert_Feed_Post(FeedChannelID, "0", FormatText, "31", "1", VisibilityID, "1", "1",
                    "0", "", "", "", VisibilityExceptFriendList, VisibilitySpecificFriendList, "0", "Text", "0", ListingID, CustomFriendListID, FeedID, "0", LanguageID);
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
                var VideoHLSPath = "/" + FeedID + "/" + Filename + ".m3u8";
                var VideoMPDPath = "/" + FeedID + "/" + Filename + ".mpd";

                var VideoImagePath = "/" + FeedID + "/thumbnail.jpg"
                crm_insert_feed_object(FeedID, OutPutVideopath, ImageFileLength, "2", FeedObjectTypeID, files_duration[0]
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
                var AudioDuration = 30;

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
                //var BatchFileParametres = JSON.stringify(message);
                //var ffmpeg_path = "C:\\inetpub\\wwwroot\\cdn.grapevine.work\\www\\ffmpeg\\ffmpeg-4.3.1-2020-10-01-full_build\\bin\\ffmpeg.exe";
                var ffmpeg_path = $rootScope.CDN_PATH + $rootScope.ffmpegpath;
                var BatchFileParametres = '"' + ffmpeg_path + '"' + ' ' + '"' + VideoStartPoint + '"' + ' ' + '"' + VideoDuration + '"' + ' ' + '"' + $rootScope.CDN_PATH + '\\grapevine.work\\' + FeedID + '"' + ' ' + '"' + Filename + '.mp4"' + ' ' + '"' + AudioStartPoint + '"' + ' ' + '"' + AudioDuration + '"' + ' ' + '"' + audioPath + '"' + ' ' + '"' + ObjectID + '"';

                //SPIN.bat C:\inetpub\wwwroot\cdn.grapevine.work\www\ffmpeg\ffmpeg-4.3.1-2020-10-01-full_build\bin\ffmpeg.exe "00:00:00" "5" C:\inetpub\wwwroot\cdn.grapevine.work\www\grapevine.work\1216306 "SampleVideo_720x480_1mb.mp4" "00:00:00" "5" "" "48010" at 11-12-2020 01:17:35;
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
                M.toast({ html: "Your video is under review and will be published in next 5-10  minutes.!!" }, 1000);
                setTimeout(function () {
                    $("#toast-container").remove();
                }, 1000)
                window.location.href = "intent://CheckInFlag=0&FeedID=" + FeedID + "#Intent;scheme=http;";
                $("#previewscreen").modal("close");
                $("#grapevine_camera").modal("close");
                $("#shortvedioopost").modal("close");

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
        $("#select_workteam_group").modal("close");
    });

    function GetAllHashTags(HashtagID, SearchString, HashTagforFeedChannelID, PageID, PageSize, OnlyFeaturedHashTags, ExcludeZeroCount, type) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_HashTags?LoginFeedChannelID=" + LoginFeedChannelID + "&HashtagID=" + HashtagID + "&ExcludeZeroCount=" + ExcludeZeroCount + "&OnlyFeaturedHashTags=" + OnlyFeaturedHashTags + "&SearchString=" + SearchString + "&HashTagforFeedChannelID=" + HashTagforFeedChannelID + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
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
                if (PageID == "1") {
                    $scope.All_Featured_HashTagsPage = response.data;
                }
                else {
                    $scope.All_Featured_HashTagsPage = $scope.All_Featured_HashTagsPage.concat(response.data);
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

    $(document).on("click", ".StoryWithMusic", function () {
        //$("#SendImages").attr("UploadTo", "StoryWithMusic");
        $("#SendImages").attr("UploadTo", "DatingAudio");
        var Image = $scope.SingleAudio._FeedObjectFilePath.findIndex(x=>x.FeedObjectType == "Photo");
        Image = $scope.SingleAudio._FeedObjectFilePath[Image].FeedObjectFilePath;
        var Artist = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Artist");
        if (Artist > -1) {
            Artist = $scope.SingleAudio._FeedObjectFilePath[Artist].FeedText;
        }
        else {
            Artist = "";
        }
        //Image ="../workplace_resfile/images/icons/musicdiskicon.png";
        var FeedText = $scope.SingleAudio._FeedObjectFilePath[0].FeedText;
        if (FeedText == "") {
            FeedText = $scope.SingleAudio._FeedObjectFilePath[0].FileName;
        }
        var path = "../workplace_resfile/images/music.png";
           //path=Image;
        draimgbig(path);


        $(".showon_galleryimgscreen").html("");
        $(".showon_galleryimgscreen").append("<img src='" + path + "' org_src='" + path + "' class='galleryimgscreen waves-effect'>");

        $(".showon_galleryimgscreen > img:first-child").addClass("active");
        $("#gallerysendpick").modal("open");
                    storysongscreen(Image, FeedText, Artist);
    });
    $(document).on("click", ".GetAllAudioFeeds", function () {
        var Mode = $(this).attr("Mode");
        if (Mode == "Anthem") {
            $("#AddmusicMode").attr("Mode", "Anthem");
        }
        var FeedID = $(this).attr("FeedID");
        $("#SendImages").attr("FeedID", FeedID);
        var ListingId = $(this).attr("ListingId");
        $("#SendImages").attr("ListingId", ListingId);
        GetAllSpinVideosJson("0", "13", "", "0", "1", "");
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
                $(".AddmusicMediaShowHide").addClass("hide");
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
    
    function GetAllSpinVideosJson(FeedChannelID, ObjectTypeID, ContactID, SearchID, PageNo, SearchString, GetType) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $("#shortprofilevideo").attr("FeedChannelID", FeedChannelID);
        $("#shortprofilevideo").attr("ContactID", ContactID);

        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=" + SearchID + "&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() + "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=" + FeedChannelID + "&ContactID=" + ContactID + "&ActivityID=0&FeedBy=&PageNo=" + PageNo + "&FeedID=0&SearchString=" + SearchString + "&ParticipantTypeID=0&ObjectTypeID=" + ObjectTypeID + "&Isposted=1&ExcludeContactID=&DateUpto=0&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            $("#shortvideos_single").attr("FeedChannelID", FeedChannelID);
            $("#shortvideos_single").attr("ObjectTypeID", ObjectTypeID);
            $("#shortvideos_single").attr("ContactID", ContactID);
            
                if (PageNo == "1" && SearchString == "") {
                    $scope.AllSpinAudio = response.data;
                    $(".AddmusicUploadsShowHide").addClass("hide");
                }
                else if (PageNo == "1" && SearchString != "") {
                    $scope.AllSpinSearchedAudio = response.data;
                }
                else {
                    $scope.AllSpinAudio._AllFeeds = $scope.AllSpinAudio._AllFeeds.concat(response.data._AllFeeds);
                    $scope.AllSpinAudio.PageNo = PageNo;
                }
        });
    }
    $(document).on("click", ".UploadTrimmedVideo", function () {
        $("#grapevine_camera").modal("close");
        $("#shortvedioopost").modal("open");

        var SelectFrom = $("#previewscreen").attr("SelectFrom");
        var fileUpload = $("#UploadSpinVideo").get(0);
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

    $(document).on("click", "#SendImages", function (e) {
        var TextMessage = $("#ImageText").html().trim();
        TextMessage = TextMessage.replace("<p><br></p>", "");
        var User_FeedChannelID = $("#user_FeedChannelID").val();
        var UploadTo = $(this).attr("UploadTo");
        var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
        var CustomListID = $("#SendMessage").attr("sendToCustomListID");
        var FeedChannelGroupID = $("#SendMessage").attr("sendToFeedChannelGroupID");
        if (UploadTo == "StoryWithMusic") {
            if ($(".showon_galleryimgscreen").find("img").length == 1) {
                M.toast({ html: "Please atleast one background image.!!" }, 1000);
                setTimeout(function () {
                    $("#toast-container").remove();
                }, 1000);
                return false;
            }
        }
        
        var pubnubchannel = "";
        var FeedVisibilityID = "4";
        if (CustomListID != undefined) {
            FeedChannelID = "0";
            FeedChannelGroupID = "0";
            pubnubchannel = CustomListID;
            FeedVisibilityID = "8";
        }
        else {
            if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
            }
            else {
                pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
            }

        }
        var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
        if (ParticipantTypeID != "1" && CustomListID == undefined) {
            pubnubchannel = FeedChannelID;
        }

        var FeedObjectTypeID = "1";
        var FeedObjectFilePath = "";
        var FeedByID = "1";

        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = "";
        var Type = "MeesageFeed";
        var FeedID = get_sequence_FeedID(1);
        var ListingID = "0";
        if (UploadTo == "DatingAudio" || UploadTo == "DatingPhoto") {
            //FeedID = $(this).attr("FeedID");
            FeedChannelID = User_FeedChannelID;
            TextMessage = "";
            FeedVisibilityID = "3";
            FeedByContactid = $("#customer_applicant").val();
            pubnubchannel = "";
            isPosted = "0";
            ListingID = $scope.ListingIDLogin;
        }
        var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
        var isPosted = "1";
        if (UploadTo == "Story" || UploadTo == "StoryWithMusic") {
            FeedChannelID = User_FeedChannelID;
            TextMessage = "";
            FeedVisibilityID = "7";
            FeedByContactid = $("#customer_applicant").val();
            pubnubchannel = "";
            isPosted = "0";
        }
       

        crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0",ListingID, CustomListID, FeedID, isPosted);

        var url = uploadfiles(FeedID, FeedChannelID, "Image", pubnubchannel);

        if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
            if (TextMessage != "" && (isBlocked == "0" || isBlocked == undefined)) {
                SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID);
            }
            else {
                if (isBlocked == "0" || isBlocked == undefined) {
                    SendMessageNotification(User_FeedChannelID, pubnubchannel, "Images", "", FeedID);
                }
            }
        }
        else {
            if (TextMessage == "") {
                TextMessage = "Images";
            }
            if (CustomListID != undefined && (isBlocked == "0" || isBlocked == undefined)) {
                SendMessageNotification(User_FeedChannelID, "0", TextMessage, "", FeedID, CustomListID);
            }
            else {
                if (isBlocked == "0" || isBlocked == undefined) {
                    SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, "0");
                }
            }
        }
        $("#TextMessage").val("");
        e.stopImmediatePropagation();
    });

    $(document).on("click", ".chatimgcamera,.storycamera", function () {
        var TextMessage = "";
        if ($(this).hasClass("cameraMode_video")) {
            return;
        }
        var UploadTo = $(this).attr("UploadTo");
        var User_FeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
        var CustomListID = $("#SendMessage").attr("sendToCustomListID");
        var FeedChannelGroupID = $("#SendMessage").attr("sendToFeedChannelGroupID");

        var pubnubchannel = "";
        var FeedVisibilityID = "4";
        if (CustomListID != undefined) {
            FeedChannelID = "0";
            FeedChannelGroupID = "0";
            pubnubchannel = CustomListID;
            FeedVisibilityID = "8";
        }
        else {
            if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
            }
            else {
                pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
            }
        }
        var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
        if (ParticipantTypeID != "1" && CustomListID == undefined) {
            pubnubchannel = FeedChannelID;
        }

        var FeedObjectTypeID = "1";
        var FeedObjectFilePath = "";
        var FeedByID = "1";

        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = "";
        var Type = "MeesageFeed";
        var FeedID = get_sequence_FeedID(1);
        var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
        var isPosted = "1";
        var ListingID = "0";
        if (UploadTo == "Story") {
            FeedChannelID = User_FeedChannelID;
            TextMessage = "";
            FeedVisibilityID = "7";
            FeedByContactid = $("#customer_applicant").val();
            pubnubchannel = "";
            isPosted = "0";
            ListingID = $scope.ListingIDLogin;
        }
        crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
            Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", ListingID, CustomListID, FeedID, isPosted);

        if (UploadTo == "Story") {
            crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
        }

        if (!$(this).hasClass("cameraMode_video")) {
            var url = uploadfiles(FeedID, FeedChannelID, "Image", pubnubchannel);
        }
        else {
            var fname = FeedID + "_" + Get_RandomNumber() + ".mp4";

            var FileSize = VideoRecordingBlobFile.size;
            var fileData = video_from_recording(VideoRecordingBlobFile, fname);
            SendRecordedVideo(FileSize, fname, fileData, FeedID, pubnubchannel);
        }
        if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
            if (TextMessage != "" && (isBlocked == "0" || isBlocked == undefined)) {
                SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID);
            }
            else {
                if (isBlocked == "0" || isBlocked == undefined) {
                    SendMessageNotification(User_FeedChannelID, pubnubchannel, "Video Recording", "", FeedID);
                }
            }
        }
        else {
            if (TextMessage == "" && $(this).hasClass("cameraMode_video")) {
                TextMessage = "Video Recording";

            }
            else if (TextMessage == "" && !$(this).hasClass("cameraMode_video")) {
                TextMessage = "Image";
            }

            if (CustomListID != undefined && (isBlocked == "0" || isBlocked == undefined)) {
                SendMessageNotification(User_FeedChannelID, "0", TextMessage, "", FeedID, CustomListID);

            }
            else {
                if (isBlocked == "0" || isBlocked == undefined) {
                    SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, "0");
                }
            }
        }
    });
    var files_duration = [];
    var vid = document.createElement('video');
    function uploadfiles(FeedID, FeedChannelID, type, pubnubchannel) {
        var url = "";
        if (window.FormData !== undefined) {
            var extn = [];
            var fileUpload = "";
            var FileUploadExtra = "";
            var FileCameraPhoto = "";
            var SendImagesFromCamera = "";
            var files = [];
            var fileData = new FormData();
            var file_name = "";
            var FileSize = "";
            var fileCamerStoryPhoto = "";
            if (type == "Image") {
                fileUpload = $("#SendImagesToUser").get(0);
                if (pubnubchannel == "") {
                    fileUpload = $("#UploadDatingPics").get(0);
                }
                files = fileUpload.files;
                if (files.length != $(".galleryimgscreen").length) {
                    var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
                    var dataURL = $(".galleryimgscreen.active").attr("src");

                    if (dataURL.indexOf("data:image/png") != -1) {

                        var file = image_from_canvas(FeedChannelID);
                        fileData.append(fname, file);
                    }


                    files_duration.push("0.0");
                }
                if ($("#grapevine_camera").attr("UploadTo") == "Story") {
                    var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
                    var dataURL = $("#grapevine_camera").attr("capture_data");

                    if (dataURL.indexOf("data:image/png") != -1) {

                        var file = image_from_canvas(FeedChannelID);
                        fileData.append(fname, file);
                        files_duration.push("0.0");
                    }
                }
                for (var i = 0; i < files.length; i++) {
                    if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {
                        if (i == 0) {
                            files_duration = [];
                        }
                        var fileURL = URL.createObjectURL(files[i]);
                        vid.src = fileURL;
                        // wait for duration to change from NaN to the actual duration
                        vid.ondurationchange = function () {

                            files_duration.push(this.duration);
                            alert(this.duration);
                        };
                        fileData.append(files[i].name, files[i]);
                    }
                    else {
                        //var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
                        var dataURL = $($(".galleryimgscreen")[i]).attr("src");

                        if (dataURL.indexOf("data:image/png") != -1) {

                            var file = image_from_canvas(FeedChannelID);
                            fileData.append(files[i].name, file);
                        }
                        else {
                            fileData.append(files[i].name, files[i]);
                        }

                        files_duration.push("0.0");
                    }
                    //fileData.append(files[i].name, files[i]);
                    extn.push(files[i].name.split('.')[1]);
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;
                       
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                }
                FileCameraPhoto = $("#SendCameraToUser").get(0);

                SendImagesFromCamera = $("#SendImagesFromCamera").get(0);
            }
            else if (type == "Audio") {

                fileUpload = $("#SendAudioToUser").get(0);
                files = fileUpload.files;
                for (var i = 0; i < files.length; i++) {
                    if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {
                        if (i == 0) {
                            files_duration = [];
                        }
                        var fileURL = URL.createObjectURL(files[i]);
                        vid.src = fileURL;
                        // wait for duration to change from NaN to the actual duration
                        vid.ondurationchange = function () {

                            files_duration.push(this.duration);
                            alert(this.duration);
                        };
                    }
                    else {
                        files_duration.push("0.0");
                    }
                    fileData.append(files[i].name, files[i]);
                    extn.push(files[i].name.split('.')[1]);
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;                       
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                }
            }
            else if (type == "Record Audio") {
                fileUpload = $("#SendRecordAudioToUser").get(0);
                files = fileUpload.files;
                for (var i = 0; i < files.length; i++) {
                    if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {
                        if (i == 0) {
                            files_duration = [];
                        }
                        var fileURL = URL.createObjectURL(files[i]);
                        vid.src = fileURL;
                        // wait for duration to change from NaN to the actual duration
                        vid.ondurationchange = function () {

                            files_duration.push(this.duration);
                            alert(this.duration);
                        };

                    }
                    else {
                        files_duration.push("0.0");
                    }
                    fileData.append(files[i].name, files[i]);
                    extn.push(files[i].name.split('.')[1]);
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;                        
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                }
            }
            else {
                fileUpload = $("#SendFileToUser").get(0);
                files = fileUpload.files;
                for (var i = 0; i < files.length; i++) {

                    files_duration.push("0.0");

                    fileData.append(files[i].name, files[i]);
                    extn.push(files[i].name.split('.')[1]);
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;                        
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                }
            }
            //var Propertyid = fileUpload.attributes[3].nodeValue
            // Create FormData object


            // Looping over all files and add it to FormData object

            if (FileUploadExtra != "") {
                var FilesExtra = FileUploadExtra.files;
                if (FilesExtra.length > 0) {
                    for (var i = 0; i < FilesExtra.length; i++) {
                        if (FilesExtra[i].type.indexOf("video") != -1 || FilesExtra[i].type.indexOf("audio") != -1) {
                            var fileURL = URL.createObjectURL(FilesExtra[i]);
                            vid.src = fileURL;
                            // wait for duration to change from NaN to the actual duration
                            vid.ondurationchange = function () {

                                files_duration.push(this.duration);
                                alert(this.duration);
                            };

                        }
                        else {
                            files_duration.push("0.0");
                        }
                        if (file_name == "") {
                            file_name = FilesExtra[i].name;
                            FileSize = FilesExtra[i].size;
                            ////if (files[i].type.indexOf("video") != -1) {
                            ////    get_img_fromvideo(files[i], $("#user_FeedChannelID").val());
                            ////}
                        }
                        else {
                            file_name = file_name + "," + FilesExtra[i].name;
                            FileSize = FileSize + FilesExtra[i].size;
                        }
                        fileData.append(FilesExtra[i].name, FilesExtra[i]);
                        extn.push(FilesExtra[i].name.split('.')[1]);
                    }
                }
            }
            if (FileCameraPhoto != undefined && FileCameraPhoto != "") {
                if (FileCameraPhoto.files != undefined) {
                    var FileCameraPhotoExtra = FileCameraPhoto.files;
                    if (FileCameraPhotoExtra.length > 0) {
                        for (var i = 0; i < FileCameraPhotoExtra.length; i++) {
                            for (var i = 0; i < files.length; i++) {

                                files_duration.push("0.0");

                                fileData.append(files[i].name, files[i]);
                                extn.push(files[i].name.split('.')[1]);
                                if (file_name == "") {
                                    file_name = files[i].name;
                                    FileSize = files[i].size;                                   
                                }
                                else {
                                    file_name = file_name + "," + files[i].name;
                                    FileSize = FileSize + files[i].size;
                                }
                            }
                            fileData.append(FileCameraPhotoExtra[i].name, FileCameraPhotoExtra[i]);
                            extn.push(FileCameraPhotoExtra[i].name.split('.')[1]);
                        }
                    }
                }
            }

            if (fileCamerStoryPhoto != undefined && fileCamerStoryPhoto != "") {
                if (fileCamerStoryPhoto.files != undefined) {
                    var FileCameraPhotoExtra = fileCamerStoryPhoto.files;
                    if (FileCameraPhotoExtra.length > 0) {
                        for (var i = 0; i < FileCameraPhotoExtra.length; i++) {
                            for (var i = 0; i < files.length; i++) {

                                files_duration.push("0.0");

                                fileData.append(files[i].name, files[i]);
                                extn.push(files[i].name.split('.')[1]);
                                if (file_name == "") {
                                    file_name = files[i].name;
                                    FileSize = files[i].size;                                    
                                }
                                else {
                                    file_name = file_name + "," + files[i].name;
                                    FileSize = FileSize + files[i].size;
                                }
                            }
                            fileData.append(FileCameraPhotoExtra[i].name, FileCameraPhotoExtra[i]);
                            extn.push(FileCameraPhotoExtra[i].name.split('.')[1]);
                        }
                    }
                }
            }

            if (SendImagesFromCamera != undefined && SendImagesFromCamera != "") {
                if (SendImagesFromCamera.files != undefined) {
                    var SendImagesFromCameraExtra = SendImagesFromCamera.files;
                    if (SendImagesFromCameraExtra.length > 0) {
                        for (var i = 0; i < SendImagesFromCameraExtra.length; i++) {
                            files_duration.push("0.0");

                            if (file_name == "") {
                                file_name = SendImagesFromCameraExtra[i].name;
                                FileSize = SendImagesFromCameraExtra[i].size;                                
                            }
                            else {
                                file_name = file_name + "," + SendImagesFromCameraExtra[i].name;
                                FileSize = FileSize + SendImagesFromCameraExtra[i].size;
                            }
                            fileData.append(SendImagesFromCameraExtra[i].name, SendImagesFromCameraExtra[i]);
                            extn.push(SendImagesFromCameraExtra[i].name.split('.')[1]);
                        }
                    }
                }
            }
            $(".pageloader").addClass("showloader");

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
                url: '/workplace/SendFileToFTP?FolderPath=' + FeedID + '&website_id=9',
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    url = response;
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        url = response[i].FileUrl;
                        var duration = files_duration[i];
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        //FeedObjectTypeID = extn[i];
                        if (extn[i] == "jpg" || extn[i] == "jpeg" || extn[i] == "png") {
                            FeedObjectTypeID = "31";
                        }
                        else if (extn[i] == "mp4" || extn[i] == "mkv" || extn[i] == "gif" || extn[i] == "3gp" || extn[i] == "wmv" || extn[i] == "webm" || extn[i] == "m4v") {
                            FeedObjectTypeID = "31";
                        }
                        else if (extn[i] == "xlsx" || extn[i] == "xls" || extn[i] == "doc" || extn[i] == "docx" || extn[i] == "ppt" || extn[i] == "pptx" || extn[i] == "txt" || extn[i] == "pdf") {
                            FeedObjectTypeID = "10";

                        }
                        else if (extn[i] == "mp3" || extn[i] == "m4a") {
                            FeedObjectTypeID = "13";
                        }
                        if (response[i].FeedObjectTypeID == "5" || response[i].FeedObjectTypeID == "6") {
                            FeedObjectTypeID = "31";
                        }
                        if (duration == undefined || duration == "" || duration == null) {
                            duration = "0.0";
                        }

                        crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", duration);
                        UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
                        var uploadto = $("#SendImages").attr("UploadTo");
                        if (uploadto == "StoryWithMusic" && i == 0) {
                            UploadAudioStory(FeedID, url, "0", ImageFileLength);
                        }
                        if (uploadto == "DatingAudio") {
                            var ListingId = $("#SendImages").attr("ListingId");
                            UploadAudioStory(FeedID, url, "0", ImageFileLength);
                            UpdateTheJobActivityDetails(FeedID, ListingId);
                        }
                        if (uploadto == "DatingPhoto") {
                            UpdateTheJobActivityDetails(FeedID, ListingId);
                        }
                    });

                    $(".pageloader").removeClass("showloader");
                    var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
                    var isBlocked = $("#SendMessage").attr("isBlocked");
                    var msgtype = "";
                    if (pubnubchannel == "") {
                        $("#gallerysendpick").modal("close");
                      //  crm_get_Feed_Stories("1", "1", "0", "1");
                        return false;
                    }
                    if (type == "Image") {
                        msgtype = "images";
                    }
                    else if (type == "Audio") {
                        msgtype = "Audio";

                    }
                    else if (type == "Record Audio") {
                        msgtype = "Record Audio";
                    }
                    else if (type == "File") {
                        msgtype = "Document";

                    }

                    if (CustomFriendListID != undefined) {
                        FeedChannelID = "0";

                    }
                    else {

                        SendMessage(pubnubchannel, msgtype, FeedID);

                    }
                    GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
                    $("#gallerysendpick").modal("close");                    
                }
            });
        }
        return url;

    }
    function UpdateTheJobActivityDetails(FeedID, ListingID) {
        $.ajax({
            type: "GET",
            url: "/workplace/UpdateTheJobActivityDetails",
            data: { FeedID: FeedID, ListingID: ListingID },
            async: false,
            success: function (response) {

            }
        })
    }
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
        var FormatText = "";
        var VisibilityID = "7";
        var VisibilityExceptFriendList = "";
        var VisibilitySpecificFriendList = "";
        var CustomFriendListID = "0";
        crm_Insert_Feed_Post(FeedChannelID, "0", FormatText, "31", "1", VisibilityID, "1", "1",
            "0", "", "", "", VisibilityExceptFriendList, VisibilitySpecificFriendList, "0", "Text", "0", "0", CustomFriendListID, FeedID, "0");

        if (ObjectID != "0") {
            crm_insert_feed_object(FeedID, PhotoPath, ImageFileLength, "2", "5", "0.0"
                , "1", "0", "", "", "0", "", "", ObjectID, "");
        }

        var AudioObjectID = get_sequence_FeedID(3);
        var OutPutVideopath = "/" + FeedID + "/SPIN-" + AudioObjectID + ".mp3";

        //crm_insert_feed_object(FeedID, FeedObjectFilePath, FileSize, ObjectSourceID, FeedObjectTypeID, PlayDuration
        //, FeedObjectAccessTypeID, CloudApplicationID, VideoImagePath, Folder, CommentID, VideoHLSPath, VideoMPDPath, ObjectID, AudioReference);

        crm_insert_feed_object(FeedID, OutPutVideopath, "0.0", "2", "13", duration, "1", "0", "", "", "0", "", "", AudioObjectID, "");

        if (UploadTo == "Story") {
            //crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
        }

        var BacthFileName = "SPINAUDIO.bat";
        //var ffmpeg_path = "C:\\inetpub\\wwwroot\\cdn.grapevine.work\\www\\ffmpeg\\ffmpeg-4.3.1-2020-10-01-full_build\\bin\\ffmpeg.exe";
        var ffmpeg_path = $rootScope.CDN_PATH + $rootScope.ffmpegpath;
        var BatchFileParametres = '"' + ffmpeg_path + '"' + ' ' + '"' + AudioStartPoint + '"' + ' ' + '"' + duration + '"' + ' ' + '"' + $rootScope.CDN_PATH + '\\grapevine.work\\"' + ' ' + '"' + FileName + '"' + ' ' + '"' + FeedID + '"' + ' ' + '""' + ' ' + '""' + ' ' + '"' + AudioObjectID + '"';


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


        if (UploadTo == "Story") {
            //crm_get_Feed_Stories("1", "1", "0", "1");
        }
        $("#selectaudio_duration").modal("close");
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
    $(document).on("change", "#ExtraImages", function () {
        var name = [];
        var path = [];
        resizePhotos(this).then((response) => {
            for (var i = 0; i < $("#ExtraImages").get(0).files.length; ++i) {
                name.push($("#ExtraImages").get(0).files[i].name);
                path.push(URL.createObjectURL($("#ExtraImages").get(0).files[i]));
                if (i == 0) {
                    $(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
                }
                $(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");

                $(".showon_galleryimgscreen > img:first-child").addClass("active");
                //$(".useruploadpic").attr("src", path[i]);
            }
        });
        //typeon_msgcanvasborard();
        //getimagefromcan();
    });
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

    function image_from_canvas(FeedChannelID) {


        var dataURL = $(".galleryimgscreen.active").attr("src");
        if ($("#grapevine_camera").attr("UploadTo") == "Story") {
            dataURL = $("#grapevine_camera").attr("capture_data");
        }
        var bytes = atob(dataURL.split(',')[1])
        var arr = new Uint8Array(bytes.length);
        for (var i = 0; i < bytes.length; i++) {
            arr[i] = bytes.charCodeAt(i);
        }
        //var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
        var File = new Blob([arr], { type: 'image/png' });

        //var formdata = new FormData();
        //formdata.append(fname, File);
        return File;
        //send(new Blob([arr], { type: 'image/png', FileName: fname }));
    }

    function video_from_recording(File, fname) {

        var formdata = new FormData();
        formdata.append(fname, File);
        return formdata;
    }
    function SendRecordedVideo(FileSize, file_name, fileData, FeedID, pubnubchannel) {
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
            url: '/workplace/SendFileToFTP?FolderPath=' + FeedID + '&website_id=9',
            data: fileData,
            processData: false,
            contentType: false,
            complete: function (response) {
                var url = response;
                response = JSON.parse(response.responseText);
                $.each(response, function (i) {
                    url = response[i].FileUrl;
                    //var duration = files_duration[i];
                    var ImageFileLength = response[i].ImageFileLength;
                    var FeedObjectTypeID = response[i].FeedObjectTypeID;
                    //FeedObjectTypeID = extn[i];

                    FeedObjectTypeID = "31";


                    crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", "0.0");
                    UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
                });

                $(".pageloader").removeClass("showloader");
                var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
                var isBlocked = $("#SendMessage").attr("isBlocked");
                var msgtype = "Video Recording";


                if (CustomFriendListID != undefined) {
                    FeedChannelID = "0";

                }
                else {

                    SendMessage(pubnubchannel, msgtype, FeedID);

                }
                GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
                // $("#gallerysendpick").modal("close");
            }
        });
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
    function crm_insert_feed_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, VideoType, ObjectID, AudioReference) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_objects",
            data: { WebsiteID: "9", FeedID: FeedID, FeedObjectFilePath: FeedObjectFilePath, FeedChannelID: FeedChannelID, FileSize: FileSize, ObjectSourceID: ObjectSourceID, PlayDuration: PlayDuration, VideoType: VideoType, ObjectID: ObjectID, AudioReference: AudioReference },
            async: false,
            success: function (response) {

            },
            error: function (response) {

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
    function Get_RandomNumber() {
        return Math.floor(100000 + Math.random() * 900000);
    }
    function DatingResponse(ResponseStatusID) {
      
        var ResponsebyListingID = $scope.ListingIDLogin;
        var ResponseName = $("#user_name").val();
        var ResponseEmail = $("#user_email").val();
        var ResponseMobile = $("#user_mobile").val();
        var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        var ListingID = $("#datainglikeunlike").find(".modulebox_active").attr("ListingID");
        if (ListingID == "" || ListingID == null || ListingID == undefined || ListingID == "0") {
            M.toast({ html: "Some Thing Wrong" }, 1000);
            return false;
        }
        var ResponseByResponseStatusID = ResponseStatusID;
        $.ajax({
            url: "/workplace/SaveUserResponse",
            data: { ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: ResponsebyListingID, ResponseButtonID: "23", ResponseStatusID: "0", ResponseByResponseStatusID: ResponseByResponseStatusID, Starred: "0", LabelID: "1", ResponseText: "", ResponseName: "", ResponseEmail: "", ResponseMobile: "", ResponseID: "0" },
            success: function (Response) {
                if (Response == "-1") {
                    M.toast({ html: "Exceeds today limit for SuperLikes" }, 1000);
                    return false;
                }
                else {
                if (ResponseStatusID == "15" || ResponseStatusID == "12") {
                    var obj = $scope.DatingDetailsProfile._BindJobListingValueUnit[0];
                    var SenderListingID = obj.ListingID;
                    var Title = obj.ListingTitle;
                    var RecieverListingID = ListingID;
                    var Photo = obj._BindImages[0].FeedObjectFilePath;
                    var Like = "Liked";
                    if (ResponseStatusID == "12") {
                        Like = "Liked";
                    }
                    else {
                        Like = "Super-Liked";
                    }
                    var ListingImage = $("#datainglikeunlike").find(".modulebox_active").attr("ListingImage");
                    
                    var ListingTitle = $("#datainglikeunlike").find(".modulebox_active").attr("ListingTitle")
                    //var ListingTitle = Title;
                    var Message = Title + " " + Like + " your profile. Check profile or respond now!~" + SenderListingID + "~" + RecieverListingID + "~" + Response + "~" + ResponseByResponseStatusID + "~" + ResponseByFeedChannelID + "~" + ListingTitle + "~" + ListingImage;
                    var UserFeedChannelID = ResponseByFeedChannelID;
                    var MyFeedChannelID = $("#datainglikeunlike").find(".modulebox_active").attr("ListingByFeedChannelID");
                    SendMessageNotification(UserFeedChannelID, MyFeedChannelID, Message, "Dating", "0", "0", Photo, Title);
                }
                $("#datainglikeunlike").find(".modulebox_active").remove();
                    setTimeout(function () { getactivemodule($("#datainglikeunlike")) }, 1);
                }
              
            }
        });
    }
    $scope.Test = function () {
        angular.element('#DatingDiv').scope().$apply();
        var Length = $("#datainglikeunlike").find(".modulebox_active").nextAll().length;
        Length = parseInt(Length);
        if (Length < 1) {
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            var PageNo = $("#datainglikeunlike").find(".modulebox_active").attr("PageNo");
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                GetDatingDetails(LoginFeedChannelID, $scope.ListingIDLogin, "0", PageNo, "0");
            }
        }
    }
    $(document).on("click", ".SaveStatusDating", function () {
        var ListingID = $("#datainglikeunlike").find(".modulebox_active").attr("ListingID");
        if (ListingID == "" || ListingID == null || ListingID == undefined || ListingID=="0") {
            //M.toast({ html: "Some Thing Wrong" }, 1000);
            return false;
        }
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        if (ResponseStatusID == "12") {
            modulebox_action($("#datainglikeunlike .modulebox_active"), "right");
        }
        else if (ResponseStatusID == "11") {
            modulebox_action($("#datainglikeunlike .modulebox_active"), "left");
        }
        else if (ResponseStatusID == "15") {
            modulebox_action($("#datainglikeunlike .modulebox_active"), "up");
        }
        DatingResponse(ResponseStatusID);
        var Length = $("#datainglikeunlike").find(".modulebox_active").nextAll().length;
        Length = parseInt(Length);
        if (Length < 1) {
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            var PageNo = $("#datainglikeunlike").find(".modulebox_active").attr("PageNo");
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                GetDatingDetails(LoginFeedChannelID, $scope.ListingIDLogin, "0", PageNo, "0");
            }
        }
    });
    $(document).on("click", ".MoreInfoClick", function () {
        //left -- dislike    right --like    up --superlike
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        if (ResponseStatusID == "12") {
            modulebox_action($("#datainglikeunlike"), "right");
        }
        else if (ResponseStatusID == "11") {
            modulebox_action($("#datainglikeunlike"), "left");
        }
        else if (ResponseStatusID == "15") {
            modulebox_action($("#datainglikeunlike"), "up");
        }
        var Mode = $scope.MoreInformationMode;
        if (Mode == "Liked") {
            var ResponsebyListingID = $scope.ListingIDLogin;
            var ListingID = $(this).attr("ListingID");
            var ResponseByResponseStatusID = $(this).attr("ResponseByResponseStatusID");
            var ResponseID = $scope.ResponseID;
            var ResponseByFeedChannelID = $scope.ResponseByFeedChannelID;
            UpdateResponseDatingNotification(ResponsebyListingID, ListingID, ResponseByFeedChannelID, ResponseStatusID, ResponseByResponseStatusID, ResponseID);
        }
        else if (Mode == "LikeByMe") {
            var ResponsebyListingID = $scope.ListingIDLogin;
            var ListingID = $(this).attr("ListingID");
            var ResponseByResponseStatusID = $(this).attr("ResponseStatusID");
            ResponseStatusID = $(this).attr("ResponseStatusIDOlder");
            UpdateResponseDating(ListingID, ResponsebyListingID, ResponseStatusID, ResponseByResponseStatusID);
        }
        else if (Mode == "TopPicks") {
            var ResponsebyListingID = $scope.ListingIDLogin;
            var ListingID = $(this).attr("ListingID");
            var ResponseByResponseStatusID = $(this).attr("ResponseStatusID");
            ResponseStatusID = "0";
            UpdateResponseDating(ListingID, ResponsebyListingID, ResponseStatusID, ResponseByResponseStatusID);
        }
        else if (Mode == "DatingFeed") {
            var ResponsebyListingID = $scope.ListingIDLogin;
            var ListingID = $(this).attr("ListingID");
            var ResponseByResponseStatusID = $(this).attr("ResponseByResponseStatusID");
            ResponseStatusID = $(this).attr("ResponseStatusIDOlder");
            var ResponseByFeedChannelID = $scope.ResponseByFeedChannelID;
            var user_FeedChannelID = $("#user_FeedChannelID").val();
            var ResponseID = $scope.ResponseID;
            if (ResponseByFeedChannelID == user_FeedChannelID) {
                var ResponseByResponseStatusID = $(this).attr("ResponseStatusID");
                UpdateResponseDatingNotification(ListingID, ResponsebyListingID, ResponseByFeedChannelID, ResponseStatusID, ResponseByResponseStatusID, ResponseID);
            }
            else {
                ResponseStatusID = $(this).attr("ResponseStatusID");
                UpdateResponseDatingNotification(ListingID, ResponsebyListingID, ResponseByFeedChannelID, ResponseStatusID, ResponseByResponseStatusID, ResponseID);
            }
        }
        else if (Mode == "Share") {
            var ResponsebyListingID = $("#FeedDatingResponseByListingId").attr("ListingID");
            var ListingID = $(this).attr("ListingID");
            var ResponseByResponseStatusID = ResponseStatusID;
            ResponseStatusID = "0";
            var Image = $("#FeedDatingResponseByListingIdImage").attr("src");
            var Title = $("#FeedDatingResponseByListingIdImage").html();
            UpdateResponseDating(ListingID, ResponsebyListingID, ResponseStatusID, ResponseByResponseStatusID, Title, Image,"Listing");
        }
        else if (Mode == "Notification") {
            var ListingID = $scope.ListingIDLogin;
            var ResponsebyListingID = $(this).attr("ListingID");
            var ResponseByResponseStatusID = "0";
            var ResponseByFeedChannelID = $scope.ResponseByFeedChannelID;
            var user_FeedChannelID = $("#user_FeedChannelID").val();
            var ResponseID = $scope.ResponseID;
            UpdateResponseDatingNotification(ListingID, ResponsebyListingID, ResponseByFeedChannelID, ResponseStatusID, ResponseByResponseStatusID, ResponseID);

        }
        //else {
        //    DatingResponse(ResponseStatusID);
        //}
    });
    function UpdateResponseDatingNotification(ListingID, ResponsebyListingID, ResponseByFeedChannelID, ResponseStatusID, ResponseByResponseStatusID, ResponseID) {
        var ResponseName = $("#user_name").val();
        var ResponseEmail = $("#user_email").val();
        var ResponseMobile = $("#user_mobile").val();
        //var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        var obj = $scope.DatingDetailsProfile._BindJobListingValueUnit[0];
        var Title = obj.ListingTitle;
        var Photo = obj._BindImages[0].FeedObjectFilePath;
        $.ajax({
            url: "/workplace/SaveUserResponseNotification",
            data: {
                ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: ResponsebyListingID, ResponseButtonID: "23",
                ResponseStatusID: ResponseStatusID, ResponseByResponseStatusID: ResponseByResponseStatusID, Starred: "0", LabelID: "1", ResponseText: "",
                ResponseName: ResponseName, ResponseEmail: ResponseEmail, ResponseMobile: ResponseMobile, Title: Title, Photo: Photo, ResponseID: ResponseID
            },
            success: function (Response) {
                if (Response == "-1") {
                    M.toast({ html: "You have exhausted Super Likes for the Day" }, 1000);
                    return false;
                }
            }
        });
    }

    $(document).on("click", ".datingFeedprofileselection", function () {
        var ListingTitle = $(this).attr("ListingTitle");
        var ListingID = $(this).attr("ListingID");
        var Image = $(this).find(".DatingFeedSelectedImage").attr("src");
        $("#FeedDatingResponseByListingId").html(ListingTitle);
        $("#FeedDatingResponseByListingId").attr("ListingID", ListingID);
        $("#FeedDatingResponseByListingIdImage").attr("src", Image);

    });
    $(document).on("click", ".SendValue", function () {
        var ListingID = $(this).attr("ListingID");
        var ResponseID = $(this).attr("ResponseID");
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ResponseByResponseStatusID = $(this).attr("ResponseByResponseStatusID");
        var ResponseByFeedChannelID = $(this).attr("ResponseByFeedChannelID");

        $(".UnmatchDating").attr("ListingID", ListingID);
        $(".UnmatchDating").attr("ResponseID", ResponseID);
        $(".UnmatchDating").attr("ResponseStatusID", ResponseStatusID);
        $(".UnmatchDating").attr("ResponseByResponseStatusID", ResponseByResponseStatusID);
        $(".UnmatchDating").attr("ResponseByFeedChannelID", ResponseByFeedChannelID);
    });
    $(document).on("click", ".UnmatchDating", function () {
        var ListingID = $(this).attr("ListingID");
        var ResponseID = $(this).attr("ResponseID");
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ResponseByResponseStatusID = $(this).attr("ResponseByResponseStatusID");
        var ResponseByFeedChannelID = $(this).attr("ResponseByFeedChannelID");

        var ResponsebyListingID = $scope.ListingIDLogin;
        var user_FeedChannelID = $("#user_FeedChannelID").val();
        var ResponseID = $scope.ResponseID;
        if (ResponseByFeedChannelID == user_FeedChannelID) {
            var ResponseByResponseStatusID = "11";
            UpdateResponseDatingNotification(ListingID, ResponsebyListingID, ResponseByFeedChannelID, ResponseStatusID, ResponseByResponseStatusID, ResponseID);
        }
        else {
            ResponseStatusID = "11";
            UpdateResponseDatingNotification(ListingID, ResponsebyListingID, ResponseByFeedChannelID, ResponseStatusID, ResponseByResponseStatusID, ResponseID);
        }
    });
    function UpdateResponseDating(ListingID, ResponsebyListingID, ResponseStatusID, ResponseByResponseStatusID, TitleFeed, ImageFeed, Mode) {
        var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            url: "/workplace/SaveUserResponse",
            data: {
                ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: ResponsebyListingID, ResponseButtonID: "23",
                ResponseStatusID: ResponseStatusID, ResponseByResponseStatusID: ResponseByResponseStatusID, Starred: "0", LabelID: "1", ResponseText: "",
                ResponseName: "", ResponseEmail: "", ResponseMobile: "", ResponseID: "0"
            },
            success: function (Response) {
                if (Response == "-1") {
                    M.toast({ html: "Exceeds today limit for SuperLikes" }, 1000);
                    return false;
                }
                else {
                    if (ResponseStatusID != "11" && ResponseByResponseStatusID != "11") {
                        var obj = $scope.DatingDetailsProfile._BindJobListingValueUnit[0];
                        //var SenderListingID = obj.ListingID;
                        var SenderListingID = ResponsebyListingID;
                        var Title = obj.ListingTitle;
                        var RecieverListingID = ListingID;
                        var Photo = obj._BindImages[0].FeedObjectFilePath;
                        var Like = "Liked";
                        if (ResponseStatusID == "12" || ResponseByResponseStatusID == "12") {
                            Like = "Liked";
                        }
                        else {
                            Like = "Super-Liked";
                        }
                        if (Mode == "Listing") {
                            Title = TitleFeed;
                            Photo = ImageFeed;
                        }
                        var ListingImage = "";
                        if ($scope.SingleMoreInformation._BindImages.length > 0) {
                            ListingImage = $scope.SingleMoreInformation._BindImages[0].FeedObjectFilePath;
                        }
                        var ListingTitle = $scope.SingleMoreInformation.ListingTitle;
                        var Message = Title + " " + Like + " your profile. Check profile or respond now!~" + SenderListingID + "~" + RecieverListingID + "~" + Response + "~" + ResponseByResponseStatusID + "~" + ResponseByFeedChannelID + "~" + ListingTitle + "~" + ListingImage;
                        var UserFeedChannelID = ResponseByFeedChannelID;
                        var MyFeedChannelID = $scope.SingleMoreInformation.ListingByFeedChannelID;
                        SendMessageNotification(UserFeedChannelID, MyFeedChannelID, Message, "Dating", "0", "0", Photo, Title);
                    }
                }
            }
        });
    }
    $scope.DatingResponseSliderLeft = function () {
        angular.element('#DatingDiv').scope().$apply();
        DatingResponse("11")
    }
    $scope.DatingResponseSliderRight = function () {
        angular.element('#DatingDiv').scope().$apply();
        DatingResponse("12");
    }
    $scope.DatingResponseSliderUp = function () {
        angular.element('#DatingDiv').scope().$apply();
        DatingResponse("15");
    }
   
    //matrimonial
    $(document).on("change", ".religion_option", function () {
        var value = $(this).attr("value");
        BindMatrimonialDetails("Get Castes", ContactID, value, "0", "0", "0");
    });
    $(document).on("change", ".caste_option", function () {
        var value = $(this).attr("value");
        var ReligionID = $(".religion_option:checked").attr("value");
        BindMatrimonialDetails("Get SubCastes", ContactID, ReligionID, value, "0", "0");
    });
    $(document).on("click", ".BindContactReligion", function () {
        var ContactID = $("#customer_applicant").val();
        BindMatrimonialDetails("Get Religions", ContactID, "0", "0", "0", "0");
        //BindMatrimonialDetails("Get DietType", ContactID, "0", "0", "0", "0");
        //BindMatrimonialDetails("Get EmploymentClass", ContactID, "0", "0", "0", "0");
        //BindMatrimonialDetails("Get MaritalStatus", ContactID, "0", "0", "0", "0");
        
        show_country();
    });
    function BindMatrimonialDetails(ActionType, ContactID, ReligionID, CasteID, SubCasteID, DietID) {
        $http.get("/workplace/BindMatrimonialDetails?ActionType=" + ActionType + "&ContactID=" + ContactID + "&ReligionID=" + ReligionID + "&CasteID=" + CasteID + "&SubCasteID=" + SubCasteID + "&DietID=" + DietID).then(function mySuccess(response) {

            if (ActionType == "Get") {
                $scope.ContactReligion_Detail = response.data;
                if ($scope.ContactReligion_Detail._Contact_Detail.length > 0) {
                    var ReligionID = $scope.ContactReligion_Detail._Contact_Detail[0].ReligionID;
                    var CasteID = $scope.ContactReligion_Detail._Contact_Detail[0].CasteID;
                    var SubCasteID = $scope.ContactReligion_Detail._Contact_Detail[0].SubCasteID;
                    var DietID = $scope.ContactReligion_Detail._Contact_Detail[0].DietID;
                    if (ReligionID != null) {
                        $(".religion_option[value='" + ReligionID + "']").prop("checked", true);
                    }
                    if (CasteID != null) {
                        $(".caste_option[value='" + CasteID + "']").prop("checked", true);
                    }
                    if (SubCasteID != null) {
                        $(".subcaste_option[value='" + SubCasteID + "']").prop("checked", true);
                    }
                    if (DietID != null) {
                        $(".diettype_option[value='" + DietID + "']").prop("checked", true);
                    }
                    var ReligionDescription = $scope.ContactReligion_Detail._Contact_Detail[0].ReligionDescription;
                    $(".select_religion_option").html(ReligionDescription);
                    var CastDescription = $scope.ContactReligion_Detail._Contact_Detail[0].CastDescription;
                    $(".select_caste_option").html(CastDescription);
                    var SubCasteDescription = $scope.ContactReligion_Detail._Contact_Detail[0].SubCasteDescription;
                    $(".select_subcaste_option").html(SubCasteDescription);
                    var DietType = $scope.ContactReligion_Detail._Contact_Detail[0].DietType;
                    $(".select_diettype_option").html(DietType);
                }
            }
            else if (ActionType == "Get Religions") {
                $scope.Religions = response.data._Religion;
                BindMatrimonialDetails("Get Castes", ContactID, $scope.Religions[0].ReligionID, "0", "0", "0");
            }
            else if (ActionType == "Get Castes") {
                $scope.Castes = response.data._CastInReligions;
                BindMatrimonialDetails("Get SubCastes", ContactID, $scope.Religions[0].ReligionID, $scope.Castes[0].CastID, "0", "0");
            }
            else if (ActionType == "Get SubCastes") {
                $scope.SubCastes = response.data._SubCasteReligion;
                BindMatrimonialDetails("Get", ContactID, "0", "0", "0", "0");
            }
            else if (ActionType == "Get DietType") {
                $scope.DietType = response.data._DietTypes;
                var LookingforDiet = $scope.DatingDetailsProfile._Dating[0].LookingforDiet;
                if (LookingforDiet != '' && LookingforDiet != null) {
                    var Loop = [];
                    Loop = LookingforDiet.split(",");
                    $.each(Loop, function (i) {
                        $(".LookingForDiet[value='" + Loop[i]+"']").prop("checked", true);
                    });
                }
            }
            else if (ActionType == "Get EmploymentClass") {
                $scope.Employment = response.data._Employment;
                var EmploymentClassID = $scope.DatingDetailsProfile._BindJobListingValueUnit[0]._UserEditPagedetails.EmploymentClassID;
                if (EmploymentClassID != '0') {
                    $(".employmenttype_option[value='" + EmploymentClassID + "']").prop("checked", true);
                }
                var EmploymentClass = $scope.DatingDetailsProfile._BindJobListingValueUnit[0]._UserEditPagedetails.EmploymentClass;
                $(".select_employmenttype_option").html(EmploymentClass);
                var LookingforEmploymentType = $scope.DatingDetailsProfile._Dating[0].LookingforEmploymentType;
                if (LookingforEmploymentType != '' && LookingforEmploymentType != null) {
                    var Loop = [];
                    Loop = LookingforEmploymentType.split(",");
                    $.each(Loop, function (i) {
                        $(".LookingForEmploymentType[value='" + Loop[i] + "']").prop("checked", true);
                    });
                }
                var MotherIs = $scope.DatingDetailsProfile._Dating[0].MotherIs;
                if (MotherIs != null) {
                    $(".FamilyDetails_Motheris[value='" + MotherIs + "']").prop("checked", true);
                    //crinputOnset($([name="DatingFamilyDetails_motheris_option"]));
                }
                var FatherIs = $scope.DatingDetailsProfile._Dating[0].FatherIs;
                if (FatherIs != null) {
                    $(".FamilyDetails_Fatheris[value='" + FatherIs + "']").prop("checked", true);
                    //crinputOnset($([name = "DatingFamilyDetails_fatheris_option"]));
                }
            }
            else if (ActionType == "Get MaritalStatus") {
                $scope.MaritalStatus = response.data._MaritalStatus;
                var maritial_status = $scope.DatingDetailsProfile._BindJobListingValueUnit[0]._UserEditPagedetails.maritial_status;
                if (maritial_status != '0') {
                    $(".maritalstatus_option[value='" + maritial_status + "']").prop("checked", true);
                }
                var maritial_statusText = $scope.DatingDetailsProfile._BindJobListingValueUnit[0]._UserEditPagedetails.maritial_statusText;
                $(".select_maritalstatus_option").html(maritial_statusText);

                var LookingforMaritalStatus = $scope.DatingDetailsProfile._Dating[0].LookingforMaritalStatus;
                if (LookingforMaritalStatus != '' && LookingforMaritalStatus != null) {
                    var Loop = [];
                    Loop = LookingforMaritalStatus.split(",");
                    $.each(Loop,function (i) {
                        $(".LookingForMaritalStatus[value='" + Loop[i] + "']").prop("checked", true);
                    });
                }
            }
            else if (ActionType == "Insert") { }
        });
    }
    $(document).on("keyup", ".SearchLocation_search", function () {
        var SearchString = $(this).val();
        if (SearchString.length >= 3) {
            $http.get("/workplace/ode_get_location_search?SearchString=" + SearchString).then(function mySuccess(response) {
                $scope.location_search = response.data;
            });
        }

    });
    $(document).on("click", ".SetDatingMatrimonialLocation", function () {
        var PlaceName = $(this).attr("PlaceName");
        var LocalityID = $(this).attr("LocalityID");
        $(".ValueDatingMatrimonialLocation").html(PlaceName);
        $(".SearchLocation_search").html(PlaceName);
        $(".ValueDatingMatrimonialLocation").attr("LocalityID", LocalityID);
    });
    //emd matrimonial
    function show_country() {
        $http.get("/workplace/show_country").then(function mySuccess(response) {
            $scope.Countries = response.data;
        });
    }
    $(document).on("click", ".LookingforPreferredCities", function () {
        var value = $(this).attr("value");
        var Text = $(this).attr("Text");
        var Storevalue = $(".lookingforpreferredcitiesText").attr("CitiesID");
        var StoreText = $(".lookingforpreferredcitiesText").html();
        if (Storevalue == undefined || Storevalue == "") {
            $(".lookingforpreferredcitiesText").attr("CitiesID", value);
            $(".lookingforpreferredcitiesText").html(Text);
        }
        else {
            value = Storevalue + "," + $(this).attr("value");
            $(".lookingforpreferredcitiesText").attr("CitiesID", value);
            $(".lookingforpreferredcitiesText").html(StoreText+"," + Text);
        }
    });
    $(document).on("keyup", "#LookingForPreferredCity", function () {
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            var country_id = $(".LookingforPreferredCountry:checked").attr("value");
            getDistrictCountry(SearchString, country_id);
        }
    });
    function getDistrictCountry(SearchString, country_id) {
        $http.get("/workplace/getDistrictCountry?SearchString=" + SearchString + "&country_id=" + country_id).then(function mySuccess(response) {
            $scope.DistrictCountry = response.data;
        });
    }
    $(document).on("click", ".Update_ContactInfo", function () {
        var Height = $("#ContactInfoHeight").val();
        var Weight = $("#ContactInfoWeight").val();
        var AnnualIncomeCurrency = "INR";
        var AnnualIncome = $("#ContactInfoAnnualIncome").val();
        var MaritalStatusID = $(".maritalstatus_option:checked").attr("value");
        var EmploymentClassiD = $(".employmenttype_option:checked").attr("value");

        Update_ContactInformation(Height, Weight, AnnualIncomeCurrency, AnnualIncome, MaritalStatusID, EmploymentClassiD);
        var ContactID = $("#customer_applicant").val();
        var ReligionID = $(".religion_option:checked").attr("value");
        var CasteID = $(".caste_option:checked").attr("value");
        var SubCasteID = $(".subcaste_option:checked").attr("value");
        var DietID = $(".diettype_option:checked").attr("value");

        BindMatrimonialDetails("Insert", ContactID, ReligionID, CasteID, SubCasteID, DietID);
    });
    function Update_ContactInformation(Height, Weight, AnnualIncomeCurrency, AnnualIncome, MaritalStatusID, EmploymentClassiD) {
        $http.get("/workplace/Update_ContactInformation?Height=" + Height + "&Weight=" + Weight + "&AnnualIncomeCurrency=" + AnnualIncomeCurrency + "&AnnualIncome=" + AnnualIncome + "&MaritalStatusID=" + MaritalStatusID + "&EmploymentClassiD=" + EmploymentClassiD).then(function mySuccess(response) {
        });
    }
    function OpenDatingNotification(ListingID) {
        $http.get("/workplace/GetDatingProfileData?ListingByFeedChannelID=0&ListingCategoryID=9&ListingID=" + ListingID).then(function mySuccess(response) {
            $scope.SingleMoreInformation = response.data._BindJobListingValueUnit[0];
            GetDatingUserdetails($scope.SingleMoreInformation.ListingByFeedChannelID, $scope.SingleMoreInformation.ListingContractType);
            if ($scope.SingleMoreInformation.ListingContractType == 'Marriage') {
                IncomeDetails();
            }
            //$scope.MoreInformationMode = "Share";
            $("#datematch_singleprofileinfo").modal("open");
        });
    }
    function GetTodayDate() {
        var tdate = new Date();
        var dd = tdate.getDate(); //yields day
        var MM = tdate.getMonth() + 1; //yields month
        var yyyy = tdate.getFullYear(); //yields year

        if (parseInt(dd) < 10) {
            dd = "0" + dd;
        }
        if (parseInt(MM) < 10) {
            MM = "0" + MM;
        }
        var currentDate = yyyy + "-" + (MM) + "-" + dd;

        return currentDate;
    }
    function GetTodayDateTime() {
        var tdate = new Date();
        var dd = tdate.getDate(); //yields day
        var MM = tdate.getMonth() + 1; //yields month
        var yyyy = tdate.getFullYear(); //yields year
        var Hours = tdate.getHours(); //yields year
        var Min = tdate.getMinutes(); //yields year
        var Sec = tdate.getSeconds(); //yields year
        if (parseInt(dd) < 10) {
            dd = "0" + dd;
        }
        if (parseInt(MM) < 10) {
            MM = "0" + MM;
        }
        Min = parseInt(Min) - 1;
        var currentDate = yyyy + "-" + (MM) + "-" + dd + " " + Hours + ":" + Min + ":" + Sec;

        return currentDate;
    }
   
    $(document).on("click", ".gotofeedsgroup", function (e) {

        $(".filterChatParticipant").val("");
        $scope.searchChatParticipants = "";
        $scope.SearchFeedChannels = "";
        var FeedChannelID = $(this).attr("FeedChannelID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        var Profile = $(this).attr("Profile");
        var checkin = $(this).attr("checkin");
        var full_name = $(this).attr("full_name");
        var type = $(this).attr("type");
        var Applicant_ID = $("#customer_applicant").val();

        var ParticipatTypeID = $(".GetAllGroups.selected").attr("participanttypeid");
        var buttonname = $(".GetAllGroups.selected").attr("buttonname");
        var MessageType = $(this).attr("MessageType");
        if (MessageType == "SinglePage" || MessageType == "Messages") {
            buttonname = "Messages";
        }
        var ObjectTypeID = $(".GetAllGroups.selected").attr("ObjectTypeID");
        var FeedTypeID = $(".GetAllGroups.selected").attr("FeedTypeID");
        if (ParticipatTypeID == undefined || ParticipatTypeID == "0") {
            ParticipatTypeID = $(this).attr("participanttypeid");
        }
        if (ObjectTypeID == undefined || ObjectTypeID == "" || ObjectTypeID == null) {
            ObjectTypeID = "0";
        }
        if (FeedTypeID == undefined || FeedTypeID == "" || FeedTypeID == null) {
            FeedTypeID = "0";
        }
        if (buttonname == "Activities" || buttonname == "Media" || buttonname == "Lists") {
            var ButtonID = $(".MediaChild[Parent='" + buttonname + "']").attr("value");
            FeedTypeID = $(".MediaChild[Parent='" + buttonname + "'][value='" + ButtonID + "']").attr("FeedTypeID");
            ObjectTypeID = $(".MediaChild[Parent='" + buttonname + "'][value='" + ButtonID + "']").attr("ObjectTypeID");
            ParticipatTypeID = $(".MediaChild[Parent='" + buttonname + "'][value='" + ButtonID + "']").attr("ParticipantTypeID");
        }
        if (type == "videocallbutton" || type == "Feed") {
            buttonname = "Messages";
        }
        var inputlength = $(".SearchID").length;
        var SearchID = $(".SearchID")[inputlength - 1];

        SearchID = $(SearchID).val();
        crm_feed_remove_searchResults(SearchID);
        var ParticipantTypeID = urlParam("ParticipantTypeID");
        var pagetype = "Profile";

        var SinglePage = "";
        if ($(this).hasClass("SinglePage")) {
            SinglePage = "SinglePage";
        }
        if (FeedChannelID != "0" && FeedChannelID != undefined) {
            pagetype = "User";
        }
        else {
            FeedChannelID = "0";
        }
        if (Profile == "Profile") {
            $('#gravine_browser').modal("open");

            $("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + $("#user_FeedChannelID").val() + "&friendname=" + full_name + "&Page=" + pagetype + "&ContactID=" + Applicant_ID + "&backpage=" + window.location.href.replace("?ParticipantTypeID=" + ParticipantTypeID, "").replace(/&/g, "!") + "&ParticipantTypeID=" + ParticipatTypeID);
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

                    $('#gravine_browser').modal("close");
                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");

                })
                $(discardpostingpostfromback).click(function () {
                    if (!$(Post_Feed).hasClass("enable-valid-enable")) {
                        $('#gravine_browser').modal("close");
                        $("body").css("overflow", "scroll");
                        $("#gravine_browser_iframe").html("");
                        $(".pageloader").removeClass("showloader");
                    }
                })
                $(backtohomefromiframe).click(function () {
                    var SavePost = $(backtohomefromiframe).attr("SavePost");
                    if (SavePost == undefined) {
                        $('#gravine_browser').modal("close");
                        $("body").css("overflow", "scroll");
                        $("#gravine_browser_iframe").html("");
                        $(".pageloader").removeClass("showloader");
                    }
                });
                $(Post_Feed).click(function () {
                    $(".pageloader").addClass("showloader");
                    setTimeout(function () {
                        $('#gravine_browser').modal("close");
                        $("body").css("overflow", "scroll");

                        $("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");
                        GetAllFeedsSearch("", "");
                        $(".pageloader").removeClass("showloader");

                    }, 5000);

                });
            };
        }
        if (checkin == "checkin") {

            window.location.href = "/workplace/Post_Feed?FeedChannelID=" + $("#user_FeedChannelID").val() + "&Page=" + pagetype + "&type=checkin&ContactID=" + Applicant_ID + "&backpage=" + window.location.href.replace("?ParticipantTypeID=" + ParticipantTypeID, "").replace(/&/g, "!") + "&ParticipantTypeID=" + ParticipatTypeID;
        }
        else if (buttonname == "Messages") {
            $(".pageloader").removeClass("showloader");

            var FeedChannelLogo = $(this).attr("FeedChannelLogo");
            var FeedChannelGroupID = $(this).attr("FeedChannelGroupID");
            var FeedChannelID = $(this).attr("FeedChannelID");
            FeedChannelTitle = $(this).attr("FeedChannelTitle");
            var participanttypeid = $(this).attr("participanttypeid");
            var FeedChannelBanner = $(this).attr("FeedChannelBanner");
            var User_FeedChannelID = $("#user_FeedChannelID").val();
            var isBlocked = $(this).attr("isBlocked");

            if (participanttypeid == "9" || participanttypeid == "7" || participanttypeid == "15") {

                $("#SingleHeader").addClass("d-none");
                $("#SingleHeader").addClass("hide");
                $("#GroupHeader").removeClass("d-none");
                $("#GroupHeader").removeClass("hide");
                $(".SendContactToUser").removeClass("d-none");
                $(".SendContactToUser").removeClass("hide");
                $("#BroadcastHeader").addClass("d-none");
                $("#BroadcastHeader").addClass("hide");
                $("#PageHeader").addClass("d-none");
                $("#PageHeader").addClass("hide");
                $http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + FeedChannelID + "&PageNo=1&PageSize=50").then(function mySuccess(response) {

                    $scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);

                    $scope.GroupAdminMembers = $scope.GroupRecord.table[0];
                    $scope.GroupAdminMembers._GroupAdminMembers = $scope.GroupRecord.table1;

                    $scope.GroupAdminMembers._GroupMembers = $scope.GroupRecord.table2;
                    if (($scope.GroupAdminMembers.onlyadmincanpost == 1 && $scope.GroupAdminMembers.loginadminrole == "1") || ($scope.GroupAdminMembers.onlyadmincanpost == 0)) {
                        $(".msgchatcontentbox").removeClass("d-none");
                    }
                    else {
                        $(".msgchatcontentbox").addClass("d-none");
                    }
                    $("#GroupDescription").val($scope.GroupAdminMembers.description);
                    $("#CustomListName").val($scope.GroupAdminMembers.title);
                    $(".UpdateGroupDescription").attr("participanttypeid", participanttypeid);
                    $(".UpdateGroupDescription").attr("FeedChannelGroupID", FeedChannelGroupID);
                    $(".UpdateGroupDescription").attr("TypeID", $scope.GroupAdminMembers.typeid);
                    $(".UpdateCustomListName").attr("participanttypeid", participanttypeid);
                    $(".UpdateCustomListName").attr("FeedChannelGroupID", FeedChannelGroupID);
                    $(".UpdateCustomListName").attr("TypeID", $scope.GroupAdminMembers.typeid);
                    var MembersName = "";
                    $("#GroupMembers").html("");
                    var j = 0;
                    $.each($scope.GroupAdminMembers._GroupAdminMembers, function (i) {
                        if ($scope.GroupAdminMembers._GroupAdminMembers[i].active == "1") {
                            if (MembersName == "") {
                                j = 1;
                                MembersName = $scope.GroupAdminMembers._GroupAdminMembers[i].full_name.split(" ")[0];
                            }
                            else {
                                if (j <= 2) {
                                    j = j + 1;
                                    MembersName = MembersName + ", " + $scope.GroupAdminMembers._GroupAdminMembers[i].full_name.split(" ")[0];
                                }
                                else {
                                    return;
                                }

                            }
                        }

                    });
                    $("#GroupMembers").html(MembersName + "...");
                });

                SearchFriendsPartial("", "0", "0", "1", "50");
            }
            else {
                $(".msgchatcontentbox").removeClass("d-none");
                $("#SingleHeader").removeClass("d-none");
                $("#SingleHeader").removeClass("hide");
                $("#GroupHeader").addClass("d-none");
                $("#GroupHeader").addClass("hide");
                $(".SendContactToUser").removeClass("d-none");
                $(".SendContactToUser").removeClass("hide");
                $("#BroadcastHeader").addClass("d-none");
                $("#BroadcastHeader").addClass("hide");
                $("#PageHeader").addClass("d-none");
                $("#PageHeader").addClass("hide");
                $http.get("/workplace/GetUserInfo?ContactID=" + FeedChannelGroupID).then(function mySuccess(response) {
                    $scope.GetUserDetails = response.data;
                });
                crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);
                $(".ShareChatProfile").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/User_Profile?FeedChannelID=" + FeedChannelID + "#Intent;scheme=https;");
                if (isBlocked == "0") {
                    var html = $(".BlockHtmlPopUp").html();
                    html = html.replace("Unblock", "Block");
                    $(".BlockHtmlPopUp").html(html);
                    $($(".BlockChatUserForMessage")[0]).attr("block", "Block");
                    $($(".BlockChatUserForMessage")[0]).html("Block");
                    $(".BlockChatUserForMessage[block='Report_Block']").removeClass("hide");
                }
                else {
                    var html = $(".BlockHtmlPopUp").html();
                    html = html.replace("Block", "Unblock");
                    $(".BlockHtmlPopUp").html(html);
                    $($(".BlockChatUserForMessage")[0]).attr("block", "Unblock");
                    $($(".BlockChatUserForMessage")[0]).html("Unblock");
                    $(".BlockChatUserForMessage[block='Report_Block']").addClass("hide");
                }
            }


            GetChatBackground(User_FeedChannelID);
            GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
            $(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
            $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
            $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
            $(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
            $(".MessageBoxUserProfileName").html(FeedChannelTitle);
            $("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
            $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
            $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
            $("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
            $("#SendMessage").attr("participanttypeid", participanttypeid);
            $("#SendMessage").removeAttr("sendToCustomListID");
            $("#SendMessage").attr("isBlocked", isBlocked);
            var MuteNotificationStatus = MuteNotification(User_FeedChannelID, "4", FeedChannelID, "0", "0");
            if (MuteNotificationStatus.FeedChannelNotificationScopeID == "5") {
                $(".MuteNotificationInfo").prop("checked", true);

            }
            else {
                $(".MuteNotificationInfo").prop("checked", false);

            }
            var pubnubchannel = "";
            if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
            }
            else {
                pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
            }
            if (participanttypeid == "9" || participanttypeid == "7") {
                pubnubchannel = FeedChannelID;
            }

            ChatMessageChannel = pubnubchannel;
            pubnub_FeedChannelID = pubnubchannel;
            $("#typingstatus").addClass("d-none");
            $(".PostFloat_Participant").hide();
            pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
            var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID + "#Intent;scheme=https";
            $(".SendContactToUser").attr("href", href);
            if (!$(this).hasClass("user_info")) {
                GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
                $("#teammessages").modal("open");
            }
            else {
                if (participanttypeid == "1") {
                    $("#userchat_userinfo").modal("open");
                }
                else if (participanttypeid == "9" || participanttypeid == "7") {
                    $("#groupchat_groupinfo").modal("open");
                }
                else if (participanttypeid == "15") {
                    $("#pagechat_pageinfo").modal("open");
                }
            }

            var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
            if (isBlocked == 0) {
                getOnlineStatus(pubnubchannel, FeedChannelID);
            }
        }
        else if (ParticipatTypeID == "9") {

            $('#gravine_browser').modal("open");
            $(".gravine_browser .load_address").text(FeedChannelTitle);
            $("iframe[name=gravine_browser]").attr("src", "/workplace/Feeds_Groups?FeedChannelID=" + FeedChannelID + "&ObjectTypeID=" + ObjectTypeID + "&ParticipantTypeID=" + ParticipatTypeID + "&FeedTypeID=" + FeedTypeID + "&SinglePage=" + SinglePage + "&backpage=" + window.location.href.replace("?ParticipantTypeID=" + ParticipatTypeID, "").replace(/&/g, "!"));
            $("body").css("overflow", "hidden");
            $(".pageloader").removeClass("showloader");
            document.getElementById('gravine_browser_iframe').onload = function () {
                $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");
                $(backtohomefromiframe).click(function () {
                    $('#gravine_browser').modal("close");
                    $("#gravine_browser_iframe").html("");
                    $("body").css("overflow", "scroll");
                    $(".pageloader").removeClass("showloader");

                    $("iframe[name=gravine_browser]").attr("src", "");
                })
            };

        }
        else if (ParticipatTypeID == "7") {
            $("#gravine_browser").modal("open");
            $(".gravine_browser .load_address").text(FeedChannelTitle);
            $("iframe[name=gravine_browser]").attr("src", "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&ObjectTypeID=" + ObjectTypeID + "&ParticipantTypeID=" + ParticipatTypeID + "&FeedTypeID=" + FeedTypeID + "&SinglePage=" + SinglePage + "&backpage=" + window.location.href.replace("?ParticipantTypeID=" + ParticipatTypeID, "").replace(/&/g, "!"));
            $("body").css("overflow", "hidden");
            $(".pageloader").removeClass("showloader");
            document.getElementById('gravine_browser_iframe').onload = function () {
                $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");


                $(backtohomefromiframe).click(function () {
                    $("#gravine_browser").modal("close");
                    $("#gravine_browser_iframe").html("");
                    $("body").css("overflow", "scroll");
                    $(".pageloader").removeClass("showloader");
                    $("iframe[name=gravine_browser]").attr("src", "");

                })
            };

        }
        else if (ParticipatTypeID == "15") {

            OpenSinglePageUser(FeedChannelID);
        }
        var ParticipantDescription = $(this).attr("ParticipantDescription");
        if (ParticipantDescription == "People") {
            var feedchannelgroupid = $(this).attr("feedchannelgroupid");
            if (buttonname == "Activities" || buttonname == "Media" || buttonname == "Lists") {

            }
            else {
                if (ObjectTypeID == undefined) {
                    ObjectTypeID = "0";
                }
                if (FeedTypeID == undefined) {
                    FeedTypeID = "0";
                }
                $('#gravine_browser').modal("open");
                $("iframe[name=gravine_browser]").attr("src", "/workplace/User_Profile?Contact_ID=" + feedchannelgroupid + "&FeedChannelID=" + FeedChannelID + "&ObjectTypeID=" + ObjectTypeID + "&FeedTypeID=" + FeedTypeID + "&ParticipantTypeID=" + ParticipatTypeID + "&backpage=" + window.location.href.replace(/&/g, "!"));
                $("body").css("overflow", "hidden");
                $(".pageloader").removeClass("showloader");
                document.getElementById('gravine_browser_iframe').onload = function () {
                    $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
                    var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");
                    $(backtohomefromiframe).click(function () {
                        $('#gravine_browser').modal("close");
                        $("#gravine_browser_iframe").html("");
                        $("body").css("overflow", "scroll");
                        $(".pageloader").removeClass("showloader");
                        $("iframe[name=gravine_browser]").attr("src", "");
                    })
                };
            }
        }
        e.stopImmediatePropagation();
    });
    function crm_feed_remove_searchResults(SearchID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_remove_searchResults",
            data: { SearchID: SearchID },
            async: false,
            success: function (response) {

            }
        });
    }
    // Ads
    $(document).on("click", "#news_ads_text", function (e) {
        var FeedID = $(this).attr("FeedID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Insert_Feed_Likes",
            data: { FeedID: FeedID, CommentID: "0", FeedLikeTypeID: "1", ObjectID: "0" },
            async: false,
            success: function (response) {
                M.toast({ html: "Thank you for showing interest" }, 1000);

            }
        });
    });
    function AdsVehicle() {
        $("#news_ads_img").attr("src", "");
        $("#news_ads_text").html("");
        $("#news_ads_text").attr("FeedID", "0");
        crm_get_Feed_ad(0);
        setTimeout(function img() {
            if ($("#news_ads_img").attr("src") != "") {
                basicModal($("#ads-type_img"));
                $("#ads-type_img").modal("open");
            }
            else {
                setTimeout(img, 1000);
            }
        }, 1000)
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

    // Ads end

    $(document).on("click", ".AddtoPlaylist", function (e) {
        var FeedChannelID = "0";
        var FeedID = $("#datainglikeunlike").find(".modulebox_active").attr("FeedID");
        var AlbumTypeID = "25";
        crm_get_feed_album_types(AlbumTypeID);
        $("#selected_item_move").modal("open");
        $("#selected_item_move").attr("SaveItem", "Add");
        $("#saveditem_recnet_more_option").attr("FeedID", FeedID);
        GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".CreateCollectionSaved", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var CreateMode = $(this).attr("CreateMode");
        if (CreateMode == "Home") {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var AlbumName = $("#CollectionSavedName").val();
        var AlbumTypeID = "25";
        var AlbumVisibilityID = $(".Collection:checked").attr("value");
        var CustomFriendListID = "";
        var ContributorFeedChannelID = "";
        if (AlbumVisibilityID == "11") {
            $(".ContributorsFriendsSaved:checked").each(function () {

                if (ContributorFeedChannelID == "") {
                    ContributorFeedChannelID = $(this).attr("FriendFeedChannelID");
                }
                else {
                    ContributorFeedChannelID = ContributorFeedChannelID + "," + $(this).attr("FriendFeedChannelID");
                }
            });
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_New_Album",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: "", AlbumObjectTypeID: "0", AlbumVisibilityID: AlbumVisibilityID, CustomFriendListID: CustomFriendListID, VisibilityExceptFriendList: "", VisibilitySpecificFriendList: "", AlbumTypeID: AlbumTypeID },
            async: false,
            success: function (response) {
                if (ContributorFeedChannelID != "") {
                    AddContributors(FeedChannelID, ContributorFeedChannelID, AlbumVisibilityID, response);
                }

                if (AlbumID == "0") {
                    if (CreateMode == "Page") {
                        FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                    }
                    else {
                        FeedChannelID = "0";
                    }
                    GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID);
                }
                else {
                    GetAllAlbums(AlbumID, "0", "4", "", "0", AlbumTypeID);
                }
                $("#collection_create_new").modal("close");
            }
        });
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SavePostOnCollection", function (e) {
        var PageName = $(this).attr("PageName");
        var AlbumID = $(this).attr("AlbumID");
        var PrevAlbumID = $(this).attr("PrevAlbumID");
        var EventFeedChannelID = $(this).attr("FeedChannelID");
        var ActivityID = $(this).attr("ActivityID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedID = "";
        var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
        if (CreateMode == "Page") {
            FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        }
        FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
        var Mode = $("#selected_item_move").attr("SaveItem");
        if (Mode == "Move") {
            if (PageName == "EventSinglePage") {
                InsertFeedInCollection(EventFeedChannelID, AlbumID, $(this).attr("FeedID"), "Move", PageName, PrevAlbumID);
            }
            else {
                PrevAlbumID = $(".SingleAlbumDetail").attr("AlbumID");
                $(".SelectItemtoRemove:checked").each(function () {

                    InsertFeedInCollection(FeedChannelID, AlbumID, $(this).attr("FeedID"), "Move", PageName, PrevAlbumID);

                });
            }

        }
        else {
            InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", PageName, PrevAlbumID);
        }

        //if (PageName == "EventSinglePage") {
        //    crm_get_feed_storage_files(EventFeedChannelID, ActivityID, "3", "0", "0", "0", "1", "10");
        //}
        //else {
        //    GetAllAlbums(PrevAlbumID, "0", "4", "", "0", "2", "1", "10", "", "0");
        //}
        GetAllAlbums(PrevAlbumID, "0", "4", "", "0", "2", "1", "10", "", "0");

        if (Mode == "Move") {
            M.toast({ html: "Posts are moved." }, 1000);
        }
        else {
            M.toast({ html: "Profile Saved." }, 1000);
        }

        e.stopImmediatePropagation();
    });

    function AddContributors(FeedChannelID, FriendFeedChannelID, FeedVisibilityID, AlbumID) {

        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Album_Contributors",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, ContributorFeedChannelID: FriendFeedChannelID, ActionType: "Add", VisibilityID: FeedVisibilityID },
            async: false,
            success: function () {

            }
        })
    }
    function crm_get_feed_album_types(AlbumTypeID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_get_feed_album_types",
            data: { AlbumTypeID: AlbumTypeID },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    Line1 = "Add to new " + response[response.length - 1].AlbumTypes;
                    $(".TypeofMovedItem").html(Line1);
                    Line2 = "Create  a new private " + response[response.length - 1].AlbumTypes;
                    $(".TypeofMovedItemDes").html(Line2);
                    Line3 = "New " + response[response.length - 1].AlbumTypes;
                    Line4 = "Who can see this " + response[response.length - 1].AlbumTypes;
                    Line5 = "Who can add to this " + response[response.length - 1].AlbumTypes;
                    Line6 = response[response.length - 1].AlbumTypes + " Name";
                    $("#CollectionSavedName").attr("placeholder", Line6);
                    $(".CollectionHeaderLine").html(Line3);
                    $(".PrivacyLine").html(Line4);
                    $(".ContributorLine").html(Line5);

                }
            }
        });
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

        })
    }
    function InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, ActionType, PageName, OldAlbumID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Album_Objects",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, FeedID: FeedID, ObjectID: "0", ActionType: ActionType, AlbumTypeiD: "2", OldAlbumID: OldAlbumID },
            success: function (response) {
                if (PageName == "Feeds") {
                    $(".EventsOnFeeds[FeedID='" + FeedID + "']").attr("SavePost", "1");
                    $(".SavePost").attr("posttype", "UnsavePost");
                    $(".SavePost").html('<i class="material-icons grouplistitem-fonticons">book</i>' +
                        '<div>' +
                        'Unsave Post' +
                        '<div class="helptext"> Remove this to your saved items</div>' +
                        '</div>');
                    M.toast({ html: "Saved" }, 1000);
                }

                if (ActionType == "Delete" && PageName != "EventSinglePage") {
                    if (AlbumID == "0") {
                        GetAllAlbums("0", "0", "2", "", "0", "2");
                        GetAllAlbums("0", "0", "1", "", "0", "2");
                    }
                    else {
                        GetAllAlbums(AlbumID, "0", "4", "", "0", "2");

                    }

                }



            }
        });
    }
    $(document).on("click", ".GetAllSaved", function (e) {
        var AlbumTypeID = "25";
        GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "5", "", "0");
        $("#SavedDating").modal("open");
    });
    $(document).on("click", ".GetAlbumListing", function (e) {
        var AlbumTypeID = "25";
        var AlbumID = $(this).attr("AlbumID");
        //var AlbumID="2135";
        var FeedChannelID = $("#user_FeedChannelID").val();
        GetSingleAlbumDetail(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
    });
    function GetSingleAlbumDetail(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum) {
        if (FeedChannelID == "0" || FeedChannelID == null || FeedChannelID == "null" || FeedChannelID == "") {
            FeedChannelID = $("#user_FeedChannelID").val();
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
        $http.get("/workplace/GetAlbumsListingDating?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum + "&ExcludeMediaAlbum=" + ExcludeMediaAlbum).then(function mySuccess(response) {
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
                $scope.SavedListing = response.data._SingleAlbumPhotos;
                $(".SavedItems").removeClass("hide");
            }
            $(".CreateNewPlayListShowHide").removeClass("hide");
            $(".ShowHideAddDiv").removeClass("hide");
        })
    }

    //End Bookmark
});


function datainglikeunlike_callback(eventtype) {
    //left -- dislike
    //right --like
    //up --superlike
    if (eventtype == "left") {
        //DatingResponseSlider("11");
        angular.element('#DatingDiv').scope().DatingResponseSliderLeft();
        //unlike
    } else if (eventtype == "right") {//like
        //DatingResponseSlider("12");
        angular.element('#DatingDiv').scope().DatingResponseSliderRight();
    }
    else if (eventtype == "up") {
        //DatingResponseSlider("15");
        angular.element('#DatingDiv').scope().DatingResponseSliderUp();
    }
    angular.element('#DatingDiv').scope().Test();
}
