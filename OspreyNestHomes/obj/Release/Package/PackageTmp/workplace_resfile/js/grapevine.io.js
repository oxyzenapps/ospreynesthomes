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
            //isValidConstructorConfig: isValidConstructorConfig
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

        var isChrome = /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor);
        var senderevent = [];
        //var arr = { "ConnectionID1": "", "valueSet1": "No", "ConnectionID2": "", "valueSet2": "No" };
        var arr = [];
        var fnCount = -1;
        var id = localStorage.getItem("Connections");
        //if (id) {
        //    id = $.parseJSON(id);
        //    //id.valueSet1 = "No";
        //    //id.valueSet2 = "No";
        //    //id = JSON.stringify(id);
        //    //localStorage.setItem("Connections", id);
        //}
        var UniqueDeviceID = "";
        function getGUID() {
            var dt = new Date().getTime();
            var uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                var r = (dt + Math.random() * 16) % 16 | 0;
                dt = Math.floor(dt / 16);
                return (c == 'x' ? r : (r & 0x3 | 0x8)).toString(16);
            });
            return uuid;
        }
        UniqueDeviceID = localStorage.getItem("UniqueDeviceID");
        if (!UniqueDeviceID) {
            UniqueDeviceID = getGUID();
            localStorage.setItem("UniqueDeviceID", UniqueDeviceID);
        }
        var grapevine_io = function () {
            function grapevine_io(config) {
                var _this = this;

                _classCallCheck(this, grapevine_io);

                //if (!(0, _util.isValidConstructorConfig)(config)) return;
                fnCount = fnCount + 1;
                this.w;
                this.UUID;
                this.con_count = fnCount;
                arr.push({ ["ConnectionID"]: "", ["valueSet"]: "No", "Key_Set_Name": "", ["TimeStamp"]: "","Purpose":"" })
                this.object = { "ProtocolID": "", "message": "", "channel": "", "sender": "" };
         
                //if (idCount != arr.length) {
                //    arr = JSON.stringify(arr);
                //    console.log(arr);
                //    localStorage.setItem("Connections", arr);
                //}
                
                this._listeners = [];
                this.format = /[ `!@#$%^&*()_+\=\[\]{};':"\\|,<>\/?~]/;
                this.result_here_now = "";
                this.result_set_state = "";
                this.result_get_state = "";
                this.heartbeatcount = 0;
                this.here_now_response = false;
                this.set_state_response = false;
                this.get_state_response = false;
                this.conn_obj;
                this.refreshIntervalId;
                this.connection_keys = "";
                this.conn_obj;
                this.DeviceID=UniqueDeviceID;
                this.isConnected = false;
                this.ConnectionID = 0;
                this.TimeStamp;
                this.Latitude;
                this.Longitude;
                this.Key_Set_Name;
                this.Purpose;
                this.getUUID = function getUUID() {
                    return this.UUID;
                }
                //this.getGUID = function getGUID() {
                //    var dt = new Date().getTime();
                //    var uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                //        var r = (dt + Math.random() * 16) % 16 | 0;
                //        dt = Math.floor(dt / 16);
                //        return (c == 'x' ? r : (r & 0x3 | 0x8)).toString(16);
                //    });
                //    return uuid;
                //}
                this.ValidateChannel = function ValidateChannel(name) {
                    var validate = true;
                    $.each(name, function (i) {
                        if (_this.format.test(name[i])) {
                            validate = false;
                            console.error("Special characters are not allowed in channel name");
                            return false;
                        }

                    });
                    return validate;
                }

                this.StartInterval = function StartInterval() {
                    var _this = this;
                    _this.refreshIntervalId = setInterval(function () {
                        if (_this.heartbeatcount == 0) {
                            //console.log("hearBeat");
                            _this.heartbeatcount = 1;
                            _this.object.ProtocolID = "10002";
                            _this.object.message = "";
                            _this.object.sender = _this.UUID;
                            var Latitude = "";
                            var Longitude=""
                            _this._listeners.forEach((function (t) {
                                if (t.getLocation) {
                                    var result = t.getLocation();
                                    Latitude = result.split(",")[0];
                                    Longitude = result.split(",")[1];

                                }
                            }));
                            _this.Latitude = Latitude;
                            _this.Longitude = Longitude;
                            _this.object.Latitude = _this.Latitude;
                            _this.object.Longitude = _this.Longitude;
                            if (_this.w != null) {
                                //console.log(w.readyState);
                                var obj = _this.stringToUtf8ByteArray(JSON.stringify(_this.object));
                                _this.w.send(obj);
                            }

                        }
                        else {
                            _this.isConnected = false;
                            _this.heartbeatcount = 0;
                            //DeviceID = create_UUID();
                            _this.conn_obj.ProtocolID = "10001";
                            _this.conn_obj.message = _this.connection_keys;
                            if (_this.w == null || _this.w.readyState == WebSocket.CLOSED) {
                                _this.createconnection(_this.UUID, _this.conn_obj, _this.DeviceID)
                            }
                        }

                    }, 10000)
                }
                this.stringToUtf8ByteArray = function stringToUtf8ByteArray(str) {
                    // TODO(user): Use native implementations if/when available
                    var out = new Blob([str], { type: 'text/plain' });
                    return out;
                };
                this.createconnection = function createconnection(FeedChannelID, object, DeviceID) {
                    var _this = this;
                    
                    var url = "wss://www.grapevine.work/IO/webSocketServer.ashx?UUID=" + FeedChannelID + "&DeviceID=" + DeviceID;
                    this.w = new WebSocket(url);

                    //w.binaryType = "blob";
                    this.w.onopen = function () {
                        setTimeout(function () {
                            if (_this.w != null) {
                                //console.log(w.readyState);
                                var Connections = localStorage.getItem("Connections");
                                Connections = $.parseJSON(Connections)
                                object.ConnectionID = 0;
                                object.TimeStamp = 0;
                                
                                if (Connections) {
                                    if (Array.isArray(Connections)) {
                                        Connections = Connections.filter(function (el) {
                                            if ((el.Key_Set_Name && el.Purpose) && (el.Key_Set_Name == _this.Key_Set_Name && el.Purpose == _this.Purpose)) {
                                                return true;;
                                            }

                                        });
                                    }
                                   
                                
                                    Connections = Connections[_this.con_count];
                                    if (Connections && (!(Connections.Key_Set_Name && Connections.Purpose) || (_this.Key_Set_Name == Connections.Key_Set_Name && _this.Purpose == Connections.Purpose)))
                                    {
                                   //if (Connections && (!(Connections.Key_Set_Name || _this.Key_Set_Name == Connections.Key_Set_Name) && (Connections.Purpose || _this.Purpose==Connections.Purpose))) {
                                       //var objConnectionID = "ConnectionID" + _this.con_count;
                                       //var objvalueSet = "valueSet" + _this.con_count;
                                       //var objTimeStamp = "TimeStamp" + _this.con_count;
                                       var objConnectionID = "ConnectionID" ;
                                       var objvalueSet = "valueSet" ;
                                       var objTimeStamp = "TimeStamp" ;


                                       if (Connections[objConnectionID]) {
                                           object.ConnectionID = Connections[objConnectionID];
                                           object.TimeStamp = Connections[objTimeStamp];
                                           if (!object.TimeStamp) {
                                               object.TimeStamp = 0;
                                           }
                                       }
                                   }
                                  
                               }
                               _this.Latitude = object.Latitude;
                               _this.Longitude = object.Longitude;
                                //alert(object.ConnectionID);
                               var con_string = JSON.stringify(object);
                               console.log(_this.UUID + "conenction string" + con_string);
                               var obj = _this.stringToUtf8ByteArray(con_string);
                                
                                //oReq.send(blob);
                                _this.w.send(obj);
                            }
                        }, 1000)

                        //w.send("thank you for accepting this web socket request");
                    }
                    this.w.onmessage = function (e) {
                        var msg = $.parseJSON(e.data.toString());
                        var validJson = true;
                        try {
                            $.parseJSON(msg._MessageResponse.message);
                            validJson = true;
                        }
                        catch (ex) {
                            validJson = false;
                        }
                       // console.log(msg);
                        if (msg._MessageResponse.ProtocolID == "20002") {
                            
                            if (validJson) {
                                msg._MessageResponse.message = $.parseJSON(msg._MessageResponse.message);
                            }
                           
                            _this._listeners.forEach((function (t) {
                                t.message && t.message(msg._MessageResponse, msg._StatusResponse);
                            }))
                        }
                        else if (msg._MessageResponse.ProtocolID == "20003" || msg._MessageResponse.ProtocolID == "20041" || msg._MessageResponse.ProtocolID == "20012") {
                            _this._listeners.forEach((function (t) {
                                t.presence && t.presence(msg._MessageResponse, msg._StatusResponse)
                            }))
                        }
                        else if (msg._MessageResponse.ProtocolID == "20004") {
                           
                            if (validJson) {
                                msg._MessageResponse.message = $.parseJSON(msg._MessageResponse.message);
                            }
                            
                            
                            _this._listeners.forEach((function (t) {
                                t.signal && t.signal(msg._MessageResponse, msg._StatusResponse)
                            }))
                        }
                        else if (msg._MessageResponse.ProtocolID == "20001") {
                            //var cn=new Connection();
                            //_this.heartbeat();
                            _this.heartbeatcount = 0;
                        }
                        else if (msg._MessageResponse.ProtocolID == "20031") {
                            _this.here_now_response = true;
                            _this.result_here_now = msg;

                        }
                            //else if (msg._MessageResponse.ProtocolID == "20041") {
                            //    set_state_response = true;
                            //    result_set_state = msg;
                            //}
                        else if (msg._MessageResponse.ProtocolID == "20042") {
                            _this.get_state_response = true;
                            _this.result_get_state = msg;
                        }
                        else if (msg._MessageResponse.ProtocolID == "20010") {
                            console.log("connected");
                            _this.isConnected = true;
                            _this.heartbeatcount = 0;
                            
                            var message = msg._MessageResponse.message;
                            message = message.split(":");
                            //_this.ConnectionID = localStorage.getItem("Connections");                          
                            
                            if (!_this.ConnectionID) {
                                var AccountID = (message[1]).split("=")[1];
                                _this.ConnectionID = (message[2]).split("=")[1];
                                _this.TimeStamp = (message[3]).split("=")[1];
                            }

                            var lclConnection = localStorage.getItem("Connections");
                            //var objConnectionID = "ConnectionID" + _this.con_count;
                            //var objvalueSet = "valueSet" + _this.con_count;
                            //var objTimeStamp = "TimeStamp" + _this.con_count;
                            var objConnectionID = "ConnectionID";
                            var objvalueSet = "valueSet";
                            var objTimeStamp = "TimeStamp";
                            if (!lclConnection) {
                                if (_this.Key_Set_Name == arr[_this.con_count].Key_Set_Name && _this.Purpose == arr[_this.con_count].Purpose) {
                                    arr[_this.con_count][objConnectionID] = _this.ConnectionID;
                                    arr[_this.con_count][objvalueSet] = "Yes";
                                    arr[_this.con_count][objTimeStamp] = _this.TimeStamp;
                                    lclConnection = arr;
                                }
                                
                            }
                            else {
                                lclConnection = $.parseJSON(lclConnection);

                                id = lclConnection.filter(function (el) {
                                    if ((el.Key_Set_Name && el.Purpose) && (el.Key_Set_Name == _this.Key_Set_Name && el.Purpose == _this.Purpose))
                                    {
                                        return true;;
                                    }
                                    
                                }
                                );
                                if (id[_this.con_count] && (!(id[_this.con_count].Key_Set_Name && id[_this.con_count].Purpose) || (_this.Key_Set_Name == id[_this.con_count].Key_Set_Name && _this.Purpose == id[_this.con_count].Purpose))) {
                                    var arrObj = id[_this.con_count];
                                    
                                        arrObj[objConnectionID] = _this.ConnectionID;
                                        arrObj[objvalueSet] = "Yes";
                                        arrObj[objTimeStamp]= _this.TimeStamp;
                                        arrObj.Key_Set_Name = _this.Key_Set_Name;
                                        arrObj.Purpose = _this.Purpose;
                                        id[_this.con_count] = arrObj;
                                        console.log(arrObj);
                                    //if (!id[_this.con_count][objConnectionID]) {
                                    //    id[_this.con_count][objConnectionID] = _this.ConnectionID;
                                    //    id[_this.con_count][objvalueSet] = "Yes";
                                    //    id[_this.con_count][objTimeStamp] = _this.TimeStamp;
                                    //    id[_this.con_count].Key_Set_Name = _this.Key_Set_Name;
                                    //}
                                    //else {
                                    //    id[_this.con_count][objConnectionID] = _this.ConnectionID;
                                    //    id[_this.con_count][objTimeStamp] = _this.TimeStamp;
                                    //    if (!id[_this.con_count].Key_Set_Name) {
                                    //        id[_this.con_count].Key_Set_Name=_this.Key_Set_Name
                                    //    }
                                    //}
                                }
                                else {
                                    if (!id[_this.con_count] || (id[_this.con_count].Purpose != _this.Purpose && id[_this.con_count].Key_Set_Name == _this.Key_Set_Name)) {
                                        var obj = { [objConnectionID]: _this.ConnectionID, [objvalueSet]: "Yes", [objTimeStamp]: _this.TimeStamp, "Key_Set_Name": _this.Key_Set_Name ,"Purpose":_this.Purpose};
                                        var isArray = true;;
                                        if (!Array.isArray(id)) {                                            
                                            isArray = false;
                                        }
                                        if (!isArray) {
                                            id = [];
                                            
                                        }
                                        id.push(obj);
                                    }
                                   
                                    
                                }
                                
                            }
                            if (Array.isArray(lclConnection)) {
                                id = lclConnection.concat(id);
                            }
                            var result = [];
                            id.forEach(function (item) {
                                if (item) {
                                    var index = result.findIndex(x=>x[objConnectionID] == item[objConnectionID] && x.Purpose == item.Purpose);
                                    if (index < 0) {
                                        result.push(item);
                                    }
                                }
                                
                            });
                            result = JSON.stringify(result);
                            
                            console.log(result);
                            localStorage.setItem("Connections", result);

                            _this._listeners.forEach((function (t) {
                                t.connected && t.connected();
                                clearInterval(_this.refreshIntervalId);
                                _this.StartInterval();
                            }))
                        }
                        else if (msg._MessageResponse.ProtocolID == "20026") {

                            if (validJson) {
                                msg._MessageResponse.message = $.parseJSON(msg._MessageResponse.message);
                            }
                            _this._listeners.forEach((function (t) {
                                t.pushNotification && t.pushNotification(msg._MessageResponse);
                               
                            }))
                        }
                        else if (msg._MessageResponse.ProtocolID == "20043") {
                            console.log(msg);
                        }
                        if (msg._MessageResponse.ProtocolID == "20041") {
                            _this.set_state_response = true;
                            _this.result_set_state = msg;
                        }
                        else if (msg._MessageResponse.ProtocolID == "20011") {
                            if (validJson) {
                                msg._MessageResponse.message = $.parseJSON(msg._MessageResponse.message);
                            }
                            
                            console.error(msg._MessageResponse.message);
                        }
                        //console.log(msg);
                        return false;
                    }
                    this.w.onclose = function (e) {
                        _this.w = null;
                        _this.heartbeatcount = 1;
                        _this.isConnected = false;
                        clearInterval(_this.refreshIntervalId);
                        _this.StartInterval();
                        //log("closed");

                    }
                    this.w.onerror = function (e) {
                        console.error(e);
                        _this.isConnected = false;
                    }
                }
            }

            _createClass(grapevine_io, [
                {
                key: "connect",
                value: function connect(obj) {
                    var _this2 = this;
                    _this2.object.ProtocolID = "10001";
                    _this2.connection_keys = obj.App_Name + "," + obj.Key_Set_Name + "," + obj.Publish_Key + "," + obj.Subscribe_Key + "," + obj.Secret_Key;
                    _this2.object.message = _this2.connection_keys;
                    _this2.object.AndroidDeviceID = obj.AndroidDeviceTokens;
                    _this2.object.AppleDeviceID = obj.AppleDeviceTokens;
                    _this2.object.Latitude = obj.Latitude;
                    _this2.object.Longitude = obj.Longitude;
                    _this2.Key_Set_Name = obj.Key_Set_Name;
                    _this2.Purpose = obj.Purpose;
                    arr[_this2.con_count].Key_Set_Name = obj.Key_Set_Name;
                    arr[_this2.con_count].Purpose = obj.Purpose;
                    this.UUID = obj.UUID;
                    
                        //_this2.DeviceID = this.getGUID();
                    _this2.conn_obj = _this2.object;
                    _this2.conn_obj.DeviceID = _this2.DeviceID;

                    this.createconnection(this.UUID, _this2.object, _this2.DeviceID);
                }
            },
            
            {
                key: "subscribe",
                value: function subscribe(obj) {
                    var _this2 = this;
                    var Channels = obj.channels;
                    var validate = this.ValidateChannel(Channels);
                    if (validate) {
                        _this2.object.ProtocolID = "10012";
                        _this2.object.message = obj.channels.join();

                        _this2.object.sender = this.UUID;
                        _this2.object.WithPresence = false;
                        if (obj.withPresence) {
                            _this2.object.WithPresence = obj.withPresence;
                        }
                        var obj = JSON.stringify(_this2.object);
                        obj = _this2.stringToUtf8ByteArray(obj)
                        _this2.w.send(obj);
                    }
                }
            },
            {
                key: "unsubscribe",
                value: function unsubscribe(obj) {
                    var _this2 = this;
                    _this2.object.ProtocolID = "10013";
                    _this2.object.message = obj.channels.join();
                    _this2.object.sender = this.UUID;
                    var obj = JSON.stringify(_this2.object);
                    obj = _this2.stringToUtf8ByteArray(obj);
                    this.w.send(obj);
                }
            },
            {
                key: "addPushNotificationsOnChannels",
                value: function addPushNotificationsOnChannels(obj) {
                    var _this2 = this;
                    _this2.object.ProtocolID = "10043";
                    _this2.object.message = obj.channels.join();
                    var gcm = obj.deviceId;
                    if (!gcm) {
                        gcm = "";
                    }
                    _this2.object.deviceId = gcm;
                    _this2.object.sender = this.UUID;
                    var obj = JSON.stringify(_this2.object);
                    obj = _this2.stringToUtf8ByteArray(obj);
                    _this2.w.send(obj);
                }
            },
            {
                key: "pushNotification",
                value: function pushNotification(obj) {
                    var _this2 = this;
                    var Channel = obj.channel;

                    var Message = obj.message;

                    _this2.object.ProtocolID = "10026";
                    _this2.object.message = Message;
                    _this2.object.channel = Channel.join();
                    _this2.object.sender = _this2.UUID;

                    var meta = "";
                    if (obj.meta) {
                        meta = obj.meta;
                    }
                    _this2.object.meta = meta;
                    //var msg = "10024!" + Channel + "!" + Message;

                    var obj = JSON.stringify(_this2.object);
                    obj = _this2.stringToUtf8ByteArray(obj);

                    _this2.w.send(obj);
                }
            },
            {
                key: "publish",
                value: function publish(obj) {
                    var _this2 = this;
                    var Channel = obj.channel;

                    var Message = obj.message;

                    _this2.object.ProtocolID = "10024";
                    _this2.object.message = Message;
                    _this2.object.channel = Channel;
                    _this2.object.sender = this.UUID;
                    
                    var meta = "";
                    if (!obj.meta) {
                        meta = obj.meta;
                    }
                    _this2.object.meta = meta;
                    //var msg = "10024!" + Channel + "!" + Message;

                    var obj = JSON.stringify(_this2.object);
                    obj = _this2.stringToUtf8ByteArray(obj);

                    this.w.send(obj);
                }
            },
            {
                key: "signal",
                value: function signal(obj) {
                    var _this2 = this;
                    var Channel = obj.channel;

                    var Message = obj.message;

                    _this2.object.ProtocolID = "10025";
                    _this2.object.message = Message;
                    _this2.object.channel = Channel;
                    _this2.object.sender = this.UUID;
                    var meta = "";
                    if (!obj.meta) {
                        meta = obj.meta;
                    }
                    _this2.object.meta = meta;
                    //var msg = "10024!" + Channel + "!" + Message;
                    var obj = JSON.stringify(_this2.object);
                    obj = _this2.stringToUtf8ByteArray(obj);
                    this.w.send(obj);
                }
            },
            {
                key: "addListener",
                value: function addListener(obj) {
                    this._listeners.push(obj);
                }
            },
            {
                key: "heartbeat",
                value: function heartbeat(obj) {
                    var _this = this;
                    _this.object.ProtocolID = "10002";
                    _this.object.message = "";
                    _this.object.sender = _this.UUID;
                    var obj = JSON.stringify(_this.object);
                    obj = _this.stringToUtf8ByteArray(obj);
                    _this.w.send(obj)
                },
                
            },
            {
                key: "hereNow",
                value: function hereNow(obj) {
                    var _this = this;
                    var channels = obj.channels.join();
                    _this.object.ProtocolID = "10031";
                    _this.object.channel = channels;
                    _this.object.message = "";
                    _this.object.sender = _this.UUID;
                    _this.here_now_response = false;
                    var meta = "";
                    if (!obj.meta) {
                        meta = obj.meta;
                    }
                    _this.object.meta = meta;
                    var obj = JSON.stringify(_this.object);
                    obj = _this.stringToUtf8ByteArray(obj);
                    _this.w.send(obj);

                    return new Promise(function (resolve, response) {
                        setTimeout(function run() {
                            if (_this.here_now_response) {
                                _this.here_now_response = false;
                                resolve($.parseJSON(_this.result_here_now._MessageResponse.message));
                            }
                            else {
                                setTimeout(run, 100);
                            }

                        }, 100);

                    });
                },
            },
            {
                key: "setState",
                value: function setState(obj) {
                    var _this2 = this;
                    var channels = obj.channels.join();
                    var state = JSON.stringify(obj.state);
                    _this2.object.ProtocolID = "10041";
                    _this2.object.channels = channels;
                    _this2.object.message = "";
                    _this2.object.sender = _this2.UUID;
                    _this2.object.state = state;

                    var obj = JSON.stringify(_this2.object);
                    obj = _this2.stringToUtf8ByteArray(obj);
                    _this2.w.send(obj)
                    return new Promise((resolve) => {
                        setTimeout(function run() {
                            if (_this2.set_state_response) {
                                var validJson = true;
                                try {
                                    $.parseJSON(_this2.result_get_state._MessageResponse.message);
                                    validJson = true;
                                }
                                catch (ex) {
                                    validJson = false;
                                }
                                if (validJson) {
                                    _this2.result_get_state._MessageResponse.message = $.parseJSON(_this2.result_get_state._MessageResponse.message);

                                }
                                resolve(_this2.result_set_state._MessageResponse.message);
                            }
                            else {
                                setTimeout(run, 100);
                            }

                        }, 100);
                    })
                }    
            },
            {
                key: "getState",
                value: function getState(obj) {
                    var channels = obj.channels.join();
                    _this2.object.ProtocolID = "10042";
                    _this2.object.channels = channels;
                    _this2.object.message = "";
                    _this2.object.sender = _this2.UUID;
                    _this2.object.state = "";
                    var obj = JSON.stringify(_this2.object);
                    obj = _this2.stringToUtf8ByteArray(obj);
                    _this2.w.send(obj);
                    return new Promise((resolve) => {
                        setTimeout(function run() {
                            if (_this2.get_state_response) {
                                var validJson = true;
                                try {
                                    $.parseJSON(_this2.result_get_state._MessageResponse.message);
                                    validJson = true;
                                }
                                catch (ex) {
                                    validJson = false;
                                }
                                if (validJson)
                                {
                                    _this2.result_get_state._MessageResponse.message = $.parseJSON(_this2.result_get_state._MessageResponse.message);

                                }
                                resolve(_this2.result_get_state._MessageResponse.message);
                            }
                            else {
                                setTimeout(run, 100);
                            }

                        }, 100);
                    })
                }
            }
            ]
            );


            return grapevine_io;
        }();

        window.grapevine_io = grapevine_io;

    }, { "./helpers/util.js": 1 }]
}, {}, [2]);
function log(s) {
    $("#logOutput").after("<p>" + s + "</p>");

}
