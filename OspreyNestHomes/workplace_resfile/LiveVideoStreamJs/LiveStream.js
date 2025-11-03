
           var pubnubmsg = new PubNub({
               publishKey: 'pub-c-08e3ac34-7c3e-46ea-be2e-ae7b94b2ac1d',
               subscribeKey: 'sub-c-d582c810-2da1-11ea-9e12-76e5f2bf83fc',
               uuid: $("#user_FeedChannelID").val(),
               ssl:true,
           });
           pubnubmsg.addListener({
    message: function (m) {
        var ChannelName = $(".LiveStreamMessage").attr("ChannelName");
        if (m.channel == ChannelName) {
            var FeedID=$(".LiveStreamMessage").attr("FeedID");
            GetLiveAllComments1(FeedID);
        }
    }
});

const start_recording = document.getElementById('start-recording');
var video_out = document.getElementById("live_video_append");
var embed_code = document.getElementById("embed-code");
var embed_demo = document.getElementById("embed-demo");
var here_now   = document.getElementById('here-now');
var stream_info= document.getElementById('stream-info');
var end_stream = document.getElementById('end');
var remote_video_live = document.getElementById("live-remote-video");
var streamName;
$(document).on("click", ".SpeakerOff", function () {
    remote_video_live = document.getElementById("live-remote-video");
    var mystream = remote_video_live.srcObject;
    mystream.getAudioTracks()[0].enabled = !(mystream.getAudioTracks()[0].enabled);
    remote_video_live.srcObject = mystream;
    if ($(this).attr("btn") == "off") {
        $(this).attr("btn", "on");
        $(this).find("i").html("volume_up");
    }
    else {
        $(this).attr("btn", "off");
        $(this).find("i").html("volume_off");


    }
   

});

$(document).on("click", ".AudioOff", function () {
    remote_video_live = document.getElementById("live-remote-video");
    var mystream = remote_video_live.srcObject;
    mystream.getAudioTracks()[0].enabled = !(mystream.getAudioTracks()[0].enabled);
    remote_video_live.srcObject = mystream;
    if ($(this).attr("btn") == "off") {
        $(this).attr("btn", "on");
            $(this).find("i").html("mic");
    }
    else {
        $(this).attr("btn", "off");
            $(this).find("i").html("mic_off");


    }

});
$(document).on("click", ".VideoOff", function () {
    remote_video_live = document.getElementById("live-remote-video");

    var mystream = remote_video_live.srcObject;
    mystream.getVideoTracks()[0].enabled = !(mystream.getVideoTracks()[0].enabled);
    remote_video_live.srcObject = mystream;
    if ($(this).attr("btn") == "off") {
        $(this).find("i").html("videocam");
        $(this).attr("btn", "on");
    }
    else {
        $(this).find("i").html("videocam_off");
        $(this).attr("btn", "off");
    }
});



