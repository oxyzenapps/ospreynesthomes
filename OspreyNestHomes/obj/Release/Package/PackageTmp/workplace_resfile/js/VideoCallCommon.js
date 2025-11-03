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
function GetCurrentDateTime() {
    var currentdate = new Date();
    var datetime = "Last Sync: " + currentdate.getDate() + "/"
                    + (currentdate.getMonth() + 1) + "/"
                    + currentdate.getFullYear() + " @ "
                    + currentdate.getHours() + ":"
                    + currentdate.getMinutes() + ":"
                    + currentdate.getSeconds();
    return datetime;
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
var InitCount = 0;
var local_video_height;
var local_video_width;
var captureStreamFrameRate = 20;
var mediaStreamAudioDestinationNode;
var mediaStreamAudioSourceNode;
var anotherMediaStreamAudioSourceNode;
var MyVideoStream;
var PeerMyVideoStream;
var MyRole = "";

const start_recording = document.getElementById('start-recording');
const myVideoSample = document.getElementById('myVideo');
const myVideotag = document.getElementById('myVideo25');

const media_player = document.getElementById('media_player');

const myVideoRinger = document.getElementById('myVideoRinger');

var remoteVideo = document.getElementById('remote-video');
var accept_call = document.getElementById('accept-call');

var closeVideoButton = document.getElementById('close-video');
var disConnect = document.getElementById('disConnect');
var closeMeetingVideoButton = document.getElementById('Meeting-close-video');

const closeAudioButton = document.getElementById('close-audio');
const closeVideoButton1 = document.getElementById('close-video1');
const incomingCallModal = document.getElementById('grapevine_videocall');
const callAudioFromSpan = document.getElementById('audio-call-from');
const callFromSpan = document.getElementById('call-from');
const rejectCallButton = document.getElementById('reject-call');


const rejectmsgCallButton = document.getElementById('reject-call-msg');
const hide = 'hide';

// PubNub Channel for sending/receiving global chat messages
//     also used for user presence with PubNub Presence
var UrlFeedID = urlParam("FeedID");
var URLShared = urlParam("URLShared");
var SharedBy = urlParam("SharedBy");
var Calltype = urlParam("Calltype");
$(".ShareFeed").attr("FeedID", UrlFeedID);
var media_server = urlParam("media_server");
var globalChannel = 'grapevine-webrtc-' + UrlFeedID;
var webRtcPhone;
var peerStream;
var deviceToken = $("#User_DeviceID").val();
//let pubnub;

// An RTCConfiguration dictionary from the browser WebRTC API
// Add STUN and TURN server information here for WebRTC calling
const rtcConfig = {};

let username; // User's name in the app
const turnApiUrl = 'https://ps.pndsn.com/v3/blocks/sub-key/sub-c-d582c810-2da1-11ea-9e12-76e5f2bf83fc/grapevine:0eedba1a-80a9-11ea-b035-0242ac130003';
let noVideoTimeout; // Used for checking if a video connection succeeded
const noVideoTimeoutMS = 5000; // Error alert if the video fails to connect

var remotevideowidth;
var remotevideoheight;

var myvideo = document.getElementById('videoPlayer');
var videoContainer; // object to hold video and associated info
videoContainer = {  // we will add properties as needed
    video: myvideo,
    ready: false,
};
var canvas;
var ctx

    canvas = document.getElementById('MyCanvas');
    ctx = canvas.getContext('2d');
   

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

function playVideo(obj) {


    var reader = new FileReader();
    reader.onload = (function (video) {
        return function (e) {
            video.src = e.target.result;
        };
    })(myvideo);
    reader.addEventListener('load', function () {
        myvideo.play();

    });
    myvideo.onloadedmetadata = function (e) {

    };
    myvideo.addEventListener('play', function () {
        var $this = this; //cache

    }, 0);
    myvideo.oncanplay = readyToPlayVideo;

    reader.readAsDataURL(obj.files[0]);
}
var SharedFile = "";
var myVideomediaimg = document.getElementById("myVideomediaimg");
function readyToPlayVideo(event) { // this is a referance to the video
    // the video may not match the canvas size so find a scale to fit

    var width = "";
    var height = "";
    if (SharedFile == "Audio") {
        width = 640;
        height = 480;
    }
    else {
        width = this.videoWidth;
        height = this.videoHeight;
    }
    videoContainer.scale = Math.min(
                         canvas.width / width,
                         canvas.height / height);
    videoContainer.ready = true;
    // the video can be played so hand it off to the display function
    if (SharedFile != "") {
        requestAnimationFrame(updateCanvas);
    }

    // add instruction

}


function updateCanvas() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // only draw if loaded and ready
    if (videoContainer !== undefined && videoContainer.ready) {
        // find the top left of the video on the canvas
        myvideo.muted = true;
        var scale = videoContainer.scale;
        var vidH = videoContainer.video.videoHeight;
        var vidW = videoContainer.video.videoWidth;
        if (SharedFile == "Audio") {
            vidW = 640;
            vidH = 480;
        }
        var top = canvas.height / 2 - (vidH / 2) * scale;
        var left = canvas.width / 2 - (vidW / 2) * scale;
        // now just draw the video the correct size
        if (SharedFile == "Audio") {

            ctx.drawImage(myVideomediaimg, left, top, vidW * scale, vidH * scale);
        }
        else if (SharedFile == "Video" || SharedFile == "" || SharedFile == "Screen Share") {
            ctx.drawImage(videoContainer.video, left, top, vidW * scale, vidH * scale);
        }

        if (videoContainer.video.paused) { // if not playing show the paused screen 
            // drawPayIcon();
        }
    }
    // all done for display 
    // request the next frame in 1/60th of a second
    requestAnimationFrame(updateCanvas);
}
function Get_Feed_FileObjectPathJson(FeedID, ObjectID, ActivityID, FeedObjectTypeID) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/Get_Feed_FileObjectPathJson",
        data: { FeedID: FeedID, ObjectID: ObjectID, ActivityID: ActivityID, FeedObjectTypeID: FeedObjectTypeID },
        async: false,
        success: function (response) {
            result = response;
        }
    });
    return result;
}

