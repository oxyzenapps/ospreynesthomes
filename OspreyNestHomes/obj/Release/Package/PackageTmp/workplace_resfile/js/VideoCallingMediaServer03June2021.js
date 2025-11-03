var WebrtcConnected = "";
Date.prototype.toShortFormat = function () {

    var month_names = ["Jan", "Feb", "Mar",
                      "Apr", "May", "Jun",
                      "Jul", "Aug", "Sep",
                      "Oct", "Nov", "Dec"];

    var day = this.getDate();
    var month_index = this.getMonth();
    var year = this.getFullYear();

    return "" + day + "-" + month_names[month_index] + "-" + year;
}

function formatAMPM(date) {
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    minutes = minutes < 10 ? '0' + minutes : minutes;
    var strTime = hours + ':' + minutes + ' ' + ampm;
    return strTime;
}

var isAccepted = false;
function crm_feed_Communication_settings() {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/crm_feed_Communication_settings",
        async: false,
        success: function (response) {
            result = response;
        }
    });
    return result;
}

// Now any Date object can be declared 
var today = new Date();

var app = angular.module("VideoCall", []);
app.controller("VideoCallPage", function ($scope, $http, $timeout) {
    var refreshsuggested = 0;
    function SearchFriendsPartial(SearchString, Requested, PageID, PageSize) {
        $http.get("/workplace/SearchAllFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=0&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
           
            if (PageID == "1") {
                $scope.usersallfriends = response.data;
            }
            else {
                refreshsuggested = 0;
                $("body").removeClass("bottomloader");
                $scope.usersallfriends = $scope.usersallfriends.concat(response.data);
            }
            });
    }

    $(window).scroll(function (e) {


        if ($("#forwardmessage").hasClass("open")) {
            var windowheight = $(window).height();
            var documentheight = $(document).height();
            var scrolltop = $(window).scrollTop();

            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $("#forwardmessage").find(".Forwardtofriends").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    SearchFriendsPartial("","0", PageNo,"0");
                }

            } else {
                // $("body").removeClass("bottomloader");
            }

        }
    });
   
    $scope.GetAllAudioFeeds = function () {
        GetAllAudioJson("0", "13", "", "0", "1", "");
        $("#addMusic").modal("open");
    }
    $("#addMusic").scroll(function (e) {



        var windowheight = $("#addMusic").height();
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $("#addMusic").scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $("#addMusic").find(".AllSpinAudio").last().attr("PageNo");
            var SearchID = $("#addMusic").find(".AllSpinAudio").last().attr("SearchID");
            var FeedChannelID = "0";
            var ContactID = "";
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                GetAllSpinVideosJson(FeedChannelID, "13", ContactID, SearchID, PageNo, "");
            }

        } else {
            // $("body").removeClass("bottomloader");
        }


    });
    function GetAllAudioJson(FeedChannelID, ObjectTypeID, ContactID, SearchID, PageNo, SearchString) {

        var LoginFeedChannelID = $("#user_FeedChannelID").val();
       
        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=" + SearchID + "&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=&EntityID=&FeedChannelID=" + FeedChannelID + "&ContactID=" + ContactID + "&ActivityID=0&FeedBy=&PageNo=" + PageNo + "&FeedID=0&SearchString=" + SearchString + "&ParticipantTypeID=0&ObjectTypeID=" + ObjectTypeID + "&Isposted=1&ExcludeContactID=&DateUpto=0&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
            
                if (PageNo == "1" && SearchString == "") {
                    $scope.AllSpinAudio = response.data;
                }
                else {
                    $scope.AllSpinAudio._AllFeeds = $scope.AllSpinAudio._AllFeeds.concat(response.data._AllFeeds);
                    $scope.AllSpinAudio.PageNo = PageNo;
                }
                if (SearchString != "") {
                    $scope.AllSpinSearchedAudio = response.data;
                }
                //$(".AllSpinAudio").prev().addClass("hide-im");
            

        });
    }

    $(document).on("keyup", "#SearchFriend", function () {
        var value = $(this).val();
        if (value.trim() == "") {
            SearchFriendsPartial("", "0", "1", "20");
        }
    })
    $(document).on("click", ".SearchForwardFriends", function () {
        var SearchString = $("#SearchFriend").val();
        SearchFriendsPartial(SearchString, "0", "1", "20");
    })

    $(document).on("click", ".forwardto", function (e) {
        var signal = urlParam("Signal");
        if (signal.indexOf("VCS") != -1) {
            $(".FowardCallType").html("Video call to..");
            $("#AddUserToVideoCall").find("i").html("videocam");
        }
        else if (signal.indexOf("ACS") != -1) {
            $(".FowardCallType").html("Audio call to..");
            $("#AddUserToVideoCall").find("i").html("call");
        }
        else if (signal.indexOf("MEET") != -1) {
            $(".FowardCallType").html("Add in meeting..");
            $("#AddUserToVideoCall").find("i").html("videocam");
        }

        SearchFriendsPartial($(this).val(), "0", "1","20");
        e.stopImmediatePropagation();
    });

    $(document).on("click", ".SelectSharePostToEntities,.SelectSharePostToEntitiesFilter,.SelectShareToEntitiesFilter", function (e) {
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        var ParticipantName = $(this).attr("ParticipantName");
        var From = $(this).attr("From");
        var type = $(this).attr("type");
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
        }
        var FeedTypeID = "0";
        if (ParticipantTypeID == "0") {
            FeedTypeID = "1";
        }
        var SearchString = "";
        if (type == "filter") {
            SearchString = $(this).prev().val();
        }
        GetAllSharePostToEntities(ParticipantTypeID, ParticipantName, From, FeedTypeID, "1", SearchString);
        e.stopImmediatePropagation();
    });
    function GetAllSharePostToEntities(ParticipantTypeID, ShareToPostHeader, From, FeedTypeID, WhereOneCanPostOnly, SearchString) {
        $http.get("/workplace/GetSharePostToEntities?ParticipantTypeID=" + ParticipantTypeID + "&Type=" + From + "&FeedTypeID=" + FeedTypeID + "&WhereOneCanPostOnly=" + WhereOneCanPostOnly + "&SearchString=" + SearchString).then(function mySuccess(response) {
            if (From == "Share") {
                $scope.ShareToEntity = response.data;
                //$("#ShareToEntity").html(response);
                $(".pageloader").removeClass("showloader");
                $(".sharepost_popup").attr("IsMessageFeed", FeedTypeID);

                $("#ShareToEntity").attr("FeedTypeID", FeedTypeID);
            }
            else {
                $scope.SharePostToEntities = response.data;
                $("#TaggedShareToEntity").html("");
                $("#onfriendstimeline").modal("open");
                $(".pageloader").removeClass("showloader");
                // $("#SharePostToEntities").html(response);
                $("#ShareToPostHeader").html(ShareToPostHeader);
                $("#ShareToEntity").attr("FeedTypeID", FeedTypeID);
            }
        });

    }



    
var Reconnect = document.getElementById("Reconnect");
Reconnect.ondblclick = function () {
    $('.timer').html("Reconnecting...");
    $.each(ConnectedUsers, function (i) {
        scale_xy_btn
        pubnub.signal({
            channel: globalChannel,
            message: "#911.AC." + ConnectedUsers[i].UserUUID
        });
       
        webRtcPhone.callUser(ConnectedUsers[i].UserUUID, {
            myStream: MyVideoStream
        });
    });
}
$(document).on("click", "#OpenLiveVideoChatMessage", function () {
    var Signal = urlParam("Signal");
    if (Signal.indexOf("LCV") != -1 || Signal.indexOf("LCA") != -1 ||  Signal.indexOf("MEET") != -1) {
        $("#floatlivemessages").modal("open");
    }
    else
    {
        $("#floatmessages").modal("open");
    }
})
$(document).on("click", ".Forwardtofriends", function () {
    var Signal = urlParam("Signal");
    if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!101.ACS") != -1) {
        if ($(".Forwardtofriends.select_img_link").length > 1) {
            M.toast({ html: "You can add only one member at a time." }, 1000);
            $(this).removeClass("select_img_link");
            return false;
        }
    }
    
});
$(document).on("click", "#AddUserToVideoCall", function () {
    
    //if ($("#AllRemoteVideo").find("video").length < 4) {
    var Signal=urlParam("Signal");

    if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1)
    {
        var FeedChannelID = $(".Forwardtofriends.select_img_link").attr("FeedChannelID");
        var FeedChannelLogo = $(".Forwardtofriends.select_img_link").attr("FeedChannelLogo");
        var full_name = $(".Forwardtofriends.select_img_link").attr("full_name");
        var carouselitem = $("#Slidervideos .carousel-item:last-child").attr("slider");

         var iconclass = "";
       
        var signal = urlParam("Signal");
        var msgsignal = "";
        if (signal.indexOf("VCS") != -1) {
            iconclass = "fa fa-video-camera";
            msgsignal = "#101.VCS." + FeedChannelID + ".ms." + urlParam("FeedID");
        
        }
        else if (signal.indexOf("ACS") != -1) {
            iconclass = "fa fa-microphone";
            msgsignal = "#201.ACS." + FeedChannelID + ".ms." + urlParam("FeedID");
            
        }

        pubnub.signal({
            channel: 'grapevine-channel',
            message: msgsignal
        });
        pubnub.setState({
            state: {
                state: "Busy",
                Role: MyRole
            },
            channels: [globalChannel],

        });
        isAccepted = false;
        if (!$("#AddNewUser").hasClass("open")) {
            $("#NewUserPic").attr("src", FeedChannelLogo);
            $("#NewUserName").html(full_name);
            $("#AddNewUser").modal("open");
            $(".DisconnectUser").attr("FeedChannelID", FeedChannelID);
        }
        else {
            M.toast({ html: "Already added user to call." }, 1000);
        }
        CallerFeedChannelID = FeedChannelID;
        var timercount = crm_feed_Communication_settings();
        var timerstartupto = timercount.RingToneTime;
        timerstartupto = parseInt(timerstartupto) * 1000;

        setTimeout(function () {
            if (!isAccepted) {
                $("#video_call_ended").modal("open");
                window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
            }
        }, timerstartupto);
        var calltype = "VCS";
        if (urlParam("Signal").indexOf("!201.ACS") != -1) {
            calltype = "ACS";
        }
        window.location.href = "intent://CallingToUser~" + calltype + "#Intent;scheme=http;";
        //var VideoLength = $("#AllRemoteVideo_" + carouselitem).find("video").length;

        //var addclass = "";
        //if (VideoLength == 1) {
        //    addclass = "responsive_section h100vh two-ele_res";
        //}
        //else if (VideoLength == 2) {
        //    addclass = "responsive_section h100vh three-ele_res";
        //}
        //else if (VideoLength == 3) {
        //    addclass = "responsive_section h100vh four-ele_res";
        //}

        //$("#AllRemoteVideo_" + carouselitem).removeAttr("class");
        //$("#AllRemoteVideo_" + carouselitem).attr("class", addclass);
        //var ElementDiv = ' <div class="responsive_sec_ele relative">' +
        //               '<video id="remote-video" poster="' + FeedChannelLogo + '" type="video/mp4" playsinline="" autoplay="" muted="" class="coversize   wh100 floatmodal_withself floatmodal_expand green modal-trigger" data-target="grapevine_videocall_controller"></video>' +
        //               '<span class="toprightbtn bg_tran_black white-text bold_ex brds20px padding5px" for="showconnecting">' +
        //               '<i class="fa fa-spinner fa-spin"></i> connecting...' +
        //           '</span>' +
        //               '<span class="bottomright0px absolute text_ellipse1lines w100 bg_tran_black white-text bold_ex  padding5px" for="shownameofuser">' +
        //                   '<i class="' + iconclass + '"></i> ' + full_name + '' +
        //               '</span>' +
        //       '</div>';
        //$("#AllRemoteVideo_" + carouselitem).append(ElementDiv);
    }
    else if (Signal.indexOf("MEET") != -1) {
        var user_FeedChannelID = urlParam("MyFeedChannelID");
        var userDetail = GetUserName(user_FeedChannelID);
        var FeedDetail = GetFeedDetail(UrlFeedID);
        var ActivityFeedChannelID = FeedDetail._ActivityPollDetails.FeedChannelID;
        var ActivityID = FeedDetail._ActivityPollDetails.ActivityID;
        FeedDetail=FeedDetail._ActivityPollDetails.ActivityDetails;
        var Message = userDetail.full_name + " have invited you to join ongoing Live Meeting '" + FeedDetail + "'";
        var CohostsFeedChannelID = "";
        $(".Forwardtofriends.select_img_link").each(function () {
            var FeedChannelID = $(this).attr("FeedChannelID");
            if (CohostsFeedChannelID == "") {
                CohostsFeedChannelID = FeedChannelID;
            }
            else
            {
                CohostsFeedChannelID = CohostsFeedChannelID + "," + FeedChannelID;
            }
            var FeedChannelLogo = $(this).attr("FeedChannelLogo");
            var full_name = $(this).attr("full_name");
            SendMessageNotification(user_FeedChannelID,Message, FeedChannelID, Signal.replace("!", "#"));
        });
        insert_Feed_Poll(ActivityFeedChannelID, "4", "", "", "0", "", "0.00", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", CohostsFeedChannelID, "0", ActivityID, "", "", "", "", "1");
    }
       
    
    $("#forwardmessage").modal("close");
});


function insert_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidActivity, Currency, ParticipationAmount, ScheduleDateTime, ExpiryDateTime, AllowMultipleAnswers, AddOptionbyOthers, FeedVisibilityID, VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, ObjectSourceID, MemberContactID, Place, Latitude, Longitude, ActivityQuestion, GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost, PostToBeApprovedByAdmin, EventPassword, CoHostOption) {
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
            ScheduleDateTime: ScheduleDateTime,
            ExpiryDateTime: ExpiryDateTime,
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
            CoHostOption: CoHostOption
        },
        async: false,
        success: function (response) {
        }
    });
}


function crm_update_feed(FeedID, CommentsAllowed, NotificationsAllowed, FeedText, StartDate, EndDate, Joined, FileUrl) {

    $.ajax({
        type: "GET",
        url: "/workplace/crm_update_feed",
        data: { FeedID: FeedID, CommentsAllowed: CommentsAllowed, NotificationsAllowed: NotificationsAllowed, FeedText: FeedText, StartDate: StartDate, EndDate: EndDate, PeopleJoined: Joined, FileUrl: FileUrl },
        async: false,
        success: function (response) {

        }

    });
}

var InitCount = 0;
var MyCanvasimg = document.getElementById('MyCanvasimg');

var ctx = MyCanvasimg.getContext("2d");
var img = document.getElementById("sampleimg");
ctx.drawImage(img, 10, 10);


const MyCanvas = document.getElementById('MyCanvas');
const start_recording = document.getElementById('start-recording');
const chatInterface = document.getElementById('chat-interface');
const myVideoSample = document.getElementById('myVideo');
const myVideotag = document.getElementById('myVideo25');
const myVideo = document.getElementById('my-video');
const remoteCallAudio = document.getElementById('remoteCallAudio');

const myAudioRinger = document.getElementById('myAudioRinger');
var remoteVideo = document.getElementById('remote-video');
//const remotevideo1 = document.getElementById('remote-video1');
const remoteAudio = document.getElementById('remote-audio');
const videoModal = document.getElementById('video-modal');
var closeVideoButton = document.getElementById('close-video');
var closeMeetingVideoButton = document.getElementById('Meeting-close-video');
const closeAudioButton = document.getElementById('close-audio');
const closeVideoButton1 = document.getElementById('close-video1');
const brokenMyVideo = document.getElementById('broken-my-video');
const brokenSampleVideo = document.getElementById('broken-sample-video');

const usernameModal = document.getElementById('username-input-modal');
const usernameInput = document.getElementById('username-input');
const joinButton = document.getElementById('join-button');

const callConfirmModal = document.getElementById('call-confirm-modal');
const callConfirmUsername = document.getElementById('call-confirm-username');
const yesCallButton = document.getElementById('yes-call');
const noCallButton = document.getElementById('no-call');

const incomingCallModal = document.getElementById('grapevine_videocall');
const callFromSpan = document.getElementById('call-from');
const callAudioFromSpan = document.getElementById('audio-call-from');
const acceptCallButton = document.getElementById('accept-call');
const rejectCallButton = document.getElementById('reject-call');

const acceptAudioCallButton = document.getElementById('accept-audio-call');
const rejectAudioCallButton = document.getElementById('reject-audio-call');

const rejectmsgCallButton = document.getElementById('reject-call-msg');
const onlineList = document.getElementById('online-list');
const chat = document.getElementById('chat');
const log = document.getElementById('log');
const messageInput = document.getElementById('MessageText');
const submit = document.getElementById('submit');
const hide = 'hide';
const flip_camera=document.getElementById("flip_camera");
// PubNub Channel for sending/receiving global chat messages
//     also used for user presence with PubNub Presence
var UrlFeedID = urlParam("FeedID");
$(".ShareFeed").attr("FeedID", UrlFeedID);
var globalChannel = 'grapevine-webrtc-' + UrlFeedID;
var webRtcPhone;
var peerStream;
var deviceToken = $("#User_DeviceID").val();
//let pubnub;

