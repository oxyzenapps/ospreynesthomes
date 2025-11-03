if (media_server == "ms") {
   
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
    app.controller("VideoCallPage", function ($scope, $http, $timeout, $compile) {
        var signal = urlParam("Signal");
        var isAndroid = agent.indexOf("android webview") > -1;
        if (isMobile.any()) {
            window.location.href = "intent://SetFullScreen&do=true#Intent;scheme=http;";
            var signal = urlParam("Signal");

            if (signal.indexOf("ACS") != -1) {
                window.location.href = "intent://StartWakeLock&do=true#Intent;scheme=http;";
            }
        }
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
        function GetAllLikeType() {
            $http.get("/workplace/GetAllLikeType").then(function mySuccess(response) {
                $scope.AllLikeType = response.data;
            });
        }
        GetAllLikeType();
        $scope.LogUserDetail = { ContactID: "", AgencyID: "", DevelperID: "", EntityFeedChannelID: "", LoginFeedChannelID: "" };
         function LoginUserDetails() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetLoginUserDetail",
            data: {},
            async: false,
            success: function (response) {
                //ContactID: "APL-5"
                //EntityID: "IND-MUM-00002"
                //EntityTypeID: "2"

                $scope.LogUserDetail.ContactID = response.ContactID;
                $scope.LogUserDetail.EntityFeedChannelID = response.EntityFeedChannelID;
                $scope.LogUserDetail.LoginFeedChannelID = response.LoginFeedChannelID;
                $scope.LogUserDetail._ListLoginInfo = response._ListLoginInfo[0];
                if (response.EntityTypeID == "2") {
                    $scope.LogUserDetail.AgencyID = response.EntityID;
                }
                else if (response.EntityTypeID == "1") {
                    $scope.LogUserDetail.DevelperID = response.EntityID;
                }
                var Signal=urlParam("Signal");
                if (URLShared == "Shared" && SharedBy != $scope.LogUserDetail.LoginFeedChannelID
                    && (Signal.indexOf("MEET") != -1 || Signal.indexOf("LAM") != -1)) {
                    var ChannelID = "500";
                    if (Signal.indexOf("LAM") != -1) {
                        ChannelID = "600";
                    }
                    window.location.href = window.location.origin + "/Grapevine/VideoCall.html?MyFeedChannelID=" + $scope.LogUserDetail.LoginFeedChannelID
                        + "&UserFeedChannelID=0&MyRole=Admin&Signal=!" + ChannelID + "." + Signal + "." + $scope.LogUserDetail.LoginFeedChannelID + ".ms." + UrlFeedID + "&FeedID=" + UrlFeedID + "&media_server=ms&ObjectID=0";
                }
            }
        })
    }
    LoginUserDetails();
        function GetUserDetailOverFeedChannelID() {
            var FeedChannelID = urlParam("MyFeedChannelID");
            $http.get("/workplace/GetUserDetailOverFeedChannelID?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
                $scope.MyDetails = response.data;
            });
        }
        GetUserDetailOverFeedChannelID();

        function FeedPopUps() {

            $.ajax({
                type: "GET",
                url: "/PartialPage/FeedPopUps",
                data: {},

                success: function (response) {
                    response = $compile(response)($scope);
                    $("#VideoCallPagePopups").append(response);
                    $("#VideoCallPagePopups").find(".modal").each(function () {
                        //$(this).modal();
                        basicModal($(this));
                    })
                    $('.tabs').tabs();
                }
            });

        }
        function ReturnPartial(PageName) {

            $.ajax({
                type: "GET",
                url: "/workplace/ReturnPartial",
                data: { PageName: PageName },
                aynsc: false,
                success: function (response) {
                    response = $compile(response)($scope);
                    $("#ForwardFriends").html(response);
                    SearchFriendsPartial("", "0", "1", "20");
                    //$("#VideoCallPagePopups").find(".modal").each(function () {
                    //    $(this).modal();
                    //})
                    //$('.tabs').tabs();
                }
            });

        }
        ReturnPartial("_ForwardFriends");
        FeedPopUps();

        
            $(".ScrollFriends").scroll(function (e) {


                if ($("#forwardmessage").hasClass("open")) {
                    var windowheight = $(".ScrollFriends").height();
                    var documentheight = $(this).find(".modal-content").height();
                    var scrolltop = $(".ScrollFriends").scrollTop();

                    var x = windowheight + scrolltop + 5;

                    if (x == documentheight || x > documentheight) {
                        $("body").addClass("bottomloader");
                        var PageNo = $("#forwardmessage").find(".Forwardtofriends").last().attr("PageNo");
                        PageNo = parseInt(PageNo) + 1;
                        if (refreshsuggested == 0) {
                            refreshsuggested = 1;
                            SearchFriendsPartial("", "0", PageNo, "20");
                        }

                    } else {
                        // $("body").removeClass("bottomloader");
                    }

                }
            });

       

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
            else if (signal.indexOf("MEET") != -1 || signal.indexOf("LAM") != -1) {
                $(".FowardCallType").html("Add in meeting..");
                $("#AddUserToVideoCall").find("i").html("videocam");
            }

            SearchFriendsPartial($(this).val(), "0", "1", "20");
            e.stopImmediatePropagation();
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
            if (ParticipantName.trim() == "Share to Your Story") {
                var ShareText = $("#Share_Text").val();
                var NewFeedID = Insert_Crm_Feed_SharePost(FeedID, FeedChannelID, ShareText, "4", "", "0");
                crm_insert_feed_stories("Insert", FeedChannelID, NewFeedID, "72", "0");
                $("#sharepost").modal("close");
                //crm_get_Feed_Stories(SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID)
                //crm_get_Feed_Stories("1", "1", "0", "1", "0", "40", 0, 0);
                M.toast({ html: "Story created..!!" }, 1000);
                setTimeout(function () {
                    $("#toast-container").hide();
                }, 1000)
            }
            else {
                if (ParticipantName.trim() == "Share to a Page's Story") {
                    $("#sharepostwithother").attr("ShareTo", "Story");
                }
                else {
                    $("#sharepostwithother").attr("ShareTo", "Feed");
                }
                GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, "1", SearchString, "1", "20");
            }
           // GetAllSharePostToEntities(ParticipantTypeID, ParticipantName, From, FeedTypeID, "1", SearchString);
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
        //Reconnect.ondblclick = function () {
        //    $('.timer').html("Reconnecting...");
        //    $.each(ConnectedUsers, function (i) {
        //        scale_xy_btn
        //        pubnub.signal({
        //            channel: globalChannel,
        //            message: "#911.AC." + ConnectedUsers[i].UserUUID
        //        });
        //        webRtcPhone.callUser(ConnectedUsers[i].UserUUID, {
        //            myStream: MyVideoStream
        //        });
        //    });
        //}
        $(document).on("click", "#OpenLiveVideoChatMessage", function () {
            var Signal = urlParam("Signal");
            if (Signal.indexOf("LCV") != -1 || Signal.indexOf("LCA") != -1 || Signal.indexOf("MEET") != -1 || Signal.indexOf("LAM") != -1) {
                $("#floatlivemessages").modal("open");
            }
            else {
                $("#floatmessages").modal("open");
            }
        })

        $(document).on("click", ".Forwardtofriends", function () {

            //if ($("#AllRemoteVideo").find("video").length < 4) {
            var Signal = urlParam("Signal");

            if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1) {
                var FeedChannelID = $(this).attr("FeedChannelID");
                var FeedChannelLogo = $(this).attr("FeedChannelLogo");
                var full_name = $(this).attr("full_name");
                var carouselitem = $("#AllRemoteVideo .slideno:last-child").attr("slider");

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
                        Role: MyRole,
                        isConnected: true,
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

                var DiallerFeedChannelID = "";
                var ReceiverFeedChannelID = "";
                if (MyRole == "Admin") {
                    DiallerFeedChannelID = pubnub.UUID;
                    ReceiverFeedChannelID = FeedChannelID;
                }
                else {
                    DiallerFeedChannelID = FeedChannelID;
                    ReceiverFeedChannelID = pubnub.UUID
                }
                setTimeout(function () {
                    if (!isAccepted) {
                        $("#video_call_ended").modal("open");
                        var ProtocolID = "104";
                        if (signal.indexOf("ACS") != -1) {
                            ProtocolID = "204";
                        }
                        //CallFromFeedChannelID = urlParam("UserFeedChannelID");
                        //crm_insert_feed_call_Messages(ProtocolID, CallFromFeedChannelID, urlParam("MyFeedChannelID"));

                        crm_insert_feed_call_Messages(ProtocolID, DiallerFeedChannelID, "O");
                        crm_insert_feed_call_Messages(ProtocolID, ReceiverFeedChannelID, "I");
                        if (!isMobile.any()) {
                            var myAudio = $(".audio_self_player")[0];
                            myAudio.pause();
                            myAudio.currentTime = 0;
                        }
                        else {
                            window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
                        }
                    }
                }, timerstartupto);
                var calltype = "VCS";
                var ProtocolID = "102";
                if (urlParam("Signal").indexOf("!201.ACS") != -1) {
                    calltype = "ACS";
                    ProtocolID = "202";
                }
                crm_insert_feed_call_Messages(ProtocolID, DiallerFeedChannelID, "O");
                crm_insert_feed_call_Messages(ProtocolID, ReceiverFeedChannelID, "I");
                if (!isMobile.any()) {
                    var audio_reciever_self = "https://grapevine.work/workplace_resfile/tringringtone.mpeg";
                    $(".audio_outside_inbox_url").attr("audio_reciever_self", audio_reciever_self);
                    audioselfplaypause($(".audio_outside_inbox_url")[0])
                }
                else {
                    window.location.href = "intent://CallingToUser~" + calltype + "#Intent;scheme=http;";
                }
               
            }
            else if (Signal.indexOf("MEET") != -1 || Signal.indexOf("LAM") != -1) {
                var user_FeedChannelID = urlParam("MyFeedChannelID");
                var userDetail = GetUserName(user_FeedChannelID);
                var FeedDetail = GetFeedDetail(UrlFeedID);
                var ActivityFeedChannelID = FeedDetail._ActivityPollDetails.FeedChannelID;
                var ActivityID = FeedDetail._ActivityPollDetails.ActivityID;
                FeedDetail = FeedDetail._ActivityPollDetails.ActivityDetails;
                var Message = userDetail.full_name + " have invited you to join ongoing Live Meeting '" + FeedDetail + "'";
                var CohostsFeedChannelID = "";
                $(".Forwardtofriends.select_img_link").each(function () {
                    var FeedChannelID = $(this).attr("FeedChannelID");
                    if (CohostsFeedChannelID == "") {
                        CohostsFeedChannelID = FeedChannelID;
                    }
                    else {
                        CohostsFeedChannelID = CohostsFeedChannelID + "," + FeedChannelID;
                    }
                    var FeedChannelLogo = $(this).attr("FeedChannelLogo");
                    var full_name = $(this).attr("full_name");
                    SendMessageNotification(user_FeedChannelID, Message, FeedChannelID, Signal.replace("!", "#"));
                });
                insert_Feed_Poll(ActivityFeedChannelID, "4", "", "", "0", "", "0.00", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", CohostsFeedChannelID, "0", ActivityID, "", "", "", "", "1");
            }


            $("#forwardmessage").modal("close");
        });
        $(document).on("click", "#AddUserToVideoCall", function () {

            //if ($("#AllRemoteVideo").find("video").length < 4) {
            var Signal = urlParam("Signal");

            if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1) {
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
                        Role: MyRole,
                        isConnected: true,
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

                var DiallerFeedChannelID = "";
                var ReceiverFeedChannelID = "";
                if (MyRole == "Admin") {
                    DiallerFeedChannelID = pubnub.UUID;
                    ReceiverFeedChannelID = FeedChannelID;
                }
                else {
                    DiallerFeedChannelID = FeedChannelID;
                    ReceiverFeedChannelID = pubnub.UUID
                }

                setTimeout(function () {
                    if (!isAccepted) {
                        $("#video_call_ended").modal("open");
                        var ProtocolID = "104";
                        if (signal.indexOf("ACS") != -1) {
                            ProtocolID = "204";
                        }
                        CallFromFeedChannelID = urlParam("UserFeedChannelID");
                        //crm_insert_feed_call_Messages(ProtocolID, CallFromFeedChannelID, urlParam("MyFeedChannelID"));
                        crm_insert_feed_call_Messages(ProtocolID, DiallerFeedChannelID, "O");
                        crm_insert_feed_call_Messages(ProtocolID, ReceiverFeedChannelID, "I");
                        if (!isMobile.any()) {
                            var myAudio = $(".audio_self_player")[0];
                            myAudio.pause();
                            myAudio.currentTime = 0;
                        }
                        else {
                            window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
                        }
                    }
                }, timerstartupto);
                var calltype = "VCS";
                var ProtocolID = "102";
                if (urlParam("Signal").indexOf("!201.ACS") != -1) {
                    calltype = "ACS";
                    ProtocolID = "202";
                }
                crm_insert_feed_call_Messages(ProtocolID, DiallerFeedChannelID, "O");
                crm_insert_feed_call_Messages(ProtocolID, ReceiverFeedChannelID, "I");
                if (!isMobile.any()) {
                    var audio_reciever_self = "https://grapevine.work/workplace_resfile/tringringtone.mpeg";
                    $(".audio_outside_inbox_url").attr("audio_reciever_self", audio_reciever_self);
                    audioselfplaypause($(".audio_outside_inbox_url")[0])
                }
                else {
                    window.location.href = "intent://CallingToUser~" + calltype + "#Intent;scheme=http;";
                }
               
            }
            else if (Signal.indexOf("MEET") != -1 || Signal.indexOf("LAM") != -1) {
                var user_FeedChannelID = urlParam("MyFeedChannelID");
                var userDetail = GetUserName(user_FeedChannelID);
                var FeedDetail = GetFeedDetail(UrlFeedID);
                var ActivityFeedChannelID = FeedDetail._ActivityPollDetails.FeedChannelID;
                var ActivityID = FeedDetail._ActivityPollDetails.ActivityID;
                FeedDetail = FeedDetail._ActivityPollDetails.ActivityDetails;
                var Message = userDetail.full_name + " have invited you to join ongoing Live Meeting '" + FeedDetail + "'";
                var CohostsFeedChannelID = "";
                $(".Forwardtofriends.select_img_link").each(function () {
                    var FeedChannelID = $(this).attr("FeedChannelID");
                    if (CohostsFeedChannelID == "") {
                        CohostsFeedChannelID = FeedChannelID;
                    }
                    else {
                        CohostsFeedChannelID = CohostsFeedChannelID + "," + FeedChannelID;
                    }
                    var FeedChannelLogo = $(this).attr("FeedChannelLogo");
                    var full_name = $(this).attr("full_name");
                    SendMessageNotification(user_FeedChannelID, Message, FeedChannelID, Signal.replace("!", "#"));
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


     
        var img = document.getElementById("sampleimg");
        ctx.drawImage(img, 10, 10);
        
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
            timeinterval = setInterval(function () {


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
                $(".RecordingTimer").html('<i class="fa fa-circle"></i> Recording (' + time + ')');
                timer2 = hours + ":" + minutes + ":" + seconds;
            }, 1000);
        }

        $(document).on("click", ".timer_count", function () {
            webrtcpubnub.publish({
                channel: "abcdefg",
                message: "test"
            });
        });


        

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
      

        var displayMediaOptions = {
            video: {
                cursor: "always"
            },
            audio: false
        };
        var player1 = document.getElementById("videoPlayer");
        var currentVID1 = document.getElementById("currentVID");
        // Set event listeners for the start and stop buttons
        //var startElem = document.getElementById("start");
        //startElem.addEventListener("click", function (evt) {
        //    startCapture();
        //}, false);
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
                //if (window.stream.getTracks() != undefined) {
                //    window.stream.getTracks().forEach(track => {
                //        track.stop();
                //    });
                //}
            }
            if (Sourcetype == "0") {
                MediaName = $(this).attr("Name");
                if (MediaName == "Main Camera" || MediaName == "Selfie Camera") {
                    if (MediaName == "Main Camera") {
                        var width = 640;
                        var height = 360;
                        constraints = {
                            audio: true,
                            //video: {
                            //    facingMode: {
                            //        exact: 'environment'
                            //    }
                            //}
                            video: {
                                //width: {
                                //    ideal: width
                                //},
                                //height: {
                                //    ideal: height
                                //},
                                frameRate: { max: 20 },

                                aspectRatio: {
                                    exact: width / height,
                                },
                            },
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
                    //if (window.stream.getTracks() != undefined) {
                    //    window.stream.getTracks().forEach(track => {
                    //        track.stop();
                    //    });
                    //}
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

            UpdateLocalStreamArray(DeviceID, MediaName, MediaSourcetype, MediaSTreamID, MediaSTream, DefaultMediaStream, Status, NowPlaying, HasItsOwnAudio);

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
                    var text = deviceInfo.label || `microphone ` + audioInputSelect.length;
                    audioInputSelect.push(text);
                    DeviceMedia.push({ DeviceID: deviceInfo.deviceId, Label: text });

                } else if (deviceInfo.kind === 'audiooutput') {

                } else if (deviceInfo.kind === 'videoinput') {
                    var text = deviceInfo.label || `camera ` + videoSelect.length;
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
            if ((Signal.indexOf("LCA") != -1 || Signal.indexOf("LCV") != -1 || Signal.indexOf("MEET") != -1 || Signal.indexOf("LAM") != -1) && CallerRole == "Subscriber") {
                var myStream = new MediaStream();
                if (Signal.indexOf("MEET") != -1 || Signal.indexOf("LAM") != -1) {
            
                    var img = document.getElementById("sampleimg");
                    ctx.drawImage(img, 10, 10);
                    var capturedStream;
                    if ('captureStream' in canvas) {
                        capturedStream = canvas.captureStream();
                    } else if ('mozCaptureStream' in canvas) {
                        capturedStream = canvas.mozCaptureStream();
                    }
                    MyVideoStream = capturedStream;
                }
                else {
                    MyVideoStream = myStream;
                }

                if (InitCount == 0) {
                    InitCount = 1;
                 

                    rtcConfig.iceServers = [turnToken];
                    initWebRtcApp();

                }
                setTimeout(function run() {
                    if (WebrtcConnected != "") {
                        if (Signal == "LCV") {
                            setTimeout(function run() {
                                if (pubnub.isConnected) {
                                    pubnub.signal({
                                        channel: "grapevine-channel",
                                        message: "#300." + UrlFeedID + "." + pubnub.getUUID() + "." + 2,

                                    });
                                }
                                else {
                                    setTimeout(run, 100)
                                }
                            }, 100)
                           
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

                            setTimeout(function run() {
                                if (pubnub.isConnected) {
                                    pubnub.signal({
                                        channel: "grapevine-channel",
                                        message: "#400." + UrlFeedID + "." + pubnub.getUUID() + "." + 2,

                                    });
                                }
                                else {
                                    setTimeout(run, 100)
                                }
                            }, 100)
                           

                        }
                        else if (Signal.indexOf("MEET") != -1 || Signal.indexOf("LAM") != -1) {
                            var ChannelID = "500";
                            if (Signal.indexOf("LAM") != -1) {
                                ChannelID = "600";
                            }
                            setTimeout(function run() {
                                if (pubnub.isConnected) {
                                    pubnub.signal({
                                        channel: "grapevine-channel",
                                        message: "#" + ChannelID + "." + UrlFeedID + "." + pubnub.getUUID() + ".2",

                                    });
                                }
                                else {
                                    setTimeout(run, 100)
                                }
                            }, 100)
                           
                            //pubnub.signal({
                            //    channel: 'grapevine-channel',
                            //    message: "#501." + urlParam("FeedID") + "." + urlParam("UserFeedChannelID") + ".2.1.2"
                            //});2
                        }


                    }
                    else {
                        setTimeout(run, 100);
                    }

                }, 100);


                $(myVideoRinger).prop('muted', true);
                $(myVideoSample).prop('muted', true);
                setTimeout(function run() {
                    if (pubnub.isConnected) {
                         pubnub.setState({
                    state: {
                        state: "Busy",
                        Role: MyRole
                    },
                    channels: [globalChannel],

                });
                    }
                    else {
                        setTimeout(run, 100)
                    }
                }, 100)
               
            }

        }
        
        $('.carousel').on('touchstart', function (event) {
            const xClick = event.originalEvent.touches[0].pageX;
            $(this).one('touchmove', function (event) {
                const xMove = event.originalEvent.touches[0].pageX;
                const sensitivityInPx = 5;

                if (Math.floor(xClick - xMove) > sensitivityInPx) {
                    direction_find = "Next";
                    //$(this).carousel('next');
                }
                else if (Math.floor(xClick - xMove) < -sensitivityInPx) {
                    direction_find = "Prev";
                    //$(this).carousel('prev');
                }

                if (urlParam("Signal").indexOf("MEET") != -1 || urlParam("Signal").indexOf("LAM") != -1) {
                var PageNo = $("#AllRemoteVideo").parent().parent().attr("pageNo");
                PageNo = parseInt(PageNo);
                if (direction_find =="Next") {
                    //right
                    PageNo = PageNo + 1;
                    prevpageno = prevpageno + 1;
                    $("#AllRemoteVideo").parent().parent().attr("pageNo", PageNo);
                    //$("." + caroclassname).carousel('next');
                } else if (direction_find == "Prev") {
                    //left
                    //$("." + caroclassname).carousel('prev');

                    PageNo = PageNo - 1;
                    if (PageNo != -1) {
                        $("#AllRemoteVideo").parent().parent().attr("pageNo", PageNo);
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
                var ChannelID = "501";
                var signal = urlParam("Signal");
                if (signal.indexOf("LAM") != -1) {
                    ChannelID = "601";
                }
                pubnub.signal({
                    channel: 'grapevine-channel',
                    message: "#" + ChannelID + "." + UrlFeedID + "." + pubnub.getUUID() + "." + RoleID + "." + PageNo + "." + PageSize
                });

            }
            });
            $(this).on('touchend', function () {
                $(this).off('touchmove');
            });
        });

        //carousel control transfer to other 
        var caroclassname;
        var curenttouch;
        var direction_find;
        //$(document).on("touchstart", "[carouselslidebtn]", function (event) {
        //    caroclassname = $(this).attr("carouselslidebtn");
        //    curenttouch = event.touches[0].clientX;
        //});
        //$(document).on("touchend", "[carouselslidebtn]", function (event) {
        //    if (urlParam("Signal").indexOf("MEET") != -1) {
        //        var PageNo = $("#AllRemoteVideo").parent().parent().attr("pageNo");
        //        PageNo = parseInt(PageNo);
        //        if (direction_find > 0) {
        //            //right
        //            PageNo = PageNo + 1;
        //            prevpageno = prevpageno + 1;
        //            $("#AllRemoteVideo").parent().parent().attr("pageNo", PageNo);
        //            //$("." + caroclassname).carousel('next');
        //        } else if (direction_find < 0) {
        //            //left
        //            //$("." + caroclassname).carousel('prev');

        //            PageNo = PageNo - 1;
        //            if (PageNo != -1) {
        //                $("#AllRemoteVideo").parent().parent().attr("pageNo", PageNo);
        //            }

        //        }

        //        var PageSize = $(".LiveMeetingPageSize[checked]").attr("PageSize");

        //        var RoleID = "0";
        //        if (MyRole == "Publisher") {
        //            RoleID = "1";
        //        }
        //        else if (MyRole == "Subscriber") {
        //            RoleID = "2";
        //        }

        //        pubnub.signal({
        //            channel: 'grapevine-channel',
        //            message: "#501." + UrlFeedID + "." + pubnub.getUUID() + "." + RoleID + "." + PageNo + "." + PageSize
        //        });

        //    }


        //});
        var pagecount = 0;
        var prevpageno = 1;
        //$(document).on("touchmove", "[carouselslidebtn]", function (event) {
        //    var moveycaro = event.touches[0].clientX;
        //    direction_find = curenttouch - moveycaro;

        //});


        function initVideoCall() {
            var constraints = "";
            if (urlParam("Signal").indexOf("LCV") != -1 || urlParam("Signal").indexOf("LCA") != -1) {
                var audio = true;
                var video;
                if (urlParam("MyRole") == "Admin") {
                    audio = true;
                    if (urlParam("Signal").indexOf("LCA") != -1) {
                        video = false;
                    }
                    else {
                        video = true;
                    }
                    $(myVideoSample).prev().removeClass("d-none");

                }

                constraints = {
                    audio: audio,
                    video: video,
                };
            }

            else if (urlParam("Signal").indexOf("!101.VCS") != -1) {

                if (MyRole == "Admin") {
                    $("#MinimizeScreen").removeClass("point-flex");
                    $("#MinimizeScreen").addClass("d-none");
                    $(".ShareFeed").removeClass("point-flex");
                    $(".ShareFeed").addClass("d-none");
                    $(".forwardto").removeClass("point-flex");
                    $(".forwardto").addClass("d-none");
                    $("#start-recording").removeClass("point-flex");
                    $("#start-recording").addClass("d-none");
                }


                $(myVideoRinger).parent().parent().removeClass("hide");
                $(myVideoRinger).prev().addClass("hide");
                $(myVideoRinger).removeClass("hide");
                var width = 640;
                var height = 360;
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
                    video: {
                        //width: {
                        //    ideal: width
                        //},
                        //height: {
                        //    ideal: height
                        //},
                        frameRate: { max: 20 },

                        aspectRatio: {
                            exact: width / height,
                        },
                    },
                };
            }
            else if (urlParam("Signal").indexOf("!201.ACS") != -1) {
                $(myVideoSample).prev().removeClass("d-none");
                $(myVideoSample).addClass("d-none");

                $(myVideoRinger).parent().parent().addClass("hide");
                $(myVideoRinger).prev().removeClass("hide");
                $(myVideoRinger).addClass("hide");
                if (MyRole == "Admin") {
                    $("a[href='#addmediacamra'").removeClass("point-flex");
                    $("a[href='#addmediacamra'").addClass("d-none");


                    $("#MinimizeScreen").removeClass("point-flex");
                    $("#MinimizeScreen").addClass("d-none");
                    $(".ShareFeed").removeClass("point-flex");
                    $(".ShareFeed").addClass("d-none");
                    $(".forwardto").removeClass("point-flex");
                    $(".forwardto").addClass("d-none");
                    $("#start-recording").removeClass("point-flex");
                    $("#start-recording").addClass("d-none");
                }
                $(".VideoOff").parent().addClass("hide");


                constraints = {
                    audio: true,
                    //   audio: {
                    //sampleSize: 16,
                    //channelCount: 2
                    // },
                    video: false
                };

            }
            else if (urlParam("Signal").indexOf("MEET") != -1 || urlParam("Signal").indexOf("LAM") != -1) {
                var video_cons = true;
                if (urlParam("Signal").indexOf("LAM") != -1) {
                    video_cons = false;
                }
                $(myVideoSample).prev().addClass("d-none");
                $(myVideoSample).removeClass("d-none");
                constraints = {
                    audio: true,
                    video: video_cons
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
                       //myVideoRinger.srcObject = stream;
                       myVideoSample.onloadedmetadata = function (e) {
                           myVideoSample.play();
                       };

                       //myVideoRinger.onloadedmetadata = function (e) {
                       //    myVideoRinger.play();
                       //};

                       $(myVideoSample).prop('muted', true);
                       $(remoteVideo).prop('muted', true);
                       if (InitCount == 0) {
                           InitCount = 1;


                           rtcConfig.iceServers = [turnToken];
                           if (MyRole == "Admin" || MyRole == "Publisher") {


                               MyVideoStream = stream;
                               myVideoRinger.srcObject = stream;
                               //remoteVideo.srcObject = stream;
                               //myvideo.srcObject = stream;

                               $(myVideoRinger).prop('muted', true);

                               myVideoRinger.onloadedmetadata = function (e) {
                                   if (SharedFile == "") {
                                       local_video_height = myVideoRinger.videoHeight;
                                       local_video_width = myVideoRinger.videoWidth;
                                       ctx.canvas.width = local_video_width;
                                       ctx.canvas.height = local_video_height;
                                       myVideoRinger.play();
                                   }

                               };
                               //remoteVideo.oncanplay = readyToPlayVideo;
                               // if (media_server == "HLS") {
                               myVideoRinger.addEventListener('play', function () {
                                   var $this = this; //cache

                                   (function loop() {
                                       if (!$this.paused && !$this.ended && SharedFile == "") {
                                           ctx.drawImage($this, 0, 0);
                                           setTimeout(loop, 1000 / 25); // drawing at 30fps
                                       }
                                   })();


                               }, 0);
                               var capturedStream;

                               if ('captureStream' in canvas) {
                                   capturedStream = canvas.captureStream(captureStreamFrameRate);
                               } else if ('mozCaptureStream' in canvas) {
                                   capturedStream = canvas.mozCaptureStream(captureStreamFrameRate);
                               }
                               var FinalStream = new MediaStream();
                               getTracks(stream, 'audio').forEach(function (track) {
                                   recorder_AudioTrack = track;
                                   FinalStream.addTrack(track);
                               });
                               getTracks(capturedStream, 'video').forEach(function (track) {
                                   recorder_VideoTrack = track;
                                   FinalStream.addTrack(track);
                               });
                               local_aud_context = new AudioContext();
                               local_aud_gain_node = local_aud_context.createGain();
                               local_aud_source = local_aud_context.createMediaStreamSource(new MediaStream([recorder_AudioTrack]));
                               mediaStreamAudioDestinationNode = new MediaStreamAudioDestinationNode(local_aud_context);
                               mediaStreamAudioSourceNode = new MediaStreamAudioSourceNode(
                                                               local_aud_context,
                                                           { mediaStream: FinalStream }
                                                       );
                               mediaStreamAudioSourceNode.connect(mediaStreamAudioDestinationNode);
                               local_aud_gain_node.gain.value = 1;
                               local_aud_gain_node.connect(local_aud_context.destination);
                               //}
                               //console.log(mediaStreamAudioDestinationNode.stream.getAudioTracks()[0], "audio context track");
                               FinalStream = new MediaStream([mediaStreamAudioDestinationNode.stream.getAudioTracks()[0], FinalStream.getVideoTracks()[0]]);
                               PeerMyVideoStream = FinalStream;
                               remoteVideo.srcObject = FinalStream;
                               //console.log(PeerMyVideoStream.getTracks());
                               //remoteVideo.srcObject = MyVideoStream;
                           }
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


                               if (CallerRole == "Admin" && (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1)) {
                                   setTimeout(function run() {
                                       if (pubnub.isConnected) {
                                           var ms_msg = "#100." + UrlFeedID + "." + pubnub.getUUID() + "." + 0;
                                           if (Signal.indexOf("ACS") != -1) {
                                               ms_msg = "#200." + UrlFeedID + "." + pubnub.getUUID() + "." + 0;
                                           }
                                           pubnub.signal({
                                               channel: "grapevine-channel",
                                               message: ms_msg,

                                           });
                                           var UserFeedChannelID = urlParam("UserFeedChannelID");
                                           UserFeedChannelID = UserFeedChannelID.split(",");
                                           $.each(UserFeedChannelID, function (i) {
                                               channelid = UserFeedChannelID[i];
                                               var msg = "#101.VCS." + channelid + ".ms." + UrlFeedID;

                                               if (Signal.indexOf("ACS") != -1) {
                                                   msg = "#201.ACS." + channelid + ".ms." + UrlFeedID;
                                               }

                                               if (Calltype == "Group") {
                                                   msg = msg + "." + Calltype;
                                               }
                                               pubnub.signal({
                                                   channel: 'grapevine-channel',
                                                   message: msg
                                               });
                                           })

                                       }
                                       else {
                                           setTimeout(run, 100);
                                       }
                                   }, 100)
                                   
                                   setTimeout(function () {
                                       if (!isAccepted) {
                                           $("#live_call_ended").modal("open");
                                           $("#CalltypeHtml").html("No Response");


                                           var ProtocolID = "104";

                                           if (Signal.indexOf("ACS") != -1) {
                                               ProtocolID = "204";
                                           }
                                           CallFromFeedChannelID = urlParam("UserFeedChannelID");
                                           CallFromFeedChannelID = CallFromFeedChannelID.split(",");
                                           $.each(CallFromFeedChannelID, function (i) {
                                               var DiallerFeedChannelID = "";
                                               var ReceiverFeedChannelID = "";
                                               if (MyRole == "Admin") {
                                                   DiallerFeedChannelID = pubnub.UUID;
                                                   ReceiverFeedChannelID = CallFromFeedChannelID[i];
                                               }
                                               else {
                                                   DiallerFeedChannelID = CallFromFeedChannelID[i];
                                                   ReceiverFeedChannelID = pubnub.UUID
                                               }

                                               //crm_insert_feed_call_Messages(ProtocolID, DiallerFeedChannelID, ReceiverFeedChannelID);
                                               crm_insert_feed_call_Messages(ProtocolID, DiallerFeedChannelID, "O");
                                               crm_insert_feed_call_Messages(ProtocolID, ReceiverFeedChannelID, "I");
                                           })

                                       }

                                   }, timerstartupto);
                                   $("#videocallring").modal("open");
                                   if (Signal.indexOf("ACS") != -1) {
                                       if (isMobile.any()) {
                                           window.location.href = "intent://SpeakerOff#Intent;scheme=http;";
                                       }
                                   }

                               }
                               //else if (CallerRole == "Admin" && Signal.indexOf("!201.ACS") != -1) {
                               //    // setTimeout(function () {
                               //    pubnub.signal({
                               //        channel: "grapevine-channel",
                               //        message: "#200." + UrlFeedID + "." + pubnub.getUUID() + "." + 0,
                               //    });
                               //    // }, 3000);
                               //    pubnub.signal({
                               //        channel: 'grapevine-channel',
                               //        message: "#201.ACS." + urlParam("UserFeedChannelID") + ".ms." + urlParam("FeedID")
                               //    });
                               //    setTimeout(function () {
                               //        if (!isAccepted) {
                               //            $("#live_call_ended").modal("open");
                               //            $("#CalltypeHtml").html("No Response");
                               //            var ProtocolID = "104";
                               //            if (Signal.indexOf("ACS") != -1) {
                               //                ProtocolID = "204";
                               //            }
                               //            CallFromFeedChannelID = urlParam("UserFeedChannelID");
                               //            crm_insert_feed_call_Messages(ProtocolID, CallFromFeedChannelID, urlParam("MyFeedChannelID"));
                               //        }
                               //    }, timerstartupto);
                               //    $("#videocallring").modal("open");
                               //    window.location.href = "intent://SpeakerOff#Intent;scheme=http;";
                               //}


                               else if (CallerRole == "Admin" && (Signal == "LCV" || Signal == "LCA")) {
                                   setTimeout(function run() {
                                       if (pubnub.isConnected) {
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
                                           //remoteVideo.srcObject = stream;


                                           //remoteVideo.onloadedmetadata = function (e) {
                                           //    remoteVideo.play();
                                           //};
                                           //$(remoteVideo).prop('muted', true);

                                           $(remoteVideo).parent().next().addClass("hide");

                                           if (Signal == "LCV") {
                                               $("#Slidervideos").prev().addClass("d-none");
                                               $("#Slidervideos").removeClass("d-none");
                                               $(myVideoRinger).parent().parent().addClass("hide");
                                               $(remoteVideo).removeClass("d-none");
                                           }
                                           else {

                                               var mydetail = GetUserName(urlParam("MyFeedChannelID"));
                                               $("#Slidervideos").prev().removeClass("d-none");
                                               $("#Slidervideos").prev().attr("src", mydetail.Profile_Pic);
                                               $("#Slidervideos").addClass("d-none");
                                               $(myVideoRinger).addClass("d-none");
                                               $(myVideoRinger).prev().addClass("d-none");
                                           }


                                           $("#grapevine_videocall").removeClass("hide");
                                           interval();
                                           var ObjectID = urlParam("ObjectID");
                                           var keyID = ObjectID;
                                           
                                           createconnection(keyID, FinalStream);
                                           GetLiveComments(UrlFeedID, "0", "0", "0", "0");
                                       }
                                       else {
                                           setTimeout(run,100);
                                       }
                                   },100)
                                   
                                   //StartRecording();
                               }
                               else if (CallerRole != "Admin" && (Signal == "LCV" || Signal == "LCA")) {
                                   //setTimeout(function () {
                                   setTimeout(function run() {
                                       if (pubnub.isConnected) {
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
                                       }
                                       else {
                                           setTimeout(run, 100);
                                       }
                                   }, 100)
                                  
                                   //setTimeout(function () {
                                   //    initjoin(pubnub, globalChannel);

                                   //}, 3000);
                               }

                               else if (Signal.indexOf("MEET") != -1 || urlParam("Signal").indexOf("LAM") != -1) {
                                   var ChannelID = "500";
                                   if (Signal.indexOf("LAM") != -1) {
                                       ChannelID = "600";
                                   }
                                   var RoleID = "0";
                                   if (CallerRole == "Publisher") {
                                       RoleID = "1";
                                   }
                                   else if (CallerRole == "Subscriber") {
                                       RoleID = "2";
                                   }
                                   setTimeout(function run() {

                                       if (pubnub.isConnected) {
                                           pubnub.signal({
                                               channel: "grapevine-channel",
                                               message: "#" + ChannelID + "." + UrlFeedID + "." + pubnub.getUUID() + "." + RoleID,

                                           });

                                           if (RoleID == "0") {
                                               var result = GetFeedDetail(UrlFeedID);
                                               var LoginName = $scope.LogUserDetail._ListLoginInfo.name;
                                               var SignalType = "MEET";
                                               if (urlParam("Signal").indexOf("LAM") != -1) {
                                                   SignalType = "LAM";
                                               }
                                               var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
                                               var Signal = "!" + ChannelID + "." + SignalType + "." + LoginFeedChannelID + ".ms." + UrlFeedID + ".Started";
                                               var CohostsFeedChannelID = [];
                                               if (result._ActivityPollDetails) {
                                                   CohostsFeedChannelID = result._ActivityPollDetails.CoHosts;
                                               }
                                               CohostsFeedChannelID = CohostsFeedChannelID.split(",");
                                               var ActivityImage = result._ActivityPollDetails.ActivityImagePath;
                                               var ActivityDetails = result._ActivityPollDetails.ActivityDetails;
                                               var Message = "Meeting is started by " + LoginName + ". Join the meeting now.!" + ActivityImage;
                                               $.each(CohostsFeedChannelID, function (i) {
                                                   if (CohostsFeedChannelID[i] != LoginFeedChannelID) {
                                                       SendMessageNotification(LoginFeedChannelID, Message, CohostsFeedChannelID[i], Signal.replace("!", "#"), UrlFeedID, "0", ActivityImage, ActivityDetails);

                                                   }
                                               });
                                           }
                                       }
                                       else {
                                           setTimeout(run, 100);
                                       }
                                   }, 100);
                                  
                                   
                               }


                           }
                           else {
                               setTimeout(run, 100);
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
            $(this).attr("checked", "checked");
            var PageSize = $(this).attr("PageSize");
            $("#grapevine_livemeeting").attr("PageSize", "1");
            var RoleID = "0";
            if (MyRole == "Publisher") {
                RoleID = "1";
            }
            else if (MyRole == "Subscriber") {
                RoleID = "2";
            }
            var ChannelID = "501";
            var signal = urlParam("Signal");
            if (signal.indexOf("LAM") != -1) {
                ChannelID = "601";
            }
            pubnub.signal({
                channel: 'grapevine-channel',
                message: "#" + ChannelID + "." + UrlFeedID + "." + pubnub.getUUID() + "." + RoleID + ".1." + PageSize
            });
        })

        var CallerFeedChannelID = "";

        function CallUserVideoCall(user_FeedChannelID, FeedChannelID) {
            $("#grapevine_videocall").removeClass("hide");
            $("#grapevine_videocall_reciver").addClass("hide");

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
            $('.timer').removeClass("d-none");
            $('.timer_count').addClass("d-none");
            $("#Slidervideos").addClass("d-none");
            $("#MinimizeFrame").attr("src", image)

            $("#CalltoUser").html(full_name);
            $("#CallToUserPic").attr("src", image);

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

        function SendMessageNotification(User_FeedChannelID, Message, FeedChannelID, type, FeedID, CustomListID, NotificationImage, Title) {
            $.ajax({
                type: "GET",
                url: "/workplace/SendMessageNotification",
                data: {
                    User_FeedChannelID: User_FeedChannelID, Message: Message, FeedChannelID: FeedChannelID, Type: type,
                    FeedID: FeedID, ParticipantTypeID: "0", FeedChannel_Name: "",
                    CustomListID: CustomListID, NotificationImage: NotificationImage, Title: Title
                },
                async: false,
                success: function (response) {

                }
            })
        }

        //function urlParam(name) {
        //    var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        //    if (results == null) {
        //        return null;
        //    }
        //    else {
        //        return decodeURI(results[1]) || 0;
        //    }
        //}

        $(document).ready(function () {
            InitCount = 0;
            MyRole = urlParam("MyRole");
            //$("#DesktopVideoCall").modal("open");
            $(".SpeakerOff[btn='main']").parent().parent().addClass("hide");
            var Signal = urlParam("Signal");
            //$(".MuteSharedFile").parent().addClass("hide");
            if ($('.show-on-small').css('display') == 'block') {
                $("#ScreenShare").addClass("hide");
            }
            else {
                $("#ScreenShare").removeClass("hide");
            }

            if (MyRole == "Admin" || MyRole == "Publisher") {
                if (Signal.indexOf("!201.ACS") == -1) {
                    $(".btn_media_share").removeClass("hide");
                }
            }
            if (Signal.indexOf("!101.VCS") == -1 && Signal.indexOf("!201.ACS") == -1) {
                $("#DesktopVideoCall").modal("open");
            }
            else {
                if (Signal.indexOf("!101.VCS") != -1) {
                    $(".SpeakerOff").prop("checked", false);
                    if (isMobile.any()) {
                        $(".volume_bar").addClass("hide");
                        window.location.href = "intent://SpeakerOn#Intent;scheme=http;";
                    }
                    

                }
                else {

                    $(".SpeakerOff").prop("checked", true);
                    if (isMobile.any()) {
                        $(".volume_bar").addClass("hide");
                        window.location.href = "intent://SpeakerOff#Intent;scheme=http;";
                    }
                }
            }
            if (Signal == "LCV" || Signal == "LCA" || Signal == "MEET" || Signal=="LAM") {
                $(".SpeakerOff").parent().parent().addClass("hide");

                $(".LiveNotificationCount").removeClass("hide");
                $("#VideoBoardmenuBox").removeClass("hide");
                $("#grapevine_videocall_reciver").addClass("hide");
            }
            else {
                $(".LiveNotificationCount").addClass("hide");
                //$(".SpeakerOff").parent().parent().removeClass("hide");
            }

            if (urlParam("Signal").indexOf("!101.VCS") != -1 || urlParam("Signal").indexOf("!201.ACS") != -1) {
                var CallerRole = urlParam("MyRole");
                MyRole = CallerRole;
                if (MyRole == "Admin") {
                    var calltype = "VCS";
                    if (urlParam("Signal").indexOf("!201.ACS") != -1) {
                        calltype = "ACS";
                    }
                    if (!isMobile.any()) {
                        var audio_reciever_self = "https://grapevine.work/workplace_resfile/tringringtone.mpeg";
                        $(".audio_outside_inbox_url").attr("audio_reciever_self", audio_reciever_self);
                        audioselfplaypause($(".audio_outside_inbox_url")[0])
                    }
                    else {
                        window.location.href = "intent://CallingToUser~" + calltype + "#Intent;scheme=http;";
                    }
                }
                else {
                    $("#DesktopVideoCall").modal("open");
                }
                $(".ShareFeed").removeClass("point-flex");
                $(".ShareFeed").addClass("d-none");


                var signal = urlParam("Signal");
                var ProtocolID = "0";
                $("#remote-video").addClass("hide");
                if (signal.indexOf("VCS") != -1) {
                    $(".VideoCallTitle").html("Grapevine Video Call");
                    ProtocolID = "104";
                    $("#myVideoRingerimg").addClass("hide");
                }
                else if (signal.indexOf("ACS") != -1) {
                    $(".VideoCallTitle").html("Grapevine Audio Call");
                    ProtocolID = "204";
                    $("#myVideoRinger").addClass("hide");
                    $("#myVideoRingerimg").removeClass("hide");
                    $("a[href='#addmediacamra']").addClass("hide");
                }


                if (CallerRole == "Publisher") {
                    CallFromFeedChannelID = urlParam("UserFeedChannelID");
                    let username = GetUserName(CallFromFeedChannelID);

                    var mydetail = GetUserName(urlParam("MyFeedChannelID"));
                    $("#customer_applicant").val(mydetail.ContactID)
                    $("#myVideoRingerimg").attr("src", mydetail.Profile_Pic);
                    $("#remote-img").attr("src", username.Profile_Pic);
                    $("#remote-img").removeClass("hide");

                    $("#remotediv").parent().find(".vcall_user_name").html(username.full_name);
                    $("#videocallring").attr("calltype", "Video");


                    if (urlParam("Signal").indexOf("Accepted") != -1) {
                        $(".timer").html("Connecting...");
                        $("#grapevine_videocall").removeClass("hide");
                        $("#grapevine_videocall_reciver").addClass("hide");

                        $("#MinimizeFrame").attr("src", username.Profile_Pic);
                        $("#MinimizeFrame").next().addClass("d-none");
                    }

                    $("#videocallring").attr("calltype", "Video");
                    initVideoCall();




                    if (urlParam("Signal").indexOf("Accepted") != -1) {
                        setTimeout(function run() {
                            if (pubnub.isConnected) {
                                slideupcallback();
                            }
                            else {
                                setTimeout(run, 100);
                            }
                        }, 100)
                        $("#MinimizeFrame").next().removeClass("d-none")
                    }
                    else {
                        var timercount = crm_feed_Communication_settings();
                        var timerstartupto = timercount.RingToneTime;
                        timerstartupto = parseInt(timerstartupto) * 1000;

                        setTimeout(function () {
                            if (!isAccepted) {
                                $("#live_call_ended").modal("open");
                                $("#CalltypeHtml").html("Call disconnected");
                                crm_insert_feed_call_Messages(ProtocolID, CallFromFeedChannelID, "O");
                                crm_insert_feed_call_Messages(ProtocolID, urlParam("MyFeedChannelID"), "I");

                                //crm_insert_feed_call_Messages(ProtocolID, CallFromFeedChannelID, urlParam("MyFeedChannelID"));
                            }
                        }, timerstartupto);

                        incomingVideoCall(username);
                    }


                }
                else {
                    CallUserVideoCall(urlParam("MyFeedChannelID"), urlParam("UserFeedChannelID"), urlParam("FeedID"));
                }

            }
            else if (urlParam("Signal").indexOf("LCV") != -1) {
                $("#DesktopVideoCall").modal("open");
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
                else {
                    var CallerRole = urlParam("MyRole");
                    MyRole = CallerRole;
                    var mydetail = GetUserName(urlParam("MyFeedChannelID"));
                    $(".myimage").attr("src", mydetail.Profile_Pic);
                    $("#live_notification").modal("open");
                    $("#live_notification").css({ "z-index": "1008" });
                    $("#grapevine_videocall").removeClass("hide");
                    $(".VideoCallTitle").html("Live Video");
                    $(".timer").html("");
                    $(".AudioOff").parent().addClass("hide");
                    //$(".AudioOff").removeClass("point-flex");
                    $("#myVideoRinger").parent().parent().addClass("hide");
                    $("#myVideoRingerimg").addClass("hide");
                    $(".VideoOff").parent().addClass("hide");
                    //$(".VideoOff").removeClass("point-flex");
                    $(".forwardto").addClass("hide");
                    $(".forwardto").removeClass("point-flex");
                    $("a[href='#addmediacamra']").removeClass("point-flex");
                    $("a[href='#addmediacamra']").addClass("hide");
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
                    $("#myVideoRinger").parent().parent().addClass("hide");
                    $("#remote-img").attr("src", mydetail.Profile_Pic);
                    $("#remote-img").removeClass("hide");
                    $("#remote-img").next().removeClass("hide");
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
                    $("#grapevine_videocall").removeClass("hide");
                    $(".VideoCallTitle").html("Live Video");
                    $(".timer").html("");
                    $(".AudioOff").addClass("d-none");
                    $(".AudioOff").removeClass("point-flex");
                    $("#myVideoRinger").parent().parent().addClass("hide");
                    $("#myVideoRinger").addClass("d-none");
                    $("#myVideoRingerimg").addClass("d-none");
                    $(".VideoOff").addClass("d-none");
                    $(".VideoOff").removeClass("point-flex");
                    $(".forwardto").addClass("d-none");
                    $(".forwardto").removeClass("point-flex");

                    var mydetail = GetUserName(urlParam("MyFeedChannelID"));
                    $(".myimage").attr("src", mydetail.Profile_Pic);
                    var adminDetail = GetUserName(urlParam("UserFeedChannelID"));
                    $("#remote-img").attr("src", adminDetail.Profile_Pic);
                    $("#remote-img").removeClass("hide");
                    $("#remote-img").next().removeClass("hide");
                    //initVideoCall();
                    initVideoCallNew();
                    //InitWebRTCForSubscriber();
                }




            }
            else if (urlParam("Signal").indexOf("MEET") != -1 || urlParam("Signal").indexOf("LAM") != -1) {
                $("#grapevine_livemeeting").modal("open");
                $("#grapevine_livemeeting_controller").modal("open");
                $(".VideoCallTitle").parent().addClass("hide");
                var CallerRole = urlParam("MyRole");
                MyRole = CallerRole;
                var StartDate = urlParam("StartDate");
                $(".VideoCallTitle").html("Meeting");
                $(".timer").html("");
                $("#myVideoRinger").parent().parent().addClass("hide");
                $("#grapevine_videocall_reciver").addClass("hide");
                $("#grapevine_videocall").removeClass("hide");
                $("#myVideoRingerimg").addClass("hide");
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

        //pubnub = new PubNub({
        //    publishKey: 'pub-c-08e3ac34-7c3e-46ea-be2e-ae7b94b2ac1d',
        //    subscribeKey: 'sub-c-d582c810-2da1-11ea-9e12-76e5f2bf83fc',
        //    uuid: urlParam("MyFeedChannelID")
        //});


        pubnub = new grapevine_io();
        var obj = {
            "App_Name": "Grapevine", "Key_Set_Name": "Grapevine", "Publish_Key": "Pub-1",
            "Subscribe_Key": "Sub-1", "Secret_Key": "Secret-1", "UUID": urlParam("MyFeedChannelID"), "Purpose": "Webrtc Signal"
        };
        pubnub.connect(obj);


        $(document).on("click", ".SendMessageToLive", function () {
            var VideoType = urlParam("Signal");
            var CommentID = $(this).attr("commentID");
            var value = $("#MessageText").val();
            if (VideoType.indexOf("LCV") != -1 || VideoType.indexOf("LCA") != -1 || VideoType.indexOf("LiveStreaming") != -1) {
                if (CommentID == "0") {
                    value = $("#LiveCommentText").val();
                }
                else {
                    value = $("#LiveCommentText_" + CommentID).val();
                }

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

            var FeedID = globalChannel.split("-");
            FeedID = FeedID[2];
            var ReplyCommentID = "0";
            if (VideoType.indexOf("!101.VCS") != -1) {
                $.each(ConnectedUsers[0].StreamerDetails, function (i) {
                            var obj = ConnectedUsers[0].StreamerDetails[i];
                            FeedChannelID = obj.StreamerUUID;
                            User_FeedChannelID = obj.StreamerUUID;
                    if (value.trim() != "") {

                        Insert_Feed_Post(FeedChannelID, value, "1", "1", "4", $("#customer_applicant").val(), FeedID);
                    }
                });
            }
            else if (VideoType.indexOf("LCV") != -1 || VideoType.indexOf("LCA") != -1 || VideoType.indexOf("LiveStreaming") != -1) {
                ReplyCommentID = $(this).attr("CommentID");
                if (ReplyCommentID == undefined) {
                    ReplyCommentID = "0";
                }
                //else
                //{
                //    value = $(".ReplyOnCommentText").val();
                //}
                if (value.trim() != "") {

                    CommentID = InsertComment(FeedID, value, ReplyCommentID);
                }
                //GetLiveAllComments1(FeedID);
            }
            if (value.trim() != "") {
                if (ReplyCommentID != "0") {
                    value = "reply!" + value + "!" + CommentID + "!" + ReplyCommentID;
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

        var files_duration = [];
        var vid = document.createElement('video');
        $(document).on("change", ".cmnt_Image,.cmnt_Video,.cmnt_Audio", function () {
            var FeedID = UrlFeedID;
            var FileBtn = $(this);
            var ReplyToCommentID = $(this).attr("CommentID");
            resizePhotos(this).then((response) => {
                
                var Comment = "";
                if (ReplyToCommentID == "0") {
                    Comment = $("#LiveCommentText").val();
                }
                else {
                    Comment = $("#LiveCommentText_" + ReplyToCommentID).val();
                }
                var extension = [];
                var fileData = "";
                var fileUpload = $(FileBtn).get(0);
                var files = fileUpload.files;

                var fileData = new FormData();
                var VideoOrAudio = false;
                for (var i = 0; i < files.length; i++) {
                    if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {
                        VideoOrAudio = true;
                        var fileURL = URL.createObjectURL(files[i]);
                        vid.src = fileURL;
                        vid.ondurationchange = function () {

                            files_duration.push(this.duration);
                            //alert(this.duration);
                        };
                    }
                    fileData.append(files[i].name, files[i]);
                    extension.push(files[i].name.split('.')[1]);

                }
                var CommentID = InsertComment(FeedID, Comment, ReplyToCommentID);
                var duration = "0.0";

                var FileLink = "";
                
                setTimeout(function run() {
                    if (VideoOrAudio && files_duration.length > 0) {

                        if (files_duration.length > 0) {
                            duration = files_duration[0];
                        }
                        FileLink = UploadCommentImageFile(FeedID, fileData, CommentID, duration);
                        SendCommentFileMessage(Comment, FileLink, CommentID, FileBtn.attr("id"), ReplyToCommentID);
                    }
                    else if (!VideoOrAudio) {
                        FileLink = UploadCommentImageFile(FeedID, fileData, CommentID, duration);
                        SendCommentFileMessage(Comment, FileLink, CommentID, FileBtn.attr("id"), ReplyToCommentID);
                    }
                    else {
                        setTimeout(run, 1000);
                    }
                }, 1000);

            });

        });
        function SendCommentFileMessage(Comment, FileLink, CommentID, file_id, ReplyToCommentID) {
            var msgType = "";
            if (ReplyToCommentID != "0") {
                msgType = "reply";
            }
            if (file_id == "cmnt_Video") {
                msgType = "Video";

            }
            else if (file_id == "cmnt_Image") {
                msgType = "Image";
            }
            else if (file_id == "cmnt_Audio") {
                msgType = "Audio";
            }
            if (msgType == "reply") {
                Comment = msgType + "!" + Comment + "!" + CommentID + "!" + ReplyToCommentID + "!" + FileLink;
            }
            else {
                Comment = msgType + "!" + Comment + "!" + FileLink + "!" + CommentID;
            }
            const messageToSend = Comment.replace(/\r?\n|\r/g, '');
            //const trimmed = messageToSend.replace(/(\s)/g, '');
            sendMessage(messageToSend);
        }
        $(document).on("click", ".SelectCommentGif[from='Live']", function () {
            var GifLink = $(this).attr("Link");
            var VideoType = urlParam("Signal");
            var FeedID = UrlFeedID;
            var Comment = $("#MessageText").val();
            if (VideoType.indexOf("LCV") != -1 || VideoType.indexOf("LCA") != -1 || VideoType.indexOf("LiveStreaming") != -1) {
                Comment = $("#LiveCommentText").val();
            }


            var fileData = "";

            var CommentID = InsertComment(FeedID, Comment, "0", "0");
            //crm_insert_feed_comment_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, CommentID, FeedObjectTypeID, FeedObjectAccessTypeID, CloudApplicationID);
            crm_insert_feed_comment_objects(FeedID, GifLink, "", "0.0", "2", "0.0", CommentID, "5", "2", "10", "Comment");

            Comment = "GIF!" + Comment + "!" + GifLink + "!" + CommentID;


            const messageToSend = Comment.replace(/\r?\n|\r/g, '');
            //const trimmed = messageToSend.replace(/(\s)/g, '');
            sendMessage(messageToSend);
            $("#searchgify").modal("close");
            $("#gifstore").modal("close");
        });
        function crm_insert_feed_comment_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, CommentID, FeedObjectTypeID, FeedObjectAccessTypeID, CloudApplicationID, type) {
            $.ajax({
                type: "GET",
                url: "/workplace/crm_insert_feed_object",
                data: {
                    WebsiteID: "9", FeedID: FeedID, FeedObjectFilePath: FeedObjectFilePath, FeedChannelID: FeedChannelID,
                    FileSize: FileSize, ObjectSourceID: ObjectSourceID, PlayDuration: PlayDuration,
                    CommentID: CommentID, FeedObjectTypeID: FeedObjectTypeID,
                    FeedObjectAccessTypeID: FeedObjectAccessTypeID, CloudApplicationID: CloudApplicationID
                },
                async: false,
                success: function (response) {

                },
                error: function (response) {

                }
            });
        }
        $(document).on("click", ".RemoveReplyToHtml", function () {
            var CommentID = $(this).attr("CommentID");
            $("#ReplyToHTML_" + CommentID).html("");
            //$(".SendMessageToLive").attr("CommentID", "0");
        });



        $(document).on("click", ".ReplyOnComment", function () {
            var CommentID = $(this).attr("CommentID");
            var valid = $("[ReplyPopUps]").find("#Commentonreply_" + CommentID).length > 0;
            if (!valid) {
                GetLiveDynamicPopUps(UrlFeedID, CommentID, "0", "0");
            }
            $("#Commentonreply_" + CommentID).modal("open");
            var userpic = $(this).attr("userpic");
            var userName = $(this).attr("userName");
            $(".ReplyToPersonImg_" + CommentID).attr("src", userpic);
            $(".ReplyToPerson_" + CommentID).html(userName);
            $("#ReplyToHTML_" + CommentID).html('<div class="d-flex padding5px10px bg_tran_black">' +
                                                        '<span>' +
                                                            'Reply to ' + userName + '...' +
                                                        '</span>' +
                                                        '<a href="#!" class="box20px mt2 ml5px mw20px  point-flex circle waves-effect f15px white-text material-icons waves-light hoverable RemoveReplyToHtml" CommentID="' + CommentID + '">close</a>' +
                                                    '</div>');

            GetLiveComments(UrlFeedID, CommentID, "0", "0", "0");
            $("#Commentonreply_" + CommentID).find("[flybox_flipimg]").attr("flybox_flipimg", $scope.MyDetails.Profile_Pic);


        });
        $(document).on("click", ".like_live_comments", function () {
            var FeedLikeTypeID = $(this).parent().attr("liketypeid");
            var CommentID = $(this).parent().attr("CommentID");
            var FeedID = UrlFeedID;
            var icon = $(this).parent().attr("icon");
            var icontext = $(this).parent().attr("reaction_name");
            crm_Insert_Feed_Likes_Live(FeedID, CommentID, FeedLikeTypeID, icon, icontext);
        });
        $(document).on("click", ".like_live_post", function () {
            var LikeTypeID = $(this).attr("LikeTypeID");
            var LikeIcon = $(this).attr("LikeIcon");
            var LikeDescription = $(this).attr("LikeDescription");
            crm_Insert_Feed_Likes_Live(UrlFeedID, "0", LikeTypeID, LikeIcon, LikeDescription);
        });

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
            connected: function () {
                console.log("connected from video call js");

            },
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
                if (globalChannel == s.channel) {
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
                        else {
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

                        if (acceptcount == 0 && MyRole != "Admin") {
                            return false;
                        }

                        $("#videocallring").modal("close");
                        $("#DesktopVideoCall").modal("open");
                $("#grapevine_videocall").removeClass("hide");
                
                $("#grapevine_videocall_reciver").addClass("hide");
                isAccepted = true;

                pubnub.subscribe({ channels: [globalChannel], withpresence: true });
                $(".AudioOff").attr("fromUUid", CallerFeedChannelID);
                $(".VideoOff").attr("fromUUid", CallerFeedChannelID);
                $(".SpeakerOff").attr("fromUUid", CallerFeedChannelID);

                if (message[1] == "ACA") {
                    $("a[href='#addmediacamra'").removeClass("point-flex");
                    $("a[href='#addmediacamra'").addClass("d-none");
                    //$(".VideoOff").removeClass("point-flex");
                    $(".VideoOff").parent().addClass("hide");
                }
                else
                {
                    $("a[href='#addmediacamra'").addClass("point-flex");
                    $("a[href='#addmediacamra'").removeClass("d-none");
                    //$(".VideoOff").addClass("point-flex");
                    $(".VideoOff").parent().removeClass("hide");
                }
               

                
                $(".AudioOff").parent().removeClass("hide");
              
                
                $(".SpeakerOff").parent().removeClass("hide");
                $("#MinimizeScreen").addClass("point-flex");
                $("#MinimizeScreen").removeClass("d-none");
                $(".ShareFeed").addClass("point-flex");
                $(".ShareFeed").removeClass("d-none");
                $(".forwardto").addClass("point-flex");
                $(".forwardto").removeClass("d-none");
                $("#start-recording").addClass("point-flex");
                $("#start-recording").removeClass("d-none");
                if (!isMobile.any()) {
                    var myAudio = $(".audio_self_player")[0];
                    myAudio.pause();
                    myAudio.currentTime = 0;
                }
                else {
                    window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
                }
               

                    }

                    if (message[1] == "AC" && message[2] == pubnub.getUUID()) {
                        $("#grapevine_videocall").removeClass("hide");
                        $("#grapevine_videocall_reciver").addClass("hide");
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
                            //Insert_Feed_Post(CallerFeedChannelID, FormatText, "1", "2", "4", $("#customer_applicant").val(), UrlFeedID);
                        }
                        else if (MyRole == "Publisher" || MyRole == "Subscriber") {
                            if (!$("#grapevine_videocall_reciver").hasClass("hide")) {
                                $("#live_call_ended").modal("open");
                                $("#CalltypeHtml").html("Video call ended.");
                                if (!isMobile.any()) {
                                    var myAudio = $(".audio_self_player")[0];
                                    myAudio.pause();
                                    myAudio.currentTime = 0;
                                }
                                else {
                                    window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
                                }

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
                    }).then((response) => {
                        
                    });
                }
            },
            presence: (status, response) => {
                if (status.error) {
                    console.error(status.error);
                } else if (status.channel === globalChannel) {
                    if (status.action === "join") {
                        if (urlParam("Signal").indexOf("LCV") != -1 || urlParam("Signal").indexOf("LCA") != -1 || urlParam("Signal").indexOf("LiveStreaming") != -1) {
                            clearTimeout(joinedpeopleinterval);

                            if (status.uuid != pubnub.getUUID()) {
                                //SubscriberObjects.push(status.uuid);
                                var UserDetail = GetUserName(status.uuid);

                                $("#JoinedPersons").append("<div class='bold_ex white-text f15px shadow_text_black'>" + UserDetail.full_name + " Joined</div>");
                                $("#JoinedDetail").append('<a href="#!" FeedChannelID="' + status.uuid + '" class="waves-effect hoverable fc_inherit  w40px mw40px mlr10px   d-inline tooltipped live_participant"' +
                                    ' data-position="right" data-tooltip="<div class=&quot;&quot; style=&quot;width:100px&quot;>' +
                                    '<img src=&quot;' + UserDetail.Profile_Pic + '&quot; class=&quot;coversize&quot; height=&quot;100&quot; width=&quot;100&quot;>' +
                                    '<div class=&quot;bold4&quot;>' + UserDetail.full_name + '</div></div>">' +
                                          '  <img src="' + UserDetail.Profile_Pic + '" class="vam box40px mb2px brds5px coversize">' +
                                         '   <div class="f13px bold4 text_ellipse1lines">' + UserDetail.full_name + '</div>' +
                                        '</a>');
                                $("#Participants").append('<div class="d-flex alignv fc_inherit padding5px10px hoverable relative live_participant" FeedChannelID="' + status.uuid + '">' +
                                                '<a href="#!" class="wh100 absolute-im topleft0px   waves-effect waves-light"></a>' +
                                                '<div class="pickerbox  brds5px   mr10px">' +
                                                    '<img src="' + UserDetail.Profile_Pic + '" class="box30px waves-effect brds5px    materialboxed">' +
                                                '</div>' +
                                                '<div class="fg1">' +
                                                    '<div class="d-flex alignv">' +
                                                        '<div class="fg1 text_ellipse1lines">' + UserDetail.full_name + '</div>' +
                                                        '<div class="ml5px">' +
                                                            '<div class="d-flex alignv just_fend f10px center-align">' +
                                                                '<span class="material-icons green-text fz_inherit mw30px">circle</span>' +
                                                                '<span class="grey-text  text-lighten-2  fz_inherit mw30px">1h</span>' +
                                                            '</div>' +
                                                            '<div class="d-flex alignv">' +
                                                                '<div class="circle cr_toggle box30px mw30px hoverable  bg_tran_black_light cr_input mw25px fc_inherit waves-effect waves-light point-flex" checked="checked">' +
                                                                    '<input type="checkbox" class="cr_input cursor-pointer" checked="checked">' +
                                                                    '<div class="cr_default"><i class="material-icons-outlined vam fz_inherit vam">mic_none</i></div>' +
                                                                    '<div class="cr_active"><i class="material-icons-outlined vam fz_inherit vam">mic_off</i></div>' +
                                                                '</div>' +
                                                                '<div class="circle cr_toggle box30px mw30px hoverable  bg_tran_black_light cr_input mw25px fc_inherit     waves-effect waves-light point-flex" checked="checked">' +
                                                                    '<input type="checkbox" class="cr_input cursor-pointer" checked="checked">' +
                                                                    '<div class="cr_default"><i class="material-icons-outlined vam fz_inherit vam">videocam</i></div>' +
                                                                    '<div class="cr_active"><i class="material-icons-outlined vam fz_inherit vam">videocam_off</i></div>' +
                                                                '</div>' +
                                                            '</div>' +
                                                       ' </div>' +
                                                    '</div>' +
                                                '</div>' +

                                            '</div>');
                                $("#Subscribers").append('<div class="d-flex alignv fc_inherit padding5px10px hoverable relative live_participant" FeedChannelID="' + status.uuid + '">' +
                                                '<a href="#!" class="wh100 absolute-im topleft0px   waves-effect waves-light"></a>' +
                                                '<div class="pickerbox  brds5px   mr10px">' +
                                                    '<img src="' + UserDetail.Profile_Pic + '" class="box30px waves-effect brds5px    materialboxed">' +
                                                '</div>' +
                                                '<div class="fg1">' +
                                                    '<div class="d-flex alignv">' +
                                                        '<div class="fg1 text_ellipse1lines">' + UserDetail.full_name + '</div>' +
                                                        '<div class="ml5px">' +
                                                            '<div class="d-flex alignv just_fend f10px center-align">' +
                                                                '<span class="material-icons green-text fz_inherit mw30px">circle</span>' +
                                                                '<span class="grey-text  text-lighten-2  fz_inherit mw30px">1h</span>' +
                                                            '</div>' +

                                                       ' </div>' +
                                                    '</div>' +
                                                '</div>' +

                                            '</div>');

                                if (status.occupancy != undefined) {
                                    var LiveHtml = "Live";
                                    if (urlParam("Signal").indexOf("LiveStreaming") != -1) {
                                        LiveHtml = "Streaming Live";
                                    }
                                    else if (urlParam("Signal").indexOf("LCV") != -1) {
                                        LiveHtml = "Live Video";
                                    }
                                    else if (urlParam("Signal").indexOf("LCA") != -1) {
                                        LiveHtml = "Live Audio";
                                    }
                                    //$(".LiveNotificationCount").html("<i class='fa fa-circle'></i> " + LiveHtml + " (" + (parseInt(status.occupancy) - 1) + " joined)");
                                    $(".LiveNotificationCount").html((parseInt(status.occupancy) - 1) + " Participants in meeting");
                                }
                                $("#addjoin").modal("open");
                                StartJoinedInterval();
                            }
                        }


                        // addToOnlineUserList(status, response);
                    } else if (status.action === "state-change") {
                        //addToOnlineUserList(status, response);
                    } else if (status.action === "leave") {
                        if (urlParam("Signal").indexOf("LCV") != -1 || urlParam("Signal").indexOf("LCA") != -1 || urlParam("Signal").indexOf("LiveStreaming") != -1) {
                            clearTimeout(joinedpeopleinterval);
                            var UserDetail = GetUserName(status.uuid);
                            $("#JoinedPersons").append("<div class='bold_ex white-text f15px shadow_text_black'>" + UserDetail.full_name + " Left</div>");
                            $("#JoinedDetail").find("a[FeedChannelID='" + status.uuid + "']").remove();
                            $("#Participants").find(".live_participant[FeedChannelID='" + status.uuid + "']").remove();
                            $("#Subscribers").find(".live_participant[FeedChannelID='" + status.uuid + "']").remove();
                            if (status.occupancy != undefined) {
                                var LiveHtml = "Live";
                                if (urlParam("Signal").indexOf("LiveStreaming") != -1) {
                                    LiveHtml = "Streaming Live";
                                }
                                else if (urlParam("Signal").indexOf("LCV") != -1) {
                                    LiveHtml = "Live Video";
                                }
                                else if (urlParam("Signal").indexOf("LCA") != -1) {
                                    LiveHtml = "Live Audio";
                                }
                                $(".LiveNotificationCount").html((parseInt(status.occupancy) - 1) + " Participants in meeting");
                                //$(".LiveNotificationCount").html("<i class='fa fa-circle'></i> " + LiveHtml + " (" + (parseInt(status.occupancy) - 1) + " joined)");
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

        
        function crm_insert_feed_call_Messages(ProtocolID, FeedChannelID, Direction) {
            var FeedID = "0";
            $.ajax({
                type: "GET",
                url: "/workplace/crm_insert_feed_call_Messages",
                data: { ProtocolID: ProtocolID, FeedChannelID: FeedChannelID, Direction: Direction, CallFeedID: UrlFeedID },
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
            if (!isMobile.any()) {
                var myAudio = $(".audio_self_player")[0];
                myAudio.pause();
                myAudio.currentTime = 0;
            }
            else {
                window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
            }
            if (urlParam("PageFrom") == "Android") {
                window.location.href = "/Grapevine/Index.html";
            }
        });
        $(document).on("click", ".DisconnectUser", function () {
            var UserFeedChannelID = $(this).attr("FeedChannelID");
            var signal = "";
            var ProtocolID = "";
            if (urlParam("Signal").indexOf("!101.VCS") != -1 || urlParam("Signal").indexOf("!201.ACS") != -1) {
                var DiallerFeedChannelID = "";
                var ReceiverFeedChannelID = "";
                if (MyRole == "Admin") {
                    DiallerFeedChannelID = pubnub.getUUID();
                    ReceiverFeedChannelID = UserFeedChannelID;
                }
                else {
                    DiallerFeedChannelID = UserFeedChannelID;
                    ReceiverFeedChannelID = pubnub.getUUID();
                }

                if (urlParam("Signal").indexOf("!101.VCS") != -1) {
                    signal = "#104.VCR." + UserFeedChannelID;
                    ProtocolID = "103";                    
                }
                else {
                    ProtocolID = "203";
                    signal = "#204.ACR." + UserFeedChannelID;
                }

                crm_insert_feed_call_Messages(ProtocolID, DiallerFeedChannelID, "O");
                crm_insert_feed_call_Messages(ProtocolID, ReceiverFeedChannelID, "I");
            }
            pubnub.signal({
                channels: [globalChannel, "grapevine-channel"],
                message: signal
            });

            $("#AddNewUser").modal("close");
            if (!isMobile.any()) {
                var myAudio = $(".audio_self_player")[0];
                myAudio.pause();
                myAudio.currentTime = 0;
            }
            else {
                window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
            }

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
            else {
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
            //pubnub.hereNow({
            //    channels: [globalChannel],
            //    includeUUIDs: true,
            //    includeState: true
            //},
            //    (status, response) => {
            pubnub.hereNow({
                channels: [globalChannel],
                includeUUIDs: true,
                includeState: true
            }).then((response) => {
                if (response) {
                    var result = response.channels[globalChannel];
                    $.each(result.occupants, function (i) {
                        var uuid = result.occupants[i].uuid;
                        var Role = result.occupants[i].state.Role;
                        var UserDetail = GetUserName(uuid);
                        if (uuid != pubnub.getUUID()) {
                            if (urlParam("Signal").indexOf("MEET") != -1 || urlParam("Signal").indexOf("LCV") != -1 || urlParam("Signal").indexOf("LCA") != -1 || urlParam("Signal").indexOf("LAM") != -1) {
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
                }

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
        var isConnectCount = 0;
        setTimeout(function run() {
            if (pubnub.isConnected) {
                pubnub.subscribe({
                    channels: [globalChannel, 'grapevine-channel'],
                    withPresence: true
                });
                pubnub.setState({
                    state: {
                        state: "Busy",
                        Role: MyRole,
                        isConnected: false,
                    },
                    channels: [globalChannel],

                });
            }
            else {
                isConnectCount = isConnectCount + 1;
                if (isConnectCount == 100) {
                    isConnectCount = 0;
                    pubnub.connect(obj);
                }
                setTimeout(run, 100);

            }
        })
       
        let shouldFaceUser = true;


        const closeVideoEventHandler = (event) => {
            acceptcount = 0;
            clearTimeout(noVideoTimeout);
            // disconnects the current phone call
            var signal = urlParam("Signal");
            pubnub.setState({
                state: {

                    Role: MyRole,
                    isConnected: false,
                },
                channels: [globalChannel],

            });
            if (isMobile.any()) {
                if (signal.indexOf("ACS") != -1) {
                    window.location.href = "intent://StartWakeLock&do=false#Intent;scheme=http;";
                }
                window.location.href = "intent://OpenFullScreenMode&do=false#Intent;scheme=http;";
            }
            peerStream = null;
            if (urlParam("Signal").indexOf("LCV") != -1 || urlParam("Signal").indexOf("LCA") != -1
                || urlParam("Signal").indexOf("MEET") != -1 || urlParam("Signal").indexOf("LAM") != -1) {
                var FeedID = urlParam("FeedID");
                var FeedText = "";
                if (MyRole == "Admin") {
                    //$(".pageloader").addClass("showloader");
                    // StopeRecording();
                    $.each(ConnectedUsers[0].StreamerDetails, function (i) {
                        var obj = ConnectedUsers[0].StreamerDetails[i];

                        webRtcPhone.disconnect(obj.StreamerUUID, pubnub);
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
                    if (urlParam("Signal").indexOf("MEET") == -1 || urlParam("Signal").indexOf("LAM") != -1) {
                        crm_update_feed(UrlFeedID, "1", "1", FeedText, StartDate, EndDate, Joined, "");
                    }
                    
                    //pubnub.signal({
                    //    channel: 'grapevine-channel',
                    //    message: '#800.DISC.' + urlParam("MyFeedChannelID")
                    //});
                }
                else {
                    $.each(ConnectedUsers[0].StreamerDetails, function (i) {
                        var obj = ConnectedUsers[0].StreamerDetails[i];

                        webRtcPhone.disconnect(obj.StreamerUUID, pubnub);
                    });
                    //pubnub.unsubscribe({ channels: [globalChannel] });
                    //pubnub.signal({
                    //    channel: 'grapevine-channel',
                    //    message: '#800.DISC.' + urlParam("MyFeedChannelID")
                    //});
                }
                if (MyVideoStream.getVideoTracks().length > 0) {
                    MyVideoStream.getVideoTracks()[0].enabled = false;
                }
                if (MyVideoStream.getAudioTracks().length > 0) {
                    MyVideoStream.getAudioTracks()[0].enabled = false;
                }

                window.location.href = "/Grapevine/Index.html";
            }
            else if (urlParam("Signal").indexOf("MEET") != -1 || urlParam("Signal").indexOf("LAM") != -1) {

            }
            else {
                if (isMobile.any()) {
                    window.location.href = "intent://SpeakerOff#Intent;scheme=http;";
                }
                var UserFeedChannelID = urlParam("UserFeedChannelID").split(",");
                $.each(UserFeedChannelID, function (i) {
                    DisconnectUser(UserFeedChannelID[i]);
                })
                if (!$("#grapevine_videocall").hasClass("hide")) {
                    var signal = "";

                    var DiallerFeedChannelID = "";
                    var ReceiverFeedChannelID = "";
                    if (MyRole == "Admin") {
                        DiallerFeedChannelID = pubnub.UUID;
                        ReceiverFeedChannelID = urlParam("UserFeedChannelID");
                    }
                    else {
                        DiallerFeedChannelID = urlParam("UserFeedChannelID");
                        ReceiverFeedChannelID = pubnub.UUID
                    }
                    var TimeDuration = $(".timer_count").html();
                    pubnub.unsubscribe({ channels: [globalChannel] });
                    if (urlParam("MyRole") == "Admin") {
                        ReceiverFeedChannelID = ReceiverFeedChannelID.split(",");
                        $.each(ReceiverFeedChannelID, function (i) {
                            var channelid = ReceiverFeedChannelID[i];
                            Insert_Feed_Post(channelid, "Video Call ends -" + TimeDuration + "-", "1", "2", "4", $scope.LogUserDetail.ContactID, UrlFeedID);
                        })

                    }

                    clearInterval(timeinterval);
                    $("#fromUuid").val("");
                    clearTimeout(noVideoTimeout);
                    if (!isMobile.any()) {
                        var myAudio = $(".audio_self_player")[0];
                        myAudio.pause();
                        myAudio.currentTime = 0;
                    }
                    else {
                        window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
                    }

                    pubnub.unsubscribe({ channels: [globalChannel] });

                    if (signal) {


                        pubnub.signal({
                            channel: globalChannel,
                            message: signal
                        });
                    }
                    pubnub.hereNow({
                        channels: [globalChannel],
                        includeUUIDs: true,
                        includeState: true
                    }).then((response) => {
                        if (response) {

                            var CallToAlluser = response.channels[globalChannel].occupants;
                            if (CallToAlluser.length <= 2)
                                $.each(CallToAlluser, function (i) {
                                    if (CallToAlluser[i].uuid != pubnub.UUID) {
                                        pubnub.signal({
                                            channel: 'grapevine-channel',
                                            message: '#800.DISC.' + CallToAlluser[i].uuid
                                        });
                                    }
                                });


                        }
                    });
                    pubnub.signal({
                        channel: 'grapevine-channel',
                        message: '#800.DISC.' + urlParam("MyFeedChannelID")
                    });
                    $.each(ConnectedUsers[0].StreamerDetails, function (i) {
                        var obj = ConnectedUsers[0].StreamerDetails[i];

                        webRtcPhone.disconnect(obj.StreamerUUID, pubnub);
                        if (MyVideoStream.getVideoTracks().length > 0) {
                            MyVideoStream.getVideoTracks()[0].enabled = false;
                        }
                        if (MyVideoStream.getAudioTracks().length > 0) {
                            MyVideoStream.getAudioTracks()[0].enabled = false;
                        }
                    });
                    if (!isMobile.any()) {
                        var myAudio = $(".audio_self_player")[0];
                        myAudio.pause();
                        myAudio.currentTime = 0;
                    }
                    else {
                        window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
                    }
                    if (urlParam("PageFrom") == "Android" || urlParam("MyRole") == "Admin") {
                        window.location.href = "/Grapevine/Index.html";
                    }
                }
                else {
                    $.each(ConnectedUsers[0].StreamerDetails, function (i) {
                        var obj = ConnectedUsers[0].StreamerDetails[i];
                        webRtcPhone.disconnect(obj.StreamerUUID, pubnub);
                        if (MyVideoStream.getVideoTracks().length > 0) {
                            MyVideoStream.getVideoTracks()[0].enabled = false;
                        }
                        if (MyVideoStream.getAudioTracks().length > 0) {
                            MyVideoStream.getAudioTracks()[0].enabled = false;
                        }
                        //pubnub.unsubscribe({ channels: [globalChannel] });
                        //pubnub.signal({
                        //    channel: 'grapevine-channel',
                        //    message: '#800.DISC.' + urlParam("MyFeedChannelID")
                        //});

                        if (urlParam("PageFrom") == "Android" || urlParam("MyRole") == "Admin") {
                            window.location.href = "/Grapevine/Index.html";
                        }
                    });
                }
            }

            if (urlParam("PageFrom") == "Android" || urlParam("MyRole") == "Admin") {
                window.location.href = "/Grapevine/Index.html";
            }
            $("#fromUuid").val("");
        }


        closeVideoButton.addEventListener('click', closeVideoEventHandler);
        //closeMeetingVideoButton.addEventListener('click', closeVideoEventHandler);
        //closeAudioButton.addEventListener('click', closeVideoEventHandler);
        closeVideoButton1.addEventListener('click', closeVideoEventHandler);
        disConnect.addEventListener('click', closeVideoEventHandler);

        var bindvideos = 0;
        const initWebRtcApp = () => {
            // WebRTC phone object event for when the remote peer's video becomes available.

            const onPeerStream = (webRTCTrackEvent) => {
                $("#live_call_ended").modal("close");
                if (acceptcount == 0 && MyRole != "Admin" && (urlParam("Signal").indexOf("VCS") != -1 || urlParam("Signal").indexOf("VCS") != -1)) {
                    return false;
                }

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
                                //if (window.stream) {
                                //    window.stream.getTracks().forEach(track => {
                                //        track.stop();
                                //    });
                                //}
                                ConnectedUsers[0].Stream[index] = stream;
                            }
                        }
                        if ((urlParam("Signal").indexOf("MEET") != -1 || urlParam("Signal").indexOf("LAM") != -1) && i == 0) {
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
            //    pubnub.hereNow({
            //        channels: [globalChannel],
            //        includeUUIDs: true,
            //        includeState: true
            //    },
                //(status, response) => {
                pubnub.hereNow({
                    channels: [globalChannel],
                    includeUUIDs: true,
                    includeState: true
                }).then((response) => {
                    if (response) {
                        var totalOccupancy = response.channels[globalChannel].totalOccupancy;
                        clearTimeout(joinedpeopleinterval);
                        if (totalOccupancy != undefined) {
                            $(".LiveNotificationCount").html("<i class='fa fa-circle'></i> Live (" + (parseInt(totalOccupancy) - 1) + " joined)");
                        }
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
                        $("#grapevine_videocall").removeClass("hide");
                        $("#grapevine_videocall_reciver").addClass("hide");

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
                    else if (Signal.indexOf("MEET") != -1 || Signal.indexOf("LAM") != -1) {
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
                        $("#grapevine_videocall").removeClass("hide");
                        $("#grapevine_videocall_reciver").addClass("hide");
                        

                        //$("#AllRemoteVideo").prev().addClass("d-none");
                        //$("#AllRemoteVideo").removeClass("d-none");

                        $("#Slidervideos").prev().addClass("d-none");
                        $("#Slidervideos").removeClass("d-none");
                        $("#myVideoRinger").prev().addClass("d-none");
                        $("#myVideoRinger").removeClass("d-none");
                    }
                    else if (Signal.indexOf("LCV") != -1) {
                        $("#grapevine_videocall").removeClass("hide");
                        $("#grapevine_videocall_reciver").addClass("hide");


                        //$("#AllRemoteVideo").prev().addClass("d-none");
                        //$("#AllRemoteVideo").removeClass("d-none");

                        $("#Slidervideos").prev().addClass("d-none");
                        $("#Slidervideos").removeClass("d-none");
                        $("#myVideoRinger").prev().addClass("d-none");
                        $("#myVideoRinger").addClass("d-none");
                    }
                    else if (Signal.indexOf("LCA") != -1) {
                        $("#grapevine_videocall").removeClass("hide");
                        $("#grapevine_videocall_reciver").addClass("hide");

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
                    $("#DesktopVideoCall").modal("open");
                    $("#videocallring").modal("close");
                    $("#grapevine_videocall").removeClass("hide");
                    $("#grapevine_videocall_reciver").addClass("close");

                    $("#fromUuid").val("");
                    var TimeDuration = $(".timer").html();
                    pubnub.unsubscribe({ channels: [globalChannel] });
                    if (urlParam("MyRole") == "Admin") {
                        Insert_Feed_Post(CallerFeedChannelID, "Video Call(" + TimeDuration + ")", "1", "2", "4", $scope.LogUserDetail.ContactID, UrlFeedID);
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
        $("#grapevine_videocall").addClass("hide");
        $("#grapevine_videocall_reciver").removeClass("hide");
        $('.timer').html("Incoming Video Call");

        //$("#AllRemoteVideo").prev().removeClass("d-none");
        //$("#AllRemoteVideo").prev().attr("src", name.Profile_Pic);
        //$("#AllRemoteVideo").addClass("d-none");
    $("#Slidervideos").prev().attr("src", name.Profile_Pic);        
    $("#Slidervideos").addClass("d-none");
        $("#Slidervideos").prev().removeClass("d-none");
        
        $("#CallerImage").attr("src", name.Profile_Pic);
     
        $(myVideoRinger).parent().parent().removeClass("hide");

        $("#myVideoRingerimg").addClass("hide");
        $("#myVideoRinger").removeClass("hide");

       
        if (urlParam("Signal").indexOf("!201.ACS") != -1) {
            $('.timer').html("Incoming Audio Call");
            $("#accept-call").html("<i class='material-icons'>call</i>");
            $(myVideoRinger).parent().parent().removeClass("hide");

            $("#myVideoRingerimg").removeClass("hide");
            $("#myVideoRinger").addClass("hide");
        }

        }

        rejectCallButton.onclick = function () {
            $("#grapevine_videocall").addClass("hide");;
            $("#videocallring").modal("close");
            var FeedChannelID = urlParam("UserFeedChannelID");
            //$("#grapevine_videocall").modal("close");
            var DiallerFeedChannelID = "";
            var ReceiverFeedChannelID = "";
            if (MyRole == "Admin") {
                DiallerFeedChannelID = pubnub.UUID;
                ReceiverFeedChannelID = FeedChannelID;
            }
            else {
                DiallerFeedChannelID = FeedChannelID;
                ReceiverFeedChannelID = pubnub.UUID
            }
            var ProtocolID = "";

            if (urlParam("Signal").indexOf("!101.VCS") != -1) {
                signal = "#103.VCR." + FeedChannelID;
                ProtocolID = "103";
            }
            else {
                signal = "#203.ACR." + FeedChannelID;
                ProtocolID = "203";
                
            }
            crm_insert_feed_call_Messages(ProtocolID, DiallerFeedChannelID, "O");
            crm_insert_feed_call_Messages(ProtocolID, ReceiverFeedChannelID, "I");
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
            $("#grapevine_videocall").addClass("hide");
            $("#videocallring").modal("close");
            $("#DesktopVideoCall").modal("open");
            if ($("#user_name").val() != name.full_name) {
                M.toast({ html: "Call Rejected" }, 1000);
            }
            var FeedChannelID = urlParam("UserFeedChannelID");

            var DiallerFeedChannelID = "";
            var ReceiverFeedChannelID = "";
            var ProtocolID = "";
            if (MyRole == "Admin") {
                DiallerFeedChannelID = pubnub.UUID;
                ReceiverFeedChannelID = urlParam("UserFeedChannelID");
            }
            else {
                DiallerFeedChannelID = urlParam("UserFeedChannelID");
                ReceiverFeedChannelID = pubnub.UUID
            }

            if (urlParam("Signal").indexOf("!101.VCS") != -1) {
                signal = "#103.VCR." + DiallerFeedChannelID;
                ProtocolID = "103";
            }
            else {
                signal = "#203.ACR." + DiallerFeedChannelID;
                ProtocolID = "203";
            }
            crm_insert_feed_call_Messages(ProtocolID, DiallerFeedChannelID, "O");
            crm_insert_feed_call_Messages(ProtocolID, ReceiverFeedChannelID, "I");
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
                $("#grapevine_videocall_reciver").addClass("hide");
                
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
                var width = 640;
                var height = 360;
                if (urlParam("Signal").indexOf("!101.VCS") != -1) {
                    $(myVideoRinger).removeClass("d-none");
                    $(myVideoRinger).prev().addClass("d-none");
                    video = {
                        //width: {
                        //    ideal: width
                        //},
                        //height: {
                        //    ideal: height
                        //},
                        frameRate: { max: 20 },

                        aspectRatio: {
                            exact: width / height,
                        },
                    }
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
                                   var con = 0;
                                   if (urlParam("Signal").indexOf("!101.VCS") != -1) {
                                       setTimeout(function run() {
                                           if (pubnub.isConnected) {

                                               pubnub.signal({
                                                   channel: globalChannel,
                                                   message: "#102.VCA." + pubnub.getUUID()
                                               });
                                               speakermode = "VCS";
                                               pubnub.signal({
                                                   channel: "grapevine-channel",
                                                   message: "#100." + UrlFeedID + "." + pubnub.getUUID() + "." + 1,

                                               });
                                               //crm_insert_feed_call_Messages("102", FeedChannelID, pubnub.getUUID());
                                           }
                                           else {
                                               con = 1;
                                               if (con == 1) {
                                                   pubnub.connect(obj);
                                               }
                                               setTimeout(run, 100);
                                           }
                                       }, 100)
                                      
                                   }
                                   else if (urlParam("Signal").indexOf("!201.ACS") != -1) {
                                       speakermode = "ACS";
                                       setTimeout(function run() {
                                           if (pubnub.isConnected) {
                                               pubnub.signal({
                                                   channel: "grapevine-channel",
                                                   message: "#200." + UrlFeedID + "." + pubnub.getUUID() + "." + 1,

                                               });
                                               //crm_insert_feed_call_Messages("202", FeedChannelID, pubnub.getUUID());
                                               pubnub.signal({
                                                   channel: globalChannel,
                                                   message: "#202.ACA." + pubnub.getUUID()
                                               });
                                           }
                                           else {
                                               setTimeout(run, 100);
                                           }
                                       }, 100)
                                   }


                                   if (MyRole == "") {
                                       MyRole = "Publisher";
                                   }

                                   setTimeout(function run() {
                                       if (pubnub.isConnected) {
                                           
                                           pubnub.setState({
                                               state: {
                                                   state: "Busy",
                                                   Role: MyRole,
                                                   isConnected: true,
                                               },
                                               channels: [globalChannel],

                                           });
                                       }
                                       else {
                                           setTimeout(run, 100)
                                       }
                                   }, 100)
                                   if (!isMobile.any()) {
                                       var myAudio = $(".audio_self_player")[0];
                                       myAudio.pause();
                                       myAudio.currentTime = 0;
                                   }
                                   else {
                                       window.location.href = "intent://StopMediaRingTone~" + speakermode + "#Intent;scheme=http;";
                                   }
                                   

                               }
                               else {
                                   setTimeout(run, 100);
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
        accept_call.addEventListener('click', slideupcallback);
        $(document).on("touchstart", ".handler_area", function () {
            hander_leftposvalue = $(this).position().left
            hander_areawidthvalue = $(this).width() / 2;
            hander_slideuphanderwidth = $(this).find(".slideup_handler").width() / 2;

            hander_leftposvalue = hander_leftposvalue + hander_areawidthvalue - hander_slideuphanderwidth


        });
        //$(document).on("change", "#accept-call", function () {
        //    slideupcallback();

        //})
        //$(document).on("touchmove", ".handler_area", function () {

        //    var handler_area_toppos = $(this).position().top

        //    var handler_area_bottompos = handler_area_toppos + $(this).outerHeight();
        //    var handler_area_maxvalue = handler_area_bottompos - 100
        //    var movehorz = event.touches[0].clientX;
        //    var movevert = event.touches[0].clientY;



        //    if (handler_area_toppos > movevert && handler_area_maxvalue < movevert) {
        //        $(this).find(".slideup_handler").addClass("orange")

        //        $(this).find(".slideup_handler").addClass("pauseanimation")
        //        $(this).find(".slideup_handler").css({ "position": "fixed", "top": movevert, "left": hander_leftposvalue })
        //    }
        //    if (handler_area_maxvalue > movevert) {

        //        $(this).find(".slideup_handler").css({ "position": "", "top": "", "left": "" })
        //        $(this).find(".slideup_handler").removeClass("pauseanimation orange");

        //        slideupcallback();

        //    }

        //})
        //$(document).on("touchend", ".handler_area", function () {
        //    $(this).find(".slideup_handler").removeClass("orange");


        //})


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

            if (myVideoRinger.paused) {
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
                    $.each(ConnectedUsers[0].StreamerDetails, function (i) {
                        var obj = ConnectedUsers[0].StreamerDetails[i];                       

                        pubnub.signal({
                            channel: globalChannel,
                            message: "#911.AC." + obj.StreamerUUID
                        });

                        webRtcPhone.callUser(obj.StreamerUUID, {
                            myStream: MyVideoStream
                        });
                    });
                    $("#grapevine_videocall").removeClass("hide");
                    $("#grapevine_videocall_reciver").addClass("hide");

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
        //start_recording.onclick = function () {
        //    //var RoleID = "0";
        //    //if (MyRole == "Publisher") {
        //    //    RoleID = "1";
        //    //}
        //    //else {
        //    //    RoleID = "2";
        //    //}
        //    //var message = "#501." + UrlFeedID + "." + urlParam("MyFeedChannelID") + "." + RoleID + ".1.1";

        //    //pubnub.signal({
        //    //    channel: "grapevine-channel",
        //    //    message: message,
        //    //});
        //    var myFeedChannelID = urlParam("MyFeedChannelID");
        //    DisconnectUser(myFeedChannelID);
        //    //var recordtype = $(this).attr("recordtype");
        //    //var stream = "";
        //    //if (recordtype == "Start") {
        //    //    $("#recording_notification").modal("open");
        //    //    $(this).attr("recordtype", "Stop");
        //    //    StartRecording();
        //    //}
        //    //else {
        //    //    $("#recording_notification").modal("close");
        //    //    $(this).attr("recordtype", "Start");
        //    //    StopeRecording();
        //    //}
        //}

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
            else {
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

        var isConnected = false;
var w;
function createconnection(ObjectID,Stream) {

    url = "wss://cdn.grapevine.work/BatchFileApplication/webSocketServer.ashx?chatName=" + ObjectID;
    w = new WebSocket(url);
    w.binaryType = "blob";
    w.onopen = function () {
        //log("open web socket");
        //w.send("thank you for accepting this web socket request");
    }
    w.onmessage = function (e) {
        var msg = e.data.toString();
        if (msg == ObjectID+" has connected") {
            isConnected = true;
            console.log(ObjectID + " has connected")
            StartRecording(Stream);
        }
        //else {
        //    chunks1.push(e.data);
        //}
        //log(e.data.toString());
        return false;
    }
    w.onclose = function (e) {
        //log("closed");
        console.log(ObjectID + " has dis-connected")
    }
    w.onerror = function (e) {
        //log("error");
    }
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
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedID + '&type=0&FileName=' + fileFullName,
                    //url: '/workplace/UploadLiveFiles?FeedID=' + FeedID + '&type=0&FileName=' + fileFullName,
                    data: formData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        var FileUrl = response.responseText.replace(/"/g, "");
                        var StartDate = $("#grapevine_videocall").attr("StartDate");
                        var EndDate = today.toShortFormat();

                        var FormatAmPm = formatAMPM(new Date());
                        EndDate = EndDate + " " + FormatAmPm;
                        var FeedText = "Stop Live Video";
                        var Joined = SubscriberObjects.length;
                        crm_update_feed(FeedID, "1", "1", FeedText, StartDate, EndDate, Joined, FileUrl);

                        $.each(ConnectedUsers[0].StreamerDetails, function (i) {
                            var obj = ConnectedUsers[0].StreamerDetails[i];

                            if (MyRole == "Admin") {
                                //pubnub.signal({
                                //    channel: 'grapevine-channel',
                                //    message: '#800.DISC.' + ConnectedUsers[i].UserUUID
                                //});

                            }
                            webRtcPhone.disconnect(obj.StreamerUUID, pubnub);
                        });
                        //pubnub.unsubscribe({ channels: [globalChannel] });
                        //pubnub.signal({
                        //    channel: 'grapevine-channel',
                        //    message: '#800.DISC.' + urlParam("MyFeedChannelID")
                        //});


                    }
                });
            } else {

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

}