function GetLiveComments(FeedID, ReplyToCommentID, CommentCount, ObjectID, CommentID) {
    $.ajax({
        type: "GET",
        url: "/workplace/GetLiveComments",
        data: {
            FeedID: FeedID, ReplyToCommentID: ReplyToCommentID,
            CommentCount: CommentCount, ObjectID: ObjectID
            , CommentID: CommentID
        },
        async: false,
        success: function (response) {
            //response = $compile(response)($scope);
            if (ReplyToCommentID == "0") {
                $("#LiveComments").append(response);
            }
            else {
                $("#LiveCommentsReplies_" + ReplyToCommentID).append(response);
            }
        }
    })
}
function renderMessage(message) {
    var FromUUID = message.publisher;
    var UserDetail = GetUserName(FromUUID);

    var Username = UserDetail.full_name;
    var UserPic = UserDetail.Profile_Pic;

    var UserContactID = UserDetail.ContactID;
    var Message = message.message.text;
    CreateMessages(UserPic, Username, UserContactID, Message, FromUUID);
    //if (urlParam("Signal").indexOf("LCV") == -1 && urlParam("Signal").indexOf("LCA") == -1 && urlParam("Signal").indexOf("LiveStreaming") == -1) {

        if (!$("#floatmessages").hasClass("open")) {
            $("#floatmessages").modal("open");
        }
    //}
}
function CreateMessages(UserPic, Username, UserContactID, Message, FromUUID) {
    if (Message != undefined && Message != "") {
        var messagetext = Message.split("!");
        if ((messagetext[0] == "reaction" || messagetext[0] == "reply") || messagetext[1] != "0") {
            if (messagetext[1] != "0") {
                if (messagetext[0] == "reaction") {
                    if ($(".commentreactions[CommentID='" + messagetext[1] + "']").find("img[UserContactID='" + UserContactID + "']").length > 0) {
                        $(".commentreactions[CommentID='" + messagetext[1] + "']").find("img[UserContactID='" + UserContactID + "']").remove();
                        $(".commentreactions[CommentID='" + messagetext[1] + "']").append("<img src='" + messagetext[2] + "' UserContactID='" + UserContactID + "' class='vam white'>");

                        $(".commentreactionscount[CommentID='" + messagetext[1] + "']").html($(".commentreactions[CommentID='" + messagetext[1] + "']").find("img").length);
                    }
                    else {
                        $(".commentreactions[CommentID='" + messagetext[1] + "']").append("<img src='" + messagetext[2] + "' UserContactID='" + UserContactID + "' class='vam white'>");

                        $(".commentreactionscount[CommentID='" + messagetext[1] + "']").html($(".commentreactions[CommentID='" + messagetext[1] + "']").find("img").length);
                    }
                }
                else if (messagetext[0] == "reply") {
                    GetLiveComments(UrlFeedID, messagetext[3], "0", "0", messagetext[2]);
                    //        $("#LiveCommentsReply").append("<div class='d-flex-inline wfc   paddinglr5px  brds5px mb8px upwardeffect' CommentID='" + messagetext[2] + "'>" +
                    //   " <img src='" + UserPic + "'  alt_fristleter='" + Username.trim().substring(0, 1) + "' height='30' width='30' class='circle coversize mr10px white mt5'>" +
                    //        " <div class='fg1'>" +
                    //       " <div class='d-flex'>" +
                    //           " <a href='#!' class='fg1 black-text roboto    grey lighten-4 padding10px brds20px waves-effect waves-light'>" +
                    //               " <div class='d-flex alignv'>" +
                    //                   " <div class='bold f15px text_ellipse1lines '>" + Username.trim() + " </div>" +
                    //        "<span class='withdot_before f14px grey-text text-darken-1 '></span>" +
                    //               " </div>" +
                    //              "  <div class='f14px  grey-text text-darken-1  bold3'>" + messagetext[1] + "</div>" +

                    //            "</a>" +
                    //           " <div class='align_s_end d-flex align_end withinstance'>" +
                    //               " <span class='imgellupse sm d-flex-im commentreactions' CommentID='" + messagetext[2] + "'>" +



                    //               " </span>" +
                    //               " <span class='grey-text ml2px commentreactionscount' CommentID='" + messagetext[2] + "'>" +

                    //                "</span>" +
                    //           " </div>" +
                    //       " </div>" +
                    //      "  <div class='d-flex alignv  ml10px'>" +
                    //           " <a href='#!' class='grey-text bold mr10px f15px paddinglr5px emojibox' CommentID='" + messagetext[2] + "' reaction='no_reaction'>" +
                    //               " <div class='cr_toggle d-inline'>" +
                    //                   " <input type='checkbox' class='cr_input reactioninput'>" +
                    //                   " <div class='cr_default likeDescription' CommentID='" + messagetext[2] + "'>Like</div>" +
                    //                   " <div class='cr_active d-flex alignv' CommentID='" + messagetext[2] + "'> <div class='reaction_text'></div> </div>" +
                    //               " </div>" +
                    //           " </a>" +
                    //           " <a href='#comment_reply' CommentID='" + messagetext[2] + "' userName='" + Username + "' class='grey-text bold mr10px f15px    mr10px   paddinglr5px ReplyOnComment' nearfocus_class='replycommenting'>Reply</a>" +

                    //        "</div>" +

                    //    "</div>" +
                    //"</div>");

                }
                else if (messagetext[0] != "reply") {
                    if ($("[message_pop]").hasClass("hide")) {
                        $("[message_pop]").removeClass("hide");

                    }

                    if ($('.show-on-small').css('display') == 'block') {
                        $("[message_pop]").addClass($("[message_pop]").attr("tgneartarget_item"));
                        $("[message_pop]").removeClass("darkth_ele");
                        $("[message_pop]").find("[tgneartarget_item]").addClass($("[message_pop]").find("[tgneartarget_item]").attr("tgneartarget_item"));
                    }

                    var CommentID = "0";
                    if (messagetext[0] == "GIF" || messagetext[0] == "Image" || messagetext[0] == "Video" || messagetext[0] == "Audio") {
                        CommentID = messagetext[3];

                        // AppendImageMessage(UserPic, Username, UserContactID, messagetext[1], FromUUID, messagetext[3], messagetext[2], messagetext[0]);
                    }
                    else {
                        CommentID = messagetext[1];
                        //AppendTextMessage(UserPic, Username, UserContactID, messagetext[0], FromUUID, messagetext[1]);
                    }
                    GetLiveComments(UrlFeedID, "0", "0", "0", CommentID);

                    //    $("#LiveComments").append("<div class='d-flex-inline wfc   paddinglr5px  brds5px mb8px upwardeffect' tg_on_off CommentID='" + messagetext[1] + "'>" +
                    // "           <img src='" + UserPic + "' alt_fristleter='" + Username.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize mr10px white mt5'>" +
                    //"<div class='fg1'>" +
                    //                "<div class='d-flex'>" +
                    //                    "<a href='#!' class='fg1 white-text roboto bg_ultra_tran_white padding10px brds20px waves-effect waves-light tg_on_off'>" +
                    //                        "<div class='d-flex alignv'>" +
                    //                        "    <div class='bold_ex f17px text_ellipse1lines '>" + Username + " </div>" +
                    //                       "     <span class='withdot_before f16px'>0:09</span>" +
                    //                      "  </div>" +
                    //                     "   <div class='f16px  text-darken-1  bold3'>" + messagetext[0] + "</div>" +

                    //                    "</a>" +
                    //                    "<div class='align_s_end d-flex align_end withinstance'>" +
                    //                      "  <span class='imgellupse sm d-flex-im commentreactions' CommentID='" + messagetext[1] + "'>" +
                    //                   "     </span>" +
                    //                  "      <span class='white-text ml2px commentreactionscount' CommentID='" + messagetext[1] + "'></span>" +
                    //                 "   </div>" +
                    //                "</div>" +
                    //                "<div class='off_switch'>" +
                    //                    "<div class='d-flex alignv  ml10px'>" +
                    //                        "<a href='#!' class='white-text bold_ex mr10px f17px paddinglr5px emojibox' CommentID='" + messagetext[1] + "' reaction='no_reaction'>" +
                    //                        "    <div class='cr_toggle d-inline'>" +
                    //                       "         <input type='checkbox' class='cr_input reactioninput'>" +
                    //                      "          <div class='cr_default likeDescription' CommentID='" + messagetext[1] + "'>  Like   </div>" +
                    //                     "           <div class='cr_active d-flex alignv'> <div class='reaction_text'></div>  </div>" +
                    //                    "        </div>" +
                    //                   "     </a>" +
                    //                  "      <a href='#comment_reply' CommentID='" + messagetext[1] + "' userName='" + Username + "' class='modal-trigger white-text bold_ex mr10px f17px paddinglr5px ReplyOnComment'>Reply</a>" +
                    //                 "   </div>" +
                    //                "</div>" +
                    //        "    </div>" +
                    //        "</div>");
                    goto_bottom("LiveComments");
                }

            }
            else if (messagetext[4] != "0") {
                if (messagetext[0] == "reaction") {

                    var _this1 = $(".like_live_post[LikeIcon='" + messagetext[2] + "']");
                    if (FromUUID != urlParam("MyFeedChannelID")) {
                        if ($('.show-on-small').css('display') == 'block') {
                            $("[message_pop]").addClass($("[message_pop]").attr("tgneartarget_item"));
                            $("[message_pop]").removeClass("darkth_ele");
                            $("[message_pop]").find("[tgneartarget_item]").addClass($("[message_pop]").find("[tgneartarget_item]").attr("tgneartarget_item"));
                        }
                        flyingimg(_this1, messagetext[2])
                    }
                    //else {
                    //    FloatingReactionOnLive(_this1, UserPic);
                    //}

                }
            }
        }

        else {
            $("#floatmessages").modal("open");
            $("#AllLiveMessages").append(' <div class="d-flex-inline wfc  alignv paddinglr5px bg_tran_white brds5px mb8px upwardeffect">' +
                        '<img src="' + UserPic + '" alt_fristleter="' + Username.trim().substring(0, 1) + '" height="30" width="30" class="circle coversize mr8px white border1pxfff">' +
                        '<div class="fg1 c_black lineheight17px">' +
                            '<div class="bold_ex f13px text_ellipse1lines">' + Username.trim() + '</div>' +
                            '<div class="f12px black-text text-darken-1 text_ellipse1lines bold3">' + Message + '</div>' +
                        '</div>' +
                    '</div>');
            goto_bottom("AllLiveMessages");
        }


    }

}