// An RTCConfiguration dictionary from the browser WebRTC API
// Add STUN and TURN server information here for WebRTC calling
const rtcConfig = {};

let username; // User's name in the app
//let MyVideoStream; // Local audio and video stream
let noVideoTimeout; // Used for checking if a video connection succeeded
const noVideoTimeoutMS = 5000; // Error alert if the video fails to connect

// Xirsys API Info, not required for WebRTC, but it helps
// Xirsys Network access tokens are issued via this PubNub Function
const turnApiUrl = 'https://ps.pndsn.com/v3/blocks/sub-key/sub-c-d582c810-2da1-11ea-9e12-76e5f2bf83fc/grapevine:0eedba1a-80a9-11ea-b035-0242ac130003';
//let turnToken;
//request(turnApiUrl, 'GET').then((response) => {     turnToken = response });
var remotevideowidth;
var remotevideoheight;
function Insert_Feed_Post(FeedChannelID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, FeedByContactid, FeedID) {
    
    var Link = FormatText;
    if (FeedObjectTypeID == "15") {
        FormatText = "";
    }
    $.ajax({
        type: "GET",
        url: "/workplace/crm_Insert_Feed_Post",
        data: {
            FeedChannelID: FeedChannelID, WorkTeamID: "0", FormatText: FormatText, FeedObjectTypeID: FeedObjectTypeID, FeedByID: FeedByID,
            FeedVisibilityID: FeedVisibilityID, ApplicationFeedEventType_ID: "1",
            Target_ID: "1", BOTID: "0", FeedByContactid: FeedByContactid, MemberContactID: "",
            Type: "MeesageFeed", VisibilityExceptFriendList: "",
            VisibilitySpecificFriendList: "", IsMessageFeed: "1"
            , IsPosted: "1", ActivityID: "0", ListingID: "0", CustomFriendListID: "0", FeedID: FeedID
        },
        async: false,
        success: function (response) {
            //alert('inserted');
            


        }

    })
    return FeedID;
}
function InsertComment(FeedID, Comment, ReplyToCommentID) {
    var CommentID = "";
    $.ajax({
        type: "Get",
        url: "/workplace/crm_Insert_Feed_Comment",
        data: { FeedID: FeedID, ReplyToCommentID: ReplyToCommentID, Comment: Comment },
        async: false,
        success: function (response) {
            CommentID = response;
            $("#MessageText").val("");
            //getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, "Refresh");
            //getAllComments(FeedID);
            //getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, "Comment");

        }
    });
    return CommentID;
}

window.onload = function () {
    //getturntoken();
};
function getturntoken() {
 
    let xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function ($evt) {
        if (xhr.readyState == 4 && xhr.status == 200) {
            let res = JSON.parse(xhr.responseText);
            turnToken = res.v.iceServers;
            console.log("response: ", res);
            
        }
    }
    xhr.open("PUT", "https://global.xirsys.net/_turn/grapevine", true);
    //xhr.setRequestHeader("Authorization", "Basic " + btoa("grapevine:0eedba1a-80a9-11ea-b035-0242ac130003"));     
    xhr.setRequestHeader("Authorization", "Basic " + btoa("grapevine:64d14538-41eb-11eb-9632-0242ac150006"));
    //xhr.setRequestHeader("Authorization", "Basic " + btoa("harshit:3eabaaf0-41f1-11eb-8b3f-0242ac150002"));
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(JSON.stringify({ "format": "urls" }));
    return turnToken;
}
$(document).on("click", ".AddCanvas", function () {
    var cameraStream = myVideoRinger.srcObject;
    var clonedCamera2 = remoteVideo.srcObject;
    var streamarray = [cameraStream, clonedCamera2];
    getMixedMultipleCameras(streamarray);
    var UserFeedChannelID = urlParam("UserFeedChannelID");
    cameraStream = myVideoRinger.srcObject;
    webRtcPhone.ChangeMedia(UserFeedChannelID, {
        myStream: cameraStream
    });
});
function getMixedMultipleCameras(cameraStream) {
    var mixer;
            mixer = new MultiStreamsMixer(cameraStream);
        mixer.frameInterval = 1;
        mixer.startDrawingFrames();
        return mixer.getMixedStream();
        //myVideoRinger.srcObject = mixer.getMixedStream();
}
function fullCanvasRenderHandler(stream, textToDisplay) {
    // on-video-render:
    // called as soon as this video stream is drawn (painted or recorded) on canvas2d surface
    stream.onRender = function (context, x, y, width, height, idx) {
        context.font = '50px Georgia';
        var measuredTextWidth = parseInt(context.measureText(textToDisplay).width);
        x = x + (parseInt((width - measuredTextWidth)) - 40);
        y = y + 80;
        context.strokeStyle = 'rgb(255, 0, 0)';
        context.fillStyle = 'rgba(255, 255, 0, .5)';
        //roundRect(context, x - 20, y - 55, measuredTextWidth + 40, 75, 20, true);
        var gradient = context.createLinearGradient(0, 0, width * 2, 0);
        gradient.addColorStop('0', 'magenta');
        gradient.addColorStop('0.5', 'blue');
        gradient.addColorStop('1.0', 'red');
        context.fillStyle = gradient;
        context.fillText(textToDisplay, x, y);
    };
}

function normalVideoRenderHandler(stream, textToDisplay, callback) {
    // on-video-render:
    // called as soon as this video stream is drawn (painted or recorded) on canvas2d surface
    stream.onRender = function (context, x, y, width, height, idx, ignoreCB) {
        if (!ignoreCB && callback) {
            callback(context, x, y, width, height, idx, textToDisplay);
            return;
        }

        context.font = '40px Georgia';
        var measuredTextWidth = parseInt(context.measureText(textToDisplay).width);
        x = x + (parseInt((width - measuredTextWidth)) / 2);
        y = (context.canvas.height - height) + 50;
        context.strokeStyle = 'rgb(255, 0, 0)';
        context.fillStyle = 'rgba(255, 255, 0, .5)';
       // roundRect(context, x - 20, y - 35, measuredTextWidth + 40, 45, 20, true);
        var gradient = context.createLinearGradient(0, 0, width * 2, 0);
        gradient.addColorStop('0', 'magenta');
        gradient.addColorStop('0.5', 'blue');
        gradient.addColorStop('1.0', 'red');
        context.fillStyle = gradient;
        context.fillText(textToDisplay, x, y);
    };
}

function roundRect(ctx, x, y, width, height, radius, fill, stroke) {
    if (typeof stroke == 'undefined') {
        stroke = true;
    }
    if (typeof radius === 'undefined') {
        radius = 5;
    }
    if (typeof radius === 'number') {
        radius = {
            tl: radius,
            tr: radius,
            br: radius,
            bl: radius
        };
    } else {
        var defaultRadius = {
            tl: 0,
            tr: 0,
            br: 0,
            bl: 0
        };
        for (var side in defaultRadius) {
            radius[side] = radius[side] || defaultRadius[side];
        }
    }
    ctx.beginPath();
    ctx.moveTo(x + radius.tl, y);
    ctx.lineTo(x + width - radius.tr, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius.tr);
    ctx.lineTo(x + width, y + height - radius.br);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius.br, y + height);
    ctx.lineTo(x + radius.bl, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius.bl);
    ctx.lineTo(x, y + radius.tl);
    ctx.quadraticCurveTo(x, y, x + radius.tl, y);
    ctx.closePath();
    if (fill) {
        ctx.fill();
    }
    if (stroke) {
        ctx.stroke();
    }
}
var timeinterval;
function interval() {
    var timer2 = "0:00:00";
     timeinterval=setInterval(function () {


        var timer = timer2.split(':');
        var hours = parseInt(timer[0], 10);
        var minutes = parseInt(timer[1], 10);
        var seconds = parseInt(timer[2], 10);
        seconds++;
        seconds = (seconds < 0) ? 59 : seconds;
        seconds = (seconds < 10) ? '0' + seconds : seconds;
        if (seconds > 59) {
            seconds = 00;
            minutes++;
        }
        if (minutes > 59) {
            minutes = 00;
            hours++;
        }
         //minutes = (minutes < 10) ?  minutes : minutes;
        if (minutes < 10) {
            minutes = 0 + "" + minutes;
        }
        if (hours < 10) {
            hours = 0 + "" + hours;
        }
        var time = hours + ":" + minutes + ":" + seconds;
        $('.timer_count').html(time);
        $(".RecordingTimer").html('<i class="fa fa-circle"></i> Recording (' + time+')');
        timer2 = hours + ":" + minutes + ":" + seconds;
    }, 1000);
}

$(document).on("click", ".timer_count", function () {
    webrtcpubnub.publish({
        channel: "abcdefg",
        message: "test"
    });
});


$(document).on("change", "#VideocallVideoFile", function () {

    var streamlocal = myVideoRinger.srcObject;
    streamlocal.getTracks().forEach(track => track.stop());
    var player = document.getElementById("videoPlayer");
    var currentVID = document.getElementById("currentVID");
    var canvas = document.getElementById('MyCanvas');
    var ctx = canvas.getContext('2d');

    var selectedLocalVID = document.getElementById("VideocallVideoFile").files[0];
    var FileName = selectedLocalVID.name;


    getMp4Stream(function (videoStream) {

        currentVID.setAttribute("src", URL.createObjectURL(selectedLocalVID));
        player.onloadedmetadata = function (e) {
            var video_height = player.videoHeight;
            var video_width = player.videoWidth;
            ctx.canvas.width = video_width;
            ctx.canvas.height = video_height;
        };
        //player.load();
        player.play();



        player.addEventListener('play', function () {
            var $this = this; //cache
            (function loop() {
                if (!$this.paused && !$this.ended) {
                    ctx.drawImage($this, 0, 0);
                    setTimeout(loop, 1000 / 30); // drawing at 30fps
                }
            })();
        }, 0);

        var UserFeedChannelID = urlParam("UserFeedChannelID");
        var capturedStream;
        //var capturedStream = player.captureStream();
        //var track = capturedStream.getVideoTracks();
        //track = capturedStream.getAudioTracks();
        //var videoTracks = player.videoTracks;
        //var audioTracks = player.audioTracks;
        //for (var i = 0; i < videoTracks.length; i += 1) {
        //    capturedStream.addTrack(videoTracks[i]);

        //}
        //for (var i = 0; i < audioTracks.length; i += 1) {
        //    capturedStream.addTrack(audioTracks[i]);

        //}

        if ('captureStream' in canvas) {
            capturedStream = canvas.captureStream();
        } else if ('mozCaptureStream' in canvas) {
            capturedStream = canvas.mozCaptureStream();
        }



        var finalStream = new MediaStream();
        getTracks(videoStream, 'audio').forEach(function (track) {
            finalStream.addTrack(track);
        });
        getTracks(capturedStream, 'video').forEach(function (track) {
            finalStream.addTrack(track);
        });



        myVideoRinger.srcObject = finalStream;
        UpdateLocalStreamArray("", FileName, 1, finalStream.id, finalStream, "0", "On", "1", "1");
        webRtcPhone.ChangeMedia(UserFeedChannelID, {
            myStream: finalStream
        });
    }, selectedLocalVID);




});
var Mp_File;

$scope.GetAudioDetail = function () {
    $scope.SingleAudio = this.x._FeedObjectFilePath;
    var index = $scope.SingleAudio.findIndex(x=>x.FeedObjectType == "Audio Clip");
    var FilePath = $scope.SingleAudio[index].FeedObjectFilePath;

    var proxyurl = "https://cors-anywhere.herokuapp.com/";
    FilePath = proxyurl + FilePath;
    $(".pageloader").addClass("showloader");

    fetch(FilePath)
         .then(response => response.blob())
         .then(myBlob => {
             getMp3Stream(function (audioStream) {
                 $(".pageloader").removeClass("showloader");
                 $("#addMusic").modal("close");
                 $("#flipcamraoption").modal("close");
                 $("#addmediacamra").modal("close");

                 var canvas = document.getElementById("MyCanvas");

                 var img = document.getElementById("myVideomediaimg");
                 canvas.width = img.width;
                 canvas.height = img.height;
                 var ctx = canvas.getContext("2d");
                 ctx.drawImage(img, 0, 0);



                 var canvasStream = canvas.captureStream();


                 var finalStream = new MediaStream();
                 getTracks(audioStream, 'audio').forEach(function (track) {
                     finalStream.addTrack(track);
                 });
                 getTracks(canvasStream, 'video').forEach(function (track) {
                     finalStream.addTrack(track);
                 });


                 var UserFeedChannelID = urlParam("UserFeedChannelID");

                 myVideoRinger.srcObject = canvasStream;
                 UpdateLocalStreamArray("", Mp_File, 2, finalStream.id, finalStream, "0", "On", "1", "1");
                 webRtcPhone.ChangeMedia(UserFeedChannelID, {
                     myStream: finalStream
                 });
             }, myBlob);

             // myImage.src = URL.createObjectURL(myBlob);
         });
}
$(document).on("change", "#VideocallAudioFile", function () {
    var File = document.getElementById("VideocallAudioFile").files[0];

    this.disabled = true;

    getMp3Stream(function (audioStream) {


        var canvas = document.getElementById("MyCanvas");

        var img = document.getElementById("myVideomediaimg");
        canvas.width = img.width;
        canvas.height = img.height;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);



        var canvasStream = canvas.captureStream();


        var finalStream = new MediaStream();
        getTracks(audioStream, 'audio').forEach(function (track) {
            finalStream.addTrack(track);
        });
        getTracks(canvasStream, 'video').forEach(function (track) {
            finalStream.addTrack(track);
        });


        var UserFeedChannelID = urlParam("UserFeedChannelID");

        myVideoRinger.srcObject = canvasStream;
        UpdateLocalStreamArray("", Mp_File, 2, finalStream.id, finalStream, "0", "On", "1", "1");
        webRtcPhone.ChangeMedia(UserFeedChannelID, {
            myStream: finalStream
        });


    }, File);

});

function getMp3Stream(callback, file) {
    //var selector = new FileSelector();
    //selector.accept = '*.mp3';
    //selector.selectSingleFile(function (file) {
    if (!file || !file.size) {
        alert('Please try again by selecting a valid mp3 file.');
        return;
    }

    var reader = new FileReader();
    reader.file = file;
    Mp_File = reader.file.name;
    reader.onload = (function (e) {
        // Import callback function
        // provides PCM audio data decoded as an audio buffer
        context.decodeAudioData(e.target.result, function (buffer) {
            createSoundSource(buffer, callback);
        });
    });
    reader.readAsArrayBuffer(reader.file);
    //});
}

function getMp4Stream(callback, file) {
    //var selector = new FileSelector();
    //selector.accept = '*.mp4';
    //selector.selectSingleFile(function (file) {
    if (!file || !file.size) {
        alert('Please try again by selecting a valid mp3 file.');
        return;
    }

    var reader = new FileReader();
    reader.file = file;
    Mp_File = reader.file.name;
    reader.onload = (function (e) {
        // Import callback function
        // provides PCM audio data decoded as an audio buffer
        context.decodeAudioData(e.target.result, function (buffer) {
            createSoundSource(buffer, callback);
        });
    });
    reader.readAsArrayBuffer(reader.file);
    //});
}


window.AudioContext = window.AudioContext || window.webkitAudioContext;
var context = new AudioContext();
var gainNode = context.createGain();
gainNode.connect(context.destination);
gainNode.gain.value = 0; // don't play for self

function createSoundSource(buffer, callback) {
    var soundSource = context.createBufferSource();
    soundSource.loop = true;
    soundSource.buffer = buffer;
    soundSource.start(0, 0 / 1000);
    soundSource.connect(gainNode);
    var destination = context.createMediaStreamDestination();
    soundSource.connect(destination);

    // durtion=second*1000 (milliseconds)
    callback(destination.stream);
}

$(document).on("change", "#VideocallImageFile",readImage);

function readImage() {
    var canvas = document.getElementById("MyCanvas");
    var context = canvas.getContext("2d");
    var imagename = "";
    var UserFeedChannelID = urlParam("UserFeedChannelID");
    if (this.files && this.files[0]) {
        var FR = new FileReader();
        FR.onload = function (e) {
            var img = new Image();
            img.addEventListener("load", function () {
                context.drawImage(img, 0, 0);

            });
            img.src = e.target.result;
        };
        FR.readAsDataURL(this.files[0]);
        imagename = this.files[0].name;
    }
        var capturedStream;
        if ('captureStream' in canvas) {
            capturedStream = canvas.captureStream();
        } else if ('mozCaptureStream' in canvas) {
            capturedStream = canvas.mozCaptureStream();
        }
        UpdateLocalStreamArray("", imagename, 3, capturedStream.id, capturedStream, "0", "On", "1", "1");
        webRtcPhone.ChangeMedia(UserFeedChannelID, {
            myStream: capturedStream
        });
        var player = document.getElementById("videoPlayer");
        var currentVID = document.getElementById("currentVID");
        player.srcObject = capturedStream;
        player.load();
        player.play();
       
       
}

