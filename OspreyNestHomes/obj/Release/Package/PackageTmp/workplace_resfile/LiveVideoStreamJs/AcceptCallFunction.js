var index = ConnectedUsers.findIndex(x => x.UserUUID === sender)
      if (index < 0) {
          var peerConnection = _this4.peerConnection = new RTCPeerConnection(rtcConfig);
          ConnectedUsers.push({ peerConnection: peerConnection, Stream: myStream, ChannelName: channelName, UserUUID: sender, UUID: myUuid, RemoteDescription: "", Status: "Connected", MediaServerInUse: "" })
          index = ConnectedUsers.findIndex(x => x.UUID === myUuid)
      }

      ConnectedUsers[index].peerConnection.ontrack = onPeerStream;
      ConnectedUsers[index].peerConnection.iceCache = [];

      senderevent = [];
      myStream.getTracks().forEach(function (track) {
          senderevent.push(ConnectedUsers[index].peerConnection.addTrack(track, myStream));
      });

      ConnectedUsers[index].peerConnection.oniceconnectionstatechange = function () {
          if (ConnectedUsers[index].peerConnection.iceConnectionState === 'disconnected') {
          _this4.disconnect();
        }
      };

      ConnectedUsers[index].peerConnection.onicecandidate = function (iceEvent) {
        if (!iceEvent.candidate) {
          return;
        }

        onIceCandidate(iceEvent, sender, ConnectedUsers[index].peerConnection, callId, _this4.pubnub);
      };

        ConnectedUsers[index].peerConnection.setRemoteDescription(remoteDescription).then(function () {
            return ConnectedUsers[index].peerConnection.createAnswer();
      }).then(function (answer) {
        localDescription = answer;
        return ConnectedUsers[index].peerConnection.setLocalDescription(localDescription);
      }).then(function () {
        ConnectedUsers[index].peerConnection.acceptedCall = true;
        _this4.callInSession = true;
        sendIceCandidates(sender, ConnectedUsers[index].peerConnection, callId, _this4.pubnub);
        var channel = [callResponseEvent, sender].join('.');

        _this4.pubnub.publish({
          channel: channel,
          message: {
            sender: _this4.pubnub.getUUID(),
            callId: callId,
            acceptedCall: acceptedCall,
            remoteDescription: localDescription
          }
        });
      }).catch(function (error) {
        var functionName = 'incomingCall';
        var message = "WebRTC [".concat(functionName, "] error.");
        console.error(message, error);
      });