/*

Local Media Streams Object
a.	Media Name (File Name)
b.	Media Source type
			0 – Device Camera
			1 – Video File
			2 – Audio File
			3 – Image File
			4 – Screen Share
			5 – Application Share
			6 – Browser tab share
			7 - Document Share
			8 –2D Drawing canvas
			9 – 3D Drawing Canvas
c.	Media Stream ID & Track IDs	
d.	Default Media Stream (Very first stream, useful for its audio track)
1 – Default
0 – Normal
e.	Status (On/off)
f.	Now Playing 1 yes,0  no
g.	Has its own audio 1 yes, 0 no
h.	Can be removed yes/no

Local Canvas Composition Objects
a.	Canvas Name
b.	Array of 
a.	Media stream Object index
b.	X 
c.	Y
d.	Width
e.	Height
f.	Media Stream Frame rate
c.	Floating self-video over canvas Media Stream Object Index
d.	Canvas frame rate
e.	Canvas Filter

*/

/*
*  Copyright (c) 2015 The WebRTC project authors. All Rights Reserved.
*
*  Use of this source code is governed by a BSD-style license
*  that can be found in the LICENSE file in the root of the source
*  tree.
*/

'use strict';

//const videoElement = document.querySelector('#myVideoRinger');
//const flip_camera = document.getElementById("flip_camera");
const video = document.querySelector('#video');
const myVideo5 = document.querySelector('#myVideo');
const myVideo25 = document.querySelector('#myVideo25');
const myVideoRinger1 = document.querySelector('#myVideoRinger');
const audioInputSelect2 = document.querySelector('select#audioSource');
//const audioOutputSelect = document.querySelector('select#audioOutput');
const videoSelect5 = document.querySelector('select#videoSource');
const selectors = [audioInputSelect2, videoSelect5];

var myLocalStream = [];
var myLocalStreamLabel = [];
var labelcount = 0;
function gotDevices(deviceInfos) {
  // Handles being called several times to update labels. Preserve values.
  const values = selectors.map(select => select.value);
  selectors.forEach(select => {
    while (select.firstChild) {
      select.removeChild(select.firstChild);
    }
  });
  for (let i = 0; i !== deviceInfos.length; ++i) {
      if (i == 0) {
          $("#AllMedia").html("");
      }
      const deviceInfo = deviceInfos[i];
      //InsertMediaDevice(deviceInfos[i].deviceId, deviceInfos[i].groupId, deviceInfos[i].kind, deviceInfos[i].label);
    
      if (deviceInfo.kind === 'videoinput') {
          labelcount = labelcount + 1;
        const option = document.createElement('option');
        var label = deviceInfo.label || `camera ${myLocalStreamLabel.length + 1}`
        var deviceid = deviceInfo.deviceId;
        var DefaultMediaStream = "0";
        var Status = "Off";
        var NowPlaying = "0";
        if (labelcount == 1) {
            DefaultMediaStream = "1";
            Status = "On";
            NowPlaying = "1";
        }
        myLocalStreamLabel.push({ DeviceID: deviceid, MediaName: label, MediaSourcetype: 0, MediaSTreamID: "",MediaStream:"", DefaultMediaStream: DefaultMediaStream, Status: Status, NowPlaying: NowPlaying, HasItsOwnAudio: "1" });
    } else {
      //console.log('Some other kind of source/device: ', deviceInfo);
    }
  }
  selectors.forEach((select, selectorIndex) => {
    if (Array.prototype.slice.call(select.childNodes).some(n => n.value === values[selectorIndex])) {
      select.value = values[selectorIndex];
    }
  });
}
function CreateDropDown(stream, label, option) {
   
    option.value = stream.id;
    option.text = label;
    
    var MediaItem = '<div class="d-flex alignv padding5px bg_tran_white brds5px mb15px upwardeffect selectMedia" Name="' + label + '" SourceType="0" streamid="' + stream.id + '">' +
                        '<span class="cr_toggle mr8px">'+
                           ' <input type="checkbox" class="cr_input input-default">'+
                          '  <i class="cr_default"><i class="box35px grey lighten-1 circle waves-effect waves-light green-text mw35px material-icons point-flex c_black">play_arrow</i></i>'+
                         '   <i class="cr_active"><i class="box35px  grey lighten-1 circle waves-effect waves-light mw35px red-text material-icons point-flex c_black ">pause</i></i>'+
                        '</span>'+
                        '<div class="fg1 c_black">'+
                          '  <div class="bold_ex f16px text_ellipse1lines">'+label+'</div>'+
                        '</div>'+
                        //'<a href="#!" class="box35px waves-effect waves-circle mw35px material-icons point-flex" remove>close</a>'+
                    '</div>';
    $("#AllMedia").append(MediaItem);
    videoSelect5.appendChild(option);
}
function CreateDevices() {
    $("#AllMedia").html("");
    var newarray = myLocalStreamLabel.reverse();
    $.each(newarray, function (i) {
        var removeme = "";
        
        if (newarray[i].DefaultMediaStream == "0") {
             removeme = "removeme";
        }
        var MediaItem = '<div class="d-flex alignv padding5px bg_tran_white brds5px mb15px upwardeffect selectMedia"  Name="' + newarray[i].MediaName + '" SourceType="0" DeviceID="' + newarray[i].DeviceID + '" ' + removeme + '>' +
                       '<span class="cr_toggle mr8px">' +
                          ' <input type="checkbox" class="cr_input input-default">' +
                         '  <i class="cr_default"><i class="box35px grey lighten-1 circle waves-effect waves-light green-text mw35px material-icons point-flex c_black">play_arrow</i></i>' +
                        '   <i class="cr_active"><i class="box35px  grey lighten-1 circle waves-effect waves-light mw35px red-text material-icons point-flex c_black ">pause</i></i>' +
                       '</span>' +
                       '<div class="fg1 c_black">' +
                         '  <div class="bold_ex f16px text_ellipse1lines">' + newarray[i].MediaName + '</div>' +
                       '</div>' +
                       '<a href="#!" class="box35px waves-effect waves-circle mw35px material-icons point-flex" ' + removeme + '>close</a>' +
                   '</div>';
        $("#AllMedia").append(MediaItem);
    });
   
  
}
 navigator.mediaDevices.getUserMedia({audio: true, video: true});   


 navigator.mediaDevices.enumerateDevices().then(gotDevices).then(CreateDevices).catch(handleError1);

 


