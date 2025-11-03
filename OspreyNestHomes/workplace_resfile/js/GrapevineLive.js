//var GlobalClass = "";
//var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
//var full_month = ["January", "Feburary", "March",
//"April", "May", "June",
//"July", "August", "September",
//"October", "November", "December"];
//Date.prototype.toShortFormat = function () {
//    var day = this.getDate();
//    var month_index = this.getMonth();
//    var year = this.getFullYear();
//    return day + "-" + month[month_index] + "-" + year;
//}
//Date.prototype.addDays = function (days) {
//    var date = new Date(this.valueOf());
//    date.setDate(date.getDate() + days);
//    return date;
//}
//function formatAMPM(date) {
//    var hours = date.getHours();
//    var minutes = date.getMinutes();
//    var ampm = hours >= 12 ? 'pm' : 'am';
//    hours = hours % 12;
//    hours = hours ? hours : 12;
//    minutes = minutes < 10 ? '0' + minutes : minutes;
//    var strTime = hours + ':' + minutes + ' ' + ampm;
//    return strTime;
//}
//var today = new Date();
//var app = angular.module("LivePage", ['angular.filter', 'd-FileUpload']).config([
//'$compileProvider',
//function ($compileProvider) {
//    $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent):/);
//}
//]);

//app.filter("trust", ['$sce', function ($sce) {
//    return function (htmlCode) {
//        return $sce.trustAsHtml(htmlCode);
//    }
//}]);
//app.filter('unsafe', function ($sce) {
//    return function (val) {
//        return $sce.trustAsHtml(val);
//    };
//});

//app.directive('compileHtml', function ($compile) {
//    return {
//        restrict: 'AE',
//        link: function (scope, element, attr) {
//            attr.$observe('ngBindHtml', function () {
//                if (attr.ngBindHtml) {
//                    $compile(element[0].children)(scope);
//                }
//            })
//        }
//    };
//});

