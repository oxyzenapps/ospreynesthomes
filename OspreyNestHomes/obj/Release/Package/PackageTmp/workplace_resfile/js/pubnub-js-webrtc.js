if (media_server == "HLS" || media_server == "nonms"|| media_server == "rtmp") {

    var turnToken = {
        urls: ["stun:stun.l.google.com:19302"]
    }

    var SubscriberIndex = "";

    var ObjectID = urlParam("ObjectID");
    var MyRelayUUID = "";
    var ConnectedRemoteVideo = "";
    var offersent = 0;
    var addTrackCount = 0;
    var PeerCreateAnswerCount = 0;
    var PeerCreateAnswerIndex = -1;
    function DisconnectUser(UUID) {
        var index = ConnectedUsers.findIndex(x => x.UserUUID === UUID)
        if (index != -1) {

            var peerConnection = ConnectedUsers[index].peerConnection;
            if (peerConnection) {
                peerConnection.close();
                ConnectedUsers[index].Status = "Disconnected";
                // delete this.peerConnection;
            }
            if (peerConnection) {
                peerConnection.ontrack = null;
                peerConnection.onremovetrack = null;
                peerConnection.onremovestream = null;
                peerConnection.onicecandidate = null;
                peerConnection.oniceconnectionstatechange = null;
                peerConnection.onsignalingstatechange = null;
                peerConnection.onicegatheringstatechange = null;
                peerConnection.onnegotiationneeded = null;


                peerConnection.close();
                peerConnection = null;
            }

            ConnectedUsers.splice(index, 1);
            if (urlParam("Signal").indexOf("LCV") == -1 && urlParam("Signal").indexOf("LCA") == -1) {
                DesignVideoCall();
            }


        }
    }


    function DesignVideoCall() {
        var Signal=urlParam("Signal");
        $('.timer').addClass("d-none");
        $('.timer_count').removeClass("d-none");
        var addclass = "";
        var height_width = "width:100%;height:100%";
        var height_width1 = "";

        if (ConnectedUsers.length > 0) {
            if (ConnectedUsers.length == 2) {
                addclass = "two-ele_res";
                height_width = "height:200px;width:400px;";
                height_width1 = "";
            }
            else if (ConnectedUsers.length == 3) {
                addclass = "three-ele_res";
                height_width = "height:200px;width:200px;";
                height_width1 = "height:200px;width:400px;";
            }
            else if (ConnectedUsers.length == 4) {
                addclass = "four-ele_res";
                height_width = "height:200px;width:400px;";
                height_width1 = "";
            }
            if (Signal.indexOf("LCV") != -1 || Signal.indexOf("LCA") != -1) {
                var index = ConnectedUsers.length - 1;
                //var index = ConnectedUsers.findIndex(x=>x.UserUUID == MyRelayUUID);
                if (MyRole == "Subscriber") {

                    if (Signal.indexOf("LCA") != -1) {
                        var userDetail = GetFeedDetail(UrlFeedID);
                        //$("#AllRemoteVideo").addClass("d-none");
                        //$("#AllRemoteVideo").prev().removeClass("d-none");
                        //$("#AllRemoteVideo").prev().attr("src", userDetail.FeedByContact_Img);
                        $("#Slidervideos").addClass("d-none");
                        $("#Slidervideos").prev().removeClass("d-none");
                        $("#Slidervideos").prev().attr("src", userDetail.FeedByContact_Img);
                    }
                    else {
                        $("#Slidervideos").prev().addClass("d-none");
                        //$("#AllRemoteVideo").prev().addClass("d-none");
                    }
                    $("#AllRemoteVideo").html("");
                    if (index != -1) {
                      
                        //$("#AllRemoteVideo").removeAttr("class");
                        if (addclass == "") {
                            addclass = "responsive_section wh100";
                        }

                        //$("#AllRemoteVideo").attr("class", addclass);
                        if (urlParam("Signal").indexOf("LCA") != -1) {
                            $("#Slidervideos").addClass("d-none");
                        }
                        else {
                            $("#Slidervideos").prev().addClass("d-none");
                        }
                        var remote_video = document.createElement('video');
                        var stream = ConnectedUsers[index].Stream;
                        var videoid = "remote-video";
                        //var videotracks = stream.getVideoTracks()[0];
                        //var audiotracks = stream.getAudioTracks()[0];
                        remote_video.setAttribute("class", "wh100 coversize  vam");

                        remote_video.setAttribute("playsinline", "");
                        remote_video.setAttribute("autoplay", "");
                        remote_video.setAttribute("id", videoid);
                        console.log(stream.getTracks())
                        setSrcObject(stream, remote_video);
                        var html = "<div class='fg1 relative slideno' style='width:100%;height:100%' >" +
                               "<div id='videotagremote_video' style='width:100%;height:100%'></div>" +
                                               "<div class='absolute center-align w100 bottomleft0px  padding10px'>" +
                                                 "  <span class='bg_tran_black brds10px padding5px10px bold vcall_user_name'></span>" +
                                                  " <div class='box80px mw50px'></div>" +
                                               "</div>" +
                                           "</div>";
                        
                        $("#AllRemoteVideo").find("#videotagremote_video").parent().remove();
                        $("#AllRemoteVideo").append(html);


                        //var html = "<div class='fg1 relative' style='width:100%;height:100%'><div id='videotagremote_video'></div>" +
                        //                      //remote_video +

                        //                      "<div class='absolute center-align w100 bottomleft0px  padding10px hide'>" +
                        //                       "   <span class='bg_tran_black brds10px padding5px10px bold'> </span>" +
                        //                        "  <div class='box80px mw50px'></div>" +
                        //                      "</div>" +
                        //                  "</div>";

                        //$("#AllRemoteVideo").append(html);
                        $("#AllRemoteVideo").find("#videotagremote_video").append(remote_video);
                        var isPlaying = remote_video.currentTime > 0 && !remote_video.paused && !remote_video.ended
                  && remote_video.readyState > 2;

                        if (!isPlaying) {
                            remote_video.addEventListener('load', function () {
                                remote_video.play();

                            }, 0);
                            //remote_video.play();
                        }


                    }

                }
            }
            else if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1) {
                //$("#AllRemoteVideo").html("");
                
                $("#remotediv").parent().addClass("hide");
                $("#AddNewUser").modal("close");
                var iconclass = "fa fa-microphone";
                $("#myVideoRinger").addClass("d-none");
                $("#myVideoRinger").prev().removeClass("d-none");
                
                if (Signal.indexOf("!101.VCS") != -1) {
                    iconclass = "fa fa-video-camera";
                    $("#myVideoRinger").removeClass("d-none");
                    $("#myVideoRinger").prev().addClass("d-none");
                }
                
                if (addclass == "") {
                    addclass = "wh100";
                }
                $("#MinimizeFrame").addClass("d-none");
                console.log(ConnectedUsers.length + "connected users to DesignVideoCall");
               
                if (ConnectedUsers.length > 0) {

                    var lastindex = "";
                    $.each(ConnectedUsers, function (i) {
                    console.log("index of users "+i)
                        
                        $("#videocallring").modal("close");
                      
                            lastindex = i;
                            var style = "";
                            if (i == 2) {
                                style = height_width1;
                            }
                            else {
                                style = height_width;
                            }
                             style = "style='" + style + "'";
                           console.log(style);
                             var html = "<div class='fg1 relative slideno' " + style + " slider='" + i + "'>" +
                                "<div id='AllRemoteVideo_" + i + "' " + style + "></div>" +
                                                "<div class='absolute center-align w100 bottomleft0px  padding10px'>"+
                                                  "  <span class='bg_tran_black brds10px padding5px10px bold vcall_user_name'></span>"+
                                                   " <div class='box80px mw50px'></div>"+
                                                "</div>"+
                                            "</div>";
                           
                            console.log($("#AllRemoteVideo").find("#AllRemoteVideo_" + i).length+" videos and index "+ i);
                            $("#AllRemoteVideo").find("#AllRemoteVideo_" + i).parent().remove();
                        
                               $("#AllRemoteVideo").append(html);
                           
                        var remote_video = document.createElement('video');
                        var remote_image = document.createElement('img');

                        var stream = ConnectedUsers[i].Stream;


                       var UserUUID = ConnectedUsers[i].UserUUID;
                            var UserDetail = GetUserName(UserUUID);
                            var UserPic = UserDetail.Profile_Pic;
                            var username = UserDetail.full_name;

                        var videoid = "remote-video";
                        var imageid = "remote-image";
                        var divid = "videos_div";
                        if (i != 0) {
                            videoid = videoid + "" + i;
                            imageid = imageid + "" + i;
                            divid = divid + "" + i;
                        }

                        remote_image.setAttribute("src", UserPic);
                        remote_image.setAttribute("class", "wh100 coversize  vam");
                        

                        remote_image.setAttribute("id", imageid);


                        remote_video.setAttribute("class", "wh100 coversize  vam");
                        
                        remote_video.setAttribute("playsinline", "");
                        remote_video.setAttribute("autoplay", "");

                        remote_video.setAttribute("id", videoid);
                        setSrcObject(stream, remote_video);

                        $("#AllRemoteVideo").find("#AllRemoteVideo_" + i).find("#" + videoid).remove();
                        $("#AllRemoteVideo").find("#AllRemoteVideo_" + i).find("#" + imageid).remove();
                        $("#AllRemoteVideo").find("#AllRemoteVideo_" + i).append(remote_video);
                        $("#AllRemoteVideo").find("#AllRemoteVideo_" + i).append(remote_image);
                        $("#AllRemoteVideo").find("#AllRemoteVideo_" + i).find(".vcall_user_name").html(username);
                        
                        var datetime = GetCurrentDateTime();
                        console.log("video designed date time:" + datetime);
                        var isPlaying = remote_video.currentTime > 0 && !remote_video.paused && !remote_video.ended
                    && remote_video.readyState > 2;

                        if (!isPlaying) {
                            remote_video.play();

                        }
                        if (urlParam("Signal").indexOf("!201.ACS") != -1) {
                            $(remote_image).removeClass("d-none");
                            $(remote_video).addClass("d-none");
                            ConnectedRemoteVideo = remote_video;
                        }
                        else {
                            $(remote_image).addClass("d-none");
                            $(remote_video).removeClass("d-none");
                        }
                        
                            $("#DesktopVideoCall").modal("open");
                        
                        //remote_video.play();

                    });
                    $('.carousel_fullwidth.carousel.carousel-slider').carousel({
                        fullWidth: true,
                        indicators: true,
                    });
                }
            }

        }

    }
    function getDevices() {
        const devices = navigator.mediaDevices.enumerateDevices();
        const audioDevices = devices.filter(device => device.kind === 'audiooutput');
        remote_video.setSinkId(audioDevices[0].deviceId);
    }
    function initjoin(userpubnub, globalChannel) {
        var AdminUUID = "";
        if (MyRole == "") {
            MyRole = "Subscriber";
        }
        var Signal = urlParam("Signal");
        userpubnub.hereNow({
            channels: [globalChannel],
            includeUUIDs: true,
            includeState: true
        }).then((response) => {
            if (response) {
                var CallToAlluser = response.channels[globalChannel].occupants;

                $.each(CallToAlluser, function (i) {
                    var state = JSON.parse(CallToAlluser[i].state);
                    if (CallToAlluser[i].uuid != userpubnub.UUID && CallToAlluser[i].state != undefined && state.Role == "Admin") {
                        AdminUUID = CallToAlluser[i].uuid;
                        if (Signal == "LCV") {
                            userpubnub.signal({
                                channel: globalChannel,
                                message: "#301.LCV." + userpubnub.UUID,
                            })
                        }
                        else {
                            userpubnub.signal({
                                channel: globalChannel,
                                message: "#401.LCA." + userpubnub.UUID,
                            })
                        }

                    }
                })
            }
        });
    }
    function JoinRequest(userpubnub, UserUUID) {
        var globalChannel = 'grapevine-webrtc-' + UrlFeedID;
        var Signal = urlParam("Signal");
        if (SubscriberObjects.length == 0) {
            SubscriberIndex = index;
            SubscriberObjects.push({ UUID: UserUUID, RelayUUID: userpubnub.UUID });


            if (Signal == "LCV") {
                userpubnub.signal({
                    channel: globalChannel,
                    message: "#302.LVR." + userpubnub.UUID + "." + UserUUID,
                });
            }
            else {
                userpubnub.signal({
                    channel: globalChannel,
                    message: "#402.LAR." + userpubnub.UUID + "." + UserUUID,
                });
            }


        }
        else {
            var index = SubscriberObjects.findIndex(x => x.UUID === UserUUID)
            var RelayUUID = "";
            if (index == -1) {
                index = SubscriberObjects.length - 1;

                RelayUUID = SubscriberObjects[index].UUID;
                SubscriberObjects.push({ UUID: UserUUID, RelayUUID: RelayUUID });
            }
            else {
                RelayUUID = SubscriberObjects[index].RelayUUID;
                if (index > 0) {
                    var index1 = SubscriberObjects.findIndex(x => x.UUID === RelayUUID)
                    RelayUUID = SubscriberObjects[index1].RelayUUID
                    SubscriberObjects[index].RelayUUID = RelayUUID
                    SubscriberObjects.splice(index1, 1);
                }

            }


            if (Signal == "LCV") {
                userpubnub.signal({
                    channel: globalChannel,
                    message: "#302.LVR." + RelayUUID + "." + UserUUID,
                });
            }
            else {
                userpubnub.signal({
                    channel: globalChannel,
                    message: "#402.LAR." + RelayUUID + "." + UserUUID,
                });
            }

        }
    }
    var ConnectedUsers = [];
    var SubscriberObjects = [];
    (function () { function r(e, n, t) { function o(i, f) { if (!n[i]) { if (!e[i]) { var c = "function" == typeof require && require; if (!f && c) return c(i, !0); if (u) return u(i, !0); var a = new Error("Cannot find module '" + i + "'"); throw a.code = "MODULE_NOT_FOUND", a } var p = n[i] = { exports: {} }; e[i][0].call(p.exports, function (r) { var n = e[i][1][r]; return o(n || r) }, p, p.exports, r, e, n, t) } return n[i].exports } for (var u = "function" == typeof require && require, i = 0; i < t.length; i++) o(t[i]); return o } return r })()({
        1: [function (require, module, exports) {
            "use strict";

            function newUuid() {
                return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, function (c) {
                    return (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16);
                });
            }

            function request(url, method, options) {
                return new Promise(function (resolve, reject) {
                    var xhr = new XMLHttpRequest();
                    var contentTypeIsSet = false;
                    options = options || {};
                    xhr.open(method, url);

                    for (var header in options.headers) {
                        if ({}.hasOwnProperty.call(options.headers, header)) {
                            header = header.toLowerCase();
                            contentTypeIsSet = header === 'content-type' ? true : contentTypeIsSet;
                            xhr.setRequestHeader(header, options.headers[header]);
                        }
                    }

                    if (!contentTypeIsSet) {
                        xhr.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
                    }

                    xhr.onload = function () {
                        if (xhr.status >= 200 && xhr.status < 300) {
                            var response;

                            try {
                                response = JSON.parse(xhr.response);
                            } catch (e) {
                                response = xhr.response;
                            }

                            resolve(response);
                        } else {
                            reject({
                                status: xhr.status,
                                statusText: xhr.statusText
                            });
                        }
                    };

                    xhr.send(JSON.stringify(options.body));
                });
            }

            function isValidConstructorConfig(config) {
                var functionName = 'isValidConstructorConfig';
                var isValid = true;

                if (!config.pubnub) {
                    var message = "WebRTC [".concat(functionName, "] error. ") + 'Cannot initialize [WebRtcPhone] without passing an instance of ' + 'the PubNub JS SDK.';
                    console.error(message);
                    isValid = false;
                }

                if (!config.onIncomingCall) {
                    var _message = "WebRTC [".concat(functionName, "] error. ") + 'Cannot initialize [WebRtcPhone] without passing a handler for ' + 'the [onIncomingCall] event.';

                    console.error(_message);
                    isValid = false;
                }

                if (!config.onCallResponse) {
                    var _message2 = "WebRTC [".concat(functionName, "] error. ") + 'Cannot initialize [WebRtcPhone] without passing a handler for ' + 'the [onCallResponse] event.';

                    console.error(_message2);
                    isValid = false;
                }

                if (!config.onPeerStream) {
                    var _message3 = "WebRTC [".concat(functionName, "] error. ") + 'Cannot initialize [WebRtcPhone] without passing a handler for ' + 'the [onPeerStream] event.';

                    console.error(_message3);
                    isValid = false;
                }

                if (!config.onDisconnect) {
                    var _message4 = "WebRTC [".concat(functionName, "] error. ") + 'Cannot initialize [WebRtcPhone] without passing a handler for ' + 'the [onDisconnect] event.';

                    console.error(_message4);
                    isValid = false;
                }

                return isValid;
            }

            module.exports = {
                newUuid: newUuid,
                request: request,
                isValidConstructorConfig: isValidConstructorConfig
            };

        }, {}],
        2: [function (require, module, exports) {
            "use strict";

            function _typeof2(obj) {
                if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol")
                { _typeof2 = function _typeof2(obj) { return typeof obj; }; }
                else {
                    _typeof2 = function _typeof2(obj)
                    { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; };
                } return _typeof2(obj);
            }

            var _util = require("./helpers/util.js");

            function _typeof(obj) {
                if (typeof Symbol === "function" && _typeof2(Symbol.iterator) === "symbol") {
                    _typeof = function _typeof(obj) {
                        return _typeof2(obj);
                    };
                } else {
                    _typeof = function _typeof(obj) {
                        return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : _typeof2(obj);
                    };
                }

                return _typeof(obj);
            }

            function _classCallCheck(instance, Constructor) {
                if (!(instance instanceof Constructor)) {
                    throw new TypeError("Cannot call a class as a function");
                }
            }

            //var webrtcpubnub = new PubNub({
            //    publishKey: 'pub-c-c44a9690-b166-435c-a8a2-454e5ce51c47',
            //    subscribeKey: 'sub-c-0ffe066c-a1dd-11ea-8e71-f2b83ac9263d',
            //    uuid: urlParam("MyFeedChannelID")
            //});
            var webrtcpubnub = new grapevine_io();
            var obj = {
                "App_Name": "Grapevine", "Key_Set_Name": "Webrtc", "Publish_Key": "Pub-2",
                "Subscribe_Key": "Sub-2", "Secret_Key": "Secret-2", "UUID": urlParam("MyFeedChannelID"), "Purpose": "Webrtc"
            };
            
            webrtcpubnub.connect(obj);
           
            //var mychannel = 'grapevine-webrtc-' + urlParam("FeedID");
            //webrtcpubnub.subscribe({
            //    channels: [mychannel],
            //    withPresence: true
            //});
            function _defineProperties(target, props) {
                for (var i = 0; i < props.length; i++) {
                    var descriptor = props[i];
                    descriptor.enumerable = descriptor.enumerable || false;
                    descriptor.configurable = true;
                    if ("value" in descriptor) descriptor.writable = true;
                    Object.defineProperty(target, descriptor.key, descriptor);
                }
            }

            function _createClass(Constructor, protoProps, staticProps) {
                if (protoProps) _defineProperties(Constructor.prototype, protoProps);
                if (staticProps) _defineProperties(Constructor, staticProps);
                return Constructor;
            }

            //var peerIceCandidateEvent = ['$' + 'webRTC', 'peerIceCandidate'].join('.');
            //var incomingCallEvent = ['$' + 'webRTC', 'incomingCall'].join('.');
            //var callResponseEvent = ['$' + 'webRTC', 'callResponse'].join('.');

            var peerIceCandidateEvent = 'peerIceCandidate';
            var incomingCallEvent = 'incomingCall';
            var callResponseEvent = 'callResponse';

            var isChrome = /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor);
            var senderevent = [];

            var WebRtcPhone = function () {
                function WebRtcPhone(config) {
                    var _this = this;

                    _classCallCheck(this, WebRtcPhone);

                    if (!(0, _util.isValidConstructorConfig)(config)) return;
                    //webrtcpubnub.connect(obj);
                    this.pubnub = webrtcpubnub;
                    this.onIncomingCall = config.onIncomingCall;
                    this.onCallResponse = config.onCallResponse;
                    this.onPeerStream = config.onPeerStream;
                    this.onDisconnect = config.onDisconnect;
                    this.myStream = config.myStream;
                    this.rtcConfig = config.rtcConfig;
                    this.ignoreNonTurn = config.ignoreNonTurn;
                    var myUuid = this.pubnub.UUID;
                    this.pubnub.addListener({
                        connected: function () {
                            console.log("connected from webrtc js");
                           
                        },
                        message: function message(event) {
                            var channel = event.channel;

                            var globalChannel = 'grapevine-webrtc-' + UrlFeedID;
                            if (globalChannel == channel && event.message.Status == "Disconnected") {
                                DisconnectUser(event.publisher)
                            }


                            var isIncomingCall = channel.includes(incomingCallEvent);
                            var isCallResponse = channel.includes(callResponseEvent);
                            var isPeerIceCandidate = channel.includes(peerIceCandidateEvent);

                            var isForMe = channel.includes(myUuid);
                            var isForFeedID = channel.includes(UrlFeedID);
                            if (isIncomingCall && isForMe && isForFeedID) {
                                incomingCall.call(_this, event.message);
                            } else if (isCallResponse && isForMe && isForFeedID) {
                                callResponse.call(_this, event.message);
                            } else if (isPeerIceCandidate && isForMe && isForFeedID) {
                                peerIceCandidate.call(_this, event.message);
                            }

                        }
                    });

                    var incomingCallChannel = [incomingCallEvent, UrlFeedID, myUuid].join('-');
                    var callResponseChannel = [callResponseEvent, UrlFeedID, myUuid].join('-');
                    var peerIceCandidateChannel = [peerIceCandidateEvent, UrlFeedID, myUuid].join('-');
                    setTimeout(function run() {
                        if (_this.pubnub.isConnected) {
                            _this.pubnub.subscribe({
                                channels: [incomingCallChannel, callResponseChannel, peerIceCandidateChannel]
                            });
                        }
                        else {
                            setTimeout(run,100)
                        }
                    },100)
                    
                }

                _createClass(WebRtcPhone, [{
                    key: "callUser",
                    value: function callUser(userUuid, _ref) {
                        var _this2 = this;

                        var onPeerStream = _ref.onPeerStream,
                            myStream = _ref.myStream,
                            offerOptions = _ref.offerOptions,
                            rtcConfig = _ref.rtcConfig,
                            Media_Files = _ref.Media_Files,
                            peerConnectionStateChange = this.peerConnectionStateChange
                        var myUuid = this.pubnub.UUID;
                        rtcConfig = this.rtcConfig = rtcConfig || this.rtcConfig;
                        myStream = this.myStream = myStream || this.myStream;
                        onPeerStream = this.onPeerStream = onPeerStream || this.onPeerStream;
                        offerOptions = offerOptions || {
                            offerToReceiveAudio: 1,
                            offerToReceiveVideo: 1
                        };
                        var channelName = 'grapevine-webrtc-' + urlParam("FeedID");

                        var callId = this.callId = (0, _util.newUuid)();
                        var localDescription;
                        if (userUuid != undefined) {
                            MakeConnection(onPeerStream, offerOptions, callId, rtcConfig, myStream, channelName, userUuid, myUuid, "", "", _this2, "CreateOffer", peerConnectionStateChange, Media_Files);
                        }


                    }
                },
                {
                    key: "JoinCall",
                    value: function JoinCall(UserUUID, _ref) {
                        var _this2 = this;

                        var onPeerStream = _ref.onPeerStream,
                            myStream = _ref.myStream,
                            offerOptions = _ref.offerOptions,
                            rtcConfig = _ref.rtcConfig,
                            Media_Files = _ref.Media_Files,
                          peerConnectionStateChange = this.peerConnectionStateChange
                        var myUuid = this.pubnub.UUID;
                        rtcConfig = this.rtcConfig = rtcConfig || this.rtcConfig;
                        myStream = this.myStream = myStream || this.myStream;
                        onPeerStream = this.onPeerStream = onPeerStream || this.onPeerStream;
                        offerOptions = offerOptions || {
                            offerToReceiveAudio: 1,
                            offerToReceiveVideo: 1
                        };
                        var channelName = 'grapevine-webrtc-' + urlParam("FeedID");

                        var callId = this.callId = (0, _util.newUuid)();
                        var localDescription;
                        if (UserUUID != undefined && myStream != undefined) {
                            MakeConnection(onPeerStream, offerOptions, callId, rtcConfig, myStream, channelName, UserUUID, myUuid, "", "", _this2, "CreateOffer", peerConnectionStateChange, Media_Files);
                        }
                    }
                },
                {
                    key: "disconnect",
                    value: function disconnect(userUUID, vPubNub) {
                        DisconnectUser(userUUID);

                        var globalChannel = 'grapevine-webrtc-' + UrlFeedID;
                        vPubNub.publish({
                            channel: globalChannel,
                            message: {
                                Status: "Disconnected",
                            }
                        });
                        this.callInSession = false;
                        this.onDisconnect();
                    }
                }, {
                    key: "ChangeMedia",
                    value: function ChangeMedia(Useruuid, _ref) {
                        var _this6 = this;
                        var myUuid = this.pubnub.UUID;
                        var localStream = _ref.myStream;
                        var type = _ref.type;
                        var callId = this.callId = (0, _util.newUuid)();
                        var rtcConfig = _ref.rtcConfig;
                        var Media_Files = _ref.Media_Files;
                        var offerOptions = offerOptions || {
                            offerToReceiveAudio: 1,
                            offerToReceiveVideo: 1
                        };
                        var localDescription = "";
                        $.each(ConnectedUsers, function (index) {

                            var peerConnection = ConnectedUsers[index].peerConnection;
                            var videoTrack = localStream.getVideoTracks()[0];
                            var audiotrack = localStream.getAudioTracks()[0];
                            var PeerConnectVideoSender = ConnectedUsers[index].PeerConnectVideoSender;
                            var PeerConnectAudioSender = ConnectedUsers[index].PeerConnectAudioSender;

                            if (type == "Replace") {
                                if (Media_Files.FileType != "") {
                                    if (videoTrack != undefined) {
                                        PeerConnectVideoSender[1].replaceTrack(videoTrack);
                                    }

                                    if (audiotrack != undefined) {
                                        PeerConnectAudioSender[1].replaceTrack(audiotrack);
                                    }
                                }
                                else {
                                    if (videoTrack != undefined) {
                                        PeerConnectVideoSender[0].replaceTrack(videoTrack);
                                    }

                                    if (audiotrack != undefined) {
                                        PeerConnectAudioSender[0].replaceTrack(audiotrack);
                                    }
                                }

                                console.log('Tracks replace', type);
                                PeerConnection_CreateOffer(peerConnection, _this6, localDescription, rtcConfig, offerOptions, Useruuid, callId, MyRole, Media_Files);
                            }
                            else {
                                localStream.getTracks().forEach(function (track) {
                                    if (track.kind == "video") {
                                        PeerConnectVideoSender = peerConnection.addTrack(track, localStream);
                                        if (ConnectedUsers[index].PeerConnectVideoSender.length == 1) {
                                            ConnectedUsers[index].PeerConnectVideoSender.push(PeerConnectVideoSender);
                                        }
                                        else {
                                            ConnectedUsers[index].PeerConnectVideoSender[1] = PeerConnectVideoSender;
                                        }

                                    }
                                    if (track.kind == "audio") {
                                        PeerConnectAudioSender = peerConnection.addTrack(track, localStream);
                                        if (ConnectedUsers[index].PeerConnectAudioSender.length == 1) {
                                            ConnectedUsers[index].PeerConnectAudioSender.push(PeerConnectAudioSender);
                                        }
                                        else {
                                            ConnectedUsers[index].PeerConnectAudioSender[1] = PeerConnectAudioSender;
                                        }

                                    }
                                });
                                console.log('Tracks add', type);


                                PeerConnection_CreateOffer(peerConnection, _this6, localDescription, rtcConfig, offerOptions, Useruuid, callId, MyRole, Media_Files);
                            }

                        });
                    }
                },
                {
                    key: "RemoveMedia",
                    value: function RemoveMedia(PlayBy, PlayFromUser) {
                        if (PlayBy == "Me") {
                            $.each(ConnectedUsers, function (index) {

                                var peerConnection = ConnectedUsers[index].peerConnection;

                                var PeerConnectVideoSender = ConnectedUsers[index].PeerConnectVideoSender;
                                var PeerConnectAudioSender = ConnectedUsers[index].PeerConnectAudioSender;
                                if (PeerConnectVideoSender[1] != undefined) {
                                    peerConnection.removeTrack(PeerConnectVideoSender[1]);
                                }
                                if (PeerConnectAudioSender[1] != undefined) {
                                    peerConnection.removeTrack(PeerConnectAudioSender[1]);
                                }
                                ConnectedUsers[index].PeerConnectVideoSender.splice(1, 1);
                                ConnectedUsers[index].PeerConnectAudioSender.splice(1, 1);

                            })
                        }
                        else {
                            PlayFromUser = parseInt(PlayFromUser);
                            var peerConnection = ConnectedUsers[PlayFromUser].peerConnection;

                            var PeerConnectVideoSender = ConnectedUsers[PlayFromUser].PeerConnectVideoSender;
                            var PeerConnectAudioSender = ConnectedUsers[PlayFromUser].PeerConnectAudioSender;
                            if (PeerConnectVideoSender[1] != undefined) {
                                peerConnection.removeTrack(PeerConnectVideoSender[1]);
                            }
                            if (PeerConnectAudioSender[1] != undefined) {
                                peerConnection.removeTrack(PeerConnectAudioSender[1]);
                            }
                        }


                    }
                }
                ]
                );

                return WebRtcPhone;
            }();

            function callResponse(_ref2) {
                var _this3 = this;

                var sender = _ref2.sender,
                    callId = _ref2.callId,
                    acceptedCall = _ref2.acceptedCall,
                    remoteDescription = _ref2.remoteDescription,
                    Role = _ref2.Role;

                if (acceptedCall) {
                    var index = ConnectedUsers.findIndex(x => x.UserUUID === sender)


                    ConnectedUsers[index].RemoteDescription = remoteDescription;
                    if (ConnectedUsers[index].peerConnection != undefined) {
                        try {
                            ConnectedUsers[index].Role = Role;
                            ConnectedUsers[index].peerConnection.acceptedCall = true;
                            this.callInSession = true;
                            ConnectedUsers[index].peerConnection.setRemoteDescription(remoteDescription).then(function () {
                                sendIceCandidates(sender, ConnectedUsers[index].peerConnection, callId, _this3.pubnub);
                            }).catch(function (error) {
                                var functionName = 'callResponse';
                                var message = "WebRTC [".concat(functionName, "] error.");
                                console.error(message, error);
                            });
                            offersent = 0;
                        }
                        catch (err) {
                            var result = err.message;
                        }

                    }

                }

                this.onCallResponse(acceptedCall);
            }

            function incomingCall(_ref3) {
                var _this4 = this;

                var sender = _ref3.sender,
                    callId = _ref3.callId,
                    rtcConfig = _ref3.rtcConfig,
                    remoteDescription = _ref3.remoteDescription,
                     Role = _ref3.Role,
                     Media_Files = _ref3.Media_Files,
                    peerConnectionStateChange = _this4.peerConnectionStateChange;

                var acceptedCall = true,
                    onPeerStream = "",
                    myStream = "";
                myStream = _this4.myStream = myStream || _this4.myStream;
                onPeerStream = onPeerStream || _this4.onPeerStream;
                var myUuid = _this4.pubnub.UUID;

                if (_typeof(myStream) !== 'object') {
                    var functionName = 'incomingCall';
                    var message = "WebRTC [".concat(functionName, "]:") + "No local video stream defined.";
                    console.error(message);
                }
                var channelName = 'grapevine-webrtc-' + urlParam("FeedID");
                if (MyRole == "Subscriber") {
                    var index = ConnectedUsers.findIndex(x => x.UserUUID === MyRelayUUID)
                    //var remotevideo = ConnectedUsers[index].Stream;
                    myStream = ConnectedUsers[index].Stream;
                }

                if (sender != undefined) {
                    MakeConnection(onPeerStream, "", callId, rtcConfig, myStream, channelName, sender, myUuid, remoteDescription, "", _this4, "CreateAnswer", peerConnectionStateChange, Media_Files);
                    var index = ConnectedUsers.findIndex(x => x.UserUUID === sender)
                    ConnectedUsers[index].Role = Role;
                }



                this.onIncomingCall(sender);
            }


            function MakeConnection(onPeerStream, offerOptions, callId, rtcConfig, myStream, channelName, UserUUID, UUID, RemoteDescription, MediaServerInUse, _this2, Flag, peerConnectionStateChange, Media_Files) {
                var localDescription;
                var index = ConnectedUsers.findIndex(x => x.UserUUID === UserUUID)
                if (index < 0) {

                    var peerConnection = _this2.peerConnection = new RTCPeerConnection(rtcConfig);
                    var userDetail = GetUserName(UserUUID);

                    ConnectedUsers.push({ peerConnection: peerConnection, Stream: myStream, channelName: channelName, UserUUID: UserUUID, Username: userDetail.full_name, UserPic: userDetail.Profile_Pic, UserContactID: userDetail.ContactID, UUID: UUID, RemoteDescription: "", Status: "Connected", MediaServerInUse: "", Role: MyRole, PeerConnectVideoSender: [], PeerConnectAudioSender: [], Media_Files: [] });
                    index = ConnectedUsers.length - 1;
                }
                if (Media_Files != undefined) {
                    if (Media_Files.FileType == "") {
                        if (ConnectedUsers[index].Media_Files.length > 0) {
                            ConnectedUsers[index].Media_Files[0] = Media_Files;
                        }
                        else {
                            ConnectedUsers[index].Media_Files.push(Media_Files);
                        }

                    }
                    else {
                        if (ConnectedUsers[index].Media_Files.length > 1) {
                            ConnectedUsers[index].Media_Files[1] = Media_Files;
                        }
                        else {
                            ConnectedUsers[index].Media_Files.push(Media_Files);
                        }
                    }
                }



                ConnectedUsers[index].peerConnection.ontrack = onPeerStream;
                var videoTrack = "";
                var audiotrack = "";
                if (myStream != null) {
                    videoTrack = myStream.getVideoTracks()[0];
                    audiotrack = myStream.getAudioTracks()[0];
                }



                var PeerConnectVideoSender = ConnectedUsers[index].PeerConnectVideoSender;
                var PeerConnectAudioSender = ConnectedUsers[index].PeerConnectAudioSender;
                //alert(myStream.id);
                //if ((sender == undefined || sender == "") && (sender1 == undefined || sender1 == "")) {
                if (myStream != null && Flag == "CreateOffer") {
                    //myStream.getTracks().forEach(function (track) {
                    //    ConnectedUsers[index].peerConnection.addTrack(track, myStream);
                    //});
                    if (videoTrack != "" && videoTrack != undefined && PeerConnectVideoSender.length == 0) {
                        PeerConnectVideoSender = ConnectedUsers[index].peerConnection.addTrack(videoTrack, myStream);
                        ConnectedUsers[index].PeerConnectVideoSender.push(PeerConnectVideoSender);
                    }
                    else {
                        if (urlParam("Signal").indexOf("ACS") == -1 && MyRole != "Subscriber") {
                            if (PeerConnectVideoSender.length > 0) {
                                PeerConnectVideoSender[0].replaceTrack(videoTrack);
                            }
                            
                        }

                    }
                    if (audiotrack != "" && audiotrack != undefined && PeerConnectAudioSender.length == 0) {
                        PeerConnectAudioSender = ConnectedUsers[index].peerConnection.addTrack(audiotrack, myStream);
                        ConnectedUsers[index].PeerConnectAudioSender.push(PeerConnectAudioSender);
                    }
                    else {
                        if (MyRole != "Subscriber") {
                            if (PeerConnectVideoSender.length > 0) {
                                PeerConnectAudioSender[0].replaceTrack(audiotrack);
                            }
                        }

                    }

                }
                ConnectedUsers[index].peerConnection.iceCache = [];
                ConnectedUsers[index].peerConnection.onconnectionstatechange = peerConnectionStateChange;
                ConnectedUsers[index].peerConnection.oniceconnectionstatechange = function () {
                    if (ConnectedUsers[index].peerConnection.iceConnectionState === 'disconnected') {
                        var Signal = urlParam("Signal");
                        if (Signal.indexOf("LCV") != -1 || Signal.indexOf("LCA") != -1) {
                            DisconnectForLive(ConnectedUsers[index].UserUUID);
                        }
                        else if (Signal.indexOf("!101.VCS") != -1) {
                            DisconnectForVideo(ConnectedUsers[index].UserUUID);
                        }
                        else if (Signal.indexOf("!201.ACS") != -1) {
                            DisconnectForAudio(ConnectedUsers[index].UserUUID);
                        }
                        //_this2.disconnect(ConnectedUsers[index].UserUUID);
                    }
                };

                ConnectedUsers[index].peerConnection.onicecandidate = function (iceEvent) {
                    if (!iceEvent.candidate) {
                        return;
                    }
                    //alert(UserUUID);
                    onIceCandidate(iceEvent, UserUUID, ConnectedUsers[index].peerConnection, callId, _this2.pubnub);
                };
                if (Flag == "CreateOffer") {
                    if (MyRole != "Subscriber") {
                        ConnectedUsers[index].peerConnection.onnegotiationneeded = function () {
                            PeerConnection_CreateOffer(ConnectedUsers[index].peerConnection, _this2, localDescription, rtcConfig, offerOptions, UserUUID, callId, MyRole, Media_Files);

                        };
                    }
                    else {
                        PeerConnection_CreateOffer(ConnectedUsers[index].peerConnection, _this2, localDescription, rtcConfig, offerOptions, UserUUID, callId, MyRole, Media_Files);
                    }
                }
                else if (Flag == "CreateAnswer") {
                    // alert(RemoteDescription);

                    ConnectedUsers[index].RemoteDescription = RemoteDescription;

                    ConnectedUsers[index].peerConnection.setRemoteDescription(RemoteDescription).then(function () {
                        var CallerRole = urlParam("MyRole");
                        var Signal = urlParam("Signal");
                        var constraints = "";
                        if (Signal.indexOf("LCA") != -1 || Signal.indexOf("LCV") != -1) {
                            if (CallerRole == "Subscriber") {
                                var myStream = new MediaStream();
                                PeerMyVideoStream = myStream;
                                return myStream;
                            }
                            else {
                                constraints = {
                                    audio: true,
                                    video: true,
                                };
                            }

                        }
                        else if (Signal.indexOf("!101.VCS") != -1) {
                            constraints = {
                                audio: true,

                                video: true

                            };
                        }
                        else if (Signal.indexOf("!201.ACS") != -1) {
                            constraints = {
                                audio: true,
                                video: false
                            };
                        }
                        return navigator.mediaDevices
                                           .getUserMedia(constraints);


                    }).then(function (stream) {

                        //if (PeerCreateAnswerCount == 1 && PeerCreateAnswerIndex == index) {
                        //    return;
                        //}
                        //else {
                        //    PeerCreateAnswerCount = 1;
                        //    PeerCreateAnswerIndex = index;
                            if (MyRole == "Admin" || MyRole == "Publisher") {
                                stream = PeerMyVideoStream;
                            }
                            else {
                                PeerMyVideoStream = stream;
                            }
                        //}
                        //if (MyRole == "Admin" || MyRole == "Publisher") {
                        //    stream = PeerMyVideoStream;
                        //}
                        //else {
                        //    MyVideoStream = stream;
                        //}

                        //console.log("new stream", stream);

                        stream.getTracks().forEach(function (track) {
                            if (track.kind == "video") {
                                PeerConnectVideoSender = ConnectedUsers[index].peerConnection.addTrack(track, stream);

                                ConnectedUsers[index].PeerConnectVideoSender.push(PeerConnectVideoSender);


                            }
                            else if (track.kind == "audio") {
                                PeerConnectAudioSender = ConnectedUsers[index].peerConnection.addTrack(track, stream);

                                ConnectedUsers[index].PeerConnectAudioSender.push(PeerConnectAudioSender);


                            }
                        });



                        return;
                    })
                            .then(function () {
                                return ConnectedUsers[index].peerConnection.createAnswer();
                            })
                            .then(function (answer) {
                                localDescription = answer;
                                return ConnectedUsers[index].peerConnection.setLocalDescription(answer);
                            }).then(function () {
                                ConnectedUsers[index].peerConnection.acceptedCall = true;
                                _this2.callInSession = true;

                                sendIceCandidates(UserUUID, ConnectedUsers[index].peerConnection, callId, _this2.pubnub);

                                var channel = [callResponseEvent, UrlFeedID, UserUUID].join('-');
                                console.log(channel, "response");
                                //console.log("stream", MyVideoStream);
                                _this2.pubnub.publish({
                                    channel: channel,
                                    message: {
                                        sender: _this2.pubnub.UUID,
                                        callId: callId,
                                        acceptedCall: true,
                                        remoteDescription: localDescription,
                                        Role: MyRole,
                                    }
                                });

                            }).catch(function (error) {
                                var functionName = 'incomingCall';
                                var message = "WebRTC [".concat(functionName, "] error.");
                                console.error(message, error);
                            });

                    //ConnectedUsers[index].peerConnection.setRemoteDescription(RemoteDescription).then(function () {
                    //    return ConnectedUsers[index].peerConnection.createAnswer();
                    //}).then(function (answer) {
                    //    localDescription = answer;
                    //    return ConnectedUsers[index].peerConnection.setLocalDescription(localDescription);
                    //}).then(function () {
                    //    ConnectedUsers[index].peerConnection.acceptedCall = true;
                    //    _this2.callInSession = true;
                    //    sendIceCandidates(UserUUID, ConnectedUsers[index].peerConnection, callId, _this2.pubnub);
                    //    var channel = [callResponseEvent, UrlFeedID, UserUUID].join('-');

                    //    _this2.pubnub.publish({
                    //        channel: channel,
                    //        message: {
                    //            sender: _this2.pubnub.getUUID(),
                    //            callId: callId,
                    //            acceptedCall: true,
                    //            remoteDescription: localDescription,
                    //            Role: MyRole,
                    //        }
                    //    });

                    //}).catch(function (error) {
                    //    var functionName = 'incomingCall';
                    //    var message = "WebRTC [".concat(functionName, "] error.");
                    //    console.error(message, error);
                    //});
                }
                //}
            }


            function PeerConnection_CreateOffer(peerConnection, _this2, localDescription, rtcConfig, offerOptions, UserUUID, callId, MyRole, Media_Files) {
                var UUID = _this2.pubnub.UUID;
                peerConnection.createOffer(offerOptions).then(function (description) {
                    if (isChrome) {
                        localDescription = localDescription || description;
                    } else {
                        localDescription = description;
                    }

                    return peerConnection.setLocalDescription(localDescription);
                }).then(function () {
                    var channel = [incomingCallEvent, UrlFeedID, UserUUID].join('-');
                    _this2.pubnub.publish({
                        channel: channel,
                        message: {
                            callId: callId,
                            sender: UUID,
                            rtcConfig: rtcConfig,
                            remoteDescription: localDescription,
                            Role: MyRole,
                            Media_Files: Media_Files
                        }
                    })
                    //    .catch(function (error) {
                    //    console.error("", error);
                    //});
                    offersent = 1;
                    //console.log('offer send', Media_Files[0].FileName);
                })
                    .catch(function (error) {
                    var functionName = 'callUser';
                    var message = "WebRTC [".concat(functionName, "] error.");
                    console.error(message, error);
                });
            }

            function DisconnectForLive(UserUUID) {
                if (MyRole == "Subscriber") {

                    $("#live_call_ended").modal("open");
                    $("#CalltypeHtml").html("Live session ended.");
                    DisconnectUser(UserUUID);
                }
            }
            function DisconnectForVideo(UserUUID) {
                $("#live_call_ended").modal("open");
                $("#CalltypeHtml").html("Video Session Ended.");
                DisconnectUser(UserUUID);
            }
            function DisconnectForAudio(UserUUID) {
                $("#live_call_ended").modal("open");
                $("#CalltypeHtml").html("Voice Session Ended.");
                DisconnectUser(UserUUID);
            }
            function onIceCandidate(iceEvent, userUuid, peerConnection, callId, pubnub) {
                peerConnection.iceCache.push(iceEvent.candidate);

                if (peerConnection.acceptedCall) {
                    sendIceCandidates(userUuid, peerConnection, callId, pubnub);
                }
            }

            function sendIceCandidates(userUuid, peerConnection, callId, pubnub) {
                var channel = [peerIceCandidateEvent, UrlFeedID, userUuid].join('-');
                pubnub.publish({
                    channel: channel,
                    message: {
                        callId: callId,
                        candidates: peerConnection.iceCache,
                        userUUid: pubnub.UUID
                    }
                });
                peerConnection.iceCache = [];
            }

            function peerIceCandidate(payload) {
                var peerConnection = this.peerConnection,
                    ignoreNonTurn = this.ignoreNonTurn;
                var callId = payload.callId,
                    candidates = payload.candidates,
                    userUUid = payload.userUUid;
                var index = ConnectedUsers.findIndex(x => x.UserUUID === userUUid);
                if (index > -1) {
                    peerConnection = ConnectedUsers[index].peerConnection;
                }

                if (_typeof(candidates) !== 'object' || !peerConnection) {
                    return;
                }

                candidates.forEach(function (candidate) {
                    if (ignoreNonTurn && candidate.candidate.indexOf('typ relay') === -1) {
                        return;
                    }

                    peerConnection.addIceCandidate(candidate).catch(function (error) {
                        if (error.message === 'Error processing ICE candidate') {
                            return;
                        }

                        var functionName = 'peerIceCandidate';
                        var message = "WebRTC [".concat(functionName, "] error.");
                        console.error(message, error);
                    });
                });
            }

            window.WebRtcPhone = WebRtcPhone;

        }, { "./helpers/util.js": 1 }]
    }, {}, [2]);

    //function urlParam(name) {
    //    var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
    //    if (results == null) {
    //        return null;
    //    }
    //    else {
    //        return decodeURI(results[1]) || 0;
    //    }
    //}
}