function UpdateLocalStreamArray(DeviceID, MediaName, MediaSourcetype, MediaSTreamID, MediaSTream, DefaultMediaStream, Status, NowPlaying, HasItsOwnAudio) {

    var index = myLocalStreamLabel.findIndex(x => x.MediaSourcetype === MediaSourcetype)
    if (index == -1) {
        myLocalStreamLabel.push({
            DeviceID: DeviceID,
            MediaName: MediaName,
            MediaSourcetype: MediaSourcetype,
            MediaSTreamID: MediaSTreamID,
            MediaStream: MediaSTream,
            DefaultMediaStream: DefaultMediaStream,
            Status: Status,
            NowPlaying: NowPlaying,
            HasItsOwnAudio: HasItsOwnAudio
        });
    }
    else {
        myLocalStreamLabel[index].DeviceID = DeviceID;
        myLocalStreamLabel[index].MediaName = MediaName;
        myLocalStreamLabel[index].MediaSourcetype = MediaSourcetype;
        myLocalStreamLabel[index].MediaSTreamID = MediaSTreamID;
        myLocalStreamLabel[index].MediaStream = MediaSTream;
        myLocalStreamLabel[index].DefaultMediaStream = DefaultMediaStream;
        myLocalStreamLabel[index].Status = Status;
        myLocalStreamLabel[index].NowPlaying = NowPlaying;
        myLocalStreamLabel[index].HasItsOwnAudio = HasItsOwnAudio;
    }
    if (myLocalStreamLabel.length > 0) {
        $.each(myLocalStreamLabel, function (i) {
            if (myLocalStreamLabel[i].MediaSourcetype != MediaSourcetype)
                myLocalStreamLabel[i].Status = "Off";
            myLocalStreamLabel[i].NowPlaying = "0";
        })
    }
    CreateDevices();
}

var displayMediaOptions = {
    video: {
        cursor: "always"
    },
    audio: false
};
var player1 = document.getElementById("videoPlayer");
var currentVID1 = document.getElementById("currentVID");
// Set event listeners for the start and stop buttons
var startElem = document.getElementById("start");
startElem.addEventListener("click", function (evt) {
    startCapture();
}, false);
function startCapture() {
  //  logElem.innerHTML = "";

    try {
        var player = document.getElementById("videoPlayer");
        var currentVID = document.getElementById("currentVID");
        navigator.mediaDevices.getDisplayMedia(displayMediaOptions).then(function (stream) {
            player.srcObject = stream;
            var UserFeedChannelID = urlParam("UserFeedChannelID");
            //$(remoteVideo).removeClass("d-none");
            //$(remoteVideo).prev().addClass("d-none");
            webRtcPhone.ChangeMedia(UserFeedChannelID, {
                myStream: stream
            });
        });
        //player.load();
        //player.play();
        
        dumpOptionsInfo();
    } catch(err) {
        console.error("Error: " + err);
    }
}
function dumpOptionsInfo() {
    const videoTrack = player1.srcObject.getVideoTracks()[0];

    console.info("Track settings:");
    console.info(JSON.stringify(videoTrack.getSettings(), null, 2));
    console.info("Track constraints:");
    console.info(JSON.stringify(videoTrack.getConstraints(), null, 2));
}
$(document).on("click", ".selectMedia", function () {
    var DeviceID = $(this).attr("DeviceID");
    var UserFeedChannelID = urlParam("UserFeedChannelID");
    var MyFeedChannelID = urlParam("MyFeedChannelID");
    var Sourcetype = $(this).attr("SourceType");
   
    var streamlocal = { id: "" };
    var constraints = "";
    if (window.stream) {
        if (window.stream.getTracks() != undefined) {
            window.stream.getTracks().forEach(track => {
                track.stop();
            });
        }
    }
    if (Sourcetype == "0") {
        MediaName = $(this).attr("Name");
        if (MediaName == "Main Camera" || MediaName == "Selfie Camera") {
            if (MediaName == "Main Camera") {
                constraints = {
                    audio: true,
                    video: {
                        facingMode: {
                            exact: 'environment'
                        }
                    }
                }
                streamlocal = myVideoRinger.srcObject;
                streamlocal.getTracks().forEach(track => track.stop());
                navigator.mediaDevices.getUserMedia(constraints).then(function (stream) {
                    streamlocal = stream;
                    myVideoSample.srcObject = stream;
                    myVideotag.srcObject = stream;
                    myVideoRinger.srcObject = stream;
                    alert(stream.id)
                    var Media_Files = { StreamID: stream.id, FileType: "", FileName: "" };
                    webRtcPhone.ChangeMedia(UserFeedChannelID, {
                        myStream: stream,
                        //rtcConfig: "",
                        //Media_Files: Media_Files,
                        //type: "Replace"
                    });


                }).catch(handleError);
            }
            else {
                constraints = {
                    audio: true,
                    video: true
                }
            }
            streamlocal = myVideoRinger.srcObject;
            streamlocal.getTracks().forEach(track => track.stop());
            navigator.mediaDevices.getUserMedia(constraints).then(function (stream) {
                streamlocal = stream;
                myVideoSample.srcObject = stream;
                myVideotag.srcObject = stream;
                myVideoRinger.srcObject = stream;
                var Media_Files = { StreamID: stream.id, FileType: "", FileName: "" };
                alert(stream.id);
                webRtcPhone.ChangeMedia(UserFeedChannelID, {
                    myStream: stream,
                    //rtcConfig: "",
                    //Media_Files: Media_Files,
                    //type: "Replace"
                });
            }).catch(handleError);
        }
        else {
            streamlocal = myVideoRinger.srcObject;
            streamlocal.getTracks().forEach(track => track.stop());
            constraints = {
                audio: true,
                video: { deviceId: DeviceID ? { exact: DeviceID } : undefined }
            };


            navigator.mediaDevices.getUserMedia(constraints).then(function (stream) {
                streamlocal = stream;
                myVideoSample.srcObject = stream;
                myVideotag.srcObject = stream;
                myVideoRinger.srcObject = stream;
                var Media_Files = { StreamID: stream.id, FileType: "", FileName: "" };
                webRtcPhone.ChangeMedia(UserFeedChannelID, {
                    myStream: stream,
                    //rtcConfig: "",
                    //Media_Files: Media_Files,
                    //type: "Replace"
                });
            }).catch(handleError);
            var index = myLocalStreamLabel.findIndex(x => x.MediaSourcetype == Sourcetype)


            myLocalStreamLabel[index].MediaSTreamID = MediaSTreamID;


        }

    }
    else {

        var index = myLocalStreamLabel.findIndex(x => x.MediaSourcetype == Sourcetype)
        streamlocal = myLocalStreamLabel[index].MediaStream;
        if (window.stream) {
            if (window.stream.getTracks() != undefined) {
                window.stream.getTracks().forEach(track => {
                    track.stop();
                });
            }
        }
        //var Media_Files = { StreamID: streamlocal.id, FileType: "", FileName: "" };
        //webRtcPhone.ChangeMedia(UserFeedChannelID, {
        //    myStream: streamlocal,
        //    rtcConfig: "",
        //    Media_Files: Media_Files,
        //    type: "Replace"
        //});
        webRtcPhone.ChangeMedia(UserFeedChannelID, {
            myStream: streamlocal
        });
    }
   
    var index = myLocalStreamLabel.findIndex(x => x.MediaSourcetype == Sourcetype)
    var DeviceID = myLocalStreamLabel[index].DeviceID,
        MediaName = myLocalStreamLabel[index].MediaName,
        MediaSourcetype = myLocalStreamLabel[index].MediaSourcetype,
        MediaSTreamID = streamlocal.id,
        MediaSTream = streamlocal,
        DefaultMediaStream = myLocalStreamLabel[index].DefaultMediaStream,
        Status = "On",
        NowPlaying = "1",
        HasItsOwnAudio = "0"
    
    UpdateLocalStreamArray(DeviceID, MediaName, MediaSourcetype, MediaSTreamID,MediaSTream, DefaultMediaStream, Status, NowPlaying, HasItsOwnAudio);

})


$(document).on("change", "#selectMedia", function () {
    var streamid = $(this).val();
    var UserFeedChannelID = urlParam("UserFeedChannelID");
    var MyFeedChannelID = urlParam("MyFeedChannelID");
    $.each(myLocalStream, function (i) {
        if (myLocalStream[i].id == streamid) {
            var stream = myLocalStream[i];
            if (myVideoSample != null) {
                myVideoSample.srcObject = stream;
                myVideotag.srcObject = stream;
                myVideoRinger.srcObject = stream;
            }
            webRtcPhone.ChangeMedia(UserFeedChannelID, {
                myStream: stream
            });
        }
    });
});



$(document).on("click", ".SpeakerOff", function () {
    var user_FeedChannelID = $(this).attr("fromUUid");
    var calltype = $(this).attr("calltype");
    var Signal = urlParam("Signal");
    //peerStream = ConnectedUsers[0].Stream;
    //peerStream.getAudioTracks()[0].enabled = !(peerStream.getAudioTracks()[0].enabled);
    //remoteVideo.srcObject = peerStream;
    if (Signal.indexOf("VCS") != -1) {

        if ($(this).attr("btn") == "off") {
            $(this).find("i").addClass("hide");
            $(this).find("i[name='mute']").removeClass("hide");

            $(this).attr("btn", "on");

        }
        else {
            $(this).find("i").addClass("hide");
            $(this).find("i[name='Speaker']").removeClass("hide");
            $(this).attr("btn", "off");
        }
    }
    else {
        $("#speaker_option").modal("open");
    }


});

$(document).on("change", ".ChangeSpeakerMode", function () {
    $(".ChangeSpeakerMode").prop("checked", false);
    $(this).prop("checked", true);
    var Mode = $(this).attr("value");
    $(".SpeakerOff").find("i").addClass("hide");
    if (Mode == "Earpiece") {
        $(".SpeakerOff").find("i[name='Ear_Piece']").removeClass("hide");
        $("#Slidervideos").find("video").removeAttr("muted");
        window.location.href = "intent://SpeakerOff#Intent;scheme=http;";
    }
    else if (Mode == "Speaker") {
        $(".SpeakerOff").find("i[name='Speaker']").removeClass("hide");
        $("#Slidervideos").find("video").removeAttr("muted");
        window.location.href = "intent://SpeakerOn#Intent;scheme=http;";
    }
    else {
        $(".SpeakerOff").find("i[name='mute']").removeClass("hide");
        $("#Slidervideos").find("video").attr("muted", "");
    }
    $("#speaker_option").modal("close");
});
$(document).on("click", ".AudioOff", function () {
    var user_FeedChannelID = $(this).attr("fromUUid");
    MyVideoStream.getAudioTracks()[0].enabled = !(MyVideoStream.getAudioTracks()[0].enabled);
    myVideoSample.srcObject = MyVideoStream;
    myVideoRinger.srcObject = MyVideoStream;
    var calltype = $(this).attr("calltype");
    if ($(this).attr("btn") == "off") {
        $(this).attr("btn", "on");
      
        var callId = $(".AudioOff").attr("fromUUid");
        if (calltype == "Video") {
            $(this).find("i").html("mic");
        }
        else
        {
            $(this).find("i").addClass("fa-microphone");
            $(this).find("i").removeClass("fa-microphone-slash");
          
            var callId = $(".AudioOff").attr("fromUUid");
        }
        
      
    }
    else {
        $(this).attr("btn", "off");
       
        var VideoOff = $(".VideoOff").attr("btn");
        var callId = $(".AudioOff").attr("fromUUid");
     
        if (calltype == "Video") {
            $(this).find("i").html("mic_off");
          
        }
        else {
            $(this).find("i").removeClass("fa-microphone");
            $(this).find("i").addClass("fa-microphone-slash");
            
        }


    }

});
$(document).on("click", ".VideoOff", function () {
    var user_FeedChannelID = $(this).attr("fromUUid");

    MyVideoStream.getVideoTracks()[0].enabled = !(MyVideoStream.getVideoTracks()[0].enabled);
    myVideoSample.srcObject = MyVideoStream;

    myVideoRinger.srcObject = MyVideoStream;
    if ($(this).attr("btn") == "off") {
        $(this).find("i").html("videocam");
        $(this).attr("btn", "on");
    }
    else {
        $(this).find("i").html("videocam_off");
        $(this).attr("btn", "off");
       

    }
});
var videocallConstraints = "";
var AudioCallConstraints = "";
var DeviceMedia = [];
var audioInputSelect = [];
var videoSelect = [];
function InsertMediaDevice(deviceId, groupId, kind, label) {
    let xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function ($evt) {
        if (xhr.readyState == 4 && xhr.status == 200) {
        }
    }
    xhr.open("POST", "https://www.grapevine.work/workplace/MediaDevice?deviceId=" + deviceId + "&groupId=" + groupId + "&kind=" + kind + "&label=" + label, true);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(JSON.stringify({ "format": "urls" }));
   
}
function gotDevices1(deviceInfos) {
    // Handles being called several times to update labels. Preserve values.
   
    for (let i = 0; i !== deviceInfos.length; ++i) {
        const deviceInfo = deviceInfos[i];
        
        if (deviceInfo.kind === 'audioinput') {
            var text = deviceInfo.label || `microphone `+audioInputSelect.length;
            audioInputSelect.push(text);
            DeviceMedia.push({ DeviceID: deviceInfo.deviceId, Label: text });
          
        } else if (deviceInfo.kind === 'audiooutput') {
        
        } else if (deviceInfo.kind === 'videoinput') {
            var text = deviceInfo.label || `camera `+videoSelect.length;
            videoSelect.push(text);
            DeviceMedia.push({ DeviceID: deviceInfo.deviceId, Label: text });
            
        } else {
            console.log('Some other kind of source/device: ', deviceInfo);
        }
    }
 
}

function initVideoCallNew() {
    var CallerRole = urlParam("MyRole");
    var Signal = urlParam("Signal");
    if ((Signal.indexOf("LCA") != -1 || Signal.indexOf("LCV") != -1 || Signal.indexOf("MEET") != -1) && CallerRole == "Subscriber") {
        var myStream = new MediaStream();
        if (Signal.indexOf("MEET") != -1) {
            var ctx = MyCanvasimg.getContext("2d");
        var img = document.getElementById("sampleimg");
        ctx.drawImage(img, 10, 10);
        var capturedStream;
        if ('captureStream' in MyCanvasimg) {
                    capturedStream = MyCanvasimg.captureStream();
                } else if ('mozCaptureStream' in MyCanvasimg) {
                    capturedStream = MyCanvasimg.mozCaptureStream();
                }
        MyVideoStream = capturedStream;
        }
        else {
            MyVideoStream = myStream;
        }
        
        if (InitCount == 0) {
            InitCount = 1;
            //let xhr = new XMLHttpRequest();
            //xhr.onreadystatechange = function ($evt) {
            //    if (xhr.readyState == 4 && xhr.status == 200) {
            //        let res = JSON.parse(xhr.responseText);
            //        turnToken = res.v.iceServers;
            //        turnToken.urls.push("stun:stun.l.google.com:19302");
            //        rtcConfig.iceServers = [turnToken];
            //        initWebRtcApp();
            //        console.log("response: ", res);
                    
            //    }
            //}
            //xhr.open("PUT", "https://global.xirsys.net/_turn/grapevine", true);
            ////xhr.setRequestHeader("Authorization", "Basic " + btoa("grapevine:0eedba1a-80a9-11ea-b035-0242ac130003"));     
            //xhr.setRequestHeader("Authorization", "Basic " + btoa("grapevine:64d14538-41eb-11eb-9632-0242ac150006"));
            ////xhr.setRequestHeader("Authorization", "Basic " + btoa("harshit:3eabaaf0-41f1-11eb-8b3f-0242ac150002"));
            //xhr.setRequestHeader("Content-Type", "application/json");
            ////xhr.setRequestHeader("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
            //xhr.send(JSON.stringify({ "format": "urls" }));

            rtcConfig.iceServers = [turnToken];
            initWebRtcApp();

        }
        setTimeout(function run() {
            if (WebrtcConnected != "") {
                if (Signal == "LCV") {
                    pubnub.signal({
                        channel: "grapevine-channel",
                        message: "#300." + UrlFeedID + "." + pubnub.getUUID() + "." + 2,

                    });
                }
                else if (Signal == "LCA") {


                    var UserDetail = GetFeedDetail(UrlFeedID);

                    //$("#AllRemoteVideo").prev().removeClass("d-none");
                    //$("#AllRemoteVideo").addClass("d-none");
                    //$("#AllRemoteVideo").prev().attr("src", UserDetail.FeedByContact_Img);

                    $("#Slidervideos").prev().removeClass("d-none");
                    $("#Slidervideos").prev().attr("src", UserDetail.FeedByContact_Img);
                    $("#Slidervideos").addClass("d-none");

                    $(myVideoRinger).addClass("d-none");
                    $(myVideoRinger).prev().addClass("d-none");


                    pubnub.signal({
                        channel: "grapevine-channel",
                        message: "#400." + UrlFeedID + "." + pubnub.getUUID() + "." + 2,

                    });

                }
                else if (Signal.indexOf("MEET") != -1) {

                    pubnub.signal({
                        channel: "grapevine-channel",
                        message: "#500." + UrlFeedID + "." + pubnub.getUUID() + ".2",

                    });
                    //pubnub.signal({
                    //    channel: 'grapevine-channel',
                    //    message: "#501." + urlParam("FeedID") + "." + urlParam("UserFeedChannelID") + ".2.1.2"
                    //});2
                }


            }
            else {
                setTimeout(run,100);
            }

        }, 100);


            $(myVideoRinger).prop('muted', true);
            $(myVideoSample).prop('muted', true);
            
        pubnub.setState({
            state: {
                state: "Busy",
                Role: MyRole
            },
            channels: [globalChannel],

        });
    }

}


