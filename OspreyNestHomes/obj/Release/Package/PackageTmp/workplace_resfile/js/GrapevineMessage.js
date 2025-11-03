var GroupDetailsCnt = 0;
var MuteNotificationCnt = 0;
var chat_pubnub = "";
var chat_input = "";
var chat_box = "";
var chat_globalChannel = "";
var chat_ftpChannel = "";
var chat_onlinechatclass = "border4pxinherit text-lighten-2 z-depth-1 green-text";
 
app.controller("ChatMessageController", function ($scope, $http, $timeout, $filter, $compile, ChatMessageFactory) {
    $scope.chatmsgThemefn = function (hex, alpha) {
        hex = (hex == undefined) ? '#8e69e7' : hex;
         $scope.chatmsgTheme = { AlphaColor: ConvertHexToRgbA(hex, 0.5), solidColor:hex};
    } 
   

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
   
$scope.LogUserDetail.ContactID = response.ContactID;
$scope.LogUserDetail.EntityFeedChannelID = response.EntityFeedChannelID;
$scope.LogUserDetail.LoginFeedChannelID = response.LoginFeedChannelID;
$scope.LogUserDetail._ListLoginInfo = response._ListLoginInfo;
if (response.EntityTypeID == "2") {
$scope.LogUserDetail.AgencyID = response.EntityID;
}
else if (response.EntityTypeID == "1") {
$scope.LogUserDetail.DeveloperID = response.EntityID;
}
var LoginFeedChannelID = response.LoginFeedChannelID;
var obj = {
    "App_Name": "Grapevine", "Key_Set_Name": "Grapevine", "Publish_Key": "Pub-1",
    "Subscribe_Key": "Sub-1", "Secret_Key": "Secret-1", "UUID": LoginFeedChannelID
};
chat_pubnub.connect(obj);
}
})
}