function GetChildFeeds() {
    $.ajax({
        type: "GET",
        url: "/workplace/GetAllFeeds",
        data: { FeedChannelID: "0", FeedBy: "User", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: "0", ObjectTypeID: "8", FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
        async: false,
        success: function (response) {
            $("#LiveFeeds").html(response);
        }
    });
}
function Insert_Feed_Post1(FeedChannelID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, FeedByContactid) {
    var FeedID = "";
   
    $.ajax({
        type: "GET",
        url: "/workplace/crm_Insert_Feed_Post",
        data: {
            FeedChannelID: FeedChannelID, WorkTeamID: "0", FormatText: FormatText, FeedObjectTypeID: FeedObjectTypeID, FeedByID: FeedByID,
            FeedVisibilityID: FeedVisibilityID, ApplicationFeedEventType_ID: "1",
            Target_ID: "1", BOTID: "0", FeedByContactid: FeedByContactid, MemberContactID: "",
            Type: "MeesageFeed", VisibilityExceptFriendList: "",
            VisibilitySpecificFriendList: "", IsMessageFeed: "0"
            , IsPosted: "1", ActivityID: "0", ListingID: "0", CustomFriendListID: "0", FeedID: "0"
        },
        async: false,
        success: function (response) {
            //alert('inserted');
            FeedID = response;
            $("#end-live-video").attr("FeedID", FeedID);
            var FeedChannelID = $("#user_FeedChannelID").val();
            var ChannelName = "LV." + FeedChannelID;
            var StartDate = today.toShortFormat();
            
            var FormatAmPm = formatAMPM(new Date());
            StartDate = StartDate + " " + FormatAmPm;
            ChannelName = ChannelName + "." + FeedID;
            pubnub.subscribe({ channels: [ChannelName], withpresence: true });
            $("#live_streaming_video").attr("LiveFeedChannelID", FeedChannelID);
            $("#live_streaming_video").attr("ChannelName", ChannelName);
            $(".LiveStreamMessage").attr("FeedID", FeedID);
            $(".LiveStreamMessage").attr("ChannelName", ChannelName+"-msg");
            $("#end-live-video").attr("StartDate", StartDate);
            stream(ChannelName);
            pubnubmsg.subscribe({ channels: [ChannelName + "-msg"], withpresence: true });
            $("#grapevine_livevideocall_controller").modal("open");
            $("#live_notification").modal("open");

        }

    })
    return FeedID;
}

//$(document).on("click", "#LiveStreamVideo", function () {
//    var FeedChannelID = $("#user_FeedChannelID").val();
//    var FeedByContactid = $("#customer_applicant").val();
//    var ChannelName = "LV." + FeedChannelID;
//    var FormatText = "";
//    $(".LeaveStreaming").hide();
//    $(".SendMessageToLive").attr("VideoType", "LiveVideo");
//    var FeedID = Insert_Feed_Post1(FeedChannelID, FormatText, "8", "1", "3", FeedByContactid);
    
//});
//Date.prototype.toShortFormat = function () {

//    var month_names = ["Jan", "Feb", "Mar",
//                      "Apr", "May", "Jun",
//                      "Jul", "Aug", "Sep",
//                      "Oct", "Nov", "Dec"];

//    var day = this.getDate();
//    var month_index = this.getMonth();
//    var year = this.getFullYear();

//    return "" + day + "-" + month_names[month_index] + "-" + year;
//}

//function formatAMPM(date) {
//    var hours = date.getHours();
//    var minutes = date.getMinutes();
//    var ampm = hours >= 12 ? 'pm' : 'am';
//    hours = hours % 12;
//    hours = hours ? hours : 12; // the hour '0' should be '12'
//    minutes = minutes < 10 ? '0' + minutes : minutes;
//    var strTime = hours + ':' + minutes + ' ' + ampm;
//    return strTime;
//}

//// Now any Date object can be declared 
//var today = new Date();
$(document).on("click", ".OpenLivesStream", function () {
    GetChildFeeds();
    //$("#LiveStream").modal("open");
});

function SendComment(FeedID, Comment, ChannelName) {
    $.ajax({
        type: "Get",
        url: "/workplace/crm_Insert_Feed_Comment",
        data: { FeedID: FeedID, ReplyToCommentID: "0", Comment: Comment },
        async: false,
        success: function (response) {
            pubnubmsg.publish({
                channel: ChannelName,
                message: Comment
            });
            $("#MessageText").val("");
            //getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, "Refresh");
            //getAllComments(FeedID);
            //getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, "Comment");

        }
    })
}
function crm_update_feed(FeedID, CommentsAllowed, NotificationsAllowed, FeedText, StartDate, EndDate, Joined) {

    $.ajax({
        type: "GET",
        url: "/workplace/crm_update_feed",
        data: { FeedID: FeedID, CommentsAllowed: CommentsAllowed, NotificationsAllowed: NotificationsAllowed, FeedText: FeedText, StartDate: StartDate, EndDate: EndDate, PeopleJoined: Joined },
        async: false,
        success: function (response) {

        }

    });
}
$(document).on("click", ".SendMessageToLive", function () {
    var FeedID = $(".LiveStreamMessage").attr("FeedID");
    var ChannelName = $(".LiveStreamMessage").attr("ChannelName");
    var Message = $("#MessageText").val();
    var Videotype = $(this).attr("VideoType");
    if (Videotype == "LiveVideo") {
        SendComment(FeedID, Message, ChannelName);
    }
    

});
function GetLiveAllComments1(FeedID) {
    $.ajax({
        type: "GET",
        url: "/workplace/LiveStream_Comment",
        data: { FeedID: FeedID, CommentID: "0" },
        async: false,
        success: function (response) {
            $("#AllLiveMessages").html(response);
        }
    })
}
//$(document).on("click", ".JoinLiveStreaming", function () {
//    var ChannelName = $(this).attr("ChannelName");
//    //pubnub.subscribe({ channels: [ChannelName], withpresence: true });
//    var LiveFeedChannelID = ChannelName.split(".");
//    var FeedID = LiveFeedChannelID[2];
//    LiveFeedChannelID = LiveFeedChannelID[1];
//    GetLiveAllComments1(FeedID);
    
//    $(".SendMessageToLive").attr("VideoType", "LiveVideo");
//    $("#live_streaming_video").attr("LiveFeedChannelID", LiveFeedChannelID);
//    $(".LiveStreamMessage").removeClass("d-none");
//    $(".LiveStreamMessage").attr("FeedID", FeedID);
//    $(".LiveStreamMessage").attr("ChannelName", ChannelName+"-msg");
//    $("#live_streaming_video").attr("ChannelName", ChannelName);
//    $("#live_notification").modal("open");
//    watch(ChannelName);
//    pubnubmsg.subscribe({ channels: [ChannelName + "-msg"], withpresence: true });
//   // phone.SubscribeToLive(ChannelName);
//    videostream = "";
//});
var videostream;
function stream(form) {
    var FeedChannelID = $("#user_FeedChannelID").val();
    streamName = form || Math.floor(Math.random() * 100) + '';
    var phone = window.phone = PHONE({
        number: streamName, // listen on username line else random
        publish_key: 'pub-c-08e3ac34-7c3e-46ea-be2e-ae7b94b2ac1d', // Your Pub Key
        subscribe_key: 'sub-c-d582c810-2da1-11ea-9e12-76e5f2bf83fc', // Your Sub Key
        oneway: true,
        broadcast: true
    });
    //phone.debug(function(m){ console.log(m); })
    var ctrl = window.ctrl = CONTROLLER(phone);
    ctrl.ready(function () {
        $("#streamname").val(phone.number());
        //form.streamname.style.background = "#55ff5b";
        //form.streamname.value = phone.number();
        //		form.stream_submit.hidden="true"; 
        ctrl.addLocalStream(video_out);
        ctrl.stream();
        //stream_info.hidden = false;
        //end_stream.hidden = false;
        addLog("Streaming to " + streamName);
    });
    ctrl.receive(function (session) {
        session.connected(function (session) { addLog(session.number + " has joined."); });
        session.ended(function (session) { addLog(session.number + " has left."); console.log(session) });
    });
    ctrl.streamPresence(function (m) {
        //here_now.innerHTML = m.occupancy;
        $("#end-live-video").attr("Joined", m.occupancy);
        addLog(m.occupancy + " currently watching.");
    });
    return false;

}

function watch(form) {

    var FeedChannelID = $("#user_FeedChannelID").val();

    //$(".LeaveStreaming").show();
    var num = form;
    var phone = window.phone = PHONE({
        number: "Viewer" + Math.floor(Math.random() * 100), // listen on username line else random
        publish_key: 'pub-c-08e3ac34-7c3e-46ea-be2e-ae7b94b2ac1d', // Your Pub Key
        subscribe_key: 'sub-c-d582c810-2da1-11ea-9e12-76e5f2bf83fc', // Your Sub Key
        oneway: true
    });
    var ctrl = window.ctrl = CONTROLLER(phone);
    ctrl.ready(function () {
        ctrl.isStreaming(num, function (isOn) {
            if (isOn) ctrl.joinStream(num);
            else alert("User is not streaming!");
        });
        addLog("Joining stream  " + num);
    });
    ctrl.receive(function (session) {
        session.connected(function (session) {
            //$("#live_video_append").html(session.video);
            //$("#live_video_append").find("video").attr("class", "coversize wh100 floatmodal_withself floatmodal_expand black modal-trigger");
            //$("#live_video_append").find("video").attr("data-target", "grapevine_livevideocall_controller");
            //$("#live_video_append").find("video").attr("id", "live-remote-video");
            video_out.appendChild(session.video);
            addLog(session.number + " has joined.");
            //stream_info.hidden = false;
        });
        session.ended(function (session) { addLog(session.number + " has left."); });
    });
    ctrl.streamPresence(function (m) {
        if ($("#live_streaming_video").attr("LiveFeedChannelID") == m.uuid && m.action == "Leave") {
            $("#live_streaming_video").modal("close");
            GetChildFeeds();
            M.toast({ html: "Live streaming has been stopped." }, 1000);
        }
        $("#end-live-video").attr("Joined", m.occupancy);
        addLog(m.occupancy + " currently watching.");
    });
    return false;

}

function getVideo(number){
    return $('*[data-number="'+number+'"]');
}

function addLog(log){
    $('#live_logs').html("<p>" + log + "</p>");
}
var live_timeinterval;
function live_interval() {
    var timer2 = "0:00:00";
    live_timeinterval = setInterval(function () {


        var timer = timer2.split(':');
        //by parsing integer, I avoid all extra string processing
        var hours = parseInt(timer[0], 10);
        var minutes = parseInt(timer[1], 10);
        var seconds = parseInt(timer[2], 10);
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
            hours++;
        }
        //minutes = (minutes < 10) ?  minutes : minutes;
        $('#live-timer').html(hours + ":" + minutes + ":" + seconds);
        timer2 = hours + ":" + minutes + ":" + seconds;
    }, 1000);
}
function end(){
    if (!window.phone) return;
    ctrl.hangup();
    //clearInterval(timeinterval);
    //if ($("#live_streaming_video").attr("LiveFeedChannelID") != $("#user_FeedChannelID").val()) {
      
    //    $("#live-remote-video").removeAttr("jointype");
    //   // phone.Unsubscribe(ChannelName);
      
    //}
    $("#live_video_append").html("");
    //$("#live-remote-video").attr("src", "");
    $("#live_notification").modal("close");
    var ChannelName = $("#live_streaming_video").attr("ChannelName");
    pubnubmsg.unsubscribe({ channels: [ChannelName + "-msg"] });
    $("#live_streaming_video").removeAttr("ChannelName");
    $("#recording_notification").modal("close");
    if ($("#start-recording").attr("recordtype") == "Stop") {
        StopeRecording();
    }
    
    $("#live_streaming_video").modal("close");
    //$("#LiveStream").modal("close");
    var FeedID = $("#end-live-video").attr("FeedID");
    var StartDate = $("#end-live-video").attr("StartDate");
    var EndDate = today.toShortFormat();
    
    var FormatAmPm = formatAMPM(new Date());
    EndDate = EndDate + " " + FormatAmPm;
    var FeedText = "Stop Live Video";
    var Joined = $("#end-live-video").attr("Joined");
    if ($("#live_streaming_video").attr("LiveFeedChannelID") == $("#user_FeedChannelID").val())
    {
        crm_update_feed(FeedID, "1", "1", FeedText, StartDate, EndDate, Joined);
    }
	
    //	phone.pubnub.unsubscribe(); // unsubscribe all?
}