//carousel control transfer to other 
var caroclassname;
var curenttouch;
var direction_find;
$(document).on("touchstart", "[carouselslidebtn]", function (event) {
    caroclassname = $(this).attr("carouselslidebtn");
    curenttouch = event.touches[0].clientX;
});
$(document).on("touchend", "[carouselslidebtn]", function (event) {
    if (urlParam("Signal").indexOf("MEET") != -1) {
        var PageNo = $("#grapevine_livemeeting").attr("pageNo");
        PageNo = parseInt(PageNo);
        if (direction_find > 0) {
            //right
            PageNo = PageNo + 1;
            prevpageno = prevpageno + 1;
            $("#grapevine_livemeeting").attr("pageNo", PageNo);
            //$("." + caroclassname).carousel('next');
        } else if (direction_find < 0) {
            //left
            //$("." + caroclassname).carousel('prev');

            PageNo = PageNo - 1;
            if (PageNo != -1) {
                $("#grapevine_livemeeting").attr("pageNo", PageNo);
            }

        }

        var PageSize = $(".LiveMeetingPageSize[checked]").attr("PageSize");

        var RoleID = "0";
        if (MyRole == "Publisher") {
            RoleID = "1";
        }
        else if (MyRole == "Subscriber") {
            RoleID = "2";
        }

        pubnub.signal({
            channel: 'grapevine-channel',
            message: "#501." + UrlFeedID + "." + pubnub.getUUID() + "." + RoleID + "." + PageNo + "." + PageSize
        });

    }

   
});
var pagecount = 0;
var prevpageno = 1;
$(document).on("touchmove", "[carouselslidebtn]", function (event) {
    var moveycaro = event.touches[0].clientX;
     direction_find = curenttouch - moveycaro;
    
});


function initVideoCall() {
    var constraints = "";
    if (urlParam("Signal").indexOf("LCV") != -1 || urlParam("Signal").indexOf("LCA") != -1) {
        var audio=true;
        var video;
        if (urlParam("MyRole") == "Admin") {
            audio = true;
            if (urlParam("Signal").indexOf("LCA") != -1) {
                video = false;
            }
            else
            {
                video = true;
            }
            $(myVideoSample).prev().removeClass("d-none");
            
        }
       
         constraints = {
            audio: audio,
            video: video,
        };
    }
 
    else if(urlParam("Signal").indexOf("!101.VCS")!=-1)
    {

        if (MyRole == "Admin") {
            $(".AudioOff").removeClass("point-flex");
            $(".AudioOff").addClass("d-none");
            $(".VideoOff").removeClass("point-flex");
            $(".VideoOff").addClass("d-none");
            $(".SpeakerOff").removeClass("point-flex");
            $(".SpeakerOff").addClass("d-none");
            $("#MinimizeScreen").removeClass("point-flex");
            $("#MinimizeScreen").addClass("d-none");
            $(".ShareFeed").removeClass("point-flex");
            $(".ShareFeed").addClass("d-none");
            $(".forwardto").removeClass("point-flex");
            $(".forwardto").addClass("d-none");
            $("#start-recording").removeClass("point-flex");
            $("#start-recording").addClass("d-none");
        }


        $(myVideoRinger).removeClass("d-none");
        $(myVideoRinger).prev().addClass("d-none");
        constraints = {
            audio: {
             
                channelCount: 2,
                echoCancellation: true,
                sampleSize: 16,
                volume: 1.0
            },
            //audio: {
            //    autoGainControl: false,
            //    channelCount: 2,
            //    echoCancellation: true,
            //    latency: 0,
            //    noiseSuppression: false,
            //    sampleRate: 44100,
            //    sampleSize: 16,
            //    volume: 1.0
            //},
            //audio: true,
            video: true
        };
    }
    else if (urlParam("Signal").indexOf("!201.ACS") != -1) {
        $(myVideoSample).prev().removeClass("d-none");
        $(myVideoSample).addClass("d-none");


        $(myVideoRinger).addClass("d-none");
        $(myVideoRinger).prev().removeClass("d-none");
        if (MyRole == "Admin") {
            $("a[href='#addmediacamra'").removeClass("point-flex");
            $("a[href='#addmediacamra'").addClass("d-none");

            $(".AudioOff").removeClass("point-flex");
            $(".AudioOff").addClass("d-none");
            $(".VideoOff").removeClass("point-flex");
            $(".VideoOff").addClass("d-none");
            $(".SpeakerOff").removeClass("point-flex");
            $(".SpeakerOff").addClass("d-none");
            $("#MinimizeScreen").removeClass("point-flex");
            $("#MinimizeScreen").addClass("d-none");
            $(".ShareFeed").removeClass("point-flex");
            $(".ShareFeed").addClass("d-none");
            $(".forwardto").removeClass("point-flex");
            $(".forwardto").addClass("d-none");
            $("#start-recording").removeClass("point-flex");
            $("#start-recording").addClass("d-none");
        }


        constraints = {
            audio:true,
         //   audio: {
                //sampleSize: 16,
                //channelCount: 2
           // },
            video: false
        };

    }
    else if (urlParam("Signal").indexOf("MEET") != -1) {

        $(myVideoSample).prev().addClass("d-none");
        $(myVideoSample).removeClass("d-none");
        constraints = {
            audio: true,
            video: true
        };
    }
    navigator.getUserMedia = navigator.getUserMedia ||
                  navigator.webkitGetUserMedia ||
                  navigator.mozGetUserMedia;

    if (navigator.getUserMedia) {
        navigator.getUserMedia(constraints,
           function (stream) {

            

               window.stream = stream;
               MyVideoStream = stream;
               myVideoSample.srcObject = stream;
               //myVideo.srcObject = stream;
               myVideoRinger.srcObject = stream;
               myVideoSample.onloadedmetadata = function (e) {
                   myVideoSample.play();
               };
               
               myVideoRinger.onloadedmetadata = function (e) {
                   myVideoRinger.play();
               };
        
       
               if (InitCount == 0) {
                   InitCount = 1;
                   //let xhr = new XMLHttpRequest();
                   //xhr.onreadystatechange = function ($evt) {
                   //    if (xhr.readyState == 4 && xhr.status == 200) {
                   //        let res = JSON.parse(xhr.responseText);
                   //        turnToken = res.v.iceServers;
                           
                   //        rtcConfig.iceServers = [turnToken];
                   //        initWebRtcApp();
                   //        console.log("response: ", res);
                           
                   //    }
                   //}
                   //xhr.open("PUT", "https://global.xirsys.net/_turn/grapevine", true);
                   ////xhr.setRequestHeader("Authorization", "Basic " + btoa("grapevine:0eedba1a-80a9-11ea-b035-0242ac130003"));     
                   //xhr.setRequestHeader("Authorization", "Basic " + btoa("grapevine:64d14538-41eb-11eb-9632-0242ac150006"));
                   ////xhr.setRequestHeader("Authorization", "Basic " + btoa("harshit:3eabaaf0-41f1-11eb-8b3f-0242ac150002"));
                   //xhr.setRequestHeader("Content-Type", "application/json");
                   ////xhr.setRequestHeader("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
                   //xhr.send(JSON.stringify({ "format": "urls" }));


                   rtcConfig.iceServers = [turnToken];
                   initWebRtcApp();
               }
               setTimeout(function run() {
                   if (WebrtcConnected != "") {

                       var CallerRole = urlParam("MyRole");
                       var Signal = urlParam("Signal");
                       var timercount = crm_feed_Communication_settings();
                       var timerstartupto = timercount.RingToneTime;
                       timerstartupto = parseInt(timerstartupto) + 10;
                       timerstartupto = timerstartupto * 1000;


                       if (CallerRole == "Admin" && Signal.indexOf("!101.VCS") != -1) {
                          
                               pubnub.signal({
                                   channel: "grapevine-channel",
                                   message: "#100." + UrlFeedID + "." + pubnub.getUUID() + "." + 0,

                               });

                           pubnub.signal({
                               channel: 'grapevine-channel',
                               message: "#101.VCS." + urlParam("UserFeedChannelID") + ".ms." + urlParam("FeedID")
                           });

                       }
                       else if (CallerRole == "Admin" && Signal.indexOf("!201.ACS") != -1) {
                          // setTimeout(function () {
                               pubnub.signal({
                                   channel: "grapevine-channel",
                                   message: "#200." + UrlFeedID + "." + pubnub.getUUID() + "." + 0,

                               });
                          // }, 3000);
                           pubnub.signal({
                               channel: 'grapevine-channel',
                               message: "#201.ACS." + urlParam("UserFeedChannelID") + ".ms." + urlParam("FeedID")
                           });
                           setTimeout(function () {
                               if (!isAccepted) {
                                   $("#live_call_ended").modal("open");
                                   $("#CalltypeHtml").html("No Response");
                               }
                           }, timerstartupto);
                           //$("#videocallring").modal("open");
                           window.location.href = "intent://SpeakerOff#Intent;scheme=http;";

                       }


                       else if (CallerRole == "Admin" && (Signal == "LCV" || Signal == "LCA")) {

                           //if( MyRole == ""){
                           //    MyRole = "Admin";
                           //}
                           //setTimeout(function () {
                               if (Signal == "LCV") {
                                   pubnub.signal({
                                       channel: "grapevine-channel",
                                       message: "#300." + UrlFeedID + "." + pubnub.getUUID() + "." + 0,

                                   });
                               }
                               else {
                                   pubnub.signal({
                                       channel: "grapevine-channel",
                                       message: "#400." + UrlFeedID + "." + pubnub.getUUID() + "." + 0,

                                   });
                               }

                           //}, 3000);

                           remoteVideo.srcObject = stream;


                           remoteVideo.onloadedmetadata = function (e) {
                               remoteVideo.play();
                           };
                           $(remoteVideo).prop('muted', true);
                           if (Signal == "LCV") {
                               //$("#AllRemoteVideo").prev().addClass("d-none");
                               //$("#AllRemoteVideo").removeClass("d-none");

                               $("#Slidervideos").prev().addClass("d-none");
                               $("#Slidervideos").removeClass("d-none");
                               $(remoteVideo).removeClass("d-none");
                               $(myVideoRinger).addClass("d-none");
                               $(myVideoRinger).prev().addClass("d-none");
                           }
                           else {

                               var mydetail = GetUserName(urlParam("MyFeedChannelID"));
                               //$("#AllRemoteVideo").prev().removeClass("d-none");
                               //$("#AllRemoteVideo").addClass("d-none");
                               //$("#AllRemoteVideo").prev().attr("src", mydetail.Profile_Pic);

                               $("#Slidervideos").prev().removeClass("d-none");
                               $("#Slidervideos").prev().attr("src", mydetail.Profile_Pic);
                               $("#Slidervideos").addClass("d-none");

                               $(myVideoRinger).addClass("d-none");
                               $(myVideoRinger).prev().addClass("d-none");

                           }


                           $("#grapevine_videocall").modal("open");
                           interval();
                           //StartRecording();
                       }
                       else if (CallerRole != "Admin" && (Signal == "LCV" || Signal == "LCA")) {
                           //setTimeout(function () {
                               if (Signal == "LCV") {
                                   pubnub.signal({
                                       channel: "grapevine-channel",
                                       message: "#300." + UrlFeedID + "." + pubnub.getUUID() + "." + 2,

                                   });
                               }
                               else {


                                   var UserDetail = GetFeedDetail(UrlFeedID);

                                   //$("#AllRemoteVideo").prev().removeClass("d-none");
                                   //$("#AllRemoteVideo").addClass("d-none");
                                   //$("#AllRemoteVideo").prev().attr("src", UserDetail.FeedByContact_Img);

                                   $("#Slidervideos").prev().removeClass("d-none");
                                   $("#Slidervideos").prev().attr("src", UserDetail.FeedByContact_Img);
                                   $("#Slidervideos").addClass("d-none");

                                   $(myVideoRinger).addClass("d-none");
                                   $(myVideoRinger).prev().addClass("d-none");


                                   pubnub.signal({
                                       channel: "grapevine-channel",
                                       message: "#400." + UrlFeedID + "." + pubnub.getUUID() + "." + 2,

                                   });

                               }



                          // }, 3000);

                           $(myVideoRinger).prop('muted', true);
                           $(myVideoSample).prop('muted', true);
                           //setTimeout(function () {
                           //    initjoin(pubnub, globalChannel);

                           //}, 3000);
                       }

                       else if (Signal.indexOf("MEET") != -1) {
                           var RoleID = "0";
                           if (CallerRole == "Publisher") {
                               RoleID = "1";
                           }
                           else if (CallerRole == "Subscriber") {
                               RoleID = "2";
                           }
                               pubnub.signal({
                                   channel: "grapevine-channel",
                                   message: "#500." + UrlFeedID + "." + pubnub.getUUID() + "." + RoleID,

                               });
                       }


                   }
                   else {
                       setTimeout(run,100);
                   }

               }, 100);

            
               
               pubnub.setState({
                   state: {
                       state: "Busy",
                       Role: MyRole
                   },
                   channels: [globalChannel],

               });
           },
           function (err) {
               console.log("The following error occurred: " + err.name);
           }
        );
    } else {
        console.log("getUserMedia not supported");
    }
}

$(document).on("change", ".LiveMeetingPageSize", function () {
    $(".LiveMeetingPageSize").prop("checked", false);
    $(".LiveMeetingPageSize").removeAttr("checked");
    $(this).prop("checked", true);
    $(this).attr("checked","checked");
    var PageSize = $(this).attr("PageSize");
    $("#grapevine_livemeeting").attr("PageSize", "1");
    var RoleID = "0";
    if (MyRole == "Publisher") {
        RoleID = "1";
    }
    else if (MyRole == "Subscriber") {
        RoleID = "2";
    }
   
    pubnub.signal({
        channel: 'grapevine-channel',
        message: "#501." + UrlFeedID + "." + pubnub.getUUID() + "." + RoleID + ".1." + PageSize
    });
})