function AppendImageMessage(UserPic, Username, UserContactID, Message, FromUUID, CommentID, ImageLink, Type) {
    var ImageClass = 'mr10px';

    var MessageClass = "brdstl_none";
    var ReactionClass = "";
    var AlignClass = '';
    var MyFeedChannelID = urlParam("MyFeedChannelID");
    if (FromUUID == MyFeedChannelID) {
        MessageClass = "brdstr_none";
        ReactionClass = "just_fend";
        AlignClass = 'right-align';
        ImageClass = 'ml10px';
    }
    var FeedObjectTypeID = "5";
    if (Type == "Video") {
        FeedObjectTypeID = "6";
    }
    else if (Type == "Audio") {
        FeedObjectTypeID = "13";
    }
    var Files = Get_Feed_FileObjectPathJson(UrlFeedID, "0", "0", FeedObjectTypeID);
    var VideoLink = "";
    var AudioLink = "";
    var index = Files.findIndex(x=>x.CommentID == CommentID);
    var PDuration = "";
    if (FeedObjectTypeID == "6") {

        if (index > 0) {
            ImageLink = Files[index].VideoImagePath;
            VideoLink = Files[index].FeedObjectFilePath;
            PDuration = Files[index].PDuration;
        }

    }
    else if (FeedObjectTypeID == "13") {
        if (index > 0) {
            AudioLink = Files[index].FeedObjectFilePath;
            PDuration = Files[index].PDuration;
        }
    }
    var ImageHtml = '<img src="' + UserPic + '" class="box40px mw40px circle ' + ImageClass + '" title="' + Username + '">';
    var ReactionsHtml = '<span class="mw40px d-flex ' + ReactionClass + ' flex align_s_end"><span class="imgellupse sm commentreactions" CommentID="' + CommentID + '"></span></span>';
    var MessageHtml = '<div class="mt10">' +
                                                        '<div class="bg_tran_white_light hoverable padding10px brds20px ' + MessageClass + '  shadow_text_black_dark">' +
                                                            '<img src="' + ImageLink + '" class="w100 mxwidth300px coversize materialboxed mb10px">' +
                                                            '<div class="shadow_text_black_dark">' +
                                                                 Message +
                                                            '</div>' +

                                                        '</div>' +
                                                        '<div class="hovershow d-none">' +
                                                            '<div class="d-flex userselect_none alignv bold4 padding5px ">' +
                                                                '<a href="#!" class="fc_inherit mr10px">Now </a>' +
                                                               ' <a href="#!" class="emojibox mr10px fc_inherit" reaction="no_reaction">' +
                                                                   ' <div class="cr_toggle d-inline">' +
                                                                      '  <input type="checkbox" class="cr_input reactioninput likeDescription" CommentID="' + CommentID + '">' +
                                                                        '<div class="cr_default">' +
                                                                           ' <div class="point-flex">' +
                                                                              '  <div class="likeDescription" CommentID="' + CommentID + '">Like</div>' +
                                                                           ' </div>' +
                                                                      '  </div>' +
                                                                       ' <div class="cr_active d-flex alignv">' +
                                                                           ' <div class="point-flex">' +
                                                                              '  <div class="reaction_text"></div>' +
                                                                           ' </div>' +
                                                                        '</div>' +
                                                                   ' </div>' +
                                                              '  </a>' +
                                                              '  <a href="#!" class="fc_inherit mr10px ReplyOnComment" userpic="' + UserPic + '" CommentID="' + CommentID + '" userName="' + Username + '">Reply</a>' +
                                                           ' </div>' +
                                                        '</div>' +
                                                    '</div>';

    if (Type == "Video") {
        MessageHtml = '<div class="mt10">' +
                       '<div class="bg_tran_white_light hoverable padding10px brds20px brdstl_none  shadow_text_black_dark">' +
                         '<div class="w100 mxwidth300px">' +
                         ' <div class="" videoselfposter="' + ImageLink + '" video_reciever_self="' + VideoLink + '">' +
                            ' <img src="' + ImageLink + '" class="wh100 videoposter">' +
                              ' <a class="videoselfplayerplay cursor-pointer z14  d-block absolute topleft0px wh100" tgClass="hide">   </a>' +
                                ' <a class="videoselfclick_request cursor-pointer z1  d-block absolute topleft0px wh100"></a>' +
                                  '  <div class="absolute z12 videoselfloader d-none topleft0px wh100">' +
                                      '<div class="point-flex wh100">' +
                                        ' <div class="rippleloader"><div></div><div></div></div>' +
                                          ' </div>' +
                                              ' </div>' +
                                                   '<div class="videoself_controlsbox z4 absolute w100 bottomleft0px hovershow-im">' +
                                                        ' <div class="d-flex  alignv padding5px  bg_trns_b_t white-text bold4">' +
                                                             ' <div class="cr_toggle white-text box35px mw35px circle point-flex waves-effect waves-light">' +
                                                               ' <input type="checkbox" class="cr_input videpself_playcontrol"><div class="cr_default"><i class="material-icons vam">play_circle_outline</i></div><div class="cr_active"><i class="material-icons vam">pause_circle_outline</i></div>' +
                                                              ' </div>' +
                                                              ' <div class="fg1"></div>' +
                                                               '  <span class="ml2px videoself_currenttime mr5px">00:00</span> ' +

                                                                  '<span class="mr2px videoself_durationtime ml5px">' + PDuration + '</span>' +
                                                                  ' <div class="cr_toggle white-text box35px mw35px circle point-flex waves-effect ml5px waves-light"><input type="checkbox" class="cr_input videoself_mutecontrol"><div class="cr_default"><i class="material-icons vam">volume_off</i></div><div class="cr_active"><i class="material-icons vam">volume_up</i></div></div>' +


                                                         ' </div>' +
                                                  ' </div>' +
                                                 ' </div>' +

                                              '</div>' +
                                               '<div class="shadow_text_black_dark">' +
                                                            Message +
                                                 ' </div>' +

                                             ' </div>' +
                                          ' <div class="hovershow d-none">' +
                                                '<div class="d-flex userselect_none alignv bold4 padding5px ">' +
                                                    ' <a href="#!" class="fc_inherit mr10px">Now </a>' +
                                                        ' <a href="#!" class="emojibox mr10px fc_inherit" reaction="no_reaction">' +
                                                            '<div class="cr_toggle d-inline">' +
                                                               ' <input type="checkbox" class="cr_input reactioninput likeDescription" CommentID="' + CommentID + '">' +
                                                                ' <div class="cr_default">' +
                                                                     '  <div class="point-flex">' +
                                                                             '   <div class="likeDescription" CommentID="' + CommentID + '">Like</div>' +
                                                                            '</div>' +
                                                                        '</div>' +
                                                                       ' <div class="cr_active d-flex alignv">' +
                                                                        '    <div class="point-flex">' +
                                                                           '     <div class="reaction_text"></div>' +
                                                                          '  </div>' +
                                                                       ' </div>' +
                                                                    '</div>' +
                                                              '  </a>' +
                                                               ' <a href="#!" class="fc_inherit mr10px ReplyOnComment" CommentID="' + CommentID + '" userpic="' + UserPic + '" userName="' + Username + '">Reply</a>' +
                                                           ' </div>' +
                                                       ' </div>' +
                                                    '</div>';
    }
    else if (Type == "Audio") {
        var FileName = AudioLink.split('/');
        FileName = FileName[FileName.length - 1];
        MessageHtml = ' <div class="mt10">' +
                         '<div class="bg_tran_white_light hoverable padding10px brds20px brdstr_none  shadow_text_black_dark">' +
                                                           ' <a class="d-flex alignv relative overflow_hidden mb10px fg1 bg_tran_white_light brds30px padding5px fc_inherit" audio_reciever_self="' + AudioLink + '">' +
                                                                '<div class="brds5px overflow-hidden mw50px">' +
                                                                    '<div class="relative">' +
                                                                        '<img src="/workplace_resfile/images/mp3_play_img.gif" height="50" width="50" class="brds5px mw50px vam coversize">' +
                                                                        '<div class="c_white absolute topleft0px wh100 point-flex">' +
                                                                           ' <i class="fa fa-play vam songmode_icon"></i>' +

                                                                        '</div>' +
                                                                   ' </div>' +
                                                                    '<div class="timeline_bar_self_play widthStyle  topleft0px"></div>' +
                                                                '</div>' +
                                                               ' <div class="fg1 ml10px">' +
                                                                '    <div class="f15px text_ellipse1lines shadow_text_black_dark">' + FileName + '</div>' +

                                                               ' </div>' +
                                                           ' </a>' +

                                                           ' <div class="shadow_text_black_dark">' + Message + '</div>' +

                                                        '</div>' +
                                                        '<div class="hovershow d-none">' +
                                                           ' <div class="d-flex userselect_none alignv bold4 padding5px ">' +
                                                             '   <a href="#!" class="fc_inherit mr10px">Now </a>' +
                                                              '  <a href="#!" class="emojibox mr10px fc_inherit" reaction="no_reaction">' +
                                                                    '<div class="cr_toggle d-inline">' +
                                                                        '<input type="checkbox" class="cr_input reactioninput likeDescription" CommentID="' + CommentID + '">' +
                                                                       ' <div class="cr_default">' +
                                                                            '<div class="point-flex">' +
                                                                                '<div class="likeDescription" CommentID="' + CommentID + '">Like</div>' +
                                                                            '</div>' +
                                                                       ' </div>' +
                                                                        '<div class="cr_active d-flex alignv">' +
                                                                           ' <div class="point-flex">' +
                                                                               ' <div class="reaction_text"></div>' +
                                                                           ' </div>' +
                                                                        '</div>' +
                                                                    '</div>' +
                                                               ' </a>' +
                                                                '<a href="#!" class="fc_inherit mr10px ReplyOnComment" CommentID="' + CommentID + '" userpic="' + UserPic + '" userName="' + Username + '">Reply</a>' +
                                                            '</div>' +
                                                        '</div>' +
                                                    '</div>';
    }
    AppendFinalMessage(AlignClass, ImageHtml, MessageHtml, ReactionsHtml, FromUUID, MyFeedChannelID);
    if (Type == "Video") {
        setTimeout(function () {
            videoSelfplay($("[video_reciever_self]:not(.waiting)"), 0);

        }, 1000);
    }

}