function genEmbed(w,h){
    if (!streamName) return;
    var url = "http://kevingleason.me/SimpleRTC/embed.html?stream=" + streamName;
    var embed    = document.createElement('iframe');
    embed.src    = url;
    embed.width  = w;
    embed.height = h;
    embed.setAttribute("frameborder", 0);
    //embed_demo.innerHTML = "<a href='embed_demo.html?stream="+streamName+"&width="+w+"&height="+h+"'>Embed Demo</a>"
    //embed_code.innerHTML = 'Embed Code: ';
    //embed_code.appendChild(document.createTextNode(embed.outerHTML));
}

function errWrap(fxn, form){
    try {
        return fxn(form);
    } catch(err) {
        alert("WebRTC is currently only supported by Chrome, Opera, and Firefox");
        return false;
    }
}
(function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
    (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new
		Date();a=s.createElement(o),
		m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
})(window,document,'script','//www.google-analytics.com/analytics.js','ga');

ga('create', 'UA-46933211-3', 'auto');
ga('send', 'pageview');







//-------Start Video Recording------////
start_recording.onclick = function () {
    var recordtype = $(this).attr("recordtype");
    var stream = "";
    if (recordtype == "Start") {
        $("#recording_notification").modal("open");
        $(this).attr("recordtype", "Stop");
        StartRecording();
    }
    else {
        $("#recording_notification").modal("close");
        $(this).attr("recordtype", "Start");
        StopeRecording();
    }
}