var CallerFeedChannelID = "";

 function CallUserVideoCall(user_FeedChannelID,FeedChannelID) {
     $("#grapevine_videocall").modal("open");
     $("#grapevine_videocall_reciver").modal("close");
     $("#grapevine_videocall_controller").modal("open");

     var signal = urlParam("Signal");
     if (signal.indexOf("VCS") != -1) {
         $(".VideoCallTitle").html("Grapevine Video Call");
     }
     else if (signal.indexOf("ACS") != -1) {
         $(".VideoCallTitle").html("Grapevine Audio Call");
     }


     var UserDetail = GetUserName(FeedChannelID);
     CallerFeedChannelID = FeedChannelID;
     var full_name = UserDetail.full_name;
     var image = UserDetail.Profile_Pic;
     var ContactID = UserDetail.ContactID;
     $(".timer").html("Calling " + full_name);

     //$("#Slidervideos").addClass("d-none");
     $("#MinimizeFrame").attr("src", image)

     //$("#CalltoUser").html(full_name);
     //$("#CallToUserPic").attr("src", image);

     var Message = GetUserName(user_FeedChannelID);

     var ImageUrl = Message.Profile_Pic;
     $("#customer_applicant").val(Message.ContactID);
     //$(myVideoRinger).prev().attr("src", ImageUrl);


     $("#myVideoRingerimg").attr("src", ImageUrl);

     $("#myVideoRingerimg").addClass("d-none");
     $("#myVideoRinger").removeClass("d-none");

     if (urlParam("Signal").indexOf("!201.ACS") != -1) {

         $(myVideoSample).prev().attr("src", image);
         $("#CallToUserPic").addClass("d-none");

         $("#myVideoRingerimg").removeClass("d-none");
         $("#myVideoRinger").addClass("d-none");

     }
     initVideoCall();

  
 }

 function GetToken(ContactID) {
     var DeviceID = "";
     $.ajax({
         type: "GET",
         url: "/workplace/GetFCMToken",
         data: { ContactID: ContactID },
         async: false,
         success: function (response) {
             DeviceID = response;
         }
     });
     return DeviceID;
 }

 function SendMessageNotification(User_FeedChannelID, Message, FeedChannelID, type) {
     $.ajax({
         type:"GET",
         url: "/workplace/SendMessageNotification",
         data: { User_FeedChannelID: User_FeedChannelID, Message: Message, FeedChannelID: FeedChannelID, Type: type },
         async:false,
         success: function (response) {

         }
     })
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
     InitCount = 0;
     if (urlParam("Signal").indexOf("!101.VCS") != -1 || urlParam("Signal").indexOf("!201.ACS") != -1) {
         var CallerRole = urlParam("MyRole");
         MyRole = CallerRole;
         if (MyRole == "Admin") {
             var calltype = "VCS";
             if (urlParam("Signal").indexOf("!201.ACS") != -1) {
                 calltype = "ACS";
             }
             //window.location.href = "intent://CallingToUser~" + calltype + "#Intent;scheme=http;";
         }
         $(".ShareFeed").removeClass("point-flex");
         $(".ShareFeed").addClass("d-none");


         var signal = urlParam("Signal");
         var ProtocolID = "0";
         if (signal.indexOf("VCS") != -1) {
             $(".VideoCallTitle").html("Grapevine Video Call");
             ProtocolID = "104";
         }
         else if (signal.indexOf("ACS") != -1) {
             $(".VideoCallTitle").html("Grapevine Audio Call");
             ProtocolID = "204";
         }


         if (CallerRole == "Publisher") {
             CallFromFeedChannelID = urlParam("UserFeedChannelID");
             let username = GetUserName(CallFromFeedChannelID);

             var mydetail = GetUserName(urlParam("MyFeedChannelID"));
             $("#customer_applicant").val(mydetail.ContactID)
             $("#myVideoRinger").prev().attr("src", mydetail.Profile_Pic);


             if (urlParam("Signal").indexOf("Accepted") != -1) {
                 $(".timer").html("Connecting...");
                 $("#grapevine_videocall").modal("open");
                 $("#grapevine_videocall_reciver").modal("close");
                 $("#grapevine_videocall_controller").modal("close");
                 $("#MinimizeFrame").attr("src", username.Profile_Pic);
                 $("#MinimizeFrame").next().addClass("d-none");
             }

             $("#videocallring").attr("calltype", "Video");
             initVideoCall();




             if (urlParam("Signal").indexOf("Accepted") != -1) {
                 slideupcallback();
             }
             else {
                 var timercount = crm_feed_Communication_settings();
                 var timerstartupto = timercount.RingToneTime;
                 timerstartupto = parseInt(timerstartupto) * 1000;

                 setTimeout(function () {
                     if (!isAccepted) {
                         $("#live_call_ended").modal("open");
                         $("#CalltypeHtml").html("Call disconnected");

                         crm_insert_feed_call_Messages(ProtocolID, CallFromFeedChannelID, urlParam("MyFeedChannelID"));
                     }
                 }, timerstartupto);

                 incomingVideoCall(username);
             }
             
            
         }
         else
         {
             CallUserVideoCall(urlParam("MyFeedChannelID"), urlParam("UserFeedChannelID"), urlParam("FeedID"));
         }
         
     }
     else if (urlParam("Signal").indexOf("LCV") != -1) {
         $(".VideoCallTitle").parent().addClass("hide");
         $("a[href='#forwardmessage']").removeClass("point-flex");
         $("a[href='#forwardmessage']").addClass("d-none");
         $(".LiveNotificationCount").html('<i class="fa fa-circle"></i> Live Video </span>');
         if (urlParam("MyRole") == "Admin") {
             initVideoCall();
             var CallerRole = urlParam("MyRole");
             MyRole = CallerRole;
             var StartDate = urlParam("StartDate");
             $(".VideoCallTitle").html("Live Video");
             $(".timer").html("");
             $("#grapevine_videocall").attr("StartDate", StartDate);
             var mydetail = GetUserName(urlParam("MyFeedChannelID"));
             $(".myimage").attr("src", mydetail.Profile_Pic);
             $("#live_notification").modal("open");
             $("#recording_notification").modal("open");
             $("#recording_notification").css({ "z-index": "1008" });
             $("#live_notification").css({ "z-index": "1008" });
             $("#start-recording").addClass("d-none");
         }
         else
         {
             var CallerRole = urlParam("MyRole");
             MyRole = CallerRole;
             var mydetail = GetUserName(urlParam("MyFeedChannelID"));
             $(".myimage").attr("src", mydetail.Profile_Pic);
             $("#live_notification").modal("open");
             $("#live_notification").css({ "z-index": "1008" });
             $("#grapevine_videocall").modal("open");
             $(".VideoCallTitle").html("Live Video");
             $(".timer").html("");
             $(".AudioOff").addClass("d-none");
             $(".AudioOff").removeClass("point-flex");
             $("#myVideoRinger").addClass("d-none");
             $("#myVideoRingerimg").addClass("d-none");
             $(".VideoOff").addClass("d-none");
             $(".VideoOff").removeClass("point-flex");
             $(".forwardto").addClass("d-none");
             $(".forwardto").removeClass("point-flex");
             $("a[href='#addmediacamra']").removeClass("point-flex");
             $("a[href='#addmediacamra']").addClass("d-none");
             //initVideoCall();
             initVideoCallNew();
             //InitWebRTCForSubscriber();
         }
         
     }
     else if (urlParam("Signal").indexOf("LCA") != -1) {
         $(".LiveNotificationCount").html('<i class="fa fa-circle"></i> Live Audio </span>');
         $("a[href='#addmediacamra']").removeClass("point-flex");
         $("a[href='#addmediacamra']").addClass("d-none");
         $("a[href='#forwardmessage']").removeClass("point-flex");
         $("a[href='#forwardmessage']").addClass("d-none");
         $(".VideoOff").removeClass("point-flex");
         $(".VideoOff").addClass("d-none");
         $(".VideoCallTitle").parent().addClass("hide");
         if (urlParam("MyRole") == "Admin") {

             var mydetail = GetUserName(urlParam("MyFeedChannelID"));
             $("#customer_applicant").val(mydetail.ContactID)
             $("#myVideoRinger").prev().attr("src", mydetail.Profile_Pic);

             $(".myimage").attr("src", mydetail.Profile_Pic);
             initVideoCall();
             var CallerRole = urlParam("MyRole");
             MyRole = CallerRole;
             var StartDate = urlParam("StartDate");
             $(".VideoCallTitle").html("Live Audio");
             $(".timer").html("");
             $("#grapevine_videocall").attr("StartDate", StartDate);
             
             
             $("#live_notification").modal("open");
             $("#recording_notification").modal("open");
             $("#recording_notification").css({ "z-index": "1008" });
             $("#live_notification").css({ "z-index": "1008" });
             $("#start-recording").addClass("d-none");
 
         }
         else {
             var CallerRole = urlParam("MyRole");
             MyRole = CallerRole;
             $("#live_notification").modal("open");
             $("#live_notification").css({ "z-index": "1008" });
             $("#grapevine_videocall").modal("open");
             $(".VideoCallTitle").html("Live Video");
             $(".timer").html("");
             $(".AudioOff").addClass("d-none");
             $(".AudioOff").removeClass("point-flex");
             $("#myVideoRinger").addClass("d-none");
             $("#myVideoRingerimg").addClass("d-none");
             $(".VideoOff").addClass("d-none");
             $(".VideoOff").removeClass("point-flex");
             $(".forwardto").addClass("d-none");
             $(".forwardto").removeClass("point-flex");
        
             var mydetail = GetUserName(urlParam("MyFeedChannelID"));
             $(".myimage").attr("src", mydetail.Profile_Pic);
             //initVideoCall();
             initVideoCallNew();
             //InitWebRTCForSubscriber();
         }




     }
     else if (urlParam("Signal").indexOf("MEET") != -1) {
         $("#grapevine_livemeeting").modal("open");
         $("#grapevine_livemeeting_controller").modal("open");
         $(".VideoCallTitle").parent().addClass("hide");
         var CallerRole = urlParam("MyRole");
         MyRole = CallerRole;
         var StartDate = urlParam("StartDate");
         $(".VideoCallTitle").html("Meeting");
         $(".timer").html("");
         $("#grapevine_livemeeting").attr("StartDate", StartDate);
         var mydetail = GetUserName(urlParam("MyFeedChannelID"));
         $(".myimage").attr("src", mydetail.Profile_Pic);
         $("#live_notification").modal("open");
         $("#recording_notification").modal("open");
         $("#recording_notification").css({ "z-index": "1008" });
         $("#live_notification").css({ "z-index": "1008" });
       
         $("#start-recording").addClass("d-none");
         if (CallerRole == "Admin" || CallerRole == "Publisher") {
             initVideoCall();
             if (CallerRole == "Publisher") {
                
            
                 $(".forwardto").removeClass("point-flex");
                 $(".forwardto").addClass("d-none");
             }
         }
         else {
             var mydetail = GetUserName(urlParam("MyFeedChannelID"));
             sampleimg.src = mydetail.Profile_Pic;
             $("#Flip_Camera_Meeting").removeClass("point-flex");
             $("#Flip_Camera_Meeting").addClass("d-none");
             $(".AudioOff").removeClass("point-flex");
             $(".AudioOff").addClass("d-none");
             $(".VideoOff").removeClass("point-flex");
             $(".VideoOff").addClass("d-none");
             $(".forwardto").removeClass("point-flex");
             $(".forwardto").addClass("d-none");
             initVideoCallNew();
         }
     }
      
 })

pubnub = new PubNub({
    publishKey: 'pub-c-08e3ac34-7c3e-46ea-be2e-ae7b94b2ac1d',
    subscribeKey: 'sub-c-d582c810-2da1-11ea-9e12-76e5f2bf83fc',
    uuid: urlParam("MyFeedChannelID")
});


$(document).on("click", ".SendMessageToLive", function () {
    var VideoType = urlParam("Signal");

    var value = $("#MessageText").val();
    if (VideoType.indexOf("LCV") != -1 || VideoType.indexOf("LCA") != -1) {
        value = $("#LiveCommentText").val();
    }
    var pubnubchannel = "";
    var FeedChannelID = "";
    var User_FeedChannelID = "";
    var FeedObjectTypeID = "1";
    var FeedObjectFilePath = "";
    var FeedByID = "1";
    var FeedVisibilityID = "4";
    var ApplicationFeedEventType_ID = "1";
    var Target_ID = "1";
    var BOTID = "0";
    var FeedByContactid = "";
    var Type = "MeesageFeed";
    var CommentID = "0";
    var FeedID = globalChannel.split("-");
    FeedID = FeedID[2];
    var ReplyCommentID = "0";
    
    if (VideoType.indexOf("!101.VCS") != -1) {
        $.each(ConnectedUsers, function (i) {
            FeedChannelID = ConnectedUsers[i].UserUUID;
            User_FeedChannelID = ConnectedUsers[i].UserUUID;
            if (value.trim() != "") {
               
                Insert_Feed_Post(FeedChannelID, value, "1", "1", "4", $("#customer_applicant").val(), FeedID);
            }
            
        });
    }
    else if (VideoType.indexOf("LCV") != -1 || VideoType.indexOf("LCA") != -1) {
        ReplyCommentID = $(this).attr("CommentID");
        if (ReplyCommentID == undefined) {
            ReplyCommentID = "0";
        }
        else {
            value = $(".ReplyOnCommentText").val();
        }
        if (value.trim() != "") {
           
            CommentID = InsertComment(FeedID, value, ReplyCommentID);
        }
        
        //GetLiveAllComments1(FeedID);
    }
    if (value.trim() != "") {
        if (ReplyCommentID != "0") {
            value = "reply!" + value + "!" + CommentID;
        }
        else {
            value = value + "!" + CommentID;
        }
      
        const messageToSend = value.replace(/\r?\n|\r/g, '');
        
        //const trimmed = messageToSend.replace(/(\s)/g, '');

        sendMessage(messageToSend);
        $("#MessageText").val("");
        $("#LiveCommentText").val("");
        $(".ReplyOnCommentText").val("");
    }
  
});
$(document).on("click", ".ReplyOnComment", function () {
    var CommentID = $(this).attr("CommentID");
    var userName = $(this).attr("userName");
    $(".ReplyTouser").html("Replying to " + userName);
    $("#comment_reply").find(".SendMessageToLive").attr("CommentID", CommentID);
    var FeedID = UrlFeedID;
    GetLiveAllComments1(FeedID, CommentID);
    $("#floatlivemessages").modal("close");
});
$(document).on("touchend", ".like_live_comments", function () {
    var FeedLikeTypeID = $(this).parent().attr("liketypeid");
    var CommentID = $(this).parent().attr("CommentID");
    var FeedID = UrlFeedID;
    var icon = $(this).parent().attr("icon");
    var icontext = $(this).parent().attr("reaction_name");
    $.ajax({
        type: "GET",
        url: "/workplace/crm_Insert_Feed_Likes",
        data: { FeedID: FeedID, CommentID: CommentID, FeedLikeTypeID: FeedLikeTypeID, ObjectID: "0" },
        async: false,
        success: function (response) {
            sendMessage("reaction!" + CommentID + "!" + icon + "!" + icontext);

        }
    });
});


$(document).on("click", ".like_live_post", function () {
    var LikeTypeID = $(this).attr("LikeTypeID");
    var LikeIcon = $(this).attr("LikeIcon");
    var LikeDescription = $(this).attr("LikeDescription");
    crm_Insert_Feed_Likes_Live(UrlFeedID, "0", LikeTypeID, LikeIcon, LikeDescription);
})

function crm_Insert_Feed_Likes_Live(FeedID, CommentID, FeedLikeTypeID, icon, icontext) {
    $.ajax({
        type: "GET",
        url: "/workplace/crm_Insert_Feed_Likes",
        data: { FeedID: FeedID, CommentID: CommentID, FeedLikeTypeID: FeedLikeTypeID, ObjectID: "0" },
        async: false,
        success: function (response) {

            sendMessage("reaction!" + CommentID + "!" + icon + "!" + icontext + "!" + FeedID);

        }
    });
}

function GetLiveAllComments1(FeedID, CommentID) {
    $.ajax({
        type: "GET",
        url: "/workplace/LiveStream_Comment",
        data: { FeedID: FeedID, CommentID: CommentID },
        async: false,
        success: function (response) {
            $("#LiveCommentsReply").html(response);
        }
    })
}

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
};


//function SendMessage(pubnubchannel, url, FeedID) {
//    var value = "";
//    if (url.trim() != "") {
//        value = url;
//    }
//    else {
//        value = input.value;
//    }
//    pubnub.subscribe({ channels: [pubnubchannel], withpresence: true });
//    pubnub.publish({
//        message: FeedID + "~" + value,
//        channel: pubnubchannel,
//        storeinhistory: true,
//        ttl: 24
//    });


