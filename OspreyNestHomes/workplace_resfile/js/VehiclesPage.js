var onlinechatclass = "border4pxinherit text-lighten-2 z-depth-1 green-text";
var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var ChatMessageChannel = "";
var app = angular.module("Vehicle", ['angular.filter']).config([
    '$compileProvider',
    function ($compileProvider) {
        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent):/);
        // Angular before v1.2 uses $compileProvider.urlSanitizationWhitelist(...)
    }
]);
app.filter("trust", ['$sce', function ($sce) {
    return function (htmlCode) {
        return $sce.trustAsHtml(htmlCode);
    }
}]);
app.filter('unsafe', function ($sce) {
    return function (val) {
        return $sce.trustAsHtml(val);
    };
});
app.directive('compileHtml', function ($compile) {
    return {
        restrict: 'AE',
        link: function (scope, element, attr) {
            attr.$observe('ngBindHtml', function () {
                if (attr.ngBindHtml) {
                    $compile(element[0].children)(scope);
                }
            })
        }
    };
});

app.controller("VehiclePage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    $scope.LoginUserImage = $("#user_image").val();
    var user_address = $("#user_address").val();
    $("#VehiclePlaceName").html(user_address);
    setTimeout(function () {
        //initializepubnub();
        loadGoogleChartsAPI();
    }, 5000);
    function LoadChat_Message_Partial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetMessagePartial",
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Chat_Message_Partial").html(result);
            }
        })
    }
    function SingleUserStoriesPartial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/SingleUserStoriesPartial",
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Single_User_Story_Partial").html(result);
            }
        });
    }
    Year();
    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    
    ListingVehicleCategory();
    var From = urlParam("From");
    if (From == "Share") {
        //var LoginFeedChannelID = $("#user_FeedChannelID").val();
        GetShareListing("0", "10", urlParam("ListingID"));
        setTimeout(function () {
            $("#singlecar_details").modal("open");
        }, 100);
    }
    else if (From == "Vehicles") {
        var ListingID = urlParam("ListingID");
        GetResponseListing(LoginFeedChannelID, "0", "10", ListingID, "0", "1", "10", "0", "", "", "0");//LikedListingonListing
        setTimeout(function () {
           // $(".grapevine_Vehicles").attr("checked", "checked");
            cr_toggle($("[value='StarResponses']"));
        }, 100);
    }
    else if (From == "VechicleAccept") {
        GetResponseListing("0", LoginFeedChannelID, "10", "0", "0", "1", "10", "0", "20", "", "0", "Offer Accepted");//Offer Accepted
        GetResponseListing("0", LoginFeedChannelID, "10", "0", "0", "1", "10", "0", "21", "", "0", "Offer Rejected");//Offer Rejected
        setTimeout(function () {
            // $(".grapevine_Vehicles").attr("checked", "checked");
            cr_toggle($("[value='Deals']"));
            cr_toggle($("[value='myoffer']"));
        }, 100);
    }
    if (From == "Create") {
        setTimeout(function () {
            $("#saleoldproduct_createnewlisting").modal("open");
        }, 100);
    }
    else {
        LoadChat_Message_Partial();
        SingleUserStoriesPartial();
        GetVehicleListing(LoginFeedChannelID, "0", "0", "0", "1", "1807", "", "0", "0", "0", "0", "0", "0");
        BindListingOnPrefrences(LoginFeedChannelID);
        AdsVehicle();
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
    function initializeMap(lat, long) {

        var mapOptions = {
            zoom: 14,
            center: new google.maps.LatLng(lat, long),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };
        setTimeout(function () {
            if (document.getElementById('LocationShowMap') != null) {

                map = new google.maps.Map(document.getElementById('LocationShowMap'),
                    mapOptions);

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
            if (document.getElementById('vehicleMapPage') != null) {

                map = new google.maps.Map(document.getElementById('vehicleMapPage'),
                    mapOptions);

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
            if (document.getElementById('mapPagePartialMap') != null) {

                map = new google.maps.Map(document.getElementById('mapPagePartialMap'),
                    mapOptions);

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
            if (document.getElementById('LocationShowMap') != null) {

                map = new google.maps.Map(document.getElementById('LocationShowMap'),
                    mapOptions);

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
            if (document.getElementById('VehicleSettingMap') != null) {

                map = new google.maps.Map(document.getElementById('VehicleSettingMap'),
                    mapOptions);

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
        }, 3000)

    }
    function BindListingOnPrefrences(FeedChannelID) {
        window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
        $http.get("/workplace/Get_listing_response_preferences?ActionType=Get&FeedChannelID=" + FeedChannelID + "&ListingCategoryID=10").then(function mySuccess(response) {
            $scope.ListingPreferences = response.data;
            if ($scope.ListingPreferences.length > 0) {
                var Data = $scope.ListingPreferences[0];
                var ListingTopicPreference = Data.ListingTopicPreference;
                //var ListingContractTypeID = Data.ListingContractTypeID;
                var ListingContractTypeID = "";
                var PreferredBrandFeedChannelIDs = Data.PreferredBrandFeedchannelIDs;
                var ListingValueFrom = "0";
                //var ListingValueFrom = Data.ListingValueFrom;
                //var ListingValueTo = Data.ListingValueTo;
                var ListingValueTo = "1000000000000";
                var GlobalLocation = Data.Global;
                var RadiusKm = Data.DistanceinKM;
                var Lat = Data.Lat;
                var Lng = Data.Lng;
                if (GlobalLocation == "True") {
                    GlobalLocation = "1";
                }
                else {
                    GlobalLocation = "0";
                }
                var FilterOnPreferences = "1";//On Search internal Setting Preference
                InternalPrefrenceVehicle("0", "0", "", "", "0", "0", "1000000000000", "1", "1000", "", "", "1", "1", "1", "1");
                //InternalPrefrenceVehicle("0", "0", ListingTopicPreference, PreferredBrandFeedChannelIDs, ListingContractTypeID, ListingValueFrom, ListingValueTo, GlobalLocation, RadiusKm, Lat, Lng, FilterOnPreferences, "1", "1", "1");
            }
            else {
                InternalPrefrenceVehicle("0", "0", "", "", "0", "0", "1000000000000", "1", "1000", "", "", "1", "1", "1", "1");
            }

        });
    }
    function InternalPrefrenceVehicle(ListingByFeedChannelID, ListingID, ListingTopicPreferences, PreferredBrandFeedChannelIDs, ListingContractTypeID, ListingValueFrom, ListingValueTo, GlobalLocation, RadiusKm, Lat, Lng, FilterOnPreferences, IgnoreMyListings, OnlyNonExpiredListingID, IsPosted) {
        $http.get("/workplace/GetAllListingVehicles?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=10&ListingID=" + ListingID + "&ListingTopicPreferences=" + ListingTopicPreferences + "&PreferredBrandFeedChannelIDs=" + PreferredBrandFeedChannelIDs + "&ListingContractTypeID=" + ListingContractTypeID + "&ListingValueFrom=" + ListingValueFrom + "&ListingValueTo=" + ListingValueTo + "&GlobalLocation=" + GlobalLocation + "&RadiusKm=" + RadiusKm + "&Lat=" + Lat + "&Lng=" + Lng + "&FilterOnPreferences=" + FilterOnPreferences + "&IgnoreMyListings=" + IgnoreMyListings + "&OnlyNonExpiredListingID=" + OnlyNonExpiredListingID + "&IsPosted=" + IsPosted).then(function mySuccess(response) {

            $scope.PrefForYou = response.data;
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
            setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)
        });
    }
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        var GoogleApiKey = $("#GoogleApiKey").val();

        script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000&callback=initialize";
        script.type = "text/javascript";
        document.getElementsByTagName("head")[0].appendChild(script);
    }

    function Year() {
        for (var i = 2000; i < 2022; i++) {
            $("#VehicleYear").append('<option  value="' + i + '">' + i + '</option>');
        }
    }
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
    function GetTodayDateTime() {
        var tdate = new Date();
        var dd = tdate.getDate(); //yields day
        var MM = tdate.getMonth() + 1; //yields month
        var yyyy = tdate.getFullYear(); //yields year
        var Hours = tdate.getHours(); //yields year
        var Min = tdate.getMinutes(); //yields year
        var Sec = tdate.getSeconds(); //yields year
        if (parseInt(dd) < 10) {
            dd = "0" + dd;
        }
        if (parseInt(MM) < 10) {
            MM = "0" + MM;
        }
        Min = parseInt(Min) - 1;
        var currentDate = yyyy + "-" + MM + "-" + dd + " " + Hours + ":" + Min + ":" + Sec;

        return currentDate;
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
    function initializepubnub() {
        pubnub = new PubNub({
            publishKey: 'pub-c-08e3ac34-7c3e-46ea-be2e-ae7b94b2ac1d',
            subscribeKey: 'sub-c-d582c810-2da1-11ea-9e12-76e5f2bf83fc',
            uuid: $("#user_FeedChannelID").val()
        }); // Your PubNub keys here. Get them from https://dashboard.pubnub.com.
        globalChannel = 'grapevine-channel';
        ftpChannel = "ftp." + $("#user_FeedChannelID").val();
        SpinChannel = "SPIN-" + $("#user_FeedChannelID").val();
        box = document.getElementById("box"), input = document.getElementById("TextMessage"), channel = 'grapevine';
        //pubnub.subscribe({ channels: [channel], withPresence: true });
        pubnub.subscribe({
            channels: [globalChannel, ftpChannel, SpinChannel],
            withPresence: true
        });
        //let box = document.getElementById("box"),
        //input = document.getElementById("input"),

        typingIndicator = document.getElementById("typing-indicator"),
            typingUserId = document.getElementById("typing-user-id");
        chatMessageChannel = 'chat-signals-example',
            timeoutCache = 0,
            isTyping = false,
            isTypingChannel = 'is-typing';
        //pubnub.subscribe({ channels: [channel, isTypingChannel], withPresence: true });
        let hideTypingIndicator = () => {
            isTyping = false;
            $("#typingstatus").hide();
            var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
            var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
            var User_FeedChannelID = $("#user_FeedChannelID").val();
            //var FeedChannelID = $(this).attr("sendToFeedChannelID");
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
                getOnlineStatus(pubnubchannel, FeedChannelID);
            }
            // typingIndicator.style = "visibility:hidden;";
        };

        // Subscribe to a channel.
        pubnub.addListener({
            message: function (m) {
                var isForMe = false;
                if (SpinChannel == m.channel) {
                    //alert(m.message);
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
                    if (Message == "Video created") {
                    }
                    else {
                    }
                    return false;
                }

                var currentTime = GetTime();
                pubnub_FeedChannelID = m.channel.split(".");
                var UserFeedChannelID = "";
                var User_FeedChannelID = $("#user_FeedChannelID").val();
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
                            //box.innerHTML = ('' + m.message).replace(/[<>]/g, '') + '<br>' + box.innerHTML; // Add message to page.
                            if (m.message.indexOf("~") != -1) {
                                var FeedID = m.message.split("~");
                                var msg = FeedID[1];
                                var Reply = "";
                                if (FeedID.length == 3) {
                                    Reply = "Reply";
                                }
                                FeedID = FeedID[0];
                                if (msg == undefined) {
                                    msg = FeedID[0];
                                }
                                msg = htmlForTextWithEmbeddedNewlines(msg);
                                var ContactID = $("#SendMessage").attr("sendToFeedChannelGroupID");

                                if (msg != undefined && msg != "Forward" && msg != "Video Recording" && msg != "Current Location" && msg != "Location" && msg != "Contact" && msg != "Document" && msg != "Audio" && msg != "images" && msg != "Record Audio") {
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
                                        group_user_detail = ' <div class="d-flex alignv f14px mb8px">' +
                                            '<span class="red-text fg1">' + UserDetail.full_name.trim() + '</span>' +
                                            '<a href="tel:' + UserDetail.mobile.trim() + '" target="noaction" class="c_light_black mr8px">~ <span>' + UserDetail.mobile.trim() + '</span></a>' +
                                            ' </div>';
                                    }
                                    if (Reply == "Reply") {
                                        GetAllMessages(FeedChannelID, "0", "1", "", "0", "0", Reply);
                                        return;
                                    }
                                    var GroupDetail = GetUserName(FeedChannelID);
                                    if (m.publisher == User_FeedChannelID) {

                                        if ($(".comp_msg[id='msgref_" + FeedID + "']").length > 0) {
                                            GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
                                        }
                                        else {
                                            $("#AllMessages").append('<div class="comp_msg" id="msgref_' + FeedID + '"><div class="mymsg right-align"><div class="sender msg"> ' +
                                                group_user_detail +
                                                '<div class="" feedid="' + FeedID + '">' +
                                                '<div class="chat_mymsg" feedbycontact_name="' + UserDetail.full_name.trim() + '" feedbyfeedchannelid="' + User_FeedChannelID + '" feedid=' + FeedID + '>' +
                                                msg
                                                + '</div>' +
                                                '<div class="msg_status" feedid="' + FeedID + '">' +
                                                '<span starmsg="0" class="fa fa-star d-none-im"></span>' +
                                                '<span>' + currentTime + ' </span>' +
                                                '<span msgstatus="delivered"></span>' +
                                                '</div>' +
                                                '</div>' +
                                                '</div></div></div>');
                                        }

                                        if ($(".MessageThroughNoti[ChannelName='" + m.channel + "']").length > 0) {
                                            $(".MessageThroughNoti[ChannelName='" + m.channel + "']").append("<div class='d-flex alignv padding5px10px gotofeedsgroup'  FeedID='" + FeedID + "' type='Feed' ParticipantTypeID='" + UserDetail.ParticipantTypeID + "' FeedChannelBanner='" + UserDetail.Cover_Photo + "' FeedChannelID='" + UserDetail.FeedChannelID + "' feedchannellogo='" + UserDetail.Profile_Pic + "' feedchanneltitle='" + UserDetail.full_name.trim() + "' feedchannelgroupid='" + UserDetail.ContactID + "'>" +
                                                "<img src='" + UserDetail.Profile_Pic + "' alt_firstleter='" + UserDetail.full_name.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
                                                "<div class='fg1'>" +
                                                "     <div class='bold f13px black-text'>" + UserDetail.full_name + "</div>" +
                                                "      <div class='bold f12px grey-text'>" + msg + "</div>" +
                                                "   </div>" +
                                                "</div>");
                                        }
                                    }
                                    else {
                                        $("#AllMessages").append('<div class="comp_msg" id="msgref_' + FeedID + '"><div class="mymsg left-align"><div class="receiver msg"> ' +
                                            group_user_detail +
                                            '<div class="" feedid="' + FeedID + '">' +
                                            '<div class="chat_mymsg" feedbycontact_name="' + UserDetail.full_name + '" feedbyfeedchannelid="' + UserDetail.FeedChannelID + '" feedid=' + FeedID + '>' +
                                            msg
                                            + '</div>' +
                                            '<div class="msg_status" feedid=' + FeedID + '>' +
                                            '<span starmsg="0" class="fa fa-star d-none-im"></span>' +
                                            '<span>' + currentTime + ' </span>' +
                                            '<span msgstatus="delivered"></span>' +
                                            '</div>' +
                                            '</div>' +
                                            '</div></div></div>');
                                        if ($(".MessageThroughNoti[ChannelName='" + m.channel + "']").length > 0) {
                                            $(".MessageThroughNoti[ChannelName='" + m.channel + "']").append("<div class='d-flex alignv padding5px10px gotofeedsgroup'  FeedID='" + FeedID + "' type='Feed' ParticipantTypeID='" + GroupDetail.ParticipantTypeID + "' FeedChannelBanner='" + GroupDetail.Cover_Photo + "' FeedChannelID='" + GroupDetail.FeedChannelID + "' feedchannellogo='" + GroupDetail.Profile_Pic + "' feedchanneltitle='" + GroupDetail.full_name.trim() + "' feedchannelgroupid='" + GroupDetail.ContactID + "'>" +
                                                "<img src='" + UserDetail.Profile_Pic + "' alt_firstleter='" + UserDetail.full_name.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
                                                "<div class='fg1'>" +
                                                "     <div class='bold f13px black-text'>" + UserDetail.full_name + "</div>" +
                                                "      <div class='bold f12px grey-text'>" + msg + "</div>" +
                                                "   </div>" +
                                                "</div>");
                                            window.location.href = "intent://InComingMessageNotification#Intent;scheme=http;";
                                        }
                                    }
                                }
                                else {
                                    $.each(pubnub_FeedChannelID, function (i) {
                                        if (User_FeedChannelID != pubnub_FeedChannelID[i]) {
                                            GetAllMessages(pubnub_FeedChannelID[i], "0", "1", "", "0", "0");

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
                if (s.channel == ftpChannel) {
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
                        }, 2000)
                    }
                }
                if (s.channel == globalChannel) {
                    var message = s.message.split(".");
                    if ((message[1] == "VCR" || message[1] == "ACR") && message[2] == pubnub.getUUID()) {

                        $("iframe[name=gravine_browser]").html("")
                        $("iframe[name=gravine_browser]").removeAttr("src");
                        $("body").css("overflow", "scroll");
                        M.toast({ html: "Call Rejected" }, 1000);
                        $('#gravine_browser').modal("close");
                        window.location.href = "intent://EndCall#Intent;scheme=http;";
                    }
                    if ((message[1] == "VCS" || message[1] == "ACS") && message[2] == pubnub.getUUID()) {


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
                        if (message[3] == "ms") {
                            $("iframe[name=gravine_browser]").attr("src", "/workplace/VideoCallWithServer?MyFeedChannelID=" + pubnub.getUUID() + "&UserFeedChannelID=" + s.publisher + "&MyRole=Publisher&Signal=" + Signal + "&FeedID=" + message[4] + "&StartDate=" + StartDate);
                        }
                        else {
                            $("iframe[name=gravine_browser]").attr("src", "/workplace/VideoCall?MyFeedChannelID=" + pubnub.getUUID() + "&UserFeedChannelID=" + s.publisher + "&MyRole=Publisher&Signal=" + Signal + "&FeedID=" + message[4] + "&StartDate=" + StartDate);
                        }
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

                    if (message[1] == "DISC" && message[2] == pubnub.getUUID()) {
                        $('#gravine_browser').modal("close");
                        $("iframe[name=gravine_browser]").html("")
                        $("iframe[name=gravine_browser]").removeAttr("src");
                        $("body").css("overflow", "scroll");
                    }
                    if (message[0] == "#600" && ChatMessageChannel == "") {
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
                        var User_FeedChannelID = $("#user_FeedChannelID").val();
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
                            if (myFeedChannelID == pubnub.getUUID() || isFollowing == "1") {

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
                                    $(".MessageThroughNoti[ChannelName='" + pubnubchannel + "']").append("<div class='d-flex alignv padding5px10px gotofeedsgroup'  FeedID='" + FeedID + "' type='Feed' ParticipantTypeID='" + ParticipantTypeID + "' FeedChannelBanner='" + FeedChannelBanner + "' FeedChannelID='" + ChannelFeedChannelID + "' feedchannellogo='" + feedchannellogo + "' feedchanneltitle='" + feedchanneltitle + "' feedchannelgroupid='" + feedchannelgroupid + "'>" +
                                        "<img src='" + result.Profile_Pic + "' alt_firstleter='" + result.full_name.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
                                        "<div class='fg1'>" +
                                        "     <div class='bold f13px black-text'>" + result.full_name + "</div>" +
                                        "      <div class='bold f12px grey-text'>" + messagevalue + "</div>" +
                                        "   </div>" +
                                        "</div>");
                                    window.location.href = "intent://InComingMessageNotification#Intent;scheme=http;";
                                }
                                else {
                                    $("#chat_notification").append("<div class='grey lighten-5  upwardeffect brds5px overflow-hidden mb15px' tg_on_off>" +
                                        "<a href='#!' ChannelName='" + pubnubchannel + "' class='grey-text pull-right box20px mw20px point-flex mr5px waves-effect circle bold RemovNotificationItem'><i class='fa fa-trash-o c_red vam f17px'></i></a>" +
                                        "<div class='" + FeedID + " MessageThroughNoti' ChannelName='" + pubnubchannel + "'>" +
                                        "<div class='d-flex alignv padding5px10px gotofeedsgroup'  FeedID='" + FeedID + "' type='Feed' ParticipantTypeID='" + ParticipantTypeID + "' FeedChannelBanner='" + FeedChannelBanner + "' FeedChannelID='" + ChannelFeedChannelID + "' feedchannellogo='" + feedchannellogo + "' feedchanneltitle='" + feedchanneltitle + "' feedchannelgroupid='" + feedchannelgroupid + "'>" +
                                        "<img src='" + result.Profile_Pic + "' alt_firstleter='" + result.full_name.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
                                        "<div class='fg1'>" +
                                        "     <div class='bold f13px black-text'>" + result.full_name + "</div>" +
                                        "      <div class='bold f12px grey-text'>" + messagevalue + "</div>" +
                                        "   </div>" +
                                        "</div></div>" +
                                        "<div class='paddinglr10px mb5px d-flex align'>" +
                                        "<div class='fg1'>" +
                                        "     <a href='#!' class='f13px paddinglr5px waves-effect brds5px tg_on_off'>Reply <i class='on_drp_switch material-icons vam f13px'>expand_more</i></a>" +
                                        "  </div>" +
                                        "   <a href='#!' FeedID='" + FeedID + "' class='f13px paddinglr5px waves-effect brds5px MarkRead'>Mark as Read</a>" +
                                        "</div>" +
                                        "<div class='off_switch'>" +
                                        "   <div class='d-flex   alignv white  paddinglr10px upwardeffect'>" +
                                        "        <textarea class='materialize-textarea shadow_none border_none mzero ReplyInput' FeedID='" + FeedID + "'  placeholder='Reply'></textarea>" +
                                        "         <a href='#!' FeedID='" + FeedID + "' ParticipantTypeID='" + ParticipantTypeID + "' FeedChannelGroupID='" + feedchannelgroupid + "' SendToFeedChannelID='" + ChannelFeedChannelID + "' class='box35px mw35px point-flex circle brds5px ml8px waves-effect waves-light-white blue-text ReplyFromNotification'><i class='material-icons' aria-hidden='true'>send</i></a>" +
                                        "      </div>" +
                                        "   </div>" +
                                        "</div>");
                                }

                            }
                            else {
                                var User_FeedChannelID = $("#user_FeedChannelID").val();
                                var currentTime = GetTime();
                                //var FeedChannelID = message[2];
                                if (s.publisher == User_FeedChannelID) {

                                    var name = $("#user_name").val();
                                    if ($(".comp_msg[id='msgref_" + FeedID + "']").length > 0) {
                                        GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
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
                            window.location.href = "intent://InComingMessageNotification#Intent;scheme=http;";
                        }
                    }
                }

                if (s.channel != globalChannel && s.channel != ftpChannel && s.channel != SpinChannel) {
                    clearTimeout(timeoutCache);
                    var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
                    if (s.publisher == FeedChannelID) {

                        $("#typingstatus").show();
                        $("#typingstatus").html("is typing...");
                    }
                    timeoutCache = setTimeout(hideTypingIndicator, 5000) // 10 seconds
                    if (s.message === '0') {
                        hideTypingIndicator();
                    }
                }

            },

        });
        function htmlForTextWithEmbeddedNewlines(text) {
            var htmls = [];
            var lines = text.split(/\n/);
            var tmpDiv = jQuery(document.createElement('div'));
            for (var i = 0; i < lines.length; i++) {
                htmls.push(tmpDiv.text(lines[i]).html());
            }
            return htmls.join("<br>");
        }

        input.addEventListener('keyup', function (e) {
            // Publish new PubNub message when return key is pressed.

            var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
            var isBlocked = $("#SendMessage").attr("isBlocked");
            var User_FeedChannelID = $("#user_FeedChannelID").val();
            //var FeedChannelID = $(this).attr("sendToFeedChannelID");
            var pubnubchannel = "";
            if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
            }
            else {
                pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
            }
            const inputHasText = input.value.length > 0;
            // Publish new PubNub signal: Typing Indicator ON (1) or OFF (2)
            if ((inputHasText && !isTyping) || (!inputHasText && isTyping)) {
                isTyping = !isTyping;
                if (isBlocked == "0") {
                    pubnub.signal({
                        channel: pubnubchannel,
                        message: inputHasText ? '1' : '0'
                    });
                }
            }

            var evt = e ? e : event;
            if ((evt.keyCode && evt.keyCode != 13) || evt.which != 13)
                return;
            var elm = evt.target ? evt.target : evt.srcElement;
            var lines = elm.value.split("\n");
            for (var i = 0; i < lines.length; i++)
                elm.value = lines.join("\n");
        });
    }
    
    $(document).on("click", ".saleoldproduct_camera", function () {
     
        setTimeout(function () {
            var value = $("#grapevine_camera").attr("capture_data");
            draimgbig(value);
            $(".showon_galleryimgscreen").html("");
            $(".showon_galleryimgscreen").append("<img src='" + value + "' org_src='" + value + "' class='galleryimgscreen waves-effect'>");
            $(".showon_galleryimgscreen > img:first-child").addClass("active");
            $("#gallerysendpick").modal("open");
        }, 500);
        
    });
    $(document).on("change", "#GlobalSearchVehicle", function () {
        if ($(this).prop("checked") == true) {
            $(".GlobalSearchDistance").addClass("disabled-content");
            $("#VehicleDistanceKm").val(0);
        }
        else {
            $(".GlobalSearchDistance").removeClass("disabled-content");
        }
    });
   
    function crm_insert_feed_listing_response_preferences() {
        var Global = $("#GlobalSearchVehicle").prop("checked");
        var DistanceinKM = $("#VehicleDistanceKm").val();
        var lat = $("#Latitude").val();
        var Lng = $("#Longitude").val();
        if (Global == true) {
            DistanceinKM = "0";
            Global = "1";
        }
        else {
            Global = "0";
            lat = $("#VehiclePreferences").attr("Latitude");
            Lng = $("#VehiclePreferences").attr("Longitude");
            if (lat == undefined || lat == "" || lat == "0" || lat == null) {
                lat = $("#Latitude").val();
                Lng = $("#Longitude").val();
            }
        }
        //var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
        if (FeedChannelID == "null" || FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == "0") {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var ListingTopicPreferences = "";
        $(".SelectTopicPreferences:checked").each(function () {
            if (ListingTopicPreferences == "") {
                ListingTopicPreferences = $(this).attr("value");
            }
            else {
                ListingTopicPreferences = ListingTopicPreferences + "," + $(this).attr("value");
            }
        });
        var ListingTitlePreferences = "";
        $(".AppendTitlePrefrences").find(".AppendTitle").each(function () {
            if (ListingTitlePreferences == "") {
                ListingTitlePreferences = $(this).attr("value");
            }
            else {
                ListingTitlePreferences = ListingTitlePreferences + "," + $(this).attr("value");
            }
        });
        var ListingCategoryID = "10";
        var LastUsedFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
        if (LastUsedFeedChannelID == "null" || LastUsedFeedChannelID == "" || LastUsedFeedChannelID == undefined || LastUsedFeedChannelID == "0") {
            LastUsedFeedChannelID = $("#user_FeedChannelID").val();
        }
        var PreferredBrandFeedchannelIDs = "";
        $(".AppendBrandPrefrences").find(".AppendBrands").each(function () {
            if (PreferredBrandFeedchannelIDs == "") {
                PreferredBrandFeedchannelIDs = $(this).attr("value");
            }
            else {
                PreferredBrandFeedchannelIDs = PreferredBrandFeedchannelIDs + "," + $(this).attr("value");

            }
        });
        var LocalityID = $("#VehiclePreferences").attr("LocalityID");
        var CityID = $("#VehiclePreferences").attr("CityID");       
        $.ajax({
            type: "GET",
            url: "/workplace/ode_Insert_Contact_CurrentLocation",
            data: {
                PlaceID: "", Formatted_address: "",
                Placename: "", CityID: "", LocalityID: "",
                ContactID: "", Latitude: lat, Longitude: Lng,
                Distance: "", LocationMode: "CurrentLocationMode",
                PlaceIDjson: "", FeedID: "", CheckINFlag: ""
            },
            async: false,
            success: function (response) {
                var result = $.parseJSON(response.ActionResult.result).table;
                CityID = result[0].cityid;
                LocalityID = result[0].localityid;
            }
        });
        var currentLocationFlag = $("#CurrentLocationSlider").prop("checked");
        if (currentLocationFlag == true) {
            currentLocationFlag = "1";
        }
        else {
            currentLocationFlag = "0";
        }
        $.ajax({
            url: "/workplace/crm_insert_feed_listing_response_preferences",
            type: "GET",
            data: {
                ActionType: "Insert", FeedChannelID: FeedChannelID, ListingTitlePreferences: ListingTitlePreferences, ListingTopicPreferences: ListingTopicPreferences,
                DistanceinKM: DistanceinKM, Global: Global, ListingCategoryID: ListingCategoryID, LastUsedFeedChannelID: LastUsedFeedChannelID, PreferredBrandFeedchannelIDs: PreferredBrandFeedchannelIDs,
                ListingValueCurrency: 'INR', ListingValuefrom: "0", ListingValueTo: "10000000000", lat: lat, Lng: Lng, LocalityID: LocalityID, CityID: CityID,
                currentLocationFlag: currentLocationFlag,
            },
            async: false,
            success: function (response) {
                //Get_listing_response_preferences(FeedChannelID);
            }
        });
    }
    function Get_listing_response_preferences(FeedChannelID,Mode) {
        $http.get("/workplace/Get_listing_response_preferences?ActionType=Get&FeedChannelID=" + FeedChannelID +"&ListingCategoryID=10").then(function mySuccess(response) {
            $scope.VehicleListingPreferences = response.data;
            var Data = $scope.VehicleListingPreferences;
            if (Data.length > 0) {
                var Global = Data[0].Global;
                var DistanceinKM = Data[0].DistanceinKM;
                if (Global == "True") {
                    $("#GlobalSearchVehicle").prop("checked", true);
                    $(".GlobalSearchDistance").addClass("disabled-content");
                }
                else {
                    $("#GlobalSearchVehicle").prop("checked", false);
                    $(".GlobalSearchDistance").removeClass("disabled-content");
                }
                var CurrentLocationFlag = Data[0].CurrentLocationFlag;
                if (CurrentLocationFlag == "0") {
                    $("#GlobalSearchVehicle").prop("checked", false);
                }
                else {
                    $("#GlobalSearchVehicle").prop("checked", true);
                }
                $("#VehicleDistanceKm").val(DistanceinKM);
                $(".Vehicle_mxdistance").html(DistanceinKM);
                $.each(Data[0]._ListingTopicPreference, function (i) {
                    $(".SelectTopicPreferences[value='" + Data[0]._ListingTopicPreference[i].ListingTopicPreferences + "']").prop("checked", true);
                })
                if (Data[0].LastUsedFeedChannelID == "0" || Data[0].LastUsedFeedChannelID == "" || Data[0].LastUsedFeedChannelID == undefined) {
                    var user_FeedChannelID = $("#user_FeedChannelID").val();
                    var user_name = $("#user_name").val();
                    var user_image = $("#user_image").val();
                    $("#SelectResponsePageGroup").attr("feedchannel_id", user_FeedChannelID);
                    $("#SelectResponsePageGroup").html(user_name);
                    $("#ChannelLogo").attr("src", user_image);
                }
                else {
                    $("#SelectResponsePageGroup").attr("feedchannel_id", Data[0].LastUsedFeedChannelID);
                    $("#SelectResponsePageGroup").html(Data[0].LastUsedFeedChannelTitle);
                    $("#ChannelLogo").attr("src", Data[0].LastUsedFeedChannelLogo);
                }
                var ListingByFeedChannelID = Data[0].FeedChannelID;
                if (ListingByFeedChannelID == undefined || ListingByFeedChannelID == "" || ListingByFeedChannelID == "0" || ListingByFeedChannelID == "null") {
                    ListingByFeedChannelID = $("#user_FeedChannelID").val();
                }
                $("#VehiclePreferences").attr("Latitude", Data[0].Lat);
                $("#VehiclePreferences").attr("Longitude", Data[0].Lng);
                if (Data[0].Lng == "" || Data[0].Lng == undefined || Data[0].Lng == null || Data[0].Lng=="0") {
                    var Lat = $("#Latitude").val();
                    var Lng = $("#Longitude").val();
                    initializeMap(Lat, Lng);
                }
                else {
                    initializeMap(Data[0].Lat, Data[0].Lng);
                }
                //if (Mode == "MyListing") {
                //    GetAllListing(ListingByFeedChannelID, "10", "0", "0");
                //}
            }
            else {
                //var ListingByFeedChannelID = $("#user_FeedChannelID").val();
                //GetAllListing(ListingByFeedChannelID, "10", "0", "0");
            }
        });
    }
    function GetVehicleResponseSingle(ListingID) {
        $http.get("/workplace/GetAllListing?ListingByFeedChannelID=0&ListingCategoryID=10&ListingID=" + ListingID).then(function mySuccess(response) {
            $scope.SingleVehicleDetail = response.data._BindJobListingValueUnit[0];
            var ListingByFeedChannelID = $scope.SingleVehicleDetail.ListingByFeedChannelID;
            var user_FeedChannelID = $("#user_FeedChannelID").val();
            if (user_FeedChannelID == ListingByFeedChannelID) {
                $(".UpdatesShowHide").addClass("hide");
            }
            else {
                $(".UpdatesShowHide").removeClass("hide");
            }            
            setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)
        });
    }
    function GetSpecfication(StockUnitIDList, StockUnitVariantIDList) {
        $http.get("/workplace/BindVehicleModel?SearchString=&TopicIDList=&StockUnitIDList=" + StockUnitIDList + "&StockUnitVariantIDList=" + StockUnitVariantIDList).then(function mySuccess(response) {
            $scope.SingleVehicleDetail.Specification = response.data._VehicleModelTagTypeValue;
        });
    }
    $scope.MyListing = function () {
        $scope.SingleVehicleDetail = this.x;
        var ListingByFeedChannelID = $scope.SingleVehicleDetail.ListingByFeedChannelID;
        GetSpecfication(this.x.StockUnitID, this.x.StockUnitVariantID);
        var user_FeedChannelID = $("#user_FeedChannelID").val();
        if (user_FeedChannelID == ListingByFeedChannelID) {
            $(".UpdatesShowHide").addClass("hide");
        }
        else {
            $(".UpdatesShowHide").removeClass("hide");
        }
        if ($(".grapevine_Vehicles[value='MyListing']").prop("checked")) {
            $(".AddMediaShowHide").removeClass("hide");
        }
        else {
            $(".AddMediaShowHide").addClass("hide");
        }
        $(".get_UserSingleStories").attr("SelfStories", "0");
        setTimeout(function () { screenlavel($("#singlecardcarousel")) }, 500)
       
    }
    $scope.MySelfListing = function () {
        $scope.SingleVehicleDetail = this.x;
        var ListingByFeedChannelID = $scope.SingleVehicleDetail.ListingByFeedChannelID;
        GetSpecfication(this.x.StockUnitID, this.x.StockUnitVariantID);
        var user_FeedChannelID = $("#user_FeedChannelID").val();
        if (user_FeedChannelID == ListingByFeedChannelID) {
            $(".UpdatesShowHide").addClass("hide");
        }
        else {
            $(".UpdatesShowHide").removeClass("hide");
        }
        if ($(".grapevine_Vehicles[value='MyListing']").prop("checked")) {
            $(".AddMediaShowHide").removeClass("hide");
        }
        else {
            $(".AddMediaShowHide").addClass("hide");
        }
        $(".get_UserSingleStories").attr("SelfStories", "1");
        setTimeout(function () { screenlavel($("#singlecardcarousel")) }, 500)

    }
    $scope.MySavedListing = function () {
        $scope.SingleVehicleDetail = this.x._Listings._BindJobListingValueUnit[0];
        var ListingByFeedChannelID = $scope.SingleVehicleDetail.ListingByFeedChannelID;
        GetSpecfication(this.x._Listings._BindJobListingValueUnit[0].StockUnitID, this.x._Listings._BindJobListingValueUnit[0].StockUnitVariantID);
        var user_FeedChannelID = $("#user_FeedChannelID").val();
        if (user_FeedChannelID == ListingByFeedChannelID) {
            $(".UpdatesShowHide").addClass("hide");
        }
        else {
            $(".UpdatesShowHide").removeClass("hide");
        }
        $(".AddMediaShowHide").addClass("hide");
        $(".get_UserSingleStories").attr("SelfStories", "0");
        setTimeout(function () { screenlavel($("#singlecardcarousel")) }, 500)

    }
    $scope.FeedListing = function () {
        $scope.SingleVehicleDetail = this.x._BindJobListingValueUnit._BindJobListingValueUnit[0];
        var ListingByFeedChannelID = $scope.SingleVehicleDetail.ListingByFeedChannelID;
        var user_FeedChannelID = $("#user_FeedChannelID").val(); 
        if (user_FeedChannelID == ListingByFeedChannelID) {
            $(".UpdatesShowHide").addClass("hide");
        }
        else {
            $(".UpdatesShowHide").removeClass("hide");
        }
        $(".AddMediaShowHide").addClass("hide");
        $(".get_UserSingleStories").attr("SelfStories", "0");
        setTimeout(function () { screenlavel($("#singlecardcarousel")) }, 500)

    }
    $scope.ListingByDetails = function () {
        $scope.ListedDetails = this.x;
        var Data = $scope.ListedDetails;
        var FeedChannelID = Data.ListingByFeedChannelID;
        crm_feed_Get_FeedChannel_Details(FeedChannelID);
        GetAllListingBy(FeedChannelID, "10", "0", "0");
    }
    function crm_feed_Get_FeedChannel_Details(FeedChannelID) {
        $http.get("/workplace/crm_feed_Get_FeedChannel_Details?EntityFeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.FeedChannel_Details = response.data;
        });
    }
    function GetAllListingBy(ListingByFeedChannelID, ListingCategoryID, ListingID, ListingTopicID) {
        if (ListingTopicID == undefined || ListingTopicID == "") {
            ListingTopicID = "0";
        }
        $http.get("/workplace/GetAllListing?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=" + ListingCategoryID + "&ListingID=" + ListingID + "&ListingTopicID=" + ListingTopicID + "&IgnoreMyListings=0&OnlyNonExpiredListingID=0&IsPosted=0").then(function mySuccess(response) {
            
            $scope.ListingByVehicles = response.data;
        });
    }
    //$scope.LikeListing = function () {
    //    //GetVehicleResponseSingle(this.x.ListingID);
    //    var ListingID = this.x.ListingID;
    //    $http.get("/workplace/GetAllListing?ListingByFeedChannelID=0&ListingCategoryID=10&ListingID=" + ListingID).then(function mySuccess(response) {
    //        $scope.SingleVehicleDetail = response.data._BindJobListingValueUnit[0];
    //        $scope.SingleVehicleDetail.ListingByFeedChannelID = this.x.ResponseByFeedChannelID;
    //        $scope.SingleVehicleDetail.FeedChannelTitle = this.x.RespponseName;
    //        $scope.SingleVehicleDetail.FeedChannelProfileImage = this.x.ResponseByProfilePic;
    //        $scope.SingleVehicleDetail.FeedChannelParticipantGroupID = this.x.ResponseByContactId;
    //        $scope.SingleVehicleDetail.ResponseID = this.x.ResponseID;
    //        setTimeout(function () {
    //            $("#singlecardcarousel").carousel({
    //                fullWidth: true,
    //                noWrap: true,
    //                indicators: true,
    //            });
    //        }, 500)
    //    });
    //    $("#singlecar_details").modal("open");
    //}
    $scope.LikeByMeListing = function () {
        GetVehicleResponseSingle(this.x.ListingID);
        $("#singlecar_details").modal("open");
    }
    //$(document).on("change", ".SaveResponseStatus", function () {
    //    if ($(this).prop("checked") == true) {
    //        var ResponseStatusID = $(this).attr("ResponseStatusID");
    //        var ListingID = $(this).attr("ListingID");
    //        var ListingByFeedChannelID = $(this).attr("ListingByFeedChannelID");
    //        VehicleResponse(ResponseStatusID, ListingID, "", ListingByFeedChannelID);
    //    }
    //});
    $(document).on("change", ".SoldResponseStatus", function () {
        if ($(this).prop("checked") == true) {
            var ResponseStatusID = $(this).attr("ResponseStatusID");
            var ListingID = $(this).attr("ListingID");
            var ListingByFeedChannelID = $(this).attr("ListingByFeedChannelID");
            var ListingTitle = $(this).attr("ListingTitle");
            VehicleResponse(ResponseStatusID, ListingID, "", ListingByFeedChannelID);
            UpdateListing(ListingTitle, ListingID, "1");
        }
        //else {
        //    var ResponseStatusID = "17";
        //    var ListingID = $(this).attr("ListingID");
        //    var ListingByFeedChannelID = $(this).attr("ListingByFeedChannelID");
        //    var ListingTitle = $(this).attr("ListingTitle");
        //    VehicleResponse(ResponseStatusID, ListingID, "", ListingByFeedChannelID);
        //    UpdateListing(ListingTitle, ListingID, "0");
        //}
    });
    $(document).on("click", ".OpenExit", function () {
        if ($(".grapevine_Vehicles[value='StarResponses']").prop("checked") || $(".grapevine_Vehicles[value='Deals']").prop("checked")) {
            $("#exit_VehicleApp").modal("open");
        }
    });
    $scope.SoldDetails = function () {
        $scope.SoldDetailsValue = this.SingleVehicleDetail;
    }
    function UpdateListing(ListingTitle, ListingId, Expires) {
        var Data = $scope.SoldDetailsValue;
        var FeedID = Data.FeedID;
        var FeedChannelID = Data.FeedChannelID;
        var ListingCategoryID = "10";
        var Isposted = "1";
        var ScheduleDate = Data.ScheduleDateNormal;
        ScheduleDate = ScheduleDate.replace("-", " ");
        ScheduleDate = ScheduleDate.replace("-", " ");
        ScheduleDate = ScheduleDate.replace("/", " ");
        ScheduleDate = ScheduleDate.replace("/", " ");
        ScheduleDate = ScheduleDate.split(" ");
        ScheduleDate = ScheduleDate[2] + "-" + ScheduleDate[0] + "-" + ScheduleDate[1];
        var ExpiryDate = GetTodayDateTime();
        if (Expires == "0") {
            ExpiryDate = "";
        }
        var ListingTopicsIDList = "";
        var ListingDescription = "";
        var ListingHeadline = "";

        $.ajax({
            type: "GET",
            url: "/workplace/SaveVehicleListing",
            async: false,
            data: {
                ListingId: ListingId, FeedID: FeedID, FeedChannelID: FeedChannelID, ListingCategoryID: ListingCategoryID, ListingTitle: ListingTitle, ListingHeadline: ListingHeadline,
                ListingDescription:ListingDescription,Isposted: Isposted, ScheduleDate: ScheduleDate, Expires: Expires, ExpiryDate: ExpiryDate, ListingTopicsIDList: ListingTopicsIDList
            },
            success: function (response) {
                if (Expires == "1") {
                    //location.reload();
                }
            }
        });
    }

    $(document).on("click", ".SetMakeOffer", function () {
        var ListingValueFrom = $(this).attr("ListingValueFrom");
        var ListingID = $(this).attr("ListingID");
        var ListingByFeedChannelID = $(this).attr("ListingByFeedChannelID");
        $(".SendOfferResponse").attr("ListingID", ListingID);
        $(".SendOfferResponse").attr("ListingByFeedChannelID", ListingByFeedChannelID);
        $("#OfferAmountSent").val(ListingValueFrom);
        
    });
    $(document).on("click", ".SendOfferResponse", function () {
        var ResponseStatusID = "19";//Offer Made
        var ListingID = $(this).attr("ListingID");
        var ListingByFeedChannelID = $(this).attr("ListingByFeedChannelID");
        var ResponseText = $("#OfferAmountSent").val();
        VehicleResponse(ResponseStatusID, ListingID, ResponseText, ListingByFeedChannelID);
        M.toast({ html: "Offer Sent" }, 1000);
    });
    $(document).on("click", ".UpdateOnResponseID", function () {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var ResponseText = "";
        var ResponseID = $(this).attr("ResponseID");
        var ResponseByFeedChannelID = $(this).attr("ResponseByFeedChannelID");
        UpdateOnResponseID(ResponseStatusID, ListingID, ResponseText, ResponseID, ResponseByFeedChannelID);
        
    });
    function UpdateOnResponseID(ResponseStatusID, ListingID, ResponseText, ResponseID, ResponseByFeedChannelID) {

        //var ResponsebyListingID = $scope.ListingIDLogin;
        if (ListingID == "" || ListingID == null || ListingID == undefined || ListingID == "0") {
            M.toast({ html: "Some Thing Wrong" }, 1000);
            return false;
        }
        var ResponseByResponseStatusID = "19";//Offer Made
        $.ajax({
            url: "/workplace/SaveUserResponse",
            data: {
                ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: "", ResponseButtonID: "26", ResponseStatusID: ResponseStatusID,
                ResponseByResponseStatusID: "0", Starred: "0", LabelID: "1", ResponseText: "", ResponseName: "", ResponseEmail: "", ResponseMobile: "",
                ResponseID: ResponseID, ResponseOfferValue: ResponseText
            },
            success: function (Response) {
                if (ResponseStatusID == "20") {
                    M.toast({ html: "Offer Accepted" }, 1000);
                }
                else if (ResponseStatusID == "21"){
                    M.toast({ html: "Offer Rejected" }, 1000);
                }
            }
        });
    }
    function VehicleResponse(ResponseStatusID, ListingID, ResponseText, ListingByFeedChannelID) {

        //var ResponsebyListingID = $scope.ListingIDLogin;
        var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        if (ListingID == "" || ListingID == null || ListingID == undefined || ListingID == "0") {
            M.toast({ html: "Some Thing Wrong" }, 1000);
            return false;
        }
        var ResponseByResponseStatusID = ResponseStatusID;
        $.ajax({
            url: "/workplace/SaveUserResponse",
            data: {
                ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: "", ResponseButtonID: "26", ResponseStatusID: ResponseStatusID,
                ResponseByResponseStatusID: "0", Starred: "0", LabelID: "1", ResponseText: "", ResponseName: "", ResponseEmail: "", ResponseMobile: "",
                ResponseID: "0", ResponseOfferValue: ResponseText
            },
            success: function (Response) {
                if (ResponseStatusID == "19") {
                    var Title = $("#user_name").val();
                    var Photo = $("#user_image").val();
                    var Message = Title + " offers Rs." + ResponseText + " for your Vehicle Listing. Check Listing or respond now!~" + ListingID + "~" + ListingByFeedChannelID + "~" + Response + "~" + ResponseByFeedChannelID + "~" + ResponseText;
                    var UserFeedChannelID = ResponseByFeedChannelID;
                    SendMessageNotification(UserFeedChannelID, ListingByFeedChannelID, Message, "Vehicles", "0", "0", Photo, Title);

                    var FeedChannel_Detail = GetUserName(ListingByFeedChannelID);
                    var FeedChannel_Name = FeedChannel_Detail.full_name;
                    var FeedChannel_email = FeedChannel_Detail.email;
                    var Profile_Pic = FeedChannel_Detail.Profile_Pic;
                    var ContactID = FeedChannel_Detail.ContactID;
                    var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
                    $("#SendMessage").attr("sendToFeedChannelID", ListingByFeedChannelID);
                    $("#SendMessage").attr("sendToFeedChannelGroupID", ContactID);
                    $("#SendMessage").attr("participanttypeid", ParticipantTypeID);
                    var MessageEmail = Title + " offers Rs." + ResponseText + " for your Vehicle Listing.Check Listing";
                    SendgrapevineEmail(FeedChannel_email, FeedChannel_Name, ListingID, ResponseByFeedChannelID, MessageEmail, "Apply");
                    SinglePageApplyMessage(ResponseByFeedChannelID,ListingID,"Apply", MessageEmail);
                }
            }
        });
    }
    function SendgrapevineEmail(email, Name, ListingID, ResponseByFeedChannelID, Message, From) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendEmailListingVehicles",
            data: { Email: email, Name: Name, ListingID: ListingID, Message: Message, ResponseByFeedChannelID: ResponseByFeedChannelID, From: From },
            async: false,
            success: function (response) {
                //$("#GrapevineOTP").val(response);
                //$('#VerifyGrapeVineOTP').removeClass("disabled");
                //$("#loginnumber_otp").modal("open");
                //sessionStorage.setItem("OTP", response);
            }
        });
    }
   
    function SinglePageApplyMessage(ResponseByFeedChannelID, ListingID, From, Message) {
        $http.get("/workplace/crm_get_Feed_ListingIDResponses?ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingID=" + ListingID + "&ListingCategoryID=10&From=" + From).then(function mySuccess(response) {
            $scope.ResponseDetail = response.data;
        
            var Data = $scope.ResponseDetail;
        $("#TextMessage").val('<div>' + Message + '</div>' +
            '<div class="col s12">'+
            '    <div class="relative brds10px overflow_hidden">'+
            '        <a href="' + Data.ListingUrl+'" class="wh100  absolute topleft0px waves-effect"></a> '+
            '                            <div class="absolute w100 bg_trns_t_b white-text z12 padding10px topleftt0px">'+
            '            <div class="d-flex alignv">'+
            '                <img src="' + Data.ResponseByProfilePic+'" class="box40px circle">'+
            '                    <div class="fg1 text_ellipse1lines mlr10px">' + Data.RespponseName+'</div></div>'+
            '            </div>'+
            '            <div class="absolute  topright0px padding5px z12">'+
            '                <div class="brds10px relative overflow_hidden  padding5px white-text">'+
            '                    <div class="wh100 absolute opacity_8 orange  zindex_minus topleft0px"></div>'+
            '                    <div class="d-flex alignv f13px">'+
            '                        <i class="material-icons f13px mr5px">'+
            '                            local_offer</i><div class="fg1">Offer</div>'+
            '                        <div class="brds5px paddinglr5px white-text bold ml5px">' + Data.FormattedResponseText + '</div>'+
            '                    </div>'+
            '                    <div class="f10px  mb5px paddinglr5px brds5px green">'+
            '                        ' + Data.ResponseStatus + ''+
            '                    </div>'+
            '                </div>'+
            '            </div>'+
            '            <div class="relative w100 modal-trigger z-depth-1 waves-effect brds10px overflow_hidden mb10px" dompx_prop="height" dompx_value="1.8">'+
            '                <img src="' + Data.ListingImage+'" class="wh100 coversize">'+
            '                    <div class="absolute d-flex alignv bottomleft0px w100 bg_trns_b_t">'+
            '                        <div class="fg1 f17px bold white-text padding10px">'+
            '                            <div class="text_ellipse1lines">' + Data.ListingTitle+'</div>'+
            '                            <div class="f14px d-flex alignv">'+
            '                                <div class="fg1">'+
            '                                    <div class="d-flex alignv"><i class="material-icons f17px  mr5px">place</i> <div class="fg1 text_ellipse1lines">' + Data.Locality + ',' + Data.City +'</div></div>'+
            '                                    <div class="fg1 text_ellipse1lines">' + Data.ListingCommercial+' <span class="mlr5px">|</span>  ' + Data.StatusUpdateDateTime +'</div>'+
            '                                </div>'+
            '                                </div>'+
            '                        </div>'+
            '                    </div>'+
            '                            </div>'+
            '            </div>'+
            '        </div>');
            PostFeed("SendMessage");
        });
    }

    function GetAllFeedsSearch() {
        var FeedBy = "";
        var FeedChannelID = "0";
        var ParticipantTypeID = "0";
        var PageName = "";        
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: {
                PageName: PageName, FeedChannelID: FeedChannelID, FeedBy: FeedBy, ContactID: "",
                FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: ParticipantTypeID,
                ObjectTypeID: "55", FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0"
            },
            async: true,
            success: function (response) {
                $("#allfeeds").html(response);
                setTimeout(function () {
                     
                        $("#allfeeds .carousel.carousel-slider").carousel({
                            fullWidth: true,
                            indicators: true,
                        });
                    $("#allfeeds .carousel.carousel-slider").css("height", "245px");
                }, 500)
            }
        });
    }
    $(window).scroll(function (e) {
        if ($(".messagesFeed[value='Feed']").prop("checked")) {
            var windowheight = $(window).height();
            var documentheight = $("#allfeeds").height();
            var scrolltop = $(window).scrollTop();

            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {
                var inputlength = $("#allfeeds").find(".SearchID").length;
                var SearchID = $("#allfeeds").find(".SearchID")[inputlength - 1];
                SearchID = $(SearchID).val();
                var pageno = $("#allfeeds").find(".PageNo")[inputlength - 1];
                pageno = $(pageno).val();
                pageno = parseInt(pageno) + 1;
                var FeedChannelID = "0";
                var PageName = "";
                setTimeout(function () {
                    $.ajax({
                        type: "GET",
                        url: "/workplace/GetAllFeeds",
                        data: {
                            PageName: PageName, FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "",
                            FeedID: "0", PageNo: pageno, SearchID: SearchID, SearchString: "", ParticipantTypeID: "0",
                            ObjectTypeID: "55", FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
                        async: false,
                        success: function (response) {
                            $("#allfeeds").append(response);
                            $("#allfeeds").removeClass("bottomloader");
                            setTimeout(function () {
                                $("#allfeeds .carousel.carousel-slider").carousel({
                                    fullWidth: true,
                                    indicators: true,
                                });
                                $("#allfeeds .carousel.carousel-slider").css("height", "245px");
                            }, 500)
                        }
                    })

                }, 10);
            }
        }

    });
    $scope.EditVehicle = function () {
        $scope.EditDetails = this.x;
        $("#SaveVehicle").attr("Mode", "Edit");
        $("#SaveVehicle").attr("ListingID", $scope.EditDetails.ListingID);
        $("#SaveVehicle").attr("FeedID", $scope.EditDetails.FeedID);
        $("#VehicleCondition option[value='" + $scope.EditDetails._Vehicle.Vehicle_Condition +"']").attr('selected', 'selected');
        $("#VehicleMonth option[value='" + $scope.EditDetails._Vehicle.Month + "']").attr('selected', 'selected');
        $("#VehicleYear option[value='" + $scope.EditDetails._Vehicle.Year_of_Purchase + "']").attr('selected', 'selected');
        $('#VehicleCondition').formSelect();
        $('#VehicleMonth').formSelect();
        $('#VehicleYear').formSelect();
        var Negotiable = $scope.EditDetails._Vehicle.Negotiable;
        if (Negotiable == "True") {
            $("#VehicleNegotiable").prop("checked", true);
        }
        else {
            $("#VehicleNegotiable").prop("checked", false);
        }
        $("#LocationAutoComplete").attr("Latitude", $scope.EditDetails._BindJobFeedIDLocation.Latitude);
        $("#LocationAutoComplete").attr("Longitude", $scope.EditDetails._BindJobFeedIDLocation.Longitude);
        $("#VehiclePlaceName").html($scope.EditDetails._BindJobFeedIDLocation.Place);
        var Each = $scope.EditDetails._BindImages;
        $.each(Each, function (i) {
            var j = i + 1;
            $(".multiframebox").find(".SetUploadImage[Index='" + j + "']").find(".ImageVehiclesrc").attr("src", Each[i].FeedObjectFilePath);
            
        })
    }
   
    $(document).on("click", ".EditVehicle", function () {
        var ListingID = $(this).attr("ListingID");
        var Each = $scope.AllListing._TopicVehicle;
        $.each(Each, function (ki) {
            if (ListingID == Each[ki].ListingID) {
                $("#SelectVehicleTopicId option[value='" + Each[ki].ListingTopicID + "']").attr('selected', 'selected');
                $('#SelectVehicleTopicId').formSelect();
            }
        })
    });
    $(document).on("change", ".grapevine_Vehicles", function () {
        var value = $(this).attr("value");
        $(".OnlyforMyListingShowHide").addClass("hide");
        if ($(".grapevine_Vehicles[value='Setting']").hasClass("SaveSettingPreferences")) {
            crm_insert_feed_listing_response_preferences();
            $(".grapevine_Vehicles[value='Setting']").removeClass("SaveSettingPreferences");
        }
        if (value == "MyListing") {
            GetListing_user_preferences();
            var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
            if (ListingByFeedChannelID == undefined || ListingByFeedChannelID == "" || ListingByFeedChannelID == "0" || ListingByFeedChannelID == "null") {
                ListingByFeedChannelID = $("#user_FeedChannelID").val();
            }
            //Get_listing_response_preferences(ListingByFeedChannelID,"MyListing");
            GetAllListing(ListingByFeedChannelID, "10", "0", "0");            
            $(".OnlyforMyListingShowHide").removeClass("hide");
        }
        else if (value == "StarResponses") {
            var ListingByFeedChannelID = $("#user_FeedChannelID").val();
            GetResponseListing("0", ListingByFeedChannelID, "10", "0", "0", "1", "10", "0", "", "", "0");//LikedListingByYou
            GetResponseListing(ListingByFeedChannelID, "0", "10", "0", "0", "1", "10", "0", "", "", "0");//LikedListing

        }
        else if (value == "MessagesMatched") {
            var ListingByFeedChannelID = $("#user_FeedChannelID").val();
            GetResponseListing("0", ListingByFeedChannelID, "10", "0", "0", "1", "10", "1", "20", "", "20");//MessageFeed
            GetAllFeedsSearch();
        }
        else if (value == "Deals") {
            var ListingByFeedChannelID = $("#user_FeedChannelID").val();
            var Matched = "0";
            GetResponseListing(ListingByFeedChannelID, "0", "10", "0", "0", "1", "10", Matched, "20", "", "0", "Deals Accepted");//Deals Accepted
            GetResponseListing(ListingByFeedChannelID, "0", "10", "0", "0", "1", "10", Matched, "21", "", "0", "Deals Rejected");//Deals Rejected
        }
        else if (value == "Setting") {
            var FeedChannelID = $("#user_FeedChannelID").val();
            Get_listing_response_preferences(FeedChannelID);
            $(".grapevine_Vehicles[value='Setting']").addClass("SaveSettingPreferences");
        }
    });
    $(document).on("click", ".OpenResponses", function () {
        var ListingByFeedChannelID = $("#user_FeedChannelID").val();
        var ListingID = $(this).attr("ListingID");
        GetResponseListing(ListingByFeedChannelID, "0", "10", ListingID, "0", "1", "10", "0", "", "", "0");//LikedListingonListing
    });
    $(document).on("click", ".OpenDeals", function () {
        var ListingByFeedChannelID = $("#user_FeedChannelID").val();
        var ListingID = $(this).attr("ListingID");
        var Matched = "0";
        GetResponseListing(ListingByFeedChannelID, "0", "10", ListingID, "0", "1", "10", Matched, "20", "", "0", "Deals Accepted");//Deals Accepted
        GetResponseListing(ListingByFeedChannelID, "0", "10", ListingID, "0", "1", "10", Matched, "21", "", "0", "Deals Rejected");//Deals Rejected
    });
    $(document).on("change", ".DealsOption", function () {
        var ListingByFeedChannelID = $("#user_FeedChannelID").val();
        var Matched = "0";
        var value = $(this).attr("value");
        if (value == "myoffer") {
            GetResponseListing("0", ListingByFeedChannelID, "10", "0", "0", "1", "10", Matched, "20", "", "0", "Offer Accepted");//Offer Accepted
            GetResponseListing("0", ListingByFeedChannelID, "10", "0", "0", "1", "10", Matched, "21", "", "0", "Offer Rejected");//Offer Rejected
        }        
    });
    $(document).on("change", ".responses_opt", function () {
        var value = $(this).attr("value");
        if (value == "TopPicks") {
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            GetVehicleListing(LoginFeedChannelID, "0", "0", "1", "1", "0", "", "0", "0", "0", "0", "0", "0");
        }
    });
    $(document).on("click", ".BindCategory", function () {
        ListingVehicleCategory();
    });
    $(document).on("click", ".BindVehicleModel", function () {
        var TextSearchModel = $("#TextSearchModel").val();
        var ListingTopicsIDList = $("#SelectVehicleTopicId option:selected").val();
        if (ListingTopicsIDList == "undefined" || ListingTopicsIDList == undefined || ListingTopicsIDList == "") {
            M.toast({ html: "Select Vehicle Category" }, 1000);
            return false;
        }
        BindVehicleModel(TextSearchModel, ListingTopicsIDList);
    });
    $(document).on("click", ".BindVehicleSettingTitle", function () {
        var TextSearchModel = $("#TextSearchSettingTitle").val();
        var ListingTopicPreferences = "";
        $(".SelectTopicPreferences:checked").each(function () {
            if (ListingTopicPreferences == "") {
                ListingTopicPreferences = $(this).attr("value");
            }
            else {
                ListingTopicPreferences = ListingTopicPreferences + "," + $(this).attr("value");
            }
        });
        if (ListingTopicPreferences == "") {
            M.toast({ html: "Select Topic" }, 1000);
            return false;
        }
        BindVehicleModel(TextSearchModel, ListingTopicPreferences);
    });
    $(document).on("change", ".SettingPrefrenceTitle", function () {
        var value = $(this).attr("value");
        $(".AppendTitlePrefrences").append("<div class='chip d-flex-inline alignv AppendTitle' value='" + value + "'><div>" + value+"</div> <i class='material-icons ml5px close'>close</i></div>")
        
    });
    $(document).on("change", ".SettingPrefrenceBrands", function () {
        var Text = $(this).attr("BrandName");
        var value = $(this).attr("BrandByFeedChannelID");
        $(".AppendBrandPrefrences").append("<div class='chip d-flex-inline alignv AppendBrands' value='" + value + "'><div>" + Text + "</div> <i class='material-icons ml5px close'>close</i></div>")

    });
    $(document).on("click", ".SelectModel", function () {
        var StockUnitName = $(this).attr("StockUnitName");
        var StockUnitVariantModel = $(this).attr("StockUnitVariantModel");
        var StockUnitID = $(this).attr("StockUnitID");
        var StockUnitVariantID = $(this).attr("StockUnitVariantID");
        var BrandLogo = $(this).attr("BrandLogo");
        var BrandbyFeedChannelID = $(this).attr("BrandbyFeedChannelID");
        var Model = StockUnitName + " " + StockUnitVariantModel;
        $("#VehicleModel").val(Model);
        $("#TextSearchModel").val(Model);
        $("#SearchFilterTitle").val(Model);
        $("#SearchFilterTitle").attr("StockUnitID", StockUnitID);
        $("#SearchFilterTitle").attr("StockUnitVariantID", StockUnitVariantID);
        $("#VehicleModel").attr("StockUnitID", StockUnitID);
        $("#VehicleModel").attr("StockUnitVariantID", StockUnitVariantID);
        $("#BrandLogoSrc").attr("src", BrandLogo);
        $("#SearchFilterBrand").attr("src", logo);
        var BrandbyFeedChannelID = $(this).attr("BrandbyFeedChannelID");
        $("#SearchFilterBrand").attr("BrandbyFeedChannelID", BrandbyFeedChannelID);
        $(".BindBrandlogo").attr("BrandbyFeedChannelID", BrandbyFeedChannelID);
        $("#saleoldproduct_search").modal("close");
    });
    function BindVehicleModel(SearchString, TopicIDList) {
        $http.get("/workplace/BindVehicleModel?SearchString=" + SearchString+"&TopicIDList=" + TopicIDList).then(function mySuccess(response) {
            $scope.VehicleModel = response.data;
        });
    }
    $(document).on("click", ".BindBrandlogo", function () {
        var BrandbyFeedChannelID = $(this).attr("BrandbyFeedChannelID");
        if (BrandbyFeedChannelID == undefined || BrandbyFeedChannelID == "") {
            BrandbyFeedChannelID = "0";
        }
        BindBrandlogo("3", "110", BrandbyFeedChannelID);
    });
    function BindBrandlogo(PageTypeID, PageCategoryID, BrandByFeedChannelID) {
        $http.get("/workplace/crm_get_feed_pages_type_category?PageTypeID=" + PageTypeID + "&PageCategoryID=" + PageCategoryID + "&BrandByFeedChannnelID=" + BrandByFeedChannelID).then(function mySuccess(response) {
            $scope.Brandlogo = response.data;
        });
    }
    $(document).on("click", ".Setbrandlogo", function () {
        if ($(this).prop("checked")) {
            var logo = $(this).attr("logo");
            var BrandByFeedChannelID = $(this).attr("BrandByFeedChannelID");
            $("#BrandLogoSrc").attr("src", logo);
            $("#BrandLogoSrc").attr("BrandByFeedChannelID", BrandByFeedChannelID);
            $("#SearchFilterBrand").attr("src", logo);
            $("#SearchFilterBrand").attr("BrandByFeedChannelID", BrandByFeedChannelID);
        }
    });
    function ListingVehicleCategory() {
        $http.get("/workplace/Getcrm_feed_ListTopic?FeedListCategoryID=3&LeafLevelOnly=0&TopLevelOnly=1&ParentTopicID=1806").then(function mySuccess(response) {
            $scope.Getcrm_feed_ListTopic = response.data;
            setTimeout(function () { $("#SelectVehicleTopicId").formSelect() }, 500);
            setTimeout(function () {
                dom_pxvalue();
            }, 1000);
            //$.each()
        });
    }
    $(document).on("click", ".SetForFilter", function () {
        var From = $(this).attr("From");
        $(".ApplyFilter").attr("ListingID", "0");
        $(".ApplyFilter").attr("From", From);
        $(".SearchTitle").html("Select Title");
        if (From == "Responses") {
            $(".SoldFilterShowHide").removeClass("hide");
        }
        else if (From == "Deals") {
            $(".SoldFilterShowHide").addClass("hide");
        }
    });
    $(document).on("click", ".SelectSearchListing", function () {
        var ListingID = $(this).attr("ListingID");
        var Image = $(this).find(".Image").attr("src");
        var ListingTitle = $(this).attr("ListingTitle");
        $(".ApplyFilter").attr("ListingID", ListingID);
        $(".SearchTitle").html(ListingTitle);
        $(".SearchImage").attr("src", Image);
        $("#saleoldproduct_searchtitle").modal("close");
    });
    $(document).on("click", ".ApplyFilter", function () {
        var ListingByFeedChannelID = $("#user_FeedChannelID").val();
        var ListingID = $(this).attr("ListingID");        
        var From = $(this).attr("From");
        var Matched = "0";
        if (From == "Responses") {
            if ($("#SoldFFilter").prop("checked")) {
                GetResponseListing(ListingByFeedChannelID, "0", "10", ListingID, "0", "1", "10", "0", "20", "", "0");//LikedListingonListing
            }
            else {
                GetResponseListing(ListingByFeedChannelID, "0", "10", ListingID, "0", "1", "10", "0", "", "", "0");//LikedListingonListing
            }
        }
        else if (From == "Deals") {
            GetResponseListing(ListingByFeedChannelID, "0", "10", ListingID, "0", "1", "10", Matched, "20", "", "0", "Deals Accepted");//Deals Accepted
            GetResponseListing(ListingByFeedChannelID, "0", "10", ListingID, "0", "1", "10", Matched, "21", "", "0", "Deals Rejected");//Deals Rejected    
            $("#saleoldproduct_dealsfilter").modal("close");
        }
        
    });
    $(document).on("click", ".SearchMyListings", function () {
        var ListingByFeedChannelID = $("#user_FeedChannelID").val();
        GetAllListing(ListingByFeedChannelID, "10", "0","0");
    });
    $(document).on("click", ".GetListing", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedListTopicID = $(this).attr("FeedListTopicID");
        var FeedListTopic = $(this).attr("FeedListTopic");
        GetVehicleListing(LoginFeedChannelID, "0", "0", "0", "1", FeedListTopicID, "", "0", "0", "0", "0", "0", "0");
        $(".ListTopicTitle").html(FeedListTopic);
        var ListingCount = $(this).attr("ListingCount");
        var text = ListingCount + " " + FeedListTopic;
        $(".VehicleCount").html(text);
    });
    $(document).on("click", ".GetMyListing", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedListTopicID = $(this).attr("FeedListTopicID");
        var FeedListTopic = $(this).attr("FeedListTopic");
        GetAllListing(LoginFeedChannelID, "10", "0", FeedListTopicID);
        $(".MyListTopicTitle").html(FeedListTopic);
        var ListingCount = $(this).attr("ListingCount");
        var text = ListingCount + " Listing";
        $(".MyListTopicTitleCount").html(text);
    });
    $(document).on("click", ".GetAllMyListing", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedListTopic = "All Listings";
        GetAllListing(LoginFeedChannelID, "10", "0", "0");
        $(".MyListTopicTitle").html(FeedListTopic);
        $(".MyListTopicTitleCount").html("");
    });
    $(document).on("click", ".SearchByFilterBrowse", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var ListingTopicID = "1807";
        var ListingTitle = $("#SearchFilterTitle").val();
        var BrandByFeedChannelID = $("#SearchFilterBrand").attr("BrandByFeedChannelID");
        var Pricefrom = $("#SearchPriceRangeFrom").val();
        var PriceTo = $("#SearchPriceRangeTo").val();
        var Vehicle_Condition = $("#SearchVehicleCondition option:selected").val();
        if (Vehicle_Condition == undefined || Vehicle_Condition == "null" || Vehicle_Condition == null) {
            Vehicle_Condition = "0";
        }
        var StockUnitID = $("#SearchFilterTitle").attr("StockUnitID");
        var StockUnitVariantID = $("#SearchFilterTitle").attr("StockUnitVariantID");
        GetVehicleListing(LoginFeedChannelID, "0", "0", "0", "1", ListingTopicID, ListingTitle, StockUnitID, StockUnitVariantID, BrandByFeedChannelID, Pricefrom, PriceTo, Vehicle_Condition);
    });
    function GetResponseListing(ListingByFeedChannelID, ResponseByFeedChannelID, ListingCategoryID, ListingID, ResponseByListingID, PageID, PageSize, Matched, ResponseStatusIDList, ResponseByResponseStatusIDList, MatchStatusID,Mode) {
        $http.get("/workplace/GetResponseListing?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingCategoryID=" + ListingCategoryID + "&ListingID=" + ListingID + "&ResponseByListingID=" + ResponseByListingID + "&ResponseStatusIDList=" + ResponseStatusIDList + "&ResponseByResponseStatusIDList=" + ResponseByResponseStatusIDList + "&PageID=" + PageID + "&PageSize=" + PageSize + "&Matched=" + Matched + "&MatchStatusID=" + MatchStatusID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (Mode == "Deals Accepted" || Mode == "Deals Rejected" || Mode == "Offer Accepted" || Mode == "Offer Rejected") {
                if (Mode == "Deals Accepted") {
                    $scope.DealsAccepted = response.data;
                }
                else if (Mode == "Deals Rejected"){
                    $scope.DealsRejected = response.data;
                }
                else if (Mode == "Offer Accepted") {
                    $scope.OfferAccepted = response.data;
                }
                else if (Mode == "Offer Rejected") {
                    $scope.OfferRejected = response.data;
                }
                setTimeout(function () {
                    dom_pxvalue();
                }, 1000);
            }
            else {
                if (Matched == "0") {
                    if (ResponseByFeedChannelID != "0") {
                        if (PageID == "1") {
                            $scope.LikedListingByYou = response.data;
                        }
                        else {
                            $scope.LikedListingByYou = $scope.LikedListingByYou.concat(response.data);
                        }
                    }
                    else {
                        if (PageID == "1") {
                            $scope.LikedYourListing = response.data;
                        }
                        else {
                            $scope.LikedYourListing = $scope.LikedYourListing.concat(response.data);
                        }
                    }
                    setTimeout(function () {
                        dom_pxvalue();
                    }, 1000);
                }
                else {
                    $scope.MatchedListing = response.data;
                    setTimeout(function () {
                        $('.datematchingcarousel').carousel({
                            fullWidth: true,
                            indicators: true,
                        });
                        $('.dropdown-trigger').dropdown();

                    }, 1000)
                    setTimeout(function () {
                        dom_pxvalue();
                    }, 1000);
                }
            }            
        });
    }

    function GetVehicleListing(LoginFeedChannelID, MyListingID, ListingID, TopPickFlag, PageID, ListingTopicID, ListingTitle, StockUnitID, StockUnitVariantID, BrandByFeedChannelID, Pricefrom, PriceTo, Vehicle_Condition) {
        if (ListingTitle == null || ListingTitle == "null" || ListingTitle == undefined) {
            ListingTitle = "";
        }
        if (BrandByFeedChannelID == null || BrandByFeedChannelID == "null" || BrandByFeedChannelID == undefined) {
            BrandByFeedChannelID = "0";
        }
        if (StockUnitID == null || StockUnitID == "null" || StockUnitID == undefined) {
            StockUnitID = "0";
        }
        if (StockUnitVariantID == null || StockUnitVariantID == "null" || StockUnitVariantID == undefined) {
            StockUnitVariantID = "0";
        }
        if (PriceTo == undefined || PriceTo == null || PriceTo == "" || PriceTo == "null" || PriceTo == "0") {
            PriceTo="100000000000000000";
        }
        if (Pricefrom == undefined || Pricefrom == null || Pricefrom == "" || Pricefrom == "null") {
            Pricefrom = "0";
        }
        var FeedChannelID = "0";
        //$http.get("/workplace/GetVehicleListing?LoginFeedChannelID=" + LoginFeedChannelID + "&MyListingID=" + MyListingID + "&ListingID=" + ListingID + "&TopPickFlag=" + TopPickFlag + "&PageID=" + PageID + "&ListingTopicID=" + ListingTopicID + "&ListingTitle=" + ListingTitle + "&StockUnitID=" + StockUnitID + "&StockUnitVariantID=" + StockUnitVariantID + "&BrandByFeedChannelID=" + BrandByFeedChannelID + "&Pricefrom=" + Pricefrom + "&PriceTo=" + PriceTo + "&Vehicle_Condition=" + Vehicle_Condition + "&IgnoreMyListings=1&OnlyNonExpiredListingID=1&IsPosted=1").then(function mySuccess(response) {

        $http.get("/workplace/GetVehicleListing?FeedChannelID=" + FeedChannelID + "&ListingCategoryID=10&ListingID=" + ListingID + "&PageID=" + PageID + "&ListingTopicID=" + ListingTopicID + "&ListingTitle=" + ListingTitle + "&StockUnitID=" + StockUnitID + "&StockUnitVariantID=" + StockUnitVariantID + "&BrandByFeedChannelID=" + BrandByFeedChannelID + "&Pricefrom=" + Pricefrom + "&PriceTo=" + PriceTo + "&Vehicle_Condition=" + Vehicle_Condition + "&IgnoreMyListings=1&OnlyNonExpiredListingID=1&IsPosted=1").then(function mySuccess(response) {

            if (TopPickFlag == "1") {
                if (PageID == "1") {
                    $scope.TopPicks = response.data;
                }
                else {
                    $scope.TopPicks._BindJobListingValueUnit = $scope.TopPicks._BindJobListingValueUnit.concat(response.data._BindJobListingValueUnit);
                }
                setTimeout(function () {
                    dom_pxvalue();
                }, 1000);
            }
            else {
                if (PageID == "1") {

                }
                $scope.VehicleListing = response.data;
            }

        });
    }
    function GetAllListing(ListingByFeedChannelID, ListingCategoryID, ListingID, ListingTopicID) {
        if (ListingTopicID == undefined || ListingTopicID == "") {
            ListingTopicID = "0";
        }
        $http.get("/workplace/GetAllListing?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=" + ListingCategoryID + "&ListingID=" + ListingID + "&ListingTopicID=" + ListingTopicID + "&IgnoreMyListings=0&OnlyNonExpiredListingID=0&IsPosted=0").then(function mySuccess(response) {
            if (ListingID == "0") {
                $scope.AllListing = response.data;
            }
            else {
                $scope.SingleListing = response.data;
            }
        });
    }
    function GetShareListing(ListingByFeedChannelID, ListingCategoryID, ListingID) {
        $http.get("/workplace/GetAllListing?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=" + ListingCategoryID + "&ListingID=" + ListingID).then(function mySuccess(response) {
            $scope.SingleVehicleDetail = response.data._BindJobListingValueUnit[0];
            var ListByFeedChannelID = $scope.SingleVehicleDetail.ListingByFeedChannelID;
            var user_FeedChannelID = $("#user_FeedChannelID").val();
            if (user_FeedChannelID == ListByFeedChannelID) {
                $(".UpdatesShowHide").addClass("hide");
            }
            else {
                $(".UpdatesShowHide").removeClass("hide");
            }
        });
    }
    $(document).on("click", ".SetUploadImage", function () {
           var Index = $(this).attr("Index");
        $("#saleoldproduct_addmedia").find("[Index]").each(function () {
            $("#saleoldproduct_addmedia").find("[Index]").addClass("hide");
        });
        $("#saleoldproduct_addmedia").find("[Index='" + Index + "']").removeClass("hide");
    });
    $(document).on("click", "#Getcurrentlocation", function (e) {
        window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
        ode_get_current_location();
    });
    function ode_get_current_location() {
        var ContactID = $("#customer_applicant").val();
        $.ajax({
            type: "Post",
            url: "/workplace/ode_get_current_location",
            data: { WebsiteID: "9", ContactID: ContactID, FeedChannelID: "0" },
            async: false,
            success: function (response) {
                var Data = response[0];
                var Locality = Data.Locality;
                var LocalityID = Data.LocalityID;
                var CityID = Data.CityID;
                var City = Data.City;
                var Address = Data.Address;
                var latitude = Data.latitude;
                var longitude = Data.longitude;
                $("#LocationAutoComplete").attr("Latitude", latitude);
                $("#LocationAutoComplete").attr("Longitude", longitude);
                $("#LocationAutoComplete").val(Address);
                $("#VehiclePlaceName").html(Address);
                initializeMap(latitude, longitude);
            },
            error: function (response) {
            }
        })
    }
    $(document).on("click", "#SaveVehicle", function () {
        var Mode = $(this).attr("Mode");
        var count = 0;
        var ListingId = "0";
        var FeedID = "0";
        if (Mode == "Edit") {
            ListingId = $("#SaveVehicle").attr("ListingID");
            FeedID = $("#SaveVehicle").attr("FeedID");
        }
        else {
            $("#saleoldproduct_addmedia").find(".ImageList").each(function () {
                if ($(this).hasClass("Image")) {
                    count = 1;
                }
            });
            if (count == 0) {
                M.toast({ html: "Select Image" }, 1000);
                return false;
            }
        }
        
        var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
        if (FeedChannelID == null || FeedChannelID == "" || FeedChannelID == "null" || FeedChannelID == undefined || FeedChannelID == "undefined") {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        if (urlParam("From") == "Create") {
            FeedChannelID = urlParam("FeedChannelID");
        }
        var ListingCategoryID = "10";
        var ListingHeadline = $("#ListingHeadline").val();
        var ListingTitle = $("#VehicleModel").val();
        if (ListingTitle == "") {
            M.toast({ html: "Enter Title." }, 1000);
            return false;
        }
        var ExpiryDate = "";
        var ScheduleDate = GetTodayDate();
        var Latitude = $("#LocationAutoComplete").attr("Latitude");
        if (Latitude == undefined) {
            Latitude = $("#Latitude").val();
        }
        var Longitude = $("#LocationAutoComplete").attr("Longitude");
        if (Longitude == undefined) {
            Longitude = $("#Longitude").val();
        }
        var Place = "";
        var PlaceName = "";
        var CheckInFlag = 0;

        var place_id = getplaceId(Latitude, Longitude, '', '', '', '', '');
        if (place_id == undefined) {
            place_id = 0;
        }
        var LocalityID = 0;
        var IsPosted = "0";
        //var Vehicle_Model = $("#VehicleModel").val();
        var Vehicle_Condition = $("#VehicleCondition option:selected").val();
        var Vehicle_Colour = $("#VehicleColor").val();
        var Vehicle_Registration = $("#VehicleRegistration").val();
        var Month = $("#VehicleMonth option:selected").val();
        var Year_of_Purchase = $("#VehicleYear option:selected").val();
        var TravelledDistance = $("#VehicleTravelledDistance").val();
        var LastInsurancePaidon = $("#VehicleLastInsurancePaidon").val();

        if (LastInsurancePaidon == "") {
            LastInsurancePaidon = GetTodayDate();
        }
        else {
            if (Mode == "Edit") {
                LastInsurancePaidon = LastInsurancePaidon.replace("/", "");
                LastInsurancePaidon = LastInsurancePaidon.replace("/", "");
                LastInsurancePaidon = LastInsurancePaidon.split(" ");
                var index = LastInsurancePaidon[0];
                if (index < 10) {
                    index = "0" +index;
                }
                var Date = LastInsurancePaidon[1];
                if (Date < 10) {
                    Date = "0" + Date;
                }
                LastInsurancePaidon = LastInsurancePaidon[2] + "-" + index + "-" + Date;
            }
            else {
                LastInsurancePaidon = LastInsurancePaidon.replace(",", "");
                LastInsurancePaidon = LastInsurancePaidon.split(" ");
                var index = jQuery.inArray(LastInsurancePaidon[0].trim(), month);
                index = index + 1;
                if (index < 10) {
                    index = "0" + (index);
                }
                LastInsurancePaidon = LastInsurancePaidon[2] + "-" + index + "-" + LastInsurancePaidon[1];
            }
            
        }
        var ListingValueFrom = $("#VehicleListingValueFrom").val();
        var Negotiable = $("#VehicleNegotiable").prop("checked");
        if (Negotiable == true) {
            Negotiable = "1";
        }
        else {
            Negotiable = "0";
        }
        var ListingDescription = $("#VehicleSalesPitch").val();
        var ListingTopicsIDList = $("#SelectVehicleTopicId option:selected").val();
        var BrandByFeedChannelID = $("#BrandLogoSrc").attr("BrandByFeedChannelID");
        var StockUnitID = $("#VehicleModel").attr("StockUnitID");
        var StockUnitVariantID = $("#VehicleModel").attr("StockUnitVariantID");
        if (StockUnitID == undefined || StockUnitID == "") {
            StockUnitID = "0";
        }
        if (StockUnitVariantID == undefined || StockUnitVariantID == "") {
            StockUnitVariantID = "0";
        }
        $.ajax({
            type: "POST",
            url: "/workplace/SaveVehicle",
            data: {
                ListingId: ListingId, FeedID: FeedID, FeedChannelID: FeedChannelID, ListingCategoryID: ListingCategoryID, ListingTitle: ListingTitle, ListingHeadline: ListingHeadline,
                ResponseContactFeedChannelID: FeedChannelID,  ExpiryDate: ExpiryDate, ScheduleDate: ScheduleDate,  Longitude: Longitude,
                Latitude: Latitude, LocalityID: LocalityID, Place: Place, place_id: place_id, CheckInFlag: CheckInFlag, PlaceName: PlaceName, IsPosted: IsPosted,
                Vehicle_Colour: Vehicle_Colour, Vehicle_Condition: Vehicle_Condition, Vehicle_Registration: Vehicle_Registration, Month: Month,
                Year_of_Purchase: Year_of_Purchase, TravelledDistance: TravelledDistance, LastInsurancePaidon: LastInsurancePaidon, ListingValueFrom: ListingValueFrom, Negotiable: Negotiable,
                ListingDescription: ListingDescription, ListingTopicsIDList: ListingTopicsIDList,
                StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID, BrandByFeedChannelID: BrandByFeedChannelID
            },
            async: false,
            success: function (response) {
                if (response.ListingId != null && response.FeedID != null) {
                    M.toast({ html: "Details Saved." }, 1000);
                    UpdateVehiclePic(response.FeedID, ListingId);
                    if (Mode == "Edit") {
                        UpdateTheJobActivityDetails(FeedID, ListingId);
                    }
                }
                else {
                    M.toast({ html: "Something Went Wrong." }, 1000);
                }
            },
            error: function (data) {
                alert("Something Wrong...");

            }
        });
    });
    //$(document).on("click", ".PostVehicleListing", function (e) {
    //    var ListingID = $(this).attr("ListingID");
    //    var ActionId = $(this).attr("ActionId");
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_update_feed_listing_for_job",
    //        data: { ListingID: ListingID, ActionId: ActionId },
    //        success: function (data) {
    //            M.toast({ html: "Vehicle Posted." }, 1000);
    //            var ListingByFeedChannelID = $("#user_FeedChannelID").val();
    //            GetAllListing(ListingByFeedChannelID, "10", "0", "0");
    //        }
    //    });
    //    e.stopImmediatePropagation();
    //});
    $(document).on("click", ".PostVehicleListing", function (e) {
        var ListingID = $(this).attr("ListingID");
        var ActionId = $(this).attr("ActionId");
        var Active = "1";
        crm_update_feed_listing_for_job(ListingID, ActionId, Active, "", "", "");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".ExpireListing", function (e) {
        var ListingID = $(this).attr("ListingID");
        var ActionId = $(this).attr("ActionId");
        var Active = "0";
        crm_update_feed_listing_for_job(ListingID, ActionId, Active, "", "", "");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".StartStopOfferListing", function (e) {
        var ListingID = $(this).attr("ListingID");
        var ActionId = $(this).attr("ActionId");
        var Active = $(this).attr("Active");
        crm_update_feed_listing_for_job(ListingID, ActionId, Active, "", "", "");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SetRenew", function (e) {
        var ListingID = $(this).attr("ListingID");
        $(".RenewListing").attr("ListingID", ListingID);
    });
    $(document).on("click", ".RenewListing", function (e) {
        var ListingID = $(this).attr("ListingID");
        var RenewScheduleDate = $("#RenewScheduleDate").val();
        var RenewExpiryDate = $("#RenewExpiryDate").val();
        var ExpiryStatus = $("#ListingExpiryStatusRenew").prop("checked");
        if (ExpiryStatus == true) {
            ExpiryStatus = "1";
        }
        else {
            RenewExpiryDate = "";
            ExpiryStatus = "0";
        }
        var ActionId = "5";
        crm_update_feed_listing_for_job(ListingID, ActionId, "1", RenewScheduleDate, RenewExpiryDate, ExpiryStatus);
        $("#RenewListing").modal("close");
    });
    function crm_update_feed_listing_for_job(ListingID, ActionId, Active, RenewScheduleDate, RenewExpiryDate, ExpiryStatus) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_listing_for_job",
            data: { ListingID: ListingID, ActionId: ActionId, Active: Active, RenewScheduleDate: RenewScheduleDate, RenewExpiryDate: RenewExpiryDate, ExpiryStatus: ExpiryStatus },
            success: function (data) {
                M.toast({ html: "Listing Updated." }, 1000);
                //var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
                var ListingByFeedChannelID = $("#user_FeedChannelID").val();
                GetAllListing(ListingByFeedChannelID, "10", "0", "0");
            }
        });
    }
    $(document).on("change", "#VehicleImage1", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage2", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage3", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage4", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage5", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage6", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage7", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage8", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", "#VehicleImage9", function () {
        var Index = $(this).attr("Index");
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).parent().addClass("Image");
        $("#VehicleImageSection").find(".SetUploadImage[Index='" + Index + "']").find(".ImageVehiclesrc").attr("src", URL.createObjectURL(files[0]));
    });

    function UpdateVehiclePic(FeedID, ListingId) {
        $("#saleoldproduct_addmedia").find(".ImageList").each(function () {
            if ($(this).hasClass("Image")) {
                var Index = $(this).attr("Index");
                var From = "#VehicleImage" + Index;
                var fileUpload = $(From).get(0);
                var FileName = "";
                var files = fileUpload.files;
                if (files.length > 0) {
                    if (window.FormData !== undefined) {
                        // Create FormData object
                        var fileData = new FormData();

                        // Looping over all files and add it to FormData object
                        for (var i = 0; i < files.length; i++) {
                            fileData.append(files[i].name, files[i]);

                            FileName = files[i].name;
                        }
                        $.ajax({
                            url: "/workplace/SendFileToFTPByUser?FolderPath=" + FeedID + "&website_id=9&FileName=" + FileName,
                            type: "POST",
                            contentType: false, // Not to set any content header
                            processData: false, // Not to process data
                            data: fileData,
                            success: function (result) {
                                $.ajax({
                                    cache: false,
                                    type: "POST",
                                    url: '/workplace/UploadJobImages?FeedID=' + FeedID + '&type=1&ObjectSourceID=2&ListingId=' + ListingId,
                                    data: fileData,
                                    processData: false,
                                    contentType: false,
                                    complete: function (data) {
                                    }
                                });
                            },
                            error: function (err) {
                            }
                        });
                    }
                }
            }
        });

    }
    $(document).on("click", ".OpenMap", function (e) {
            var Longitude = $(this).attr("Longitude");
            var Latitude = $(this).attr("Latitude");
            var City = $(this).attr("City");
            var Locality = $(this).attr("Locality");
            if (Longitude != "" && Longitude != "0" && Longitude != undefined && Latitude != "" && Latitude != "0" && Latitude != undefined) {
                initializeMap(Latitude, Longitude);
            }
            else if (City != "" && City != "0" && City != undefined) {
                var Latitude = $("#Latitude").val();
                var Longitude = $("#Longitude").val();
                initializeMap(Latitude, Longitude);
            }
            else if (Locality != "" && Locality != "0" && Locality != undefined) {
                var Latitude = $("#Latitude").val();
                var Longitude = $("#Longitude").val();
                initializeMap(Latitude, Longitude);
            }
            else {

                $.ajax({
                    type: "GET",
                    url: "/workplace/GetCurrentLocationProgram",
                    data: {},
                    async: false,
                    success: function (response) {

                    }
                });
                var Latitude = $("#Latitude").val();
                var Longitude = $("#Longitude").val();
                initializeMap(Latitude, Longitude);
            }
            $("#MapPartial").modal("open");
        });
    function GetTodayDate() {
            var tdate = new Date();
            var dd = tdate.getDate(); //yields day
            var MM = tdate.getMonth() + 1; //yields month
            var yyyy = tdate.getFullYear(); //yields year
            if (parseInt(dd) < 10) {
                dd = "0" + dd;
            }
            if (parseInt(MM) < 10) {
                MM = "0" + MM;
            }
            var currentDate = yyyy + "-" + (MM) + "-" + dd;

            return currentDate;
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
    function getplaceId(Latitude, Longitude, Place, FeedID, LocalityID, CheckInFlag, PlaceName) {
            var Place_ID = "";
            $.ajax({
                type: "POST",
                url: "/workplace/GetPlaceID",
                data: { Latitude: Latitude, Longitude: Longitude, Place: Place, FeedID: FeedID, LocalityID: LocalityID, CheckInFlag: CheckInFlag, PlaceName: PlaceName },
                async: false,
                beforeSend: function () {
                },
                success: function (response) {
                    Place_ID = response;
                },
                error: function (data) {
                    alert("Something Went Wrong...");
                }
            });
            return Place_ID;
    }

    $(document).on("click", ".gotoMessage", function () {
        $(".pageloader").removeClass("showloader");
        var FeedChannelLogo = $(this).attr("FeedChannelLogo");
        var FeedChannelGroupID = $(this).attr("FeedChannelGroupID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        var participanttypeid = $(this).attr("participanttypeid");
        var FeedChannelBanner = $(this).attr("FeedChannelBanner");
        var User_FeedChannelID = $("#user_FeedChannelID").val();
        var isBlocked = $(this).attr("isBlocked");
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
        $http.get("/workplace/GetUserInfo?ContactID=" + FeedChannelGroupID).then(function mySuccess(response) {
            $scope.GetUserDetails = response.data;
        });
        crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);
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
            //$(".BlockHtmlPopUp").html("Unblock");
            $($(".BlockChatUserForMessage")[0]).attr("block", "Unblock");
            $($(".BlockChatUserForMessage")[0]).html("Unblock");
            $(".BlockChatUserForMessage[block='Report_Block']").addClass("hide");
        }
        GetChatBackground(User_FeedChannelID);
        GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);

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
        var MuteNotificationStatus = MuteNotification(User_FeedChannelID, "4", FeedChannelID, "0", "0");
        if (MuteNotificationStatus.FeedChannelNotificationScopeID == "5") {
            $(".MuteNotificationInfo").prop("checked", true);

        }
        else {
            $(".MuteNotificationInfo").prop("checked", false);

        }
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
        //pubnub.subscribe({ channels: [FeedChannelID], withPresence: true });
        //pubnub.subscribe({ channels: [User_FeedChannelID], withPresence: true });
        $("#typingstatus").addClass("d-none");
        $(".PostFloat_Participant").hide();
        pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
        var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID + "#Intent;scheme=https";
        //href = href.replace("getcontacts", "getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID);
        $(".SendContactToUser").attr("href", href);
        GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
        $("#teammessages").modal("open");
        var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
        if (isBlocked == 0) {
            getOnlineStatus(pubnubchannel, FeedChannelID);
        }
        //window.location.href = "/workplace/Post_Feed?FeedChannelID=0&Page=Profile&ContactID=" + Applicant_ID + "&backpage=" + window.location.href.replace(/#!/g, "").replace("?ParticipantTypeID=" + ParticipantTypeID, "").replace(/&/g, "!") + "&ParticipantTypeID=" + ParticipatTypeID;

    });
    function crm_get_feed_getcommongroups(FeedChannelID1, FeedChannelID2) {
        $http.get("/workplace/crm_get_feed_getcommongroups?FeedChannelID1=" + FeedChannelID1 + "&FeedChannelID2=" + FeedChannelID2).then(function mySuccess(response) {
            $scope.GroupsInCommon = response.data;
        })
    }
    function GetChatBackground(FeedChannelID) {
        $http.get("/workplace/crm_get_Feed_Wallpaper?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.WallpaperLiberary = response.data;
            if (response.data.length > 0) {
                if (response.data[0].WallpaperType == "Image") {

                    $("#teammessages").css("background", "url('" + response.data[0].ImageFilePath + "')");
                }
                else if (response.data[0].WallpaperType == "Solid") {
                    //$("#teammessages").removeAttr("background-img");
                    $("#teammessages").css("background", response.data[0].ColorCode);
                }
                else if (response.data[0].WallpaperType == "Transparent") {
                    $("#teammessages").css("background", "none");
                }
                else if (response.data[0].WallpaperType == "No Wallpaper") {
                    //$("#teammessages").css("background", "url(../images/msgbg.png)");
                }
            }

        });

    }
    function GetAllFeedLabels(LabelGroupID, FeedChannelID, FeedTypeiD, LoginFeedChannelID) {
        $http.get("/workplace/GetAllFeedLabels?LabelGroupID=" + LabelGroupID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&FeedTypeiD=" + FeedTypeiD).then(function mySuccess(response) {
            $scope.AllFeedLabel = response.data;
        })
    }
    function MuteNotification(LoginFeedChanneLID, HomePageButtonID, FeedChannelID, FeedChannelNotificationScopeID, Minutes) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Update_feed_Notificaiton_settings",
            data: { LoginFeedChanneLID: LoginFeedChanneLID, HomePageButtonID: HomePageButtonID, FeedChannelID: FeedChannelID, FeedChannelNotificationScopeID: FeedChannelNotificationScopeID, Minutes: Minutes },
            async: false,
            success: function (response) {
                if (FeedChannelNotificationScopeID == "0") {
                    result = response;
                }

            }
        });
        return result;
    }
    function GetAllMessages(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, type) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllMessages",
            data: { FeedChannelID: FeedChannelID, SearchID: SearchID, PageNo: PageNo, SearchString: SearchString, CustomFriendListID: CustomFriendListID, FeedID: FeedID },
            //async: false,
            success: function (response) {
                result = response;
                if (PageNo != "1") {
                    if (response != "No Record") {
                        $("#AllMessages msgloader").remove();
                        $("#AllMessages").prepend(response);
                        clearTimeout(onscrollmsgload_clear);
                        var onscrollmsgload_clear = setTimeout(function () {
                            $("#teammessages").removeClass("onscrollmsgloading bottomloader");
                            $("#teammessages").removeClass("msgdataloaded");
                        }, 1000);
                        $(".w100_parent").parent().addClass("w100");
                    }

                }
                else {
                    if (FeedID != "0") {
                        if (type == "Reply") {
                            $("#AllMessages").prepend(response);
                        }
                        else {
                            $("#InfoMessage").html(response);
                            $(".w100_parent").parent().addClass("w100");
                        }

                    }
                    else {
                        $("#AllMessages").html(response);
                        $(".w100_parent").parent().addClass("w100");

                    }
                }
                if (!$("#teammessages").hasClass("msgdataloaded")) {
                    $("#teammessages").addClass("msgdataloaded");

                }
                BindJsForHold();
                //MessageFeedLocation();
                setTimeout(function () {
                    seemoretext()
                    dom_pxvalue();
                    $('.materialboxed').materialbox();
                }, 500)
            }
        })

        return result;


    }
    function BindJsForHold() {
        setTimeout(background_img, 100);
        $(function () {

            $(".chatmessage .msg").bind("taphold", tapholdHandler);

            function tapholdHandler(event) {
                $(this).removeClass("msgtouch");
                $(this).find(".msgtouchshadow").remove();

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
    function getOnlineStatus(Channel, FeedChannelID) {
        var UserOnlineOnChat = 0;
        pubnub.hereNow({
            channels: [globalChannel, Channel],
            includeUUIDs: true,
            includeState: true
        },
            (status, response) => {
                var result = response.channels[globalChannel];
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
                    $("#typingstatus").show();
                    $("#typingstatus").html("Online");
                    $(".MessageBoxUserProfilePic").addClass(onlinechatclass);
                    $(".MessageBoxUserProfilePic").removeClass("border1pxfff");
                }
                else {
                    $("#typingstatus").hide();
                    $("#typingstatus").html("");
                    $(".MessageBoxUserProfilePic").removeClass(onlinechatclass);
                    $(".MessageBoxUserProfilePic").addClass("border1pxfff");
                }
            });

    }
    //$(document).on("click", "#SendMessage", function (e) {
    //    $("#SendMessage").addClass("disabled");

    //    PostFeed("SendMessage");

    //    e.stopImmediatePropagation();
    //});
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
    function PostFeed(SendType, userPlace, userLocalityID, userLatitude, userLongitude) {
        var TextMessage = $("#TextMessage").val();

        var FeedID = $("#TextMessage").parent().find(".s_r_msgbox").attr("FeedID");
        var User_FeedChannelID = $("#user_FeedChannelID").val();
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

            // SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage);
            $("#TextMessage").val("");
            $(".s_r_replybox").remove();
        }
        else if (SendType == "CurrentLocation") {
            FeedID = get_sequence_FeedID(1);
            crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1");

            var Place = $("#user_address").val();
            var LocalityID = GetLocalityID(Place);
            var Latitude = $("#Latitude").val();
            var Longitude = $("#Longitude").val();
            var PlaceID = GetPlaceID(Latitude, Longitude);
            if (LocalityID == null || LocalityID == undefined || LocalityID == "") {
                LocalityID = "0";
            }
            Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, PlaceID, "1", "");
            if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {

                SendMessage(pubnubchannel, "Location", FeedID);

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

            Insert_FeedLocation(FeedID, userPlace, userLatitude, userLongitude, userLocalityID, PlaceID, "1", "");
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
    function Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, PlaceID, CheckInFlag, PlaceName) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_location",
            data: { FeedID: FeedID, Longitude: Longitude, Latitude: Latitude, LocalityID: LocalityID, Place: Place, PlaceID: PlaceID, CheckInFlag: CheckInFlag, PlaceName: PlaceName },
            async: false,
            success: function (response) {
            }
        })
    }
    function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID, IsPosted) {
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
                    , IsPosted: IsPosted, ActivityID: ActivityID, ListingID: ListingID, CustomFriendListID: CustomFriendListID, FeedID: FeedID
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
                            GetAllMessages("0", "0", "1", "", CustomFriendListID, "0");

                        }
                    }
                }
            })
            resolve(FeedID);
        })
    }

    function Insert_Crm_Feed_Share(FeedID, FeedChannelID, ShareText, VisibilityID, VisibilitySpecificFriendList) {


        var VisibilityExceptFriendList = "";
        var CustomFriendListID = "";


        $.ajax({
            type: "GET",
            url: "/workplace/Insert_Crm_Feed_Share",
            data: { FeedID: FeedID, ShareText: ShareText, FeedChannelID: FeedChannelID, VisibilityID: VisibilityID, VisibilityExceptFriendList: VisibilityExceptFriendList, VisibilitySpecificFriendList: VisibilitySpecificFriendList, CustomFriendListID: CustomFriendListID, IsMessageFeed: "1" },
            async: false,
            success: function (response) {
                var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
                if (CustomFriendListID != undefined) {
                    FeedChannelID = "0";
                }
                GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
            }
        });
    }
    function SendMessage(pubnubchannel, url, FeedID) {
        var value = "";
        if (url.trim() != "") {
            value = url;
        }
        else {
            value = input.value;
        }
        pubnub.subscribe({ channels: [pubnubchannel], withpresence: true });
        pubnub.publish({
            message: FeedID + "~" + value,
            channel: pubnubchannel,
            storeinhistory: true,
            ttl: 24
        });
        pubnub.signal({
            channel: globalChannel,
            message: "#600." + FeedID + "~" + value + "." + pubnubchannel.replace(".", "!")
        });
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
                data: {
                    User_FeedChannelID: User_FeedChannelID,
                    FeedChannelID: FeedChannelID, Message: Message,
                    Type: type, FeedID: FeedID,
                    ParticipantTypeID: ParticipantTypeID,
                    FeedChannel_Name: FeedChannel_Name,
                    CustomListID: CustomListID,
                    NotificationImage: NotificationImage, Title: Title
                },
                //async: false,
                success: function (response) {

                }
            });
            resolve(true);
        })


    }
    $(document).on("click", ".ShareVehicle", function () {
        var FeedID = $(this).attr("FeedID");
        var ListingID = $(this).attr("ListingID");
        $(".ShareFeed").attr("FeedID", FeedID);
        $(".SelectSharePostToEntities").attr("ListingID", ListingID);
        $(".ShareVehicleMoreOption").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/Vehicles?ListingID=" + ListingID + "&From=Share#Intent;scheme=https;");
    });
    $(document).on("click", ".ShareFeed", function (e) {
        GetAllSuggested("", "1");
        e.stopImmediatePropagation();
    });
    $(window).scroll(function (e) {


        if ($(".friendscroll_event").hasClass("active")) {
            var windowheight = $(window).height();
            var documentheight = $(document).height();
            var scrolltop = $(window).scrollTop();

            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $("#friends").find(".RemoveFriendDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    GetAllSuggested("", PageNo);
                }
            } else {
            }

        }
    });
    function GetAllSuggested(from, PageNo) {
        $http.get("/workplace/GetAllSuggestedFriends?PageNo=" + PageNo).then(function mySuccess(response) {
            if (from == "HomePage") {
                if (PageNo == "1") {
                    $scope.GetAllSuggestedFriendsHomePage = response.data;
                }
                else {
                    refreshsuggested = 0;
                    $("body").removeClass("bottomloader");
                    $scope.GetAllSuggestedFriendsHomePage._SuggestedFriends = $scope.GetAllSuggestedFriendsHomePage._SuggestedFriends.concat(response.data._SuggestedFriends);
                }

                setTimeout(function () {
                    dom_pxvalue();
                }, 1000)
            }
            else {
                if (PageNo == "1") {
                    $scope.GetAllSuggestedFriends = response.data;
                }
                else {
                    refreshsuggested = 0;
                    $("body").removeClass("bottomloader");
                    $scope.GetAllSuggestedFriends._SuggestedFriends = $scope.GetAllSuggestedFriends._SuggestedFriends.concat(response.data._SuggestedFriends);
                }
            }


        });
    }
    $(document).on("keyup", ".txtSelectShareToEntitiesFilter,.SelectSharePostToEntitiesFilter", function () {
        var ParticipantTypeID = $(this).next().attr("ParticipantTypeID");
        var ParticipantName = $(this).next().attr("ParticipantName");
        var From = $(this).next().attr("From");
        var type = $(this).next().attr("type");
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
            else {
                $(".SharePostTitle").html("");
            }
        }
        var FeedTypeID = "0";
        if (ParticipantTypeID == "0") {
            FeedTypeID = "1";
        }
        var SearchString = "";
        if (type == "filter") {
            SearchString = $(this).val();
        }
       
       GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, "1", SearchString, "1", "20");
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
        else if (From == "Dating" || From == "RealState" || From == "Offers" || From == "Vehicle" || From == "Jobs") {
            var ListingID = $(this).attr("ListingID");
            $(".DatingMessageSend").attr("ListingID", ListingID)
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
            else {
                $(".SharePostTitle").html("");
            }
        }
        var FeedTypeID = "0";
        if (ParticipantTypeID == "0" && ParticipantName.trim() != "Message" && ParticipantName.trim() != "Share On Messages") {
            FeedTypeID = "1";
        }
        var SearchString = "";
        if (type == "filter") {
            SearchString = $(this).prev().val();
        }
        $("#sharepostwithother").attr("FeedTypeID", FeedTypeID);
        $("#sharepostwithother").attr("ParticipantTypeID", ParticipantTypeID);
        $("#sharepostwithother").attr("ParticipantName", ParticipantName);
        $("#sharepostwithother").attr("From", From);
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
        //GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, "1", SearchString, "1", "20");
        e.stopImmediatePropagation();
    });
    var refreshsuggested = 0;
    $("#onfriendstimeline,#sharepostwithother").scroll(function (e) {
        var windowheight = $(this).height();
        var searchfriends = $(this).attr("SearchType");
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $(this).scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $(this).find(".ShareToEntity").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                var ParticipantTypeID, From, ParticipantName, FeedTypeID
                if ($("#sharepostwithother").hasClass("open")) {
                    FeedTypeID = $("#sharepostwithother").attr("FeedTypeID"),
                        ParticipantTypeID = $("#sharepostwithother").attr("ParticipantTypeID"),
                        ParticipantName = $("#sharepostwithother").attr("ParticipantName"),
                        From = $("#sharepostwithother").attr("From", From);
                }
                else {
                    ParticipantTypeID = $("#ShareToPostHeader").attr("ParticipantTypeID"), ParticipantName = $("#ShareToPostHeader").html().trim(),
                        From = $("#ShareToPostHeader").attr("From"), FeedTypeID = $("#ShareToPostHeader").attr("FeedTypeID");
                }
                GetAllSharePostToEntities(ParticipantTypeID, ParticipantName, From, FeedTypeID, "1", "", PageNo, "20");
            }
        }
    });

    function GetAllSharePostToEntities(ParticipantTypeID, ShareToPostHeader, From, FeedTypeID, WhereOneCanPostOnly, SearchString, PageNo, PageSize) {
        $http.get("/workplace/GetSharePostToEntities?ParticipantTypeID=" + ParticipantTypeID + "&Type=" + From + "&FeedTypeID=" + FeedTypeID + "&WhereOneCanPostOnly=" + WhereOneCanPostOnly + "&SearchString=" + SearchString + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
            if (From == "Share") {
                $scope.ShareToEntity = response.data;
                //$("#ShareToEntity").html(response);
                $(".pageloader").removeClass("showloader");
                $(".sharepost_popup").attr("IsMessageFeed", FeedTypeID);
                if (ShareToPostHeader == "Share On Messages") {
                    FeedTypeID = "1";
                }
                $("#ShareToEntity").attr("FeedTypeID", FeedTypeID);
            }
            else {
                refreshsuggested = 0;
                if (PageNo == "1") {
                    $scope.SharePostToEntities = response.data;
                }
                else {
                    $scope.SharePostToEntities._Feed_Channel_List = $scope.SharePostToEntities._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                }

                $("#TaggedShareToEntity").html("");
                $("#onfriendstimeline").modal("open");
                $(".pageloader").removeClass("showloader");
                // $("#SharePostToEntities").html(response);
                $("#ShareToPostHeader").html(ShareToPostHeader);
                if (ShareToPostHeader == "Message") {
                    FeedTypeID = "1";
                }
                $("#ShareToPostHeader").attr("ParticipantTypeID", ParticipantTypeID);
                $("#ShareToPostHeader").attr("FeedTypeID", FeedTypeID);
                $("#ShareToPostHeader").attr("From", From);
                $("#ShareToPostHeader").attr("WhereOneCanPostOnly", WhereOneCanPostOnly);
            }
        });
    }
    function get_sequence_FeedID(SequenceID) {
        var FeedID = "";
        $.ajax({
            type: "GET",
            url: "/workplace/get_sequence_FeedID",
            async: false,
            data: { SequenceID: SequenceID },
            success: function (response) {
                FeedID = response;
            }
        });
        return FeedID;
    }
    $(document).on("click", ".DatingMessageSend", function (e) {
        var ListingID = $(this).attr("ListingID");
        var TextMessage = "https://www.grapevine.work/workplace/Vehicles?ListingID=" + ListingID + "&From=Share";
        var FeedObjectTypeID = "15";
        var FeedByID = "1";
        var FeedVisibilityID = "4";
        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = "";
        var Type = "MeesageFeed";
        var ParticipantTypeID = "1";
        var FeedID = get_sequence_FeedID(1);
        $("#onfriendstimeline").find(".ShareToEntity:checked").each(function () {
            var FeedChannelID = $(this).attr("FeedChannelID");
            crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", "", FeedID, "1");
        });
    });


    //Media
    $(document).on("click", ".SetValueMedia", function () {
        var FeedID = $(this).attr("FeedID");
        var ListingId = $(this).attr("ListingId");
        $("#UploadVehiclePics").attr("FeedID", FeedID);
        $("#UploadVehiclePics").attr("ListingId", ListingId);
        $("#SendImages").attr("ListingId", ListingId);
        $("#PostSpinVideo").attr("ListingId", ListingId);
    });
    $(document).on("change", "#UploadVehiclePics", function () {
        var name = [];
        var path = [];
        $(".BigImageShow").html("");
        $(".sliderimgshow").html("");
        var id = $(this).attr("id");

        $("#SendImages").attr("UploadTo", "Story");


        for (var i = 0; i < $(this).get(0).files.length; ++i) {
            name.push($(this).get(0).files[i].name);
            path.push(URL.createObjectURL(event.target.files[i]));
            draimgbig(URL.createObjectURL(event.target.files[i]));
            if (i == 0) {
                $(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
            }
            $(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");

            $(".showon_galleryimgscreen > img:first-child").addClass("active");
            //$(".useruploadpic").attr("src", path[i]);
        }
        $("#SendImages").attr("UploadTo", "VehiclePhoto");
        var FeedID = $(this).attr("FeedID");
        var ListingId = $(this).attr("ListingId");
        $("#SendImages").attr("ListingId", ListingId);
        $("#SendImages").attr("FeedID", FeedID);
        $("#gallerysendpick").modal("open");

    });
    $(document).on("click", "#SendImages", function (e) {
        var TextMessage = $("#ImageText").html().trim();
        TextMessage = TextMessage.replace("<p><br></p>", "");
        var User_FeedChannelID = $("#user_FeedChannelID").val();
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
        //if (UploadTo == "Story" || UploadTo == "StoryWithMusic" || UploadTo == "StoryWithPoll") {
        //    FeedChannelID = User_FeedChannelID;
        //    TextMessage = "";
        //    FeedVisibilityID = "7";
        //    FeedByContactid = $("#customer_applicant").val();
        //    pubnubchannel = "";
        //    isPosted = "1";
        //    IsMessageFeed = "0";
        //}
        //if (UploadTo == "Story" || UploadTo == "StoryWithMusic" || UploadTo == "StoryWithPoll") {
            FeedChannelID = User_FeedChannelID;
            TextMessage = "";
            FeedVisibilityID = "3";
            FeedByContactid = $("#customer_applicant").val();
            pubnubchannel = "";
            isPosted = "1";
        IsMessageFeed = "0";
        var ListingID = $(this).attr("ListingId");
        //}
        if (UploadTo != "StoryWithPoll") {
            crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", IsMessageFeed, "File", "0", ListingID, CustomListID, FeedID, isPosted, "0");
        }
        else {
            var ScheduledDatetime = new Date();

            var StartDate = ScheduledDatetime.toShortFormat();

            var FormatAmPm = formatAMPM(ScheduledDatetime);
            StartDate = StartDate + " " + FormatAmPm;


            var ExpiryDateTime = ScheduledDatetime.addDays(3);

            var EndTime = ExpiryDateTime.toShortFormat();

            var EndTimeFormatAmPm = formatAMPM(ExpiryDateTime);
            EndTime = EndTime + " " + EndTimeFormatAmPm;
            var top = $(".grpvStoryPollbox").css("top");
            var left = $(".grpvStoryPollbox").css("left");
            var ActivityQuestion = $("#gallerysendpick").find(".grpvStoryPollbox .grpv_pollquestion").html();

            setTimeout(function () {
                var ActivityDescription = dom_value(top.replace("px", "")) + "," + dom_value(left.replace("px", ""))



                insert_Feed_Poll_story(FeedChannelID, "1", ActivityDescription, "", "0", "", "0.00",
                    StartDate, EndTime, "0", "0", FeedVisibilityID, "",
                    "", "0", "0", "", "", "", "",
                    ActivityQuestion, "0", "", "1", "0", "", "1",
                    "0", "", "", FeedID);
            }, 1)
        }


        var url = uploadfiles(FeedID, FeedChannelID, "Image", pubnubchannel);

        if (UploadTo == "Story" || UploadTo == "StoryWithPoll" || UploadTo == "VehiclePhoto" || UploadTo == "VehicleAudio") {
            crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
        }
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

    $(document).on("click", ".storycamera", function () {
        var TextMessage = "";
        if ($(this).hasClass("cameraMode_video")) {
            return;
        }
        var UploadTo = $(this).attr("UploadTo");


        var User_FeedChannelID = $("#user_FeedChannelID").val();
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
        if (UploadTo == "Story") {
            FeedChannelID = User_FeedChannelID;
            TextMessage = "";
            FeedVisibilityID = "7";
            FeedByContactid = $("#customer_applicant").val();
            pubnubchannel = "";
            isPosted = "1";
        }
        crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
            Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", "0", CustomListID, FeedID, isPosted);

        if (UploadTo == "Story") {
            crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
        }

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
    //$(document).on("click", "#SendImages", function (e) {
    //    var TextMessage = $("#ImageText").html().trim();
    //    TextMessage = TextMessage.replace("<p><br></p>", "");
    //    var User_FeedChannelID = $("#user_FeedChannelID").val();
    //    var UploadTo = $(this).attr("UploadTo");
    //    var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
    //    var CustomListID = $("#SendMessage").attr("sendToCustomListID");
    //    var FeedChannelGroupID = $("#SendMessage").attr("sendToFeedChannelGroupID");
    //    if (UploadTo == "StoryWithMusic") {
    //        if ($(".showon_galleryimgscreen").find("img").length == 1) {
    //            M.toast({ html: "Please atleast one background image.!!" }, 1000);
    //            setTimeout(function () {
    //                $("#toast-container").remove();
    //            }, 1000);
    //            return false;
    //        }
    //    }

    //    var pubnubchannel = "";
    //    var FeedVisibilityID = "4";
    //    if (CustomListID != undefined) {
    //        FeedChannelID = "0";
    //        FeedChannelGroupID = "0";
    //        pubnubchannel = CustomListID;
    //        FeedVisibilityID = "8";
    //    }
    //    else {
    //        if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
    //            pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
    //        }
    //        else {
    //            pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
    //        }

    //    }
    //    var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
    //    if (ParticipantTypeID != "1" && CustomListID == undefined) {
    //        pubnubchannel = FeedChannelID;
    //    }

    //    var FeedObjectTypeID = "1";
    //    var FeedObjectFilePath = "";
    //    var FeedByID = "1";

    //    var ApplicationFeedEventType_ID = "1";
    //    var Target_ID = "1";
    //    var BOTID = "0";
    //    var FeedByContactid = "";
    //    var Type = "MeesageFeed";
    //    var FeedID = get_sequence_FeedID(1);
    //    var ListingID = "0";
    //    if (UploadTo == "VehicleAudio" || UploadTo == "VehiclePhoto") {
    //        //FeedID = $(this).attr("FeedID");
    //        FeedChannelID = User_FeedChannelID;
    //        TextMessage = "";
    //        FeedVisibilityID = "3";
    //        FeedByContactid = $("#customer_applicant").val();
    //        pubnubchannel = "";
    //        isPosted = "0";
    //        ListingID = $(this).attr("ListingId");
    //    }
    //    var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
    //    var isPosted = "1";
    //    if (UploadTo == "Story" || UploadTo == "StoryWithMusic") {
    //        FeedChannelID = User_FeedChannelID;
    //        TextMessage = "";
    //        FeedVisibilityID = "7";
    //        FeedByContactid = $("#customer_applicant").val();
    //        pubnubchannel = "";
    //        isPosted = "0";
    //    }


    //    crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", ListingID, CustomListID, FeedID, isPosted);

    //    var url = uploadfiles(FeedID, FeedChannelID, "Image", pubnubchannel);

    //    if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
    //        if (TextMessage != "" && (isBlocked == "0" || isBlocked == undefined)) {
    //            SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID);
    //        }
    //        else {
    //            if (isBlocked == "0" || isBlocked == undefined) {
    //                SendMessageNotification(User_FeedChannelID, pubnubchannel, "Images", "", FeedID);
    //            }
    //        }
    //    }
    //    else {
    //        if (TextMessage == "") {
    //            TextMessage = "Images";
    //        }
    //        if (CustomListID != undefined && (isBlocked == "0" || isBlocked == undefined)) {
    //            SendMessageNotification(User_FeedChannelID, "0", TextMessage, "", FeedID, CustomListID);
    //        }
    //        else {
    //            if (isBlocked == "0" || isBlocked == undefined) {
    //                SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, "0");
    //            }
    //        }
    //    }
    //    $("#TextMessage").val("");
    //    e.stopImmediatePropagation();
    //});
    //$(document).on("click", ".storycamera", function () {
    //    var TextMessage = "";
    //    if ($(this).hasClass("cameraMode_video")) {
    //        return;
    //    }
    //    var UploadTo = $(this).attr("UploadTo");
    //    var User_FeedChannelID = $("#user_FeedChannelID").val();
    //    var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
    //    var CustomListID = $("#SendMessage").attr("sendToCustomListID");
    //    var FeedChannelGroupID = $("#SendMessage").attr("sendToFeedChannelGroupID");

    //    var pubnubchannel = "";
    //    var FeedVisibilityID = "4";
    //    if (CustomListID != undefined) {
    //        FeedChannelID = "0";
    //        FeedChannelGroupID = "0";
    //        pubnubchannel = CustomListID;
    //        FeedVisibilityID = "8";
    //    }
    //    else {
    //        if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
    //            pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
    //        }
    //        else {
    //            pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
    //        }
    //    }
    //    var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
    //    if (ParticipantTypeID != "1" && CustomListID == undefined) {
    //        pubnubchannel = FeedChannelID;
    //    }

    //    var FeedObjectTypeID = "1";
    //    var FeedObjectFilePath = "";
    //    var FeedByID = "1";

    //    var ApplicationFeedEventType_ID = "1";
    //    var Target_ID = "1";
    //    var BOTID = "0";
    //    var FeedByContactid = "";
    //    var Type = "MeesageFeed";
    //    var FeedID = get_sequence_FeedID(1);
    //    var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
    //    var isPosted = "1";
    //    var ListingID = "0";
    //    if (UploadTo == "Story") {
    //        FeedChannelID = User_FeedChannelID;
    //        TextMessage = "";
    //        FeedVisibilityID = "7";
    //        FeedByContactid = $("#customer_applicant").val();
    //        pubnubchannel = "";
    //        isPosted = "0";
    //        ListingID = $scope.ListingIDLogin;
    //    }
    //    crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
    //        Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", ListingID, CustomListID, FeedID, isPosted);

    //    if (UploadTo == "Story") {
    //        crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
    //    }

    //    if (!$(this).hasClass("cameraMode_video")) {
    //        var url = uploadfiles(FeedID, FeedChannelID, "Image", pubnubchannel);
    //    }
    //    else {
    //        var fname = FeedID + "_" + Get_RandomNumber() + ".mp4";

    //        var FileSize = VideoRecordingBlobFile.size;
    //        var fileData = video_from_recording(VideoRecordingBlobFile, fname);
    //        SendRecordedVideo(FileSize, fname, fileData, FeedID, pubnubchannel);
    //    }
    //    if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
    //        if (TextMessage != "" && (isBlocked == "0" || isBlocked == undefined)) {
    //            SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID);
    //        }
    //        else {
    //            if (isBlocked == "0" || isBlocked == undefined) {
    //                SendMessageNotification(User_FeedChannelID, pubnubchannel, "Video Recording", "", FeedID);
    //            }
    //        }
    //    }
    //    else {
    //        if (TextMessage == "" && $(this).hasClass("cameraMode_video")) {
    //            TextMessage = "Video Recording";

    //        }
    //        else if (TextMessage == "" && !$(this).hasClass("cameraMode_video")) {
    //            TextMessage = "Image";
    //        }

    //        if (CustomListID != undefined && (isBlocked == "0" || isBlocked == undefined)) {
    //            SendMessageNotification(User_FeedChannelID, "0", TextMessage, "", FeedID, CustomListID);

    //        }
    //        else {
    //            if (isBlocked == "0" || isBlocked == undefined) {
    //                SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, "0");
    //            }
    //        }
    //    }
    //});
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
                    fileUpload = $("#UploadVehiclePics").get(0);
                }
                files = fileUpload.files;
                if (files.length != $(".galleryimgscreen").length) {
                    var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
                    var dataURL = $(".galleryimgscreen.active").attr("src");

                    if (dataURL.indexOf("data:image/png") != -1) {

                        var file = image_from_canvas(FeedChannelID);
                        fileData.append(fname, file);
                    }


                    files_duration.push("0.0");
                }
                if ($("#grapevine_camera").attr("UploadTo") == "Story") {
                    var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
                    var dataURL = $("#grapevine_camera").attr("capture_data");

                    if (dataURL.indexOf("data:image/png") != -1) {

                        var file = image_from_canvas(FeedChannelID);
                        fileData.append(fname, file);
                        files_duration.push("0.0");
                    }
                }
                for (var i = 0; i < files.length; i++) {
                    if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {
                        if (i == 0) {
                            files_duration = [];
                        }
                        var fileURL = URL.createObjectURL(files[i]);
                        vid.src = fileURL;
                        // wait for duration to change from NaN to the actual duration
                        vid.ondurationchange = function () {

                            files_duration.push(this.duration);
                            alert(this.duration);
                        };
                        fileData.append(files[i].name, files[i]);
                    }
                    else {
                        //var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
                        var dataURL = $($(".galleryimgscreen")[i]).attr("src");

                        if (dataURL.indexOf("data:image/png") != -1) {

                            var file = image_from_canvas(FeedChannelID);
                            fileData.append(files[i].name, file);
                        }
                        else {
                            fileData.append(files[i].name, files[i]);
                        }

                        files_duration.push("0.0");
                    }
                    //fileData.append(files[i].name, files[i]);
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
                        // wait for duration to change from NaN to the actual duration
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
                        // wait for duration to change from NaN to the actual duration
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
            //var Propertyid = fileUpload.attributes[3].nodeValue
            // Create FormData object


            // Looping over all files and add it to FormData object

            if (FileUploadExtra != "") {
                var FilesExtra = FileUploadExtra.files;
                if (FilesExtra.length > 0) {
                    for (var i = 0; i < FilesExtra.length; i++) {
                        if (FilesExtra[i].type.indexOf("video") != -1 || FilesExtra[i].type.indexOf("audio") != -1) {
                            var fileURL = URL.createObjectURL(FilesExtra[i]);
                            vid.src = fileURL;
                            // wait for duration to change from NaN to the actual duration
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
                            ////if (files[i].type.indexOf("video") != -1) {
                            ////    get_img_fromvideo(files[i], $("#user_FeedChannelID").val());
                            ////}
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
                //url: '/workplace/UploadFiles?FeedID=' + FeedID + '&type=0&Picid=0',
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
                        //FeedObjectTypeID = extn[i];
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
                        UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
                        var uploadto = $("#SendImages").attr("UploadTo");
                        if (uploadto == "StoryWithMusic" && i == 0) {
                            UploadAudioStory(FeedID, url, "0", ImageFileLength);
                        }
                        if (uploadto == "VehicleAudio") {
                            var ListingId = $("#SendImages").attr("ListingId");
                            UploadAudioStory(FeedID, url, "0", ImageFileLength);
                            UpdateTheJobActivityDetails(FeedID, ListingId);
                        }
                        if (uploadto == "VehiclePhoto") {
                            UpdateTheJobActivityDetails(FeedID, ListingId);
                        }
                    });

                    $(".pageloader").removeClass("showloader");
                    var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
                    var isBlocked = $("#SendMessage").attr("isBlocked");
                    var msgtype = "";
                    if (pubnubchannel == "") {
                        $("#gallerysendpick").modal("close");
                        //  crm_get_Feed_Stories("1", "1", "0", "1");
                        return false;
                    }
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
                    GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
                    $("#gallerysendpick").modal("close");
                }
            });
        }
        return url;

    }
    function crm_insert_feed_object(FeedID, FeedObjectFilePath, FileSize, ObjectSourceID, FeedObjectTypeID, PlayDuration
        , FeedObjectAccessTypeID, CloudApplicationID, VideoImagePath, Folder, CommentID, VideoHLSPath, VideoMPDPath, ObjectID, AudioReference) {
        var data = {
            FeedID: FeedID, FeedObjectFilePath: FeedObjectFilePath, FileSize: FileSize, ObjectSourceID: ObjectSourceID,
            FeedObjectTypeID: FeedObjectTypeID, PlayDuration: PlayDuration
            , FeedObjectAccessTypeID: FeedObjectAccessTypeID, CloudApplicationID: CloudApplicationID, VideoImagePath: VideoImagePath, Folder: Folder
            , CommentID: CommentID, VideoHLSPath: VideoHLSPath, VideoMPDPath: VideoMPDPath, ObjectID: ObjectID, AudioReference: AudioReference
        };
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_object",
            data: data,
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
    function image_from_canvas(FeedChannelID) {


        var dataURL = $(".galleryimgscreen.active").attr("src");
        if ($("#grapevine_camera").attr("UploadTo") == "Story") {
            dataURL = $("#grapevine_camera").attr("capture_data");
        }
        var bytes = atob(dataURL.split(',')[1])
        var arr = new Uint8Array(bytes.length);
        for (var i = 0; i < bytes.length; i++) {
            arr[i] = bytes.charCodeAt(i);
        }
        //var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
        var File = new Blob([arr], { type: 'image/png' });

        //var formdata = new FormData();
        //formdata.append(fname, File);
        return File;
        //send(new Blob([arr], { type: 'image/png', FileName: fname }));
    }
    function formatBytes(bytes, decimals) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
    function Get_RandomNumber() {
        return Math.floor(100000 + Math.random() * 900000);
    }
    function video_from_recording(File, fname) {

        var formdata = new FormData();
        formdata.append(fname, File);
        return formdata;
    }
    function UpdateTheJobActivityDetails(FeedID, ListingID) {
        $.ajax({
            type: "GET",
            url: "/workplace/UpdateTheJobActivityDetails",
            data: { FeedID: FeedID, ListingID: ListingID },
            async: false,
            success: function (response) {

            }
        })
    }
    function UploadAudioStory(FeedID, url, ObjectID, ImageFileLength) {
        var UploadTo = "Story";
        var FileName = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Audio Clip");
        FileName = $scope.SingleAudio._FeedObjectFilePath[FileName].FeedObjectFilePath;
        var PhotoPath = "";
        if (url != "") {
            PhotoPath = url.replace("https://cdn.grapevine.work/grapevine.work", "");
        }
        var AudioStartPoint = $("#getaudoduration").attr("rangestartpoint");
        var duration = $("#getaudoduration").attr("rangegappluspoint");
        var minutes, seconds;
        if (AudioStartPoint > 60) {
            minutes = Math.floor(AudioStartPoint / 60);
            seconds = AudioStartPoint - minutes * 60;
        }
        else {
            if (AudioStartPoint < 10) {
                AudioStartPoint = "0" + AudioStartPoint;
            }
            AudioStartPoint = "00:00:" + AudioStartPoint;
        }

        if (minutes < 10) {
            minutes = "0" + minutes;
        }
        if (seconds < 10) {
            seconds = "0" + seconds;
        }
        if (minutes != undefined && seconds != undefined) {
            AudioStartPoint = "00:" + minutes + ":" + seconds;
        }

        var FeedChannelID = $("#user_FeedChannelID").val();
        var FormatText = "";
        var VisibilityID = "7";
        var VisibilityExceptFriendList = "";
        var VisibilitySpecificFriendList = "";
        var CustomFriendListID = "0";
        crm_Insert_Feed_Post(FeedChannelID, "0", FormatText, "31", "1", VisibilityID, "1", "1",
            "0", "", "", "", VisibilityExceptFriendList, VisibilitySpecificFriendList, "0", "Text", "0", "0", CustomFriendListID, FeedID, "0");

        if (ObjectID != "0") {
            crm_insert_feed_object(FeedID, PhotoPath, ImageFileLength, "2", "5", "0.0"
                , "1", "0", "", "", "0", "", "", ObjectID, "");
        }

        var AudioObjectID = get_sequence_FeedID(3);
        var OutPutVideopath = "/" + FeedID + "/SPIN-" + AudioObjectID + ".mp3";

        //crm_insert_feed_object(FeedID, FeedObjectFilePath, FileSize, ObjectSourceID, FeedObjectTypeID, PlayDuration
        //, FeedObjectAccessTypeID, CloudApplicationID, VideoImagePath, Folder, CommentID, VideoHLSPath, VideoMPDPath, ObjectID, AudioReference);

        crm_insert_feed_object(FeedID, OutPutVideopath, "0.0", "2", "13", duration, "1", "0", "", "", "0", "", "", AudioObjectID, "");
        crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
        //if (UploadTo == "Story") {
        //    //crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
        //}

        var BacthFileName = "SPINAUDIO.bat";
        //var ffmpeg_path = "C:\\inetpub\\wwwroot\\cdn.grapevine.work\\www\\ffmpeg\\ffmpeg-4.3.1-2020-10-01-full_build\\bin\\ffmpeg.exe";
        var ffmpeg_path = $rootScope.CDN_PATH + $rootScope.ffmpegpath;
        var BatchFileParametres = '"' + ffmpeg_path + '"' + ' ' + '"' + AudioStartPoint + '"' + ' ' + '"' + duration + '"' + ' ' + '"' + $rootScope.CDN_PATH + '\\grapevine.work\\"' + ' ' + '"' + FileName + '"' + ' ' + '"' + FeedID + '"' + ' ' + '""' + ' ' + '""' + ' ' + '"' + AudioObjectID + '"';


        crm_insert_feed_video_process_jobs(FeedID, AudioObjectID, BacthFileName, BatchFileParametres);
        $.ajax({
            type: "GET",
            url: "https://cdn.grapevine.work/BatchFileApplication/Home/ExecuteBatchFile",
            data: { FeedID: FeedID, ObjectID: ObjectID },
            async: false,
            success: function (response) {
                var result = response;
            }
        });


        if (UploadTo == "Story") {
            //crm_get_Feed_Stories("1", "1", "0", "1");
        }
        $("#selectaudio_duration").modal("close");
    }
    function crm_insert_feed_video_process_jobs(FeedID, ObjectID, BacthFileName, BatchFileParametres) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_video_process_jobs",
            data: { FeedID: FeedID, ObjectID: ObjectID, BacthFileName: BacthFileName, BatchFileParametres: BatchFileParametres, ActionType: "Insert", BatchStatus: 0 },
            async: false,
            success: function (response) {

            }
        })
    }
    $scope.GetAudioDetail = function () {
        $scope.SingleAudio = [];
        var _FeedObjectFilePath = [];
        var id = "";
        var Text = "";
        if ($("#addmusic_uploads").hasClass("active")) {
            $scope.SingleAudio = this.x;
            id = this.x.FeedID;
            Text = this.x._FeedObjectFilePath[0].FeedText;
            if (Text == "") {
                Text = this.x._FeedObjectFilePath[0].FileName;
            }

            var index = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Photo");
            if (index == -1) {
                $scope.SingleAudio._FeedObjectFilePath.push({ FeedObjectType: "Photo", FeedObjectFilePath: "https://grapevine.work/workplace_resfile/images/mp3_play_img.gif" });
            }
            $scope.SingleAudio._FeedObjectFilePath.push({ Artists: "" })
        }
        else {
            _FeedObjectFilePath.push({ FeedText: this.x.TrackTitle });
            _FeedObjectFilePath.push({ FeedObjectType: "Audio Clip", FeedObjectFilePath: this.x.MediaURL });
            _FeedObjectFilePath.push({ FeedObjectType: "Photo", FeedObjectFilePath: this.x.TrackPic });
            var val = this.x._ArtistDetail.findIndex(x => x.MediaTagType == "Artist");
            var Artist = this.x._ArtistDetail[val].Artists;
            _FeedObjectFilePath.push({ FeedObjectType: "Artist", FeedText: Artist });
            $scope.SingleAudio._FeedObjectFilePath = _FeedObjectFilePath;
            id = this.x.TrackFeedID;
            Text = this.x.TrackTitle;
        }
        var Mode = $("#AddmusicMode").attr("Mode");
        if (Mode == "Spin") {
            $("#selectaudio_duration").modal("open");
            $(".audioclipdone").attr("actioncallbtnclass", "StoryWithMusic");
            //$(".audioclipdone").addClass("hide");
            $("#MyanthemDatingText").html(Text);
            $("#MyanthemDatingText").attr("AnthemID", id);
            $("#UploadImageForAudiotory").parent().removeClass("hide");
        }
        else if (Mode == "Anthem") {
            $("#addMusic").modal("close")
            $("#MyanthemDatingText").html(Text);
            $("#MyanthemDatingText").attr("AnthemID", id);
        }
    }
    $(document).on("keyup", ".SearchAudioFile", function () {
        //var SearchString = $(this).prev().val();
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            if ($("#addmusic_media").hasClass("active")) {
                crm_get_Feed_media_details(LoginFeedChannelID, "0", "0", "0", "0", "0", "1", "0", "0", SearchString, "0", "0", "0", "0", "0", "0", "1", "10")
            }
            else {
                GetAllSpinVideosJson("0", "13", "", "0", "1", SearchString);
            }
        }
    });
    $scope.SpinSearchedAudio = function () {
        $("#searchmusic").modal("open");
        if ($("#addmusic_uploads").hasClass("active")) {
            $scope.AllSpinSearchedAudio = $scope.AllSpinAudio;
            $(".ShohwHideMedia").addClass("hide");
            $(".ShowHideUpload").removeClass("hide");
        }
        else {
            $scope.AllSpinSearchedAudio = $scope.AllMediaAudio;
            $(".ShohwHideMedia").removeClass("hide");
            $(".ShowHideUpload").addClass("hide");
        }
    }
    $(document).on("change", "#UploadSpinVideo", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $("#UploadSpinVideo").attr("FeedChannelID", FeedChannelID);
        var UploadTo = $(this).attr("UploadTo");
        if (window.FormData !== undefined) {
            SearchGrapevineResult = 0;
            var fileUpload = $("#UploadSpinVideo").get(0);

            var file_name = "";
            var FileSize = "";
            var files = fileUpload.files;
            var files_duration = [];
            var fileData = new FormData();
            for (var i = 0; i < files.length; i++) {
                var fileURL = URL.createObjectURL(files[i]);

                priviewmodal("UploadTrimmedVideo", fileURL);


                $("#grapevine_camera").attr("capture_data", fileURL);
                $("#previewscreen").attr("previewactionclass", "shortvideocamera recorded_camera");
                $("#previewscreen").attr("SelectFrom", "FileUploader");
                $("#previewscreen").attr("UploadTo", UploadTo);
                $(".previewscreen_video").attr('src', fileURL)
                $("#previewscreen").modal('open');
            }

        }
    });
    $(document).on("click", ".SetListingfeed", function () {
        //var FeedID = $(this).attr("FeedID");
        //var ListingId = $(this).attr("ListingId");
        //$("#PostSpinVideo").attr("FeedID", FeedID);
        //$("#PostSpinVideo").attr("ListingId", ListingId);
        var FeedChannelID = $("#user_FeedChannelID").val();
        get_LoginUser_detail(FeedChannelID);
        GetAllHashTags("0", "", "100317", "1", "20", 0, 0);
        crm_insert_feed_media_user_settings("Get Settings", FeedChannelID, "0", "0", "50");

    });
    $("#select_hastag_inshrotvideo").scroll(function (e) {
        var windowheight = $(this).height();
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $(this).scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $(this).find(".AllHashTagsPage").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                GetAllHashTags("0", "", "100317", PageNo, "20", 0, 0);
            }
        } else { }
    });
    $scope.Remove_HashTag = function () {
        var HashTagID = this.x.HashTagID;
        $(".cbSpinHashtag[HashTagID='" + HashTagID + "']").removeAttr("checked");
        $(".cbSpinHashtag[HashTagID='" + HashTagID + "']").prop("checked", false);
        for (var i = 0; i < $scope.AllHashTagsPage.length; i++) {
            if ($scope.AllHashTagsPage[i].HashTagID == HashTagID) {
                $scope.AllHashTagsPage[i].status = false;
            }
        }

    }
    function crm_insert_feed_media_user_settings(ActionType, LoginFeedChannelID, LanguageIDList, HomeLocationLocalityID, FeedObjectTypeiD) {
        $http.get("/workplace/crm_insert_feed_media_user_settings?ActionType=" + ActionType + "&LoginFeedChannelID=" + LoginFeedChannelID + "&LanguageIDList=" + LanguageIDList + "&HomeLocationLocalityID=" + HomeLocationLocalityID + "&FeedObjectTypeiD=" + FeedObjectTypeiD).then(function mySuccess(response) {
            if (ActionType == "Get Settings") {
                $scope.SelectedLanguage = JSON.parse(response.data.ActionResult.result[0]).table1;

                var LanguageObj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });

                if (LanguageObj.length > 0) {
                    LanguageSetting = 2;
                    $scope.Selected_Spin_LanguageID = LanguageObj[0].languageid;
                    $scope.Selected_Spin_Language = LanguageObj[0].description;
                }
                else {
                    LanguageSetting = 1;
                }
            }
        });
    }

    $(document).on("change", ".cbSpinLanguage", function () {
        var Language = $(this).attr("Language");
        var LanguageID = $(this).attr("LanguageID");
        $scope.Selected_Spin_Language = Language;
        $scope.Selected_Spin_LanguageID = LanguageID;
        $(".Selected_Spin_Language").html(Language);
    });
    function get_LoginUser_detail(FeedChannelID) {
        $http.get("/workplace/GetUserDetailOverFeedChannelID?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.ProfileDetail = response.data;
            $scope.isFollowing = GetFollowingGroupStatus(FeedChannelID);

        });
    }
    function Crm_update_Feed_string(FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/Crm_update_Feed_string",
            data: { FeedID: FeedID },
            async: false,
            success: function (response) {

            }
        });
    }
    $(document).on("click", "#PostSpinVideo", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $("#UploadSpinVideo").attr("FeedChannelID", FeedChannelID);
        $("#select_workteam_group").modal("close");

        var SelectFrom = $("#previewscreen").attr("SelectFrom");
        var UploadTo = $("#previewscreen").attr("UploadTo");
        var FeedChannelID = $("#UploadSpinVideo").attr("FeedChannelID");
        var fileUpload = $("#UploadSpinVideo").get(0);
        var FeedID = get_sequence_FeedID(1);
        var ObjectID = get_sequence_FeedID(3);
        var files_duration = [];
        var fileData = new FormData();
        var FileSize;
        var file_name;
        if (SelectFrom == "FileUploader") {
            var files = fileUpload.files;
            for (var i = 0; i < files.length; i++) {
                var fileURL = URL.createObjectURL(files[i]);
                vid.src = fileURL;
                vid.ondurationchange = function () {
                    files_duration.push(this.duration);
                };
                file_name = files[i].name;
                fileData.append(files[i].name, files[i]);
                FileSize = files[i].size;
                FileSize = parseFloat(FileSize);
            }

        }
        else {
            file_name = FeedID + "_" + Get_RandomNumber() + ".mp4";

            FileSize = VideoRecordingBlobFile.size;
            fileData = video_from_recording(VideoRecordingBlobFile, file_name);
        }
        if (FileSize > 100000) {
            $("#filedownload_progress").modal("open");
        }

        FileSize = formatBytes(FileSize, 2);
        //alert(FileSize);
        $(".FileProgressFileName").html(file_name);
        $(".FileProgressSize").html(FileSize);
        $(".FileProgress[progresstype='Loading']").removeClass("d-none");
        $(".FileProgress[progresstype='Complete']").addClass("d-none");
        $(".FileProgress[progresstype='Error']").addClass("d-none");
        var FormatText = $("#PostSpinText").val();

        var Language = "#" + $scope.Selected_Spin_Language;

        var HashTags = "";
        var AllHashTagsPage = $filter('filter')($scope.AllHashTagsPage, { status: true });
        for (var i = 0; i < AllHashTagsPage.length; i++) {
            if (HashTags == "") {
                HashTags = AllHashTagsPage[i].HashTag + " ";
            }
            else {
                HashTags = HashTags + AllHashTagsPage[i].HashTag + " ";
            }
        }

        FormatText = FormatText + " " + Language + " " + HashTags;
        if (($scope.ProfileDetail != undefined && $scope.ProfileDetail != "" && $scope.ProfileDetail != null) && ($scope.ProfileDetail.HashTags != undefined && $scope.ProfileDetail.HashTags != "" && $scope.ProfileDetail.HashTags != null)) {
            FormatText = FormatText + " " + $scope.ProfileDetail.HashTags;
        }
        var VisibilityExceptFriendList = "";
        var VisibilitySpecificFriendList = "";
        var CustomFriendListID = "";
        var VisibilityID = $(".SpinPrivacy").attr("PrivacyID");
        if (VisibilityID == "6") {
            $(".SpecificFriends:checked").each(function () {
                if (VisibilitySpecificFriendList == "") {
                    VisibilitySpecificFriendList = $(this).attr("contactid");
                }
                else {
                    VisibilitySpecificFriendList = VisibilitySpecificFriendList + "," + $(this).attr("contactid");
                }
            });
        }
        else if (VisibilityID == "5") {
            $(".FriendsExcept:checked").each(function () {
                if (VisibilityExceptFriendList == "") {
                    VisibilityExceptFriendList = $(this).attr("contactid");
                }
                else {
                    VisibilityExceptFriendList = VisibilityExceptFriendList + "," + $(this).attr("contactid");
                }
            });
        }
        else if (VisibilityID == "8") {
            $(".CustomList:checked").each(function () {
                if (CustomFriendListID == "") {
                    CustomFriendListID = $(this).attr("contactid");
                }
                else {
                    CustomFriendListID = CustomFriendListID + "," + $(this).attr("contactid");
                }
            });
        }
        if (VisibilityID == undefined) {
            VisibilityID = "3";
        }
        var LanguageID = $scope.Selected_Spin_LanguageID;
        $.ajax({
            cache: false,
            type: "POST",
            url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
            data: fileData,
            processData: false,
            contentType: false,
            complete: function (response) {
                response = JSON.parse(response.responseText);
                var url = response[0].FileUrl;
                var ImageFileLength = response[0].ImageFileLength;
                var FeedObjectTypeID = response[0].FeedObjectTypeID;
                var ListingID = $("#PostSpinVideo").attr("ListingId");

                crm_Insert_Feed_Post(FeedChannelID, "0", FormatText, "31", "1", VisibilityID, "1", "1",
                    "0", "", "", "", VisibilityExceptFriendList, VisibilitySpecificFriendList, "0", "Text", "0", ListingID, CustomFriendListID, FeedID, "0", LanguageID);
                //if (UploadTo == "Story") {
                //    crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
                //}
                    crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
                
                Crm_update_Feed_string(FeedID);
                $(".FileProgressInPerc").css({ "width": "100%" });
                $(".FileProgressInPerc_").html("100%");
                //crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", files_duration[0], "Spin Video");
                $(".FileProgress[progresstype='Loading']").addClass("d-none");
                $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                $(".FileProgress[progresstype='Error']").addClass("d-none");
                $(".pageloader").removeClass("showloader");
                //alert(url);
                if (url == "" || url == null || url == undefined) {
                    return false;
                }
                var videoPath = url.replace("https://cdn.grapevine.work/grapevine.work", "");
                videoPath = videoPath.split("/");
                var Filename = videoPath[videoPath.length - 1];
                Filename = Filename.split('.').slice(0, -1).join('.');

                videoPath = videoPath.join("\\");
                var audioPath = "";
                var FeedObjectAccessTypeID = "0";
                var AudioReference = "";
                if ($scope.SingleAudio != undefined && $scope.SingleAudio._FeedObjectFilePath.length > 0) {
                    audioPath = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == 'Audio Clip');
                    FeedObjectAccessTypeID = $scope.SingleAudio._FeedObjectFilePath[audioPath].FeedObjectAccessTypeiD;
                    audioPath = $scope.SingleAudio._FeedObjectFilePath[audioPath].FeedObjectFilePath.replace("https://cdn.grapevine.work/grapevine.work", "");
                    if ($scope.SingleAudio.FeedText.trim() != "") {
                        AudioReference = $scope.SingleAudio.FeedText.trim();
                    }
                    if (FeedObjectAccessTypeID == "1") {
                        audioPath = audioPath.replace("https://cdn.grapevine.work/grapevine.work", "");
                        audioPath = audioPath.split("/");
                        audioPath = audioPath.join("\\");
                    }
                }
                //var Filename = GetFilename(videoPath);
                var OutPutVideopath = "/" + FeedID + "/SPIN-" + Filename + ".mp4";
                var VideoHLSPath = "/" + FeedID + "/" + Filename + ".m3u8";
                var VideoMPDPath = "/" + FeedID + "/" + Filename + ".mpd";
                //crm_insert_feed_objects(FeedID, OutPutVideopath, "", ImageFileLength, "2", files_duration[0], "Spin Video",ObjectID);

                var VideoImagePath = "/" + FeedID + "/thumbnail.jpg"
                crm_insert_feed_object(FeedID, OutPutVideopath, ImageFileLength, "2", FeedObjectTypeID, files_duration[0]
                    , "1", "0", VideoImagePath, "", "0", VideoHLSPath, VideoMPDPath, ObjectID, AudioReference);
                OutPutVideopath = OutPutVideopath.split("/");
                OutPutVideopath = OutPutVideopath.join("\\");
                var VideoStartPoint = $(".FirstLoadInteractionDone").attr("croppreviewvideostartpoint");
                VideoStartPoint = parseInt(VideoStartPoint);
                var VideoDuration = $(".FirstLoadInteractionDone").attr("croppreviewvideosduration");
                VideoDuration = parseInt(VideoDuration);
                var minutes, seconds;
                if (VideoStartPoint > 60) {
                    minutes = Math.floor(VideoStartPoint / 60);
                    seconds = VideoStartPoint - minutes * 60;
                }
                else {
                    if (VideoStartPoint < 10) {
                        VideoStartPoint = "0" + VideoStartPoint;
                    }
                    VideoStartPoint = "00:00:" + VideoStartPoint;
                }
                if (minutes < 10) {
                    minutes = "0" + minutes;
                }
                if (seconds < 10) {
                    seconds = "0" + seconds;
                }
                if (minutes != undefined && seconds != undefined) {
                    VideoStartPoint = "00:" + minutes + ":" + seconds;
                }
                var AudioStartPoint = $("#getaudoduration").attr("rangestartpoint");
                if (AudioStartPoint == undefined || AudioStartPoint == "" || AudioStartPoint == null) {
                    AudioStartPoint = "0";
                }
                AudioStartPoint = parseInt(AudioStartPoint);
                var AudioDuration = 30;

                if (AudioStartPoint > 60) {
                    minutes = Math.floor(AudioStartPoint / 60);
                    seconds = AudioStartPoint - minutes * 60;
                }
                else {
                    if (AudioStartPoint < 10) {
                        AudioStartPoint = "0" + AudioStartPoint;
                    }
                    AudioStartPoint = "00:00:" + AudioStartPoint;
                }
                if (minutes < 10) {
                    minutes = "0" + minutes;
                }
                if (seconds < 10) {
                    seconds = "0" + seconds;
                }
                if (minutes != undefined && seconds != undefined) {
                    AudioStartPoint = "00:" + minutes + ":" + seconds;
                }
                if (VideoDuration < AudioDuration) {
                    AudioDuration = VideoDuration;
                }
                if (VideoDuration > AudioDuration) {
                    VideoDuration = AudioDuration;
                }
                var message = {
                    videopath: videoPath,
                    audiopath: audioPath,
                    videostarttime: VideoStartPoint,
                    audiostarttime: AudioStartPoint,
                    durationofvideo: VideoDuration,
                    durationofaudio: AudioDuration,
                    outputfilepath: OutPutVideopath,
                    FeedID: FeedID,
                    TaskTypeID: '1',
                    ObjectID: ObjectID,
                    FeedObjectAccessTypeID: FeedObjectAccessTypeID,
                    Message: "",
                    FileSize: "0.0",
                    AudioReference: AudioReference
                }
                var BacthFileName = "SPIN.bat";
                //var BatchFileParametres = JSON.stringify(message);
                //var ffmpeg_path = "C:\\inetpub\\wwwroot\\cdn.grapevine.work\\www\\ffmpeg\\ffmpeg-4.3.1-2020-10-01-full_build\\bin\\ffmpeg.exe";
                var ffmpeg_path = $rootScope.CDN_PATH + $rootScope.ffmpegpath;
                var BatchFileParametres = '"' + ffmpeg_path + '"' + ' ' + '"' + VideoStartPoint + '"' + ' ' + '"' + VideoDuration + '"' + ' ' + '"' + $rootScope.CDN_PATH + '\\grapevine.work\\' + FeedID + '"' + ' ' + '"' + Filename + '.mp4"' + ' ' + '"' + AudioStartPoint + '"' + ' ' + '"' + AudioDuration + '"' + ' ' + '"' + audioPath + '"' + ' ' + '"' + ObjectID + '"';

                //SPIN.bat C:\inetpub\wwwroot\cdn.grapevine.work\www\ffmpeg\ffmpeg-4.3.1-2020-10-01-full_build\bin\ffmpeg.exe "00:00:00" "5" C:\inetpub\wwwroot\cdn.grapevine.work\www\grapevine.work\1216306 "SampleVideo_720x480_1mb.mp4" "00:00:00" "5" "" "48010" at 11-12-2020 01:17:35;
                crm_insert_feed_video_process_jobs(FeedID, ObjectID, BacthFileName, BatchFileParametres);
                $.ajax({
                    type: "GET",
                    url: "https://cdn.grapevine.work/BatchFileApplication/Home/ExecuteBatchFile",
                    data: { FeedID: FeedID, ObjectID: ObjectID },
                    async: false,
                    success: function (response) {
                        var result = response;
                    }
                });
                M.toast({ html: "Your video is under review and will be published in next 5-10  minutes.!!" }, 1000);
                setTimeout(function () {
                    $("#toast-container").remove();
                }, 1000)
                window.location.href = "intent://CheckInFlag=0&FeedID=" + FeedID + "#Intent;scheme=http;";
                $("#previewscreen").modal("close");
                $("#grapevine_camera").modal("close");
                $("#shortvedioopost").modal("close");

            },
            error: function (data) {
                alert("Something Went Wrong...");
                $(".FileProgress[progresstype='Loading']").addClass("d-none");
                $(".FileProgress[progresstype='Complete']").addClass("d-none");
                $(".FileProgress[progresstype='Error']").removeClass("d-none");
            }
        });
    })
    $(document).on("click", "#CancelSpinVideo", function () {
        //$("#grapevine_camera").modal("open");
        $("#select_workteam_group").modal("close");

    });


    function GetAllHashTags(HashtagID, SearchString, HashTagforFeedChannelID, PageID, PageSize, OnlyFeaturedHashTags, ExcludeZeroCount, type) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_HashTags?LoginFeedChannelID=" + LoginFeedChannelID + "&HashtagID=" + HashtagID + "&ExcludeZeroCount=" + ExcludeZeroCount + "&OnlyFeaturedHashTags=" + OnlyFeaturedHashTags + "&SearchString=" + SearchString + "&HashTagforFeedChannelID=" + HashTagforFeedChannelID + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            refreshsuggested = 0;

            if (OnlyFeaturedHashTags == 0) {
                if (type != "Category") {
                    if (HashTagforFeedChannelID == "0") {
                        if (PageID == "1") {
                            $scope.AllHashTags = response.data;
                        }
                        else {
                            $scope.AllHashTags = $scope.AllHashTags.concat(response.data);
                        }
                    }
                    else {
                        if (PageID == "1") {
                            $scope.AllHashTagsPage = response.data;
                        }
                        else {
                            $scope.AllHashTagsPage = $scope.AllHashTagsPage.concat(response.data);

                        }
                        if ($scope.AllHashTagsPage != undefined && $scope.AllHashTagsPage.length > 0) {
                            $scope.AllHashTagsPage.TotalHashTag = $scope.AllHashTagsPage[$scope.AllHashTagsPage.length - 1].TotalHashTag;
                        }
                    }
                }
                else {
                    if (PageID == "1") {
                        if (PageSize == "5") {
                            $scope.AllHashTagsPageCategory = response.data;
                        }
                        $scope.AllHashTagsPageCategoryMore = response.data;
                    }
                    else {
                        $scope.AllHashTagsPageCategoryMore = $scope.AllHashTagsPageCategoryMore.concat(response.data);

                    }
                    $scope.AllHashTagsPageCategoryMore.PageID = PageID;
                }

            }
            else {
                if (PageID == "1") {
                    $scope.All_Featured_HashTagsPage = response.data;
                }
                else {
                    $scope.All_Featured_HashTagsPage = $scope.All_Featured_HashTagsPage.concat(response.data);
                }
            }
            setTimeout(function () {
                $(".tabs").tabs();
                dom_pxvalue();

                $("#spinFeatureddetail").carousel({
                    fullWidth: true,
                    noWrap: true,
                    indicators: true,
                });

            }, 1000);

        });
    }

    $(document).on("click", ".StoryWithMusic", function () {
        //$("#SendImages").attr("UploadTo", "StoryWithMusic");
        $("#SendImages").attr("UploadTo", "VehicleAudio");
        var Image = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Photo");
        Image = $scope.SingleAudio._FeedObjectFilePath[Image].FeedObjectFilePath;
        //Image ="../workplace_resfile/images/icons/musicdiskicon.png";
        var Artist = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Artist");
        if (Artist > -1) {
            Artist = $scope.SingleAudio._FeedObjectFilePath[Artist].FeedText;
        }
        else {
            Artist = "";
        }
        var FeedText = $scope.SingleAudio._FeedObjectFilePath[0].FeedText;
        if (FeedText == "") {
            FeedText = $scope.SingleAudio._FeedObjectFilePath[0].FileName;
        }
        var path = "../workplace_resfile/images/music.png";
        //path=Image;
        draimgbig(path);


        $(".showon_galleryimgscreen").html("");
        $(".showon_galleryimgscreen").append("<img src='" + path + "' org_src='" + path + "' class='galleryimgscreen waves-effect'>");

        $(".showon_galleryimgscreen > img:first-child").addClass("active");
        $("#gallerysendpick").modal("open");
        
        storysongscreen(Image, FeedText, Artist);
    });
    $(document).on("click", ".GetAllAudioFeeds", function () {
        //var Mode = $(this).attr("Mode");
        //if (Mode == "Anthem") {
        //    $("#AddmusicMode").attr("Mode", "Anthem");
        //}
        //var FeedID = $(this).attr("FeedID");
        //$("#SendImages").attr("FeedID", FeedID);
        //var ListingId = $(this).attr("ListingId");
        //$("#SendImages").attr("ListingId", ListingId);
        GetAllSpinVideosJson("0", "13", "", "0", "1", "");
    });
    $(document).on("click", ".MediaAnthem", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_get_Feed_media_details(LoginFeedChannelID, "0", "0", "0", "0", "0", "1", "0", "0", "", "0", "0", "0", "0", "0", "0", "1", "10");

    });
    function crm_get_Feed_media_details(LoginFeedChannelID, PageID, ArtistTypeFlag, ArtistFlag, AlbumFlag, SeasonFlag, TrackFlag, PlaylistFlag, SpotLightFlag, SearchString, FeedAlbumID, PlayListID, SectionID, AudioBitRateFlag, VideoBitRateFlag, VideoResolutionFlag, PageNo, PageSize) {
        if (PageNo == undefined) {
            PageNo = "1";
        }
        if (PageSize == undefined) {
            PageSize = "10";
        }
        $http.get("/workplace/crm_get_Feed_media_details?LoginFeedChannelID=" + LoginFeedChannelID + "&PageID=" + PageID + "&AudioBitRateFlag=" + AudioBitRateFlag + "&VideoBitRateFlag=" + VideoBitRateFlag + "&VideoResolutionFlag=" + VideoResolutionFlag + "&ArtistTypeFlag=" + ArtistTypeFlag + "&ArtistFlag=" + ArtistFlag + "&AlbumFlag=" + AlbumFlag + "&SeasonFlag=" + SeasonFlag + "&TrackFlag=" + TrackFlag + "&PlaylistFlag=" + PlaylistFlag + "&SpotLightFlag=" + SpotLightFlag + "&SearchString=" + SearchString + "&FeedAlbumID=" + FeedAlbumID + "&PlayListID=" + PlayListID + "&SectionID=" + SectionID + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (PageNo == "1" && SearchString == "") {
                $scope.AllMediaAudio = response.data;
                $(".AddmusicMediaShowHide").addClass("hide");
            }
            else if (PageNo == "1" && SearchString != "") {
                $scope.AllSpinSearchedAudio = response.data;
            }
            else {
                $scope.AllMediaAudio._MediaTrack = $scope.AllMediaAudio._MediaTrack.concat(response.data._MediaTrack);
                $scope.AllMediaAudio.PageNo = PageNo;
            }
        });
    }

    function GetAllSpinVideosJson(FeedChannelID, ObjectTypeID, ContactID, SearchID, PageNo, SearchString, GetType) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $("#shortprofilevideo").attr("FeedChannelID", FeedChannelID);
        $("#shortprofilevideo").attr("ContactID", ContactID);

        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=" + SearchID + "&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() + "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=" + FeedChannelID + "&ContactID=" + ContactID + "&ActivityID=0&FeedBy=&PageNo=" + PageNo + "&FeedID=0&SearchString=" + SearchString + "&ParticipantTypeID=0&ObjectTypeID=" + ObjectTypeID + "&Isposted=1&ExcludeContactID=&DateUpto=0&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            $("#shortvideos_single").attr("FeedChannelID", FeedChannelID);
            $("#shortvideos_single").attr("ObjectTypeID", ObjectTypeID);
            $("#shortvideos_single").attr("ContactID", ContactID);

            if (PageNo == "1" && SearchString == "") {
                $scope.AllSpinAudio = response.data;
                $(".AddmusicUploadsShowHide").addClass("hide");
            }
            else if (PageNo == "1" && SearchString != "") {
                $scope.AllSpinSearchedAudio = response.data;
            }
            else {
                $scope.AllSpinAudio._AllFeeds = $scope.AllSpinAudio._AllFeeds.concat(response.data._AllFeeds);
                $scope.AllSpinAudio.PageNo = PageNo;
            }
        });
    }
    $(document).on("click", ".UploadTrimmedVideo", function () {
        $("#grapevine_camera").modal("close");
        $("#shortvedioopost").modal("open");

        var SelectFrom = $("#previewscreen").attr("SelectFrom");
        var fileUpload = $("#UploadSpinVideo").get(0);
        if (SelectFrom == "FileUploader") {
            var files = fileUpload.files;
            for (var i = 0; i < files.length; i++) {
                var fileURL = URL.createObjectURL(files[i]);
                $("#sample_spin_video").attr("src", fileURL);

            }
        }
        else {
            var fileURL = URL.createObjectURL(VideoRecordingBlobFile);
            $("#sample_spin_video").attr("src", fileURL);
        }
        return false;
    });

    //$(document).on("click", ".gotofeedsgroup", function (e) {

    //    $(".filterChatParticipant").val("");
    //    $scope.searchChatParticipants = "";
    //    $scope.SearchFeedChannels = "";
    //    var FeedChannelID = $(this).attr("FeedChannelID");
    //    var FeedChannelTitle = $(this).attr("FeedChannelTitle");
    //    var Profile = $(this).attr("Profile");
    //    var checkin = $(this).attr("checkin");
    //    var full_name = $(this).attr("full_name");
    //    var type = $(this).attr("type");
    //    var Applicant_ID = $("#customer_applicant").val();

    //    var ParticipatTypeID = $(".GetAllGroups.selected").attr("participanttypeid");
    //    var buttonname = $(".GetAllGroups.selected").attr("buttonname");
    //    var MessageType = $(this).attr("MessageType");
    //    if (MessageType == "SinglePage" || MessageType == "Messages") {
    //        buttonname = "Messages";
    //    }
    //    var ObjectTypeID = $(".GetAllGroups.selected").attr("ObjectTypeID");
    //    var FeedTypeID = $(".GetAllGroups.selected").attr("FeedTypeID");
    //    if (ParticipatTypeID == undefined || ParticipatTypeID == "0") {
    //        ParticipatTypeID = $(this).attr("participanttypeid");
    //    }
    //    if (ObjectTypeID == undefined || ObjectTypeID == "" || ObjectTypeID == null) {
    //        ObjectTypeID = "0";
    //    }
    //    if (FeedTypeID == undefined || FeedTypeID == "" || FeedTypeID == null) {
    //        FeedTypeID = "0";
    //    }
    //    if (buttonname == "Activities" || buttonname == "Media" || buttonname == "Lists") {
    //        var ButtonID = $(".MediaChild[Parent='" + buttonname + "']").attr("value");
    //        FeedTypeID = $(".MediaChild[Parent='" + buttonname + "'][value='" + ButtonID + "']").attr("FeedTypeID");
    //        ObjectTypeID = $(".MediaChild[Parent='" + buttonname + "'][value='" + ButtonID + "']").attr("ObjectTypeID");
    //        ParticipatTypeID = $(".MediaChild[Parent='" + buttonname + "'][value='" + ButtonID + "']").attr("ParticipantTypeID");
    //    }
    //    if (type == "videocallbutton" || type == "Feed") {
    //        buttonname = "Messages";
    //    }
    //    var inputlength = $(".SearchID").length;
    //    var SearchID = $(".SearchID")[inputlength - 1];

    //    SearchID = $(SearchID).val();
    //    crm_feed_remove_searchResults(SearchID);
    //    var ParticipantTypeID = urlParam("ParticipantTypeID");
    //    var pagetype = "Profile";

    //    var SinglePage = "";
    //    if ($(this).hasClass("SinglePage")) {
    //        SinglePage = "SinglePage";
    //    }
    //    if (FeedChannelID != "0" && FeedChannelID != undefined) {
    //        pagetype = "User";
    //    }
    //    else {
    //        FeedChannelID = "0";
    //    }
    //    if (Profile == "Profile") {
    //        $('#gravine_browser').modal("open");

    //        $("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + $("#user_FeedChannelID").val() + "&friendname=" + full_name + "&Page=" + pagetype + "&ContactID=" + Applicant_ID + "&backpage=" + window.location.href.replace("?ParticipantTypeID=" + ParticipantTypeID, "").replace(/&/g, "!") + "&ParticipantTypeID=" + ParticipatTypeID);
    //        $("body").css("overflow", "hidden");
    //        $(".pageloader").removeClass("showloader");
    //        document.getElementById('gravine_browser_iframe').onload = function () {
    //            $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
    //            $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
    //            $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
    //            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohome");
    //            var Post_Feed = $("iframe[name=gravine_browser]").contents().find("#Post_Feed");
    //            var SaveAsDraft = $("iframe[name=gravine_browser]").contents().find("#SaveAsDraft");
    //            var discardpostingpostfromback = $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback");
    //            $(SaveAsDraft).click(function () {

    //                $('#gravine_browser').modal("close");
    //                $("body").css("overflow", "scroll");
    //                $("#gravine_browser_iframe").html("");
    //                $(".pageloader").removeClass("showloader");

    //            })
    //            $(discardpostingpostfromback).click(function () {
    //                if (!$(Post_Feed).hasClass("enable-valid-enable")) {
    //                    $('#gravine_browser').modal("close");
    //                    $("body").css("overflow", "scroll");
    //                    $("#gravine_browser_iframe").html("");
    //                    $(".pageloader").removeClass("showloader");
    //                }
    //            })
    //            $(backtohomefromiframe).click(function () {
    //                var SavePost = $(backtohomefromiframe).attr("SavePost");
    //                if (SavePost == undefined) {
    //                    $('#gravine_browser').modal("close");
    //                    $("body").css("overflow", "scroll");
    //                    $("#gravine_browser_iframe").html("");
    //                    $(".pageloader").removeClass("showloader");
    //                }
    //            });
    //            $(Post_Feed).click(function () {
    //                $(".pageloader").addClass("showloader");
    //                setTimeout(function () {
    //                    $('#gravine_browser').modal("close");
    //                    $("body").css("overflow", "scroll");

    //                    $("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");
    //                    GetAllFeedsSearch("", "");
    //                    $(".pageloader").removeClass("showloader");

    //                }, 5000);

    //            });
    //        };
    //    }
    //    if (checkin == "checkin") {

    //        window.location.href = "/workplace/Post_Feed?FeedChannelID=" + $("#user_FeedChannelID").val() + "&Page=" + pagetype + "&type=checkin&ContactID=" + Applicant_ID + "&backpage=" + window.location.href.replace("?ParticipantTypeID=" + ParticipantTypeID, "").replace(/&/g, "!") + "&ParticipantTypeID=" + ParticipatTypeID;
    //    }
    //    else if (buttonname == "Messages") {
    //        $(".pageloader").removeClass("showloader");

    //        var FeedChannelLogo = $(this).attr("FeedChannelLogo");
    //        var FeedChannelGroupID = $(this).attr("FeedChannelGroupID");
    //        var FeedChannelID = $(this).attr("FeedChannelID");
    //        FeedChannelTitle = $(this).attr("FeedChannelTitle");
    //        var participanttypeid = $(this).attr("participanttypeid");
    //        var FeedChannelBanner = $(this).attr("FeedChannelBanner");
    //        var User_FeedChannelID = $("#user_FeedChannelID").val();
    //        var isBlocked = $(this).attr("isBlocked");

    //        if (participanttypeid == "9" || participanttypeid == "7" || participanttypeid == "15") {

    //            $("#SingleHeader").addClass("d-none");
    //            $("#SingleHeader").addClass("hide");
    //            $("#GroupHeader").removeClass("d-none");
    //            $("#GroupHeader").removeClass("hide");
    //            $(".SendContactToUser").removeClass("d-none");
    //            $(".SendContactToUser").removeClass("hide");
    //            $("#BroadcastHeader").addClass("d-none");
    //            $("#BroadcastHeader").addClass("hide");
    //            $("#PageHeader").addClass("d-none");
    //            $("#PageHeader").addClass("hide");
    //            $http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + FeedChannelID + "&PageNo=1&PageSize=50").then(function mySuccess(response) {

    //                $scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);

    //                $scope.GroupAdminMembers = $scope.GroupRecord.table[0];
    //                $scope.GroupAdminMembers._GroupAdminMembers = $scope.GroupRecord.table1;

    //                $scope.GroupAdminMembers._GroupMembers = $scope.GroupRecord.table2;
    //                if (($scope.GroupAdminMembers.onlyadmincanpost == 1 && $scope.GroupAdminMembers.loginadminrole == "1") || ($scope.GroupAdminMembers.onlyadmincanpost == 0)) {
    //                    $(".msgchatcontentbox").removeClass("d-none");
    //                }
    //                else {
    //                    $(".msgchatcontentbox").addClass("d-none");
    //                }
    //                $("#GroupDescription").val($scope.GroupAdminMembers.description);
    //                $("#CustomListName").val($scope.GroupAdminMembers.title);
    //                $(".UpdateGroupDescription").attr("participanttypeid", participanttypeid);
    //                $(".UpdateGroupDescription").attr("FeedChannelGroupID", FeedChannelGroupID);
    //                $(".UpdateGroupDescription").attr("TypeID", $scope.GroupAdminMembers.typeid);
    //                $(".UpdateCustomListName").attr("participanttypeid", participanttypeid);
    //                $(".UpdateCustomListName").attr("FeedChannelGroupID", FeedChannelGroupID);
    //                $(".UpdateCustomListName").attr("TypeID", $scope.GroupAdminMembers.typeid);
    //                var MembersName = "";
    //                $("#GroupMembers").html("");
    //                var j = 0;
    //                $.each($scope.GroupAdminMembers._GroupAdminMembers, function (i) {
    //                    if ($scope.GroupAdminMembers._GroupAdminMembers[i].active == "1") {
    //                        if (MembersName == "") {
    //                            j = 1;
    //                            MembersName = $scope.GroupAdminMembers._GroupAdminMembers[i].full_name.split(" ")[0];
    //                        }
    //                        else {
    //                            if (j <= 2) {
    //                                j = j + 1;
    //                                MembersName = MembersName + ", " + $scope.GroupAdminMembers._GroupAdminMembers[i].full_name.split(" ")[0];
    //                            }
    //                            else {
    //                                return;
    //                            }

    //                        }
    //                    }

    //                });
    //                $("#GroupMembers").html(MembersName + "...");
    //            });

    //            SearchFriendsPartial("", "0", "0", "1", "50");
    //        }
    //        else {
    //            $(".msgchatcontentbox").removeClass("d-none");
    //            $("#SingleHeader").removeClass("d-none");
    //            $("#SingleHeader").removeClass("hide");
    //            $("#GroupHeader").addClass("d-none");
    //            $("#GroupHeader").addClass("hide");
    //            $(".SendContactToUser").removeClass("d-none");
    //            $(".SendContactToUser").removeClass("hide");
    //            $("#BroadcastHeader").addClass("d-none");
    //            $("#BroadcastHeader").addClass("hide");
    //            $("#PageHeader").addClass("d-none");
    //            $("#PageHeader").addClass("hide");
    //            $http.get("/workplace/GetUserInfo?ContactID=" + FeedChannelGroupID).then(function mySuccess(response) {
    //                $scope.GetUserDetails = response.data;
    //            });
    //            crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);
    //            $(".ShareChatProfile").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/User_Profile?FeedChannelID=" + FeedChannelID + "#Intent;scheme=https;");
    //            if (isBlocked == "0") {
    //                var html = $(".BlockHtmlPopUp").html();
    //                html = html.replace("Unblock", "Block");
    //                $(".BlockHtmlPopUp").html(html);
    //                $($(".BlockChatUserForMessage")[0]).attr("block", "Block");
    //                $($(".BlockChatUserForMessage")[0]).html("Block");
    //                $(".BlockChatUserForMessage[block='Report_Block']").removeClass("hide");
    //            }
    //            else {
    //                var html = $(".BlockHtmlPopUp").html();
    //                html = html.replace("Block", "Unblock");
    //                $(".BlockHtmlPopUp").html(html);
    //                $($(".BlockChatUserForMessage")[0]).attr("block", "Unblock");
    //                $($(".BlockChatUserForMessage")[0]).html("Unblock");
    //                $(".BlockChatUserForMessage[block='Report_Block']").addClass("hide");
    //            }
    //        }


    //        GetChatBackground(User_FeedChannelID);
    //        GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
    //        $(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
    //        $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
    //        $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
    //        $(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
    //        $(".MessageBoxUserProfileName").html(FeedChannelTitle);
    //        $("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
    //        $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
    //        $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
    //        $("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
    //        $("#SendMessage").attr("participanttypeid", participanttypeid);
    //        $("#SendMessage").removeAttr("sendToCustomListID");
    //        $("#SendMessage").attr("isBlocked", isBlocked);
    //        var MuteNotificationStatus = MuteNotification(User_FeedChannelID, "4", FeedChannelID, "0", "0");
    //        if (MuteNotificationStatus.FeedChannelNotificationScopeID == "5") {
    //            $(".MuteNotificationInfo").prop("checked", true);

    //        }
    //        else {
    //            $(".MuteNotificationInfo").prop("checked", false);

    //        }
    //        var pubnubchannel = "";
    //        if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
    //            pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
    //        }
    //        else {
    //            pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
    //        }
    //        if (participanttypeid == "9" || participanttypeid == "7") {
    //            pubnubchannel = FeedChannelID;
    //        }

    //        ChatMessageChannel = pubnubchannel;
    //        pubnub_FeedChannelID = pubnubchannel;
    //        $("#typingstatus").addClass("d-none");
    //        $(".PostFloat_Participant").hide();
    //        pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
    //        var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID + "#Intent;scheme=https";
    //        $(".SendContactToUser").attr("href", href);
    //        if (!$(this).hasClass("user_info")) {
    //            GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
    //            $("#teammessages").modal("open");
    //        }
    //        else {
    //            if (participanttypeid == "1") {
    //                $("#userchat_userinfo").modal("open");
    //            }
    //            else if (participanttypeid == "9" || participanttypeid == "7") {
    //                $("#groupchat_groupinfo").modal("open");
    //            }
    //            else if (participanttypeid == "15") {
    //                $("#pagechat_pageinfo").modal("open");
    //            }
    //        }

    //        var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
    //        if (isBlocked == 0) {
    //            getOnlineStatus(pubnubchannel, FeedChannelID);
    //        }
    //    }
    //    else if (ParticipatTypeID == "9") {

    //        $('#gravine_browser').modal("open");
    //        $(".gravine_browser .load_address").text(FeedChannelTitle);
    //        $("iframe[name=gravine_browser]").attr("src", "/workplace/Feeds_Groups?FeedChannelID=" + FeedChannelID + "&ObjectTypeID=" + ObjectTypeID + "&ParticipantTypeID=" + ParticipatTypeID + "&FeedTypeID=" + FeedTypeID + "&SinglePage=" + SinglePage + "&backpage=" + window.location.href.replace("?ParticipantTypeID=" + ParticipatTypeID, "").replace(/&/g, "!"));
    //        $("body").css("overflow", "hidden");
    //        $(".pageloader").removeClass("showloader");
    //        document.getElementById('gravine_browser_iframe').onload = function () {
    //            $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
    //            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");
    //            $(backtohomefromiframe).click(function () {
    //                $('#gravine_browser').modal("close");
    //                $("#gravine_browser_iframe").html("");
    //                $("body").css("overflow", "scroll");
    //                $(".pageloader").removeClass("showloader");

    //                $("iframe[name=gravine_browser]").attr("src", "");
    //            })
    //        };

    //    }
    //    else if (ParticipatTypeID == "7") {
    //        $("#gravine_browser").modal("open");
    //        $(".gravine_browser .load_address").text(FeedChannelTitle);
    //        $("iframe[name=gravine_browser]").attr("src", "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&ObjectTypeID=" + ObjectTypeID + "&ParticipantTypeID=" + ParticipatTypeID + "&FeedTypeID=" + FeedTypeID + "&SinglePage=" + SinglePage + "&backpage=" + window.location.href.replace("?ParticipantTypeID=" + ParticipatTypeID, "").replace(/&/g, "!"));
    //        $("body").css("overflow", "hidden");
    //        $(".pageloader").removeClass("showloader");
    //        document.getElementById('gravine_browser_iframe').onload = function () {
    //            $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
    //            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");


    //            $(backtohomefromiframe).click(function () {
    //                $("#gravine_browser").modal("close");
    //                $("#gravine_browser_iframe").html("");
    //                $("body").css("overflow", "scroll");
    //                $(".pageloader").removeClass("showloader");
    //                $("iframe[name=gravine_browser]").attr("src", "");

    //            })
    //        };

    //    }
    //    else if (ParticipatTypeID == "15") {

    //        OpenSinglePageUser(FeedChannelID);
    //    }
    //    var ParticipantDescription = $(this).attr("ParticipantDescription");
    //    if (ParticipantDescription == "People") {
    //        var feedchannelgroupid = $(this).attr("feedchannelgroupid");
    //        if (buttonname == "Activities" || buttonname == "Media" || buttonname == "Lists") {

    //        }
    //        else {
    //            if (ObjectTypeID == undefined) {
    //                ObjectTypeID = "0";
    //            }
    //            if (FeedTypeID == undefined) {
    //                FeedTypeID = "0";
    //            }
    //            $('#gravine_browser').modal("open");
    //            $("iframe[name=gravine_browser]").attr("src", "/workplace/User_Profile?Contact_ID=" + feedchannelgroupid + "&FeedChannelID=" + FeedChannelID + "&ObjectTypeID=" + ObjectTypeID + "&FeedTypeID=" + FeedTypeID + "&ParticipantTypeID=" + ParticipatTypeID + "&backpage=" + window.location.href.replace(/&/g, "!"));
    //            $("body").css("overflow", "hidden");
    //            $(".pageloader").removeClass("showloader");
    //            document.getElementById('gravine_browser_iframe').onload = function () {
    //                $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
    //                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");
    //                $(backtohomefromiframe).click(function () {
    //                    $('#gravine_browser').modal("close");
    //                    $("#gravine_browser_iframe").html("");
    //                    $("body").css("overflow", "scroll");
    //                    $(".pageloader").removeClass("showloader");
    //                    $("iframe[name=gravine_browser]").attr("src", "");
    //                })
    //            };
    //        }
    //    }
    //    e.stopImmediatePropagation();
    //});
    function crm_feed_remove_searchResults(SearchID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_remove_searchResults",
            data: { SearchID: SearchID },
            async: false,
            success: function (response) {
            }
        });
    }
    function OpenSinglePageUser(FeedChannelID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/SinglePageUser?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&UrlType=SinglePageUser&UploadImage=True&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#gobackPageIframe");

            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");

                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };

    }
    //Media end

    //PlayList or Bookmarks or save
    $(document).on("change", ".AddtoPlaylist", function (e) {
        var FeedChannelID = "0";
        var FeedID = $(this).attr("FeedID");
        var AlbumTypeID = "24";
        crm_feed_album_types(AlbumTypeID);
        $("#selected_item_move").modal("open");
        $("#selected_item_move").attr("SaveItem", "Add");
        $("#saveditem_recnet_more_option").attr("FeedID", FeedID);
        GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".CreateCollectionSaved", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var CreateMode = $(this).attr("CreateMode");
        if (CreateMode == "Home") {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var AlbumName = $("#CollectionSavedName").val();
        var AlbumTypeID = "24";
        var AlbumVisibilityID = $(".Collection:checked").attr("value");
        var CustomFriendListID = "";
        var ContributorFeedChannelID = "";
        if (AlbumVisibilityID == "11") {
            $(".ContributorsFriendsSaved:checked").each(function () {

                if (ContributorFeedChannelID == "") {
                    ContributorFeedChannelID = $(this).attr("FriendFeedChannelID");
                }
                else {
                    ContributorFeedChannelID = ContributorFeedChannelID + "," + $(this).attr("FriendFeedChannelID");
                }
            });
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_New_Album",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: "", AlbumObjectTypeID: "0", AlbumVisibilityID: AlbumVisibilityID, CustomFriendListID: CustomFriendListID, VisibilityExceptFriendList: "", VisibilitySpecificFriendList: "", AlbumTypeID: AlbumTypeID },
            async: false,
            success: function (response) {
                if (ContributorFeedChannelID != "") {
                    AddContributors(FeedChannelID, ContributorFeedChannelID, AlbumVisibilityID, response);
                }

                if (AlbumID == "0") {
                    if (CreateMode == "Page") {
                        FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                    }
                    else {
                        FeedChannelID = "0";
                    }
                    GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID);
                }
                else {
                    GetAllAlbums(AlbumID, "0", "4", "", "0", AlbumTypeID);
                }
                $("#collection_create_new").modal("close");
            }
        });
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SavePostOnCollection", function (e) {
        var PageName = $(this).attr("PageName");
        var AlbumID = $(this).attr("AlbumID");
        var PrevAlbumID = $(this).attr("PrevAlbumID");
        var EventFeedChannelID = $(this).attr("FeedChannelID");
        var ActivityID = $(this).attr("ActivityID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedID = "";
        var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
        if (CreateMode == "Page") {
            FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        }
        FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
        var Mode = $("#selected_item_move").attr("SaveItem");
        if (Mode == "Move") {
            if (PageName == "EventSinglePage") {
                InsertFeedInCollection(EventFeedChannelID, AlbumID, $(this).attr("FeedID"), "Move", PageName, PrevAlbumID);
            }
            else {
                PrevAlbumID = $(".SingleAlbumDetail").attr("AlbumID");
                $(".SelectItemtoRemove:checked").each(function () {

                    InsertFeedInCollection(FeedChannelID, AlbumID, $(this).attr("FeedID"), "Move", PageName, PrevAlbumID);

                });
            }

        }
        else {
            InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", PageName, PrevAlbumID);
        }

        //if (PageName == "EventSinglePage") {
        //    crm_get_feed_storage_files(EventFeedChannelID, ActivityID, "3", "0", "0", "0", "1", "10");
        //}
        //else {
        //    GetAllAlbums(PrevAlbumID, "0", "4", "", "0", "2", "1", "10", "", "0");
        //}
        GetAllAlbums(PrevAlbumID, "0", "4", "", "0", "2", "1", "10", "", "0");

        if (Mode == "Move") {
            M.toast({ html: "Posts are moved." }, 1000);
        }
        else {
            M.toast({ html: "Vehicle added." }, 1000);
        }

        e.stopImmediatePropagation();
    });

    function AddContributors(FeedChannelID, FriendFeedChannelID, FeedVisibilityID, AlbumID) {

        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Album_Contributors",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, ContributorFeedChannelID: FriendFeedChannelID, ActionType: "Add", VisibilityID: FeedVisibilityID },
            async: false,
            success: function () {

            }
        })
    }
    function crm_feed_album_types(AlbumTypeID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_album_types",
            data: { AlbumTypeID: AlbumTypeID },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    Line1 = "Add to new " + response[response.length - 1].AlbumTypes;
                    $(".TypeofMovedItem").html(Line1);
                    Line2 = "Create  a new private " + response[response.length - 1].AlbumTypes;
                    $(".TypeofMovedItemDes").html(Line2);
                    Line3 = "New " + response[response.length - 1].AlbumTypes;
                    Line4 = "Who can see this " + response[response.length - 1].AlbumTypes;
                    Line5 = "Who can add to this " + response[response.length - 1].AlbumTypes;
                    Line6 = response[response.length - 1].AlbumTypes + " Name";
                    $("#CollectionSavedName").attr("placeholder", Line6);
                    $(".CollectionHeaderLine").html(Line3);
                    $(".PrivacyLine").html(Line4);
                    $(".ContributorLine").html(Line5);

                }
            }
        });
    }

    function GetAllAlbums(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum) {
        if (FeedChannelID == "0") {
            FeedChannelID = urlParam("FeedChannelID");
            if (FeedChannelID == null || FeedChannelID == "null" || FeedChannelID == "") {
                FeedChannelID = $("#user_FeedChannelID").val();
            }
        }
        if (PageID == undefined || PageID == "") {
            PageID = "1";
        }
        if (PageSize == undefined || PageSize == "") {
            PageSize = "20";
        }
        if (SearchString == undefined) {
            SearchString = "";
        }
        if (IncludePublicAlbum == undefined) {
            IncludePublicAlbum = "0";
        }
        if (ExcludeMediaAlbum == undefined) {
            ExcludeMediaAlbum = "0";
        }
        $http.get("/workplace/GetAllAlbums?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum + "&ExcludeMediaAlbum=" + ExcludeMediaAlbum).then(function mySuccess(response) {
            if (AlbumMode == "1") {
                if (AlbumTypeID == "1") {
                    $scope.AlbumDetails = response.data._AlbumDetails;
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemDetails = response.data._AlbumDetails;
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 1000)
                        CountLoad = 0;
                    }
                    else {
                        $scope.SavedItemDetails = $scope.SavedItemDetails.concat(response.data._AlbumDetails);
                        if (ExcludeMediaAlbum == "1") {
                            $scope.PageNoMusicPriPlaylist = response.data._AlbumDetails[0].PageNo;
                        }
                    }
                }
            }
            else if (AlbumMode == "2") {
                if (AlbumTypeID == "1") {
                    $scope.PhotosOfYou = response.data._AllPhotosAndUploads;
                    columnergrid();
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemRecents = response.data._AllPhotosAndUploads;
                        columnergrid();
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 3000)
                    }
                    else {
                        $scope.SavedItemRecents = $scope.SavedItemRecents.concat(response.data._AllPhotosAndUploads);
                    }
                }
            }
            else if (AlbumMode == "3") {
                $scope.AllPhotosAndUploads = response.data._AllPhotosAndUploads;
                columnergrid();
            }
            else if (AlbumMode == "4") {
                if (AlbumTypeID == "1") {
                    $scope.GetAllAlbumsSingle = response.data;
                    columnergrid();
                    if (response.data._AlbumDetails.length > 0) {

                        setTimeout(function () {
                            $(".tabs").tabs();

                            $("#upload_albums_tab_viewscreen").modal("open");
                            if (AlbumID == "0") {
                                $(".FeedBack_OfAlbum").addClass("hide-im");
                            }
                            else {
                                $(".FeedBack_OfAlbum").removeClass("hide-im");
                            }
                        }, 3000)
                    }
                    else {
                        $("#upload_albums_tab_viewscreen").modal("close");
                    }
                }
                else if (AlbumTypeID == "2" || AlbumTypeID == "4" || AlbumTypeID == "6") {
                    if (PageID == "1") {
                        $scope.GetAllCollectionSingle = response.data;
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 3000)
                        CountLoad = 0;
                    }
                    else {

                        $scope.GetAllCollectionSingle._AllPhotosAndUploads = $scope.GetAllCollectionSingle._AllPhotosAndUploads.concat(response.data._AllPhotosAndUploads);
                    }
                }
            }
            $(".CreateNewPlayListShowHide").removeClass("hide");
            $(".ShowHideAddDiv").removeClass("hide");

        })
    }
    function columnergrid() {
        var devicewidth = $(window).width();
        $("[mxeqlimgbox]").each(function () {
            var colval = $(this).attr("mxeqlimgbox")
            var gutterval = $(this).attr("gutter")
            var mxeql3_link_mr = $(this).attr("mxeql3_link_mr")
            var includeheight = $(this).attr("includeheight");
            var aftergutter = devicewidth - gutterval;
            var mxeql3img = aftergutter / colval;
            var linkwidth = mxeql3img - mxeql3_link_mr * 2;

            var linkheight = parseInt(includeheight) + mxeql3img;
            $(this).children().each(function () {

                if ($(this).hasClass("checkdiv")) {
                    $(this).find("div.wh_container").css({ "width": linkwidth + "px", "height": mxeql3img + "px" })
                    $(this).css({ "width": linkwidth + "px", "height": linkheight + "px", "margin": mxeql3_link_mr + "px" })
                }
                else {
                    $(this).find("img").css({ "width": linkwidth + "px", "height": mxeql3img + "px" })
                    $(this).css({ "width": linkwidth + "px", "height": linkheight + "px", "margin": mxeql3_link_mr + "px" })
                }
            })
        });
    }


    function InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, ActionType, PageName, OldAlbumID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Album_Objects",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, FeedID: FeedID, ObjectID: "0", ActionType: ActionType, AlbumTypeiD: "2", OldAlbumID: OldAlbumID },
            success: function (response) {
                if (PageName == "Feeds") {
                    $(".EventsOnFeeds[FeedID='" + FeedID + "']").attr("SavePost", "1");
                    $(".SavePost").attr("posttype", "UnsavePost");
                    $(".SavePost").html('<i class="material-icons grouplistitem-fonticons">book</i>' +
                        '<div>' +
                        'Unsave Post' +
                        '<div class="helptext"> Remove this to your saved items</div>' +
                        '</div>');
                    M.toast({ html: "Saved" }, 1000);
                }

                if (ActionType == "Delete" && PageName != "EventSinglePage") {
                    if (AlbumID == "0") {
                        GetAllAlbums("0", "0", "2", "", "0", "2");
                        GetAllAlbums("0", "0", "1", "", "0", "2");
                    }
                    else {
                        GetAllAlbums(AlbumID, "0", "4", "", "0", "2");

                    }

                }



            }
        });
    }
    $(document).on("click", ".GetAllSaved", function (e) {
        var AlbumTypeID = "24";
        GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "5", "", "0");
    });
    $(document).on("click", ".GetAlbumListing", function (e) {
        var AlbumTypeID = "24";
        var AlbumID = $(this).attr("AlbumID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        GetSingleAlbumDetail(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        $(".ListTopicTitle").html("<i class='material-icons green-text text-accent-2 mr10px'>bookmark</i> Saved");
    });
    function GetSingleAlbumDetail(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum) {
        if (FeedChannelID == "0" || FeedChannelID == null || FeedChannelID == "null" || FeedChannelID == "") {
                FeedChannelID = $("#user_FeedChannelID").val();
        }
        if (PageID == undefined || PageID == "") {
            PageID = "1";
        }
        if (PageSize == undefined || PageSize == "") {
            PageSize = "20";
        }
        if (SearchString == undefined) {
            SearchString = "";
        }
        if (IncludePublicAlbum == undefined) {
            IncludePublicAlbum = "0";
        }
        if (ExcludeMediaAlbum == undefined) {
            ExcludeMediaAlbum = "0";
        }
        $(".OtherBrowseItems").addClass("hide");
        $http.get("/workplace/GetAlbumsListing?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum + "&ExcludeMediaAlbum=" + ExcludeMediaAlbum).then(function mySuccess(response) {
            if (AlbumMode == "1") {
                if (AlbumTypeID == "1") {
                    $scope.AlbumDetails = response.data._AlbumDetails;
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemDetails = response.data._AlbumDetails;
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 1000)
                        CountLoad = 0;
                    }
                    else {
                        $scope.SavedItemDetails = $scope.SavedItemDetails.concat(response.data._AlbumDetails);
                        if (ExcludeMediaAlbum == "1") {
                            $scope.PageNoMusicPriPlaylist = response.data._AlbumDetails[0].PageNo;
                        }
                    }
                }
            }
            else if (AlbumMode == "2") {
                if (AlbumTypeID == "1") {
                    $scope.PhotosOfYou = response.data._AllPhotosAndUploads;
                    columnergrid();
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemRecents = response.data._AllPhotosAndUploads;
                        columnergrid();
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 3000)
                    }
                    else {
                        $scope.SavedItemRecents = $scope.SavedItemRecents.concat(response.data._AllPhotosAndUploads);
                    }
                }
            }
            else if (AlbumMode == "3") {
                $scope.AllPhotosAndUploads = response.data._AllPhotosAndUploads;
                columnergrid();
            }
            else if (AlbumMode == "4") {
                $scope.SavedListing = response.data._SingleAlbumPhotos;
                $(".SavedItems").removeClass("hide");
            }
            $(".CreateNewPlayListShowHide").removeClass("hide");
            $(".ShowHideAddDiv").removeClass("hide");
        })
    }

    //End Bookmark

    // Ads
    $(document).on("click","#news_ads_text", function (e) {
        var FeedID = $(this).attr("FeedID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Insert_Feed_Likes",
            data: { FeedID: FeedID, CommentID: "0", FeedLikeTypeID: "1", ObjectID: "0" },
            async: false,
            success: function (response) {
                M.toast({ html: "Thank you for showing interest" }, 1000);

            }
        });
    });
    function AdsVehicle() {
        $("#news_ads_img").attr("src", "");
        $("#news_ads_text").html("");
        $("#news_ads_text").attr("FeedID", "0");
        crm_get_Feed_ad(0);
        setTimeout(function img() {
            if ($("#news_ads_img").attr("src") != "") {
                $("#ads-type_img").modal("open");
            }
            else {
                setTimeout(img, 1000);
            }
        }, 1000)
    }
    function crm_get_Feed_ad(AspectRatioID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/crm_get_Feed_ad",
            data: { LoginFeedChannelID: LoginFeedChannelID, AspectRatioID: AspectRatioID },
            async: true,
            success: function (response) {

                if (response._Feed_ObjectFilePath.length > 0) {
                    var AdsImageMusic = response._Feed_ObjectFilePath[0].FeedObjectFilePath;
                    var AdsButtonMusic = response.AdsButtonName;
                    var FeedID = response.FeedID;
                    var FeedChannelTitle = response.AdFeedTitle;
                    var FeedByContact_Img = response.AdFeedLogoPic;
                    $(".AdsUserName").html(FeedChannelTitle);
                    $(".AdsUserImage").attr("src", FeedByContact_Img);
                    $("#news_ads_img").attr("src", AdsImageMusic);
                    $("#news_ads_text").html(AdsButtonMusic);
                    $("#news_ads_text").attr("FeedID", FeedID);

                    $("#AdsImageMusic").attr("src", AdsImageMusic);
                    $("#AdsButtonMusic").html(AdsButtonMusic);
                    $("#AdsButtonMusic").attr("FeedID", FeedID);

                }
            }
        });
    }

    // Ads end

    ////select channel

    //$(document).on("click", ".ManageGetTimeLines", function () {
    //    var grouptab = $(this).attr("grouptab");
    //    var feedchannelparticipanttypeid = $(this).attr("feedchannelparticipanttypeid");
    //    var type = "ManageResponse";
    //    var SearchString = ""
    //    $(".SearchGroupPage").attr("grouptab", grouptab);
    //    $(".SearchGroupPage").attr("feedchannelparticipanttypeid", feedchannelparticipanttypeid);
    //    $(".SearchGroupPage").attr("type", type);
    //    GetAllGroupandPages(grouptab, feedchannelparticipanttypeid, type, SearchString);

    //})
    //$(document).on("click", ".GetTimeLineType", function () {
    //    var grouptab = $(this).attr("grouptab");
    //    var feedchannelparticipanttypeid = $(this).attr("feedchannelparticipanttypeid");
    //    $(".SearchGroupPage").attr("grouptab", grouptab);
    //    $(".bindFriendEmail").attr("grouptab", grouptab);
    //    $(".SearchGroupPage").attr("feedchannelparticipanttypeid", feedchannelparticipanttypeid);
    //    var type = "CreateJobs";
    //    var SearchString = ""
    //    GetAllGroupandPages(grouptab, feedchannelparticipanttypeid, type, SearchString);
    //})

    //function GetAllGroupandPages(grouptab, feedchannelparticipanttypeid, type, SearchString) {
    //    if (type == "ManageResponse") {
    //        if (feedchannelparticipanttypeid == "7") {
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select Your Group");
    //            type = "Group";
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/ShowAllGroupandPages",
    //                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");
    //                    $.each(response, function (i) {
    //                        $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                            '<div class="mt5 alignv relative padding12px">' +
    //                            '<a  href="#!" feedchannellogo="' + response[i].Logo + '"  FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" Logo="' + response[i].Logo + '" firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '"  class="c_black d-flex alignv padding12px SelectGroupPageForManage">' +
    //                            '<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                            '<div class="fg1 ml10px">' +
    //                            '<div class="f15px  c_black bold">' + response[i].FeedChannelTitle + '</div>' +
    //                            '</div>' +
    //                            '<div class="mlr4px">' + type + '</div> </a> </div></div>');
    //                    });
    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");
    //        }
    //        else if (feedchannelparticipanttypeid == "9") {
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select Your Work Team");
    //            type = "Work Team";
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/ShowAllGroupandPages",
    //                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");

    //                    $.each(response, function (i) {

    //                        $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                            '<div class="mt5 alignv relative padding12px">' +
    //                            '<a  href="#!" feedchannellogo="' + response[i].Logo + '"  FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" Logo="' + response[i].Logo + '" firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" class="c_black d-flex alignv padding12px SelectGroupPageForManage">' +
    //                            '<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                            '<div class="fg1 ml10px">' +
    //                            '<div class="f15px  c_black bold">' + response[i].FeedChannelTitle + '</div>' +
    //                            '</div>' +
    //                            '<div class="mlr4px">' + type + '</div> </a> </div></div>');
    //                    });

    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");
    //        }
    //        else if (feedchannelparticipanttypeid == "15") {
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select Your Page");
    //            type = "Page";
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/ShowAllGroupandPages",
    //                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");

    //                    $.each(response, function (i) {

    //                        $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                            '<div class="mt5 alignv relative padding12px">' +
    //                            '<a  href="#!" feedchannellogo="' + response[i].Logo + '"  FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" Logo="' + response[i].Logo + '" firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" class="c_black d-flex alignv padding12px modal-close SelectGroupPageForManage">' +
    //                            '<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                            '<div class="fg1 ml10px">' +
    //                            '<div class="f15px  c_black bold">' + response[i].FeedChannelTitle + '</div>' +
    //                            '</div>' +
    //                            '<div class="mlr4px">' + type + '</div> </a> </div></div>');
    //                    });

    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");
    //        }
    //        else if (feedchannelparticipanttypeid == "1") {
    //            type = "MyTimeLine";
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select My Timeline");
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/crm_Get_feed_Profile_PageDataforJobBind",
    //                data: {},
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");
    //                    $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                        '<div class="mt5 alignv relative padding12px">' +
    //                        '<a  href="#!" feedchannellogo="' + response.Logo + '"  FeedChannelParticiapntTypeID="1" FeedChannelContactID="' + response.ContactID + '" FeedChannel_ID="' + response.FeedChannel_ID + '" FeedChannelTitle="' + response.FeedChannelTitle + '" Logo="' + response.Logo + '" firstleter="' + response.FeedChannelTitle.slice(0, 1) + '" class="c_black d-flex alignv padding12px SelectGroupPageForManage">' +
    //                        '<img src="' + response.Logo + '" alt_firstleter="' + response.FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                        '<div class="fg1 ml10px">' +
    //                        '<div class="f15px  c_black bold">' + response.FeedChannelTitle + '</div>' +
    //                        '</div>' +
    //                        '<div class="mlr4px">' + type + '</div> </a> </div></div>');


    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");

    //        }
    //    }


    //    else {

    //        if (feedchannelparticipanttypeid == "7") {

    //            type = "Group";
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select Your Group");
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/ShowAllGroupandPages",
    //                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");

    //                    $.each(response, function (i) {

    //                        $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                            '<div class="mt5 alignv relative padding12px">' +
    //                            '<a  href="#!" feedchannellogo="' + response[i].Logo + '"  FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" class="c_black d-flex alignv padding12px selectPagesworkteamgroup">' +
    //                            '<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                            '<div class="fg1 ml10px">' +
    //                            '<div class="f15px  c_black bold">' + response[i].FeedChannelTitle + '</div>' +
    //                            '</div>' +
    //                            '<div class="mlr4px">' + type + '</div> </a> </div></div>');
    //                    });

    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");

    //        }
    //        else if (feedchannelparticipanttypeid == "9") {

    //            type = "Work Team";
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select Your Work Team");
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/ShowAllGroupandPages",
    //                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");

    //                    $.each(response, function (i) {

    //                        $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                            '<div class="mt5 alignv relative padding12px">' +
    //                            '<a  href="#!" feedchannellogo="' + response[i].Logo + '"  FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" class="c_black d-flex alignv padding12px selectPagesworkteamgroup">' +
    //                            '<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                            '<div class="fg1 ml10px">' +
    //                            '<div class="f15px  c_black bold">' + response[i].FeedChannelTitle + '</div>' +
    //                            '</div>' +
    //                            '<div class="mlr4px">' + type + '</div> </a> </div></div>');
    //                    });

    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");
    //        }
    //        else if (feedchannelparticipanttypeid == "15") {

    //            type = "Page";
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select Your Page");
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/ShowAllGroupandPages",
    //                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");

    //                    $.each(response, function (i) {

    //                        $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                            '<div class="mt5 alignv relative padding12px">' +
    //                            '<a  href="#!" feedchannellogo="' + response[i].Logo + '"  FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" class="c_black d-flex alignv padding12px selectPagesworkteamgroup">' +
    //                            '<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                            '<div class="fg1 ml10px">' +
    //                            '<div class="f15px  c_black bold">' + response[i].FeedChannelTitle + '</div>' +
    //                            '</div>' +
    //                            '<div class="mlr4px">' + type + '</div> </a> </div></div>');
    //                    });

    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");
    //        }
    //        else if (feedchannelparticipanttypeid == "1") {
    //            type = "MyTimeLine";
    //            $(".pageheadertitleSelect").html("");
    //            $(".pageheadertitleSelect").html("Select My Timeline");
    //            $.ajax({
    //                type: "GET",
    //                url: "/workplace/crm_Get_feed_Profile_PageDataforJobBind",
    //                data: {},
    //                async: false,
    //                success: function (response) {
    //                    $(".ShowAllGroupandPages").html(" ");
    //                    $(".ShowAllGroupandPages").append(' <div class="col s12 paddingno">' +
    //                        '<div class="mt5 alignv relative padding12px">' +
    //                        '<a  href="#!" feedchannellogo="' + response.Logo + '"  FeedChannelParticiapntTypeID="1" FeedChannelContactID="' + response.ContactID + '" FeedChannel_ID="' + response.FeedChannel_ID + '" FeedChannelTitle="' + response.FeedChannelTitle + '" class="c_black d-flex alignv padding12px selectPagesworkteamgroup">' +
    //                        '<img src="' + response.Logo + '" alt_firstleter="' + response.FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
    //                        '<div class="fg1 ml10px">' +
    //                        '<div class="f15px  c_black bold">' + response.FeedChannelTitle + '</div>' +
    //                        '</div>' +
    //                        '<div class="mlr4px">' + type + '</div> </a> </div></div>');
    //                }
    //            })
    //            $("#ShowAllGroupandPages").modal("open");

    //        }
    //    }
    //}

    $(document).on("click", ".SelectGroupPageForManage", function () {
        var FeedChannelParticiapntTypeID = $(this).attr("feedchannelparticiapnttypeid");
        var FeedChannelContactID = $(this).attr("feedchannelcontactid");
        var FeedChannel_ID = $(this).attr("feedchannel_id");
        var FeedChannelTitle = $(this).attr("feedchanneltitle");
        var Logo = $(this).attr("Logo");
        var alt_firstleter = $(this).attr("firstleter");
        $("#SelectResponsePageGroup").html(FeedChannelTitle);
        $("#SelectResponsePageGroup").attr("FeedChannel_ID", FeedChannel_ID);
        $("#SelectResponsePageGroup").attr("FeedChannelParticiapntTypeID", FeedChannelParticiapntTypeID);
        $("#SelectResponsePageGroup").attr("FeedChannelContactID", FeedChannelContactID);
        $("#SelectResponsePageGroup").attr("FeedChannelTitle", FeedChannelTitle);
        $("#ChannelLogo").attr("src", Logo);
        $("#ChannelLogo").attr("alt_firstleter", alt_firstleter);
        var ListingFeedChannelID = FeedChannel_ID;
        InsertListing_user_preferences(FeedChannel_ID);
        //crm_insert_feed_listing_response_preferences();
        GetAllListing(ListingFeedChannelID, "10", "0", "0");  
        $("#ShowAllGroupandPages").modal("close");
    });
    ////end channel
    function InsertListing_user_preferences(ManageFeedChannelID) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/InsertListing_user_preferences?ActionType=insert&FeedChannelID=" + FeedChannelID + "&ListingCategoryID=10&ManageFeedChannelID=" + ManageFeedChannelID + "&ListingID=0").then(function mySuccess(response) {

        });
    }
    function GetListing_user_preferences() {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/GetListing_user_preferences",
            data: { ActionType: "get", FeedChannelID: FeedChannelID, ListingCategoryID: "10", ManageFeedChannelID: "0", ListingID: "0" },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    $scope.UserPref = response;
                    var Data = $scope.UserPref;
                    $("#SelectResponsePageGroup").html(Data[0].Title);
                    $("#SelectResponsePageGroup").attr("FeedChannel_ID", Data[0].ManageFeedChannelID);
                    $("#ChannelLogo").attr("src", Data[0].Logo);
                }
                else {
                    var ManageFeedChannelID = $("#user_FeedChannelID").val();
                    var Title = $("#user_name").val();
                    var Logo = $("#user_image").val();
                    $("#SelectResponsePageGroup").html(Title);
                    $("#SelectResponsePageGroup").attr("FeedChannel_ID", ManageFeedChannelID);
                    $("#ChannelLogo").attr("src", Logo);
                }
            }
        });

    }
});