function AppendFinalMessage(AlignClass, ImageHtml, MessageHtml, ReactionsHtml, FromUUID, MyFeedChannelID) {
    if (FromUUID == MyFeedChannelID) {
        $("#LiveComments").append('<div class="mb20px hoveronoff touch ' + AlignClass + '">' +
                                                '<div class="d-flex-inline fc_inherit ">' +
                                                    ReactionsHtml +
                                                   MessageHtml +
                                                   ImageHtml +
                                                '</div>' +
                                           ' </div>');
    }
    else {
        $("#LiveComments").append('<div class="mb20px hoveronoff touch ' + AlignClass + '">' +
                                                '<div class="d-flex-inline fc_inherit ">' +
                                                     ImageHtml +
                                                   MessageHtml +
                                                   ReactionsHtml +
                                                '</div>' +
                                           ' </div>');
    }
}

function AppendTextMessage(UserPic, Username, UserContactID, Message, FromUUID, CommentID) {
    var ImageClass = 'mr10px';

    var MessageClass = "brdstl_none";
    var ReactionClass = "";
    var AlignClass = '';
    var MyFeedChannelID = urlParam("MyFeedChannelID");
    if (FromUUID == MyFeedChannelID) {
        MessageClass = "brdstr_none";
        ReactionClass = "just_fend";
        AlignClass = 'right-align';
        ImageClass = 'ml10px';
    }
    var ImageHtml = '<img src="' + UserPic + '" class="box40px mw40px circle ' + ImageClass + '" title="' + Username + '">';
    var ReactionsHtml = '<span class="mw40px d-flex ' + ReactionClass + ' flex align_s_end"><span class="imgellupse sm commentreactions" CommentID="' + CommentID + '"></span></span>';
    var MessageHtml = '<div class="mt10">' +
                                         '<div class="bg_tran_white_light hoverable padding10px brds20px ' + MessageClass + '  shadow_text_black_dark">' + Message + '</div>' +
                                            '<div class="hovershow d-none">' +
                                               '<div class="d-flex userselect_none alignv bold4 padding5px ">' +
                                                  '<a href="#!" class="fc_inherit mr10px">Now </a>' +
                                                  '<a href="#!" class="emojibox mr10px fc_inherit" reaction="no_reaction">' +
                                                    '<div class="cr_toggle d-inline">' +
                                                       '<input type="checkbox" class="cr_input reactioninput likeDescription" CommentID="' + CommentID + '">' +
                                                          '<div class="cr_default">' +
                                                             '<div class="point-flex">' +
                                                                '<div class="likeDescription" CommentID="' + CommentID + '">Like</div>' +
                                                             '</div>' +
                                                          '</div>' +
                                                          '<div class="cr_active d-flex alignv">' +
                                                             '<div class="point-flex">' +
                                                               '<div class="reaction_text"></div>' +
                                                             '</div>' +
                                                          '</div>' +
                                                    '</div>' +
                                                   '</a>' +
                                                   '<a href="#!" class="fc_inherit mr10px ReplyOnComment" CommentID="' + CommentID + '" userpic="' + UserPic + '" userName="' + Username + '">Reply</a>' +
                                             '</div>' +
                                           '</div>' +
                                          '</div>';


    AppendFinalMessage(AlignClass, ImageHtml, MessageHtml, ReactionsHtml, FromUUID, MyFeedChannelID);
}