//}
// This PubNub listener powers the text chat and online user list population.
pubnub.addListener({
    message: function (event) {
        console.log("channel from video call js", event.channel);
        // Render a global chat message in the UI
        if (event.channel === globalChannel) {
            renderMessage(event);
        }
        var FeedChannelID = $(".AudioOff").attr("fromUUid");

        var user_FeedChannelID = urlParam("MyFeedChannelID");
        if (event.message == "Flip Camera" || event.callId == user_FeedChannelID) {
            remoteVideo.srcObject = event.remoteDescription;
        }
    },
    signal: function (s) {
        var message = s.message.split(".");
        if (globalChannel == s.channel)
        {
            if (message[0] == "#504") {
                $("#live_call_ended").modal("open");
                $("#CalltypeHtml").html("Meeting is not started yet.");
            }
            if (message[0] == "#502" && message[1] == pubnub.getUUID()) {
                MyVideoStream.getAudioTracks()[0].enabled = !MyVideoStream.getAudioTracks()[0].enabled;
                if (message[2] == "1") {
                    $(".AudioOff").addClass("d-none");
                    $(".AudioOff").removeClass("point-flex");
                }
                else
                {
                    $(".AudioOff").removeClass("d-none");
                    $(".AudioOff").addClass("point-flex");
                }
            }
            if ((message[1] == "VCS" || message[1] == "ACS") && message[2] == pubnub.getUUID()) {
                let username = GetUserName(s.publisher);
                if (!$("#videocallring").hasClass("open") && !$("#grapevine_videocall_controller").hasClass("open")) {
                    $("#videocallring").attr("calltype", "Video");
                    $(".AudioOff").attr("fromUUid", s.publisher);
                    $(".VideoOff").attr("fromUUid", s.publisher);
                    $(".SpeakerOff").attr("fromUUid", s.publisher);
                    incomingVideoCall(username);

                }

            }


            if ((message[1] == "VCA" || message[1] == "ACA") && message[2] == CallerFeedChannelID) {
              


                $("#videocallring").modal("close");
                $("#grapevine_videocall").modal("open");
                $("#grapevine_videocall_controller").modal("open");
                $("#grapevine_videocall_reciver").modal("close");
                isAccepted = true;

                pubnub.subscribe({ channels: [globalChannel, 'grapevine-channel'], withpresence: true });
                $(".AudioOff").attr("fromUUid", CallerFeedChannelID);
                $(".VideoOff").attr("fromUUid", CallerFeedChannelID);
                $(".SpeakerOff").attr("fromUUid", CallerFeedChannelID);

                if (message[1] == "ACA") {
                    $("a[href='#addmediacamra'").removeClass("point-flex");
                    $("a[href='#addmediacamra'").addClass("d-none");
                    $(".VideoOff").removeClass("point-flex");
                    $(".VideoOff").addClass("d-none");
                }
                else {
                    $("a[href='#addmediacamra'").addClass("point-flex");
                    $("a[href='#addmediacamra'").removeClass("d-none");
                    $(".VideoOff").addClass("point-flex");
                    $(".VideoOff").removeClass("d-none");
                }


                $(".AudioOff").addClass("point-flex");
                $(".AudioOff").removeClass("d-none");

                $(".SpeakerOff").addClass("point-flex");
                $(".SpeakerOff").removeClass("d-none");
                $("#MinimizeScreen").addClass("point-flex");
                $("#MinimizeScreen").removeClass("d-none");
                $(".ShareFeed").addClass("point-flex");
                $(".ShareFeed").removeClass("d-none");
                $(".forwardto").addClass("point-flex");
                $(".forwardto").removeClass("d-none");
                $("#start-recording").addClass("point-flex");
                $("#start-recording").removeClass("d-none");
                $("#Slidervideos").removeClass("d-none");
                window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";


            }

            if (message[1] == "AC" && message[2] == pubnub.getUUID()) {
                $("#grapevine_videocall").modal("open");
                $("#grapevine_videocall_reciver").modal("close");
                $("#grapevine_videocall_controller").modal("open");
                $(".timer").html("Connecting");
            }
            if ((message[1] == "VCR" || message[1] == "ACR") && message[2] == CallerFeedChannelID) {
                var FormatText = "";
                if (message[1] == "ACR") {
                    FormatText = "AudioCall-Denied";
                }
                else {
                    FormatText = "VideoCall-Denied";
                }
                $("#videocallring").modal("close");

                if (MyVideoStream.getVideoTracks().length > 0) {
                    MyVideoStream.getVideoTracks()[0].enabled = false;
                }
                if (MyVideoStream.getAudioTracks().length > 0) {
                    MyVideoStream.getAudioTracks()[0].enabled = false;
                }
                if (MyRole == "Admin") {
                    Insert_Feed_Post(CallerFeedChannelID, FormatText, "1", "2", "4", $("#customer_applicant").val(), UrlFeedID);
                }
                else if (MyRole == "Publisher" || MyRole == "Subscriber") {
                    if ($("#grapevine_videocall_reciver").hasClass("open")) {
                        $("#live_call_ended").modal("open");
                        $("#CalltypeHtml").html("Video call ended.");
                        window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
                    }
                    
                }
            }
            if (message[1] == "LCV" && message[2] != pubnub.getUUID()) {
                if (MyRole == "Admin") {
                    //JoinRequest(pubnub, message[2]);
                }

            }
            if (message[1] == "LR" && message[3] == pubnub.getUUID()) {
                //MyRole = "Subscriber";
                MyRelayUUID = message[2];
                //var newStream = new MediaStream();
                webRtcPhone.JoinCall(message[2], {
                    myStream: MyVideoStream

                });

            }


        }
       
   
    },
    status: function (statusEvent) {
        if (statusEvent.category === "PNConnectedCategory") {
            pubnub.setState({
                state: {
                    name: username
                },
                channels: [globalChannel],
                uuid: urlParam("MyFeedChannelID")
            });

            pubnub.hereNow({
                channels: [globalChannel],
                includeUUIDs: true,
                includeState: true
            },
            (status, response) => {
            });
        }
    },
    presence: (status, response) => {
        if (status.error) {
            console.error(status.error);
        } else if (status.channel === globalChannel) {
            if (status.action === "join") {
                if (urlParam("Signal").indexOf("LCV") != -1 || urlParam("Signal").indexOf("LCA") != -1 || urlParam("Signal").indexOf("MEET") != -1) {
                    clearTimeout(joinedpeopleinterval);
                    
                    if (status.uuid != pubnub.getUUID()) {
                        SubscriberObjects.push(status.uuid);
                        var UserDetail = GetUserName(status.uuid);
                        $("#JoinedPersons").append("<div class='bold_ex white-text f15px shadow_text_black'>" + UserDetail.full_name + " Joined</div>");
                        if (urlParam("Signal").indexOf("MEET") != -1) {
                            $("#JoinedDetail").append("<div class='mw40 w50px-im center-align white-text brds5px  bg_tran_black_light padding5px  mr5px'> " +

                    "<a href='#!'  FeedChannelID='" + status.uuid + "' class='topleft0px absolute shadow_text_black bold point-flex white-text material-icons f13px' zms>close</a>" +
                            " <img src='" + UserDetail.Profile_Pic + "' class='coversize vam box35px circle'>" +
                   " <div class='text_ellipse1lines f13px '>" + UserDetail.full_name + "</div> " +
                    "<div class='cr_toggle box30px point-flex waves-effect circle mauto'><input type='checkbox'  FeedChannelID='" + status.uuid + "' class='cr_input MuteMeetingUser'><div class='cr_default'><i class='material-icons f20px'>volume_off</i></div> <div class='cr_active'><i class='material-icons f20px'>volume_up</i></div> </div> " +
                "</div>")
                        }
                        else {
                            $("#JoinedDetail").append('  <a href="#!" FeedChannelID="' + status.uuid + '" class="mw30 w50px-im center-align white-text brds5px padding5px bg_tran_black_light  mr5px">' +
                                              '<img src="' + UserDetail.Profile_Pic + '" class="coversize vam box30px circle">' +
                                              '<div class="text_ellipse1lines f13px ">' + UserDetail.full_name + '</div>' +
                                          '</a>');
                        }
                      
                        if (status.occupancy != undefined) {
                            $(".LiveNotificationCount").html("<i class='fa fa-circle'></i> Live (" + (parseInt(status.occupancy) - 1) + " joined)");
                        }
                        
                         $("#addjoin").modal("open");
                    StartJoinedInterval();
                    }
                }
                
                
                // addToOnlineUserList(status, response);
            } else if (status.action === "state-change") {
                //addToOnlineUserList(status, response);
            } else if (status.action === "leave") {
                if (urlParam("Signal").indexOf("LCV") != -1 || urlParam("Signal").indexOf("LCA") != -1 || urlParam("Signal").indexOf("MEET") != -1) {
                    clearTimeout(joinedpeopleinterval);
                    var UserDetail = GetUserName(status.uuid);
                    $("#JoinedPersons").append("<div class='bold_ex white-text f15px shadow_text_black'>" + UserDetail.full_name + " Left</div>");
                    $("#JoinedDetail").find("a[FeedChannelID='" + status.uuid + "']").remove();
                    if (status.occupancy != undefined) {
                        $(".LiveNotificationCount").html("<i class='fa fa-circle'></i> Live (" + (parseInt(status.occupancy) - 1) + " joined)");
                    }
                    $("#addjoin").modal("open");
                    StartJoinedInterval();
                }
                //removeFromOnlineUserList(status.uuid);
            } else if (status.action === "timeout") {
                //removeFromOnlineUserList(response.uuid);
            }
        }
    }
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
//$("body").on("click", ".dbclick", function () {
//    var UUID = $(this).attr("FeedChannelID");
//    var Role = $(this).attr("Role");
//    var photo = $(this).attr("photo");
//    alert("double");
//    $(".UserToDisconnectImage").attr("src", photo);
//    $("#DisconnectUserFromMeet").attr("FeedChannelID", UUID);
//    $("#DisconnectUserFromMeet").attr("Role", Role);


//    $("#disconnectuser_confirm").modal("open");
//});

$(document).on("click", "#VideoCloseByNotify,#CloseByNotify", function () {
    $("#AddNewUser").modal("close");
    window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
    if (urlParam("PageFrom") == "Android") {
        window.location.href = "/workplace/Index";
    }
});
$(document).on("click", ".DisconnectUser", function () {
    var UserFeedChannelID = $(this).attr("FeedChannelID");
    var signal = "";
    if (urlParam("Signal").indexOf("!101.VCS") != -1 || urlParam("Signal").indexOf("!201.ACS") != -1) {
        if (urlParam("Signal").indexOf("!101.VCS") != -1) {
            signal = "#103.VCR." + UserFeedChannelID;
            crm_insert_feed_call_Messages("103", UserFeedChannelID, pubnub.getUUID());
        }
        else {
            signal = "#203.ACR." + UserFeedChannelID;
            crm_insert_feed_call_Messages("203", UserFeedChannelID, pubnub.getUUID());
        }
    }
    pubnub.signal({
        channels: [globalChannel, "grapevine-channel"],
        message: signal
    });

    $("#AddNewUser").modal("close");
    window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";

});


$(document).on("click", "#DisconnectUserFromMeet", function () {
    var UUID = $(this).attr("FeedChannelID");
    var Role = $(this).attr("Role");
    var RoleID = "1";
    if (Role == "Subscriber") {
        RoleID = "2";
    }
    var Signal = "#503." + UrlFeedID + "." + UUID + "." + RoleID
    pubnub.signal({
        channel: 'grapevine-channel',
        message: Signal
    });
    $(".DisconnectMeetingUser[FeedChannelID='" + UUID + "']").parent().remove();
})
$(document).on("click", ".DisconnectMeetingUser", function () {
    if ($(this).hasClass("dbclick")) {
        var UUID = $(this).attr("FeedChannelID");
        var Role = $(this).attr("Role");
        var RoleID = "1";
        if (Role == "Subscriber") {
            RoleID = "2";
        }
        var Signal = "#503." + UrlFeedID + "." + UUID + "." + RoleID
        pubnub.signal({
            channel: 'grapevine-channel',
            message: Signal
        });
        $(".DisconnectMeetingUser[FeedChannelID='" + UUID + "']").parent().remove();
    }
    else
    {
        var mute = "";
        var checked = $(this).parent().find(".MuteMeetingUser").prop("checked");
        $(this).parent().find(".MuteMeetingUser").prop("checked", !checked);
         checked = $(this).parent().find(".MuteMeetingUser").prop("checked");
        if (checked) {
            mute = "Mute";
        }
        else {
            mute = "UnMute";
        }
        var UUID = $(this).attr("FeedChannelID");
        var Role = $(this).attr("Role");

        var RoleID = "1";
        if (Role == "Subscriber") {
            RoleID = "2";
        }
        var Signal = "#502." + UUID + "."

        if (mute == "UnMute") {
            mute = "Mute";
            Signal = Signal + "1";
            $(this).attr("mute", mute);
        }
        else if (mute == "Mute") {
            mute = "UnMute";
            Signal = Signal + "0";
            $(this).attr("mute", mute);
        }
        pubnub.signal({
            channel: globalChannel,
            message: Signal
        });
    }
    

    //$(this).parent().remove();
})

$(document).on("click", ".GetAllMeetingUsers", function () {
    $("#JoinedDetail").html("");
    pubnub.hereNow({
        channels: [globalChannel],
        includeUUIDs: true,
        includeState: true
    },
        (status, response) => {
            var result = response.channels[globalChannel];
            $.each(result.occupants, function (i) {
                var uuid = result.occupants[i].uuid;
                var Role = result.occupants[i].state.Role;
                var UserDetail = GetUserName(uuid);
                if (uuid != pubnub.getUUID()) {
                    if (urlParam("Signal").indexOf("MEET") != -1 || urlParam("Signal").indexOf("LCV") != -1 || urlParam("Signal").indexOf("LCA") != -1) {
                        var JoinUser = "<div class='mw50 w66px relative center-align white-text brds5px  bg_tran_black_light padding5px  mr5px overflow_hidden'>" +
                    "<a href='#!' FeedChannelID='" + uuid + "' Role='" + Role + "' photo='" + UserDetail.Profile_Pic + "' class='absolute multiclick topleft0px wh100 z12 DisconnectMeetingUser'></a>" +
                    "<img src='" + UserDetail.Profile_Pic + "' class='coversize vam brds5px box50px'>" +
                    "<div class='text_ellipse1lines f13px '>" + UserDetail.full_name + "</div>" +
                    "<div class='absolute  topleft0px wh100'>" +
                        "<div class='cr_toggle   point-flex wh100'>";

                        if (Role != "Admin") {
                            JoinUser = JoinUser + " <input type='checkbox' Role='" + Role + "' FeedChannelID='" + uuid + "' class='cr_input MuteMeetingUser'>" +
                           " <div class='cr_default absolute topleft0px'><i class='material-icons shadow_text_black f17px'>mic_off</i> </div>" +
                           " <div class='cr_active absolute topleft0px  '><i class='material-icons f17px shadow_text_black'>mic</i> </div>" +
                            "<div class='cr_default'><i class='material-icons box40px bg_tran_black point-flex circle f30px shadow_text_black re_scale'>mic_off</i> </div>" +
                           " <div class='cr_active '><i class='material-icons box40px bg_tran_black point-flex circle f30px shadow_text_black re_scale'>mic</i> </div>";
                        }
                        JoinUser = JoinUser + " </div>" +
                   " </div>" +
                "</div>";

                        $("#JoinedDetail").append(JoinUser);
                        //            $("#JoinedDetail").append("<div class='mw40 w50px-im center-align white-text brds5px  bg_tran_black_light padding5px  mr5px'> " +

                        //    "<a href='#!'  FeedChannelID='" + uuid + "' Role='" + Role + "' class='topleft0px absolute shadow_text_black bold point-flex white-text material-icons f13px DisconnectMeetingUser' zms>close</a>" +
                        //            " <img src='" + UserDetail.Profile_Pic + "' class='coversize vam box35px circle'>" +
                        //   " <div class='text_ellipse1lines f13px '>" + UserDetail.full_name + "</div> " +
                        //    "<div class='cr_toggle box30px point-flex waves-effect circle mauto'>" +
                        //    "<input type='checkbox' Role='" + Role + "' FeedChannelID='" + uuid + "' class='cr_input MuteMeetingUser'>" +
                        //    "<div class='cr_default'><i class='material-icons f20px'>volume_off</i></div> <div class='cr_active'><i class='material-icons f20px'>volume_up</i></div> </div> " +
                        //"</div>");
                    }

                }
            });


        });
});

var joinedpeopleinterval;
function StartJoinedInterval() {
     joinedpeopleinterval = setTimeout(function () {
        // method to be executed;
        $("#addjoin").modal("close");
    }, 10000);
}


clearInterval(interval);

pubnub.subscribe({
    channels: [globalChannel,'grapevine-channel'],
    withPresence: true
});
let shouldFaceUser =true;


const closeVideoEventHandler = (event) => {
    acceptcount = 0;
    clearTimeout(noVideoTimeout);
   // disconnects the current phone call

  
    peerStream = null;
    if (urlParam("Signal").indexOf("LCV") != -1 || urlParam("Signal").indexOf("LCA") != -1) {
        var FeedID = urlParam("FeedID");
        var FeedText = "";
        if (MyRole == "Admin") {
            //$(".pageloader").addClass("showloader");
           // StopeRecording();
            $.each(ConnectedUsers, function (i) {
                   
                webRtcPhone.disconnect(ConnectedUsers[i].UserUUID);
            });
            //pubnub.unsubscribe({ channels: [globalChannel] });
            
            var StartDate = $("#grapevine_videocall").attr("StartDate");
            var EndDate = today.toShortFormat();

            var FormatAmPm = formatAMPM(new Date());
            EndDate = EndDate + " " + FormatAmPm;
            var FeedText = "Stop Live Video";
            var Description = urlParam("LiveSessionDescription");
            if (urlParam("Signal").indexOf("LCA") != -1) {
                FeedText = "Stop Live Audio";
            }
            var Joined = SubscriberObjects.length;
            Joined = Joined + "!" + Description;
            crm_update_feed(UrlFeedID, "1", "1", FeedText, StartDate, EndDate, Joined, "");
            //pubnub.signal({
            //    channel: 'grapevine-channel',
            //    message: '#500.DISC.' + urlParam("MyFeedChannelID")
            //});
        }
        else {
            $.each(ConnectedUsers, function (i) {

                webRtcPhone.disconnect(ConnectedUsers[i].UserUUID);
            });
            //pubnub.unsubscribe({ channels: [globalChannel] });
            //pubnub.signal({
            //    channel: 'grapevine-channel',
            //    message: '#500.DISC.' + urlParam("MyFeedChannelID")
            //});
        }
        if (MyVideoStream.getVideoTracks().length > 0) {
            MyVideoStream.getVideoTracks()[0].enabled = false;
        }
        if (MyVideoStream.getAudioTracks().length > 0) {
            MyVideoStream.getAudioTracks()[0].enabled = false;
        }
        
 
        
    }
    else {
        if ($("#grapevine_videocall").hasClass("open")) {
            var signal = "";
            if (urlParam("Signal").indexOf("!101.VCS") != -1 || urlParam("Signal").indexOf("!201.ACS") != -1) {
                if (urlParam("Signal").indexOf("!101.VCS") != -1) {
                    signal = "#103.VCR." + urlParam("UserFeedChannelID");
                    crm_insert_feed_call_Messages("103", urlParam("UserFeedChannelID"), pubnub.getUUID());
                }
                else {
                    signal = "#203.ACR." + urlParam("UserFeedChannelID");
                    crm_insert_feed_call_Messages("203", urlParam("UserFeedChannelID"), pubnub.getUUID());
                }
            }
            pubnub.signal({
                channel: globalChannel,
                message: signal
            });
            window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
        }
        else {
            $.each(ConnectedUsers, function (i) {

                webRtcPhone.disconnect(ConnectedUsers[i].UserUUID);
                if (MyVideoStream.getVideoTracks().length > 0) {
                    MyVideoStream.getVideoTracks()[0].enabled = false;
                }
                if (MyVideoStream.getAudioTracks().length > 0) {
                    MyVideoStream.getAudioTracks()[0].enabled = false;
                }
                //pubnub.unsubscribe({ channels: [globalChannel] });
                //pubnub.signal({
                //    channel: 'grapevine-channel',
                //    message: '#500.DISC.' + urlParam("MyFeedChannelID")
                //});

                if (urlParam("PageFrom") == "Android") {
                    window.location.href = "/workplace/Index";
                }
            });


        }
         
    }
  
    $("#fromUuid").val("");
}


closeVideoButton.addEventListener('click', closeVideoEventHandler);
closeMeetingVideoButton.addEventListener('click', closeVideoEventHandler);
closeAudioButton.addEventListener('click', closeVideoEventHandler);
closeVideoButton1.addEventListener('click', closeVideoEventHandler);


var bindvideos = 0;
const initWebRtcApp = () => {
    // WebRTC phone object event for when the remote peer's video becomes available.
  
    const onPeerStream = (webRTCTrackEvent) => {
        $("#live_call_ended").modal("close");
        
        
        pagecount = 0;
        var AllStreams = webRTCTrackEvent.streams;

        $.each(AllStreams, function (i) {
            var stream = AllStreams[i];
            var tracks = stream.getTracks();
            console.log("OnPeerStream", tracks);
            console.log("OnPeerStream", stream.id);
            if (ConnectedUsers.length > 0) {
                var index = ConnectedUsers[0].StreamerDetails.findIndex(x=>x.StreamID == stream.id);
                if (index != -1) {
                    index = ConnectedUsers[0].Stream.findIndex(x=>x.id == stream.id);
                    if (index == -1) {
                        ConnectedUsers[0].Stream.push(stream);
                    }
                    else {
                        if (window.stream) {
                            window.stream.getTracks().forEach(track => {
                                track.stop();
                            });
                        }
                        ConnectedUsers[0].Stream[index] = stream;
                    }
                }
                if (urlParam("Signal").indexOf("MEET") != -1 && i==0) {
                    index = ConnectedUsers[0].Stream.findIndex(x=>x.id == stream.id);
                    if (index == -1) {
                        ConnectedUsers[0].Stream.push(stream);
                    }
                }
               
            }
           // var stream = webRTCTrackEvent.streams[0];
            //stream.onremovetrack = (track) => {
            //    var index = ConnectedUsers[0].Stream.findIndex(x=>x.id == stream.id)
            //    if (index != -1) {
            //        ConnectedUsers[0].Stream.splice(index, 1);
            //        ConnectedUsers[0].StreamerDetails.splice(index, 1);
            //        DesignVideoCall();
            //    }
            //    console.log(`${track.kind} track was removed.`);
            //    if (!stream.getTracks().length) {
            //        console.log(`stream ${stream.id} emptied (effectively removed).`);
            //    }
            //};
        });
        
        if (MyRole == "Subscriber" && (urlParam("Signal").indexOf("LCV") != -1 || urlParam("Signal").indexOf("LCA") != -1)) {            
                $("#myVideoRinger").prev().addClass("d-none");
                $("#myVideoRinger").addClass("d-none");
        }
        DesignVideoCall();
            pubnub.hereNow({
                channels: [globalChannel],
                includeUUIDs: true,
                includeState: true
            },
        (status, response) => {
            var totalOccupancy = response.channels[globalChannel].totalOccupancy;
            clearTimeout(joinedpeopleinterval);
            if (totalOccupancy != undefined) {
                $(".LiveNotificationCount").html("<i class='fa fa-circle'></i> Live (" + (parseInt(totalOccupancy) - 1) + " joined)");
            }
            
               
        });
       
       
        //peerStream = webRTCTrackEvent.streams[0];
      
        //window.peerStream = peerStream;
      
      
    };
  
    // WebRTC phone object event for when a remote peer attempts to call you.
    const onIncomingCall = (fromUuid) => {
        let username = GetUserName(fromUuid);
        $("#fromUuid").val(fromUuid);
        var calltype = urlParam("CallType");
        //$("#videocallring").modal("close");
        var CallerRole = urlParam("MyRole");
        var Signal = urlParam("Signal");
        if (MyRole != "Admin") {
            if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("LCV") != -1 || Signal.indexOf("LCA") != -1 || Signal.indexOf("!201.ACS") != -1) {
                //alert("Connected");
                $("#grapevine_videocall").modal("open");
                $("#grapevine_videocall_reciver").modal("close");
                $("#grapevine_videocall_controller").modal("open");

               // $("#AllRemoteVideo").prev().addClass("d-none");
               // $("#AllRemoteVideo").removeClass("d-none");

                $("#Slidervideos").prev().addClass("d-none");
               $("#Slidervideos").removeClass("d-none");
                if (Signal.indexOf("!101.VCS") != -1) {
                    $("#myVideoRinger").prev().addClass("d-none");
                    $("#myVideoRinger").removeClass("d-none");
                }
                else if (Signal.indexOf("LCV") != -1) {

                    $("#myVideoRinger").prev().addClass("d-none");
                    $("#myVideoRinger").addClass("d-none");
                }

                else if (Signal.indexOf("!201.ACS") != -1) {
                    $("#myVideoRinger").prev().removeClass("d-none");
                    $("#myVideoRinger").addClass("d-none");
                }
                else if (Signal.indexOf("LCA") != -1) {
                    //$("#AllRemoteVideo").prev().removeClass("d-none");
                    //$("#AllRemoteVideo").addClass("d-none");

                    $("#Slidervideos").parent().prev().removeClass("d-none");
                    $("#Slidervideos").addClass("d-none");
                    $("#myVideoRinger").prev().addClass("d-none");
                    $("#myVideoRinger").addClass("d-none");
                }

            }
            else if (Signal.indexOf("MEET") != -1) {
                $("#grapevine_livemeeting").modal("open");
                $("#grapevine_livemeeting_controller").modal("open");
            }
        }
       
        //else {
        //    $("#grapevine_audiocall").modal("open");
        //    $("#grapevine_audiocall_reciver").modal("close");
        //    $("#grapevine_audiocall_controller").modal("open");


        //}
        //noVideoTimeout = setTimeout(noVideo, noVideoTimeoutMS);
        $(".timer").html("");
        
        $(".RecordingTimer").html('<i class="fa fa-circle"></i> Recording');
        clearInterval(timeinterval);
        interval();
        
    };

    // WebRTC phone object event for when the remote peer responds to your call request.
    const onCallResponse = (acceptedCall) => {
        console.log('Call response: ', acceptedCall ? 'accepted' : 'rejected');
        if (acceptedCall) {
         
            $("#videocallring").modal("close");
            var calltype = urlParam("CallType");
            var CallerRole = urlParam("MyRole");
            var Signal = urlParam("Signal");
            if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1) {
                $("#grapevine_videocall").modal("open");
                $("#grapevine_videocall_reciver").modal("close");
                $("#grapevine_videocall_controller").modal("open");

                //$("#AllRemoteVideo").prev().addClass("d-none");
                //$("#AllRemoteVideo").removeClass("d-none");

                $("#Slidervideos").prev().addClass("d-none");
                $("#Slidervideos").removeClass("d-none");
                $("#myVideoRinger").prev().addClass("d-none");
                $("#myVideoRinger").removeClass("d-none");
            }
            else if (Signal.indexOf("LCV") != -1) {
                $("#grapevine_videocall").modal("open");
                $("#grapevine_videocall_reciver").modal("close");
                $("#grapevine_videocall_controller").modal("open");


                //$("#AllRemoteVideo").prev().addClass("d-none");
                //$("#AllRemoteVideo").removeClass("d-none");

                $("#Slidervideos").prev().addClass("d-none");
                $("#Slidervideos").removeClass("d-none");
                $("#myVideoRinger").prev().addClass("d-none");
                $("#myVideoRinger").addClass("d-none");
            }
            else if (Signal.indexOf("LCA") != -1) {
                $("#grapevine_videocall").modal("open");
                $("#grapevine_videocall_reciver").modal("close");
                $("#grapevine_videocall_controller").modal("open");

                //$("#AllRemoteVideo").prev().removeClass("d-none");
                //$("#AllRemoteVideo").addClass("d-none");

                $("#Slidervideos").prev().removeClass("d-none");
                $("#Slidervideos").addClass("d-none");
                $("#myVideoRinger").prev().addClass("d-none");
                $("#myVideoRinger").addClass("d-none");
            }
           
            clearInterval(timeinterval);
            interval();
            //noVideoTimeout = setTimeout(noVideo, noVideoTimeoutMS);
        }
        
      
    };

    // WebRTC phone object event for when a call disconnects or timeouts.
    const onDisconnect = (event) => {
        var response = event;
        acceptcount = 0;
      
        if (urlParam("Signal").indexOf("!101.VCS") != -1 || urlParam("Signal").indexOf("!201.ACS") != -1) {
            console.log('Call disconnected');
            $("#videocallring").modal("close");
            $("#grapevine_videocall").modal("close");
            $("#grapevine_videocall_reciver").modal("close");
            $("#grapevine_videocall_controller").modal("close");
            $("#grapevine_audiocall").modal("close");
            $("#grapevine_audiocall_reciver").modal("close");
            $("#grapevine_audiocall_controller").modal("close");
            $("#fromUuid").val("");
            var TimeDuration = $(".timer").html();
            //pubnub.unsubscribe({ channels: [globalChannel] });
            if (urlParam("MyRole") == "Admin") {
                Insert_Feed_Post(CallerFeedChannelID, "Video Call(" + TimeDuration + ")", "1", "2", "4", $("#customer_applicant").val(), UrlFeedID);
            }
            
            clearInterval(timeinterval);
            $("#fromUuid").val("");
            clearTimeout(noVideoTimeout);

        }
       
       
    };
    window.ismyuuid = pubnub.getUUID();
    // Disconnect PubNub before a user navigates away from the page
    window.onbeforeunload = (event) => {
        //pubnub.unsubscribe({
        //    channels: [globalChannel]
        //});
    };
    
    // WebRTC phone object configuration.
    let config = {
        rtcConfig,
        ignoreNonTurn: false,
        myStream: MyVideoStream,
        onPeerStream,   // is required
        onIncomingCall, // is required
        onCallResponse, // is required
        onDisconnect,// is required
        
        pubnub          // is required
    };

    webRtcPhone = new WebRtcPhone(config);
    WebrtcConnected = webRtcPhone;
};



