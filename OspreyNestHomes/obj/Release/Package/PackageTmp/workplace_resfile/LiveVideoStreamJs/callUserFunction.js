 var index = ConnectedUsers.findIndex(x => x.UserUUID === userUuid)
      if (index < 0) {
          MakeConnection(myStream, channelName, UserUUID, UUID, RemoteDescription, MediaServerInUse);
          var peerConnection = this.peerConnection = new RTCPeerConnection(rtcConfig);
          ConnectedUsers.push({ peerConnection: peerConnection, Stream: myStream, channelName: channelName, UserUUID: userUuid, UUID: myUuid, RemoteDescription: "", Status: "Connected", MediaServerInUse: "" });
          index = ConnectedUsers.findIndex(x => x.UserUUID === userUuid);
      }
        
     
     
      
      ConnectedUsers[index].peerConnection.ontrack = onPeerStream;
      myStream.getTracks().forEach(function (track) {
          ConnectedUsers[index].peerConnection.addTrack(track, myStream);
      });
      //alert(senderevent.length);
      ConnectedUsers[index].peerConnection.iceCache = [];

      ConnectedUsers[index].peerConnection.oniceconnectionstatechange = function () {
          if (ConnectedUsers[index].peerConnection.iceConnectionState === 'disconnected') {
          _this2.disconnect();
        }
      };

      ConnectedUsers[index].peerConnection.onicecandidate = function (iceEvent) {
        if (!iceEvent.candidate) {
          return;
        }

        onIceCandidate(iceEvent, userUuid, ConnectedUsers[index].peerConnection, callId, _this2.pubnub);
      };

      ConnectedUsers[index].peerConnection.onnegotiationneeded = function () {
          ConnectedUsers[index].peerConnection.createOffer(offerOptions).then(function (description) {
          if (isChrome) {
            localDescription = localDescription || description;
          } else {
            localDescription = description;
          }
          
          return ConnectedUsers[index].peerConnection.setLocalDescription(localDescription);
        }).then(function () {
          var channel = [incomingCallEvent, userUuid].join('.');

          _this2.pubnub.publish({
            channel: channel,
            message: {
              callId: callId,
              sender: myUuid,
              rtcConfig: rtcConfig,
              remoteDescription: localDescription
            }
          });
        }).catch(function (error) {
          var functionName = 'callUser';
          var message = "WebRTC [".concat(functionName, "] error.");
          console.error(message, error);
        });
      };