function FloatingReactionOnLive(_this1, flyflipimg) {
    var random_flybox_number = "flybox_" + Math.random();
    var flybottom = Math.floor(Math.random() * 30) + 29
    var flyright = Math.floor(Math.random() * 5) + 4

    _this1.attr("flyerpicker", random_flybox_number)
    _this1.append(' <div class="flybox" idclass="' + random_flybox_number + '" style="bottom:' + flybottom + '%;right:' + flyright + '%">' +
                                '<div class="flexcontent">' +
                                '<img src="../workplace_resfile/images/userphotoicon.jpg" class="blast_flyboximg">' +
                                '<div class="blast_box">' +
                                    '<span class="blast_lines"></span>' +
                                    '<span class="blast_lines"></span>' +
                                    '<span class="blast_lines inhence_color"></span>' +
                                    '<span class="blast_lines inhence_color"></span>' +
                                    '<span class="blast_lines inhence_color"></span>' +
                                    '<span class="blast_lines inhence_color"></span>' +
                                    '<span class="blast_lines"></span>' +
                                    '<span class="blast_lines"></span>' +
                                '</div>' +
                            '</div>' +
                        '</div>');
    var uniboxid = _this1.attr("flyerpicker");

    //var flyflipimg = _this1.closest("[flybox_flipimg]").attr("flybox_flipimg");
    var flyimagsrc = _this1.find(".flyingme").attr("src");
    var inhence_color = _this1.attr("inhence_color");
    $('[idclass="' + uniboxid + '"').find(".blast_flyboximg").attr("src", flyflipimg);
    $this = _this1;
    setTimeout(function () {
        $('[idclass="' + uniboxid + '"').find(".inhence_color").addClass(inhence_color)
        $('[idclass="' + uniboxid + '"').addClass("blast_active");

    }, 400);
    setTimeout(function () {
        $('[idclass="' + uniboxid + '"').find(".blast_flyboximg").css({ "transform": "rotateY(360deg)" })
        $('[idclass="' + uniboxid + '"').find(".blast_flyboximg").attr("src", flyimagsrc);
    }, 1000);
    setTimeout(function () {
        $('[idclass="' + uniboxid + '"').addClass("blast_moves")

    }, 1100);
    setTimeout(function () {
        $('[idclass="' + uniboxid + '"').remove();

    }, 5500);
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
function GetFeedDetail(FeedID) {
    var Result = "";
    var Message = GetUserName(urlParam("MyFeedChannelID"));
    var ContactID = Message.ContactID;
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


function SendMessageNotification(User_FeedChannelID, Message, FeedChannelID, type) {
    $.ajax({
        type: "GET",
        url: "/workplace/SendMessageNotification",
        data: { User_FeedChannelID: User_FeedChannelID, Message: Message, FeedChannelID: FeedChannelID, Type: type },
        async: false,
        success: function (response) {

        }
    })
}

$(document).on("click", ".ShareFeed", function () {
    var Signal = urlParam("Signal");
    if (Signal.indexOf("LCV") != -1 || Signal.indexOf("LCA") != -1) {
        $("#SharePost").attr("ShareFor", "Live");
    }
    else if (Signal.indexOf("VCS") != -1 || Signal.indexOf("ACS") != -1) {
        $("#SharePost").attr("ShareFor", "Video Call");
    }
    else if (Signal.indexOf("MEET") != -1) {
        $("#SharePost").attr("ShareFor", "Meeting");
    }
    $("#SharePost").attr("FeedID", UrlFeedID);
});

$(document).on("click", "#ScreenShare", function () {
    startCapture();
});
function startCapture() {
    try {

       
        navigator.mediaDevices.getDisplayMedia(displayMediaOptions).then(function (stream) {
            myvideo.oncanplay = readyToPlayVideo;
            myvideo.srcObject = stream;

            stream.getVideoTracks()[0].addEventListener('ended', () => {
                myvideo.srcObject = MyVideoStream;
                

                SharedFile = "";
                if (Signal == "LCV" || Signal == "LCA") {
                    $(".SpeakerOff").parent().parent().addClass("hide");
                }


                myvideo.srcObject = MyVideoStream;

                $(remoteVideo).prop('muted', true);
                myvideo.onloadedmetadata = function (e) {
                    myvideo.play();
                };

            });

            SharedFile = "Screen Share";
            myvideo.onloadedmetadata = function (e) {
                myvideo.play();
            };
            var capturedStream;

            if ('captureStream' in canvas) {
                capturedStream = canvas.captureStream(captureStreamFrameRate);
            } else if ('mozCaptureStream' in canvas) {
                capturedStream = canvas.mozCaptureStream(captureStreamFrameRate);
            }

            var finalStream = new MediaStream();
            getTracks(MyVideoStream, 'audio').forEach(function (track) {
                finalStream.addTrack(track);
            });
            getTracks(capturedStream, 'video').forEach(function (track) {
                finalStream.addTrack(track);
            });

            remoteVideo.srcObject = finalStream;


        });

        dumpOptionsInfo();
    } catch (err) {
        console.error("Error: " + err);
    }
}
$(document).on("change", "#VideocallVideoFile", function () {
    var obj = this;
    SharedFile = "Video";
    drawingCanvas = false;

    $(".SpeakerOff").parent().parent().removeClass("hide");

    var selectedLocalVID = obj.files[0];
    var FileName = selectedLocalVID.name;

    getMp4Stream(function (videoStream) {
        playVideo(obj);

        var UserFeedChannelID = urlParam("UserFeedChannelID");
        var capturedStream;

        if ('captureStream' in canvas) {
            capturedStream = canvas.captureStream();
        } else if ('mozCaptureStream' in canvas) {
            capturedStream = canvas.mozCaptureStream();
        }

        var FinalStream = new MediaStream();
        getTracks(videoStream, 'audio').forEach(function (track) {
            recorder_AudioTrack = track;
            FinalStream.addTrack(track);

        });
        getTracks(capturedStream, 'video').forEach(function (track) {
            FinalStream.addTrack(track);
        });

        anotherMediaStreamAudioSourceNode = new MediaStreamAudioSourceNode(
   local_aud_context,
   { mediaStream: FinalStream }
);

        anotherMediaStreamAudioSourceNode.connect(mediaStreamAudioDestinationNode);
        local_aud_source = local_aud_context.createMediaStreamSource(new MediaStream([recorder_AudioTrack]));
        mediaStreamAudioSourceNode.disconnect();

        remoteVideo.srcObject = FinalStream;
        myVideoRinger.srcObject = FinalStream;
        UpdateLocalStreamArray("", FileName, 1, FinalStream.id, FinalStream, "0", "On", "1", "1");
      

    }, selectedLocalVID);




});
function HandleSharedFileVolume(value) {
    local_aud_context;
    var volume = parseFloat(value) / 10;

    local_aud_gain_node.gain.value = volume;
}

var Mp_File;
$(document).on("change", "#VideocallAudioFile", function () {
    var File = document.getElementById("VideocallAudioFile").files[0];
   
    SharedFile = "Audio";
    var obj = this;
    drawingCanvas = false;

        $(".SpeakerOff").parent().parent().removeClass("hide");
    getMp3Stream(function (audioStream) {

        playVideo(obj);
        //ctx.drawImage(img, 0, 0);
        var UserFeedChannelID = urlParam("UserFeedChannelID");
        setTimeout(function run() {
            if (drawingCanvas) {
                var capturedStream;

                if ('captureStream' in canvas) {
                    capturedStream = canvas.captureStream();
                } else if ('mozCaptureStream' in canvas) {
                    capturedStream = canvas.mozCaptureStream();
                }

                var finalStream = new MediaStream();
                getTracks(audioStream, 'audio').forEach(function (track) {
                    finalStream.addTrack(track);
                });
                getTracks(capturedStream, 'video').forEach(function (track) {
                    finalStream.addTrack(track);
                });
                if (anotherMediaStreamAudioSourceNode != null && anotherMediaStreamAudioSourceNode != "" && anotherMediaStreamAudioSourceNode != undefined) {
                    anotherMediaStreamAudioSourceNode.disconnect();
                }

                anotherMediaStreamAudioSourceNode = new MediaStreamAudioSourceNode(
                                                        local_aud_context,
                                                        { mediaStream: finalStream }
                                                       );

                anotherMediaStreamAudioSourceNode.connect(mediaStreamAudioDestinationNode);
                mediaStreamAudioSourceNode.disconnect();

                remoteVideo.srcObject = finalStream;
                remoteVideo.play();
                remoteVideo.muted = false
                //var finalStream = audioStream;


                var Media_Files = { StreamID: finalStream.id, FileType: "Audio", FileName: File.name };



                UpdateLocalStreamArray("", Mp_File, 2, finalStream.id, finalStream, "0", "On", "1", "1");

            }
            else {
                setTimeout(run, 100);
            }
        }, 100);




    }, File);

});

function Get_AudioPicStream(Canvas, Audio) {
    var finalStream = new MediaStream();

    getTracks(Canvas, 'video').forEach(function (track) {
        Audio.addTrack(track);
    });
    return Audio;
}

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
    $("#media_file_Name").html(Mp_File);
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

var recorder_VideoTrack;
var recorder_AudioTrack;

window.AudioContext = window.AudioContext || window.webkitAudioContext;
var context = new AudioContext();
var local_aud_context;
var local_aud_gain_node;
var local_aud_source;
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
    callback(destination.stream);
}

$(document).on("click", ".GotoNormalVideo", function () {

    
    if ((MyRole == "Admin" || MyRole == "Publisher")) {
        SharedFile = "";
        $(".SpeakerOff").parent().parent().addClass("hide");
        myvideo.srcObject = MyVideoStream;
        $(remoteVideo).prop('muted', true);
        myvideo.muted = true;
        myvideo.onloadedmetadata = function (e) {
            myvideo.play();
        };
        if (anotherMediaStreamAudioSourceNode) {
            anotherMediaStreamAudioSourceNode.disconnect();
        }
        
        mediaStreamAudioSourceNode.connect(mediaStreamAudioDestinationNode);
    }



})

$(document).on("change", "#VideocallImageFile", readImage);
var LocalStream;
function readImage() {
    SharedFile = "Image";

   
        $(".SpeakerOff").parent().parent().removeClass("hide");
    

    var UserFeedChannelID = urlParam("UserFeedChannelID");

    var imagename = "";
    ctx.canvas.width = local_video_width;
    ctx.canvas.height = local_video_height;
    if (this.files && this.files[0]) {
        var FR = new FileReader();
        FR.onload = function (e) {
            var img = new Image();
            img.addEventListener("load", function () {

                ctx.drawImage(img, 0, 0);

            });
            img.src = e.target.result;
        };
        FR.readAsDataURL(this.files[0]);
        imagename = this.files[0].name;
    }
    var capturedStream;
    if ('captureStream' in canvas) {
        capturedStream = canvas.captureStream(captureStreamFrameRate);
    } else if ('mozCaptureStream' in canvas) {
        capturedStream = canvas.mozCaptureStream(captureStreamFrameRate);
    }
    UpdateLocalStreamArray("", imagename, 3, capturedStream.id, capturedStream, "0", "On", "1", "1");


    var Media_Files = { StreamID: capturedStream.id, FileType: "Image", FileName: imagename };

    $("#mediaview_video").modal("open");
    $("#mediaview_video").attr("PlayBy", "Me");
    $("#media_file_type").html("Image");

    $("a[href='#flipcamraoption']").addClass("disabled");


    var finalStream = new MediaStream();
    getTracks(MyVideoStream, 'audio').forEach(function (track) {
        finalStream.addTrack(track);
    });
    getTracks(capturedStream, 'video').forEach(function (track) {
        finalStream.addTrack(track);
    });

    myVideoSample.srcObject = finalStream;

    myVideoRinger.srcObject = finalStream;
    remoteVideo.srcObject = finalStream;
    console.log(finalStream.getTracks())
    


}


$(document).on("change", "#volume", function () {
    var initvol = $(this).attr("initvol");

    if (MyRole == "Admin" || MyRole == "Publisher") {
        //HandleSharedFileVolume(this.value);
        var volume = parseFloat(this.value) / 10;
        remoteVideo.volume = volume;
    }
    else if (MyRole == "Subscriber") {
        VolumeHandler(this.value);
    }

})

function VolumeHandler(value) {
    var volume = parseFloat(value) / 10;
    $('#remotediv').find("video").prop("volume", volume);
}
var MuteSharedFile = false;
$(document).on("change", ".SpeakerOff", function () {
    var user_FeedChannelID = $(this).attr("fromUUid");
    var calltype = $(this).attr("calltype");
    var Signal = urlParam("Signal");

    //peerStream = ConnectedUsers[0].Stream;
    //peerStream.getAudioTracks()[0].enabled = !(peerStream.getAudioTracks()[0].enabled);
    //remoteVideo.srcObject = peerStream;
    //if (Signal.indexOf("VCS") != -1) {
  
    if (MyRole == "Admin" || MyRole == "Publisher") {
        MuteSharedFile = !MuteSharedFile;

        if ($(this).prop("checked") == true) {
            remoteVideo.muted = true;
        }
        else {
            remoteVideo.muted = false;
        }
        if (SharedFile != "") {
            if (MuteSharedFile) {
                anotherMediaStreamAudioSourceNode.disconnect();
                mediaStreamAudioSourceNode.connect(mediaStreamAudioDestinationNode);
            }
            else {
                mediaStreamAudioSourceNode.disconnect();
                anotherMediaStreamAudioSourceNode.connect(mediaStreamAudioDestinationNode);
            }
        }
        else {
            if ($(this).prop("checked") == true) {
                window.location.href = "intent://SpeakerOff#Intent;scheme=http;";
            }
            else {
                window.location.href = "intent://SpeakerOn#Intent;scheme=http;";
            }
        }
        
    }
    else {
        if ($(this).prop("checked") == true) {

            if ($('.show-on-small').css('display') != 'block') {

                $('#remotediv').find("video").prop("volume", 0);
            }

            window.location.href = "intent://SpeakerOff#Intent;scheme=http;";
        }
        else {
            if ($('.show-on-small').css('display') != 'block') {
                VolumeHandler($("#volume").val());
            }
            window.location.href = "intent://SpeakerOn#Intent;scheme=http;";

        }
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



$(document).on("change", ".AudioOff", function () {
    var user_FeedChannelID = $(this).attr("fromUUid");
    MyVideoStream.getAudioTracks()[0].enabled = !(MyVideoStream.getAudioTracks()[0].enabled);
    myVideoSample.srcObject = MyVideoStream;
    myVideoRinger.srcObject = MyVideoStream;
    var calltype = $(this).attr("calltype");


});


$(document).on("change", ".VideoOff", function () {
    var user_FeedChannelID = $(this).attr("fromUUid");

    MyVideoStream.getVideoTracks()[0].enabled = !(MyVideoStream.getVideoTracks()[0].enabled);
    myVideoSample.srcObject = MyVideoStream;

    myVideoRinger.srcObject = MyVideoStream;

});

$(document).on("click", "[Controls]", function () {
    HideShowControls("Controls");
});
function HideShowControls(ct_this) {

    $("." + ct_this).each(function () {
        $(this).toggleClass($(this).attr("tgneartarget_item"));
    });
}
function GetLiveDynamicPopUps(FeedID, CommentID, CommentCount, ObjectID) {
    $.ajax({
        type: "GET",
        url: "/workplace/GetLiveLiveDynamicPopUps",
        async: false,
        data: {
            CommentID: CommentID,
        },
        success: function (response) {
            response = $compile(response)($scope);
            $("[ReplyPopUps]").append(response);
            $("[ReplyPopUps]").find("#Commentonreply_" + CommentID).modal();
        }
    });
}