// =-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=
// UI Render Functions
// =-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=


function incomingCall1(name) {
    return new Promise((resolve) => {

        resolve(true);

    })
}
function incomingVideoCall(name) {
        
        $(".gotofeedsgroup[type=videocallbutton]").attr("FeedChannelLogo",name.Profile_Pic);
        $(".gotofeedsgroup[type=videocallbutton]").attr("FeedChannelGroupID",name.ContactID);
        $(".gotofeedsgroup[type=videocallbutton]").attr("FeedChannelID",name.FeedChannelID);
        $(".gotofeedsgroup[type=videocallbutton]").attr("FeedChannelTitle", name.full_name);
        $(".gotofeedsgroup[type=videocallbutton]").attr("FeedChannelBanner", name.Cover_Photo);
        $("#grapevine_videocall").modal("open");
        $("#grapevine_videocall_reciver").modal("open");
        $('.timer').html("Incoming");


        //$("#AllRemoteVideo").prev().removeClass("d-none");
        //$("#AllRemoteVideo").prev().attr("src", name.Profile_Pic);
        //$("#AllRemoteVideo").addClass("d-none");

        $("#Slidervideos").prev().removeClass("d-none");
        $("#Slidervideos").prev().attr("src", name.Profile_Pic);
        $("#Slidervideos").addClass("d-none");
        callFromSpan.innerHTML = name.full_name;
        $("#CallerImage").attr("src", name.Profile_Pic);
       
        $("#myVideoRinger").prev().removeClass("d-none");
        $("#myVideoRinger").addClass("d-none");
        if (urlParam("Signal").indexOf("!201.ACS") != -1) {
            $("#accept-call").html("<i class='material-icons'>call</i>");
        }
    
}

rejectCallButton.onclick = function () {
    $("#grapevine_videocall").modal("close");
    $("#videocallring").modal("close");
    var FeedChannelID = urlParam("UserFeedChannelID");
    //$("#grapevine_videocall").modal("close");

    if (urlParam("Signal").indexOf("!101.VCS") != -1) {
        signal = "#103.VCR." + FeedChannelID;
        crm_insert_feed_call_Messages("103", FeedChannelID, pubnub.getUUID());
    }
    else {
        signal = "#203.ACR." + FeedChannelID;
        crm_insert_feed_call_Messages("203", FeedChannelID, pubnub.getUUID());
    }

    pubnub.signal({
        channel: globalChannel,
        message: signal
    });

    if ($("#user_name").val() != name.full_name) {
        M.toast({ html: "Call Rejected" }, 1000);
    }
    //resolve(false);
}
rejectmsgCallButton.onclick = function () {
    $("#grapevine_videocall").modal("close");
    $("#videocallring").modal("close");

    if ($("#user_name").val() != name.full_name) {
        M.toast({ html: "Call Rejected" }, 1000);
    }
    var FeedChannelID = urlParam("UserFeedChannelID");
    if (urlParam("Signal").indexOf("!101.VCS") != -1) {
        signal = "#103.VCR." + FeedChannelID;
        crm_insert_feed_call_Messages("103", FeedChannelID, pubnub.getUUID());
    }
    else {
        signal = "#203.ACR." + FeedChannelID;
        crm_insert_feed_call_Messages("203", FeedChannelID, pubnub.getUUID());
    }

    pubnub.signal({
        channel: globalChannel,
        message: signal
    });
}
var acceptcount = 0;
function slideupcallback() {
    if (acceptcount == 0) {
        acceptcount = 1;
        isAccepted = true;
        $("#grapevine_videocall_reciver").modal("close");
        $("#grapevine_videocall_controller").modal("open");
        var FeedChannelID = urlParam("UserFeedChannelID");
        // End an already open call before opening a new one
        var pubnubchannel = "";
        //var FeedChannelID = s.publisher;
        var User_FeedChannelID = urlParam("MyFeedChannelID")
        if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
            pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
        }
        else {
            pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
        }
        pubnub.subscribe({ channels: [globalChannel, 'grapevine-channel'], withpresence: true });
        var constraints = "";
        var video = "";
        if (urlParam("Signal").indexOf("!101.VCS") != -1) {
            $(myVideoRinger).removeClass("d-none");
            $(myVideoRinger).prev().addClass("d-none");
            video = true;
        }
        else if (urlParam("Signal").indexOf("!201.ACS") != -1) {
            $(myVideoRinger).addClass("d-none");
            $(myVideoRinger).prev().removeClass("d-none");
            video = false;
        }
        constraints = {
            audio: {
                autoGainControl: false,
                channelCount: 2,
                echoCancellation: false,
                latency: 0,
                noiseSuppression: false,
                sampleRate: 32000,
                sampleSize: 16,
                volume: 1.0
            },
            //audio:true,
            video: video
        };
        navigator.getUserMedia = navigator.getUserMedia ||
       navigator.webkitGetUserMedia ||
       navigator.mozGetUserMedia;

        if (navigator.getUserMedia) {
            navigator.getUserMedia(constraints,
               function (stream) {
                   //alert(stream.id);
                   //stream.getTracks();
                   //myLocalStreamLabel.unshift({ DeviceID: "0", MediaName: "Default", MediaSourcetype: 0, MediaSTreamID: stream.id, MediaSTream: stream, DefaultMediaStream: "1", Status: "On", NowPlaying: "1", HasItsOwnAudio: "1" });
                   MyVideoStream = stream;
                   myVideoSample.srcObject = stream;
                   myVideoRinger.srcObject = stream;
                   myVideoSample.onloadedmetadata = function (e) {
                       myVideoSample.play();
                   };

                   myVideoRinger.onloadedmetadata = function (e) {
                       myVideoRinger.play();
                       
                      
                   };
                   var UserName = $("#user_name").val();

                   if (InitCount == 0) {
                       InitCount = 1;
                       //let xhr = new XMLHttpRequest();
                       //xhr.onreadystatechange = function ($evt) {
                       //    if (xhr.readyState == 4 && xhr.status == 200) {
                       //        let res = JSON.parse(xhr.responseText);
                       //        turnToken = res.v.iceServers;                               
                       //        rtcConfig.iceServers = [turnToken];                              
                       //        initWebRtcApp();
                       //        console.log("response: ", res);
                               
                       //    }
                       //}
                       //xhr.open("PUT", "https://global.xirsys.net/_turn/grapevine", true);
                       ////xhr.setRequestHeader("Authorization", "Basic " + btoa("grapevine:0eedba1a-80a9-11ea-b035-0242ac130003"));     
                       //xhr.setRequestHeader("Authorization", "Basic " + btoa("grapevine:64d14538-41eb-11eb-9632-0242ac150006"));
                       ////xhr.setRequestHeader("Authorization", "Basic " + btoa("harshit:3eabaaf0-41f1-11eb-8b3f-0242ac150002"));
                       //xhr.setRequestHeader("Content-Type", "application/json");
                       ////xhr.setRequestHeader("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
                       //xhr.send(JSON.stringify({ "format": "urls" }));

                       rtcConfig.iceServers = [turnToken];
                       initWebRtcApp();

                   }
                   var speakermode = "";
                   setTimeout(function run() {
                       if (WebrtcConnected != "") {
                           if (urlParam("Signal").indexOf("!101.VCS") != -1) {
                               pubnub.signal({
                                   channel: globalChannel,
                                   message: "#102.VCA." + pubnub.getUUID()
                               });
                               speakermode = "VCS";
                               pubnub.signal({
                                   channel: "grapevine-channel",
                                   message: "#100." + UrlFeedID + "." + pubnub.getUUID() + "." + 1,

                               });
                               crm_insert_feed_call_Messages("102", FeedChannelID, pubnub.getUUID());
                           }
                           else if (urlParam("Signal").indexOf("!201.ACS") != -1) {
                               speakermode = "ACS";
                               pubnub.signal({
                                   channel: "grapevine-channel",
                                   message: "#200." + UrlFeedID + "." + pubnub.getUUID() + "." + 1,

                               });
                               crm_insert_feed_call_Messages("202", FeedChannelID, pubnub.getUUID());
                               pubnub.signal({
                                   channel: globalChannel,
                                   message: "#202.ACA." + pubnub.getUUID()
                               });
                           }


                           if (MyRole == "") {
                               MyRole = "Publisher";
                           }


                           pubnub.setState({
                               state: {
                                   state: "Busy",
                                   Role: MyRole
                               },
                               channels: [globalChannel],

                           });
                           window.location.href = "intent://StopMediaRingTone~" + speakermode + "#Intent;scheme=http;";

                       }
                       else {
                           setTimeout(run,100);
                       }

                   }, 100);
                
               },
               function (err) {
                   console.log("The following error occurred: " + err.name);
               }
            );
        } else {
            console.log("getUserMedia not supported");
        }
    }
  
}
var hander_leftposvalue;
$(document).on("touchstart", ".handler_area", function () {
    hander_leftposvalue = $(this).position().left
    hander_areawidthvalue = $(this).width() / 2;
    hander_slideuphanderwidth = $(this).find(".slideup_handler").width() / 2;

    hander_leftposvalue = hander_leftposvalue + hander_areawidthvalue - hander_slideuphanderwidth


})
$(document).on("touchmove", ".handler_area", function () {

    var handler_area_toppos = $(this).position().top

    var handler_area_bottompos = handler_area_toppos + $(this).outerHeight();
    var handler_area_maxvalue = handler_area_bottompos - 100
    var movehorz = event.touches[0].clientX;
    var movevert = event.touches[0].clientY;



    if (handler_area_toppos > movevert && handler_area_maxvalue < movevert) {
        $(this).find(".slideup_handler").addClass("orange")

        $(this).find(".slideup_handler").addClass("pauseanimation")
        $(this).find(".slideup_handler").css({ "position": "fixed", "top": movevert, "left": hander_leftposvalue })
    }
    if (handler_area_maxvalue > movevert) {

        $(this).find(".slideup_handler").css({ "position": "", "top": "", "left": "" })
        $(this).find(".slideup_handler").removeClass("pauseanimation orange");

         slideupcallback();
    
    }

})
$(document).on("touchend", ".handler_area", function () {
    $(this).find(".slideup_handler").removeClass("orange");


})