// Attach audio output device to video element using device/sink ID.
function attachSinkId(element, sinkId) {
  if (typeof element.sinkId !== 'undefined') {
    element.setSinkId(sinkId)
        .then(() => {
          console.log(`Success, audio output device attached: ${sinkId}`);
        })
        .catch(error => {
          let errorMessage = error;
          if (error.name === 'SecurityError') {
            errorMessage = `You need to use HTTPS for selecting audio output device: ${error}`;
          }
          console.error(errorMessage);
          // Jump back to first output device in the list as it's the default.
          //audioOutputSelect.selectedIndex = 0;
        });
  } else {
    console.warn('Browser does not support output device selection.');
  }
}

//function changeAudioDestination() {
//  const audioDestination = audioOutputSelect.value;
//  attachSinkId(videoElement, audioDestination);
//}



function gotStream(stream) {
   // alert(stream)
    window.stream = stream; // make stream available to console
    var abc = navigator.mediaDevices.getSupportedConstraints();

    if (myVideo5 != null) {
        if (stream.getVideoTracks().length > 0) {
            myVideo5.srcObject = stream;
            myVideo25.srcObject = stream;
            myVideoRinger1.srcObject = stream;
        }
      
    }
    else if (video != null) {
        video.srcObject = stream;
    }
   
  return navigator.mediaDevices.enumerateDevices();
}

function handleError1(error) {
    //alert(error.message+"+"+ error.name)
  console.log('navigator.MediaDevices.getUserMedia error: ', error.message, error.name);
}

function start() {
  if (window.stream) {
      window.stream.getTracks().forEach(track => {
          track.stop();
      });
  }
  const audioSource = audioInputSelect2.value;
  const videoSource = videoSelect5.value;

  const constraints = {
      audio:true,
    video: {deviceId: videoSource ? {exact: videoSource} : undefined}
  };
  navigator.mediaDevices.getUserMedia(constraints).then(gotStream).then(gotDevices).catch(handleError1);
}

function ChangeAudio() {
    if (window.stream) {
        window.stream.getTracks().forEach(track => {
            if (track.kind == "audio") {

                track.stop();
            }
            
        });
    }
    const audioSource = audioInputSelect2.value;
    const constraints = {
        audio: { deviceId: audioSource ? { exact: audioSource } : undefined },
       
    };
    navigator.mediaDevices.getUserMedia(constraints).then(gotStream).then(gotDevices).catch(handleError1);
}
var front = false;


function ChangeVideo() {
    //if (window.stream) {
    //    window.stream.getTracks().forEach(track => {
    //        if (track.kind == "video") {

    //            track.stop();
    //        }

    //    });
    //}
 
    const videoSource = videoSelect5.value;
    var callId = $(".AudioOff").attr("fromUUid");
    //alert(callId);
    if (callId != undefined) {
        //alert(stream.id);
        webRtcPhone.ChangeMedia(callId, {
            StreamID: videoSource
        })
    }
    $.each(myLocalStream, function (i) {
        if (myLocalStream[i].id == videoSource) {
           var stream = myLocalStream[i]; // make stream available to console
           
            if (myVideo5 != null) {
                if (stream.getVideoTracks().length > 0) {
                    myVideo5.srcObject = stream;
                    myVideo25.srcObject = stream;
                    myVideoRinger1.srcObject = stream;
                }
            }
           
        }
    });

}

audioInputSelect2.onchange = ChangeAudio;