function getOnlineStatus(Channel, FeedChannelID) {
var UserOnlineOnChat = 0;
chat_pubnub.hereNow({
channels: [chat_globalChannel, Channel],
includeUUIDs: true,
includeState: true
},
(status, response) => {
    var abc = JSON.stringify(response);
var result = response.channels[chat_globalChannel];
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
    $(".typingstatus").show();
    $(".typingstatus").removeClass("d-none");
$(".typingstatus").html("Online");
$(".MessageBoxUserProfilePic").addClass(chat_onlinechatclass);
$(".MessageBoxUserProfilePic").removeClass("border1pxfff");
}
else {
    $(".typingstatus").hide();
    $(".typingstatus").addClass("d-none");
$(".typingstatus").html("");
$(".MessageBoxUserProfilePic").removeClass(chat_onlinechatclass);
$(".MessageBoxUserProfilePic").addClass("border1pxfff");
}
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

chat_box = document.getElementById("box"), chat_input = document.getElementById("TextMessage"), channel = 'grapevine';




typingIndicator = document.getElementById("typing-indicator"),
typingUserId = document.getElementById("typing-user-id");
chatMessageChannel = 'chat-signals-example',
timeoutCache = 0,
isTyping = false,
isTypingChannel = 'is-typing';

let hideTypingIndicator = () => {
isTyping = false;
$(".typingstatus").hide();
$(".typingstatus").addClass("d-none");
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;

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
//getOnlineStatus(pubnubchannel, FeedChannelID);
}

};

// Subscribe to a channel.
chat_pubnub.addListener({
    connected: function () {
        console.log("connected from message js");
        chat_ftpChannel = "ftp." + $scope.LogUserDetail.LoginFeedChannelID;
        SpinChannel = "SPIN-" + $scope.LogUserDetail.LoginFeedChannelID;
        chat_pubnub.subscribe({
            channels: [chat_globalChannel, chat_ftpChannel],
            withPresence: true
        });
    },
    message: function (m) {
        console.log(m.message)
        var location_msg = m.message.split("~");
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
            window.location.href = "intent://InComingMessageNotification#Intent;scheme=http;";
        }
        return false;
    }
        var isForMe = false;

        if (SpinChannel == m.channel) {

            var message = m.message;
            var FeedID = message.FeedID;
            var OutPutVideopath = message.outputfilepath;
            OutPutVideopath = OutPutVideopath.split("\\");
            OutPutVideopath = OutPutVideopath.join("/");
            var files_duration = message.durationofvideo;
            var Message = message.Message;
            var ObjectID = message.ObjectID;
            var FileSize = message.FileSize;
            var Reference = message.AudioReference;

            return false;
        }

        var currentTime = GetTime();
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
        if (following && (m.publisher == User_FeedChannelID || IsBlocked == 0)) {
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
                        var ContactID = $("#SendMessage").attr("sendToFeedChannelGroupID");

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
                                
                                //group_user_detail = ' <div class="d-flex alignv f14px mb8px">' +
                                //'<span class="red-text fg1">' + UserDetail.full_name.trim() + '</span>' +
                                //'<a href="tel:' + UserDetail.mobile.trim() + '" target="noaction" class="c_light_black mr8px">~ <span>' + UserDetail.mobile.trim() + '</span></a>' +
                                //' </div>';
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

                                    //var msg = '<div class="comp_msg" id="msgref_' + FeedID + '" feedbycontactid="' + UserDetail.FeedChannelParticipantGroupID + '"><div class="mymsg right-align">' +
                                    //    '<div class="sender msg emojibox" reactfrom="Messages" feedobjecttype="Text" commentid="0" feedid="' + FeedID + '" myfeeds="1" reaction="no_reaction">' +
                                    //    group_user_detail +
                                    //        '<div feedid="' + FeedID + '"><div class=" padding5px10px">' +
                                    //    '<span class=" seemore_container" feedbycontact_name="' + UserDetail.full_name.trim() + '" feedbyfeedchannelid="' + User_FeedChannelID + '" feedid="' + FeedID + '">' +
                                    //        '<span class="seemore_text chat_mymsg" feedid="' + FeedID + '" seemore_dotpoint="12" seemore_maxheight="201.797" style="-webkit-line-clamp: 12; max-height: 201.797px;">' + msg + '</span>' +
                                    //        '<span class="bold4 blue-text f13px paddinglr5px brds5px waves-effect ml5pxminus seemore_btn " toggle-text="See Less">See More</span>' +
                                    //    '</span>'+
                                    //        '</div>'+
                                    //    '</div>'+
                                    //'</div><div class="right-align"><div class="d-flex just_fend"><div class="msg_status" feedid="' + FeedID + '">' +
                                    //    '<span starmsg="0" class="fa fa-star d-none-im"></span>'+
                                    //        '<span>' + currentTime + '</span>' +
                                    //'</div>'+
                                    //    ' <span msgstatus="delivered"></span>' +
                                    //    '</div></div></div></div>';
                                    $("#AllMessages").append(msg);
                                    scrollToElement($('#teammessages .mymsg '));
                                    
                                    //$("#AllMessages").append('<div class="comp_msg" id="msgref_' + FeedID + '"><div class="mymsg right-align">' +
                                    //'<div class="sender msg emojibox" reactfrom="Messages" CommentID="0" FeedID="' + FeedID + '" reaction="no_reaction"> ' +
                                    //group_user_detail +
                                    //'<div class="" feedid="' + FeedID + '">' +
                                    //'<div class="chat_mymsg" feedbycontact_name="' + UserDetail.full_name.trim() + '" feedbyfeedchannelid="' + User_FeedChannelID + '" feedid=' + FeedID + '>' +
                                    //msg
                                    //+ '</div>' +
                                    //'<div class="msg_status" feedid="' + FeedID + '">' +
                                    //'<span starmsg="0" class="fa fa-star d-none-im"></span>' +
                                    //'<span>' + currentTime + ' </span>' +
                                    //'<span msgstatus="delivered"></span>' +
                                    //'</div>' +
                                    //'</div>' +
                                    //'</div></div></div>');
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

                                //var msg = '<div class="comp_msg" id="msgref_' + FeedID + '" feedbycontactid="' + UserDetail.FeedChannelParticipantGroupID + '">' +
                                //    '<div class="mymsg left-align"><div class="receiver msg emojibox" reactfrom="Messages" feedobjecttype="Text" commentid="0" feedid="' + FeedID + '" myfeeds="0" reaction="no_reaction">' +
                                //    group_user_detail +
                                //    '<div feedid="' + FeedID + '">' +
                                //'<div class=" padding5px10px">' +
                                //'    <span class=" seemore_container" feedbycontact_name="' + UserDetail.full_name + '" feedbyfeedchannelid="' + UserDetail.FeedChannelID + '" feedid="' + FeedID + '">' +
                                //        '<span class="seemore_text chat_mymsg" feedid="' + FeedID + '" seemore_dotpoint="12" seemore_maxheight="201.797" style="-webkit-line-clamp: 12; max-height: 201.797px;">' + msg + '</span>' +
                                //'<span class="bold4 blue-text f13px paddinglr5px brds5px waves-effect ml5pxminus seemore_btn " toggle-text="See Less">See More</span>' +
                                //        '</span>' +
                                // '</div>   ' +
                                //'</div>' +
                                //'</div><div class="left-align"><div class="d-flex"><div class="msg_status" feedid="' + FeedID + '">' +
                                //'<span starmsg="0" class="fa fa-star d-none-im"></span>' +
                                //'<span>' + currentTime + '</span>' +
                                //'</div>' +
                                //'</div></div></div></div>';
                                $("#AllMessages").append(msg);
                                scrollToElement($('#teammessages .mymsg '))
                                //$("#AllMessages").append('<div class="comp_msg" id="msgref_' + FeedID + '"><div class="mymsg left-align">'+
                                //    '<div class="receiver msg emojibox" reactfrom="Messages" CommentID="0" FeedID="' + FeedID + '" reaction="no_reaction"> ' +
                                //group_user_detail +
                                //'<div class="" feedid="' + FeedID + '">' +
                                //'<div class="chat_mymsg" feedbycontact_name="' + UserDetail.full_name + '" feedbyfeedchannelid="' + UserDetail.FeedChannelID + '" feedid=' + FeedID + '>' +
                                //msg
                                //+ '</div>' +
                                //'<div class="msg_status" feedid=' + FeedID + '>' +
                                //'<span starmsg="0" class="fa fa-star d-none-im"></span>' +
                                //'<span>' + currentTime + ' </span>' +
                                //'<span msgstatus="delivered"></span>' +
                                //'</div>' +
                                //'</div>' +
                                //'</div></div></div>');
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
        BindJsForHold();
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
            var message = s.message.split(".");
            if ((message[1] == "VCR" || message[1] == "ACR") && message[2] == chat_pubnub.UUID) {

                $("iframe[name=gravine_browser]").html("")
                $("iframe[name=gravine_browser]").removeAttr("src");
                $("body").css("overflow", "scroll");
                M.toast({ html: "Call Rejected" }, 1000);
                $('#gravine_browser').modal("close");
                window.location.href = "intent://EndCall#Intent;scheme=http;";
            }
            else if ((message[1] == "VCS" || message[1] == "ACS") && message[2] == chat_pubnub.UUID) {
                window.location.href = "intent://CheckPermission#Intent;scheme=http;";

                var StartDate = today.toShortFormat();

                var FormatAmPm = formatAMPM(new Date());
                StartDate = StartDate + " " + FormatAmPm;

                $('#gravine_browser').modal("open");
                var Signal = "";
                if (message[1] == "VCS") {
                    Signal = "!101.VCS." + message[2] + "." + message[3];
                }
                else if (message[1] == "ACS") {
                    Signal = "!201.ACS." + message[2] + "." + message[3];
                }
                $("iframe[name=gravine_browser]").attr("src", "/Grapevine/VideoCall.html?MyFeedChannelID=" + pubnub.UUID + "&UserFeedChannelID=" + s.publisher + "&MyRole=Publisher&Signal=" + Signal + "&FeedID=" + message[4] + "&StartDate=" + StartDate + "&media_server=" + message[3]);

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
                window.location.href = "intent://InComingCall#Intent;scheme=http;";


            }

            else if (message[0] == "#600" && ChatMessageChannel == "") {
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
                                $("#AllMessages").append('<div class="comp_msg" id="msgref_' + FeedID + '"><div class="mymsg right-align"><div class="sender msg"> ' +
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
                                '</div></div></div>');
                            }

                        }
                    }
                    $("#chat_notification").modal("open");
                    $("body").css("overflow", "scroll");
                    window.location.href = "intent://InComingMessageNotification#Intent;scheme=http;";
                   
                }


            }
            

        }

        else if (s.channel != chat_globalChannel && s.channel != chat_ftpChannel && s.channel != SpinChannel) {
            clearTimeout(timeoutCache);
            var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
            if (s.publisher == FeedChannelID) {

                $(".typingstatus").show();
                $(".typingstatus").removeClass("d-none");
                $(".typingstatus").html("is typing...");
            }
            timeoutCache = setTimeout(hideTypingIndicator, 5000) // 10 seconds
            if (s.message === '0') {
                hideTypingIndicator();
            }
        }

    },
    presence: function (m) {
        var result = m;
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
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
var isBlocked = $("#SendMessage").attr("isBlocked");
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
const inputHasText = chat_input.value.length > 0;
    //if ((inputHasText && !isTyping) || (!inputHasText && isTyping)) {
if (inputHasText) {
    isTyping = !isTyping;
    if (isBlocked == "0") {
        chat_pubnub.signal({
            channel: pubnubchannel,
            message: inputHasText ? '1' : '0'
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
function ShowOnlineUser() {
    chat_pubnub.hereNow({channels: [globalChannel],
includeUUIDs: true,
includeState: true
}).then((response) => {
    if (response) {
        
            var result = response.channels[globalChannel].occupants;
            $.each(result, function (i) {
            $(".gotofeedsgroup[FeedChannelID='" + result[i].uuid + "']").next().find(".userchatprofile").addClass(onlinechatclass);
            })
        }
    })
//chat_pubnub.hereNow({
//channels: [globalChannel],
//includeUUIDs: true,
//includeState: true
//},
//(status, response) => {
//var result = response.channels[globalChannel].occupants;
//$.each(result, function (i) {
//$(".gotofeedsgroup[FeedChannelID='" + result[i].uuid + "']").next().find(".userchatprofile").addClass(onlinechatclass);
//})

//});
}
$(document).on("click", ".RemovNotificationItem", function () {
var ChannelName = $(this).attr("ChannelName");
chat_pubnub.unsubscribe({
channel: ChannelName
});
$(this).parent().remove();
var valid = $("#chat_notification").find(".RemovNotificationItem").length > 0;
if (!valid) {
$("#chat_notification").modal("close");
}
});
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
ChatMessageChannel = pubnubchannel;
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
SendMessage(pubnubchannel, TextMessage, FeedID);

var Profile_Pic = $("#user_image").val();
var full_name = $("#user_name").val();

$(".ReplyInput[FeedID='" + msgFeedID + "']").val("");
})
setTimeout(function () {
    initializepubnub();
    LoginUserDetails();
    }, 3000);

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
    })
}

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

