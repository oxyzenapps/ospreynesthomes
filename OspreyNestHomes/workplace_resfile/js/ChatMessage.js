var GroupDetailsCnt = 0;
var MuteNotificationCnt = 0;
var chat_pubnub = "";
var chat_input = "";
var chat_box = "";
var chat_globalChannel = "";
var chat_ftpChannel = "";
var chat_onlinechatclass = "border4pxinherit text-lighten-2 z-depth-1 green-text";
 
app.controller("ChatMessageController", function ($scope, $http, $timeout, $filter, $compile, ChatMessageFactory,$rootScope) {
    $scope.chatmsgThemefn = function (hex, alpha) {
        hex = (hex == undefined) ? '#8e69e7' : hex;
         $scope.chatmsgTheme = { AlphaColor: ConvertHexToRgbA(hex, 0.5), solidColor:hex};
    }
    $scope.chatmsgThemefn();
    $scope.isTyping = false;
    $scope.isTypingFeedChannelID = "0";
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
    
    // create a function that will be called based on the size of a specific viewport
    function reportWindowSize() {
        //check if the viweport size is less then 1200px
        if (window.innerWidth < 1200) {
            // Ignore the following two lines of code; they were written for 
            // testing on DOM; you can even use this one if you want to.
            // const body = document.querySelector("body");
            //body.innerHTML = "Please go to my desktop site to see the awesome content.";    

            // your code
            // notify the user to visit the desktop site with an alert()
            location.reload()
            M.toast({ html: "Please go to my desktop site to see the awesome content." }, 1000);

        };

        // Add a Window: resize event to the Window interface to force a reload of the 
        // page if the viewport size is greater than or equal to 1200px.

        window.addEventListener("resize", () => {
            // check if viewport width is greater than or equal to 1200px.
            if (window.innerWidth >= 1200) {
                // reload/refresh the page
                M.toast({ html: "Desktop View" }, 1000);

            };
        });
    };

    // call your function when page loads 
    //window.onload = reportWindowSize;
    // call your function when viewport resize
    //window.onresize = reportWindowSize;
    var SpinChannel = "";
    Date.prototype.toShortFormat = function () {
        var day = this.getDate();
        var month_index = this.getMonth();
        var year = this.getFullYear();
        return day + "-" + month[month_index] + "-" + year;
    }
    var today = new Date();
    var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var full_month = ["January", "Feburary", "March",
    "April", "May", "June",
    "July", "August", "September",
    "October", "November", "December"];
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
    $scope.LogUserDetail = { ContactID: "", AgencyID: "", DeveloperID: "", EntityFeedChannelID: "", LoginFeedChannelID: "", _ListLoginInfo:[] };
    function LoginUserDetails() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetLoginUserDetail",
            data: {},
            async: false,
            success: function (response) {
                if (response._ListLoginInfo.length > 0) {
                    $scope.LogUserDetail.ContactID = response.ContactID;
                    $scope.LogUserDetail.EntityFeedChannelID = response.EntityFeedChannelID;
                    $scope.LogUserDetail.LoginFeedChannelID = response.LoginFeedChannelID;
                    $scope.LogUserDetail._ListLoginInfo = response._ListLoginInfo;
                    $scope.LoginUserName = response._ListLoginInfo[0].name;

                    $scope.FeedChannelStatusText = response._ListLoginInfo[0].FeedChannelStatusText;

                    //var AndroidDeviceTokens = response._ListLoginInfo[0].AndroidDeviceTokens;
                    var AppleDeviceTokens = response._ListLoginInfo[0].AppleDeviceTokens;
                    var AndroidDeviceTokens = response._ListLoginInfo[0].DeviceID;
                    var Latitude = response._ListLoginInfo[0].Latitude;
                    var Longitude = response._ListLoginInfo[0].Longitude;
                    if (response.EntityTypeID == "2") {
                        $scope.LogUserDetail.AgencyID = response.EntityID;
                    }
                    else if (response.EntityTypeID == "1") {
                        $scope.LogUserDetail.DeveloperID = response.EntityID;
                    }
                    var LoginFeedChannelID = response.LoginFeedChannelID;
                    var obj = {
                        "App_Name": "Grapevine", "Key_Set_Name": "Grapevine", "Publish_Key": "Pub-1",
                        "Subscribe_Key": "Sub-1", "Secret_Key": "Secret-1", "UUID": LoginFeedChannelID,
                        "AndroidDeviceTokens": AndroidDeviceTokens, "AppleDeviceTokens": AppleDeviceTokens,
                        "Purpose": "Chat", "Latitude": Latitude, "Longitude": Longitude
                    };
                    chat_pubnub.connect(obj);
                }
                
            }
        })
    }

function getOnlineStatus(Channel, FeedChannelID) {
    var UserOnlineOnChat = 0;

    chat_pubnub.hereNow({
        channels: [chat_globalChannel,Channel],
        includeUUIDs: true,
        includeState: true
    }).then((response) => {
        if (response) {
            var abc = JSON.stringify(response);
            var result = "";
            var userchatstatus = "";
            if (Array.isArray(response.channels)) {
                $.each(response.channels,function(i){
                    if (response.channels[i][chat_globalChannel]) {
                        result = response.channels[i][chat_globalChannel];
                    }
                    else if (response.channels[i][Channel]) {
                        userchatstatus = response.channels[i][Channel];
                    }
                })
               
                
            }
            else {
                 result = response.channels[chat_globalChannel];
                 userchatstatus = response.channels[Channel];
            }
            
            if (userchatstatus == undefined) {
                UserOnlineOnChat = 0;
                //return;
            }
            else {

                var userindex = userchatstatus.occupants.findIndex(x => x.uuid == FeedChannelID);
                if (userindex != -1) {
                    UserOnlineOnChat = 1;
                }

            }
            var index = 0;
            if (userchatstatus && userchatstatus.occupants.length > 1) {
                index = userchatstatus.occupants.findIndex(x => x.uuid == FeedChannelID);
            }
            else if (result && result.occupants.length > 0) {
                index = result.occupants.findIndex(x => x.uuid == FeedChannelID);
            }
            if (index != -1) {
                $(".typingstatus").show();
                $(".typingstatus").removeClass("d-none");
                $(".typingstatus").html("Online");
                $scope.isTyping = false;
                $(".MessageBoxUserProfilePic").addClass(chat_onlinechatclass);
                $(".MessageBoxUserProfilePic").removeClass("border1pxfff");
            }
            else {
                $(".typingstatus").hide();
                $(".typingstatus").addClass("d-none");
                $(".typingstatus").html("");
                $scope.isTyping = false;
                $(".MessageBoxUserProfilePic").removeClass(chat_onlinechatclass);
                $(".MessageBoxUserProfilePic").addClass("border1pxfff");
            }
        };

    });
}
function initializepubnub() {
    chat_pubnub = new grapevine_io();
//chat_pubnub = new PubNub({
//publishKey: 'pub-c-08e3ac34-7c3e-46ea-be2e-ae7b94b2ac1d',
//subscribeKey: 'sub-c-d582c810-2da1-11ea-9e12-76e5f2bf83fc',
//uuid: $scope.LogUserDetail.LoginFeedChannelID,
////cipherKey: cipherKey,
////ssl: true,
//}); // Your PubNub keys here. Get them from https://dashboard.chat_pubnub.com.
chat_globalChannel = 'grapevine-channel';

chat_box = document.getElementById("box"), chat_input = document.getElementById(desktop+"TextMessage"), channel = 'grapevine';




typingIndicator = document.getElementById("typing-indicator"),
typingUserId = document.getElementById("typing-user-id");
chatMessageChannel = 'chat-signals-example',
timeoutCache = 0,
isTyping = false,
isTypingChannel = 'is-typing';

let hideTypingIndicator = (FeedChannel_ID) => {
isTyping = false;
$(".typingstatus").hide();
$(".typingstatus").addClass("d-none");

$scope.isTyping = false;
var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
if (!FeedChannelID) {
    FeedChannelID = FeedChannel_ID;
}
var ParticipantTypeID = $("#"+desktop+"SendMessage").attr("participanttypeid");
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;

$(".typingstatus_list[FeedChannelID='" + FeedChannelID + "']").html("");
$(".typingstatus_list[FeedChannelID='" + FeedChannelID + "']").addClass("hide");
$(".typingstatus_list[FeedChannelID='" + FeedChannelID + "']").prev().removeClass("hide");

var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
if (ParticipantTypeID != "1") {
pubnubchannel = FeedChannelID;
}
var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
if (isBlocked == 0) {
getOnlineStatus(pubnubchannel, FeedChannelID);
}

};

// Subscribe to a channel.
chat_pubnub.addListener({
    connected: function () {
        console.log("connected from message js");
        chat_ftpChannel = "ftp." + $scope.LogUserDetail.LoginFeedChannelID;
        //SpinChannel = "SPIN-" + $scope.LogUserDetail.LoginFeedChannelID;
        chat_pubnub.subscribe({
            channels: [chat_globalChannel, chat_ftpChannel],
            withPresence: true
        });
        chat_pubnub.addPushNotificationsOnChannels({
            channels: [chat_globalChannel],
        })
    },
    message: function (m) {
        console.log(m.message);
        
        if (m.message.indexOf("#Contact") > -1 && m.publisher == $scope.LogUserDetail.LoginFeedChannelID) {
            var obj = JSON.parse(m.message.replace("#Contact-", ""));
            AppendContacts(obj);
            //M.toast({ html: m.message.replace("#Contact-", "") }, 1000);
            //if (!$scope.ContactLists) {
            //$scope.ContactLists.push(obj)
            //}
            //else if ($scope.ContactLists.length > 0) {
            //    $scope.ContactLists.push(obj);
            //}

            return false;
        }
        var location_msg = m.message.split("+");
        if (location_msg[0] == "#800") {
            var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
            if (m.publisher == User_FeedChannelID || location_msg[location_msg.length - 1] == User_FeedChannelID) {
                var FeedID = location_msg[2];
                var Latitude = location_msg[3];
                var Longitude = location_msg[4];
                var Div_FeedID = $("#Sharedlivelocation").attr("FeedID");
                if (Div_FeedID == FeedID) {
                    var UserDetail = GetUserName(m.publisher);
                    var full_name = UserDetail.full_name;
                    var Profile_Pic = UserDetail.Profile_Pic;
                    if (m.publisher == User_FeedChannelID) {
                        full_name = full_name + "(You)";
                    }
                    setMarkers(LiveLocationMap, Latitude, Longitude, Profile_Pic);
                }
                
            }
        return false;
        }
        var common_message = m.message.split(".");
        if (common_message[0] == "#700") {
            var SinglePageUrl = "", Title = "", Logo = "", LiveImageUrl = "", LiveFeedString = "", ServerType = "",
                ListingID = "", ListingByFeedChannelID = "", ResponseID = "", SenderListingID = "", MyListingID = "",
                ResponseStatusID = "", ResponseByFeedChannelID = "", ListingTitle = "", ListingImage = "",
                ResponseText = "", NotiType = "", AlertType = "", params = [], ChannelFeedChannelID = "", attributes = "";

            var message = m.message.replace(common_message[0] + ".", "");
            
            params = message.split("+");
            message = params[0];
            pubnubchannel = params[1];
            AlertType = params[2];
            Title = params[3];
            Logo = params[4];
            FeedID = params[5];
            ChannelFeedChannelID = params[6];
            


            if (AlertType == "SinglePageNotification") {
                SinglePageUrl = message.split("!")[1];
                SinglePageUrl = SinglePageUrl.replace("_" + pubnubchannel, "").replace("_" + AlertType, "");
                message = message.split("!")[0];
            }
            else if (AlertType.indexOf("LCA") != -1 || AlertType.indexOf("LCV") != -1) {
                if (message.split("!").length > 3) {
                    LiveImageUrl = message.split("!")[1];
                    LiveFeedString = message.split("!")[2];
                    ServerType = message.split("!")[3];
                    message = message.split("!")[0];
                }
            }
            else if (AlertType == "EventInvitation") {
                LiveImageUrl = message.split("-")[1];
                LiveFeedString = message.split("-")[2];
                //ServerType=messageBody.split("-")[3];
                message = message.split("-")[0];
            }
            else if (AlertType == "Dating" || AlertType == "Matched") {
                SenderListingID = message.split("~")[1];
                MyListingID = message.split("~")[2];
                if (AlertType !="Matched") {
                    ResponseID = message.split("~")[3];
                    ResponseStatusID = message.split("~")[4];
                    ResponseByFeedChannelID = message.split("~")[5];
                    ListingTitle = message.split("~")[6];
                    ListingImage = message.split("~")[7];
                }
                message = message.split("!")[0];
            }
            else if (AlertType =="Vehicles") {
                ListingID = message.split("~")[1];
                ListingByFeedChannelID = message.split("~")[2];
                ResponseID = message.split("~")[3];
                ResponseByFeedChannelID = message.split("~")[4];
                ResponseText = message.split("~")[5];
                message = message.split("!")[0];
            }
            else if (AlertType =="Oxy_Homes") {
                ListingID = message.split("~")[1];
                NotiType = message.split("~")[2];
                ResponseByFeedChannelID = message.split("~")[3];
                ResponseID = message.split("~")[4];
                message = message.split("!")[0];

            }
        var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        if (User_FeedChannelID == ChannelFeedChannelID && User_FeedChannelID != m.publisher) {

            var actionButtons = "";
            
            if (AlertType.indexOf("LCA") != -1 || AlertType.indexOf("LCV") != -1) {
        
                actionButtons = "<div class='paddinglr10px mb5px d-flex align'>" +
                            "<div class='fg1'>" +
                            " <a href='#!' FeedID='" + FeedID + "' ChannelName='" + AlertType
                            + "' media_server='" + ServerType + "' ChannelFeedChannelID='" + ChannelFeedChannelID
                            + "' FeedChannelID='" + FeedChannelID + "' UserName='" + message
                            + "' class='f13px paddinglr5px waves-effect brds5px bold JoinLive'>Join Now</a>" +
                            "</div>" +
                            " <a href='#!' FeedID='" + FeedID + "' pubnubchannel='" + pubnubchannel + "' class='f13px paddinglr5px waves-effect brds5px bold MarkRead'>Mark as Read</a>" +
                            "</div>";
            }
            else if (AlertType.indexOf("Dating") != -1) {
                
                attributes = "FeedID='" + FeedID + "' ListingImage='" + ListingImage
                            + "' ListingTitle='" + ListingTitle + "' SenderListingID='" + SenderListingID
                            + "' ResponseID='" + ResponseID + "' ResponseStatusID='" + ResponseStatusID
                            + "' ResponseByFeedChannelID='" + ResponseByFeedChannelID + "' MyListingID='" + MyListingID
                            + "' ChannelFeedChannelID='" + ChannelFeedChannelID + "' FeedChannelID='" + FeedChannelID
                            + "' UserName='" + message + "' AlertType='" + AlertType + "'";

                actionButtons = "<div class='paddinglr10px mb5px d-flex align'>" +
                            "<div class='fg1'>" +
                            " <a href='#!' " + attributes + " btnType='Like' class='f13px paddinglr5px waves-effect brds5px bold NotiActionBtn'>Like</a>" +
                            "</div>" +
                             "<div class='fg1'>" +
                            " <a href='#!' " + attributes + " btnType='Super Like' class='f13px paddinglr5px waves-effect brds5px bold NotiActionBtn'>Super Like</a>" +
                            "</div>" +
                             
                            " <a href='#!' " + attributes + " btnType='Nope' class='f13px paddinglr5px waves-effect brds5px bold NotiActionBtn'>Nope</a>" +
                            
                   
                            "</div>";
            }
            else if (AlertType.indexOf("Matched") != -1 || AlertType.indexOf("Oxy_Homes") != -1) {
                actionButtons = "<div class='paddinglr10px mb5px d-flex align'>" +
                           "<div class='fg1'>" +
                           " <a href='#!' FeedID='" + FeedID + "' pubnubchannel='" + pubnubchannel + "' class='f13px paddinglr5px waves-effect brds5px bold MarkRead'>Mark as Read</a>" +
                           "</div>" +                           
                           "</div>";
            }
            else if (AlertType.indexOf("Vehicles") != -1) {
                    
                attributes = "AlertType='" + AlertType + "' UserName='" + message + "' ResponseByFeedChannelID='" + ResponseByFeedChannelID
                    + "' ResponseID='" + ResponseID + "' ListingID='" + ListingID + "' ListingByFeedChannelID='" + ListingByFeedChannelID
                    + "' ResponseText='" + ResponseText + "' FeedID='"+FeedID+"'";
                actionButtons = "<div class='paddinglr10px mb5px d-flex align'>" +
                           "<div class='fg1'>" +
                           " <a href='#!' " + attributes + " btnType='Accept Offer' ResponseStatusID='20' class='f13px paddinglr5px waves-effect brds5px bold NotiActionBtn'>Accept Offer</a>" +
                           "</div>" +
                            "<div class='fg1'>" +
                           " <a href='#!' " + attributes + " btnType='Reject Offer' ResponseStatusID='21' class='f13px paddinglr5px waves-effect brds5px bold NotiActionBtn'>Reject Offer</a>" +
                           "</div>" +

                           " <a href='#!' " + attributes + " pubnubchannel='" + pubnubchannel + "' class='f13px paddinglr5px waves-effect brds5px bold MarkRead'>Mark as read</a>" +


                           "</div>";
            }
            else if (AlertType.indexOf("EventInvitation") != -1 || AlertType.indexOf("Offers") != -1 || AlertType.indexOf("Jobs") != -1 || AlertType == "SinglePageNotification") {
                actionButtons = "<div class='paddinglr10px mb5px d-flex align'>" +
                           "<div class='fg1'>" +
                           " <a href='#!' FeedID='" + FeedID + "' pubnubchannel='" + pubnubchannel + "' class='f13px paddinglr5px waves-effect brds5px bold MarkRead'>Mark as Read</a>" +
                           "</div>" +
                           "</div>";
            }

            if (AlertType == "Dating" || AlertType == "Matched") {
                attributes = "AlertType='" + AlertType + "' SenderListingID='" + SenderListingID + "' MyListingID='" + MyListingID + "' ResponseID='" + ResponseID
                    + "' ResponseByFeedChannelID='" + ResponseByFeedChannelID + "'";
                
            }
            else if (AlertType == "Vehicles" || AlertType == "VechicleAccept") {
                attributes = "AlertType='" + AlertType + "' ListingID='" + ListingID + "'";
            }
            else if (AlertType == "Feed Reactions") {
                attributes = "AlertType='" + AlertType + "' FeedID='" + FeedID + "'";
            }
            else if (AlertType == "SinglePageNotification") {
                attributes = "AlertType='" + AlertType + "' PageUrl='" + SinglePageUrl + "'";
            }
            else if (AlertType == "Oxy_Homes") {
                attributes = "AlertType='" + AlertType + "' ResponseByFeedChannelID='" + ResponseByFeedChannelID + "' ResponseID='" + ResponseID + "' ListingID='" + ListingID + "' NotiType='" + NotiType + "'";
               
            }
            else if(AlertType.indexOf("LCA")!=-1
                                    || AlertType.indexOf("LCV")!=-1
                                    || AlertType.indexOf("MEET")!=-1){
                
                var MyRole="Publisher";
                
                if(AlertType.indexOf("LCA")!=-1
                        || AlertType.indexOf("LCV")!=-1){
                    MyRole="Subscriber";
                }
                attributes="AlertType='" + AlertType + "' ServerType='"+ServerType+"' MyRole='"+MyRole+"' CallFromFeedChannelID='"+FeedChannelID+"'";
            }
            else {
                attributes = "CallFromFeedChannelID='" + FeedChannelID + "' ChannelFeedChannelID='" + ChannelFeedChannelID + "' FeedID='" + FeedID + "' ServerType='" + ServerType + "'";
                
            }
          

            if ($(".CommonThroughNoti[ChannelName='" + pubnubchannel + "']").length > 0) {
                $(".CommonThroughNoti[ChannelName='" + pubnubchannel + "']").
                    append("<div class='d-flex alignv padding5px10px OpenSingleNotification' " + attributes + " >" +
                "<img src='" + Logo + "' alt_firstleter='" + Title.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
                "<div class='fg1'>" +
                " <div class='bold f13px black-text'>" + Title + "</div>" +
                "<div class='bold f12px grey-text'>" + message + "</div>" +
                " </div>" +
                "</div>");
                        
            }
            else {
                $("#common_notification").append("<div class='grey lighten-5 upwardeffect brds5px overflow-hidden mb15px' tg_on_off>" +
                "<a href='#!' ChannelName='" + pubnubchannel + "' class='grey-text pull-right box20px mw20px point-flex mr5px waves-effect circle bold RemovNotificationItem'><i class='fa fa-trash-o c_red vam f17px'></i></a>" +
                "<div class='CommonThroughNoti' ChannelName='" + pubnubchannel + "'>" +
                "<div class='d-flex alignv padding5px10px OpenSingleNotification' " + attributes + ">" +
                "<img src='" + Logo + "' alt_firstleter='" + Title.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
                "<div class='fg1'>" +
                " <div class='bold f13px black-text'>" + Title + "</div>" +
                "<div class='bold f12px grey-text'>" + message + "</div>" +
                " </div>" +
                "</div></div>" +
                actionButtons +
                "</div>");
            }
            $("#common_notification").modal("open");
            var isAndroid = agent.indexOf("android webview") > -1;
            RemoveNotification(pubnubchannel)
            if (isAndroid) {
             
                window.location.href = "intent://InComingMessageNotification#Intent;scheme=http;";
            }
        }

       

        return false;
    }
        var isForMe = false;

        //if (SpinChannel == m.channel) {
        //    var message = m.message;
        //    var FeedID = message.FeedID;
        //    var OutPutVideopath = message.outputfilepath;
        //    OutPutVideopath = OutPutVideopath.split("\\");
        //    OutPutVideopath = OutPutVideopath.join("/");
        //    var files_duration = message.durationofvideo;
        //    var Message = message.Message;
        //    var ObjectID = message.ObjectID;
        //    var FileSize = message.FileSize;
        //    var Reference = message.AudioReference;
        //    return false;
        //}

        var currentTime = GetTime();
        if (!m.channel) {
            return false;
        }
        pubnub_FeedChannelID = m.channel.split(".");
        var UserFeedChannelID = "";
        var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        $.each(pubnub_FeedChannelID, function (i) {
            if (User_FeedChannelID == pubnub_FeedChannelID[i]) {
                isForMe = true;
            }
        });
        var FeedChannelID2 = "";
        var following = false;
        if (m.channel.indexOf(".") == -1) {
            FeedChannelID2 = m.channel;
            following = GetFollowingGroupStatus(m.channel) > 0;
        }
        else {
            var Channel = m.channel.split(".");
            var index = Channel.findIndex(x => x == User_FeedChannelID);

            if (index == 1) {

                FeedChannelID2 = Channel[index - 1];
            }
            else if (index != -1) {

                FeedChannelID2 = Channel[index + 1];
            }
            following = Channel.findIndex(x => x == User_FeedChannelID) > -1;
        }
        var IsBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID2);
        if (following && (m.publisher == User_FeedChannelID || IsBlocked == 0) && m.channel == chatMessageChannel) {
            if (!$("#grapevine_videocall").hasClass("open")) {
                if (m.channel != "global-channel" && m.channel.indexOf("$webRTC") == -1 && m.channel.indexOf("LV.") == -1) {
                    hideTypingIndicator(); // When a message has been sent, hide the typing indicator

                    if (m.message.indexOf("~") != -1) {
                        var FeedID = m.message.split("~");
                        var msg = FeedID[1];
                        var Reply = "";
                        var MessageLiked = "";
                        if (FeedID.length == 3) {
                            Reply = "Reply";
                        }


                        FeedID = FeedID[0];
                        if (msg == undefined) {
                            msg = FeedID[0];
                        }

                        msg = htmlForTextWithEmbeddedNewlines(msg);
                        var ContactID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelGroupID");

                        if (msg != undefined
                            && msg != "Forward"
                            && msg != "Video Recording"
                            && msg != "Current Location"
                            && msg != "Location"
                              && msg != "LiveLocation"
                            && msg != "LiveLocationEnded"
                            && msg != "Contact"
                            && msg != "Document"
                            && msg != "Audio"
                            && msg != "images"
                            && msg != "Record Audio"
                            && msg != "Message Liked"
                            && !validURL(msg)) {
                            var groupFeedChannelID = "";
                            var FeedChannelID = "";
                            var group_user_detail = '';
                            var UserDetail = GetUserName(m.publisher);
                            if (m.channel.indexOf(".") != -1) {
                                var channels = m.channel.split(".");
                                var index = channels.findIndex(x => x == User_FeedChannelID);

                                if (index == 1) {

                                    FeedChannelID = channels[index - 1];
                                }
                                else {

                                    FeedChannelID = channels[index + 1];
                                }
                                group_user_detail = "";

                            }
                            else {
                                FeedChannelID = m.channel;
                                isFollowing = GetFollowingGroupStatus(FeedChannelID);
                               
                                group_user_detail = ' <div class="d-flex   paddinglr5px padding2pxtb">';
                                if (m.publisher != User_FeedChannelID) {
                                    group_user_detail = group_user_detail + '<img src="' + UserDetail.Profile_Pic + '" class="msgUserProfile">'
                                }
                                group_user_detail = group_user_detail + '<span class="red-text fg1">' + UserDetail.full_name.trim() + '</span>';
                                
                                if (m.publisher == User_FeedChannelID) {
                                    group_user_detail = group_user_detail + '<img src="' + UserDetail.Profile_Pic + '" class="msgUserProfile">';
                                }
                                group_user_detail=group_user_detail+' </div>';

                            }


                            if (Reply == "Reply") {
                                $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0", Reply);
                                return;
                            }

                            var GroupDetail = GetUserName(FeedChannelID);



                            if (m.publisher == User_FeedChannelID) {


                                if ($(".comp_msg[id='msgref_" + FeedID + "']").length > 0) {
                                    $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
                                }
                                else {
                                    var text_msg = msg;
                                    msg = '<div class="comp_msg" id="msgref_' + FeedID + '" feedbycontactid="' + UserDetail.FeedChannelParticipantGroupID + '">' +
                                        '<div class="mymsg right-align"><div class="sender msg emojibox" reactfrom="Messages" feedobjecttype="Text" commentid="0" feedid="' + FeedID + '" myfeeds="1" reaction="no_reaction">             ' +
                                        '       <div class="d-flex   paddinglr5px padding2pxtb" feedid="' + FeedID + '">' +
                        '<div class="mr10px">';
                                    if (GroupDetail.ParticipantTypeID != "1") {
                                        msg = msg + '<a href="#!" class="modal-trigger grey-text right-align text-darken-1 f10px text_ellipse1lines set_user_chat_to_add">You</a>';
                                    }
                                

                                    msg = msg + '<span class="seemore_container" feedbycontact_name="' + UserDetail.full_name.trim() + '" feedbyfeedchannelid="' + User_FeedChannelID + '" feedid="' + FeedID + '">' +
                                '<span class="seemore_text chat_mymsg" feedid="' + FeedID + '" seemore_dotpoint="12" seemore_maxheight="201.797" style="-webkit-line-clamp: 12;max-height: 201.797px;">' + text_msg + '</span>' +
                                '<span class="bold4 blue-text f13px paddinglr5px brds5px waves-effect ml5pxminus seemore_btn " toggle-text="See Less">See More</span>' +
                            '</span>' +
                        '</div>';
                                    if (GroupDetail.ParticipantTypeID != "1") {
                                        msg = msg + '<img src="' + UserDetail.Profile_Pic + '" class="msgUserProfile">';
                                    }
                                    msg = msg + '</div>' +
'</div><div class="right-align"><div class="d-flex just_fend">                    <div class="msg_status" feedid="' + FeedID + '">' +
                        '<span starmsg="0" class="fa fa-star d-none-im"></span>' +
                        '<span>' + currentTime + '</span>' +
                    '</div>' +
                            '<span msgstatus="delivered"></span>' +
'</div></div></div></div>';

                                    $("#" + desktop + "AllMessages").append(msg);
                                    //$("#AllMessagesDesktop").append(msg);
                                    scrollToElement($('#' + desktop + 'teammessages .mymsg'));
                                   
                                }

                                if ($(".MessageThroughNoti[ChannelName='" + m.channel + "']").length > 0) {
                                    $(".MessageThroughNoti[ChannelName='" + m.channel + "']").append("<div class='d-flex alignv padding5px10px gotofeedsgroup'FeedID='" + FeedID + "' type='Feed' ParticipantTypeID='" + UserDetail.ParticipantTypeID + "' FeedChannelBanner='" + UserDetail.Cover_Photo + "' FeedChannelID='" + UserDetail.FeedChannelID + "' feedchannellogo='" + UserDetail.Profile_Pic + "' feedchanneltitle='" + UserDetail.full_name.trim() + "' feedchannelgroupid='" + UserDetail.ContactID + "'>" +
                                    "<img src='" + UserDetail.Profile_Pic + "' alt_firstleter='" + UserDetail.full_name.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
                                    "<div class='fg1'>" +
                                    " <div class='bold f13px black-text'>" + UserDetail.full_name + "</div>" +
                                    "<div class='bold f12px grey-text'>" + msg + "</div>" +
                                    " </div>" +
                                    "</div>");

                                }


                            }
                            else {
                                $(".sender").next().find("[msgstatus]").attr("msgstatus", "seen");
                                var text_msg = msg;
                                msg = '<div class="comp_msg ng-scope" mday="Today" id="msgref_' + FeedID + '" feedbycontactid="' + UserDetail.FeedChannelParticipantGroupID + '">' +
                                    '<div class="mymsg left-align"><div class="receiver msg emojibox" reactfrom="Messages" feedobjecttype="Text" commentid="0" feedid="' + FeedID + '" myfeeds="0" reaction="no_reaction"> ' +
                                    '                   <div class="d-flex   paddinglr5px padding2pxtb" feedid="' + FeedID + '">';
                                if (GroupDetail.ParticipantTypeID != "1") {
                                    msg = msg + '<img src="' + UserDetail.Profile_Pic + '" class="msgUserProfile">';
                                    }
                                msg = msg + '<div class="mr10px">';
                                if (GroupDetail.ParticipantTypeID != "1") {
                                    msg = msg + '<a href="#addmsg_dailog" feedchannelid="' + UserDetail.FeedChannelID + '" class="modal-trigger grey-text text-lighten-5 f10px text_ellipse1lines set_user_chat_to_add"> ' + UserDetail.full_name.trim() + '</a>';
                                    }

                                msg = msg + '<span class="seemore_container" feedbycontact_name="' + UserDetail.full_name.trim() + '" feedbyfeedchannelid="' + UserDetail.FeedChannelID + '" feedid="' + FeedID + '">' +
                                '<span class="seemore_text chat_mymsg" feedid="' + FeedID + '" seemore_dotpoint="12" seemore_maxheight="201.797" style="-webkit-line-clamp: 12;max-height: 201.797px;">' + text_msg + '</span>' +
                                '<span class="bold4 blue-text f13px paddinglr5px brds5px waves-effect ml5pxminus seemore_btn " toggle-text="See Less">See More</span>'+
                            '</span>'+
                        '</div>'+
                    '</div>'+
'</div><div class="left-align"><div class="d-flex">                    <div class="msg_status" feedid="' + FeedID + '">' +
                        '<span starmsg="0" class="fa fa-star d-none-im"></span>'+
                        '<span>' + currentTime + '</span>' +
                    '</div>'+
'</div></div></div></div>';

                                $("#" + desktop + "AllMessages").append(msg);
                                //$("#AllMessagesDesktop").append(msg);
                                scrollToElement($('#'+desktop+'teammessages .mymsg '))
                                
                                if ($(".MessageThroughNoti[ChannelName='" + m.channel + "']").length > 0) {
                                    $(".MessageThroughNoti[ChannelName='" + m.channel + "']").append("<div class='d-flex alignv padding5px10px gotofeedsgroup'FeedID='" + FeedID + "' type='Feed' ParticipantTypeID='" + GroupDetail.ParticipantTypeID + "' FeedChannelBanner='" + GroupDetail.Cover_Photo + "' FeedChannelID='" + GroupDetail.FeedChannelID + "' feedchannellogo='" + GroupDetail.Profile_Pic + "' feedchanneltitle='" + GroupDetail.full_name.trim() + "' feedchannelgroupid='" + GroupDetail.ContactID + "'>" +
                                    "<img src='" + UserDetail.Profile_Pic + "' alt_firstleter='" + UserDetail.full_name.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
                                    "<div class='fg1'>" +
                                    " <div class='bold f13px black-text'>" + UserDetail.full_name + "</div>" +
                                    "<div class='bold f12px grey-text'>" + msg + "</div>" +
                                    " </div>" +
                                    "</div>");
                                    window.location.href = "intent://InComingMessageNotification#Intent;scheme=http;";
                                }
                            }
                        }
                        else if (msg == "Message Liked") {
                            $.each(pubnub_FeedChannelID, function (i) {
                                if (User_FeedChannelID != pubnub_FeedChannelID[i]) {
                                    $scope.GetAllMessages(pubnub_FeedChannelID[i], "0", "1", "", "0", FeedID, msg, "0");                                    

                                }
                            });
                            
                        }
                        else {
                            $.each(pubnub_FeedChannelID, function (i) {
                                if (User_FeedChannelID != pubnub_FeedChannelID[i]) {
                                    $scope.GetAllMessages(pubnub_FeedChannelID[i], "0", "1", "", "0", "0");

                                }
                            });

                        }
                    }

                   
                }
            }
            else {

                $.each(pubnub_FeedChannelID, function (i) {
                    if (User_FeedChannelID != pubnub_FeedChannelID[i]) {
                        VideoCallMessages(pubnub_FeedChannelID[i], "0", "1", "", "0", "");
                    }
                });


            }

        }
       // BindJsForHold();
        function VideoCallMessages(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID) {
            $.ajax({
                type: "GET",
                url: "/workplace/VideoCallMessages",
                data: { FeedChannelID: FeedChannelID, SearchID: SearchID, PageNo: PageNo, SearchString: SearchString, CustomFriendListID: CustomFriendListID, FeedID: FeedID },
                async: false,
                success: function (response) {
                    $("#AllLiveMessages").html(response);
                }
            })
        }
        function RemoveNotification(pubnubchannel) {
            setTimeout(function run() {
                $(".CommonThroughNoti[ChannelName='" + pubnubchannel + "']").parent().remove();

                var valid = $("#chat_notification").find(".RemovNotificationItem").length > 0;
                if (!valid) {
                    $("#chat_notification").modal("close");
                }
                valid = $("#common_notification").find(".RemovNotificationItem").length > 0;
                if (!valid) {
                    $("#common_notification").modal("close");
                }
            }, 6000)
        }
    },
    signal: function (s) {
        if (s.channel == chat_ftpChannel) {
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
       else if (s.channel == chat_globalChannel) {
           var message = "";
           if (s.message.message) {
               message = s.message.message.split(".");
           }
           else {
               message = s.message.split(".")
           }
           
            if ((message[1] == "VCR" || message[1] == "ACR") && message[2] == chat_pubnub.UUID) {

                $("iframe[name=gravine_browser]").html("")
                $("iframe[name=gravine_browser]").removeAttr("src");
                $("body").css("overflow", "scroll");
                M.toast({ html: "Call Rejected" }, 1000);
                $('#gravine_browser').modal("close");
                window.location.href = "intent://EndCall#Intent;scheme=http;";
            }
            else if ((message[1] == "VCS" || message[1] == "ACS") && message[2] == chat_pubnub.UUID) {
                //window.location.href = "intent://CheckPermission#Intent;scheme=http;";

                var StartDate = today.toShortFormat();

                var FormatAmPm = formatAMPM(new Date());
                StartDate = StartDate + " " + FormatAmPm;
                $('#gravine_browser').addClass("thermal_window");
                $('#gravine_browser').attr("thermal_window_name", "audiocall");
                
                $('#gravine_browser').modal("open");
                var Signal = "";
                if (message[1] == "VCS") {
                    Signal = "!101.VCS." + message[2] + "." + message[3];
                }
                else if (message[1] == "ACS") {
                    Signal = "!201.ACS." + message[2] + "." + message[3];
                }
                var Calltype = message[5];
                if (!Calltype) {
                    Calltype = "";
                }
                $("iframe[name=gravine_browser]").attr("src", "/Grapevine/VideoCall.html?MyFeedChannelID=" + pubnub.UUID + "&UserFeedChannelID=" + s.publisher + "&MyRole=Publisher&Signal=" + Signal + "&FeedID=" + message[4] + "&StartDate=" + StartDate + "&media_server=" + message[3] + "&Calltype=" + Calltype);

                $("body").css("overflow", "hidden");
                $(".SendMessageToLive").attr("Fromuuid", s.publisher);
                $(".SendMessageToLive").attr("VideoType", "VideoCall");


                document.getElementById('gravine_browser_iframe').onload = function () {
                    var close_video1 = $("iframe[name=gravine_browser]").contents().find("#close-video1");
                    var close_video = $("iframe[name=gravine_browser]").contents().find("#close-video");
                    var remote_video = $("iframe[name=gravine_browser]").contents().find("#Slidervideos");
                    var reject_call = $("iframe[name=gravine_browser]").contents().find("#reject-call");
                    var CloseByNotify = $("iframe[name=gravine_browser]").contents().find("#CloseByNotify");
                    var MinimizeScreen = $("iframe[name=gravine_browser]").contents().find("#MinimizeScreen");
                    var OpenLiveVideoChatMessage = $("iframe[name=gravine_browser]").contents().find("#OpenLiveVideoChatMessage");
                    var CloseByNotify = $("iframe[name=gravine_browser]").contents().find("#CloseByNotify");
                    var MinimizeFrame = $("iframe[name=gravine_browser]").contents().find("#MinimizeFrame");
                    $(MinimizeFrame).click(function () {
                        $('#gravine_browser').removeClass("floatmodal");
                    });
                    $(CloseByNotify).click(function () {

                        $("iframe[name=gravine_browser]").html("")
                        $("iframe[name=gravine_browser]").removeAttr("src");
                        $("body").css("overflow", "scroll");
                        $('#gravine_browser').modal("close");
                        window.location.href = "intent://EndCall#Intent;scheme=http;";
                    });
                    $(OpenLiveVideoChatMessage).click(function () {
                        $('#floatmessages').modal("open");
                    });
                    $(MinimizeScreen).click(function () {
                        $('#gravine_browser').addClass("floatmodal");
                    });
                    $(remote_video).click(function () {
                        $('.gravine_browser').removeClass("floatmodal");
                    });
                    $(close_video1).click(function () {

                        $("iframe[name=gravine_browser]").html("")
                        $("iframe[name=gravine_browser]").removeAttr("src");
                        $("body").css("overflow", "scroll");
                        $('#gravine_browser').modal("close");
                        window.location.href = "intent://EndCall#Intent;scheme=http;";
                    });

                    $(close_video).click(function () {

                        $("iframe[name=gravine_browser]").html("")
                        $("iframe[name=gravine_browser]").removeAttr("src");
                        $("body").css("overflow", "scroll");
                        $('#gravine_browser').modal("close");
                        window.location.href = "intent://EndCall#Intent;scheme=http;";
                    });
                    $(reject_call).click(function () {
                        $('#gravine_browser').modal("close");
                        $("iframe[name=gravine_browser]").html("")
                        $("iframe[name=gravine_browser]").removeAttr("src");
                        window.location.href = "intent://EndCall#Intent;scheme=http;";
                    })

                };
                if (!isMobile.any()) {
                    var audio_reciever_self = "https://grapevine.work/workplace_resfile/videocallring.mp3";
                    $(".audio_outside_inbox_url").attr("audio_reciever_self", audio_reciever_self);
                    audioselfplaypause($(".audio_outside_inbox_url")[0])
                }
                else {
                    window.location.href = "intent://InComingCall#Intent;scheme=http;";
                }
                


            }
            else if (message[1] == "DISC" && message[2] == chat_pubnub.UUID) {
                $("iframe[name=gravine_browser]").html("")
                $("iframe[name=gravine_browser]").removeAttr("src");
                $("body").css("overflow", "scroll");
                $('#gravine_browser').modal("close");

                if (!isMobile.any()) {
                    var myAudio = $(".audio_self_player")[0];
                    myAudio.pause();
                    myAudio.currentTime = 0;
                }
                else {
                    window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
                    window.location.href = "intent://OpenFullScreenMode&do=false#Intent;scheme=http;";
                }
            }
            else if (message[0] == "#600" && chatMessageChannel == "") {
                var messagevalue = message[1];
                var FeedID = messagevalue.split("~");
                messagevalue = FeedID[1];
                FeedID = FeedID[0];
                if (messagevalue == undefined) {
                    messagevalue = FeedID[1];
                    FeedID = "0";
                }
                messagevalue = htmlForTextWithEmbeddedNewlines(messagevalue);

                var isFollowing = "0";
                var FeedChannelID = "";
                var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
                var myFeedChannelID = "";
                var groupFeedChannelID = "";
                if (message[2].indexOf("!") != -1) {
                    var channels = message[2].split("!");
                    var index = channels.findIndex(x => x == User_FeedChannelID);

                    if (index == 1) {
                        myFeedChannelID = channels[index];
                        FeedChannelID = channels[index - 1];
                    }
                    else if (index != -1) {
                        myFeedChannelID = channels[index];
                        FeedChannelID = channels[index + 1];
                    }

                }
                else {
                    FeedChannelID = s.publisher;
                    groupFeedChannelID = message[2];
                    myFeedChannelID = User_FeedChannelID;
                    isFollowing = GetFollowingGroupStatus(groupFeedChannelID);
                }
                var IsBlocked = "0";

                if (groupFeedChannelID == "") {
                    IsBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
                }
                if (IsBlocked == "0") {
                    if ((myFeedChannelID == chat_pubnub.UUID || isFollowing == "1") && (myFeedChannelID != s.publisher)) {

                        var pubnubchannel = "";

                        var FeedChannelBanner = "";
                        var ChannelFeedChannelID = "";
                        var feedchannellogo = "";
                        var feedchanneltitle = "";
                        var feedchannelgroupid = "";
                        var GroupDetail = "";
                        var result = "";
                        if (isFollowing == "1") {
                            var GroupDetail = GetUserName(groupFeedChannelID);
                            result = GetUserName(FeedChannelID);
                            pubnubchannel = groupFeedChannelID;
                            ParticipantTypeID = GroupDetail.ParticipantTypeID;
                            FeedChannelBanner = GroupDetail.Cover_Photo;
                            ChannelFeedChannelID = GroupDetail.FeedChannelID;
                            feedchannellogo = GroupDetail.Profile_Pic;
                            feedchanneltitle = GroupDetail.full_name.trim();
                            feedchannelgroupid = GroupDetail.ContactID;
                            result.full_name = result.full_name + "@" + feedchanneltitle;
                        }
                        else {
                            result = GetUserName(FeedChannelID);
                            pubnubchannel = message[2].replace("!", ".");
                            ParticipantTypeID = result.ParticipantTypeID;
                            FeedChannelBanner = result.Cover_Photo;
                            ChannelFeedChannelID = result.FeedChannelID;
                            feedchannellogo = result.Profile_Pic;
                            feedchanneltitle = result.full_name.trim();
                            feedchannelgroupid = result.ContactID;
                        }

                        if ($(".MessageThroughNoti[ChannelName='" + pubnubchannel + "']").length > 0) {
                            $(".MessageThroughNoti[ChannelName='" + pubnubchannel + "']").append("<div class='d-flex alignv padding5px10px gotofeedsgroup'FeedID='" + FeedID + "' type='Feed' ParticipantTypeID='" + ParticipantTypeID + "' FeedChannelBanner='" + FeedChannelBanner + "' FeedChannelID='" + ChannelFeedChannelID + "' feedchannellogo='" + feedchannellogo + "' feedchanneltitle='" + feedchanneltitle + "' feedchannelgroupid='" + feedchannelgroupid + "'>" +
                            "<img src='" + result.Profile_Pic + "' alt_firstleter='" + result.full_name.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
                            "<div class='fg1'>" +
                            " <div class='bold f13px black-text'>" + result.full_name + "</div>" +
                            "<div class='bold f12px grey-text'>" + messagevalue + "</div>" +
                            " </div>" +
                            "</div>");
                            window.location.href = "intent://InComingMessageNotification#Intent;scheme=http;";
                        }
                        else {
                            $("#chat_notification").append("<div class='grey lighten-5 upwardeffect brds5px overflow-hidden mb15px' tg_on_off>" +
                            "<a href='#!' ChannelName='" + pubnubchannel + "' class='grey-text pull-right box20px mw20px point-flex mr5px waves-effect circle bold RemovNotificationItem'><i class='fa fa-trash-o c_red vam f17px'></i></a>" +
                            "<div class='" + FeedID + " MessageThroughNoti' ChannelName='" + pubnubchannel + "'>" +
                            "<div class='d-flex alignv padding5px10px gotofeedsgroup'FeedID='" + FeedID + "' type='Feed' ParticipantTypeID='" + ParticipantTypeID + "' FeedChannelBanner='" + FeedChannelBanner + "' FeedChannelID='" + ChannelFeedChannelID + "' feedchannellogo='" + feedchannellogo + "' feedchanneltitle='" + feedchanneltitle + "' feedchannelgroupid='" + feedchannelgroupid + "'>" +
                            "<img src='" + result.Profile_Pic + "' alt_firstleter='" + result.full_name.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
                            "<div class='fg1'>" +
                            " <div class='bold f13px black-text'>" + result.full_name + "</div>" +
                            "<div class='bold f12px grey-text'>" + messagevalue + "</div>" +
                            " </div>" +
                            "</div></div>" +
                            "<div class='paddinglr10px mb5px d-flex align'>" +
                            "<div class='fg1'>" +
                            " <a href='#!' class='f13px paddinglr5px waves-effect brds5px tg_on_off'>Reply <i class='on_drp_switch material-icons vam f13px'>expand_more</i></a>" +
                            "</div>" +
                            " <a href='#!' FeedID='" + FeedID + "' class='f13px paddinglr5px waves-effect brds5px MarkRead'>Mark as Read</a>" +
                            "</div>" +
                            "<div class='off_switch'>" +
                            " <div class='d-flex alignv whitepaddinglr10px upwardeffect'>" +
                            "<textarea class='materialize-textarea shadow_none border_none mzero ReplyInput' FeedID='" + FeedID + "'placeholder='Reply'></textarea>" +
                            " <a href='#!' FeedID='" + FeedID + "' ParticipantTypeID='" + ParticipantTypeID + "' FeedChannelGroupID='" + feedchannelgroupid + "' SendToFeedChannelID='" + ChannelFeedChannelID + "' class='box35px mw35px point-flex circle brds5px ml8px waves-effect waves-light-white blue-text ReplyFromNotification'><i class='material-icons' aria-hidden='true'>send</i></a>" +
                            "</div>" +
                            " </div>" +
                            "</div>");
                        }

                    }
                    else {
                        var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
                        var currentTime = GetTime();

                        if (s.publisher == User_FeedChannelID) {

                            var name = $("#user_name").val();
                            if ($(".comp_msg[id='msgref_" + FeedID + "']").length > 0) {
                                $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
                            }
                            else {
                                var msg_string = '<div class="comp_msg" id="msgref_' + FeedID + '"><div class="mymsg right-align"><div class="sender msg"> ' +
                                '<div class="" feedid="' + FeedID + '">' +
                                '<div class="chat_mymsg" feedbycontact_name="' + name + '" feedbyfeedchannelid="' + User_FeedChannelID + '" feedid=' + FeedID + '>' +
                                messagevalue
                                + '</div>' +
                                '<div class="msg_status" feedid="' + FeedID + '">' +
                                '<span starmsg="0" class="fa fa-star d-none-im"></span>' +
                                '<span>' + currentTime + ' </span>' +
                                '<span msgstatus="delivered"></span>' +
                                '</div>' +
                                '</div>' +
                                '</div></div></div>';
                                //$("#AllMessagesDesktop").append(msg_string);
                                $("#" + desktop + "AllMessages").append(msg_string);
                            }

                        }
                    }
                    if (!$("#DeskTopChat").hasClass("open")) {
                        $("#chat_notification").modal("open");
                    }
                    
                    $("body").css("overflow", "scroll");
                    window.location.href = "intent://InComingMessageNotification#Intent;scheme=http;";
                   
                }


            }
            else if (message[0] == "Typing" && message[1] == chat_pubnub.UUID) {
                clearTimeout(timeoutCache);
                var FeedChannelID = message[2];
                if (s.publisher == FeedChannelID) {

                    $(".typingstatus").show();
                    $(".typingstatus").removeClass("d-none");
                    $(".typingstatus").html("is typing...");
                    $(".typingstatus_list[FeedChannelID='" + FeedChannelID + "']").html("is typing...");
                    $(".typingstatus_list[FeedChannelID='" + FeedChannelID + "']").removeClass("hide");
                    $(".typingstatus_list[FeedChannelID='" + FeedChannelID + "']").prev().addClass("hide");
                    $scope.isTyping = true;
                    $scope.isTypingFeedChannelID = FeedChannelID;
                }
                var indicator = message[3];
                timeoutCache = setTimeout(function () {
                    hideTypingIndicator(FeedChannelID);
                }, 5000) // 10 seconds
                if (indicator === '0') {
                    hideTypingIndicator(FeedChannelID);

                    getOnlineStatus(s.channel, FeedChannelID);
                }
            }
            else if (message[0] == "reaction_message" && message[1] == chat_pubnub.UUID) {
                FeedChannelID = message[2];


                $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
            }
            

        }

       else if (s.channel != chat_globalChannel && s.channel != chat_ftpChannel && s.message != "delete_message"
           //&& s.channel != SpinChannel
           ) {
            clearTimeout(timeoutCache);
            var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
            if (s.publisher == FeedChannelID) {

                $(".typingstatus").show();
                $(".typingstatus").removeClass("d-none");
                $(".typingstatus").html("is typing...");
                $(".typingstatus_list[FeedChannelID='" + FeedChannelID + "']").html("is typing...");
                $(".typingstatus_list[FeedChannelID='" + FeedChannelID + "']").removeClass("hide");
                $(".typingstatus_list[FeedChannelID='" + FeedChannelID + "']").prev().addClass("hide");
                $scope.isTyping = true;
                $scope.isTypingFeedChannelID = FeedChannelID;
            }
            timeoutCache = setTimeout(hideTypingIndicator(FeedChannelID), 5000) // 10 seconds
            if (s.message.message === '0') {
                hideTypingIndicator(FeedChannelID);
                
                getOnlineStatus(s.channel, FeedChannelID);
            }
       }

       else if (s.message == "delete_message") {
           var following = false;
           var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
           if (User_FeedChannelID == s.publisher) {
               return;
           }
           if (s.channel.indexOf(".") == -1) {
               FeedChannelID2 = s.channel;
               following = GetFollowingGroupStatus(s.channel) > 0;
           }
           else {
               var Channel = s.channel.split(".");
               var index = Channel.findIndex(x => x == User_FeedChannelID);

               if (index == 1) {

                   FeedChannelID2 = Channel[index - 1];
               }
               else if (index != -1) {

                   FeedChannelID2 = Channel[index + 1];
               }
               following = Channel.findIndex(x => x == User_FeedChannelID) > -1;
           }
           if (following) {
               var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
               var CustomFriendListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
               if (CustomFriendListID) {
                   FeedChannelID = "0";
               }
               else {
                   CustomFriendListID = "0";
               }
               

               $scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
           }
       }

    },
    presence: function (m) {
        var result = m;
    },
    pushNotification: function (m) {
        //alert(m);
    }

});
var pasteItemCount = 0;
var doc_file = "application/pdf,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,text/plain";
var image_file = "image";
var video_file = "video";
var audio_file = "audio";
document.onpaste = function (event) {
    var items = (event.clipboardData || event.originalEvent.clipboardData).items;
    console.log(JSON.stringify(items)); // will give you the mime types
    for (index in items) {
        var item = items[index];
        if (item.kind === 'file') {
            if (pasteItemCount == 0) {
                $(".BigImageShow").html("");
                $(".sliderimgshow").html("");
            }
            pasteItemCount = pasteItemCount + 1;
            
            var blob = item.getAsFile();
            if (item.type.indexOf(image_file) != -1 || item.type.indexOf(video_file) != -1) {
                var file = URL.createObjectURL(blob);
                //var reader = new FileReader();
                //reader.onload = function (event) {
                //    console.log(event.target.result)
                //    var file = event.target.result;
                draimgbig(file);
                $("#SendImages").attr("UploadTo", "Chat");
                $(".BigImageShow").append("<img src='" + file + "' class='galleryimgscreen'>");
                $(".showon_galleryimgscreen").append("<img src='" + file + "' org_src='" + file + "' class='galleryimgscreen waves-effect'>");
                $(".showon_galleryimgscreen > img").removeClass("active");
                $(".showon_galleryimgscreen > img:last-child").addClass("active");
                setTimeout(function run() {
                    if (IsImageLoaded) {
                        IsImageLoaded = false;
                        getimagefromcan();
                    }
                    else {
                        setTimeout(run, 100)
                    }
                }, 100);

                $("#gallerysendpick").modal("open");

                //}; // data url!
                //reader.readAsDataURL(blob);
            }
            else if (doc_file.indexOf(item.type) != -1 || item.type.indexOf(audio_file) != -1) {
                var fileType = "Document";
                if (audio_file.indexOf(item.type) != -1) {
                    fileType = "Audio";
                }
                UploadFileThroughPastingFile(blob, fileType);
            }
            
        }
    }
}


function validURL(str) {
    var pattern = new RegExp('^(https?:\\/\\/)?' + // protocol
      '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
      '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
      '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
      '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
      '(\\#[-a-z\\d_]*)?$', 'i'); // fragment locator
    return !!pattern.test(str);
}
$(document).on("click", ".NotiActionBtn", function () {
    var AlertType = $(this).attr("AlertType");
    if (AlertType == "Dating") {
        var action = $(this).attr("btnType");
        var MyListingID = $(this).attr("MyListingID");
        var SenderListingID = $(this).attr("SenderListingID");
        var ResponseByResponseStatusID = $(this).attr("ResponseStatusID");
        var ResponseID = $(this).attr("ResponseID");
        var ResponseByFeedChannelID = $(this).attr("ResponseByFeedChannelID");
        var ListingTitle = $(this).attr("ListingTitle");
        var ListingImage = $(this).attr("ListingImage");
        var ResponseStatusID = "0";
        if (action == "Like") {
            ResponseStatusID = "12";
        }
        else if (action == "Super Like") {
            ResponseStatusID = "15";
        }
        else {
            ResponseStatusID = "13";
        }
        SaveUserResponse(MyListingID, ResponseByFeedChannelID, "23",
                    ResponseStatusID, "0",
                    "1", "", "",
                    "", "",
                    ResponseByResponseStatusID, SenderListingID, ResponseID, "0");
    }
    else if (AlertType == "Vehicles") {
        var ResponseByFeedChannelID = $(this).attr("ResponseByFeedChannelID");
        var ResponseID = $(this).attr("ResponseID");
        var ListingID = $(this).attr("ListingID");
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingByFeedChannelID = $(this).attr("ListingByFeedChannelID");
        var ResponseText = $(this).attr("ResponseText");
        SaveUserResponse(ListingID, ResponseByFeedChannelID, "26",
                   ResponseStatusID, "0",
                   "1", "", "",
                   "", "",
                   "0", "0", ResponseID, ListingByFeedChannelID);
    }
});

function SaveUserResponse(ListingID, ResponseByFeedChannelID, ResponseButtonID,
                              ResponseStatusID, Starred,
                              LabelID, ResponseText, ResponseName,
                              ResponseEmail, ResponseMobile,
                              ResponseByResponseStatusID, ResponsebyListingID, ResponseID,
                              ListingByFeedChannelID) {
    var data = {
        ListingID: ListingID,
        ResponseByFeedChannelID: ResponseByFeedChannelID,
        ResponseButtonID: ResponseButtonID,
        ResponseStatusID: ResponseStatusID,
        Starred: Starred,
        LabelID: LabelID,
        ResponseText: ResponseText,
        ResponseName: ResponseName,
        ResponseEmail: ResponseEmail,
        ResponseMobile: ResponseMobile,
        ResponseByResponseStatusID: ResponseByResponseStatusID,
        ResponsebyListingID: ResponsebyListingID,
        ResponseID: ResponseID,
        ListingByFeedChannelID: ListingByFeedChannelID
    };
    $.ajax({
        type: "GET",
        url: "workplace/SaveUserResponseNotification",
        data: data,
        async: false,
        success: function (response) {

        }
    });
}

$(document).on("click", ".OpenSingleNotification", function () {
    var AlertType = $(this).attr("AlertType");
    var user_FeedChanneID = $scope.LogUserDetail.LoginFeedChannelID;
    if (AlertType.indexOf("LCA") != -1 || AlertType.indexOf("LCV") != -1 || AlertType.indexOf("MEET") != -1) {
        var MyRole = $(this).attr("MyRole");
        var ServerType = $(this).attr("ServerType");
        var CallFromFeedChannelID = $(this).attr("CallFromFeedChannelID");
        window.location.href = "/Grapevine/VideoCall.html?MyFeedChannelID=" + user_FeedChanneID + "&UserFeedChannelID=" + CallFromFeedChannelID + "&MyRole=" + MyRole + "&Signal=" + AlertType + "&FeedID=" + FeedID + "&StartDate=" + StartDate + "&media_server=" + mediaserver + "&PageFrom=Android";
    }
    else if (AlertType=="Dating" || AlertType=="Matched") {
        var SenderListingID = $(this).attr("SenderListingID");
        var MyListingID = $(this).attr("MyListingID");
        var ResponseID = $(this).attr("ResponseID");
        var ResponseByFeedChannelID = $(this).attr("ResponseByFeedChannelID");
        window.location.href = "/workplace/Dating?ListingID=" + SenderListingID + "&ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ResponseID=" + ResponseID + "&MyListingID=" + MyListingID + "&backpage=https://www.grapevine.work/Grapevine/Index.html&ViewFrom=Android&From=" + AlertType;
    }
    else if (AlertType=="Vehicles" || AlertType=="VechicleAccept") {
        var ListingID = $(this).attr("ListingID");
        window.location.href = "/workplace/Vehicles?ListingID=" + ListingID + "&From=Share";
    }
    else if (AlertType=="Feed Reactions") {
        var FeedID = $(this).attr("FeedID");
        window.location.href = "/workplace/SingleFeed?AlertType=" + AlertType + "&FeedID=" + FeedID;
    }
    else if(AlertType=="SinglePageNotification"){
        var SinglePageURL= $(this).attr("PageUrl");
        SinglePageURL= SinglePageURL.replace(/%/g, "&");
        window.location.href = SinglePageURL;
    }
    else if(AlertType.equals("Oxy_Homes")){
        var ResponseByFeedChannelID=$(this).attr("ResponseByFeedChannelID");
        var ResponseID= $(this).attr("ResponseID");
        var ListingID= $(this).attr("ListingID");
        var NotiType=$(this).attr("NotiType");
        window.location.href = "/workplace/realstate?MyListingID=" + ListingID + "&AlertType=" + NotiType + "&ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ResponseID=" + ResponseID;

    }
    else {
        var CallFromFeedChannelID = $(this).attr("CallFromFeedChannelID");
        var ChannelFeedChannelID = $(this).attr("ChannelFeedChannelID");
        var FeedID = $(this).attr("FeedID");
        var ServerType = $(this).attr("ServerType");
        window.location.href = "Grapevine/Index.html?AlertType=" + AlertType + "&CallFromFeedChannelID=" + CallFromFeedChannelID
            + "&ChannelFeedChannelID=" + ChannelFeedChannelID + "&FeedID=" + FeedID + "&ServerType=" + ServerType;
    }
   
})
function htmlForTextWithEmbeddedNewlines(text) {
var htmls = [];
var lines = text.split(/\n/);

var tmpDiv = jQuery(document.createElement('div'));
for (var i = 0; i < lines.length; i++) {
htmls.push(tmpDiv.text(lines[i]).html());
}
return htmls.join("<br>");
}

chat_input.addEventListener('keyup', function (e) {
var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
var isBlocked = $("#"+desktop+"SendMessage").attr("isBlocked");
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var pubnubchannel = "";
var participanttypeid = $("#" + desktop + "SendMessage").attr("participanttypeid");
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
    pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
    pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
if (participanttypeid == "9" || participanttypeid == "7" || participanttypeid == "15") {
    pubnubchannel = FeedChannelID;
}

var inputHasText = chat_input.value.length > 0;
    //if ((inputHasText && !isTyping) || (!inputHasText && isTyping)) {
if (inputHasText) {
    //$("#" + desktop + "TextMessage").attr("txtValue", chat_input.value);
    isTyping = !isTyping;
    if (isBlocked == "0") {
        inputHasText=inputHasText ? '1' : '0'
        chat_pubnub.signal({
            channel: chat_globalChannel,
            //message: inputHasText ? '1' : '0'
            message: "Typing." + FeedChannelID + "." + User_FeedChannelID + "." + inputHasText
        });
    }
}


//}

var evt = e ? e : event;
if ((evt.keyCode && evt.keyCode != 13) || evt.which != 13)
return;
var elm = evt.target ? evt.target : evt.srcElement;
var lines = elm.value.split("\n");
for (var i = 0; i < lines.length; i++)

elm.value = lines.join("\n");




});

}

function AppendContacts(arr) {

    $.each(arr, function (i) {
        var obj = arr[i];
        if (obj.feedchannelid > 0) {
            var length = $("#ChatMsgContacts").find("div[FeedChannelID='" + obj.feedchannelid + "']").length;
            if (length == 0) {
                $("#ChatMsgContacts").append("<div class='d-flex waves-effect fc_inherit  alignv  padding10px gotofeedsgroup divContacts' ContactName='" + obj.contactnameinphone + "' FeedChannelID=" + obj.feedchannelid + ">" +
                                "<a href='#!' class='waves-effect absolute topleft0px wh100'></a>" +
                                "<img src='" + obj.contactimageingrapevine + "' alt_firstleter='" + obj.contactnameinphone.substring(0, 1) + "' class='box40px mw40px circle mr10px' grpvimgpanel='/workplace_resfile/images/userphotoicon.jpg'>" +
                                "<div class='bold fg1'>" +
                                    "<div class='bold'>" + obj.contactnameinphone + "</div>" +
                                    "<div class='f13px'>status name </div>" +
                                "</div>" +
                            "</div>");
            }
        }
        else {
            var length = $("#ChatMsgInvites").find("div[FeedChannelID='" + obj.feedchannelid + "']").length;

            $("#ChatMsgInvites").append("<div class='d-flex waves-effect fc_inherit  alignv  padding10px divContacts' ContactName='" + obj.contactnameinphone + "' FeedChannelID=" + obj.feedchannelid + ">" +
                                "<a href='#!' class='waves-effect absolute topleft0px wh100'></a>" +
                                "<img src='" + obj.contactimageingrapevine + "' alt_firstleter='" + obj.contactnameinphone.substring(0, 1) + "' class='box40px mw40px circle mr10px' grpvimgpanel='/workplace_resfile/images/userphotoicon.jpg'>" +
                                "<div class='bold fg1'>" +
                                    "<div class='bold'>" + obj.contactnameinphone + "</div>" +
                                    "<div class='f13px'>status name </div>" +
                                "</div>" +
                                "<a href='#!' class='waves-effect padding5px10px brds5px ml10px SendInvitationLink' Mobile='" + obj.mobile + "'>invite</a>" +
                            "</div>");

        }
    });


}
function ShowOnlineUser() {
    setTimeout(function run(){
        if(chat_pubnub.isConnected){
        chat_pubnub.hereNow({
            channels: [chat_globalChannel],
            includeUUIDs: true,
            includeState: true
        }).then((response) => {
            if (response) {
                var obj = response.channels;
                if (Array.isArray(response.channels)) {
                    obj = response.channels.findIndex(x=>x == chat_globalChannel);
                    obj = response.channels[obj];
                }
                var result = obj[chat_globalChannel].occupants;
                $.each(result, function (i) {
                    $(".gotofeedsgroup[FeedChannelID='" + result[i].uuid + "']").next().find(".userchatprofile").addClass(chat_onlinechatclass);
                })
            }
        })
        }
        else{
            setTimeout(run,100)
        }
    },100);
    
}
$(document).on("click", ".RemovNotificationItem", function () {
var ChannelName = $(this).attr("ChannelName");
chat_pubnub.unsubscribe({
channels: [ChannelName]
});
$(this).parent().remove();
var valid = $("#chat_notification").find(".RemovNotificationItem").length > 0;
if (!valid) {
$("#chat_notification").modal("close");
}
 valid = $("#common_notification").find(".RemovNotificationItem").length > 0;
if (!valid) {
    $("#common_notification").modal("close");
}
});
$(document).on("click", ".OpenMessageFeedComments",function(){
    var FeedID = $(this).attr("FeedID");
    getAllMessageComments(FeedID, "All", "0");
    $("#MessageFeedComments").modal("open");
})
function getAllMessageComments(FeedID, CommentCount, ObjectID) {

    $.ajax({
        type: "GET",
        url: "/workplace/AllComments",
        data: { FeedID: FeedID, CommentID: "0", CommentCount: CommentCount, ObjectID: ObjectID },
        async: true,
        success: function (response) {
            
                $("#MessageComments").html(response);          

            //setTimeout(function () {
            //    $("#commentwithpost.open").scrollTop($("#commentwithpost .modal-content").height())

            //}, 1000)
        }
    })
}
$(document).on("click", ".ReplyFromNotification", function () {
var msgFeedID = $(this).attr("FeedID");
var TextMessage = $(".ReplyInput[FeedID='" + msgFeedID + "']").val();
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var FeedChannelID = $(this).attr("SendToFeedChannelID");
var CustomListID = "0";
var FeedChannelGroupID = $(this).attr("FeedChannelGroupID");
var pubnubchannel = "";
var FeedVisibilityID = "4";
var ParticipantTypeID = $(this).attr("ParticipantTypeID");
if (ParticipantTypeID != "1") {
pubnubchannel = FeedChannelID;
}
else {
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
}
chatMessageChannel = pubnubchannel;
var FeedID = "";


var FeedObjectTypeID = "1";
var FeedObjectFilePath = "";
var FeedByID = "1";

var ApplicationFeedEventType_ID = "1";
var Target_ID = "1";
var BOTID = "0";
var FeedByContactid = "";
var Type = "MeesageFeed";
FeedID = get_sequence_FeedID(1);
crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID,
BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1");
SendMessage(TextMessage, FeedID,User_FeedChannelID,FeedChannelID,CustomListID,ParticipantTypeID);

var Profile_Pic = $("#user_image").val();
var full_name = $("#user_name").val();

$(".ReplyInput[FeedID='" + msgFeedID + "']").val("");
})
setTimeout(function () {
    initializepubnub();
    LoginUserDetails();
    EnableDesktopScroll();
    }, 3000);

function EnableDesktopScroll() {
    var object = document.getElementById(desktop+"teammessages");
    object.onscroll = function () {
        var msgpos = $('#' + desktop + 'teammessages .mymsg ').first().get(0).getBoundingClientRect()

        if (msgpos.top >= 0) {
            //$("#" + desktop + "teammessages").addClass("bottomloader");
        }
        if (msgpos.top >= -$(window).height() / 2) {
            if (!$("#" + desktop + "teammessages").hasClass("onscrollmsgloading")) {
                $("#" + desktop + "teammessages").addClass("onscrollmsgloading")
                $(".ChatPeakMsg").each(function () {
                    $(this).removeClass("ChatPeakMsg");
                });
                $('#' + desktop + 'teammessages .mymsg').first().addClass("ChatPeakMsg");
                var inputlength = $(".msgSearchID").length;
                var SearchID = $(".msgSearchID")[0];

                SearchID = $(SearchID).val();
                pageno = $(".msgPageNo")[0];
                pageno = $(pageno).val();
                pageno = parseInt(pageno) + 1;
                var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendtofeedchannelid");
                var CustomFriendListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
                if (CustomFriendListID != undefined) {
                    FeedChannelID = "0";
                }
                var PrevMDay = $($(".comp_msg")[0]).attr("MDay");
                var FeedID = $($(".comp_msg")[0]).attr("FeedID");
                $scope.GetAllMessages(FeedChannelID, SearchID, pageno, "", CustomFriendListID, "0");

                if ($(".comp_msg[MDay='" + PrevMDay + "'][FeedID='" + FeedID + "']").length > 0) {
                    $(".comp_msg[MDay='" + PrevMDay + "'][FeedID='" + FeedID + "']").each(function (i) {
                        if (i != 0) {
                            $($(".comp_msg[MDay='" + PrevMDay + "'][FeedID='" + FeedID + "']")[i]).remove();
                        }
                    });
                }

                var NewMDay = $($(".comp_msg")[0]).attr("MDay");
                if (PrevMDay != NewMDay) {
                    $("#msgtime").addClass("ontranstop50pxblock");
                    $("#msgtime").find("span").html(NewMDay);
                    setTimeout(function () {
                        $("#msgtime").removeClass("ontranstop50pxblock");
                    }, 2000);

                }

                var msg_element_position = $(".chatmessage .msgPageNo.current_msges + div").position();
                var first_current_element_height = $(".chatmessage .msgPageNo.current_msges + div").height();
                var msg_element_position_top = "";
                if (msg_element_position != undefined) {
                    msg_element_position_top = msg_element_position.top;
                    var scrollpause = msg_element_position_top - first_current_element_height;
                    var scrollpause_2ext = scrollpause - 10;
                    $(this).scrollTop(scrollpause_2ext);
                    var current_msg_value = $(".chatmessage .msgPageNo.current_msges").attr("value");
                    var current_msg_value_prev = parseInt(current_msg_value) + 1;
                    $(".chatmessage .msgPageNo").removeClass("current_msges")
                    $('.chatmessage .msgPageNo[value="' + current_msg_value_prev + '"]').addClass("current_msges");

                }
            }
        }
        //M.toast({ html: "top:" + msgpos.top + ",bottm:" + msgpos.bottom }, 1000)
        if ($("#" + desktop + "teammessages").scrollTop() + $("#" + desktop + "teammessages").innerHeight()+1 >= $("#" + desktop + "teammessages")[0].scrollHeight) {
            //alert('end reached');
            if (!$("#" + desktop + "teammessages").hasClass("onscrollmsgloading")) {
                $("#" + desktop + "teammessages").addClass("onscrollmsgloading")
                $(".ChatPeakMsg").each(function () {
                    $(this).removeClass("ChatPeakMsg");
                });
                $('#' + desktop + 'teammessages .mymsg').first().addClass("ChatPeakMsg");
                var inputlength = $("#" + desktop + "teammessages").find(".msgSearchID").length;
                var SearchID = $("#" + desktop + "teammessages").find(".msgSearchID")[inputlength - 1];

                SearchID = $(SearchID).val();
                pageno = $("#" + desktop + "teammessages").find(".msgPageNo")[inputlength - 1];
                pageno = $(pageno).val();
                pageno = parseInt(pageno) - 1;
                //M.toast({ html: pageno },1000)
                if (pageno == 0 || pageno <= 0) {
                    $("#" + desktop + "teammessages").removeClass("onscrollmsgloading")
                    return false;
                }
                var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendtofeedchannelid");
                var CustomFriendListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
                if (CustomFriendListID != undefined) {
                    FeedChannelID = "0";
                }
                var PrevMDay = $("#" + desktop + "teammessages").find(".comp_msg:last").attr("MDay");
                var FeedID = $("#" + desktop + "teammessages").find(".comp_msg:last").attr("FeedID");
                
                $scope.GetAllMessages(FeedChannelID, SearchID, pageno, "", CustomFriendListID, "0","BottomMessages");

                if ($("#" + desktop + "teammessages").find(".comp_msg[MDay='" + PrevMDay + "'][FeedID='" + FeedID + "']").length > 0) {
                    $("#" + desktop + "teammessages").find(".comp_msg[MDay='" + PrevMDay + "'][FeedID='" + FeedID + "']").each(function (i) {
                        if (i != 0) {
                            $($("#" + desktop + "teammessages").find(".comp_msg[MDay='" + PrevMDay + "'][FeedID='" + FeedID + "']")[i]).remove();
                        }
                    });
                }

                var NewMDay = $(".comp_msg:last").attr("MDay");
                if (PrevMDay != NewMDay) {
                    $("#msgtime").addClass("ontranstop50pxblock");
                    $("#msgtime").find("span").html(NewMDay);
                    setTimeout(function () {
                        $("#msgtime").removeClass("ontranstop50pxblock");
                    }, 2000);

                }

                var msg_element_position = $(".chatmessage .msgPageNo.current_msges + div").position();
                var first_current_element_height = $(".chatmessage .msgPageNo.current_msges + div").height();
                //var msg_element_position_top = "";
                //if (msg_element_position != undefined) {
                //    msg_element_position_top = msg_element_position.top;
                //    var scrollpause = msg_element_position_top - first_current_element_height;
                //    var scrollpause_2ext = scrollpause - 10;
                //    $(this).scrollTop(scrollpause_2ext);
                //    var current_msg_value = $(".chatmessage .msgPageNo.current_msges").attr("value");
                //    var current_msg_value_prev = parseInt(current_msg_value) + 1;
                //    $(".chatmessage .msgPageNo").removeClass("current_msges")
                //    $('.chatmessage .msgPageNo[value="' + current_msg_value_prev + '"]').addClass("current_msges");

                //}
            }
        }
    };
    $("#DesktopChannelLists").scroll(function () {

        var windowheight = $(this).height();
        var documentheight = $(this).find(".getlength").height();
        var scrolltop = $(this).scrollTop();
        
        var x = windowheight + scrolltop + 5;
        var ele = $(this).find(".gotofeedsgroup:last").parent();
        var pos = $(ele)[0].getBoundingClientRect();
        var pageno = $(this).find(".gotofeedsgroup:last").attr("pageno");
        if (parseFloat(pos.top) <= $(window).height() && window.location.href.indexOf("/LeadIndex")==-1) {
        
            //M.toast({ html: "test" }, 1000)
            if ($rootScope.chat_refreshsuggested == 0 || $rootScope.chat_refreshsuggested == undefined) {
                $rootScope.chat_refreshsuggested = 1;
                pageno = parseInt(pageno) + 1;
                var FilterType=$scope.FilterType;
                if(!FilterType){
                    FilterType="";
                }
                $rootScope.RefreshFeedChannels(pageno, "20", FilterType);
                
            }
        }
        
    })
}


function GetTime() {
var result = "";
$.ajax({
type: "GET",
url: "/workplace/GetTime",
data: {},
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
$(document).on("click", ".forwardto", function (e) {
    var btnType = $(this).attr("btnType");
    var FeedID = $(this).attr("FeedID");
    if (btnType) {
        $("#DesktopForwardMessage").attr("FeedID",FeedID);
    }
    GetAllChatParticipants($(this).val(), "0", "1", "20");
    //SearchFriendsPartial($(this).val(), "0", "1");
    LoadForwardMessageScroll()
e.stopImmediatePropagation();
});
function LoadForwardMessageScroll() {
    $("#forwardmessage").scroll(function () {
        var windowheight = $("#forwardmessage").height();
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $("#forwardmessage").scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $scope.Participant_PageNo;
            var participanttypeid = 0;
            var SearchString = "";
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                GetAllChatParticipants(SearchString, participanttypeid, PageNo, "20");
            }
        }
    });
    $("#UserSelection").scroll(function () {
        var windowheight = $("#UserSelection").height();
        var documentheight = $(this).find(".model_content").height();
        var scrolltop = $("#UserSelection").scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $scope.Participant_PageNo;
            var participanttypeid = 0;
            var SearchString = "";
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                GetAllChatParticipants(SearchString, participanttypeid, PageNo, "20");
            }
        }
    })
}
$(document).on("keyup", ".txtSearchForwardFriends", function () {
    var SearchString = $(this).val();

    GetAllChatParticipants(SearchString, 0, 1, "20");
})
function SearchFriendsPartial(SearchString, Requested, FeedChannelParticipantTypeID, PageID, PageSize, SortOption) {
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
                $scope.usersallfriends = response.data;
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
                $scope.usersallfriends = $scope.usersallfriends.concat(response.data);
            }


        }
    });

}

}
$(document).on("click", "#DesktopForwardMessage", function () {
    var ForwardTo = $filter('filter')($scope.usersallfriends, { chkStatus: true });
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
    var ParticipantTypeID = $("#" + desktop + "SendMessage").attr("participanttypeid");
    var mediaFeedID = $(this).attr("FeedID");
    $.each(ForwardTo, function (i) {
        var FeedChannelID = ForwardTo[i].FeedChannel_ID;


        var Target_ID_Reply_Forward = "";
        if (AgentMode == "true" && ParticipantTypeID == "15") {
            Target_ID_Reply_Forward = $("#" + desktop + "SendMessage").attr("TargetID");
        }

        var pubnubchannel = "";
        
        if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
            pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
        }
        else {
            pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
        }
        if (ParticipantTypeID == "9" || ParticipantTypeID == "7" || ParticipantTypeID == "15") {
            pubnubchannel = FeedChannelID;
        }
        if (mediaFeedID) {
            Insert_Crm_Feed_Share(mediaFeedID, FeedChannelID, "", "4", "", Target_ID_Reply_Forward);
            SendMessage("Forward", mediaFeedID, User_FeedChannelID, FeedChannelID, "0", "1");
        }
        else {
            $(".selectedChatToForward:checked").each(function () {
                var FeedID = $(this).attr("FeedID");
                Insert_Crm_Feed_Share(FeedID, FeedChannelID, "", "4", "", Target_ID_Reply_Forward);
                SendMessage("Forward", FeedID, User_FeedChannelID, FeedChannelID, "0", "1");
            });
        }
        
        
    });
    $(this).removeAttr("FeedID");
    $(".divForwardChat").addClass("hide");
    $(".MessageInputDiv").removeClass("hide");
    $("#UserSelection").modal("close");
        
    
})
$(document).on("click", "#ForwardMessage[ShareTo!='ForwardContact']", function (e) {
    var ShareType = "";
    var TextMessage = "";
    var FeedID = $(".msgselectshadow").prev().attr("FeedID");
    if ($("#feedimgscreen").hasClass("open")) {
        ShareType = "Sharing Image Feed";
        FeedID = $("#feedimgscreen").attr("FeedID");
    }
    else if ($("#invitevialink").hasClass("open")) {
        ShareType = "Sharing Invite Link";
    }


    var SharedFeedLength = $(".msgselectshadow").parent().find(".shared").length;
    if (SharedFeedLength > 0) {
        FeedID = $(".msgselectshadow").parent().find(".shared").attr("FeedID");
    }
    if ($("#chat_image_show").hasClass("open")) {
        FeedID = $(".forwardto").attr("FeedID");
    }
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var FeedChannelID = "";
    var FeedObjectFilePath = $("#ForwardMessage").attr("FeedObjectFilePath");
    var FileName = $("#ForwardMessage").attr("FileName");

    var SendLink = $("#ForwardMessage").attr("SendLink");

    var FeedChannelGroupID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelGroupID");
    
    var AgentMode = $("#"+desktop+"SendMessage").attr("AgentMode");
    var ParticipantTypeID = $("#"+desktop+"SendMessage").attr("participanttypeid");

    

    if ($(".Forwardtofriends.select_img_link").length > 0) {
        $(".Forwardtofriends.select_img_link").each(function () {
            FeedChannelID = $(this).attr("FeedChannelID");


            var Target_ID_Reply_Forward = "";
            if (AgentMode == "true" && ParticipantTypeID == "15") {
                Target_ID_Reply_Forward = $("#"+desktop+"SendMessage").attr("TargetID");
            }

            
           

            var pubnubchannel = "";
            if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
            }
            else {
                pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
            }
            if (ShareType=="" && FeedID != undefined && FeedID != null && FeedID != "") {

                Insert_Crm_Feed_Share(FeedID, FeedChannelID, "", "4", "", Target_ID_Reply_Forward);
                SendMessage( "Forward", FeedID, User_FeedChannelID, FeedChannelID,"0","1");


                var FeedChannelLogo = $(this).attr("FeedChannelLogo");
                var FeedChannelGroupID = $(this).attr("contactid");

                var FeedChannelTitle = $(this).attr("full_name");
                $http.get("/workplace/GetUserInfo?ContactID=" + FeedChannelGroupID).then(function mySuccess(response) {
                    $scope.GetUserDetails = response.data;
                });
                $scope.crm_get_feed_starred_messages(FeedChannelID);
                crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);
                $scope.GetChatBackground(User_FeedChannelID);
                $scope.GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
                $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
                $(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
                $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
                $scope.MessageBoxUserProfileName = FeedChannelTitle;
                $(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
                $(".MessageBoxUserProfileName").html(FeedChannelTitle);
                $("#"+desktop+"SendMessage").attr("sendToFeedChannelID", FeedChannelID);
                $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
                $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
                $("#"+desktop+"SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
                $("#GroupMembers").html("");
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
                $(".typingstatus").addClass("d-none");
                $scope.isTyping = false;
                $(".PostFloat_Participant[btnType!='plus_btn']").hide();
                chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
                if (!AgentMode) {
                    AgentMode = "false";
                }
                else {
                    User_FeedChannelID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
                }

                var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                var CRMActivityChannelID=$("#" + desktop + "SendMessage").attr("CRMActivityChannelID");
                var FilterOnFeedChannelID=$("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
                
                var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID
                    + "&PubnubChannel=" + pubnub_FeedChannelID + "&AgentMode=" + AgentMode + "&EntityFeedChannelID=" + EntityFeedChannelID
                    + "&CRMActivityChannelID=" + CRMActivityChannelID + "&FilterOnFeedChannelID=" + FilterOnFeedChannelID + "#Intent;scheme=https";
                //alert(href);
                $(".SendContactToUser").attr("href", href);

            }
            else if (ShareType == "Sharing Image Feed" || SendLink != undefined || ShareType == "Sharing Invite Link") {
                TextMessage = FeedObjectFilePath;
                var FeedObjectTypeID = "30";
                if (ShareType == "Sharing Image Feed") {
                    TextMessage = $(".post-text[FeedID='" + FeedID + "']").html();
                }
                else if (ShareType == "Sharing Invite Link") {
                    TextMessage = $("#ForwardMessage").attr("codedurl");
                    //FeedObjectTypeID = "15";
                }

                var FeedByID = "1";
                var FeedVisibilityID = "4";
                var ApplicationFeedEventType_ID = "1";
                var Target_ID = "1";
                var BOTID = "0";
                var FeedByContactid = "";
                var Type = "MeesageFeed";
                var FeedIDToInsert=FeedID;
                var NewFeedID = "0";
                if (ShareType == "Sharing Image Feed" || ShareType == "Sharing Invite Link") {
                    NewFeedID=get_sequence_FeedID(1);
                    FeedIDToInsert=NewFeedID;
                }

                var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
                var LoginFeedChannel_ID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
                var feedbyfeedchannelid = "0";
                if (AgentMode == "true") {
                    FeedVisibilityID = "3";
                    feedbyfeedchannelid = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
                    Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
                    FeedByContactid = "";
                    ApplicationFeedEventType_ID = "0";

                }

                crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
                Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "", "0", "0", FeedIDToInsert, "1", "0", feedbyfeedchannelid, AgentMode);
                if (ShareType == "Sharing Image Feed") {

                    var FeedObjectFilePath = $("#AllSinglePhotos").find("img[FeedID='" + FeedID + "']").attr("src");
                    CopyImageFromOneFolderToSecond(FeedObjectFilePath.replace("https://cdn.grapevine.work/grapevine.work", ""), NewFeedID, FeedID, "31", "0");

                }
            }

        })
    }
    else {
        M.toast({ html: "Please select a contact" }, 1000);
    }

    $("#forwardmessage").modal("close");
    if (ShareType == "Sharing Image Feed") {
        return false;
    }
    $(".chatmessage .msg").removeClass("msgselected");
    $(".chatmessage .msg").find(".msgselectshadow").remove();
    $(".userchatheader").css("display", "flex");
    $(".msgeditheader").css("display", "none");

    var ParticipantTypeID = $(".GetAllGroups.selected").attr("ParticipantTypeID");


    var FeedTypeID = $(".GetAllGroups.selected").attr("FeedTypeID");
    var ObjectTypeID = $(".GetAllGroups.selected").attr("ObjectTypeID");
    var ButtonName = $(".GetAllGroups.selected").attr("ButtonName");
    if (ButtonName == "Activities" || ButtonName == "Media" || ButtonName == "Lists") {
        var ButtonID = $(".MediaChild[Parent='" + ButtonName + "']").attr("value");
        FeedTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("FeedTypeID");
        ObjectTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("ObjectTypeID");
        ParticipantTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("ParticipantTypeID");
    }


    GetHomePageGroups(ParticipantTypeID, FeedTypeID, ObjectTypeID, ButtonName, "0");

    e.stopImmediatePropagation();
});
 

var SelectedCohosts = [];
$(document).on("click", ".Forwardtofriends", function () {
    var checked = $(this).hasClass("select_img_link");
    var FeedChannelID = $(this).attr("FeedChannelID");
    var FeedChannelParticiapntTypeID = $(this).attr("FeedChannelParticiapntTypeID");
    var Full_Name = $(this).attr("full_name");
    var contactid = $(this).attr("contactid");
    var index = SelectedCohosts.findIndex(x => x.FeedChannelID == FeedChannelID);
    if (checked && index == -1) {
        SelectedCohosts.push({ Full_Name: Full_Name.split(" ")[0], FeedChannelID: FeedChannelID, contactid: contactid, FeedChannelParticiapntTypeID: FeedChannelParticiapntTypeID });
    }
    else {
        SelectedCohosts.splice(index, 1)
    }
    FeedChannelID = "";
    Full_Name = "";
    contactid = "";
    $.each(SelectedCohosts, function (i) {
        if (Full_Name == "") {
            Full_Name = SelectedCohosts[i].Full_Name;
            FeedChannelID = SelectedCohosts[i].FeedChannelID;
            contactid = SelectedCohosts[i].contactid;
        }
        else {
            Full_Name = Full_Name + ", " + SelectedCohosts[i].Full_Name;
            FeedChannelID = FeedChannelID + "," + SelectedCohosts[i].FeedChannelID;
            contactid = contactid + "," + SelectedCohosts[i].contactid;
        }
    });
    $("#TaggedForwardFriend").html(Full_Name);
    $("#TaggedForwardFriend").attr("FriendID", contactid);
    $("#TaggedForwardFriend").attr("FeedChannelID", FeedChannelID);
    $("#TaggedForwardFriends").html(Full_Name);
    $("#TaggedForwardFriends").attr("FriendID", contactid);
    $("#TaggedForwardFriends").attr("FeedChannelID", FeedChannelID);
    $(".SelectedCoHosts").val(Full_Name);
    $(".SelectedCoHosts").attr("FeedChannelID", FeedChannelID);
});

function crm_get_feed_getcommongroups(FeedChannelID1, FeedChannelID2) {
$http.get("/workplace/crm_get_feed_getcommongroups?FeedChannelID1=" + FeedChannelID1 + "&FeedChannelID2=" + FeedChannelID2).then(function mySuccess(response) {
$scope.GroupsInCommon = response.data;
})
}




function GetHomePageGroups(ParticipantTypeID, FeedTypeID, ObjectTypeID, ButtonName, LabelID, PageID, PageSize) {
var ContactID = $("#customer_applicant").val();
var EntityTypeID = $("#EntityTypeID").val();
var EntityID = $("#EntityID").val();
var SortBy = $("#SortItems").find(".sortby:checked").attr("SortType");

var ParticipantType = ButtonName;

var StarredFeed = "";
var FeedLabelID = "";
var SearchString = "";
ParticipantType = "Your " + ButtonName;
if (ButtonName == "Starred Messages") {
StarredFeed = "1";
FeedLabelID = "0";
}
else if (ButtonName == "Labelled Messages") {
StarredFeed = "0";
FeedLabelID = LabelID;
}
else if (ButtonName == "Messages") {
SearchString = $(".SearchChatFeedChannels").val();
}
else {
StarredFeed = "0";
FeedLabelID = "0";
}
if (PageID == "" || PageID == undefined || PageID == null) {
PageID = "1";
}
if (PageSize == "" || PageSize == undefined || PageSize == null) {
PageSize = "20";
}

if ($('#activities').is(':visible')) {
SearchString = $('#activities').find("#filterchannel").val();
}



GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, ParticipantTypeID, SortBy, "", SearchString, FeedTypeID, ObjectTypeID, ButtonName, StarredFeed, FeedLabelID, PageID, PageSize);

$(".ParticipantTypes").html(ParticipantType);
$(".GetSortItems[grouplist='GroupPopUp']").attr("ParticipantTypeID", ParticipantTypeID);
if ($(".GetAllGroups.selected").length > 0) {
$(".PostFloat_Participant[btnType!='plus_btn']").removeClass("d-none");
}

}
function GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, ParticipantTypeID, SortBy, GroupList, SearchString, FeedTypeID, ObjectTypeID, ButtonName, StarredFeed, FeedLabelID, PageID, PageSize) {
if (ParticipantTypeID == "16") {
ParticipantTypeID = "0";
}
if (PageID == undefined || PageID == "") {
PageID = "1";
}

if (PageSize == undefined || PageSize == "") {
PageSize = "20";
}

$http.get("/workplace/GetAllPrefrencesGroupList?ContactID=" + ContactID + "&EntityTypeID=" + EntityTypeID + "&EntityID=" + EntityID + "&ParticipantTypeID=" + ParticipantTypeID + "&SortBy=" + SortBy + "&SearchString=" + SearchString + "&FeedTypeID=" + FeedTypeID + "&ObjectTypeID=" + ObjectTypeID + "&StarredFeed=" + StarredFeed + "&FeedLabelID=" + FeedLabelID + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
refreshsuggested = 0;
var LabelledFrom = $(".StarredMessageChannel").attr("LabelledFrom");
if (LabelledFrom == "Preferences" || LabelledFrom == undefined) {
if (PageID == "1") {
$scope.GetAllGroupsAndPages = response.data;
}
else {
slidercount = 0;
refreshsuggested = 0;
$("body").removeClass("bottomloader");
$scope.GetAllGroupsAndPages._Feed_Channel_List = $scope.GetAllGroupsAndPages._Feed_Channel_List.concat(response.data._Feed_Channel_List);
}

}
else if (LabelledFrom == "ChatInbox") {
if (PageID == "1") {
$scope.AllLabelledChats = response.data;
}
else {
refreshsuggested = 0;
$("body").removeClass("bottomloader");
$scope.AllLabelledChats._Feed_Channel_List = $scope.AllLabelledChats._Feed_Channel_List.concat(response.data._Feed_Channel_List);
}

}



$(".pageloader").removeClass("showloader");
if (GroupList == "Grouptab") {
}
else {
$("#GroupAndPages").attr("ParticpantTypeID", ParticipantTypeID);

}
$("a[feedchannellogo='{{x.FeedChannelLogo}}']").addClass("hide");
setTimeout(function () {
if (ButtonName == "Messages" || ButtonName == "Starred Messages" || ButtonName == "Labelled Messages") {
$(".AudioCallTouserChat").removeClass("hide");
$(".VideoCallTouserChat").removeClass("hide");
$(".ParticipantMessage").removeClass("hide");
$(".RefreshAllgroups").children().removeClass("fa-spin");
if (ButtonName == "Starred Messages") {
$(".gotofeedsgroup").attr("href", "#starredchatmsg_grapevinechat");
$(".gotofeedsgroup").addClass("GetChannelsStarredMessages");
$(".gotofeedsgroup").addClass("modal-trigger");
$(".GetChannelsStarredMessages").removeClass("gotofeedsgroup");
$(".GetChannelsStarredMessages").attr("MsgsOf", "Starred");
}
if (ButtonName == "Labelled Messages") {
$(".gotofeedsgroup").addClass("GetChannelsStarredMessages");

$(".GetChannelsStarredMessages").removeClass("gotofeedsgroup");
$(".GetChannelsStarredMessages").attr("MsgsOf", "Labelled");
$(".GetChannelsStarredMessages").attr("FeedLabelID", FeedLabelID);
}
ShowOnlineUser();
}
else {
$(".ParticipantMessage").addClass("hide");
$(".AudioCallTouserChat").addClass("hide");
$(".VideoCallTouserChat").addClass("hide");
}
}, 1000)

});
}

$(document).on("change", "#" + desktop + "SendFileToUser", function () {
    resizePhotos(this).then((response) => {
        var TextMessage = $("#" + desktop + "TextMessage").val();
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");

    var CustomListID = $("#"+desktop+"SendMessage").attr("sendToCustomListID");
    var FeedChannelGroupID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelGroupID");
    var ParticipantTypeID = $("#"+desktop+"SendMessage").attr("participanttypeid");
    var pubnubchannel = "";
    var FeedVisibilityID = "4";
    if (CustomListID != undefined) {
        FeedChannelID = "0";
        FeedChannelGroupID = "0";
        FeedVisibilityID = "8";
        pubnubchannel = CustomListID;
    }
    else {
        if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
            pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
        }
        else {
            pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
        }

    }
    if (ParticipantTypeID != "1") {
        pubnubchannel = FeedChannelID;
    }

    if (CustomListID != undefined) {
        pubnubchannel = CustomListID;
        FeedChannelID = "0";
        FeedChannelGroupID = "0";

    }
    var FeedObjectTypeID = "1";
    var FeedObjectFilePath = "";
    var FeedByID = "1";

    var ApplicationFeedEventType_ID = "1";
    var Target_ID = "1";
    var BOTID = "0";
    var FeedByContactid = "";
    var Type = "MeesageFeed";
    var fileUpload = $("#" + desktop + "SendFileToUser").get(0);
    var files = fileUpload.files;
    var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);

    var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
    var LoginFeedChannel_ID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
    var feedbyfeedchannelid = $scope.LogUserDetail.LoginFeedChannelID;
    if (AgentMode == "true") {
        FeedVisibilityID = "3";
        feedbyfeedchannelid = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
        Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
        FeedByContactid = "";
        ApplicationFeedEventType_ID = "0";

    }
    if (files.length > 0) {
        var FeedID = get_sequence_FeedID(1);
        crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
            Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", "0", CustomListID, FeedID, "0","",feedbyfeedchannelid,AgentMode);
        var url = uploadfiles(FeedID, FeedChannelID, "File", pubnubchannel,User_FeedChannelID,FeedChannelID,ParticipantTypeID);
        crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, "10", FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID,
            FeedByContactid, "", Type, "", "", "1", "File", "0", "0", CustomListID, FeedID, "1", "", feedbyfeedchannelid, AgentMode);
        if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
            if (TextMessage != "" && (isBlocked == "0" || isBlocked == undefined)) {
                SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID, "0");


            }
            else {
                if (isBlocked == "0" || isBlocked == undefined) {


                    SendMessageNotification(User_FeedChannelID, pubnubchannel, "Document", "", FeedID, "0");
                }
            }
        }
        else {
            if (TextMessage == "") {
                TextMessage = "Document";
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


        $("#" + desktop + "TextMessage").val("");
    }

});
    });
$(document).on("click", ".VideoCallTouser", function (e) {
var user_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendtofeedchannelid");
window.location.href = "intent://CheckPermission#Intent;scheme=http;";
$(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
$("#videocallwith_option").modal("open");
e.stopImmediatePropagation();
});
$(document).on("click", ".AudioCallToUser", function (e) {
var user_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendtofeedchannelid");
window.location.href = "intent://CheckPermission#Intent;scheme=http;";
$(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
$("#audiocallwith_option").modal("open");
e.stopImmediatePropagation();
});
$(document).on("click", ".AudioCallTouserChat", function (e) {
    var user_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var FeedChannelID = $(this).attr("FeedChannelID");
    
    var FeedID = $(this).attr("FeedID");
    if (!FeedID) {
        FeedID = "0";
    }
    $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
    $(".StartAudioCall").attr("FeedID", FeedID);
    window.location.href = "intent://CheckPermission#Intent;scheme=http;";
    e.stopImmediatePropagation();
});
$(document).on("click", ".VideoCallTouserChat", function (e) {
    var user_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var FeedChannelID = $(this).attr("FeedChannelID");
    var FeedID = $(this).attr("FeedID");
    if (!FeedID) {
        FeedID = "0";
    }
    $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
    $(".StartVideoCall").attr("FeedID", FeedID);
    window.location.href = "intent://CheckPermission#Intent;scheme=http;";
    e.stopImmediatePropagation();
});
$(document).on("click", ".StartVideoCall", function (e) {
var user_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var FeedChannelID = $(this).attr("FeedChannelID");
var FeedID = $(this).attr("FeedID");
var ApplicationFeedEventType_ID = "1";
var Target_ID = "1";
var BOTID = "0";
var FeedByContactid = "";
var Calltype = "Single";
if (!FeedID) {
    FeedID = get_sequence_FeedID(1);
    crm_Insert_Feed_Post(FeedChannelID, "0", "Video Call(Incoming)", "1", "2", "4", ApplicationFeedEventType_ID, Target_ID, BOTID, $("#customer_applicant").val(), "",
        "MeesageFeed", "", "", "1", "Text", "0", "0", "0", FeedID, "1");
}
else {
    if (FeedChannelID.indexOf(",") != -1) {
        Calltype = "Group";
    }
}

    //crm_insert_feed_call_Messages("102", user_FeedChannelID, FeedChannelID);
crm_insert_feed_call_Messages("102", user_FeedChannelID, "O", FeedID);
var arr_FeedChannelID = FeedChannelID.split(",");

$.each(arr_FeedChannelID, function (i) {
    crm_insert_feed_call_Messages("102", arr_FeedChannelID[i], "I", FeedID);
})

var StartDate = today.toShortFormat();

var FormatAmPm = formatAMPM(new Date());
StartDate = StartDate + " " + FormatAmPm;
var Signal = "";
var media_server = "";
var Upto = $(this).attr("Upto");
if (Upto == "5") {
 Signal = "!101.VCS." + FeedChannelID + ".nonms." + FeedID;
media_server = "nonms";
}
else {
 Signal = "!101.VCS." + FeedChannelID + ".ms." + FeedID;
media_server = "ms";
}
VideoCalluser(user_FeedChannelID, FeedChannelID, FeedID, Signal, StartDate, "Admin", media_server,Calltype);
//window.location.href = "intent://CallingToUser#Intent;scheme=http;";
e.stopImmediatePropagation();
});
$(document).on("click", ".StartAudioCall", function (e) {
var user_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var FeedChannelID = $(this).attr("FeedChannelID");
var FeedID = $(this).attr("FeedID");
var ApplicationFeedEventType_ID = "1";
var Target_ID = "1";
var BOTID = "0";
var FeedByContactid = "";
    var Calltype="Single";
if (!FeedID) {
    FeedID = get_sequence_FeedID(1);
    crm_Insert_Feed_Post(FeedChannelID, "0", "Audio Call(Incoming)", "1", "2", "4", ApplicationFeedEventType_ID, Target_ID, BOTID, $("#customer_applicant").val(), "",
        "MeesageFeed", "", "", "1", "Text", "0", "0", "0", FeedID, "1");
}
else {
    if (FeedChannelID.indexOf(",") != -1) {
        Calltype = "Group";
    }
}
 
    //crm_insert_feed_call_Messages("202", user_FeedChannelID, FeedChannelID);
crm_insert_feed_call_Messages("202", user_FeedChannelID, "O", FeedID);
var arr_FeedChannelID = FeedChannelID.split(",");

$.each(arr_FeedChannelID, function (i) {
    crm_insert_feed_call_Messages("202", arr_FeedChannelID[i], "I", FeedID);
})

var StartDate = today.toShortFormat();
var Upto = $(this).attr("Upto");
var FormatAmPm = formatAMPM(new Date());
StartDate = StartDate + " " + FormatAmPm;
var Signal = "";
var media_server = "";
if (Upto == "10") {
Signal = "!201.ACS." + FeedChannelID + ".nonms." + FeedID;
media_server = "nonms";
}
else {
Signal = "!201.ACS." + FeedChannelID + ".ms." + FeedID;
media_server = "ms";
}
VideoCalluser(user_FeedChannelID, FeedChannelID, FeedID, Signal, StartDate, "Admin", media_server,Calltype);
//window.location.href = "intent://CallingToUser#Intent;scheme=http;";
e.stopImmediatePropagation();
});
function crm_insert_feed_call_Messages(ProtocolID, FeedChannelID, Direction,CallFeedID) {
    var FeedID = "0";
    $.ajax({
        type: "GET",
        url: "/workplace/crm_insert_feed_call_Messages",
        data: { ProtocolID: ProtocolID, FeedChannelID: FeedChannelID, Direction: Direction, CallFeedID: CallFeedID },
        async: false,
        success: function (response) {
            FeedID = response.split("-");
            FeedID = FeedID[0];
        }
    });
    return FeedID;
}
function VideoCalluser(user_FeedChannelID, FeedChannelID, FeedID, Signal, StartDate, MyRole, media_server, Calltype) {
    $(".SendMessageToLive").attr("Fromuuid", FeedChannelID);
    $(".SendMessageToLive").attr("VideoType", Signal);
    $('#gravine_browser').addClass("thermal_window");
    $('#gravine_browser').attr("thermal_window_name", "audiocall");
    $('#gravine_browser').modal("open");
    if (Signal.indexOf("!101.VCS") != -1) {
        window.location.href = "intent://SpeakerOn#Intent;scheme=http;";
    }
    else {
        window.location.href = "intent://SpeakerOff#Intent;scheme=http;";
    }
    if (!Calltype) {
        Calltype = "Single";
    }
    var Description = $("#LiveSessionDescription").val();
    //window.location.href = "/Grapevine/VideoCall.html?MyFeedChannelID=" + user_FeedChannelID + "&UserFeedChannelID=" + FeedChannelID + "&MyRole=" + MyRole + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate + "&LiveSessionDescription=" + Description + "&media_server=" + media_server + "&Calltype=" + Calltype;
    $("iframe[name=gravine_browser]").attr("src", "/Grapevine/VideoCall.html?MyFeedChannelID=" + user_FeedChannelID + "&UserFeedChannelID=" + FeedChannelID + "&MyRole=" + MyRole + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate + "&LiveSessionDescription=" + Description + "&media_server=" + media_server + "&Calltype=" + Calltype);
    //$("body").css("overflow", "hidden");
    $('.gravine_browser').click(function () {
        if ($(this).hasClass("floatmodal")) {
            $('.gravine_browser').removeClass("floatmodal");
        }


    })
    document.getElementById('gravine_browser_iframe').onload = function () {

        var close_video1 = $("iframe[name=gravine_browser]").contents().find("#close-video1");
        var reject_call = $("iframe[name=gravine_browser]").contents().find("#reject-call");
        var close_video = $("iframe[name=gravine_browser]").contents().find("#close-video");
        var remote_video = $("iframe[name=gravine_browser]").contents().find("#Slidervideos");
        var MinimizeScreen = $("iframe[name=gravine_browser]").contents().find("#MinimizeScreen");
        var reject_audio_call = $("iframe[name=gravine_browser]").contents().find("#reject-audio-call");
        var close_audio_video = $("iframe[name=gravine_browser]").contents().find("#close-audio");
        var CloseByNotify = $("iframe[name=gravine_browser]").contents().find("#CloseByNotify");
        $(CloseByNotify).click(function () {
            $('#gravine_browser').modal("close");
            $("iframe[name=gravine_browser]").html("")
            $("iframe[name=gravine_browser]").removeAttr("src");
            $("body").css("overflow", "scroll");
           
            if (!isMobile.any()) {
                var myAudio = $(".audio_self_player")[0];
                myAudio.pause();
                myAudio.currentTime = 0;
            }
            else {
                window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
            }
            
        });
        $(MinimizeScreen).click(function () {
            $('#gravine_browser').addClass("floatmodal");
        });
        $(remote_video).click(function () {
            $('.gravine_browser').removeClass("floatmodal");
        });

        $(close_video1).click(function () {
            $('#gravine_browser').modal("close");
            $("iframe[name=gravine_browser]").html("")
            $("iframe[name=gravine_browser]").removeAttr("src");
            $("body").css("overflow", "scroll");
            if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1) {
                if (Signal.indexOf("!101.VCS") != -1) {
                    Signal = "#103.VCR." + FeedChannelID;
                }
                else {
                    Signal = "#203.ACR." + FeedChannelID;
                }
                SendMessageNotification(user_FeedChannelID, FeedChannelID, "", Signal, FeedID, "0");
            }

        });
        $(close_video).click(function () {
            $('#gravine_browser').modal("close");
            $("iframe[name=gravine_browser]").html("")
            $("iframe[name=gravine_browser]").removeAttr("src");
            $("body").css("overflow", "scroll");
        });
        $(reject_call).click(function () {
            $('#gravine_browser').modal("close");
            $("iframe[name=gravine_browser]").html("")
            $("iframe[name=gravine_browser]").removeAttr("src");
            $("body").css("overflow", "scroll");
        })
        $(close_audio_video).click(function () {
            $('#gravine_browser').modal("close");
            $("iframe[name=gravine_browser]").html("")
            $("iframe[name=gravine_browser]").removeAttr("src");
            $("body").css("overflow", "scroll");
        });
        $(reject_audio_call).click(function () {
            $('#gravine_browser').modal("close");
            $("iframe[name=gravine_browser]").html("")
            $("iframe[name=gravine_browser]").removeAttr("src");
            $("body").css("overflow", "scroll");
        })

    };



    //var Message = $("#user_name").val();


    //if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1) {
    //    if (Signal.indexOf("!101.VCS") != -1) {
    //        Message = "Incoming video call from " + Message;
    //    }
    //    else {
    //        Message = "Incoming audio call from " + Message;
    //    }
    //    SendMessageNotification(user_FeedChannelID, FeedChannelID, Message, Signal.replace("!", "#"), FeedID, "0");
    //}


}

function VideoCalluserMediaServer(user_FeedChannelID, FeedChannelID, FeedID, Signal, StartDate, MyRole) {
$(".SendMessageToLive").attr("Fromuuid", FeedChannelID);
$(".SendMessageToLive").attr("VideoType", Signal);
$('#gravine_browser').addClass("thermal_window");
$('#gravine_browser').attr("thermal_window_name", "audiocall");
$('#gravine_browser').attr("thermal_window_name", "audiocall");
$('#gravine_browser').modal("open");
var Description = $("#LiveSessionDescription").val();
$("iframe[name=gravine_browser]").attr("src", "/workplace/VideoCallWithServer?MyFeedChannelID=" + user_FeedChannelID + "&UserFeedChannelID=" + FeedChannelID + "&MyRole=" + MyRole + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate + "&LiveSessionDescription=" + Description);
$("body").css("overflow", "hidden");
$('.gravine_browser').click(function () {
if ($(this).hasClass("floatmodal")) {
$('.gravine_browser').removeClass("floatmodal");
}

})
document.getElementById('gravine_browser_iframe').onload = function () {

var close_video1 = $("iframe[name=gravine_browser]").contents().find("#close-video1");
var reject_call = $("iframe[name=gravine_browser]").contents().find("#reject-call");
var close_video = $("iframe[name=gravine_browser]").contents().find("#close-video");
var remote_video = $("iframe[name=gravine_browser]").contents().find("#Slidervideos");

var MinimizeScreen = $("iframe[name=gravine_browser]").contents().find("#MinimizeScreen");
var reject_audio_call = $("iframe[name=gravine_browser]").contents().find("#reject-audio-call");
var close_audio_video = $("iframe[name=gravine_browser]").contents().find("#close-audio");
var CloseByNotify = $("iframe[name=gravine_browser]").contents().find("#CloseByNotify");
var MinimizeFrame = $("iframe[name=gravine_browser]").contents().find("#MinimizeFrame");
if (Signal.indexOf("MEET") != -1) {
var Meetingremotevideo = $("iframe[name=gravine_browser]").contents().find("#Meeting-remote-video");
$(Meetingremotevideo).click(function () {
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").html("")
$("iframe[name=gravine_browser]").removeAttr("src");
$("body").css("overflow", "scroll");
window.location.href = "intent://EndCall#Intent;scheme=http;";
});
}
$(MinimizeFrame).click(function () {
$('#gravine_browser').removeClass("floatmodal");
});
$(CloseByNotify).click(function () {
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").html("")
$("iframe[name=gravine_browser]").removeAttr("src");
$("body").css("overflow", "scroll");
window.location.href = "intent://EndCall#Intent;scheme=http;";
});
$(MinimizeScreen).click(function () {
$('#gravine_browser').addClass("floatmodal");
});
$(remote_video).click(function () {
$('.gravine_browser').removeClass("floatmodal");
});

$(close_video1).click(function () {
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").html("")
$("iframe[name=gravine_browser]").removeAttr("src");
$("body").css("overflow", "scroll");

if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1) {
if (Signal.indexOf("!101.VCS") != -1) {
Signal = "#103.VCR." + FeedChannelID;
}
else {
Signal = "#203.ACR." + FeedChannelID;
}
SendMessageNotification(user_FeedChannelID, FeedChannelID, "", Signal, FeedID, "0");
}
window.location.href = "intent://EndCall#Intent;scheme=http;";
});
$(close_video).click(function () {
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").html("")
$("iframe[name=gravine_browser]").removeAttr("src");
$("body").css("overflow", "scroll");
window.location.href = "intent://EndCall#Intent;scheme=http;";

});
$(reject_call).click(function () {
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").html("")
$("iframe[name=gravine_browser]").removeAttr("src");
$("body").css("overflow", "scroll");
window.location.href = "intent://EndCall#Intent;scheme=http;";
})
$(close_audio_video).click(function () {
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").html("")
$("iframe[name=gravine_browser]").removeAttr("src");
$("body").css("overflow", "scroll");
window.location.href = "intent://EndCall#Intent;scheme=http;";
});
$(reject_audio_call).click(function () {
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").html("")
$("iframe[name=gravine_browser]").removeAttr("src");
$("body").css("overflow", "scroll");
window.location.href = "intent://EndCall#Intent;scheme=http;";
})

};

var Message = $("#user_name").val();
Message = "Incoming video call from " + Message;
if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1) {
SendMessageNotification(user_FeedChannelID, FeedChannelID, Message, Signal.replace("!", "#"), FeedID, "0");
}


}


$(document).on("change", "#" + desktop + "SendImagesToUser", function () {
    var name = [];
    var path = [];
    var id = $(this).attr("id");
    resizePhotos(this).then((response) => {
    $(".BigImageShow").html("");
    $(".sliderimgshow").html("");
   

   
    var isVideo = false;
    var photo_arr = [];
    for (var i = 0; i < $("#" + id).get(0).files.length; ++i) {
        name.push($("#" + id).get(0).files[i].name);
        path.push(URL.createObjectURL($("#" + id).get(0).files[i]));
        var type=$("#" + id).get(0).files[i].type;
        if (type == "video/mp4") {
            isVideo = true;
            UploadImageVideoFiles("Chat");

            break;
        }
        photo_arr.push({ imgurl: URL.createObjectURL($("#" + id).get(0).files[i]), caption: "" });
       
        //draimgbig(URL.createObjectURL($("#" + id).get(0).files[i]));
        //if (i == 0) {
        //    $(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
        //}
        //$(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");
        if (!isVideo) {
            $(".showon_galleryimgscreen > img:first-child").addClass("active");
        }
        
    }
    if (photo_arr.length > 0) {
        var res = GrpvImgEditing(photo_arr);
        res.then(function (value) {
            if (value.sts == true) {
                // value.img
                var imgdata = value.img[0].imgurl;
                var caption = value.img[0].caption;

            }


        });
    }
    if (!isVideo) {
        $("#gallerysendpick").modal("open");
        setTimeout(function () {
            $("#SendImages").attr("UploadTo", "Chat");
        }, 1000);
    }
});
 });

 function UploadFileThroughPastingFile(file,fileType) {
     var TextMessage = $("#" + desktop + "TextMessage").val();
     var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
     var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
     var CustomListID = $("#"+desktop+"SendMessage").attr("sendToCustomListID");
     var FeedChannelGroupID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelGroupID");
     var ParticipantTypeID = $("#"+desktop+"SendMessage").attr("participanttypeid");

     var pubnubchannel = "";
     var FeedVisibilityID = "4";
     if (CustomListID != undefined) {
         pubnubchannel = CustomListID;
         FeedChannelID = "0";
         FeedChannelGroupID = "0";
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
     if (ParticipantTypeID != "1") {
         pubnubchannel = FeedChannelID;
     }
     if (CustomListID != undefined) {
         pubnubchannel = CustomListID;
         FeedChannelID = "0";
         FeedChannelGroupID = "0";

     }
     var FeedObjectTypeID = "13";
     var FeedObjectFilePath = "";
     var FeedByID = "1";

     var ApplicationFeedEventType_ID = "1";
     var Target_ID = "1";
     var BOTID = "0";
     var FeedByContactid = "";
     var Type = "MeesageFeed";
     var FeedID = get_sequence_FeedID(1);
     var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);

     var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
     var LoginFeedChannel_ID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
     var feedbyfeedchannelid = $scope.LogUserDetail.LoginFeedChannelID;
     if (AgentMode == "true") {
         FeedVisibilityID = "3";
         feedbyfeedchannelid = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
         Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
         FeedByContactid = "";
         ApplicationFeedEventType_ID = "0";

     }

     crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
         Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", "0", CustomListID, FeedID, "1","",feedbyfeedchannelid,AgentMode);
     //var url = uploadfiles(FeedID, FeedChannelID, "Audio", pubnubchannel);
     var files = [];
     var extn=[]
     var fileData = new FormData();
     var file_name = "";
     var FileSize = file.size;
     var fname = file.name;
     extn.push(fname.split('.')[1]);
     fileData.append(fname, file);
     if (FileSize > 100000) {
         $("#filedownload_progress").modal("open");
     }
     var url = "";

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
                 var duration = "0.0";
                 var ImageFileLength = response[i].ImageFileLength;
                 var FeedObjectTypeID = response[i].FeedObjectTypeID;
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
                 var uploadto = $("#SendImages").attr("UploadTo");
                 var ActivityID = $("#SendImages").attr("ActivityID");
                 if (uploadto == "StoryWithPoll") {
                     FeedObjectTypeID = "17";
                     $.ajax({
                         type: "GET",
                         url: "/workplace/UpdatePollImageActivityTypeID",
                         data: { FeedObjectTypeID: "17", ActivityImagePath: url.replace("https://cdn.grapevine.work/grapevine.work", ""), ActivityID: ActivityID, FeedID: FeedID },
                         async: false,
                         success: function () {

                         }

                     })
                 }
                 UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);


             });

             $(".pageloader").removeClass("showloader");
             var CustomFriendListID = $("#"+desktop+"SendMessage").attr("sendToCustomListID");
             var isBlocked = $("#"+desktop+"SendMessage").attr("isBlocked");
             

             if (CustomFriendListID != undefined) {
                 FeedChannelID = "0";

             }
             else {

                 SendMessage(fileType, FeedID,User_FeedChannelID,FeedChannelID,CustomFriendListID,ParticipantTypeID);

             }
             $scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
             
             if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
                 if (TextMessage != "" && (isBlocked == "0" || isBlocked == undefined)) {
                     SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID);


                 }
                 else {
                     if (isBlocked == "0" || isBlocked == undefined) {


                         SendMessageNotification(User_FeedChannelID, pubnubchannel, "Audio", "", FeedID);
                     }
                 }
             }
             else {
                 if (TextMessage == "") {
                     TextMessage = "Audio";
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
         }
     });


    

     $("#" + desktop + "TextMessage").val("");
 }
 function UploadAudioFiles(type) {
     var TextMessage = $("#" + desktop + "TextMessage").val();
     var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
     var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
     var CustomListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
     var FeedChannelGroupID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelGroupID");
     var ParticipantTypeID = $("#" + desktop + "SendMessage").attr("participanttypeid");

     var pubnubchannel = "";
     var FeedVisibilityID = "4";
     if (CustomListID != undefined) {
         pubnubchannel = CustomListID;
         FeedChannelID = "0";
         FeedChannelGroupID = "0";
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
     if (ParticipantTypeID != "1") {
         pubnubchannel = FeedChannelID;
     }
     if (CustomListID != undefined) {
         pubnubchannel = CustomListID;
         FeedChannelID = "0";
         FeedChannelGroupID = "0";

     }
     var FeedObjectTypeID = "13";
     var FeedObjectFilePath = "";
     var FeedByID = "1";

     var ApplicationFeedEventType_ID = "1";
     var Target_ID = "1";
     var BOTID = "0";
     var FeedByContactid = "";
     var Type = "MeesageFeed";
     var FeedID = get_sequence_FeedID(1);
     var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);


     var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
     var LoginFeedChannel_ID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
     var feedbyfeedchannelid = $scope.LogUserDetail.LoginFeedChannelID;
     if (AgentMode == "true") {
         FeedVisibilityID = "3";
         feedbyfeedchannelid = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
         Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
         FeedByContactid = "";
         ApplicationFeedEventType_ID = "0";

     }

     crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
         Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", "0", CustomListID, FeedID, "0", "", feedbyfeedchannelid, AgentMode);
     var url = uploadfiles(FeedID, FeedChannelID, type, pubnubchannel, User_FeedChannelID, FeedChannelID, ParticipantTypeID);

     crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
         Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", "0", CustomListID, FeedID, "1", "", feedbyfeedchannelid, AgentMode);

     if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
         if (TextMessage != "" && (isBlocked == "0" || isBlocked == undefined)) {
             SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID);


         }
         else {
             if (isBlocked == "0" || isBlocked == undefined) {


                 SendMessageNotification(User_FeedChannelID, pubnubchannel, "Audio", "", FeedID);
             }
         }
     }
     else {
         if (TextMessage == "") {
             TextMessage = "Audio";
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
 }
 $(document).on("change", "#" + desktop + "SendAudioToUser", function () {
     UploadAudioFiles("Audio")
 });
 var timeinterval;
 var isPaused = false;
 function interval() {
     var timer2 = "00:00";
     timeinterval = setInterval(function () {

         if (!isPaused) {
             var timer = timer2.split(':');
             //by parsing integer, I avoid all extra string processing
             //var hours = parseInt(timer[0], 10);
             var minutes = parseInt(timer[0], 10);
             var seconds = parseInt(timer[1], 10);
             seconds++;
             // minutes = (seconds > 0) ? minutes++ : minutes;

             //if (minutes < 0) clearInterval(interval);
             seconds = (seconds < 0) ? 59 : seconds;
             seconds = (seconds < 10) ? '0' + seconds : seconds;
             if (seconds > 59) {
                 seconds = 00;
                 minutes++;
             }
             if (minutes > 59) {
                 minutes = 00;
                 //hours++;
             }
             //minutes = (minutes < 10) ?  minutes : minutes;
             if (minutes < 10) {
                 minutes = 0 + "" + minutes;
             }
             //if (hours < 10) {
             //    hours = 0 + "" + hours;
             //}
             var time = minutes + ":" + seconds;
             $('.timer_count').html(time);
             timer2 = minutes + ":" + seconds;
         }
         
         //$("#reject-call").attr("time",timer2);
     }, 1000);
 }
 var WebRecordedaudioData;
    var CanUpload=false;
 $(document).on("click", ".ShowAudioRecording", function () {
     var btnType = $(this).attr("btnType");
     var mediaRecorder;
     if (btnType == "Show") {
         let audioIN = { audio: true };
         //  audio is true, for recording

         // Access the permission for use
         // the microphone
         navigator.mediaDevices.getUserMedia(audioIN)

           // 'then()' method returns a Promise
           .then(function (mediaStreamObj) {
               interval();
               // Connect the media stream to the
               // first audio element
               let audio = document.querySelector('audio');
               //returns the recorded audio via 'audio' tag

               // 'srcObject' is a property which
               // takes the media object
               // This is supported in the newer browsers
               if ("srcObject" in audio) {
                   audio.srcObject = mediaStreamObj;
               }
               else {   // Old version
                   audio.src = window.URL
                     .createObjectURL(mediaStreamObj);
               }

               // It will play the audio
               audio.onloadedmetadata = function (ev) {

                   // Play the audio in the 2nd audio
                   // element what is being recorded
                   audio.play();
               };

               // Start record
               let start = document.getElementById(desktop+'btnStart');

               // Stop record
               let stop = document.getElementById(desktop + 'btnStop');
               let Delete = document.getElementById(desktop + 'btnDelete');

               let Resume = document.getElementById(desktop + 'btnResume');

               let pause = document.getElementById(desktop + 'btnPause');

               // 2nd audio tag for play the audio
               let playAudio = document.getElementById('audioPlay');

               // This is the main thing to recorded
               // the audio 'MediaRecorder' API
               mediaRecorder = new MediaRecorder(mediaStreamObj);
               // Pass the audio stream

               // Start event
               //start.addEventListener('click', function (ev) {
               mediaRecorder.start();
               // console.log(mediaRecorder.state);
               //})
               pause.addEventListener('click', function (ev) {
                   isPaused = true;
                   mediaRecorder.pause();
                   // console.log(mediaRecorder.state);
               });
               Resume.addEventListener('click', function (ev) {
                   isPaused = false;
                   mediaRecorder.resume();
                   // console.log(mediaRecorder.state);
               });
               // Stop event
               stop.addEventListener('click', function (ev) {
                   clearInterval(timeinterval);
                   CanUpload = true;
                   mediaRecorder.stop();
                   // console.log(mediaRecorder.state);
               });

               Delete.addEventListener('click', function (ev) {
                   $("#" + desktop + "AudioRecording").addClass("hide");
                   $("." + desktop + "AudioRecordingDiv").addClass("hide");
                   clearInterval(timeinterval);
                   CanUpload = false;
                   mediaRecorder.stop();
                   if (desktop) {
                       $(".SendMessageDiv").removeClass("hide");
                   }
                   else {
                       $(".msgchatcontentbox").removeClass("hide");
                   }
                   clearInterval(timeinterval);
                   CanUpload = false;
                   mediaRecorder.stop();
                   // console.log(mediaRecorder.state);
               });

               // If audio data available then push
               // it to the chunk array
               mediaRecorder.ondataavailable = function (ev) {
                   dataArray.push(ev.data);
               }

               // Chunk array to store the audio data
               let dataArray = [];

               // Convert the audio data in to blob
               // after stopping the recording
               mediaRecorder.onstop = function (ev) {
                   $("#" + desktop + "AudioRecording").addClass("hide");
                   $("." + desktop + "AudioRecordingDiv").addClass("hide");
                   if (desktop) {
                       $(".SendMessageDiv").removeClass("hide");
                   }
                   else {
                       $(".msgchatcontentbox").removeClass("hide");
                   }
                   mediaStreamObj.getTracks().forEach(function (track) {
                       track.stop();
                   });
                   if (CanUpload) {
                       // blob of type mp3
                       WebRecordedaudioData = new Blob(dataArray,
                                 { 'type': 'audio/mp3' });

                       // After fill up the chunk
                       // array make it empty
                       dataArray = [];


                       // Creating audio url with reference
                       // of created blob named 'audioData'
                       clearInterval(timeinterval);
                       UploadAudioFiles("Web Record Audio");
                       //alert("stop")
                       let audioSrc = window.URL
                           .createObjectURL(WebRecordedaudioData);
                   }
                   

                   // Pass the audio url to the 2nd video tag
                   //playAudio.src = audioSrc;
               }
           })

           // If any error occurs then handles the error
           .catch(function (err) {
               console.log(err.name, err.message);
           });

         $("#" + desktop + "AudioRecording").removeClass("hide");
         $("." + desktop + "AudioRecordingDiv[divType='Recording']").removeClass("hide");
         $("." + desktop + "AudioRecordingDiv[divType='Player']").addClass("hide");
         if (desktop) {
             $(".SendMessageDiv").addClass("hide");
         }
         else {
             $(".msgchatcontentbox").addClass("hide");
         }
         
     }
     else if (btnType == "Mic") {

         $("#" + desktop + "AudioRecording").removeClass("hide");
         $("." + desktop + "AudioRecordingDiv[divType='Recording']").removeClass("hide");
         $("." + desktop + "AudioRecordingDiv[divType='Player']").addClass("hide");
         if (desktop) {
             $(".SendMessageDiv").addClass("hide");
         }
         else {
             $(".msgchatcontentbox").addClass("hide");
         }
     }
     else if (btnType == "ShowPlayer") {
         $("."+desktop+"AudioRecordingDiv[divType='Recording']").addClass("hide");
         $("." + desktop + "AudioRecordingDiv[divType='Player']").removeClass("hide");
     }
 })
 function UploadImageVideoFiles(UploadTo, FeedChannelID, CustomListID, FeedChannelGroupID, ParticipantTypeID, AgentMode, LoginFeedChannel_ID, FilterOnFeedChannelID) {
     pasteItemCount = 0;
     //return false;
     var TextMessage = $("#caption_grpvEditImgGalleryimgscreen").html();
     if (!TextMessage) {
         TextMessage = "";
     }
     else {
         TextMessage = TextMessage.trim();
     }
     TextMessage = TextMessage.replace("<p><br></p>", "");
     var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
     
     
     if (!FeedChannelID) {
         FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
     }
     if (!CustomListID) {
         CustomListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
     }
     if (!FeedChannelGroupID) {
         FeedChannelGroupID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelGroupID");
     }
     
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
     if (CustomListID) {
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
     if (!ParticipantTypeID) {
         ParticipantTypeID = $("#" + desktop + "SendMessage").attr("participanttypeid");
     }
     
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
     var IsMessageFeed = "1";
     if (!AgentMode) {
         AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
     }
     if (!LoginFeedChannel_ID) {
         LoginFeedChannel_ID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
     }
     
     var feedbyfeedchannelid = $scope.LogUserDetail.LoginFeedChannelID;
     if (AgentMode == "true") {
         FeedVisibilityID = "3";
         feedbyfeedchannelid = LoginFeedChannel_ID;
         if (!FilterOnFeedChannelID) {
             Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
         }
         else {
             Target_ID = FilterOnFeedChannelID;
         }
         
         FeedByContactid = "";
         ApplicationFeedEventType_ID = "0";

     }
     crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", IsMessageFeed, "File", "0", "0", CustomListID, FeedID, "0", "0", feedbyfeedchannelid, AgentMode);



     var url = uploadfiles(FeedID, FeedChannelID, "Image", pubnubchannel, User_FeedChannelID, FeedChannelID, ParticipantTypeID);
     crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, "31", FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", IsMessageFeed, "File", "0", "0", CustomListID, FeedID, isPosted, "0", feedbyfeedchannelid, AgentMode);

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
     $("#" + desktop + "TextMessage").val("");
 }
$(document).on("click", "#SendImages[UploadTo='Chat']", function (e) {
    var UploadTo = $(this).attr("UploadTo");
    UploadImageVideoFiles(UploadTo);
e.stopImmediatePropagation();
});
     
    $(document).on("click", ".chatimgcamera", function () {
        var mycamera = GrpvWebCamera();
        
        mycamera.then(function (value) {
            if (value.sts == true) {
                GrpvWebCamera({ caction: "close" })
                

                var res = GrpvImgEditing([{ imgurl: value.url, caption:""}])
                setTimeout(function () {
                    $("#SendImages").attr("UploadTo", "Chat");
                },1000)
                res.then(function (value) {
                    if (value.sts == true) {
                           // value.img
                        var imgdata = value.img[0].imgurl;
                        var caption = value.img[0].caption;
                        
                       }
                    

                });
                }  
            else if (value.sts == "failed") {

                alert(value.error)

            }
        });


});
function video_from_recording(File, fname) {

var formdata = new FormData();
formdata.append(fname, File);
return formdata;
}

function Get_RandomNumber() {
return Math.floor(100000 + Math.random() * 900000);
}
function SendRecordedVideo(FileSize, file_name, fileData, FeedID, pubnubchannel,FromFeedChannelID,ToFeedChannelID,ParticipantTypeID) {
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
var ImageFileLength = response[i].ImageFileLength;
var FeedObjectTypeID = response[i].FeedObjectTypeID;
FeedObjectTypeID = "31";


crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", "0.0");
UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
});

$(".pageloader").removeClass("showloader");
var CustomFriendListID = $("#"+desktop+"SendMessage").attr("sendToCustomListID");
var isBlocked = $("#"+desktop+"SendMessage").attr("isBlocked");
var msgtype = "Video Recording";


if (CustomFriendListID != undefined) {
FeedChannelID = "0";

}
else {

    SendMessage(msgtype, FeedID, FromFeedChannelID, ToFeedChannelID, CustomFriendListID, ParticipantTypeID);

}
$scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
}
});
}
$(document).on("click", ".CopyMsg", function (e) {
var copyText = $(".msgselectshadow").parent().find(".chat_mymsg")[0];
copyTextToClipboard(copyText.textContent.trim())
e.stopImmediatePropagation();
});
$(document).on("click", ".CodedUrlLink", function (e) {
    if (desktop) {
        var GrpvShareobj = "";
        var Url = $scope.GetCodedUrl;

        GrpvShareobj = { title: 'ChatGroup', text: "", url: Url }
        GrpvShare(GrpvShareobj);
    }
    
});
$(document).on("click", ".GroupInviteLink", function () {
    var copyText = $(this).attr("codedurl");
    if (!copyText) {
        copyText = $scope.GetCodedUrl;
    }
    var btnType = $(this).attr("btnType");
    if (btnType == "Copy") {
        copyTextToClipboard(copyText.trim())
    }
    else if (btnType == "Forward") {
        $("#ForwardMessage").attr("codedurl", copyText);
        $("#forwardmessage").modal("open");
    }
    else if (btnType == "Reset") {
        var url = $("#groupchat_groupinfo").find(".GetCodedUrl").attr("url");
        if (!url) {
            url = $scope.GetCodedUrl;
        }
        crm_insert_feed_Short_url("Delete", copyText, "");
        var Link = crm_insert_feed_Short_url("Insert", url, "");
        if (!desktop) {
            $(".CodedUrlLink").attr("href", "intent://ShareToAnother&" + Link + "#Intent;scheme=https;");
        }
        
     
        $(".CodedUrl").html(Link);
        $(".GroupInviteLink").attr("codedUrl", Link);
    }
    else if (btnType == "QR Code") {
        
        var qrcode = new QRCode(document.getElementById("qrcode_div"), {
            text: copyText,
            width: 128,
            height: 128,
            colorDark: "#5868bf",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
        $("#ShareByQRCode").modal("open");
    }
    
})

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

    }
});
});

var files_duration = [];
var vid = document.createElement('video');
function uploadfiles(FeedID, FeedChannelID, type, pubnubchannel,FromFeedChannelID,ToFeedChannelID,ParticipantTypeID) {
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
            fileUpload = $("#" + desktop + "SendImagesToUser").get(0);
            if (pubnubchannel == "") {
                fileUpload = $("#UploadImageToStory").get(0);
            }

            files = fileUpload.files;
            if (files.length != $(".galleryimgscreen").length) {
                var fname = "";
                //var dataURL = $(".galleryimgscreen.active").attr("src");
                var dataURL = "";
                $(".galleryimgscreen").each(function () {
                    dataURL = $(this).attr("src");
                    if (dataURL.indexOf("data:image/jpeg") != -1) {
                        fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
                        var file = image_from_canvas(FeedChannelID, dataURL);
                        fileData.append(fname, file);
                        files_duration.push("0.0");
                    }

                })

            }

            for (var i = 0; i < files.length; i++) {
                if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {
                    if (i == 0) {
                        files_duration = [];
                    }
                    var fileURL = URL.createObjectURL(files[i]);
                    vid.src = fileURL;
                    vid.ondurationchange = function () {

                        files_duration.push(this.duration);
                        alert(this.duration);
                    };
                    fileData.append(files[i].name, files[i]);
                }
                else {
                    var dataURL = $($(".galleryimgscreen")[i]).attr("src");

                    if (dataURL.indexOf("data:image/png") != -1) {

                        var file = image_from_canvas(FeedChannelID, dataURL);
                        fileData.append(files[i].name, file);
                    }
                    else {
                        fileData.append(files[i].name, files[i]);
                    }

                    files_duration.push("0.0");
                }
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

            fileUpload = $("#" + desktop + "SendAudioToUser").get(0);
            files = fileUpload.files;
            for (var i = 0; i < files.length; i++) {
                if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {
                    if (i == 0) {
                        files_duration = [];
                    }
                    var fileURL = URL.createObjectURL(files[i]);
                    vid.src = fileURL;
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
        else if (type == "Web Record Audio") {

            //fileUpload = $("#SendRecordAudioToUser").get(0);
            //files = fileUpload.files;
            var fname = FeedChannelID + "_" + Get_RandomNumber() + ".mp3";
            var duration = $(".timer_count").html();
            duration = duration.split(":");
            duration = parseInt(duration[0]) * 60 + parseInt(duration[1]);
                files_duration.push(duration);
                fileData.append(fname, WebRecordedaudioData);
                extn.push(fname.split('.')[1]);
               
                file_name = fname;
                    FileSize = WebRecordedaudioData.size;
                
            
        }
        else {

            fileUpload = $("#"+desktop+"SendFileToUser").get(0);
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

        if (FileUploadExtra != "") {
            var FilesExtra = FileUploadExtra.files;
            if (FilesExtra.length > 0) {
                for (var i = 0; i < FilesExtra.length; i++) {
                    if (FilesExtra[i].type.indexOf("video") != -1 || FilesExtra[i].type.indexOf("audio") != -1) {
                        var fileURL = URL.createObjectURL(FilesExtra[i]);
                        vid.src = fileURL;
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
        

        if (FileSize > 100000) {
            $("#filedownload_progress").modal("open");
        }
        else {
            $(".pageloader").addClass("showloader");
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
            async:false,
            complete: function (response) {

                url = response;
                response = JSON.parse(response.responseText);
                $.each(response, function (i) {
                    url = response[i].FileUrl;
                    var duration = files_duration[i];
                    var ImageFileLength = response[i].ImageFileLength;
                    var FeedObjectTypeID = response[i].FeedObjectTypeID;
                    var MediaType = "";
                    if (extn[i] == "jpg" || extn[i] == "jpeg" || extn[i] == "png") {
                        FeedObjectTypeID = "31";
                        MediaType = "image";
                    }
                    else if (extn[i] == "mp4" || extn[i] == "mkv" || extn[i] == "gif" || extn[i] == "3gp" || extn[i] == "wmv" || extn[i] == "webm" || extn[i] == "m4v") {
                        FeedObjectTypeID = "31";
                        MediaType = "video";
                    }
                    else if (extn[i] == "xlsx" || extn[i] == "xls" || extn[i] == "doc" || extn[i] == "docx" || extn[i] == "ppt" || extn[i] == "pptx" || extn[i] == "txt" || extn[i] == "pdf") {
                        FeedObjectTypeID = "10";
                        MediaType = "document";

                    }
                    else if (extn[i] == "mp3" || extn[i] == "m4a") {
                        FeedObjectTypeID = "13";
                        MediaType = "audio";
                    }
                    if (response[i].FeedObjectTypeID == "5" || response[i].FeedObjectTypeID == "6") {
                        FeedObjectTypeID = "31";
                    }
                    if (duration == undefined || duration == "" || duration == null) {
                        duration = "0.0";
                    }




                    crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", duration);

                    var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
                    var LoginFeedChannel_ID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
                    var FilterOnFeedChannelID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");

                    if (AgentMode == "true") {

                        var CRMActivityChannelID = $("#" + desktop + "SendMessage").attr("CRMActivityChannelID");

                        if (CRMActivityChannelID == "CHN-4" || CRMActivityChannelID == "CHN-37") {

                            var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                            //var obj = OH_Get_Lead_App_Project("Get User Send Message Social Accounts", EntityFeedChannelID, FeedChannelID, FilterOnFeedChannelID, CRMActivityChannelID);

                            //var TelePhone = obj[0].mobile_country_code + obj[0].mobile;
                            //var AppID = obj[0].app_id;
                            //var PhoneNumberID = obj[0].applistingid;
                            //var AccessToken = obj[0].accesstoken;
                            var TelePhone = "";
                            SendMessageThroughWhatsAppApi(TelePhone, url, MediaType, "", FilterOnFeedChannelID, EntityFeedChannelID, CRMActivityChannelID, FeedChannelID,FeedID);

                            
                        }
                    }


                    var uploadto = $("#SendImages").attr("UploadTo");
                    var ActivityID = $("#SendImages").attr("ActivityID");
                    if (uploadto == "StoryWithPoll") {
                        FeedObjectTypeID = "17";
                        $.ajax({
                            type: "GET",
                            url: "/workplace/UpdatePollImageActivityTypeID",
                            data: { FeedObjectTypeID: "17", ActivityImagePath: url.replace("https://cdn.grapevine.work/grapevine.work", ""), ActivityID: ActivityID, FeedID: FeedID },
                            async: false,
                            success: function () {

                            }

                        })
                    }
                    UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);


                });

                $(".pageloader").removeClass("showloader");
                var CustomFriendListID = $("#"+desktop+"SendMessage").attr("sendToCustomListID");
                var isBlocked = $("#"+desktop+"SendMessage").attr("isBlocked");
                var msgtype = "";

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

                    SendMessage(msgtype, FeedID, FromFeedChannelID, ToFeedChannelID, CustomFriendListID, ParticipantTypeID);

                }
                $scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
                $("#gallerysendpick").modal("close");

            }
        });
    }
    return url;

}

$(document).on("click", ".GetGroupSettingInfo", function () {
    var EditInfo = $(this).attr("EditInfo");
    var FeedChannelID = $(this).attr("FeedChannelID");
    var FeedChannelParticipantGroupID = $(this).attr("FeedChannelParticipantGroupID");
    var SendMessage = $(this).attr("SendMessage");
    var btntype = $(this).attr("btntype");
    if (btntype == "SendMessage") {
        if (SendMessage == "0") {
            $(".Edit_FeedChannel_Info[radio_type='All']").prop("checked", true);
            $(".Edit_FeedChannel_Info[radio_type='OnlyAdmin']").prop("checked", false);
        }
        else {
            $(".Edit_FeedChannel_Info[radio_type='All']").prop("checked", false);
            $(".Edit_FeedChannel_Info[radio_type='OnlyAdmin']").prop("checked", true);
        }
    }
    else {
        if (EditInfo == "false") {
            $(".Edit_FeedChannel_Info[radio_type='All']").prop("checked", true);
            $(".Edit_FeedChannel_Info[radio_type='OnlyAdmin']").prop("checked", false);
        }
        else {
            $(".Edit_FeedChannel_Info[radio_type='All']").prop("checked", false);
            $(".Edit_FeedChannel_Info[radio_type='OnlyAdmin']").prop("checked", true);
        }
    }
    $(".UpdateGroupSetting").attr("btntype", btntype);
});

$(document).on("click", ".UpdateGroupSetting", function () {
    var btntype = $(this).attr("btntype");
    var checked = $(".Edit_FeedChannel_Info:checked").attr("radio_type");
    if (btntype == "SendMessage") {
        if (checked == "All") {
            feedby = "0";
        }
        else {
            feedby = "1";
        }
        EditInfo = $(".GetGroupSettingInfo[btntype='EditInfo']").attr("EditInfo");
        if (EditInfo == "false") {
            EditInfo = "0"
        }
        else {
            EditInfo = "1";
        }
    }
    else {
        if (checked == "All") {
            EditInfo = "0";
        }
        else {
            EditInfo = "1";
        }
        feedby = $(".GetGroupSettingInfo[btntype='SendMessage']").attr("SendMessage");
    }
    UpdateGroupSetting();
});

function UpdateGroupSetting() {
    MemberApproval = $scope.GroupAdminMembers._GroupSettings[0].memberapproval;
    MemberApprovedBy = $scope.GroupAdminMembers._GroupSettings[0].memberapprovalby;
    AutoJoinLocation = $scope.GroupAdminMembers._GroupSettings[0].autojoinlocation;
    LocationFeedID = $scope.GroupAdminMembers._GroupSettings[0].locationfeedid;
    AutoJoinMemberFriends = $scope.GroupAdminMembers._GroupSettings[0].autojoinmemberfriends;
    MembershipAge = $scope.GroupAdminMembers._GroupSettings[0].membership_ages;
    PagesJoining = $scope.GroupAdminMembers._GroupSettings[0].pagesjoining;
    feedby = $scope.GroupAdminMembers._GroupSettings[0].feedby;
    FeedApproval = $scope.GroupAdminMembers._GroupSettings[0].feedapproval;
    PostTopics = $scope.GroupAdminMembers._GroupSettings[0].posttopics;
    WatchParty = $scope.GroupAdminMembers._GroupSettings[0].watchparty;
    WatchPartyBy = $scope.GroupAdminMembers._GroupSettings[0].watchpartyby;
    Visible = $scope.GroupAdminMembers._GroupSettings[0].visible;
    if (MemberApproval == "False") {
        MemberApproval = "0";
        MemberApprovedBy = "";
    }
    if (MemberApproval == "True") {
        MemberApproval = "1";
    }
    if (MemberApprovedBy == null || MemberApprovedBy == "undefined") {
        MemberApproval = "";
    }
    if (AutoJoinLocation == null || AutoJoinLocation == "undefined") {
        AutoJoinLocation = "";
    }
    if (LocationFeedID == null || LocationFeedID == "undefined") {
        LocationFeedID = "";
    }
    if (AutoJoinMemberFriends == null || AutoJoinMemberFriends == "undefined") {
        AutoJoinMemberFriends = "";
    }
    if (AutoJoinGrapevineMembers == null || AutoJoinGrapevineMembers == "undefined") {
        AutoJoinGrapevineMembers = "";
    }
    if (MembershipAge == null || MembershipAge == "undefined") {
        MembershipAge = "";
    }
    if (PagesJoining == null || PagesJoining == "undefined") {
        PagesJoining = "";
    }
    if (feedby == null || feedby == "undefined") {
        feedby = "";
    }
    if (FeedApproval == null || FeedApproval == "undefined") {
        FeedApproval = "";
    }
    if (PostTopics == null || PostTopics == "undefined") {
        PostTopics = "";
    }
    if (Mentorship == null || Mentorship == "undefined") {
        Mentorship = "";
    }
    if (MentorshipTopicID == null || MentorshipTopicID == "undefined") {
        MentorshipTopicID = "";
    }
    if (WatchParty == null || WatchParty == "undefined") {
        WatchParty = "";
    }
    if (WatchPartyBy == null || WatchPartyBy == "undefined") {
        WatchPartyBy = "";
    }
    if (Visible == null || Visible == "undefined") {
        Visible = "";
    }
    $.ajax({
        url: "/workplace/UpdateGroupSetting",
        type: "get",
        data: {
            LoginID: LoginID, CommunityGroupID: CommunityGroupID, FeedChannelcolor: FeedChannelcolor, MemberApproval: MemberApproval,
            MemberApprovedBy: MemberApprovedBy, AutoJoinLocation: AutoJoinLocation, LocationFeedID: LocationFeedID, AutoJoinMemberFriends: AutoJoinMemberFriends,
            AutoJoinGrapevineMembers: AutoJoinGrapevineMembers, MembershipAge: MembershipAge, PagesJoining: PagesJoining, feedby: feedby, FeedApproval: FeedApproval,
            PostTopics: PostTopics, Mentorship: Mentorship, MentorshipTopicID: MentorshipTopicID, WatchParty: WatchParty, WatchPartyBy: WatchPartyBy, Visible: Visible,
            EditInfo: EditInfo
        },
        async: false,
        success: function (response) {
        }
    });
}
$(document).on("change", "#SendRecordAudioToUser", function () {
var TextMessage = "";
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
var CustomListID = $("#"+desktop+"SendMessage").attr("sendToCustomListID");
var FeedChannelGroupID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelGroupID");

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
var FeedObjectTypeID = "13";
var FeedObjectFilePath = "";
var FeedByID = "1";

var ApplicationFeedEventType_ID = "1";
var Target_ID = "1";
var BOTID = "0";
var FeedByContactid = "";
var Type = "MeesageFeed";
var ParticipantTypeID = $("#"+desktop+"SendMessage").attr("participanttypeid");
if (ParticipantTypeID != "1") {
pubnubchannel = FeedChannelID;
}
var FeedID = get_sequence_FeedID(1);
var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);

var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
var LoginFeedChannel_ID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
var feedbyfeedchannelid = $scope.LogUserDetail.LoginFeedChannelID;
if (AgentMode == "true") {
    FeedVisibilityID = "3";
    feedbyfeedchannelid = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
    Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
    FeedByContactid = "";
    ApplicationFeedEventType_ID = "0";

}


crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
    Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", "0", CustomListID, FeedID, "0", "", feedbyfeedchannelid,AgentMode);
var url = uploadfiles(FeedID, FeedChannelID, "Record Audio", pubnubchannel, User_FeedChannelID, FeedChannelID, ParticipantTypeID);
crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
    Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", "0", CustomListID, FeedID, "1", "", feedbyfeedchannelid, AgentMode);
if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
if (TextMessage != "" && (isBlocked == "0" || isBlocked == undefined)) {
SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID);

}
else {
if (isBlocked == "0" || isBlocked == undefined) {


SendMessageNotification(User_FeedChannelID, pubnubchannel, "Record Audio", "", FeedID);
}

}
}
else {


if (TextMessage == "") {
TextMessage = "Record Audio";

}

if (CustomListID != undefined && (isBlocked == "0" || isBlocked == undefined)) {
SendMessageNotification(User_FeedChannelID, "0", TextMessage, "", FeedID, CustomListID);

}
else if (isBlocked == "0" || isBlocked == undefined) {
SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, "0");
}

}

$("#" + desktop + "TextMessage").val("");
});

$(document).on("change", "#SendCameraToUser", function () {
var name = [];
var path = [];
$(".BigImageShow").html("");
$(".sliderimgshow").html("");
resizePhotos(this).then((response) => {
    for (var i = 0; i < $("#SendCameraToUser").get(0).files.length; ++i) {
        name.push($("#SendCameraToUser").get(0).files[i].name);
        path.push(URL.createObjectURL($("#SendCameraToUser").get(0).files[i]));
        if (i == 0) {
            $(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
        }
        $(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");

        $(".showon_galleryimgscreen > img:first-child").addClass("active");

    }
    $("#gallerysendpick").modal("open");
});
});
$(document).on("change", "#SendImagesFromCamera", function () {
var name = [];
var path = [];
$(".BigImageShow").html("");
$(".sliderimgshow").html("");
resizePhotos(this).then((response) => {
    for (var i = 0; i < $("#SendImagesFromCamera").get(0).files.length; ++i) {
        name.push($("#SendImagesFromCamera").get(0).files[i].name);
        path.push(URL.createObjectURL($("#SendImagesFromCamera").get(0).files[i]));
        if (i == 0) {
            $(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
        }
        $(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");

        $(".showon_galleryimgscreen > img:first-child").addClass("active");
    }
    $("#gallerysendpick").modal("open");
});
});

$(document).on("click", ".SendContactToUser", function () {

})

$(document).on("change", "#SendContactToUser", function (event) {



if (window.FormData !== undefined) {
var fileUpload = "";
fileUpload = $("#SendContactToUser").get(0);

var files = fileUpload.files;
var fileData = new FormData();
for (var i = 0; i < files.length; i++) {
fileData.append(files[i].name, files[i]);
var tmppath = URL.createObjectURL(event.target.files[0]);

$.ajax({
cache: false,
type: "POST",
url: '/workplace/SendFileToFTP?FolderPath=workteam/250',
data: fileData,
processData: false,
contentType: 'text/x-vcard',
complete: function (response) {
}
});
}

}

});
function formatBytes(bytes, decimals) {
if (bytes === 0) return '0 Bytes';

const k = 1024;
const dm = decimals < 0 ? 0 : decimals;
const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

const i = Math.floor(Math.log(bytes) / Math.log(k));

return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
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
function image_from_canvas(FeedChannelID, dataURL) {

//var dataURL = $(".galleryimgscreen.active").attr("src");
if ($("#grapevine_camera").attr("UploadTo") == "Story") {
dataURL = $("#grapevine_camera").attr("capture_data");
}
var bytes = atob(dataURL.split(',')[1])
var arr = new Uint8Array(bytes.length);
for (var i = 0; i < bytes.length; i++) {
arr[i] = bytes.charCodeAt(i);
}
var File = new Blob([arr], { type: 'image/jpeg' });
return File;
}
$(document).on("click", "#" + desktop + "SendMessage", function (e) {
    $("#" + desktop + "SendMessage").addClass("disabled");
    //var TelePhone = "+916396911076";
    //var FormatText = $("#" + desktop + "TextMessage").val();
    //var obj = OH_Get_Lead_App_Project("Get User Send Message Social Accounts", "94096", 115298, 162325, "CHN-4");
    //var TelePhone = obj[0].mobile_country_code + obj[0].mobile;
    //SendMessageThroughWhatsAppApi(TelePhone, "", "text", FormatText);
PostFeed("SendMessage");

e.stopImmediatePropagation();
});
$(document).on("click", "#SendUserLocation", function (e) {
    var btnType = $(this).attr("btnType");
  
        PostFeed(btnType);
    
e.stopImmediatePropagation();
});
$(document).on("click", ".SendPageLocation", function (e) {
    var btnType = $(this).attr("btnType");
    var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
    var obj=crm_feed_Get_FeedChannel_Addresses(FeedChannelID);
    var Latitude = obj[0].latitude;
    var Longitude = obj[0].longitude;
    var PlaceID = GetPlaceID(Latitude, Longitude);

    if (FeedChannelID != undefined) {
        PostFeed("Location", "", "0", PlaceID);
        $("#w_chatlocation").modal("close");
    }
    

    e.stopImmediatePropagation();
});

function crm_feed_Get_FeedChannel_Addresses(FeedChannelID) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/crm_feed_Get_FeedChannel_Addresses",
        data: { FeedChannelID: FeedChannelID },
        async: false,
        success: function (response) {
            result = $.parseJSON(response.ActionResult.result).table;
        }
    });
    return result;
}

$(document).on("click", "#SendUserLiveLocation", function (e) {
    var btnType = $(this).attr("btnType");

        $("#Sharelivelocation").modal("close");
        $("#Sharedlivelocation").modal("close");
        var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
        StopPreviousSharing(FeedChannelID);
        PostFeed(btnType);
        StartSendingLocation();
    
    e.stopImmediatePropagation();
});
function StopPreviousSharing(FeedChannelID) {
    var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var obj = crm_get_feed_livelocationShares(LoginFeedChannelID, "0", "1");
    if (obj.length > 0) {
        var ind = obj.findIndex(x=>x.feedchannelid == FeedChannelID);
        if (ind > -1) {
            
            var FeedID = obj[ind].feedid;
            UpdateLiveLocation(FeedID,"End");
            
        }
        
    }
  
}

function UpdateLiveLocation(FeedID,LocationType) {
    
    //setTimeout(function () {
    LoginUserDetails();
    window.location.href = "intent://GetCurrentLocation&FeedID=0&ContactID=" + $scope.LogUserDetail.ContactID + "#Intent;scheme=http;";
        var Place = $scope.LogUserDetail._ListLoginInfo[0].Address;
        var LocalityID = GetLocalityID(Place);
        var Latitude = $scope.LogUserDetail._ListLoginInfo[0].Latitude;
        var Longitude = $scope.LogUserDetail._ListLoginInfo[0].Longitude;
        var PlaceID = GetPlaceID(Latitude, Longitude);
        if (LocalityID == null || LocalityID == undefined || LocalityID == "") {
            LocalityID = "0";
        }
        var LiveLocationTime = "0";
        if (LocationType != "End") {
            LiveLocationTime = "-1";
        }
        var FeedObjectTypeID = "108";
        Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, PlaceID, "1", "", LiveLocationTime, FeedObjectTypeID);
   // }, 1000);
  
}


function SendLiveLocationToUsers() {
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var obj = crm_get_feed_livelocationShares(User_FeedChannelID, "0", "1");
    if (obj.length == 0) {
        clearInterval(LiveIntertVal);
    }
    $.each(obj, function (i) {
        var FeedChannelID = obj[i].feedchannelid;
        var ParticipantTypeID = obj[i].receiverfeedchannelparticiapnttypeid;
        var FeedID = obj[i].feedid;
        var pubnubchannel = "";
        if (ParticipantTypeID != "1") {
            pubnubchannel = FeedChannelID;
        }
        else {
            if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
            }
            else {
                pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
            }
        }
        UpdateLiveLocation(FeedID, "Update");
        var Latitude = $scope.LogUserDetail._ListLoginInfo[0].Latitude;
        var Longitude = $scope.LogUserDetail._ListLoginInfo[0].Longitude;
        var TextMessage = "#800~LiveLocationUpdated~"+FeedID+"~" + Latitude + "~" + Longitude + "~" + FeedChannelID;
        SendLocationUpdate(pubnubchannel, TextMessage, FeedID);
    });
}
//setTimeout(function () {
//    SendLiveLocationToUsers();
//}, 4000);
var LiveIntertVal;
function StartSendingLocation() {
    LiveIntertVal = setInterval(function () {
        SendLiveLocationToUsers();
    }, 10000)
}
    StartSendingLocation();

    $(document).on("click", ".GetChatNearbyPlaces", function () {
        var Latitude = $scope.LogUserDetail._ListLoginInfo[0].Latitude;
        var Longitude = $scope.LogUserDetail._ListLoginInfo[0].Longitude;
        var Address = $scope.LogUserDetail._ListLoginInfo[0].Address;
        var DistancInKM = "50", SearchString = "";
        //GetNearByPlaces(Latitude, Longitude, DistancInKM, SearchString, "1", "20");
        GetPlaces(Address, "");
    })
$(document).on("click", ".SelectCommentGif[from='Message']", function () {
var GifLink = $(this).attr("Link");
var FeedID = $("#" + desktop + "TextMessage").parent().find(".s_r_msgbox").attr("FeedID");
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
var CustomListID = $("#"+desktop+"SendMessage").attr("sendToCustomListID");
var FeedChannelGroupID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelGroupID");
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
var ParticipantTypeID = $("#"+desktop+"SendMessage").attr("participanttypeid");
if (ParticipantTypeID == undefined) {
ParticipantTypeID = "0";
}
if ((ParticipantTypeID != "1" && ParticipantTypeID != "0") && CustomListID == undefined) {
pubnubchannel = FeedChannelID;
}
FeedID = get_sequence_FeedID();

var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
var LoginFeedChannel_ID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
var feedbyfeedchannelid = $scope.LogUserDetail.LoginFeedChannelID;
if (AgentMode == "true") {
    FeedVisibilityID = "3";
    feedbyfeedchannelid = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
    Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
    FeedByContactid = "";
    ApplicationFeedEventType_ID = "0";

}


crm_Insert_Feed_Post(FeedChannelID, "0", "", "31", FeedByID, FeedVisibilityID,
ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID,"1","0",feedbyfeedchannelid,AgentMode);
crm_insert_feed_comment_objects(FeedID, GifLink, "", "0.0", "2", "0.0", "0", "5", "2", "10", "Message");

if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {

SendMessage( "images", FeedID,User_FeedChannelID,FeedChannelID,CustomListID,ParticipantTypeID);


}
$("#gifstore").modal("close");
});
$(document).on("click", ".setNearByPlace", function (e) {
var Place = $(this).attr("Address");
var LocalityID = GetLocalityID(Place);
var Latitude = $(this).attr("Latitude");
var Longitude = $(this).attr("Longitude");
var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
var PlaceID = $(this).attr("place_id");
if (FeedChannelID != undefined) {
    PostFeed("Location", Place, LocalityID, PlaceID);
    $("#w_chatlocation").modal("close");
}
e.stopImmediatePropagation();
});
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
data: { Latitude: Latitude, Longitude: Longitude, Place: "", FeedID: "", LocalityID: "", CheckInFlag: "0", PlaceName: "" },
async: false,
success: function (response) {
PlaceID = response;
}
});
return PlaceID;
}
function PostFeed(SendType, userPlace, userLocalityID, PlaceID) {
    $scope.DskChatEmojiBox = false;
    var TextMessage = $("#" + desktop + "TextMessage").val();
    //var TextMessage = $("#" + desktop + "TextMessage").attr("txtValue");

    var FeedID = $("." + desktop + "s_r_msgbox").attr("FeedID");
    if (desktop == "") {
        FeedID = $("#" + desktop + "TextMessage").parent().find(".s_r_msgbox").attr("FeedID");
    }
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
    var CustomListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
    var FeedChannelGroupID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelGroupID");
    var Target_ID = $("#" + desktop + "SendMessage").attr("TargetID");
    var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
    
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
//var Target_ID = "1";
    if (Target_ID == undefined) {
        Target_ID=""
    }
    

var BOTID = "0";
var FeedByContactid = "";
var Type = "MeesageFeed";
var ParticipantTypeID = $("#"+desktop+"SendMessage").attr("participanttypeid");
if (ParticipantTypeID == undefined) {
ParticipantTypeID = "0";
}
if ((ParticipantTypeID != "1" && ParticipantTypeID != "0") && CustomListID == undefined) {
pubnubchannel = FeedChannelID;
}
var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
if (TextMessage != "") {
    if (FeedID != undefined && FeedID != null && FeedID != "") {

        

        var ReplyPrivate = $("#" + desktop + "TextMessage").parent().find("." + desktop + "s_r_msgbox").attr("ReplyPrivate");
        var feedbyfeedchannelid = "";
        var VisibilityID = "4";
        if (ReplyPrivate != undefined) {
            feedbyfeedchannelid = $(".chat_mymsg[FeedID='" + FeedID + "']").attr("feedbyfeedchannelid");
            VisibilityID = "6";
            feedbyfeedchannelid = User_FeedChannelID + "," + feedbyfeedchannelid;
        }

        if (AgentMode == "true") {
            feedbyfeedchannelid = "";
            Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
            User_FeedChannelID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
        }

        if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {
            TextMessage = TextMessage + "~Reply";

            SendMessage(TextMessage, FeedID, User_FeedChannelID, FeedChannelID, CustomListID, ParticipantTypeID);


        }
        TextMessage = TextMessage.replace("~Reply", "");

        var Target_ID_Reply_Forward = "";
        if (ParticipantTypeID == "15") {
            Target_ID_Reply_Forward = Target_ID;
        }


        

        Insert_Crm_Feed_Share(FeedID, FeedChannelID, TextMessage, VisibilityID, feedbyfeedchannelid, Target_ID_Reply_Forward, AgentMode, User_FeedChannelID);
        $(".msgeditheader").css("display", "none");
        $(".userchatheader").css("display", "flex");
    }
    else {
        var feedbyfeedchannelid = "";
        if (TextMessage.match(/^http([s]?):\/\/.*/)) {
            FeedObjectTypeID = "15";

        }
        FeedID = get_sequence_FeedID(1);
        if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {

            SendMessage( TextMessage, FeedID, User_FeedChannelID, FeedChannelID, CustomListID, ParticipantTypeID);


        }
        if (AgentMode == "true") {
            FeedID = $("#"+desktop+"SendMessage").attr("FeedID");
            FeedVisibilityID = "3";
            feedbyfeedchannelid = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
            Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
            FeedByContactid = "";
            ApplicationFeedEventType_ID = "0";

        }
        crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1", "", feedbyfeedchannelid, AgentMode);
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

$("#" + desktop + "TextMessage").val("");
$(".s_r_replybox").remove();
$(".Desktopinputaction").html("");
}
else if (SendType == "CurrentLocation" || SendType == "LiveLocation") {
    if (SendType == "LiveLocation") {
        TextMessage = $("#LiveLocationComment").val();
    }
    if (!FeedID) {
        FeedID = get_sequence_FeedID(1);
    }
    

    var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
    var LoginFeedChannel_ID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
    var feedbyfeedchannelid = $scope.LogUserDetail.LoginFeedChannelID;
    if (AgentMode == "true") {
        FeedVisibilityID = "3";
        feedbyfeedchannelid = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
        Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
        FeedByContactid = "";
        ApplicationFeedEventType_ID = "0";

    }

    crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
        Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1", "", feedbyfeedchannelid, AgentMode);

    var Place = $("#user_address").val();
    var LocalityID = GetLocalityID(Place);
    var Latitude = $("#Latitude").val();
    var Longitude = $("#Longitude").val();
    var PlaceID = GetPlaceID(Latitude, Longitude);
    if (LocalityID == null || LocalityID == undefined || LocalityID == "") {
        LocalityID = "0";
    }
    var LiveLocationTime = "0";
    var Loc_FeedObjectTypeID = "4";
    if (SendType == "LiveLocation") {
        
        LiveLocationTime = $(".LiveLocationTime:checked").attr("minutes");
        Loc_FeedObjectTypeID = "108";
    }
    
    Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, PlaceID, "1", "", LiveLocationTime, Loc_FeedObjectTypeID);

    var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
    var LoginFeedChannel_ID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
    var FilterOnFeedChannelID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");

    if (AgentMode == "true") {
        $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0", "", FilterOnFeedChannelID, LoginFeedChannel_ID);
        var CRMActivityChannelID = $("#" + desktop + "SendMessage").attr("CRMActivityChannelID");

        if (CRMActivityChannelID == "CHN-4" || CRMActivityChannelID == "CHN-37") {

            var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
            //var obj = OH_Get_Lead_App_Project("Get User Send Message Social Accounts", EntityFeedChannelID, FeedChannelID, FilterOnFeedChannelID, CRMActivityChannelID);

            //var TelePhone = obj[0].mobile_country_code + obj[0].mobile;
            //var AppID = obj[0].app_id;
            //var PhoneNumberID = obj[0].applistingid;
            //var AccessToken = obj[0].accesstoken;
            var LocationDetails = { longitude: Longitude, latitude: Latitude, name: Place, address: Place };
            LocationDetails = JSON.stringify(LocationDetails);
            var TelePhone = "";
            SendMessageThroughWhatsAppApi(TelePhone, "", "location", LocationDetails, FilterOnFeedChannelID, EntityFeedChannelID, CRMActivityChannelID, FeedChannelID,FeedID);
            

        }
    }

  
    if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {
        var msg_type = "Location";
        if (SendType == "LiveLocation") {
            msg_type = SendType;
        }
        SendMessage(msg_type, FeedID, User_FeedChannelID, FeedChannelID, CustomListID, ParticipantTypeID);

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

    var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
    var LoginFeedChannel_ID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
    var feedbyfeedchannelid = $scope.LogUserDetail.LoginFeedChannelID;
    if (AgentMode == "true") {
        FeedVisibilityID = "3";
        feedbyfeedchannelid = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
        Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
        FeedByContactid = "";
        ApplicationFeedEventType_ID = "0";

    }
    FeedObjectTypeID = "4";
    crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
        Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1","",feedbyfeedchannelid,AgentMode);
//var PlaceID = GetPlaceID(userLatitude, userLongitude);
var Loc_FeedObjectTypeID = "4";
ode_Insert_Contact_CurrentLocation(PlaceID, FeedID)
//Insert_FeedLocation(FeedID, userPlace, userLatitude, userLongitude, userLocalityID, PlaceID, "1", "","0",Loc_FeedObjectTypeID);
if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {

    SendMessage("Location", FeedID, User_FeedChannelID, FeedChannelID, CustomListID, ParticipantTypeID);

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
$("#"+desktop+"SendMessage").removeClass("disabled");
}

function ode_Insert_Contact_CurrentLocation(PlaceID, FeedID) {
    $.ajax({
        type:"GET",
        url: "/workplace/ode_Insert_Contact_CurrentLocation",
        data: { PlaceID: PlaceID, LocationMode: "FeedLocationMode", FeedID: FeedID,CheckINFlag:"" },
        async: false,
        success: function (response) {

        }
    })
}


function SendLocationUpdate(pubnubchannel, url, FeedID) {
    var value = "";
    if (url.trim() != "") {
        value = url;
    }
    chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: true });
    chat_pubnub.publish({
        message: value,
        channel: pubnubchannel,
        storeinhistory: true,
        ttl: 24
    });

    //chat_pubnub.signal({
    //    channel: pubnubchannel,
    //    message: "#800." + FeedID + "~" + value + "." + pubnubchannel.replace(".", "!")
    //});
}
function SendMessage(url, FeedID, FromFeedChannelID, ToFeedChannelID, CustomListID, ParticipantTypeID) {
    var pubnubchannel = "";
    if (ParticipantTypeID != "1") {
        pubnubchannel = ToFeedChannelID;
    }
    else {
        if (parseInt(ToFeedChannelID) > parseInt(FromFeedChannelID)) {
            pubnubchannel = FromFeedChannelID + "." + ToFeedChannelID;
        }
        else {
            pubnubchannel = ToFeedChannelID + "." + FromFeedChannelID;
        }
    }
    if (parseInt(CustomListID)) {
        pubnubchannel = CustomListID;
    }
var value = "";
if (url.trim() != "") {
value = url;
}
else {
value = chat_input.value;
}


chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: true });
chat_pubnub.publish({
message: FeedID + "~" + value,
channel: pubnubchannel,
storeinhistory: true,
ttl: 24
});
var Info = crm_get_feed_PushNotification_MetaDetails(FromFeedChannelID, ToFeedChannelID, CustomListID);
var meta = "";
if (Info.table.length > 0) {
    meta = Info.table[0].meta;
}
var ImageUrl;
var Title;
if (Info.table1.length > 0) {
     ImageUrl = Info.table1[0].logo;
     Title = Info.table1[0].title;

    
}
var data = {
    "message": "#600." + FeedID + "~" + value + "." + pubnubchannel.replace(".", "!"), "Topic": "#VC-101", "title": Title,
    "ImageUrl": ImageUrl,
    "type": "Message", "FeedChannelID": FromFeedChannelID, "ChannelFeedChannelID": ToFeedChannelID, "FeedID": FeedID
};
chat_pubnub.pushNotification({
    message: data,
    channel: [chat_globalChannel],
    meta: {
        uuid: meta
    }
})
chat_pubnub.signal({
    channel: chat_globalChannel,
    message: data
});
}
function crm_get_feed_PushNotification_MetaDetails(FromFeedChannelID,ToFeedChannelID,CustomListID) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/crm_get_feed_PushNotification_MetaDetails",
        data: { LoginFeedChannelID: FromFeedChannelID, FeedChannelID: ToFeedChannelID, CustomListID: CustomListID },
        async: false,
        success: function (response) {
            result = $.parseJSON(response.ActionResult.result);
        }
    });
    return result;
    }


    function Insert_Crm_Feed_Share(FeedID, FeedChannelID, ShareText, VisibilityID, VisibilitySpecificFriendList, TARGETID, AgentMode, User_FeedChannelID) {
    if(!TARGETID){
        TARGETID="";
        }
        if (!AgentMode) {
            AgentMode = "";
        }

        if (!User_FeedChannelID) {
            User_FeedChannelID = "0";
        }

var VisibilityExceptFriendList = "";
var CustomFriendListID = "";


$.ajax({
type: "GET",
url: "/workplace/Insert_Crm_Feed_Share",
data: {
FeedID: FeedID, ShareText: ShareText, FeedChannelID: FeedChannelID,
VisibilityID: VisibilityID, VisibilityExceptFriendList: VisibilityExceptFriendList,
    VisibilitySpecificFriendList: VisibilitySpecificFriendList, CustomFriendListID: CustomFriendListID, IsMessageFeed: "1"
    , TARGETID: TARGETID, AgentMode: AgentMode, User_FeedChannelID: User_FeedChannelID
},
async: false,
success: function (response) {
var CustomFriendListID = $("#"+desktop+"SendMessage").attr("sendToCustomListID");
if (CustomFriendListID != undefined) {
FeedChannelID = "0";
}

$scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
}
});
}
function Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, PlaceID, CheckInFlag, PlaceName, LiveForMinutes, Loc_FeedObjectTypeID) {
$.ajax({
type: "GET",
url: "/workplace/crm_insert_feed_location",
data: {
    FeedID: FeedID, Longitude: Longitude, Latitude: Latitude,
    LocalityID: LocalityID, Place: Place, PlaceID: PlaceID,
    CheckInFlag: CheckInFlag, PlaceName: PlaceName, LiveForMinutes: LiveForMinutes,
    FeedObjectTypeID: Loc_FeedObjectTypeID
},
async: false,
success: function (response) {
}
})
}
function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID,
    ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList,
    VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID, IsPosted, LanguageID, feedbyfeedchannelid
    , AgentMode) {
        return new Promise((resolve) => {
            var Link = FormatText;
            if (FeedObjectTypeID == "15" || !FormatText) {
                FormatText = "";
            }


            if (!AgentMode) {
                AgentMode = "";
            }
            FormatText = FormatText.trim();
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
                    , UniversalTransactionID: "0", FeedbyFeedChannelID: feedbyfeedchannelid, AgentMode: AgentMode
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
                            Link = Link.replace(/&/g, '%');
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

                        var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
                        var LoginFeedChannel_ID= $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
                        var FilterOnFeedChannelID= $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");

                        if (AgentMode == "true") {
                            $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0", "", FilterOnFeedChannelID, LoginFeedChannel_ID);
                            var CRMActivityChannelID = $("#" + desktop + "SendMessage").attr("CRMActivityChannelID");

                            if (CRMActivityChannelID == "CHN-4" || CRMActivityChannelID == "CHN-37") {
                                
                                var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                                //var obj = OH_Get_Lead_App_Project("Get User Send Message Social Accounts", EntityFeedChannelID, FeedChannelID, FilterOnFeedChannelID, CRMActivityChannelID);

                                var TelePhone = "";
                                //var AppID = obj[0].app_id;
                                //var PhoneNumberID = obj[0].applistingid;
                                //var AccessToken = obj[0].accesstoken;
        //                        SendMessageThroughWhatsAppApi(ToMobile, MediaLink, MediaType, Location_Contact_Details,
        //MessageToFeedChannelID, EntityFeedChannelID, CRMActivityChannelID, PageFeedChannelID, FeedID)
                                SendMessageThroughWhatsAppApi(TelePhone, "", "text", FormatText, FilterOnFeedChannelID, EntityFeedChannelID,
                                    CRMActivityChannelID, FeedChannelID, FeedID);
                                
                            }
                        }
                        else {

                            var CustomFriendListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
                            if (CustomFriendListID != undefined) {
                                FeedChannelID = "0";
                            }
                            if (CustomFriendListID != undefined && CustomFriendListID != "0" && CustomFriendListID != "") {
                                $scope.GetAllMessages("0", "0", "1", "", CustomFriendListID, "0");

                            }
                        }

                    }



                }

            })
            resolve(FeedID);
        })


    }

    function OH_Get_Lead_App_Project(ActionType,EntityFeedChannelID, PageFeedChannelID, MessageToFeedChannelID, CRMActivityChannelID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/OH_Get_Lead_App_Project",
            data: {
                ActionType: ActionType, EntityFeedChannelID: EntityFeedChannelID,
                PageFeedChannelID: PageFeedChannelID, MessageToFeedChannelID: MessageToFeedChannelID,
                CRMActivityChannelID: CRMActivityChannelID
            },
            async: false,
            success: function (response) {
                result = $.parseJSON(response.ActionResult.result[0]).table;
            }
        });
        return result;
    }

    function SendMessageThroughWhatsAppApi(ToMobile, MediaLink, MediaType, Location_Contact_Details,
        MessageToFeedChannelID, EntityFeedChannelID, CRMActivityChannelID, PageFeedChannelID, FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendMediaMessage",
            async: false,
            data: {
                ToMobile: ToMobile, MediaLink: MediaLink, MediaType: MediaType,
                Location_Contact_Details: Location_Contact_Details,
                MessageToFeedChannelID: MessageToFeedChannelID, EntityFeedChannelID: EntityFeedChannelID,
                CRMActivityChannelID: CRMActivityChannelID, PageFeedChannelID: PageFeedChannelID,FeedID:FeedID
            },
            success: function (response) {
                //crm_insert_feed_message_app_reference("Insert", FeedID, "CHN-4", response, "");
            }
        });
    }

    function crm_insert_feed_message_app_reference(ActionType,FeedID, ActivityChannelID, MessageID, Status) {
        $.ajax({
            type:"GET",
            url: "/workplace/crm_insert_feed_message_app_reference",
            data: { ActionType: ActionType, FeedID: FeedID, ActivityChannelID: ActivityChannelID, MessageID: MessageID, Status: Status },
            async:false,
            success: function (response) {

            }
        })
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
data: { User_FeedChannelID: User_FeedChannelID, FeedChannelID: FeedChannelID, Message: Message, Type: type, FeedID: FeedID, ParticipantTypeID: ParticipantTypeID, FeedChannel_Name: FeedChannel_Name, CustomListID: CustomListID, NotificationImage: NotificationImage, Title: Title },

success: function (response) {

}
});
resolve(true);
});


    }
    $(document).on("click", ".postpopuphome[reactfrom='Messages']", function (e) {
        var FeedID = $(this).attr("FeedID");
        var ObjectID = 0;
        var CommentID = 0;
        if (ObjectID == undefined) {
            ObjectID = "0";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/GetWhoReactedPartial",
            data: { FeedID: FeedID, ObjectID: ObjectID, CommentID: CommentID },
            async: false,
            success: function (response) {
                $("#peoplereacted").modal("open");
                $("#WhoReacted").html(response);
                $('.tabs').tabs();
            }
        })
        e.stopImmediatePropagation();
    });
    if (desktop) {
        $(document).on("click", ".like_post_img[reactfrom='Messages']", function () {
            var customer_applicant = $("#customer_applicant").val();
            if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
                $("#UserLoginPopup").modal("open");
                return false;
            }
            var FeedID = $(this).parent().attr("FeedID");
            var CommentID = $(this).parent().attr("CommentID");
            if (CommentID == undefined || CommentID == "undefined") {
                CommentID = "0";
            }
            var FeedLikeTypeID = $(this).parent().attr("LikeTypeID");
            var liketype = $(this).parent().attr("reaction_name");
            $(this).parent().parent().parent().attr("LikeTypeID", FeedLikeTypeID);
            var EntityID = $("#EntityID").val();
            var EntityTypeID = $("#EntityTypeID").val();
            var ContactID = $("#customer_applicant").val();
            var Button = $(this).parent();
            var ObjectID = $(this).parent().attr("ObjectID");
            var CommentFrom = $(this).parent().attr("CommentFrom");
            if (ObjectID == undefined) {
                ObjectID = "0";
            }
            var spin = $(this).attr("spin");
            var User_FeedChannelID = $("#user_FeedChannelID").val();
            var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
            var CustomListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
            var FeedChannelGroupID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelGroupID");
            var pubnubchannel = "";
            var FeedVisibilityID = "4";
            var ParticipantTypeID = $("#" + desktop + "SendMessage").attr("participanttypeid");
            $.ajax({
                type: "GET",
                url: "/workplace/crm_Insert_Feed_Likes",
                data: { FeedID: FeedID, CommentID: CommentID, FeedLikeTypeID: FeedLikeTypeID, ObjectID: ObjectID },
                async: false,
                success: function (response) {
                    var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
                    var LoginFeedChanneLID = $scope.LogUserDetail.LoginFeedChannelID;
                    chat_pubnub.signal({
                        channel: chat_globalChannel,
                        //message: inputHasText ? '1' : '0'
                        message: "reaction_message." + FeedChannelID + "." + LoginFeedChanneLID
                    });
                    var CustomListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
                    if (CustomListID != undefined) {
                        FeedChannelID = "0";

                    }
                    else {
                        CustomListID = "0";
                    }
                    //$scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomListID, "0");
                }
            });
            var TextMessage = "Message Liked";
            SendMessage(TextMessage, FeedID, User_FeedChannelID, FeedChannelID, "0", ParticipantTypeID);


        });
    }
    else {
        $(document).on("touchend", ".like_post_img[reactfrom='Messages']", function () {
            var FeedID = $(this).parent().attr("FeedID");
            var icon = $(this).parent().attr("icon");
            var FeedLikeTypeID = $(this).parent().attr("LikeTypeID");
            var User_FeedChannelID = $("#user_FeedChannelID").val();
            var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
            var CustomListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
            var FeedChannelGroupID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelGroupID");
            var pubnubchannel = "";
            var FeedVisibilityID = "4";
            var ParticipantTypeID = $("#"+desktop+"SendMessage").attr("participanttypeid");
            if (ParticipantTypeID == undefined) {
                ParticipantTypeID = "0";
            }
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
            if ((ParticipantTypeID != "1" && ParticipantTypeID != "0") && CustomListID == undefined) {
                pubnubchannel = FeedChannelID;
            }
            var TextMessage = "Message Liked";
            $.ajax({
                type: "GET",
                url: "/workplace/crm_Insert_Feed_Likes",
                data: { FeedID: FeedID, CommentID: "0", FeedLikeTypeID: FeedLikeTypeID, ObjectID: "0" },
                async: false,
                success: function (response) {
                    var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
                    var LoginFeedChanneLID = $scope.LogUserDetail.LoginFeedChannelID;
                    //chat_pubnub.signal({
                    //    channel: chat_globalChannel,
                    //    //message: inputHasText ? '1' : '0'
                    //    message: "reaction_message." + FeedChannelID + "." + LoginFeedChanneLID
                    //});
                    //var CustomListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
                    //if (CustomListID != undefined) {
                    //    FeedChannelID = "0";

                    //}
                    //else {
                    //    CustomListID = "0";
                    //}
                    //$scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomListID, "0");
                }
            });
            SendMessage(TextMessage, FeedID, User_FeedChannelID, FeedChannelID, "0", ParticipantTypeID);
            //SendMessage(pubnubchannel, TextMessage, FeedID);
        });
    }
    



$(document).on("click", ".ShareUserProfile", function () {
    var participanttypeid = $(this).attr("participanttypeid");
    var feedchannelgroupid = $(this).attr("feedchannelgroupid");
    var feedchannelid = $(this).attr("feedchannelid");
    var feedchanneltitle = $(this).attr("feedchanneltitle");
    var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var Url = "";
    if (participanttypeid == "1") {
        Url = "https://www.grapevine.work/workplace/User_Profile?FeedChannelID=" + feedchannelid + "&Contact_ID=" + feedchannelgroupid;
    }
    else if (participanttypeid == "7") {
        Url = "https://www.grapevine.work/workplace/Feeds_UserGroup?FeedChannelID=" + feedchannelid + "&ObjectTypeID=0&ParticipantTypeID=" + participanttypeid + "&FeedTypeID=0&SinglePage=SinglePage&backpage=" + window.location.href;
    }
    else if (participanttypeid == "9") {
        Url = "https://www.grapevine.work/workplace/Feeds_UserGroup?FeedChannelID=" + feedchannelid + "&ObjectTypeID=0&ParticipantTypeID=" + participanttypeid + "&FeedTypeID=0&SinglePage=SinglePage&backpage=" + window.location.href;
    }
    else if (participanttypeid == "15") {
        Url = "https://www.grapevine.work/workplace/SinglePageUser?FeedChannelID=" + feedchannelid + "&LoginFeedChannelID=" + LoginFeedChannelID + "&UrlType=SinglePageUser&UploadImage=True&backpage=" + window.location.href;
    }

    var FeedObjectTypeID = "15";
    var FeedByID = "1";
    var FeedVisibilityID = "4";
    var ApplicationFeedEventType_ID = "1";
    var Target_ID = "1";
    var BOTID = "0";
    var FeedByContactid = "";
    var Type = "MeesageFeed";
    var sendtofeedchannelid = $("#"+desktop+"SendMessage").attr("sendtofeedchannelid");
    var FeedID = get_sequence_FeedID(1);
    var pubnubchannel = "";
    var feedbyfeedchannelid = $scope.LogUserDetail.LoginFeedChannelID;
    if (participanttypeid != "1") {
        pubnubchannel = sendtofeedchannelid;
    }
    else {
        if (parseInt(sendtofeedchannelid) > parseInt(LoginFeedChannelID)) {
            pubnubchannel = LoginFeedChannelID + "." + sendtofeedchannelid;
        }
        else {
            pubnubchannel = sendtofeedchannelid + "." + LoginFeedChannelID;
        }
    }
    var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
    var LoginFeedChannel_ID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
    if (AgentMode == "true") {
        FeedVisibilityID = "3";
        feedbyfeedchannelid = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
        Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
        FeedByContactid = "";
        ApplicationFeedEventType_ID = "0";

    }
    crm_Insert_Feed_Post(sendtofeedchannelid, "0", Url, FeedObjectTypeID, FeedByID,
        FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", "", FeedID, "1","",feedbyfeedchannelid,AgentMode);
    SendMessage(Url, FeedID, LoginFeedChannelID, sendtofeedchannelid, "0", participanttypeid);
    $("#teammessageslist").modal("close");
});
function GetMetaTagValue(url) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplaceGetMetaTagValueJson",
        data: { url: url },
        async: false,
        success: function (response) {
            result = response;
        }
    });
    return result;
}
$(document).on("click", ".UnMuteNotification", function (e) {
    var LoginFeedChanneLID = $scope.LogUserDetail.LoginFeedChannelID;
    var HomePageButtonID = "4";
    var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
    var FeedChannelNotificationScopeID = "2";
    var Minutes = "0";
    MuteNotification(LoginFeedChanneLID, HomePageButtonID, FeedChannelID, FeedChannelNotificationScopeID, Minutes);
    $(".Mute").removeClass("hide");
    $(".Unmute").addClass("hide");

});
function MuteNotification(LoginFeedChanneLID, HomePageButtonID, FeedChannelID, FeedChannelNotificationScopeID, Minutes) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/crm_Update_feed_Notificaiton_settings",
        data: {
            LoginFeedChanneLID: LoginFeedChanneLID, HomePageButtonID: HomePageButtonID, FeedChannelID: FeedChannelID,
            FeedChannelNotificationScopeID: FeedChannelNotificationScopeID, Minutes: Minutes
        },
        async: false,
        success: function (response) {
            if (FeedChannelNotificationScopeID == "0") {
                result = response;
            }
        }
    });
    return result;
}

$scope.CancelForwarding = function () {
    $(".selectedChatToForward").parent().removeClass("crbox cr_toggle");
    $(".divForwardChat").addClass("hide");
    $(".MessageInputDiv").removeClass("hide");
}
$scope.TaggedForwardFriends = "";
$scope.DesktopTaggedForwardFriends = function () {
    var ForwardTo = $filter('filter')($scope.usersallfriends, { chkStatus: true });
    var TaggedForwardFriends = "";
    $.each(ForwardTo, function (i) {
        if (!TaggedForwardFriends) {
            TaggedForwardFriends = ForwardTo[i].FeedChannelTitle.split(" ")[0];
        }
        else {
            TaggedForwardFriends = TaggedForwardFriends + ", " + ForwardTo[i].FeedChannelTitle.split(" ")[0];
        }
    });

    $scope.TaggedForwardFriends = TaggedForwardFriends;
}
$(document).on("change", ".MuteNotificationInfo", function () {
    if (!$(this).prop("checked")) {
        var LoginFeedChanneLID = $scope.LogUserDetail.LoginFeedChannelID;
        var HomePageButtonID = "4";
        var FeedChannelID = $(".MuteNotification").attr("FeedChannelID");
        if (!FeedChannelID) {
            FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
        }

        var FeedChannelNotificationScopeID = "2";
        var Minutes = 0;
        MuteNotification(LoginFeedChanneLID, HomePageButtonID, FeedChannelID, FeedChannelNotificationScopeID, Minutes);
        $(".MuteNotification").removeAttr("FeedChannelID");
        $rootScope.RefreshFeedChannels("1", "20", "");
    }

});
$scope.FilterChannelLists = function (type,id) {
    
    if (type == "Groups") {
        $scope.FilterType = "Get Groups";        
    }
    else if (type == "Workteams") {
        $scope.FilterType = "Get Workteams";
    }
    else if (type == "Business") {
        $scope.FilterType = "Get Business";
    }
    else if (type == "Contacts") {
        $scope.FilterType = "Get Contacts";
    }
    else if (type == "Unread Chats") {
        $scope.FilterType = "Get UnreadChats";
    }
    else if (type == "Labelled") {
        $scope.FilterType = "Labelled";
    }

    if (!id) {
        id = "0";
    }
    $rootScope.RefreshFeedChannels("1", "20", $scope.FilterType,id);
}
$(document).on("click", ".MuteNotification", function (e) {
    var LoginFeedChanneLID = $scope.LogUserDetail.LoginFeedChannelID;
    var HomePageButtonID = "4";
    var FeedChannelID = $(".MuteNotification").attr("FeedChannelID");
    if (!FeedChannelID) {
        FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
    }
    
    var FeedChannelNotificationScopeID = "5";
    var Minutes = $(".TimeDuration:checked").val();
    if (Minutes == "Hour") {
        Minutes = 8;
    }
    else if (Minutes == "Week") {
        Minutes = 24 * 7;
    }
    else if (Minutes == "Year") {
        Minutes = 365 * 24;
    }
    MuteNotification(LoginFeedChanneLID, HomePageButtonID, FeedChannelID, FeedChannelNotificationScopeID, Minutes);
    $(".MuteNotification").removeAttr("FeedChannelID");
    $rootScope.RefreshFeedChannels("1", "20", "");
});
$(document).on("click", ".SetGroupHighlights", function (e) {
    var FeedChannelID = $(this).attr("FeedChannelID");
    var LoginFeedChanneLID = $scope.LogUserDetail.LoginFeedChannelID;
    $(".SetGroupNotifications").attr("FeedChannelID", FeedChannelID);
    var MuteNotificationgroup = MuteNotification(LoginFeedChanneLID, "2", FeedChannelID, "0", "0");
    if (MuteNotificationgroup.FeedChannelNotificationScopeID == "5") {
        $(".MuteGroup").hide();
        $(".UnMuteGroup").show();
    }
    else if (MuteNotificationgroup.FeedChannelNotificationScopeID == "2") {
        $(".MuteGroup").show();
        $(".UnMuteGroup").hide();
    }
    else {
        $(".MuteGroup").show();
        $(".UnMuteGroup").hide();
    }
    $(".MutegroupNotification").attr("FeedChannelID", FeedChannelID);
    e.stopImmediatePropagation();
});


$(document).on("click", ".GetAllMedia", function (e) {
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
    GetChatMedia(FeedChannelID);
    MuteNotificationCnt = 1;
    $scope.MuteNotification(User_FeedChannelID, "4", FeedChannelID, "0", "0");
    setTimeout(function run() {
        if (MuteNotificationCnt == 0) {
            if ($scope.MuteNotificationStatus.FeedChannelNotificationScopeID == "5") {
                $(".MuteNotificationInfo").prop("checked", true);

            }
            else {
                $(".MuteNotificationInfo").prop("checked", false);

            }
        }
        else {
            setTimeout(run, 100);
        }
    }, 100);
    
    
    e.stopImmediatePropagation();
});

function GetChatMedia(FeedChannelID) {
    GetAllImages(FeedChannelID, "31", "0");
    GetAllImages(FeedChannelID, "30", "0");
    GetAllImages(FeedChannelID, "10", "0");
    GetAllImages(FeedChannelID, "13", "0");
    GetMessagePhotos(FeedChannelID, "31", "0", "0");
}

function GetMessagePhotos(FeedChannelID, ObjectTypeID, CustomFriendListID, FeedID) {
    $http.get("/workplace/GetMessagePhotos?FeedChannelID=" + FeedChannelID + "&ObjectTypeID=" + ObjectTypeID + "&CustomFriendListID=" + CustomFriendListID + "&FeedID=" + FeedID).then(function mySuccess(response) {
        if (FeedID == "0") {
            $scope.PhotosMedia = response.data;
        } else {
            $scope.FeedPhotosMedia = response.data;
        }
    })
}
function GetAllImages(FeedChannelID, ObjectTypeID, CustomFriendListID) {
    $.ajax({
        type: "GET",
        url: "/workplace/GetAllMedia",
        data: { FeedChannelID: FeedChannelID, ObjectTypeID: ObjectTypeID, CustomFriendListID: CustomFriendListID },
        async: true,
        success: function (response) {
            if (ObjectTypeID == "31") {
                $("#" + desktop + "ChatImages").html(response);
                //dom_pxvalue($("#ChatMeidaContainer").find("[dompx_prop]"));
                //columnergrid();
            }
            if (ObjectTypeID == "13") {
                $("#" + desktop + "ChatVideos").html(response);
                
                //columnergrid();
            }
            else if (ObjectTypeID == "10") {
                $("#" + desktop + "ChatDocuments").html(response);
                //dom_pxvalue($("#" + desktop + "ChatDocuments").find("[dompx_prop]"));
                //columnergrid();
            }
            else if (ObjectTypeID == "30") {
                $("#" + desktop + "ChatURL").html(response);
                //dom_pxvalue($("#" + desktop + "ChatURL").find("[dompx_prop]"));
                //columnergrid();
            }
            dom_pxvalue($("#ChatMeidaContainer").find("[dompx_prop]"));
        }
    })
}
$scope.FriendsListToCreateGroup = [];
$scope.AddUserToCreateGroup=function(type) {
    var x = this.x;
    if (type == "Add") {
        $scope.FriendsListToCreateGroup.push(x);
    }
    else {
        var FeedChannel_ID = this.x.FeedChannel_ID;
        var i = $scope.FriendsListToCreateGroup.findIndex(x=>x.FeedChannel_ID == FeedChannel_ID);

        $scope.FriendsListToCreateGroup.splice(i, 1);
    }
    
}
$scope.ShowCreateBtn = false;
$scope.fnShowCreateBtn = function () {
    if ($scope.NewGroupName) {
        $scope.ShowCreateBtn=true;
    }
    else{
        $scope.ShowCreateBtn=false;
    }
}
$scope.CreateMessageGroup = function () {
    var GroupTypeID = "21";
    var PrivacyTypeID = "6";
    var GroupName = $scope.NewGroupName;
    var ContactID = "";
    var CategoryID = "21";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Group",
            data: { GroupName: GroupName, GroupDescription: "", GroupTypeID: GroupTypeID, GroupPrivacyTypeID: PrivacyTypeID, GroupBanner: "", GroupCategories: CategoryID },
            async: false,
            success: function (response) {
                var FeedChannelID = "";
                var GroupID = "";
                var FeedID = "";
                if (response != "") {
                    response = response.split("-");
                    GroupID = response[0];
                    FeedChannelID = response[1];
                    FeedID = response[2];
                    if ($scope.FriendsListToCreateGroup.length > 0) {
                        $.each($scope.FriendsListToCreateGroup, function (i) {
                            var ContactID = $scope.FriendsListToCreateGroup[i].FeedChannelParticipantGroupID;
                            $.ajax({
                                type: "GET",
                                url: "/workplace/InsertInvitations",
                                data: { ToApplicantID: ContactID, FeedChannelID: FeedChannelID },
                                async: false,
                                success: function (response) {
                                }
                            });
                        });
                      
                    }
                    $scope.FriendsListToCreateGroup = [];
                    var Place = "";
                    var PlaceName = $scope.LogUserDetail._ListLoginInfo[0].Address;
                    Place = PlaceName.split(",");
                    if (Place.length == 1) {
                        Place = Place[0].trim();
                    }
                    else if (Place.length == 2) {
                        Place = Place[0].trim() + ", " + Place[1].trim();
                    }
                    else if (Place.length == 3) {
                        Place = Place[0].trim() + ", " + Place[1].trim() + ", " + Place[2].trim();
                    }
                    else if (Place.length > 3) {
                        Place = Place[0].trim() + ", " + Place[1].trim() + ", " + Place[2].trim() + ", " + Place[3].trim();
                    }
                    else {
                        Place = "";
                    }
                    var Latitude = $scope.LogUserDetail._ListLoginInfo[0].Latitude;
                    var Longitude = $scope.LogUserDetail._ListLoginInfo[0].Longitude;
                    var LocalityID = GetLocalityID(PlaceName);
                    var PlaceID = GetPlaceID(Latitude, Longitude);
                    var PlaceName = $scope.LogUserDetail._ListLoginInfo[0].Address;
                    Insert_FeedLocation(FeedID, PlaceName, Latitude, Longitude, LocalityID, PlaceID, "0", Place);
                    M.toast({ html: "Group created successfully." }, 1000);
                    UploadGroupCoverPhoto(FeedChannelID);
                }
            }
        })
    
}
function clearFileInput(id) {
    var oldInput = document.getElementById(id);

    var newInput = document.createElement("input");

    newInput.type = "file";
    newInput.id = oldInput.id;
    newInput.name = oldInput.name;
    newInput.className = oldInput.className;
    newInput.style.cssText = oldInput.style.cssText;
    // TODO: copy any other relevant attributes 

    oldInput.parentNode.replaceChild(newInput, oldInput);
}
function UploadGroupCoverPhoto(FeedChannelID) {
    if (window.FormData !== undefined) {
        var fileUpload = $("#DesktopGroupCoverPhoto").get(0);
        var files = fileUpload.files;
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {
            fileData.append(FeedChannelID + "_" + files[i].name, files[i]);
        }
        var dataURL = "";
        if (files.length == 0) {
             dataURL = $("#DesktopGroupCoverPhotoImg").attr("src");
        }
     if (dataURL) {
            if (dataURL.indexOf("data:image/jpeg") != -1) {
                var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
                var file = image_from_canvas(FeedChannelID, dataURL);
                fileData.append(fname, file);
                //files_duration.push("0.0");
            }
        }
        $.ajax({
            cache: false,
            type: "POST",
            url: '/workplace/SendFileToFTP?FolderPath=Groups/Cover',
            data: fileData,
            processData: false,
            contentType: false,
            complete: function (response) {
                response = JSON.parse(response.responseText);
                $.each(response, function (i) {
                    var url = response[i].FileUrl;
                    var ImageFileLength = response[i].ImageFileLength;
                    var FeedObjectTypeID = response[i].FeedObjectTypeID;
                    crm_update_feed_coverPhoto_profilePic(FeedChannelID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "");
                })
                if (FeedChannelID != "" && FeedChannelID != "0") {
                    var inputlength = $(".SearchID").length;
                    var SearchID = $(".SearchID")[inputlength - 1];
                    SearchID = $(SearchID).val();
                    crm_feed_remove_searchResults(SearchID);
                   
                    $("#CreateGroup").modal("close");
                    $("#GroupParticipantSelection").modal("close");
                    $("#NewChatSelection").modal("close");
                        var User_FeedChannelID = $("#user_FeedChannelID").val();
                        var fileUpload = $("#DesktopGroupCoverPhoto").get(0);
                        var files = fileUpload.files;
                        if (files.length > 0) {
                            clearFileInput("DesktopGroupCoverPhoto");
                        }
                        var FeedChannelLogo = "";
                        if (dataURL) {
                            FeedChannelLogo = dataURL;
                        }
                        else {
                            FeedChannelLogo = URL.createObjectURL(files[0]);
                        }
                        var FeedChannelGroupID = "";
                        var pubnubchannel = "";
                        if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                            pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
                        }
                        else {
                            pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
                        }
                        var FeedChannelTitle = $scope.NewGroupName;
                        $(".grpDefaultScreen").addClass("hide");
                        $scope.GetChatBackground(User_FeedChannelID);
                        $scope.GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
                        $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
                        $(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
                        $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
                        $scope.MessageBoxUserProfileName = FeedChannelTitle;
                        $(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
                        $(".MessageBoxUserProfileName").html(FeedChannelTitle);
                        $("#" + desktop + "SendMessage").attr("sendToFeedChannelID", FeedChannelID);
                        $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
                        $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
                        $("#" + desktop + "SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
                        $(".ShareChatProfile").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/User_Profile?FeedChannelID=" + FeedChannelID + "#Intent;scheme=https;");
                        $("#typingstatus").addClass("d-none");
                        $scope.isTyping = false;
                        $(".PostFloat_Participant[btnType!='plus_btn']").hide();
                        $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0");
                        //$("#" + desktop + "teammessages").modal("open");
                        chatMessageChannel = pubnubchannel;
                        var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
                        if (isBlocked == 0) {
                            getOnlineStatus(pubnubchannel, FeedChannelID);
                        }
                        chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
                    
                }
            }
        });
    }
}
function crm_feed_remove_searchResults(SearchID) {
    $.ajax({
        type: "GET",
        url: "/workplace/crm_feed_remove_searchResults",
        data: { SearchID: SearchID },
        async: false,
        success: function (response) {
        }
    })
}
function crm_update_feed_coverPhoto_profilePic(FeedChannelID, CoverPhoto, ProfilePic) {
    $.ajax({
        type: "GET",
        url: "/workplace/crm_update_feed_coverPhoto_profilePic",
        data: { FeedChannelID: FeedChannelID, CoverPhoto: CoverPhoto, ProfilePic: ProfilePic },
        async: false,
        success: function (response) {
            $("#chat_image_show").modal("close");
        }
    })
}
$scope.crm_Update_FeedChannel_StatusText = function () {
    var FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    
    var FeedChannelStatusText = $scope.FeedChannelStatusText;
    var FeedChannelWebsite = "";
    ChatMessageFactory.crm_Update_FeedChannel_StatusText(FeedChannelID, FeedChannelStatusText, FeedChannelWebsite).then(function mySuccess(data) {

    });
}
$scope.UpdateUserEmail = function () {
    var ContactID = $scope.LogUserDetail.ContactID;
    var FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var Name = $scope.LoginUserName;
    ChatMessageFactory.UpdateUserEmail(ContactID, "", "", "", "", Name, "", FeedChannelID).then(function mySuccess(data) {

    });
}
$(document).on("change", "#UpdateProfilePic", function () {
    resizePhotos(this).then((response) => {

        uploadprofilepic();
    });
})

$(document).on("change", "#DesktopGroupCoverPhoto", function () {
    resizePhotos(this).then((response) => {

        var url = URL.createObjectURL($("#DesktopGroupCoverPhoto").get(0).files[0]);
        $("#DesktopGroupCoverPhotoImg").attr("src", url);
    });
});
$(document).on("click", ".MyClick", function () {
    var btnType=$(this).attr("btnType");
    var chatwebCameraTakePhoto = GrpvWebCamera({ cameratype: 'user', camstand: 'PopUpCamera' });
    chatwebCameraTakePhoto.then(function (value) {
        if (value.sts == true) {
            GrpvWebCamera({ caction: "close" })
            let imgurl = value.url;
            if (btnType == "Profile") {
                uploadprofilepic(imgurl);
            }
            else if (btnType == "Group") {
                $("#DesktopGroupCoverPhotoImg").attr("src", imgurl);
            }
            else if (btnType == "Attachment") {
                var res = GrpvImgEditing([{ imgurl: imgurl, caption: "" }])
                setTimeout(function () {
                    $("#SendImages").attr("UploadTo", "Chat");
                }, 1000)
                res.then(function (value) {
                    if (value.sts == true) {
                        // value.img
                        var imgdata = value.img[0].imgurl;
                        var caption = value.img[0].caption;

                    }


                });
            }
        } else if (value.sts == "failed") {


        }

    });
});
function uploadprofilepic(dataURL) {
    var FeedID = "";
    var ObjectId = "";
    var FullPath = "";
    var FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var applicant_id = $scope.LogUserDetail.ContactID;

    if (window.FormData !== undefined) {
        
        var fileUpload = $("#UpdateProfilePic").get(0);
        
        var files = fileUpload.files;
        //var Propertyid = fileUpload.attributes[3].nodeValue
        // Create FormData object
        var fileData = new FormData();

        // Looping over all files and add it to FormData object
        if (files.length > 0) {
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }
        }
        else if (dataURL) {
            if (dataURL.indexOf("data:image/jpeg") != -1) {
                var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
                var file = image_from_canvas(FeedChannelID, dataURL);
                fileData.append(fname, file);
                //files_duration.push("0.0");
            }
        }
        $.ajax({
            url: "/workplace/UpdateProfileImage?ContactID=" + applicant_id + "&DateOfBirth=&type=0",
            type: "POST",
            contentType: false, // Not to set any content header
            processData: false, // Not to process data
            data: fileData,

            success: function (response) {
                FeedID = response.FeedID;
                ObjectId = response.ObjectId;
                FullPath = response.FullPath;

                $.ajax({
                    url: "/workplace/UpdateProfileImage?ContactID=" + applicant_id + "&DateOfBirth=&type=1",
                    type: "POST",
                    contentType: false, // Not to set any content header
                    processData: false, // Not to process data
                    data: fileData,

                    success: function (response1) {
                        //var ContactID = GetParameterValues("ContactID");
                        var feedobjectfilepathfull = $(this).attr("feedobjectfilepathfull");
                        //var objectid = $(this).attr("objectid");
                        $.ajax({
                            type: "GET",
                            url: "/workplace/AddFeaturedImages",
                            data: { ImageNo: 1, ObjectID: ObjectId },
                            async: false,
                            success: function (response2) {
                                //alert("Featured Image Add SuccessFully");
                                //GetAllFeatureIme();
                                $(".oxyloader").hide();
                                $("#UploadPic").removeClass("disabled");
                                clearFileInput("UpdateProfilePic");
                                LoginUserDetails();
                                $(".LoginUserProfilePic").attr("src", $scope.LogUserDetail._ListLoginInfo[0].image);
                                //GetContactFeatureImages("0");
                            }
                        })
                    }
                })

            }
        });

        
    }

}

$(document).on("click", ".AssociateProfile", function () {
    var FeedChannelID = $(this).attr("FeedChannelID");
    var obj = GetUserName(FeedChannelID);
});

$scope.GotoAgentProfile = function (obj) {
    var feedchannelgroupid = obj.ContactID;
    var FeedChannelID = obj.FeedChannelID;
    var ObjectTypeID = "0";
    var FeedTypeID = "0";
    var ParticipatTypeID = obj.ParticipantTypeID;
    $('#gravine_browser').modal("open");
    $("iframe[name=gravine_browser]").attr("src", "/workplace/User_Profile?Contact_ID=" + feedchannelgroupid + "&FeedChannelID=" + FeedChannelID +
        "&ObjectTypeID=" + ObjectTypeID + "&FeedTypeID=" + FeedTypeID + "&ParticipantTypeID=" + ParticipatTypeID + "&backpage=" + window.location.href.replace(/&/g, "!"));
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
function GetUserName(FeedChannelID) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/GetUserDetailOverFeedChannelID",
        data: { FeedChannelID: FeedChannelID },
        async: false,
        success: function (response) {
            result = response;
            $scope.UserDetails = result;
        }
    });
    return result;
}

 function crm_get_feed_message_alert_open_mode(FeedID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/crm_get_feed_message_alert_open_mode",
            data: { FeedID: FeedID },
            async: false,
            success: function (response) {
                result = $.parseJSON(response.ActionResult.result);
            }
        });
        return result;
 }
 var openPop = urlParam("OpenPop");
$(document).ready(function () {
    
    if (window.location.href.indexOf("/LeadIndex") != -1 && openPop == "Message") {
        var FeedID = urlParam("FeedID");
        var obj = crm_get_feed_message_alert_open_mode(FeedID);
        if (obj.length > 0) {

            var EntityFeedChannelID = obj[0].entityfeedchannelid;
            var WorkteamID = obj[0].workteamid;
            var ProjectID = obj[0].projectid;
            var PageFeedChannelID = obj[0].pagefeedchannelid;
            var AssociateAgentFeedChannelID = obj[0].associateagentfeedchannelid;
            var LeadFeedChannelID = obj[0].leadfeedchannelid;
            setTimeout(function () {
                var CRMActivityChannelID = obj[0].crmactivitychannelid;
                var FeedChannelID = obj[0].pagefeedchannelid;
                var FilterOnFeedChannelID = obj[0].leadfeedchannelid;
                var TargetID = obj[0].pagefeedchannelid;
                var FeedChannel_Detail = GetUserName(obj[0].associateagentfeedchannelid);
                var AssociateProfileImg = FeedChannel_Detail.Profile_Pic;
                var FeedChannelTitle =FeedChannel_Detail.full_name;
                //OpenChatInboxFromNotification(obj[0]);

                OpenChatInboxFromNotification("true", CRMActivityChannelID, FeedChannelID, FilterOnFeedChannelID,
    TargetID, AssociateAgentFeedChannelID, AssociateProfileImg, FeedChannelTitle,FeedID,AssociateAgentFeedChannelID,AssociateAgentFeedChannelID);
            }, 1000);

        }
    }
});

function OpenChatInboxFromNotification(AgentMode, CRMActivityChannelID, FeedChannelID, FilterOnFeedChannelID,
        TargetID, AgentFeedChannelID, AssociateProfileImg, FeedChannelTitle, FeedID, User_FeedChannelID, LoginFeedChannel_ID, ele) {
//function OpenChatInboxFromNotification(obj) {
    //var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    //var AgentMode = "true";
    //var CRMActivityChannelID = "CHN-4";
    //if (obj.crmactivitychannelid) {
    //    CRMActivityChannelID = obj.crmactivitychannelid;
    //}
    if (isMobile.any()) {
        if (!$("#AllChannels_Popup").hasClass("open")) {
            $("#AllChannels_Popup").modal("open");
        }

    }
    


    $(".pageloader").removeClass("showloader");
    $(".grpDefaultScreen").addClass("hide");
    //var FeedChannelID = obj.pagefeedchannelid;
    //var FilterOnFeedChannelID=obj.leadfeedchannelid;
    //var FeedID = urlParam("FeedID");
    //var TargetID = "";
    //var LoginFeedChannel_ID =  $scope.LogUserDetail.LoginFeedChannelID;
    if (AgentMode == "true") {
        
        //TargetID = obj.pagefeedchannelid;
        //User_FeedChannelID = obj.associateagentfeedchannelid;
        //LoginFeedChannel_ID = obj.associateagentfeedchannelid;
        //var FeedChannel_Detail = GetUserName(obj.associateagentfeedchannelid);
       
        //var AssociateProfileImg = FeedChannel_Detail.Profile_Pic;
        //var FeedChannelTitle =FeedChannel_Detail.full_name;
        $(".AssociateProfileImg").show();
        $(".AssociateProfileName").show();
        $(".AssociateProfileImg").attr("src", AssociateProfileImg);
        $(".AssociateProfile").attr("FeedChannelID", FilterOnFeedChannelID);
        $(".AssociateProfileImg").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
        $(".AssociateProfileName").html(FeedChannelTitle.trim());
    }
    else {
        $(".AssociateProfile").hide();
        $(".AssociateProfileImg").parent().hide();
        $(".AssociateProfileName").hide();
    }

    isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
    var FeedChannelLogo = "";
    var FeedChannelGroupID = "";

    var FeedChannelTitle = "";
    var participanttypeid = "";
    var FeedChannelBanner = "";
    ShowOnlineUser();
    GetChatMedia(FeedChannelID);
    $scope.crm_insert_feed_disappearing_messages(FeedChannelID, "Get", User_FeedChannelID, "7");
    ChatMessageFactory.GetUserDetailOverFeedChannelID(FeedChannelID).then(function mySuccess(response) {
        $scope.GetUserDetails = response;
        $scope.GetUserDetails.FeedChannelTitle = response.full_name;
        FeedChannelTitle = response.full_name;
        $scope.MessageBoxUserProfileName = FeedChannelTitle;
        FeedChannelGroupID = response.FeedChannelParticipantGroupID;
        FeedChannelLogo = response.Profile_Pic;
        participanttypeid = response.ParticipantTypeID;
        $scope.ChatParticipantTypeID = participanttypeid;
        FeedChannelBanner = response.Cover_Photo;

        if (participanttypeid == "15") {
            $(".SendPageLocation").show();
        }

        if (participanttypeid == "9" || participanttypeid == "7" || participanttypeid == "15") {
            $(".SetGroupHighlights").attr("FeedChannelID", FeedChannelID)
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
            GroupDetailsCnt = 1;
            if (participanttypeid == "15") {
                $scope.GetPageDetails(FeedChannelID, User_FeedChannelID);
                $scope.crm_get_feed_Page_Addresses(User_FeedChannelID, FeedChannelID);
            }

            //$(".ShareGrapevineGroup").attr("href", "intent://ShareToAnother&https://www.grapevine.work/Grapevine/Index.html?FeedChannelID=" + FeedChannelID + "&LinkType=JoinGroup#Intent;scheme=https;")
            $scope.GetGroupMembersAdmin(FeedChannelID, "1", "20");

            setTimeout(function run() {
                if (GroupDetailsCnt == 0) {
                    //if (($scope.GroupAdminMembers.canpostmessage == 1 && $scope.GroupAdminMembers.loginadminrole == "1") || ($scope.GroupAdminMembers.canpostmessage == 0)) {
                    if ($scope.GroupAdminMembers.canpostmessage == 1) {
                        $(".msgchatcontentbox").removeClass("d-none");
                        $(".MessageInputDiv").removeClass("d-none");
                        $(".chatFormsOpt").removeClass("d-none");
                    }
                    else {
                        $(".chatFormsOpt").addClass("d-none");
                        $(".msgchatcontentbox").addClass("d-none");
                        $(".MessageInputDiv").addClass("d-none");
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
                    var _GroupAdminMembers = $scope.GroupAdminMembers._GroupAdminMembers;
                    $.each(_GroupAdminMembers, function (i) {
                        if (_GroupAdminMembers[i].active == "1") {
                            if (MembersName == "") {
                                j = 1;
                                MembersName = _GroupAdminMembers[i].full_name.split(" ")[0];
                            }
                            else {
                                if (j <= 2) {
                                    j = j + 1;
                                    MembersName = MembersName + ", " + _GroupAdminMembers[i].full_name.split(" ")[0];
                                }
                                else {
                                    return;
                                }
                            }
                        }

                    });
                    $("#GroupMembers").html(MembersName + "...");
                    $scope.GetCodedUrl = "https://www.grapevine.work/Grapevine/Index.html?FeedChannelID=" + FeedChannelID + "&LinkType=JoinGroup";
                    $(".GetCodedUrl").attr("Url", "https://www.grapevine.work/Grapevine/Index.html?FeedChannelID=" + FeedChannelID + "&LinkType=JoinGroup");
                }
                else {
                    setTimeout(run, 100);
                }
            }, 100);

            GetAllChatParticipants("", "0", "1", "20");
            //SearchFriendsPartial($(this).val(), "0", "1");
            LoadForwardMessageScroll();

            if (AgentMode == "true" && participanttypeid == "15") {
                $(".chatFormsOpt").removeClass("d-none");
            }
            //$scope.SearchAllFriendsPartial("", "0", "0", "1", "50");
        }
        else {
            $(".chatFormsOpt").removeClass("d-none");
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
            $scope.GetUserInfo(FeedChannelGroupID);

            $scope.crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);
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
        $scope.crm_get_feed_starred_messages(FeedChannelID);
        $scope.GetChatBackground(User_FeedChannelID);
        $scope.GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
        $(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
        $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
        $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
        $scope.MessageBoxUserProfileName = FeedChannelTitle;
        $(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
        $(".MessageBoxUserProfileName").html(FeedChannelTitle);
        $("#" + desktop + "SendMessage").attr("sendToFeedChannelID", FeedChannelID);
        $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
        $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
        $("#" + desktop + "SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
        $("#" + desktop + "SendMessage").attr("participanttypeid", participanttypeid);
        $("#" + desktop + "SendMessage").removeAttr("sendToCustomListID");
        $("#" + desktop + "SendMessage").attr("isBlocked", isBlocked);
        $("#" + desktop + "SendMessage").attr("TargetID", TargetID);
        $("#" + desktop + "SendMessage").attr("AgentMode", AgentMode);
        $("#" + desktop + "SendMessage").attr("CRMActivityChannelID", CRMActivityChannelID);
        $("#" + desktop + "SendMessage").attr("FeedID", FeedID);
        $("#" + desktop + "SendMessage").attr("AgentFeedChannelID", User_FeedChannelID);
        $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID", FilterOnFeedChannelID);



        $scope.GetDisappearMessageDetails();
        MuteNotificationCnt = 1;
        $scope.MuteNotification(User_FeedChannelID, "4", FeedChannelID, "0", "0");
        setTimeout(function run() {
            if (MuteNotificationCnt == 0) {
                if ($scope.MuteNotificationStatus.FeedChannelNotificationScopeID == "5") {
                    $(".MuteNotificationInfo").prop("checked", true);

                }
                else {
                    $(".MuteNotificationInfo").prop("checked", false);

                }

                if ($scope.MuteNotificationStatus.FeedChannelNotificationScopeID == "5") {
                    $(".MuteGroup").hide();
                    $(".UnMuteGroup").show();
                }
                else if ($scope.MuteNotificationStatus.FeedChannelNotificationScopeID == "2") {
                    $(".MuteGroup").show();
                    $(".UnMuteGroup").hide();
                }
                else {
                    $(".MuteGroup").show();
                    $(".UnMuteGroup").hide();
                }
            }
            else {
                setTimeout(run, 100);
            }
        }, 100);

        var pubnubchannel = "";
        if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
            pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
        }
        else {
            pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
        }
        if (participanttypeid == "9" || participanttypeid == "7" || participanttypeid == "15") {
            pubnubchannel = FeedChannelID;
        }

        chatMessageChannel = pubnubchannel;
        pubnub_FeedChannelID = pubnubchannel;
        $(".typingstatus").addClass("d-none");
        $scope.isTyping = false;
        $(".PostFloat_Participant[btnType!='plus_btn']").hide();
        setTimeout(function run(){
            if (chat_pubnub.isConnected) {
                chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
            }
            else {
                setTimeout(run,100)
            }
        },100)
        if (!AgentMode) {
            AgentMode = "false";
        }

        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;

        var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID
            + "&PubnubChannel=" + pubnub_FeedChannelID + "&AgentMode=" + AgentMode + "&FilterOnFeedChannelID=" + FilterOnFeedChannelID
            + "&CRMActivityChannelID=" + CRMActivityChannelID + "&EntityFeedChannelID=" + EntityFeedChannelID + "#Intent;scheme=https";
        //alert(href);
        $(".SendContactToUser").attr("href", href);
        if (!$(ele).hasClass("user_info")) {
            var feed_channel_id = 0;
            //if (AgentMode == "true") {
            //    fed_channel_id = FeedChannelID;
            //    FeedChannelID = FilterOnFeedChannelID;
            //    FilterOnFeedChannelID = fed_channel_id;

            //}

            if (FilterOnFeedChannelID == undefined) {
                FilterOnFeedChannelID = "0";
            }
            $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0", "", FilterOnFeedChannelID, LoginFeedChannel_ID);
          
                if (window.location.href.indexOf("/LeadIndex") != -1 && openPop == "Message") {
                    setTimeout(function run1() {

                        if ($("#single_grapevinepage_Messageslist_details").hasClass("open")) {

                            if (isMobile.any()) {
                                $("#teammessages").modal("open");
                            }
                            else {
                                $("#DeskTopChat").modal("open");
                            }

                        }
                        else {
                            setTimeout(run1, 100);
                        }
                    }, 100);
                }
                else {
                    if (isMobile.any()) {
                        $("#teammessages").modal("open");
                    }
                    else {
                        $("#DeskTopChat").modal("open");
                    }
                }
                
            

            if (AgentMode == "true") {
                var Ob = GetUserName(LoginFeedChannel_ID);
                var AgentProfile_Pic = Ob.Profile_Pic;
                $(".LoginUserProfilePic").attr("src", AgentProfile_Pic);
            }
        }
        else {
            if (participanttypeid == "1") {
                $("#userchat_userinfo").modal("open");
            }
            else if (participanttypeid == "9" || participanttypeid == "7") {
                $("#groupchat_groupinfo").modal("open");
            }
            else if (participanttypeid == "15") {
                $(".SendPageLocation").show();
                $("#pagechat_pageinfo").modal("open");
            }
        }


        if (isBlocked == 0) {
            getOnlineStatus(pubnubchannel, FeedChannelID);
        }


    });


}

$(document).on("click", ".gotofeedsgroup", function (e) {
    $(".SendPageLocation").hide();
    $(".gotofeedsgroup").parent().parent().removeClass("grey lighten-4");
    $(this).parent().parent().addClass("grey lighten-4");
    var DefaultMessage = $(this).attr("DefaultMessage");
    var CreateGroup = $(this).attr("CreateGroup");
    var AgentMode = $(this).attr("AgentMode");
    var CRMActivityChannelID = $(this).attr("CRMActivityChannelID");
    var FilterOnFeedChannelID = $(this).attr("FilterOnFeedChannelID");
    if (CreateGroup) {
        return false;
    }

    //$("#gravine_browser").modal("open");
    var myAudio =$(".audio_self_player")[0];

    if (myAudio && myAudio.duration > 0 && !myAudio.paused) {
        //playAudiosself($(".audio_outside_inbox_url"), 0)
        $(".audio_outside_inbox").removeClass("hide");
        $(".audio_outside_inbox").addClass("play_mode");

    } else {
        $(".audio_outside_inbox").removeClass("play_mode");
        $(".audio_outside_inbox").addClass("hide");

    }

    var buttonname = $(".GetAllGroups.selected").attr("buttonname");
    var type = $(this).attr("type");
    var isBlocked = $(this).attr("isBlocked");
    if (buttonname == undefined) {
        buttonname = $(this).attr("MessageType");
    }
    if (type == "Feed") {
        buttonname = "Messages";
    }
    if ($rootScope.LeadType == "True") {
        buttonname = "Messages";
    }

    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;

    var TargetID = "";
    var AssociateAgentFeedChannelID = "0";
    var AssociateProfileImg = "";
    var FeedChannelTitle = "";
    var LoginFeedChannel_ID =  $scope.LogUserDetail.LoginFeedChannelID;
    if (AgentMode == "true") {
        //FeedChannelID = $(this).attr("FilterOnFeedChannelID");
        TargetID = $(this).attr("FeedChannelID");
        User_FeedChannelID = $(this).attr("AgentFeedChannelID");
        AssociateAgentFeedChannelID = $(this).attr("AgentFeedChannelID");
        LoginFeedChannel_ID = $(this).attr("AgentFeedChannelID");
         AssociateProfileImg = $(this).attr("feedchannellogo");
        FeedChannelTitle = $(this).attr("FeedChannelTitle");
        $(".AssociateProfileImg").show();
        $(".AssociateProfileName").show();
        $(".AssociateProfileImg").attr("src", AssociateProfileImg);
        $(".AssociateProfile").attr("FeedChannelID", FilterOnFeedChannelID);
        $(".AssociateProfileImg").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
        $(".AssociateProfileName").html(FeedChannelTitle.trim());
    }
    else {
        $(".AssociateProfile").hide();
        $(".AssociateProfileImg").parent().hide();
        $(".AssociateProfileName").hide();
    }

    if (buttonname == "Messages" || type == "videocallbutton" || urlParam("OpenDesktopChat") == "Yes") {

        if (isMobile.any()) {
            if (!$("#AllChannels_Popup").hasClass("open")) {
                $("#AllChannels_Popup").modal("open");
            }
            
        }
        else {
            if (!$("#DeskTopChat").hasClass("open")) {
                if (AgentMode != "true") {
                    $rootScope.RefreshFeedChannels("1", "20", "Load Desktop Channels");
                }
                $("#DeskTopChat").modal("open");
            }
            
        }

        $(this).parent().parent().removeClass("bold_ex");
        $(this).parent().find(".unread_channel_count").remove();

        $(".pageloader").removeClass("showloader");
        $(".grpDefaultScreen").addClass("hide");
        var FeedChannelID = $(this).attr("FeedChannelID");
        if (chatMessageChannel) {
            chat_pubnub.unsubscribe({ channels: [chatMessageChannel] });
        }
        
        //var TargetID = $(this).attr("FilterOnFeedChannelID");
        //var FeedChannelID = $(this).attr("FilterOnFeedChannelID");
        //var TargetID = $(this).attr("FeedChannelID");
        
        
        //var FilterOnFeedChannelID = $(this).attr("FeedChannelID");
        //var FilterOnFeedChannelID = "";
        var FeedID = $(this).attr("FeedID");
        

        

        var btnType = $(this).attr("btnType");

        OpenChatInboxFromNotification("true", CRMActivityChannelID, FeedChannelID, FilterOnFeedChannelID,
    TargetID, AssociateAgentFeedChannelID, AssociateProfileImg, FeedChannelTitle, FeedID, User_FeedChannelID, LoginFeedChannel_ID,$(this));

        //isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
        //var FeedChannelLogo = "";
        //var FeedChannelGroupID = "";

        //var FeedChannelTitle = "";
        //var participanttypeid = "";
        //var FeedChannelBanner = "";
        //ShowOnlineUser();
        //GetChatMedia(FeedChannelID);
        //$scope.crm_insert_feed_disappearing_messages(FeedChannelID, "Get", User_FeedChannelID, "7");
        //ChatMessageFactory.GetUserDetailOverFeedChannelID(FeedChannelID).then(function mySuccess(response) {
        //    $scope.GetUserDetails = response;
        //    $scope.GetUserDetails.FeedChannelTitle = response.full_name;
        //    FeedChannelTitle = response.full_name;
        //    $scope.MessageBoxUserProfileName = FeedChannelTitle;
        //    FeedChannelGroupID = response.FeedChannelParticipantGroupID;
        //    FeedChannelLogo = response.Profile_Pic;
        //    participanttypeid = response.ParticipantTypeID;
        //    $scope.ChatParticipantTypeID = participanttypeid;
        //    FeedChannelBanner = response.Cover_Photo;
        //    if (btnType == "JoinGroup") {
        //        var LoginContactID = $("#customer_applicant").val();
        //        if (participanttypeid == "9") {
        //            Insert_WorkteamMembers(FeedChannelGroupID, LoginContactID, FeedChannelID);
        //        }
        //        else if (participanttypeid == "7") {
        //            crm_insert_Feed_GroupMembers(FeedChannelGroupID, LoginContactID, FeedChannelID);
        //        }
        //    }
        //    if (participanttypeid == "15") {
        //        $(".SendPageLocation").show();
        //    }

        //    if (participanttypeid == "9" || participanttypeid == "7" || participanttypeid == "15") {
        //        $(".SetGroupHighlights").attr("FeedChannelID", FeedChannelID)
        //        $("#SingleHeader").addClass("d-none");
        //        $("#SingleHeader").addClass("hide");
        //        $("#GroupHeader").removeClass("d-none");
        //        $("#GroupHeader").removeClass("hide");
        //        $(".SendContactToUser").removeClass("d-none");
        //        $(".SendContactToUser").removeClass("hide");
        //        $("#BroadcastHeader").addClass("d-none");
        //        $("#BroadcastHeader").addClass("hide");
        //        $("#PageHeader").addClass("d-none");
        //        $("#PageHeader").addClass("hide");
        //        GroupDetailsCnt = 1;
        //        if (participanttypeid == "15") {
        //            $scope.GetPageDetails(FeedChannelID, User_FeedChannelID);
        //            $scope.crm_get_feed_Page_Addresses(User_FeedChannelID, FeedChannelID);
        //        }
                
        //        //$(".ShareGrapevineGroup").attr("href", "intent://ShareToAnother&https://www.grapevine.work/Grapevine/Index.html?FeedChannelID=" + FeedChannelID + "&LinkType=JoinGroup#Intent;scheme=https;")
        //        $scope.GetGroupMembersAdmin(FeedChannelID, "1", "20");
               
        //        setTimeout(function run() {
        //            if (GroupDetailsCnt == 0) {
        //                //if (($scope.GroupAdminMembers.canpostmessage == 1 && $scope.GroupAdminMembers.loginadminrole == "1") || ($scope.GroupAdminMembers.canpostmessage == 0)) {
        //                if ($scope.GroupAdminMembers.canpostmessage==1) {
        //                    $(".msgchatcontentbox").removeClass("d-none");
        //                    $(".MessageInputDiv").removeClass("d-none");
        //                    $(".chatFormsOpt").removeClass("d-none");
        //                }
        //                else {
        //                    $(".chatFormsOpt").addClass("d-none");
        //                    $(".msgchatcontentbox").addClass("d-none");
        //                    $(".MessageInputDiv").addClass("d-none");
        //                }
        //                $("#GroupDescription").val($scope.GroupAdminMembers.description);
        //                $("#CustomListName").val($scope.GroupAdminMembers.title);
        //                $(".UpdateGroupDescription").attr("participanttypeid", participanttypeid);
        //                $(".UpdateGroupDescription").attr("FeedChannelGroupID", FeedChannelGroupID);
        //                $(".UpdateGroupDescription").attr("TypeID", $scope.GroupAdminMembers.typeid);
        //                $(".UpdateCustomListName").attr("participanttypeid", participanttypeid);
        //                $(".UpdateCustomListName").attr("FeedChannelGroupID", FeedChannelGroupID);
        //                $(".UpdateCustomListName").attr("TypeID", $scope.GroupAdminMembers.typeid);
        //                var MembersName = "";
        //                $("#GroupMembers").html("");
        //                var j = 0;
        //                var _GroupAdminMembers = $scope.GroupAdminMembers._GroupAdminMembers;
        //                $.each(_GroupAdminMembers, function (i) {
        //                    if (_GroupAdminMembers[i].active == "1") {
        //                        if (MembersName == "") {
        //                            j = 1;
        //                            MembersName = _GroupAdminMembers[i].full_name.split(" ")[0];
        //                        }
        //                        else {
        //                            if (j <= 2) {
        //                                j = j + 1;
        //                                MembersName = MembersName + ", " + _GroupAdminMembers[i].full_name.split(" ")[0];
        //                            }
        //                            else {
        //                                return;
        //                            }
        //                        }
        //                    }

        //                });
        //                $("#GroupMembers").html(MembersName + "...");
        //                $scope.GetCodedUrl = "https://www.grapevine.work/Grapevine/Index.html?FeedChannelID=" + FeedChannelID + "&LinkType=JoinGroup";
        //                $(".GetCodedUrl").attr("Url", "https://www.grapevine.work/Grapevine/Index.html?FeedChannelID=" + FeedChannelID + "&LinkType=JoinGroup");
        //            }
        //            else {
        //                setTimeout(run, 100);
        //            }
        //        }, 100);

        //        GetAllChatParticipants("", "0", "1", "20");
        //        //SearchFriendsPartial($(this).val(), "0", "1");
        //        LoadForwardMessageScroll();

        //        if (AgentMode == "true" && participanttypeid == "15") {
        //            $(".chatFormsOpt").removeClass("d-none");
        //        }
        //        //$scope.SearchAllFriendsPartial("", "0", "0", "1", "50");
        //    }
        //    else {
        //        $(".chatFormsOpt").removeClass("d-none");
        //        $(".msgchatcontentbox").removeClass("d-none");
        //        $("#SingleHeader").removeClass("d-none");
        //        $("#SingleHeader").removeClass("hide");
        //        $("#GroupHeader").addClass("d-none");
        //        $("#GroupHeader").addClass("hide");
        //        $(".SendContactToUser").removeClass("d-none");
        //        $(".SendContactToUser").removeClass("hide");
        //        $("#BroadcastHeader").addClass("d-none");
        //        $("#BroadcastHeader").addClass("hide");
        //        $("#PageHeader").addClass("d-none");
        //        $("#PageHeader").addClass("hide");
        //        $scope.GetUserInfo(FeedChannelGroupID);
             
        //        $scope.crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);
        //        $(".ShareChatProfile").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/User_Profile?FeedChannelID=" + FeedChannelID + "#Intent;scheme=https;");
        //        if (isBlocked == "0") {
        //            var html = $(".BlockHtmlPopUp").html();
        //            html = html.replace("Unblock", "Block");
        //            $(".BlockHtmlPopUp").html(html);
        //            $($(".BlockChatUserForMessage")[0]).attr("block", "Block");
        //            $($(".BlockChatUserForMessage")[0]).html("Block");
        //            $(".BlockChatUserForMessage[block='Report_Block']").removeClass("hide");
        //        }
        //        else {
        //            var html = $(".BlockHtmlPopUp").html();
        //            html = html.replace("Block", "Unblock");
        //            $(".BlockHtmlPopUp").html(html);
        //            $($(".BlockChatUserForMessage")[0]).attr("block", "Unblock");
        //            $($(".BlockChatUserForMessage")[0]).html("Unblock");
        //            $(".BlockChatUserForMessage[block='Report_Block']").addClass("hide");
        //        }
        //    }
        //     $scope.crm_get_feed_starred_messages(FeedChannelID);
        //    $scope.GetChatBackground(User_FeedChannelID);
        //    $scope.GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
        //    $(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
        //    $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
        //    $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
        //    $scope.MessageBoxUserProfileName = FeedChannelTitle;
        //    $(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
        //    $(".MessageBoxUserProfileName").html(FeedChannelTitle);
        //    $("#"+desktop+"SendMessage").attr("sendToFeedChannelID", FeedChannelID);
        //    $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
        //    $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
        //    $("#"+desktop+"SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
        //    $("#"+desktop+"SendMessage").attr("participanttypeid", participanttypeid);
        //    $("#"+desktop+"SendMessage").removeAttr("sendToCustomListID");
        //    $("#"+desktop+"SendMessage").attr("isBlocked", isBlocked);
        //    $("#"+desktop+"SendMessage").attr("TargetID", TargetID);
        //    $("#" + desktop + "SendMessage").attr("AgentMode", AgentMode);
        //    $("#" + desktop + "SendMessage").attr("CRMActivityChannelID", CRMActivityChannelID);
        //    $("#" + desktop + "SendMessage").attr("FeedID", FeedID);
        //    $("#" + desktop + "SendMessage").attr("AgentFeedChannelID", User_FeedChannelID);
        //    $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID", FilterOnFeedChannelID);



        //    $scope.GetDisappearMessageDetails();
        //    MuteNotificationCnt = 1;
        //    $scope.MuteNotification(User_FeedChannelID, "4", FeedChannelID, "0", "0");
        //    setTimeout(function run() {
        //        if (MuteNotificationCnt == 0) {
        //            if ($scope.MuteNotificationStatus.FeedChannelNotificationScopeID == "5") {
        //                $(".MuteNotificationInfo").prop("checked", true);

        //            }
        //            else {
        //                $(".MuteNotificationInfo").prop("checked", false);

        //            }

        //            if ($scope.MuteNotificationStatus.FeedChannelNotificationScopeID == "5") {
        //                $(".MuteGroup").hide();
        //                $(".UnMuteGroup").show();
        //            }
        //            else if ($scope.MuteNotificationStatus.FeedChannelNotificationScopeID == "2") {
        //                $(".MuteGroup").show();
        //                $(".UnMuteGroup").hide();
        //            }
        //            else {
        //                $(".MuteGroup").show();
        //                $(".UnMuteGroup").hide();
        //            }
        //        }
        //        else {
        //            setTimeout(run, 100);
        //        }
        //    }, 100);

        //    var pubnubchannel = "";
        //    if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
        //        pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
        //    }
        //    else {
        //        pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
        //    }
        //    if (participanttypeid == "9" || participanttypeid == "7") {
        //        pubnubchannel = FeedChannelID;
        //    }

        //    chatMessageChannel = pubnubchannel;
        //    pubnub_FeedChannelID = pubnubchannel;
        //    $(".typingstatus").addClass("d-none");
        //    $scope.isTyping = false;
        //    $(".PostFloat_Participant[btnType!='plus_btn']").hide();
        //    chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
        //    if (!AgentMode) {
        //        AgentMode = "false";
        //    }

        //        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;

        //    var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID
        //        + "&PubnubChannel=" + pubnub_FeedChannelID + "&AgentMode=" + AgentMode + "&FilterOnFeedChannelID=" + FilterOnFeedChannelID
        //        + "&CRMActivityChannelID=" + CRMActivityChannelID + "&EntityFeedChannelID=" + EntityFeedChannelID + "#Intent;scheme=https";
        //    //alert(href);
        //    $(".SendContactToUser").attr("href", href);
        //    if (!$(this).hasClass("user_info")) {
        //        var feed_channel_id = 0;
        //        //if (AgentMode == "true") {
        //        //    fed_channel_id = FeedChannelID;
        //        //    FeedChannelID = FilterOnFeedChannelID;
        //        //    FilterOnFeedChannelID = fed_channel_id;
                    
        //        //}

        //        if (FilterOnFeedChannelID == undefined) {
        //            FilterOnFeedChannelID = "0";
        //        }
        //        $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0", "", FilterOnFeedChannelID, LoginFeedChannel_ID);
        //            if (isMobile.any()) {
        //                $("#teammessages").modal("open");
        //        }

        //        if (AgentMode == "true") {
        //            var Ob = GetUserName(LoginFeedChannel_ID);
        //            var AgentProfile_Pic = Ob.Profile_Pic;
        //            $(".LoginUserProfilePic").attr("src", AgentProfile_Pic);
        //        }
        //    }
        //    else {
        //        if (participanttypeid == "1") {
        //            $("#userchat_userinfo").modal("open");
        //        }
        //        else if (participanttypeid == "9" || participanttypeid == "7") {
        //            $("#groupchat_groupinfo").modal("open");
        //        }
        //        else if (participanttypeid == "15") {
        //            $(".SendPageLocation").show();
        //            $("#pagechat_pageinfo").modal("open");
        //        }
        //    }

            
        //    if (isBlocked == 0) {
        //        getOnlineStatus(pubnubchannel, FeedChannelID);
        //    }

            
        //    if (DefaultMessage != "undefined" && DefaultMessage != "" && DefaultMessage != null) {
        //        $("#TextMessage").val(DefaultMessage);
        //        $("#DesktopTextMessage").val(DefaultMessage);
                
        //    }

        //});
    }
});

$scope.MuteUserForFeedChannel = function () {
    var obj = this.y;
    var IsMuted = obj.messagemuted;
    if (!IsMuted) {
        IsMuted = 1;
    }
    else {
        IsMuted = 0;
    }
    var MuteFeedChannelID = obj.feedchannel_id;
    var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendtofeedchannelid");
    $scope.crm_update_feed_message_mute(MuteFeedChannelID, FeedChannelID, IsMuted)
}
$scope.crm_update_feed_message_mute = function (MuteFeedChannelID, FeedChannelID, Mute) {
    $http.get("/workplace/crm_update_feed_message_mute?MuteFeedChannelID=" + MuteFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&Mute=" + Mute).then(function mySuccess(response) {
        var result = response;
        $scope.GetGroupMembersAdmin(FeedChannelID, "1", "20");
    });
}
$scope.GetPageDetails = function (FeedChannelID, LoginFeedChannelID) {
    $http.get("/workplace/GetPageDetails?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
        $scope.PageDetails = $.parseJSON(response.data.ActionResult.result);
    });
}

$scope.crm_get_feed_Page_Addresses = function (LoginFeedChannelID, FeedChannelID) {
    $http.get("/workplace/crm_get_feed_Page_Addresses?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
        $scope.PageAddressDetails = response.data;
        
        
    });
}


$(document).on("click", ".StarredMessage", function (e) {
    if (desktop) {
        var FeedID = $(this).attr("FeedID");
        var starmsg = $(this).attr("starmsg");
        if (starmsg == "0" || starmsg == undefined) {
            starred = "1";
        }
        else {
            starred = "0";
        }
        var Button = $(this);
        var btnType = $(this).attr("btnType");
        if (btnType) {
            $(".selectedChatToForward:checked").each(function () {
                FeedID = $(this).attr("FeedID");
                var starmsg = $(this).attr("starmsg");
                if (starmsg == "0" || starmsg == undefined) {
                    starred = "1";
                }
                else {
                    starred = "0";
                }
                crm_Insert_Star_Label_Message(FeedID, "1", starred, "0", "0", "", "0");
            });
            $(".divForwardChat").addClass("hide");
            $(".MessageInputDiv").removeClass("hide");
        }
        else {
            crm_Insert_Star_Label_Message(FeedID, "1", starred, "0", "0", Button, "0");
        }
        
    }
    else {
        $(".msgselectshadow").each(function (i) {
            var FeedID = $(this).prev().attr("FeedID");

            var Starmsg = $(this).parent().attr("starmsg");
            var starred = "0";
            if (Starmsg == "0" || Starmsg == undefined) {
                starred = "1";
            }
            else {
                starred = "0";
            }
            var Button = $(this);
            crm_Insert_Star_Label_Message(FeedID, "1", starred, "0", "0", Button, "0");

        })
    }
    
    e.stopImmediatePropagation();
});
$(document).on("click", ".StarredMessageFromPop", function (e) {
var FeedID = $(this).attr("FeedID");
crm_Insert_Star_Label_Message(FeedID, "1", "1", "0", "0", "", "0");
e.stopImmediatePropagation();
})
var RecipientsMembers = [];
$(document).on("change", ".RecipientsMembers", function () {
$("#TaggedRecipientsMembers").html("");
var checked = $(this).prop("checked");
var Profile_Pic = $(this).attr("Profile_Pic");
var Full_Name = $(this).attr("Profile_Name");
var contactid = $(this).attr("ContactID");
var index = RecipientsMembers.findIndex(x => x.contactid == contactid);
if (checked && index == -1) {
RecipientsMembers.push({ Full_Name: Full_Name.split(" ")[0], Profile_Pic: Profile_Pic, contactid: contactid });
}
else {
RecipientsMembers.splice(index, 1)
}
Profile_Pic = "";
Full_Name = "";
contactid = "";
$.each(RecipientsMembers, function (i) {
$("#TaggedRecipientsMembers").append(" <a href='#!' class='c_black center-align mlr8px-im'>" +
"<img src='" + RecipientsMembers[i].Profile_Pic + "' alt_firstleter='" + RecipientsMembers[i].Full_Name.substring(0, 1) + "' height='35' width='35' class='vamcircle'>" +
"<div class=''>" + RecipientsMembers[i].Full_Name + "</div>" +
"</a>");
});

})
$(document).on("click", ".UpdateRecipients", function (e) {
    var participanttypeid = $("#" + desktop + "SendMessage").attr("participanttypeid");
    var sendtofeedchannelgroupid = $("#" + desktop + "SendMessage").attr("sendtofeedchannelgroupid");
    var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendtofeedchannelid");
    if (participanttypeid == "9") {
        $.each(RecipientsMembers, function (i) {
            Insert_WorkteamMembers(sendtofeedchannelgroupid, RecipientsMembers[i].contactid, FeedChannelID);


        });

    }
    else if (participanttypeid == "7") {
        $.each(RecipientsMembers, function (i) {
            crm_insert_Feed_GroupMembers(sendtofeedchannelgroupid, RecipientsMembers[i].contactid, FeedChannelID);
        });


    }
    else {
        var CustomListName = $("#CustomListNamespn").html();
        $.each(RecipientsMembers, function (i) {
            crm_insert_Feed_customList(CustomListName.trim(), RecipientsMembers[i].contactid, "", "0");
        });
        var CustomListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");

        GetAllCustomListRec(CustomListID);
        RecipientsMembers = [];
    }

    $("#RecipientsForBroadCastList").modal("close");
    $("#AddParticipantInGroup").modal("close");
    e.stopImmediatePropagation();
});

function crm_insert_Feed_customList(CustomListName, FriendID, CustomListImagepath, CustomListID) {
$.ajax({
type: "GET",
url: "/workplace/crm_insert_Feed_customList",
data: { CustomListName: CustomListName, CustomListImagepath: CustomListImagepath, FriendID: FriendID, CustomListID: CustomListID },
async: false,
success: function () {

}
})
}
$(document).on("click", ".CloseUpdateRecipient", function () {
RecipientsMembers = [];
});
function GetAllCustomListRec(CustomListID) {
$http.get("/workplace/GetAllCustomListRec?CustomListID=" + CustomListID).then(function mySuccess(response) {
if (CustomListID == "0") {
$scope.GetAllCustomListRec = response.data;
$scope.CustomList = response.data;
}
else {
$scope.BroadCastListDetails = response.data[0];
}


});
}

$scope.GetLoginFriends = function () {
    //GetMyFriends("0");
    GetAllChatParticipants("", "1", "1", "20");
    LoadFunctions();
}

function LoadFunctions() {
    $("#RecipientsForBroadCastList").scroll(function (e) {
        var windowheight = $("#RecipientsForBroadCastList").height();
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $("#RecipientsForBroadCastList").scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $scope.Participant_PageNo;
            var participanttypeid = 1;
            var SearchString = "";
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                GetAllChatParticipants(SearchString, participanttypeid, PageNo, "20");
            }
        }
    });

    $("#AddParticipantInGroup").scroll(function (e) {
        var windowheight = $("#AddParticipantInGroup").height();
        var documentheight = $(this).find(".model_content").height();
        var scrolltop = $("#AddParticipantInGroup").scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $scope.Participant_PageNo;
            var participanttypeid = 1;
            var SearchString = "";
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                GetAllChatParticipants(SearchString, participanttypeid, PageNo, "20");
            }
        }
    });
}
$(document).on("keyup", "#DesktopSearchParticipants", function () {
    var SearchString = $(this).val();
    if (SearchString.length > 3) {
        GetAllChatParticipants(SearchString, "1", "1", "20");
    }
    
})
function GetAllChatParticipants(SearchString, FeedChannelParticipantTypeID, PageNo, PageSize) {
    $http.get("/workplace/GetAllChatParticipants?SearchString=" + SearchString + "&FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&WhereOneCanPostOnly=1&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
        if (PageNo == "1") {
            $scope.usersallfriends = response.data._Feed_Channel_List;
        }
        else {
            $scope.usersallfriends = $scope.usersallfriends.concat(response.data._Feed_Channel_List);
        }
        if (response.data._Feed_Channel_List.length > 0) {
            $scope.Participant_PageNo = PageNo;
        }
        refreshsuggested = 0;
    });
}
function GetMyFriends(FeedChannelID) {
    $http.get("/workplace/GetAllSuggestedFeedChannelFriends?LoginFeedChannelID=" + $scope.LogUserDetail.LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
        $scope.usersallfriendsPage = response.data;
        $scope.usersallfriends = response.data;
        $(".pageloader").removeClass("showloader");
    });
    $http.get("/workplace/SearchAllFriendsPartial?SearchString=&Requested=1&FeedChannelID=" + FeedChannelID + "&PageID=1&PageSize=20").then(function mySuccess(response) {
        $scope.pendinginvitations = response.data;
    });
    $(".pageloader").removeClass("showloader");
}
function crm_insert_Feed_GroupMembers(CommunityGroupID, MemberID, FeedChannelID) {
$.ajax({
type: "GET",
url: "/workplace/crm_insert_Feed_GroupMembers",
data: { CommunityGroupID: CommunityGroupID, MemberID: MemberID },
async: false,
success: function () {
GetGroupAdminMembers(FeedChannelID);

}
});
}
$scope.GroupRecord = [];
function Insert_WorkteamMembers(WorkTeamID, MemberID, FeedChannelID) {
$.ajax({
type: "GET",
url: "/workplace/Insert_WorkteamMembers",
data: { WorkTeamID: WorkTeamID, MemberID: MemberID },
async: false,
success: function () {
GetGroupAdminMembers(FeedChannelID);

}
})
}
function GetGroupAdminMembers(FeedChannelID) {
    $http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + FeedChannelID + "&PageNo=1&PageSize=20").then(function mySuccess(response) {

        $scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);

        if ($scope.GroupRecord.table) {
            $scope.GroupAdminMembers = $scope.GroupRecord.table[0];
            $scope.GroupAdminMembers._GroupAdminMembers = $scope.GroupRecord.table1;

            $scope.GroupAdminMembers._GroupMembers = $scope.GroupRecord.table2;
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
        }
       
    });
}
$(document).on("click", ".ChatFilterOptions", function () {
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    $scope.GetAllFeedLabels("1", "0", "1", User_FeedChannelID);
})
$(document).on("click", ".SetLabelFor", function (e) {
    var LabelFor = $(this).attr("For");
    if (!LabelFor) {
        LabelFor = $(this).attr("LabelFor");
    }
    var FeedID = $(this).attr("FeedID");
if (LabelFor == "Group") {
var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
$(".InsertLabel").attr("FeedChannelID", FeedChannelID);
$(".InsertLabel").attr("LabelFor", LabelFor);
}
else if (LabelFor == "FeedChannel") {
    $(".InsertLabel").attr("LabelFor", LabelFor);
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    $scope.GetAllFeedLabels("1", "0", "1", User_FeedChannelID);
}
else {
    $(".InsertLabel").attr("LabelFor", "FeedID");
    if (!FeedID) {
        FeedID="0";
    }
    $(".InsertLabel").attr("FeedID", FeedID);
}
e.stopImmediatePropagation();
});

$(document).on("click", ".remove_reply_html", function () {
    $("." + desktop + "inputaction").html("");
});
function LoadChatInbox(FeedID, FeedChannelParticipantGroupID, User_FeedChannelID, FeedChannelLogo, GroupName, FeedChannelID,FeedChannelTitle,PopupType) {
    $("#SingleHeader").removeClass("d-none");
    $("#SingleHeader").removeClass("hide");
    $("#GroupHeader").addClass("d-none");
    $("#GroupHeader").addClass("hide");
    $("#BroadcastHeader").addClass("d-none");
    $("#BroadcastHeader").addClass("hide");
    $("#PageHeader").addClass("d-none");
    $("#PageHeader").addClass("hide");
    $(".SendContactToUser").removeClass("d-none");
    $(".SendContactToUser").removeClass("hide");
    $scope.GetUserInfo(FeedChannelParticipantGroupID);
    GetChatMedia(FeedChannelID);
    $scope.crm_get_feed_starred_messages(FeedChannelID);
    $scope.crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);

    $scope.GetChatBackground(User_FeedChannelID);
    $scope.GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
    $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
    $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
    $scope.MessageBoxUserProfileName = FeedChannelTitle;
    $(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
    $(".MessageBoxUserProfileName").html(FeedChannelTitle);
    $("#" + desktop + "SendMessage").attr("sendToFeedChannelID", FeedChannelID);
    $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
    $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
    $("#" + desktop + "SendMessage").attr("sendToFeedChannelGroupID", FeedChannelParticipantGroupID);

    MuteNotificationCnt = 1;
    $scope.MuteNotification(User_FeedChannelID, "4", FeedChannelID, "0", "0");
    setTimeout(function run() {
        if (MuteNotificationCnt == 0) {
            if ($scope.MuteNotificationStatus.FeedChannelNotificationScopeID == "5") {
                $(".MuteNotificationInfo").prop("checked", true);

            }
            else {
                $(".MuteNotificationInfo").prop("checked", false);

            }
        }
        else {
            setTimeout(run, 100);
        }
    }, 100);

    var pubnubchannel = "";
    if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
        pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
    }
    else {
        pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
    }
    pubnub_FeedChannelID = pubnubchannel;
    $(".typingstatus").addClass("d-none");
    $scope.isTyping = false;
    $(".PostFloat_Participant[btnType!='plus_btn']").hide();
    chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
    var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID + "#Intent;scheme=https";
    //alert(href);
    $(".SendContactToUser").attr("href", href);
    if (!PopupType) {
        $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
    }
    
    if (desktop != "" && !PopupType) {
        CreateReplyHtml(FeedID, FeedChannelID, User_FeedChannelID, FeedChannelTitle + "." + GroupName, "Private");
    }
    
}
$(document).on("click", ".DesktopReplyPrivately", function () {
    var FeedID = $(this).attr("FeedID");
    var FeedChannelParticipantGroupID = $(this).attr("FeedChannelParticipantGroupID");
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var FeedChannelLogo = $(this).attr("feedchannellogo");
    var GroupName = $(".MessageBoxUserProfileName").attr("name");

    var FeedChannelID = $(this).attr("FeedbyFeedChannelID");
    var FeedChannelTitle = $(this).attr("FeedbyFeedChannelName");
    LoadChatInbox(FeedID, FeedChannelParticipantGroupID, User_FeedChannelID, FeedChannelLogo, GroupName, FeedChannelID, FeedChannelTitle);

    //$("#groupchat_groupinfo").modal("close");
    e.stopImmediatePropagation();
});
function CreateReplyHtml(FeedID, FeedbyFeedChannelID, UserFeedChannelID, FeedbyFeedChannelName,Type) {
    if ($("." + desktop + "inputaction>." + desktop + "s_r_replybox").length < 1) {

        $("." + desktop + "inputaction").append("<div class='mb10px d-flex brds5px " + desktop + "s_r_replybox'>" +

                                    "<div class='grey lighten-2  fg1 brds5px  d-flex overflow_hidden f13px'>" +
                                        "<div class='blue  ' style='width: 4px;'></div>" +
                                        "<div class='fg1 padding10px  d-flex alignv '>" +
                                           " <div class=' '>" +
                                                "<div class='bold_ex blue-text mb5px " + desktop + "s_r_name'>You</div>" +
                                                "<div class='f15px d-flex alignv'>" +
                                                    "<i class='material-icons mr10px grey-text text-darken-3 f20px'>photo_camera</i>" +
                                                   "<span class='" + desktop + "s_r_msgbox'></span>" +
                                                "</div>" +
                                            "</div>" +
                                        "</div>" +
                                        "<div class='" + desktop + "docfile_box_pre w60px h60px'>" +
                                            //"<img class='coversize vam' height='100' width='100' src='https://image.shutterstock.com/image-vector/back-muscles-labeled-anatomical-educational-260nw-1797917749.jpg'>"+
                                        "</div>" +
                                    "</div>" +
                                    "<a class='ml10px alignv_s remove_reply_html point-flex box35px mw35px circle grey-text text-darken-1 waves-effect waves-hover material-icons'>close</a>" +
                               " </div>");

    }
    $("." + desktop + "inputaction ." + desktop + "s_r_msgbox").html("")
    var x = $(".comp_msg[FeedID='" + FeedID + "']").find(".msg .chat_mymsg").text();
    var Name = "You";
    if (UserFeedChannelID != FeedbyFeedChannelID) {
        Name = FeedbyFeedChannelName;
    }
    var docfiles = "";
    if ($(".comp_msg[FeedID='" + FeedID + "']").find(".GetAllChatMedia").length > 0) {
        docfiles = $(".comp_msg[FeedID='" + FeedID + "']").find(".GetAllChatMedia").html();
    }
    else if ($(".comp_msg[FeedID='" + FeedID + "']").find(".docfilemsg").length > 0) {
        docfiles = $(".comp_msg[FeedID='" + FeedID + "']").find(".docfilemsg").html();
    }

    $("." + desktop + "inputaction ." + desktop + "s_r_msgbox").text(x);
    $("." + desktop + "inputaction ." + desktop + "s_r_name").html(Name);
    $("." + desktop + "inputaction ." + desktop + "s_r_msgbox").attr("FeedID", FeedID);
    $("." + desktop + "docfile_box_pre").html(docfiles);
}
$(document).on("click", ".DesktopReplyChat", function () {
    var FeedID = $(this).attr("FeedID");
    var FeedbyFeedChannelID = $(this).attr("FeedbyFeedChannelID");
    var FeedbyFeedChannelName = $(this).attr("FeedbyFeedChannelName");
    var UserFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    
    CreateReplyHtml(FeedID, FeedbyFeedChannelID, UserFeedChannelID, FeedbyFeedChannelName);
})

$(document).on("click", ".ReplyPrivately", function (e) {

var FeedID = $(".msgselectshadow").prev().attr("FeedID");
var Name = $(".msgselectshadow").prev().attr("FeedbyFeedChannelName");

var FeedChannelParticipantGroupID = $(".msgselectshadow").prev().attr("FeedChannelParticipantGroupID");
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var FeedChannelLogo = $(".msgselectshadow").prev().attr("feedchannellogo");
var GroupName = $(".MessageBoxUserProfileName").attr("name");

var FeedChannelID = $(".msgselectshadow").prev().attr("FeedbyFeedChannelID");


LoadChatInbox(FeedID, FeedChannelParticipantGroupID, User_FeedChannelID, FeedChannelLogo, GroupName, FeedChannelID, Name);
if ($(".inputaction>.s_r_replybox").length < 1) {

$(".inputaction").prepend('<div class="s_r_replybox" removeme>' +
'<div class="s_r_boxinfo">' +
'<div class="s_r_name">You</div>' +
'<div class="s_r_msgbox">chekcing</div>' +
'</div>' +
'<div class="docfile_box_pre"><a href="#!" class="s_r_replybox-close" remove><i class="material-icons">close</i></a></div>' +
'</div>')

}
$(".inputaction .s_r_msgbox").html("")
var x = $(".msg[FeedID='" + FeedID + "']").find(".chat_mymsg[FeedID='" + FeedID + "']").text();
$(".inputaction .s_r_msgbox").text(x);
$(".inputaction .s_r_msgbox").attr("FeedID", FeedID);
$(".inputaction .s_r_msgbox").attr("ReplyPrivate", FeedID);
$(".inputaction .s_r_name").text(Name + "." + GroupName);
$(".docfile_box_pre").append('<a href="#!" class="s_r_replybox-close" remove><i class="material-icons">close</i></a>');

$(".msg[FeedID='" + FeedID + "']").find(".chat_mymsg[FeedID='" + FeedID + "']").parent().parent().parent().addClass("slidepositon_msg");
if ($(".msg[FeedID='" + FeedID + "']").find(".chat_mymsg[FeedID='" + FeedID + "']").parent().parent().parent().find(".right_slide_action_icon").length < 1) {
    $(".msg[FeedID='" + FeedID + "']").find(".chat_mymsg[FeedID='" + FeedID + "']").parent().parent().parent().prepend("<div class='right_slide_action_icon'><i class='material-iconsmlr8px-im vas'>reply</i></div>")

}
$(".userchatheader").css("display", "flex");
$(".msgeditheader").css("display", "none");
e.stopImmediatePropagation();
});
$scope.SetParticipantPop = function () {
var FullName = this.y.full_name;
var FeedChannelID = this.y.feedchannel_id;
var MemberRole = this.y.memberrole;
var ContactID = this.y.memberid;
var UserFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var MyMemberRole = $(".GroupMembersInfo[FeedChannelID='" + UserFeedChannelID + "']").attr("MemberRole");
if (FeedChannelID != UserFeedChannelID) {
if (MyMemberRole == "Owner" || MyMemberRole == "Administrator" || MyMemberRole == "Manager") {
if (MemberRole != "Owner" && MemberRole != "Administrator") {
$(".RemoveParticipant").removeClass("hide");
$(".RemoveParticipant").addClass("d-block");
$(".RemoveParticipant").attr("FeedChannelID", FeedChannelID);
$(".RemoveParticipant").attr("ContactID", ContactID);
$(".MakeGroupAdmin").removeClass("hide");
$(".MakeGroupAdmin").addClass("d-block");
$(".MakeGroupAdmin").attr("FeedChannelID", FeedChannelID);
$(".MakeGroupAdmin").attr("ContactID", ContactID);
if (MyMemberRole == "Owner") {
$(".MakeGroupAdmin").attr("RoleID", "1");
}
else {
$(".MakeGroupAdmin").attr("RoleID", "2");
}
}
else {
$(".MakeGroupAdmin").addClass("hide");
$(".MakeGroupAdmin").removeClass("d-block");
}

}
else {
$(".RemoveParticipant").addClass("hide");
$(".RemoveParticipant").removeClass("d-block");
$(".MakeGroupAdmin").addClass("hide");
$(".MakeGroupAdmin").removeClass("d-block");
}
$(".MessageToParticipant").attr("FeedChannelParticipantGroupID", ContactID);
$(".MessageToParticipant").html("Message " + FullName);
$(".MessageToParticipant").attr("FeedChannelID", FeedChannelID);
$(".MessageToParticipant").attr("FeedChannelLogo", this.y.ProfilePic);

$(".MessageToParticipant").attr("FeedChannelTitle", FullName);

$(".ViewParticipant").html("View " + FullName);
$(".MessageToParticipant").attr("FeedChannelID", FeedChannelID);
$("#partcipantclickoption").modal("open");
}


}


$scope.SetFeedChannelID = function () {
    var FeedChannelID = this.x.FeedChannel_ID;
    $(".MuteNotification").attr("FeedChannelID", FeedChannelID);
    $(".ClearGroupChat").attr("FeedChannelID", FeedChannelID);
    $(".ExitGroup").attr("FeedChannelID", FeedChannelID);
}


$(document).on("click", ".foward_msg", function () {
    var FeedID = $(this).attr("FeedID");
    
    $(".selectedChatToForward[FeedID='" + FeedID + "']").attr("checked", "checked");
    $(".selectedChatToForward").parent().addClass("crbox cr_toggle");
    $(".divForwardChat").removeClass("hide");
    $(".MessageInputDiv").addClass("hide");
    var len = $(".selectedChatToForward:checked").length;
    $(".SelectedMessages").html(len + " Selected");
});
$(document).on("change", ".selectedChatToForward", function () {
    var len = $(".selectedChatToForward:checked").length;
    $(".SelectedMessages").html(len + " Selected");
    if (len == 0) {
        $(".divForwardChat").addClass("hide");
        $(".MessageInputDiv").removeClass("hide");
        $(".selectedChatToForward").parent().removeClass("crbox cr_toggle");
    }
    else {
        $(".divForwardChat").removeClass("hide");
        $(".MessageInputDiv").addClass("hide");
    }
})
$(document).on("click", ".ExitGroup", function (e) {
    var FeedChannelID = $(this).attr("FeedChannelID");
    
    if (!FeedChannelID) {
        FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
        
    }
    var ContactID = $("#customer_applicant").val();
    $(this).removeAttr("FeedChannelID");
LeaveMember(FeedChannelID, ContactID);
$scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");

var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var pubnubchannel = "";
var participanttypeid = $("#" + desktop + "SendMessage").attr("participanttypeid");
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
    pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
    pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
if (participanttypeid == "9" || participanttypeid == "7" || participanttypeid == "15") {
    pubnubchannel = FeedChannelID;
}

chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: true });
e.stopImmediatePropagation();
});

function LeaveMember(FeedChannelID, ContactID) {
    var UserFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
$.ajax({
type: "GET",
url: "/workplace/crm_feed_Leave_FeedChannel",
data: { ContactID: '', FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID, FeedTypeID: "1" },
async: false,
success: function (response) {
M.toast({ html: "Member Removed." }, 1000);
GetGroupAdminMembers(FeedChannelID);

}
})
}
$(document).on("click", ".RemoveParticipant", function (e) {
var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
var ContactID = $(this).attr("ContactID");
RemoveMember(ContactID, FeedChannelID, "1");
$scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var pubnubchannel = "";
var participanttypeid = $("#" + desktop + "SendMessage").attr("participanttypeid");
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
    pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
    pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
if (participanttypeid == "9" || participanttypeid == "7" || participanttypeid == "15") {
    pubnubchannel = FeedChannelID;
}


chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: true });
e.stopImmediatePropagation();
});
$(document).on("click", ".MessageInfo", function (e) {
    var FeedID = $(".msgselectshadow").prev().attr("FeedID");
    if (!FeedID) {
        FeedID = $(this).attr("FeedID");
    }
var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
var CustomListID = $("#"+desktop+"SendMessage").attr("sendToCustomListID");
if (CustomListID != undefined) {
FeedChannelID = "0";

}
else {
CustomListID = "0";
}
$scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomListID, FeedID);
GetFeedStatus(FeedID, FeedChannelID);
e.stopImmediatePropagation();
})

function GetFeedStatus(FeedID, FeedChannelID) {
    $http.get("/workplace/GetFeedStatus?FeedID=" + FeedID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
$scope.GetFeedStatus = response.data;
})
}
function RemoveMember(ContactID, FeedChannelID, FeedTypeID) {
$.ajax({
type: "GET",
url: "/workplace/crm_feed_Remove_friend",
data: { FeedChannelID: FeedChannelID, ContactID: ContactID, FeedTypeID: FeedTypeID },
async: false,
success: function (response) {
SearchFriendsPartial("", "0", FeedChannelID, "1", "50");

}
});
}
$(document).on("click", ".InsertLabel", function (e) {
    var LabelFor = $(this).attr("LabelFor");
    var FeedID = $(this).attr("FeedID");
    if (LabelFor == "FeedID") {
        if (FeedID == "0") {
            var LabelID = "";
            $(".FeedLabel:checked").each(function () {
                if (LabelID == "") {
                    LabelID = $(this).attr("LabelID");
                }
                else {
                    LabelID = LabelID + "," + $(this).attr("LabelID");
                }
            });
            $(".msgselectshadow").each(function (i) {
                var FeedID = $(this).prev().attr("FeedID");
                var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendtofeedchannelid");
                crm_Insert_Star_Label_Message(FeedID, "0", "0", "1", LabelID, "", "0");
                $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
            });
            if ($("#" + desktop + "AllMessages").find(".crbox").length > 0)
            {
                var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendtofeedchannelid");
                $(".selectedChatToForward:checked").each(function () {
                    FeedID = $(this).attr("FeedID");
                    crm_Insert_Star_Label_Message(FeedID, "0", "0", "1", LabelID, "", "0");                    
                });
                $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
                $(".divForwardChat").addClass("hide");
                $(".MessageInputDiv").removeClass("hide");
            }
        }
        else {
            var LabelID = "";
            $(".FeedLabel:checked").each(function () {
                if (LabelID == "") {
                    LabelID = $(this).attr("LabelID");
                }
                else {
                    LabelID = LabelID + "," + $(this).attr("LabelID");
                }
            });
            
                var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendtofeedchannelid");
                crm_Insert_Star_Label_Message(FeedID, "0", "0", "1", LabelID, "", "0");
                $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
            
        }
    }
    else if (LabelFor == "FeedChannel") {
        var LabelID = "";
        $(".FeedLabel:checked").each(function () {
            if (LabelID == "") {
                LabelID = $(this).attr("LabelID");
            }
            else {
                LabelID =LabelID+","+ $(this).attr("LabelID");
            }
        });
        $(".chk_UpdateFeedChannelLable:checked").each(function () {
            var FeedChannelID = $(this).attr("feedChannelID");
                crm_Insert_Star_Label_Message("0", "0", "0", "1", LabelID, "", FeedChannelID);
           
        });
        $(".chkSelectedFeedChannelDiv").addClass("hide");
        $(".chk_UpdateFeedChannelLable").prop("checked", false);
        $(".checkdFeedChannelForLabel").html("0 selected");
        $(".label_div").removeClass("crbox");
        $rootScope.RefreshFeedChannels("1", "20", "");
    }
    else {
        var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendtofeedchannelid");
        var participanttypeid = $("#" + desktop + "SendMessage").attr("participanttypeid");
        var LabelID = "";
        $(".FeedLabel:checked").each(function () {
            if (LabelID == "") {
                LabelID = $(this).attr("LabelID");
            }
            else {
                LabelID = LabelID + "," + $(this).attr("LabelID");
            }
        });
            crm_Insert_Star_Label_Message("0", "0", "0", "1", LabelID, "", FeedChannelID);
        
            if (participanttypeid == "9" || participanttypeid == "7" || participanttypeid == "15") {
            GetGroupAdminMembers(FeedChannelID);
        }
    }
e.stopImmediatePropagation();

});
function crm_Insert_Star_Label_Message(FeedID, Starflag, starred, LabelFlag, LabelID, Button, FeedChannelD) {
var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
$.ajax({
type: "GET",
url: "/workplace/crm_Insert_Star_Label_Message",
data: { LoginFeedChannelID: LoginFeedChannelID, FeedID: FeedID, Starflag: Starflag, Starred: starred, LabelFlag: LabelFlag, LabelID: LabelID, FeedChannelD: FeedChannelD },
async: false,
success: function (response) {
if (Starflag == "1") {
$($(".msg_status[feedid='" + FeedID + "']").children()[0]).attr("starmsg", starred);
if (Button != "" && !desktop) {
$(Button).parent().attr("starmsg", starred);
$(Button).prev().attr("starmsg", starred);
}

if ($(".msgselectshadow").length == i + 1) {
$(".chatmessage .msg").removeClass("msgselected");
$(".chatmessage .msg").find(".msgselectshadow").remove();
$(".userchatheader").css("display", "flex");
$(".msgeditheader").css("display", "none");
}
var FeedChannelID = "";
var CustomListID = "";
if ($("#"+desktop+"SendMessage").attr("sendToFeedChannelID") != undefined) {
FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
CustomListID = "0";
}
if ($("#"+desktop+"SendMessage").attr("sendToCustomListID") != undefined) {
CustomListID = $("#"+desktop+"SendMessage").attr("sendToCustomListID");
FeedChannelID = "0";
}
$scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomListID, "");
}
else {

var FeedChannelID = "";
var CustomListID = "";
if ($("#"+desktop+"SendMessage").attr("sendToFeedChannelID") != undefined) {
FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
CustomListID = "0";
}
if ($("#"+desktop+"SendMessage").attr("sendToCustomListID") != undefined) {
CustomListID = $("#"+desktop+"SendMessage").attr("sendToCustomListID");
FeedChannelID = "0";
}
$scope.GetAllFeedLabels("1", FeedChannelID, "1", LoginFeedChannelID);
$scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomListID, "");
}
}
})
}

//function BindJsForHold() {
//    setTimeout(background_img, 100);
//    $(function () {

//        $(".chatmessage .msg").bind("taphold", tapholdHandler);

//        function tapholdHandler(event) {
//            $(this).removeClass("msgtouch");
//            $(this).find(".msgtouchshadow").remove();
//            var FeedObjectType = $(this).attr("FeedObjectType");
//            if (FeedObjectType == "Live Location") {
//                return false;
//            }
//            $(this).addClass("msgselected")
//            $(this).closest(".chatmessage").addClass("msg_selected_state");
//            if ($(this).find(".msgselectshadow").length < 1) {
//                var Starmsg = $(this).attr("starmsg");
//                if (Starmsg == "1") {
//                    $(".StarredMessage").attr("unstared");
//                }
//                else {
//                    $(".StarredMessage").removeAttr("unstared");
//                }
//                $(this).append("<div class='msgselectshadow'></div>")
//            }

//            var lengthselectedmsg = $(this).parent().find(".msgselected").length;
//            if (lengthselectedmsg > 0) {
//                $(".userchatheader").css("display", "none");
//                $(".msgeditheader").css("display", "flex");
//                $(".msgselectcount").text(lengthselectedmsg)
//            }
//            else if (lengthselectedmsg < 1) {


//                $(".userchatheader").css("display", "flex");
//                $(".msgeditheader").css("display", "none");
//            }

//            if (lengthselectedmsg > 1) {
//                $(".msgdotoptionbtn ,.msgreplybtn").hide()
//                $(".msgcopybtn").show();
//            }
//            else if (lengthselectedmsg < 2) {
//                $(".msgdotoptionbtn ,.msgreplybtn").show()
//                $(".msgcopybtn").hide();
//            }
//            if (!$("#GroupHeader").hasClass("hide")) {
//                $(".Infoli").addClass("hide");
//                $(".Copyli").addClass("hide");
//                $(".Privateli").removeClass("hide");
//                $(".MessageToMemberli").removeClass("hide");
//            }
//            else {
//                $(".Infoli").removeClass("hide");
//                $(".Copyli").removeClass("hide");
//                $(".Privateli").addClass("hide");
//                $(".MessageToMemberli").addClass("hide");
//            }
//        }
//    });
//}
$scope.crm_get_feed_getcommongroups = function (FeedChannelID1, FeedChannelID2) {
ChatMessageFactory.crm_get_feed_getcommongroups(FeedChannelID1, FeedChannelID2).then(function mySuccess(response) {
$scope.GroupsInCommon = response;
});
}
var file_name = "";
$(document).on("change", "#UpdateWallpaper", function () {
    var path = [];
    var name = [];
    resizePhotos(this).then((response) => {
        var FeedChannelID = $("#user_FeedChannelID").val();
        for (var i = 0; i < $("#UpdateWallpaper").get(0).files.length; ++i) {
            name.push($("#UpdateWallpaper").get(0).files[i].name);
            path.push(URL.createObjectURL($("#UpdateWallpaper").get(0).files[i]));
            $("#" + desktop + "teammessages").attr("background-img", path[i]);
            $("#" + desktop + "teammessages").css("background", "url('" + path[i] + "')");
        }
        fileUpload = $("#UpdateWallpaper").get(0);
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
            url: '/workplace/SendFileToFTP?FolderPath=Wallpaper/' + FeedChannelID,
            data: fileData,
            async: false,
            processData: false,
            contentType: false,
            complete: function (response) {
                response = JSON.parse(response.responseText);
                $.each(response, function (i) {
                    var url = response[i].FileUrl;
                    var ImageFileLength = response[i].ImageFileLength;
                    var FeedObjectTypeID = response[i].FeedObjectTypeID;
                    SetWallpaper(FeedChannelID, "1", url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", "0");
                })
            }
        });

    });
})
$(document).on("change", ".picked_color .SolidColor", function () {
    $(".SolidColor").prop("checked", false);
});
$(document).on("click", ".SetSolidColor", function (e) {
    var ColorCode;
    if (!$(".SolidColor:checked").length == 0) {
        ColorCode = $(".SolidColor:checked").attr("data-color");
    }
    else {
        ColorCode = $(".picked_color .SolidColor").val();
    }
    $("#" + desktop + "teammessages").css("background", ColorCode);
    var FeedChannelID = $("#user_FeedChannelID").val();
    SetWallpaper(FeedChannelID, "3", "", ColorCode.trim(), "0");
    $scope.GetChatBackground(FeedChannelID);
    e.stopImmediatePropagation();
});

$(document).on("click", ".NoWallpaper", function (e) {
    var FeedChannelID = $("#user_FeedChannelID").val();
    SetWallpaper(FeedChannelID, "2", "", "", "0");
    $scope.GetChatBackground(FeedChannelID);
    e.stopImmediatePropagation();
});
$(document).on("click", ".DefaultWallpaper", function (e) {
    var FeedChannelID = $("#user_FeedChannelID").val();
    SetWallpaper(FeedChannelID, "0", "", "", "0");
    $scope.GetChatBackground(FeedChannelID);
    e.stopImmediatePropagation();
});

$(document).on("click", ".SetWallpaperLib", function (e) {
    var FeedID = $(".WallpaperLiberary:checked").attr("FeedID");
    var FeedChannelID = $("#user_FeedChannelID").val();
    SetWallpaper(FeedChannelID, "0", "", "", FeedID);
    $scope.GetChatBackground(FeedChannelID);
    e.stopImmediatePropagation();
})
function SetWallpaper(FeedChannelID, WallpaperTypeID, ImageFilePath, ColorCode, FeedID) {
    $.ajax({
        type: "GET",
        url: "/workplace/crm_insert_feed_wallPaper",
        data: { FeedChannelID: FeedChannelID, WallPaperTypeID: WallpaperTypeID, ImageFilePath: ImageFilePath, colorCode: ColorCode.trim(), FeedID: FeedID },
        async: false,
        success: function (response) {
        }
    })
}
$scope.GetChatBackground = function (FeedChannelID) {
ChatMessageFactory.GetChatBackground(FeedChannelID).then(function mySuccess(response) {
$scope.WallpaperLiberary = response;
if (response.length > 0) {
if (response[0].WallpaperType == "Image") {

    $("#" + desktop + "teammessages").css("background", "url('" + response[0].ImageFilePath + "')");
}
else if (response[0].WallpaperType == "Solid") {
                $scope.chatmsgThemefn(response[0].ColorCode)
                 }
else if (response[0].WallpaperType == "Transparent") {
    $scope.chatmsgThemefn()
}
else if (response[0].WallpaperType == "No Wallpaper") {
    $scope.chatmsgThemefn()
}
}
});
}
$scope.GetAllFeedLabels = function (LabelGroupID, FeedChannelID, FeedTypeiD, LoginFeedChannelID) {
ChatMessageFactory.GetAllFeedLabels(LabelGroupID, FeedChannelID, FeedTypeiD, LoginFeedChannelID).then(function mySuccess(response) {
$scope.AllFeedLabel = response;
});
}
$scope.MuteNotification = function (LoginFeedChanneLID, HomePageButtonID, FeedChannelID, FeedChannelNotificationScopeID, Minutes) {
 
ChatMessageFactory.MuteNotification(LoginFeedChanneLID, HomePageButtonID, FeedChannelID, FeedChannelNotificationScopeID, Minutes).then(function mySuccess(response) {
    if (FeedChannelNotificationScopeID == "0") {
        MuteNotificationCnt = 0;
$scope.MuteNotificationStatus = response;
}
});
 
}
$scope.GetGroupMembersAdmin = function (FeedChannelID, PageNo, PageSize) {
    ChatMessageFactory.GetGroupMembersAdmin(FeedChannelID, PageNo, PageSize).then(function mySuccess(response) {
        GroupDetailsCnt = 0;
        $scope.GroupRecord = $.parseJSON(response.ActionResult.result);
        if (parseInt(PageNo) > 1) {
            $scope.GroupAdminMembers._GroupAdminMembers = $scope.GroupAdminMembers._GroupAdminMembers.concat($scope.GroupRecord.table1);
        }
        else {
            $scope.GroupAdminMembers = {};
            if ($scope.GroupRecord.table) {
                $scope.GroupAdminMembers = $scope.GroupRecord.table[0];


                $scope.GroupAdminMembers._GroupMembers = $scope.GroupRecord.table2;
                $scope.GroupAdminMembers._GroupAdminMembers = $scope.GroupRecord.table1;
            }
            
        }
        if ($scope.GroupRecord.table1.length > 0) {
            $scope.GroupAdminMembers.PageNo = PageNo;
        }

    });
}

$scope.GetMoreMembers = function (Page_No) {
var participanttypeid = $("#"+desktop+"SendMessage").attr("participanttypeid");
var sendtofeedchannelid = $("#"+desktop+"SendMessage").attr("sendtofeedchannelid");
var PageNo = $scope.GroupAdminMembers.PageNo;
if (Page_No) {
    PageNo = Page_No;
}
PageNo = parseInt(PageNo) + 1;
$scope.GetGroupMembersAdmin(sendtofeedchannelid, PageNo, "20");

}

$scope.SearchAllFriendsPartial = function (SearchString, Requested, FeedChannelParticipantTypeID, PageID, PageSize, FeedChannelID) {
ChatMessageFactory.SearchAllFriendsPartial(SearchString, Requested, FeedChannelParticipantTypeID, PageID, PageSize, FeedChannelID).then(function (response) {
if (PageID == "1") {
$scope.usersallfriends = response;
}
else {
$scope.usersallfriends = $scope.usersallfriends.concat(response);
}
});
}
$scope.GetUserInfo = function (ContactID) {
ChatMessageFactory.GetUserInfo(ContactID).then(function mySuccess(response) {
$scope.GetUserDetails = response;
})
}
$scope.crm_get_feed_starred_messages = function (FeedChannelID) {
    ChatMessageFactory.crm_get_feed_starred_messages(FeedChannelID).then(function mySuccess(response) {
        $scope.StarredMessagesCount = $.parseJSON(response.ActionResult.result[0]).table[0];
    })
}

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

$(document).on("click", ".GetAllMessageContacts", function () {
    var FeedID = $(this).attr("FeedID");
    $scope.GetAllFeedContacts(FeedID, "", "Get");
});

$scope.GetAllFeedContacts = function (FeedID, ContactNo, ActionType) {
    ChatMessageFactory.GetAllFeedContacts(FeedID, ContactNo, ActionType).then(function mySuccess(response) {
        $scope.AllFeedContacts = response;
    });
}
$scope.SearchMessage = function (type) {
    var textMessageForSearch = $(".textMessageForSearch").val();
   
    if (type) {
        $(".textMessageForSearch").val("");
        return false;
    }
        var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
        var CustomFriendListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
        if (!CustomFriendListID) {
            CustomFriendListID = "0";
        }
        else {
            FeedChannelID = "0";
        }
        $scope.GetAllMessagesJson(FeedChannelID, "0", "1", textMessageForSearch, CustomFriendListID, "0", "SearchMessage", "");
    
    
}

$scope.GetAllMessagesJson = function (FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, type, FilterOnFeedChannelID) {
    var MediaLinksDocsObjectID = 0;
    ChatMessageFactory.GetAllMessagesJson(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, MediaLinksDocsObjectID, FilterOnFeedChannelID).then(function mySuccess(response) {
        $scope.SearchedMessages = response._AllFeeds;
        })
}
$(document).on("click", ".DownloadFile", function () {
    var FeedID = $(this).attr("FeedID");
    var obj = GetMessageFeedDetail(FeedID);
    var url = obj._FeedObjectFilePath[0].FeedObjectFilePath;
    var FileName = obj._FeedObjectFilePath[0].FileName;
    download(url, FileName);
    //window.open(url, '_blank');
  //  downloadURI(url, FileName);
});
function download(url, filename) {
    fetch(url)
      .then(response => response.blob())
      .then(blob => {
          const link = document.createElement("a");
          link.href = URL.createObjectURL(blob);
          link.download = filename;
          link.click();
      })
    .catch(console.error);
}

//const download = (path, filename) => {
//    // Create a new link
//    const anchor = document.createElement('a');
//    anchor.href = path;
//    anchor.download = filename;

//    // Append to the DOM
//    document.body.appendChild(anchor);

//    // Trigger `click` event
//    anchor.click();

//    // Remove element from DOM
//    document.body.removeChild(anchor);
//};


function downloadURI(uri, name) {



    var link = document.createElement("a");
    // If you don't know the name or want to use
    // the webserver default set name = ''
    link.setAttribute('download', name);
    link.href = uri;
    document.body.appendChild(link);
    link.click();
    link.remove();
}
function GetMessageFeedDetail(FeedID) {
    var Result = "";

    var ContactID = $scope.LogUserDetail.ContactID;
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
$(document).on("click", ".OpenStarredMessageInChat", function () {
    $(".OpenStarredMessageInChat").parent().removeClass("grey lighten-4");
    $(this).parent().addClass("grey lighten-4");
    var FeedID = $(this).attr("FeedID");
    var FeedbyFeedChannelID = $(this).attr("FeedbyFeedChannelID");//25
    var FeedChannelID = $(this).attr("FeedChannelID");//26
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var UserDetails = GetUserName(FeedChannelID);
    
    if (User_FeedChannelID != FeedbyFeedChannelID && UserDetails.ParticipantTypeID=="1") {
        FeedChannelID = FeedbyFeedChannelID;
    }
   
    //var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
    //var CustomFriendListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
    //if (!CustomFriendListID) {
    //    CustomFriendListID = "0";
    //}
    //else {
    //    FeedChannelID = "0";
    //}
    var FeedChannelParticipantGroupID = UserDetails.FeedChannelParticipantGroupID;
    var FeedChannelLogo = UserDetails.Profile_Pic;
    var GroupName = UserDetails.full_name;
    var FeedChannelTitle = GroupName;
    $(".grpDefaultScreen").addClass("hide");
    var ChatFeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID")
    if (ChatFeedChannelID != FeedChannelID) {
        LoadChatInbox("0", FeedChannelParticipantGroupID, User_FeedChannelID, FeedChannelLogo, GroupName, FeedChannelID, FeedChannelTitle, "StarredMessage");
    }
    
    $("#" + desktop + "teammessages").addClass("onscrollmsgloading");
    $scope.GetAllMessages(FeedChannelID, "0", "0", "", CustomFriendListID, FeedID, "StarredMessage", "");
})
$scope.GetAllMessages = function (FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, type, FilterOnFeedChannelID, LoginFeedChannel_ID) {
    var MediaLinksDocsObjectID = "0";
    //FeedID = 9033245;
    //type="Reply";
    ChatMessageFactory.GetAllMessages(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, MediaLinksDocsObjectID, FilterOnFeedChannelID, LoginFeedChannel_ID).then(function mySuccess(response) {
        result = $compile(response.replace(/\*\*/g, "*").replace(/\*([^*]+)\*/g, "<b style='font-weight: 600;'>$1</b>").replace(/\_([^*]+)\_/g, "<i>$1</i>"))($scope);
        //result = $compile(response)($scope);
        //$rootScope.RefreshFeedChannels("1", "20", "");
        if (type == "SearchMessage") {
            $("#SearchedMessages").html(result);
            return;
        }

        if ((PageNo != "1" && PageNo != "0") || type == "BottomMessages") {
            if (response != "No Record") {
                //$("#" + desktop + "AllMessages msgloader").remove();
                if (type == "BottomMessages") {
                    $("#" + desktop + "AllMessages").append(result);
                }
                else {
                    $("#" + desktop + "AllMessages").prepend(result);
                }
                if ($("#" + desktop + "AllMessages").find(".crbox").length > 0) {
                    $(".selectedChatToForward").parent().addClass("crbox cr_toggle");
                }
                //$("#AllMessagesDesktop msgloader").remove();
                //$("#AllMessagesDesktop").prepend(result);
                MessageFeedLocation()
                //$("#" + desktop + "teammessages").removeClass("onscrollmsgloading bottomloader");
                $("#" + desktop + "teammessages").removeClass("onscrollmsgloading");
                $(".w100_parent").parent().addClass("w100");
                staymsg();
            }

        }
        else {
            if (FeedID != "0" && type != "StarredMessage") {
                if (type == "Reply") {
                    $("#" + desktop + "AllMessages").prepend(result);
                    if ($("#" + desktop + "AllMessages").find(".crbox").length > 0) {
                        $(".selectedChatToForward").parent().addClass("crbox cr_toggle");
                    }

                    //$("#AllMessagesDesktop").prepend(result);
                    MessageFeedLocation();

                }
                else if (type == "Message Liked") {
                    $(".comp_msg[FeedID='" + FeedID + "']").attr("mode", "toremove");

                    $(result).insertAfter($(".comp_msg[FeedID='" + FeedID + "'][mdayDiv!='yes']"));
                    $(".comp_msg[FeedID='" + FeedID + "'][mode!='toremove'][mdayDiv='yes']").remove();
                    $(".comp_msg[FeedID='" + FeedID + "'][mode='toremove'][mdayDiv!='yes']").remove();

                }
                else {
                    setTimeout(function () {
                        $("#" + desktop + "InfoMessage").html(result);
                    }, 2000);

                    $(".w100_parent").parent().addClass("w100");
                    scrollToElement($('#' + desktop + 'teammessages .mymsg '))
                }

            }
            else {
                $("#" + desktop + "AllMessages").html(result);
                $("#" + desktop + "teammessages").removeClass("onscrollmsgloading");
                //$("#AllMessagesDesktop").html(result);
                $(".w100_parent").parent().addClass("w100");
                if ($("#" + desktop + "AllMessages").find(".crbox").length > 0) {
                    $(".selectedChatToForward").parent().addClass("crbox cr_toggle");
                }
                MessageFeedLocation();
                scrollToElement($('#' + desktop + 'teammessages .mymsg '))

            }
        }
        if (!$("#" + desktop + "teammessages").hasClass("msgdataloaded")) {
            $("#" + desktop + "teammessages").addClass("msgdataloaded");

        }


        
        setTimeout(function () {
           // BindJsForHold();
            seemoretext($("#Chat_Message_Partial .comp_msg .seemore_container"))
             
            
            //seemoretext($("#DeskTopChat .seemore_container"));
            //seemoretext($("#teammessages .seemore_container"));
            dom_pxvalue();
            $('.materialboxed').materialbox();
        }, 500)
    });
}
function MessageFeedLocation() {
$(".MessageFeedLocation").each(function () {
var Latitude = $(this).attr("Latitude");
var Longitude = $(this).attr("Longitude");
var address = $(this).attr("address");
SetMessagemapToLocation(Latitude, Longitude, address, $(this));
});
}

var geocoder = "";
var map = "";
function SetMessagemapToLocation(Latitude, Longitude, address, element) {
    //setTimeout(function run(){
        //geocoder = new google.maps.Geocoder();
        var latlng = new google.maps.LatLng(Latitude, Longitude);
        //geocoder.geocode({ 'address': address }, function (results, status) {
        //geocoder.geocode({ 'latLng': latlng }, function (results, status) {
        //    if (status === 'OK') {
                Latitude = parseFloat(Latitude);
                Longitude = parseFloat(Longitude);

                map = new google.maps.Map($(element)[0], {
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

                //.click(function () {
                //    var that = $(this);
                //    if (!that.data('win')) {
                //        that.data('win', new google.maps.InfoWindow({
                //            content: 'this is the center'
                //        }));
                //        that.data('win').bindTo('position', map, 'center');
                //    }
                //    that.data('win').open(map);
                //});
        //    }
        //});
  //  },1000)
    

}
$(document).on("click", ".OpenDeletePermission", function () {
    var MyFeeds = $(".msgselectshadow").parent().attr("MyFeeds");
    var FeedID = $(this).attr("FeedID");
    if (desktop) {
        MyFeeds = $(this).attr("MyFeeds");
        $(".DeleteMessage").attr("FeedID", FeedID);
        var btnType = $(this).attr("btnType");
        if (btnType) {
            $(".DeleteMessage[For='EveryOne']").addClass("hide");
            $(".DeleteMessage").attr("btnType", btnType);
        }
        else if (MyFeeds == "0") {
            $(".DeleteMessage[For='EveryOne']").addClass("hide");
        }
    }
    else if (($(".msgselectshadow").length > 1) && MyFeeds == "0") {
        $(".DeleteMessage[For='EveryOne']").addClass("hide");
    }
    else {

        if (MyFeeds == "0") {
            $(".DeleteMessage[For='EveryOne']").addClass("hide");
        }
        else {
            $(".DeleteMessage[For='EveryOne']").removeClass("hide");
        }
    }
    
    
});
$(document).on("click", ".DeleteMessage", function (e) {
    var FeedID = $(this).attr("FeedID");
    var btntype = $(this).attr("btntype");
    var For = $(this).attr("For");
    if (btntype == "ImagePop") {
        DeleteMessages(FeedID, "1");
    }
    else {
        var DeleteMode = "0";
        if (desktop) {
            
            if (For == "Me") {
                DeleteMode = "1";
            }
            else {
                DeleteMode = "0";
            }
            var btnType = $(this).attr("btnType");
            if (btnType) {
                $(".selectedChatToForward:checked").each(function () {
                    FeedID = $(this).attr("FeedID");
                    DeleteMessages(FeedID, DeleteMode);
                });
                $(".DeleteMessage").removeAttr("btnType");
                $(".divForwardChat").addClass("hide");
                $(".MessageInputDiv").removeClass("hide");
            }
            else {
                DeleteMessages(FeedID, DeleteMode);
            }
            
        }
        else {
            $(".msgselectshadow").each(function () {
                FeedID = $(this).parent().attr("FeedID");
                if (For == "Me") {
                    DeleteMode = "1";
                }
                else {
                    DeleteMode = "0";
                }
                DeleteMessages(FeedID, DeleteMode);
            })
        }
        
    }
    e.stopImmediatePropagation();
});

function DeleteMessages(FeedID, DeleteMode) {
    $.ajax({
        type: "GET",
        url: "/workplace/DeletePost",
        data: { FeedID: FeedID, DeleteMode: DeleteMode },
        async: false,
        success: function (response) {
            $("#chat_image_show").modal("close");
            var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
            var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
            var CustomFriendListID = $("#"+desktop+"SendMessage").attr("sendToCustomListID");
            if (CustomFriendListID) {
                FeedChannelID = "0";
            }
            else {
                CustomFriendListID = "0";
            }
            var pubnubchannel = "";
            var participanttypeid = $("#" + desktop + "SendMessage").attr("participanttypeid");
            if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
            }
            else {
                pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
            }
            if (participanttypeid == "9" || participanttypeid == "7" || participanttypeid == "15") {
                pubnubchannel = FeedChannelID;
            }
            if (DeleteMode == "0") {
                chat_pubnub.signal({
                    channel: pubnubchannel,
                    message: "delete_message"
                });
            }
            
            $scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
        }
    });
}
$(document).on("click", ".getAllStarredMessage", function (e) {
    var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
    GetAllStarredMessage(FeedChannelID, "0", "1", "", "0", "", "1", "0");
    e.stopImmediatePropagation();
})
$(document).on("click", ".GetChannelsStarredMessages", function (e) {
    var FeedChannelID = $(this).attr("feedchannelid");
    var MsgsOf = $(".GetChannelsStarredMessages").attr("MsgsOf");
    if (MsgsOf == "Starred") {
        GetAllStarredMessage(FeedChannelID, "0", "1", "", "0", "", "1", "0");
    }
    else {
        var LabelID = $(this).attr("FeedLabelID");
        GetHomePageGroups("0", "1", "0", "Labelled Messages", LabelID);
        $(".StarredMessageChannel").attr("LabelledFrom", "ChatInbox");
        GetAllStarredMessage(FeedChannelID, "0", "1", "", "0", "0", "0", LabelID);
        $("#label_detail_grapevinechat").modal("open");
    }
    e.stopImmediatePropagation();
});

$scope.GetStarredMessages = function () {
    crm_get_feed_all_starred_messages("1","20");
}
function crm_get_feed_all_starred_messages(PageID,PageSize) {
    $.ajax({
        type:"GET",
        url: "/workplace/crm_get_feed_all_starred_messages",
        data: { PageID: PageID, PageSize: PageSize },
        async: false,
        success: function (response) {
            if (PageID == "1") {
                $("#DesktopAllChannelStarredMessages").html(response);
            }
            else {
                $("#DesktopAllChannelStarredMessages").append(response);
            }
        }
    })
}
function GetAllStarredMessage(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, Starred, LabelID) {
    $.ajax({
        type: "GET",
        url: "/workplace/GetAllStarredMessages",
        data: { FeedChannelID: FeedChannelID, SearchID: SearchID, PageNo: PageNo, SearchString: SearchString, CustomFriendListID: CustomFriendListID, FeedID: FeedID, Starred: Starred, LabelID: LabelID },
        async: false,
        success: function (response) {
            if (Starred == "1") {
                $("#"+desktop+"AllStarredMessages").html(response);
            }
            else if (LabelID != "0" && LabelID != "") {
                $("#AllLabelledMessages").html(response);
            }
        }
    })
}

$(document).on("click", ".ForwardContactToOthers", function () {
    GetAllChatParticipants("", "0", "1", "20");
    $("#ForwardMessage").attr("ShareTo", "ForwardContact");
    OpenPopToForwardContact().then((response) => {
        if (response) {
            $.each(SelectedCohosts, function (i) {
                   var FeedChannelID = SelectedCohosts[i].FeedChannelID;                    
                   var ParticipantTypeID = SelectedCohosts[i].FeedChannelParticiapntTypeID;

               
                var FriendFeedChannelID = $("#"+desktop+"SendMessage").attr("sendtofeedchannelid");
                var UserFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;

                var pubnubchannel = "";
                if (ParticipantTypeID == "1") {
                    if (parseInt(FeedChannelID) > parseInt(UserFeedChannelID)) {
                        pubnubchannel = UserFeedChannelID + "." + FeedChannelID;
                    }
                    else {
                        pubnubchannel = FeedChannelID + "." + UserFeedChannelID;
                    }
                }
                else {
                    pubnubchannel = FeedChannelID;
                }
                var Contactid = $scope.LogUserDetail.ContactID;
                var UserDetails = GetUserName(FriendFeedChannelID);
                var ContactNo = UserDetails.mobile;
                var ContactName = UserDetails.full_name.trim();
                var ContactEmail = UserDetails.email;

                var Vcard = "BEGIN:VCARD\r!" + "VERSION:3.0\r!";
                Vcard = Vcard + "FN:" + ContactName;
                Vcard = Vcard + "!TEL;TYPE=WORK,VOICE:" + ContactNo;
                Vcard = Vcard + "!EMAIL:" + ContactEmail + "!";
                Vcard = Vcard + "!END:VCARD";
                var FeedByContactid = $scope.LogUserDetail.ContactID;
                var FeedID = get_sequence_FeedID(1);

                var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
                var LoginFeedChannel_ID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
                var feedbyfeedchannelid = $scope.LogUserDetail.LoginFeedChannelID;
                if (AgentMode == "true") {
                    FeedVisibilityID = "3";
                    feedbyfeedchannelid = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
                    Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
                    FeedByContactid = "";
                    ApplicationFeedEventType_ID = "0";

                }
                crm_Insert_Feed_Post(FeedChannelID, "0", "", "3", "1", "4", "1", "1",
                "0", FeedByContactid, "", "", "", "", "1", "Text", "0", "0", "0", FeedID, "1","",feedbyfeedchannelid,AgentMode);
                InsertContactDetails(FeedChannelID, UserFeedChannelID, pubnubchannel, Contactid, ContactNo, ContactName, ContactEmail, Vcard, FeedID);
            });
        }
    })

   
});


function OpenPopToForwardContact(media_server) {
    return new Promise((resolve) => {
        $(document).on("click", "#ForwardMessage[ShareTo='ForwardContact']", function () {
            $("#ForwardMessage").removeAttr("ShareTo");
            $("#forwardmessage").modal("close");
            resolve(true);
        });
        $(document).on("click", ".CancelForward", function () {
            $("#forwardmessage").modal("close");
            resolve(false);
        })

        $("#forwardmessage").modal("open");
    })
}
function InsertContactDetails(FriendFeedChannelID, UserFeedChannelID, PubnubChannel, Contactid, ContactNo, ContactName, ContactEmail, VcardString, FeedID) {
    $.ajax({
        type:"GET",
        url: "/workplace/InsertContactDetails",
        data: {
            FriendFeedChannelID: FriendFeedChannelID,
            UserFeedChannelIID: UserFeedChannelID,
            PubnubChannel: PubnubChannel,
            Contactid: Contactid,
            ContactNo: ContactNo,
            ContactName: ContactName,
            ContactEmail: ContactEmail,
            VcardString: VcardString,
            FeedID: FeedID
        },
        async:false,
        success: function (response) {

        }
        
    })
}

$(document).on("click", ".ClearGroupChat", function (e) {
    var FeedChannelID = $(this).attr("FeedChannelID");
    if (!FeedChannelID) {
        FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
    }
    
    var CustomListID = $("#"+desktop+"SendMessage").attr("sendToCustomListID");
    if (!CustomListID) {
        CustomListID = "0";
    }
    else {
        FeedChannelID = "0";
    }
    $(".ClearGroupChat").removeAttr("FeedChannelID");
    crm_delete_allFeeds(FeedChannelID, "1", CustomListID);
    
    
});


$(document).on("click", ".GroupReport", function (w) {
    var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
    crm_delete_allFeeds(FeedChannelID, "1", "0");
    e.stopImmediatePropagation();
});

function crm_delete_allFeeds(FeedChannelID, FeedTypeID, CustomListID) {
    $.ajax({
        type: "GET",
        url: "/workplace/crm_delete_allFeeds",
        data: { FeedChannelID: FeedChannelID, FeedTypeID: FeedTypeID, CustomListID: CustomListID },
        async: false,
        success: function (response) {
            M.toast({ html: "Chat Cleared." }, 1000);
            //$scope.GetAllMessages()
            $scope.GetAllMessages(FeedChannelID, "0", "1", CustomListID, "0", "0");
        }
    })
}

$(document).on("click", "#ChatReport", function () {
var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
var ContactID = $("#customer_applicant").val();
if ($("#ChatCheckBox").prop("checked") == true) {
RemoveMember(FeedChannelID, ContactID, "0");
crm_delete_allFeeds(FeedChannelID, "1");
$scope.GetAllMessages(FeedChannelID, "0", "1", "", "", "0");

var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var pubnubchannel = "";
var participanttypeid = $("#" + desktop + "SendMessage").attr("participanttypeid");
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
    pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
    pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
if (participanttypeid == "9" || participanttypeid == "7" || participanttypeid == "15") {
    pubnubchannel = FeedChannelID;
}


chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: true });
}
var ReportReasonText = "";
var FeedReportReasonID = $("#ChatReportReason").val();
if (FeedReportReasonID == "0") {
ReportReasonText = $("#ChatOtherReason").val();
}
else {
ReportReasonText = "";
}
crm_feed_insert_reportFeed("0", ReportReasonText, FeedReportReasonID, FeedChannelID);
M.toast({ html: "Report Sent" }, 1000);

});

$(document).on("click", ".MessageToParticipant", function (e) {
    var FeedChannelParticipantGroupID = $(this).attr("FeedChannelParticipantGroupID");
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var FeedChannelLogo = $(this).attr("feedchannellogo");
    var FeedChannelParticipantGroupID = $(this).attr("FeedChannelParticipantGroupID");
    var FeedChannelID = $(this).attr("feedchannelid");
    var FeedChannelTitle = $(this).attr("feedchanneltitle");
    $("#SingleHeader").removeClass("d-none");
    $("#SingleHeader").removeClass("hide");
    $("#GroupHeader").addClass("d-none");
    $("#GroupHeader").addClass("hide");
    $("#BroadcastHeader").addClass("d-none");
    $("#BroadcastHeader").addClass("hide");
    $("#PageHeader").addClass("d-none");
    $("#PageHeader").addClass("hide");
    $(".SendContactToUser").removeClass("d-none");
    $(".SendContactToUser").removeClass("hide");
    $scope.GetUserInfo(FeedChannelParticipantGroupID);
    $scope.crm_get_feed_starred_messages(FeedChannelID);
    $scope.crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);

    $scope.GetChatBackground(User_FeedChannelID);
    $scope.GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
    $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
    $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
    $scope.MessageBoxUserProfileName = FeedChannelTitle;
    $(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
    $(".MessageBoxUserProfileName").html(FeedChannelTitle);
    $("#"+desktop+"SendMessage").attr("sendToFeedChannelID", FeedChannelID);
    $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
    $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
    $("#"+desktop+"SendMessage").attr("sendToFeedChannelGroupID", FeedChannelParticipantGroupID);

    MuteNotificationCnt = 1;
    $scope.MuteNotification(User_FeedChannelID, "4", FeedChannelID, "0", "0");
    setTimeout(function run() {
        if (MuteNotificationCnt == 0) {
            if ($scope.MuteNotificationStatus.FeedChannelNotificationScopeID == "5") {
                $(".MuteNotificationInfo").prop("checked", true);

            }
            else {
                $(".MuteNotificationInfo").prop("checked", false);

            }
        }
        else {
            setTimeout(run, 100);
        }
    }, 100);

    var pubnubchannel = "";
    if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
        pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
    }
    else {
        pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
    }
    pubnub_FeedChannelID = pubnubchannel;
    $(".typingstatus").addClass("d-none");
    $scope.isTyping = false;
    $(".PostFloat_Participant[btnType!='plus_btn']").hide();
    chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
    var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID + "#Intent;scheme=https";
    //alert(href);
    $(".SendContactToUser").attr("href", href);
    $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
    $("#groupchat_groupinfo").modal("close");
    e.stopImmediatePropagation();

});
$(document).on("click", ".RefreshFeedChannels", function (e) {

var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendtofeedchannelid");
var ParticipantTypeID = $("#"+desktop+"SendMessage").attr("participanttypeid");
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
if ($(".GetAllGroups.selected").length > 0) {
$(".PostFloat_Participant").show();
}
 
var pubnubchannel = "";
if (ParticipantTypeID == "1") {
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
}
else {
pubnubchannel = FeedChannelID;
}
chat_pubnub.unsubscribe({ channels: [pubnubchannel] });



});
$(document).on("click", ".RemoveParticipant", function (e) {
var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
var ContactID = $(this).attr("ContactID");
RemoveMember(ContactID, FeedChannelID, "1");
$scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var pubnubchannel = "";
var participanttypeid = $("#" + desktop + "SendMessage").attr("participanttypeid");
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
    pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
    pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
if (participanttypeid == "9" || participanttypeid == "7" || participanttypeid == "15") {
    pubnubchannel = FeedChannelID;
}


chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: true });
e.stopImmediatePropagation();
});
function RemoveMember(ContactID, FeedChannelID, FeedTypeID) {
$.ajax({
type: "GET",
url: "/workplace/crm_feed_Remove_friend",
data: { FeedChannelID: FeedChannelID, ContactID: ContactID, FeedTypeID: FeedTypeID },
async: false,
success: function (response) {
    $scope.GetMoreMembers("0");
}
})
}
function crm_delete_allFeeds(FeedChannelID, FeedTypeID) {
$.ajax({
type: "GET",
url: "/workplace/crm_delete_allFeeds",
data: { FeedChannelID: FeedChannelID, FeedTypeID: FeedTypeID },
async: false,
success: function (response) {
M.toast({ html: "Chat Cleared." }, 1000);


}
})
}
function crm_feed_insert_reportFeed(FeedID, ReportReasonText, FeedReportReasonID, FeedChannelID) {
$.ajax({
type: "GET",
url: "/workplace/crm_feed_insert_reportFeed",
data: { FeedID: FeedID, ReportReasonText: ReportReasonText, FeedReportReasonID: FeedReportReasonID, FeedChannelID: FeedChannelID }
})
}

    function staymsg() {
        if ($('.ChatPeakMsg').get(0).getBoundingClientRect().top >= 0) {
            scrollToElement($('.ChatPeakMsg'));
          
        }
       
    }

    $(document).on("touchmove", ".mymsg_data_scroll", function () {


        var msgpos = $('#teammessages .mymsg ').first().get(0).getBoundingClientRect()

        //if (msgpos.top >= 0) {
        //    $("#teammessages").addClass("bottomloader");
        //}
        if (msgpos.top >= -$(window).height() / 2) {
            if (!$("#teammessages").hasClass("onscrollmsgloading")) {
                $("#teammessages").addClass("onscrollmsgloading")
                $(".ChatPeakMsg").each(function () {
                    $(this).removeClass("ChatPeakMsg");
                });
                $('#teammessages .mymsg ').first().addClass("ChatPeakMsg");
                var inputlength = $(".msgSearchID").length;
                var SearchID = $(".msgSearchID")[0];

                SearchID = $(SearchID).val();
                pageno = $(".msgPageNo")[0];
                pageno = $(pageno).val();
                pageno = parseInt(pageno) + 1;
                var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendtofeedchannelid");
                var CustomFriendListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
                if (CustomFriendListID != undefined) {
                    FeedChannelID = "0";
                }
                var PrevMDay = $($(".comp_msg")[0]).attr("MDay");
                var FeedID = $($(".comp_msg")[0]).attr("FeedID");
                $scope.GetAllMessages(FeedChannelID, SearchID, pageno, "", CustomFriendListID, "0");

                if ($(".comp_msg[MDay='" + PrevMDay + "'][FeedID='" + FeedID + "']").length > 0) {
                    $(".comp_msg[MDay='" + PrevMDay + "'][FeedID='" + FeedID + "']").each(function (i) {
                        if (i != 0) {
                            $($(".comp_msg[MDay='" + PrevMDay + "'][FeedID='" + FeedID + "']")[i]).remove();
                        }
                    });
                }

                var NewMDay = $($(".comp_msg")[0]).attr("MDay");
                if (PrevMDay != NewMDay) {
                    $("#msgtime").addClass("ontranstop50pxblock");
                    $("#msgtime").find("span").html(NewMDay);
                    setTimeout(function () {
                        $("#msgtime").removeClass("ontranstop50pxblock");
                    }, 2000);

                }

                var msg_element_position = $(".chatmessage .msgPageNo.current_msges + div").position();
                var first_current_element_height = $(".chatmessage .msgPageNo.current_msges + div").height();
                var msg_element_position_top = "";
                if (msg_element_position != undefined) {
                    msg_element_position_top = msg_element_position.top;
                    var scrollpause = msg_element_position_top - first_current_element_height;
                    var scrollpause_2ext = scrollpause - 10;
                    $(this).scrollTop(scrollpause_2ext);
                    var current_msg_value = $(".chatmessage .msgPageNo.current_msges").attr("value");
                    var current_msg_value_prev = parseInt(current_msg_value) + 1;
                    $(".chatmessage .msgPageNo").removeClass("current_msges")
                    $('.chatmessage .msgPageNo[value="' + current_msg_value_prev + '"]').addClass("current_msges");

                }
            }
        }
    });
function timeConvert(n) {
    var num = n;
    var hours = (num / 60);
    var rhours = Math.floor(hours);
    var minutes = (hours - rhours) * 60;
    var rminutes = Math.round(minutes);
    var str = rhours + " hour(s) and " + rminutes + " minute(s)";
    if (rhours == 0) {
        str = rminutes + " minute(s)";
    }
    return str;
}
$scope.SharingPersonImage = "";
$scope.SharingPersonName = "";
$(document).on("click", ".ShowSharedLocation", function () {
    var MyFeeds = $(this).attr("MyFeeds");
    var FeedID = $(this).attr("FeedID");

    var image = $(this).attr("FeedByContact_Img");
    var FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;

    var obj = crm_get_feed_livelocationShares(FeedChannelID, FeedID, "0");

    if (obj.length > 0) {
        var lat = obj[0].latitude;
        var long = obj[0].longitude;
        var SharingTimeLeft = timeConvert(obj[0].timeleft) + " Left";
        var id = "SharedLiveLocation_Div";
        $("#Sharedlivelocation").attr("FeedID", FeedID);
        if (MyFeeds == "0") {
            var SharingPersonImage = $(".MessageBoxUserProfilePic").attr("src");
            var SharingPersonName = $(".MessageBoxUserProfileName").attr("name");
            $(".SharingPersonImage").attr("src", SharingPersonImage);
            $(".SharingPersonName").html(SharingPersonName);

            if (obj[0].timeleft <= 0) {
                SharingTimeLeft = obj[0].lastupdated;
                $(".SharingTimeLeft").html(SharingTimeLeft);
                $(".btn_StopLiveSharing").html("Live Location Ended");
                $(".btn_StopLiveSharing").removeClass("StopLiveSharing");
                $(".btn_StopLiveSharing").removeClass("hide");
            }
            else {
                $(".btn_StopLiveSharing").addClass("hide");
            }

        }
        else {

            var SharingPersonImage = $scope.LogUserDetail._ListLoginInfo[0].image;
            $(".SharingPersonImage").attr("src", SharingPersonImage);
            $(".SharingPersonName").html("You");

            if (obj[0].timeleft <= 0) {
                //$(".StopLiveSharing").addClass("disabled");

                $(".SharingTimeLeft").html("");
                $(".btn_StopLiveSharing").html("Live Location Ended");
                $(".btn_StopLiveSharing").removeClass("StopLiveSharing");
            }
            else {
                $(".SharingTimeLeft").html(SharingTimeLeft);
                $(".btn_StopLiveSharing").addClass("StopLiveSharing");
                $(".btn_StopLiveSharing").html("Stop Sharing");
            }
        }
        $("#Sharedlivelocation").modal("open");
        $(".StopLiveSharing").attr("FeedID", FeedID);
        DrawMap(id, lat, long, image);

    }
});

$(document).on("click", ".StopLiveSharing", function () {
    var FeedID = $(this).attr("FeedID");
    UpdateLiveLocation(FeedID,"End");
    var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
    var CustomListID = $("#"+desktop+"SendMessage").attr("sendToCustomListID");
    var ParticipantTypeID = $("#"+desktop+"SendMessage").attr("participanttypeid");
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    //if (ParticipantTypeID != "1") {
    //    pubnubchannel = FeedChannelID;
    //}
    //else {
    //    if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
    //        pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
    //    }
    //    else {
    //        pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
    //    }
    //}
    
    //if (CustomListID) {

    //    pubnubchannel = CustomListID;

    //}
    var TextMessage = "LiveLocationEnded";
    SendMessage(TextMessage, FeedID, User_FeedChannelID, FeedChannelID, CustomListID, ParticipantTypeID);
    
})

$(document).on("click", ".GetLocationMap", function () {
    var id = $(this).attr("map_id");
    var lat = $scope.LogUserDetail._ListLoginInfo[0].Latitude;
    var long = $scope.LogUserDetail._ListLoginInfo[0].Longitude;
    var image = $scope.LogUserDetail._ListLoginInfo[0].image;
    DrawMap(id, lat, long,image);
});

var LiveLocationMap;
var myLocationMarker;
function DrawMap(id, lat, long, image) {
    var mapOptions = {
        zoom: 14,
        center: new google.maps.LatLng(lat, long),
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        radius: 1500,
        draggable: true
    };
    
    setTimeout(function () {
        
        if (document.getElementById(id) != null) {

            LiveLocationMap = new google.maps.Map(document.getElementById(id),
        mapOptions);
            setMarkers(LiveLocationMap, lat, long, image)
            //$('<div/>').addClass('centerMarker').appendTo(LiveLocationMap.getDiv())
        //do something onclick
        //.click(function () {
        //    var that = $(this);
        //    if (!that.data('win')) {
        //        that.data('win', new google.maps.InfoWindow({
        //            content: 'this is the center'
        //        }));
        //        that.data('win').bindTo('position', LiveLocationMap, 'center');
        //    }
        //    that.data('win').open(LiveLocationMap);
        //});

            //$("#" + id).find(".centerMarker").css("background", "url(" + image + ") no-repeat");

        }
    }, 100);
}
function setMarkers(div_map, Lat, Long, image) {

    NewLatLng = new google.maps.LatLng(Lat, Long);


    if (myLocationMarker != null) {
        myLocationMarker.setMap(null);
    }
    myLocationMarker = new google.maps.Marker({
        position: NewLatLng,
        title: "",
        map: div_map
    });
    var infoWindow = new google.maps.InfoWindow();
    infoWindow.setContent("<img src='" + image + "' alt_firstleter='P' height='40' width='40' class='circle coversize mr8px border4pxinherit text-lighten-2 z-depth-1 green-text'>");
    infoWindow.open(div_map, myLocationMarker);

    $(".Live_UserPic").parent().parent().css({ "max-height": "216px" });
}

function crm_get_feed_livelocationShares(FeedChannelID, FeedID, TimeLeftFlag) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/crm_get_feed_livelocationShares",
        data: { FeedChannelID: FeedChannelID, FeedID: FeedID, TimeLeftFlag: TimeLeftFlag },
        async: false,
        success: function (response) {
            result = $.parseJSON(response.ActionResult.result);
        }
    });
    return result;
}
$(document).on("click", ".set_user_chat_to_add", function () {

    var FeedChannelID = $(this).attr("FeedChannelID");
    var UserDetail = GetUserName(FeedChannelID);
    var ParticipantTypeID = UserDetail.ParticipantTypeID;
    var FeedChannelBanner = UserDetail.Cover_Photo;
    var feedchannellogo = UserDetail.Profile_Pic;
    var feedchannelgroupid = UserDetail.ContactID;
    var FeedByContactMobile = UserDetail.mobile;
    var FeedChannelTitle = UserDetail.full_name;
    var FeedChannelEmail = UserDetail.email;
    $(".user_mobile_chat").html(FeedByContactMobile);
    $(".gotofeedsgroup[btntype='addmsg_type']").attr("ParticipantTypeID", ParticipantTypeID);
    $(".gotofeedsgroup[btntype='addmsg_type']").attr("FeedChannelBanner", FeedChannelBanner);
    $(".gotofeedsgroup[btntype='addmsg_type']").attr("feedchannellogo", feedchannellogo);
    $(".gotofeedsgroup[btntype='addmsg_type']").attr("feedchannelgroupid", feedchannelgroupid);
    $(".gotofeedsgroup[btntype='addmsg_type']").attr("FeedByContactMobile", FeedByContactMobile);
    $(".gotofeedsgroup[btntype='addmsg_type']").attr("FeedChannelTitle", FeedChannelTitle);
    $(".gotofeedsgroup[btntype='addmsg_type']").attr("FeedChannelID", FeedChannelID);
    $(".StartAudioCall[btntype='addmsg_type']").attr("FeedChannelID", FeedChannelID);
    $(".StartVideoCall[btntype='addmsg_type']").attr("FeedChannelID", FeedChannelID);
    var vcardstring = "BEGIN:VCARD" +
    "!VERSION:3.0" +
    "!FN:" + FeedChannelTitle + "!TEL;TYPE=WORK,VOICE:" + FeedByContactMobile + "!EMAIL:" + FeedChannelEmail + "!!END:VCARD";
    $(".openContact[btntype='addmsg_type']").attr("href", "intent://AddToNewContact&ContactToAdd=+91 " + FeedByContactMobile + "&ContactEmail=" + FeedChannelEmail + "&ContactName=" + FeedChannelTitle + "#Intent;");

    $(".openContact[btntype='AddToExisting']").attr("href", "intent://AddToExisting&ContactToAdd=+91 " + FeedByContactMobile + "&ContactEmail=" + FeedChannelEmail + "#Intent;");

});

$(document).on("change", ".chkDisappear", function () {
    var chk_type = $(this).attr("chk_type");
    var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var days = $(this).attr("days");
    $scope.crm_insert_feed_disappearing_messages(FeedChannelID, chk_type, User_FeedChannelID, days);
    $rootScope.RefreshFeedChannels("1", "20", "");
});
$scope.GetDisappearMessageDetails = function () {
    var FeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    $scope.crm_insert_feed_disappearing_messages(FeedChannelID, "Get", User_FeedChannelID, "7");
}
$scope.crm_insert_feed_disappearing_messages = function (FeedChannelID, ActionType, ByFeedChannelID, ExpiryDays) {
    ChatMessageFactory.crm_insert_feed_disappearing_messages(FeedChannelID, ActionType, ByFeedChannelID, ExpiryDays).then(function mySuccess(response) {

        var obj = $.parseJSON(response.ActionResult.result);
        $scope.DisappearingMessageTiming = "Off";
        if (ActionType == "Get") {
            
            if (obj.length > 0) {
                $scope.DisappearingMessageTiming = obj[0].expirydays + " days";
                setTimeout(function () {
                    $(".chkDisappear[chk_type='Insert'][days='" + obj[0].expirydays + "']").prop("checked", true);
                }, 1000);
                
            }
            else {
                setTimeout(function () {
                    $(".chkDisappear[chk_type='Delete']").prop("checked", true);
                }, 1000);
            }
        }
    });
}
$(document).on("change", ".chk_CustomNotifications", function () {
    
    if ($(this).prop("checked")) {
        
        $(".divCustomNotifications").removeClass("disabled-content");
    }
    else {
        $(".divCustomNotifications").addClass("disabled-content");
    }
   
 
    $scope.crm_insert_feed_message_custom_notifications("Default ringtone (Encounter)"
        , "Default", "White", "Default ringtone (Encounter)", "Default"
        , "Insert");
})

$scope.GetCustomNotifications = function () {
   
    $scope.crm_insert_feed_message_custom_notifications(""
        , "", "", "", ""
        , "Get");
}
function InitializeNotification_Details() {
    $scope.Custom_Notification_Details = {};
   
    $scope.Custom_Notification_Details.high_priority_notification = false;
    $scope.Custom_Notification_Details.notification_call_ringtone = "Default ringtone (Encounter)";
    $scope.Custom_Notification_Details.notification_call_vibrate = "Default";
    $scope.Custom_Notification_Details.notification_light = "White";
    $scope.Custom_Notification_Details.notification_tone = "Default ringtone (Encounter)";
    $scope.Custom_Notification_Details.notification_vibrate = "Default";
    $scope.Custom_Notification_Details.use_custom_notification = true;
}
InitializeNotification_Details();

$(document).on("change", ".chk_Notifi_Vibrate,.chk_NotifiLight,.chk_HighPriorityNoti", function () {
    var btnValue = $(this).attr("btnValue");
    var btnType = $(this).attr("btnType");
    var Notification_Vibrate = "";
    var Notification_Light = "";
    var Notification_Call_Vibrate = "";
    if (btnType == "Vibrate") {
        Notification_Vibrate = btnValue;
        $scope.Custom_Notification_Details.notification_vibrate = btnValue;
    }
    else if(btnType=="Color") {
        Notification_Light = btnValue;
        $scope.Custom_Notification_Details.notification_light = btnValue;
    }
    else if (btnType == "Call Vibrate") {
        Notification_Call_Vibrate = btnValue;
        $scope.Custom_Notification_Details.notification_call_vibrate = btnValue;
    }
    
    $scope.crm_insert_feed_message_custom_notifications(""
        , Notification_Vibrate, Notification_Light, "", Notification_Call_Vibrate
        , "Insert");
});
$scope.Get_RingtoneIntent = function (btnType) {
    var ForFeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
    var ByFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    window.location.href="intent://AddToNewContact&ForFeedChannelID=" + ForFeedChannelID + "&ByFeedChannelID=" + ByFeedChannelID + "&btnType=" + btnType + "#Intent;"
}
$scope.GetVibrateDetail = function (btnType) {
    $(".chk_Notifi_Vibrate").attr("btnType", btnType);
    $(".chk_Notifi_Vibrate").prop("checked", false);
    $(".chk_Notifi_Vibrate").removeAttr("checked");
    if (btnType == "Vibrate") {
        $(".chk_Notifi_Vibrate[btnValue='" + $scope.Custom_Notification_Details.notification_vibrate + "']").prop("checked", true);
    }
    else if (btnType == "Call Vibrate") {
        $(".chk_Notifi_Vibrate[btnValue='" + $scope.Custom_Notification_Details.notification_call_vibrate + "']").prop("checked", true);
    }
}




$scope.crm_insert_feed_message_custom_notifications= function (Notification_Tone
        , Notification_Vibrate, Notification_Light, Notification_Call_RingTone,Notification_Call_Vibrate
        , ActionType) {
    var ForFeedChannelID = $("#"+desktop+"SendMessage").attr("sendToFeedChannelID");
    var ByFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var High_Priority_Notification = $(".chk_HighPriorityNoti").prop("checked");
    if (High_Priority_Notification) {
        High_Priority_Notification = 1;
    }
    else {
        High_Priority_Notification = 0;
    }
    var Use_Custom_Notification = 0;
    if ($(".chk_CustomNotifications").prop("checked")) {
        Use_Custom_Notification = 1;
        
    }
    ChatMessageFactory.crm_insert_feed_message_custom_notifications(ByFeedChannelID, ForFeedChannelID, Notification_Tone
            , Notification_Vibrate, Notification_Light, Notification_Call_RingTone,Notification_Call_Vibrate
            , High_Priority_Notification, ActionType, Use_Custom_Notification).then(function mySuccess(response) {

                var obj = $.parseJSON(response.ActionResult.result);
                if (ActionType == "Get") {
                    if (obj.length > 0) {
                        $scope.Custom_Notification_Details = obj[0];
                        if (obj[0].use_custom_notification) {
                            $(".chk_CustomNotifications").prop("checked", true);
                            $(".divCustomNotifications").removeClass("disabled-content");
                        }
                        else {
                            $(".chk_CustomNotifications").prop("checked", false);
                            $(".divCustomNotifications").addClass("disabled-content");
                        }

                        $(".chk_Notifi_Vibrate").prop("checked", false);
                        $(".chk_Notifi_Vibrate[btnValue='" + obj[0].notification_vibrate + "']").prop("checked", true);
                        $(".chk_NotifiLight").prop("checked", false);
                        $(".chk_NotifiLight[btnValue='" + obj[0].notification_light + "']").prop("checked", true);
                    }
                    else {
                        $(".chk_CustomNotifications").prop("checked", false);
                        $(".divCustomNotifications").addClass("disabled-content");
                        InitializeNotification_Details();
                        $(".chk_Notifi_Vibrate").prop("checked", false);
                        $(".chk_Notifi_Vibrate[btnValue='Default']").prop("checked", true);
                    }
                }
            });
}


    var ChatWindowCollection = [] //  frontend arr  for swtich  right side pannel according to action
    $scope.ChatWindowSlides = function (obj) { //  frontend function  for swtich  right side pannel according to action
        $scope.ContactInfo = (obj.wName == 'ContactInfo') ? (obj.wAction == undefined) ? true : obj.wAction : false;
        $scope.MessageInfo = (obj.wName == 'MessageInfo') ? (obj.wAction == undefined) ? true : obj.wAction : false;
        $scope.SearchMessages = (obj.wName == 'SearchMessages') ? (obj.wAction == undefined) ? true : obj.wAction : false;
        $scope.BusinessInfo = (obj.wName == 'BusinessInfo') ? (obj.wAction == undefined) ? true : obj.wAction : false;
        $scope.ChatDisappearMessages = (obj.wName == 'ChatDisappearMessages') ? (obj.wAction == undefined) ? true : obj.wAction : false;
        $scope.ChatEventsListBox = (obj.wName == 'ChatEventsListBox') ? (obj.wAction == undefined) ? true : obj.wAction : false;

        if ($scope.ContactInfo) {

            //dynamic data load fn
            setTimeout(function () {
                var participanttypeid = $("#" + desktop + "SendMessage").attr("participanttypeid");
                if (participanttypeid == "15") {
                    var Latitude = $scope.PageAddressDetails._PlaceNametable[0].Latitude;
                    var Longitude = $scope.PageAddressDetails._PlaceNametable[0].Longitude;;
                    var address = $scope.PageAddressDetails._PlaceNametable[0].Place;
                    SetMessagemapToLocation(Latitude, Longitude, address, $("#PageInfoMapDiv"));
                    dom_pxvalue($("#PageInfoMapDiv"));

                }
            },2000)
           
        }


    }

    $scope.rightSideWindowfn = function (action,scope) { //  frontend function  for swtich  right side pannel according to action
          $scope.rightSideWindow = true
        if (typeof action == 'object') {
            if (ChatWindowCollection[ChatWindowCollection.length - 1] == undefined || ChatWindowCollection.length > 0 && ChatWindowCollection[ChatWindowCollection.length - 1].wName != action.wName) {
                  ChatWindowCollection.push(action)
              }  
           
            $scope.ChatWindowSlides(action)
        }

        else if (action == 'back') {
            var LastArr = ChatWindowCollection.pop()
           
            if (LastArr.wBackAction == 'close') {
                $scope.rightSideWindow = false
                ChatWindowCollection = [];
               

            } else {
                
                $scope.ChatWindowSlides(Object.assign(LastArr, { wAction: false }))
                if (ChatWindowCollection.length != 0) {
                    $scope.ChatWindowSlides(Object.assign(ChatWindowCollection[ChatWindowCollection.length - 1], { wAction: true }))

                } else {
                    $scope.rightSideWindow = false
                }
            }
           
           
          
        }


    }
    $(document).on("click", ".set_audio_file", function () {
        var FeedByContact_Name = $(this).attr("FeedByContact_Name");
        var FeedbyFeedChannelID = $(this).attr("FeedbyFeedChannelID");
        var FeedID = $(this).attr("FeedID");
        var FeedByContact_Img = $(this).attr("FeedByContact_Img");
        var audio_reciever_self = $(this).attr("audio_reciever_self");

        $(".audio_outside_inbox_url").attr("audio_reciever_self", audio_reciever_self);
        if ($scope.LogUserDetail.LoginFeedChannelID == FeedbyFeedChannelID) {
            FeedByContact_Name = "You";
        }
        $(".audio_outside_inbox_user_name").html(FeedByContact_Name);
    });
    $(document).on("click", ".audio_outside_inbox_close", function () {
        var myAudio = $(".audio_self_player")[0];
        myAudio.pause();
        myAudio.currentTime = 0;
        $(".audio_outside_inbox").addClass("hide");
    });
    $(document).on("click", ".audio_outside_inbox_url", function () {
        var myAudio = $(".audio_self_player")[0];
        if ($(".audio_outside_inbox").hasClass("play_mode")) {
            myAudio.pause();
            //myAudio.currentTime = 0;
        }
        else {
            myAudio.play();
        }

        $(".audio_outside_inbox").addClass("hide");
    });
    $scope.EditChannelLabel = function (type) {
        if (type == "add") {
            $(".chkSelectedFeedChannelDiv").removeClass("hide");
            $(".label_div").addClass("crbox");
        }
        else {
            $(".chkSelectedFeedChannelDiv").addClass("hide");
            $(".chk_UpdateFeedChannelLable").prop("checked",false);
            $(".checkdFeedChannelForLabel").html("0 selected");
            $(".label_div").removeClass("crbox");
        }
        
    }
    $(document).on("change", ".chk_UpdateFeedChannelLable", function () {
        var length = $(".chk_UpdateFeedChannelLable:checked").length;
        $(".checkdFeedChannelForLabel").html(length + " selected");
    });


    $scope.GetDesktopViewStatus = function (FeedChannelID) {
        if (FeedChannelID == "0") {
            $scope.crm_get_Feed_Stories("1", "1", "0", "1", FeedChannelID, "20", "0", "0");
        }
        var self_stories = "0";
        if ($scope.LogUserDetail.LoginFeedChannelID == FeedChannelID) {
            self_stories = "1";
        }
        
        $scope.crm_get_Feed_Stories(self_stories, "1", "0", "1", FeedChannelID, "20", "0", "0");
    }

    $scope.crm_get_Feed_Stories = function (SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID) {

        ChatMessageFactory.crm_get_Feed_Stories(SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID).then(function mySuccess(response) {
            refreshsuggested = 1;
            var table1 = $.parseJSON(response.ActionResult.result).table1;
            if (FeedChannelID == "0") {
                if (SelfStories == "1") {

                    if (IgnoreHoursToKeepLive == "0") {
                        $rootScope.LoginUser_Stories = table1;
                    }
                    else {
                        $rootScope.LoginUserAll_Stories = table1;
                    }
                    var PollFeedIDs = $.parseJSON(response.ActionResult.result).table;
                    $.each(PollFeedIDs, function (i) {
                        if (PollFeedIDs[i].activityid != "0") {
                            $rootScope.crm_get_feed_activitiesJson(PollFeedIDs[i].feedchannelid, PollFeedIDs[i].feedid, PollFeedIDs[i].activitytypeid, "0", i, "Login");
                        }
                    })
                }
                else {
                    $scope.Desktop_User_Stories = table1;
                    var PollFeedIDs = $.parseJSON(response.ActionResult.result).table;
                    $.each(PollFeedIDs, function (i) {
                        if (PollFeedIDs[i].activityid != "0") {
                            $scope.crm_get_feed_activitiesJson(PollFeedIDs[i].feedchannelid, PollFeedIDs[i].feedid, PollFeedIDs[i].activitytypeid, "0", i, "User");
                        }
                    })
                }
                var searchid = $.parseJSON(response.ActionResult.result).table2
                if (searchid != undefined && searchid.length > 0 && table1.length > 0) {
                    $scope.Stories_SearchID = searchid[0].searchid;
                }
                if (table1.length > 0) {
                    $scope.Stories_PageNo = PageNo;
                }


            }
            else {
                $scope.DesktopUser_single_Stories = $.parseJSON(response.ActionResult.result).table1;
                $scope.Stories_Single_SearchID = $.parseJSON(response.ActionResult.result).table2[0].searchid;
                $("#MyStatusViewScreen").modal("open");
            }
            setTimeout(function () {
                $(".tabs").tabs();
                dom_pxvalue();
                screenlavel();
                matcarousel($('#MyStatusViewScreenstoryslider'))
                screenlavel($('#MyStatusViewScreenstoryBox'))
            }, 700);
        });
    }
    $scope.GetEmojisByDiv = function (id) {
        $("#" + id)[0].scrollIntoView();
    }
    
    $scope.GetEmoji = function (ActionType, Group, SearchString) {
        ChatMessageFactory.GetEmoji(ActionType, Group, SearchString).then(function mySuccess(response) {
            var obj = JSON.parse(response.ActionResult.result[0]);
            if (ActionType == "Get Emojis for a group") {
                $scope.AllEmojis = obj;
            }
        })
    }
    $scope.GetEmoji('Get Emojis for a group', '', '');
    $scope.SelectEmoji = function () {
        var obj = this.x;
        var text = $("#" + desktop + "TextMessage").val();
        //var text1 = text;
        text = text + obj.char;
        //text1 = text1 + "<img src='https://emojiapi.dev/api/v1/" + obj.codes.split(' ')[0] + ".svg'/>";
        $("#" + desktop + "TextMessage").val(text);
        //$("#" + desktop + "TextMessage").attr("txtValue", text1);
    }

    $scope.GetEventsList = function () {
        //var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
        GetAllActivities(FeedChannelID, "0", "1", "20", "0", "0", "1")
    }
    function GetAllActivities(FeedChannelID, ActivityTypeID, PageNo, PageSize, IsResponded, IsActivityByLoginID, IsCohost,
        FromDatetime, ToDateTime, Local, Online, FriendsOnly, FollowingOnly, GroupEvents, WorkteamEvents, PageEvents, Performance) {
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
        $http.get("/workplace/GetAllActivities?FeedChannelID=" + FeedChannelID + "&FeedID=0&ActivityTypeID=" + ActivityTypeID + "&Password=&PageNo=" + PageNo + "&PageSize=" + PageSize + "&IsResponded=" + IsResponded + "&IsActivityByLoginID=" + IsActivityByLoginID + "&IsCohost=" + IsCohost + "&FromDatetime=" + FromDatetime + "&ToDateTime=" + ToDateTime + "&Local=" + Local + "&Online=" + Online +
            "&FriendsOnly=" + FriendsOnly + "&FollowingOnly=" + FollowingOnly + "&GroupEvents=" + GroupEvents + "&WorkteamEvents=" + WorkteamEvents + "&PageEvents=" + PageEvents + "&Performance=" + Performance).then(function mySuccess(response) {

                $scope.GetAllActivities = response.data;
            });
    }
    $(document).on("click", ".HeaderMediaType", function () {
        var btnType = $(this).attr("btnType");
        ShowHideHeaderMedia(btnType);
    });

    function ShowHideHeaderMedia(btnType) {
        if (btnType == "Text") {
            $(".HeaderMediaField").removeClass("hide");
            $(".HeaderMediaField").next().addClass("hide");
        }
        else {
            $(".HeaderMediaField").addClass("hide");
            $(".HeaderMediaField").next().removeClass("hide");
        }
        $(".HeaderMediaTypeText").html(btnType);
    }
    setTimeout(function () {
        ShowHideHeaderMedia("Text");
        $scope.SHowHideButtons("Quick Reply");
    }, 2000);

    $(document).on("click", ".ButtonsType", function () {
        var btnType = $(this).attr("btnType");
        
        $scope.SHowHideButtons(btnType);
    })

    $scope.ReplyButtons = [];
    $scope.OptionListText = [];

    $scope.SHowHideButtons = function (btnType) {
        if (!btnType) {
            btnType = $(".ButtonsTypeText").html();
        }
        $(".ButtonsTypeDiv").addClass("hide");
        $(".ButtonsTypeDiv[divType='" + btnType + "']").removeClass("hide");
        if (!$scope.main_model) {
            $scope.main_model = {};
        }
        if (btnType == "Quick Reply") {
            $(".CreateFormButtons").removeClass("hide");
            $scope.main_model.FormOptionListTitle = "";
            $scope.OptionListText = [];

            $scope.main_model.FormCallBackNumberText = "";
            $scope.main_model.FormCallBackNumber = "";

            $scope.main_model.FormURLToOpen = "";
            $scope.main_model.FormURLMessage = "";

            $scope.main_model.FormViewLocationText = "";
            $scope.main_model.FormViewLatitude = "";
            $scope.main_model.FormViewLongitude = "";

            $scope.main_model.FormShareLocationText = "";
            $scope.main_model.FormShareLatitude = "";
            $scope.main_model.FormShareLongitude = "";

            $scope.main_model.FormActivityID = "";
            $scope.main_model.FormEventText = "";
            $scope.main_model.FormEventTitle = "";
            $scope.main_model.FormEventDescription = "";
            $scope.main_model.FormEventStartTime = "";
            $scope.main_model.FormEventEndTime = "";
        }
        else if (btnType == "Callback Number") {
            $(".CreateFormButtons").addClass("hide");
            $scope.main_model.FormOptionListTitle = "";
            $scope.OptionListText = [];

            $scope.ReplyButtons = [];

            $scope.main_model.FormURLToOpen = "";
            $scope.main_model.FormURLMessage = "";

            $scope.main_model.FormViewLocationText = "";
            $scope.main_model.FormViewLatitude = "";
            $scope.main_model.FormViewLongitude = "";

            $scope.main_model.FormShareLocationText = "";
            $scope.main_model.FormShareLatitude = "";
            $scope.main_model.FormShareLongitude = "";

            $scope.main_model.FormActivityID = "";
            $scope.main_model.FormEventText = "";
            $scope.main_model.FormEventTitle = "";
            $scope.main_model.FormEventDescription = "";
            $scope.main_model.FormEventStartTime = "";
            $scope.main_model.FormEventEndTime = "";
        }
        else if (btnType == "URL") {
            $(".CreateFormButtons").addClass("hide");
            $scope.main_model.FormOptionListTitle = "";
            $scope.OptionListText = [];

            $scope.ReplyButtons = [];

            $scope.main_model.FormCallBackNumberText = "";
            $scope.main_model.FormCallBackNumber = "";

            $scope.main_model.FormViewLocationText = "";
            $scope.main_model.FormViewLatitude = "";
            $scope.main_model.FormViewLongitude = "";

            $scope.main_model.FormShareLocationText = "";
            $scope.main_model.FormShareLatitude = "";
            $scope.main_model.FormShareLongitude = "";

            $scope.main_model.FormActivityID = "";
            $scope.main_model.FormEventText = "";
            $scope.main_model.FormEventTitle = "";
            $scope.main_model.FormEventDescription = "";
            $scope.main_model.FormEventStartTime = "";
            $scope.main_model.FormEventEndTime = "";
        }
        else if (btnType == "Option List") {
            $(".CreateFormButtons").addClass("hide");
            $scope.ReplyButtons = [];

            $scope.main_model.FormURLToOpen = "";
            $scope.main_model.FormURLMessage = "";

            $scope.main_model.FormViewLocationText = "";
            $scope.main_model.FormViewLatitude = "";
            $scope.main_model.FormViewLongitude = "";

            $scope.main_model.FormCallBackNumberText = "";
            $scope.main_model.FormCallBackNumber = "";
            
            $scope.main_model.FormShareLocationText = "";
            $scope.main_model.FormShareLatitude = "";
            $scope.main_model.FormShareLongitude = "";

            $scope.main_model.FormActivityID = "";
            $scope.main_model.FormEventText = "";
            $scope.main_model.FormEventTitle = "";
            $scope.main_model.FormEventDescription = "";
            $scope.main_model.FormEventStartTime = "";
            $scope.main_model.FormEventEndTime = "";
        }
        else if (btnType == "View a Location") {
            $(".CreateFormButtons").addClass("hide");
            $scope.main_model.FormOptionListTitle = "";
            $scope.OptionListText = [];

            $scope.ReplyButtons = [];

            $scope.main_model.FormURLMessage = "";
            $scope.main_model.FormURLToOpen = "";

            $scope.main_model.FormCallBackNumberText = "";
            $scope.main_model.FormCallBackNumber = "";

            $scope.main_model.FormShareLocationText = "";
            $scope.main_model.FormShareLatitude = "";
            $scope.main_model.FormShareLongitude = "";

            $scope.main_model.FormActivityID = "";
            $scope.main_model.FormEventText = "";
            $scope.main_model.FormEventTitle = "";
            $scope.main_model.FormEventDescription = "";
            $scope.main_model.FormEventStartTime = "";
            $scope.main_model.FormEventEndTime = "";
        }
        else if (btnType == "Share a Location") {
            $(".CreateFormButtons").addClass("hide");
            $scope.main_model.FormOptionListTitle = "";
            $scope.OptionListText = [];

            $scope.ReplyButtons = [];

            $scope.main_model.FormURLMessage = "";
            $scope.main_model.FormURLToOpen = "";

            $scope.main_model.FormCallBackNumberText = "";
            $scope.main_model.FormCallBackNumber = "";

            $scope.main_model.FormViewLocationText = "";
            $scope.main_model.FormViewLatitude = "";
            $scope.main_model.FormViewLongitude = "";

            $scope.main_model.FormActivityID = "";
            $scope.main_model.FormEventText = "";
            $scope.main_model.FormEventTitle = "";
            $scope.main_model.FormEventDescription = "";
            $scope.main_model.FormEventStartTime = "";
            $scope.main_model.FormEventEndTime = "";
        }
        else if (btnType == "Create a calendar event") {
            $(".CreateFormButtons").addClass("hide");
            $scope.main_model.FormOptionListTitle = "";
            $scope.OptionListText = [];

            $scope.ReplyButtons = [];

            $scope.main_model.FormURLMessage = "";
            $scope.main_model.FormURLToOpen = "";

            $scope.main_model.FormCallBackNumberText = "";
            $scope.main_model.FormCallBackNumber = "";

            $scope.main_model.FormViewLocationText = "";
            $scope.main_model.FormViewLatitude = "";
            $scope.main_model.FormViewLongitude = "";

            $scope.main_model.FormShareLocationText = "";
            $scope.main_model.FormShareLatitude = "";
            $scope.main_model.FormShareLongitude = "";
        }
        $(".ButtonsTypeText").html(btnType);
    }

    $scope.RemoveOptions = function (type) {
        var id = this.x.id;
        if (type == "Quick Reply") {
            id = this.x.reply.id;
            var ind = $scope.ReplyButtons.findIndex(x=>x.reply.id == id);
            $scope.ReplyButtons.splice(ind, 1);
        }
        else if (type == "Option List") {
            var ind = $scope.OptionListText.findIndex(x=>x.id == id);
            $scope.OptionListText.splice(ind, 1);
        }
    }

    $scope.CreateButtons = function () {
        var btnType = $(".ButtonsTypeText").html();
        if (btnType == "Quick Reply") {
            var obj = { "type": "reply", "reply": { "id": "", "title": "" } }
            $scope.ReplyButtons.push(obj);
            
        }
        if (btnType == "Option List") {
            $scope.OptionListText.push({ "id": "", "title": "", "description": "" });

        }
    }


    $scope.OptionListText = [];
    $scope.AddOptionList = function () {
        var txtOptiontext = $scope.main_model.OptionListTitle;
        var OptionListID = $scope.main_model.OptionListID;
        var OptionListDescription = $scope.main_model.OptionListDescription;

        var OptionListName = $scope.SelectedOptionListName.title;
        var ind = $scope.OptionListText.findIndex(x=>x.title == OptionListName);
        if (ind > -1) {
            
            var i = $scope.OptionListText[ind].rows.findIndex(x=>x.id == OptionListID);
            if (i == -1 || $scope.OptionListMode) {
                var obj = { "id": OptionListID, "title": txtOptiontext, "description": OptionListDescription };
                if ($scope.OptionListMode) {
                    var opt_obj = $scope.SelectedOptionList.id;
                    var opt_ind = $scope.OptionListText[ind].rows.findIndex(x=>x.id == opt_obj);
                    $scope.OptionListText[ind].rows[opt_ind].id = obj.id;
                    $scope.OptionListText[ind].rows[opt_ind].title = obj.title;
                    $scope.OptionListText[ind].rows[opt_ind].description = obj.description;
                }
                else {
                    $scope.OptionListText[ind].rows.push(obj);
                }
                
            }
            else {
                
                M.toast({ html: "Option List Title is already there." }, 1000);
                setTimeout(function () {
                    $("#toast-container").hide();
                }, 1000);
            }
        }
        
        //var json = angular.toJson($scope.OptionLists);
        $scope.main_model.OptionListTitle="";
        $scope.main_model.OptionListID = "";
        $scope.main_model.OptionListDescription = "";
        $("#AddChatOptionList_bottom_popup").modal("close");
    }

    $scope.RemoveOptionList = function (type) {
        var id = "";
        if (type == "ListName") {
            id = this.x.title;
            var ind = $scope.OptionListText.findIndex(x=>x.title == id);
            if (ind > -1) {
                $scope.OptionListText.splice(ind, 1);
            }
        }
       
        else {
            id = this.x.title;
            var option_id = this.y.id;
            var ind = $scope.OptionListText.findIndex(x=>x.title == id);
            if (ind > -1) {
                var i = $scope.OptionListText[ind].rows.findIndex(x=>x.id == option_id);
                $scope.OptionListText[ind].rows.splice(i, 1);
            }
        }
    }
    $scope.OptionListText = [];
    $scope.AddNewOptionList = function () {
        var ListName = $scope.main_model.OptionListName;
        var ind = $scope.OptionListText.findIndex(x=>x.title == ListName);
        if (ind == -1 || $scope.OptionListNameMode) {
            var obj = { "title": ListName, "rows": [] };
            if ($scope.OptionListNameMode) {
                var val = $scope.SelectedOptionListName.title;
                var obj_ind = $scope.OptionListText.findIndex(x=>x.title == val);
                $scope.OptionListText[obj_ind].title = obj.title;
            }
            else {
                $scope.OptionListText.push(obj);
            }
            
        }
        
        else {
            
                M.toast({ html: "Option List Name is already there." }, 1000);
                setTimeout(function () {
                    $("#toast-container").hide();
                }, 1000);
            
            
        }
        $("#AddChatOptionListName_bottom_popup").modal("close");
    }
    $scope.OptionListNameMode = false;
    $scope.OptionListMode = false;
    $scope.CreateOptionList = function (type,mode) {
        if (type == "ListName") {
            $scope.OptionListNameMode = mode;
            if (mode) {
                $scope.SelectedOptionListName = this.x;
                $scope.main_model.OptionListName = this.x.title;
            }
            else {
                $scope.main_model.OptionListName = "";
            }

        }
        else {
            $scope.OptionListMode = mode;
            $scope.SelectedOptionListName = this.x;
            if (mode) {
                $scope.SelectedOptionList = this.y;
                $scope.main_model.OptionListID = this.y.id;
                $scope.main_model.OptionListTitle = this.y.title;
                $scope.main_model.OptionListDescription = this.y.description;
            }
            else {
                $scope.main_model.OptionListID = "";
                $scope.main_model.OptionListTitle = "";
                $scope.main_model.OptionListDescription = "";
            }
            

        }
        
    }


    $(document).on("change", "#headerFileInput", function () {
        resizePhotos(this).then((response) => {
            var TextMessage = "";
            var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
            var FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;

            var CustomListID = "0";
            var FeedChannelGroupID = "";
            var ParticipantTypeID = "1";
            var pubnubchannel = "";
            var FeedVisibilityID = "4";
           
            var FeedObjectTypeID = "1";
            var FeedObjectFilePath = "";
            var FeedByID = "1";

            var ApplicationFeedEventType_ID = "1";
            var Target_ID = "1";
            var BOTID = "0";
            var FeedByContactid = $scope.LogUserDetail.ContactID;
            var Type = "";
            var fileUpload = $("#headerFileInput").get(0);
            var files = fileUpload.files;
            var FileName = files[0].name.split(".");
            var extn = FileName[FileName.length - 1];

            if (extn == "jpg" || extn == "jpeg" || extn == "png") {
                FeedObjectTypeID = "31";
            }
            else if (extn == "mp4" || extn == "mkv" || extn == "gif" || extn == "3gp" || extn == "wmv" || extn == "webm" || extn == "m4v") {
                FeedObjectTypeID = "31";
            }
            else if (extn == "xlsx" || extn == "xls" || extn == "doc" || extn == "docx" || extn == "ppt" || extn == "pptx" || extn == "txt" || extn == "pdf") {
                FeedObjectTypeID = "10";

            }
            else if (extn == "mp3" || extn == "m4a") {
                FeedObjectTypeID = "13";
            }

            var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
            var LoginFeedChannel_ID = $scope.LogUserDetail.LoginFeedChannelID;
            var feedbyfeedchannelid = "0";
            
            if (files.length > 0) {
                var FeedID = get_sequence_FeedID(1);
                crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
                    Target_ID, BOTID, FeedByContactid, "", Type, "", "", "0", "File", "0", "0", CustomListID, FeedID, "0", "", feedbyfeedchannelid, AgentMode);


                var url = UploadHeaderFile(FeedID, FeedChannelID, "File", "", User_FeedChannelID, FeedChannelID, ParticipantTypeID);
                crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID,
                    FeedByContactid, "", Type, "", "", "0", "File", "0", "0", CustomListID, FeedID, "1", "", feedbyfeedchannelid, AgentMode);
                $(".HeaderMediaTypeText").attr("FeedID", FeedID);
            }

        });
    });

    function UploadHeaderFile(FeedID, FeedChannelID, type, pubnubchannel, FromFeedChannelID, ToFeedChannelID, ParticipantTypeID) {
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

            fileUpload = $("#headerFileInput").get(0);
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

            if (FileSize > 100000) {
                $("#filedownload_progress").modal("open");
            }
            else {
                $(".pageloader").addClass("showloader");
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
                async: false,
                complete: function (response) {

                    url = response;
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        url = response[i].FileUrl;
                        var duration = files_duration[i];
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        var MediaType = "";
                        if (extn[i] == "jpg" || extn[i] == "jpeg" || extn[i] == "png") {
                            FeedObjectTypeID = "31";
                            MediaType = "image";
                        }
                        else if (extn[i] == "mp4" || extn[i] == "mkv" || extn[i] == "gif" || extn[i] == "3gp" || extn[i] == "wmv" || extn[i] == "webm" || extn[i] == "m4v") {
                            FeedObjectTypeID = "31";
                            MediaType = "video";
                        }
                        else if (extn[i] == "xlsx" || extn[i] == "xls" || extn[i] == "doc" || extn[i] == "docx" || extn[i] == "ppt" || extn[i] == "pptx" || extn[i] == "txt" || extn[i] == "pdf") {
                            FeedObjectTypeID = "10";
                            MediaType = "document";

                        }
                        else if (extn[i] == "mp3" || extn[i] == "m4a") {
                            FeedObjectTypeID = "13";
                            MediaType = "audio";
                        }
                        if (response[i].FeedObjectTypeID == "5" || response[i].FeedObjectTypeID == "6") {
                            FeedObjectTypeID = "31";
                        }
                        if (duration == undefined || duration == "" || duration == null) {
                            duration = "0.0";
                        }

                        crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", duration);

                        UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);


                    });

                    $(".pageloader").removeClass("showloader");
                   


                }
            });
        }
    }

    $scope.CreateChatForm = function (SendType) {
        debugger
        var HeaderText = $(".FormHeaderText").html();
        var HeaderFeedID = "0";
        var HeaderMediaTypeText = $(".HeaderMediaTypeText").html().trim();
        if (HeaderMediaTypeText != "Text") {
            HeaderText = "";
            HeaderFeedID = $(".HeaderMediaTypeText").attr("FeedID");
        }
        var Message = $(".FormBodyText").html();
        var FooterText = $(".FormFooterText").html();
        var ReplyButtonText = "";
        var OptionsTextList = "";
        var btnType = $(".ButtonsTypeText").html();

        $.each($scope.ReplyButtons, function (i) {
            if (i == 0) {
                ReplyButtonText = $scope.ReplyButtons[i].btnText;
            }
            else {
                ReplyButtonText = ReplyButtonText + "," + $scope.ReplyButtons[i].btnText;
            }
        });

        //$.each($scope.OptionListText, function (i) {
        //    if (i == 0) {
        //        OptionsTextList = $scope.OptionListText[i].btnText;
        //    }
        //    else {
        //        OptionsTextList = OptionsTextList + "," + $scope.OptionListText[i].btnText;
        //    }
        //});

        if ($scope.ReplyButtons) {
            ReplyButtonText = angular.toJson($scope.ReplyButtons);
        }

        
        if ($scope.OptionListText) {
            OptionsTextList = angular.toJson($scope.OptionListText);
        }
        var URLMessage = $scope.main_model.FormURLMessage;
        var URLToOpen = $scope.main_model.FormURLToOpen;
        var CallBackNumber = $scope.main_model.FormCallBackNumber;
        var CampaignCallBackNumberText = $scope.main_model.FormCallBackNumberText;
        if (ReplyButtonText) {
            URLMessage = "";
            URLToOpen = "";
            CallBackNumber = "";
            CampaignCallBackNumberText = "";
        }
        var formTab = $(".formTab.active").attr("tabType");
        var EmbeddedFormUrl = $scope.main_model.EmbeddedFormUrl;
        if (formTab == "Grapevine Forms") {


            if (btnType == "Quick Reply" && $scope.ReplyButtons.length == 0) {
                $("#toast-container").show();
                M.toast({ html: "Please add action buttons." }, 1000);
                setTimeout(function () {
                    $(".toast").remove();
                    $("#toast-container").hide();
                }, 1000)
                return false;
            }
            if (btnType == "Callback Number" &&
            (!CampaignCallBackNumberText
                || !CallBackNumber)) {
                $("#toast-container").show();
                M.toast({ html: "Please fill call back button details." }, 1000);
                setTimeout(function () {
                    $(".toast").remove();
                    $("#toast-container").hide();
                }, 1000)
                return false;
            }
            else if (btnType == "URL" && (!URLMessage
            || !URLToOpen)) {
                $("#toast-container").show();
                M.toast({ html: "Please fill URL details." }, 1000);
                setTimeout(function () {
                    $(".toast").remove();
                    $("#toast-container").hide();
                }, 1000)
                return false;
            }
            else if (!FooterText) {
                $("#toast-container").show();
                M.toast({ html: "Please add footer text." }, 1000);
                setTimeout(function () {
                    $(".toast").remove();
                    $("#toast-container").hide();
                }, 1000)
                return false;
            }
        }
        else {
            if (!EmbeddedFormUrl) {
                $("#toast-container").show();
                M.toast({ html: "Please add embed url." }, 1000);
                setTimeout(function () {
                    $(".toast").remove();
                    $("#toast-container").hide();
                }, 1000)
                return false;
            }
        }
        var action = "Insert";
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var ListCampaignID = 0;
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var LanguageID = "4";
        var MediaIDs = "";
        var ListMemberRecNo = "";
        var TemplateID = "";
        var TemplateStatusID = "";
        var template_name = "";
        var ProjectID = "0";
        var MessagePurposeID = "0";
        var AppAccountID = "";
        var AppListingID = "";
        var ViewLocationText = $scope.main_model.FormViewLocationText;
        var vlLat = $scope.main_model.FormViewLatitude;
        var vlLng = $scope.main_model.FormViewLongitude;
        var ShareLocationText = $scope.main_model.FormShareLocationText;
        var slLat = $scope.main_model.FormShareLatitude;
        var slLng = $scope.main_model.FormShareLongitude;
        var CreateCalEventText = $scope.main_model.FormEventText;
        var ActivityID = $scope.main_model.FormActivityID;
        var EventTitle = $scope.main_model.FormEventTitle;
        var EventDescription = $scope.main_model.FormEventDescription;
        var EventStartDateTime = $scope.main_model.FormEventStartTime;
        var EventEndDateTime = $scope.main_model.FormEventEndTime;
        var MessageTemplateID = "0";
        var MediaType = "";
        var ActivityChannelID = "CHN-24";
        var FormName = $scope.main_model.FormName;
        var OptionsText = $scope.main_model.FormOptionListTitle;
        var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
        var ParticipantTypeID = $("#" + desktop + "SendMessage").attr("participanttypeid");
        if (AgentMode != "true") {
            
            if (ParticipantTypeID == "1") {
                EntityFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
            }
            else if (ParticipantTypeID == "7" || ParticipantTypeID == "9") {
                EntityFeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
            }
        }
        else {
            if (ParticipantTypeID == "15" && !EntityFeedChannelID) {
                EntityFeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
            }
            
        }
        var RequestLocationText = $scope.main_model.FormAskLocation;
        $scope.crm_Insert_Update_ListCampaignMessages(action, EntityFeedChannelID, ListCampaignID,
            LoginFeedChannelID, LanguageID, Message, HeaderFeedID, URLMessage,
            URLToOpen, CallBackNumber, MediaIDs, ListMemberRecNo, ReplyButtonText, CampaignCallBackNumberText,
            TemplateID, TemplateStatusID, HeaderText, FooterText, template_name,
            ProjectID, MessagePurposeID, AppAccountID, AppListingID, ViewLocationText, vlLat, vlLng,
            ShareLocationText, slLat, slLng, CreateCalEventText, ActivityID, EventTitle, EventDescription,
            EventStartDateTime, EventEndDateTime, 0, MessageTemplateID, MediaType, ActivityChannelID, FormName,
            OptionsText, OptionsTextList, EmbeddedFormUrl, SendType,"0",RequestLocationText);
    }

    $scope.crm_Insert_Update_ListCampaignMessages = function (ActionType, EntityFeedChannelID, ListCampaignID,
         LoginFeedChannelID, LanguageID, Message, MessagesFeedID, URLMessage,
         URLToOpen, CallBackNumber, MediaIDs, ListMemberRecNo, ReplyButtonText, CallBackMessage,
         TemplateID, TemplateStatusID, HeaderText, FooterText, TemplateName,
         ProjectID, MessagePurposeID, AppAccountID, AppListingID, ViewLocationText, vlLat, vlLng,
         ShareLocationText, slLat, slLng, CreateCalEventText, ActivityID, EventTitle, EventDescription,
         EventStartDateTime, EventEndDateTime, ProjectMessageTemplatesOnly, MessageTemplateID, MediaType,
         ActivityChannelID, FormName, OptionsText, OptionsTextList, EmbeddedFormUrl, SendType, PageFeedChannelID, RequestLocationText) {


        ChatMessageFactory.crm_Insert_Update_ListCampaignMessages(ActionType, EntityFeedChannelID, ListCampaignID,
             LoginFeedChannelID, LanguageID, Message, MessagesFeedID, URLMessage,
             URLToOpen, CallBackNumber, MediaIDs, ListMemberRecNo, ReplyButtonText, CallBackMessage,
             TemplateID, TemplateStatusID, HeaderText, FooterText, TemplateName,
             ProjectID, MessagePurposeID, AppAccountID, AppListingID, ViewLocationText, vlLat, vlLng,
             ShareLocationText, slLat, slLng, CreateCalEventText, ActivityID, EventTitle, EventDescription,
             EventStartDateTime, EventEndDateTime, ProjectMessageTemplatesOnly, MessageTemplateID, MediaType,
             ActivityChannelID, FormName, OptionsText, OptionsTextList,EmbeddedFormUrl,RequestLocationText).then(function mySuccess(response) {
                 var obj = $.parseJSON(response.ActionResult.result[0]);
                 MessageTemplateID = obj.table[0].messagetemplateid;
                 if (SendType == 1) {
                     CreateFormFeed(EntityFeedChannelID, MessageTemplateID);
                     $("#chatFroms").modal("close");
                 }
                 
             });
    }

    function CreateFormFeed(EntityFeedChannelID, MessageTemplateID) {
        var TextMessage = EntityFeedChannelID + "," + MessageTemplateID;
        var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
        var CustomListID = $("#" + desktop + "SendMessage").attr("sendToCustomListID");
        var FeedChannelGroupID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelGroupID");
        var ParticipantTypeID = $("#" + desktop + "SendMessage").attr("participanttypeid");

        var pubnubchannel = "";
        var FeedVisibilityID = "4";
        if (CustomListID != undefined) {
            pubnubchannel = CustomListID;
            FeedChannelID = "0";
            FeedChannelGroupID = "0";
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
        if (ParticipantTypeID != "1") {
            pubnubchannel = FeedChannelID;
        }
        if (CustomListID != undefined) {
            pubnubchannel = CustomListID;
            FeedChannelID = "0";
            FeedChannelGroupID = "0";

        }
        var FeedObjectTypeID = "112";
        var FeedObjectFilePath = "";
        var FeedByID = "1";

        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "0";
        var BOTID = "0";
        var FeedByContactid = "";
        var Type = "MeesageFeed";
        var FeedID = get_sequence_FeedID(1);
        var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);

        var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
        var LoginFeedChannel_ID = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
        var feedbyfeedchannelid = $scope.LogUserDetail.LoginFeedChannelID;
        if (AgentMode == "true") {
            FeedVisibilityID = "3";
            feedbyfeedchannelid = $("#" + desktop + "SendMessage").attr("AgentFeedChannelID");
            Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID");
            FeedByContactid = "";
            ApplicationFeedEventType_ID = "0";

        }
        crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
            Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1", "", feedbyfeedchannelid, AgentMode);

        var CRMActivityChannelID = $("#" + desktop + "SendMessage").attr("CRMActivityChannelID");
        if (CRMActivityChannelID == "CHN-4" || CRMActivityChannelID == "CHN-37") {
            SendInteractiveWhatsappMessage("", "", "", "", "",
             "", "", "49", "", EntityFeedChannelID, MessageTemplateID,FeedID);
        }
        //crm_insert_feed_message_app_reference("Insert", FeedID, "CHN-24", "", "");

        SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID, FeedChannelID, Target_ID,CRMActivityChannelID);
    }

    function SendInteractiveWhatsappMessage(HeaderText, HeaderMediaType, HeaderMediaLink, BodyText, FooterText,
             ActionType, ActionJson, AppAccountID, AppListingID, EntityFeedChannelID, MessageTemplateID, FeedID,
             PageFeedChannelID, MessageToFeedChannelID, CRMActivityChannelID) {
        $.ajax({
            type:"GET",
            url: "/workplace/SendInteractiveMessage",
            data: {
                HeaderText: HeaderText, HeaderMediaType: HeaderMediaType,
                HeaderMediaLink: HeaderMediaLink, BodyText: BodyText,
                FooterText: FooterText, ActionType: ActionType, ActionJson: ActionJson,
                AppAccountID: AppAccountID, AppListingID: AppListingID,
                EntityFeedChannelID: EntityFeedChannelID, MessageTemplateID: MessageTemplateID,
                FeedID: FeedID, PageFeedChannelID: PageFeedChannelID,
                MessageToFeedChannelID: MessageToFeedChannelID, CRMActivityChannelID: CRMActivityChannelID
            },
            async:false,
            success: function (response) {

            }
        })
    }
    $scope.ListOptions = [];
    $(document).on("click", ".ShowChatOptionLists", function () {
        var optionList = $(this).attr("optionList");
        var OptionsText = $(this).attr("OptionsText");
        var FeedID = $(this).attr("FeedID");
        var feedbyfeedchannelid = $(this).attr("feedbyfeedchannelid");
        var obj = $.parseJSON(optionList);
        $scope.$apply();
        $scope.ListOptions = [];
        $scope.ListOptions = $.parseJSON(optionList);
        $scope.$apply();
        $("#OptionListBot").attr("FeedID", FeedID);
        $("#OptionListBot").attr("feedbyfeedchannelid", feedbyfeedchannelid);
        $(".MenuItemName").html(OptionsText);
        $("#OptionListBot").modal("open");
        
        
    });
    $scope.SendOptionListReply = function () {
        var OptionListText = $(".rdBtnOptionList:checked").attr("OptionListText");
        var FeedID=$("#OptionListBot").attr("FeedID");
        var feedbyfeedchannelid = $("#OptionListBot").attr("feedbyfeedchannelid");
        ReplyOptionListFeed(FeedID, OptionListText, feedbyfeedchannelid);
    }
    $(document).on("click", ".btnFormReply", function () {
        var FeedID = $(this).attr("FeedID");
        var ButtonText = $(this).attr("ButtonText");
        var feedbyfeedchannelid = $(this).attr("feedbyfeedchannelid");
        ReplyOptionListFeed(FeedID, ButtonText, feedbyfeedchannelid);

    });

    function ReplyOptionListFeed(FeedID, TextFeed, feedbyfeedchannelid) {
        var FeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
        var Target_ID = "";
        var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
        var ParticipantTypeID = $("#" + desktop + "SendMessage").attr("participanttypeid");
        if (AgentMode == "true" && ParticipantTypeID == "15") {
            Target_ID = $("#" + desktop + "SendMessage").attr("FilterOnFeedChannelID")
        }
        var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        Insert_Crm_Feed_Share(FeedID, FeedChannelID, TextFeed, "4", feedbyfeedchannelid, Target_ID, AgentMode, User_FeedChannelID);
    }

    $scope.GetFormResponses = function (MessageTemplateID,ResponseText) {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        //var MessageTemplateID = "0";
        var PageFeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
        
        var AgentMode = $("#" + desktop + "SendMessage").attr("AgentMode");
        var ParticipantTypeID = $("#" + desktop + "SendMessage").attr("participanttypeid");
        if (AgentMode != "true") {

            if (ParticipantTypeID == "1") {
                EntityFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
            }
            else if (ParticipantTypeID == "7" || ParticipantTypeID == "9") {
                EntityFeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
            }
        }
        else {
            if (ParticipantTypeID == "15" && !EntityFeedChannelID) {
                EntityFeedChannelID = $("#" + desktop + "SendMessage").attr("sendToFeedChannelID");
            }

        }
        if (MessageTemplateID != "0" && !ResponseText) {
            $scope.SelectedForm = this.x;
        }
        if (!ResponseText) {
            ResponseText = "";
        }
        $scope.Get_Form_Responses("Get Responses", EntityFeedChannelID, MessageTemplateID, PageFeedChannelID, LoginFeedChannelID,ResponseText)
    }

    $scope.Get_Form_Responses = function (ActionType, EntityFeedChannelID, MessageTemplateID, PageFeedChannelID, LoginFeedChannelID, ResponseText) {
        ChatMessageFactory.Get_Form_Responses(ActionType, EntityFeedChannelID, MessageTemplateID, PageFeedChannelID, LoginFeedChannelID,ResponseText).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ActionType == "Get Responses" && MessageTemplateID=="0") {
                $scope.FormsResponseList = obj.table;
            }
            else if (ActionType == "Get Responses" && MessageTemplateID != "0") {
                                
                
                if (!ResponseText) {
                    $scope.FormsUserResponseList = obj.table2;
                    $scope.FormResponseTabs = obj.table1;
                    setTimeout(function () {
                        $(".tabs").tabs();
                    }, 1000);
                }
                else {
                    $scope.FormsUserResponseListTabsWise = obj.table2;
                }
                
                
            }
        });
    }
    $(document).on("click", ".OpenCameraToChatStory", function () {
        $scope.GetFrequentChat("", "1", "3");
        var myCamera = GrpvWebCamera({ cameratype: 'user' });
        myCamera.then(function (value) {
            if (value.sts) {
                GrpvWebCamera({ caction: "close" });
                var path = value.url;

                var res = GrpvImgEditing([{ imgurl: value.url, caption: "" }]);
                res.then(function (value) {
                    if (value.sts == true) {

                        var imgdata = value.img[0].imgurl;
                        var caption = value.img[0].caption;
                        $("#SelectContactForMedia").modal("open");
                        LoadSelectContactForMedia();
                    }
                });
            }
            else if (!value.sts) {
                alert(value.error);
            }
        });
        
    });

    $scope.SendCameraImageToChat = function (type) {
        var FeedChannelID = this.x.FeedChannel_ID;
        
        var CustomListID = 0;
        var FeedChannelGroupID = this.x.FeedChannelParticipantGroupID;
        var ParticipantTypeID = this.x.FeedChannelParticiapntTypeID;
        var AgentMode = this.x.AgentMode;
        var LoginFeedChannel_ID = this.x.AgentFeedChannelID;
        var FilterOnFeedChannelID = this.x.FilterOnFeedChannelID;
        if (type == "Frequent") {
            FeedChannelID = this.x.FeedChannelID;
            FeedChannelGroupID = this.x.ContactID;
            ParticipantTypeID = "1";
        }
        UploadImageVideoFiles("Chat", FeedChannelID, CustomListID, FeedChannelGroupID, ParticipantTypeID, AgentMode, LoginFeedChannel_ID, FilterOnFeedChannelID);
        $("#SelectContactForMedia").modal("close");
    }


    function LoadSelectContactForMedia() {
        $("#SelectContactForMedia").scroll(function () {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".recentChatToShare").height();
            var scrolltop = $(this).scrollTop();

            var x = windowheight + scrolltop + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(this).find(".recentChatToShare:last").attr("pageno");

                PageNo = parseInt(PageNo) + 1;
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    $rootScope.RefreshFeedChannels(PageNo, "20");
                }
            }

        });
    }
    $("#AllChannels_Popup").scroll(function (e) {
        if ($("#AllChannels_Popup").hasClass("open")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".getlength").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {

                var PageNo = $(this).find(".gotofeedsgroup:last").attr("pageno");
                PageNo = parseInt(PageNo) + 1;
                if ($rootScope.chat_refreshsuggested == 0) {
                    $rootScope.chat_refreshsuggested = 1;
                    $rootScope.RefreshFeedChannels(PageNo, "20");
                }
            }
        }
    });
    $(document).on("keyup", ".txtSearchContactForMedia", function () {
        var val = $(this).val();
        if (val.trim().length > 3 || val == "") {
            $rootScope.RefreshFeedChannels("1", "20", "", "0", val);
            $scope.GetFrequentChat(val, "1", "3");

        }
    });
    
    $scope.GetFrequentChat = function (SearchString, PageID, PageSize) {
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        ChatMessageFactory.GetAllFriendsList(LoginFeedChannelID, SearchString, PageID, PageSize).then(function mySuccess(response) {
            $scope.FrequentChatList = response._User_Friends_List;
        });
    }

$.getScript("https://www.grapevine.work/workplace_resfile/js/QRCode.js")
});


app.factory('ChatMessageFactory', function ($http, $timeout, $q) {
    return {
        GetEmoji: function (ActionType, Group, SearchString) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ActionType': ActionType, 'Group': Group, 'SearchString': SearchString });
            $http({ method: 'POST', url: '/workplace/GetEmoji', data: dataValue, async: false }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        GetUserDetailOverFeedChannelID: function (FeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'FeedChannelID': FeedChannelID });
            $http({ method: 'POST', url: '/workplace/GetUserDetailOverFeedChannelID', data: dataValue, async: false }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_update_feed_mark_messages: function (LoginFeedChannelID, FeedChannelID, FeedStatusID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'LoginFeedChannelID': LoginFeedChannelID, 'FeedChannelID': FeedChannelID, 'FeedStatusID': FeedStatusID });
            $http({ method: 'POST', url: '/workplace/crm_update_feed_mark_messages', data: dataValue, async: false }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_Update_FeedChannel_StatusText: function (FeedChannelID, FeedChannelStatusText, FeedChannelWebsite) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'FeedChannelID': FeedChannelID, "FeedChannelStatusText": FeedChannelStatusText, "FeedChannelWebsite": FeedChannelWebsite });
            $http({ method: 'POST', url: '/workplace/crm_Update_FeedChannel_StatusText', data: dataValue, async: false }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        UpdateUserEmail: function (ContactID, Gender, salutation, Email, mobile_no, Name, CountryCode, FeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ContactID': ContactID, "Gender": Gender, "salutation": salutation,
                'Email': Email, 'mobile_no': mobile_no, 'Name': Name, 'CountryCode': CountryCode, 'FeedChannelID': FeedChannelID
            });
            $http({ method: 'POST', url: '/workplace/UpdateUserEmail', data: dataValue, async: false }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_get_feed_getcommongroups: function (FeedChannelID1, FeedChannelID2) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'FeedChannelID1': FeedChannelID1, 'FeedChannelID2': FeedChannelID2 });
            $http({ method: 'POST', url: '/workplace/crm_get_feed_getcommongroups', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        GetChatBackground: function (FeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'FeedChannelID': FeedChannelID });
            $http({ method: 'POST', url: '/workplace/crm_get_Feed_Wallpaper', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        GetAllFeedLabels: function (LabelGroupID, FeedChannelID, FeedTypeiD, LoginFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'LabelGroupID': LabelGroupID, 'FeedChannelID': FeedChannelID, 'FeedTypeiD': FeedTypeiD, 'LoginFeedChannelID': LoginFeedChannelID });
            $http({ method: 'POST', url: '/workplace/GetAllFeedLabels', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        MuteNotification: function (LoginFeedChanneLID, HomePageButtonID, FeedChannelID, FeedChannelNotificationScopeID, Minutes) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'LoginFeedChanneLID': LoginFeedChanneLID, 'HomePageButtonID': HomePageButtonID,
                'FeedChannelID': FeedChannelID, 'FeedChannelNotificationScopeID': FeedChannelNotificationScopeID, 'Minutes': Minutes
            });
            $http({ method: 'POST', url: '/workplace/crm_Update_feed_Notificaiton_settings', data: dataValue, async: false }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        GetGroupMembersAdmin: function (FeedChannelID, PageNo, PageSize) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'FeedChannelID': FeedChannelID, 'PageNo': PageNo, 'PageSize': PageSize });
            $http({ method: 'POST', url: '/workplace/GetGroupMembersAdmin', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        GetUserInfo: function (ContactID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ContactID': ContactID });
            $http({ method: 'POST', url: '/workplace/GetUserInfo', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_get_feed_starred_messages: function (FeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'FeedChannelID': FeedChannelID });
            $http({ method: 'POST', url: '/workplace/crm_get_feed_starred_messages', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        SearchAllFriendsPartial: function (SearchString, Requested, FeedChannelParticipantTypeID, PageID, PageSize, FeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'SearchString': SearchString, 'Requested': Requested, 'FeedChannelParticipantTypeID': FeedChannelParticipantTypeID,
                'PageID': PageID, 'PageSize': PageSize, 'FeedChannelID': FeedChannelID
            });
            $http({ method: 'POST', url: '/workplace/SearchAllFriendsPartial', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

        GetAllMessages: function (FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, MediaLinksDocsObjectID, FilterOnFeedChannelID, LoginFeedChannel_ID) {
            if (!FilterOnFeedChannelID) {
                FilterOnFeedChannelID = "0";
            }
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'FeedChannelID': FeedChannelID, 'SearchID': SearchID, 'PageNo': PageNo,
                'SearchString': SearchString, 'CustomFriendListID': CustomFriendListID, 'FeedID': FeedID, 'MediaLinksDocsObjectID': MediaLinksDocsObjectID
                , 'FilterOnFeedChannelID': FilterOnFeedChannelID, 'LoginFeedChannel_ID': LoginFeedChannel_ID
            });
            $http({ method: 'POST', url: '/workplace/GetAllMessages', data: dataValue, async: false }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

        GetAllMessagesJson: function (FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, MediaLinksDocsObjectID, FilterOnFeedChannelID) {
            if (!FilterOnFeedChannelID) {
                FilterOnFeedChannelID = "0";
            }
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'FeedChannelID': FeedChannelID, 'SearchID': SearchID, 'PageNo': PageNo,
                'SearchString': SearchString, 'CustomFriendListID': CustomFriendListID, 'FeedID': FeedID, 'MediaLinksDocsObjectID': MediaLinksDocsObjectID
                , 'FilterOnFeedChannelID': FilterOnFeedChannelID
            });
            $http({ method: 'POST', url: '/workplace/GetAllMessagesJson', data: dataValue, async: false }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

        GetAllFeedContacts: function (FeedID, ContactNo, ActionType) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'FeedID': FeedID, 'ContactNo': ContactNo, 'ActionType': ActionType });
            $http({ method: 'POST', url: '/workplace/GetAllFeedContacts', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

        crm_insert_feed_disappearing_messages: function (FeedChannelID, ActionType, ByFeedChannelID, ExpiryDays) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'FeedChannelID': FeedChannelID,
                'ActionType': ActionType,
                'ByFeedChannelID': ByFeedChannelID, 'ExpiryDays': ExpiryDays
            });
            $http({ method: 'POST', url: '/workplace/crm_insert_feed_disappearing_messages', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_insert_feed_message_custom_notifications: function (ByFeedChannelID, ForFeedChannelID, Notification_Tone
                    , Notification_Vibrate, Notification_Light, Notification_Call_RingTone, Notification_Call_Vibrate
                    , High_Priority_Notification, ActionType, Use_Custom_Notification) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ByFeedChannelID': ByFeedChannelID,
                'ForFeedChannelID': ForFeedChannelID,
                'Notification_Tone': Notification_Tone, 'Notification_Vibrate': Notification_Vibrate,
                'Notification_Light': Notification_Light,
                'Notification_Call_RingTone': Notification_Call_RingTone,
                'Notification_Call_Vibrate': Notification_Call_Vibrate,
                'High_Priority_Notification': High_Priority_Notification,
                'ActionType': ActionType,
                'Use_Custom_Notification': Use_Custom_Notification
            });
            $http({ method: 'POST', url: '/workplace/crm_insert_feed_message_custom_notifications', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_get_Feed_Stories: function (SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'SelfStories': SelfStories, 'PageNo': PageNo, 'SearchID': SearchID,
                'IgnoreHoursToKeepLive': IgnoreHoursToKeepLive, 'FeedChannelID': FeedChannelID, 'PageSize': PageSize,
                'ListingID': ListingID, 'ActivityID': ActivityID
            });
            $http({ method: 'POST', url: '/workplace/crm_get_Feed_Stories_new', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_Insert_Update_ListCampaignMessages: function (ActionType, EntityFeedChannelID, ListCampaignID,
             LoginFeedChannelID, LanguageID, Message, MessagesFeedID, URLMessage,
             URLToOpen, CallBackNumber, MediaIDs, ListMemberRecNo, ReplyButtonText, CallBackMessage,
             TemplateID, TemplateStatusID, HeaderText, FooterText, TemplateName,
              ProjectID, MessagePurposeID, AppAccountID, AppListingID, ViewLocationText, vlLat, vlLng,
             ShareLocationText, slLat, slLng, CreateCalEventText, ActivityID, EventTitle, EventDescription,
             EventStartDateTime, EventEndDateTime, ProjectMessageTemplatesOnly, MessageTemplateID, MediaType,
             ActivityChannelID, FormName, OptionsText, OptionsTextList, EmbeddedFormUrl, RequestLocationText) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'EntityFeedChannelID': EntityFeedChannelID, 'ListCampaignID': ListCampaignID,
                'LoginFeedChannelID': LoginFeedChannelID, 'LanguageID': LanguageID, 'Message': Message,
                'MessagesFeedID': MessagesFeedID, 'URLMessage': URLMessage,
                'URLToOpen': URLToOpen, 'CallBackNumber': CallBackNumber, 'MediaIDs': MediaIDs, 'ListMemberRecNo': ListMemberRecNo,
                'ReplyButtonText': ReplyButtonText, 'CallBackMessage': CallBackMessage,
                'TemplateID': TemplateID, 'TemplateStatusID': TemplateStatusID, 'HeaderText': HeaderText, 'FooterText': FooterText, 'TemplateName': TemplateName,
                'ProjectID': ProjectID, 'MessagePurposeID': MessagePurposeID, 'AppAccountID': AppAccountID, 'AppListingID': AppListingID,
                'ViewLocationText': ViewLocationText, 'vlLat': vlLat, 'vlLng': vlLng,
                'ShareLocationText': ShareLocationText, 'slLat': slLat, 'slLng': slLng, 'CreateCalEventText': CreateCalEventText,
                'ActivityID': ActivityID, 'EventTitle': EventTitle, 'EventDescription': EventDescription,
                'EventStartDateTime': EventStartDateTime, 'EventEndDateTime': EventEndDateTime,
                'ProjectMessageTemplatesOnly': ProjectMessageTemplatesOnly, 'MessageTemplateID': MessageTemplateID, 'MediaType': MediaType,
                'ActivityChannelID': ActivityChannelID, 'FormName': FormName, 'ListHeader': OptionsText, 'OptionsTextList': OptionsTextList,
                'EmbeddedFormUrl': EmbeddedFormUrl, 'RequestLocationText': RequestLocationText
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_Insert_Update_ListCampaignMessages', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Get_Form_Responses: function (ActionType, EntityFeedChannelID, MessageTemplateID, PageFeedChannelID, LoginFeedChannelID, ResponseText) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'EntityFeedChannelID': EntityFeedChannelID, 'MessageTemplateID': MessageTemplateID,
                'PageFeedChannelID': PageFeedChannelID, 'LoginFeedChannelID': LoginFeedChannelID, 'ResponseText': ResponseText
            });
            $http({ method: 'POST', url: '/workplace/Get_Form_Responses', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        GetAllFriendsList: function (LoginFeedChannelID, SearchString, PageID, PageSize) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'LoginFeedChannelID': LoginFeedChannelID, 'SearchString': SearchString, 'PageID': PageID,
                'PageSize': PageSize
            });
            $http({ method: 'POST', url: '/workplace/GetAllFriendsList', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        }
    }
})