function incomingAudioCall(name) {
    return new Promise((resolve) => {

        acceptAudioCallButton.onclick = function () {
            $("#grapevine_audiocall_reciver").modal("close");
            $("#grapevine_audiocall_controller").modal("open");

            resolve(true);
        }
        rejectmsgCallButton.onclick = function () {
            $("#grapevine_audiocall").modal("close");
            $("#videocallring").modal("close");

            if ($("#user_name").val() != name.full_name) {
                M.toast({ html: "Call Rejected" }, 1000);
            }
            resolve(false);
        }
        rejectAudioCallButton.onclick = function () {
            $("#grapevine_audiocall").modal("close");
            $("#videocallring").modal("close");

            if ($("#user_name").val() != name.full_name) {
                M.toast({ html: "Call Rejected" }, 1000);
            }
            resolve(false);
        }


        $(".gotofeedsgroup[type=videocallbutton]").attr("FeedChannelLogo", name.Profile_Pic);
        $(".gotofeedsgroup[type=videocallbutton]").attr("FeedChannelGroupID", name.ContactID);
        $(".gotofeedsgroup[type=videocallbutton]").attr("FeedChannelID", name.FeedChannelID);
        $(".gotofeedsgroup[type=videocallbutton]").attr("FeedChannelTitle", name.full_name);
        $(".gotofeedsgroup[type=videocallbutton]").attr("FeedChannelBanner", name.Cover_Photo);
        $("#grapevine_audiocall").modal("open");
        $("#grapevine_audiocall_reciver").modal("open");
        $('.timer').html("Incoming");
     
        callAudioFromSpan.innerHTML = name.full_name;
        $("#CallerImage").attr("src", name.Profile_Pic);
        //$("#AllRemoteVideo").prev().attr("src", name.Profile_Pic);

        $("#Slidervideos").prev().attr("src", name.Profile_Pic);
    });
}


function createMessageHTML(messageEvent) {
    const text = messageEvent.message.text;
    const jsTime = parseInt(messageEvent.timetoken.substring(0, 13));
    const dateString = new Date(jsTime).toLocaleString();
    const senderUuid = messageEvent.publisher;
    const senderName = senderUuid === pubnub.getUUID()
        ? username
        : document.getElementById(senderUuid).children[1].innerText;

    const div = document.createElement('div');
    const b = document.createElement('b');

    div.id = messageEvent.timetoken;
    b.innerHTML = `${senderName} (${dateString}): `;

    div.appendChild(b);
    div.innerHTML += text;

    return div;
}


// =-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=
// Utility Functions
// =-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=
function sendMessage(trimmed) {


    if (trimmed.length > 0) {
        pubnub.publish({
            channel: globalChannel,
            message: {
                text: trimmed
            }
        });
    }

    messageInput.value = '';
}
// Sorts sibling HTML elements based on an attribute value
function sortNodeChildren(parent, attribute) {
    const length = parent.children.length;
    for (let i = 0; i < length - 1; i++) {
        if (parent.children[i + 1][attribute] < parent.children[i][attribute]) {
            parent.children[i + 1].parentNode
                .insertBefore(parent.children[i + 1], parent.children[i]);
            i = -1;
        }
    }
}

function noVideo() {
    const message = 'Check your network connection.';
        //'No peer connection made.\n' +
        //'Try adding a TURN server to the WebRTC configuration.';

    if (remoteVideo.paused) {
        if (urlParam("Signal").indexOf("LCV") != -1) {
            //if (MyRole == "Subscriber") {
            //    bindvideos = 0;
            //    initjoin(pubnub, globalChannel);
           
            //}
        }
        else if (urlParam("Signal").indexOf("!101.VCS") != -1) {
            $("#videocallring").modal("close");
            $('.timer').removeClass("d-none");
            $('.timer_count').addClass("d-none");
            $('.timer').html("Reconnecting...");
            $.each(ConnectedUsers, function (i) {

                pubnub.signal({
                    channel: globalChannel,
                    message: "#911.AC." + ConnectedUsers[i].UserUUID
                });

                webRtcPhone.callUser(ConnectedUsers[i].UserUUID, {
                    myStream: MyVideoStream
                });
            });
            $("#grapevine_videocall").modal("open");
            $("#grapevine_videocall_reciver").modal("close");
            $("#grapevine_videocall_controller").modal("open");
            
        }
        
    
    }
}

/**
 * Helper function to make an HTTP request wrapped in an ES6 Promise.
 *
 * @param {String} url URL of the resource that is being requested.
 * @param {String} method POST, GET, PUT, etc.
 * @param {Object} options JSON Object with HTTP request options, "header"
 *     Object of possible headers to set, and a body Object of a request body.
 *
 * @return {Promise} Resolves a parsed JSON Object or String response text if
 *     the response code is in the 200 range. Rejects with response status text
 *     when the response code is outside of the 200 range.
 */
function request(url, method, options) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        let contentTypeIsSet = false;
        options = options || {};
        xhr.open(method, url);

        for (let header in options.headers) {
            if ({}.hasOwnProperty.call(options.headers, header)) {
                header = header.toLowerCase();
                contentTypeIsSet = header === 'content-type' ? true : contentTypeIsSet;
                xhr.setRequestHeader(header, options.headers[header]);
            }
        }

        if (!contentTypeIsSet) {
            xhr.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
            xhr.setRequestHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
        }

        xhr.onload = function () {
            if (xhr.status >= 200 && xhr.status < 300) {
                let response;
                try {
                    response = JSON.parse(xhr.response);
                } catch (e) {
                    response = xhr.response;
                }
                resolve(response);
            } else {
                reject({
                    status: xhr.status,
                    statusText: xhr.statusText,
                });
            }
        };

        xhr.send(JSON.stringify(options.body));
    });
}
function handleError(error) {
   // alert(error.message + "+" + error.name)
    console.log('navigator.MediaDevices.getUserMedia error: ', error.message, error.name);
}



//-------Start Video Recording------////
start_recording.onclick = function () {
    //var RoleID = "0";
    //if (MyRole == "Publisher") {
    //    RoleID = "1";
    //}
    //else {
    //    RoleID = "2";
    //}
    //var message = "#501." + UrlFeedID + "." + urlParam("MyFeedChannelID") + "." + RoleID + ".1.1";

    //pubnub.signal({
    //    channel: "grapevine-channel",
    //    message: message,
    //});
    var myFeedChannelID = urlParam("MyFeedChannelID");
    DisconnectUser(myFeedChannelID);
    //var recordtype = $(this).attr("recordtype");
    //var stream = "";
    //if (recordtype == "Start") {
    //    $("#recording_notification").modal("open");
    //    $(this).attr("recordtype", "Stop");
    //    StartRecording();
    //}
    //else {
    //    $("#recording_notification").modal("close");
    //    $(this).attr("recordtype", "Start");
    //    StopeRecording();
    //}
}

// Store a reference of the preview video element and a global reference to the recorder instance
var recordvideo = document.createElement('video');

//var videoWidth = document.getElementById('video-width').value || 320;
//var videoHeight = document.getElementById('video-height').value || 240;

recordvideo = mergeProps(recordvideo, {
    controls: true,
    muted: true,
    width: remotevideowidth,
    height: remotevideoheight
});
function mergeProps(mergein, mergeto) {
    for (var t in mergeto) {
        if (typeof mergeto[t] !== 'function') {
            mergein[t] = mergeto[t];
        }
    }
    return mergein;
}
var recorder;
var mediaRecorder;
function StartRecording() {
    // Request access to the media devices
    var localstream = [];
    $("#AllRemoteVideo").find("video").each(function (i) {
        if (i == 0) {
            var remotevidstream = document.getElementById("remote-video");
            localstream.push(remotevidstream.srcObject);
        }
        else if (i == 1) {
            var remotevidstream = document.getElementById("remote-video1");
            localstream.push(remotevidstream.srcObject);
        }
        else if (i == 2) {
            var remotevidstream = document.getElementById("remote-video2");
            localstream.push(remotevidstream.srcObject);
        }
        else if (i == 3) {
            var remotevidstream = document.getElementById("remote-video3");
            localstream.push(remotevidstream.srcObject);
        }
    });
    var stream = "";
    if (urlParam("Signal").indexOf("LCV") != -1) {
         stream = localstream[0];
    }
    else
    {
         stream = getMixedMultipleCameras(localstream);
    }
   
    
    
        // Display a live preview on the video element of the page
        setSrcObject(stream, recordvideo);

        // Start to display the preview on the video element
        // and mute the video to disable the echo issue !

        recordvideo.play();
        recordvideo.muted = true;

        // Initialize the recorder
        //recorder = new RecordRTCPromisesHandler(stream, {
        //    mimeType: 'video/webm',
        //    bitsPerSecond: 128000
        //});

    // Start recording the video
         mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.start();
        console.log(mediaRecorder.state);
        console.log("recorder started");


        let chunks = [];

        mediaRecorder.ondataavailable = function (e) {
            chunks.push(e.data);
        }

        mediaRecorder.onstop = function (e) {
            console.log("recorder stopped");

           //const clipName = prompt('Enter a name for your sound clip');

            const clipContainer = document.createElement('article');
            const clipLabel = document.createElement('p');
            const audio = document.createElement('audio');
            const deleteButton = document.createElement('button');

            //clipContainer.classList.add('clip');
            //audio.setAttribute('controls', '');
            //deleteButton.innerHTML = "Delete";
            //clipLabel.innerHTML = clipName;

            //clipContainer.appendChild(audio);
            //clipContainer.appendChild(clipLabel);
            //clipContainer.appendChild(deleteButton);
            

            const blob = new Blob(chunks, { 'type': 'video/webm; codecs=opus' });
            chunks = [];
            invokeSaveAsDialog(blob);
            const audioURL = window.URL.createObjectURL(blob);
            audio.src = audioURL;

          
        }
    //recorder.startRecording().then(function () {

      
    //        console.info('Recording video ...');
    //    }).catch(function (error) {
    //        console.error('Cannot start video recording: ', error);
    //    });

    //    // release stream on stopRecording
    //    recorder.stream = stream;
          // Enable stop recording button

}
function StopeRecording() {
    mediaRecorder.stop();
    console.log(mediaRecorder.state);
    console.log("recorder stopped");
    //recorder.stopRecording().then(function () {
    //    console.info('stopRecording success');

    //    // Retrieve recorded video as blob and display in the preview element
    //    var videoBlob = recorder.getBlob();
    //    var file = recorder.blob;
    //    invokeSaveAsDialog(file);
    //    //recordvideo.src = URL.createObjectURL(videoBlob);
    //    //recordvideo.play();

    //    // Unmute video on preview
    //    recordvideo.muted = false;

    //    // Stop the device streaming
    //    //recorder.stream.stop();

    //}).catch(function (error) {
    //    console.error('stopRecording failure', error);
    //});
}
function invokeSaveAsDialog(file, fileName) {
    if (!file) {
        throw 'Blob object is required.';
    }

    if (!file.type) {
        try {
            file.type = 'video/webm';
        } catch (e) { }
    }

    var fileExtension = (file.type.split(";")[0] || 'video/webm').split('/')[1];

    if (fileName && fileName.indexOf('.') !== -1) {
        var splitted = fileName.split('.');
        fileName = splitted[0];
        fileExtension = splitted[1];
    }

    var fileFullName = (fileName || (Math.round(Math.random() * 9999999999) + 888888888)) + '.' + fileExtension;

    if (typeof navigator.msSaveOrOpenBlob !== 'undefined') {
        return navigator.msSaveOrOpenBlob(file, fileFullName);
    } else if (typeof navigator.msSaveBlob !== 'undefined') {
        return navigator.msSaveBlob(file, fileFullName);
    }
    var formData = new FormData();
    formData.append('video-filename', fileFullName);
    formData.append('video-blob', file);

    var FeedID = globalChannel.split("-");
    FeedID = FeedID[2];
    if (urlParam("Signal").indexOf("LCV") != -1) {
        $.ajax({
            cache: false,
            type: "POST",
            url: '/workplace/UploadLiveFiles?FeedID=' + FeedID + '&type=0&FileName=' + fileFullName,
            data: formData,
            processData: false,
            contentType: false,
            complete: function (response) {
                var FileUrl = response.responseText.replace(/"/g,"");
                var StartDate = $("#grapevine_videocall").attr("StartDate");
                var EndDate = today.toShortFormat();

                var FormatAmPm = formatAMPM(new Date());
                EndDate = EndDate + " " + FormatAmPm;
                var FeedText = "Stop Live Video";
                var Joined = SubscriberObjects.length;
                crm_update_feed(FeedID, "1", "1", FeedText, StartDate, EndDate, Joined, FileUrl);

                $.each(ConnectedUsers, function (i) {

                    if (MyRole == "Admin") {
                        //pubnub.signal({
                        //    channel: 'grapevine-channel',
                        //    message: '#500.DISC.' + ConnectedUsers[i].UserUUID
                        //});

                    }
                    webRtcPhone.disconnect(ConnectedUsers[i].UserUUID);
                });
                //pubnub.unsubscribe({ channels: [globalChannel] });
                //pubnub.signal({
                //    channel: 'grapevine-channel',
                //    message: '#500.DISC.' + urlParam("MyFeedChannelID")
                //});
             
                //pubnub.setState({
                //    state: {
                //        state: "Active"
                //    },
                //    channels: [globalChannel],

                //});

            }
        });
    } else
    {

        var hyperlink = document.createElement('a');
        hyperlink.href = URL.createObjectURL(file);
        hyperlink.target = '_blank';
        hyperlink.download = fileFullName;

        if (!!navigator.mozGetUserMedia) {
            hyperlink.onclick = function () {
                (document.body || document.documentElement).removeChild(hyperlink);
            };
            (document.body || document.documentElement).appendChild(hyperlink);
        }

        var evt = new MouseEvent('click', {
            view: window,
            bubbles: true,
            cancelable: true
        });

        hyperlink.dispatchEvent(evt);

        if (!navigator.mozGetUserMedia) {
            URL.revokeObjectURL(hyperlink.href);
        }
    }
    
}


//-------End Video Recording------////




});