var FeedChannelGroupID = $("#SendMessage").attr("sendToFeedChannelGroupID");
if ($(".Forwardtofriends.select_img_link").length > 0) {
$(".Forwardtofriends.select_img_link").each(function () {
FeedChannelID = $(this).attr("FeedChannelID");
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
if (ShareType=="" && FeedID != undefined && FeedID != null && FeedID != "") {

Insert_Crm_Feed_Share(FeedID, FeedChannelID, "", "4", "");
SendMessage(pubnubchannel, "Forward", FeedID);


var FeedChannelLogo = $(this).attr("FeedChannelLogo");
var FeedChannelGroupID = $(this).attr("contactid");

var FeedChannelTitle = $(this).attr("full_name");
$http.get("/workplace/GetUserInfo?ContactID=" + FeedChannelGroupID).then(function mySuccess(response) {
$scope.GetUserDetails = response.data;
});
crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);
GetChatBackground(User_FeedChannelID);
GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
$(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
$(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
$(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
$(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
$(".MessageBoxUserProfileName").html(FeedChannelTitle);
$("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
$(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
$(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
$("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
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
$(".PostFloat_Participant[btnType!='plus_btn']").hide();
chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID + "#Intent;scheme=https";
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

crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "", "0", "0", FeedIDToInsert,"1","0");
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
function GetAllFeedLabels(LabelGroupID, FeedChannelID, FeedTypeiD, LoginFeedChannelID) {
$http.get("/workplace/GetAllFeedLabels?LabelGroupID=" + LabelGroupID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&FeedTypeiD=" + FeedTypeiD).then(function mySuccess(response) {
$scope.AllFeedLabel = response.data;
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
$(document).on("change", "#SendFileToUser", function () {
var TextMessage = $("#TextMessage").val();
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");

var CustomListID = $("#SendMessage").attr("sendToCustomListID");
var FeedChannelGroupID = $("#SendMessage").attr("sendToFeedChannelGroupID");
var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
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
var fileUpload = $("#SendFileToUser").get(0);
var files = fileUpload.files;
var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
if (files.length > 0) {
var FeedID = get_sequence_FeedID(1);
crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", "0", CustomListID, FeedID, "1");
var url = uploadfiles(FeedID, FeedChannelID, "File", pubnubchannel);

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


$("#TextMessage").val("");
}

});
$(document).on("click", ".VideoCallTouser", function (e) {
var user_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
window.location.href = "intent://CheckPermission#Intent;scheme=http;";
$(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
$("#videocallwith_option").modal("open");
e.stopImmediatePropagation();
});
$(document).on("click", ".AudioCallToUser", function (e) {
var user_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
window.location.href = "intent://CheckPermission#Intent;scheme=http;";
$(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
$("#audiocallwith_option").modal("open");
e.stopImmediatePropagation();
});
$(document).on("click", ".AudioCallTouserChat", function (e) {
    var user_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var FeedChannelID = $(this).attr("FeedChannelID");
    $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
    window.location.href = "intent://CheckPermission#Intent;scheme=http;";
    e.stopImmediatePropagation();
});
$(document).on("click", ".VideoCallTouserChat", function (e) {
    var user_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    var FeedChannelID = $(this).attr("FeedChannelID");

    $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
    window.location.href = "intent://CheckPermission#Intent;scheme=http;";
    e.stopImmediatePropagation();
});
$(document).on("click", ".StartVideoCall", function (e) {
var user_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var FeedChannelID = $(this).attr("FeedChannelID");
var ApplicationFeedEventType_ID = "1";
var Target_ID = "1";
var BOTID = "0";
var FeedByContactid = "";
var FeedID = get_sequence_FeedID(1);
crm_Insert_Feed_Post(FeedChannelID, "0", "Video Call(Incoming)", "1", "2", "4", ApplicationFeedEventType_ID, Target_ID, BOTID, $("#customer_applicant").val(), "", "MeesageFeed", "", "", "1", "Text", "0", "0", "0", FeedID, "1");
crm_insert_feed_call_Messages("102", user_FeedChannelID, FeedChannelID);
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
VideoCalluser(user_FeedChannelID, FeedChannelID, FeedID, Signal, StartDate, "Admin", media_server);
//window.location.href = "intent://CallingToUser#Intent;scheme=http;";
e.stopImmediatePropagation();
});
$(document).on("click", ".StartAudioCall", function (e) {
var user_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var FeedChannelID = $(this).attr("FeedChannelID");
var ApplicationFeedEventType_ID = "1";
var Target_ID = "1";
var BOTID = "0";
var FeedByContactid = "";
var FeedID = get_sequence_FeedID(1);
crm_Insert_Feed_Post(FeedChannelID, "0", "Audio Call(Incoming)", "1", "2", "4", ApplicationFeedEventType_ID, Target_ID, BOTID, $("#customer_applicant").val(), "", "MeesageFeed", "", "", "1", "Text", "0", "0", "0", FeedID, "1");
crm_insert_feed_call_Messages("202", user_FeedChannelID, FeedChannelID);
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
VideoCalluser(user_FeedChannelID, FeedChannelID, FeedID, Signal, StartDate, "Admin", media_server);
//window.location.href = "intent://CallingToUser#Intent;scheme=http;";
e.stopImmediatePropagation();
});
function crm_insert_feed_call_Messages(ProtocolID, DiallerFeedChannelID, ReceiverFeedChannelID) {
    var FeedID = "0";
    $.ajax({
        type: "GET",
        url: "/workplace/crm_insert_feed_call_Messages",
        data: { ProtocolID: ProtocolID, DiallerFeedChannelID: DiallerFeedChannelID, ReceiverFeedChannelID: ReceiverFeedChannelID },
        async: false,
        success: function (response) {
            FeedID = response.split("-");
            FeedID = FeedID[0];
        }
    });
    return FeedID;
}
function VideoCalluser(user_FeedChannelID, FeedChannelID, FeedID, Signal, StartDate, MyRole,media_server) {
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
var Description = $("#LiveSessionDescription").val();
$("iframe[name=gravine_browser]").attr("src", "/Grapevine/VideoCall.html?MyFeedChannelID=" + user_FeedChannelID + "&UserFeedChannelID=" + FeedChannelID + "&MyRole=" + MyRole + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate + "&LiveSessionDescription=" + Description + "&media_server=" + media_server);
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
$(CloseByNotify).click(function () {
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").html("")
$("iframe[name=gravine_browser]").removeAttr("src");
$("body").css("overflow", "scroll");
window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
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

var Message = $("#user_name").val();


if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1) {
if (Signal.indexOf("!101.VCS") != -1) {
Message = "Incoming video call from " + Message;
}
else {
Message = "Incoming audio call from " + Message;
}
SendMessageNotification(user_FeedChannelID, FeedChannelID, Message, Signal.replace("!", "#"), FeedID, "0");
}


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


 $(document).on("change", "#SendImagesToUser", function () {
var name = [];
var path = [];
$(".BigImageShow").html("");
$(".sliderimgshow").html("");
var id = $(this).attr("id");

$("#SendImages").attr("UploadTo", "Chat");

for (var i = 0; i < $(this).get(0).files.length; ++i) {
name.push($(this).get(0).files[i].name);
path.push(URL.createObjectURL(event.target.files[i]));
draimgbig(URL.createObjectURL(event.target.files[i]));
if (i == 0) {
$(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
}
$(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");

$(".showon_galleryimgscreen > img:first-child").addClass("active");
}
$("#gallerysendpick").modal("open");

 });

 function UploadFileThroughPastingFile(file,fileType) {
     var TextMessage = $("#TextMessage").val();
     var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
     var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
     var CustomListID = $("#SendMessage").attr("sendToCustomListID");
     var FeedChannelGroupID = $("#SendMessage").attr("sendToFeedChannelGroupID");
     var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");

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

     crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", "0", CustomListID, FeedID, "1");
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
             var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
             var isBlocked = $("#SendMessage").attr("isBlocked");
             

             if (CustomFriendListID != undefined) {
                 FeedChannelID = "0";

             }
             else {

                 SendMessage(pubnubchannel, fileType, FeedID);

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


    

     $("#TextMessage").val("");
 }

$(document).on("change", "#SendAudioToUser", function () {
var TextMessage = $("#TextMessage").val();
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
var CustomListID = $("#SendMessage").attr("sendToCustomListID");
var FeedChannelGroupID = $("#SendMessage").attr("sendToFeedChannelGroupID");
var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");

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

crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", "0", CustomListID, FeedID, "1");
var url = uploadfiles(FeedID, FeedChannelID, "Audio", pubnubchannel);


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
});
$(document).on("click", "#SendImages[UploadTo='Chat']", function (e) {
    pasteItemCount = 0;
    //return false;
var TextMessage = $("#ImageText").html().trim();
TextMessage = TextMessage.replace("<p><br></p>", "");
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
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
var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
var isPosted = "1";
var IsMessageFeed = "1";


crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", IsMessageFeed, "File", "0", "0", CustomListID, FeedID, isPosted, "0");
 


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
$(document).on("click", ".chatimgcamera", function () {
var TextMessage = "";
if ($(this).hasClass("cameraMode_video")) {
return;
}
var UploadTo = $(this).attr("UploadTo");


var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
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
 
crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", "0", CustomListID, FeedID, isPosted);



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
function video_from_recording(File, fname) {

var formdata = new FormData();
formdata.append(fname, File);
return formdata;
}

function Get_RandomNumber() {
return Math.floor(100000 + Math.random() * 900000);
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
var ImageFileLength = response[i].ImageFileLength;
var FeedObjectTypeID = response[i].FeedObjectTypeID;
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
$scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
}
});
}
$(document).on("click", ".CopyMsg", function (e) {
var copyText = $(".msgselectshadow").parent().find(".chat_mymsg")[0];
copyTextToClipboard(copyText.textContent.trim())
e.stopImmediatePropagation();
});

$(document).on("click", ".GroupInviteLink", function () {
    var copyText = $(this).attr("codedurl");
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
        crm_insert_feed_Short_url("Delete", copyText, "");
        var Link = crm_insert_feed_Short_url("Insert", url, "");
        $(".CodedUrlLink").attr("href", "intent://ShareToAnother&" + Link + "#Intent;scheme=https;");
     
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
for (var i = 0; i < $(this).get(0).files.length; ++i) {
name.push($(this).get(0).files[i].name);
path.push(URL.createObjectURL(event.target.files[i]));
if (i == 0) {
$(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
}
$(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");

$(".showon_galleryimgscreen > img:first-child").addClass("active");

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
                fileUpload = $("#UploadImageToStory").get(0);
            }

            files = fileUpload.files;
            if (files.length != $(".galleryimgscreen").length) {
                var fname = "";
                //var dataURL = $(".galleryimgscreen.active").attr("src");
                var dataURL = "";
                $(".galleryimgscreen").each(function () {
                    dataURL = $(this).attr("src");
                    if (dataURL.indexOf("data:image/png") != -1) {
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

            fileUpload = $("#SendAudioToUser").get(0);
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
                var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
                var isBlocked = $("#SendMessage").attr("isBlocked");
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

                    SendMessage(pubnubchannel, msgtype, FeedID);

                }
                $scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
                $("#gallerysendpick").modal("close");

            }
        });
    }
    return url;

}
$(document).on("change", "#SendRecordAudioToUser", function () {
var TextMessage = "";
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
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
var FeedObjectTypeID = "13";
var FeedObjectFilePath = "";
var FeedByID = "1";

var ApplicationFeedEventType_ID = "1";
var Target_ID = "1";
var BOTID = "0";
var FeedByContactid = "";
var Type = "MeesageFeed";
var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
if (ParticipantTypeID != "1") {
pubnubchannel = FeedChannelID;
}
var FeedID = get_sequence_FeedID(1);
var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", "0", CustomListID, FeedID, "1");
var url = uploadfiles(FeedID, FeedChannelID, "Record Audio", pubnubchannel);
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

$("#TextMessage").val("");
});

$(document).on("change", "#SendCameraToUser", function () {
var name = [];
var path = [];
$(".BigImageShow").html("");
$(".sliderimgshow").html("");
for (var i = 0; i < $(this).get(0).files.length; ++i) {
name.push($(this).get(0).files[i].name);
path.push(URL.createObjectURL(event.target.files[i]));
if (i == 0) {
$(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
}
$(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");

$(".showon_galleryimgscreen > img:first-child").addClass("active");

}
$("#gallerysendpick").modal("open");
});
$(document).on("change", "#SendImagesFromCamera", function () {
var name = [];
var path = [];
$(".BigImageShow").html("");
$(".sliderimgshow").html("");
for (var i = 0; i < $(this).get(0).files.length; ++i) {
name.push($(this).get(0).files[i].name);
path.push(URL.createObjectURL(event.target.files[i]));
if (i == 0) {
$(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
}
$(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");

$(".showon_galleryimgscreen > img:first-child").addClass("active");
}
$("#gallerysendpick").modal("open");
});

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
var File = new Blob([arr], { type: 'image/png' });
return File;
}
$(document).on("click", "#SendMessage", function (e) {
$("#SendMessage").addClass("disabled");

PostFeed("SendMessage");

e.stopImmediatePropagation();
});
$(document).on("click", "#SendUserLocation", function (e) {
    var btnType = $(this).attr("btnType");
  
        PostFeed(btnType);
    
e.stopImmediatePropagation();
});
$(document).on("click", "#SendUserLiveLocation", function (e) {
    var btnType = $(this).attr("btnType");

        $("#Sharelivelocation").modal("close");
        $("#Sharedlivelocation").modal("close");
        var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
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
    //window.location.href = "intent://GetCurrentLocation&FeedID=0#Intent;scheme=http;";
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
        var DistancInKM = "50", SearchString = "";
        GetNearByPlaces(Latitude, Longitude, DistancInKM, SearchString, "1", "20")
    })
$(document).on("click", ".SelectCommentGif[from='Message']", function () {
var GifLink = $(this).attr("Link");
var FeedID = $("#TextMessage").parent().find(".s_r_msgbox").attr("FeedID");
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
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
FeedID = get_sequence_FeedID();

crm_Insert_Feed_Post(FeedChannelID, "0", "", "31", FeedByID, FeedVisibilityID,
ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID,"1","0");
crm_insert_feed_comment_objects(FeedID, GifLink, "", "0.0", "2", "0.0", "0", "5", "2", "10", "Message");

if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {

SendMessage(pubnubchannel, "images", FeedID);


}
$("#gifstore").modal("close");
});
$(document).on("click", ".setNearByPlace", function (e) {
var Place = $(this).attr("Address");
var LocalityID = GetLocalityID(Place);
var Latitude = $(this).attr("Latitude");
var Longitude = $(this).attr("Longitude");
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
if (FeedChannelID != undefined) {
    PostFeed("Location", Place, LocalityID, Latitude, Longitude);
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
data: { Latitude: Latitude, Longitude: Longitude, Place: "", FeedID: "", LocalityID: "", CheckInFlag: "1", PlaceName: "" },
async: false,
success: function (response) {
PlaceID = response;
}
});
return PlaceID;
}
function PostFeed(SendType, userPlace, userLocalityID, userLatitude, userLongitude) {
var TextMessage = $("#TextMessage").val();

var FeedID = $("#TextMessage").parent().find(".s_r_msgbox").attr("FeedID");
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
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
else if (SendType == "CurrentLocation" || SendType == "LiveLocation") {
    if (SendType == "LiveLocation") {
        TextMessage = $("#LiveLocationComment").val();
    }
    if (!FeedID) {
        FeedID = get_sequence_FeedID(1);
    }
    
    crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1");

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
    if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {
        var msg_type = "Location";
        if (SendType == "LiveLocation") {
            msg_type = SendType;
        }
        SendMessage(pubnubchannel, msg_type, FeedID);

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
var Loc_FeedObjectTypeID = "4";
Insert_FeedLocation(FeedID, userPlace, userLatitude, userLongitude, userLocalityID, PlaceID, "1", "","0",Loc_FeedObjectTypeID);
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
function SendMessage(pubnubchannel, url, FeedID) {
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
chat_pubnub.signal({
channel: chat_globalChannel,
message: "#600." + FeedID + "~" + value + "." + pubnubchannel.replace(".", "!")
});
}
function Insert_Crm_Feed_Share(FeedID, FeedChannelID, ShareText, VisibilityID, VisibilitySpecificFriendList) {


var VisibilityExceptFriendList = "";
var CustomFriendListID = "";


$.ajax({
type: "GET",
url: "/workplace/Insert_Crm_Feed_Share",
data: {
FeedID: FeedID, ShareText: ShareText, FeedChannelID: FeedChannelID,
VisibilityID: VisibilityID, VisibilityExceptFriendList: VisibilityExceptFriendList,
VisibilitySpecificFriendList: VisibilitySpecificFriendList, CustomFriendListID: CustomFriendListID, IsMessageFeed: "1"
},
async: false,
success: function (response) {
var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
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
VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID, IsPosted, LanguageID) {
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
var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
if (CustomFriendListID != undefined) {
FeedChannelID = "0";
}
if (CustomFriendListID != undefined && CustomFriendListID != "0" && CustomFriendListID != "") {
$scope.GetAllMessages("0", "0", "1", "", CustomFriendListID, "0");

}

}



}

})
resolve(FeedID);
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
    var sendtofeedchannelid = $("#SendMessage").attr("sendtofeedchannelid");
    var FeedID = get_sequence_FeedID(1);
    var pubnubchannel = "";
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
    crm_Insert_Feed_Post(sendtofeedchannelid, "0", Url, FeedObjectTypeID, FeedByID,
        FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", "", FeedID, "1");
    SendMessage(pubnubchannel, Url, FeedID);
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
    var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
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
$(document).on("click", ".MuteNotification", function (e) {
    var LoginFeedChanneLID = $scope.LogUserDetail.LoginFeedChannelID;
    var HomePageButtonID = "4";
    var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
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
})
$(document).on("click", ".gotofeedsgroup", function (e) {
    var buttonname = $(".GetAllGroups.selected").attr("buttonname");
    var type = $(this).attr("type");
    var isBlocked = $(this).attr("isBlocked");
    if (buttonname == undefined) {
        buttonname = $(this).attr("MessageType");
    }
    if (type == "Feed") {
        buttonname = "Messages";
    }
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    if (buttonname == "Messages" || type == "videocallbutton") {
        $(".pageloader").removeClass("showloader");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var btnType = $(this).attr("btnType");
        isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
        var FeedChannelLogo = "";
        var FeedChannelGroupID = "";

        var FeedChannelTitle = "";
        var participanttypeid = "";
        var FeedChannelBanner = "";
        ShowOnlineUser();
        ChatMessageFactory.GetUserDetailOverFeedChannelID(FeedChannelID).then(function mySuccess(response) {
            FeedChannelTitle = response.full_name;
            FeedChannelGroupID = response.FeedChannelParticipantGroupID;
            FeedChannelLogo = response.Profile_Pic;
            participanttypeid = response.ParticipantTypeID;
            FeedChannelBanner = response.Cover_Photo;
            if (btnType == "JoinGroup") {
                var LoginContactID = $("#customer_applicant").val();
                if (participanttypeid == "9") {
                    Insert_WorkteamMembers(FeedChannelGroupID, LoginContactID, FeedChannelID);
                }
                else if (participanttypeid == "7") {
                    crm_insert_Feed_GroupMembers(FeedChannelGroupID, LoginContactID, FeedChannelID);
                }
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
                
                //$(".ShareGrapevineGroup").attr("href", "intent://ShareToAnother&https://www.grapevine.work/Grapevine/Index.html?FeedChannelID=" + FeedChannelID + "&LinkType=JoinGroup#Intent;scheme=https;")
                $scope.GetGroupMembersAdmin(FeedChannelID, "1", "20");
                setTimeout(function run() {
                    if (GroupDetailsCnt == 0) {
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
                        $(".GetCodedUrl").attr("Url", "https://www.grapevine.work/Grapevine/Index.html?FeedChannelID=" + FeedChannelID + "&LinkType=JoinGroup");
                    }
                    else {
                        setTimeout(run, 100);
                    }
                }, 100);

                GetAllChatParticipants("", "0", "1", "20");
                //SearchFriendsPartial($(this).val(), "0", "1");
                LoadForwardMessageScroll()
                //$scope.SearchAllFriendsPartial("", "0", "0", "1", "50");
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

            $scope.GetChatBackground(User_FeedChannelID);
            $scope.GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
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
            if (participanttypeid == "9" || participanttypeid == "7") {
                pubnubchannel = FeedChannelID;
            }

            ChatMessageChannel = pubnubchannel;
            pubnub_FeedChannelID = pubnubchannel;
            $(".typingstatus").addClass("d-none");
            $(".PostFloat_Participant[btnType!='plus_btn']").hide();
            chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
            var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID + "#Intent;scheme=https";
            //alert(href);
            $(".SendContactToUser").attr("href", href);
            if (!$(this).hasClass("user_info")) {
                $scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
                $("#teammessages").modal({
                    onOpenEnd: function (modal, trigger) {
                        var msg_bottom = setInterval(function () {
                            if ($("#teammessages").hasClass("msgdataloaded")) {
                                $("#teammessages").scrollTop(112000000);
                                setTimeout(dom_pxvalue, 10)
                                $("#teammessages").removeClass("msgdataloaded");
                                $("#teammessages").addClass("nowMsgreadyforloadnewmsg");
                                clearInterval(msg_bottom);
                            }
                        }, 1);
                    },
                    onCloseEnd: function (modal, trigger) {
                        setTimeout(stopSelfaudio, 10)
                    }
                });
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

            
            if (isBlocked == 0) {
                getOnlineStatus(pubnubchannel, FeedChannelID);
            }
        });
    }
});



$(document).on("click", ".StarredMessage", function (e) {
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
$(document).on("click", "#UpdateRecipients", function (e) {
var participanttypeid = $("#SendMessage").attr("participanttypeid");
var sendtofeedchannelgroupid = $("#SendMessage").attr("sendtofeedchannelgroupid");
var FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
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
var CustomListID = $("#SendMessage").attr("sendToCustomListID");

GetAllCustomListRec(CustomListID);
RecipientsMembers = [];
}

$("#RecipientsForBroadCastList").modal("close");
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
}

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
});
}
$(document).on("click", ".SetLabelFor", function (e) {
var LabelFor = $(this).attr("For");
if (LabelFor == "Group") {
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
$(".InsertLabel").attr("FeedChannelID", FeedChannelID);
$(".InsertLabel").attr("LabelFor", LabelFor);
}
else {
$(".InsertLabel").attr("LabelFor", "FeedID");
}
e.stopImmediatePropagation();
});
$(document).on("click", ".ReplyPrivately", function (e) {

var FeedID = $(".msgselectshadow").prev().attr("FeedID");
var Name = $(".msgselectshadow").prev().attr("FeedByContact_Name");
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
var x = $(".msg > .chat_mymsg[FeedID='" + FeedID + "']").text();
$(".inputaction .s_r_msgbox").text(x);
$(".inputaction .s_r_msgbox").attr("FeedID", FeedID);
$(".inputaction .s_r_msgbox").attr("ReplyPrivate", FeedID);
$(".inputaction .s_r_name").text(Name);
$(".docfile_box_pre").append('<a href="#!" class="s_r_replybox-close" remove><i class="material-icons">close</i></a>');

$(".msg > .chat_mymsg[FeedID='" + FeedID + "']").parent().parent().parent().addClass("slidepositon_msg");
if ($(".msg > .chat_mymsg[FeedID='" + FeedID + "']").parent().parent().parent().find(".right_slide_action_icon").length < 1) {
$(".msg > .chat_mymsg[FeedID='" + FeedID + "']").parent().parent().parent().prepend("<div class='right_slide_action_icon'><i class='material-iconsmlr8px-im vas'>reply</i></div>")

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

$(document).on("click", ".ExitGroup", function (e) {
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
var ContactID = $("#customer_applicant").val();
LeaveMember(FeedChannelID, ContactID);
$scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");

var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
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
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
var ContactID = $(this).attr("ContactID");
RemoveMember(ContactID, FeedChannelID, "1");
$scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}

chat_pubnub.subscribe({ channels: [pubnubchannel], withPresence: true });
e.stopImmediatePropagation();
});
$(document).on("click", ".MessageInfo", function (e) {
var FeedID = $(".msgselectshadow").prev().attr("FeedID");
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
var CustomListID = $("#SendMessage").attr("sendToCustomListID");
if (CustomListID != undefined) {
FeedChannelID = "0";

}
else {
CustomListID = "0";
}
$scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomListID, FeedID);
GetFeedStatus(FeedID);
e.stopImmediatePropagation();
})

function GetFeedStatus(FeedID) {
$http.get("/workplace/GetFeedStatus?FeedID=" + FeedID).then(function mySuccess(response) {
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
if (LabelFor == "FeedID") {
$(".msgselectshadow").each(function (i) {
var FeedID = $(this).prev().attr("FeedID");

$(".FeedLabel:checked").each(function () {
var LabelID = $(this).attr("LabelID");
var FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
crm_Insert_Star_Label_Message(FeedID, "0", "0", "1", LabelID, "", "0");
$scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
})

})
}
else {
var FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
var participanttypeid = $("#SendMessage").attr("participanttypeid");
$(".FeedLabel:checked").each(function () {
var LabelID = $(this).attr("LabelID");

crm_Insert_Star_Label_Message("0", "0", "0", "1", LabelID, "", FeedChannelID);
});
if (participanttypeid == "9" || participanttypeid == "7") {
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
if (Button != "") {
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
if ($("#SendMessage").attr("sendToFeedChannelID") != undefined) {
FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
CustomListID = "0";
}
if ($("#SendMessage").attr("sendToCustomListID") != undefined) {
CustomListID = $("#SendMessage").attr("sendToCustomListID");
FeedChannelID = "0";
}
$scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomListID, "");
}
else {

var FeedChannelID = "";
var CustomListID = "";
if ($("#SendMessage").attr("sendToFeedChannelID") != undefined) {
FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
CustomListID = "0";
}
if ($("#SendMessage").attr("sendToCustomListID") != undefined) {
CustomListID = $("#SendMessage").attr("sendToCustomListID");
FeedChannelID = "0";
}
GetAllFeedLabels("1", FeedChannelID, "1", LoginFeedChannelID);
$scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomListID, "");
}
}
})
}

function BindJsForHold() {
setTimeout(background_img, 100);
$(function () {

$(".chatmessage .msg").bind("taphold", tapholdHandler);

function tapholdHandler(event) {
$(this).removeClass("msgtouch");
$(this).find(".msgtouchshadow").remove();
var FeedObjectType = $(this).attr("FeedObjectType");
if (FeedObjectType == "Live Location") {
    return false;
}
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
$scope.crm_get_feed_getcommongroups = function (FeedChannelID1, FeedChannelID2) {
ChatMessageFactory.crm_get_feed_getcommongroups(FeedChannelID1, FeedChannelID2).then(function mySuccess(response) {
$scope.GroupsInCommon = response;
});
}
$scope.GetChatBackground = function (FeedChannelID) {
ChatMessageFactory.GetChatBackground(FeedChannelID).then(function mySuccess(response) {
$scope.WallpaperLiberary = response;
if (response.length > 0) {
if (response[0].WallpaperType == "Image") {

$("#teammessages").css("background", "url('" + response[0].ImageFilePath + "')");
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
$scope.MuteNotificationStatus = response;
}
});
 
}
$scope.GetGroupMembersAdmin = function (FeedChannelID, PageNo, PageSize) {
ChatMessageFactory.GetGroupMembersAdmin(FeedChannelID, PageNo, PageSize).then(function mySuccess(response) {
GroupDetailsCnt = 0;
$scope.GroupRecord = $.parseJSON(response.ActionResult.result);
if (parseInt(PageNo) > 1)
{
$scope.GroupAdminMembers._GroupAdminMembers = $scope.GroupAdminMembers._GroupAdminMembers.concat($scope.GroupRecord.table1);
}
else {

$scope.GroupAdminMembers = $scope.GroupRecord.table[0];


$scope.GroupAdminMembers._GroupMembers = $scope.GroupRecord.table2;
$scope.GroupAdminMembers._GroupAdminMembers = $scope.GroupRecord.table1;
}
if ($scope.GroupRecord.table1.length > 0) {
$scope.GroupAdminMembers.PageNo = PageNo;
}

});
}

$scope.GetMoreMembers = function (Page_No) {
var participanttypeid = $("#SendMessage").attr("participanttypeid");
var sendtofeedchannelid = $("#SendMessage").attr("sendtofeedchannelid");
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

$scope.GetAllMessages = function (FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, type) {
    var MediaLinksDocsObjectID = "0";
    //FeedID = 9033245;
    //type="Reply";
    ChatMessageFactory.GetAllMessages(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, MediaLinksDocsObjectID).then(function mySuccess(response) {
result = $compile(response.replace(/\*([^*]+)\*/g, "<b style='font-weight: 600;'>$1</b>"))($scope);;
if (PageNo != "1") {
if (response != "No Record") {
$("#AllMessages msgloader").remove();
$("#AllMessages").prepend(result);
 MessageFeedLocation()
 $("#teammessages").removeClass("onscrollmsgloading bottomloader");
    $(".w100_parent").parent().addClass("w100");
    staymsg();
}

}
else {
if (FeedID != "0") {
if (type == "Reply") {
$("#AllMessages").prepend(result);
    MessageFeedLocation();
   
}
else {
$("#InfoMessage").html(result);
    $(".w100_parent").parent().addClass("w100");
    scrollToElement($('#teammessages .mymsg '))
}

}
else {
$("#AllMessages").html(result);
$(".w100_parent").parent().addClass("w100");
    MessageFeedLocation();
    scrollToElement($('#teammessages .mymsg '))

}
}
if (!$("#teammessages").hasClass("msgdataloaded")) {
$("#teammessages").addClass("msgdataloaded");

        }
   

BindJsForHold();
setTimeout(function () {
seemoretext()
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

geocoder = new google.maps.Geocoder();
geocoder.geocode({ 'address': address }, function (results, status) {
if (status === 'OK') {
Latitude = parseFloat(Latitude);
Longitude = parseFloat(Longitude);

map = new google.maps.Map($(element)[0], {
center: { lat: Latitude, lng: Longitude },
zoom: 13
});
map.setOptions({ draggable: false });
var marker = new google.maps.Marker({
map: "",
position: results[0].geometry.location
});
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
}
});

}
$(document).on("click", ".OpenDeletePermission", function () {
    if ($(".msgselectshadow").length > 1) {
        $(".DeleteMessage[For='EveryOne']").addClass("hide");
    }
    else {
        var MyFeeds = $(".msgselectshadow").parent().attr("MyFeeds");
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
            var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
            var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
            if (CustomFriendListID != undefined) {
                FeedChannelID = "0";
            }
            $scope.GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
        }
    });
}

$(document).on("click", ".ForwardContactToOthers", function () {
    GetAllChatParticipants("", "0", "1", "20");
    $("#ForwardMessage").attr("ShareTo", "ForwardContact");
    OpenPopToForwardContact().then((response) => {
        if (response) {
            $.each(SelectedCohosts, function (i) {
                   var FeedChannelID = SelectedCohosts[i].FeedChannelID;                    
                   var ParticipantTypeID = SelectedCohosts[i].FeedChannelParticiapntTypeID;

               
                var FriendFeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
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
                crm_Insert_Feed_Post(FeedChannelID, "0", "", "3", "1", "4", "1", "1",
                "0", FeedByContactid, "", "", "", "", "1", "Text", "0", "0", "0", FeedID, "1");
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
    var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
    var CustomListID = $("#SendMessage").attr("sendToCustomListID");
    if (CustomListID == undefined || CustomListID == "" || CustomListID == null) {
        CustomListID = "0";
    }
    else {
        FeedChannelID = "0";
    }
    crm_delete_allFeeds(FeedChannelID, "1", CustomListID);
    e.stopImmediatePropagation();
});


$(document).on("click", ".GroupReport", function (w) {
    var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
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
            $scope.GetAllMessages()
            $scope.GetAllMessages(FeedChannelID, "0", "1", CustomListID, "0", "0");
        }
    })
}

$(document).on("click", "#ChatReport", function () {
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
var ContactID = $("#customer_applicant").val();
if ($("#ChatCheckBox").prop("checked") == true) {
RemoveMember(FeedChannelID, ContactID, "0");
crm_delete_allFeeds(FeedChannelID, "1");
$scope.GetAllMessages(FeedChannelID, "0", "1", "", "", "0");

var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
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
function GetChatBackground(FeedChannelID) {
$http.get("/workplace/crm_get_Feed_Wallpaper?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
$scope.WallpaperLiberary = response.data;
if (response.data.length > 0) {
if (response.data[0].WallpaperType == "Image") {

$("#teammessages").css("background", "url('" + response.data[0].ImageFilePath + "')");
}
else if (response.data[0].WallpaperType == "Solid") {
 //$("#teammessages").css("background", response.data[0].ColorCode);
    $scope.chatmsgThemefn(response[0].ColorCode);
}
else if (response.data[0].WallpaperType == "Transparent") {
    $scope.chatmsgThemefn();
}
else if (response.data[0].WallpaperType == "No Wallpaper") {
    $scope.chatmsgThemefn();
}
}

});
 
}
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
    $scope.crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);

    $scope.GetChatBackground(User_FeedChannelID);
    $scope.GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
    $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
    $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
    $(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
    $(".MessageBoxUserProfileName").html(FeedChannelTitle);
    $("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
    $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
    $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
    $("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelParticipantGroupID);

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

var FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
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


e.stopImmediatePropagation();
});
$(document).on("click", ".RemoveParticipant", function (e) {
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
var ContactID = $(this).attr("ContactID");
RemoveMember(ContactID, FeedChannelID, "1");
$scope.GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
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
       
        if (msgpos.top >= 0) {
            $("#teammessages").addClass("bottomloader");
        }
        if (msgpos.top >= -$(window).height()/2) {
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
var FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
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
    var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
    var CustomListID = $("#SendMessage").attr("sendToCustomListID");
    var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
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
    
    if (CustomListID) {

        pubnubchannel = CustomListID;

    }
    var TextMessage = "LiveLocationEnded";
    SendMessage(pubnubchannel, TextMessage, FeedID);
    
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
    var chk_type = $(".chkDisappear:checked").attr("chk_type");
    var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    $scope.crm_insert_feed_disappearing_messages(FeedChannelID, chk_type, User_FeedChannelID, "7");
});
$scope.GetDisapperMessageDetails = function () {
    var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
    var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
    $scope.crm_insert_feed_disappearing_messages(FeedChannelID, "Get", User_FeedChannelID, "7");
}
$scope.crm_insert_feed_disappearing_messages = function (FeedChannelID, ActionType, ByFeedChannelID, ExpiryDays) {
    ChatMessageFactory.crm_insert_feed_disappearing_messages(FeedChannelID, ActionType, ByFeedChannelID, ExpiryDays).then(function mySuccess(response) {

        var obj = $.parseJSON(response.ActionResult.result);
        if (ActionType == "Get") {
            if (obj.length > 0) {
                $(".chkDisappear[chk_type='Insert']").prop("checked", true);
            }
            else {
                $(".chkDisappear[chk_type='Delete']").prop("checked", true);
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
    var ForFeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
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
    var ForFeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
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

$.getScript("https://www.grapevine.work/workplace_resfile/js/QRCode.js")
});


app.factory('ChatMessageFactory', function ($http, $timeout, $q) {
return {
GetUserDetailOverFeedChannelID: function (FeedChannelID) {
var deferred = $q.defer();
var dataValue = JSON.stringify({ 'FeedChannelID': FeedChannelID });
$http({ method: 'POST', url: '/workplace/GetUserDetailOverFeedChannelID', data: dataValue, async: false }).success(deferred.resolve).error(deferred.reject);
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
'FeedChannelID': FeedChannelID, 'FeedChannelNotificationScopeID': FeedChannelNotificationScopeID, 'Minutes':Minutes
});
$http({ method: 'POST', url: '/workplace/crm_Update_feed_Notificaiton_settings', data: dataValue, async: false }).success(deferred.resolve).error(deferred.reject);
return deferred.promise;
},
GetGroupMembersAdmin: function (FeedChannelID,PageNo,PageSize) {
var deferred = $q.defer();
var dataValue = JSON.stringify({ 'FeedChannelID': FeedChannelID, 'PageNo': PageNo, 'PageSize': PageSize });
$http({ method: 'POST', url: '/workplace/GetGroupMembersAdmin', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
return deferred.promise;
},
GetUserInfo: function (ContactID) {
var deferred = $q.defer();
var dataValue = JSON.stringify({ 'ContactID': ContactID});
$http({ method: 'POST', url: '/workplace/GetUserInfo', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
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

GetAllMessages: function (FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, MediaLinksDocsObjectID) {
var deferred = $q.defer();
var dataValue = JSON.stringify({
'FeedChannelID': FeedChannelID, 'SearchID': SearchID, 'PageNo': PageNo,
'SearchString': SearchString, 'CustomFriendListID': CustomFriendListID, 'FeedID': FeedID, 'MediaLinksDocsObjectID': MediaLinksDocsObjectID
});
$http({ method: 'POST', url: '/workplace/GetAllMessages', data: dataValue, async: false }).success(deferred.resolve).error(deferred.reject);
return deferred.promise;
},
GetAllFeedContacts: function (FeedID, ContactNo, ActionType) {
    var deferred = $q.defer();
    var dataValue = JSON.stringify({ 'FeedID': FeedID, 'ContactNo': ContactNo, 'ActionType': ActionType });
    $http({ method: 'POST', url: '/workplace/GetAllFeedContacts', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
    return deferred.promise;
},

crm_insert_feed_disappearing_messages: function (FeedChannelID,  ActionType,  ByFeedChannelID, ExpiryDays) {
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
            , Notification_Vibrate, Notification_Light, Notification_Call_RingTone,Notification_Call_Vibrate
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
}
})