app.controller("GrapevineLive", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    $(document).on("click", ".OpenLivesStream", function (e) {
        videoselfmarkbox(".OpenLivesStreampoint", ".OpenLivesStream", $(this));
        var LiveFrom = $(this).attr("LiveFrom");
        $(".StartLive").attr("LiveFrom", LiveFrom);
        var FeedObjectTypeID = $(this).attr("FeedObjectTypeID");
        GetLiveFeeds(FeedObjectTypeID);
        crm_get_Feed_ad("0");
        setTimeout(function img() {
            if ($("#news_ads_img").attr("src") != "") {
                $("#ads-type_img").modal("open");
            }
            else {
                setTimeout(img, 1000);
            }
        }, 1000)
    });

    function FeedPopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/FeedPopUps",
            data: {},
            success: function (response) {
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);
                var Length = $("#feedrefresh").find(".modal").length;
                $("#feedrefresh").find(".modal").each(function (i) {
                    //$(this).modal();
                    basicModal($(this));
                    if (i == Length - 1) {
                        IsFeedPopupLoaded = true;
                    }
                });
            }
        });
    }
    var IsStoryPartialLoaded = false;
    function ReturnPartial(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            //async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                $(".AppendPartial[PageName='" + PageName + "']").find(".modal").each(function () {
                    //$(this).modal();
                    basicModal($(this));
                });
            }
        });
    }

    $(document).on("click", ".gobackHome", function () {
        var backurl = urlParam("backpage");
        window.location.href = backurl.replace(/!/g, "&");
    })
    $(document).ready(function () {
        
        FeedPopUps();
        var FeedObjectTypeID = "20";
        GetLiveFeeds(FeedObjectTypeID);
        crm_get_Feed_ad("0");
        setTimeout(function img() {
            if ($("#news_ads_img").attr("src") != "") {
                $("#ads-type_img").modal("open");
            }
            else {
                setTimeout(img, 1000);
            }
        }, 1000);
        setTimeout(function () {
            ReturnPartial("_Channels");
        }, 3000);
        if (window.location.href.indexOf("GrapevineLive") != -1) {
            $("#golive").modal("open");
        }
    });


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
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    function GetLiveFeeds(FeedObjectTypeID) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { FeedChannelID: "0", FeedBy: "User", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: "0", ObjectTypeID: FeedObjectTypeID, FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
            success: function (response) {
                if (FeedObjectTypeID == "8") {
                    $("#LiveFeeds").html(response);
                }
                else if (FeedObjectTypeID == "32") {
                    $("#MeetingFeeds").html(response);
                }
                else if (FeedObjectTypeID == "20") {
                    $("#LiveStreamFeeds").html(response);
                    setTimeout(function () {
                        view_videoSelfplay();
                    }, 200)
                }
                else {
                    $("#LiveAudioFeeds").html(response);
                }
            }
        });
    }
   
    $(document).on("click", ".StartLive[LiveType!='ActivityLive'][isEvent!='Yes']", function (e) {
        var media_server = $(this).attr("media_server");
        var FeedID = $(this).attr("FeedID");
        var activityid = $(this).attr("activityid");
        var LiveFrom = $(this).attr("LiveFrom");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var PageFeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var FeedByContactid = $("#customer_applicant").val();
        var FeedObjectTypeID = $(this).attr("FeedObjectTypeID");
        var FormatText = "";
        var Upto = $(this).attr("Upto");
        if (Upto == "10" || Upto == "100") {
            FormatText = "nonms";
        }
        else {
            FormatText = "ms";
        }
        if (media_server == "rtmp") {
            FormatText = "media_server";
        }
        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = "";
        var ObjectID = "0";
        var MyRole = "Admin";
        var Signal = "LCV"
        if (FeedObjectTypeID == "7") {
            Signal = "LCA";
        }
        var StartDate = today.toShortFormat();
        var FormatAmPm = formatAMPM(new Date());
        StartDate = StartDate + " " + FormatAmPm;
        var Description = "";
        if (PageFeedChannelID == undefined) {
            PageFeedChannelID = "0";
        }
       
            FeedID = get_sequence_FeedID(1);
        
        $(".StartLiveWithImage").attr("FeedID", FeedID);
        $(".StartRTMPLive").attr("FeedID", FeedID);
        $(".rtmpFeedID").html(FeedID);
        window.location.href = "intent://CheckPermission#Intent;scheme=http;";
        StartLiveWithImage(media_server).then((response) => {
            if (response) {
                
                
                description = $("#LiveSessionDescription").val();
                var fileurl = $(".StartLiveWithImage").attr("FileURL");
                if (fileurl)
                {
                    ObjectID = get_sequence_FeedID(3);
                }
                
                var FeedChannelID = $(".StartLiveWithImage").attr("FeedChannelID");
                var VisibilityID = $(".StartLiveWithImage").attr("FeedVisibilityID");
                if (VisibilityID == undefined || VisibilityID == null || VisibilityID == "") {
                    VisibilityID = "3";
                }
                var VisibilitySpecificFriendList = "";
                var VisibilityExceptFriendList = "";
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
                        if (VisibilityExceptFriendList == "") {
                            VisibilityExceptFriendList = $(this).attr("contactid");
                        }
                        else {
                            VisibilityExceptFriendList = VisibilityExceptFriendList + "," + $(this).attr("contactid");
                        }
                    });
                }
                if (VisibilityID == undefined) {
                    VisibilityID = "4";
                }
                FormatText = media_server + "!" + fileurl + "!" + description + "!" + ObjectID;
                CreateDriectoryOnFTP(FeedID);
                if (LiveFrom == "Page") {
                    crm_Insert_Feed_Post(PageFeedChannelID, "0", FormatText, FeedObjectTypeID, "1", VisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, $("#customer_applicant").val(), "", "MeesageFeed", VisibilityExceptFriendList, VisibilitySpecificFriendList, "0", "Text", "0", "0", "0", FeedID, "1");
                }
                else {
                    crm_Insert_Feed_Post(FeedChannelID, "0", FormatText, FeedObjectTypeID, "1", VisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, $("#customer_applicant").val(), "", "MeesageFeed", VisibilityExceptFriendList, VisibilitySpecificFriendList, "0", "Text", "0", "0", "0", FeedID, "1");
                }
                var ImageFileLength = $(".StartLiveWithImage").attr("ImageFileLength");
                if (fileurl) {
                    crm_insert_feed_objects(FeedID, fileurl.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", "0.0");
                }
                
                var m3u8File = "/" + FeedID + "/master.m3u8";
                var BacthFileName = "SPINLIVE.bat";
                if (media_server == "nonms" || media_server == "ms") {
                    m3u8File = "/" + FeedID + "/" + ObjectID + ".webm";
                    BacthFileName = "SPINLIVEWEBRTC.bat";
                }
                if (fileurl) {
                    crm_insert_feed_objects(FeedID, m3u8File, "", "0.0", "2", "0.0", "", ObjectID, "");
                }
                
                var ffmpeg_path = $rootScope.CDN_PATH + $rootScope.ffmpegpath;
                var rtmpLink = '"-"';
                var filename_type = "webm";
                if (media_server == "rtmp") {
                    rtmpLink = '"rtmp://cdn.grapevine.work:1935/live/' + FeedID + '"';
                    filename_type = "flv";
                }
                var BatchFileParametres = '"' + ffmpeg_path + '"' + ' ' + rtmpLink + ' ' + '"' + $rootScope.CDN_PATH + '\\grapevine.work\\' + FeedID + '"' + ' ' + '"' + ObjectID + '"' + ' ' + '"' + filename_type + '"';
                var result = GetFeedDetail(FeedID);
                var FeedTagString = $(result.FeedTagString).text();
                crm_insert_feed_video_process_jobs(FeedID, ObjectID, BacthFileName, BatchFileParametres);
                var globalChannel = 'grapevine-webrtc-' + FeedID;
                if ($(".ShareToEntity:checked").length > 0) {
                    $(".ShareToEntity:checked").each(function () {
                        var ms_nonms = "ms";
                        if (Upto == "10" || Upto == "100") {
                            ms_nonms = "nonms";
                        }
                        var ShareToFeedChannelID = $(this).attr("FeedChannelID");
                        SendMessageNotification("0", ShareToFeedChannelID, description + "!" + fileurl + "!" + FeedTagString + "!" + ms_nonms, Signal, FeedID, "0");
                    })
                }
                if (media_server == "rtmp") {
                    RTMPLivePopUp().then((response) => {
                        if (response) {

                        }
                    });
                    return false;
                }
                var Description = $("#LiveSessionDescription").val();
                if (Upto == "10" || Upto == "100") {
                    if (LiveFrom != "Page") {
                        PageFeedChannelID = "0";
                    }
                    if (fileurl == undefined || fileurl == "" || fileurl == null) {
                        fileurl = $("#user_image").val();
                    }
                    if (description == undefined || description == "" || description == null) {
                        description = "Started Live";
                    }
                    if (LiveFrom == "Page") {
                        SendMessageNotification(FeedChannelID, PageFeedChannelID, description + "!" + fileurl + "!" + FeedTagString + "!nonms", Signal, FeedID, "0");
                    }
                    else {
                        SendMessageNotification(FeedChannelID, "0", description + "!" + fileurl + "!" + FeedTagString + "!nonms", Signal, FeedID, "0");
                    }

                    if (media_server == "HLS" || media_server == "rtmp") {
                        window.location.href = "/Grapevine/VideoCall.html?MyFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + PageFeedChannelID + "&MyRole=" + MyRole + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate + "&LiveSessionDescription=" + Description + "&media_server=" + media_server + "&ObjectID=" + ObjectID;
                    }
                    else {
                        window.location.href = "/Grapevine/VideoCall.html?MyFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + PageFeedChannelID + "&MyRole=" + MyRole + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate + "&LiveSessionDescription=" + Description + "&media_server=" + media_server + "&ObjectID=" + ObjectID;
                    }

                }
                else {
                    var isAllowed = ms_find_user();
                    if (isAllowed == 0) {
                        if (LiveFrom == "Page") {
                            SendMessageNotification(FeedChannelID, PageFeedChannelID, description + "!" + fileurl + "!" + FeedTagString + "!ms", Signal, FeedID, "0");
                        }
                        else {
                            SendMessageNotification(FeedChannelID, "0", description + "!" + fileurl + "!" + FeedTagString + "!ms", Signal, FeedID, "0");
                        }
                        if (LiveFrom == "Page") {
                            VideoCalluserMediaServer(FeedChannelID, PageFeedChannelID, FeedID, Signal, StartDate, "Admin", "ms");
                        }
                        else {

                            VideoCalluserMediaServer(FeedChannelID, "0", FeedID, Signal, StartDate, "Admin", "ms");
                        }
                        if (fileurl == undefined || fileurl == "" || fileurl == null) {
                            fileurl = $("#user_image").val();
                        }
                        if (description == undefined || description == "" || description == null) {
                            description = "Started Live";
                        }
                      
                        $("#golive").modal("close");

                    }
                    else {
                        $("#close_all_connection").modal("open");
                        close_all_connection().then((response) => {
                            if (response) {

                                $("#golive").modal("close");
                                $("#close_all_connection").modal("close");
                                if (LiveFrom == "Page") {
                                    VideoCalluserMediaServer(FeedChannelID, PageFeedChannelID, FeedID, Signal, StartDate, "Admin", "ms");
                                }
                                else {
                                    VideoCalluserMediaServer(FeedChannelID, "0", FeedID, Signal, StartDate, "Admin", "ms");
                                }
                                if (fileurl == undefined || fileurl == "" || fileurl == null) {
                                    fileurl = $("#user_image").val();
                                }
                                if (LiveFrom == "Page") {
                                    SendMessageNotification(FeedChannelID, PageFeedChannelID, description + "!" + fileurl + "!" + FeedTagString, Signal, FeedID, "0");
                                }
                                else {
                                    SendMessageNotification(FeedChannelID, PageFeedChannelID, description + "!" + fileurl + "!" + FeedTagString, Signal, FeedID, "0");
                                }

                            }
                            else {
                                $("#close_all_connection").modal("close");
                            }
                        });
                    }
                }
            }
        });
        e.stopImmediatePropagation();
    });
    function CreateDriectoryOnFTP(FolderName) {
        $.ajax({
            type: "GET",
            url: "/workplace/CreateDriectoryOnFTP",
            data: { FolderName: FolderName },
            async: false,
            success: function (response) {

            }

        });
    }
    function close_all_connection() {
        return new Promise((resolve) => {
            $(document).on("click", "#closeAllConnection", function () {
                Connection_PCIndex();
                resolve(true);
            });
            $(document).on("click", ".Cancel", function () {
                resolve(false);
            });
        });
    }
    function Connection_PCIndex() {
        $.ajax({
            type: "GET",
            url: "/workplace/Connection_PCIndex",
            async: false,
            success: function (response) {
                $.each(response, function (i) {
                    var connected = response[i];
                    var ChannelID = connected.ChannelID;
                    var UUID = connected.UUID;
                    var RoleID = connected.RoleID;
                    var Signal = "#503." + ChannelID + "." + UUID + "." + RoleID
                    //pubnub.signal({
                    //    channel: 'grapevine-channel',
                    //    message: Signal
                    //});
                })
            }
        })
    }
    function StartLiveWithImage(media_server) {
        return new Promise((resolve) => {
            $(document).on("click", ".StartLiveWithImage", function () {
                if (window.location.href.indexOf("Feeds_UserGroup") != -1 || window.location.href.indexOf("Feeds_Groups") != -1) {
                    var feedchannel_id = urlParam("FeedChannelID");
                    var ParticipantTypeID = urlParam("ParticipantTypeID");
                    $(".StartLiveWithImage").attr("FeedChannelID", feedchannel_id);
                    $(".StartLiveWithImage").attr("feedchannelparticipanttypeid", ParticipantTypeID);
                    var FeedVisibilityID = "4";
                    if (ParticipantTypeID == "15") {
                        FeedVisibilityID = "3";
                    }
                    $(".StartLiveWithImage").attr("FeedVisibilityID", FeedVisibilityID);
                    $(this).removeAttr("SelectUserForLive");
                    $("#SharePost").attr("ShareFor", "Live");
                    $("#sharepost").modal("open");
                }
                else {
                    $("#ManageResPonsecreate_grapvinelisting").modal("open");
                }
                $(".GetTimeLineType").attr("SelectUserForLive", "SelectUserForLive");
                $(".ManageGetTimeLines").attr("SelectUserForLive", "SelectUserForLive");
                $(".GetTimeLineType[grouptab='mytimeline']").removeClass("SelectjobParticipants");
                $(".GetTimeLineType[grouptab='mytimeline']").removeClass("mytimeline");
                $(".GetTimeLineType[grouptab='mytimeline']").find("input[type='radio']").removeClass("SelectjobParticipants");
                $(".GetTimeLineType[grouptab='mytimeline']").find("input[type='radio']").removeClass("mytimeline");
            });

            $(document).on("click", ".GetTimeLineType[SelectUserForLive='SelectUserForLive']", function () {
                var grouptab = $(this).attr("grouptab");
                var feedchannelparticipanttypeid = $(this).attr("feedchannelparticipanttypeid");
                $(".SearchGroupPage").attr("grouptab", grouptab);
                $(".bindFriendEmail").attr("grouptab", grouptab);
                $(".SearchGroupPage").attr("feedchannelparticipanttypeid", feedchannelparticipanttypeid);
                var type = "CreateJobs";
                $(".SearchGroupPage").attr("type", type);
                var SearchString = ""
                var IncludeEmployees = $(".SearchGroupPage").attr("IncludeEmployees");
                if (IncludeEmployees == undefined) {
                    IncludeEmployees = "0";
                }
                $(this).removeAttr("SelectUserForLive");
                if (feedchannelparticipanttypeid != "1") {
                    GetAllGroupandPages(grouptab, feedchannelparticipanttypeid, type, SearchString, IncludeEmployees, "SelectUserForLive");
                }
                else {
                    var feedchannel_id = $("#user_FeedChannelID").val();
                    $(".StartLiveWithImage").attr("FeedChannelID", feedchannel_id);
                    $("#groupprivacy").modal("open");
                    $(".ShareGroupPrivacyType").attr("LiveVideo", "LiveVideo");

                }
                $("#ManageResPonsecreate_grapvinelisting").modal("close");
                $(".StartLiveWithImage").attr("feedchannelparticipanttypeid", feedchannelparticipanttypeid);
            })
            $(document).on("click", ".grouppagelisting[SelectUserForLive='SelectUserForLive']", function () {
                var feedchannel_id = $(this).attr("feedchannel_id");
                var ParticipantTypeID = $(this).attr("feedchannelparticiapnttypeid");
                $(".StartLiveWithImage").attr("FeedChannelID", feedchannel_id);
                $(".StartLiveWithImage").attr("feedchannelparticipanttypeid", ParticipantTypeID);
                var FeedVisibilityID = "4";
                if (ParticipantTypeID == "15") {
                    FeedVisibilityID = "3";
                }
                $(".StartLiveWithImage").attr("FeedVisibilityID", FeedVisibilityID);
                $(this).removeAttr("SelectUserForLive");
                $("#SharePost").attr("ShareFor", "Live");
                $("#sharepost").modal("open");
            });
            $(document).on("click", "#SharePost[ShareFor='Live'],.CancelLiveShare", function () {
                var btn = $(this);
                $(this).removeAttr("ShareFor");
                $("#sharepost").modal("close");
                var FeedID = $(".StartLiveWithImage").attr("FeedID");
                var extension = [];
                var fileUpload = $("#getLiveImage").get(0);
                var files = fileUpload.files;
                var fileData = new FormData();
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);
                    extension.push(files[i].name.split('.')[1]);
                }
                $("#select_workteam_group").modal("close");
                $("#startlive_confimation").modal("close");
                $("#groupprivacy").modal("close");
                $(".GetTimeLineType[grouptab='mytimeline']").addClass("SelectjobParticipants");
                $(".GetTimeLineType[grouptab='mytimeline']").addClass("mytimeline");
                $(".GetTimeLineType[grouptab='mytimeline']").find("input[type='radio']").addClass("SelectjobParticipants");
                $(".GetTimeLineType[grouptab='mytimeline']").find("input[type='radio']").addClass("mytimeline");
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedID + '&website_id=9',
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        url = response;
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var duration = "0.0";
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            var extn = extension[i];
                            if (extn == "jpg" || extn == "jpeg" || extn == "png") {
                                FeedObjectTypeID = "31";
                            }
                            else if (extn == "mp4" || extn == "mkv" || extn == "gif" || extn == "3gp" || extn == "wmv" || extn == "webm" || extn == "m4v") {
                                FeedObjectTypeID = "31";
                            }
                            else if (extn == "xlsx" || extn == "xls" || extn == "doc" || extn == "docx" || extn == "ppt" || extn == "pptx" || extn == "txt" || extn == "pdf") {
                                FeedObjectTypeID = "10";
                            }
                            else if (extn == "mp3" || extn == "m4a") {
                                FeedObjectTypeID = "13";
                            }
                            if (FeedObjectTypeID == "5" || FeedObjectTypeID == "6") {
                                FeedObjectTypeID = "31";
                            }
                            $(".StartLiveWithImage").attr("FileURL", url);
                            $(".StartLiveWithImage").attr("ImageFileLength", ImageFileLength);
                        });
                        if (!btn.hasClass("CancelLiveShare")) {
                            btn.attr("FeedID", FeedID);
                            SharePost(btn);
                        }
                        $("#startlive_confimation").modal("close");
                        resolve(true);
                    }
                });
            });

            $(document).on("click", ".ShareGroupPrivacyType[LiveVideo='LiveVideo']", function () {
                var FeedVisibilityID = $(this).attr("value");
                $(".StartLiveWithImage").attr("FeedVisibilityID", FeedVisibilityID);
                var FeedID = $(".StartLiveWithImage").attr("FeedID");
                $(this).removeAttr("LiveVideo");
                $("#SharePost").attr("ShareFor", "Live");
                $("#sharepost").modal("open");
            });
            $(document).on("click", ".CancelLiveWithImage", function () {
                $("#liveeventmsg").modal("close");
                $("#startlive_confimation").modal("close");
                resolve(false);
            });
            $("#startlive_confimation").modal("open");
        });
    }
    function RTMPLivePopUp() {
        return new Promise((resolve) => {

            $(document).on("click", ".CancelLiveWithImage", function () {
                $("#liveeventmsg").modal("close");
                resolve(false);
            });
            $(document).on("click", ".StartRTMPLive", function () {
                $("#liveeventmsg").modal("close");
                resolve(true);
            });

            $("#liveeventmsg").modal("open");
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
                data: { User_FeedChannelID: User_FeedChannelID, FeedChannelID: FeedChannelID, Message: Message, Type: type, FeedID: FeedID, ParticipantTypeID: ParticipantTypeID, FeedChannel_Name: FeedChannel_Name, CustomListID: CustomListID, NotificationImage: NotificationImage, Title: Title },
                success: function (response) {
                }
            });
            resolve(true);
        })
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
    function VideoCalluserMediaServer(user_FeedChannelID, FeedChannelID, FeedID, Signal, StartDate, MyRole, media_server) {
        $(".SendMessageToLive").attr("Fromuuid", FeedChannelID);
        $(".SendMessageToLive").attr("VideoType", Signal);
        $('#gravine_browser').addClass("thermal_window");
        $('#gravine_browser').attr("thermal_window_name", "audiocall");
        $('#gravine_browser').attr("thermal_window_name", "audiocall");
        //$('#gravine_browser').modal("open");
        var Description = $("#LiveSessionDescription").val();
        window.location.href = "/Grapevine/VideoCall.html?MyFeedChannelID=" + user_FeedChannelID + "&UserFeedChannelID=" + FeedChannelID + "&MyRole=" + MyRole + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate + "&LiveSessionDescription=" + Description + "&media_server=" + media_server;
        //$("iframe[name=gravine_browser]").attr("src", "/workplace/VideoCallWithServer?MyFeedChannelID=" + user_FeedChannelID + "&UserFeedChannelID=" + FeedChannelID + "&MyRole=" + MyRole + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate + "&LiveSessionDescription=" + Description + "&media_server=" + media_server);
        //$("body").css("overflow", "hidden");
        //$('.gravine_browser').click(function () {
        //    if ($(this).hasClass("floatmodal")) {
        //        $('.gravine_browser').removeClass("floatmodal");
        //    }
        //})
        //document.getElementById('gravine_browser_iframe').onload = function () {
        //    var close_video1 = $("iframe[name=gravine_browser]").contents().find("#close-video1");
        //    var reject_call = $("iframe[name=gravine_browser]").contents().find("#reject-call");
        //    var close_video = $("iframe[name=gravine_browser]").contents().find("#close-video");
        //    var remote_video = $("iframe[name=gravine_browser]").contents().find("#Slidervideos");
        //    var MinimizeScreen = $("iframe[name=gravine_browser]").contents().find("#MinimizeScreen");
        //    var reject_audio_call = $("iframe[name=gravine_browser]").contents().find("#reject-audio-call");
        //    var close_audio_video = $("iframe[name=gravine_browser]").contents().find("#close-audio");
        //    var CloseByNotify = $("iframe[name=gravine_browser]").contents().find("#CloseByNotify");
        //    var MinimizeFrame = $("iframe[name=gravine_browser]").contents().find("#MinimizeFrame");
        //    if (Signal.indexOf("MEET") != -1) {
        //        var Meetingremotevideo = $("iframe[name=gravine_browser]").contents().find("#Meeting-remote-video");
        //        $(Meetingremotevideo).click(function () {
        //            $('#gravine_browser').modal("close");
        //            $("iframe[name=gravine_browser]").html("")
        //            $("iframe[name=gravine_browser]").removeAttr("src");
        //            $("body").css("overflow", "scroll");
        //            window.location.href = "intent://EndCall#Intent;scheme=http;";
        //        });
        //    }
        //    $(MinimizeFrame).click(function () {
        //        $('#gravine_browser').removeClass("floatmodal");
        //    });
        //    $(CloseByNotify).click(function () {
        //        $('#gravine_browser').modal("close");
        //        $("iframe[name=gravine_browser]").html("")
        //        $("iframe[name=gravine_browser]").removeAttr("src");
        //        $("body").css("overflow", "scroll");
        //        window.location.href = "intent://EndCall#Intent;scheme=http;";
        //    });
        //    $(MinimizeScreen).click(function () {
        //        $('#gravine_browser').addClass("floatmodal");
        //    });
        //    $(remote_video).click(function () {
        //        $('.gravine_browser').removeClass("floatmodal");
        //    });
        //    $(close_video1).click(function () {
        //        $('#gravine_browser').modal("close");
        //        $("iframe[name=gravine_browser]").html("")
        //        $("iframe[name=gravine_browser]").removeAttr("src");
        //        $("body").css("overflow", "scroll");
        //        if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1) {
        //            if (Signal.indexOf("!101.VCS") != -1) {
        //                Signal = "#103.VCR." + FeedChannelID;
        //            }
        //            else {
        //                Signal = "#203.ACR." + FeedChannelID;
        //            }
        //            SendMessageNotification(user_FeedChannelID, FeedChannelID, "", Signal, FeedID, "0");
        //        }
        //        window.location.href = "intent://EndCall#Intent;scheme=http;";
        //    });
        //    $(close_video).click(function () {
        //        $('#gravine_browser').modal("close");
        //        $("iframe[name=gravine_browser]").removeAttr("src");
        //        $("body").css("overflow", "scroll");
        //        window.location.href = "intent://EndCall#Intent;scheme=http;";

        //    });
        //    $(reject_call).click(function () {
        //        $('#gravine_browser').modal("close");
        //        $("iframe[name=gravine_browser]").html("")
        //        $("iframe[name=gravine_browser]").removeAttr("src");
        //        $("body").css("overflow", "scroll");
        //        window.location.href = "intent://EndCall#Intent;scheme=http;";
        //    })
        //    $(close_audio_video).click(function () {
        //        $('#gravine_browser').modal("close");
        //        $("iframe[name=gravine_browser]").html("")
        //        $("iframe[name=gravine_browser]").removeAttr("src");
        //        $("body").css("overflow", "scroll");
        //        window.location.href = "intent://EndCall#Intent;scheme=http;";
        //    });
        //    $(reject_audio_call).click(function () {
        //        $('#gravine_browser').modal("close");
        //        $("iframe[name=gravine_browser]").html("")
        //        $("iframe[name=gravine_browser]").removeAttr("src");
        //        $("body").css("overflow", "scroll");
        //        window.location.href = "intent://EndCall#Intent;scheme=http;";
        //    })
        //};
        var Message = $("#user_name").val();
        Message = "Incoming video call from " + Message;
        if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1) {
            SendMessageNotification(user_FeedChannelID, FeedChannelID, Message, Signal.replace("!", "#"), FeedID, "0");
        }
    }

    function grouppagelistingfunc(thispos, logo, type, FeedChannelTitle, FeedChannelParticiapntTypeID, FeedChannelContactID, FeedChannel_ID) {
        var grouppagelisting = $(".grouppagelisting:first-child")[0].outerHTML;
        if (thispos == "0") {
            $(".ShowAllGroupandPages").html(" ");
        }
        $(".ShowAllGroupandPages").append(grouppagelisting);
        $(".grouppagelisting").eq(thispos).find(".grouppagelisting_logo").attr({ "src": logo, "alt_firstleter": FeedChannelTitle.slice(0, 1) });
        $(".grouppagelisting").eq(thispos).find(".grouppagelisting_title").text(FeedChannelTitle);
        $(".grouppagelisting").eq(thispos).find(".grouppagelisting_type").text(type);
        $(".grouppagelisting").eq(thispos).attr({ "feedchannellogo": logo, "FeedChannelParticiapntTypeID": FeedChannelParticiapntTypeID, "FeedChannelContactID": FeedChannelContactID, "FeedChannel_ID": FeedChannel_ID, "FeedChannelTitle": FeedChannelTitle });
        $(".grouppagelisting").eq(thispos).removeClass("selectPagesworkteamgroup");
        $(".grouppagelisting").eq(thispos).removeClass("SelectGroupPageForManage");
        $(".grouppagelisting").eq(thispos).addClass(GlobalClass);
    }
    function GetAllGroupandPages(grouptab, feedchannelparticipanttypeid, type, SearchString, IncludeEmployees, SelectUserForLive) {
        if (type == "ManageResponse") {
            if (feedchannelparticipanttypeid == "7") {
                $(".pageheadertitleSelect").html("");
                $(".pageheadertitleSelect").html("Select Your Group");
                type = "Group";
                $.ajax({
                    type: "GET",
                    url: "/workplace/ShowAllGroupandPages",
                    data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
                    async: false,
                    success: function (response) {
                        if (response.length < 1) {
                            $(".ShowAllGroupandPages").addClass("hide");
                        }
                        else {
                            $(".ShowAllGroupandPages").removeClass("hide");
                        }
                        $.each(response, function (i) {
                            grouppagelistingfunc(i, response[i].FeedChannelLogo, type, response[i].FeedChannelTitle, response[i].FeedChannelParticiapntTypeID, response[i].FeedChannelContactID, response[i].FeedChannel_ID)

                        });
                    }
                })
                $("#ShowAllGroupandPages").modal("open");
            }
            else if (feedchannelparticipanttypeid == "9") {
                $(".pageheadertitleSelect").html("");
                $(".pageheadertitleSelect").html("Select Your Work Team");
                type = "Work Team";
                $.ajax({
                    type: "GET",
                    url: "/workplace/ShowAllGroupandPages",
                    data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
                    async: false,
                    success: function (response) {
                        if (response.length < 1) {
                            $(".ShowAllGroupandPages").addClass("hide");
                        }
                        else {
                            $(".ShowAllGroupandPages").removeClass("hide");
                        }
                        $.each(response, function (i) {
                            grouppagelistingfunc(i, response[i].FeedChannelLogo, type, response[i].FeedChannelTitle, response[i].FeedChannelParticiapntTypeID, response[i].FeedChannelContactID, response[i].FeedChannel_ID)


                        });

                    }
                })
                $("#ShowAllGroupandPages").modal("open");
            }
            else if (feedchannelparticipanttypeid == "15") {
                $(".pageheadertitleSelect").html("");
                $(".pageheadertitleSelect").html("Select Your Page");
                type = "Page";
                $.ajax({
                    type: "GET",
                    url: "/workplace/ShowAllGroupandPages",
                    data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
                    async: false,
                    success: function (response) {
                        if (response.length < 1) {
                            $(".ShowAllGroupandPages").addClass("hide");
                        }
                        else {
                            $(".ShowAllGroupandPages").removeClass("hide");
                        }
                        $.each(response, function (i) {
                            grouppagelistingfunc(i, response[i].FeedChannelLogo, type, response[i].FeedChannelTitle, response[i].FeedChannelParticiapntTypeID, response[i].FeedChannelContactID, response[i].FeedChannel_ID)

                        });

                    }
                })
                $("#ShowAllGroupandPages").modal("open");
            }
            else if (feedchannelparticipanttypeid == "1") {
                type = "MyTimeLine";
                $(".pageheadertitleSelect").html("");
                $(".pageheadertitleSelect").html("Select My Timeline");
                $.ajax({
                    type: "GET",
                    url: "/workplace/crm_Get_feed_Profile_PageDataforJobBind",
                    data: {},
                    async: false,
                    success: function (response) {
                        grouppagelistingfunc(0, response.Logo, type, response.FeedChannelTitle, "1", response.ContactID, response.FeedChannel_ID)
                    }
                })
                $("#ShowAllGroupandPages").modal("open");

            }
            if (SelectUserForLive == "SelectUserForLive") {
                $(".grouppagelisting").attr("SelectUserForLive", "SelectUserForLive");
            }
        }


        else {
            if (feedchannelparticipanttypeid == "7") {

                type = "Group";
                $(".pageheadertitleSelect").html("");
                $(".pageheadertitleSelect").html("Select Your Group");
                $.ajax({
                    type: "GET",
                    url: "/workplace/ShowAllGroupandPages",
                    data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString, IncludeEmployees: IncludeEmployees },
                    async: false,
                    success: function (response) {
                        if (response.length < 1) {
                            $(".ShowAllGroupandPages").addClass("hide");
                        }
                        else {
                            $(".ShowAllGroupandPages").removeClass("hide");
                        }
                        $.each(response, function (i) {
                            grouppagelistingfunc(i, response[i].FeedChannelLogo, type, response[i].FeedChannelTitle, response[i].FeedChannelParticiapntTypeID, response[i].FeedChannelContactID, response[i].FeedChannel_ID)
                        });

                    }
                })
                $("#ShowAllGroupandPages").modal("open");

            }
            else if (feedchannelparticipanttypeid == "9") {
                type = "Work Team";
                $(".pageheadertitleSelect").html("");
                $(".pageheadertitleSelect").html("Select Your Work Team");
                $.ajax({
                    type: "GET",
                    url: "/workplace/ShowAllGroupandPages",
                    data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString, IncludeEmployees: IncludeEmployees },
                    async: false,
                    success: function (response) {
                        if (response.length < 1) {
                            $(".ShowAllGroupandPages").addClass("hide");
                        }
                        else {
                            $(".ShowAllGroupandPages").removeClass("hide");
                        }
                        $.each(response, function (i) {
                            grouppagelistingfunc(i, response[i].FeedChannelLogo, type, response[i].FeedChannelTitle, response[i].FeedChannelParticiapntTypeID, response[i].FeedChannelContactID, response[i].FeedChannel_ID)
                        });

                    }
                })
                $("#ShowAllGroupandPages").modal("open");
            }
            else if (feedchannelparticipanttypeid == "15") {

                type = "Page";
                $(".pageheadertitleSelect").html("");
                $(".pageheadertitleSelect").html("Select Your Page");
                $.ajax({
                    type: "GET",
                    url: "/workplace/ShowAllGroupandPages",
                    data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString, IncludeEmployees: IncludeEmployees },
                    async: false,
                    success: function (response) {
                        if (response.length < 1) {
                            $(".ShowAllGroupandPages").addClass("hide");
                        }
                        else {
                            $(".ShowAllGroupandPages").removeClass("hide");
                        }
                        $.each(response, function (i) {
                            grouppagelistingfunc(i, response[i].FeedChannelLogo, type, response[i].FeedChannelTitle, response[i].FeedChannelParticiapntTypeID, response[i].FeedChannelContactID, response[i].FeedChannel_ID)
                        });

                    }
                })
                $("#ShowAllGroupandPages").modal("open");
            }
            else if (feedchannelparticipanttypeid == "1") {
                type = "MyTimeLine";
                $(".pageheadertitleSelect").html("");
                $(".pageheadertitleSelect").html("Select My Timeline");
                $.ajax({
                    type: "GET",
                    url: "/workplace/crm_Get_feed_Profile_PageDataforJobBind",
                    data: {},
                    async: false,
                    success: function (response) {
                        if (response.length < 1) {
                            $(".ShowAllGroupandPages").addClass("hide");
                        }
                        else {
                            $(".ShowAllGroupandPages").removeClass("hide");
                        }
                        grouppagelistingfunc(0, response.Logo, type, response.FeedChannelTitle, "1", response.ContactID, response.FeedChannel_ID)

                    }
                })
                $("#ShowAllGroupandPages").modal("open");

            }
            if (SelectUserForLive == "SelectUserForLive") {
                $(".grouppagelisting").attr("SelectUserForLive", "SelectUserForLive");
            }
        }
    }
    $(document).on("change", "#getLiveImage", function (e) {
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        $(this).prev().attr("src", window.URL.createObjectURL(files[0]));
        e.stopImmediatePropagation();
    });
    function ms_find_user() {
        var result = 0;
        $.ajax({
            type: "GET",
            url: "/workplace/ms_find_user",
            data: {},
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    $(document).on("click", "#JoinMeetingByID", function () {
        $(".MeetingFeedIDdiv").removeClass("hide-im");
        $(".MeetingDetail").html("Meeting Detail");
        $(".JoinWithPassWord").attr("FeedID", "0");
        $(".MeetingID").addClass("hide-im");
        $(".JoinWithPassWord").html("Join Meeting");
        $(".MeetingID").html("Meeting ID#: ");
        $(".LiveMethod").html("Meeting ID");
        $("#LiveMeetingPassword").modal("open");
        $("#LiveMeetingPasswordinput").val("");
    });

    $(document).on("click", ".JoinWithPassWord", function () {
        var FeedID = $(this).attr("FeedID");
        var Role = $(this).attr("Role");
        var ActivityTypeID = $(this).attr("ActivityTypeID");
        var activityid = $(this).attr("activityid");
        var Signal = $(this).attr("Signal");
        var ObjectID = $(this).attr("ObjectID");
        var FeedObjectTypeID = $(this).attr("FeedObjectTypeID");
        var ActivityDetails = $(this).attr("ActivityDetails");
        var FeedChannelID = "";
        var FeedbyFeedChannelID = "";
        if (FeedID == "0") {
            FeedID = $("#MeetingFeedID").val();
            var result = GetFeedDetail(FeedID);
            var CoHosts = result._ActivityPollDetails.CoHosts;
            CoHosts = CoHosts.split(",");
            FeedbyFeedChannelID = result.FeedbyFeedChannelID;
            FeedChannelID = $("#user_FeedChannelID").val();
            var index = CoHosts.findIndex(x => x == FeedChannelID);
            ActivityDetails = result._ActivityPollDetails.ActivityDetails;
            if (FeedbyFeedChannelID == FeedChannelID) {
                Role = "Admin";
            }
            else if (index != -1) {
                Role = "Publisher";
            }
            else {
                Role = "Subscriber";
            }
            Signal = "!500.MEET." + FeedChannelID + ".ms." + FeedID;
            ActivityTypeID = "4";
        }
        else {
            FeedChannelID = $("#user_FeedChannelID").val();
            FeedbyFeedChannelID = $(".JoinLiveMeeting[FeedID='" + FeedID + "']").attr("Admin");
        }
        var ChannelName = "grapevine-webrtc-" + FeedID;
        var StartDate = today.toShortFormat();
        var FormatAmPm = formatAMPM(new Date());
        StartDate = StartDate + " " + FormatAmPm;
        var LiveMeetingPassword = $("#LiveMeetingPasswordinput").val();
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllActivities",
            data: { FeedChannelID: FeedbyFeedChannelID, FeedID: FeedID, ActivityTypeID: ActivityTypeID, Password: LiveMeetingPassword },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    var IsPasswordOk = response[0].IsPasswordOk;
                    if ((IsPasswordOk == "1" && ActivityTypeID == "4") || (IsPasswordOk == 0 && response[0].IsPassword == 0)) {
                        VideoCalluserMediaServer(FeedChannelID, "0", FeedID, Signal, StartDate, Role, "ms");
                    }
                    else if (IsPasswordOk == "1" && (ActivityTypeID == "10" || ActivityTypeID == "11")) {
                        if (Role == "Admin") {
                            $("#livewith_option").modal("open");
                            $("#livewith_option").find(".StartLive").attr("FeedID", FeedID);
                            $("#livewith_option").find(".StartLive").attr("activityid", activityid);
                            $("#livewith_option").find(".StartLive").attr("ObjectID", ObjectID);
                            $("#livewith_option").find(".StartLive").attr("FeedObjectTypeID", FeedObjectTypeID);
                        }
                        else {
                            var media_server = crm_get_feed_activitiesJsonForLive("0", FeedID, ActivityTypeID, "0");
                            media_server = media_server.OnlineDeliveryMethod;
                            if (media_server == "rtmp") {
                                window.location.href = "intent://RTMP_Live&ObjectID=" + ObjectID + "&MyFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=0&MyRole=" +
                                Role + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate + "&LiveSessionDescription=" +
                                ActivityDetails + "&media_server=" + media_server + "#Intent;scheme=http;";
                            }
                            else if (media_server == "HLS") {
                                window.location.href = "/Grapevine/VideoCall.html?MyFeedChannelID=" + FeedChannelID
                                + "&UserFeedChannelID=0&MyRole=" + Role
                                + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate
                                + "&LiveSessionDescription=" + ActivityDetails + "&media_server=" + media_server
                                + "&ObjectID=" + ObjectID;
                            }
                            else {
                                window.location.href = "/Grapevine/VideoCall.html?MyFeedChannelID=" + FeedChannelID
                                + "&UserFeedChannelID=0&MyRole=" + Role
                                + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate
                                + "&LiveSessionDescription=" + ActivityDetails
                                + "&media_server=" + media_server + "&ObjectID=" + ObjectID;
                            }
                        }
                    }
                    else {
                        M.toast({ html: "Password is incorrect." }, 1000);
                    }
                }
            }
        });
    })
})