// Store a reference of the preview video element and a global reference to the recorder instance
var recordvideo = document.createElement('video');

//var videoWidth = document.getElementById('video-width').value || 320;
//var videoHeight = document.getElementById('video-height').value || 240;

recordvideo = mergeProps(recordvideo, {
    controls: true,
    muted: true,
    width: 320,
    height: 240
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
function StartRecording() {
    // Request access to the media devices
    
    videostream = phone.mystream;
    // Display a live preview on the video element of the page
    setSrcObject(videostream, recordvideo);

    // Start to display the preview on the video element
    // and mute the video to disable the echo issue !

    recordvideo.play();
    recordvideo.muted = true;

    // Initialize the recorder
    recorder = new RecordRTCPromisesHandler(videostream, {
        mimeType: 'video/webm',
        bitsPerSecond: 128000
    });

    // Start recording the video
    recorder.startRecording().then(function () {
        console.info('Recording video ...');
    }).catch(function (error) {
        console.error('Cannot start video recording: ', error);
    });

    // release stream on stopRecording
    recorder.stream = videostream;

    // Enable stop recording button

}
function StopeRecording() {
    recorder.stopRecording().then(function () {
        console.info('stopRecording success');

        // Retrieve recorded video as blob and display in the preview element
        var videoBlob = recorder.getBlob();
        var file = recorder.blob;
        invokeSaveAsDialog(file);
        //recordvideo.src = URL.createObjectURL(videoBlob);
        //recordvideo.play();

        // Unmute video on preview
        recordvideo.muted = false;

        // Stop the device streaming
        //recorder.stream.stop();

    }).catch(function (error) {
        console.error('stopRecording failure', error);
    });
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


//-------End Video Recording------////