//import { cleanData } from "jquery";
var Is_pageLoaded = false;
var chatMessageChannel = "";

function pageLoaded() {
    Is_pageLoaded = true;
}

var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var pubnub_FeedChannelID = "";
var pubnub = "";
var input = "";
var box = "";

var app = angular.module("Page", ['angular.filter']).config([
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

app.controller("SinglePage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    $scope.main_model = {};
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    $scope.LoginUserImage = $("#user_image").val();

    var desktop = "";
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
    if (!isMobile.any()) {
        desktop = "Desktop";
    }
    var CountLoad = 0;
    var CountSinglePage = 0;
    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    if (urlParam("From") == "ForAdmin") {
        $(".ForAdmin").removeClass("hide");
        $(".ForUser").addClass("hide");
    }

    var FeedChannelID = urlParam("FeedChannelID");
    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    $rootScope.ContributorFeedChannelID = LoginFeedChannelID;

    //crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID);

    GetSinglePageDetails(urlParam("FeedChannelID"), LoginFeedChannelID);

    

    $scope.Page_Addresses = {};
    $scope.Page_Addresses._PlaceNametable = [];
    function crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID) {
        $http.get("/workplace/crm_get_feed_Page_Addresses?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.Page_Addresses = response.data;
            $scope.PlaceNametable = response.data._PlaceNametable;

            $scope.AddressName = response.data._PlaceNametable[0].AddressName;

            $(".AddressName").html(response.data._PlaceNametable[0].AddressName);
            $(".LocalityName").html(response.data._PlaceNametable[0].Locality);
            $(".CityName").html(response.data._PlaceNametable[0].City);
            $(".PostCode").html(response.data._PlaceNametable[0].PinCode);

            var AddressID=response.data._PlaceNametable[0].AddressID;
            $(".AddPageLocation").attr("addressid", AddressID);
            $(".UpdatePageAddress").attr("AddressID", AddressID);
            $(".SaveServiceAreaPage").attr("AddressID", AddressID);

            var Latitude = response.data._PlaceNametable[0].Latitude;
            var Longitude = response.data._PlaceNametable[0].Longitude;
            if (Latitude) {
                
                BindMapOnID("AddForm_LocationMap", Latitude, Longitude);
            }
            else {
                var Lat = $("#Latitude").val();
                var Long = $("#Longitude").val();
                BindMapOnID("AddForm_LocationMap", Lat, Long);
            }


            //SetmapToLocation(response.data._PlaceNametable[0].Latitude, response.data._PlaceNametable[0].Longitude, response.data._PlaceNametable[0].AddressName, "#AddForm_LocationMap");
            

            setTimeout(function () {
                showhidedelete();
            }, 2000)

        });
    }

    function BindMapOnID(MapID, Latitude, Longitude) {
        var mapOptions = {
            zoom: 13,
            center: new google.maps.LatLng(Latitude, Longitude),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };
        if (document.getElementById(MapID) != null) {
            map = new google.maps.Map(document.getElementById(MapID),
                mapOptions);
            var marker = new google.maps.Marker({
                map: map,
                position: new google.maps.LatLng(Latitude, Longitude),
            });
            google.maps.event.addListener(marker, 'click', function () {
                var infowindow = new google.maps.InfoWindow({
                    content: "<b>Name:" + $scope.Map_Name
                    //infowindow.setContent("<b>Name:" + Name);
                });
                infowindow.open(map, marker);
            });
        }
    }

    $scope.GetPageInfo = function () {

        var FeedChannelID = urlParam("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();

        crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID);
        crm_get_feed_PageType();
    }

    crm_get_feed_logoBanner_feeds(urlParam("FeedChannelID"))
    //var count = 0;
    //    if (count == 0) {
    //        GetSinglePageDetails(urlParam("FeedChannelID"), LoginFeedChannelID);
    //        count = 1;
    //}
    $(document).ready(function () {
        setTimeout(function run() {
            if (Is_pageLoaded) {
                LoadAllPartials();
            }

            else {
                setTimeout(run, 100);
            }
        }, 100);
    });

    function AllChannelsPartial() {
        $.ajax({
            type: "GET",
            url: "/workplace/AllChannelsPartial",
            //async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#AllChannels").html(result);
            }
        });
    }

    function LoadAllPartials() {
        ReturnPartial("_PagetabAllPopUps");
        ReturnPartial("_AddressPage");
        ReturnPartial("_SinglePagePopUp");
        ReturnPartial("_CreateGrapevinePage");
        
        loadGoogleChartsAPI();
        NearByPlacePopup();
        //SavedItems();
        //MusicPage_Partial();
        CreateGrapevinePage()
        LoadChat_Message_Partial();
        ReturnPartial("_GrapevineLive");
        ReturnPartial("_Review");
        ReturnPartial("_Collection");
        //ReturnPartial("_CreateStoryPartial");
        
        FeedPopUps();
        setTimeout(function () {
            crm_get_feed_feedchannel_toolbarbutton_agent("3");
            crm_get_feed_feedchannel_toolbarbutton_agent("5");
        }, 2000);
        SinglePagePopUp();
        SingleUserStoriesPartial();
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_get_feed_Page_Addresses_Page(LoginFeedChannelID, urlParam("FeedChannelID"));
        ProfileCompanyAdd("");
        GroupTabPopUps();
        AllChannelsPartial();
    }

    //$(document).on("change", "#UploadImageToStory", function () {
    //    var name = [];
    //    var path = [];
    //    $(".BigImageShow").html("");
    //    $(".sliderimgshow").html("");
    //    var id = $(this).attr("id");
    //    $("#SendImages").attr("UploadTo", "Story");
    //    for (var i = 0; i < $(this).get(0).files.length; ++i) {
    //        name.push($(this).get(0).files[i].name);
    //        path.push(URL.createObjectURL(event.target.files[i]));
    //        draimgbig(URL.createObjectURL(event.target.files[i]));
    //        if (i == 0) {
    //            $(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
    //        }
    //        $(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");

    //        $(".showon_galleryimgscreen > img:first-child").addClass("active");
    //    }
    //    $("#gallerysendpick").modal("open");

    //});

    //$(document).on("click", "#SendImages[UploadTo='Story']", function (e) {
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
    //    var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
    //    var isPosted = "1";
    //    var IsMessageFeed = "1";
    //    if (UploadTo == "Story" || UploadTo == "StoryWithMusic" || UploadTo == "StoryWithPoll") {
    //        FeedChannelID = User_FeedChannelID;
    //        TextMessage = "";
    //        FeedVisibilityID = "7";
    //        FeedByContactid = $("#customer_applicant").val();
    //        pubnubchannel = "";
    //        isPosted = "1";
    //        IsMessageFeed = "0";
    //    }
    //    if (UploadTo != "StoryWithPoll") {
    //        crm_Insert_Feed_Post_Page(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", IsMessageFeed, "File", "0", "0", CustomListID, FeedID, isPosted, "0");
    //    }
    //    else {
    //        var ScheduledDatetime = new Date();
    //        var StartDate = ScheduledDatetime.toShortFormat();
    //        var FormatAmPm = formatAMPM(ScheduledDatetime);
    //        StartDate = StartDate + " " + FormatAmPm;
    //        var ExpiryDateTime = ScheduledDatetime.addDays(3);
    //        var EndTime = ExpiryDateTime.toShortFormat();
    //        var EndTimeFormatAmPm = formatAMPM(ExpiryDateTime);
    //        EndTime = EndTime + " " + EndTimeFormatAmPm;
    //        var top = $(".grpvStoryPollbox").css("top");
    //        var left = $(".grpvStoryPollbox").css("left");
    //        var ActivityQuestion = $("#gallerysendpick").find(".grpvStoryPollbox .grpv_pollquestion").html();
    //        setTimeout(function () {
    //            var ActivityDescription = dom_value(top.replace("px", "")) + "," + dom_value(left.replace("px", ""))
    //            insert_Feed_Poll_story(FeedChannelID, "1", ActivityDescription, "", "0", "", "0.00",
    //                StartDate, EndTime, "0", "0", FeedVisibilityID, "",
    //                "", "0", "0", "", "", "", "",
    //                ActivityQuestion, "0", "", "1", "0", "", "1",
    //                "0", "", "", FeedID);
    //        }, 1)
    //    }
    //    var url = uploadfiles(FeedID, FeedChannelID, "Image", pubnubchannel);
    //    if (UploadTo == "Story" || UploadTo == "StoryWithPoll") {
    //        crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
    //    }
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

    //function crm_Feed_IsBlockedForMessage(FeedChannelID1, FeedChannelID2) {
    //    var result = "";
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_Feed_IsBlockedForMessage",
    //        data: { FeedChannelID1: FeedChannelID1, FeedChannelID2: FeedChannelID2 },
    //        async: false,
    //        success: function (response) {
    //            result = response;
    //        }
    //    });
    //    return result;
    //}

    //function crm_Insert_Feed_Post_Page(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID, IsPosted, LanguageID) {
    //    return new Promise((resolve) => {
    //        var Link = FormatText;
    //        if (FeedObjectTypeID == "15") {
    //            FormatText = "";
    //        }
    //        $.ajax({
    //            type: "GET",
    //            url: "/workplace/crm_Insert_Feed_Post",
    //            data: {
    //                FeedChannelID: FeedChannelID, WorkTeamID: WorkTeamID, FormatText: FormatText, FeedObjectTypeID: FeedObjectTypeID, FeedByID: FeedByID,
    //                FeedVisibilityID: FeedVisibilityID, ApplicationFeedEventType_ID: ApplicationFeedEventType_ID,
    //                Target_ID: Target_ID, BOTID: BOTID, FeedByContactid: FeedByContactid, MemberContactID: MemberContactID,
    //                Type: Type, VisibilityExceptFriendList: VisibilityExceptFriendList,
    //                VisibilitySpecificFriendList: VisibilitySpecificFriendList, IsMessageFeed: IsMessageFeed
    //                , IsPosted: IsPosted, ActivityID: ActivityID, ListingID: ListingID, CustomFriendListID: CustomFriendListID, FeedID: FeedID, LanguageID: LanguageID
    //            },
    //            async: false,
    //            success: function (response) {
    //                FeedID = response;
    //                if (FeedObjectTypeID == "15") {
    //                    var website = "";
    //                    if (Link != null) {
    //                        var LinkURL = Link.split('/');
    //                        $.each(LinkURL, function (i) {
    //                            if (i <= 2) {
    //                                if (website == "") {
    //                                    website = LinkURL[i] + "//";
    //                                }
    //                                else {
    //                                    website = website + LinkURL[i];
    //                                }
    //                            }
    //                            else {
    //                                return;
    //                            }
    //                        });
    //                        $.ajax({
    //                            type: "GET",
    //                            url: "/workplace/crm_feed_insert_LinkShare",
    //                            data: { LinkURL: Link, Blocked: "0", FeedID: FeedID, WebsiteName: website },
    //                            async: false,
    //                            success: function (response) {

    //                            }

    //                        })
    //                    }
    //                }

    //            }

    //        })
    //        resolve(FeedID);
    //    })


    //};


    //function insert_Feed_Poll_story(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidActivity, Currency, ParticipationAmount,
    //    ScheduleDateTime, ExpiryDateTime, AllowMultipleAnswers, AddOptionbyOthers, FeedVisibilityID, VisibilityExceptFriendList,
    //    VisibilitySpecificFriendList, CustomFriendListID, ObjectSourceID, MemberContactID, Place, Latitude, Longitude,
    //    ActivityQuestion, GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost,
    //    PostToBeApprovedByAdmin, EventPassword, CoHostOption, FeedID) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_feed_Activities",
    //        data: {
    //            FeedChannelID: FeedChannelID,
    //            ActivityTypeID: ActivityTypeID,
    //            ActivityDescription: ActivityDescription,
    //            ActivityDetails: ActivityDetails,
    //            PaidActivity: PaidActivity,
    //            Currency: Currency,
    //            ParticipationAmount: ParticipationAmount,
    //            ScheduleDateTime: ScheduleDateTime,
    //            ExpiryDateTime: ExpiryDateTime,
    //            AllowMultipleAnswers: AllowMultipleAnswers,
    //            AddOptionbyOthers: AddOptionbyOthers,
    //            FeedVisibilityID: FeedVisibilityID,
    //            VisibilityExceptFriendList: VisibilityExceptFriendList,
    //            VisibilitySpecificFriendList: VisibilitySpecificFriendList,
    //            CustomFriendListID: CustomFriendListID, ActivityQuestion: ActivityQuestion,
    //            CoHostsFeedChannelID: CohostsFeedChannelID,
    //            GuestCanInviteFriends: GuestCanInvite, Attendees: Attendees, activityID: activityID,
    //            TicketLink: TicketLink, OnlyAdminCanPost: OnlyAdminCanPost,
    //            PostToBeApprovedByAdmin: PostToBeApprovedByAdmin,
    //            IsPosted: "1",
    //            EventPassword: EventPassword,
    //            CoHostOption: CoHostOption, FeedID: FeedID
    //        },
    //        async: false,
    //        success: function (response) {
    //            var FeedID = "";
    //            var ActivityID = "";
    //            response = response.split("-");
    //            FeedID = response[0];
    //            ActivityID = response[1];
    //            $("#SendImages").attr("ActivityID", ActivityID);
    //            $("#gallerysendpick").find(".story_poll_option").each(function (i) {
    //                crm_insert_Feed_Activity_Option(FeedChannelID, ActivityID, i + 1, $(this).html(), "Add");
    //            });
    //        }
    //    });
    //}

    //function uploadfiles(FeedID, FeedChannelID, type, pubnubchannel) {
    //    var url = "";
    //    if (window.FormData !== undefined) {
    //        var extn = [];
    //        var fileUpload = "";
    //        var FileUploadExtra = "";
    //        var FileCameraPhoto = "";
    //        var SendImagesFromCamera = "";
    //        var files = [];
    //        var fileData = new FormData();
    //        var file_name = "";
    //        var FileSize = "";
    //        var fileCamerStoryPhoto = "";
    //        if (type == "Image") {
    //            fileUpload = $("#SendImagesToUser").get(0);
    //            if (pubnubchannel == "") {
    //                fileUpload = $("#UploadImageToStory").get(0);
    //            }
    //            files = fileUpload.files;
    //            if (files.length != $(".galleryimgscreen").length) {
    //                var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
    //                var dataURL = $(".galleryimgscreen.active").attr("src");
    //                if (dataURL.indexOf("data:image/png") != -1) {
    //                    var file = image_from_canvas(FeedChannelID);
    //                    fileData.append(fname, file);
    //                }
    //                files_duration.push("0.0");
    //            }
    //            if ($("#grapevine_camera").attr("UploadTo") == "Story") {
    //                var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
    //                var dataURL = $("#grapevine_camera").attr("capture_data");
    //                if (dataURL.indexOf("data:image/png") != -1) {
    //                    var file = image_from_canvas(FeedChannelID);
    //                    fileData.append(fname, file);
    //                    files_duration.push("0.0");
    //                }
    //            }
    //            for (var i = 0; i < files.length; i++) {
    //                if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {
    //                    if (i == 0) {
    //                        files_duration = [];
    //                    }
    //                    var fileURL = URL.createObjectURL(files[i]);
    //                    vid.src = fileURL;
    //                    vid.ondurationchange = function () {
    //                        files_duration.push(this.duration);
    //                        alert(this.duration);
    //                    };
    //                    fileData.append(files[i].name, files[i]);
    //                }
    //                else {
    //                    var dataURL = $($(".galleryimgscreen")[i]).attr("src");
    //                    if (dataURL.indexOf("data:image/png") != -1) {
    //                        var file = image_from_canvas(FeedChannelID);
    //                        fileData.append(files[i].name, file);
    //                    }
    //                    else {
    //                        fileData.append(files[i].name, files[i]);
    //                    }
    //                    files_duration.push("0.0");
    //                }
    //                extn.push(files[i].name.split('.')[1]);
    //                if (file_name == "") {
    //                    file_name = files[i].name;
    //                    FileSize = files[i].size;
    //                }
    //                else {
    //                    file_name = file_name + "," + files[i].name;
    //                    FileSize = FileSize + files[i].size;
    //                }
    //            }
    //            FileCameraPhoto = $("#SendCameraToUser").get(0);
    //            SendImagesFromCamera = $("#SendImagesFromCamera").get(0);
    //        }
    //        else if (type == "Audio") {
    //            fileUpload = $("#SendAudioToUser").get(0);
    //            files = fileUpload.files;
    //            for (var i = 0; i < files.length; i++) {
    //                if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {
    //                    if (i == 0) {
    //                        files_duration = [];
    //                    }
    //                    var fileURL = URL.createObjectURL(files[i]);
    //                    vid.src = fileURL;
    //                    vid.ondurationchange = function () {
    //                        files_duration.push(this.duration);
    //                        alert(this.duration);
    //                    };
    //                }
    //                else {
    //                    files_duration.push("0.0");
    //                }
    //                fileData.append(files[i].name, files[i]);
    //                extn.push(files[i].name.split('.')[1]);
    //                if (file_name == "") {
    //                    file_name = files[i].name;
    //                    FileSize = files[i].size;
    //                }
    //                else {
    //                    file_name = file_name + "," + files[i].name;
    //                    FileSize = FileSize + files[i].size;
    //                }
    //            }
    //        }
    //        else if (type == "Record Audio") {
    //            fileUpload = $("#SendRecordAudioToUser").get(0);
    //            files = fileUpload.files;
    //            for (var i = 0; i < files.length; i++) {
    //                if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {
    //                    if (i == 0) {
    //                        files_duration = [];
    //                    }
    //                    var fileURL = URL.createObjectURL(files[i]);
    //                    vid.src = fileURL;
    //                    vid.ondurationchange = function () {
    //                        files_duration.push(this.duration);
    //                        alert(this.duration);
    //                    };
    //                }
    //                else {
    //                    files_duration.push("0.0");
    //                }
    //                fileData.append(files[i].name, files[i]);
    //                extn.push(files[i].name.split('.')[1]);
    //                if (file_name == "") {
    //                    file_name = files[i].name;
    //                    FileSize = files[i].size;
    //                }
    //                else {
    //                    file_name = file_name + "," + files[i].name;
    //                    FileSize = FileSize + files[i].size;
    //                }
    //            }
    //        }
    //        else {
    //            fileUpload = $("#SendFileToUser").get(0);
    //            files = fileUpload.files;
    //            for (var i = 0; i < files.length; i++) {
    //                files_duration.push("0.0");
    //                fileData.append(files[i].name, files[i]);
    //                extn.push(files[i].name.split('.')[1]);
    //                if (file_name == "") {
    //                    file_name = files[i].name;
    //                    FileSize = files[i].size;
    //                }
    //                else {
    //                    file_name = file_name + "," + files[i].name;
    //                    FileSize = FileSize + files[i].size;
    //                }
    //            }
    //        }

    //        if (FileUploadExtra != "") {
    //            var FilesExtra = FileUploadExtra.files;
    //            if (FilesExtra.length > 0) {
    //                for (var i = 0; i < FilesExtra.length; i++) {
    //                    if (FilesExtra[i].type.indexOf("video") != -1 || FilesExtra[i].type.indexOf("audio") != -1) {
    //                        var fileURL = URL.createObjectURL(FilesExtra[i]);
    //                        vid.src = fileURL;
    //                        vid.ondurationchange = function () {
    //                            files_duration.push(this.duration);
    //                            alert(this.duration);
    //                        };
    //                    }
    //                    else {
    //                        files_duration.push("0.0");
    //                    }
    //                    if (file_name == "") {
    //                        file_name = FilesExtra[i].name;
    //                        FileSize = FilesExtra[i].size;
    //                    }
    //                    else {
    //                        file_name = file_name + "," + FilesExtra[i].name;
    //                        FileSize = FileSize + FilesExtra[i].size;
    //                    }
    //                    fileData.append(FilesExtra[i].name, FilesExtra[i]);
    //                    extn.push(FilesExtra[i].name.split('.')[1]);
    //                }
    //            }
    //        }
    //        if (FileCameraPhoto != undefined && FileCameraPhoto != "") {
    //            if (FileCameraPhoto.files != undefined) {
    //                var FileCameraPhotoExtra = FileCameraPhoto.files;
    //                if (FileCameraPhotoExtra.length > 0) {
    //                    for (var i = 0; i < FileCameraPhotoExtra.length; i++) {
    //                        for (var i = 0; i < files.length; i++) {
    //                            files_duration.push("0.0");
    //                            fileData.append(files[i].name, files[i]);
    //                            extn.push(files[i].name.split('.')[1]);
    //                            if (file_name == "") {
    //                                file_name = files[i].name;
    //                                FileSize = files[i].size;
    //                            }
    //                            else {
    //                                file_name = file_name + "," + files[i].name;
    //                                FileSize = FileSize + files[i].size;
    //                            }
    //                        }
    //                        fileData.append(FileCameraPhotoExtra[i].name, FileCameraPhotoExtra[i]);
    //                        extn.push(FileCameraPhotoExtra[i].name.split('.')[1]);
    //                    }
    //                }
    //            }
    //        }
    //        if (fileCamerStoryPhoto != undefined && fileCamerStoryPhoto != "") {
    //            if (fileCamerStoryPhoto.files != undefined) {
    //                var FileCameraPhotoExtra = fileCamerStoryPhoto.files;
    //                if (FileCameraPhotoExtra.length > 0) {
    //                    for (var i = 0; i < FileCameraPhotoExtra.length; i++) {
    //                        for (var i = 0; i < files.length; i++) {
    //                            files_duration.push("0.0");
    //                            fileData.append(files[i].name, files[i]);
    //                            extn.push(files[i].name.split('.')[1]);
    //                            if (file_name == "") {
    //                                file_name = files[i].name;
    //                                FileSize = files[i].size;
    //                            }
    //                            else {
    //                                file_name = file_name + "," + files[i].name;
    //                                FileSize = FileSize + files[i].size;
    //                            }
    //                        }
    //                        fileData.append(FileCameraPhotoExtra[i].name, FileCameraPhotoExtra[i]);
    //                        extn.push(FileCameraPhotoExtra[i].name.split('.')[1]);
    //                    }
    //                }
    //            }
    //        }
    //        if (SendImagesFromCamera != undefined && SendImagesFromCamera != "") {
    //            if (SendImagesFromCamera.files != undefined) {
    //                var SendImagesFromCameraExtra = SendImagesFromCamera.files;
    //                if (SendImagesFromCameraExtra.length > 0) {
    //                    for (var i = 0; i < SendImagesFromCameraExtra.length; i++) {
    //                        files_duration.push("0.0");
    //                        if (file_name == "") {
    //                            file_name = SendImagesFromCameraExtra[i].name;
    //                            FileSize = SendImagesFromCameraExtra[i].size;
    //                        }
    //                        else {
    //                            file_name = file_name + "," + SendImagesFromCameraExtra[i].name;
    //                            FileSize = FileSize + SendImagesFromCameraExtra[i].size;
    //                        }
    //                        fileData.append(SendImagesFromCameraExtra[i].name, SendImagesFromCameraExtra[i]);
    //                        extn.push(SendImagesFromCameraExtra[i].name.split('.')[1]);
    //                    }
    //                }
    //            }
    //        }
    //        $(".pageloader").addClass("showloader");
    //        if (FileSize > 100000) {
    //            $("#filedownload_progress").modal("open");
    //        }
    //        FileSize = formatBytes(FileSize, 2);
    //        $(".FileProgressFileName").html(file_name);
    //        $(".FileProgressSize").html(FileSize);
    //        $(".FileProgress[progresstype='Loading']").removeClass("d-none");
    //        $(".FileProgress[progresstype='Complete']").addClass("d-none");
    //        $(".FileProgress[progresstype='Error']").addClass("d-none");
    //        $.ajax({
    //            cache: false,
    //            type: "POST",
    //            url: '/workplace/SendFileToFTP?FolderPath=' + FeedID + '&website_id=9',
    //            data: fileData,
    //            processData: false,
    //            contentType: false,
    //            complete: function (response) {
    //                url = response;
    //                response = JSON.parse(response.responseText);
    //                $.each(response, function (i) {
    //                    url = response[i].FileUrl;
    //                    var duration = files_duration[i];
    //                    var ImageFileLength = response[i].ImageFileLength;
    //                    var FeedObjectTypeID = response[i].FeedObjectTypeID;
    //                    if (extn[i] == "jpg" || extn[i] == "jpeg" || extn[i] == "png") {
    //                        FeedObjectTypeID = "31";
    //                    }
    //                    else if (extn[i] == "mp4" || extn[i] == "mkv" || extn[i] == "gif" || extn[i] == "3gp" || extn[i] == "wmv" || extn[i] == "webm" || extn[i] == "m4v") {
    //                        FeedObjectTypeID = "31";
    //                    }
    //                    else if (extn[i] == "xlsx" || extn[i] == "xls" || extn[i] == "doc" || extn[i] == "docx" || extn[i] == "ppt" || extn[i] == "pptx" || extn[i] == "txt" || extn[i] == "pdf") {
    //                        FeedObjectTypeID = "10";
    //                    }
    //                    else if (extn[i] == "mp3" || extn[i] == "m4a") {
    //                        FeedObjectTypeID = "13";
    //                    }
    //                    if (response[i].FeedObjectTypeID == "5" || response[i].FeedObjectTypeID == "6") {
    //                        FeedObjectTypeID = "31";
    //                    }
    //                    if (duration == undefined || duration == "" || duration == null) {
    //                        duration = "0.0";
    //                    }
    //                    crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", duration);
    //                    var uploadto = $("#SendImages").attr("UploadTo");
    //                    var ActivityID = $("#SendImages").attr("ActivityID");
    //                    if (uploadto == "StoryWithPoll") {
    //                        FeedObjectTypeID = "17";
    //                        $.ajax({
    //                            type: "GET",
    //                            url: "/workplace/UpdatePollImageActivityTypeID",
    //                            data: { FeedObjectTypeID: "17", ActivityImagePath: url.replace("https://cdn.grapevine.work/grapevine.work", ""), ActivityID: ActivityID, FeedID: FeedID },
    //                            async: false,
    //                            success: function () {
    //                            }
    //                        })
    //                    }
    //                    UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
    //                    if (uploadto == "StoryWithMusic" && i == 0) {
    //                        UploadAudioStory(FeedID, url, "0", ImageFileLength);
    //                    }
    //                });
    //                $(".pageloader").removeClass("showloader");
    //                var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
    //                var isBlocked = $("#SendMessage").attr("isBlocked");
    //                var msgtype = "";
    //                if (pubnubchannel == "") {
    //                    $("#gallerysendpick").modal("close");
    //                    $rootScope.crm_get_Feed_Stories("1", "1", "0", "1", "0", "40", 0, 0);
    //                    return false;
    //                }
    //                if (type == "Image") {
    //                    msgtype = "images";
    //                }
    //                else if (type == "Audio") {
    //                    msgtype = "Audio";

    //                }
    //                else if (type == "Record Audio") {
    //                    msgtype = "Record Audio";
    //                }
    //                else if (type == "File") {
    //                    msgtype = "Document";
    //                }
    //                if (CustomFriendListID != undefined) {
    //                    FeedChannelID = "0";
    //                }
    //                else {
    //                    SendMessage(pubnubchannel, msgtype, FeedID);
    //                }
    //                GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
    //                $("#gallerysendpick").modal("close");
    //            }
    //        });
    //    }
    //    return url;
    //}

    //function crm_insert_feed_stories(ActionType, FeedChannelID, FeedID, HourstokeepLive, Muted) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_feed_stories",
    //        data: { ActionType: ActionType, FeedChannelID: FeedChannelID, FeedID: FeedID, HourstokeepLive: HourstokeepLive, Muted: Muted },
    //        async: false,
    //        success: function () {

    //        }
    //    });
    //}

    //function SendMessageNotification(User_FeedChannelID, FeedChannelID, Message, type, FeedID, CustomListID, NotificationImage, Title) {
    //    return new Promise((resolve) => {
    //        if (type == null || type == undefined || type == "") {
    //            type = "Message";
    //        }
    //        var FeedChannel_Detail = GetUserName(FeedChannelID);
    //        var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
    //        var FeedChannel_Name = FeedChannel_Detail.full_name;
    //        $.ajax({
    //            type: "GET",
    //            url: "/workplace/SendMessageNotification",
    //            data: { User_FeedChannelID: User_FeedChannelID, FeedChannelID: FeedChannelID, Message: Message, Type: type, FeedID: FeedID, ParticipantTypeID: ParticipantTypeID, FeedChannel_Name: FeedChannel_Name, CustomListID: CustomListID, NotificationImage: NotificationImage, Title: Title },
    //            success: function (response) {
    //            }
    //        });
    //        resolve(true);
    //    })
    //}

    //function image_from_canvas(FeedChannelID) {
    //    var dataURL = $(".galleryimgscreen.active").attr("src");
    //    if ($("#grapevine_camera").attr("UploadTo") == "Story") {
    //        dataURL = $("#grapevine_camera").attr("capture_data");
    //    }
    //    var bytes = atob(dataURL.split(',')[1])
    //    var arr = new Uint8Array(bytes.length);
    //    for (var i = 0; i < bytes.length; i++) {
    //        arr[i] = bytes.charCodeAt(i);
    //    }
    //    var File = new Blob([arr], { type: 'image/png' });
    //    return File;
    //}

    var UploadImage = urlParam("UploadImage");
    if (UploadImage == "True") {
        $("#IframePageBanner12").prop('disabled', false);
        $("#IframePageBanner12").parent().removeClass("disabled");
        $("#IframePageLogo12").prop('disabled', false);
        $("#IframePageLogo12").parent().removeClass("disabled");
    }
    else {
        $("#IframePageBanner12").prop('disabled', true);
        $("#IframePageBanner12").parent().addClass("disabled");
        $("#IframePageLogo12").prop('disabled', true);
        $("#IframePageLogo12").parent().addClass("disabled");
    }
    var Is_GroupTabPopUps = false;
    function GroupTabPopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/GroupTabPopUps",
            async: false,
            success: function (response) {
                Is_GroupTabPopUps = true;
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);
                setTimeout(function () {
                    basicModal();
                }, 500);
            }
        });
    }
    function NearByPlacePopup() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/NearByPlacePopup",
            data: {},
            async: true,
            success: function (response) {
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);
            }
        });
    }
    function SingleUserStoriesPartial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/SingleUserStoriesPartial",
            //async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Single_User_Story_Partial").html(result);

            }
        });
    }

    function SinglePagePopUp() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/SinglePagePopUp",
            data: {},
            async: true,
            success: function (response) {
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);
            }
        });
    }
    //function SavedItems() {
    //    $.ajax({
    //        type: "GET",
    //        url: "/PartialPage/SavedItems",
    //        data: {},
    //        async: true,
    //        success: function (response) {
    //            response = $compile(response)($scope);
    //            $("#feedrefresh").append(response);
    //        }
    //    });
    //}
    function FeedPopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/FeedPopUps",
            data: {},
            async: true,
            success: function (response) {
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);
                ReturnPartial("_WatchVideos");
                basicModal();
            }
        });
    }
    function ReturnPartial(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                //basicModal();
                basicModal($(".AppendPartial[PageName='" + PageName + "']").find(".modal"));

                //$(".AppendPartial[PageName='" + PageName + "']").find(".modal").each(function () {
                //    $(this).modal();
                //});
            }
        });
    }

    
    function CreateGrapevinePage() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/CreateGrapevinePage",
            data: {},
            async: true,
            success: function (response) {
                response = $compile(response)($scope);
                $("#CreateGrapevinePage").html(response);
                setTimeout(function () {
                    basicModal();
                }, 1000);
            }
        });
    }
    function MusicPage_Partial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/MusicPage_Partial",
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#MusicPartialDiv").html(result);
                setTimeout(function () {
                    basicModal();
                    setTimeout(muiscwindow(), 100)                    
                }, 1000);
            }
        });
    }
    function LoadChat_Message_Partial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetMessagePartial",
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Chat_Message_Partial").html(result);
            }
        })
    }
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        var GoogleApiKey = $("#GoogleApiKey").val();
        // This script has a callback function that will run when the script has
        // finished loading.
        script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000";
        script.type = "text/javascript";
        document.getElementsByTagName("head")[0].appendChild(script);
    }
    $(document).on("click", ".GetPartial", function () {
        var PageName = $(this).attr("PageName");
        GetPartial(PageName);
    });

    $(document).on("change", "#UpdatePageProfile", function () {

        FeedChannelID = $(this).attr("feedchannelid");
        //alert(FeedChannelID);
        resizePhotos(this).then((response) => {
            ContactId = $("#customer_applicant").val();
            //ContactId = $("#FeedChannelPageID").attr("FeedChannelPageID");
            var ContactID = ContactId;
            var WebsiteID = "9";
            var checkstr = confirm('Are you sure to Update Profile Picture !');
            if (checkstr == true) {
                var fileUpload = $("#UpdatePageProfile").get(0);
                var files = fileUpload.files;
                $(".newProfilePic").attr("src", URL.createObjectURL(files[0]));
                UpadteProfile(ContactID, WebsiteID, "0", FeedChannelID);
            }
            else {
                return false;
            }

        });
    });

    function UpadteProfile(ContactID, WebsiteID, type, FeedChannelID) {
        {
            var type1 = 0;
            var type2 = 0;
            var fileUpload = $("#UpdatePageProfile").get(0);
            var files = fileUpload.files;
            $(".newProfilePic").attr("src", URL.createObjectURL(files[0]));
            var fileData = new FormData();
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }
            $.ajax({
                url: "/workplace/UpdatePageProfileImagess?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&type=" + type + "&FeedChannelID=" + FeedChannelID,
                type: "POST",
                contentType: false,
                processData: false,
                data: fileData,
                success: function (result) {
                    var Response = result.split(",");
                    var FilePath = Response[0];
                    var FileName = Response[1];

                    FileUploader2(ContactID, "9", FilePath, FileName);
                },
                error: function (err) {
                }
            });
        }
    }

    function FileUploader2(ContactID, WebsiteID, FilePath, FileName) {
        {
            var type1 = 0;
            var type2 = 0;
            var fileUpload = $("#UpdatePageProfile").get(0);
            var files = fileUpload.files;
            var fileData = new FormData();
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }
            $.ajax({
                url: "/workplace/SendFileToFTPByUser?FolderPath=" + FilePath + "&website_id=" + WebsiteID + "&FileName=" + FileName,
                type: "POST",
                contentType: false,
                processData: false,
                data: fileData,
                success: function (result) {
                    $("#OpenSinglePageUserfileuploadbtn_page").modal("close");
                },
                error: function (err) {
                }
            });

        }
    }


    

    $(document).on("click", ".OpenSinglePageUser", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        OpenSinglePageUserAll(FeedChannelID, "", "True");
    });
    function OpenSinglePageUserAll(FeedChannelID, From, UploadImage) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/SinglePageUser?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&From=" + From + "&UploadImage=" + UploadImage + "&UrlType=SinglePageUser&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".gobackPageIframe");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    $(document).on("click", ".OpenCreateOffer", function () {
        //var FeedChannelID = urlParam("FeedChannelID");
        OpenCreateOffer();
    });
    function OpenCreateOffer() {
        $('#gravine_browser').modal("open");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/OffersPage?From=Create&FeedChannelID=" + FeedChannelID+"&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".CreateIframe");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    $(document).on("click", ".OpenCreateJob", function () {
        //var FeedChannelID = urlParam("FeedChannelID");
        OpenCreateJob();
    });
    function OpenCreateJob() {
        $('#gravine_browser').modal("open");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/JobsPage?From=Create&FeedChannelID=" + FeedChannelID +"&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".CreateIframe");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    $(document).on("click", ".OpenCreateVehicles", function () {
        //var FeedChannelID = urlParam("FeedChannelID");
        OpenCreateVehicles();
    });
    function OpenCreateVehicles() {
        $('#gravine_browser').modal("open");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/Vehicles?From=Create&FeedChannelID=" + FeedChannelID +"&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".CreateIframe");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    $(document).on("click", ".CreateListing", function () {
        var wizard = $(this).attr("wizard");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");

        if (wizard == "Sale Land/Plot Wizard") {
            window.location.href = "https://m.oxyzenhomes.com/web/CreateProperty?Mode=Add&view=mobileview&wizard=" + wizard + "&GlobalLoginFeedChannelID=" + GlobalLoginFeedChannelID + "&Latitude=" + Latitude + "&Longitude=" + Longitude + "&FeedChannelID=" + FeedChannelID + "&customer_applicant=" + customer_applicant + "&full_Address=" + full_Address + "&user_name=" + user_name + "&From=Grapevine&backpage=" + window.location.href;
        }
        else if (wizard == "Sale Flat/Apartment Wizard") {

            window.location.href = "https://m.oxyzenhomes.com/web/CreateProperty?Mode=Add&view=mobileview&wizard=" + wizard + "&GlobalLoginFeedChannelID=" + GlobalLoginFeedChannelID + "&Latitude=" + Latitude + "&Longitude=" + Longitude + "&FeedChannelID=" + FeedChannelID + "&customer_applicant=" + customer_applicant + "&full_Address=" + full_Address + "&user_name=" + user_name + "&From=Grapevine&backpage=" + window.location.href;
        }
    });
    $(document).on("click", ".CreateRentProperty", function () {
        var Type = $(this).attr("Mode");
        OpenRentProp(Type);
    });

    //rent property
    function OpenRentProp(RentMode) {
        window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
        var customer_applicant = $("#customer_applicant").val();
        var LoginFeedChannelID = $("#user_FeedChannelID").val();

        var GetPropertyId = "";
        var LocationMode = "CurrentLocationMode";
        var CityID = "0";
        var LocalityID = "0";
        var Pincode = "";
        var streetaddress = "";
        var Latitude = "";
        var Longitude = "";
        var PlaceID = "";
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");

        var Project_type = "2";
        if (RentMode = "Land") {
            Project_type = "1";
        }
        else if (RentMode = "Commercial") {
            Project_type = "6";
        }
        $.ajax({
            type: "Post",
            url: "https://www.oxyzenhomes.com/Portfolio/CreatePropertyDetail",

            data: {
                WebsiteID: "9", Applicant_id: customer_applicant, CityID: CityID, LocalityID: LocalityID, Latitude: Latitude, Longitude: Longitude, address: streetaddress,
                Pincode: Pincode, PreferredEditWizard: "Rent Your Property Wizard", usertype: "3", UserTypeID: "", FeedChannelID: FeedChannelID, LocationMode: LocationMode,
                PlaceID: PlaceID, LoginFeedChannelID: LoginFeedChannelID, ProjectTypeID: Project_type
            },
            async: false,
            success: function (response) {
                if (response.j > 0) {
                    GetPropertyId = response.j;
                    var SaleListingID = response.ListingID;
                    var FeedChannelListingID = response.FeedChannelListingID;
                    if (GetPropertyId > 0) {

                        window.location.href = 'https://www.oxyzenhomes.com/RentalApp/Property/Homerent?appid=2&id=' + GetPropertyId + '&SaleListID=' + SaleListingID + '&view=mobileview&Contact_ID=' + customer_applicant + '&LoginFeedChannelID=' + LoginFeedChannelID + '&FeedChannelID=' + FeedChannelID + '&FeedChannelListingID=' + FeedChannelListingID + '&Project_type=' + Project_type + '&From=Grapevine&PrevPage=' + window.location.href;
                        // window.location.href = "https://www.oxyzenhomes.com/RentalApp/Property/Homerent?appid=2&id=" + GetPropertyId + "&view=mobileview&Contact_ID=" + customer_applicant + "&type=createindex";
                    }
                }
                else {
                    alert(response.msg);
                    $(".oxyhomeloader").hide();
                }
            },
            error: function (response) {
            }
        });
    }
    function GetPartial(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                setTimeout(function () {
                    if (PageName == "_PhotosAlbums") {
                        $(".PhotosAlbum").find(".tabs").tabs();
                    }
                },1000)
                
            }
        });
    }
    var refreshsuggested = 0;
    var refreshPhoto = 0;
    var MusicLoad = 1;
    $(window).scroll(function (e) {
        if ($("#single_page_asuser-home").hasClass("active")) {            
            if (CountSinglePage > 1) {
                var windowheight = $(window).height();
                var documentheight = $("#single_page_asuser-home").find(".PageAllFeeds").height();
                var scrolltop = $(window).scrollTop();
                var x = windowheight + 300;
                var y = windowheight + scrolltop - 500;
                if (y == documentheight || y > documentheight) {
                    var inputlength = $("#single_page_asuser-home").find(".SearchID").length;
                    var SearchID = $("#single_page_asuser-home").find(".SearchID")[inputlength - 1];
                    SearchID = $(SearchID).val();
                    var pageno = $("#single_page_asuser-home").find(".PageNo")[inputlength - 1];
                    pageno = $(pageno).val();
                    pageno = parseInt(pageno) + 1;
                    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                    var PageName = "Page";
                    if (!isNaN(pageno)) {
                        if (CountLoad == 0) {
                            FeedsScroll(PageName, FeedChannelID, pageno, SearchID);
                            CountLoad = pageno;
                        }
                        else if (CountLoad != pageno) {
                            FeedsScroll(PageName, FeedChannelID, pageno, SearchID);
                            CountLoad = pageno;
                        }
                    }
                }
            }
            else if (CountSinglePage == 0 || CountSinglePage == 1) {
                if (CountSinglePage == 0) {
                    var LoginFeedChannelID = $("#user_FeedChannelID").val();
                    Get_feedchannel_ratings(urlParam("FeedChannelID"));
                    GetAllActivities(urlParam("FeedChannelID"), "0", "1", "1", "0", "0", "0", "0", "1");//upcomingevents
                    GetAllAlbums("0", "", "2", "", urlParam("FeedChannelID"), "1", "1", "3", "", "", "", "0");
                    GetDetailVedio(LoginFeedChannelID, urlParam("FeedChannelID"), "6", "1", "1", "1");
                    crm_get_feed_related_Participants(LoginFeedChannelID, urlParam("FeedChannelID"), "1", "5");
                    CountSinglePage = parseInt(CountSinglePage) + 1;
                    GetPartial("_UpcomingEvents");
                }
                else if (CountSinglePage == 1) {
                    feeds(urlParam("FeedChannelID"));
                    CountSinglePage = parseInt(CountSinglePage) + 1;
                }
            }
        }
        else if ($("#single_page_asuser-videos").hasClass("active")) {
            var windowheight = $(window).height();
            var documentheight = $("#VedioTabHeight").height();
            var scrolltop = $(window).scrollTop();
            var x = windowheight + scrolltop + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $scope.VideoTabPageID;
                //$("#VedioTabHeight").find(".PageNo").last().attr("PageID");
                PageNo = parseInt(PageNo) + 1;
                var UserFeedChannelID = $("#user_FeedChannelID").val();
                var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                if (MusicLoad == 0) {
                    MusicLoad = 1;
                    GetDetailVedioConcat(UserFeedChannelID, FeedChannelID, "6", "2", PageNo, "5", "Scroll");
                    $("body").removeClass("bottomloader");
                }
            } else {
                $("body").removeClass("bottomloader");
            }
        }
        else if ($("#single_page_asuser-audio").hasClass("active")) {
            var windowheight = $(window).height();
            var offtop = $(".profiletabsTriggerbox")[0].getBoundingClientRect().top + $(".profiletabsTriggerbox").outerHeight();
            windowheight = windowheight - offtop;
            var documentheight = $("#AudioTabHeight").height();
            var scrolltop = $(window).scrollTop();
            var x = windowheight + scrolltop + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $scope.AudioTabPageID;
                //$("#AudioTabHeight").find(".PageNo").last().attr("PageID");
                PageNo = parseInt(PageNo) + 1;
                var UserFeedChannelID = $("#user_FeedChannelID").val();
                var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                if (MusicLoad == 0) {
                    MusicLoad = 1;
                    GetDetailVedioConcat(UserFeedChannelID, FeedChannelID, "13", "2", PageNo, "5", "Scroll");
                    $("body").removeClass("bottomloader");
                }
            } else {
                $("body").removeClass("bottomloader");
            }
        }
        else if ($("#single_page_asuser-reviews").hasClass("active")) {
            var windowheight = $(window).height();
            var documentheight = $("#single_page_asuser-reviews").find("#reviewMostHelpful").height();
            var scrolltop = $(window).scrollTop();
            var x = windowheight + 300;
            var y = windowheight + scrolltop - 500;
                if (y == documentheight || y > documentheight) {
                    var inputlength = $("#single_page_asuser-reviews").find(".SearchID").length;
                    var SearchID = $("#single_page_asuser-reviews").find(".SearchID")[inputlength - 1];
                    SearchID = $(SearchID).val();
                    var pageno = $("#single_page_asuser-reviews").find(".PageNo")[inputlength - 1];
                    pageno = $(pageno).val();
                    pageno = parseInt(pageno) + 1;
                    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                    var PageName = "Page";
                    if (!isNaN(pageno)) {
                        if (refreshsuggested == 0) {
                            refreshsuggested = 1;
                            ReviewsFeeds(FeedChannelID, pageno, SearchID);
                        }
                    }
                }
        }
        else if ($("#single_page_asuser-photos").hasClass("active")) {
            var windowheight = $(window).height();
            var documentheight = $("#single_page_asuser-photos").find("#photo_of_you").height();
            if ($("#photo_of_you").hasClass("active")) {

            }
            else if ($("#uploaduserphoto").hasClass("active")){
                documentheight = $("#single_page_asuser-photos").find("#uploaduserphoto").height();
            }
            else if ($("#uploaduseralbum").hasClass("active")){
                documentheight = $("#single_page_asuser-photos").find("#uploaduseralbum").height();
            }
            var scrolltop = $(window).scrollTop();
            var x = windowheight;
            var y = windowheight + scrolltop;
            if (y == documentheight || y > documentheight && documentheight!=0) {
                
                var pageno = $scope.PhotosOfYouPageNo;
                if ($("#photo_of_you").hasClass("active")) {

                }
                else if ($("#uploaduserphoto").hasClass("active")) {
                    pageno = $scope.uploadPageNo;
                }
                else if ($("#uploaduseralbum").hasClass("active")) {
                    pageno = $scope.useralbumPageNo;
                }
                pageno = parseInt(pageno) + 1;

                var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                var PageName = "Page";
                if (!isNaN(pageno)) {
                    if (refreshPhoto == 0) {
                        refreshPhoto = 1;
                        if ($("#photo_of_you").hasClass("active")) {
                            GetAllAlbums("0", "", "2", "", FeedChannelID, "1", pageno, "10", "", "", "", "0");
                        }
                        else if ($("#uploaduserphoto").hasClass("active")) {
                            GetAllAlbums("0", "", "3", "", FeedChannelID, "1", pageno, "10", "", "", "", "0");
                        }
                        else if ($("#uploaduseralbum").hasClass("active")) {
                            GetAllAlbums("0", "", "1", "", FeedChannelID, "1", pageno, "5", "", "", "", "0");
                        }
                    }
                }
            }
        }
    });
    function FeedsScroll(PageName, FeedChannelID, pageno, SearchID) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { PageName: PageName, FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: pageno, SearchID: SearchID, FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "0" },
            async: true,
            success: function (response) {
                $(".pageloader").removeClass("showloader");
                $(".PageAllFeeds").append(response);
                if ($(".PageAllFeeds").find(".FeedLocation").length > 0) {
                    $(".PageAllFeeds").find(".FeedLocation").each(function () {
                        var Latitude = $(this).attr("Latitude");
                        var Longitude = $(this).attr("Longitude");
                        var address = $(this).attr("address");
                        SetmapToLocation(Latitude, Longitude, address, $(this));
                    });
                }
                $(".post-content").each(function () {
                    if ($(this).find(".post-text")) {
                        if ($(this).find(".post_text_seemore").length == 0) {
                            if ($(this).find(".post-text").innerHeight() == 80) {
                                $(this).find(".post-text").after('<a href="#!" class="post_text_seemore padding9pxlr c_blue">See more</a>')
                            }
                        }
                    }
                })
                $("body").removeClass("bottomloader");
            }
        })
    }
    function feeds(FeedChannelID) {
        var PageName = "Page";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { PageName: PageName, FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: "1", SearchID: "0", FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "0" },
            async: true,
            success: function (response) {
                $(".PageAllFeeds").html(response);
                $(".pageloader").removeClass("showloader");
                CountLoad = 0;
                if ($(".PageAllFeeds").find(".FeedLocation").length > 0) {
                    $(".PageAllFeeds").find(".FeedLocation").each(function () {
                        var Latitude = $(this).attr("Latitude");
                        var Longitude = $(this).attr("Longitude");
                        var address = $(this).attr("address");
                        SetmapToLocation(Latitude, Longitude, address, $(this));
                    });
                }
            }
        });
    }
    function ReviewsFeeds(FeedChannelID, PageNo, SearchID) {
        var PageName = "Page";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: {
                PageName: PageName, FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: PageNo, SearchID: SearchID, FeedID: "0", ActivityID: "0", ListingID: "0",
                Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "0",ObjectTypeID:"106"
            },
            async: true,
            success: function (response) {
                if (PageNo == "1") {
                    $("#reviewMostHelpful").html(response);
                    $(".pageloader").removeClass("showloader");
                }
                else {
                    $("#reviewMostHelpful").append(response);
                    $(".pageloader").removeClass("showloader");
                    refreshsuggested = 0;
                }
            }
        });
    }
    $(document).on("click", ".VisitorsPostFeeds", function () {
        var SearchString = $("#PageNameSingle").attr("PageName");
        GetAllFeedsCommunity(SearchString);
    });


    function crm_get_feed_logoBanner_feeds(FeedChannelID) {
        $http.get("/workplace/crm_get_feed_logoBanner_feeds?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.LogoFeedIDList = Data.table;
            $scope.BannerFeedIDList = Data.table1;
            //var Data = response.data;
            //Data = Data.split("~");
            if ($scope.LogoFeedIDList.length > 0) {
                var FeedIDLogo = $scope.LogoFeedIDList[0].logofeedid;
                $(".UserProfileLogoFeedID").attr("FeedID", FeedIDLogo);
                //$(".FriendProfileLogo").attr("FeedID", FeedIDLogo);
            }
            //if ($scope.BannerFeedIDList.length > 0) {
            //    var FeedIDBanner = $scope.BannerFeedIDList[0].bannerfeedid;

            //    $(".UserProfileBannerFeedID").attr("FeedID", FeedIDBanner);
            //    $(".FriendProfileBanner").attr("FeedID", FeedIDBanner);
            //}

        });
    }
    function GetSinglePageDetails(FeedChannelID, LoginFeedChannelID) {
        $http.get("/workplace/GetPageDetails?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
            $scope.SinglePageRecord = $.parseJSON(response.data.ActionResult.result);
            $scope.SinglePageData = $scope.SinglePageRecord.table[0];
            $scope.SinglePageData._FeedChannelPageCategory = $scope.SinglePageRecord.table1;
            $scope.SinglePageData._TabIcontable = $scope.SinglePageRecord.table2;
            $scope.SinglePageData._ToolbarButtonIcontable = $scope.SinglePageRecord.table3;
            $scope.SinglePageData._FriendsImage = $scope.SinglePageRecord.table4;
            $scope.SinglePageData._Feed_EditPage_Setting = $scope.SinglePageRecord.table6[0];
            $scope.SinglePageData._ToolbarTabAdd = $scope.SinglePageRecord.table7;
            $scope.SinglePageData._AdminRoles = $scope.SinglePageRecord.table8;
            $scope.FeedChannelPageCategoryID = "";
            //$(".FirstLoadShowHide").removeClass("hide");
            $(".musicPageType").attr("AlbumTypeID", "0");
            //$scope.SinglePageData._ToolbarButtonIcontable = response.data.SinglePageRecord.table[1];
            if ($scope.SinglePageData._FeedChannelPageCategory.length > 0) {
                $(".musicPageType").attr("AlbumTypeID", $scope.SinglePageData._FeedChannelPageCategory[0].albumtypeid);
                $scope.FeedChannelPageCategoryID = $scope.SinglePageData._FeedChannelPageCategory[0].feedchannelpagecategoryid;
                $rootScope.AlbumTypeID = $scope.SinglePageData._FeedChannelPageCategory[0].albumtypeid;
            }
            $rootScope.CollectionFeedChannelID = $scope.SinglePageData.feedchannelid;
            $scope.FeedChannelPageTypeID = $scope.SinglePageData.feedchannelpagetypeid;
            $scope.IsAdmin = $scope.SinglePageData.isadmin;
            $("#FeedIDPage").attr("FeedID", $scope.SinglePageData.feedid);
            $(".PagetabButtons").hide();
            //if (type == "SinglePage") {
                setTimeout(function () {
                    $(".PagetabButtons").addClass("tabs");
                    $(".PagetabButtons").show();
                    dom_pxvalue();
                    $(".tabs").tabs();
                    setTimeout(function () {
                        $(".PagetabButtons").find(".GetAllPageTabRecord[tabname='home']").addClass("feedvideo_scroll");
                    }, 500)
                }, 500)
            //}
            var EditPage_Setting = $scope.SinglePageData._Feed_EditPage_Setting;
            var Images = $scope.SinglePageData._FriendsImage[0].images;
            if (Images != null && Images != undefined && Images != "") {
                $("#ImagesPage").html("");
                Images = Images.split(",");
                for (var i = 0; i < 3; i++) {
                    if (i < Images.length) {
                        Images[i] = Images[i].split("!");
                        //$("#ImagesPage").append("<img src='" + Images[i][0] + "' alt_firstleter='U' class='vam border1pxf1 coversize'>");
                        $(".ImagesFriends").append("<img src='" + Images[i][0] + "' alt_firstleter='U' class='vam border1pxf1 coversize'>");
                    }
                }
            }
            if ($scope.IsAdmin == 1) {
                $(".GotoPostPage").removeClass("hide");
            }
            else {
                if (EditPage_Setting != undefined) {
                    if (EditPage_Setting.allowvisitorpost == false) {
                        $(".GotoPostPage").addClass("hide");
                    }
                    else {
                        $(".GotoPostPage").removeClass("hide");
                    }
                }
                else {
                    $(".GotoPostPage").removeClass("hide");
                }
            }
            
            if (EditPage_Setting != undefined) {
                if (EditPage_Setting.message == false) {
                    $(".GetAgentDetails").addClass("disabled");
                }
                else {
                    $(".GetAgentDetails").removeClass("disabled");
                }
                if (EditPage_Setting.similarpagesuggestion == false) {
                    $(".suggesteditShowHide").addClass("hide");
                }
                else {
                    $(".suggesteditShowHide").removeClass("hide");
                }
            }
            var TypeID = $scope.SinglePageData.feedchannelpagetypeid;
            if (TypeID == "5" || TypeID == "14" || TypeID == "15" || TypeID == "19" || TypeID == "20") {
                MusicPage_Partial();
            }
            
        });
    }
    function crm_get_feed_Page_Addresses_Page(LoginFeedChannelID, FeedChannelID) {
        $http.get("/workplace/crm_get_feed_Page_Addresses?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.Page_Addresses = response.data;
            $scope.PlaceNametable = response.data._PlaceNametable;
            

            setTimeout(function () {
                showhidedelete();
            }, 2000)
        });
    }
    function GetService(ActionType, FeedChannelID) {
        $http.get("/workplace/InsertUpdateService?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.ServiceTab = response.data;
        });
    }
    $(document).on("change", ".FollowMainButton", function (e) {
        var Follow = $(this).attr("Follow");
        if (Follow == "1") {
            Follow = "0";
        }
        else {
            Follow = "1";
        }
        Follow_Friend(urlParam("FeedChannelID"), Follow);
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".FollowPageButton", function (e) {
        var Follow = $(this).attr("Follow");
        if (Follow == "1") {
            Follow = "0";
        }
        else {
            Follow = "1";
        }
        Follow_Friend(urlParam("FeedChannelID"), Follow);
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".BindGroups", function () {
        crm_get_feed_groupsPages("7", "Your Groups", "0", "0", "1", "1000", "");
    });
    $(document).on("click", ".SetLinkGroup", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".RemoveLinkedGroup").attr("LinkFeedChannelID", FeedChannelID);
    });
    $(document).on("click", ".LinkGroupToPage", function () {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var LinkFeedChannelID = $(this).attr("feedchannelid");
        $.ajax({
            url: "/workplace/InsertLinkedGroups",
            type: 'get',
            data: { ActionType: 'Insert', FeedChannel1: FeedChannelID, FeedChannel2: LinkFeedChannelID },
            async: false,
            success: function (response) {
                crm_insert_feed_linkedFeedChannels(FeedChannelID);
                //crm_get_feed_groupsPages("7", "Your Groups", "0", "0", "1", "1000", "");
            }
        });
    });
    $(document).on("click", ".RemoveLinkedGroup", function () {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var LinkFeedChannelID = $(this).attr("LinkFeedChannelID");
        $.ajax({
            url: "/workplace/InsertLinkedGroups",
            type: 'get',
            data: { ActionType: 'Delete', FeedChannel1: FeedChannelID, FeedChannel2: LinkFeedChannelID },
            async: false,
            success: function (response) {
                crm_insert_feed_linkedFeedChannels(FeedChannelID);
                //crm_get_feed_groupsPages("7", "Your Groups", "0", "0", "1", "1000", "");
            }
        });
    });
    function crm_get_feed_groupsPages(FeedChannelParticipantTypeID, grouptab, CommunityGroupTypeID, AdminRoleOnly, PageID, PageSize, SearchString, Sortby) {
        if (PageID == "undefined" || PageID == undefined || PageID == "null" || PageID == null) {
            PageID = "1";
        }
        if (PageSize == "undefined" || PageSize == undefined || PageSize == "null" || PageSize == null) {
            PageSize = "20";
        }
        if (Sortby == "undefined" || Sortby == undefined || Sortby == "null" || Sortby == null) {
            Sortby = "Most Visited";
        }
        $http.get("/workplace/crm_get_feed_groups?FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&CommunityGroupTypeID=" + CommunityGroupTypeID + "&grouptab=" + grouptab + "&AdminRoleOnly=" + AdminRoleOnly + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString).then(function mySuccess(response) {
            if (PageID == "1") {
                if (grouptab == "Your Groups" || grouptab == "Your Work Teams") {
                    $scope.crm_get_feed_groupsYourGroupsManage = response.data;
                }
                else {
                    $scope.crm_get_feed_groups = response.data;
                }
                CountLoad = 0;
            }
            else {
                refreshsuggested = 0;
                $("body").removeClass("bottomloader");
                $scope.crm_get_feed_groups.PageNo = response.data.PageNo;
                $scope.crm_get_feed_groups._Feed_Channel_List_Created = $scope.crm_get_feed_groups._Feed_Channel_List_Created.concat(response.data._Feed_Channel_List_Created);
            }
            setTimeout(function () {
                dom_pxvalue();
            }, 1000)
        });
    }

    $(document).on("click", ".GroupFromPage", function (e) {
        var PageID = $(this).attr("PageID");
        $("#CreateUserGroup").attr("TypePage", "Page");
        $("#CreateUserGroup").attr("PageID", PageID);
        Get_Crm_FeedWorkTeamType();
        GetPrivacyType("7");
        GetGroupCategory();
        GetMyFriends("0");
        GetAllCoworkers("0");
        e.stopImmediatePropagation();
    });

    $(document).on("click", ".GetGroupType", function (e) {
        Get_Crm_FeedWorkTeamType();
        GetPrivacyType("7");
        GetMyFriends("0");
        GetAllCoworkers("0");
        e.stopImmediatePropagation();
    });


    function GetPrivacyType(ParticipantTypeID) {
        $http.get("/workplace/Get_CRM_FeedChannelPrivacyType?ParticipantTypeID=" + ParticipantTypeID).then(function mySucess(response) {
            $scope.CRM_FeedChannelPrivacyType = response.data;
        });
    }
    function getLinkedGroup(FeedChannelID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/InsertLinkedGroups?FeedChannel1=" + FeedChannelID + "&FeedChannel2=&ActionType=Get&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
            $scope.GetLinkedGroups = response.data;
        });
    }
    $(document).on("click", ".GotoGroupFromPage", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID);
        $("body").css("overflow", "hidden");
        $(".pageloader").removeClass("showloader");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");
            $(backtohomefromiframe).click(function () {
                $('#gravine_browser').modal("close");
                $("#gravine_browser_iframe").html("");
                $("body").css("overflow", "scroll");
                $(".pageloader").removeClass("showloader");
                $("iframe[name=gravine_browser]").attr("src", "");
            })
        };
    });

    $(document).on("change", ".Addqueue", function (e) {
        var FeedID = $(this).attr("FeedID");
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        crm_update_feed_media_queue("Insert", FeedChannelID, FeedID, "0", "0", "0");
    });

    $(document).on("click", ".PageLike", function (e) {
        var btntype = $(this).attr("btntype");//page
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $(this).attr("FeedChannelID");
        if (btntype == "Like") {
            $.ajax({
                type: "GET",
                url: "/workplace/InsertInvitations",
                data: { ToApplicantID: '', FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID },
                async: false,
                success: function (response) {
                }
            });
        }
        else if (btntype == "Liked") {
            $.ajax({
                type: "GET",
                url: "/workplace/crm_feed_Leave_FeedChannel",
                data: { ContactID: '', FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID, FeedTypeID: "1" },
                async: false,
                success: function (response) {
                }
            });
        }
        GetSinglePageDetails(FeedChannelID, UserFeedChannelID);
        crm_get_feed_related_Participants(UserFeedChannelID, FeedChannelID, "1", "5");
        e.stopImmediatePropagation();
    });
    function Follow_Friend(FriendFeedChannelID, FollowFlag) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Follow_Friend",
            data: { FriendFeedChannelID: FriendFeedChannelID, FollowFlag: FollowFlag },
            async: false,
            success: function (response) {
                var UserFeedChannelID = $("#user_FeedChannelID").val();
                GetSinglePageDetails(urlParam("FeedChannelID"), UserFeedChannelID);
            }
        })
    }
    $(document).on("click", ".GetAllPageTabRecord", function (e) {
        var TabName = $(this).attr("TabName");
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        var offtop = $(".profiletabsTriggerbox")[0].getBoundingClientRect().top + $(".profiletabsTriggerbox").outerHeight();
        $(".profiletabsbox").css("min-height", $(window).height() - offtop + "px");
        if (TabName == "photos") {
            GetAllAlbums("0", "0", "3", "", FeedChannelID, "1", "1", "10", "", "", "", "0");
            GetAllAlbums("0", "", "2", "", FeedChannelID, "1", "1", "10", "", "", "", "0");
            GetAllAlbums("0", "", "1", "", FeedChannelID, "1", "1", "5", "", "", "", "0");

            GetPartial("_PhotosAlbums");
            $(".TitlePhoto").html("");
            $(".TitlePhoto").html("Photos");
            var IsAdmin = $scope.IsAdmin;
            if (IsAdmin == "1") {
                $(".PagecreateShowHide").removeClass("hide");
            }

        }
        else if (TabName == "posts") {
            if ($(".PageAllFeeds").find(".postwithgroup").length == 0) {
                feeds(urlParam("FeedChannelID"));
            }
        }
        else if (TabName == "about") {
            crm_get_feed_Page_Addresses_Page(UserFeedChannelID, FeedChannelID);
        }
        else if (TabName == "album") {
            GetAllAlbums("0", "", "1", "", FeedChannelID, "1", "1", "5", "", "", "", "0");
        }
        else if (TabName == "reviews") {
            //LoadReviews();
            Get_feedchannel_ratings(FeedChannelID);
            ReviewsFeeds(FeedChannelID, "1", "0");
        }
        else if (TabName == "videos") {
            GetDetailVedio(UserFeedChannelID, FeedChannelID, "6", "1", "1", "1");

            GetDetailVedio(UserFeedChannelID, FeedChannelID, "6", "2", "1", "5");

            GetDetailVedio(UserFeedChannelID, FeedChannelID, "6", "3", "1", "5");
            GetAlbumsDetail("0", "0", "1", "", FeedChannelID, "6", "1", "2");
        }
        else if (TabName == "events") {
            GetAllFeedsDetailsForJson("0", FeedChannelID, "15", "", "0", "0");
            GetAllActivities(FeedChannelID, "0", "1", "10", "0", "0", "0", "0", "1");//upcomingevents
            GetAllActivities(FeedChannelID, "0", "1", "10", "0", "0", "0", "1", "0");//pastevents
            //GetPartial("_UpcomingEvents");
            //GetPartial("_PastEvents");
        }
        else if (TabName == "jobs") {
            BindPostedJobs("0", "0", FeedChannelID, "0", "1");

        }
        else if (TabName == "offers") {
            BindPostedJobs("0", "0", FeedChannelID, "0", "2");
        }
        else if (TabName == "shop") {
            BindPostedJobs("0", "0", FeedChannelID, "0", "3");
        }
        else if (TabName == "groups") {
            getLinkedGroup(FeedChannelID);
        }
        else if (TabName == "services") {
            GetService("GET", FeedChannelID);
        }
        else if (TabName == "community") {
            crm_get_feed_page_community(FeedChannelID);
            var SearchString = $("#PageNameSingle").attr("PageName");
            crm_get_feed_page_communityMembers("", FeedChannelID,"1","3","0","0");
            crm_get_feed_page_communityMembers("", FeedChannelID,"1","3","1","1");
           //GetAllFeedsCommunity(SearchString);
        }
        else if (TabName == "files") {
            GetAllDocumentsOfGroup();
            $(".bindpostedjobsinglepage").attr("FeedChannelID", FeedChannelID);
            $(".bindpostedjobsinglepage").attr("FeedChannelID", FeedChannelID);
        }
        else if (TabName == "feeds") {
            if ($(".PageAllFeeds").html == "") {
                $(".pageloader").addClass("showloader");
                feeds(urlParam("FeedChannelID"));
            }
        }
        else if (TabName == "announcements") {
            $(".pageloader").addClass("showloader");
            feedsAnnouncements(urlParam("FeedChannelID"));
        }
        else if (TabName == "playlists") {
            var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
            var AlbumTypeID = "6";
            if (FeedChannelPageTypeID == "14") {
                AlbumTypeID = "6";

            }
            else {
                AlbumTypeID = "4";
            }
            $scope.AlbumTypeID = AlbumTypeID;
            var NewAlbumTypeid = "0";
            GetAllAlbums("0", "0", "2", "", FeedChannelID, NewAlbumTypeid, "1", "3");
            GetAllAlbums("0", "0", "1", "", FeedChannelID, NewAlbumTypeid, "1", "2");
            var IsAdmin = $scope.IsAdmin;
            if (IsAdmin == "1") {
                $(".CreateNewPlayListShowHide").removeClass("hide");
            }
            else {
                $(".CreateNewPlayListShowHide").addClass("hide");
            }
        }
        else if (TabName == "audio") {
            GetDetailVedio(UserFeedChannelID, FeedChannelID, "13", "1", "1", "1");
            GetDetailVedio(UserFeedChannelID, FeedChannelID, "13", "2", "1", "5");
            GetDetailVedio(UserFeedChannelID, FeedChannelID, "13", "3", "1", "5");
            //GetAlbumsDetail("0", "0", "1", "", FeedChannelID, "4", "1", "5");
            //GetDetailVedio(UserFeedChannelID, FeedChannelID, "13", "4", "1", "5");
        }
        else if (TabName == "wiki") {
            var ArtistName = $("#PageName").attr("PageName");
            ArtistName = ArtistName.replace(new RegExp("[0-9]", "g"), "#");
            ArtistName = ArtistName.replace(/#/g, "");
            ArtistName = ArtistName.trim();
            ArtistName = ArtistName.replace(" ", "_");
            var url = "https://en.wikipedia.org/api/rest_v1/page/mobile-html/" + ArtistName + "?footer=true&theme=light"; //A local page
            var xhr = new XMLHttpRequest();
            xhr.onreadystatechange = function () {
                if (xhr.readyState === 4) {
                    //callback(xhr.response);
                    $("#single_grapevinepage_LinkContent").html(xhr.responseText);
                    $("#single_grapevinepage_Link").modal("open");
                }
            }
            xhr.open('GET', url, true);
            xhr.send('');
            //$.ajax({
            //    type: "GET",
            //    url: "https://en.wikipedia.org/api/rest_v1/page/mobile-html/" + ArtistName + "?footer=true&theme=light",
            //    data: {},
            //    async: true,
            //    success: function (response) {
            //        $("#single_grapevinepage_LinkContent").html(response);
            //        $("#single_grapevinepage_Link").modal("open");
            //        //$(".PageAllFeedsAnnouncements").html(response);
            //        //$(".pageloader").removeClass("showloader");
            //    }
            //});

            //window.location.href = "https://en.wikipedia.org/api/rest_v1/page/mobile-html/"+ArtistName+"?footer=true&theme=light";
            //$('#gravine_browserLink').modal("open");
            //$("iframe[name=gravine_browserLink]").attr("src", "https://en.wikipedia.org/api/rest_v1/page/mobile-html/"+ArtistName+"?footer=true&theme=light");
            //$("body").css("overflow", "hidden");
            //document.getElementById('gravine_browser_iframeLink').onload = function () {
            //    $("iframe[name=gravine_browserLink]").contents().find("#discardpostingpostfromback").show();
            //    $("iframe[name=gravine_browserLink]").contents().find("#backtohome").show();
            //    $("iframe[name=gravine_browserLink]").contents().find("#backtohome").attr("from", "iframe");
            //    var backtohomefromiframe = $("iframe[name=gravine_browserLink]").contents().find("#gobackPageIframe");

            //    $(backtohomefromiframe).click(function () {
            //        $("body").css("overflow", "scroll");
            //        $("#gravine_browser_iframeLink").html("");
            //        $(".pageloader").removeClass("showloader");
            //        $('#gravine_browserLink').modal("close");
            //        //var frame = document.getElementById("gravine_browser_iframe"),
            //        //    frameDoc = frame.contentDocument || frame.contentWindow.document;
            //        //frameDoc.documentElement.innerHTML = "";
            //        $("iframe[name=gravine_browserLink]").attr("src", "");
            //    });
            //};
        }
        else if (TabName == "media") {
            crm_get_Feed_media_details(UserFeedChannelID, PageID, "0", "1", "0", "0", "0", "0", "0", "", "0", "0", "0", "0", "0", "0", "1", "20");//artist
            crm_get_Feed_media_details(UserFeedChannelID, PageID, "0", "0", "1", "0", "0", "0", "0", "", "0", "0", "0", "0", "0", "0");//album
            crm_get_Feed_media_details(UserFeedChannelID, PageID, "0", "0", "0", "0", "0", "1", "0", "", "0", "0", "0", "0", "0", "0");//playlist
            crm_get_Feed_media_details(UserFeedChannelID, PageID, "0", "0", "0", "0", "0", "0", "1", "", "0", "0", "0", "0", "0", "0");//spotlight
            crm_get_Feed_media_details(UserFeedChannelID, "0", "0", "0", "0", "0", "0", "0", "0", "", "0", "0", "0", "0", "0", "0", "1", "20", "1");//genres
            crm_get_Feed_media_details(UserFeedChannelID, PageID, "0", "0", "0", "0", "0", "0", "0", "", "0", "0", "0", "1", "0", "0", "1", "20", "0");//genres
            GetAllContactLanguages();
            Album_types("13");
        }
        e.stopImmediatePropagation();
    });
    function Get_feedchannel_ratings(FeedChannelID) {
        var RatedByFeedChannelID = $("#user_FeedChannelID").val();
            $http.get("/workplace/crm_get_feedchannel_ratings?FeedChannelID=" + FeedChannelID + "&RatedByFeedChannelID=" + RatedByFeedChannelID).then(function mySuccess(response) {
            $scope.Details = $.parseJSON(response.data.ActionResult.result);
            $scope.RatingReview = $scope.Details.table[0];
            //$scope.Persons = $scope.Details.table[0];
            //$scope.Rating = $scope.Details.table1[0];
            //$scope.LoginUserRated = $scope.Details.table2[0];
        });
    }
    function GetAlbumsDetail(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SaveType, SearchString) {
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
            PageSize = "10";
        }
        if (SearchString == undefined) {
            SearchString = "";
        }
        $http.get("/workplace/GetAlbumsDetail?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString).then(function mySuccess(response) {
            if (AlbumMode == "1") {
                if (AlbumTypeID == "1") {
                    $scope.AlbumDetails = response.data;
                }
                else if (AlbumTypeID=="6") {
                    if (PageID == "1") {
                        $scope.AlbumVideoDetails = response.data;
                        setTimeout(function () {
                            if (SaveType == "SinglePage") {
                                $(".SavePostOnAlbum").attr("PageName", "SinglePage");
                            }
                        }, 1000)
                        CountLoad = 0;
                    }
                    else {
                        $scope.AlbumVideoDetails = $scope.AlbumVideoDetails.concat(response.data._AlbumDetails);
                    }
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemDetails = response.data;
                        setTimeout(function () {
                            if (SaveType == "SinglePage") {
                                $(".SavePostOnAlbum").attr("PageName", "SinglePage");
                            }
                        }, 1000)
                        CountLoad = 0;
                    }
                    else {
                        $scope.SavedItemDetails = $scope.SavedItemDetails.concat(response.data._AlbumDetails);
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
                        CountLoad = 0;
                        columnergrid();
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
                        $scope.GetAllCollectionSingleVedioAudio = response.data;
                        CountLoad = 0;
                        setTimeout(function () {
                            var IsAdmin = $scope.IsAdmin;
                            if (SaveType == "1" || IsAdmin == "1") {
                                $(".ShowHideAddDiv").removeClass("hide");
                            }
                        }, 1000)
                    }
                    else {
                        $scope.GetAllCollectionSingleVedioAudio._AllPhotosAndUploads = $scope.GetAllCollectionSingleVedioAudio._AllPhotosAndUploads.concat(response.data._AllPhotosAndUploads);
                        $scope.SavedItemDetails._AlbumDetails._AlbumDetail._AllPhotosAndUploads = $scope.SavedItemDetails._AlbumDetails._AlbumDetail._AllPhotosAndUploads.concat(response.data._AlbumDetails[0]._AlbumDetail[0]._AllPhotosAndUploads);
                    }
                }
            }
        })
    }
    $(document).on("click", ".SaveServiceAreaPage", function () {
        var AddressID = $(this).attr("AddressID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        FeedChannelID = urlParam("FeedChannelID");

        setTimeout(function () { crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID); }, 1000);
        
    });
    function feedsAnnouncements(FeedChannelID) {
        var PageName = "Page";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { PageName: PageName, FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: "1", SearchID: "0", FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "1" },
            async: true,
            success: function (response) {
                $(".PageAllFeedsAnnouncements").html(response);
                $(".pageloader").removeClass("showloader");
            }
        });
    }
    $(document).on("click", ".SeeMoreLatest", function () {
        var TabName = $(this).attr("TabName");
        var FeedObjectTypeID = "6";
        if (TabName == "vedios") {
            FeedObjectTypeID = "6";
        }
        else if (TabName == "audio") {
            FeedObjectTypeID = "13";
        }
        var PageID = $(this).attr("PageID");
        PageID = parseInt(PageID);
        PageID = PageID + 1;
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        GetDetailVedioConcat(UserFeedChannelID, FeedChannelID, FeedObjectTypeID, "2", PageID, "5");
    });
    $(document).on("click", ".SeeMoreMostViewed", function () {
        var TabName = $(this).attr("TabName");
        var FeedObjectTypeID = "6";
        if (TabName == "vedios") {
            FeedObjectTypeID = "6";
        }
        else if (TabName == "audio") {
            FeedObjectTypeID = "13";
        }
        var PageID = $(this).attr("PageID");
        PageID = parseInt(PageID);
        PageID = PageID + 1;
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        GetDetailVedioConcat(UserFeedChannelID, FeedChannelID, FeedObjectTypeID, "3", PageID, "5");
    });
    $(document).on("click", ".SeeMoreAlbum", function () {
        var TabName = $(this).attr("TabName");
        var AlbumID = $(this).attr("AlbumID");

        var AlbumTypeID = "4";
        if (TabName == "vedios") {
            AlbumTypeID = "6";
        }
        else if (TabName == "audio") {
            AlbumTypeID = "4";
        }
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        GetAlbumsDetail(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, "1", "5");
        $("#AlbumSeeMore").modal("open");
    });

    //$(document).on("click", ".GetAllSavedItems", function (e) {
    //    var PageName = $(this).attr("PageName");
    //    var FeedID = $(this).attr("FeedID");
    //    var AlbumID = $(this).attr("AlbumID");
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    var ActivityID = $(this).attr("ActivityID");

    //    var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    var AlbumTypeID = "6";
    //    if (FeedChannelPageTypeID == "14") {
    //        AlbumTypeID = "6";
    //    }
    //    else {
    //        AlbumTypeID = "4";
    //    }
    //    GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "20");
    //    e.stopImmediatePropagation();
    //});
    //$(document).on("change", "#UpdateCollectionCoverPhoto", function () {
    //    var path = [];
    //    var extn = [];
    //    resizePhotos(this).then((response) => {
    //        var files=$("#UpdateCollectionCoverPhoto").get(0).files;
    //        for (var i = 0; i < files.length; ++i) {
    //            path.push(URL.createObjectURL(files[i]));
    //            extn.push(files[i].name.split(".")[1]);
    //            $("#CollectionImage").attr("src", path[i]);
    //        }
    //        if (window.FormData !== undefined) {
    //            var fileUpload = $("#UpdateCollectionCoverPhoto").get(0);
    //            var FeedID = $("#UpdateCollectionCoverPhoto").attr("FeedID");
    //            var AlbumID = $("#UpdateCollectionCoverPhoto").attr("AlbumID");
    //            var files = fileUpload.files;
    //            // Create FormData object
    //            var fileData = new FormData();
    //            // Looping over all files and add it to FormData object
    //            for (var i = 0; i < files.length; i++) {
    //                if (file_name == "") {
    //                    file_name = files[i].name;
    //                    FileSize = files[i].size;
    //                }
    //                else {
    //                    file_name = file_name + "," + files[i].name;
    //                    FileSize = FileSize + files[i].size;
    //                }
    //                fileData.append(files[i].name, files[i]);
    //            }
    //            if (FileSize > 100000) {
    //                $("#filedownload_progress").modal("open");
    //            }
    //            FileSize = formatBytes(FileSize, 2);
    //            $(".FileProgressFileName").html(file_name);
    //            $(".FileProgressSize").html(FileSize);
    //            $(".FileProgress[progresstype='Loading']").removeClass("d-none");
    //            $(".FileProgress[progresstype='Complete']").addClass("d-none");
    //            $(".FileProgress[progresstype='Error']").addClass("d-none");
    //            $.ajax({
    //                cache: false,
    //                type: "POST",
    //                url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
    //                data: fileData,
    //                processData: false,
    //                contentType: false,
    //                complete: function (response) {
    //                    response = JSON.parse(response.responseText);
    //                    $.each(response, function (i) {
    //                        url = response[i].FileUrl;
    //                        var ImageFileLength = response[i].ImageFileLength;
    //                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
    //                        FeedObjectTypeID = extn[i];
    //                        if (extn == "jpg" || extn == "jpeg" || extn == "png") {
    //                            FeedObjectTypeID = "31";
    //                        }
    //                        else if (extn == "mp4" || extn == "mkv" || extn == "gif" || extn == "3gp" || extn == "wmv" || extn == "webm" || exten == "m4v") {
    //                            FeedObjectTypeID = "31";
    //                        }
    //                        else if (extn == "xlsx" || extn == "xls" || extn == "doc" || extn == "docx" || extn == "ppt" || extn == "pptx" || extn == "txt" || extn == "pdf") {
    //                            FeedObjectTypeID = "10";

    //                        }
    //                        else if (extn == "mp3" || exten == "m4a") {
    //                            FeedObjectTypeID = "13";
    //                        }
    //                        crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", "0.0");
    //                        UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
    //                    });
    //                    var AlbumTypeID = "2";
    //                    var FeedChannelID = "0";
    //                    var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
    //                    if (CreateMode == "Page") {
    //                        FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //                        AlbumTypeID = $(".CreateCollectionSaved").attr("AlbumTypeID");
    //                    }
    //                    GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID);
    //                    $("#selectcoverphoto_saveditem").modal("close");
    //                }
    //            });
    //        }
    //    });
    //});

    //$(document).on("click", ".SavePostOnCollection", function (e) {
    //    var ContributorFeedChannelID = $("#user_FeedChannelID").val();
    //    var PageName = $(".PlaylistHeight").attr("PageName");
    //    if (PageName == undefined) {
    //        PageName = "SinglePage";
    //    }
    //    var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    var AlbumTypeID = "6";
    //    if (FeedChannelPageTypeID == "14") {
    //        AlbumTypeID = "6";
    //    }
    //    else {
    //        AlbumTypeID = "4";
    //    }
    //    var AlbumID = $(this).attr("AlbumID");
    //    var PrevAlbumID = $(this).attr("PrevAlbumID");
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    if (PageName == "Music") {
    //        FeedChannelID = $("#user_FeedChannelID").val();
    //        ContributorFeedChannelID = "";
    //    }
    //    else {
    //        FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    }
    //    var FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
    //    var Mode = $("#selected_item_move").attr("SaveItem");
    //    if (Mode == "Move") {

    //        PrevAlbumID = $(".SingleAlbumDetail").attr("AlbumID");
    //        $(".SelectItemtoRemove:checked").each(function () {
    //            InsertFeedInCollection(FeedChannelID, AlbumID, $(this).attr("FeedID"), "Move", PageName, PrevAlbumID, ContributorFeedChannelID, AlbumTypeID);
    //        });
    //    }
    //    else {
    //        InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", PageName, PrevAlbumID, ContributorFeedChannelID, AlbumTypeID);
    //    }

    //    M.toast({ html: "Posts are added." }, 1000);
        
    //    GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10");
    //    e.stopImmediatePropagation();
    //});
    //$(document).on("click", ".SeeAllRecentList", function (e) {
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    var AlbumTypeID = "6";
    //    if (FeedChannelPageTypeID == "14") {
    //        AlbumTypeID = "6";
    //    }
    //    else {
    //        AlbumTypeID = "4";
    //    }
    //    GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID, "1", "10");
    //});
    //$(document).on("click", ".SeeAllCollection", function (e) {
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    var AlbumTypeID = "6";
    //    if (FeedChannelPageTypeID == "14") {
    //        AlbumTypeID = "6";
    //    }
    //    else {
    //        AlbumTypeID = "4";
    //    }
    //    GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10");
    //});
    //$scope.GetCollectionDetails = function () {
    ////$(document).on("click", ".GetCollectionDetails", function (e) {
    //    var Data = this.x;
    //    var ContributorCount = Data.ContributorCount;
    //    var AlbumID = Data.AlbumID;
    //    $(".SavePrivacyContributors").attr("AlbumID", AlbumID);
    //    var AlbumName = Data.AlbumName;
    //    $(".SavePrivacyContributors").attr("AlbumName", AlbumName);
    //    var IsContributor = Data.IsContributor;
    //    var IsAdmin = Data.IsAdmin;
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    var AlbumTypeID = Data.AlbumTypeID;
    //    //var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    //var AlbumTypeID = "6";
    //    //if (FeedChannelPageTypeID == "14") {
    //    //    AlbumTypeID = "6";
    //    //}
    //    //else {
    //    //    AlbumTypeID = "4";
    //    //}
    //    if (ContributorCount == "1" || ContributorCount == "0") {
    //        $("#saved_item_add_screen").modal("open");
    //    }
    //    else {
    //        $("#saved_item_add_screenContributor").modal("open");
    //    }
    //    GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, "1", "20", IsContributor, "", IsAdmin);
    //    $(".SingleAlbumtitle").html(AlbumName);
    //    e.stopImmediatePropagation();
    //}
    //$(document).on("change", "#HidePublicAlbum", function (e) {
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    var AlbumTypeID = $scope.AlbumTypeID;
    //    if ($(this).prop("checked") == true) {
    //        GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
    //    }
    //    else {
    //        GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "1");
    //    }
    //});
    //$(document).on("change", "#ShowPublicAlbums", function (e) {
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");

    //    var AlbumTypeID = $scope.AlbumTypeID;
    //    if (AlbumTypeID == undefined) {
    //        AlbumTypeID = "1";
    //    }
    //    if ($(this).prop("checked") == true) {
    //        GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "1");
    //    }
    //    else {
    //        GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
    //    }
    //});
    //$(document).on("change", ".Collection", function () {
    //    var value = $(".Collection:checked").attr("value");
    //    if (value == "11") {
    //        SearchFriendsPartial("", "0", "0", "1", "20");
    //        $("#ContributorsDiv").removeClass("disabled");
    //    }
    //    else {
    //        $("#ContributorsDiv").addClass("disabled");
    //    }
    //});
    //$(document).on("change", ".PlaylistPrivacy", function () {
    //    var value = $(".PlaylistPrivacy:checked").attr("value");
    //    if (value == "11") {
    //        SearchFriendsPartial("", "0", "0", "1", "20");
    //        $("#ContributorsPrivacyDiv").removeClass("disabled");
    //    }
    //    else {
    //        $("#ContributorsPrivacyDiv").addClass("disabled");
    //    }
    //});
    //$(document).on("click", ".SetContributors", function () {
    //    $("#SelectedContributors").html("");
    //    $(".ContributorsFriendsSaved:checked").each(function () {
    //        $("#SelectedContributors").append("<div class='paddding5px12px modal-trigger d-flex alignv SelectedContributorsValue' FriendFeedChannelID='" + $(this).attr("FriendFeedChannelID") + "'>" +
    //            "<a href='#!' class='d-flex alignv fg1'>" +
    //            "<img src='" + $(this).attr("Profile_Pic") + "' class='vam circle mw30px box30px mr8px'>" +
    //            "<div class='fg1'>" +
    //            "<div class='c_black f17px bold'>" + $(this).attr("Profile_Name") + "</div>" +
    //            "</div>" +
    //            "</a>" +
    //            "<a href='#!' class='btn-small brds5px btn_smt blue waves-effect lighten-5 bold blue-text ml5px'>Remove</a>" +
    //            "</div >");
    //        $("#SelectedContributorsPrivacy").append("<div class='paddding5px12px modal-trigger d-flex alignv SelectedContributorsValue' FriendFeedChannelID='" + $(this).attr("FriendFeedChannelID") + "'>" +
    //            "<a href='#!' class='d-flex alignv fg1'>" +
    //            "<img src='" + $(this).attr("Profile_Pic") + "' class='vam circle mw30px box30px mr8px'>" +
    //            "<div class='fg1'>" +
    //            "<div class='c_black f17px bold'>" + $(this).attr("Profile_Name") + "</div>" +
    //            "</div>" +
    //            "</a>" +
    //            "<a href='#!' class='btn-small brds5px btn_smt blue waves-effect lighten-5 bold blue-text ml5px'>Remove</a>" +
    //            "</div >");
    //    })
    //});
    //$(document).on("click", ".SetAlbumContributors", function () {
    //    var ContributorFeedChannelID = $(this).attr("ContributorFeedChannelIDs");
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_get_Album_Contributors",
    //        data: { ContributorFeedChannelID: ContributorFeedChannelID },
    //        async: false,
    //        success: function (response) {
    //            $("#SelectedContributorsPrivacy").html("");
    //            $.each(response, function (i) {
    //                $("#SelectedContributorsPrivacy").append("<div class='paddding5px12px modal-trigger d-flex alignv SelectedContributorsValue' FriendFeedChannelID='" + response[i].FeedChannelID + "'>" +
    //                    "<a href='#!' class='d-flex alignv fg1'>" +
    //                    "<img src='" + response[i].Logo + "' class='vam circle mw30px box30px mr8px'>" +
    //                    "<div class='fg1'>" +
    //                    "<div class='c_black f17px bold'>" + response[i].Details + "</div>" +
    //                    "</div>" +
    //                    "</a>" +
    //                    "<a href='#!' class='btn-small brds5px btn_smt blue waves-effect lighten-5 bold blue-text ml5px' Applicant_ID='" + response[i].Applicant_ID + "'>Remove</a>" +
    //                    "</div >");
    //            });
    //        }
    //    })
    //});
    //$(document).on("click", ".DeletePostFromCollection", function (e) {
    //    var PrevAlbumID = $(".SingleAlbumDetail").attr("AlbumID");
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    var DeleteMode = $(this).attr("DeleteMode");
    //    if (DeleteMode == "Home") {
    //        FeedChannelID = $("#user_FeedChannelID").val();
    //    }
    //    var ContributorFeedChannelID = $("#user_FeedChannelID").val();
    //    var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    var AlbumTypeID = "6";
    //    if (FeedChannelPageTypeID == "14") {
    //        AlbumTypeID = "6";
    //    }
    //    else {
    //        AlbumTypeID = "4";
    //    }
    //    $(".SelectItemtoRemove:checked").each(function () {
    //        InsertFeedInCollection(FeedChannelID, PrevAlbumID, $(this).attr("FeedID"), "Delete", "", "0", ContributorFeedChannelID,AlbumTypeID);
    //    });
    //    M.toast({ html: "Posts are deleted." }, 1000);
    //    e.stopImmediatePropagation();
    //})
    //$(document).on("click", ".DeleteCollection", function (e) {
    //    var AlbumID = $(this).attr("AlbumID");
    //    var AlbumName = $(this).attr("AlbumName");
    //    var AlbumTypeID = $(this).attr("AlbumTypeID");
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    //var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    //var AlbumTypeID = "6";
    //    //if (FeedChannelPageTypeID == "14") {
    //    //    AlbumTypeID = "6";
    //    //}
    //    //else {
    //    //    AlbumTypeID = "4";
    //    //}
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_delete_Feed_Album",
    //        data: { LoginFeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumTypeID: AlbumTypeID },
    //        async: false,
    //        success: function (response) {
    //            GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID);
    //            $("#delete_collection").modal("close");
    //            $("#saved_item_add_screen").modal("close");
    //            M.toast({ html: "Collection Deleted." }, 1000);
    //        }
    //    });
    //    e.stopImmediatePropagation();
    //});
    //$(document).on("click", ".CreateCollection", function (e) {
    //    var AlbumID = $(this).attr("AlbumID");
    //    var AlbumName = $("#CollectionName").val();
    //    var FeedChannelID = $("#user_FeedChannelID").val();
    //    var VisibilityID = "3";
    //    if (AlbumID != "0") {
    //        AlbumName = $("#UpdateCollectionName").val();
    //        VisibilityID = $(this).attr("VisibilityID");
    //    }
    //    var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    var AlbumTypeID = "4";
    //    if (FeedChannelPageTypeID == "14") {
    //        AlbumTypeID = "6";
    //    }
    //    else {
    //        AlbumTypeID = "4";
    //    }
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_New_Album",
    //        data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: "", AlbumObjectTypeID: "0", AlbumVisibilityID: VisibilityID, CustomFriendListID: "0", VisibilityExceptFriendList: "", VisibilitySpecificFriendList: "", AlbumTypeID: AlbumTypeID },
    //        async: false,
    //        success: function (response) {
    //            var FeedChannelIDPage = $("#Feedchannelid").attr("FeedChannelID");//page
    //            if (AlbumID == "0") {
    //                GetAllAlbums("0", "0", "1", "", FeedChannelIDPage, "2", "1", "20");
    //            }
    //            else {
    //                GetAllAlbums(AlbumID, "0", "4", "", FeedChannelIDPage, "2", "1", "20");
    //            }
    //        }
    //    });
    //    e.stopImmediatePropagation();
    //});

    $(document).on("change", ".MediaObjectType", function (e) {
        var Mode = $(this).attr("Mode");
        if (Mode == "Audio") {
            Album_types("13");
        }
        else {
            Album_types("6");
        }
        e.stopImmediatePropagation();
    });
    function Album_types(FeedObjectTypeID) {
        $http.get("/workplace/crm_get_feed_album_types?FeedObjectTypeID=" + FeedObjectTypeID).then(function mySuccess(response) {
            $scope.AlbumTypeList = response.data;
        });
    }
    //$(document).on("change", ".AddtoPlaylist", function (e) {
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    var FeedID = $(this).attr("FeedID");
    //    var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    var AlbumTypeID = $(this).attr("AlbumTypeID");
    //    if (AlbumTypeID == undefined) {
    //        if (FeedChannelPageTypeID == "14") {
    //            AlbumTypeID = "6";
    //        }
    //        else {
    //            AlbumTypeID = "4";
    //        }
    //    }
    //    $(".CreateCollectionSaved").attr("AlbumTypeID", AlbumTypeID);
    //    $(".CreateCollectionSaved").attr("CreateMode", "Page");
    //    crm_get_feed_album_types(AlbumTypeID);
    //    $("#selected_item_move").modal("open");
    //    $("#selected_item_move").attr("SaveItem", "Add");
    //    $("#saveditem_recnet_more_option").attr("FeedID", FeedID);
    //    GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "", "", "0");
    //    e.stopImmediatePropagation();
    //});
    //$(document).on("click", ".managediv", function (e) {
    //    var AlbumTypeID = $(".musicPageType").attr("AlbumTypeID");
    //    crm_get_feed_album_types(AlbumTypeID);
    //    e.stopImmediatePropagation();
    //});
    //function crm_get_feed_album_types(AlbumTypeID) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_get_feed_album_types",
    //        data: { AlbumTypeID: AlbumTypeID },
    //        async: false,
    //        success: function (response) {
    //            if (response.length > 0) {
    //                Line1 = "Add to new " + response[response.length - 1].AlbumTypes;
    //                $(".TypeofMovedItem").html(Line1);
    //                Line2 = "Create  a new private " + response[response.length - 1].AlbumTypes;
    //                $(".TypeofMovedItemDes").html(Line2);
    //                Line3 = "New " + response[response.length - 1].AlbumTypes;
    //                Line4 = "Who can see this " + response[response.length - 1].AlbumTypes;
    //                Line5 = "Who can add to this " + response[response.length - 1].AlbumTypes;
    //                Line6 = response[response.length - 1].AlbumTypes + " Name";
    //                $("#CollectionSavedName").attr("placeholder", Line6);
    //                $(".CollectionHeaderLine").html(Line3);
    //                $(".PrivacyLine").html(Line4);
    //                $(".ContributorLine").html(Line5);
    //            }
    //        }
    //    });
    //}
    //$(document).on("keyup", "#SearchRecentList", function (e) {
    //    var SearchString = $("#SearchRecentList").val();
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    var AlbumTypeID = "6";
    //    if (FeedChannelPageTypeID == "14") {
    //        AlbumTypeID = "6";
    //    }
    //    else {
    //        AlbumTypeID = "4";
    //    }
    //    if (SearchString.length > 2) {
    //        GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID, "1", "20", "", SearchString);
    //    }
    //    else if (SearchString.length < 1) {
    //        GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID, "1", "20", "", "");
    //    }
    //    e.stopImmediatePropagation();
    //});
    //$(document).on("keyup", "#SearchCollectionList", function (e) {
    //    var SearchString = $("#SearchCollectionList").val();
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    var AlbumTypeID = "6";
    //    if (FeedChannelPageTypeID == "14") {
    //        AlbumTypeID = "6";
    //    }
    //    else {
    //        AlbumTypeID = "4";
    //    }
    //    if (SearchString.length > 2) {
    //        GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "20", "", SearchString);
    //    }
    //    else if (SearchString.length < 1) {
    //        GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "20", "", "");
    //    }
    //    e.stopImmediatePropagation();
    //});
    //$(document).on("click", ".SavePrivacyContributors", function (e) {
    //    var AlbumID = $(".SavePrivacyContributors").attr("AlbumID");
    //    var AlbumName = $(".SavePrivacyContributors").attr("AlbumName");
    //    var FeedChannelID = $("#user_FeedChannelID").val();
    //    var AlbumVisibilityID = $(".PlaylistPrivacy:checked").attr("value");
    //    var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    var AlbumTypeID = "2";
    //    if (FeedChannelPageTypeID == "14") {
    //        AlbumTypeID = "6";
    //    }
    //    else if (FeedChannelPageTypeID == "15") {
    //        AlbumTypeID = "4";
    //    }
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_New_Album",
    //        data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: "", AlbumObjectTypeID: "0", AlbumVisibilityID: AlbumVisibilityID, CustomFriendListID: "", VisibilityExceptFriendList: "", VisibilitySpecificFriendList: "", AlbumTypeID: AlbumTypeID },
    //        async: false,
    //        success: function (response) {

    //        }
    //    });
    //    $("#SelectedContributorsPrivacy").find(".SelectedContributorsValue").each(function () {
    //        var FriendFeedChannelID = $(this).attr("FriendFeedChannelID");
    //        AddContributors(FeedChannelID, FriendFeedChannelID, AlbumVisibilityID, AlbumID);
    //    });

    //    e.stopImmediatePropagation();
    //});
    //$(document).on("click", ".CreateCollectionSaved", function (e) {
    //    var AlbumID = $(this).attr("AlbumID");
    //    var FeedChannelID = $("#user_FeedChannelID").val();
    //    var CreateMode = $(this).attr("CreateMode");
    //    if (CreateMode == "Home") {
    //        FeedChannelID = $("#user_FeedChannelID").val();
    //    }
    //    else if (CreateMode == "Page") {
    //        FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    }
    //    var AlbumName = $("#CollectionSavedName").val();
    //    var AlbumTypeID = $(this).attr("AlbumTypeID");
    //    if (AlbumTypeID == undefined) {
    //        AlbumTypeID = "2";
    //    }
    //    var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;

    //    if (FeedChannelPageTypeID == "14") {
    //        AlbumTypeID = "6";
    //    }
    //    else if (FeedChannelPageTypeID == "15") {
    //        AlbumTypeID = "4";
    //    }
    //    var AlbumVisibilityID = $(".Collection:checked").attr("value");
    //    var CustomFriendListID = "";
    //    var ContributorFeedChannelID = "";
    //    if (AlbumVisibilityID == "11") {
    //        $(".ContributorsFriendsSaved:checked").each(function () {
    //            if (ContributorFeedChannelID == "") {
    //                ContributorFeedChannelID = $(this).attr("FriendFeedChannelID");
    //            }
    //            else {
    //                ContributorFeedChannelID = ContributorFeedChannelID + "," + $(this).attr("FriendFeedChannelID");
    //            }
    //        });
    //    }
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_New_Album",
    //        data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: "", AlbumObjectTypeID: "0", AlbumVisibilityID: AlbumVisibilityID, CustomFriendListID: CustomFriendListID, VisibilityExceptFriendList: "", VisibilitySpecificFriendList: "", AlbumTypeID: AlbumTypeID },
    //        async: false,
    //        success: function (response) {
    //            if (ContributorFeedChannelID != "") {
    //                AddContributors(FeedChannelID, ContributorFeedChannelID, AlbumVisibilityID, response);
    //            }
    //            GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "20", "", "", "", "0");
    //            $("#collection_create_new").modal("close");
    //        }
    //    });
    //    e.stopImmediatePropagation();
    //});
    function AddContributors(FeedChannelID, FriendFeedChannelID, FeedVisibilityID, AlbumID) {

        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Album_Contributors",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, ContributorFeedChannelID: FriendFeedChannelID, ActionType: "Add", VisibilityID: FeedVisibilityID },
            async: false,
            success: function () {}
        })
    }
    //$(document).on("click", ".ManagePlaylist", function (e) {
    //    var AlbumID = $(this).attr("AlbumID");
    //    $(".SavePrivacyContributors").attr("AlbumID", AlbumID);
    //    var AlbumName = $(this).attr("AlbumName");
    //    $(".SavePrivacyContributors").attr("AlbumName", AlbumName);

    //    $(".DeletePostFromCollection").attr("DeleteMode", "Home");
    //    var FeedChannelID = $("#user_FeedChannelID").val();
    //    var AlbumTypeID = "6";
    //    var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    if (FeedChannelPageTypeID == "14") {
    //        AlbumTypeID = "6";
    //    }
    //    else {
    //        AlbumTypeID = "4";
    //    }
    //    GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, "1", "20", "", "", "", "0");
    //    e.stopImmediatePropagation();
    //});
    //$("#saveditem_recnet_see_all").scroll(function (e) {

    //    var windowheight = $(this).height();
    //    var documentheight = $(this).find(".RecentAllDivHeight").height();
    //    var scrolltop = $(this).scrollTop();

    //    var x = windowheight + scrolltop + 5;

    //    if (x == documentheight || x > documentheight) {
    //        $("#saveditem_recnet_see_all").addClass("bottomloader");
    //        var PageNo = $(".PageNo").last().attr("PageNo");
    //        PageNo = parseInt(PageNo) + 1;
    //        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //        var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //        var AlbumTypeID = "6";
    //        if (FeedChannelPageTypeID == "14") {
    //            AlbumTypeID = "6";
    //        }
    //        else {
    //            AlbumTypeID = "4";
    //        }
    //        if (CountLoad == 0) {
    //            GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID, PageNo, "10");
    //            CountLoad = PageNo;
    //        }
    //        if (CountLoad != PageNo) {
    //            GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID, PageNo, "10");
    //            CountLoad = PageNo;
    //        }
    //        $("#saveditem_recnet_see_all").removeClass("bottomloader");
    //    } else {
    //        $("#saveditem_recnet_see_all").removeClass("bottomloader");
    //    }
    //});
    //$("#saved_item_add_screen").scroll(function (e) {
    //    var windowheight = $(this).height();
    //    var documentheight = $(this).find(".SingleCollectionHeight").height();
    //    var scrolltop = $(this).scrollTop();
    //    var x = windowheight + scrolltop + 5;
    //    if (x == documentheight || x > documentheight) {
    //        $("#saved_item_add_screen").addClass("bottomloader");
    //        var PageNo = $(".SingleCollectionHeight").find(".PageNo").last().attr("PageNo");
    //        var AlbumID = $(".SingleCollectionHeight").find(".PageNo").attr("AlbumID");
    //        PageNo = parseInt(PageNo) + 1;
    //        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //        var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //        var AlbumTypeID = "6";
    //        if (FeedChannelPageTypeID == "14") {
    //            AlbumTypeID = "6";
    //        }
    //        else {
    //            AlbumTypeID = "4";
    //        }
    //        if (CountLoad == 0) {
    //            GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, PageNo, "10");
    //            CountLoad = PageNo;
    //        }
    //        if (CountLoad != PageNo) {
    //            GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, PageNo, "10");
    //            CountLoad = PageNo;
    //        }
    //        $("#saved_item_add_screen").removeClass("bottomloader");

    //    } else {
    //        $("#saved_item_add_screen").removeClass("bottomloader");
    //    }
    //});
    //$("#saveditem_collection_see_all").scroll(function (e) {
    //    var windowheight = $(this).height();
    //    var documentheight = $(this).find(".CollectionSeeAllDivHeight").height();
    //    var scrolltop = $(this).scrollTop();
    //    var x = windowheight + scrolltop + 5;
    //    if (x == documentheight || x > documentheight) {
    //        $("#saveditem_collection_see_all").addClass("bottomloader");
    //        var PageNo = $(".CollectionSeeAllDivHeight").find(".GetCollectionDetails").last().attr("PageNo");
    //        PageNo = parseInt(PageNo) + 1;
    //        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //        var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //        var AlbumTypeID = "6";
    //        if (FeedChannelPageTypeID == "14") {
    //            AlbumTypeID = "6";
    //        }
    //        else {
    //            AlbumTypeID = "4";
    //        }
    //        if (CountLoad == 0) {
    //            GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, PageNo, "10");
    //            CountLoad = PageNo;
    //        }
    //        if (CountLoad != PageNo) {
    //            GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, PageNo, "10");
    //            CountLoad = PageNo;
    //        }
    //        $("#saveditem_collection_see_all").removeClass("bottomloader");

    //    } else {
    //        $("#saveditem_collection_see_all").removeClass("bottomloader");
    //    }
    //});
    //$("#selected_item_move").scroll(function (e) {

    //    var windowheight = $(this).height();
    //    var documentheight = $(this).find(".PlaylistHeight").height();
    //    var scrolltop = $(this).scrollTop();
    //    var x = windowheight + scrolltop + 5;
    //    if (x == documentheight || x > documentheight) {
    //        $("#selected_item_move").addClass("bottomloader");
    //        var PageNo = $(".PlaylistHeight").find(".SavePostOnCollection").last().attr("PageNo");
    //        PageNo = parseInt(PageNo) + 1;
    //        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //        var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //        var AlbumTypeID = "6";
    //        if (FeedChannelPageTypeID == "14") {
    //            AlbumTypeID = "6";
    //        }
    //        else {
    //            AlbumTypeID = "4";
    //        }
    //        if (CountLoad == 0) {
    //            GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, PageNo, "10", "", "", "", "0");
    //            CountLoad = PageNo;
    //        }
    //        if (CountLoad != PageNo) {
    //            GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, PageNo, "10", "", "", "", "0");
    //            CountLoad = PageNo;
    //        }
    //        $("#selected_item_move").removeClass("bottomloader");

    //    } else {
    //        $("#selected_item_move").removeClass("bottomloader");
    //    }
    //});

    $(document).ready(function () {
        $("#selected_item_move").modal({
            onOpenEnd: function (modal, trigger) {
            },
            onCloseStart: function (modal, trigger) {
                $(".collection_create_new").attr("Type", "")
                var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
                var AlbumTypeID = "6";
                if (FeedChannelPageTypeID == "14") {
                    AlbumTypeID = "6";
                }
                else {
                    AlbumTypeID = "4";
                }
                var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                if ($("#musicplaylist").hasClass("open") == true) {

                }
                else {
                    GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10");
                }
            }
        });
    });

    function GetDetailVedioConcat(LoginFeedChannelID, FeedChannelID, FeedObjectTypeID, SortOn, PageID, PageSize, Type) {
        if (PageID == undefined || PageID == "NaN" || PageID == NaN || PageID == "") {
            PageID = "1";
        }
        $http.get("/workplace/crm_feed_get_popular_objects?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&SortOn=" + SortOn + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            if (FeedObjectTypeID == "13") {
                if (SortOn == "1") {
                    $scope.MostPopularAudio._VedioFeeds = $scope.MostPopularAudio._VedioFeeds.concat(response.data._VedioFeeds);
                }
                else if (SortOn == "2") {
                    MusicLoad = 0;
                    $scope.AudioTabPageID = PageID;
                    if (Type == "Scroll") {
                        $scope.AllAudio._VedioFeeds = $scope.AllAudio._VedioFeeds.concat(response.data._VedioFeeds);
                    }
                    else {
                        $scope.LatestAudio._VedioFeeds = $scope.LatestAudio._VedioFeeds.concat(response.data._VedioFeeds);
                    }
                }
                else if (SortOn == "3") {
                    $scope.MostViewedAudio._VedioFeeds = $scope.MostViewedAudio._VedioFeeds.concat(response.data._VedioFeeds);
                }
            }
            else {
                if (SortOn == "1") {
                    $scope.MostPopularVedio._VedioFeeds = $scope.MostPopularVedio._VedioFeeds.concat(response.data._VedioFeeds);
                }
                else if (SortOn == "2") {
                    $scope.VideoTabPageID = PageID;
                    if (Type == "Scroll") {
                        $scope.AllVedio._VedioFeeds = $scope.AllVedio._VedioFeeds.concat(response.data._VedioFeeds);
                    }
                    else {
                        $scope.LatestVedio._VedioFeeds = $scope.LatestVedio._VedioFeeds.concat(response.data._VedioFeeds);
                    }
                }
                else if (SortOn == "3") {
                    $scope.MostViewedVedio._VedioFeeds = $scope.MostViewedVedio._VedioFeeds.concat(response.data._VedioFeeds);
                }
            }
            //else if (SortOn == "4") {
            //    $scope.AlbumVedio._VedioFeeds = $scope.AlbumVedio._VedioFeeds.concat(response.data._VedioFeeds);
            //}
            setTimeout(function () { dom_pxvalue(); }, 500);
        });
    }

    function GetDetailVedio(LoginFeedChannelID, FeedChannelID, FeedObjectTypeID, SortOn, PageID, PageSize) {
        $http.get("/workplace/crm_feed_get_popular_objects?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&SortOn=" + SortOn + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            if (FeedObjectTypeID=="13") {
                if (SortOn == "1") {
                    $scope.MostPopularAudio = response.data;
                }
                else if (SortOn == "2") {
                    MusicLoad = 0;
                    $scope.AudioTabPageID = PageID;
                    $scope.LatestAudio = response.data;
                    $scope.AllAudio = response.data;
                }
                else if (SortOn == "3") {
                    $scope.MostViewedAudio = response.data;
                }
            }
            else {
                if (SortOn == "1") {
                    $scope.MostPopularVedio = response.data;
                }
                else if (SortOn == "2") {
                    $scope.VideoTabPageID = PageID;
                    $scope.LatestVedio = response.data;
                    $scope.AllVedio = response.data;
                }
                else if (SortOn == "3") {
                    $scope.MostViewedVedio = response.data;
                }
            }
            //if (SortOn == "4") {
            //    $scope.AlbumVedio = response.data;
            //}
            CountLoad = 0;
            setTimeout(function () { dom_pxvalue(); }, 500);
        });
    }
    function GetAllFeedsCommunity(SearchString) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { FeedChannelID: "0", ObjectTypeID: "0", SearchString: SearchString, ContactID: "", FeedBy: "", PageNo: "1", SearchID: "0", FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
            async: false,
            success: function (response) {
                $(".PageAllFeedsCommunity").html(response);
                $("#AllVisitorsPostFeeds").html(response);
            }
        });
    }
    $(document).on("click", ".GotoPostPage", function (e) {
        var Allow = "1";//Anyone can publish to the Page.
        if ($scope.SinglePageData.isadmin == 1) {
            Allow = "5";//admin
        }
        else {
            if ($scope.SinglePageData._Feed_EditPage_Setting != undefined) {
                var EditPage_Setting = $scope.SinglePageData._Feed_EditPage_Setting;
                var allowvisitorpost = EditPage_Setting.allowvisitorpost;
                if (allowvisitorpost == true) {
                    if (EditPage_Setting.allowvisitorvideophotos == true && EditPage_Setting.approvevisitorpost != true) {
                        Allow = "2";//Photos and vedio(show) and (Review)(hide)
                    }
                    else if (EditPage_Setting.approvevisitorpost == true && EditPage_Setting.allowvisitorvideophotos != true) {
                        Allow = "3";//Review(show) and (Photos and vedio)hide
                    }
                    else if (EditPage_Setting.approvevisitorpost == true && EditPage_Setting.allowvisitorvideophotos == true) {
                        Allow = "4";//Photos and vedio and Review(apply both)(show)
                    }
                }
                else {
                    Allow = "0";
                }
            }
            else {
                Allow = "5";
            }
        }
        var FeedChannelID = $(this).attr("FeedChannelID");
        var customer_applicant = $("#customer_applicant").val();
        var checkin = $(this).attr("checkin");
        var pagetype = "PagesSinglePage";
        if (checkin == "checkin") {
            window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&Page=" + pagetype + "&type=checkin&ContactID=" + customer_applicant + "&backpage=" + window.location.href.replace(/&/g, "!");
        }
        else {
            $('#gravine_browser').modal("open");
            $("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&ContactID=" + customer_applicant + "&ActivityID=0&FeedID=0&Page=Pages&Allow=" + Allow + "&backpage=" + window.location.href);
            $("body").css("overflow", "hidden");

            document.getElementById('gravine_browser_iframe').onload = function () {
                $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
                $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
                $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohome");
                var Post_Feed = $("iframe[name=gravine_browser]").contents().find("#Post_Feed");
                var SaveAsDraft = $("iframe[name=gravine_browser]").contents().find("#SaveAsDraft");
                var discardpostingpostfromback = $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback");
                $(SaveAsDraft).click(function () {

                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                    $("iframe[name=gravine_browser]").attr("src", "");

                })
                $(discardpostingpostfromback).click(function () {
                    if (!$(Post_Feed).hasClass("enable-valid-enable")) {

                        $("body").css("overflow", "scroll");
                        $("#gravine_browser_iframe").html("");
                        $(".pageloader").removeClass("showloader");
                        $('#gravine_browser').modal("close");
                        $("iframe[name=gravine_browser]").attr("src", "");
                    }
                })
                $(backtohomefromiframe).click(function () {
                    var SavePost = $(backtohomefromiframe).attr("SavePost");
                    if (SavePost == undefined) {

                        $("body").css("overflow", "scroll");
                        $("#gravine_browser_iframe").html("");
                        $(".pageloader").removeClass("showloader");
                        $('#gravine_browser').modal("close");
                        $("iframe[name=gravine_browser]").attr("src", "");
                    }
                });
                $(Post_Feed).click(function () {

                    $("#gravine_browser_iframe").html("");
                    $("body").css("overflow", "scroll");

                    $("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");
                    setTimeout(function () {
                        // GetAllFeedsSearch("", "");
                        $(".pageloader").removeClass("showloader");
                    }, 5000);
                    $('#gravine_browser').modal("close");
                });
            };
        }
        
        e.stopImmediatePropagation();
    });
    
    $(document).on("click", ".forwardto", function (e) {
        $rootScope.SearchFriendsPartial($(this).val(), "0", "1");
        e.stopImmediatePropagation();
    });



    $(document).on("change", "#UploadAlbumPhotos", function () {
        var thisid = $(this);
        var fileUpload = thisid.get(0);
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {
                var FeedChannelID = urlParam("FeedChannelID");
                //fileUpload = thisid.get(0);
                var AlbumID = $("#UploadAlbumPhotos").attr("AlbumID");
                var files = fileUpload.files;
                var fileData = new FormData();
                var file_name = "";
                var FileSize = "";
                for (var i = 0; i < files.length; i++) {
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                    fileData.append(files[i].name, files[i]);
                }
                if (FileSize > 100000) {
                    $("#filedownload_progress").modal("open");
                }
                FileSize = formatBytes(FileSize, 2);
                $(".FileProgressFileName").html(file_name);
                $(".FileProgressSize").html(FileSize);
                $(".FileProgress[progresstype='Loading']").removeClass("d-none");
                $(".FileProgress[progresstype='Complete']").addClass("d-none");
                $(".FileProgress[progresstype='Error']").addClass("d-none");
                DeleteTempFiles(FeedChannelID, "");
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedChannelID,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        $(".pageloader").addClass("showloader");
                        var backurl = urlParam("backpage");
                        var inputlength = $(".SearchID").length;
                        var SearchID = $(".SearchID")[inputlength - 1];
                        var customer_applicant = $("#customer_applicant").val();
                        SearchID = $(SearchID).val();
                        crm_feed_remove_searchResults(SearchID);


                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            UpdateTempFile(urlParam("FeedChannelID"), url, ImageFileLength, FeedObjectTypeID, "0.0");
                        });
                        

                        window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&PhotoType=" + AlbumID + "&ContactID=" + customer_applicant + "&Page=Pages&backpage=" + window.location.href.replace(/&/g, "~");
                    }
                });
            }
        })
    });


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

    //function SearchFriendsPartial(SearchString, Requested, FeedChannelParticipantTypeID, PageID, PageSize) {
    $rootScope.SearchFriendsPartial = function(SearchString, Requested, FeedChannelParticipantTypeID, PageID, PageSize) {
        if (PageID == undefined || PageID == "" || PageID == null) {
            PageID = "1";
        }

        if (PageSize == undefined || PageSize == "" || PageSize == null) {
            PageSize = "20";
        }
        if (Requested == "1") {
            $http.get("/workplace/SearchRequestsFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=0&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
                if (PageID == "1") {
                    $scope.SearchedFriends = response.data;
                }
                else {
                    refreshsuggested = 0;
                    $("body").removeClass("bottomloader");
                    $scope.SearchedFriends = $scope.SearchedFriends.concat(response.data);
                }
            });
            $("#SearchedFriends").find(".AddFriends").parent().addClass("hide");
            $("#SearchedFriends").find(".AddFriends").parent().next().removeClass("hide");
        }
        else {
            $http.get("/workplace/SearchAllFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=0&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
                if (FeedChannelParticipantTypeID == "15") {
                    $scope.AllLikedPages = response.data;
                }
                else {
                    if (PageID == "1") {
                        $scope.usersallfriends = response.data;
                    }
                    else {
                        refreshsuggested = 0;
                        $("body").removeClass("bottomloader");
                        $scope.usersallfriends = $scope.usersallfriends.concat(response.data);
                    }
                }
            });
        }
    }
    function GetAllAlbums(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SaveType, SearchString, IsAdmin, IncludePublicAlbum, ExcludeMediaAlbum) {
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
            PageSize = "10";
        }
        if (SearchString == undefined) {
            SearchString = "";
        }
        if (IncludePublicAlbum == undefined) {
            IncludePublicAlbum = "1";
        }
        if (ExcludeMediaAlbum == undefined) {
            ExcludeMediaAlbum = "0";
        }
        $http.get("/workplace/GetAllAlbums?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum + "&ExcludeMediaAlbum=" + ExcludeMediaAlbum).then(function mySuccess(response) {
            if (AlbumMode == "1") {
                if (AlbumTypeID == "1") {
                    $scope.uploadPageNo = PageID;
                    if (PageID == "1") {
                        $scope.AlbumDetails = response.data._AlbumDetails;
                    }
                    else {
                        $scope.AlbumDetails = $scope.AlbumDetails.concat(response.data._AlbumDetails);
                    }
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemDetails = response.data._AlbumDetails;
                        setTimeout(function () {
                            if (SaveType == "SinglePage") {
                                $(".SavePostOnAlbum").attr("PageName", "SinglePage");
                            }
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
                    refreshPhoto = 0;
                    $scope.PhotosOfYouPageNo = PageID;
                    if (PageID == "1") {
                        $scope.PhotosOfYou = response.data._AllPhotosAndUploads;
                    }
                    else {
                        $scope.PhotosOfYou = $scope.PhotosOfYou.concat(response.data._AllPhotosAndUploads);
                    }
                    columnergrid();
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemRecents = response.data._AllPhotosAndUploads;
                        CountLoad = 0;
                        columnergrid();
                    }
                    else {
                        $scope.SavedItemRecents = $scope.SavedItemRecents.concat(response.data._AllPhotosAndUploads);
                    }
                }
            }
            else if (AlbumMode == "3") {
                $scope.useralbumPageNo = PageID;
                if (PageID == "1") {
                    $scope.AllPhotosAndUploads = response.data._AllPhotosAndUploads;
                }
                else {
                    $scope.AllPhotosAndUploads = $scope.AllPhotosAndUploads.concat(response.data._AllPhotosAndUploads);
                }
                columnergrid();
            }
            else if (AlbumMode == "4") {
                if (AlbumTypeID == "1") {
                    $scope.GetAllAlbumsSingle = response.data;
                    if (response.data._AlbumDetails.length > 0) {

                        setTimeout(function () {
                            $(".AlbumTabs").tabs();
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
                        CountLoad = 0;
                        setTimeout(function () {
                            if (SaveType == "1" || IsAdmin == "1") {
                                $(".ShowHideAddDiv").removeClass("hide");
                            }
                        }, 1000)
                    }
                    else {
                        $scope.GetAllCollectionSingle._AllPhotosAndUploads = $scope.GetAllCollectionSingle._AllPhotosAndUploads.concat(response.data._AllPhotosAndUploads);
                    }
                }
            }
            if ($("#single_page_asuser-photos").hasClass("active")) {
                $("#single_page_asuser-photos").find(".tabs").tabs();
                var IsAdmin = $scope.IsAdmin;
                if (IsAdmin == "1") {
                    $(".PagecreateShowHide").removeClass("hide");
                }
                $(".TitlePhoto").html("");
                $(".TitlePhoto").html("Photos");
            }

        })
    }
    $rootScope.GetAllAlbums = function(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum) {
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
            PageSize = "10";
        }
        if (SearchString == undefined) {
            SearchString = "";
        }
        if (IncludePublicAlbum == undefined) {
            IncludePublicAlbum = "1";
        }
        if (ExcludeMediaAlbum == undefined) {
            ExcludeMediaAlbum = "0";
        }
        $http.get("/workplace/GetAllAlbums?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum + "&ExcludeMediaAlbum=" + ExcludeMediaAlbum).then(function mySuccess(response) {
            if (AlbumMode == "1") {
                if (AlbumTypeID == "1") {
                    $scope.uploadPageNo = PageID;
                    if (PageID == "1") {
                        $scope.AlbumDetails = response.data._AlbumDetails;
                    }
                    else {
                        $scope.AlbumDetails = $scope.AlbumDetails.concat(response.data._AlbumDetails);
                    }
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemDetails = response.data._AlbumDetails;
                        //setTimeout(function () {
                        //    if (SaveType == "SinglePage") {
                        //        $(".SavePostOnAlbum").attr("PageName", "SinglePage");
                        //    }
                        //}, 1000)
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
                    refreshPhoto = 0;
                    $scope.PhotosOfYouPageNo = PageID;
                    if (PageID == "1") {
                        $scope.PhotosOfYou = response.data._AllPhotosAndUploads;
                    }
                    else {
                        $scope.PhotosOfYou = $scope.PhotosOfYou.concat(response.data._AllPhotosAndUploads);
                    }
                    columnergrid();
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemRecents = response.data._AllPhotosAndUploads;
                        CountLoad = 0;
                        columnergrid();
                    }
                    else {
                        $scope.SavedItemRecents = $scope.SavedItemRecents.concat(response.data._AllPhotosAndUploads);
                    }
                }
            }
            else if (AlbumMode == "3") {
                $scope.useralbumPageNo = PageID;
                if (PageID == "1") {
                    $scope.AllPhotosAndUploads = response.data._AllPhotosAndUploads;
                }
                else {
                    $scope.AllPhotosAndUploads = $scope.AllPhotosAndUploads.concat(response.data._AllPhotosAndUploads);
                }
                columnergrid();
            }
            else if (AlbumMode == "4") {
                if (AlbumTypeID == "1") {
                    $scope.GetAllAlbumsSingle = response.data;
                    if (response.data._AlbumDetails.length > 0) {

                        setTimeout(function () {
                            $(".AlbumTabs").tabs();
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
                        CountLoad = 0;
                        setTimeout(function () {
                            if (SaveType == "1" || IsAdmin == "1") {
                                $(".ShowHideAddDiv").removeClass("hide");
                            }
                        }, 1000)
                    }
                    else {
                        $scope.GetAllCollectionSingle._AllPhotosAndUploads = $scope.GetAllCollectionSingle._AllPhotosAndUploads.concat(response.data._AllPhotosAndUploads);
                    }
                }
            }
            if ($("#single_page_asuser-photos").hasClass("active")) {
                $("#single_page_asuser-photos").find(".tabs").tabs();
                var IsAdmin = $scope.IsAdmin;
                if (IsAdmin == "1") {
                    $(".PagecreateShowHide").removeClass("hide");
                }
                $(".TitlePhoto").html("");
                $(".TitlePhoto").html("Photos");
            }

        })
    }

    $scope.SelectAlbum = function () {
        var AlbumID = this.x.AlbumID;
        var AlbumName = this.x.AlbumName;
        $(".DeleteAlbum").attr("AlbumID", AlbumID);
        $(".DeleteAlbum").attr("AlbumName", AlbumName);
        var FeedID = this.x.FeedID;
        var VisibilityID = this.x.VisibilityID;
        var AlbumDescription = this.x.AlbumDescription;
        var Contributors = this.x.Contributors;
        var ExceptFriendList = this.x.ExceptFriendList;
        var SpecificFriendList = this.x.SpecificFriendList;
        var MemberContactID = "";
        $("#AlbumName").val(AlbumName);
        $("#AlbumDescription").val(AlbumDescription);
        $(".SelectContributorsGroupType").removeClass("fwcheck");
        $(".SelectContributorsGroupType[grouptypeid='" + VisibilityID + "']").addClass("fwcheck");
        if (VisibilityID == "3" || VisibilityID == "10" || VisibilityID == "11") {
            $("#AddContributors").prop("checked", true);
            $(".contributorPrivacygroup").addClass("hide");
            $(".contributorPrivacy").removeClass("hide");
            MemberContactID = Contributors.split(",");
            $.each(MemberContactID, function (i) {
                $(".ContributorsFriends[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
            });
        }
        else if (VisibilityID == "5") {
            $("#AddContributors").prop("checked", false);
            $(".contributorPrivacygroup").removeClass("hide");
            $(".contributorPrivacy").addClass("hide");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='5']").prop("checked", true);
            MemberContactID = ExceptFriendList.split(",");
            $.each(MemberContactID, function (i) {
                $(".FriendsExcept[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
            });
        }
        else if (VisibilityID == "6") {
            $("#AddContributors").prop("checked", false);
            $(".contributorPrivacygroup").removeClass("hide");
            $(".contributorPrivacy").addClass("hide");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='6']").prop("checked", true);
            MemberContactID = SpecificFriendList.split(",");
            $.each(MemberContactID, function (i) {
                $(".SpecificFriends[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
            });
        }
        else if (VisibilityID == "8") {
            $("#AddContributors").prop("checked", false);
            $(".contributorPrivacygroup").removeClass("hide");
            $(".contributorPrivacy").addClass("hide");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='6']").prop("checked", true);
            MemberContactID = SpecificFriendList.split(",");
            $.each(MemberContactID, function (i) {
                $(".SpecificFriends[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
            });
        }
        else {
            $("#AddContributors").prop("checked", false);
            $(".contributorPrivacygroup").removeClass("hide");
            $(".contributorPrivacy").addClass("hide");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='" + VisibilityID + "']").prop("checked", true);
        }
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        GetAllAlbums(AlbumID, "0", "4", AlbumName, FeedChannelID, "1", "1", "20");
        GetAllFeedsDetailsForJson(FeedID, FeedChannelID, "0", "0", "0", "0");
        if (AlbumID == "0") {
            $(".FeedBack_OfAlbum").addClass("hide-im");
        }
        else {
            $(".FeedBack_OfAlbum").removeClass("hide-im");
        }
    }
    $(document).on("change", "#AddContributors", function () {
        if ($(this).prop("checked") == true) {
            $(".contributorPrivacygroup").addClass("hide");
            $(".contributorPrivacy").removeClass("hide");
        }
        else {

            $(".contributorPrivacy").addClass("hide");
            $(".contributorPrivacygroup").removeClass("hide");

        }
    });
    $(document).on("click", ".getAllFriends", function (e) {
        $rootScope.SearchFriendsPartial("", "0", "1", "1", "50");
        $("#CreateAlbum").attr("Mode", "Add");
        e.stopImmediatePropagation();
    });
    //$(document).on("click", "#CreateAlbum", function (e) {
    //    var AlbumID = "0";
    //    var Mode = $(this).attr("Mode");
    //    if (Mode == "Edit") {
    //        AlbumID = $(this).attr("AlbumID");
    //    }
    //    var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
    //    var AlbumName = $("#AlbumName").val();
    //    var AlbumDescription = $("#AlbumDescription").val();
    //    var AlbumObjectTypeID = "5";
    //    var FeedVisibilityID = $(".ShareGroupPrivacyType:checked").val();
    //    var AddContributorsbtn = $("#AddContributors").prop("checked");
    //    var ContributorsFriendsContactIDList = "";
    //    var FriendFeedChannelID = "";
    //    var VisibilityExceptFriendList = "";
    //    var VisibilitySpecificFriendList = "";
    //    var CustomFriendListID = "";
    //    if (AddContributorsbtn == true) {
    //        FeedVisibilityID = $(".SelectContributorsGroupType.fwcheck").attr("grouptypeid");
    //    }
    //    $(".ContributorsFriends:checked").each(function () {

    //        if (FriendFeedChannelID == "") {
    //            FriendFeedChannelID = $(this).attr("FriendFeedChannelID");
    //        }
    //        else {
    //            FriendFeedChannelID = FriendFeedChannelID + "," + $(this).attr("FriendFeedChannelID");
    //        }
    //    });
    //    if (FeedVisibilityID == "6") {
    //        $(".SpecificFriends:checked").each(function () {
    //            if (VisibilitySpecificFriendList == "") {
    //                VisibilitySpecificFriendList = $(this).attr("contactid");
    //            }
    //            else {
    //                VisibilitySpecificFriendList = VisibilitySpecificFriendList + "," + $(this).attr("contactid");
    //            }
    //        });
    //    }
    //    else if (FeedVisibilityID == "5") {
    //        $(".FriendsExcept:checked").each(function () {
    //            if (VisibilityExceptFriendList == "") {
    //                VisibilityExceptFriendList = $(this).attr("contactid");
    //            }
    //            else {
    //                VisibilityExceptFriendList = VisibilityExceptFriendList + "," + $(this).attr("contactid");
    //            }
    //        });
    //    }
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_New_Album",
    //        data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: AlbumDescription, AlbumObjectTypeID: "5", AlbumVisibilityID: FeedVisibilityID, CustomFriendListID: CustomFriendListID, VisibilityExceptFriendList: VisibilityExceptFriendList, VisibilitySpecificFriendList: VisibilitySpecificFriendList, AlbumTypeID: "1" },
    //        async: false,
    //        success: function (response) {
    //            $scope.AlbumName = AlbumName;
    //            if (FriendFeedChannelID != "") {
    //                AddContributors(FeedChannelID, FriendFeedChannelID, FeedVisibilityID, response);
    //            }
    //            //GetAllAlbums("0", "0", "1", "", "0", "1");
    //            GetAllAlbums("0", "", "1", "", FeedChannelID, "1", "1", "5", "", "", "", "0");


                
    //            $(".GroupPrivacyType").attr("checked", false);
    //            $(".GroupPrivacyType").prop("checked", false);
    //            $(".GroupPrivacyType[value='4']").attr("checked", true);
    //            $("#postfeed_album_create_design").modal("close");
    //            $("#postfeed_album_create").modal("close");
    //        }
    //    });
    //    e.stopImmediatePropagation();
    //});


    //$(document).on("click", ".DeleteAlbum", function (e) {
    //    var AlbumID = $(this).attr("AlbumID");
    //    var AlbumName = $(this).attr("AlbumName");
    //    var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
    //    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_delete_Feed_Album",
    //        data: { LoginFeedChannelID: LoginFeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumTypeID: "1", FeedChannelID: FeedChannelID },
    //        async: false,
    //        success: function (response) {
    //            $("#upload_albums_tab_viewscreen").modal("close");
    //            GetAllAlbums("0", "", "1", "", "0", "1", "1", "5", "", "", "", "0");
    //        }
    //    });
    //    e.stopImmediatePropagation();
    //});

    $(document).on("click", ".HomeAboutSeeAll", function (e) {
        $(".tabs").tabs("select", "single_page_asuser-about");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".HomeUpcomingEventsSeeAll", function (e) {
        $(".tabs").tabs("select", "single_page_asuser-events");
        GetPartial("_UpcomingEvents");
        GetPartial("_PastEvents");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".HomeVedioSeeAll", function (e) {
        $(".tabs").tabs("select", "single_page_asuser-videos");

        e.stopImmediatePropagation();
    });
    $(document).on("click", ".HomePhotoSeeAll", function (e) {
        $(".tabs").tabs("select", "single_page_asuser-photos");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".HomeReviewSeeAll", function (e) {
        $(".tabs").tabs("select", "single_page_asuser-reviews");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".selectAlbum", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var AlbumName = $(this).attr("AlbumName");
        $(".DeleteAlbum").attr("AlbumID", AlbumID);
        $(".DeleteAlbum").attr("AlbumName", AlbumName);
        var FeedID = $(this).attr("FeedID");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        GetAllAlbums(AlbumID, "0", "4", AlbumName, FeedChannelID, "1", "1", "20");
        GetAllFeedsDetailsForJson(FeedID, FeedChannelID, "0", "0", "0", "0");
        if (AlbumID == "0") {
            $(".FeedBack_OfAlbum").addClass("hide-im");
        }
        else {
            $(".FeedBack_OfAlbum").removeClass("hide-im");
        }
        e.stopImmediatePropagation();
    });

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
    $(document).on("click", ".gotoPageBtnAction", function () {
        var SavedFeed = $(this).attr("SavedFeed");
        var ToolbarButtonID = $(this).attr("ToolbarButtonID");
        var Buttonname = $(this).attr("Buttonname");
        var ButtonActionData = $(this).attr("ButtonActionData");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (ToolbarButtonID == "1") {
            $("#PageBtnBookNow").modal("open");
            GetService("GET", FeedChannelID);
        }
        else if (ToolbarButtonID == "2") {
            $("#PageBtnShopNow").modal("open");
            BindPostedJobs("0", "0", FeedChannelID, "0", "3");
        }
        else if (ToolbarButtonID == "12") {
            //Save
            if (SavedFeed == "0") {
                $("#post_saved_to").modal("open");
                var UserFeedChannelID = $("#user_FeedChannelID").val();
                GetAllAlbums("0", "0", "1", "", UserFeedChannelID, "2", "1", "20", "SinglePage");
            }
            else if (SavedFeed == "1") {
                var FeedID = $("#FeedIDPage").attr("FeedID");
                if (FeedID == "") {
                    FeedID = "0";
                }
                var UserFeedChannelID = $("#user_FeedChannelID").val();
                $.ajax({
                    type: "GET",
                    url: "/workplace/crm_insert_Album_Objects",
                    data: { FeedChannelID: UserFeedChannelID, AlbumID: "0", FeedID: FeedID, ObjectID: "0", ActionType: "Delete", AlbumTypeiD: "2" },
                    success: function (response) { }
                });
            }
            GetSinglePageDetails(FeedChannelID, LoginFeedChannelID);
        }
    });
    $(document).on("click", ".SavePost", function (e) {
        var posttype = $(this).attr("posttype");
        if (posttype == "SavePost") {
            $("#post_saved_to").modal("open");
            GetAllAlbums("0", "0", "1", "", "0", "2", "1", "20");
        }
        e.stopImmediatePropagation();
    });
    function GetAllFeedsDetailsForJson(FeedID, FeedChannelID, ParticipantTypeID, ObjectTypeID, ExcludeContactID, DateUpto) {
        if (ObjectTypeID == undefined) {
            ObjectTypeID = "0";
        }
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() +
            "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=" + FeedChannelID + "&ContactID=&FeedBy=&PageNo=1&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=" + ParticipantTypeID +
            "&ObjectTypeID=" + ObjectTypeID + "&Isposted=1&ExcludeContactID=" + ExcludeContactID + "&DateUpto=" + DateUpto + "&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
            $scope.AllFeeds = response.data;
            setTimeout(function () { dom_pxvalue(); }, 500);
        });
    }
    $(document).on("click", ".GetSingleAlbumPhotos", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var AlbumName = $(this).attr("AlbumName");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        GetAllAlbums(AlbumID, "", "4", AlbumName, FeedChannelID, "1", "1", "20");
        e.stopImmediatePropagation();
    });

    function GetAllActivities(FeedChannelID, ActivityTypeID, PageNo, PageSize, IsResponded, IsActivityByLoginID, IsCohost, PastActivitiesOnly, UpcomingActivitiesOnly) {
        $("body").addClass("bottomloader");
        if (IsResponded == null) {
            IsResponded = 0
        }
        if (IsActivityByLoginID == null) {
            IsActivityByLoginID = 0
        }
        if (IsCohost == null) {
            IsCohost = 0
        }
        if (PastActivitiesOnly == undefined || PastActivitiesOnly == null) {
            PastActivitiesOnly = "0";
        }
        if (UpcomingActivitiesOnly == undefined || UpcomingActivitiesOnly == null) {
            UpcomingActivitiesOnly = "0";
        }
        $http.get("/workplace/GetAllActivities?FeedChannelID=" + FeedChannelID + "&FeedID=0&ActivityTypeID=" + ActivityTypeID + "&Password=&PageNo=" + PageNo + "&PageSize=" + PageSize + "&IsResponded=" + IsResponded + "&IsActivityByLoginID=" + IsActivityByLoginID + "&IsCohost=" + IsCohost + "&PastActivitiesOnly=" + PastActivitiesOnly + "&UpcomingActivitiesOnly=" + UpcomingActivitiesOnly).then(function mySuccess(response) {
            if (PastActivitiesOnly == "1") {
                $scope.GetAllActivitiesPast = response.data;
                
            }
            else if (UpcomingActivitiesOnly == "1") {
                $scope.GetAllActivitiesUpcoming = response.data;

                
                
            }
            else {
                $scope.GetAllActivities = response.data;
                
            }

            setTimeout(function () {
                $("body").removeClass("bottomloader");
            }, 2000)

        })
    }
    function EventMap(lat, long) {
        var mapOptions = {
            zoom: 14,
            center: new google.maps.LatLng(lat, long),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };
        setTimeout(function () {
            map = new google.maps.Map(document.getElementById('eventmap'),
                mapOptions);

            $('<div/>').addClass('centerMarker').appendTo(map.getDiv())
                //do something onclick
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

            var pyrmont = new google.maps.LatLng($("#Latitude").val(), $("#Longitude").val());

            google.maps.event.trigger(map, "resize");
            var placestype = ""
            var request = {
                location: pyrmont,
                radius: '1500',
                //type: ['accounting|airport|amusement_park|aquarium|art_gallery|atm|bakery|bank|bar|beauty_salon|bicycle_store|book_store|bowling_alley|bus_station|cafe|campground|car_dealer|car_rental|car_repair|car_wash|casino|cemetery|church|city_hall|clothing_store|convenience_store|courthouse|dentist|department_store|doctor|electrician|electronics_store|embassy|establishment|finance|fire_station|florist|food|funeral_home|furniture_store|gas_station|general_contractor|grocery_or_supermarket|gym|hair_care|hardware_store|health|hindu_temple|home_goods_store|hospital|insurance_agency|jewelry_store|laundry|lawyer|library|liquor_store|local_government_office|locksmith|lodging|meal_delivery|meal_takeaway|mosque|movie_rental|movie_theater|moving_company|museum|night_club|painter|park|parking|pet_store|pharmacy|physiotherapist|place_of_worship|plumber|police|post_office|real_estate_agency|restaurant|roofing_contractor|rv_park|school|shoe_store|shopping_mall|spa|stadium|storage|store|subway_station|synagogue|taxi_stand|train_station|travel_agency|university|veterinary_care|zoo']
            };
        }, 3000)
    }
    $(document).on("click", ".singlejobbuttonName", function () {
        var feedchanneltitle = $("#singlejobtitle2").text();
        var singlejobtitle1 = $("#singlejobtitle1").text();
        var singlejobtitle2 = $("#singlejobtitle2").text();
        var jobsingleSallaryFrom = $("#jobsingleSallaryFrom").text();
        var singlejobsallaryTime = $("#singlejobsallaryTime").text();
        var jobsingleplaceName = $("#jobsingleplaceName").text();
        var SinglePageListedByLogo = $("#SinglePageListedByLogo").attr("src");
        var SallryType = $(".singlejobbuttonName").attr("sallarytype");
        var ListingID = $(this).attr("listingid");
        var ListingCategoryID = $(this).attr("ListingCategoryID");
        $("#SendJobButton").attr("ListingID", ListingID);
        $("#SendJobButton").attr("ListingCategoryID", ListingCategoryID);

        $("#applyjobFeedChannelTitleLogo").attr("src", SinglePageListedByLogo);
        $("#applyjobPageName").text(singlejobtitle2);
        $("#applyjobTitle").text(singlejobtitle1);
        $("#applyjobContractType").text(singlejobsallaryTime);
        $("#applyjobsallryfrom").text(jobsingleSallaryFrom);
        $("#sallrytypeSingleJobPage").text(SallryType);
    });
    $(document).on("click", "#jobapplysecondbutton", function () {
        var feedchanneltitle = $("#singlejobtitle2").text();
        var singlejobtitle1 = $("#singlejobtitle1").text();
        var singlejobtitle2 = $("#singlejobtitle2").text();
        var jobsingleSallaryFrom = $("#jobsingleSallaryFrom").text();
        var singlejobsallaryTime = $("#singlejobsallaryTime").text();
        var jobsingleplaceName = $("#jobsingleplaceName").text();
        var SinglePageListedByLogo = $("#SinglePageListedByLogo").attr("src");
        var SallryType = $(".singlejobbuttonName").attr("sallarytype");
        var ListingID = $(this).attr("listingid");
        var ListingCategoryID = $(this).attr("ListingCategoryID");
        $("#SendJobButton").attr("ListingID", ListingID);
        $("#SendJobButton").attr("ListingCategoryID", ListingCategoryID);

        $("#applyjobFeedChannelTitleLogo").attr("src", SinglePageListedByLogo);
        $("#applyjobPageName").text(singlejobtitle2);
        $("#applyjobTitle").text(singlejobtitle1);
        $("#applyjobContractType").text(singlejobsallaryTime);
        $("#applyjobsallryfrom").text(jobsingleSallaryFrom);
        $("#sallrytypeSingleJobPage").text(SallryType);
    });
    $(document).on("click", "#jobsinglepageapply", function (e) {
        $("#applyjobFeedChannelTitleLogo").attr("src", "");
        $("#applyjobPageName").text("");
        $("#applyjobTitle").text("");
        $("#applyjobContractType").text("");
        $("#applyjobsallryfrom").text("");
        $("#sallrytypeSingleJobPage").text("");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SeeAllUpcomingEvents", function (e) {
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        GetAllActivitiesMore(FeedChannelID, "0", "2", "0", "1");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SeeAllPastEvents", function (e) {
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        GetAllActivitiesMore(FeedChannelID, "0", "2", "1", "0");
        e.stopImmediatePropagation();
    });
    function GetAllActivitiesMore(FeedChannelID, ActivityTypeID, PageNo, PastActivitiesOnly, UpcomingActivitiesOnly) {

        $http.get("/workplace/GetAllActivities?FeedChannelID=" + FeedChannelID + "&FeedID=0&ActivityTypeID=" + ActivityTypeID + "&PageNo=" + PageNo + "&PastActivitiesOnly=" + PastActivitiesOnly + "&UpcomingActivitiesOnly=" + UpcomingActivitiesOnly).then(function mySuccess(response) {
            if (PastActivitiesOnly == "1") {
                $scope.GetAllActivitiesPast = $scope.GetAllActivitiesPast.concat(response.data);
            }
            else if (UpcomingActivitiesOnly == "1") {
                $scope.GetAllActivitiesUpcoming = $scope.GetAllActivitiesUpcoming.concat(response.data);
            }
            else {
                $scope.GetAllActivities = $scope.GetAllActivities.concat(response.data);
            }
        })
    }
    $("#SeeAllPastEvents,#SeeAllUpcomingEvents").scroll(function (e) {
        if ($("#SeeAllPastEvents").hasClass("open")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find("#EventPagePastHeight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $("#EventPagePastHeight").find(".PagesList").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
                GetAllActivitiesMore(FeedChannelID, "0", PageNo, "1", "0")
            } else {
            }
        }
        if ($("#SeeAllUpcomingEvents").hasClass("open")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find("#EventPageHeight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $("#EventPageHeight").find(".PagesList").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
                GetAllActivitiesMore(FeedChannelID, "0", PageNo, "0", "1")
            } else {
            }
        }
    });
    function BindPostedJobs(FeedChannelID, FeedID, ListingByFeedChannelID, ListingTopicID, ListingCategoryID) {

        var FeedChannelID = "0";
        var FeedID = "0";
        if (ListingCategoryID == null || ListingCategoryID == "" || ListingCategoryID == undefined) {
            ListingCategoryID = 0
        }
        if (ListingTopicID == null || ListingTopicID == "" || ListingTopicID == undefined) {
            ListingTopicID = 0;
        }
        var ListingContractTypeID = $(".selectforoffertype").val();

        if (ListingContractTypeID == null || ListingContractTypeID == "" || ListingContractTypeID == undefined) {
            ListingContractTypeID = 0;
        }
        var RadiusKm = "0";
        $.ajax({
            url: "/workplace/GetAllListingsPages",
            data: { ListingByFeedChannelID: ListingByFeedChannelID, FeedID: FeedID, ListingCategoryID: ListingCategoryID, ListingTopicID: ListingTopicID, ListingContractTypeID: ListingContractTypeID, RadiusKm: RadiusKm },
            success: function (Response) {
                var resp = Response.trim();
                if (resp == "") {
                    $(".GetAllListingsPages").html("");
                    if (ListingCategoryID == "1") {
                        $(".GetAllListingsPages[Mode='Jobs']").html("");
                        $(".JobsShowhide").removeClass("hide");
                    }
                    else if (ListingCategoryID == "2") {
                        $(".GetAllListingsPages[Mode='Offers']").html("");
                        $(".OffersShowhide").removeClass("hide");
                    }
                    else if (ListingCategoryID == "3") {
                        $(".GetAllListingsPages[Mode='Shop']").html("");
                        $(".ShopShowhide").removeClass("hide");
                    }
                }
                else {
                    $(".GetAllListingsPages").html("");
                    $(".GetAllListingsPages").append(Response);
                    if (ListingCategoryID == "1") {
                        $(".bindpostedjobsinglepage").attr("BackType", "jobs");
                        $(".JobsShowhide").addClass("hide");
                    }
                    else if (ListingCategoryID == "2") {
                        $(".bindpostedjobsinglepage").attr("BackType", "offers");
                        $(".OffersShowhide").addClass("hide");
                    }
                    else if (ListingCategoryID == "3") {
                        $(".bindpostedjobsinglepage").attr("BackType", "shop");
                        $(".ShopShowhide").addClass("hide");
                    }
                }
            }
        });
    }
    function GetAllDocumentsOfGroup() {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        $http.get("/workplace/GetAllDocumentsOfGroup?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.GetAllDocumentsOfGroup = response.data;
            columnergrid();
        });
    }
    function crm_get_feed_feedchannel_toolbarbutton_agent(ToolbarButtonID) {
        var FeedChannelID = urlParam("FeedChannelID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_get_feed_feedchannel_toolbarbutton_agent",
            data: { FeedChannelID: FeedChannelID, ToolbarButtonID: ToolbarButtonID },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    var mobile_country_code = response[0].mobile_country_code;
                    var mobile = response[0].mobile;
                    var FeedChannelID = response[0].AgentFeedChannelID;
                    var FNumber = mobile_country_code + mobile;
                    if (ToolbarButtonID == "3") {
                        var CallNum = "tel:" + FNumber;
                        $(".CallPageAgent").attr("href", CallNum);
                        $(".PageMobileNumber").html(FNumber);
                    }
                    if (ToolbarButtonID == "5") {
                        $(".MessagePageAgent").attr("FeedChannelID", FeedChannelID);
                    }
                }
                
            }
        });
    }
    $(document).on("click", "#ForwardFeedtoMessage", function (e) {
        var FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
        var User_FeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = "";
        if ($(".Forwardtofriends.select_img_link").length > 0) {
            $(".Forwardtofriends.select_img_link").each(function () {
                FeedChannelID = $(this).attr("FeedChannelID");
                var pubnubchannel = "";
                if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                    pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
                }
                else {
                    pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
                }
                if (FeedID != undefined && FeedID != null && FeedID != "") {
                    Insert_Crm_Feed_Share(FeedID, FeedChannelID, "", "4", "");
                    SendMessage(pubnubchannel, "Forward", FeedID);
                }
            });
        }
        e.stopImmediatePropagation();
        M.toast({ html: "Message Sent." }, 1000);
    });
    //$(document).on("click", ".RemoveItemFromCollection", function (e) {
    //    var FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
    //    var PrevAlbumID = $("#saveditem_recnet_more_option").attr("AlbumID");
    //    var ContributorFeedChannelID = $("#user_FeedChannelID").val();
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    var AlbumTypeID = "6";
    //    if (FeedChannelPageTypeID == "14") {
    //        AlbumTypeID = "6";
    //    }
    //    else {
    //        AlbumTypeID = "4";
    //    }
    //    InsertFeedInCollection(FeedChannelID, PrevAlbumID, FeedID, "Delete", "", "0", ContributorFeedChannelID, AlbumTypeID);
    //    M.toast({ html: "Posts are deleted." }, 1000);
    //    e.stopImmediatePropagation();
    //})
    //function InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, ActionType, PageName, OldAlbumID, ContributorFeedChannelID, AlbumTypeID) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_Album_Objects",
    //        data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, FeedID: FeedID, ObjectID: "0", ActionType: ActionType, AlbumTypeiD: AlbumTypeID, OldAlbumID: OldAlbumID, ContributorFeedChannelID: ContributorFeedChannelID },
    //        success: function (response) {
                
    //            if (ActionType == "Delete") {
    //                if (AlbumID == "0") {
    //                    GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID, "1", "20");
    //                    GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "20");
    //                }
    //                else {
    //                    GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, "1", "20");
    //                }
    //            }
    //        }
    //    });
    //}
    //$(document).on("click", ".GetAllFeedsOverObjecttype", function (e) {
    //    var FeedObjectTypeID = $("#saveditem_recnet_more_option").attr("FeedObjectTypeID");
    //    GetAllFeedsOverObjecttype("0", "1", "0", FeedObjectTypeID);
    //    e.stopImmediatePropagation();
    //})
    //$(document).on("click", "#SearchFeedGrapevine", function (e) {
    //    var FeedObjectTypeID = $("#saveditem_recnet_more_option").attr("FeedObjectTypeID");
    //    GetAllFeedsOverObjecttype("0", "1", "0", FeedObjectTypeID)
    //    e.stopImmediatePropagation();
    //});


    //function GetAllFeedsOverObjecttype(FeedChannelID, PageNo, SearchID, ObjectTypeID) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/GetAllFeeds",
    //        data: { FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: PageNo, SearchID: SearchID, FeedID: "0", ActivityID: "0", ObjectTypeID: ObjectTypeID, ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
    //        async: false,
    //        success: function (response) {
    //            $("#searchedAllFeedsOverObjectTypeID").html(response);
    //        }
    //    });
    //}
    function SendMessage(pubnubchannel, url, FeedID) {
        var value = "";
        if (url.trim() != "") {
            value = url;
        }
        else {
            value = input.value;
        }
        pubnub.signal({
            channel: globalChannel,
            message: "#600." + FeedID + "~" + value + "." + pubnubchannel.replace(".", "!")
        });
        pubnub.subscribe({ channels: [pubnubchannel], withpresence: true });
        pubnub.publish({
            message: FeedID + "~" + value,
            channel: pubnubchannel,
            storeinhistory: true,
            ttl: 24
        });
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
            }
        });
    }
    $(document).on("click", ".bindpostedjobsinglepage", function () {
        WorkDetailForJobApply();
        crm_Get_feed_Profile_PageDataforJobBind();
        EducationDetailForJobApply();
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedID = $(this).attr("feedid");
        var ListingByFeedChannelID = $(this).attr("ListingByFeedChannelID");
        var ListingTopicID = $(this).attr("ListingTopicID");
        var feedchanneltitle = $(this).attr("feedchanneltitle");
        var place = $(this).attr("place");
        var latitude = $(this).attr("latitude");
        var longitude = $(this).attr("longitude");
        var ListingContractType = $(this).attr("ListingContractType");
        var ListingDescription = $(this).attr("ListingDescription");
        var sallaryfrom = $(this).attr("sallaryfrom");
        var sallartto = $(this).attr("sallartto");
        var SallaryType = $(this).attr("SallaryType");
        var FeedChannelTitle = $(this).attr("feedchanneltitle");
        var FeedChannellogo = $(this).attr("feedchannellogo");
        var DurationforSinglePage = $(this).attr("DurationforSinglePage");
        var ButtonColor = $(this).attr("ButtonColor");
        var FullWide = $(this).attr("FullWide");
        var PageCategory = $(this).attr("PageCategory");
        var ButtonIcon = $(this).attr("ButtonIcon");
        var ButtonName = $(this).attr("ButtonName");
        var Members = $(this).attr("Members");
        var ListingTitle = $(this).attr("ListingTitle");
        var FeedChannelParticiapntTypeID = $(this).attr("FeedChannelParticiapntTypeID");
        var path = "https://s3.ap-south-1.amazonaws.com/grapevine.work";
        var addpath = path + FeedChannellogo;
        var sallaryType = $(this).attr("SallaryType");
        var ListingID = $(this).attr("ListingID");
        var listingcommercial = $(this).attr("listingcommercial");
        $("#applyjobTitleForResponse").html(ListingTitle)
        $("#applyjobContractTypeForResponse").html(ListingContractType);
        $("#SalaryDetailsforResponse").html(listingcommercial);
        $("#applyjobPageNameForResponse").html(FeedChannelTitle);


        $.ajax({
            type: "GET",
            url: "/workplace/GetSingleJobPartialPage",
            data: { FeedChannelID: FeedChannelID, FeedID: FeedID },
            async: false,
            success: function (response) {
                $("#jobs_single_page").html(" ");
                $("#jobs_single_page").append(response);


            }
        });
        if (ListingTopicID == "") {
            ListingTopicID = 0;
        }
        var ListingCategoryID = $(this).parent().parent().attr("ListingCategoryID");

        $("#jobs_single_page").modal("open");
        $("#singlePagejobmap").text(place);
        $("#jobapplysecondbutton").attr("ListingID", ListingID);
        $("#jobapplysecondbutton").attr("ListingCategoryID", ListingCategoryID);
        $(".singlejobbuttonName").attr("ListingID", ListingID);
        $(".singlejobbuttonName").attr("ListingCategoryID", ListingCategoryID);
        $("#jobapplysecondbutton").attr("ListingID", ListingID);

        $("#jobapplysecondbutton").text(ButtonName);
        $("#singlejobtitle1").text(feedchanneltitle);
        $(".SinglejobCommint").attr("FeedID", FeedID);
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { FeedChannelID: "0", ContactID: "", FeedBy: "", PageNo: "1", SearchID: "0", FeedID: FeedID, ActivityID: "0", ListingID: "0", Isposted: "0", ExcludeContactID: "0", DateUpto: "0" },
            async: false,
            success: function (response) {
                $("#LikeCommintShare").append(" ");
                $("#LikeCommintShare").append(response);
            }
        });
        GetCuruselclass();
    });
    function WorkDetailForJobApply() {
        $http.get("/workplace/WorkDetailForJobApply").then(function mySuccess(response) {
            $scope.WorkDetailForJobApply_data = response.data;
        });
    }
    function crm_Get_feed_Profile_PageDataforJobBind() {
        $http.get("/workplace/crm_Get_feed_Profile_PageDataforJobBind").then(function mySuccess(response) {
            $scope.crm_Get_feed_Profile_PageDataforJobBind_data = response.data;
        });
    }
    function EducationDetailForJobApply() {
        $http.get("/workplace/EducationDetailForJobApply").then(function mySuccess(response) {
            $scope.EducationDetailForJobApply_data = response.data;
        });
    }
    $(document).on("click", ".gobackjobsinglepage", function (e) {
        $("#singlejobtitle1").text("");
        $("#singlejobtitle2").text("");
        $("#jobsingleSallaryFrom").text("");
        $("#jobsingleSallaryTo").text("");
        $("#singlejobsallaryTime").text("");
        $("#jobDescription").text("");
        $("#jonsinglecontracttype").text("");
        $("#SinglePageListedByLogo").attr("src", "");
        $("#ListedByNAme").text("");
        $("#ListedByNAme").text("");
        $("#singlejobsallaryTime").text("");
        $("#singlejobmembers").text("");
        $("singlepagejobduration").text("");
        $("#singlepagejobduration").text("");
        $("#singlejobbuttonName").text("");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var BackType = $(".bindpostedjobsinglepage").attr("BackType");
        if (BackType == "jobs") {
            BindPostedJobs("0", "0", FeedChannelID, "0", "1");
        }
        else if (BackType == "offers") {
            BindPostedJobs("0", "0", FeedChannelID, "0", "2");
        }
        else if (BackType == "shop") {
            BindPostedJobs("0", "0", FeedChannelID, "0", "3");
        }
        else {
            BindPostedJobs("0", "0", FeedChannelID, "0", "1");
        }
        e.stopImmediatePropagation();
    });
    //$(document).on("click", ".SelectEvent", function () {
    //    var FeedID = $(this).attr("FeedID");
    //    var ActivityID = $(this).attr("ActivityID");
    //    var ActivityTypeID = $(this).attr("ActivityTypeID");
    //    $(".pageloader").addClass("showloader");
    //    var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
    //    GetAllActivitiesOnActivityID(FeedID, FeedChannelID, ActivityTypeID, ActivityID);
    //    Get_Feed_FileObjectPathJson("0", "0", ActivityID);
    //});
    function Get_Feed_FileObjectPathJson(FeedID, ObjectID, ActivityID) {
        $http.get("/workplace/Get_Feed_FileObjectPathJson?FeedID=" + FeedID + "&ObjectID=" + ObjectID + "&ActivityID=" + ActivityID).then(function mySuccess(response) {
            $scope.GetAllActivitiesObject = response.data;
        });
    }
    function GetAllActivitiesOnActivityID(FeedID, feedchannelid, ActivityTypeID, ActivityID) {
        $http.get("/workplace/GetAllActivities?FeedChannelID=" + feedchannelid + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID).then(function mySuccess(response) {
            $scope.GetAllActivitiesOnActivityID = response.data;
            if (response.data.length > 0) {
                $.each(response.data, function (i) {
                    EventMap(response.data[i]._crm_FeedLocation.Latitude, response.data[i]._crm_FeedLocation.Longitude);
                })
                $("#event_create_tab_event_singlepage").modal("open");
            }
            setTimeout(function () {
                $.ajax({
                    type: "GET",
                    url: "/workplace/GetAllFeeds",
                    data: { FeedChannelID: feedchannelid, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ActivityID: ActivityID, ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
                    async: false,
                    success: function (response) {
                        $("#EventFeeds").html(response);
                        $(".pageloader").removeClass("showloader");
                    }
                });
            }, 2000)
        })
    }

    $(document).on("click", ".SetFeedIDOfFiles", function () {
        var FeedID = $(this).attr("FeedID");
        var FileName = $(this).attr("FileName");
        var FeedObjectFilePath = $(this).attr("FeedObjectFilePath");
        $(".SendLinkToUser").attr("FeedObjectFilePath", FeedObjectFilePath);
        $(".FileDownload").attr("href", "intent://downloadfile&" + FeedObjectFilePath + "#Intent;scheme=http;");
        $(".FileDownload").attr("target", "noaction");
        $(".SendLinkToUser").attr("FileName", FileName);
        $(".DeleteGroupFile").attr("FeedID", FeedID);
    });

    $(document).on("click", ".SendLinkToUser", function () {
        var FileName = $(this).attr("FileName");
        var FeedObjectFilePath = $(this).attr("FeedObjectFilePath");
        $("#ForwardMessage").attr("SendLink", "SendLink");
        $("#ForwardMessage").attr("FeedObjectFilePath", FeedObjectFilePath);
        $("#ForwardMessage").attr("FileName", FileName);
        GetMyFriends("0");
    })
    $(document).on("click", ".SetCopyLink", function (e) {
        var FeedChannelID = $scope.SinglePageData.feedchannelid;
        var Url = "https://www.grapevine.work/workplace/SinglePageUser?FeedChannelID=" + FeedChannelID + "&UrlType=SinglePageUser";
        var Short_Url = Get_feed_Short_url("Insert", Url, "");
        $(".CopyPageLink").attr("PageLink", Short_Url);
    });
    $(document).on("click", ".ShareUrl", function (e) {
        var GrpvShareobj = "";
        var Url = $(this).attr("Url");
        GrpvShareobj = { title: 'Page', text: "", url: Url }
        GrpvShare(GrpvShareobj);
    });
    $(document).on("click", ".DeleteGroupFile", function () {
        var FeedID = $(this).attr("FeedID");
        $.ajax({
            type: "GET",
            url: "/workplace/DeletePost",
            data: { FeedID: FeedID, DeleteMode: "1" },
            async: false,
            success: function (response) {
                M.toast({ html: "File has been deleted." }, 1000);
                GetAllDocumentsOfGroup();
                $("#filemoreoption").modal("close");
            }
        })
    });
    $(document).on("click", ".GetFriendsForInvite", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".SendPageInvitation").attr("FeedChannelID", FeedChannelID);
        if (FeedChannelID == undefined) {
            FeedChannelID = "0";
        }
        GetMyFriends(FeedChannelID);
        GetAllCoworkers(FeedChannelID);
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SelectAllMembers", function (e) {
        var btnMember = $(this).attr("btnMember");
        var MemberForPage_Length = $(this).parent().siblings().find(".MemberForPage[btnMember='" + btnMember + "']").length;
        var MemberForPage_checkedLength = $(this).parent().siblings().find(".MemberForPage[btnMember='" + btnMember + "']:checked").length;

        if (MemberForPage_checkedLength == MemberForPage_Length) {
            $(this).parent().siblings().find(".MemberForPage[btnMember='" + btnMember + "']").prop("checked", false);
            $(this).html("Select All (" + MemberForPage_Length + ")");
        }
        else {
            $(this).parent().siblings().find(".MemberForPage[btnMember='" + btnMember + "']").prop("checked", true);
            $(this).html("Unselect All (" + MemberForPage_Length + ")");
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SendPageInvitation", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
            if ($(".MemberForPage:checked").length > 0) {
                $(".MemberForPage:checked").each(function () {
                    var ContactID = $(this).attr("contactid");
                    var UserFeedChannelID = $(this).attr("ChannelID");
                    var Button = $(this);
                    $.ajax({
                        type: "GET",
                        url: "/workplace/InsertInvitations",
                        data: { ToApplicantID: ContactID, FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID },
                        async: false,
                        success: function (response) {
                        }
                    });
                });
                GetMyFriends(FeedChannelID);
                M.toast({ html: "All Selected Members Are Invited." }, 1000);
            }
            else {
                M.toast({ html: "Select atleast one member to invite." }, 1000);
            }
        e.stopImmediatePropagation();
    });

    $(document).on("click", ".GoForReviewPage", function () {
        window.location.href = "/Home/Review";

    });
    $(document).on("click", ".getAllLikeFriends", function () {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        crm_get_feed_page_communityMembers("", FeedChannelID, "1", "20", "1", "1");
    });
    function GetMyFriends(FeedChannelID) {
        $http.get("/workplace/GetAllSuggestedFeedChannelFriends?LoginFeedChannelID=" + $("#user_FeedChannelID").val() + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.usersallfriendsPage = response.data;
            $scope.usersallfriends = response.data;

        });
        $http.get("/workplace/SearchAllFriendsPartial?SearchString=&Requested=1&FeedChannelID=" + FeedChannelID + "&PageID=1&PageSize=20").then(function mySuccess(response) {
            $scope.pendinginvitations = response.data;

        });
    }
    function GetAllCoworkers(FeedChannelID) {
        $http.get("/workplace/GetAllCoworkers?LoginFeedChannelID=" + $("#user_FeedChannelID").val() + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.GetAllCoworkers = response.data;
        })
    }
    function crm_get_feed_page_community(FeedChannelID) {
        $http.get("/workplace/crm_get_feed_page_community?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.PageCommunity = response.data;
        });
    }
    function crm_get_feed_page_communityMembers(SearchString, FeedChannelID, PageID, PageSize, SortOption, IsFriendOnly) {
        $http.get("/workplace/SearchAllFriendsPartial?SearchString=" + SearchString + "&Requested=0&FeedChannelID=" + FeedChannelID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SortOption=" + SortOption + "&IsFriendOnly=" + IsFriendOnly).then(function mySuccess(response) {
            if (SortOption == "0") {
                $scope.TopFans = response.data;
            }
            else if (SortOption == "1") {
                $scope.LikedFans = response.data;
            }
        });
    }
    $(document).on("change", "#IframePageBanner12", function () {
        resizePhotos(this).then((response) => {
            var FeedchannelId = $('.GotoPostPage').attr("feedchannelid");
            var fileUpload = $("#IframePageBanner12").get(0);
            var FeedObjectFilePath = $("#IframePageBanner12").next().attr("src");
            var files = fileUpload.files;
            if (window.FormData !== undefined) {
                var fileUpload = $("#IframePageBanner12").get(0);
                var files = fileUpload.files;
                // Create FormData object
                var fileData = new FormData();
                // Looping over all files and add it to FormData object
                for (var i = 0; i < files.length; i++) {
                    fileData.append(FeedchannelId + "_" + files[i].name, files[i]);
                }
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=Page/Banner',
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            crm_update_feed_coverPhoto_profilePic(FeedchannelId, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "")
                        });
                        var LoginFeedChannelID = $("#user_FeedChannelID").val();
                        GetSinglePageDetails(FeedchannelId, LoginFeedChannelID);
                    }
                });
            }
        });
    })

    

    $(document).on("click", ".SetFullStreetAddress", function () {
        var AddressID = $(this).attr("AddressID");
        var AddressName = $(this).attr("AddressName");
        var AddressStatus = $(this).attr("AddressStatus");
        var ContactAddressType = $(this).attr("ContactAddressType");
        var Place = $(this).attr("Place");
        var Address1 = $(this).attr("Address1");
        var Address2 = $(this).attr("Address2");
        var Locality = $(this).attr("Locality");
        var City = $(this).attr("City");
        var PinCode = $(this).attr("PinCode");
        var Latitude = $(this).attr("Latitude");
        var Longitude = $(this).attr("Longitude");
        var OpenDayStatus = $(this).attr("OpenDayStatus");
        var FullStreetAddress = Address1 + "," + Address2 + "," + Locality + "," + City + "-" + PinCode;
        $(".pageheadertitle").html("");
        $(".pageheadertitle").html(AddressName);
        if (ContactAddressType == "" || ContactAddressType == "undefined" || ContactAddressType == undefined) {
            $("#AboutAddressType").addClass("hide");
            $("#AboutAddressType").removeClass("d-block");
        }
        else {
            $("#AboutAddressType").addClass("d-block");
            $("#AboutAddressType").removeClass("hide");
            $("#AboutAddressTypeDetail").html("");
            $("#AboutAddressTypeDetail").html(ContactAddressType);
        }
        if (Address1 == "" || Address1 == "undefined" || Address1 == undefined) {
            $("#AboutAddress1").addClass("hide");
            $("#AboutAddress1").removeClass("d-block");
        }
        else {
            $("#AboutAddress1").addClass("d-block");
            $("#AboutAddress1").removeClass("hide");
            $("#AboutAddress1Detail").html("");
            $("#AboutAddress1Detail").html(Address1);
        }
        if (Address2 == "" || Address2 == "undefined" || Address2 == undefined) {
            $("#AboutAddress2").addClass("hide");
            $("#AboutAddress2").removeClass("d-block");
        }
        else {
            $("#AboutAddress2").addClass("d-block");
            $("#AboutAddress2").removeClass("hide");
            $("#AboutAddress2Detail").html("");
            $("#AboutAddress2Detail").html(Address2);
        }
        if (Locality == "" || Locality == "undefined" || Locality == undefined) {
            $("#AboutLocality").addClass("hide");
            $("#AboutLocality").removeClass("d-block");
        }
        else {
            $("#AboutLocality").addClass("d-block");
            $("#AboutLocality").removeClass("hide");
            $("#AboutLocalityDetail").html("");
            $("#AboutLocalityDetail").html(Locality);
        }
        if (City == "" || City == "undefined" || City == undefined) {
            $("#AboutCity").addClass("hide");
            $("#AboutCity").removeClass("d-block");
        }
        else {
            $("#AboutCity").addClass("d-block");
            $("#AboutCity").removeClass("hide");
            $("#AboutCityDetail").html("");
            $("#AboutCityDetail").html(City);
        }
        if (PinCode == "" || PinCode == "undefined" || PinCode == undefined) {
            $("#AboutPin").addClass("hide");
            $("#AboutPin").removeClass("d-block");
        }
        else {
            $("#AboutPin").addClass("d-block");
            $("#AboutPin").removeClass("hide");
            $("#AboutPinDetail").html("");
            $("#AboutPinDetail").html(PinCode);
        }
        if (Latitude == "" || Latitude == "undefined" || Latitude == undefined) {
            $("#AboutMap").addClass("hide");
            $("#AboutMap").removeClass("d-block");
        }
        else {
            $("#AboutMap").addClass("d-block");
            $("#AboutMap").removeClass("hide");
            $("#Latitude").val(Latitude);
            $("#Longitude").val(Longitude);
        }
        $(".ServiceAreaPage").html("");
        var ServiceArea = $scope.Page_Addresses._ServiceArea;
        if (ServiceArea.length < 1) {
            $(".ServiceAreaSection").addClass("hide");
        }
        else {
            $(".ServiceAreaSection").addClass("hide");
            $.each(ServiceArea, function (i) {
                if (AddressID == ServiceArea[i].AddressID) {
                    $(".ServiceAreaSection").removeClass("hide");
                    var name = ServiceArea[i].name;
                    var State_Name = ServiceArea[i].State_Name;
                    var district_name = ServiceArea[i].district_name;
                    var region_name = ServiceArea[i].region_name;
                    var locality_name = ServiceArea[i].locality_name;
                    if (name != "") {
                        $(".ServiceAreaPage").append("<span class='bged paddinglr10px bold_ex brds20px f15px'>" + ServiceArea[i].name + "</span>");
                    }
                    else if (State_Name != "") {
                        $(".ServiceAreaPage").append("<span class='bged paddinglr10px bold_ex brds20px f15px'>" + ServiceArea[i].State_Name + "</span>");
                    }
                    else if (district_name != "") {
                        $(".ServiceAreaPage").append("<span class='bged paddinglr10px bold_ex brds20px f15px'>" + ServiceArea[i].district_name + "</span>");
                    }
                    else if (region_name != "") {
                        $(".ServiceAreaPage").append("<span class='bged paddinglr10px bold_ex brds20px f15px'>" + ServiceArea[i].region_name + "</span>");
                    }
                    else if (locality_name != "") {
                        $(".ServiceAreaPage").append("<span class='bged paddinglr10px bold_ex brds20px f15px'>" + ServiceArea[i].locality_name + "</span>");
                    }
                    name = "";
                    State_Name = "";
                    district_name = "";
                    region_name = "";
                    locality_name = "";
                }
            });
        }

        $("#OpenDayTiming").html("");
        $("#OpenDayTiming").html(AddressStatus);
        $(".ContactNumberAbout").html("");
        $(".EmailAbout").html("");
        var ContactNumber = $scope.Page_Addresses._DigitalAddressTypeDescriptiontable;
        if (ContactNumber.length < 1) {
            $(".ContactSection").addClass("hide");
        }
        else {
            $(".ContactSection").addClass("hide");
            $.each(ContactNumber, function (i) {
                if (AddressID == ContactNumber[i].AddressID)
                    $(".ContactSection").removeClass("hide");
                if (ContactNumber.length > 0) {
                    if (ContactNumber[i].DigitalAddressTypeID == "3") {
                        $(".ContactNumberAboutHideShow").removeClass("hide");
                        if (ContactNumber[i].DigitalAddressExtension !== "") {
                            //$(".ContactNumberAbout").append("<a href='#!' class='f17px d-flex alignv grey-text text-darken-1 word_break mb5px'><i class='fa fa-phone mr12px'></i> <span>" + ContactNumber[i].DigitalAddress + "</span><span> - " + ContactNumber[i].DigitalAddressExtension + "</span></a>");
                            $(".ContactNumberAbout").append("<span><i class='fa fa-phone mr12px'></i> <span>" + ContactNumber[i].DigitalAddress + "</span><span> - " + ContactNumber[i].DigitalAddressExtension + "</span></span>");
                        }
                        else {
                            $(".ContactNumberAbout").append("<a href='#!' class='f17px d-flex alignv grey-text text-darken-1 word_break mb5px'><i class='fa fa-phone mr12px'></i> <span>" + ContactNumber[i].DigitalAddress + "</span></a>");
                        }
                    }
                    else if (ContactNumber[i].DigitalAddressTypeID == "1") {
                        $(".EmailAboutHideShow").removeClass("hide");
                        //$(".EmailAbout").append("<a href='#!' class='f17px d-flex alignv grey-text text-darken-1 word_break mb5px'><i class='fa fa fa-envelope-o mr12px'></i> <span>" + ContactNumber[i].DigitalAddress + "</span></a>");
                        $(".EmailAbout").append("<span><i class='fa fa fa-envelope-o mr12px'></i> <span>" + ContactNumber[i].DigitalAddress + "</span></span>");
                    }
                }
            });
        }

        var Dayoftheweek = "";
        $("#AboutSundayClosed").html("");
        $("#AboutSunday").html("");
        $("#AboutMondayClosed").html("");
        $("#AboutMonday").html("");
        $("#AboutTuesdayClosed").html("");
        $("#AboutTuesday").html("");
        $("#AboutWednesdayClosed").html("");
        $("#AboutWednesday").html("");
        $("#AboutThrusdayClosed").html("");
        $("#AboutThrusday").html("");
        $("#AboutFridayClosed").html("");
        $("#AboutFriday").html("");
        $("#AboutSaturdayClosed").html("");
        $("#AboutSaturday").html("");
        var OpenDayandTiming = $scope.Page_Addresses._OpenStatusShortDescriptiontable;
        if (OpenDayandTiming.length < 1) {
            $(".OpenDaysSection").addClass("hide");
        }
        else {
            $(".OpenDaysSection").addClass("hide");
            $.each(OpenDayandTiming, function (i) {
                if (AddressID == OpenDayandTiming[i].AddressID) {
                    $(".OpenDaysSection").removeClass("hide");
                    if (OpenDayandTiming[i].Dayoftheweek == "1") {
                        $("#AboutSundayClosed").html("<span>" + OpenDayandTiming[i].OpenDayStatus + "</span>");
                        $("#AboutSunday").append("<div class='grey-text text-darken-1'>" + OpenDayandTiming[i].FromTime + "<span>- " + OpenDayandTiming[i].ToTime + "</span></div>");

                    }
                    else if (OpenDayandTiming[i].Dayoftheweek == "2") {
                        $("#AboutMondayClosed").html("<span>" + OpenDayandTiming[i].OpenDayStatus + "</span>");
                        $("#AboutMonday").append("<div class='grey-text text-darken-1'>" + OpenDayandTiming[i].FromTime + "<span>- " + OpenDayandTiming[i].ToTime + "</span></div>");

                    }
                    else if (OpenDayandTiming[i].Dayoftheweek == "3") {
                        $("#AboutTuesdayClosed").html("<span>" + OpenDayandTiming[i].OpenDayStatus + "</span>");
                        if (OpenDayandTiming[i].FromTime.length > 0) {
                            $("#AboutTuesday").append("<div class='grey-text text-darken-1'>" + OpenDayandTiming[i].FromTime + "<span>- " + OpenDayandTiming[i].ToTime + "</span></div>");
                        }
                    }
                    else if (OpenDayandTiming[i].Dayoftheweek == "4") {
                        $("#AboutWednesdayClosed").html("<span>" + OpenDayandTiming[i].OpenDayStatus + "</span>");
                        if (OpenDayandTiming[i].FromTime.length > 0) {
                            $("#AboutWednesday").append("<div class='grey-text text-darken-1'>" + OpenDayandTiming[i].FromTime + "<span>- " + OpenDayandTiming[i].ToTime + "</span></div>");
                        }
                    }
                    else if (OpenDayandTiming[i].Dayoftheweek == "5") {
                        $("#AboutThrusdayClosed").html("<span>" + OpenDayandTiming[i].OpenDayStatus + "</span>");
                        if (OpenDayandTiming[i].FromTime.length > 0) {
                            $("#AboutThrusday").append("<div class='grey-text text-darken-1'>" + OpenDayandTiming[i].FromTime + "<span>- " + OpenDayandTiming[i].ToTime + "</span></div>");
                        }

                    }
                    else if (OpenDayandTiming[i].Dayoftheweek == "6") {
                        $("#AboutFridayClosed").html("<span>" + OpenDayandTiming[i].OpenDayStatus + "</span>");
                        if (OpenDayandTiming[i].FromTime.length > 0) {
                            $("#AboutFriday").append("<div class='grey-text text-darken-1'>" + OpenDayandTiming[i].FromTime + "<span>- " + OpenDayandTiming[i].ToTime + "</span></div>");
                        }

                    }
                    else if (OpenDayandTiming[i].Dayoftheweek == "7") {
                        $("#AboutSaturdayClosed").html("<span>" + OpenDayandTiming[i].OpenDayStatus + "</span>");
                        if (OpenDayandTiming[i].FromTime.length > 0) {
                            $("#AboutSaturday").append("<div class='grey-text text-darken-1'>" + OpenDayandTiming[i].FromTime + "<span>- " + OpenDayandTiming[i].ToTime + "</span></div>");
                        }
                    }
                }
            });
        }
    });
    $(document).on('change', "#IframePageLogo12", function () {
        resizePhotos(this).then((response) => {
            var FeedchannelId = $('.GotoPostPage').attr("feedchannelid");
            var fileUpload = $("#IframePageLogo12").get(0);
            var FeedObjectFilePath = $("#IframePageLogo12").next().attr("src");
            var files = fileUpload.files;
            $("#IframePageLogo12").prev().attr("src", URL.createObjectURL(files[0]));
            if (window.FormData !== undefined) {

                var fileUpload = $("#IframePageLogo12").get(0);
                var files = fileUpload.files;
                // Create FormData object
                var fileData = new FormData();

                // Looping over all files and add it to FormData object
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);
                }
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=Page/Logo',
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {

                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            crm_update_feed_coverPhoto_profilePic(FeedchannelId, "", url.replace("https://cdn.grapevine.work/grapevine.work", ""))
                        });
                        var LoginFeedChannelID = $("#user_FeedChannelID").val();
                        GetSinglePageDetails(FeedchannelId, LoginFeedChannelID);
                    }
                });
            }
        });
    });

    function crm_update_feed_coverPhoto_profilePic(FeedChannelID, CoverPhoto, ProfilePic) {

        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_coverPhoto_profilePic",
            data: { FeedChannelID: FeedChannelID, CoverPhoto: CoverPhoto, ProfilePic: ProfilePic },
            async: false,
            success: function (response) {
                $("#chat_image_show").modal("close");
            }
        })
    }
    $(document).on("change", "#PageBannerUpdate", function () {
        resizePhotos(this).then((response) => {
            var FeedchannelId = $('.GotoPostPage').attr("feedchannelid");
            var fileUpload = $("#PageBannerUpdate").get(0);
            var FeedObjectFilePath = $("#pagebannerupdateimg").attr("src");
            var files = fileUpload.files;
            $("#pagebannerupdateimg").attr("src", URL.createObjectURL(files[0]));
            if (window.FormData !== undefined) {
                var fileUpload = $("#PageBannerUpdate").get(0);
                var files = fileUpload.files;
                var fileData = new FormData();
                for (var i = 0; i < files.length; i++) {
                    fileData.append(FeedchannelId + "_" + files[i].name, files[i]);
                }
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=Page/Banner',
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            crm_update_feed_coverPhoto_profilePic(FeedchannelId, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "")
                        });
                        var LoginFeedChannelID = $("#user_FeedChannelID").val();
                        GetPageDetails(FeedchannelId, LoginFeedChannelID, "28", "SinglePage");
                        $("#single_grapevinepage_more_editpage_header_page_edit_cover_area").modal("close");
                    }
                });
            }
        });
    })

    //Service Booking start
    $(document).on('change', "#UploadServiceImage", function () {
        resizePhotos(this).then((response) => {
            var FeedchannelId = $('.GotoPostPage').attr("feedchannelid");
            var fileUpload = $("#UploadServiceImage").get(0);
            var FolderPath = FeedchannelId + "/ServiceImage";
            var files = fileUpload.files;
            $("#ServiceImage").attr("src", URL.createObjectURL(files[0]));
            if (window.FormData !== undefined) {
                var fileUpload = $("#UploadServiceImage").get(0);
                var files = fileUpload.files;
                var fileData = new FormData();
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);
                }
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            url = url.replace("https://cdn.grapevine.work/grapevine.work", "");
                            $("#ServiceImage").attr("FilePath", url);
                        });
                    }
                });
            }
        });
    });

    $(document).on("click", ".OpenShortCreatePage", function () {
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/SpinVideos?OpenCreateForm=CreateForm");
        $("body").css("overflow", "hidden");
        $('.gravine_browser').click(function () {
            if ($(this).hasClass("floatmodal")) {
                $('.gravine_browser').removeClass("floatmodal");
            }
        });

        document.getElementById('gravine_browser_iframe').onload = function () {

            var CloseShortVideos = $("iframe[name='gravine_browser']").contents().find("#CloseShortVideos");
            $(CloseShortVideos).click(function () {

                $("#gravine_browser_iframe").html("");
                $("#gravine_browser_iframe").removeAttr("src");
                $("body").css("overflow", "scroll");
                $('#gravine_browser').modal("close");

            });
        };

    })

    //$(document).on("click", ".setAppointmentTime", function (e) {
    //    var ServiceID = $(this).attr("ServiceID");
    //    var FeedChannelID = $(this).attr("FeedChannelID");
    //    var ServiceName = $(this).attr("ServiceName");
    //    var ServiceDeliveryAt = $(this).attr("ServiceDeliveryAt");
    //    var ServiceDuration = $(this).attr("ServiceDuration");
    //    var SetupDuration = $(this).attr("SetupDuration");
    //    var ServiceImage = $(this).attr("ServiceImage");
    //    var ChargesService = $(".ChargesService[ChargesServiceID=" + ServiceID + "]").attr("Charges");

    //    $(".PageServiceBooking").attr("ServiceID", ServiceID);
    //    $(".ServiceAppoint").html("");
    //    $(".ServiceAppoint").html(ServiceName);
    //    $(".ServiceDurationAppoint").html("");
    //    $(".ServiceDurationAppoint").html(ServiceDuration);
    //    $(".ServicePriceAppoint").html("");
    //    $(".ServicePriceAppoint").html(ChargesService);
    //    $(".ServiceImageAppoint").attr("src", ServiceImage);

    //    var ServiceLineID = ""
    //    $("#SlotTimePage").html("");
    //    if (($scope.ServiceTab._ServiceTimeSlot.length > 0)) {
    //        var ServiceSlot = $scope.ServiceTab._ServiceTimeSlot;
    //        $.each(ServiceSlot, function (i) {
    //            if (ServiceLineID == "") {
    //                ServiceLineID = ServiceSlot[i].ServiceLineID;
    //                html = "<div class='mb15px'>" +
    //                    " <div class='padding5px  shadow_card white' tg_on_off >" +
    //                    "<a href='#!' class='d-flex  alignv padding5px black-text tg_on_off singleonoff'>" +
    //                    "<div class='fg1'><div class='bold f18px text_ellipse1lines '> Service Line " + ServiceSlot[i].ServiceLineID + " </div></div>" +
    //                    "<span class='waves-effect bold  d-flex alignv  point-flex'><i class='material-icons on_drp_switch mr2px'>expand_more</i> </span>" +
    //                    " </a>" +
    //                    "<div class='off_switch mx50vh overflow_auto bordertop1pxed mt10 upwardeffect'>" +
    //                    "<table class='' ServiceLineID='" + ServiceSlot[i].ServiceLineID + "'>" +
    //                    " <tr> <th> Slot No</th> <th class='center-align'>Start Time</th><th class='center-align'>End Time</th></tr>" +
    //                    "  </table>" +
    //                    " </div>" +
    //                    " </div>" +
    //                    " </div>";
    //                $("#SlotTimePage").html(html);
    //            }
    //            if (ServiceLineID != ServiceSlot[i].ServiceLineID) {
    //                ServiceLineID = ServiceSlot[i].ServiceLineID;
    //                html = "<div class='mb15px'>" +
    //                    " <div class='padding5px  shadow_card white' tg_on_off >" +
    //                    "<a href='#!' class='d-flex  alignv padding5px black-text tg_on_off singleonoff'>" +
    //                    "<div class='fg1'><div class='bold f18px text_ellipse1lines '> Service Line " + ServiceSlot[i].ServiceLineID + " </div></div>" +
    //                    "<span class='waves-effect bold  d-flex alignv  point-flex'><i class='material-icons on_drp_switch mr2px'>expand_more</i> </span>" +
    //                    " </a>" +
    //                    "<div class='off_switch mx50vh overflow_auto bordertop1pxed mt10 upwardeffect'>" +
    //                    "<table class='' ServiceLineID='" + ServiceSlot[i].ServiceLineID + "'>" +
    //                    " <tr> <th> Slot No</th> <th class='center-align'>Start Time</th><th class='center-align'>End Time</th></tr>" +
    //                    "  </table>" +
    //                    " </div>" +
    //                    " </div>" +
    //                    " </div>";
    //                $("#SlotTimePage").append(html);
    //            }
    //            $("#SlotTimePage").find("table[ServiceLineID='" + ServiceSlot[i].ServiceLineID + "']").append("<tr class='TimeSlotRowPage' StartTime='" + ServiceSlot[i].StartTime + "' EndTime='" + ServiceSlot[i].EndTime + "' SlotID='" + ServiceSlot[i].SlotID + "' ServiceLineID='" + ServiceSlot[i].ServiceLineID + "'> <td>" + ServiceSlot[i].SlotID + "</td> " +
    //                " <td class='center-align'>" + ServiceSlot[i].StartTime + "</td><td class='center-align'>" + ServiceSlot[i].EndTime + " </td></tr>");
    //        });
    //    }
    //});
    //$(document).on("click", ".TimeSlotRowPage", function (e) {
    //    var StartTime = $(this).attr("StartTime");
    //    var EndTime = $(this).attr("EndTime");
    //    var ServiceLineID = $(this).attr("ServiceLineID");
    //    var SlotID = $(this).attr("SlotID");
    //    var BookingDate = $(".DatePage").val();
    //    $("#request_appointment").modal("open");
    //    $("#showdatepage").attr("BookingDate", BookingDate);
    //    $(".PageServiceBooking").attr("BookingDate", BookingDate);
    //    $(".PageServiceBooking").attr("StartTime", StartTime);
    //    $(".PageServiceBooking").attr("EndTime", EndTime);
    //    $(".PageServiceBooking").attr("ServiceLineID", ServiceLineID);
    //    $(".PageServiceBooking").attr("SlotID", SlotID);

    //    $("#showdatepage").html("");
    //    $("#showdatepage").html(BookingDate);
    //    $("#StartTimePage").html("");
    //    $("#StartTimePage").html(StartTime);
    //    $("#EndTimePage").html("");
    //    $("#EndTimePage").html(EndTime);
    //});
    //$(document).on("click", ".PageServiceBooking", function (e) {
    //    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    //    var PageFeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
    //    var PageStreetAddressID = $(this).attr("PageStreetAddressID");
    //    if (PageStreetAddressID == undefined || PageStreetAddressID == "" || PageStreetAddressID == null || PageStreetAddressID == "undefined") {
    //        PageStreetAddressID = "1";
    //    }
    //    var ServiceID = $(this).attr("ServiceID");
    //    var ServiceLineID = $(this).attr("ServiceLineID");
    //    var SlotID = $(this).attr("SlotID");
    //    var BookingDate = $(this).attr("BookingDate");
    //    var StartTime = $(this).attr("StartTime");
    //    var EndTime = $(this).attr("EndTime");

    //    Page_Service_Booking("Insert", LoginFeedChannelID, PageFeedChannelID, PageStreetAddressID, ServiceID, ServiceLineID, SlotID, BookingDate, StartTime, EndTime);
    //});

    //function Page_Service_Booking(ActionType, LoginFeedChannelID, PageFeedChannelID, PageStreetAddressID, ServiceID, ServiceLineID, SlotID, BookingDate, StartTime, EndTime) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/Page_Service_Booking",
    //        data: {
    //            ActionType: ActionType, LoginFeedChannelID: LoginFeedChannelID, PageFeedChannelID: PageFeedChannelID,
    //            PageStreetAddressID: PageStreetAddressID, ServiceID: ServiceID, ServiceLineID: ServiceLineID, SlotID: SlotID, BookingDate: BookingDate,
    //            StartTime: StartTime, EndTime: EndTime
    //        },
    //        async: false,
    //        success: function (response) {
    //            $("#request_appointment").modal("close");
    //            $("#select_appointment_timedate").modal("close");
    //        }
    //    });
    //}
    //Service Booking End

    // Create Grapevine Page
    $(document).on("click", ".SetCreatePage", function () {
        crm_get_feed_PageType();
    });

    $(document).on("click", ".GetPageType", function () {
        crm_get_feed_PageType();
    });

    $scope.GetPageCategory = function (FeedChannelPageTypeID) {
        
        crm_get_Feed_PageCategory(FeedChannelPageTypeID);
    }

    $(document).on("click", ".DeletePageCategories", function () {
        var feedchannelpagecategoryid = $(this).attr("feedchannelpagecategoryid");
        var CagtegoryIDList = "";
        $(this).parent().remove();

        $(".DeletePageCategories").each(function () {
            CagtegoryIDList = CagtegoryIDList + $(this).attr("feedchannelpagecategoryid") + ",";
        })
        CagtegoryIDList = CagtegoryIDList.substring(0, CagtegoryIDList.length - 1);
        $("#PageCategories").attr("CategoryID", CagtegoryIDList);


        var updateMode = $(this).attr("updateMode");
        var PageID = $(this).attr("FeedChannelPageID");
        var PageTypeID = $(this).attr("feedchannelpagetypeid");
        UpdatepageDetails(updateMode, PageID, PageTypeID);
    });


    //$(document).on("click", ".DeletePageAddCategories", function () {
    //    var feedchannelpagecategoryid = $(this).attr("feedchannelpagecategoryid");
    //    var CagtegoryIDList = "";
    //    $(this).parent().remove();

    //    $(".DeletePageAddCategories").each(function () {
    //        CagtegoryIDList = CagtegoryIDList + $(this).attr("feedchannelpagecategoryid") + ",";
    //    })
    //    CagtegoryIDList = CagtegoryIDList.substring(0, CagtegoryIDList.length - 1);
    //    $("#PageCategories").attr("CategoryID", CagtegoryIDList);


    //    var updateMode = $(this).attr("updateMode");
    //    var PageID = $(this).attr("FeedChannelPageID");
    //    var PageTypeID = $(this).attr("feedchannelpagetypeid");
    //    UpdatepageDetails(updateMode, PageID, PageTypeID);
    //});

    $scope.ShowAddCategoryPoup = function () {
        
        $scope.AddCategoryPopupList = $scope.SinglePageData._FeedChannelPageCategory;
    }


    function crm_get_feed_PageType() {
        $http.get("/workplace/bindCRM_FeedChannelPageType").then(function mySuccess(response) {
            $scope.PageType = response.data;
        });
    }
    function crm_get_Feed_PageCategory(FeedChannelPageTypeID) {
        $http.get("/workplace/crm_get_Feed_PageCategory?FeedChannelPageTypeID=" + FeedChannelPageTypeID).then(function mySuccess(response) {
            $scope.PageCategory = response.data;
        });
    }
    $(document).on("keyup", ".SearchLocation_search", function () {
        var SearchString = $(this).val();
        if (SearchString.length >= 3) {
            $http.get("/workplace/ode_get_location_search?SearchString=" + SearchString).then(function mySuccess(response) {
                $scope.location_search = response.data;
            });
        }
    });
    $scope.SetPageType = function () {
        var TypeID = this.x.FeedChannelPageTypeID;
        var TypeName = this.x.FeedChannelPageType;
        $(".feedchannelpagetypeHtml").html(TypeName);
        $("#single_grapevinepage_more_editpage_page_info_updatepageinfo").find(".UpdatePageDetails").attr("FeedChannelPageTypeID", TypeID);
        $("#single_grapevinepage_updatepageinfo_addcategory").modal("close");
        //if ($("#PageTypes").val().trim() == "") {
            $("#PageTypes").val(TypeName);
            $("#PageTypes").attr("TypeID", TypeID);
            crm_get_Feed_PageCategory(TypeID);
            $("#PageCategories").val("");
            $("#PageCategories").removeAttr("CategoryID");


            
        //}
        //else {
            //M.toast({ html: "Select only one page type." }, 1000);
        //}
    }
    $(document).on("click", ".GetBussinessCategory", function () {
        crm_get_Feed_PageCategory("1");
    });

    $scope.SetPageCategoryList = function (CategoryID, CategoryName) {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        
        if ($scope.AddCategoryPopupList.length > 2) {
            M.toast({ html: "You can add categories upto 3." }, 1000);
        }
        else {
            $scope.AddCategoryPopupList.push({ feedchannelid: FeedChannelID, feedchannelpagecategoryid: CategoryID, feedchannelpagecategory: CategoryName })
        }
    }

    $(document).on("click", ".RemoveAddPageCategoryDiv", function () {
        $(this).parent().remove();
    });
    

    $scope.SetPageCategory = function () {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var CategoryID = $("#PageCategories").attr("CategoryID");
        var CategoryName = $("#PageCategories").val();
        if (CategoryName.trim() == "") {
            CategoryName = this.x.FeedChannelPageCategory;
            CategoryID = this.x.FeedChannelPageCategoryID;
            $("#PageCategories").val(CategoryName);
            $("#PageCategories").attr("CategoryID", CategoryID);
            //$(".PageCategoriesHtml").html(CategoryName);

            $scope.AddCategoryPopupList.push({ feedchannelid: FeedChannelID, feedchannelpagecategoryid: CategoryID, feedchannelpagecategory: CategoryName })
        }
        else {
            if (CategoryName.indexOf(this.x.FeedChannelPageCategory) == -1) {
                CategoryName = CategoryName + ", " + this.x.FeedChannelPageCategory;
                CategoryID = CategoryID + ", " + this.x.FeedChannelPageCategoryID;
                if (CategoryID.split(",").length > 3) {
                    M.toast({ html: "You can add categories upto 3." }, 1000);
                }
                else {
                    $("#PageCategories").attr("CategoryID", CategoryID);
                    $("#PageCategories").val(CategoryName);
                    //$(".PageCategoriesHtml").html(CategoryName);
                    $scope.AddCategoryPopupList.push({ feedchannelid: FeedChannelID, feedchannelpagecategoryid: CategoryID, feedchannelpagecategory: CategoryName })
                }
            }
            else {
                M.toast({ html: "Select different category" }, 1000);
            }
        }
    }
    $scope.SetBusinessCategory = function () {
        var CategoryID = this.x.FeedChannelPageCategoryID;
        var CategoryName = this.x.FeedChannelPageCategory;
        if ($("#PageBusinessCategories").val().trim() == "") {
            $("#PageBusinessCategories").val(CategoryName);
            $("#PageBusinessCategories").attr("CategoryID", CategoryID);
            $(".BusinessTypeFilterValue").html("");
            $(".BusinessTypeFilterValue").html(CategoryName);
            $(".GetBussinessCategory").addClass("hide");
            $(".ShowHideBussinessCategory").removeClass("hide");
        }

        else {
            M.toast({ html: "Select only one category type." }, 1000);
        }
    }
    $(document).on("click", ".gonext_screen", function (e) {
        var Pagetype = $(this).attr("Pagetype");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var count = 0;
        if ($("#create_grapvineactivity").hasClass("open")) {
            if ($(".crm_activitytype:checked").length == 0) {
                M.toast({ html: "Please select atleast one type." }, 1000);
            }
            else {
                if (Pagetype == "Page") {
                    var ActivityTypeID = $(".crm_activitytype:checked").val();
                    $("#CreateEvent").attr("ActivityTypeID", ActivityTypeID);
                    var currentdate = new window.Date();
                    var Month = currentdate.getMonth();
                    Month = month[Month];
                    var Date = currentdate.getDate();
                    var EndDate = Date + 3;
                    if (Date < 10) {
                        Date = "0" + Date;
                    }
                    if (EndDate < 10) {
                        EndDate = "0" + EndDate;
                    }
                    var year = currentdate.getFullYear();
                    $rootScope.SearchFriendsPartial("", "0", "0", "1", "50");
                    var StartDate = Month + " " + Date + ", " + year;
                    var EndDate = Month + " " + EndDate + ", " + year;
                    if (ActivityTypeID == "2" || ActivityTypeID == "4") {
                        CreateEventPartial();
                        $("#EventStartDate").val(StartDate);
                        $("#EventEndDate").val(EndDate);
                        $("#EventStartTime").val("12:00 AM");
                        $("#EventEndTime").val("12:00 AM");
                        $("#event_create_tab_create_now").modal("open");
                        $("#SetCohosts").attr("SelectAction", "SelectCoHosts");
                        var ActivityTypeID = $(".crm_activitytype:checked").val();
                        $("#CreateEvent").attr("ActivityTypeID", ActivityTypeID);
                        $("#CreateEvent").attr("FeedChannelID", FeedChannelID);
                        $("#EventHeader").html("");
                        if (ActivityTypeID == "2") {
                            $("#EventHeader").html("Event");
                        }
                        if (ActivityTypeID == "4") {
                            $("#EventHeader").html("Live Meeting");
                        }
                    }
                    else if (ActivityTypeID == "1") {
                        CreatePollPartial();
                        $(".CreatePollHeader").html("Create Poll");
                        $("#CreatePoll").removeAttr("ActivityID");
                        $("#CreatePoll").removeAttr("ActivityTypeID");
                        $("#CreatePoll").removeAttr("FeedChannelID");
                        $("#CreatePoll").html("Create");
                        $("#ActivityStartDate").val(StartDate);
                        $("#ActivityEndDate").val(EndDate);
                        $("#ActivityStartTime").val("12:00 AM");
                        $("#ActivityEndTime").val("12:00 AM");
                        $("#event_create_tab_create_poll").modal("open");
                        $("#CreatePoll").attr("FeedChannelID", FeedChannelID);
                    }
                }
                else {
                    var ActivityTypeID = $(".crm_activitytype:checked").val();
                    $("#CreateEvent").attr("ActivityTypeID", ActivityTypeID);

                    $(this).closest(".screenbox").find(".screen-items>.screenbox-active").next().addClass("screenbox-active")
                    $(this).closest(".screenbox").find(".screen-items>.screenbox-active").prev().removeClass("screenbox-active")

                    var indicator_trns_temp = $(this).closest(".screenbox").find(".screen-items>.screenbox-active").prevAll().length;
                    var indicator_trns = indicator_trns_temp + 1;
                    $(this).closest(".screenbox").find(".screen_indicators>span:nth-child(" + indicator_trns + ")").addClass("indicator-active");
                }
            }

        }
        else if ($("#create_grapvinepages").hasClass("open")) {

            var indicator_trns_temp = $(this).closest(".screenbox").find(".screen-items>.screenbox-active").prevAll().length;
            var indicator_trns = indicator_trns_temp + 1;
            if (indicator_trns == 1) {
                if ($("#PageName").val().trim() == "") {
                    M.toast({ html: "Enter Page Name First" }, 1000);
                    count = 0;
                    return false;
                }
                else {
                    count = 1;
                }
            }
            else if (indicator_trns == 2) {
                if ($("#PageTypes").val().trim() == "") {
                    M.toast({ html: "Select page type." }, 1000);
                    count = 0;
                    return false;
                }
                else {
                    count = 1;
                }
            }
            else if (indicator_trns == 3) {
                if ($("#PageCategories").val().trim() == "") {
                    M.toast({ html: "Select atleast one category." }, 1000);
                    count = 0;
                    return false;
                }
                else {
                    count = 1;
                }
            }
            else if (indicator_trns == 4) {
                if ($("#PageAddressCheck").prop("checked") == false && $("#PageAddress").val().trim() == "") {
                    M.toast({ html: "Enter Page Address." }, 1000);
                    count = 0;
                    return false;
                }
                else {
                    count = 1;
                }
            }
            else if (indicator_trns == 5) {
                if ($("#PageWebsiteCheck").prop("checked") == false && $("#PageWebsite").val().trim() == "") {
                    M.toast({ html: "Enter Page Website." }, 1000);
                    count = 0;
                    return false;
                }
                else {
                    count = 1;
                }
            }
            if (count == 1) {
                $(this).closest(".screenbox").find(".screen-items>.screenbox-active").next().addClass("screenbox-active")
                $(this).closest(".screenbox").find(".screen-items>.screenbox-active").prev().removeClass("screenbox-active")
                $(this).closest(".screenbox").find(".screen_indicators>span:nth-child(" + indicator_trns + ")").addClass("indicator-active");
            }
        }
        else if ($("#create_grapvinelisting").modal("open")) {
            $(this).closest(".screenbox").find(".screen-items>.screenbox-active").next().addClass("screenbox-active")
            $(this).closest(".screenbox").find(".screen-items>.screenbox-active").prev().removeClass("screenbox-active")
            var indicator_trns_temp = $(this).closest(".screenbox").find(".screen-items>.screenbox-active").prevAll().length;
            var indicator_trns = indicator_trns_temp + 1;
            $(this).closest(".screenbox").find(".screen_indicators>span:nth-child(" + indicator_trns + ")").addClass("indicator-active");
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", "#CreatePage", function (e) {
        $(".pageloader").addClass("showloader");
        var PageName = $("#PageName").val();
        var PageDescription = "";
        var PageFolder = "";
        var Pagelogo = "";
        var PageBanner = "";
        var ParentPageID = "0"
        var PageWebsite = $("#PageWebsite").val();
        var PageTypeID = $("#PageTypes").attr("TypeID");
        var PageCategoryID = $("#PageCategories").attr("categoryid");
        var PageAddress = $("#PageAddress").val();
        CreatePage(PageName, PageDescription, PageFolder, Pagelogo, PageBanner, ParentPageID, PageWebsite, PageTypeID, PageCategoryID);
        e.stopImmediatePropagation();
    });
    function CreatePage(PageName, PageDescription, PageFolder, Pagelogo, PageBanner, ParentPageID, PageWebsite, PageTypeID, PageCategoryID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_page",
            data: {
                PageName: PageName, PageDescription: PageDescription,
                PageFolder: PageFolder, Pagelogo: Pagelogo,
                PageBanner: PageBanner, ParentPageID: ParentPageID,
                PageWebsite: PageWebsite, PageTypeID: PageTypeID,
                PageCategoryID: PageCategoryID
            },
            async: false,
            success: function (response) {
                if (response != "") {
                    response = response.split("-");
                    var fileUpload = $("#PageCoverImage").get(0);
                    var files = fileUpload.files;
                    if (files.length > 0) {
                        resizePhotos($("#PageCoverImage")).then((response) => {
                            UploadPageBanner(response[0], response[1]);
                        });
                    }
                    else {
                        M.toast({ html: "Select a cover photo." }, 1000);
                    }
                }
            }
        });
    }

    function UploadPageBanner(PageID, FeedChannelID) {
        if (window.FormData !== undefined) {
            var fileUpload = $("#PageCoverImage").get(0);
            var files = fileUpload.files;
            // Create FormData object
            var fileData = new FormData();
            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(FeedChannelID + "_" + files[i].name, files[i]);
            }
            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/SendFileToFTP?FolderPath=Page/Banner',
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        crm_update_feed_coverPhoto_profilePic(FeedChannelID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "")

                    });
                    var fileUpload = $("#PageLogoImage").get(0);
                    var files = fileUpload.files;
                    if (files.length > 0) {
                        resizePhotos($("#PageLogoImage")).then((response) => {
                            UploadPageLogo(PageID, FeedChannelID.trim());
                        });
                    }
                    else {
                        M.toast({ html: "Select a logo for page." }, 1000);
                    }
                }
            });
        }
    }
    function UploadPageLogo(PageID, FeedChannelID) {
        if (window.FormData !== undefined) {
            var fileUpload = $("#PageLogoImage").get(0);
            var files = fileUpload.files;
            // Create FormData object
            var fileData = new FormData();
            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(FeedChannelID + "_" + files[i].name, files[i]);
            }
            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/SendFileToFTP?FolderPath=Page/Logo',
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {

                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", url.replace("https://cdn.grapevine.work/grapevine.work", ""))
                    });
                    $("#create_grapvinepages").modal("close");
                    $(".pageloader").removeClass("showloader");
                }
            });
        }
    }
    //googlepage
    $(document).on("click", ".showhidelocatioAndType", function () {
        $(".ShowHideLocation").addClass("hide");
        $(".ShowHideBussinessCategory").addClass("hide");
        $(".GetBussinessCategory").removeClass("hide");
        $(".LocalityShowHide").removeClass("hide");
    });
    $(document).on("click", ".SetGooglePageLocation", function () {
        var PlaceType = $(this).attr("PlaceType");
        var PlaceName = $(this).attr("PlaceName");
        var CountryID = $(this).attr("CountryID");
        var StateID = $(this).attr("StateID");
        var CityID = $(this).attr("CityID");
        var RegionID = $(this).attr("RegionID");
        var LocalityID = $(this).attr("LocalityID");
        $("#GooglePageLocation").val(PlaceName);
        $(".LocationFilterValue").html("");
        $(".LocationFilterValue").html(PlaceName);
        $(".ShowHideLocation").removeAttr("hide");
        $("#GooglePageLocation").attr("PlaceType", PlaceType);
        $("#GooglePageLocation").attr("CountryID", CountryID);
        $("#GooglePageLocation").attr("StateID", StateID);
        $("#GooglePageLocation").attr("CityID", CityID);
        $("#GooglePageLocation").attr("RegionID", RegionID);
        $("#GooglePageLocation").attr("LocalityID", LocalityID);
        $(".ShowHideLocation").removeClass("hide");
        $(".LocalityShowHide").addClass("hide");
        $("#LocationSearchGooglePage").modal("close");
    });
    $(document).on("click", "#CreatePageGoogle", function () {
        var Place_ID = $(this).attr("Place_ID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var CategoryID = $("#PageBusinessCategories").attr("CategoryID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_page_from_google_Business",
            data: { LoginFeedChannelID: LoginFeedChannelID, Place_ID: Place_ID, PlaceIDJSON: "", AddressTypeID: "1", PageID: "0", PageCategoryID: CategoryID },
            async: false,
            success: function (response) {
                if (response != "") {
                }
            }
        });
    });
    //google page end
    // Create Grapevine Page End
    function crm_get_feed_related_Participants(LoginFeedChannelID, FeedChannelID, PageCountID, PageSize) {
        $http.get("/workplace/crm_get_feed_related_Participants?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&PageCountID=" + PageCountID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            $scope.RelatedPages = response.data;
        });
    }
    //reviews
    function LoadReviews() {
        var FeedChannelPageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        $.ajax({
            url: "/workplace/ShowAllReviewsPartial",
            data: { WebsiteID: 9, TagTypeData: 'PageID', id: FeedChannelPageID },
            async: false,
            success: function (response) {
                $("#bindreviewes").html('');
                $("#bindreviewes").append(response);
                $('#LoadReviews').removeClass('loadonscroll');
            },
            error: function (response) {
            }
        });
    }
    $(document).on("click", "#showallreview", function () {
        var FeedChannelPageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var PageName = $("#PageName").attr("PageName");
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/AllReviews?TagTypeData=PageID&id=" + FeedChannelPageID + "&FeedChannelPageID=" + FeedChannelPageID + "&PageName=" + PageName + "&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#BackFromReviews");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            })
        };
    });
    $(document).on("click", ".gotallcommentsPartial", function () {
        var RootNodeID = $(this).attr("RootNodeID");
        var ParentThreadID = $(this).attr("ThreadID");
        var TagTypeData = urlParam("TagTypeData");
        var PropertyID = urlParam("PropertyID");
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/AllCommentsReviews?RootNodeID=" + RootNodeID + "&ThreadID=" + ParentThreadID + "&TagTypeData=" + TagTypeData + "&PropertyID=" + PropertyID + "&WebsiteID=3");
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#BackFromComment");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            })
        };
    });
    //reviews end
    $(document).on("click", ".GotoSingleRelatedPage", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/SinglePageUser?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&UrlType=SinglePageUser");
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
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
    });
    $(document).on("click","#gobackPageIframe",function(){
        var From = urlParam("From");
        if (From == "Notification") {
            window.location.href = "/Grapevine/Index.html";
        }
    })
    $(document).on("change", "#HidePublicAlbums", function (e) {
        var FeedChannelID = "0";
        var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
        if (CreateMode == "Page") {
            FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        }
        var AlbumTypeID = $scope.AlbumTypeID;
        if ($(this).prop("checked") == true) {
            GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        }
        else {
            GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "1");
        }
    });    
    //$(document).on("change", ".AddtoPlaylistFeed", function (e) {
    //    var FeedChannelID = $("#user_FeedChannelID").val();
    //    var FeedID = $(this).attr("FeedID");
    //    var AlbumTypeID = $scope.AlbumTypeID;
    //    if (AlbumTypeID == undefined) {
    //        AlbumTypeID = "4";
    //    }
    //    crm_get_feed_album_types(AlbumTypeID);
    //    $("#selected_item_move").modal("open");
    //    $("#selected_item_move").attr("SaveItem", "Add");
    //    $("#saveditem_recnet_more_option").attr("FeedID", FeedID);
    //    GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "", "", "0");
    //    e.stopImmediatePropagation();
    //});
    $(document).on('click', ".BindMediaArtistType", function () {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_get_Feed_media_details(LoginFeedChannelID, PageID, "1", "0", "0", "0", "0", "0", "0", "", "0", "0", "0", "0", "0", "0");
    });
    $(document).on('click', ".BindMediaArtists", function () {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var type = $(this).attr("typeSearch");
        var SearchTextArtist = "";
        if (type == "Music") {
            SearchTextArtist = $("#SearchTextMusicDirector").val();
        }
        else if (type == "Singer") {
            SearchTextArtist = $("#SearchTextSinger").val();
        }
        else if (type == "Actor") {
            SearchTextArtist = $("#SearchTextActor").val();
        }
        else if (type == "Artist") {
            SearchTextArtist = $("#SearchTextArtist").val();
        }
        else if (type == "ArtistFeature") {
            SearchTextArtist = $("#SearchTextArtistFeature").val();
        }
        var value = $(".artistpage_type:checked").attr("Page");
        if (value == "This") {
            crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "1", "0", "0", "0", "0", "0", SearchTextArtist, "0", "0", "0", "0", "0", "0", "1", "20");
        }
        else {
            crm_get_Feed_media_details(LoginFeedChannelID, "0", "0", "1", "0", "0", "0", "0", "0", SearchTextArtist, "0", "0", "0", "0", "0", "0", "1", "20");
        }
    });
    $(document).on('click', ".BindMediaGenres", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var SearchTextArtist = $("#SearchTextGenres").val();
        crm_get_Feed_media_details(LoginFeedChannelID, "0", "0", "0", "0", "0", "0", "0", "0", SearchTextArtist, "0", "0", "0", "0", "0", "0", "1", "20", "1");

    });
    $(document).on("click", ".BindTracksPlaylist", function (e) {
        var FeedAlbumID = $(this).attr("FeedAlbumID");
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var SearchTextArtist = "";
        var Title = $(this).attr("Title");
        $("#SaveTrackPlaylistMedia").attr("PlaylistID", FeedAlbumID);
        $(".GoForDelete").attr("FeedAlbumID", FeedAlbumID);
        $(".Playlistheadertitle").html(Title + "- Select Track");
        crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "1", "0", "0", SearchTextArtist, FeedAlbumID, "0", "0", "0", "0", "0", "1", "20");
    });
    $(document).on("click", ".AddTracksPlaylist", function (e) {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "1", "0", "0", "", "0", "0", "0", "0", "0", "0");
    });
    function crm_get_Feed_media_details(LoginFeedChannelID, PageID, ArtistTypeFlag, ArtistFlag, AlbumFlag, SeasonFlag, TrackFlag, PlaylistFlag, SpotLightFlag, SearchString, FeedAlbumID, PlayListID, SectionID, AudioBitRateFlag, VideoBitRateFlag, VideoResolutionFlag, PageNo, PageSize, GenreFlag) {
        if (PageNo == undefined) {
            PageNo = "1";
        }
        if (PageSize == undefined) {
            PageSize = "10";
        }
        if (GenreFlag == undefined) {
            GenreFlag = "0";
        }
        $http.get("/workplace/crm_get_Feed_media_details?LoginFeedChannelID=" + LoginFeedChannelID + "&PageID=" + PageID + "&AudioBitRateFlag=" + AudioBitRateFlag + "&VideoBitRateFlag=" + VideoBitRateFlag + "&VideoResolutionFlag=" + VideoResolutionFlag + "&ArtistTypeFlag=" + ArtistTypeFlag + "&ArtistFlag=" + ArtistFlag + "&AlbumFlag=" + AlbumFlag + "&SeasonFlag=" + SeasonFlag + "&TrackFlag=" + TrackFlag + "&PlaylistFlag=" + PlaylistFlag + "&SpotLightFlag=" + SpotLightFlag + "&SearchString=" + SearchString + "&FeedAlbumID=" + FeedAlbumID + "&PlayListID=" + PlayListID + "&SectionID=" + SectionID + "&PageNo=" + PageNo + "&PageSize=" + PageSize + "&GenreFlag=" + GenreFlag).then(function mySuccess(response) {
            if (ArtistTypeFlag == "1") {
                $scope.ArtistTypeMedia = response.data;
            }
            else if (ArtistFlag == "1") {
                if (PageNo == "1") {
                    $scope.ArtistMedia = response.data;
                    CountArtist = 0;
                }
                else {
                    $scope.ArtistMedia._ArtistMedia = $scope.ArtistMedia._ArtistMedia.concat(response.data._ArtistMedia);
                }
            }
            else if (TrackFlag == "1" && FeedAlbumID == "0") {
                if (PageNo == "1") {
                    $scope.TrackMedia = response.data;
                    CountLoad = 0;
                }
                else {
                    $scope.TrackMedia._MediaTrack = $scope.TrackMedia._MediaTrack.concat(response.data._MediaTrack);
                }
            }
            else if (AudioBitRateFlag == "1") {
                $scope.AudioBitRateMedia = response.data;
            }
            else if (SpotLightFlag == "1" && SectionID == "0") {
                $scope.SpotLightMedia = response.data;
            }
            else if (SpotLightFlag == "1" && SectionID != "0") {
                $scope.SpotLightSingleMedia = response.data;
            }
            else if (AlbumFlag == "1") {
                if (PageNo == "1") {
                    $scope.AlbumMedia = response.data;
                    CountAlbum = 0;
                }
                else {
                    $scope.AlbumMedia._AlbumMedia = $scope.AlbumMedia._AlbumMedia.concat(response.data._AlbumMedia);
                }
            }
            else if (PlaylistFlag == "1") {
                if (PageNo == "1") {
                    $scope.PlayListMedia = response.data;
                    CountPlaylist = 0;
                }
                else {
                    $scope.PlayListMedia._PlayListMedia = $scope.PlayListMedia._PlayListMedia.concat(response.data._PlayListMedia);
                }
            }
            else if (TrackFlag == "1" && FeedAlbumID != "0") {
                if (PageNo == "1") {
                    $scope.TrackSingleMedia = response.data;
                }
                else {
                    $scope.AlbumMedia._AlbumMedia._MediaTrackSingle = $scope.AlbumMedia._AlbumMedia._MediaTrackSingle.concat(response.data._MediaTrack);
                }
            }
            else if (GenreFlag == "1") {
                $scope.GenresMedia = response.data._GenresMedia;
            }
        });
    }
    $(document).on("click", ".AlbumMore", function () {
        var FeedAlbumID = $(this).attr("FeedAlbumID");
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "1", "0", "0", "", FeedAlbumID, "0", "0", "0", "0", "0");
    });
    function GetAllContactLanguages() {
        $http.get("/workplace/GetAllContactLanguages").then(function mySuccess(response) {
            $scope.ContactLanguages = response.data;
        });
    }
    $(document).on("change", ".OtherLanguagesMedia", function () {
        if ($(this).prop("checked") == true) {
            var value = $(this).attr("Languageid");
            var Text = $(this).attr("Description");
            $("#OtherLanguageDiv").append("<div class='chip OtherLanguageDiv' value='" + value + "' Text='" + Text + "'>" + Text + "<i class='close material-icons'> close</i></div>");
        }

    });
    $(document).on("change", ".MusicGenresMedia", function () {
        if ($(this).prop("checked") == true) {
            var value = $(this).attr("MediaTagValueID");
            var Text = $(this).attr("MediaTagValue");
            $("#MusicGenresMediaDiv").append("<div class='chip MusicGenresMediaDiv' value='" + value + "' Text='" + Text + "'>" + Text + "<i class='close material-icons'> close</i></div>");
        }
    });
    $(document).on("change", ".ArtistsMedia", function () {
        if ($(this).prop("checked") == true) {
            var value = $(this).attr("ArtistID");
            var Text = $(this).attr("Title");
            $("#ArtistMediaDiv").append("<div class='chip ArtistMediaDiv' value='" + value + "' Text='" + Text + "'>" + Text + "<i class='close material-icons'> close</i></div>");
        }
    });
    $(document).on("change", ".ArtistsMediaFeatured", function () {
        if ($(this).prop("checked") == true) {
            var value = $(this).attr("ArtistID");
            var Text = $(this).attr("Title");
            $("#ArtistMediaFeaturedDiv").append("<div class='chip ArtistMediaFeaturedDiv' value='" + value + "' Text='" + Text + "'>" + Text + "<i class='close material-icons'> close</i></div>");
        }
    });
    $(document).on("change", ".MusicDirectorMedia", function () {
        if ($(this).prop("checked") == true) {
            var value = $(this).attr("ArtistID");
            var Text = $(this).attr("Title");
            $("#MusicDirectorMediaDiv").append("<div class='chip MusicDirectorMediaDiv' value='" + value + "' Text='" + Text + "'>" + Text + "<i class='close material-icons'> close</i></div>");
        }
    });
    $(document).on("change", ".MusicSingerMedia", function () {
        if ($(this).prop("checked") == true) {
            var value = $(this).attr("ArtistID");
            var Text = $(this).attr("Title");
            $("#MusicSingerMediaDiv").append("<div class='chip MusicSingerMediaDiv' value='" + value + "' Text='" + Text + "'>" + Text + "<i class='close material-icons'> close</i></div>");
        }
    });
    $(document).on("change", ".MusicActorMedia", function () {
        if ($(this).prop("checked") == true) {
            var value = $(this).attr("ArtistID");
            var Text = $(this).attr("Title");
            $("#MusicActorMediaDiv").append("<div class='chip MusicActorMediaDiv' value='" + value + "' Text='" + Text + "'>" + Text + "<i class='close material-icons'> close</i></div>");
        }
    });
    $scope.EditArtist = function () {
        $scope.SingleArtistDetail = this.x;
        var ArtistType = $scope.SingleArtistDetail.ArtistType;
        if (ArtistType != "" && ArtistType != null && ArtistType != undefined) {
            $(".ArtistType[MediaTagType='" + ArtistType + "']").prop("checked", true);
        }
    }
    $(document).on('click', "#SaveArtistMedia", function () {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var ArtistID = $("#ArtistID").val();
        var ArtistTitle = $("#ArtistTitle").val();
        var ArtistUrl = $("#ArtistUrl").val();
        var ArtistDescription = $("#ArtistDescription").val();
        var ArtistType = $(".ArtistType:checked").attr("MediaTagTypeID");
        var image = $("#ArtistFile1").attr("Path");
        var OtherImages = "";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_media_artists",
            data: { PageID: PageID, id: ArtistID, title: ArtistTitle, image: image, OtherImages: OtherImages, url: ArtistUrl, type: ArtistType, description: ArtistDescription },
            async: false,
            success: function (response) {

            }
        });
    });
    $(document).on('click', ".goforAddTrack", function () {
        var AlbumID = $(this).attr("AlbumID");
        var SeasonID = $(this).attr("SeasonID");
        var AlbumTypeID = $(this).attr("AlbumTypeID");
        $("#SaveTrackMedia").attr("AlbumID", AlbumID);
        $("#SaveTrackMedia").attr("SeasonID", SeasonID);
        $("#SaveTrackMedia").attr("AlbumTypeID", AlbumTypeID);
    });
    $scope.EditAlbumTrack = function () {
        $scope.AlbumTrackDetails = this.z;
        var SingleAlbumTrackDetail = $scope.AlbumTrackDetails;
        var explicit_contentTrackMedia = SingleAlbumTrackDetail.IsExplicitContent;
        if (explicit_contentTrackMedia == "True") {
            $("#explicit_contentTrackMedia").prop("checked", true);
        } else {
            $("#explicit_contentTrackMedia").prop("checked", false);
        }
        var MainLanguagesMedia = SingleAlbumDetail.LanguageID;
        if (MainLanguagesMedia != "" && MainLanguagesMedia != null && MainLanguagesMedia != undefined) {
            $(".MainLanguagesMedia[Languageid='" + MainLanguagesMedia + "']").prop("checked", true);
        }
        var AudioBitrateID = SingleAlbumDetail.AudioBitrateID;
        if (AudioBitrateID != "" && AudioBitrateID != null && AudioBitrateID != undefined) {
            $(".KbpsMedia[BitrateID='" + AudioBitrateID + "']").prop("checked", true);
        }
        var TrackReleaseDate = SingleAlbumTrackDetail.TrackReleaseDate;
        if (TrackReleaseDate != "") {
            TrackReleaseDate = TrackReleaseDate.replace("/", " ");
            TrackReleaseDate = TrackReleaseDate.replace("/", " ");
            TrackReleaseDate = TrackReleaseDate.split(" ");
            TrackReleaseDate = TrackReleaseDate[2] + "-" + TrackReleaseDate[0] + "-" + TrackReleaseDate[1];
            $("#ReleaseDateTrackMedia").val(TrackReleaseDate);
            $("#YearTrackMedia").val(TrackReleaseDate[2]);
        }
        var Genre = SingleAlbumTrackDetail._AlbumMedia2;
        $.each(Genre, function (i) {
            var Type = Genre[i].MediaTagType;
            if (Type == "Genre") {
                $("#MusicGenresMediaDiv").append("<div class='chip MusicGenresMediaDiv' value='" + Genre[i].ArtistID + "' Text='" + Genre[i].Artists + "'>" + Genre[i].Artists + "<i class='close material-icons'> close</i></div>");
            }
            if (Type == "Artist") {
                $("#ArtistMediaDiv").append("<div class='chip ArtistMediaDiv' value='" + Genre[i].ArtistID + "' Text='" + Genre[i].Artists + "'>" + Genre[i].Artists + "<i class='close material-icons'> close</i></div>");
            }
            if (Type == "Music" || Type == "Director") {
                $("#MusicDirectorMediaDiv").append("<div class='chip MusicDirectorMediaDiv' value='" + Genre[i].ArtistID + "' Text='" + Genre[i].Artists + "'>" + Genre[i].Artists + "<i class='close material-icons'> close</i></div>");
            }
            if (Type == "Actor") {
                $("#MusicActorMediaDiv").append("<div class='chip MusicActorMediaDiv' value='" + Genre[i].ArtistID + "' Text='" + Genre[i].Artists + "'>" + Genre[i].Artists + "<i class='close material-icons'> close</i></div>");
            }
            if (Type == "Singer") {
                $("#MusicSingerMediaDiv").append("<div class='chip MusicSingerMediaDiv' value='" + Genre[i].ArtistID + "' Text='" + Genre[i].Artists + "'>" + Genre[i].Artists + "<i class='close material-icons'> close</i></div>");
            }
        });
    }
    var ary = [];
    $(document).on('click', "#SaveTrackMedia", function () {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var type = "";
        var AlbumID = $(this).attr("AlbumID");
        var SeasonID = $(this).attr("SeasonID");
        var AlbumTypeiD = $(this).attr("AlbumTypeID");
        var kbps = "0";
        var TrackID = $("#TrackIDMedia").val();
        var song = $("#TrackTitleMedia").val();
        var album = "";
        var year = $("#YearTrackMedia").val();
        var label = $("#LabelTrackMedia").val();
        var release_date = $("#ReleaseDateTrackMedia").val();
        if (release_date == "") {
        }
        else {
            release_date = release_date.replace(",", "");
            release_date = release_date.split(" ");
            var index = jQuery.inArray(release_date[0].trim(), month);
            index = index + 1;
            if (index < 10) {
                index = "0" + (index);
            }
            release_date = release_date[2] + "-" + index + "-" + release_date[1];
        }
        var primary_artists = "";
        var primary_artists_id = "";
        var featured_artists = "";
        var featured_artists_id = "";
        var music = "";
        var music_id = "";
        var starringText = "";
        var starring = "";
        var singersText = "";
        var singers = "";
        var Genres = "";
        $("#MusicGenresMediaDiv").find(".MusicGenresMediaDiv").each(function () {
            if (Genres == "") {
                Genres = $(this).attr("value");
            }
            else {
                Genres = Genres + "," + $(this).attr("value");
            }
        });
        $("#MusicDirectorMediaDiv").find(".MusicDirectorMediaDiv").each(function () {
            var name = $(this).attr("Text");
            var val = $(this).attr("value");
            pushToAry(name, val);
            if (music == "") {
                music = $(this).attr("Text");
            }
            else {
                music = music + "," + $(this).attr("Text");
            }
            if (music_id == "") {
                music_id = $(this).attr("value");
            }
            else {
                music_id = music_id + "," + $(this).attr("value");
            }
        });
        $("#ArtistMediaDiv").find(".ArtistMediaDiv").each(function () {
            var name = $(this).attr("Text");
            var val = $(this).attr("value");
            pushToAry(name, val);
            if (primary_artists == "") {
                primary_artists = $(this).attr("Text");

            }
            else {
                primary_artists = primary_artists + "," + $(this).attr("Text");
            }
            if (primary_artists_id == "") {
                primary_artists_id = $(this).attr("value");
            }
            else {
                primary_artists_id = primary_artists_id + "," + $(this).attr("value");
            }
        });
        $("#ArtistMediaFeaturedDiv").find(".ArtistMediaFeaturedDiv").each(function () {
            var name = $(this).attr("Text");
            var val = $(this).attr("value");
            pushToAry(name, val);
            if (featured_artists == "") {
                featured_artists = $(this).attr("Text");
            }
            else {
                featured_artists = featured_artists + "," + $(this).attr("Text");
            }
            if (featured_artists_id == "") {
                featured_artists_id = $(this).attr("value");
            }
            else {
                featured_artists_id = featured_artists_id + "," + $(this).attr("value");
            }
        });
        $("#MusicSingerMediaDiv").find(".MusicSingerMediaDiv").each(function () {
            var name = $(this).attr("Text");
            var val = $(this).attr("value");
            pushToAry(name, val);
            if (singersText == "") {
                singersText = $(this).attr("Text");

            }
            else {
                singersText = singersText + "," + $(this).attr("Text");
            }
            if (singers == "") {
                singers = $(this).attr("value");
            }
            else {
                singers = singers + "," + $(this).attr("value");
            }
        });

        $("#MusicActorMediaDiv").find(".MusicActorMediaDiv").each(function () {
            var name = $(this).attr("Text");
            var val = $(this).attr("value");
            pushToAry(name, val);
            if (starringText == "") {
                starringText = $(this).attr("Text");

            }
            else {
                starringText = starringText + "," + $(this).attr("Text");
            }
            if (starring == "") {
                starring = $(this).attr("value");
            }
            else {
                starring = starring + "," + $(this).attr("value");
            }
        });
        var language = $(".MainLanguagesMedia:checked").attr("Languageid");
        var copyright_text = $("#CopyrightTrackMedia").val();
        var explicit_content = $("#explicit_contentTrackMedia").prop("checked");
        if (explicit_content == true) {
            explicit_content = "1";
        }
        else {
            explicit_content = "0";
        }
        var duration = $("#DurationTrackMedia").val();
        var has_lyrics = "0";
        var lyrics_snippet = $("#AlbumTrackLyrics").val();
        var encrypted_media_url = "";
        var encrypted_media_path = "";
        var media_preview_url = $("#TrackUrl").val();
        var perma_url = "";
        var album_url = "";
        var vcode = "";
        var vlink = "";
        var label_url = "";
        var OtherImages = "";
        var myJSON = JSON.stringify(ary);
        var AudioBitrateID = "0";
        var VideoBitRateID = "0";
        if (AlbumTypeiD == "4" || AlbumTypeiD == "8") {
            AudioBitrateID = $(".KbpsMedia:checked").attr("BitrateID");
        }
        else {
            VideoBitRateID = "0";
        }
        if (AudioBitrateID == "4") {
            kbps = "1";
        }
        var FeedChannelID = urlParam("FeedChannelID");
        var VideoResolutionID = "0";
        var FeedObjectTypeID = $(this).attr("FeedObjectTypeID");
        var FeedID = get_sequence_FeedID(1);
        var ObjectID = get_sequence_FeedID(3);
        var imageName = $("#TrackImage1src").attr("name");
        var image = "/" + FeedID + "/" + imageName;

        media_preview_url = media_preview_url.replace(FeedChannelID, FeedID);
        media_preview_url = media_preview_url.replace("#t=0.5", "");
        //media_preview_url = media_preview_url.replace("https://cdn.grapevine.work/grapevine.work", "");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_media_track",
            data: {
                PageID: PageID, TrackID: TrackID, AlbumID: AlbumID, SeasonID: SeasonID, AlbumTypeiD: AlbumTypeiD, type: type, song: song, album: album, year: year, music: music, music_id: music_id,
                primary_artists: primary_artists, primary_artists_id: primary_artists_id, featured_artists: featured_artists, featured_artists_id: featured_artists_id, singers: singers,
                starring: starring, image: image, label: label, language: language, copyright_text: copyright_text, kbps: kbps, explicit_content: explicit_content, has_lyrics: has_lyrics,
                lyrics_snippet: lyrics_snippet, encrypted_media_url: encrypted_media_url, encrypted_media_path: encrypted_media_path, media_preview_url: media_preview_url,
                perma_url: perma_url, album_url: album_url, duration: duration, release_date: release_date, vcode: vcode, vlink: vlink, label_url: label_url, artistMap: myJSON,
                OtherImages: OtherImages, OtherTagValueIDs: Genres, AudioBitrateID: AudioBitrateID, VideoBitRateID: VideoBitRateID, VideoResolutionID: VideoResolutionID,
                FeedID:FeedID,ObjectID: ObjectID
            },
            async: false,
            success: function (response) {
                
                var FormatText = "";
                var FeedByID = "1";
                var FeedVisibilityID = "3";
                var ApplicationFeedEventType_ID = "1";
                var Target_ID = "1";
                var BOTID = "0";
                var FeedByContactid = $("#customer_applicant").val();
                var MemberContactID = "";
                var VisibilityExceptFriendList = "";
                var VisibilitySpecificFriendList = "";
                var CustomFriendListID = "";
                var Place = "";
                var ObjectSourceID = "2";
                var ActivityID = "0";
                var Place_ID = "";
                var CheckInFlag = "0";
                var isPost = "1";
                UploadTrackImage(FeedID,"Tracks");
                crm_Insert_Feed_PostMedia(FeedChannelID, "0", FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID,
                    FeedByContactid, MemberContactID, "Feelings", VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, "0", Place, "0.00", "0.00",
                    ObjectSourceID, ActivityID, "0", Place_ID, CheckInFlag, "", isPost, FeedID, "", ObjectID);
                
            }
        });
    });


    function pushToAry(name, val) {
        var obj = {};
        obj[name] = val;
        ary.push(obj);
    }
    $scope.EditAlbum = function () {
        $scope.AlbumDetails = this.x;
        var SingleAlbumDetail = $scope.AlbumDetails;
        var FeedChannelPageCategoryID = SingleAlbumDetail.PageCategoryID;
        if (FeedChannelPageCategoryID != "" && FeedChannelPageCategoryID != null && FeedChannelPageCategoryID != undefined) {
            $(".PageCategoryMedia[FeedChannelPageCategoryID='" + FeedChannelPageCategoryID + "']").prop("checked", true);
        }
        var MainLanguagesMedia = SingleAlbumDetail.LanguageID;
        if (MainLanguagesMedia != "" && MainLanguagesMedia != null && MainLanguagesMedia != undefined) {
            $(".MainLanguagesMedia[Languageid='" + MainLanguagesMedia + "']").prop("checked", true);
        }
        var AlbumCategory = SingleAlbumDetail.AlbumCategory;
        if (AlbumCategory != "" && AlbumCategory != null && AlbumCategory != undefined) {
            $(".CategoryMedia[CategoryMedia='" + AlbumCategory + "']").prop("checked", true);
        }
        var IsMovie = SingleAlbumDetail.IsMovie;
        if (IsMovie == "True") {
            $("#IsMovieMediaAlbum").prop("checked", true);
        } else {
            $("#IsMovieMediaAlbum").prop("checked", false);
        }
        var AlbumReleaseDate = SingleAlbumDetail.AlbumReleaseDate;
        if (AlbumReleaseDate != "") {
            AlbumReleaseDate = AlbumReleaseDate.replace("/", " ");
            AlbumReleaseDate = AlbumReleaseDate.replace("/", " ");
            AlbumReleaseDate = AlbumReleaseDate.split(" ");

            AlbumReleaseDate = AlbumReleaseDate[2] + "-" + AlbumReleaseDate[0] + "-" + AlbumReleaseDate[1];
            $("#ReleaseDateMediaAlbum").val(AlbumReleaseDate);
        }

        var OtherLang = SingleAlbumDetail.OtherLanguageIDs;
        if (OtherLang != "") {
            OtherLang = OtherLang.split(",");
            $.each(OtherLang, function (i) {
                $("#OtherLanguageDiv").append("<div class='chip OtherLanguageDiv' value='" + OtherLang[i].OtherLanguageIDs + "' Text=''><i class='close material-icons'> close</i></div>");
            });
        }

        var Genre = SingleAlbumDetail._AlbumMedia2;
        $.each(Genre, function (i) {
            var Type = Genre[i].MediaTagType;
            if (Type == "Genre") {
                $("#MusicGenresMediaDiv").append("<div class='chip MusicGenresMediaDiv' value='" + Genre[i].ArtistID + "' Text='" + Genre[i].Artists + "'>" + Genre[i].Artists + "<i class='close material-icons'> close</i></div>");
            }
            if (Type == "Artist") {
                $("#ArtistMediaDiv").append("<div class='chip ArtistMediaDiv' value='" + Genre[i].ArtistID + "' Text='" + Genre[i].Artists + "'>" + Genre[i].Artists + "<i class='close material-icons'> close</i></div>");
            }
            if (Type == "Music" || Type == "Director") {
                $("#MusicDirectorMediaDiv").append("<div class='chip MusicDirectorMediaDiv' value='" + Genre[i].ArtistID + "' Text='" + Genre[i].Artists + "'>" + Genre[i].Artists + "<i class='close material-icons'> close</i></div>");
            }

        });
    }
    $(document).on('click', "#SaveAlbumMedia", function () {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var AlbumID = $("#AlbumIDMediaAlbum").val();
        var FirstSeasonAlbumID = "";
        var PageCategoryID = $(".PageCategoryMedia:checked").attr("FeedChannelPageCategoryID");
        var AlbumTypeID = $(".MediaAlbumType:checked").attr("AlbumTypeID");
        var AlbumObjectTypeID = $(".MediaObjectType:checked").attr("value");
        var title = $("#AlbumTitleMediaAlbum").val();
        var description = $("#AlbumDescriptionMediaAlbum").val();
        var release_date = $("#ReleaseDateMediaAlbum").val();
        if (release_date != "") {
            release_date = release_date.replace(",", "");
            release_date = release_date.split(" ");
            var index = jQuery.inArray(release_date[0].trim(), month);
            index = index + 1;
            if (index < 10) {
                index = "0" + (index);
            }
            release_date = release_date[2] + "-" + index + "-" + release_date[1];
        }
        var year = $("#YearMediaAlbum").val();
        var IsMovie = $("#IsMovieMediaAlbum").prop("checked");
        if (IsMovie == true) {
            IsMovie = "1";
        }
        else {
            IsMovie = "0";
        }
        var Genres = "";
        $("#MusicGenresMediaDiv").find(".MusicGenresMediaDiv").each(function () {
            if (Genres == "") {
                Genres = $(this).attr("value");
            }
            else {
                Genres = Genres + "," + $(this).attr("value");
            }
        });
        var primary_artists = "";
        var primary_artists_id = "";
        $("#ArtistMediaDiv").find(".ArtistMediaDiv").each(function () {
            if (primary_artists == "") {
                primary_artists = $(this).attr("Text");
            }
            else {
                primary_artists = primary_artists + "," + $(this).attr("Text");
            }
            if (primary_artists_id == "") {
                primary_artists_id = $(this).attr("value");
            }
            else {
                primary_artists_id = primary_artists_id + "," + $(this).attr("value");
            }
        });
        var perma_url = "";
        //var image = $("#AlbumImage1").attr("Path");
        

        var OtherImages = "";

        var Language = $(".MainLanguagesMedia:checked").attr("Description");
        var OtherLanguageIDs = "";
        $("#OtherLanguageDiv").find(".OtherLanguageDiv").each(function () {
            if (OtherLanguageIDs == "") {
                OtherLanguageIDs = $(this).attr("value");
            }
            else {
                OtherLanguageIDs = OtherLanguageIDs + "," + $(this).attr("value");
            }
        });
        var Music = "";
        $("#MusicDirectorMediaDiv").find(".MusicDirectorMediaDiv").each(function () {
            if (Music == "") {
                Music = $(this).attr("Text");
            }
            else {
                Music = Music + "," + $(this).attr("Text");
            }
        });
        var AlbumCategory = $(".CategoryMedia:checked").attr("CategoryMedia");
        var Label = $("#LabelMediaAlbum").val();
        var CopyrightText = $("#CopyrightMediaAlbum").val();
        //var FeedID = get_sequence_FeedID(1);
        //var imageName = $("#AlbumImage1src").attr("name");
        //var image = "/" + FeedID + "/" + imageName;
        //var ObjectID = get_sequence_FeedID(3);
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_media_album",
            data: {
                PageID: PageID, AlbumID: AlbumID, FirstSeasonAlbumID: FirstSeasonAlbumID, PageCategoryID: PageCategoryID, AlbumTypeID: AlbumTypeID, AlbumObjectTypeID: AlbumObjectTypeID,
                title: title, description: description, year: year, release_date: release_date, primary_artists: primary_artists, primary_artists_id: primary_artists_id, perma_url: perma_url,
                image: "", OtherImages: OtherImages, IsMovie: IsMovie, Language: Language, OtherLanguageIDs: OtherLanguageIDs, Music: Music, AlbumCategory: AlbumCategory, Label: Label,
                CopyrightText: CopyrightText, OtherTagValueIDs: Genres
            },
            async: false,
            success: function (response) {
                $("#media_newalbum").modal("close");
                UploadTrackImage(response,"Album");
            }
        });
    });
    $(document).on('click', ".SetValuesSeasonMedia", function () {
        var AlbumID = $(this).attr("FeedAlbumID");
        var FirstSeasonAlbumID = $(this).attr("FirstSeasonAlbumID");
        var PageCategoryID = $(this).attr("PageCategoryID");
        var Languageid = $(this).attr("Languageid");

        $("#SaveAlbumSeasonMedia").attr("AlbumID", AlbumID);
        $("#SaveAlbumSeasonMedia").attr("FirstSeasonAlbumID", FirstSeasonAlbumID);
        $("#SaveAlbumSeasonMedia").attr("PageCategoryID", PageCategoryID);
        $("#SaveAlbumSeasonMedia").attr("Languageid", Languageid);
        $("#MusicGenresMediaDiv").html("");
    });
    $scope.EditSeason = function () {
        $scope.SeasonDetails = this.y;
        var SingleSeasonDetail = $scope.SeasonDetails;

        var AlbumReleaseDate = SingleSeasonDetail.AlbumReleaseDate;
        if (AlbumReleaseDate != "") {
            AlbumReleaseDate = AlbumReleaseDate.replace("/", " ");
            AlbumReleaseDate = AlbumReleaseDate.replace("/", " ");
            AlbumReleaseDate = AlbumReleaseDate.split(" ");
            AlbumReleaseDate = AlbumReleaseDate[2] + "-" + AlbumReleaseDate[0] + "-" + AlbumReleaseDate[1];
            $("#SeasonReleaseDateMediaAlbum").val(AlbumReleaseDate);
        }
        var Genre = SingleSeasonDetail._AlbumMedia2;
        $.each(Genre, function (i) {
            var Type = Genre[i].MediaTagType;
            if (Type == "Genre") {
                $("#MusicGenresMediaDiv").append("<div class='chip MusicGenresMediaDiv' value='" + Genre[i].ArtistID + "' Text='" + Genre[i].Artists + "'>" + Genre[i].Artists + "<i class='close material-icons'> close</i></div>");
            }
            if (Type == "Artist") {
                $("#ArtistMediaDiv").append("<div class='chip ArtistMediaDiv' value='" + Genre[i].ArtistID + "' Text='" + Genre[i].Artists + "'>" + Genre[i].Artists + "<i class='close material-icons'> close</i></div>");
            }
            if (Type == "Music" || Type == "Director") {
                $("#MusicDirectorMediaDiv").append("<div class='chip MusicDirectorMediaDiv' value='" + Genre[i].ArtistID + "' Text='" + Genre[i].Artists + "'>" + Genre[i].Artists + "<i class='close material-icons'> close</i></div>");
            }

        });
    }

    $(document).on('click', "#SaveAlbumSeasonMedia", function () {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var AlbumID = $(this).attr("AlbumID");
        var FirstSeasonAlbumID = $(this).attr("FirstSeasonAlbumID");
        var PageCategoryID = $(this).attr("PageCategoryID");
        var AlbumTypeID = "4";
        var AlbumObjectTypeID = "13";
        var title = $("#SeasonTitleMediaAlbum").val();
        var description = $("#SeasonDescriptionMediaAlbum").val();
        var release_date = $("#SeasonReleaseDateMediaAlbum").val();
        if (release_date != "") {
            release_date = release_date.replace(",", "");
            release_date = release_date.split(" ");
            var index = jQuery.inArray(release_date[0].trim(), month);
            index = index + 1;
            if (index < 10) {
                index = "0" + (index);
            }
            release_date = release_date[2] + "-" + index + "-" + release_date[1];
        }
        var year = "";
        var IsMovie = "0";
        var Genres = "";
        $("#MusicGenresMediaDiv").find(".MusicGenresMediaDiv").each(function () {
            if (Genres == "") {
                Genres = $(this).attr("value");
            }
            else {
                Genres = Genres + "," + $(this).attr("value");
            }
        });
        var primary_artists = "";
        var primary_artists_id = "";
        $("#ArtistMediaDiv").find(".ArtistMediaDiv").each(function () {
            if (primary_artists == "") {
                primary_artists = $(this).attr("Text");
            }
            else {
                primary_artists = primary_artists + "," + $(this).attr("Text");
            }
            if (primary_artists_id == "") {
                primary_artists_id = $(this).attr("value");
            }
            else {
                primary_artists_id = primary_artists_id + "," + $(this).attr("value");
            }
        });
        var perma_url = "";
        //var image = $("#AlbumSeasonImage1").attr("Path");
        
        var OtherImages = "";

        var Language = $(this).attr("Languageid");
        var OtherLanguageIDs = "";

        var Music = "";
        $("#MusicDirectorMediaDiv").find(".MusicDirectorMediaDiv").each(function () {
            if (Music == "") {
                Music = $(this).attr("Text");
            }
            else {
                Music = Music + "," + $(this).attr("Text");
            }
        });
        var AlbumCategory = "Album";
        var Label = "";
        var CopyrightText = "";
        //var FeedID = get_sequence_FeedID(1);
        //var imageName = $("#AlbumSeasonImage1src").attr("name");
        //var image = "/" + FeedID + "/" + imageName;
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_media_album",
            data: {
                PageID: PageID, AlbumID: AlbumID, FirstSeasonAlbumID: FirstSeasonAlbumID, PageCategoryID: PageCategoryID, AlbumTypeID: AlbumTypeID, AlbumObjectTypeID: AlbumObjectTypeID,
                title: title, description: description, year: year, release_date: release_date, primary_artists: primary_artists, primary_artists_id: primary_artists_id, perma_url: perma_url,
                image: "", OtherImages: OtherImages, IsMovie: IsMovie, Language: Language, OtherLanguageIDs: OtherLanguageIDs, Music: Music, AlbumCategory: AlbumCategory, Label: Label,
                CopyrightText: CopyrightText, OtherTagValueIDs: Genres
            },
            async: false,
            success: function (response) {
                $("#media_newseason").modal("close");
                UploadTrackImage(response, "AlbumSeason");
            }
        });
    });
    $scope.EditPlayList = function () {
        $scope.PlayListDetails = this.x;
        $("#SavePlaylistMedia").attr("Mode", "Edit");
        var SinglePlayListDetail = $scope.PlayListDetails;
        var FeedChannelPageCategoryID = SinglePlayListDetail.PageCategoryID;
        if (FeedChannelPageCategoryID != "" && FeedChannelPageCategoryID != null && FeedChannelPageCategoryID != undefined) {
            $(".PageCategoryMedia[FeedChannelPageCategoryID='" + FeedChannelPageCategoryID + "']").prop("checked", true);
        }
        var MainLanguagesMedia = SinglePlayListDetail.LanguageID;
        if (MainLanguagesMedia != "" && MainLanguagesMedia != null && MainLanguagesMedia != undefined) {
            $(".MainLanguagesMedia[Languageid='" + MainLanguagesMedia + "']").prop("checked", true);
        }
        var AlbumCategory = SinglePlayListDetail.AlbumCategory;
        if (AlbumCategory != "" && AlbumCategory != null && AlbumCategory != undefined) {
            $(".CategoryMedia[CategoryMedia='" + AlbumCategory + "']").prop("checked", true);
        }
        var IsMovie = SinglePlayListDetail.IsMovie;
        if (IsMovie == "True") {
            $("#IsMovieMediaPlaylist").prop("checked", true);
        } else {
            $("#IsMovieMediaPlaylist").prop("checked", false);
        }
        var AlbumReleaseDate = SinglePlayListDetail.AlbumReleaseDate;
        if (AlbumReleaseDate != "") {
            AlbumReleaseDate = AlbumReleaseDate.replace("/", " ");
            AlbumReleaseDate = AlbumReleaseDate.replace("/", " ");
            AlbumReleaseDate = AlbumReleaseDate.split(" ");

            AlbumReleaseDate = AlbumReleaseDate[2] + "-" + AlbumReleaseDate[0] + "-" + AlbumReleaseDate[1];
            $("#ReleaseDateMediaPlaylist").val(AlbumReleaseDate);
        }

        var OtherLang = SinglePlayListDetail.OtherLanguageIDs;
        if (OtherLang != "") {
            OtherLang = OtherLang.split(",");
            $.each(OtherLang, function (i) {
                $("#OtherLanguageDiv").append("<div class='chip OtherLanguageDiv' value='" + OtherLang[i].OtherLanguageIDs + "' Text=''><i class='close material-icons'> close</i></div>");
            });
        }
        var Genre = SinglePlayListDetail._AlbumMedia2;
        $.each(Genre, function (i) {
            var Type = Genre[i].MediaTagType;
            if (Type == "Genre") {
                $("#MusicGenresMediaDiv").append("<div class='chip MusicGenresMediaDiv' value='" + Genre[i].ArtistID + "' Text='" + Genre[i].Artists + "'>" + Genre[i].Artists + "<i class='close material-icons'> close</i></div>");
            }
            if (Type == "Artist") {
                $("#ArtistMediaDiv").append("<div class='chip ArtistMediaDiv' value='" + Genre[i].ArtistID + "' Text='" + Genre[i].Artists + "'>" + Genre[i].Artists + "<i class='close material-icons'> close</i></div>");
            }
            if (Type == "Music" || Type == "Director") {
                $("#MusicDirectorMediaDiv").append("<div class='chip MusicDirectorMediaDiv' value='" + Genre[i].ArtistID + "' Text='" + Genre[i].Artists + "'>" + Genre[i].Artists + "<i class='close material-icons'> close</i></div>");
            }
        });
    }
    $(document).on('click', "#SavePlaylistMedia", function () {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var AlbumID = $("#PlaylistIDMediaAlbum").val();
        var PageCategoryID = $(".PageCategoryMedia:checked").attr("FeedChannelPageCategoryID");
        var AlbumTypeID = $(".MediaAlbumType:checked").attr("AlbumTypeID");
        var AlbumObjectTypeID = $(".MediaObjectType:checked").attr("value");
        var title = $("#PlaylistTitleMediaAlbum").val();
        var description = $("#PlaylistDescriptionMediaAlbum").val();
        var release_date = $("#ReleaseDateMediaPlaylist").val();
        if (release_date == "") {
            M.toast({ html: "select Release Date." }, 1000);
        }
        else {
            release_date = release_date.replace(",", "");
            release_date = release_date.split(" ");
            var index = jQuery.inArray(release_date[0].trim(), month);
            index = index + 1;
            if (index < 10) {
                index = "0" + (index);
            }
            release_date = release_date[2] + "-" + index + "-" + release_date[1];
        }
        var year = $("#YearMediaPlaylist").val();
        var IsMovie = $("#IsMovieMediaPlaylist").prop("checked");
        if (IsMovie == true) {
            IsMovie = "1";
        }
        else {
            IsMovie = "0";
        }
        var Genres = "";
        $("#MusicGenresMediaDiv").find(".MusicGenresMediaDiv").each(function () {
            if (Genres == "") {
                Genres = $(this).attr("value");
            }
            else {
                Genres = Genres + "," + $(this).attr("value");
            }
        });
        var primary_artists = "";
        var primary_artists_id = "";
        $("#ArtistMediaDiv").find(".ArtistMediaDiv").each(function () {
            if (primary_artists == "") {
                primary_artists = $(this).attr("Text");
            }
            else {
                primary_artists = primary_artists + "," + $(this).attr("Text");
            }
            if (primary_artists_id == "") {
                primary_artists_id = $(this).attr("value");
            }
            else {
                primary_artists_id = primary_artists_id + "," + $(this).attr("value");
            }
        });
        var perma_url = "";
        var Language = $(".MainLanguagesMedia:checked").attr("Languageid");
        var OtherLanguageIDs = "";
        $("#OtherLanguageDiv").find(".OtherLanguageDiv").each(function () {
            if (OtherLanguageIDs == "") {
                OtherLanguageIDs = $(this).attr("value");
            }
            else {
                OtherLanguageIDs = OtherLanguageIDs + "," + $(this).attr("value");
            }
        });
        var Music = "";
        $("#MusicDirectorMediaDiv").find(".MusicDirectorMediaDiv").each(function () {
            if (Music == "") {
                Music = $(this).attr("value");
            }
            else {
                Music = Music + "," + $(this).attr("value");
            }
        });
        var AlbumCategory = $(".CategoryMedia:checked").attr("CategoryMedia");
        var OtherImages = "";
       // var image = $("#PlaylistImage1").attr("Path");
        var Label = $("#LabelMediaPlaylist").val();
        var CopyrightText = $("#CopyrightMediaPlaylist").val();
        var FirstSeasonAlbumID = "";
        //var FeedID = get_sequence_FeedID(1);
        //var imageName = $("#PlaylistImage1src").attr("name");
        //var image = "/" + FeedID + "/" + imageName;
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_media_album",
            data: {
                PageID: PageID, AlbumID: AlbumID, FirstSeasonAlbumID: FirstSeasonAlbumID, PageCategoryID: PageCategoryID, AlbumTypeID: AlbumTypeID, AlbumObjectTypeID: AlbumObjectTypeID,
                title: title, description: description, year: year, release_date: release_date, primary_artists: primary_artists, primary_artists_id: primary_artists_id, perma_url: perma_url,
                image: "", OtherImages: OtherImages, IsMovie: IsMovie, Language: Language, OtherLanguageIDs: OtherLanguageIDs, Music: Music, AlbumCategory: AlbumCategory, Label: Label,
                CopyrightText: CopyrightText, OtherTagValueIDs: Genres
            },
            async: false,
            success: function (response) {
                $("#media_newPlaylist").modal("close");
                UploadTrackImage(response, "PlayList");
            }
        });
    });
    $(document).on('click', "#SaveTrackPlaylistMedia", function () {
        var PlaylistID = $(this).attr("PlaylistID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
        var AlbumTypeID = "4";
        if (FeedChannelPageTypeID == "14") {
            AlbumTypeID = "6";
        }
        else {
            AlbumTypeID = "4";
        }
        $(".TrackAddforPlaylistMedia:checked").each(function () {
            var FeedID = $(this).attr("TrackFeedID");
            AddTrackMediaPlaylist(LoginFeedChannelID, PlaylistID, FeedID, "Add", AlbumTypeID, "", "0", "0");
        });
        $("#media_addplaylist").modal("close");
        M.toast({ html: "Added in playlist" }, 1000);

    });

    $(document).on('click', ".GoForDelete", function () {
        var TrackFeedID = $(this).attr("TrackFeedID");
        var ObjectID = $(this).attr("ObjectID");
        var FeedAlbumID = $(this).attr("FeedAlbumID");
        $("#DeleteTrackPlaylistMedia").attr("FeedAlbumID", FeedAlbumID);
        $("#DeleteTrackPlaylistMedia").attr("TrackFeedID", TrackFeedID);
        $("#DeleteTrackPlaylistMedia").attr("ObjectID", ObjectID);
        $("#DeleteTrackAlbumMedia").attr("FeedAlbumID", FeedAlbumID);
        $("#DeleteTrackAlbumMedia").attr("TrackFeedID", TrackFeedID);
        $("#DeleteTrackAlbumMedia").attr("ObjectID", ObjectID);
    });
    $(document).on('click', "#DeleteTrackPlaylistMedia", function () {
        var PlaylistID = $(this).attr("FeedAlbumID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
        var AlbumTypeID = "4";
        if (FeedChannelPageTypeID == "14") {
            AlbumTypeID = "6";
        }
        else {
            AlbumTypeID = "4";
        }
        var FeedID = $(this).attr("TrackFeedID");
        var ObjectID = $(this).attr("ObjectID");
        AddTrackMediaPlaylist(LoginFeedChannelID, PlaylistID, FeedID, "Delete", AlbumTypeID, "", "0", ObjectID);
        $("#media_addplaylist").modal("close");
        M.toast({ html: "Delete from playlist" }, 1000);
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "1", "0", "0", "", "0", PlaylistID, "0", "0", "0", "0", "1", "20");
    });
    $(document).on('click', "#DeleteTrackAlbumMedia", function () {
        var FeedAlbumID = $(this).attr("FeedAlbumID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
        var AlbumTypeID = "4";
        if (FeedChannelPageTypeID == "14") {
            AlbumTypeID = "6";
        }
        else {
            AlbumTypeID = "4";
        }
        var FeedID = $(this).attr("TrackFeedID");
        var ObjectID = $(this).attr("ObjectID");
        AddTrackMediaPlaylist(LoginFeedChannelID, FeedAlbumID, FeedID, "Delete", AlbumTypeID, "", "0", ObjectID);
        $("#media_addplaylist").modal("close");
        M.toast({ html: "Delete from playlist" }, 1000);
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "1", "0", "0", "", FeedAlbumID, "0", "0", "0", "0", "0", "1", "10");
    });
    function AddTrackMediaPlaylist(FeedChannelID, AlbumID, FeedID, ActionType, AlbumTypeiD, OldAlbumID, ContributorFeedChannelID, ObjectID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Album_Objects",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, FeedID: FeedID, ObjectID: ObjectID, ActionType: ActionType, AlbumTypeiD: AlbumTypeiD, OldAlbumID: OldAlbumID, ContributorFeedChannelID: ContributorFeedChannelID },
            success: function (response) {
            }
        })
    }
    $(document).on('click', ".GoforDeleteArtist", function () {
        var ArtistID = $(this).attr("ArtistID");
        $("#DeleteArtistMedia").attr("ArtistID", ArtistID);
    });
    $(document).on('click', "#DeleteArtistMedia", function () {
        var ArtistID = $(this).attr("ArtistID");
        crm_delete_feed_media_elements("", "0", "", ArtistID);
    });
    $(document).on('click', ".GoforDeletePlaylistandAlbum", function () {
        var AlbumID = $(this).attr("AlbumID");
        var SeasonID = $(this).attr("SeasonID");
        $("#DeletePlaylistMedia").attr("AlbumID", AlbumID);
        $("#DeletePlaylistMedia").attr("SeasonID", SeasonID);

    });
    $(document).on('click', "#DeletePlaylistMediaAndAlbum", function () {
        var AlbumID = $(this).attr("AlbumID");
        var SeasonID = $(this).attr("SeasonID");
        crm_delete_feed_media_elements(AlbumID, SeasonID, "", "");
    });
    function crm_delete_feed_media_elements(AlbumID, SeasonID, TrackID, ArtistID) {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_delete_feed_media_elements",
            data: { PageID: PageID, AlbumID: AlbumID, SeasonID: SeasonID, TrackID: TrackID, ArtistID: ArtistID },
            success: function (response) {
                if (response == "-1") {
                    M.toast({ html: "Cannot Delete. Track Exists" }, 1000);
                }
                else {
                    M.toast({ html: "Deleted" }, 1000);
                }
            }
        });
    }
    $(document).on('click', ".GoForDeleteSpotlightContent", function () {
        var AlbumID = $(this).attr("AlbumID");
        var SeasonID = $(this).attr("SeasonID");
        var SectionID = $(this).attr("SectionID");
        var TrackID = $(this).attr("TrackID");
        $("#DeleteSpotlightContent").attr("AlbumID", AlbumID);
        $("#DeleteSpotlightContent").attr("SeasonID", SeasonID);
        $("#DeleteSpotlightContent").attr("SectionID", SectionID);
        $("#DeleteSpotlightContent").attr("TrackID", TrackID);
    });
    $(document).on('click', "#DeleteSpotlight", function () {
        var SectionID = $(this).attr("SectionID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var ActionType = "Delete";
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        SaveSpotight(ActionType, PageID, SectionID, "", "", "", "", "", "", "", "0", "0", "0");
        M.toast({ html: "Deleted" }, 1000);
        setTimeout(function () {
            crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "0", "0", "1", "", "0", "0", "0", "0", "0", "0", "1", "20");
        }, 1000);
    });
    $(document).on('click', "#DeleteSpotlightContent", function () {
        var AlbumID = $(this).attr("AlbumID");
        var SeasonID = $(this).attr("SeasonID");
        var SectionID = $(this).attr("SectionID");
        var TrackID = $(this).attr("TrackID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
        var AlbumTypeID = "4";
        if (FeedChannelPageTypeID == "14") {
            AlbumTypeID = "6";
        }
        else {
            AlbumTypeID = "4";
        }
        var ActionType = "Delete Content";
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        SaveSpotight(ActionType, PageID, SectionID, "", "", "", "", "", "", "", AlbumID, SeasonID, TrackID);
        M.toast({ html: "Deleted" }, 1000);
        setTimeout(function () {
            crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "0", "0", "1", "", "0", "0", SectionID, "0", "0", "0", "1", "20");
        }, 1000);
    });
    $scope.EditSpotlight = function () {
        $scope.SpotlightDetails = this.x;
        var SectionID = $scope.SpotlightDetails.SectionID;
        $("#SaveSpotlightMedia").attr("SectionID", SectionID);
        $("#SaveSpotlightMedia").attr("Mode", "Edit");
        var Active = $scope.SpotlightDetails.Active;
        if (Active == "True") {
            $("#ActiveSpotlight").prop("checked", true);
        } else {
            $("#ActiveSpotlight").prop("checked", false);
        }
        var SectionResultTypeID = $scope.SpotlightDetails.SectionResultTypeID;
        if (SectionResultTypeID == "1" || SectionResultTypeID == "2" || SectionResultTypeID == "3") {
            $(".SpotLightTypeMedia[Value='" + SectionResultTypeID + "']").prop("checked", true);
        }
    }
    $(document).on('click', "#SaveSpotlightMedia", function () {
        var ActionType = "insert";
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var SectionID = "0";
        var Mode = $(this).attr("Mode");
        if (Mode == "Edit") {
            SectionID = $(this).attr("SectionID");
        }
        var SectionName = $("#SpotlightTitleMedia").val();
        var SortOrder = $("#SortOrderSpotlight").val();
        var SectionResultTypeID = $(".SpotLightTypeMedia:checked").attr("Value");
        var Active = $("#ActiveSpotlight").prop("checked");
        if (Active == true) {
            Active = "1";
        }
        else {
            Active = "0";
        }
        var SectionImage = $("#SpotlightImage1").attr("Path");
        var OtherImages = "";
        var FeedObjectAccessTypeID = "1";
        SaveSpotight(ActionType, PageID, SectionID, SectionName, SortOrder, SectionResultTypeID, SectionImage, OtherImages, Active, FeedObjectAccessTypeID, "", "", "");
        $("#media_add_editspotlight").modal("close");
        $("#SpotlightTitleMedia").val("");
        $("#SortOrderSpotlight").val("");
        $("#SpotlightImage1").attr("Path", "");
        $("#SpotlightImage1").prev().attr("src", "");
    });
    $(document).on('click', "#SaveTrackSpotlightMedia", function () {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var SectionID = $("#SaveTrackSpotlightMedia").attr("SectionID");
        var SectionResultTypeID = $("#SaveTrackSpotlightMedia").attr("SectionResultTypeID");
        var ActionType = "Insert Content";
        var SeasonID = "0";
        if (SectionResultTypeID == "2") {
            $(".TrackSpotlight").find(".TrackAddforSpotlightMedia:checked").each(function () {
                var TrackID = $(this).attr("TrackID");
                var AlbumID = "";
                SaveSpotight(ActionType, PageID, SectionID, "", "", "", "", "", "", "", AlbumID, SeasonID, TrackID);
            });
        }
        else if (SectionResultTypeID == "1") {
            $(".AlbumSpotlight").find(".TrackAddforSpotlightMedia:checked").each(function () {
                var TrackID = "";
                var AlbumID = $(this).attr("AlbumID");
                SaveSpotight(ActionType, PageID, SectionID, "", "", "", "", "", "", "", AlbumID, SeasonID, TrackID);
            });
        }
        else if (SectionResultTypeID == "3") {
            $(".PlayListSpotlight").find(".TrackAddforSpotlightMedia:checked").each(function () {
                var TrackID = "";
                var AlbumID = $(this).attr("AlbumID");
                SaveSpotight(ActionType, PageID, SectionID, "", "", "", "", "", "", "", AlbumID, SeasonID, TrackID);
            });
        }
        M.toast({ html: "Added" }, 1000);
    });
    $(document).on("click", ".BindSpotlightDetails", function (e) {
        var SectionID = $(this).attr("SectionID");
        var SectionResultTypeID = $(this).attr("SectionResultTypeID");
        var SpotlightType = $(this).attr("SpotlightType");
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var SearchTextArtist = "";
        var Title = $(this).attr("SectionName");
        $(".AddSpotlightDetails").attr("SectionResultTypeID", SectionResultTypeID);
        $("#SaveTrackSpotlightMedia").attr("SectionResultTypeID", SectionResultTypeID);
        $("#SaveTrackSpotlightMedia").attr("SectionID", SectionID);
        $(".Spotlightheadertitle").html(Title + "- Select " + SpotlightType);
        crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "0", "0", "1", SearchTextArtist, "0", "0", SectionID, "0", "0", "0", "1", "20");
    });
    $(document).on("click", ".AddSpotlightDetails", function (e) {
        var SectionResultTypeID = $(this).attr("SectionResultTypeID");
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (SectionResultTypeID == "2") {//track
            crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "1", "0", "0", "", "0", "0", "0", "0", "0", "0");
            $(".TrackSpotlight").removeClass("hide");
            $(".AlbumSpotlight").addClass("hide");
            $(".PlayListSpotlight").addClass("hide");
        }
        else if (SectionResultTypeID == "1") {//album
            crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "1", "0", "0", "0", "0", "", "0", "0", "0", "0", "0", "0");
            $(".TrackSpotlight").addClass("hide");
            $(".AlbumSpotlight").removeClass("hide");
            $(".PlayListSpotlight").addClass("hide");
        }
        else if (SectionResultTypeID == "3") {//Playlist
            crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "0", "1", "0", "", "0", "0", "0", "0", "0", "0");
            $(".TrackSpotlight").addClass("hide");
            $(".AlbumSpotlight").addClass("hide");
            $(".PlayListSpotlight").removeClass("hide");
        }
    });
    function SaveSpotight(ActionType, PageID, SectionID, SectionName, SortOrder, SectionResultTypeID, SectionImage, OtherImages, Active, FeedObjectAccessTypeID, AlbumID, SeasonID, TrackID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_media_spotlight",
            data: {
                ActionType: ActionType, PageID: PageID, SectionID: SectionID, SectionName: SectionName, SortOrder: SortOrder, SectionResultTypeID: SectionResultTypeID,
                SectionImage: SectionImage, OtherImages: OtherImages, Active: Active, FeedObjectAccessTypeID: FeedObjectAccessTypeID, AlbumID: AlbumID, SeasonID: SeasonID, TrackID: TrackID
            },
            async: false,
            success: function (response) {
                //var ArtistPageID = response;
                //UploadImageArtist(ArtistPageID);
            }
        });
    }
    $(document).on('change', "#SpotlightImage1", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#SpotlightImage1").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#SpotlightImage1src").attr("src", URL.createObjectURL(files[0]));
            $("#SpotlightImage1src").attr("name", name);
        });
        //var fileUpload = $(this).get(0);
        //var files = fileUpload.files;
        //var name = files[0].name;
        //$(this).prev().attr("src", URL.createObjectURL(files[0]));
        //if (window.FormData !== undefined) {
        //    var FolderPath = "SpotLight";
        //    var Image = "/" + FolderPath + "/" + name;
        //    $("#SpotlightImage1").attr("Path", Image);
        //    // Create FormData object
        //    var fileData = new FormData();
        //    // Looping over all files and add it to FormData object
        //    for (var i = 0; i < files.length; i++) {
        //        fileData.append(files[i].name, files[i]);
        //    }
        //    $.ajax({
        //        cache: false,
        //        type: "POST",
        //        url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath,
        //        data: fileData,
        //        processData: false,
        //        contentType: false,
        //        complete: function (response) {
        //        }
        //    });
        //}
    });
    $(document).on('change', "#PlaylistImage1", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#PlaylistImage1").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#PlaylistImage1src").attr("src", URL.createObjectURL(files[0]));
            $("#PlaylistImage1src").attr("name", name);
        });
        //var fileUpload = $(this).get(0);
        //var files = fileUpload.files;
        //var name = files[0].name;
        //$(this).prev().attr("src", URL.createObjectURL(files[0]));
        //if (window.FormData !== undefined) {
        //    var FolderPath = "Playlist";
        //    var Image = "/" + FolderPath + "/" + name;
        //    $("#PlaylistImage1").attr("Path", Image);
        //    // Create FormData object
        //    var fileData = new FormData();
        //    // Looping over all files and add it to FormData object
        //    for (var i = 0; i < files.length; i++) {
        //        fileData.append(files[i].name, files[i]);
        //    }
        //    $.ajax({
        //        cache: false,
        //        type: "POST",
        //        url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath,
        //        data: fileData,
        //        processData: false,
        //        contentType: false,
        //        complete: function (response) {
        //        }
        //    });
        //}
    });
    $(document).on('change', "#ArtistFile1", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#ArtistFile1").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#ArtistFile1Image").attr("src", URL.createObjectURL(files[0]));
            $("#ArtistFile1Image").attr("name", name);
        });
        //var fileUpload = $("#ArtistFile1").get(0);
        //var files = fileUpload.files;
        //var name = files[0].name;
        //$("#ArtistFile1Image").attr("src", URL.createObjectURL(files[0]));
        //if (window.FormData !== undefined) {
        //    var FolderPath = "ArtistImage";
        //    var Image = "/" + FolderPath + "/" + name;
        //    $("#ArtistFile1").attr("Path", Image);
        //    // Create FormData object
        //    var fileData = new FormData();
        //    // Looping over all files and add it to FormData object
        //    for (var i = 0; i < files.length; i++) {
        //        fileData.append(files[i].name, files[i]);
        //    }
        //    $.ajax({
        //        cache: false,
        //        type: "POST",
        //        url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath,
        //        data: fileData,
        //        processData: false,
        //        contentType: false,
        //        complete: function (response) {
        //        }
        //    });
        //}
    });
    function UploadTrackImage(FeedID, From) {
        var fileUpload = "";
        if (From == "Album") {
            fileUpload = $("#AlbumImage1").get(0);
        }
        else if (From == "PlayList") {
            fileUpload = $("#PlaylistImage1").get(0);
        }
        else if (From == "Tracks") {
            fileUpload = $("#TrackImage1").get(0);
        }
        else if (From == "AlbumSeason"){
            fileUpload = $("#AlbumSeasonImage1").get(0);
        }
        var files = fileUpload.files;
        var name = files[0].name;
        //$("#TrackImage1src").attr("src", URL.createObjectURL(files[0]));
        if (window.FormData !== undefined) {
            //var FolderPath = "TrackImage";
            //var Image = "/" + FolderPath + "/" + name;
            //$("#TrackImage1").attr("Path", Image);
            // Create FormData object
            var fileData = new FormData();
            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }
            $.ajax({
                cache: false,
                type: "POST",
                url: "/workplace/SendFileToFTP?FolderPath=" + FeedID,
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    var url = response;
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        FeedObjectTypeID = "31";
                        crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", "0.0");
                    });
                }
            });
        }
    }
    $(document).on('change', "#TrackImage1", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#TrackImage1").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#TrackImage1src").attr("src", URL.createObjectURL(files[0]));
            $("#TrackImage1src").attr("name", name);
        });
        //if (window.FormData !== undefined) {
        //    var FolderPath = "TrackImage";
        //    var Image = "/" + FolderPath + "/" + name;
        //    $("#TrackImage1").attr("Path", Image);
        //    // Create FormData object
        //    var fileData = new FormData();
        //    // Looping over all files and add it to FormData object
        //    for (var i = 0; i < files.length; i++) {
        //        fileData.append(files[i].name, files[i]);
        //    }
        //    $.ajax({
        //        cache: false,
        //        type: "POST",
        //        url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath,
        //        data: fileData,
        //        processData: false,
        //        contentType: false,
        //        complete: function (response) {
        //        }
        //    });
        //}
    });
    $(document).on('change', "#AlbumImage1", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#AlbumImage1").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#AlbumImage1src").attr("src", URL.createObjectURL(files[0]));
            $("#AlbumImage1src").attr("name", name);
        });

        //var fileUpload = $("#AlbumImage1").get(0);
        //var files = fileUpload.files;
        //var name = files[0].name;
        //$("#AlbumImage1src").attr("src", URL.createObjectURL(files[0]));
        //if (window.FormData !== undefined) {
        //    var FolderPath = "AlbumImage";
        //    var Image = "/" + FolderPath + "/" + name;
        //    $("#AlbumImage1").attr("Path", Image);
        //    // Create FormData object
        //    var fileData = new FormData();
        //    // Looping over all files and add it to FormData object
        //    for (var i = 0; i < files.length; i++) {
        //        fileData.append(files[i].name, files[i]);
        //    }
        //    $.ajax({
        //        cache: false,
        //        type: "POST",
        //        url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath,
        //        data: fileData,
        //        processData: false,
        //        contentType: false,
        //        complete: function (response) {
        //        }
        //    });
        //}
    });
    $(document).on('change', "#AlbumSeasonImage1", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#AlbumSeasonImage1").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#AlbumSeasonImage1src").attr("src", URL.createObjectURL(files[0]));
            $("#AlbumSeasonImage1src").attr("name", name);
        });
        //var fileUpload = $("#AlbumSeasonImage1").get(0);
        //var files = fileUpload.files;
        //var name = files[0].name;
        //$("#AlbumSeasonImage1src").attr("src", URL.createObjectURL(files[0]));
        //if (window.FormData !== undefined) {
        //    var FolderPath = "SeasonImage";
        //    var Image = "/" + FolderPath + "/" + name;
        //    $("#AlbumSeasonImage1").attr("Path", Image);
        //    // Create FormData object
        //    var fileData = new FormData();
        //    // Looping over all files and add it to FormData object
        //    for (var i = 0; i < files.length; i++) {
        //        fileData.append(files[i].name, files[i]);
        //    }
        //    $.ajax({
        //        cache: false,
        //        type: "POST",
        //        url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath,
        //        data: fileData,
        //        processData: false,
        //        contentType: false,
        //        complete: function (response) {
        //        }
        //    });
        //}
    });
    

    $("#media_addplaylist").scroll(function (e) {
        var windowheight = $(this).height();
        var documentheight = $(this).find("#AddTracksDiv").height();
        var scrolltop = $(this).scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("#media_addplaylist").addClass("bottomloader");
            var PageNo = $("#AddTracksDiv").find(".AddTracksDiv").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            if (CountLoad == 0) {
                crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "1", "0", "0", "", "0", "0", "0", "0", "0", "0", PageNo, "10");
                CountLoad = PageNo;
            }
            if (CountLoad != PageNo) {
                crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "1", "0", "0", "", "0", "0", "0", "0", "0", "0", PageNo, "10");
                CountLoad = PageNo;
            }
            $("#media_addplaylist").removeClass("bottomloader");
        } else {
            $("#media_addplaylist").removeClass("bottomloader");
        }
    });
    $("#media_curated_addSpotlight").scroll(function (e) {

        var windowheight = $(this).height();
        var documentheight = "";
        var SectionResultTypeID = $("#SaveTrackSpotlightMedia").attr("SectionResultTypeID");
        if (SectionResultTypeID == "1") {
            documentheight = $(this).find(".AlbumSpotlight").height();
        }
        else if (SectionResultTypeID == "2") {
            documentheight = $(this).find(".TrackSpotlight").height();
        }
        else if (SectionResultTypeID == "3") {
            documentheight = $(this).find(".PlayListSpotlight").height();
        }
        var scrolltop = $(this).scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("#media_curated_addSpotlight").addClass("bottomloader");
            var PageNo = "";
            var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            if (SectionResultTypeID == "1") {
                PageNo = $(".AlbumSpotlight").find(".AlbumSpotlightPage").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (CountLoad == 0) {
                    crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "1", "0", "0", "0", "0", "", "0", "0", "0", "0", "0", "0", PageNo, "10");
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "1", "0", "0", "0", "0", "", "0", "0", "0", "0", "0", "0", PageNo, "10");
                    CountLoad = PageNo;
                }
            }
            else if (SectionResultTypeID == "2") {
                PageNo = $(".TrackSpotlight").find(".TrackSpotlightPage").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (CountLoad == 0) {
                    crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "1", "0", "0", "", "0", "0", "0", "0", "0", "0", PageNo, "10");
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "1", "0", "0", "", "0", "0", "0", "0", "0", "0", PageNo, "10");
                    CountLoad = PageNo;
                }
            }
            else if (SectionResultTypeID == "3") {
                PageNo = $(".PlayListSpotlight").find(".PlayListSpotlightPage").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (CountLoad == 0) {
                    crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "0", "1", "0", "", "0", "0", "0", "0", "0", "0", PageNo, "10");
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "0", "1", "0", "", "0", "0", "0", "0", "0", "0", PageNo, "10");
                    CountLoad = PageNo;
                }
            }
            $("#media_curated_addSpotlight").removeClass("bottomloader");
        } else {
            $("#media_curated_addSpotlight").removeClass("bottomloader");
        }
    });
    var CountArtist = 0;
    var CountPlaylist = 0;

    $("#ArtistDivHeight").scroll(function (e) {

        var windowheight = $(this).height();
        var documentheight = $(this).find(".ArtistDivContentHeight").height();
        var scrolltop = $(this).scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("#ArtistDivHeight").addClass("bottomloader");
            var PageNo = $(".ArtistDivContentHeight").find(".ArtistPageNo").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            var SearchText = $("#TextSearchArtist").val();
            if (CountArtist == 0) {
                crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "1", "0", "0", "0", "0", "0", SearchText, "0", "0", "0", "0", "0", "0", PageNo, "10");
                CountArtist = PageNo;
            }
            if (CountArtist != PageNo) {
                crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "1", "0", "0", "0", "0", "0", SearchText, "0", "0", "0", "0", "0", "0", PageNo, "10");
                CountArtist = PageNo;
            }
            $("#ArtistDivHeight").removeClass("bottomloader");
        } else {
            $("#ArtistDivHeight").removeClass("bottomloader");
        }
    });
    $("#AlbumDivHeight").scroll(function (e) {
        var windowheight = $(this).height();
        var documentheight = $(this).find(".AlbumDivContentHeight").height();
        var scrolltop = $(this).scrollTop();
        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("#AlbumDivHeight").addClass("bottomloader");
            var PageNo = $(".AlbumDivContentHeight").find(".AlbumPageNo").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            var SearchText = $("#TextSearchAlbum").val();
            if (CountArtist == 0) {
                crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "1", "0", "0", "0", "0", SearchText, "0", "0", "0", "0", "0", "0", PageNo, "10");
                CountArtist = PageNo;
            }
            if (CountArtist != PageNo) {
                crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "1", "0", "0", "0", "0", SearchText, "0", "0", "0", "0", "0", "0", PageNo, "10");
                CountArtist = PageNo;
            }
            $("#AlbumDivHeight").removeClass("bottomloader");
        } else {
            $("#AlbumDivHeight").removeClass("bottomloader");
        }
    });
    $("#PlaylistDivHeight").scroll(function (e) {
        var windowheight = $(this).height();
        var documentheight = $(this).find(".PlaylistDivContentHeight").height();
        var scrolltop = $(this).scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("#PlaylistDivHeight").addClass("bottomloader");
            var PageNo = $(".PlaylistDivContentHeight").find(".PlaylistPageNo").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            if (CountPlaylist == 0) {
                crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "0", "1", "0", "", "0", "0", "0", "0", "0", "0", PageNo, "10");
                CountPlaylist = PageNo;
            }
            if (CountPlaylist != PageNo) {
                crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "0", "1", "0", "", "0", "0", "0", "0", "0", "0", PageNo, "10");
                CountPlaylist = PageNo;
            }
            $("#PlaylistDivHeight").removeClass("bottomloader");
        } else {
            $("#PlaylistDivHeight").removeClass("bottomloader");
        }
    });

    $(document).on("click", "#BtnSearchArtist", function (e) {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var SearchText = $("#TextSearchArtist").val();
        crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "1", "0", "0", "0", "0", "0", SearchText, "0", "0", "0", "0", "0", "0", "1", "10");
    });
    $(document).on("click", "#BtnSearchAlbum", function (e) {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var SearchText = $("#TextSearchAlbum").val();
        crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "1", "0", "0", "0", "0", SearchText, "0", "0", "0", "0", "0", "0", "1", "10");
    });
    $(document).on("click", "#BtnSearchSeason", function (e) {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var SearchText = $("#TextSearchSeason").val();
        var FeedAlbumID = $(this).attr("{FeedAlbumID");
        crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "1", "0", "0", "0", SearchText, FeedAlbumID, "0", "0", "0", "0", "0", "1", "10");
    });
    $(document).on("click", "#BtnSearchTracks", function (e) {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var SearchText = $("#TextSearchTracks").val();
        var FeedAlbumID = $(this).attr("{FeedAlbumID");
        crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "1", "0", "0", SearchText, FeedAlbumID, "0", "0", "0", "0", "0", "1", "10");
    });

    $(document).on("click", "#BtnSearchPlaylist", function (e) {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var SearchText = $("#TextSearchPlaylist").val();
        crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "0", "0", "1", "0", SearchText, "0", "0", "0", "0", "0", "0", "1", "10");
    });
    $(document).on("click", "#BtnSearchSpotlight", function (e) {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var SearchText = $("#TextSearchSpotlight").val();
        crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "0", "0", "1", "0", "0", "0", SearchText, "0", "0", "0", "0", "0", "0", "1", "10");
    });
    $(document).on("change", ".artistpage_type", function (e) {
        var value = $(".artistpage_type:checked").attr("Page");
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (value == "This") {
            crm_get_Feed_media_details(LoginFeedChannelID, PageID, "0", "1", "0", "0", "0", "0", "0", "", "0", "0", "0", "0", "0", "0", "1", "20");
            $(".artistpage_type").each(function () {
                $(".artistpage_type[Page='This']").prop("checked", true);
            });
        }
        else {
            crm_get_Feed_media_details(LoginFeedChannelID, "0", "0", "1", "0", "0", "0", "0", "0", "", "0", "0", "0", "0", "0", "0", "1", "20");
            $(".artistpage_type").each(function () {
                $(".artistpage_type[Page='Any']").prop("checked", true);
            });
        }
    });
    ///REPORT.........
    $(document).on("click", ".BindReportReason", function () {
        var ActionType = "Get Reasons";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_insert_feed_reportFeed(ActionType, "0", "0", LoginFeedChannelID, "0", "0", "");
        var FeedID = $(this).attr("FeedID");
        var ListingByFeedChannelID = $(this).attr("FeedChannelID");
        $("#SubmitReport").attr("FeedID", FeedID);
        $("#SubmitReport").attr("ListingByFeedChannelID", ListingByFeedChannelID);
        $scope.ReportSubReason = [];
        $("#SubmitReport").addClass("disabled");
    });
    $(document).on("click", ".BindReportSubReason", function () {
        var FeedReportReasonID = $(this).attr("FeedReportReasonID");
        var FeedReportReasonText = $(this).attr("FeedReportReasonText");
        var ActionType = "Get SubReasons";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_insert_feed_reportFeed(ActionType, "0", "0", LoginFeedChannelID, FeedReportReasonID, "0", "");
        $("#report_somethingelse").modal("close");
        if ($("#ReportReasonDiv").find('[FeedReportReasonID="' + FeedReportReasonID + '"]').length == 0) {

            $("#ReportReasonDiv").find(".ReasonDiv").eq(0).before("<div class='grey lighten-4 cr_toggle brds5px overflow_hidden black-text bold4 mb5px mr5px ReasonDiv'>" +
                "<input type='radio' name='ReportReason' class='cr_input ReportReason' checked FeedReportReasonID='" + FeedReportReasonID + "' FeedReportReasonText='" + FeedReportReasonText + "' >" +
                "<div class='cr_default padding5px'>" + FeedReportReasonText + "</div>" +
                "<div class='cr_active white-text blue black-text padding5px'>" + FeedReportReasonText + "</div>" +
                "</div >");
        } else {
            $("#ReportReasonDiv").find('[FeedReportReasonID="' + FeedReportReasonID + '"]').attr("checked", "checked");
        }
        $("#SubmitReport").removeClass("disabled");
    });
    $(document).on("change", ".ReportReason", function () {
        if ($(".ReportReason").prop("checked") == true) {
            var FeedReportReasonID = $(".ReportReason:checked").attr("FeedReportReasonID");
            var ActionType = "Get SubReasons";
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            crm_insert_feed_reportFeed(ActionType, "0", "0", LoginFeedChannelID, FeedReportReasonID, "0", "");
            $("#SubmitReport").removeClass("disabled");
        }
    });
    $(document).on("click", "#SubmitReport", function () {
        var ActionType = "Insert";
        var FeedID = $(this).attr("FeedID");
        var FeedChannelID = $(this).attr("ListingByFeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedReportReasonID = $(".ReportReason:checked").attr("FeedReportReasonID");
        var FeedReportSubReasonID = $(".ReportSubReason:checked").attr("FeedReportSubReasonID");
        var ReportReasonText = "";
        crm_insert_feed_reportFeed(ActionType, FeedID, FeedChannelID, LoginFeedChannelID, FeedReportReasonID, FeedReportSubReasonID, ReportReasonText);
    });
    function crm_insert_feed_reportFeed(ActionType, FeedID, FeedChannelID, LoginFeedChannelID, FeedReportReasonID, FeedReportSubReasonID, ReportReasonText) {
        $http.get("/workplace/crm_insert_feed_reportFeed?ActionType=" + ActionType + "&FeedID=" + FeedID + "&FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&FeedReportReasonID=" + FeedReportReasonID + "&FeedReportSubReasonID=" + FeedReportSubReasonID + "&ReportReasonText=" + ReportReasonText).then(function mySuccess(response) {
            if (ActionType == "Get Reasons") {
                $scope.ReportReason = response.data._ReportReasonList;
            }
            else if (ActionType == "Get SubReasons") {
                $scope.ReportSubReason = response.data._ReportReasonSubList;
            }
            else if (ActionType == "Get") {
                $scope.ReportList = response.data._ReportList;
            }
            else if (ActionType == "Insert") {
                M.toast({ html: "Report Submitted." }, 1000);
                $("#morereport_Grapevine").modal("close");
            }
        });
    }
    //Report end
    //$(document).on("click", ".SetValueRecommend", function () {
    //    var Mode = $(this).attr("Mode");
    //    var pagename = $(this).attr("pagename");
    //    if (Mode == "Yes") {
    //        $(".SharePostRecommended").attr("TagTypeValueID", "365");
    //        $(".SharePostRecommended").attr("TagTypeValue", "recommends");
    //        $(".RecommendTextHeader").html("What do you recommend about ");
    //        $(".RecommendAlert").html("Thanks for Recommending " + pagename);
    //        $(".RecommendAlertline2").html("Your recommendation help friends discover places you love");
    //        $("#RecommendText").attr("placeholder", "What were some of the highlights at " + pagename + "?");
    //    }
    //    else {
    //        $(".SharePostRecommended").attr("TagTypeValueID", "366");
    //        $(".SharePostRecommended").attr("TagTypeValue", "doesn't recommend");
    //        $(".RecommendTextHeader").html("What don't you recommend about ");
    //        $("#RecommendText").attr("placeholder", "What are some ways to " + pagename+ " could improve?");
    //        $(".RecommendAlert").html("Thanks for Your Feedback on " + pagename);
    //        $(".RecommendAlertline2").html("Your opinion helps Pages improve.");
    //    }
    //});
    //$(document).on("click", ".SharePostRecommended", function () {
    //    var TagTypeValueID = $(".SharePostRecommended").attr("TagTypeValueID");
    //    var TagTypeValue = $(".SharePostRecommended").attr("TagTypeValue");
    //    Post_Feed("1", TagTypeValueID, TagTypeValue,"Reviews");
    //});
    //function Post_Feed(isPost, TagTypeValueID, TagTypeValue,From) {
    //    var FeedID = "0";
    //    var FeedChannelID = urlParam("FeedChannelID");
    //    var ActivityID = 0;
    //    var WorkTeamID = 0;
    //    var FormatText = $("#RecommendText").val();
    //    var FeedObjectTypeID = "106";
    //    var FeedObjectFilePath = "";
    //    var FeedByID = "1";
    //    var FeedVisibilityID = "3";
    //    var ApplicationFeedEventType_ID = "1";
    //    var Target_ID = "1";
    //    var BOTID = "0";
    //    var FeedByContactid = $("#customer_applicant").val();
    //    var MemberContactID = "";
    //    var ObjectSourceID = $("#Post_Feed").attr("ObjectSourceID");
    //    if (ObjectSourceID == undefined) {
    //        ObjectSourceID = "";
    //    }
    //    if (FeedChannelID == $("#user_FeedChannelID").val()) {
    //        FeedVisibilityID = $(".GroupPrivacyType:checked").val();
    //    }
    //    var VisibilityExceptFriendList = "";
    //    var VisibilitySpecificFriendList = "";
    //    var CustomFriendListID = "";
    //    var Latitude = $("#LocationAutoComplete").attr("Latitude");
    //    if (Latitude == undefined) {
    //        Latitude = "0.00";
    //    }
    //    var Longitude = $("#LocationAutoComplete").attr("Longitude");
    //    if (Longitude == undefined) {
    //        Longitude = "0.00";
    //    }
    //    var Place = $("#LocationAutoComplete").attr("Address");
    //    var Place_ID = $("#LocationAutoComplete").attr("Place_ID");
    //    if (Place == undefined) {
    //        Place = "";
    //    }
    //    var PlaceName = $("#LocationAutoComplete").val();
    //    if (Place_ID == undefined) {
    //        Place_ID = 0;
    //    }
    //    var LocationID = $("#LocationAutoComplete").attr("LocationID");
    //    var CheckInFlag = $("#LocationAutoComplete").attr("CheckInFlag");
    //    if (CheckInFlag == undefined) {
    //        CheckInFlag = "0";
    //    }
    //    if (FeedVisibilityID == "6") {
    //        $(".SpecificFriends:checked").each(function () {
    //            if (VisibilitySpecificFriendList == "") {
    //                VisibilitySpecificFriendList = $(this).attr("contactid");
    //            }
    //            else {
    //                VisibilitySpecificFriendList = VisibilitySpecificFriendList + "," + $(this).attr("contactid");
    //            }
    //        });
    //    }
    //    else if (FeedVisibilityID == "5") {
    //        $(".FriendsExcept:checked").each(function () {
    //            if (VisibilityExceptFriendList == "") {
    //                VisibilityExceptFriendList = $(this).attr("contactid");
    //            }
    //            else {
    //                VisibilityExceptFriendList = VisibilityExceptFriendList + "," + $(this).attr("contactid");
    //            }
    //        });
    //    }
    //    if (FeedID == "0") {
    //        FeedID = crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID,
    //            FeedByContactid, MemberContactID, "Feelings", VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, "0", Place, Latitude, Longitude,
    //            ObjectSourceID, ActivityID, "0", Place_ID, CheckInFlag, PlaceName, isPost, FeedID, LocationID, TagTypeValueID, TagTypeValue);
    //        if (From == "Reviews") {
    //            crm_get_feedchannel_ratings(FeedChannelID);
    //            ReviewsFeeds(FeedChannelID, "1", "0");
    //        }
    //    }
    //}
    //var view_agent = "";

    //function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, IsMessageFeed, Place, Latitude, Longitude, ObjectSourceID, ActivityID, ListingID, Place_ID, CheckInFlag, PlaceName, IsPosted, EditFeedID, LocationID, TagTypeValueID, TagTypeValue) {
    //    var FeedID = "";
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_Insert_Feed_Post",
    //        data: {
    //            FeedChannelID: FeedChannelID, WorkTeamID: WorkTeamID, FormatText: FormatText, FeedObjectTypeID: FeedObjectTypeID, FeedByID: FeedByID,
    //            FeedVisibilityID: FeedVisibilityID, ApplicationFeedEventType_ID: ApplicationFeedEventType_ID,
    //            Target_ID: Target_ID, BOTID: BOTID, FeedByContactid: FeedByContactid, MemberContactID: MemberContactID, Type: Type, VisibilityExceptFriendList: VisibilityExceptFriendList,
    //            VisibilitySpecificFriendList: VisibilitySpecificFriendList,
    //            CustomFriendListID: CustomFriendListID, IsMessageFeed: IsMessageFeed, IsPosted: IsPosted, ActivityID: ActivityID, ListingID: ListingID, FeedID: EditFeedID
    //        },
    //        async: false,
    //        success: function (response) {
    //            FeedID = response;                
    //            if (FormatText.trim().indexOf("#") != -1) {
    //                crm_insert_Feed_HashTags(FeedID);
    //            }
    //            InsertFeelings(FeedID, "", "5", TagTypeValueID, TagTypeValue, FeedChannelID);
    //            var RatedByFeedChannelID = $("#user_FeedChannelID").val();
    //            var RatingValue = $(".RatingValuedis").html();
    //            if (RatingValue == undefined || RatingValue == "") {
    //                RatingValue = $(".OverallStar:checked").length;
    //            }
    //            if (TagTypeValueID == "365") {
    //                crm_insert_feedchannel_ratings(FeedChannelID, RatedByFeedChannelID, "0", RatingValue);
    //            }
    //            else {
    //                crm_insert_feedchannel_ratings(FeedChannelID, RatedByFeedChannelID, "0", RatingValue);
    //            }
    //            RatingCriteriaInsertion();
    //            UploadReviewsImages(FeedID);
    //            //recommends 365,doesn't recommend 366
    //            Crm_update_Feed_string(FeedID);                
    //        }

    //    });
    //    return FeedID;

    //}
    //$(document).on("change", "#ReviewsImage", function () {
    //    var fileUpload = $("#ReviewsImage").get(0);
    //    var files = fileUpload.files;
    //    $(".ImagesReviewsDiv").each(function () {
    //        $(this).find(".PrevDiv").addClass("hide");
    //    });
    //    for (var i = 0; i < files.length; i++) {
    //        $(".ImagesReviewsDiv").append("<div class='col s4 paddinglr5px-im mb10px NewImages' Path='" + URL.createObjectURL(files[i]) + "'>" +
    //            "<img src='" + URL.createObjectURL(files[i]) + "' class='coversize grey lighten-3 w100 vam' dompx_prop='height' dompx_value='5'>" +
    //            "</div>");
    //    }
    //});
    function InsertFeelings(FeedID, MemberContactID, TagTypeID, TagValueID, TagValue, FeedTagFeedChannelID) {        
        $.ajax({
            type: "GET",
            url: "/workplace/Insert_CRM_FeedTags",
            data: { WebsiteID: "9", FeedID: FeedID, FeedTagTypeID: TagTypeID, FeedTagvalueID: TagValueID, FeedTagValue: TagValue, MemberContactID: MemberContactID, FeedTagFeedChannelID: FeedTagFeedChannelID },
            async: false,
            success: function (resposne) {

            }


        })
    }
    //function crm_insert_feedchannel_ratings(FeedChannelID, RatedByFeedChannelID, RatingCriterionID, RatingValue) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_feedchannel_ratings",
    //        data: { FeedChannelID: FeedChannelID, RatedByFeedChannelID: RatedByFeedChannelID, RatingCriterionID: RatingCriterionID, RatingValue: RatingValue },
    //        async: false,
    //        success: function (resposne) {

    //        }


    //    })
    //}
    //$(document).on("change", ".OverallStar", function () {
    //    $(this).prop("checked", true).attr("checked", "checked");
    //    $(this).closest(".cr_toggle").prevAll().find(".OverallStar").prop("checked", true).attr("checked", "checked");
    //    $(this).closest(".cr_toggle").nextAll().find(".OverallStar").prop("checked", false).removeAttr("checked");
    //});
    //$(document).on("change", ".CriterionStar", function () {
    //    $(this).prop("checked", true).attr("checked", "checked");
    //    $(this).closest(".cr_toggle").prevAll().find(".CriterionStar").prop("checked", true).attr("checked", "checked");
    //    $(this).closest(".cr_toggle").nextAll().find(".CriterionStar").prop("checked", false).removeAttr("checked");
    //    var Length = $(".CriterionStar:checked").length;
    //    var TotalLength = $scope.CriterionList.length;
    //    var Rating = parseInt(Length) / parseInt(TotalLength);
    //    $(".OverallStar").each(function () {
    //        $(this).prop("checked", false).removeAttr("checked");
    //    })
    //    if (parseFloat(Rating) < 1 || parseFloat(Rating) == 1) {
    //        $(".OverallStar[value='1']").prop("checked", true);
    //        $(".OverallStar[value='2']").prop("checked", true);
    //    }
    //    else if (parseFloat(Rating) > 1 && parseFloat(Rating) < 2) {
    //        $(".OverallStar[value='1']").prop("checked", true);
    //        $(".OverallStar[value='2']").prop("checked", true);
    //    }
    //    else if (parseFloat(Rating) > 2 && parseFloat(Rating) < 3) {
    //        $(".OverallStar[value='1']").prop("checked", true);
    //        $(".OverallStar[value='2']").prop("checked", true);
    //        $(".OverallStar[value='3']").prop("checked", true);
    //    }
    //    else if (parseFloat(Rating) > 3 && parseFloat(Rating) < 4) {
    //        $(".OverallStar[value='1']").prop("checked", true);
    //        $(".OverallStar[value='2']").prop("checked", true);
    //        $(".OverallStar[value='3']").prop("checked", true);
    //        $(".OverallStar[value='4']").prop("checked", true);
    //    }
    //    else if (parseFloat(Rating) > 4) {
    //        $(".OverallStar[value='1']").prop("checked", true);
    //        $(".OverallStar[value='2']").prop("checked", true);
    //        $(".OverallStar[value='3']").prop("checked", true);
    //        $(".OverallStar[value='4']").prop("checked", true);
    //        $(".OverallStar[value='5']").prop("checked", true);
    //    }
    //    $(".RatingValuedis").html(parseFloat(Rating));
    //});
    //function RatingCriteriaInsertion() {
    //    var FeedChannelID = urlParam("FeedChannelID");
    //    var RatedByFeedChannelID = $("#user_FeedChannelID").val();
    //    $(".CriteriaDiv").each(function () {
    //        var RatingCriterionID = $(this).attr("RatingCriterionID");
    //        var RatingValue = $(this).find(".CriterionStar:checked").length;
    //        crm_insert_feedchannel_ratings(FeedChannelID, RatedByFeedChannelID, RatingCriterionID, RatingValue);
    //    })
        
    //}
    //$(document).on("click", ".BindRating", function () {
    //    var FeedChannelID = urlParam("FeedChannelID");
    //    crm_get_feedchannel_ratingscriterion(FeedChannelID, "0")
    //});

    //function crm_get_feedchannel_ratingscriterion(FeedChannelID, RatingCriterionID) {
    //    $http.get("/workplace/crm_get_feedchannel_ratingscriterion?FeedChannelID=" + FeedChannelID + "&RatingCriterionID=" + RatingCriterionID).then(function mySuccess(response) {
    //        var Data = $.parseJSON(response.data.ActionResult.result);
    //        $scope.CriterionList = Data.table;
    //    });
    //}
    //$(document).on("click", ".openAddRating", function () {
    //    $(".RatingCriterionShowHide").removeClass("hide");
    //});
    //$(document).on("click", ".SaveRatingCriterion", function () {
    //    var RatingCriterion = $("#RatingCriterion").val();
    //    var FeedChannelID = urlParam("FeedChannelID");
    //    $(".RatingCriterionShowHide").addClass("hide");
    //    crm_insert_feedchannel_ratingscriterion(FeedChannelID, RatingCriterion)
    //});
    //function crm_insert_feedchannel_ratingscriterion(FeedChannelID, RatingCriterion) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_feedchannel_ratingscriterion",
    //        data: { FeedChannelID: FeedChannelID, RatingCriterion: RatingCriterion },
    //        async: false,
    //        success: function (resposne) {
    //            //GetRatingCriterion(FeedChannelID);
    //            crm_get_feedchannel_ratingscriterion(FeedChannelID, "0")
    //        }
    //    })
    //}
    function Crm_update_Feed_string(FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/Crm_update_Feed_string",
            data: { FeedID: FeedID },
            async: false,
            success: function (response) {
                $("#Post_Feed").attr("btnType", "posted");
            }
        })
    }
    function crm_insert_Feed_HashTags(FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_HashTags",
            data: { FeedID: FeedID },
            async: false,
            success: function () {

            }
        });
    }
    //function UploadReviewsImages(FeedID) {
    //    var fileUpload = $("#ReviewsImage").get(0);
    //    var files = fileUpload.files;
    //    var fileData = new FormData();
    //    for (var i = 0; i < files.length; i++) {
    //        fileData.append(files[i].name, files[i]);
    //    }
    //    $.ajax({
    //        cache: false,
    //        type: "POST",
    //        url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
    //        data: fileData,
    //        processData: false,
    //        contentType: false,
    //        complete: function (response) {
    //            response = JSON.parse(response.responseText);
    //            $.each(response, function (i) {
    //                var url = response[i].FileUrl;
    //                var duration = "0.0";
    //                var ImageFileLength = response[i].ImageFileLength;
    //                var FeedObjectTypeID = response[i].FeedObjectTypeID;
    //                var ObjectID = get_sequence_FeedID(3);
    //                crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", duration, "0","","",ObjectID);
    //            });
    //            Crm_update_Feed_string(FeedID);
    //        }
    //    });
    //}

    //UploadMedia
    var files_duration = [];
    var vid = document.createElement('video');
    $(document).on("change", "#TrackUpload", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        $("#Post_Feed").attr("ObjectSourceID", "2");
        $(".enable-valid-me").addClass("enable-valid-enable");
        if (FeedChannelID == "0") {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        //alert("FeedChannelID: "+ FeedChannelID);
        //console.log("FeedChannelID: ", FeedChannelID);
        if (window.FormData !== undefined) {
            //$(".pageloader").addClass("showloader");

            fileUpload = $("#TrackUpload").get(0);

            var file_name = "";
            var FileSize = "";
            var files = fileUpload.files;
            //var Propertyid = fileUpload.attributes[3].nodeValue
            // Create FormData object
            var fileData = new FormData();
            $scope.videoWidth = "";
            $scope.videoHeight = "";

            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {


                if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {

                    if (files[i].type.indexOf("video") != -1) {
                        $("#SaveTrackMedia").attr("FeedObjectTypeID", "6");
                        var file = files[i];
                        var reader = new FileReader();
                        var fileType = file.type;
                        console.log("type", fileType);
                        reader.addEventListener("load", function () {
                            var dataUrl = reader.result;
                            var videoId = "videoMain";
                            var $videoEl = $('<video id="' + videoId + '" class="hide"></video>');
                            $("body").append($videoEl);
                            $videoEl.attr('src', dataUrl);

                            var videoTagRef = $videoEl[0];
                            videoTagRef.addEventListener('loadedmetadata', function (e) {
                                $scope.videoWidth = videoTagRef.videoWidth;
                                $scope.videoHeight = videoTagRef.videoHeight;
                                console.log(videoTagRef.videoWidth, videoTagRef.videoHeight);
                            });

                        }, false);

                        if (file) {
                            reader.readAsDataURL(file);
                        }
                    }


                    var fileURL = URL.createObjectURL(files[i]);

                    vid.src = fileURL;
                    // wait for duration to change from NaN to the actual duration
                    vid.ondurationchange = function () {

                        files_duration.push(this.duration);
                    };

                }
                else {
                    $("#SaveTrackMedia").attr("FeedObjectTypeID", "13");
                    files_duration.push("0.0");
                }

                var filepath = "https://cdn.grapevine.work/grapevine.work/" + FeedChannelID + "/" + FeedChannelID + "." + files[i].name.split(".")[0] + ".png";
                if ($(".PostPhoto[src='" + filepath + "']").length == 0) {

                    fileData.append(files[i].name, files[i]);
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
            if (FileSize > 100000) {
                $("#filedownload_progress").modal("open");
            }
            DeleteTempFiles(FeedChannelID, "");
            FileSize = formatBytes(FileSize, 2);
            $(".FileProgressFileName").html(file_name);
            $(".FileProgressSize").html(FileSize);
            $(".FileProgress[progresstype='Loading']").removeClass("d-none");
            $(".FileProgress[progresstype='Complete']").addClass("d-none");
            $(".FileProgress[progresstype='Error']").addClass("d-none");
            $.ajax({
                cache: false,
                type: "POST",

                url: '/workplace/SendFileToFTP?FolderPath=' + FeedChannelID,
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var duration = files_duration[i];
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        var videoWidth = "0";
                        var videoHeight = "0";
                        if (FeedObjectTypeID == "6") {
                            videoWidth = $scope.videoWidth;
                            videoHeight = $scope.videoHeight;
                        }
                        $("#TrackUrl").val(url);

                        UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, duration, videoWidth, videoHeight);
                    });
                    $("#FilesBeforePost").html("");
                    GetTempFileOfUser(FeedChannelID);
                    $(".FileProgressInPerc").css({ "width": "100%" });
                    $(".FileProgressInPerc_").html("100%");
                    $(".FileProgress[progresstype='Loading']").addClass("d-none");
                    $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                    $(".FileProgress[progresstype='Error']").addClass("d-none");
                    $(".pageloader").removeClass("showloader");

                },
                error: function (data) {
                    alert("Something Went Wrong...");

                }
            });
        }
    });
    function DeleteTempFiles(FeedChannelID, FeedObjectFilePath) {
        $.ajax({
            type: "GET",
            //url: "/workplace/DeleteFileFromBucket",
            url: "/workplace/DeleteFileFromFtp",
            data: { FeedChannelID: FeedChannelID, FeedObjectFilePath: FeedObjectFilePath },
            async: false,
            success: function (response) {
            }
        });
    }
    function formatBytes(bytes, decimals) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
    $(document).on("click", ".SkiptVideoEdit", function () {
        $("#videodetails").modal("close");
    })
    function UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, Time_Duration, Width, Height) {
        $.ajax({
            type: "GET",
            url: "/workplace/UpdateTempFile",
            data: {
                url: url, FeedChannelID: FeedChannelID, ImageFileLength: ImageFileLength,
                FeedObjectTypeID: FeedObjectTypeID, Time_Duration: Time_Duration, Width: Width, Height: Height
            },
            async: false,
            function(response) {

            }
        })
    }
    function GetTempFileOfUser(FeedChannelID) {
        //var FeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/GetTempFileOfUser",
            data: { FeedChannelID: FeedChannelID },
            aysnc: false,
            success: function (response) {
                //alert(response);
                //console.log("response: ", response);
                if ($(".PostPhoto").length > 0) {
                    $("#FilesBeforePost").append(response);
                }
                else {
                    $("#FilesBeforePost").html(response);
                }


            }
        });

    }
    function crm_Insert_Feed_PostMedia(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, IsMessageFeed, Place, Latitude, Longitude, ObjectSourceID, ActivityID, ListingID, Place_ID, CheckInFlag, PlaceName, IsPosted, EditFeedID, LocationID, ObjectID) {
        var FeedID = "";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Insert_Feed_Post",
            data: {
                FeedChannelID: FeedChannelID, WorkTeamID: WorkTeamID, FormatText: FormatText, FeedObjectTypeID: FeedObjectTypeID, FeedByID: FeedByID,
                FeedVisibilityID: FeedVisibilityID, ApplicationFeedEventType_ID: ApplicationFeedEventType_ID,
                Target_ID: Target_ID, BOTID: BOTID, FeedByContactid: FeedByContactid, MemberContactID: MemberContactID, Type: Type, VisibilityExceptFriendList: VisibilityExceptFriendList,
                VisibilitySpecificFriendList: VisibilitySpecificFriendList,
                CustomFriendListID: CustomFriendListID, IsMessageFeed: IsMessageFeed, IsPosted: IsPosted, ActivityID: ActivityID, ListingID: ListingID, FeedID: EditFeedID
            },
            async: false,
            success: function (response) {
                FeedID = response;
                if (view_agent == "android") {
                    window.location.href = "intent://CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID + "#Intent;scheme=http;";
                }

                if (FormatText.trim().indexOf("#") != -1) {
                    crm_insert_Feed_HashTags(FeedID);
                }
                InsertFeelings(FeedID, "", "0", "0", "");

                if ($(".PostPhoto").length > 0) {
                    $(".PostPhoto").each(function () {
                        var FeedObjectFilePath = $(this).attr("src");
                        var FileSize = $(this).attr("FileSize");
                        FeedObjectFilePath = FeedObjectFilePath.replace("https://cdn.grapevine.work/grapevine.work", "");
                        var FeedIDpic = $(this).attr("FeedID");
                        var PlayDuration = $(this).attr("File_Duration");
                        FeedObjectFilePath = FeedObjectFilePath.replace("#t=0.5", "")
                        var FeedObjectType = $(this).attr("FeedObjectType");
                        var Width = $(this).attr("Width");
                        var Height = $(this).attr("Height");
                        var exten = FeedObjectFilePath.replace("#t=0.5", "").split('.');
                        exten = exten[exten.length - 1];

                        if (FeedIDpic == "0") {
                            crm_insert_feed_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, "", Width, Height, ObjectID);
                        }
                        var ObjectTypeID = "5";
                        if (exten == "jpg" || exten == "jpeg" || exten == "png") {

                            FeedObjectTypeID = "5";
                            ObjectTypeID = "31";
                        }
                        else if (exten == "mp4" || exten == "mkv" || exten == "gif" || exten == "3gp" || exten == "wmv" || exten == "webm" || exten == "m4v") {
                            FeedObjectTypeID = "6";
                            ObjectTypeID = "31";
                        }
                        else if (exten == "mp3") {
                            FeedObjectTypeID = "13";
                            ObjectTypeID = "31";
                        }
                        var Path = FeedObjectFilePath.replace(FeedChannelID, FeedID);
                        $.ajax({
                            type: "GET",
                            url: "/workplace/UpdatePollImageActivityTypeID",
                            data: { ActivityImagePath: "", FeedObjectTypeID: ObjectTypeID, ActivityID: "0", FeedID: FeedID },
                            async: false,
                            success: function (response) {

                            }
                        });

                    });

                    DeleteTempFiles(FeedChannelID, "");
                }               
                Crm_update_Feed_string(FeedID);
                if (FeedObjectTypeID == "6") {
                    $("#Submit_Feed_Details").attr("FeedID", FeedID);
                    $("#videodetails").modal("open");
                    $(".SkiptVideoEdit").removeClass("hide");
                    $(".pageloader").removeClass("showloader");
                    $(".SkiptVideoEdit").attr("FeedChannelID", FeedChannelID)
                    $(".SkiptVideoEdit").attr("FeedID", FeedID);
                    Get_crm_feed_details(FeedID, "", "", "", "", "", "", "", "", ""
                        , "", "", "", "", "", "", "", "", "", "Get", "", "", "");
                    return false;

                }
            }

        });
        //return FeedID;

    }
    function crm_insert_feed_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, VideoType, Width, Height, ObjectID) {
        if (!ObjectSourceID) {
            ObjectSourceID = "0";
        }
        if (!Width) {
            Width = "0";
        }
        if (!Height) {
            Height = "0";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_objects",
            data: {
                WebsiteID: "9", FeedID: FeedID,
                FeedObjectFilePath: FeedObjectFilePath,
                FeedChannelID: FeedChannelID, FileSize: FileSize,
                ObjectSourceID: ObjectSourceID,
                PlayDuration: PlayDuration,
                VideoType: VideoType,
                videoWidth: Width, videoHeight: Height, ObjectID: ObjectID

            },
            async: false,
            success: function (response) {

            },
            error: function (response) {

            }
        });
    }
    $(document).on("click", "#Submit_Feed_Details", function () {
        var FeedID = $(this).attr("FeedID");
        var Ttitle = $("#Feed_Details_Title").val();
        var Description = $("#Feed_Details_Description").val();
        var SearchTags = "";
        var ThumbnailImage = $(".video_file_thumbnail").attr("src");
        var Kids = 0;
        if ($(".feeds_kids_restrictions").prop("checked")) {
            Kids = 1;
        }
        var AudienceRating = 0;
        if ($(".feeds_age_restrictions").prop("checked")) {
            AudienceRating = 1;
        }
        var PaidPromotion = 0;
        if ($(".feed_details_paid_promotion").prop("checked")) {
            PaidPromotion = 1;
        }
        var AutomaticChapter = 0;
        if ($(".feed_details_automatic_chapter").prop("checked")) {
            AutomaticChapter = 1;
        }
        var AllowEmbedding = 0;
        if ($(".feed_details_Embedding").prop("checked")) {
            AllowEmbedding = 1;
        }
        var NotifySubscribers = 0;
        if ($(".feed_details_Notify_Subscriber").prop("checked")) {
            NotifySubscribers = 1;
        }
        var ShortSampling = 0;
        if ($(".feed_details_ShortSampling").prop("checked")) {
            ShortSampling = 1;
        }
        var CommentVisibilityID = $("#feed_details_comment_visibility").val();
        var SortCommentBy = $("#feed_details_SortCommentBy").val();
        var ReactionVisibility = 0;
        if ($(".feed_details_reaction_visibility").prop("checked")) {
            ReactionVisibility = 1;
        }
        var LanguageIDs = $("#feed_details_Language").val();
        var LocalityID = "0";
        var License = $("#feed_details_License").val();
        var DistributionID = $("#feed_details_Distribution").val();
        var ActionType = "Insert";
        var EndScreen = ""
        var Subtitles = "";
        var Card = "";
        var len = $(".searchtags").length > 0;
        if (len) {
            $(".searchtags").each(function () {
                var tag = $(this).attr("tag");
                if (SearchTags == "") {
                    SearchTags = tag;
                }
                else {
                    SearchTags = SearchTags + "," + tag;
                }
            });
        }
        Get_crm_feed_details(FeedID, Ttitle, Description, SearchTags, ThumbnailImage, Kids, AudienceRating, PaidPromotion, AutomaticChapter, AllowEmbedding
            , NotifySubscribers, ShortSampling, CommentVisibilityID, SortCommentBy, ReactionVisibility, LanguageIDs, LocalityID, License, DistributionID, ActionType, EndScreen, Subtitles, Card);
    })

    function Get_crm_feed_details(FeedID, Ttitle, Description, SearchTags, ThumbnailImage, Kids, AudienceRating, PaidPromotion, AutomaticChapter, AllowEmbedding
        , NotifySubscribers, ShortSampling, CommentVisibilityID, SortCommentBy, ReactionVisibility, LanguageIDs, LocalityID, License, DistributionID, ActionType
        , EndScreen, Subtitles, Card) {
        $.ajax({
            type: "GET",
            url: "/workplace/Get_crm_feed_details",
            data: {
                FeedID: FeedID, Ttitle: Ttitle, Description: Description, SearchTags: SearchTags, ThumbnailImage: ThumbnailImage, Kids: Kids,
                AudienceRating: AudienceRating, PaidPromotion: PaidPromotion, AutomaticChapter: AutomaticChapter, AllowEmbedding: AllowEmbedding,
                NotifySubscribers: NotifySubscribers, ShortSampling: ShortSampling, CommentVisibilityID: CommentVisibilityID, SortCommentBy: SortCommentBy,
                ReactionVisibility: ReactionVisibility, LanguageIDs: LanguageIDs, LocalityID: LocalityID, License: License, DistributionID: DistributionID,
                ActionType: ActionType, EndScreen: EndScreen, Subtitles: Subtitles, Card: Card
            },
            async: false,
            success: function (response) {
                if (ActionType == "Get") {
                    var result = $.parseJSON(response.ActionResult.result);
                    if (result.length > 0) {
                        result = result[0];
                        $("#Feed_Details_Title").val(result.ttitle);
                        $("#Feed_Details_Description").val(result.description);
                        $(".feeds_kids_restrictions").prop("checked", false);
                        if (result.kids) {
                            $(".feeds_kids_restrictions[value='1']").prop("checked", true);
                        }
                        $(".feeds_age_restrictions").prop("checked", false);
                        if (result.audiencerating == 1) {
                            $(".feeds_age_restrictions[value='1']").prop("checked", true);
                        }
                        $(".feed_details_paid_promotion").prop("checked", false);
                        if (result.paidpromotion) {
                            $(".feed_details_paid_promotion").prop("checked", true);
                        }
                        $(".feed_details_automatic_chapter").prop("checked", false);
                        if (result.automaticchapter) {
                            $(".feed_details_automatic_chapter").prop("checked", true);
                        }
                        var searchtags = result.searchtags.split(",");
                        $.each(searchtags, function (i) {
                            var val = searchtags[i];
                            AppendSearcgTags(val)
                        })
                        $(".feed_details_Embedding").prop("checked", false);
                        if (result.allowembedding) {
                            $(".feed_details_Embedding").prop("checked", true);
                        }
                        $(".feed_details_Notify_Subscriber").prop("checked", false);
                        if (result.notifysubscribers) {
                            $(".feed_details_Notify_Subscriber").prop("checked", true);
                        }

                        $(".feed_details_ShortSampling").prop("checked", false);
                        if (result.shortsampling) {
                            $(".feed_details_ShortSampling").prop("checked", true);
                        }
                        $("#feed_details_comment_visibility").val(result.commentvisibilityid);
                        $("#feed_details_SortCommentBy").val(result.sortcommentby);

                        $(".feed_details_reaction_visibility").prop("checked", false);
                        if (result.reactionvisibility) {
                            $(".feed_details_reaction_visibility").prop("checked", true);
                        }
                        $("#feed_details_Language").val(result.languageids);
                        $("#feed_details_License").val(result.license);
                        $("#feed_details_Distribution").val(result.distributionid);
                        M.updateTextFields();
                    }
                }
            }
        })
    }

    //Events
    $(document).on("click", ".CreateActivity", function (e) {
        var ActivityTypeID = "2";
        var currentdate = new window.Date();

        var Month = currentdate.getMonth();
        Month = month[Month];
        var Date = currentdate.getDate();
        var EndDate = Date + 3;
        if (Date < 10) {
            Date = "0" + Date;
        }
        if (EndDate < 10) {
            EndDate = "0" + EndDate;
        }
        var year = currentdate.getFullYear();

        $rootScope.SearchFriendsPartial("", "0", "0", "1", "50");
        var StartDate = Month + " " + Date + ", " + year;
        var EndDate = Month + " " + EndDate + ", " + year;
        if (ActivityTypeID == "2") {
            $("#event_create_tab_create_now").modal("open");
            CreateEventPartial();
            $("#EventStartDate").val(StartDate);
            $("#EventEndDate").val(EndDate);
            $("#EventStartTime").val("12:00 AM");
            $("#EventEndTime").val("12:00 AM");

            $("#SetCohosts").attr("SelectAction", "SelectCoHosts");
            $("#CreateEvent").attr("ActivityTypeID", ActivityTypeID);
            var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
            $("#CreateEvent").attr("FeedChannelID", FeedChannelID);

        }
        e.stopImmediatePropagation();
    });
    function CreateEventPartial() {
        $.ajax({
            type: "GET",
            url: "/workplace/CreateEventPartial",
            data: {},
            async: false,
            success: function (response) {
                $(".EventPartial").html(response);
                $('.datepicker').datepicker({
                    yearRange: [1980, 2020],
                    changeMonth: true,
                    changeYear: true,
                });
                $('.timepicker').timepicker();

            }
        })
    }
    $(document).on("click", "#SetCohosts[SelectUserForLive!='SelectUserForLive']", function (e) {
        var Full_Name = "";
        var FeedChannelID = "";
        var contactid = "";
        var FeedID = $(this).attr("FeedID");
        var ActivityID = $(this).attr("ActivityID");
        var ActivityImagePath = $(this).attr("ActivityImagePath");
        //var result = GetFeedDetail(FeedID);
        //var FeedTagString = $(result.FeedTagString).text();
        var description = "Event Invitation";
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        $(".Forwardtofriends.select_img_link").each(function () {
            if (Full_Name == "") {
                Full_Name = $(this).attr("full_name").split(" ")[0];
                FeedChannelID = $(this).attr("FeedChannelID");
                contactid = $(this).attr("contactid");
            }
            else {
                Full_Name = Full_Name + ", " + $(this).attr("full_name").split(" ")[0];
                FeedChannelID = FeedChannelID + "," + $(this).attr("FeedChannelID");
                contactid = contactid + "," + $(this).attr("contactid");
            }
            //SendMessageNotification(UserFeedChannelID, $(this).attr("FeedChannelID"), description + "-" + ActivityImagePath + "-" + FeedTagString, "EventInvitation", FeedID, "0");
        });
        $(".SelectedCoHosts").attr("FeedChannelID", FeedChannelID);
        $(".SelectedCoHosts").val(Full_Name);       
        
        $("#CoHostsFriends").modal("close");
    });
    var SelectedCohosts = [];
    $(document).on("click", "#CreateEvent", function (e) {
        var ActivityTypeID = $(this).attr("ActivityTypeID");
        var ActivityImagePath = "";
        var ActivityDescription = $("#EventDescription").val();
        var ActivityDetails = $("#EventName").val();
        var AllowMembers = "0";
        var AllowPeopleOption = "0";
        var PaidPoll = "0";
        var ActivityCurrency = "";
        var ActivityAmount = "";
        //---2020-01-28 00:32:30.023--//
        //--Date Time format--//
        var ActivityStartDate = $("#EventStartDate").val();
        ActivityStartDate = ActivityStartDate.replace(",", "");
        ActivityStartDate = ActivityStartDate.split(" ");
        var index = jQuery.inArray(ActivityStartDate[0].trim(), month);
        if (index  < 10) {
            index = "0" + (index + 1);
        }
        ActivityStartDate = ActivityStartDate[2] + "-" + index + "-" + ActivityStartDate[1]
        var ActivityStartTime = $("#EventStartTime").val();
        ActivityStartDate = ActivityStartDate + " " + ActivityStartTime;
        var ActivityEndDate = $("#EventEndDate").val();
        var ActivityEndTime = $("#EventEndTime").val();
        ActivityEndDate = ActivityEndDate.replace(",", "");
        ActivityEndDate = ActivityEndDate.split(" ");
        var index = jQuery.inArray(ActivityEndDate[0].trim(), month);
        if (index  < 10) {
            index = "0" + (index + 1);
        }
        ActivityEndDate = ActivityEndDate[2] + "-" + index + "-" + ActivityEndDate[1]
        ActivityEndDate = ActivityEndDate + " " + ActivityEndTime;
        var FeedChannelID = $(this).attr("FeedChannelID");
        var Latitude = $("#LocationAutoComplete").attr("Latitude");
        if (Latitude == undefined) {
            Latitude = "0.00";
        }
        var Longitude = $("#LocationAutoComplete").attr("Longitude");
        if (Longitude == undefined) {
            Longitude = "0.00";
        }
        var Place = $("#LocationAutoComplete").attr("Address");
        var GuestCanInvite = "";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if ($("#GuestCanInvite").prop("checked") == true) {
            GuestCanInvite = 1;
        }
        else {
            GuestCanInvite = 0;
        }
        var CohostsFeedChannelID = $(".SelectedCoHosts").attr("FeedChannelID");
        if (CohostsFeedChannelID == undefined) {
            CohostsFeedChannelID = LoginFeedChannelID;
        }
        else {
            CohostsFeedChannelID = LoginFeedChannelID + "," + CohostsFeedChannelID;
        }
        var Attendees = $("#Attendees").val();
        var activityID = $(this).attr("ActivityID");
        if (activityID == undefined) {
            activityID = "0";
        }
        var TicketLink = $("#TicketLink").val();
        var OnlyAdminCanPost = $("#AdminsCanPost").prop("checked");
        if (OnlyAdminCanPost == true) {
            OnlyAdminCanPost = "1";
        }
        else {
            OnlyAdminCanPost = "0";
        }
        var PostToBeApprovedByAdmin = $("#PostApprovedByAdmin").prop("checked");
        if (PostToBeApprovedByAdmin == true) {
            PostToBeApprovedByAdmin = "1";
        }
        else {
            PostToBeApprovedByAdmin = "0";
        }
        var EventPassword = $("#EventPassword").val();
        var FeedVisibilityID = "";
        if (LoginFeedChannelID == FeedChannelID) {
            if (Attendees == "0") {
                FeedVisibilityID = "3";
            }
            else {
                FeedVisibilityID = "6";
            }
        }
        else {
            FeedVisibilityID = "4";
        }
        CohostsFeedChannelID = CohostsFeedChannelID.split(",");
        CohostsFeedChannelID = CohostsFeedChannelID.filter(function (elem, index, self) {
            return index === self.indexOf(elem);
        });
        CohostsFeedChannelID = CohostsFeedChannelID.join(",");
        insert_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidPoll, ActivityCurrency, ActivityAmount, ActivityStartDate, ActivityEndDate, AllowPeopleOption, AllowMembers, FeedVisibilityID, "", "", "", "", "", Place, Latitude, Longitude, "", GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost, PostToBeApprovedByAdmin, EventPassword, "0", "New");
        SelectedCohosts = [];
        e.stopImmediatePropagation();
    });
    function insert_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidActivity, Currency, ParticipationAmount,
        ScheduleDateTime, ExpiryDateTime, AllowMultipleAnswers, AddOptionbyOthers, FeedVisibilityID, VisibilityExceptFriendList,
        VisibilitySpecificFriendList, CustomFriendListID, ObjectSourceID, MemberContactID, Place, Latitude, Longitude,
        ActivityQuestion, GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost,
        PostToBeApprovedByAdmin, EventPassword, CoHostOption, EventTypeToCreate, OnlineDeliveryMethod) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_Activities",
            data: {
                FeedChannelID: FeedChannelID,ActivityTypeID: ActivityTypeID,ActivityDescription: ActivityDescription,ActivityDetails: ActivityDetails,PaidActivity: PaidActivity,
                Currency: Currency,ParticipationAmount: ParticipationAmount,ScheduleDateTime: ScheduleDateTime.trim(),ExpiryDateTime: ExpiryDateTime.trim(),
                AllowMultipleAnswers: AllowMultipleAnswers,AddOptionbyOthers: AddOptionbyOthers,FeedVisibilityID: FeedVisibilityID,VisibilityExceptFriendList: VisibilityExceptFriendList,
                VisibilitySpecificFriendList: VisibilitySpecificFriendList,CustomFriendListID: CustomFriendListID, ActivityQuestion: ActivityQuestion,CoHostsFeedChannelID: CohostsFeedChannelID,
                GuestCanInviteFriends: GuestCanInvite, Attendees: Attendees, activityID: activityID,TicketLink: TicketLink, OnlyAdminCanPost: OnlyAdminCanPost,
                PostToBeApprovedByAdmin: PostToBeApprovedByAdmin,IsPosted: "1",EventPassword: EventPassword,
                CoHostOption: CoHostOption, FeedID: "0", OnlineDeliveryMethod: OnlineDeliveryMethod
            },
            async: false,
            success: function (response) {
                var FeedID = "";
                var ActivityID = "";
                $("#CreateEvent").removeAttr("ActivityID");
                response = response.split("-");
                FeedID = response[0];
                ActivityID = response[1];
                var LocalityID = GetLocalityID(Place);
                var PlaceID = GetPlaceID(Latitude, Longitude);
                var PlaceName = $("#LocationAutoComplete").val();
                if (OnlineDeliveryMethod != "" && OnlineDeliveryMethod != null && OnlineDeliveryMethod != undefined) {
                    return false;
                }
                Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, PlaceID, "0", PlaceName);
                if (ActivityTypeID != "2" && ActivityTypeID != "4" && ActivityTypeID == "10" && ActivityTypeID == "11") {
                    $(".PollsOption").each(function (i) {
                        crm_insert_Feed_Activity_Option(FeedChannelID, ActivityID, i + 1, $(this).val(), "Add");
                    });
                }
                if (EventTypeToCreate == "New") {
                    if (ActivityTypeID == "1") {
                        UploadActivityFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID);
                    }
                    else if (ActivityTypeID == "2" || ActivityTypeID == "4"
                        || ActivityTypeID == "5" || ActivityTypeID == "6"
                        || ActivityTypeID == "7" || ActivityTypeID == "8"
                        || ActivityTypeID == "10" || ActivityTypeID == "11") {
                        UploadActivityEventFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID, ActivityTypeID);
                    }
                }
                else {
                    var SingleEvent = $scope.GetAllActivitiesOnActivityID[0];
                    var FeedObjectFilePath = SingleEvent.ActivityImagePath;
                    var NewFeedID = FeedID;
                    var OldFeedID = SingleEvent.FeedID;
                    var FeedObjectTypeID = "";
                    if (ActivityTypeID == "1") {
                        FeedObjectTypeID = "17";
                    }
                    else if (ActivityTypeID == "2") {
                        FeedObjectTypeID = "18";
                    }
                    if (ActivityTypeID == "4") {
                        FeedObjectTypeID = "32";

                    }
                    else if (ActivityTypeID == "5") {
                        FeedObjectTypeID = "33";
                    }
                    else if (ActivityTypeID == "6") {
                        FeedObjectTypeID = "34";
                    }
                    else if (ActivityTypeID == "7") {
                        FeedObjectTypeID = "35";
                    }
                    else if (ActivityTypeID == "8") {
                        FeedObjectTypeID = "38";
                    }
                    CopyImageFromOneFolderToSecond(FeedObjectFilePath.replace("https://cdn.grapevine.work/grapevine.work", ""), NewFeedID, OldFeedID, FeedObjectTypeID, ActivityID);
                    UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
                    GetAllActivitiesOnActivityID(FeedID, FeedChannelID, ActivityTypeID, ActivityID);
                    Get_Feed_FileObjectPathJson("0", "0", ActivityID);
                }
                $("#event_create_tab_create_poll").modal("close");
            }
        });
    }
    function GetLocalityID(Place) {
        var LocalityID = "";
        $.ajax({
            type: "GET",
            url: "https://www.oxyzenhomes.com/RentalApp/Property/FindLocalityCity",
            data: { country: "", state: "", City: "", Locality: "", Pincode: "", address: Place },
            async: false,
            success: function (response) {
                LocalityID = response.LocalityID;
            }
        });
        return LocalityID;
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

    function crm_insert_Feed_Activity_Option(FeedChannelID, ActivityID, OptionID, OptionText, ActionType, FeedID, activitytypeid) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Activity_Option",
            data: { FeedChannelID: FeedChannelID, ActivityID: ActivityID, OptionID: OptionID, OptionText: OptionText, ActionType: ActionType },
            async: false,
            success: function (response) {
                GetAllActivitiesOnActivityID(FeedID, FeedChannelID, activitytypeid);
            }
        })
    }
    $(document).on("change", "#EventFiles", function () {
        var path = [];
        resizePhotos(this).then((response) => {
            var files = $("#EventFiles").get(0).files;
            for (var i = 0; i < files.length; ++i) {
                path.push(URL.createObjectURL(files[i]));
                $("#EventImage").attr("src", path[i]);
            }
        });
    });
    function UploadActivityEventFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID, ActivityTypeID) {
        if (window.FormData !== undefined) {
            var extn = [];
            var FeedObjectTypeID = "";
            if (ActivityTypeID == "1") {
                FeedObjectTypeID = "17";
            }
            else if (ActivityTypeID == "2") {
                FeedObjectTypeID = "18";
            }
            if (ActivityTypeID == "4") {
                FeedObjectTypeID = "32";
            }
            else if (ActivityTypeID == "5") {
                FeedObjectTypeID = "33";
            }
            else if (ActivityTypeID == "6") {
                FeedObjectTypeID = "34";
            }
            else if (ActivityTypeID == "7") {
                FeedObjectTypeID = "35";
            }
            else if (ActivityTypeID == "8") {
                FeedObjectTypeID = "38";
            }
            else if (ActivityTypeID == "10") {
                FeedObjectTypeID = "105";
            }
            else if (ActivityTypeID == "11") {
                FeedObjectTypeID = "57";
            }
            var fileUpload = $("#EventFiles").get(0);
            var files = fileUpload.files;
            var fileData = new FormData();
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
                extn.push(files[i].name.split(".")[1]);
            }
            if (files.length > 0) {
                if ($("#EventImage").attr("FileName") != files[0].name) {
                    $.ajax({
                        cache: false,
                        type: "POST",
                        url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
                        data: fileData,
                        processData: false,
                        contentType: false,
                        complete: function (response) {
                            response = JSON.parse(response.responseText);
                            $.each(response, function (i) {
                                url = response[i].FileUrl;
                                var ImageFileLength = response[i].ImageFileLength;
                                var FeedObjectTypeID1 = response[i].FeedObjectTypeID;
                                FeedObjectTypeID1 = extn[i];
                                if (extn == "jpg" || extn == "jpeg" || extn == "png") {
                                    FeedObjectTypeID1 = "31";
                                }
                                else if (extn == "mp4" || extn == "mkv" || extn == "gif" || extn == "3gp" || extn == "wmv" || extn == "webm" || exten == "m4v") {
                                    FeedObjectTypeID1 = "31";
                                }
                                else if (extn == "xlsx" || extn == "xls" || extn == "doc" || extn == "docx" || extn == "ppt" || extn == "pptx" || extn == "txt" || extn == "pdf") {
                                    FeedObjectTypeID1 = "10";

                                }
                                else if (extn == "mp3" || exten == "m4a") {
                                    FeedObjectTypeID1 = "13";
                                }
                                crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, ObjectSourceID, "0.0", "0");
                                UpdateCrmFeedObjectTypeID(FeedObjectTypeID1, FeedID);
                                $.ajax({
                                    type: "GET",
                                    url: "/workplace/UpdatePollImageActivityTypeID",
                                    data: { FeedObjectTypeID: FeedObjectTypeID, ActivityImagePath: url.replace("https://cdn.grapevine.work/grapevine.work", ""), ActivityID: ActivityID, FeedID: FeedID },
                                    async: false,
                                    success: function () {
                                    }
                                })
                            });
                            //InsertFeelings(FeedID, "");
                            InsertFeelings(FeedID, "", "0", "0", "");
                            $("#event_create_tab_create_now").modal("close");
                        }
                    });
                }
                else {
                    $("#event_create_tab_create_now").modal("close");
                    //GetAllActivitiesOnActivityID(FeedID, FeedChannelID, "2", ActivityID);
                    //Get_Feed_FileObjectPathJson("0", "0", ActivityID);
                }
            } else {
                $.ajax({
                    type: "GET",
                    url: "/workplace/UpdatePollImageActivityTypeID",
                    data: { FeedObjectTypeID: FeedObjectTypeID, ActivityImagePath: "", ActivityID: ActivityID, FeedID: FeedID },
                    async: false,
                    success: function () {
                    }
                })
                $("#event_create_tab_create_now").modal("close");
                //GetAllActivitiesOnActivityID(FeedID, FeedChannelID, "2", ActivityID);
                //Get_Feed_FileObjectPathJson("0", "0", ActivityID);
            }
        }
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
    //Photo/Video
    $(document).on("change", "#SendToPost", function () {
        var thisid = $(this);
        var FeedChannelID = $(this).attr("FeedChannelID");
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {
                fileUpload = thisid.get(0);
                var file_name = "";
                var files = fileUpload.files;
                var fileData = new FormData();
                var FileSize = "";
                for (var i = 0; i < files.length; i++) {

                    if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {

                        if (files[i].type.indexOf("video") != -1) {
                            var file = files[i];
                            var reader = new FileReader();
                            var fileType = file.type;
                            console.log("type", fileType);
                            reader.addEventListener("load", function () {
                                var dataUrl = reader.result;
                                var videoId = "videoMain";
                                var $videoEl = $('<video id="' + videoId + '" class="hide"></video>');
                                $("body").append($videoEl);
                                $videoEl.attr('src', dataUrl);

                                var videoTagRef = $videoEl[0];
                                videoTagRef.addEventListener('loadedmetadata', function (e) {
                                    $scope.videoWidth = videoTagRef.videoWidth;
                                    $scope.videoHeight = videoTagRef.videoHeight;
                                    console.log(videoTagRef.videoWidth, videoTagRef.videoHeight);
                                });

                            }, false);

                            if (file) {
                                reader.readAsDataURL(file);
                            }
                        }


                        var fileURL = URL.createObjectURL(files[i]);

                        vid.src = fileURL;
                        // wait for duration to change from NaN to the actual duration
                        vid.ondurationchange = function () {

                            files_duration.push(this.duration);
                        };

                    }
                    else {
                        files_duration.push("0.0");
                    }
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                    sessionStorage.setItem("Name", files[i].name);
                    sessionStorage.setItem("File", files[i]);
                    fileData.append(files[i].name, files[i]);
                }
                if (FileSize > 100000) {
                    $("#filedownload_progress").modal("open");
                }
                FileSize = formatBytes(FileSize, 2);
                DeleteTempFiles(FeedChannelID, "");
                $(".FileProgressFileName").html(file_name);
                $(".FileProgressSize").html(FileSize);
                $(".FileProgress[progresstype='Loading']").removeClass("d-none");
                $(".FileProgress[progresstype='Complete']").addClass("d-none");
                $(".FileProgress[progresstype='Error']").addClass("d-none");

                $.ajax({
                    type: 'POST',
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedChannelID,
                    data: fileData,
                    contentType: false,
                    cache: false,
                    processData: false,
                    beforeSend: function () {
                    },
                    error: function () {
                        M.toast({ html: "Check your network, try again." }, 1000);
                    },
                    success: function (response) {
                        $.each(response, function (i) {
                            var duration = files_duration[i];
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            var videoWidth = "0";
                            var videoHeight = "0";
                            if (FeedObjectTypeID == "6") {
                                videoWidth = $scope.videoWidth;
                                videoHeight = $scope.videoHeight;
                            }
                            UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, duration, videoWidth, videoHeight);
                        })
                        var ContactID = $("#customer_applicant").val();
                        var inputlength = $(".SearchID").length;
                        var SearchID = $(".SearchID")[inputlength - 1];
                        SearchID = $(SearchID).val();
                        crm_feed_remove_searchResults(SearchID);
                        window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&Page=Pages&ContactID=" + ContactID + "&backpage=" + window.location.href.replace(/&/g, "!");
                    }
                });
            }
        });
    });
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

    //$(document).on("click", ".OpenLocation", function () {
    //    $("#MapPartial").modal("open");
    //})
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

    $(document).on("click", ".OpenLocation", function (e) {
        
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        initializeMap(Latitude, Longitude);
        $("#MapPartial").modal("open");
    });
    function initializeMap(lat, long) {
        try {
            var mapOptions = {
                zoom: 14,
                center: new google.maps.LatLng(lat, long),
                mapTypeId: google.maps.MapTypeId.ROADMAP,
                radius: 1500,

            };
            var marker = new google.maps.Marker({
                map: map,
            });
            marker.Circle = new google.maps.Circle({
                center: new google.maps.LatLng(lat, long),
                radius: 100,
                map: map
            });
            //Circle circle = map.addCircle(new CircleOptions()
            //    .center(new LatLng(latitude, longitude))
            //    .radius(10000)
            //    .strokeColor(Color.RED)
            //    .fillColor(Color.BLUE));
            setTimeout(function () {

                if (document.getElementById('mapPagePartialMap') != null) {
                    map2 = new google.maps.Map(document.getElementById('mapPagePartialMap'),
                        mapOptions);

                    $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                        .click(function () {
                            var that = $(this);
                            if (!that.data('win')) {
                                that.data('win', new google.maps.InfoWindow({
                                    content: 'this is the center'
                                }));
                                that.data('win').bindTo('position', map2, 'center');
                            }
                            that.data('win').open(map);
                        });
                    google.maps.event.addListener(map2, 'dragend', function () {
                        var Latitude = map2.getCenter().lat();
                        var Longitude = map2.getCenter().lng();
                        if (Longitude != undefined) {
                            $("#LocationAutoComplete").attr("Latitude", Latitude);
                            $("#LocationAutoComplete").attr("Longitude", Longitude);
                            DragLocation(Latitude, Longitude);
                        }
                    });
                }
                if (document.getElementById('CreateOfferMapPage') != null) {
                    map = new google.maps.Map(document.getElementById('CreateOfferMapPage'),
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
        catch (ex){

        }
    }
    function DragLocation(Latitude, Longitude) {
        $.ajax({
            type: "GET",
            url: "/workplace/ode_Insert_Contact_CurrentLocation",
            data: {
                PlaceID: "", Formatted_address: "",
                Placename: "", CityID: "", LocalityID: "",
                ContactID: "", Latitude: Latitude, Longitude: Longitude,
                Distance: "", LocationMode: "FeedLocationMode",
                PlaceIDjson: "", FeedID: "", CheckINFlag: ""
            },
            async: false,
            success: function (response) {
                var result = $.parseJSON(response.ActionResult.result).table;
                var PlaceID = result[0].placeid;
                var Formatted_address = result[0].formatted_address;
                var Placename = result[0].placename;
                var CityID = result[0].cityid;
                var CityName = result[0].cityname;
                var LocalityID = result[0].localityid;
                var LocalityName = result[0].localityname;
                if (LocalityName != "" && LocalityName != undefined) {
                    CityName = LocalityName + " , " + CityName;
                }
                $("#LocationAutoComplete").attr("Address", Formatted_address);
                $("#LocationAutoComplete").html(Formatted_address);
                $("#EventLocation").html(Formatted_address);

            }
        })
    }


    

    $(document).on("click", ".EditPageWebsite", function () {
        $('#single_grapevinepage_more_editpage_page_info_editwebsite').find('.UpdatePageDetails').attr("updateMode", "2");
        });

    $(document).on("click", ".PageClicks", function () {
        var FeedChanneliD = $(".GotoPostPage").attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var ClickTypeID = $(this).attr("ClickTypeID");
        var ToolbarButtonID = $(this).attr("ToolbarButtonID");
        if (ToolbarButtonID == "3") {
            ClickTypeID = "3";
        }
        crm_insert_feed_page_clicks(FeedChanneliD, LoginFeedChannelID, ClickTypeID, ToolbarButtonID)
    });
    function crm_insert_feed_page_clicks(FeedChanneliD, ClickbyFeedChannelID, ClickTypeID, ButtonID) {
        $http.get("/workplace/crm_insert_feed_page_clicks?FeedChanneliD=" + FeedChanneliD + "&ClickbyFeedChannelID=" + ClickbyFeedChannelID + "&ClickTypeID=" + ClickTypeID + "&ButtonID=" + ButtonID).then(function mySuccess(response) {

        });
    }

    //From Index
    function crm_get_feed_PageInsights(FeedChannelID, LoginFeedChannelID, InsightDays, SortOption) {
        $http.get("/workplace/crm_get_feed_PageInsights?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&InsightDays=" + InsightDays + "&SortOption=" + SortOption).then(function mySuccess(response) {
            $scope.PageInsightsRecord = $.parseJSON(response.data.ActionResult.result);
            if (SortOption == "0") {
                $scope.InsightPostReach = $scope.PageInsightsRecord.table;
                $scope.InsightPostViews = $scope.PageInsightsRecord.table1;
                $scope.InsightPageFollwers = $scope.PageInsightsRecord.table2;
                $scope.InsightPageLikes = $scope.PageInsightsRecord.table3;
                $scope.InsightNewEngage = $scope.PageInsightsRecord.table4;
                $scope.InsightsCheckIn = $scope.PageInsightsRecord.table5;
                $scope.PostClicks = $scope.PageInsightsRecord.table6;
                $scope.ButtonClicks = $scope.PageInsightsRecord.table7;
                $scope.PostEngageList = $scope.PageInsightsRecord.table8;
                $scope.PostEngagement = $scope.PageInsightsRecord.table9[0];
                $scope.PostReach = $scope.PageInsightsRecord.table10[0];
                $scope.TotalPostEngagement = $scope.PageInsightsRecord.table11[0];
                $scope.TotalPostReach = $scope.PageInsightsRecord.table12[0];
                $scope.EventReach = $scope.PageInsightsRecord.table13;
                $scope.EventResponse = $scope.PageInsightsRecord.table14[0];
                $scope.Eventcount = $scope.PageInsightsRecord.table15[0];
                $scope.EventEngagement = $scope.PageInsightsRecord.table16[0];
                $scope.EventList = $scope.PageInsightsRecord.table17;
            }
            else {
                $scope.PostRecentList = $scope.PageInsightsRecord.table8;
            }
        });
    }

    $(document).on("click", ".OverviewInsight", function (e) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        crm_get_feed_PageInsights(FeedChannelID, LoginFeedChannelID, "28", "0");
    });
    $(document).on("click", ".PageInsights", function (e) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        crm_get_feed_PageInsights(FeedChannelID, LoginFeedChannelID, "28", "0");
    });
    $(document).on("click", ".PostRecentList", function (e) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        crm_get_feed_PageInsights(FeedChannelID, LoginFeedChannelID, "28", "1");
    });

    $scope.SinglePost = function () {
        $scope.SinglePostData = this.x;
        var FeedID = $scope.SinglePostData.feedid;
        GetAllReactions(FeedID);
    }
    function GetAllReactions(FeedID, ObjectID) {
        $http.get("/workplace/GetAllReactions?FeedID=" + FeedID + "&ObjectID=" + ObjectID).then(function mySuccess(response) {
            $scope.InsightFeedReac = response.data;
        });
    }

    $(document).on("click", ".AudienceInsight", function () {
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_get_feed_Page_audience_Insights(FeedChannelID, LoginFeedChannelID, "1000", "0");
    });
    $(document).on("click", ".AudienceCountry", function () {
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_get_feed_Page_audience_Insights(FeedChannelID, LoginFeedChannelID, "1000", "1");
    });
    function crm_get_feed_Page_audience_Insights(FeedChannelID, LoginFeedChannelID, InsightDays, LocationType) {
        $http.get("/workplace/crm_get_feed_Page_audience_Insights?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&InsightDays=" + InsightDays + "&LocationType=" + LocationType).then(function mySuccess(response) {
            $scope.PageInsightsRecord = $.parseJSON(response.data.ActionResult.result);
            if (LocationType == "0") {
                $scope.AudienceLikes = $scope.PageInsightsRecord.table;
                $scope.AudienceLikeImage = $scope.PageInsightsRecord.table1;
                $scope.GenderString = $scope.PageInsightsRecord.table2;
                $scope.AgeGenderList = $scope.PageInsightsRecord.table3;
                $scope.AudienceCity = $scope.PageInsightsRecord.table4;
                $scope.AuOtherLikePages = $scope.PageInsightsRecord.table5;
                if ($scope.AudienceLikeImage != undefined) {
                    var Images = $scope.AudienceLikeImage[0].images;
                    if (Images != null && Images != undefined && Images != "") {
                        $("#ImagesAudienceInsight").html("");
                        Images = Images.split(",");
                        for (var i = 0; i < 10; i++) {
                            if (i < Images.length) {
                                Images[i] = Images[i].split("!");
                                $(".ImagesAudience").append("<img src='" + Images[i][0] + "' alt_firstleter='U' class='vam border1pxf1 coversize'>");
                            }
                        }
                    }
                }
            }
            else {
                $scope.AudienceCountry = $scope.PageInsightsRecord.table4;
            }
        });
    }

    $(document).on("change", "#SendPagePicsToPost", function () {
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {
                $(".pageloader").addClass("showloader");
                fileUpload = $("#SendPagePicsToPost").get(0);
                var files = fileUpload.files;
                var fileData = new FormData();
                var FeedChannelID = $("#SendPagePicsToPost").attr("FeedChannelID");
                DeleteTempFiles(FeedChannelID, "");
                var file_name = "";
                var FileSize = "";
                for (var i = 0; i < files.length; i++) {
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                    sessionStorage.setItem("Name", files[i].name);
                    sessionStorage.setItem("File", files[i]);
                    fileData.append(files[i].name, files[i]);
                }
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
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedChannelID,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, "0.0");
                        });
                        var ContactID = $("#customer_applicant").val();
                        var inputlength = $(".SearchID").length;
                        var SearchID = $(".SearchID")[inputlength - 1];
                        SearchID = $(SearchID).val();
                        crm_feed_remove_searchResults(SearchID);
                        $('#gravine_browser').modal("open");
                        var Applicant_ID = $("#customer_applicant").val();
                        $("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&Page=Pages&ContactID=" + $("#customer_applicant").val() + "&backpage=" + window.location.href.replace(/&/g, "!"));
                        $("body").css("overflow", "hidden");
                        document.getElementById('gravine_browser_iframe').onload = function () {
                            $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
                            $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
                            $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
                            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohome");
                            var Post_Feed = $("iframe[name=gravine_browser]").contents().find("#Post_Feed");
                            var SaveAsDraft = $("iframe[name=gravine_browser]").contents().find("#SaveAsDraft");
                            $(".pageloader").removeClass("showloader");
                            var discardpostingpostfromback = $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback");
                            $(SaveAsDraft).click(function () {
                                $("body").css("overflow", "scroll");
                                $("#gravine_browser_iframe").html("");
                                $(".pageloader").removeClass("showloader");
                                $('#gravine_browser').modal("close");
                            })
                            $(discardpostingpostfromback).click(function () {
                                if (!$(Post_Feed).hasClass("enable-valid-enable")) {
                                    $("body").css("overflow", "scroll");
                                    $("#gravine_browser_iframe").html("");
                                    $(".pageloader").removeClass("showloader");
                                    $('#gravine_browser').modal("close");
                                }
                            })
                            $(backtohomefromiframe).click(function () {
                                var SavePost = $(backtohomefromiframe).attr("SavePost");
                                if (!SavePost) {
                                    $("body").css("overflow", "scroll");
                                    $("#gravine_browser_iframe").html("");
                                    $(".pageloader").removeClass("showloader");
                                    $('#gravine_browser').modal("close");
                                }
                            });
                            $(Post_Feed).click(function () {
                                $(".pageloader").addClass("showloader");
                                setTimeout(function () {
                                    $("body").css("overflow", "scroll");
                                    $("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");
                                    //GetAllFeedsSearch("", "");
                                    $(".pageloader").removeClass("showloader");
                                    $('#gravine_browser').modal("close");
                                }, 5000)
                            });
                        };
                    }
                });
            }
        });
    });
    $(document).on("change", "#SendPageCameraPicsToPost", function () {
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {
                $(".pageloader").addClass("showloader");
                fileUpload = $("#SendPageCameraPicsToPost").get(0);
                var files = fileUpload.files;
                var fileData = new FormData();
                var file_name = "";
                var FileSize = "";
                for (var i = 0; i < files.length; i++) {
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                    sessionStorage.setItem("Name", files[i].name);
                    sessionStorage.setItem("File", files[i]);
                    fileData.append(files[i].name, files[i]);
                }
                if (FileSize > 100000) {
                    $("#filedownload_progress").modal("open");
                }
                FileSize = formatBytes(FileSize, 2);
                $(".FileProgressFileName").html(file_name);
                $(".FileProgressSize").html(FileSize);
                $(".FileProgress[progresstype='Loading']").removeClass("d-none");
                $(".FileProgress[progresstype='Complete']").addClass("d-none");
                $(".FileProgress[progresstype='Error']").addClass("d-none");
                var FeedChannelID = $("#SendPageCameraPicsToPost").attr("FeedChannelID");
                DeleteTempFiles(FeedChannelID, "");
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedChannelID,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, "0.0");
                        })
                        var ContactID = $("#customer_applicant").val();
                        var inputlength = $(".SearchID").length;
                        var SearchID = $(".SearchID")[inputlength - 1];
                        SearchID = $(SearchID).val();
                        crm_feed_remove_searchResults(SearchID);
                        $('#gravine_browser').modal("open");
                        var Applicant_ID = $("#customer_applicant").val();
                        $("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&Page=Pages&ContactID=" + $("#customer_applicant").val() + "&backpage=" + window.location.href.replace(/&/g, "!"));
                        $("body").css("overflow", "hidden");
                        document.getElementById('gravine_browser_iframe').onload = function () {
                            $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
                            $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
                            $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
                            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohome");
                            var Post_Feed = $("iframe[name=gravine_browser]").contents().find("#Post_Feed");
                            var SaveAsDraft = $("iframe[name=gravine_browser]").contents().find("#SaveAsDraft");
                            $(".pageloader").removeClass("showloader");
                            var discardpostingpostfromback = $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback");
                            $(SaveAsDraft).click(function () {
                                $("body").css("overflow", "scroll");
                                $("#gravine_browser_iframe").html("");
                                $(".pageloader").removeClass("showloader");
                                $('#gravine_browser').modal("close");
                            })
                            $(discardpostingpostfromback).click(function () {
                                if (!$(Post_Feed).hasClass("enable-valid-enable")) {
                                    $("body").css("overflow", "scroll");
                                    $("#gravine_browser_iframe").html("");
                                    $(".pageloader").removeClass("showloader");
                                    $('#gravine_browser').modal("close");
                                }
                            })
                            $(backtohomefromiframe).click(function () {
                                var SavePost = $(backtohomefromiframe).attr("SavePost");
                                if (!SavePost) {
                                    $("body").css("overflow", "scroll");
                                    $("#gravine_browser_iframe").html("");
                                    $(".pageloader").removeClass("showloader");
                                    $('#gravine_browser').modal("close");
                                }
                            });
                            $(Post_Feed).click(function () {
                                $(".pageloader").addClass("showloader")
                                setTimeout(function () {

                                    $("body").css("overflow", "scroll");

                                    $("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");

                                    //GetAllFeedsSearch("", "");
                                    $(".pageloader").removeClass("showloader");

                                    $('#gravine_browser').modal("close");
                                }, 5000);
                            });
                        };
                    }
                });
            }
        });
    });
    //$(document).on("click", ".GetAgentDetails", function () {
    //    var FeedChannelID = $(this).attr("FeedChannelID");
    //    var ToolbarButtonID = $(this).attr("ToolbarButtonID");
    //    crm_get_feed_feedchannel_toolbarbutton_agent(FeedChannelID, ToolbarButtonID);
    //});
    //function crm_get_feed_feedchannel_toolbarbutton_agent(FeedChannelID, ToolbarButtonID) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_get_feed_feedchannel_toolbarbutton_agent",
    //        data: { FeedChannelID: FeedChannelID, ToolbarButtonID: ToolbarButtonID },
    //        async: false,
    //        success: function (response) {
    //            var mobile_country_code = response[0].mobile_country_code;
    //            var mobile = response[0].mobile;
    //            var FeedChannelID = response[0].AgentFeedChannelID;
    //            var FeedChannelTitle = response[0].full_name;
    //            var FeedChannelGroupID = response[0].Applicant_ID;
    //            var FNumber = mobile_country_code + mobile;
    //            if (ToolbarButtonID == "3") {
    //                window.location.href = "tel:" + FNumber;
    //            }
    //            if (ToolbarButtonID == "5") {
    //                var FeedChannelLogo = $(this).attr("FeedChannelLogo");
    //                $http.get("/workplace/GetUserInfo?ContactID=" + FeedChannelGroupID).then(function mySuccess(response) {
    //                    $scope.GetUserDetails = response.data;
    //                });
    //                var User_FeedChannelID = $("#user_FeedChannelID").val();
    //                GetChatBackground(User_FeedChannelID);
    //                GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
    //                $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
    //                $(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
    //                $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
    //                $(".MessageBoxUserProfileName").html(FeedChannelTitle);
    //                $("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
    //                $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
    //                $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
    //                $("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
    //                var pubnubchannel = "";
    //                if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
    //                    pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
    //                }
    //                else {
    //                    pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
    //                }
    //                pubnub_FeedChannelID = pubnubchannel;
    //                $("#typingstatus").addClass("d-none");
    //                $("#SingleHeader").removeClass("d-none");
    //                $("#SingleHeader").removeClass("hide");
    //                $("#GroupHeader").addClass("d-none");
    //                $("#GroupHeader").addClass("hide");
    //                $(".SendContactToUser").removeClass("d-none");
    //                $(".SendContactToUser").removeClass("hide");
    //                $("#BroadcastHeader").addClass("d-none");
    //                $("#BroadcastHeader").addClass("hide");
    //                $("#PageHeader").addClass("d-none");
    //                $("#PageHeader").addClass("hide");
    //                pubnub.subscribe({ channels: [pubnubchannel], withPresence: true });
    //                GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
    //                crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);
    //                $(".ShareChatProfile").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/User_Profile?FeedChannelID=" + FeedChannelID + "#Intent;scheme=https;");
    //                ChatMessageChannel = pubnubchannel;
    //                $("#typingstatus").addClass("d-none");
    //                $(".PostFloat_Participant[btnType!='plus_btn']").hide();
    //                var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID + "#Intent;scheme=https";
    //                $(".SendContactToUser").attr("href", href);
    //                GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
    //                $("#teammessages").modal("open");
    //                var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
    //                if (isBlocked == 0) {
    //                    getOnlineStatus(pubnubchannel, FeedChannelID);
    //                }
    //            }
    //        }
    //    });
    //}
    $(document).on("click", ".GetAllNotifications", function (e) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var PageFeedChannelID = $(this).attr("PageFeedChannelID");
        var PageType = $(this).attr("PageType");
        if (PageFeedChannelID == "undefined" || PageFeedChannelID == undefined || PageFeedChannelID == null || PageFeedChannelID == "null") {
            PageFeedChannelID = "0";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_get_feed_notifications",
            data: { FeedChannelID: FeedChannelID, NotificationID: "0", IsRecent: "0", IsFriendRequest: "0", PageFeedChannelID: PageFeedChannelID, PageType: PageType },
            async: false,
            success: function (response) {
                $(".AllNotifications").html(response);
                $(".notificationdiv").each(function () {
                    if ($(this).html().trim() == "") {
                        $(this).remove();
                    }
                });
            }
        });
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".GetAllPagesFeeds", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var ParticipantTypeID = "15";
        var posttype = $(this).attr("posttype");
        var pagename = $(this).attr("pagename");
        if (posttype == "NewsFeed") {
            $(".PageFeedTitle").html("Pages News Feed");
            $(".pageloader").addClass("showloader");
        }
        else {
            $(".PageFeedTitle").html(pagename + " - Posts");
        }
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: ParticipantTypeID, ObjectTypeID: "0", FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
            async: true,
            success: function (response) {
                $("#AllpagesFeeds").html(response);
                $(".pageloader").removeClass("showloader");
            }
        });
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".GetadsData", function () {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        crm_insert_feed_AdAccounts("get", FeedChannelID, "0", "", "", "", "");
        crm_feed_AdResponseButtons();
    });
    $(document).on("click", ".BindCampaign", function () {
        var AdAccountID = $(this).attr("AdAccountID");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        crm_insert_feed_AdCampaigns("get", FeedChannelID, AdAccountID, "", "", "", "");
        $(this).parent().parent().find(".blue").removeClass("blue");
        $(this).parent().addClass("blue");
    });
    $(document).on("click", ".BindAdSets", function () {
        var AdAccountID = $(this).attr("AdAccountID");
        var AdCampaignID = $(this).attr("AdCampaignID");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        crm_insert_feed_AdSets("get", FeedChannelID, AdAccountID, AdCampaignID, "0", "", "", "", "", "", "", "");
        $(this).parent().parent().find(".purple").removeClass("purple");
        $(this).parent().addClass("purple");
    });
    $(document).on("click", ".BindAds", function () {
        var AdAccountID = $(this).attr("AdAccountID");
        var AdCampaignID = $(this).attr("AdCampaignID");
        var AdSetID = $(this).attr("AdSetID");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        crm_insert_feed_AdAds("get", FeedChannelID, AdAccountID, AdCampaignID, AdSetID, "", "", "", "", "");
        $(this).parent().parent().find(".pink").removeClass("pink");
        $(this).parent().addClass("pink");
    });
    function crm_feed_AdResponseButtons() {
        $http.get("/workplace/crm_feed_AdResponseButtons").then(function mySuccess(response) {
            $scope.AdResponseButtons = response.data;
        })
    }
    $(document).on("click", ".SetAdAccount", function () {
        $(".CreateAccount").attr("Mode", "");
    });
    $(document).on("click", ".CreateAccount", function () {
        var AdAccountID = "0";
        var AdAccountName = $("#AccountName").val();
        var ResponseCallBackUrl = $("#ResponseCallBackUrl").val();
        var OxyzenLead = $("#OxyzenLead").prop("checked");
        var EntityTypeID1 = "";
        var EntityID1 = "";
        if (OxyzenLead == true) {
            OxyzenLead = "1";
        }
        else {
            OxyzenLead = "0";
        }
        var AccountActive = $("#AccountActive").prop("checked");
        if (AccountActive == true) {
            AccountActive = "1";
        }
        else {
            AccountActive = "0";
        }
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var Mode = $(this).attr("Mode");
        if (Mode == "Edit") {
            FeedChannelID = $(this).attr("FeedChannelID");
            AdAccountID = $("#AccountName").attr("AdAccountID");
            EntityTypeID1 = $(this).attr("AdAccountEntityTypeID");
            EntityID1 = $(this).attr("AdAccountEntityID");
        }
        crm_insert_feed_AdAccounts("Insert", FeedChannelID, AdAccountID, OxyzenLead, AdAccountName, ResponseCallBackUrl, AccountActive, EntityTypeID1, EntityID1);
    });
    $(document).on("click", ".EditAdAccounts", function () {
        var AdAccountID = $(this).attr("AdAccountID");
        var AdAccountName = $(this).attr("AdAccountName");
        var ResponseCallBackUrl = $(this).attr("ResponseCallBackURL");
        var OxyzenLead = $(this).attr("OXYZENLead");
        var AccountActive = $(this).attr("Active");
        var FeedChannelID = $(this).attr("AdAccountFeedChannelID");
        var AdAccountEntityTypeID = $(this).attr("AdAccountEntityTypeID");
        var AdAccountEntityID = $(this).attr("AdAccountEntityID");
        $("#AccountName").val(AdAccountName);
        $("#AccountName").attr("AdAccountID", AdAccountID);
        $("#ResponseCallBackUrl").val(ResponseCallBackUrl);
        $(".CreateAccount").attr("Mode", "Edit");
        $(".CreateAccount").attr("FeedChannelID", FeedChannelID);
        $(".CreateAccount").attr("AdAccountEntityTypeID", AdAccountEntityTypeID);
        $(".CreateAccount").attr("AdAccountEntityID", AdAccountEntityID);
        if (OxyzenLead == "1") {
            $("#OxyzenLead").prop("checked", true);
        }
        else {
            $("#OxyzenLead").prop("checked", false);
        }
        if (AccountActive == "1") {
            $("#AccountActive").prop("checked", true);
        }
        else {
            $("#AccountActive").prop("checked", false);
        }
    });
    $(document).on("click", ".DeleteAdAccounts", function () {
        var AdAccountName = "";
        var ResponseCallBackUrl = "";
        var OxyzenLead = "1";
        var AdAccountID = $(this).attr("AdAccountID");
        var AccountActive = "1";
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        crm_insert_feed_AdAccounts("delete", FeedChannelID, AdAccountID, OxyzenLead, AdAccountName, ResponseCallBackUrl, AccountActive, "", "");
    });
    function crm_insert_feed_AdAccounts(ActionType, FeedChannelID, AdAccountID, OxyzenLead, AdAccountName, ResponseCallBackUrl, Active, EntityTypeID1, EntityID1) {
        $http.get("/workplace/crm_insert_feed_AdAccounts?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&AdAccountID=" + AdAccountID + "&OxyzenLead=" + OxyzenLead + "&AdAccountName=" + AdAccountName + "&ResponseCallBackUrl=" + ResponseCallBackUrl + "&Active=" + Active + "&EntityTypeID1=" + EntityTypeID1 + "&EntityID1=" + EntityID1).then(function mySuccess(response) {
            if (ActionType == "get") {
                $scope.AdAccounts = response.data;
            }
            if (ActionType == "Insert") {
                crm_insert_feed_AdAccounts("get", FeedChannelID, "0", "", "", "", "");
            }
        })
    }
    $(document).on("click", ".Setadcampaign", function () {
        var AdAccountID = $(this).attr("AdAccountID");
        $(".AdCampaignCreate").attr("AdAccountID", AdAccountID);
        $(".AdCampaignCreate").attr("Mode", "");
    });
    $(document).on("click", ".AdCampaignCreate", function () {
        var AdCampaignName = $("#AdCampaignName").val();
        if (AdCampaignName == "") {
            M.toast({ html: "Enter Campaign Name" }, 1000);
            return false;
        }
        var AdAccountID = $(this).attr("AdAccountID");
        var AdCampaignActive = $("#AdCampaignActive").prop("checked");
        if (AdCampaignActive == true) {
            AdCampaignActive = "1";
        }
        else {
            AdCampaignActive = "0";
        }
        var AdCampaignAudienceID = "0";
        var SaveAs = $(".AdAudienceSave").attr("SaveAs");
        if (SaveAs == "Name") {
            AdCampaignAudienceID = $scope.NewAudienceId;
        }
        else {
            AdCampaignAudienceID = "0";
        }
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var Mode = $(this).attr("Mode");
        if (Mode == "Edit") {
            AdAccountID = $("#AccountName").attr("AdAccountID");
        }
        crm_insert_feed_AdCampaigns("Insert", FeedChannelID, AdAccountID, "0", AdCampaignName, AdCampaignAudienceID, AdCampaignActive, SaveAs);
        crm_insert_feed_AdCampaigns("get", FeedChannelID, AdAccountID, "0", "", "", "");
    });
    $(document).on("click", ".EditAdCampaign", function () {
        var AdAccountID = $(this).attr("AdAccountID");
        var CampaignName = $(this).attr("CampaignName");
        var AdCampaignID = $(this).attr("AdCampaignID");
        var AdCampaignActive = $(this).attr("Active");
        var AdCampaignAudienceID = $(this).attr("AdCampaignAudienceID");
        $(".AdCampaignCreate").attr("Mode", "Edit");
        $("#AdCampaignName").val(CampaignName);
        $("#AdCampaignName").attr("AdCampaignID", AdCampaignID);
        $(".AdCampaignCreate").attr("AdAccountID", AdAccountID);
        if (AdCampaignActive == "1") {
            $("#AdCampaignActive").prop("checked", true);
        }
        else {
            $("#AdCampaignActive").prop("checked", false);
        }
    });
    $(document).on("click", ".DeleteAdCampaigns", function () {
        var AdAccountID = $(this).attr("AdAccountID");
        var AdCampaignID = $(this).attr("AdCampaignID");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        crm_insert_feed_AdCampaigns("delete", FeedChannelID, AdAccountID, AdCampaignID, "", "", "");
    });
    function crm_insert_feed_AdCampaigns(ActionType, FeedChannelID, AdAccountID, AdCampaignID, AdCampaignName, AdCampaignAudienceID, Active, SaveAs) {
        $http.get("/workplace/crm_insert_feed_AdCampaigns?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&AdAccountID=" + AdAccountID + "&AdCampaignID=" + AdCampaignID + "&AdCampaignName=" + AdCampaignName + "&AdCampaignAudienceID=" + AdCampaignAudienceID + "&Active=" + Active).then(function mySuccess(response) {
            if (ActionType == "get") {
                $scope.AdCampaigns = response.data;
            }
            if (ActionType == "Insert") {
                var NewAdCampaignID = response.data;
                if (NewAdCampaignID != "" && NewAdCampaignID != "0") {
                    if (SaveAs == "Campaign") {
                        var AdCampaignGender = [];
                        var AdAudienceSaveasName = $("#AdAudienceSaveasName").val();
                        var AdCampaignAgeFrom = $("#AdCampaignAgeFrom").val();
                        var AdCampaignAgeTo = $("#AdCampaignAgeTo").val();
                        if ($(".AdCampaignGender:checked").length > 0) {
                            $(".AdCampaignGender:checked").each(function () {
                                var Value = $(this).attr("value");
                                AdCampaignGender.push(Value);
                            });
                        }
                        var AdCampaignGenderList = AdCampaignGender.join(",");
                        var location_flag = "0";
                        var UserFeedChannelID = $("#user_FeedChannelID").val();
                        crm_insert_feed_AdCampaign_Audience("Insert", UserFeedChannelID, NewAdCampaignID, "", "0", AdCampaignAgeFrom, AdCampaignAgeTo, AdCampaignGenderList, location_flag, "", "", "", "", "");
                        var PlaceType = $(".AdAudienceSave").attr("PlaceType");
                        var CountryID = $(".AdAudienceSave").attr("CountryID");
                        var StateID = $(".AdAudienceSave").attr("StateID");
                        var CityID = $(".AdAudienceSave").attr("CityID");
                        var RegionID = $(".AdAudienceSave").attr("RegionID");
                        var LocalityID = $(".AdAudienceSave").attr("LocalityID");
                        if (PlaceType == "CountryID" || PlaceType == "StateID" || PlaceType == "CityID" || PlaceType == "RegionID" || PlaceType == "LocalityID") {
                            location_flag = "1";
                        }
                        var NewAudienceId = $scope.NewAudienceId;
                        if (PlaceType != "" && PlaceType != undefined && NewAudienceId != "" && NewAudienceId !== undefined && location_flag == "1") {
                            crm_insert_feed_AdCampaign_Audience("Insert", UserFeedChannelID, NewAdCampaignID, "", NewAudienceId, "", "", "", location_flag, CountryID, StateID, CityID, RegionID, LocalityID);
                        }
                        $("#AppendLocationAds").html("");
                    }
                }
            }
        })
    }
    $(document).on("click", ".SetAdsLocation", function () {
        var PlaceType = $(this).attr("PlaceType");
        var PlaceName = $(this).attr("PlaceName");
        var CountryID = $(this).attr("CountryID");
        var StateID = $(this).attr("StateID");
        var CityID = $(this).attr("CityID");
        var RegionID = $(this).attr("RegionID");
        var LocalityID = $(this).attr("LocalityID");
        $("#AppendLocationAds").append("<div class='d-flex border1pxccc brds5pxmb8pxpadding10px'>" +
            "<i class='material-icons mr10px alignv_s' >location_on</i >" +
            "<div class='bold f16px blac-text fg1 alignv_s'>" + PlaceName + "</div>" +
            "<a href ='#!' class='box30px mw30px point-flex waves-effect circle material-icons RemoveDivAds'> delete</a > " +
            "</div >");
        $(".AdAudienceSave").attr("PlaceID", PlaceID);
        $(".AdAudienceSave").attr("PlaceType", PlaceType);
        $(".AdAudienceSave").attr("CountryID", CountryID);
        $(".AdAudienceSave").attr("StateID", StateID);
        $(".AdAudienceSave").attr("CityID", CityID);
        $(".AdAudienceSave").attr("RegionID", RegionID);
        $(".AdAudienceSave").attr("LocalityID", LocalityID);
        $(".SearchLocation_search").val(PlaceName);
        $("#searchlocation_modalfrme").modal("close");
    });
    $(document).on("click", ".RemoveDivAds", function () {
        $(this).parent().remove();
    });
    $(document).on("click", ".AdAudienceSave", function () {
        var AdCampaignGender = [];
        var AdAudienceSaveasName = $("#AdAudienceSaveasName").val();
        var AdCampaignAgeFrom = $("#AdCampaignAgeFrom").val();
        var AdCampaignAgeTo = $("#AdCampaignAgeTo").val();
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        if ($(".AdCampaignGender:checked").length > 0) {
            $(".AdCampaignGender:checked").each(function () {
                var Value = $(this).attr("value");
                AdCampaignGender.push(Value);
            });
        }
        var AdCampaignGenderList = AdCampaignGender.join(",");
        var location_flag = "0";

        if (AdAudienceSaveasName != "") {
            crm_insert_feed_AdCampaign_Audience("Insert", UserFeedChannelID, "0", AdAudienceSaveasName, "0", AdCampaignAgeFrom, AdCampaignAgeTo, AdCampaignGenderList, location_flag, CountryID, StateID, CityID, RegionID, LocalityID);

            var PlaceType = $(".AdAudienceSave").attr("PlaceType");
            var CountryID = $(".AdAudienceSave").attr("CountryID");
            var StateID = $(".AdAudienceSave").attr("StateID");
            var CityID = $(".AdAudienceSave").attr("CityID");
            var RegionID = $(".AdAudienceSave").attr("RegionID");
            var LocalityID = $(".AdAudienceSave").attr("LocalityID");
            if (PlaceType == "CountryID" || PlaceType == "StateID" || PlaceType == "CityID" || PlaceType == "RegionID" || PlaceType == "LocalityID") {
                location_flag = "1";
            }
            var NewAudienceId = $scope.NewAudienceId;
            if (PlaceType != "" && PlaceType != undefined && NewAudienceId != "" && NewAudienceId !== undefined && location_flag == "1") {
                crm_insert_feed_AdCampaign_Audience("Insert", UserFeedChannelID, "0", "", NewAudienceId, "", "", "", location_flag, CountryID, StateID, CityID, RegionID, LocalityID);
            }

            $(".AdAudienceSave").attr("SaveAs", "Name");
            $("#AppendLocationAds").html("");
        }
        else {
            alert("Enter Name");
            return false;
        }
    });
    $(document).on("click", ".GetAdCampaign_Audience", function () {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        crm_insert_feed_AdCampaign_Audience("get", FeedChannelID, "0", "", "", "", "", "", "0", "", "", "", "", "");
    });
    function crm_insert_feed_AdCampaign_Audience(ActionType, FeedChannelID, AdCampaignID, AudienceName, AudienceID, AgeFrom, AgeTo, GenderIDList, location_flag, CountryID, StateID, CityID, Region_ID, LocalityID) {
        $http.get("/workplace/crm_insert_feed_AdCampaign_Audience?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&AdCampaignID=" + AdCampaignID + "&AudienceName=" + AudienceName + "&AudienceID=" + AudienceID + "&AgeFrom=" + AgeFrom + "&AgeTo=" + AgeTo + "&GenderIDList=" + GenderIDList + "&location_flag=" + location_flag + "&CountryID=" + CountryID + "&StateID=" + StateID + "&CityID=" + CityID + "&Region_ID=" + Region_ID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
            if (ActionType == "get") {
                $scope.AdCampaign_Audience = response.data;
            }
            if (ActionType == "Insert") {
                $scope.NewAudienceId = response.data;
            }
        })
    }
    $(document).on("click", ".SetadSets", function () {
        var AdAccountID = $(this).attr("AdAccountID");
        var AdCampaignID = $(this).attr("AdCampaignID");
        $(".AdSetsCreate").attr("AdCampaignID", AdCampaignID);
        $(".AdSetsCreate").attr("AdAccountID", AdAccountID);
        $(".AdSetsCreate").attr("Mode", "");
    });
    $(document).on("click", ".AdSetsCreate", function () {
        var AdsResponseAgent = "";
        if (Mode == "Edit") {
            AdSetID = $("#AdSetsName").attr("AdSetID");
        }
        var AdSetID = "0";
        var AdSetName = $("#AdSetsName").val();
        var AdSetsBudget = $("#AdSetsBudget").val();
        var AdSetsDailyBudget = $("#AdSetsDailyBudget").val();
        var AdAccountID = $(this).attr("AdAccountID");
        var AdCampaignID = $(this).attr("AdCampaignID");
        var AdSetsActive = $("#AdSetsActive").prop("checked");
        if (AdSetsActive == true) {
            AdSetsActive = "1";
        }
        else {
            AdSetsActive = "0";
        }
        var ReferenceID = $("#AdSetsReferenceID").val();

        $(".AgentAdSets:checked").each(function () {
            if (AdsResponseAgent == "") {
                AdsResponseAgent = $(this).attr("AdminContactFeedChannelID");
            }
            else {
                AdsResponseAgent = AdsResponseAgent + "," + $(this).attr("AdminContactFeedChannelID");
            }
        });
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var Mode = $(this).attr("Mode");
        crm_insert_feed_AdSets("Insert", FeedChannelID, AdAccountID, AdCampaignID, AdSetID, AdSetName, "INR", AdSetsBudget, AdSetsDailyBudget, ReferenceID, AdsResponseAgent, AdSetsActive);
    });
    $(document).on("click", ".EditAdSets", function () {
        var AdSetName = $(this).attr("AdSetName");
        var AdSetsBudget = $(this).attr("Budget");
        var AdSetsDailyBudget = $(this).attr("DailyBudget");
        var AdAccountID = $(this).attr("AdAccountID");
        var AdCampaignID = $(this).attr("AdCampaignID");
        var AdSetID = $(this).attr("AdSetID");
        var AdSetsActive = $(this).attr("Active");
        var ReferenceID = $(this).attr("EntityReferenceID");
        var AdsResponseAgent = "0";
        $(".AdSetsCreate").attr("Mode", "Edit");
        $(".AdSetsCreate").attr("AdAccountID", AdAccountID);
        $(".AdSetsCreate").attr("AdCampaignID", AdCampaignID);
        $("#AdSetsName").val(AdSetName);
        $("#AdSetsName").attr("AdSetID", AdSetID);
        $("#AdSetsBudget").val(AdSetsBudget);
        $("#AdSetsDailyBudget").val(AdSetsDailyBudget);
        $("#AdSetsReferenceID").val(ReferenceID);
        if (AdSetsActive == "1") {
            $("#AdSetsActive").prop("checked", true);
        }
        else {
            $("#AdSetsActive").prop("checked", false);
        }
        var AdSetsAgents = $scope.AdSets._AdSetsAgents;
        $.each(AdSetsAgents, function (i) {
            if (AdSetsAgents[i].CRMAssociateFeedChannelID != "" && AdSetsAgents[i].CRMAssociateFeedChannelID != "0" && AdSetID == AdSetsAgents[i].AdSetID) {
                $(".AgentDivAdSets").find(".AgentAdSets[AdminContactFeedChannelID='" + AdSetsAgents[i].CRMAssociateFeedChannelID + "']").prop("checked", true);
            }
        });
    });
    $(document).on("click", ".DeleteAdSets", function () {
        var AdSetName = "";
        var AdSetsBudget = "";
        var AdSetsDailyBudget = "";
        var AdAccountID = $(this).attr("AdAccountID");
        var AdCampaignID = $(this).attr("AdCampaignID");
        var AdSetsActive = "1";
        var ReferenceID = "0";
        var AdsResponseAgent = "0";
        var AdSetID = $(this).attr("AdSetID");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        crm_insert_feed_AdSets("delete", FeedChannelID, AdAccountID, AdCampaignID, AdSetID, AdSetName, "INR", AdSetsBudget, AdSetsDailyBudget, ReferenceID, AdsResponseAgent, AdSetsActive);
    });
    function crm_insert_feed_AdSets(ActionType, FeedChannelID, AdAccountID, AdCampaignID, AdSetID, AdSetName, Currency, Budget, DailyBudget, ReferenceID, ResponseAgents, Active) {
        $http.get("/workplace/crm_insert_feed_AdSets?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&AdAccountID=" + AdAccountID + "&AdCampaignID=" + AdCampaignID + "&AdSetID=" + AdSetID + "&AdSetName=" + AdSetName + "&Currency=" + Currency + "&Budget=" + Budget + "&DailyBudget=" + DailyBudget + "&ReferenceID=" + ReferenceID + "&ResponseAgents=" + ResponseAgents + "&Active=" + Active).then(function mySuccess(response) {

            if (ActionType == "get") {
                $scope.AdSets = response.data;
            }
            if (ActionType == "Insert") {
            }
        })
    }
    $(document).on("click", ".Setads", function () {
        var AdAccountID = $(this).attr("AdAccountID");
        var AdCampaignID = $(this).attr("AdCampaignID");
        var AdSetID = $(this).attr("AdSetID");
        $(".AdsCreate").attr("AdCampaignID", AdCampaignID);
        $(".AdsCreate").attr("AdAccountID", AdAccountID);
        $(".AdsCreate").attr("AdSetID", AdSetID);
        $(".AdsCreate").attr("Mode", "");
    });
    $(document).on("click", ".AdsCreate", function () {
        var AdID = "0";
        var AdAdsName = $("#AdAdsName").val();
        var AdResponseButtonsVal = $("#AdResponseButtonsVal").val();
        var AdAdsFeed = $("#AdAdsFeed").val();
        var AdAccountID = $(this).attr("AdAccountID");
        var AdCampaignID = $(this).attr("AdCampaignID");
        var AdSetID = $(this).attr("AdSetID");
        var AdAdsActive = $("#AdAdsActive").prop("checked");
        if (AdAdsActive == true) {
            AdAdsActive = "1";
        }
        else {
            AdAdsActive = "0";
        }
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var Mode = $(this).attr("Mode");
        if (Mode == "Edit") {
            AdID = $("#AdID").attr("AdID");
        }
        crm_insert_feed_AdAds("Insert", FeedChannelID, AdAccountID, AdCampaignID, AdSetID, AdID, AdAdsName, AdResponseButtonsVal, AdAdsFeed, AdAdsActive);
    });
    $(document).on("click", ".EditAds", function () {
        var AdAdsName = $(this).attr("AdName");
        var AdResponseButtonsVal = $(this).attr("AdResponseButtonID");
        var AdAdsFeed = $(this).attr("FeedID");
        var AdAccountID = $(this).attr("AdAccountID");
        var AdCampaignID = $(this).attr("AdCampaignID");
        var AdSetID = $(this).attr("AdSetID");
        var AdAdsActive = $(this).attr("Active");
        var AdImpressions = $(this).attr("AdImpressions");
        $(".AdsCreate").attr("Mode", "Edit");
        $("#AdAdsName").val(AdAdsName);
        $("#AdAdsName").attr("AdID", AdID);
        $("#AdAdsFeed").val(AdAdsFeed);
        $(".AdsCreate").attr("AdCampaignID", AdCampaignID);
        $(".AdsCreate").attr("AdAccountID", AdAccountID);
        $(".AdsCreate").attr("AdSetID", AdSetID);
        if (AdAdsActive == "1") {
            $("#AdAdsActive").prop("checked", true);
        }
        else {
            $("#AdAdsActive").prop("checked", false);
        }
        $("#AdResponseButtonsVal").val(AdResponseButtonsVal);
    });
    $(document).on("click", ".DeleteAds", function () {
        var AdAdsName = "";
        var AdResponseButtonsVal = "";
        var AdAdsFeed = "";
        var AdAccountID = $(this).attr("AdAccountID");
        var AdCampaignID = $(this).attr("AdCampaignID");
        var AdSetID = $(this).attr("AdSetID");
        var AdID = $(this).attr("AdID");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        crm_insert_feed_AdAds("delete", FeedChannelID, AdAccountID, AdCampaignID, AdSetID, AdID, AdAdsName, AdResponseButtonsVal, AdAdsFeed, "1");
    });

    function crm_insert_feed_AdAds(ActionType, FeedChannelID, AdAccountID, AdCampaignID, AdSetID, AdID, AdName, AdResponseButtonID, FeedID, Active) {
        $http.get("/workplace/crm_insert_feed_AdAds?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&AdAccountID=" + AdAccountID + "&AdCampaignID=" + AdCampaignID + "&AdSetID=" + AdSetID + "&AdID=" + AdID + "&AdName=" + AdName + "&AdResponseButtonID=" + AdResponseButtonID + "&FeedID=" + FeedID + "&Active=" + Active).then(function mySuccess(response) {

            if (ActionType == "get") {
                $scope.AdAds = response.data;
            }
            if (ActionType == "Insert") {
            }
        })
    }
    var GlobalAdAccountID = 0;
    var GlobalAdCampaignID = 0;
    var GlobalAdSetID = 0;
    var GlobalAdID = 0;
    $scope.AdsAccResponse = function () {
        var Data = this.x;
        GlobalAdAccountID = Data.AdAccountID;
        GlobalAdCampaignID = 0;
        GlobalAdSetID = 0;
        GlobalAdID = 0;
        crm_get_Feed_ad_response(Data.AdAccountID, "0", "0", "0", "0", "", "", "1", "10");
    }
    $scope.AdsCampResponse = function () {
        var Data = this.x;
        GlobalAdAccountID = Data.AdAccountID;
        GlobalAdCampaignID = Data.AdCampaignID;
        GlobalAdSetID = 0;
        GlobalAdID = 0;
        crm_get_Feed_ad_response(Data.AdAccountID, Data.AdCampaignID, "0", "0", "0", "", "", "1", "10");
    }
    $scope.AdsSetsResponse = function () {
        var Data = this.x;
        GlobalAdAccountID = Data.AdAccountID;
        GlobalAdCampaignID = Data.AdCampaignID;
        GlobalAdSetID = Data.AdSetID;
        GlobalAdID = 0;
        crm_get_Feed_ad_response(Data.AdAccountID, Data.AdCampaignID, Data.AdSetID, "0", "0", "", "", "1", "10");
    }
    $scope.AdsResponse = function () {
        var Data = this.x;
        GlobalAdAccountID = Data.AdAccountID;
        GlobalAdCampaignID = Data.AdCampaignID;
        GlobalAdSetID = Data.AdSetID;
        GlobalAdID = Data.AdID;
        crm_get_Feed_ad_response(Data.AdAccountID, Data.AdCampaignID, Data.AdSetID, Data.AdID, "0", "", "", "1", "10");
    }
    var AdsLoad = 0;
    function crm_get_Feed_ad_response(AdAccountID, AdCampaignID, AdSetID, AdID, Seen, FromDate, Todate, PageID, PageSize) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        $http.get("/workplace/crm_get_Feed_ad_response?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&AdAccountID=" + AdAccountID +
            "&AdCampaignID=" + AdCampaignID + "&AdSetID=" + AdSetID + "&AdID=" + AdID + "&Seen=" + Seen + "&FromDate=" + FromDate + "&Todate=" + Todate + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                
                AdsLoad = 0;
                $scope.AdsPageNo = PageID;
                if (PageID == "1") {
                    $scope.AdResponseList = obj.table;
                }
                else {
                    $scope.AdResponseList = $scope.AdResponseList.concat(obj.table);
                }
        });
    }

    /*
    * FileSaver.js
    * A saveAs() FileSaver implementation.
    *
    * By Eli Grey, http://eligrey.com
    *
    * License : https://github.com/eligrey/FileSaver.js/blob/master/LICENSE.md (MIT)
    * source  : http://purl.eligrey.com/github/FileSaver.js
    */

    // The one and only way of getting global scope in all environments
    // https://stackoverflow.com/q/3277182/1008999
    var _global = typeof window === 'object' && window.window === window
        ? window : typeof self === 'object' && self.self === self
            ? self : typeof global === 'object' && global.global === global
                ? global
                : this

    function bom(blob, opts) {
        if (typeof opts === 'undefined') opts = { autoBom: false }
        else if (typeof opts !== 'object') {
            console.warn('Deprecated: Expected third argument to be a object')
            opts = { autoBom: !opts }
        }

        // prepend BOM for UTF-8 XML and text/* types (including HTML)
        // note: your browser will automatically convert UTF-16 U+FEFF to EF BB BF
        if (opts.autoBom && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(blob.type)) {
            return new Blob([String.fromCharCode(0xFEFF), blob], { type: blob.type })
        }
        return blob
    }

    function download(url, name, opts) {
        var xhr = new XMLHttpRequest()
        xhr.open('GET', url)
        xhr.responseType = 'blob'
        xhr.onload = function () {
            saveAs(xhr.response, name, opts)
        }
        xhr.onerror = function () {
            console.error('could not download file')
        }
        xhr.send()
    }

    function corsEnabled(url) {
        var xhr = new XMLHttpRequest()
        // use sync to avoid popup blocker
        xhr.open('HEAD', url, false)
        try {
            xhr.send()
        } catch (e) { }
        return xhr.status >= 200 && xhr.status <= 299
    }

    // `a.click()` doesn't work for all browsers (#465)
    function click(node) {
        try {
            node.dispatchEvent(new MouseEvent('click'))
        } catch (e) {
            var evt = document.createEvent('MouseEvents')
            evt.initMouseEvent('click', true, true, window, 0, 0, 0, 80,
                20, false, false, false, false, 0, null)
            node.dispatchEvent(evt)
        }
    }

    // Detect WebView inside a native macOS app by ruling out all browsers
    // We just need to check for 'Safari' because all other browsers (besides Firefox) include that too
    // https://www.whatismybrowser.com/guides/the-latest-user-agent/macos
    var isMacOSWebView = _global.navigator && /Macintosh/.test(navigator.userAgent) && /AppleWebKit/.test(navigator.userAgent) && !/Safari/.test(navigator.userAgent)

    var saveAs = _global.saveAs || (
        // probably in some web worker
        (typeof window !== 'object' || window !== _global)
            ? function saveAs() { /* noop */ }

            // Use download attribute first if possible (#193 Lumia mobile) unless this is a macOS WebView
            : ('download' in HTMLAnchorElement.prototype && !isMacOSWebView)
                ? function saveAs(blob, name, opts) {
                    var URL = _global.URL || _global.webkitURL
                    var a = document.createElement('a')
                    name = name || blob.name || 'download'

                    a.download = name
                    a.rel = 'noopener' // tabnabbing

                    // TODO: detect chrome extensions & packaged apps
                    // a.target = '_blank'

                    if (typeof blob === 'string') {
                        // Support regular links
                        a.href = blob
                        if (a.origin !== location.origin) {
                            corsEnabled(a.href)
                                ? download(blob, name, opts)
                                : click(a, a.target = '_blank')
                        } else {
                            click(a)
                        }
                    } else {
                        // Support blobs
                        a.href = URL.createObjectURL(blob)
                        setTimeout(function () { URL.revokeObjectURL(a.href) }, 4E4) // 40s
                        setTimeout(function () { click(a) }, 0)
                    }
                }

                // Use msSaveOrOpenBlob as a second approach
                : 'msSaveOrOpenBlob' in navigator
                    ? function saveAs(blob, name, opts) {
                        name = name || blob.name || 'download'

                        if (typeof blob === 'string') {
                            if (corsEnabled(blob)) {
                                download(blob, name, opts)
                            } else {
                                var a = document.createElement('a')
                                a.href = blob
                                a.target = '_blank'
                                setTimeout(function () { click(a) })
                            }
                        } else {
                            navigator.msSaveOrOpenBlob(bom(blob, opts), name)
                        }
                    }

                    // Fallback to using FileReader and a popup
                    : function saveAs(blob, name, opts, popup) {
                        // Open a popup immediately do go around popup blocker
                        // Mostly only available on user interaction and the fileReader is async so...
                        popup = popup || open('', '_blank')
                        if (popup) {
                            popup.document.title =
                                popup.document.body.innerText = 'downloading...'
                        }

                        if (typeof blob === 'string') return download(blob, name, opts)

                        var force = blob.type === 'application/octet-stream'
                        var isSafari = /constructor/i.test(_global.HTMLElement) || _global.safari
                        var isChromeIOS = /CriOS\/[\d]+/.test(navigator.userAgent)

                        if ((isChromeIOS || (force && isSafari) || isMacOSWebView) && typeof FileReader !== 'undefined') {
                            // Safari doesn't allow downloading of blob URLs
                            var reader = new FileReader()
                            reader.onloadend = function () {
                                var url = reader.result
                                url = isChromeIOS ? url : url.replace(/^data:[^;]*;/, 'data:attachment/file;')
                                if (popup) popup.location.href = url
                                else location = url
                                popup = null // reverse-tabnabbing #460
                            }
                            reader.readAsDataURL(blob)
                        } else {
                            var URL = _global.URL || _global.webkitURL
                            var url = URL.createObjectURL(blob)
                            if (popup) popup.location = url
                            else location.href = url
                            popup = null // reverse-tabnabbing #460
                            setTimeout(function () { URL.revokeObjectURL(url) }, 4E4) // 40s
                        }
                    }
    )

    _global.saveAs = saveAs.saveAs = saveAs

    if (typeof module !== 'undefined') {
        module.exports = saveAs;
    }
    $(document).on("click", ".AdDownload", function (e) {
        //var FileSaver = "";
        ////var FileSaver = require('file-saver');
        //var blob = new Blob([document.getElementById('exportable').innerHTML], {
        //    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8"
        //});
        //saveAs(blob, "Report.xls");

        $.ajax({
            type: "GET",
            url: "/workplace/DataTableToCSV",
            data: {},
            async: false,
            success: function (response) {
                var FileName = response;
            }
        })
    });
    
    $(document).on("change", ".AdDownRB", function (e) {
        var value = $(this).attr("value");//page
        if (value == "2") {
            $(".AdDownRBShowHide").removeClass("hide");
        }
        else {
            $(".AdDownRBShowHide").addClass("hide");
        }
    });
    $("#Ad_Responses_page").scroll(function (e) {
        var ele = $(".AdListDiv").last();
        if (ele.length > 0) {
            var pos = $(ele)[0].getBoundingClientRect();

            if (parseFloat(pos.top) <= $(window).height()) {
                $("#Ad_Responses_page").addClass("bottomloader");
                var PageNo = $scope.AdsPageNo;
                PageNo = parseInt(PageNo) + 1;
                if (!isNaN(PageNo)) {
                    if (AdsLoad == 0) {
                        AdsLoad = 1;
                        crm_get_Feed_ad_response(GlobalAdAccountID, GlobalAdCampaignID, GlobalAdSetID, GlobalAdID, "0", "", "", PageNo, "10");
                    }
                }
                $("#Ad_Responses_page").removeClass("bottomloader");
            }
            else {
                $("#Ad_Responses_page").removeClass("bottomloader");
            }
        }
    });
    $(document).on("click", ".bindPeople", function (e) {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        PeopleandPages("", "0", FeedChannelID, "15");
        e.stopImmediatePropagation();
    });
    function PeopleandPages(SearchString, Requested, FeedChannelID, FeedChannelParticipantTypeID) {
        $http.get("/workplace/SearchAllFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=" + FeedChannelID + "&PageID=1&PageSize=20").then(function mySuccess(response) {
            $scope.usersallPeople = response.data;
        });
    }
    $scope.UDF_DateRange = function () {
        var SearchType = $scope.main_model.Selected_dateType;
        var MinDate = $scope.main_model.Selected_MinDate;
        var MaxDate = $scope.main_model.Selected_MaxDate;
        var Count = $scope.main_model.Selected_Count;

        //LeadIndexFactory.UDF_DateRange(SearchType, MinDate, MaxDate, Count).then(function mySuccess(response) {
        $http.get("/OxyzenCRM/UDF_DateRange?SearchType=" + SearchType + "&MinDate=" + MinDate + "&MaxDate=" + MaxDate + "&Count=" + Count).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result[0]);
            if (obj.length > 0) {
                $scope.main_model.crm_FromDate = obj[0].fromdate;
                $scope.main_model.crm_ToDate = obj[0].todate;
                $scope.main_model.crm_FromDate_Formatted = obj[0].formattedfromdate;
                $scope.main_model.crm_ToDate_Formatted = obj[0].formattedtodate;
                //$scope.crm_get_dashboard();
            }
        });
    }

    ode_get_date_periods();
    function ode_get_date_periods() {
        $http.get("/OxyzenCRM/ode_get_date_periods").then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result[0]);
            $scope.crm_DatePeriods = obj;
        });
    }
    $scope.main_model.Selected_Date_Type = "Today";
    $scope.main_model.Selected_dateType = "Today";
    $scope.main_model.Selected_MinDate = "";
    $scope.main_model.Selected_MaxDate = "";
    $scope.main_model.Selected_Count = 0;
    $scope.UDF_DateRange();
    $scope.Select_Date_Range = function () {
        $scope.main_model.Selected_Date_Type = this.x.daterange;
        $scope.main_model.Selected_dateType = this.x.daterangeparam;
        $scope.main_model.Selected_MinDate = "";
        $scope.main_model.Selected_MaxDate = "";
        $scope.main_model.Selected_Count = 0;
        $scope.UDF_DateRange();
    }
    $scope.add_sub_dates = function (val) {
        $scope.main_model.Selected_Count = $scope.main_model.Selected_Count + val;
        $scope.UDF_DateRange();
    }
    $(document).on("click", ".GetYourFriendsPageRole", function (e) {
        var SearchYourFriends = $("#SearchYourFriends").val();
        $rootScope.SearchFriendsPartial(SearchYourFriends, "0", "1", "1", "50");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".BindFriends", function (e) {
        var Contact_ID = $("#customer_applicant").val();
        GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        e.stopImmediatePropagation();
    });
    $(document).on("keyup", "#SearchPageRoles", function (e) {
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            var Contact_ID = $("#customer_applicant").val();
            GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", SearchString, "0");
        }
        else if (SearchString.length == 0) {
            var Contact_ID = $("#customer_applicant").val();
            GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        }
        e.stopImmediatePropagation();
    });
    $("#addpeoplesearch").scroll(function (e) {
        var windowheight = $("#addpeoplesearch").height();
        var documentheight = $("#addpeoplesearch").find(".modal-content").height();
        var scrolltop = $("#addpeoplesearch").scrollTop();
        var SearchString = $("#SearchPageRoles").val();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var Contact_ID = $("#customer_applicant").val();
            var PageNo = $("#addpeoplesearch").find(".PageroleId").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", SearchString);
            }
        }
    });
    $(document).on("click", ".PageroleId", function (e) {
        var FeedChannelParticipantGroupID = $(this).attr("FeedChannelParticipantGroupID");
        var FriendFeedChannelID = $(this).attr("FriendFeedChannelID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        var FeedChannelAdminRoleID = $(this).attr("FeedChannelAdminRoleID");
        var image = $(this).attr("image");
        $("#editperson_seeting").modal("open");
        $("#PageRoleFriendName").html(FeedChannelTitle);
        $("#PageRoleFriendLogo").attr("src", image);
        $("#PageRoleFriendName").attr("FeedChannelParticipantGroupID", FeedChannelParticipantGroupID);
        $(".AddFriendPageRole").attr("FriendFeedChannelID", FriendFeedChannelID);
        $(".AddFriendPageRole").attr("FeedChannelParticipantGroupID", FeedChannelParticipantGroupID);
        if (FeedChannelAdminRoleID == "1" || FeedChannelAdminRoleID == "2" || FeedChannelAdminRoleID == "3" || FeedChannelAdminRoleID == "4" || FeedChannelAdminRoleID == "5" || FeedChannelAdminRoleID == "6") {
            $(".PageRoleIdRadio[value='" + FeedChannelAdminRoleID + "']").prop("checked", true);
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".AddFriendPageRole", function (e) {
        var ContactID = $(this).attr("FeedChannelParticipantGroupID");//friend
        var TypeAction = $(this).attr("TypeAction");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        var AdminRoleID = $(".PageRoleIdRadio:checked").attr("value");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_admin",
            data: {
                FeedChannelID: FeedChannelID, AdminRoleID: AdminRoleID, ContactID: ContactID, TypeAction: TypeAction
            },
            async: false,
            success: function (response) {
                GetPageDetails(FeedChannelID, LoginFeedChannelID, "28", "SinglePage");
                $("#editperson_seeting").modal("close");
                $("#addpeoplesearch").modal("close");
            }
        })
        e.stopImmediatePropagation();
    });
    function GetAllFriendsList(contactid, Mutual, Recent, Suggestion, PageID, PageSize, SearchString, SortOption) {
        var ssn = $("#customer_applicant").val();
        if (SearchString == undefined) {
            SearchString = "";
        }
        $http.get("/workplace/GetAllFriendsList?LoginID=" + ssn + "&FriendID=" + contactid + "&FriendFeedChannelID=0&Mutual=" + Mutual + "&Recent=" + Recent
            + "&Suggestion=" + Suggestion + "&SearchString=" + SearchString + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SortOption=" + SortOption).then(function mySuccess(response) {
                if (PageID == "1") {
                    $scope.GetAllFriendsList = response.data;
                    CountLoad = 0;
                }
                else {
                    refreshsuggested = 0;
                    $scope.GetAllFriendsList.PageID = response.data.PageID
                    $scope.GetAllFriendsList._User_Friends_List = $scope.GetAllFriendsList._User_Friends_List.concat(response.data._User_Friends_List);
                }
                $scope.Mode = "";
                if (contactid == ssn) {
                    $scope.Mode = "Edit";
                }
                else {
                    $scope.Mode = "Display";
                }
                setTimeout(function () {
                    $(".tabs").tabs();
                }, 3000);

            });
    }

    var Favourite = 0;
    var Message = 0;
    var FanBadge = 0;
    var AllowPostStorySharingtoStories = 1;
    var Publish = 1;
    var SimilarPageSuggestion = 0;
    var ProfanityFilter = 0;
    var ProfnityFilterwordList = "";
    var AwayMessage = 0;
    var AwayMessageText = "";
    var AutomatedFAQ = 0;
    var ReplyInstant = 0;
    var InstantReplyMessage = "";
    var CommunityTabShowTaggedPost = 0;
    var PhysicalLocation = "0";
    var AppointmentInvitation = "0";
    var TravelToCustomers = "0";
    var OnlineGoodsServices = "0";
    function GetPageDetails(FeedChannelID, LoginFeedChannelID, InsightDays, type) {
        $http.get("/workplace/GetPageDetails?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
            $scope.SinglePageRecord = $.parseJSON(response.data.ActionResult.result);
            $scope.SinglePageData = $scope.SinglePageRecord.table[0];
            $scope.SinglePageData._FeedChannelPageCategory = $scope.SinglePageRecord.table1;
            $scope.SinglePageData._TabIcontable = $scope.SinglePageRecord.table2;
            $scope.SinglePageData._ToolbarButtonIcontable = $scope.SinglePageRecord.table3;
            $scope.SinglePageData._FriendsImage = $scope.SinglePageRecord.table4;
            $scope.SinglePageData._Feed_EditPage_Setting = $scope.SinglePageRecord.table6[0];
            $scope.SinglePageData._ToolbarTabAdd = $scope.SinglePageRecord.table7;
            $scope.SinglePageData._AdminRoles = $scope.SinglePageRecord.table8;
            $scope.FeedChannelPageTypeID = $scope.SinglePageData.FeedChannelPageTypeID;
            $scope.FeedChannelPageType = $scope.SinglePageData.FeedChannelPageType;
            $rootScope.CollectionFeedChannelID = $scope.SinglePageData.feedchannelid;
            var IsAdmin = $scope.SinglePageData.isadmin;
            var Images = $scope.SinglePageData._FriendsImage[0].images;
            if (Images != null && Images != undefined && Images != "") {
                $("#ImagesPageInsight").html("");
                Images = Images.split(",");
                for (var i = 0; i < 3; i++) {
                    if (i < Images.length) {
                        Images[i] = Images[i].split("!");
                        //$("#ImagesPage").append("<img src='" + Images[i][0] + "' alt_firstleter='U' class='vam border1pxf1 coversize'>");
                        $(".ImagesFriends").append("<img src='" + Images[i][0] + "' alt_firstleter='U' class='vam border1pxf1 coversize'>");
                    }
                }
            }
            
                $("#GroupDescription").val($scope.SinglePageData.pagename);
                var MembersName = "";
                $("#GroupMembers").html("");
                var j = 0;
        });
    }
    $scope.BindSetting = function () {
        var Data = $scope.SinglePageData._Feed_EditPage_Setting;
            //crm_get_feed_groups("7", "Suggested", "0", "0");
            //GetService("GET", FeedChannelID);
            PhysicalLocation = $scope.SinglePageData.PhysicalLocation;
            AppointmentInvitation = $scope.SinglePageData.AppointmentInvitation;
            TravelToCustomers = $scope.SinglePageData.TravelToCustomers;
            OnlineGoodsServices = $scope.SinglePageData.OnlineGoodsServices;
            if ($scope.SinglePageData._Feed_EditPage_Setting != undefined) {
                Favourite = $scope.SinglePageData._Feed_EditPage_Setting.favourite;
                Message = $scope.SinglePageData._Feed_EditPage_Setting.message;
                Publish = $scope.SinglePageData._Feed_EditPage_Setting.publish;
                AllowPostStorySharingtoStories = $scope.SinglePageData._Feed_EditPage_Setting.allowpoststorysharingtostories;
                SimilarPageSuggestion = $scope.SinglePageData._Feed_EditPage_Setting.similarpagesuggestion;
                ProfanityFilter = $scope.SinglePageData._Feed_EditPage_Setting.profanityfilter;
                ProfnityFilterwordList = $scope.SinglePageData._Feed_EditPage_Setting.profnityfilterwordlist;
                AwayMessage = $scope.SinglePageData._Feed_EditPage_Setting.awaymessage;
                AwayMessageText = $scope.SinglePageData._Feed_EditPage_Setting.awaymessagetext;
                AutomatedFAQ = $scope.SinglePageData._Feed_EditPage_Setting.automatedfaq;
                ReplyInstant = $scope.SinglePageData._Feed_EditPage_Setting.replyinstant;
                InstantReplyMessage = $scope.SinglePageData._Feed_EditPage_Setting.instantareply;
                CommunityTabShowTaggedPost = $scope.SinglePageData._Feed_EditPage_Setting.communitytabshowtaggedpost;

                
                $("input[name=Pricerange][value='" + $scope.SinglePageData._Feed_EditPage_Setting.pricerange + "']").prop("checked", true);
                $("#PageSettingcurrency [Symbol='" + $scope.SinglePageData._Feed_EditPage_Setting.currency + "']").attr("selected", "selected");
                $(".PageSettingcurrencyHtml").html($scope.SinglePageData._Feed_EditPage_Setting.currency);
                var AllowVisitorPost = $scope.SinglePageData._Feed_EditPage_Setting.allowvisitorpost;
                var AllowVisitorVideoPhotos = $scope.SinglePageData._Feed_EditPage_Setting.allowvisitorvideophotos;
                var ApproveVisitorPost = $scope.SinglePageData._Feed_EditPage_Setting.approvevisitorpost;
                if (AllowVisitorPost == false) {
                    $(".AllowVisitorPost[value='0']").prop("checked", true);
                    $(".AllowVisitorPostMoreShowhide").addClass("hide");
                }
                else {
                    $(".AllowVisitorPost[value='1']").prop("checked", true);
                    $(".AllowVisitorPostMoreShowhide").removeClass("hide");
                }

                 FanBadge = $scope.SinglePageData._Feed_EditPage_Setting.fanbadge;
                if (FanBadge == true) {
                    FanBadge = 1;
                    $(".FanBadge").prop("checked", true);
                }
                else {
                    FanBadge = 0;
                    $(".FanBadge").prop("checked", false);
                }


                if (AllowVisitorVideoPhotos == true) {
                    $("#AllowVisitorVideoPhotos").prop("checked", true);
                }
                else {
                    Message = 0;
                    $("#AllowVisitorVideoPhotos").prop("checked", false);
                }
                if (ApproveVisitorPost == true) {
                    $("#ApproveVisitorPost").prop("checked", true);
                }
                else {
                    Message = 0;
                    $("#ApproveVisitorPost").prop("checked", false);
                }
            }
            if (Favourite == true) {
                Favourite = 1;
            }
            else {
                Favourite = 0;
            }
            if (Message == true) {
                Message = 1;
                $(".EditPageSettingMessage[value=1]").prop("checked", true);
            }
            else {
                Message = 0;
                $(".EditPageSettingMessage[value=0]").prop("checked", true);
            }
            if (Publish == false) {
                Publish = 0;
                $(".EditPageSettingPublish[value=0]").prop("checked", true);
            }
            else {
                Publish = 1;
                $(".EditPageSettingPublish[value=1]").prop("checked", true);
            }
            if (AllowPostStorySharingtoStories == false) {
                AllowPostStorySharingtoStories = 0;
                $(".EditPageSettingPostShare[value=0]").prop("checked", true);
            }
            else {
                AllowPostStorySharingtoStories = 1;
                $(".EditPageSettingPostShare[value=1]").prop("checked", true);
            }
            if (SimilarPageSuggestion == true) {
                SimilarPageSuggestion = 1;
                $(".EditPageSettingSimilarPageSugg[value=1]").prop("checked", true);
            }
            else {
                SimilarPageSuggestion = 0;
                $(".EditPageSettingSimilarPageSugg[value=0]").prop("checked", true);
            }
            if (ProfanityFilter == true) {
                ProfanityFilter = 1;
                $(".ProfanityFilter[value=1]").prop("checked", true);
            }
            else {
                ProfanityFilter = 0;
                $(".ProfanityFilter[value=0]").prop("checked", true);
            }
            if (ProfnityFilterwordList != undefined && ProfnityFilterwordList != null && ProfnityFilterwordList != "") {
                $("#ProfnityFilterwordList").val(ProfnityFilterwordList);
            }
            if (AwayMessage == true) {
                AwayMessage = 1;
                $("#AwayMessage").prop("checked", true);
                $('#AwayMessageTextDiv').show();
            }
            else {
                AwayMessage = 0;
                $("#AwayMessage").prop("checked", false);
                $('#AwayMessageTextDiv').hide();
        }

        

            if (AwayMessageText != undefined && AwayMessageText != "" && AwayMessageText != null) {
                $("#AwayMessageText").val(AwayMessageText);
        }

        if (AutomatedFAQ == true) {
            AutomatedFAQ = 1;
            $("#AutomatedFAQ").prop("checked", true);
        }
        else {
            AutomatedFAQ = 0;
            $("#AutomatedFAQ").prop("checked", false);
        }


            if (ReplyInstant == true) {
                ReplyInstant = 1;
                $("#InstantReply").prop("checked", true);
                $('#InstantReplyMessageDiv').show();
            }
            else {
                ReplyInstant = 0;
                $("#InstantReply").prop("checked", false);
                $('#InstantReplyMessageDiv').hide();
            }
            if (InstantReplyMessage != undefined && InstantReplyMessage != "" && InstantReplyMessage != null) {
                $("#InstantReplyMessage").val(InstantReplyMessage);
            }
            if (CommunityTabShowTaggedPost == true) {
                CommunityTabShowTaggedPost = 1;
                $(".CommunityTagPost[value=1]").prop("checked", true);
            }
            else {
                CommunityTabShowTaggedPost = 0;
                $(".CommunityTagPost[value=0]").prop("checked", true);
            }
        
    }


    //------------------crm_get_feed_page_messages--------------------
    $scope.GroupsMessages_SinglePage = function () {
        GetAllGroupsMessages_SinglePage("1");
    };

    function GetAllGroupsMessages_SinglePage(PageId) {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_page_messages?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID+"&PageId=" + PageId).then(function mySuccess(response) {
            $scope.feed_page_messagesList = $.parseJSON(response.data.ActionResult.result);   
            $scope.feed_page_messages = $scope.feed_page_messagesList.table;
        });

    }

    $scope.GetAllGroupsAndPagesForMessageList=function(AgentFeedChannelID) {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var PageID = "1";
        GetAllGroupsAndPagesForMessage(FeedChannelID, LoginFeedChannelID, PageID, AgentFeedChannelID);
    }
    
    function GetAllGroupsAndPagesForMessage(FeedChannelID, LoginFeedChannelID, PageID, AgentFeedChannelID) {
        
        $http.get("/workplace/GetAllGroupsAndPagesForMessage?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&PageId=" + PageID + "&AgentFeedChannelID=" + AgentFeedChannelID).then(function mySuccess(response) {
                refreshsuggested = 0;
                $rootScope.chat_refreshsuggested = 0;
                
            $scope.GetAllGroupsAndPages = response.data;
            
                $("#AllChannels_Popup").modal("open");
                window.location.href = "intent://GetAllPermissions#Intent;scheme=https;";
           
                       
        });


    }


    $rootScope.RefreshFeedChannels = function (PageID, PageSize, type, LabelID) {
        var UnreadChat = "0";
        var NonContact = "0";

        var ParticipantTypeID = $(".GetAllGroups.selected").attr("ParticipantTypeID");
        var FeedTypeID = $(".GetAllGroups.selected").attr("FeedTypeID");
        var ObjectTypeID = $(".GetAllGroups.selected").attr("ObjectTypeID");
        var ButtonName = $(".GetAllGroups.selected").attr("ButtonName");
        if (ButtonName == "Activities" || ButtonName == "Media" || ButtonName == "Lists") {
            var ButtonID = $(".MediaChild[Parent='" + ButtonName + "']").attr("value");
            FeedTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("FeedTypeID");
            ObjectTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("ObjectTypeID");
            ParticipantTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("ParticipantTypeID");
        }
        if (ButtonName == "Messages" && type != "keyup") {
            $(".broadcast_on_linkboardmsgbtn").removeClass("d-none");
            $(".broadcast_on_linkboardmsgbtn").show();
            $(".search_on_linkboardmsgbtn").hide();
        }
        else {
            $(".broadcast_on_linkboardmsgbtn").addClass("d-none");
            $(".search_on_linkboardmsgbtn").show();
        }
        if (PageID == "" || PageID == undefined || PageID == null) {
            PageID = "1";
        }
        if (PageSize == "" || PageSize == undefined || PageSize == null) {
            PageSize = "20";
        }
        if (type == "Get Groups") {
            ParticipantTypeID = "7";
        }
        else if (type == "Get Workteams") {
            ParticipantTypeID = "9";
        }
        else if (type == "Get Business") {
            ParticipantTypeID = "15";
        }
        else if (type == "Get Contacts") {
            ParticipantTypeID = "1";
        }
        else if (type == "Get UnreadChats") {
            UnreadChat = "1";
        }
        else if (type == "Non-Contacts") {
            NonContact = "1";
        }
        else if (type == "Load Desktop Channels") {
            ParticipantTypeID = "0";
            FeedTypeID = "1";
            ObjectTypeID = "0";
            ButtonName = "Message";
        }
        else if (type == "Labelled") {
            ButtonName = "Labelled Channels";
        }
        if (!LabelID) {
            LabelID = "0";
        }
        if (!ParticipantTypeID && urlParam("OpenDesktopChat") == "Yes") {
            ParticipantTypeID = "0";
        }
        if (!FeedTypeID && urlParam("OpenDesktopChat") == "Yes") {
            FeedTypeID = "1";
        }
        if (!ObjectTypeID && urlParam("OpenDesktopChat") == "Yes") {
            ObjectTypeID = "0";
        }
        if (!ButtonName && urlParam("OpenDesktopChat") == "Yes") {
            ButtonName = "Message";
        }
        GetHomePageGroups(ParticipantTypeID, FeedTypeID, ObjectTypeID, ButtonName, LabelID, PageID, PageSize, UnreadChat, NonContact);
    }

    function GetHomePageGroups(ParticipantTypeID, FeedTypeID, ObjectTypeID, ButtonName, LabelID, PageID, PageSize, UnreadChat, NonContact) {
        var ContactID = $("#customer_applicant").val();
        var EntityTypeID = $("#EntityTypeID").val();
        var EntityID = $("#EntityID").val();
        var SortBy = $("#SortItems").find(".sortby:checked").attr("SortType");
        var ParticipantType = ButtonName;
        var StarredFeed = "";
        var FeedLabelID = "";
        var SearchString = "";
        ParticipantType = "Your " + ButtonName;
        if (ButtonName == "Starred Messages") {
            StarredFeed = "1";
            FeedLabelID = "0";
        }
        else if (ButtonName == "Labelled Messages" || ButtonName == "Labelled Channels") {
            StarredFeed = "0";
            FeedLabelID = LabelID;
        }
        else if (ButtonName == "Messages") {
            SearchString = $(".SearchChatFeedChannels").val();
        }
        else {
            StarredFeed = "0";
            FeedLabelID = "0";
        }
        if (PageID == "" || PageID == undefined || PageID == null) {
            PageID = "1";
        }
        if (PageSize == "" || PageSize == undefined || PageSize == null) {
            PageSize = "20";
        }
        if ($('#activities').is(':visible')) {
            SearchString = $('#activities').find("#filterchannel").val();
        }
        if (!UnreadChat) {
            UnreadChat = "0";
        }
        if (!NonContact) {
            NonContact = "0";
        }
        GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, ParticipantTypeID, SortBy, "", SearchString, FeedTypeID,
            ObjectTypeID, ButtonName, StarredFeed, FeedLabelID, PageID, PageSize, UnreadChat, NonContact);

        $(".ParticipantTypes").html(ParticipantType);
        $(".GetSortItems[grouplist='GroupPopUp']").attr("ParticipantTypeID", ParticipantTypeID);
        if ($(".GetAllGroups.selected").length > 0) {
            $(".PostFloat_Participant[btnType!='plus_btn']").removeClass("d-none");
        }
    }

    function GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, ParticipantTypeID, SortBy, GroupList, SearchString, FeedTypeID,
        ObjectTypeID, ButtonName, StarredFeed, FeedLabelID, PageID, PageSize, UnreadChat, NonContact) {
        if (ParticipantTypeID == "16") {
            ParticipantTypeID = "0";
        }
        if (!PageID) {
            PageID = "1";
        }
        if (!PageSize) {
            PageSize = "20";
        }
        if (!SearchString) {
            SearchString = "";
        }
        if (!UnreadChat) {
            UnreadChat = "0";
        }
        if (!NonContact) {
            NonContact = "0";
        }
        $http.get("/workplace/GetAllPrefrencesGroupList?ContactID=" + ContactID + "&EntityTypeID=" + EntityTypeID + "&EntityID=" + EntityID
            + "&ParticipantTypeID=" + ParticipantTypeID + "&SortBy=" + SortBy + "&SearchString=" + SearchString
            + "&FeedTypeID=" + FeedTypeID + "&ObjectTypeID=" + ObjectTypeID + "&StarredFeed=" + StarredFeed
            + "&FeedLabelID=" + FeedLabelID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&UnreadChat=" + UnreadChat + "&NonContact=" + NonContact).then(function mySuccess(response) {
                refreshsuggested = 0;
                $rootScope.chat_refreshsuggested = 0;
                var LabelledFrom = $(".StarredMessageChannel").attr("LabelledFrom");
                if (LabelledFrom == "Preferences" || LabelledFrom == undefined) {
                    if (PageID == "1") {
                        if (ParticipantTypeID == "0" || ParticipantTypeID == "1") {
                            $scope.GetAllGroupsAndPages = response.data;
                        }
                        else if (ParticipantTypeID == "7") {
                            $scope.GetAllGroups = response.data;
                        }
                        else if (ParticipantTypeID == "9") {
                            $scope.GetAllWorkteams = response.data;
                        }
                        else if (ParticipantTypeID == "15") {
                            $scope.GetAllPages = response.data;
                        }
                    }
                    else {
                        slidercount = 0;
                        refreshsuggested = 0;
                        $("body").removeClass("bottomloader");
                        $scope.GetAllGroupsAndPages._Feed_Channel_List = $scope.GetAllGroupsAndPages._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                    }
                }
                else if (LabelledFrom == "ChatInbox") {
                    if (PageID == "1") {
                        $scope.AllLabelledChats = response.data;
                    }
                    else {
                        refreshsuggested = 0;
                        $("body").removeClass("bottomloader");
                        $scope.AllLabelledChats._Feed_Channel_List = $scope.AllLabelledChats._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                    }
                }
                $(".pageloader").removeClass("showloader");
                if (GroupList == "Grouptab") {
                }
                else {
                    $("#GroupAndPages").attr("ParticpantTypeID", ParticipantTypeID);
                }
                $("a[feedchannellogo='{{x.FeedChannelLogo}}']").addClass("hide");
                setTimeout(function () {
                    if (ButtonName == "Messages" || ButtonName == "Starred Messages" || ButtonName == "Labelled Messages") {
                        $(".AudioCallTouserChat").removeClass("hide");
                        $(".VideoCallTouserChat").removeClass("hide");
                        $(".ParticipantMessage").removeClass("hide");
                        $(".RefreshAllgroups").children().removeClass("fa-spin");
                        if (ButtonName == "Starred Messages") {
                            $(".gotofeedsgroup").attr("href", "#starredchatmsg_grapevinechat");
                            $(".gotofeedsgroup").addClass("GetChannelsStarredMessages");
                            $(".gotofeedsgroup").addClass("modal-trigger");
                            $(".GetChannelsStarredMessages").removeClass("gotofeedsgroup");
                            $(".GetChannelsStarredMessages").attr("MsgsOf", "Starred");
                        }
                        if (ButtonName == "Labelled Messages") {
                            $(".gotofeedsgroup").addClass("GetChannelsStarredMessages");

                            $(".GetChannelsStarredMessages").removeClass("gotofeedsgroup");
                            $(".GetChannelsStarredMessages").attr("MsgsOf", "Labelled");
                            $(".GetChannelsStarredMessages").attr("FeedLabelID", FeedLabelID);
                        }
                        ShowOnlineUser();
                    }
                    else {
                        $(".ParticipantMessage").addClass("hide");
                        $(".AudioCallTouserChat").addClass("hide");
                        $(".VideoCallTouserChat").addClass("hide");
                    }
                }, 1000)
            });
    }

    function ShowOnlineUser() {
        chat_pubnub;
        pubnub.hereNow({
            channels: [globalChannel],
            includeUUIDs: true,
            includeState: true
        },
            (status, response) => {
                var abc = JSON.stringify(response);
                var result = response.channels[globalChannel].occupants;
                $.each(result, function (i) {
                    $(".gotofeedsgroup[FeedChannelID='" + result[i].uuid + "']").next().find(".userchatprofile").addClass(onlinechatclass);
                })
            });
    }

    $(".feed_page_messagesdiv").scroll(function (e) {
        var windowheight = $(this).height();
        var documentheight = $(this).find(".getlength").height();
        var scrolltop = $(this).scrollTop();

        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            var PageNo = "1";

            PageNo = $("#single_grapevinepage_Messages").attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            $("#single_grapevinepage_Messages").attr("PageNo", PageNo);
            GetAllGroupsMessages_SinglePage(PageNo);
        }
    });

    //------------------crm_get_feed_page_messages--------------------



    $(document).on("change", "#EditPageSettingPin", function (e) {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_feed_pin_FeedChannels?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            GetPageDetails(FeedChannelID, LoginFeedChannelID, "28", "SinglePage");
        });
        e.stopImmediatePropagation();
    });
    $(document).on("change", "#EditPageSettingFav", function (e) {
        var value = $(this).is(":checked");
        Favourite = value;
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });
    $(document).on("change", ".EditPageSettingMessage", function (e) {
        var value = $(this).attr("value");
        Message = value;
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });
    $(document).on("change", ".EditPageSettingPostShare", function (e) {
        var value = $(this).attr("value");
        AllowPostStorySharingtoStories = value;
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });
    $(document).on("change", ".EditPageSettingPublish", function (e) {
        var value = $(this).attr("value");
        Publish = value;
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });
    $(document).on("change", ".EditPageSettingSimilarPageSugg", function (e) {
        var value = $(this).attr("value");
        SimilarPageSuggestion = value;
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });
    $(document).on("change", ".ProfanityFilter", function (e) {
        var value = $(this).attr("value");
        ProfanityFilter = value;
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });
    $(document).on("click", "#BtnProfnityFilterwordList", function (e) {
        ProfnityFilterwordList = $("#ProfnityFilterwordList").val();
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });


    //-----------------AutomatedFaq---------------
    $(document).on("change", "#AutomatedFAQ", function (e) {
        if ($(this).prop("checked") == true) {
            AutomatedFAQ = "1";
        }
        else {
            AutomatedFAQ = "0";
        }
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });
    
    //-----------------AutomatedFaq---------------

    //-----------------AwayMessage---------------
    $(document).on("change", "#AwayMessage", function (e) {
        if ($(this).prop("checked") == true) {
            AwayMessage = "1";
            $('#AwayMessageTextDiv').show();
        }
        else {
            AwayMessage = "0";
            $('#AwayMessageTextDiv').hide();
        }
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });

    $(document).on("focusout", "#AwayMessageText", function (e) {

        AwayMessageText = $("#AwayMessageText").val();
        if (AwayMessageText.trim() != "") {
            crm_update_feed_page_setting();
            e.stopImmediatePropagation();
        }
    });

    $(document).on("change", "#AwayMessageTextSave", function (e) {
        AwayMessageText = $("#AwayMessageText").val();
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });

    //-----------------AwayMessage---------------


    //-----------------InstantReply---------------

    $(document).on("change", "#InstantReply", function (e) {
        if ($(this).prop("checked") == true) {
            ReplyInstant = "1";
            $('#InstantReplyMessageDiv').show();
        }
        else {
            ReplyInstant = "0";
            $('#InstantReplyMessageDiv').hide();
        }
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });

    $(document).on("focusout", "#InstantReplyMessage", function (e) {
        
        InstantReplyMessage = $("#InstantReplyMessage").val();
        if (InstantReplyMessage.trim() != "") {
            crm_update_feed_page_setting();
            e.stopImmediatePropagation();
        }
    });
      

    $(document).on("change", "#InstantReplyMessageSave", function (e) {
        InstantReplyMessage = $("#InstantReplyMessage").val();
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });

        //-----------------InstantReply---------------

    $(document).on("change", ".AllowVisitorPost", function (e) {
        var value = $(".AllowVisitorPost:checked").attr("value");
        if (value == "1") {
            $("#AllowVisitorVideoPhotos").prop("checked", true);
            $("#ApproveVisitorPost").prop("checked", true);
            $(".AllowVisitorPostMoreShowhide").removeClass("hide");
        }
        else {
            $("#AllowVisitorVideoPhotos").prop("checked", false);
            $("#ApproveVisitorPost").prop("checked", false);
            $(".AllowVisitorPostMoreShowhide").addClass("hide");
        }
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });

    $(document).on("change", "#AllowVisitorVideoPhotos", function (e) {
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });

    $(document).on("change", "#ApproveVisitorPost", function (e) {
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });

    

    

    $(document).on("change", ".CommunityTagPost", function (e) {
        var value = $(this).attr("value");
        CommunityTabShowTaggedPost = value;
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });


    $(document).on("click", ".SavePageSettings", function (e) {
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });


    $(document).on("change", ".FanBadge", function (e) {
        FanBadge = $(".FanBadge:checked").length;
        crm_update_feed_page_setting();
        e.stopImmediatePropagation();
    });


    $scope.PageLocation = function (e) {
        crm_update_feed_page_setting(e);
        e.stopImmediatePropagation();
    }
    

    


    

    bind_Currency_Country();

    function bind_Currency_Country() {
        $http.get("/workplace/bind_Currency").then(function mySuccess(response) {
            $scope.bind_Currency_Country = response.data;
            setTimeout(function () {
                
                $("#PageSettingcurrency [Symbol='INR']").attr("selected", "selected");
                $("#PageSettingcurrency").formSelect();
            }, 500);
            
        });
    }

    $(document).on("change", "input[name=Pricerange]", function (e) {
        crm_update_feed_page_setting(e);
    })

    //$(document).on("change", "#PageSettingcurrency", function (e) {
    //    crm_update_feed_page_setting(e);
    //})

    //-------------------Show_Insert_SocialMediaContact------

    ode_insert_social_media();

    function ode_insert_social_media() {
        $scope.SocialMediaOtherAccountsAdd = "0";
        $http.get("/workplace/ode_insert_social_media").then(function mySuccess(response) {
            $scope.BindSocialMediaList = $.parseJSON(response.data.ActionResult.result);


        });
    }

    Show_Insert_SocialMediaContact()

    function Show_Insert_SocialMediaContact() {
        var FeedChannelID = urlParam("FeedChannelID");
        $("#AddOtherAccounts").val("");
        $("#AddSocialMediaListId").val("0");
        $(".AddSocialMediaListIdHtml").html("Select");
        

        $http.get("/workplace/Show_Insert_SocialMediaContact?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.SocialMediaContactList = $.parseJSON(response.data.ActionResult.result);

            ode_insert_social_media();
        });
    }

    $scope.AddOtherAccounts = function () {
        Show_Insert_SocialMediaContact();
    }

    
    $scope.AddSocialMediaOtherAccountsList = function (type) {

        //if (type == "Add") {
            var AddOtherAccounts = $("#AddOtherAccounts").val();
        var AddSocialMediaListId = $("#AddSocialMediaListId option:selected").val();
            var ActionType = "Insert";

        if (AddSocialMediaListId != undefined && AddSocialMediaListId != "0" && AddSocialMediaListId != null && AddOtherAccounts != undefined && AddOtherAccounts != null && AddOtherAccounts != "") {
            Insert_SocialMediaContact(ActionType, AddSocialMediaListId, AddOtherAccounts);
            setTimeout(function () {
                M.toast({ html: "Your changes have been saved" }, 1000);
                Show_Insert_SocialMediaContact();
                }, 500);
            }
        //}

            //setTimeout(function () {
            //    Show_Insert_SocialMediaContact();
            //}, 1000);
        
    }


    $scope.EditSocialMediaOtherAccountsList = function (type) {

        //if (type == "Add") {
        var EditOtherAccounts = $("#EditOtherAccounts").val();
        var EditSocialMediaListId = $("#EditSocialMediaListId option:selected").val();
        var ActionType = "Insert";

        if (EditSocialMediaListId != undefined && EditSocialMediaListId != "0" && EditSocialMediaListId != null && EditOtherAccounts != undefined && EditOtherAccounts != "") {
            setTimeout(function () {
                M.toast({ html: "Your changes have been saved" }, 1000);
                Insert_SocialMediaContact(ActionType, EditSocialMediaListId, EditOtherAccounts)
            }, 500);
        }
        //}

        //setTimeout(function () {
        //    Show_Insert_SocialMediaContact();
        //}, 1000);

    }

    

    $scope.DeleteOtherAccounts = function (Social_Media_Id) {
        var ActionType = "Delete";
        var Contact_Social_Media_ID = "";
        Insert_SocialMediaContact(ActionType, Social_Media_Id, Contact_Social_Media_ID);

        setTimeout(function () {
            M.toast({ html: "Your changes have been saved" }, 1000);
            Show_Insert_SocialMediaContact();
        }, 1000);
    }

    function Insert_SocialMediaContact(ActionType, Social_Media_Id, Contact_Social_Media_ID ) {
        var Contact_Social_Media_Name = "", SocialMediaSystemID = "";
        var Contact_ID = $("#customer_applicant").val();
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        $http.get("/workplace/Insert_SocialMediaContact?ActionType=" + ActionType+"&Contact_ID="+Contact_ID+"&FeedChannelID=" + FeedChannelID + "&Social_Media_Id=" + Social_Media_Id + "&Contact_Social_Media_ID=" + Contact_Social_Media_ID + "&Contact_Social_Media_Name=" + Contact_Social_Media_Name + "&SocialMediaSystemID=" + SocialMediaSystemID).then(function mySuccess(response) {
            //Show_Insert_SocialMediaContact()  

        });
        
    };

    //-------------------Show_Insert_SocialMediaContact------

    $scope.UpdatePageSetting = function () {
        //var doneTypingInterval = 5000;  //time in ms (5 seconds)
        //setTimeout(
            crm_update_feed_page_setting()
            //, doneTypingInterval);

        setTimeout(function () {
            M.toast({ html: "Your changes have been saved" }, 500);
        }, 500);

    };

    function crm_update_feed_page_setting(e) {
        var AllowVisitorPost = $(".AllowVisitorPost:checked").attr("value");
        var AllowVisitorVideoPhotos = "0";
        var ApproveVisitorPost = "0";
        var pagelocation = "0";
        var phonenumber = "0";
        var emailaddress = "0";
        var WhatsAppNumber = "0";

        AllowVisitorVideoPhotos = $("#AllowVisitorVideoPhotos:checked").length;
        ApproveVisitorPost = $("#ApproveVisitorPost:checked").length;
        pagelocation = $("#PageLocation:checked").length;
        if (pagelocation > 0) {
            pagelocation = "0";
        }
        else {
            pagelocation = "1";
        }



        phonenumber = $("#phonenumber:checked").length;
        if (phonenumber > 0) {
            phonenumber = "0";
        }
        else {
            phonenumber = "1";
        }

        emailaddress = $("#EmailAddress:checked").length;
        if (emailaddress > 0) {
            emailaddress = "0";
        }
        else {
            emailaddress = "1";
        }

        WhatsAppNumber = $("#WhatsAppNumber:checked").length;
        if (WhatsAppNumber > 0) {
            WhatsAppNumber = "0";
        }
        else {
            WhatsAppNumber = "1";
        }



       var ShowWhatsAppNumberOnPage = $(".ShowWhatsAppNumberOnPage").attr("ShowStatus");



        
        

        var PrivacyPolicy = $("#PagePrivacyPolicy").val();
        var Impressum = $("#PageImpressum").val();
        var ProductsOffered = $("#PageProducts").val();
        var AdditionalInformation = $("#PageAdditionalInformation").val();

        var Pricerange = $("input[name=Pricerange]:checked").val();
        var Currency = $("#PageSettingcurrency option:selected").val();
        
        //if (AllowVisitorPost == "1") {
        //    if ($("#AllowVisitorVideoPhotos").prop("checked") == true) {
        //        ApproveVisitorPost = "1";
        //    }
        //    else {
        //        ApproveVisitorPost = "0";
        //    }
        //    if ($("#AllowVisitorVideoPhotos").prop("checked") == true) {
        //        ApproveVisitorPost = "1";
        //    }
        //    else {
        //        ApproveVisitorPost = "0";
        //    }
        //}
        //else {
        //    AllowVisitorPost = "0";
        //    AllowVisitorVideoPhotos = "0";
        //    ApproveVisitorPost = "0";
        //}

       
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_page_setting",
            data: {
                FeedChannelID: FeedChannelID, Favourite: Favourite, Message: Message, AllowPostStorySharingtoStories: AllowPostStorySharingtoStories,
                Publish: Publish, SimilarPageSuggestion: SimilarPageSuggestion, ProfanityFilter: ProfanityFilter, ProfnityFilterwordList: ProfnityFilterwordList,
                ReplyInstant: ReplyInstant, InstantaReply: InstantReplyMessage, AwayMessage: AwayMessage, AwayMessageText: AwayMessageText,
                CommunityTabShowTaggedPost: CommunityTabShowTaggedPost, FanBadge: FanBadge, AllowVisitorPost: AllowVisitorPost, AllowVisitorVideoPhotos: AllowVisitorVideoPhotos,
                ApproveVisitorPost: ApproveVisitorPost, AutomatedFAQ: AutomatedFAQ
                , PrivacyPolicy: PrivacyPolicy, Impressum: Impressum, ProductsOffered: ProductsOffered, AdditionalInformation: AdditionalInformation
                , Pricerange: Pricerange, Currency: Currency, pagelocation: pagelocation, phonenumber: phonenumber, emailaddress: emailaddress, WhatsAppNumber: WhatsAppNumber, ShowWhatsAppNumber: ShowWhatsAppNumberOnPage
            },
            async: false,
            success: function (response) {
                GetPageDetails(FeedChannelID, LoginFeedChannelID, "28", "SinglePage");
                e.stopImmediatePropagation();
            }
        })
    }


    $(document).on("click", ".UpdatePageAddCategoriesDetails", function (e) {
        var updateMode = $(this).attr("updateMode");
        var PageID = $(this).attr("FeedChannelPageID");
        var PageTypeID = $(this).attr("FeedChannelPageTypeID");
        var CagtegoryIDList = "";
        $(".AddCategoryPoupDiv").each(function () {
            CagtegoryIDList = CagtegoryIDList + $(this).attr("feedchannelpagecategoryid") + ",";
        })
        CagtegoryIDList = CagtegoryIDList.substring(0, CagtegoryIDList.length - 1);
        $("#PageCategories").attr("CategoryID", CagtegoryIDList);

        UpdatepageDetails(updateMode, PageID, PageTypeID);
    });

    

    $(document).on("click", ".UpdatePageDetails", function (e) {
        var updateMode = $(this).attr("updateMode");
        var PageID = $(this).attr("FeedChannelPageID");
        var PageTypeID = $(this).attr("FeedChannelPageTypeID");
        UpdatepageDetails(updateMode, PageID, PageTypeID);
    });



    function UpdatepageDetails(updateMode, PageID, PageTypeID) {
        var OnlineGoodsServices = $('.OnlineGoodsServices:checked').length;
        var WebsiteAddress = "0";
        if ($('.WebsiteAddress:checked').length > 0) {
            WebsiteAddress = "0";
        }
        else {
            WebsiteAddress = "1";
        }

        
        var PhysicalAddress = "0";
        //var PhysicalLocation = $('.PhysicalLocation:checked').length;
        var PhysicalLocation = $('input[name="PhysicalLocation"]:checked').val();
        var TravelToCustomers = $('input[name="TravelToCustomers"]:checked').val();

        var AppointmentInvitation = $('.AppointmentInvitation:checked').length;

        
        var PageName = $(".PageName").val();
        $(".PageNameHTML").html(PageName);
        var PageDescription = $("#PageDescription").val().replace(/\'/g, "\''");
        $(".PageDescriptionHTML").html($("#PageDescription").val());
        var PageWebsite = $(".PageWebsite").val();
        $(".PageWebsiteHTML").html(PageWebsite);
        var CagtegoryIDList = $("#PageCategories").attr("CategoryID");
        var PageSlogan = $(".PageSlogan").val();
        $(".PageSloganHTML").html(PageSlogan);
        var ProductList = $(".ProductList").val();


        var OutdoorSeating = $('.chk_outdoorseating:checked').val();
        var OutdoorHeating = $('.chk_outdoorheating:checked').val();
        var IndoorDining = $('.chk_indoordining:checked').val();
        var More_AdditionalInformation = $('.more_additionalinformation').val();

        crm_update_feed_PageDetails(OnlineGoodsServices, WebsiteAddress, updateMode, PhysicalAddress, PhysicalLocation, AppointmentInvitation, TravelToCustomers, PageID, PageTypeID, PageName, PageDescription, PageWebsite, CagtegoryIDList, PageSlogan, ProductList, OutdoorSeating, OutdoorHeating, IndoorDining, More_AdditionalInformation);
        //e.stopImmediatePropagation();
    }


    

    

    $(document).on("keyup", ".txtsearchcategories", function () {

        // Search text
        var text = $(this).val().trim();
        if (text.trim() != "") {
            $("#single_grapevinepage_updatepageinfo_addcategory").find(".searchcategorieslist").hide();

            // Hide all content class element
            //$('.content').hide();

            // Search and show
            //var len = $('table tbody tr:not(.notfound) td:contains("' + search + '")').length;
            $(".searchcategorieslist").each(function () {
                if (($(this).html().toLowerCase()).search(text) > -1) {
                    $(this).show();
                }
                else {
                    $(this).hide();
                }
            })
            //: contains("' + text + '")').show();
            //$('.content:contains("' + text + '")').show();
        }
        else {
            $("#single_grapevinepage_updatepageinfo_addcategory").find(".searchcategorieslist").show();
        }
    });

    $(document).on("change", ".OnlineGoodsServices", function () {
        OnlineGoodsServices = $('input[name="OnlineGoodsServices"]:checked').val();

        if ($(".AppointmentInvitation").prop("checked") == true) {
            AppointmentInvitation = "1";
        }
        else {
            AppointmentInvitation = "0";
        }
        
        //if ($(".PhysicalLocation").prop("checked") == true) {
        //    PhysicalLocation = "1";
        //}
        //else {
        //    PhysicalLocation = "0";
        //}
        PhysicalLocation = $('input[name="PhysicalLocation"]:checked').val();
        TravelToCustomers = $('input[name="TravelToCustomers"]:checked').val();


        var WebsiteAddress = "0";
        var updateMode = "1";
        var PhysicalAddress = "0";
        var PageID = $(this).attr("FeedChannelPageID");
        var PageTypeID = $(this).attr("FeedChannelPageTypeID");
        var PageName = $(".PageName").val();
        var PageDescription = $("#PageDescription").val();
        var PageWebsite = $(".PageWebsite").val();
        var CagtegoryIDList = "";
        var PageSlogan = $(".PageSlogan").val();
        crm_update_feed_PageDetails(OnlineGoodsServices, WebsiteAddress, updateMode, PhysicalAddress, PhysicalLocation, AppointmentInvitation, TravelToCustomers, PageID, PageTypeID, PageName, PageDescription, PageWebsite, CagtegoryIDList, PageSlogan);
    });
    $(document).on("change", ".TravelToCustomers", function () {
        TravelToCustomers = $('input[name="TravelToCustomers"]:checked').val();
        OnlineGoodsServices = $('input[name="OnlineGoodsServices"]:checked').val();
        

        PhysicalLocation = $('input[name="PhysicalLocation"]:checked').val();

       

        if ($(".AppointmentInvitation").prop("checked") == true) {
            AppointmentInvitation = "1";
        }
        else {
            AppointmentInvitation = "0";
        }



        


        var WebsiteAddress = "0";
        var updateMode = "1";
        var PhysicalAddress = "0";
        var PageID = $(this).attr("FeedChannelPageID");
        var PageTypeID = $(this).attr("FeedChannelPageTypeID");
        var PageName = $(".PageName").val();
        var PageDescription = $("#PageDescription").val();
        var PageWebsite = $(".PageWebsite").val();
        var CagtegoryIDList = "";
        var PageSlogan = $(".PageSlogan").val();
        crm_update_feed_PageDetails(OnlineGoodsServices, WebsiteAddress, updateMode, PhysicalAddress, PhysicalLocation, AppointmentInvitation, TravelToCustomers, PageID, PageTypeID, PageName, PageDescription, PageWebsite, CagtegoryIDList, PageSlogan);

    });
    $(document).on("change", ".AppointmentInvitation", function () {
        if ($(this).prop("checked") == true) {
            AppointmentInvitation = "1";
        }
        else {
            AppointmentInvitation = "0";
        }
        OnlineGoodsServices = $('input[name="OnlineGoodsServices"]:checked').val();
        PhysicalLocation = $('input[name="PhysicalLocation"]:checked').val();
        TravelToCustomers = $('input[name="TravelToCustomers"]:checked').val();

        var WebsiteAddress = "0";
        var updateMode = "1";
        var PhysicalAddress = "0";
        var PageID = $(this).attr("FeedChannelPageID");
        var PageTypeID = $(this).attr("FeedChannelPageTypeID");
        var PageName = $(".PageName").val();
        var PageDescription = $("#PageDescription").val();
        var PageWebsite = $(".PageWebsite").val();
        var CagtegoryIDList = "";
        var PageSlogan = $(".PageSlogan").val();
        crm_update_feed_PageDetails(OnlineGoodsServices, WebsiteAddress, updateMode, PhysicalAddress, PhysicalLocation, AppointmentInvitation, TravelToCustomers, PageID, PageTypeID, PageName, PageDescription, PageWebsite, CagtegoryIDList, PageSlogan);
    });
    $(document).on("change", ".PhysicalLocation", function () {
        PhysicalLocation = $('input[name="PhysicalLocation"]:checked').val();
        
        OnlineGoodsServices = $('input[name="OnlineGoodsServices"]:checked').val();

        if ($(".AppointmentInvitation").prop("checked") == true) {
            AppointmentInvitation = "1";
        }
        else {
            AppointmentInvitation = "0";
        }

        

        TravelToCustomers = $('input[name="TravelToCustomers"]:checked').val();






        var WebsiteAddress = "0";
        var updateMode = "1";
        var PhysicalAddress = "0";
        var PageID = $(this).attr("FeedChannelPageID");
        var PageTypeID = $(this).attr("FeedChannelPageTypeID");
        var PageName = $(".PageName").val();
        var PageDescription = $("#PageDescription").val();
        var PageWebsite = $(".PageWebsite").val();
        var CagtegoryIDList = "";
        var PageSlogan = $(".PageSlogan").val();
        crm_update_feed_PageDetails(OnlineGoodsServices, WebsiteAddress, updateMode, PhysicalAddress, PhysicalLocation, AppointmentInvitation, TravelToCustomers, PageID, PageTypeID, PageName, PageDescription, PageWebsite, CagtegoryIDList, PageSlogan);
    });
    function crm_update_feed_PageDetails(OnlineGoodsServices, WebsiteAddress, updateMode, PhysicalAddress, PhysicalLocation, AppointmentInvitation, TravelToCustomers, PageID, PageTypeID, PageName, PageDescription, PageWebsite, CagtegoryIDList, PageSlogan, ProductList , OutdoorSeating , OutdoorHeating , IndoorDining , More_AdditionalInformation ) {
   
         if(!ProductList){
             ProductList="";
         }
         if(!OutdoorSeating){
             OutdoorSeating="";
         }
         if(!OutdoorHeating){
             OutdoorHeating="";
         }
         if(!IndoorDining){
             IndoorDining="";
         }
         if(!More_AdditionalInformation){
             More_AdditionalInformation="";
         }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_PageDetails",
            data: {
                OnlineGoodsServices: OnlineGoodsServices, WebsiteAddress: WebsiteAddress,
                updateMode: updateMode, PhysicalAddress: PhysicalAddress, PhysicalLocation: PhysicalLocation,
                AppointmentInvitation: AppointmentInvitation, TravelToCustomers: TravelToCustomers,
                PageID: PageID, PageTypeID: PageTypeID, PageName: PageName, PageDescription: PageDescription,
                PageWebsite: PageWebsite, CagtegoryIDList: CagtegoryIDList, PageSlogan: PageSlogan, ProductList: ProductList
                ,OutdoorSeating: OutdoorSeating, OutdoorHeating: OutdoorHeating, IndoorDining: IndoorDining, More_AdditionalInformation: More_AdditionalInformation
            },
            async: false,
            success: function (response) {
                var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
                var LoginFeedChannelID = $("#user_FeedChannelID").val();

                if (updateMode == "5") {//---------close all popups of More section in update page info----------------
                    $('#single_grapevinepage_more_editpage_page_info_add_outdoor_seating_page').modal("close");
                    $('#single_grapevinepage_more_editpage_page_info_add_outdoor_heating_page').modal("close");
                    $('#single_grapevinepage_more_editpage_page_info_add_indoor_dining_page').modal("close");
                    $('#single_grapevinepage_more_editpage_page_info_add_additional_information_page').modal("close");
                }
                if (updateMode == "4") {
                    $('#single_grapevinepage_more_editpage_page_info_about_productlist').modal("close");
                }
                $('#single_grapevinepage_more_editpage_page_info_updatepageinfo').modal("close");
                $('#single_grapevinepage_more_editpage_page_info_editwebsite').modal("close");
                $('#single_grapevinepage_more_editpage_page_info_about_description').modal("close");
                
                
                
                
                GetPageDetails(FeedChannelID, LoginFeedChannelID, "28", "SinglePage");
            }
        })
    }
    $(document).on("click", ".UpdateDigitalAddress", function (e) {
        var DigitalAddressTypeID = $(this).attr("AddressTypeID");
        var ActionType = "Insert";
        var DigitalAddressID = "0";
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        var AddressID = $(".Page_Address_Name").val();
        if (AddressID == undefined || AddressID == null) {
            AddressID = "0";
        }
        var EmployeeFeedChannelID = $("#user_FeedChannelID").val();
        var DigitalAddressCountryID = "0";
        var DigitalAddressExtension = "";
        if (DigitalAddressTypeID == "3") {
            AddressID = $("#AddressDigital").val();
            DigitalAddressExtension = $(".DigitalAddressExtension").val();
            DigitalAddressCountryID = $(".CountryPrefix").attr("CountryID");
        }
        else if (DigitalAddressTypeID == "1"){
            AddressID = $("#AddressDigitalEmail").val();
        }
        else if (DigitalAddressTypeID == "5") {
            AddressID = $("#AddressDigitalWhataApp").val();
            DigitalAddressCountryID = $(".CountryPrefix").attr("CountryID");
        }
        

       
        
        if (DigitalAddressCountryID == undefined || DigitalAddressCountryID == "undefined") {
            DigitalAddressCountryID = "0";
        }
        if (AddressID == undefined || AddressID == null) {
            AddressID = "0";
        }

        var DigitalAddress = $(".DigitalAddress[AddressTypeID='" + DigitalAddressTypeID + "']").val();
        crm_insert_Feed_PageDigitalAddress(ActionType, DigitalAddressID, FeedChannelID, AddressID, EmployeeFeedChannelID, DigitalAddressTypeID, DigitalAddressCountryID, DigitalAddress, DigitalAddressExtension);
        e.stopImmediatePropagation();
    })


    $scope.DeleteDigitalAddress = function (DigitalAddressTypeID, DigitalAddressID) {
        
        var ActionType = "Delete";
        
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        var AddressID = "";
        if (AddressID == undefined || AddressID == null) {
            AddressID = "0";
        }
        var EmployeeFeedChannelID = $("#user_FeedChannelID").val();
        var DigitalAddressCountryID = "0";
        var DigitalAddressExtension = "";
        
        
         

        var DigitalAddress = "";
        crm_insert_Feed_PageDigitalAddress(ActionType, DigitalAddressID, FeedChannelID, AddressID, EmployeeFeedChannelID, DigitalAddressTypeID, DigitalAddressCountryID, DigitalAddress, DigitalAddressExtension);
        e.stopImmediatePropagation();
    };

    function crm_insert_Feed_PageDigitalAddress(ActionType, DigitalAddressID, FeedChannelID, AddressID, EmployeeFeedChannelID, DigitalAddressTypeID, DigitalAddressCountryID, DigitalAddress, DigitalAddressExtension) {

        $http.get("/workplace/crm_insert_Feed_PageDigitalAddress?ActionType=" + ActionType + "&DigitalAddressID=" + DigitalAddressID + "&FeedChannelID=" + FeedChannelID + "&AddressID=" + AddressID + "&EmployeeFeedChannelID=" + EmployeeFeedChannelID + "&DigitalAddressTypeID=" + DigitalAddressTypeID + "&DigitalAddressCountryID=" + DigitalAddressCountryID + "&DigitalAddress=" + DigitalAddress + "&DigitalAddressExtension=" + DigitalAddressExtension).then(function mySuccess(response) {
            if (DigitalAddressTypeID == "3") {
                $(".PageContactNoHtml").html(DigitalAddress);
            }
            $("#single_grapevinepage_more_editpage_page_info_editcontact").modal("close");
            $("#single_grapevinepage_more_editpage_page_info_edit_email").modal("close");
            

           
           
            crm_get_feed_Page_Addresses(EmployeeFeedChannelID, FeedChannelID);


        });
    }
    //Page Address

    //----------------crm_insert_feed_page_message_answers--------

    $(document).on("click", ".PagesQuestionandanswersPopUp", function (e) {
        var FeedChannelPageID = $("#Feedchannelid").attr("FeedChannelID");
        Getfeed_page_message_answers("get",FeedChannelPageID);
    });

    $(document).on("click", ".QuestionAction", function (e) {

        var QuestionAction = $(this).attr("QuestionAction");
        $("#YouePagesAddQuestion_page").find(".AddUpdatePageMessageQuestionAnswer").attr("QuestionAction", QuestionAction);
        
    });


    $(document).on("click", ".AddUpdatePageMessageQuestionAnswer", function (e) {

        var QuestionAction = $(this).attr("QuestionAction");
        var PageFeedChannelId = $("#Feedchannelid").attr("FeedChannelID");
        //var FeedChannelPageID = $(this).attr("FeedChannelPageID");
        var Feed_Page_Message_Question = $(".txtfeed_page_message_question").val();
        var Feed_Page_Message_Answer = $(".txtfeed_page_message_answer").val();

        crm_insert_feed_page_message_answers(QuestionAction, PageFeedChannelId, Feed_Page_Message_Question, Feed_Page_Message_Answer)
        e.stopImmediatePropagation();
    });

    $(document).on("click", ".deletepagequestionanswer", function (e) {
        var PageFeedChannelId = $("#Feedchannelid").attr("FeedChannelID");
        var Feed_Page_Message_Question = $(this).attr("Question");
        var QuestionAction = "Delete";

        crm_insert_feed_page_message_answers(QuestionAction, PageFeedChannelId, Feed_Page_Message_Question, "")
        e.stopImmediatePropagation();
    });

    function crm_insert_feed_page_message_answers(QuestionAction, PageFeedChannelId, Feed_Page_Message_Question, Feed_Page_Message_Answer) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_page_message_answers",
            data: {
                QuestionAction: QuestionAction, PageFeedChannelId: PageFeedChannelId
                , Feed_Page_Message_Question: Feed_Page_Message_Question, Feed_Page_Message_Answer: Feed_Page_Message_Answer
            },
            async: false,
            success: function (response) {
                $("#YouePagesAddQuestion_page").modal("close");
                $(".txtfeed_page_message_question").val("");
                $(".txtfeed_page_message_answer").val("");
                Getfeed_page_message_answers("get", PageFeedChannelId);
            }
        })
    }

    function Getfeed_page_message_answers(QuestionAction, PageFeedChannelId) {
        $http.get("/workplace/Getfeed_page_message_answers?QuestionAction=" + QuestionAction + "&PageFeedChannelId=" + PageFeedChannelId + "").then(function mySuccess(response) {
            $scope.Feed_Page_Message_Answers = $.parseJSON(response.data.ActionResult.result);
            $scope.Page_Message_Answers = $scope.Feed_Page_Message_Answers.table;
            
        });
    }
    //----------------crm_insert_feed_page_message_answers--------

        //----------------crm_insert_feed_page_incoming_routings--------

    $(document).on('click', ".GetAllIncomingMessageRoutings", function ()
    {
        var ActionType = "get";
        var PageFeedChannelId = $("#Feedchannelid").attr("FeedChannelID");
        Getcrm_insert_feed_page_incoming_routings(ActionType, PageFeedChannelId);

        GetGroupMembersDetailsTab();
    })

    function Getcrm_insert_feed_page_incoming_routings(ActionType, PageFeedChannelId) {
        $http.get("/workplace/Getcrm_insert_feed_page_incoming_routings?ActionType=" + ActionType + "&PageFeedChannelId=" + PageFeedChannelId + "").then(function mySuccess(response) {
            $scope.feed_page_incoming_routings = $.parseJSON(response.data.ActionResult.result);
            $scope.crm_insert_feed_page_incoming_routings = $scope.feed_page_incoming_routings.table;

        });
    }

    $scope.urlParam = function (name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }

    function GetGroupMembersDetailsTab() {
        $http.get("/workplace/GetGroupMembersDetailsTab?FeedChannelID=" + $scope.urlParam('FeedChannelID')).then(function mySuccess(response) {
            $scope.GetGroupMembersDetails = response.data._GroupAdminMembers;
        });
    }


    $(document).on('click', ".DeleteIncomingMessageRoutings", function () {
        var ActionType = "Delete";
        var PageFeedChannelId = $("#Feedchannelid").attr("FeedChannelID");
        var AgentFeedChannelID = $(this).attr("AgentFeedChannelID");
        var IncomingTypeID = "0";

        crm_insert_feed_page_incoming_routings(ActionType, PageFeedChannelId, AgentFeedChannelID, IncomingTypeID)

    });

    function crm_insert_feed_page_incoming_routings(ActionType, PageFeedChannelId, AgentFeedChannelID, IncomingTypeID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_page_incoming_routings",
            data: {
                ActionType: ActionType, PageFeedChannelId: PageFeedChannelId
                , AgentFeedChannelID: AgentFeedChannelID, IncomingTypeID: IncomingTypeID
            },
            async: false,
            success: function (response) {
                Getcrm_insert_feed_page_incoming_routings("get", PageFeedChannelId)
                $('#AddIncomingMessageRoutings_popup').modal("close");
            }
        })
    }

    $(document).on('click', "#Savefeed_page_incoming_routings", function () {
        var ActionType = "Insert";
        var PageFeedChannelId = $("#Feedchannelid").attr("FeedChannelID");
        var AgentFeedChannelID = $("#ddlmemberlist option:selected").val();
        var IncomingTypeID = $("#ddlincomingTypeid option:selected").val();

        if (AgentFeedChannelID == "0" || IncomingTypeID == null || IncomingTypeID == undefined || IncomingTypeID == "") {
            M.toast({ html: "Select Details" }, 1000);
            return false;
        }

        crm_insert_feed_page_incoming_routings(ActionType, PageFeedChannelId, AgentFeedChannelID, IncomingTypeID)
    });
    


    //----------------crm_insert_feed_page_incoming_routings--------


    //---------------------CreateAppointmentSave----------------

    function GetAllChatParticipants(SearchString, FeedChannelParticipantTypeID, PageNo, PageSize) {
        $http.get("/workplace/GetAllChatParticipants?SearchString=" + SearchString + "&FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&WhereOneCanPostOnly=1&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
            if (PageNo == "1") {
                $scope.usersallfriends = response.data._Feed_Channel_List;
            }
            else {
                $scope.usersallfriends = $scope.usersallfriends.concat(response.data._Feed_Channel_List);
            }
            if (response.data._Feed_Channel_List.length > 0) {
                $scope.Participant_PageNo = PageNo;
            }
            //refreshsuggested = 0;
        });
    }

    $(document).on("click", ".AppointmentCalendarPopup", function () {
        BindApppointmentCalendar();

    });

    function BindApppointmentCalendar() {
        var AppointmentCalendar = "1";
        var ActionType = "Get";
        var d = new Date(); EditAppointment 
        //var currentday = d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate();

        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        var mmm = monthNames[d.getMonth()]; //January is 0!
        var CalendarDate = (d.getDate()) + "-" + mmm + "-" + d.getFullYear();

        GetPage_AppointmentList(ActionType, "", AppointmentCalendar, CalendarDate);
    }

    $(document).on("change", "#AppointmentCalendarDate", function () {
        BindApppointmentCalendar()
    })


    

    $(document).on("click", ".CreateAppointmentShowPopup", function () {
        $('#CreateAppointmentSave').attr("BookingID", "");
        var dt = new Date();
        
        var time = new Date(dt.getTime() + 2 * 60000);
        var starttime = time.toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true });
        $('#Appointment_StartTime').val(starttime);

        var time = new Date(dt.getTime() + 30 * 60000);
        var endtime = time.toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true });
        $('#Appointment_EndTime').val(endtime);

        GetAllChatParticipants("", "1", "1", "20");

        
    })

    function convertTo24Hour(time) {
        var hours = parseInt(time.substr(0, 2));
        if (time.indexOf('am') != -1 && hours == 12) {
            time = time.replace('12', '0');
        }
        if (time.indexOf('pm') != -1 && hours < 12) {
            time = time.replace(hours, (hours + 12));
        }
        return time.replace(/(am|pm)/, '');
    }


    function convertTo12Hour(time) {
        
        // Prepend any date. Use your birthday.
        const timeString12hr = new Date('1970-01-01T' + time + 'Z')
            .toLocaleTimeString('en-US',
                { timeZone: 'UTC', hour12: true, hour: 'numeric', minute: 'numeric' }
            );
        return timeString12hr;
    }
    

    $(document).on('click', "#CreateAppointmentSave", function () {
        var ActionType = "Insert";
        var BookingID = "0";

        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var PageFeedChannelId = $("#Feedchannelid").attr("FeedChannelID");
        var BookedforFeedChannelID = $("#ddlAppointment_BookedForName option:selected").val();
        var BookedForName = $("#ddlAppointment_BookedForName option:selected").html();
        //var BookedForName = $('#Appointment_BookedForName').val();
        var BookingPurpose = $('#Appointment_BookingPurpose').val();
        var ServiceLineID = $('#Appointment_ServiceId').attr("ServiceLineID");
        var BookingDate = $('#Appointment_StartDate').val();
        var StartTime = $('#Appointment_StartTime').val();
        var EndDate = $('#Appointment_EndDate').val();
        var EndTime = $('#Appointment_EndTime').val();
        var StaffNotes = $('#staffnotes_appointment').val();
        var PageName = $(this).attr("pagename");
        var PrivateAppointmentNote = "";

        var dt = new Date();
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        var dd = String(dt.getDate()).padStart(2, '0');
        var mmm = monthNames[dt.getMonth()]; //January is 0!
        var yyyy = dt.getFullYear();

        var today = mmm + ' ' + dd + ' ' + yyyy;

        if (BookingDate == "") {
            BookingDate = today;
        }

        if (EndDate == "") {
            EndDate = today;
        }

        


        var currenttime = new Date().setSeconds(0, 0);
        if (currenttime > new Date(BookingDate + ' ' + convertTo24Hour(StartTime))) {
            M.toast({ html: "Appointment must start in the future" }, 1000);
            return false;
        }

        if (new Date(BookingDate + ' ' + convertTo24Hour(StartTime)) > new Date(EndDate + ' ' + convertTo24Hour(EndTime))) {
            M.toast({ html: "Appointment start time is later than end time" }, 1000);
            return false;
        }

        
        if (BookedForName == "" || BookedForName == null || BookedForName == undefined) {
            M.toast({ html: "Please provide your appointment name" }, 1000);
            return false;
        }

        

        if (ActionType == "Insert") {
            BookingID = "0";
            PrivateAppointmentNote = "";
        }

        var EditedBookingID = $(this).attr("BookingID");
        if (EditedBookingID != "" && EditedBookingID != null && EditedBookingID != undefined)
        {
            BookingID = EditedBookingID;
            PrivateAppointmentNote = $("#PrivateAppointmentNote").val();
        }

        Page_Create_Appointment(ActionType, LoginFeedChannelID, PageFeedChannelId, BookedforFeedChannelID, BookedForName,
            BookingPurpose, StaffNotes, ServiceLineID, BookingDate, StartTime, EndDate, EndTime, BookingID, PageName, PrivateAppointmentNote);

    })

    function Page_Create_Appointment(ActionType, LoginFeedChannelID, PageFeedChannelId, BookedforFeedChannelID, BookedForName,
        BookingPurpose, StaffNotes, ServiceLineID, BookingDate, StartTime, EndDate, EndTime, BookingID, PageName, PrivateAppointmentNote="")
    {

        if (BookedforFeedChannelID == "0") {
            BookedforFeedChannelID = LoginFeedChannelID;
            BookedForName = PageName;
        }
        $.ajax({
            type: "GET",
            url: "/workplace/Page_Create_Appointment",
            data: {
                ActionType: ActionType, LoginFeedChannelID: LoginFeedChannelID, PageFeedChannelID: PageFeedChannelId
                , BookedforFeedChannelID: BookedforFeedChannelID, BookedForName: BookedForName, BookingPurpose: BookingPurpose
                , StaffNotes: StaffNotes
                , ServiceLineID: ServiceLineID, BookingDate: BookingDate, StartTime: StartTime, EndDate: EndDate, EndTime: EndTime
                , BookingID: BookingID, PrivateAppointmentNote: PrivateAppointmentNote
            },
            async: false,
            success: function (response) {
                if (ActionType == "Insert") {
                    M.toast({ html: "Appointment Booked" }, 1000);
                }
                $('#single_grapevinepage_Appointment').modal("close");

                $("#ddlAppointment_BookedForName option:selected").val("0");
                $('#Appointment_BookingPurpose').val("");
                $('#Appointment_ServiceId').attr("ServiceLineID","");
                $('#staffnotes_appointment').val("");
                $('#CreateAppointmentSave').attr("BookingID", "");

                GetPage_AppointmentList("Get", "");
            }
        })
    }

    //---------------------CreateAppointmentSave----------------

    //---------------------AppointmentList----------------
    $(document).on('click', ".GetAppointmentList", function () {
        var ActionType = "Get";
        var BookingID = "";
        GetPage_AppointmentList(ActionType, BookingID);
    });

    $(document).on('click', ".EditAppointment", function () {
        var ActionType = "Get";
        var BookingID = $(this).attr("AppointmentBookingID");
        GetPage_AppointmentList(ActionType, BookingID)
    });

    $(document).on('click', "#EditAppointmentPopup", function () {
        var ActionType = "Get";
        var BookingID = $(this).attr("BookingID");
        $('#CreateAppointmentSave').attr("BookingID", BookingID);
        GetPage_AppointmentList(ActionType, BookingID);

        if (BookingID != "0" && BookingID != "" && BookingID != null && BookingID != undefined) {
            $http.get("/workplace/GetPage_AppointmentList?ActionType=" + ActionType + "&PageFeedChannelID=" + $scope.urlParam('FeedChannelID') + "&BookingID=" + BookingID + "").then(function mySuccess(response) {


                $scope.GetEditPage_AppointmentList = $.parseJSON(response.data.ActionResult.result).table[0];

                GetAllChatParticipants($scope.GetEditPage_AppointmentList.bookedforname, "1", "1", "20");

                $('#ddlAppointment_BookedForName').val($scope.GetEditPage_AppointmentList.bookedforfeedchannelid);
                //$('#ddlAppointment_BookedForName').val($scope.GetEditPage_AppointmentList.bookedforname);
                $('#Appointment_ServiceId').attr("ServiceLineID", $scope.GetEditPage_AppointmentList.servicelineid);
                $('#Appointment_BookingPurpose').val($scope.GetEditPage_AppointmentList.bookingpurpose);
                $('#Appointment_StartDate').val($scope.GetEditPage_AppointmentList.bookingdate);
                $('#Appointment_StartTime').val($scope.GetEditPage_AppointmentList.fstarttime);
                $('#Appointment_EndDate').val($scope.GetEditPage_AppointmentList.enddate);
                $('#Appointment_EndTime').val($scope.GetEditPage_AppointmentList.fendtime);
                $('#staffnotes_appointment').val($scope.GetEditPage_AppointmentList.staffnotes);


            });
        }
        
    });

    $(document).on('click', "#EditPrivateAppointmentNote", function () {
        var ActionType = "Update";
        var BookingID = $(this).attr("BookingID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
    });

    function GetTimeUnit(type) {
        var typeobj = {
            Unit_type: type
        }
        $http({
            url: "/workplace/GetUnit",
            method: "GET",
            params: typeobj
        }).then(function mySuccess(response) {
            $scope.TimeUnits = response.data

        }, function myError(response) {

        });
    }

    function GetPage_AppointmentList(ActionType, BookingID, AppointmentCalendar, CalendarDate) {
        if(!AppointmentCalendar){
            AppointmentCalendar="";
        }
        if(!CalendarDate){
            CalendarDate="";
        }
        $http.get("/workplace/GetPage_AppointmentList?ActionType=" + ActionType + "&PageFeedChannelID=" + $scope.urlParam('FeedChannelID')+"&BookingID="+BookingID+"").then(function mySuccess(response) {
            $scope.GetPage_AppointmentList = $.parseJSON(response.data.ActionResult.result).table;
            //$scope.crm_insert_feed_page_incoming_routings = $scope.feed_page_incoming_routings.table;

            if (AppointmentCalendar == "1") {
                


                var TimeSlot = [];
                for (let hr = 0; hr < 24; hr++) {

                    let hrStr = hr.toString().padStart(2, "0") + ":";

                    let fromval = convertTo12Hour(hrStr + "00");
                    let next_hr = hr + 1;
                    let toval = convertTo12Hour((next_hr.toString().padStart(2, "0") + ":") + "00");
                    var fromtimestamp = new Date(CalendarDate + ' ' + convertTo24Hour(fromval));
                    var totimestamp = new Date(CalendarDate + ' ' + convertTo24Hour(toval));

                    var obj = $scope.GetPage_AppointmentList;
                    var bookedforname = "";
                    var appointmentbookingid = "";
                    var feedchannelid = "";

                    $.each(obj, function (i) {
                        var fbookingDate = obj[i].bookingdate;
                        if (fbookingDate == CalendarDate) {

                            var fstarttime = new Date(CalendarDate + ' ' + convertTo24Hour(obj[i].starttime));
                            var fendtime = new Date(CalendarDate + ' ' + convertTo24Hour(obj[i].endtime));
                            bookedforname = "";
                            appointmentbookingid = "";
                            feedchannelid = "";
                            if ((fstarttime >= fromtimestamp && fstarttime <= totimestamp) || (fendtime >= fromtimestamp && fendtime <= totimestamp)) {
                                bookedforname = obj[i].bookedforname;
                                appointmentbookingid = obj[i].bookingid;
                                feedchannelid = obj[i].feedchannelid;
                            }
                        }



                    });
                    TimeSlot.push([fromval, bookedforname, appointmentbookingid, feedchannelid]);
                }
                $scope.AppointmentCalendarList = TimeSlot;
            }




            if (BookingID != "0" && BookingID != "" && BookingID != null && BookingID != undefined) {
                $scope.GetEditPage_AppointmentList = $.parseJSON(response.data.ActionResult.result).table[0];
            }
        });
    }

    //---------------------AppointmentList----------------

    //-----------------------AppointmentSettingsList-------------
    $(document).on("click", ".GetAppointmentSettingsList", function () {
        GetTimeUnit('Period');
    });

    



    //GetTimeUnit('Period');
    var Appointment_OnlineBooking = 0;
    var Appointment_SecondaryButtons = 0;
    var Appointment_TimeZoneCityID = 0;
    var Appointment_InstantApproval = 0;
    var MultipleAppointments = 0;
    var LimitAdvanceBooking = 0;
    var EarliestAdvanceBookingTimePeriodUnit = 0;
    var EarliestAdvanceBookingTimePeriods= 0;
    var AdvanceBookingClosingTimePeriodUnit= 0;
    var AdvanceBookingClosingTimePeriods= 0;
    var SlotStartTimeDisplayIntervalInMinutes= 0;
    var AppointmentReminders= 0;
    var FollowUpMessages= 0;
    var SynctoGoogle = 0;
    var TimeZoneCityID = 0;

    $(document).on("change", "#Appointment_OnlineBooking", function () {
         Appointment_OnlineBooking = $('#Appointment_OnlineBooking:checked').length;
        $('.Appointment_OnlineBookingText').hide();

        if (Appointment_OnlineBooking == "1") {
            $('.Appointment_OnlineBookingText[value=1]').show();
            $('.AppointmentSettingsSecondaryButtons').hide();
            
        }
        else {
            $('.Appointment_OnlineBookingText[value=0]').show();
            $('.AppointmentSettingsSecondaryButtons').show();
        }
        Page_Create_AppointmentSettings();
    });

    $(document).on("change", "#Appointment_SecondaryButtons", function () {
        Appointment_SecondaryButtons = $('#Appointment_SecondaryButtons:checked').length;

        Page_Create_AppointmentSettings();
    });

    $(document).on("change", "#SynctoGoogle", function () {
        SynctoGoogle = $('#SynctoGoogle:checked').length;

        Page_Create_AppointmentSettings();
    });

    $(document).on("click", ".SetTimeZoneCityID", function () {
        Appointment_TimeZoneCityID = $(this).attr("TimeZoneCityID");
        Page_Create_AppointmentSettings();
    });

    $(document).on("change", ".Appointment_InstantApproval", function () {

        Appointment_InstantApproval = $('.Appointment_InstantApproval:checked').val();
        Page_Create_AppointmentSettings();
    });

    $(document).on("change", ".MultipleAppointments", function () {

        MultipleAppointments = $('.MultipleAppointments:checked').val();
        Page_Create_AppointmentSettings();
    });

    $(document).on("change", "#AppointmentReminders", function () {
        AppointmentReminders = $('#AppointmentReminders:checked').length;

        Page_Create_AppointmentSettings();
    });

    $(document).on("click", "#AppointmentWhenpeoplebookSave", function () {
        LimitAdvanceBooking = $('#LimitAdvanceBooking:checked').length;
        EarliestAdvanceBookingTimePeriods = $('#EarliestAdvanceBookingTimePeriods').val();
        EarliestAdvanceBookingTimePeriodUnit = $('#EarliestAdvanceBookingTimePeriodUnit option:selected').val();

        AdvanceBookingClosingTimePeriods = $('#AdvanceBookingClosingTimePeriods').val();
        AdvanceBookingClosingTimePeriodUnit = $('#AdvanceBookingClosingTimePeriodUnit option:selected').val();
        

        Page_Create_AppointmentSettings();
    });
    
   

    function Page_Create_AppointmentSettings() {
        var PageFeedChannelId = $("#Feedchannelid").attr("FeedChannelID");
        var ActionType = "Insert";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_page_appointment_options",
            data: {
                ActionType: ActionType, PageFeedChannelId: PageFeedChannelId, Appointment_OnlineBooking: Appointment_OnlineBooking, Appointment_SecondaryButtons: Appointment_SecondaryButtons
                , Appointment_TimeZoneCityID: Appointment_TimeZoneCityID, Appointment_InstantApproval: Appointment_InstantApproval, MultipleAppointments: MultipleAppointments
                , LimitAdvanceBooking: LimitAdvanceBooking, EarliestAdvanceBookingTimePeriodUnit: EarliestAdvanceBookingTimePeriodUnit
                , EarliestAdvanceBookingTimePeriods: EarliestAdvanceBookingTimePeriods, AdvanceBookingClosingTimePeriodUnit: AdvanceBookingClosingTimePeriodUnit
                , AdvanceBookingClosingTimePeriods: AdvanceBookingClosingTimePeriods, SlotStartTimeDisplayIntervalInMinutes: SlotStartTimeDisplayIntervalInMinutes
                , AppointmentReminders: AppointmentReminders, FollowUpMessages: FollowUpMessages, SynctoGoogle: SynctoGoogle
            },
            async: false,
            success: function (response) {
                $scope.BindAppointmentSetting();
            }
        })
    }


    $scope.BindAppointmentSetting = function () {

        var ActionType = "Get";
        var PageFeedChannelId = $("#Feedchannelid").attr("FeedChannelID");
        $http.get("/workplace/Getcrm_update_feed_page_appointment_options?ActionType=" + ActionType + "&PageFeedChannelID=" + $scope.urlParam('FeedChannelID') + "").then(function mySuccess(response) {
            $scope.AppointmentOptions = $.parseJSON(response.data.ActionResult.result).table[0];

            if ($scope.AppointmentOptions.onlinebooking == true) {
                $(".Appointment_OnlineBookingText[value='1']").show();
                $('.AppointmentSettingsSecondaryButtons').hide();
            }
            else {
                $(".Appointment_OnlineBookingText[value='0']").show();
                $('.AppointmentSettingsSecondaryButtons').show();
            }

            

            Appointment_OnlineBooking = $scope.AppointmentOptions.onlinebooking;
            Appointment_SecondaryButtons = $scope.AppointmentOptions.secondarybuttons;
            Appointment_TimeZoneCityID = $scope.AppointmentOptions.timezonecityid;
            Appointment_InstantApproval = $scope.AppointmentOptions.instantapproval;
            MultipleAppointments = $scope.AppointmentOptions.multipleappointments;
            LimitAdvanceBooking = $scope.AppointmentOptions.limitadvancebooking;
            EarliestAdvanceBookingTimePeriodUnit = $scope.AppointmentOptions.earliestadvancebookingtimeperiodunit;
            EarliestAdvanceBookingTimePeriods = $scope.AppointmentOptions.earliestadvancebookingtimeperiods;
            AdvanceBookingClosingTimePeriodUnit = $scope.AppointmentOptions.advancebookingclosingtimeperiodunit;
            AdvanceBookingClosingTimePeriods = $scope.AppointmentOptions.advancebookingclosingtimeperiods;
            SlotStartTimeDisplayIntervalInMinutes = $scope.AppointmentOptions.slotstarttimedisplayintervalinminutes;
            AppointmentReminders = $scope.AppointmentOptions.appointmentreminders;
            FollowUpMessages = $scope.AppointmentOptions.followupmessages;
            SynctoGoogle = $scope.AppointmentOptions.synctogoogle;

            $('#EarliestAdvanceBookingTimePeriodUnit').val(EarliestAdvanceBookingTimePeriodUnit);
            $('#AdvanceBookingClosingTimePeriodUnit').val(AdvanceBookingClosingTimePeriodUnit);
        });
    };
    //-----------------------AppointmentSettingsList-------------

    $(document).on("click", ".receivenotificationfor", function (e) {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var Action = "Update feed Channel trigger Settings";
        var TriggerID = $(this).val();
        var AllowFeeChannelTriggerNotification = $('input[name="receivenotificationfor"][value="' + TriggerID+'"]:checked').length;
        crm_insert_feed_notificaiton_settings(Action, FeedChannelID, LoginFeedChannelID, TriggerID, AllowFeeChannelTriggerNotification,"","","","","");
        //Get_crm_insert_feed_notificaiton_settings("get", FeedChannelPageID, LoginFeedChannelID);
    });

    $(document).on("click", ".NotificationDeliveryMethod", function (e) {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var NotificationDeliveryMethod = $('input[name="NotificationDeliveryMethod"]:checked').val();
        var AllowGlobalNotifications = $('.AllowGlobalNotifications:checked').length;
        var Action = "Update global Settings";

        if (NotificationDeliveryMethod == "1") {
            $('.PageInteractionsDiv').removeClass("hide");
        }
        else {
            $('.PageInteractionsDiv').addClass("hide");
        }
        crm_insert_feed_notificaiton_settings(Action, FeedChannelID, LoginFeedChannelID, "", "", AllowGlobalNotifications, NotificationDeliveryMethod, "", "", "");
    });

    $(document).on("click", ".AllowGlobalNotifications", function (e) {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var AllowGlobalNotifications = $('.AllowGlobalNotifications:checked').length;

        if (AllowGlobalNotifications>0) {
            $(".NotificationDeliveryMethodDiv").removeClass("hide");
            $(".AllowFeedChannelEmailSMSNotificationsDiv").removeClass("hide");
        }
        else {
            $(".NotificationDeliveryMethodDiv").addClass("hide");
            $(".AllowFeedChannelEmailSMSNotificationsDiv").addClass("hide");
        }
        var NotificationDeliveryMethod = $('input[name="NotificationDeliveryMethod"]:checked').val();
        var Action = "Update global Settings";
        crm_insert_feed_notificaiton_settings(Action, FeedChannelID, LoginFeedChannelID, "", "", AllowGlobalNotifications, NotificationDeliveryMethod, "", "", "");
    });

    

    

    $(document).on("click", ".AllowFeedChannelEmailSMSNotifications", function (e) {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();

        var AllowFeedChannelNotifications = $('input[name=AllowFeedChannelNotifications]:checked').length;
        var AllowFeedChannelSMSNotifications = $('input[name=AllowFeedChannelSMSNotifications]:checked').length;
        var AllowFeedChannelEmailNotifications = $('input[name=AllowFeedChannelEmailNotifications]:checked').length;
        var AllowLinkedGroupNotifications = $('input[name=AllowLinkedGroupNotifications]:checked').length;
        var Action = "Update feed Channel Settings";

        crm_insert_feed_notificaiton_settings(Action, FeedChannelID, LoginFeedChannelID, "", "", "", "", AllowFeedChannelNotifications, AllowFeedChannelEmailNotifications, AllowFeedChannelSMSNotifications, AllowLinkedGroupNotifications);
    });


    

    function crm_insert_feed_notificaiton_settings(Action, FeedChannelID, LoginFeedChannelID, TriggerID, AllowFeeChannelTriggerNotification, AllowNotifications
        , NotificationDeliveryMethod, AllowFeedChannelNotifications, AllowFeedChannelEmailNotifications, AllowFeedChannelSMSNotifications, AllowLinkedGroupNotifications) {
        if(!AllowLinkedGroupNotifications){
            AllowLinkedGroupNotifications="";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_notificaiton_settings",
            data: {
                ActionType: Action, FeedChannelID: FeedChannelID, LoginFeedChannelID: LoginFeedChannelID
                , TriggerID: TriggerID, AllowFeeChannelTriggerNotification: AllowFeeChannelTriggerNotification
                , AllowNotifications: AllowNotifications, NotificationDeliveryMethod: NotificationDeliveryMethod
                , AllowFeedChannelNotifications: AllowFeedChannelNotifications, AllowFeedChannelEmailNotifications: AllowFeedChannelEmailNotifications
                , AllowFeedChannelSMSNotifications: AllowFeedChannelSMSNotifications, AllowLinkedGroupNotifications: AllowLinkedGroupNotifications
            },
            async: false,
            success: function (response) {
                //Getinsert_feed_notificaiton_settings(Action, FeedChannelID, LoginFeedChannelID);
            }
        })
    }


    $(document).on("click", ".showpagesettings_notification", function (e) {
        var Action = "get global Settings";
        Getinsert_feed_notificaiton_settings(Action)

        var Action = "get feed Channel Settings";
        Getinsert_feed_notificaiton_settings(Action)
    })
    

    $(document).on("click", ".showongrapevine_notification", function (e) {
        

        var Action = "get feed Channel trigger Settings";
        Getinsert_feed_notificaiton_settings(Action)
    });

    
    

    function Getinsert_feed_notificaiton_settings(Action) {

        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();

        $http.get("/workplace/Getinsert_feed_notificaiton_settings?ActionType=" + Action + "&FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "").then(function mySuccess(response) {
            var result1 = response.data.ActionResult.result;
            if (Action == "get feed Channel Settings") {
                $scope.feed_Channel_Settings = $.parseJSON(response.data.ActionResult.result);
                $scope.get_feed_Channel_Settings = $scope.feed_Channel_Settings.table[0];
            }

            else if (Action == "get feed Channel trigger Settings") {
                $scope.feed_Channel_trigger_Settings = $.parseJSON(response.data.ActionResult.result);
                $scope.get_feed_Channel_trigger_Settings = $scope.feed_Channel_trigger_Settings.table;

                var obj = $scope.get_feed_Channel_trigger_Settings;
                $.each(obj, function (i) {
                    var trigger_id = obj[i].triggerid;
                    var val = obj[i].allowed;
                    if (val == 0) {
                        val = false;
                    }
                    else if (val == 1) {
                        val = true;
                    }
                    $(".receivenotificationfor[value='" + trigger_id+"']").prop("checked", val);
                })
            }

            else if (Action == "get global Settings") {
                $scope.global_Settings = $.parseJSON(response.data.ActionResult.result);
                $scope.get_global_Settings = $scope.global_Settings.table[0];

                if ($scope.get_global_Settings.allownotifications == true) {

                    $(".NotificationDeliveryMethodDiv").removeClass("hide");
                    $(".AllowFeedChannelEmailSMSNotificationsDiv").removeClass("hide");
                }
                else {
                    $(".NotificationDeliveryMethodDiv").addClass("hide");
                    $(".AllowFeedChannelEmailSMSNotificationsDiv").addClass("hide");
                }

                if ($scope.get_global_Settings.notificationdeliverymethod == "1") {

                    $(".PageInteractionsDiv").removeClass("hide");
                    
                }
                else {
                    $(".PageInteractionsDiv").addClass("hide");
                    
                }
            }
            

        });
    }
    
    //----------------ntification settings--------


    //$(document).on("click", ".AddPageLocation", function (e) {
        
    //    var AddressTypeID = $(".PageAddressType").attr("AddresstypeID");
    //    var FeedChannelID = $(this).attr("FeedChannelID");
    //    if (FeedChannelID != "" && FeedChannelID != undefined && FeedChannelID != "0") {
    //        $(".CreateAddressName").attr("FeedChannelID", FeedChannelID);
    //        if (AddressTypeID == undefined) {
    //            AddressTypeID = "0";
    //        }
    //        ShowContactAddressType(AddressTypeID);
    //        Insert_StreetAddress("Get", FeedChannelID, "", "0", "0", "0", "0");
    //    }
    //    else {
    //        $("#see_all_address_EditPage").modal("close");
    //    }
    //    e.stopImmediatePropagation();
    //});
    //function ShowContactAddressType(AddressTypeID) {
    //    $http.get("/workplace/ShowContactAddressType?AddressTypeID=" + AddressTypeID).then(function mySuccess(response) {
    //        $scope.ContactAddressType = response.data;
    //    })
    //}
    //$(document).on("click", ".UpdatePageAddress", function (e) {
    //    var FeedChannelID = $(".AddPageLocation").attr("FeedChannelID");
    //    var PageAddress1 = $(".PageAddress1").val();
    //    var PageAddress2 = $(".PageAddress2").val();
    //    var PageCity = $(".PageCity").val();
    //    var PageLocality = $(".PageLocality").val();
    //    var PageZipCode = $(".PageZipCode").val();
    //    var AddressID = $(this).attr("AddressID");
    //    if (AddressID == "" || AddressID == undefined || AddressID == null) {
    //        AddressID = "0";
    //    }
    //    var ParentAddressID = $(this).attr("ParentAddressID");
    //    var AddressTypeID = $(".ContactAddresstype:checked").attr("value");
    //    var AddressStatusID = "1";
    //    var cityID = $(".PageCity").attr("CityID");
    //    var LocalityID = $(".PageLocality").attr("LocalityID");
    //    var AddressString = PageAddress1 + "+" + PageAddress2 + "++" + PageLocality + "+" + PageCity + "+" + PageZipCode;
    //    var PlaceName = $(".PageLocationAddress").attr("PlaceName");
    //    if (PlaceName == undefined) {
    //        PlaceName = "";
    //    }
    //    var PlaceAddress = $(".PageLocationAddress").attr("Address");
    //    if (PlaceAddress == undefined) {
    //        PlaceAddress = "";
    //    }
    //    var Longitude = $(".PageLocationAddress").attr("Longitude");
    //    if (Longitude == undefined || Longitude == "") {
    //        Longitude = "0.00";
    //    }
    //    var Latitude = $(".PageLocationAddress").attr("Latitude");
    //    if (Latitude == undefined || Latitude == "") {
    //        Latitude = "0.00";
    //    }
    //    var PlaceID = "";
    //    if (Latitude != "0.00") {
    //        PlaceID = GetPlaceID(Latitude, Longitude);
    //    }
    //    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_Feed_PageAddress",
    //        data: {
    //            FeedChannelID: FeedChannelID, AddressID: AddressID,
    //            cityID: cityID, LocalityID: LocalityID, AddressString: AddressString,
    //            PlaceID: PlaceID, PlaceName: PlaceName,
    //            PlaceAddress: PlaceAddress, Longitude: Longitude,
    //            Latitude: Latitude
    //        },
    //        aysnc: false,
    //        success: function (response) {
    //            if (response != "0") {
    //                $(".AddPageLocation").attr("AddressID", response);
    //            }
    //            M.toast({ html: "Address Saved." }, 1000);
    //            crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID);
    //            $("#single_grapevinepage_more_editpage_page_info_edit_location_street").modal("close");
    //        }
    //    });
    //    e.stopImmediatePropagation();
    //});
    //function crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID) {
    //    $http.get("/workplace/crm_get_feed_Page_Addresses?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
    //        $scope.Page_Addresses = response.data;
    //        setTimeout(function () {
    //            showhidedelete();
    //        }, 2000)

    //    });
    //}
    function showhidedelete() {
        $(".showhidedelete").each(function () {
            if ($(this).parent().next().length < 1) {
                $(this).removeClass("hide");
                $(this).addClass("point-flex");
            }
            else {
                $(this).addClass("hide");
                $(this).removeClass("point-flex");
            }
        })
    }

    //$(document).on("click", ".GetAddressName", function (e) {
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    Insert_StreetAddress("Get", FeedChannelID, "", "0", "0", "0", "0");
    //    e.stopImmediatePropagation();
    //})
    //$(document).on("change", ".ContactAddresstype", function (e) {
    //    var ContactAddressTypeID = $(this).attr("value");
    //    var ContactAddressType = $(this).attr("ContactAddressType");
    //    $(".PageAddressType").attr("AddresstypeID", ContactAddressTypeID);
    //    $(".PageAddressType").html(ContactAddressType);
    //    $(".PageAddressType").parent().parent().removeClass("d-none");
    //    e.stopImmediatePropagation();
    //});
    //$(document).on("click", ".SetParentAddressID", function (e) {
    //    var TypeAddress = $(this).attr("TypeAddress");
    //    var AddressID = $(this).attr("AddressID");
    //    var AddressName = $(this).attr("AddressName");
    //    var AddressTypeID = $(this).attr("AddressTypeID");
    //    if (TypeAddress == "Add") {
    //        $(".addeditLocationHeaderTitle").html("");
    //        $(".addeditLocationHeaderTitle").html("Create New Address Name");
    //        $(".CreateAddressName").attr("ParentAddressID", AddressID);
    //        $(".CreateAddressName").attr("TypeAddress", TypeAddress);
    //        $("#AddressName").html("");
    //        $("#AddressType[value='1']").prop("checked", true);
    //    }
    //    else if (TypeAddress == "Edit") {
    //        $(".addeditLocationHeaderTitle").html("");
    //        $(".addeditLocationHeaderTitle").html("Edit Address Name");
    //        $(".CreateAddressName").attr("AddressID", AddressID);
    //        $(".CreateAddressName").attr("TypeAddress", TypeAddress);
    //        $("#AddressName").html("");
    //        $("#AddressName").html(AddressName);
    //        $("#AddressName").val(AddressName);
    //        $("#AddressType").find(".SelectAddressType[value='" + AddressTypeID + "']").prop("selected", true);
    //    }
    //    e.stopImmediatePropagation();
    //})
    //$(document).on("click", ".CreateAddressName", function (e) {
    //    var TypeAddress = $(this).attr("TypeAddress");
    //    var AddressName = $("#AddressName").val();
    //    var AddressTypeID = $("#AddressType").val();
    //    var ActionType = "Insert";
    //    var FeedChannelID = $(this).attr("FeedChannelID");
    //    var AddressID = "";
    //    var ParentAddressID = $(this).attr("ParentAddressID");
    //    var AddressStatusID = "1";
    //    if (TypeAddress == "Add") {
    //        AddressID = "0";
    //    }
    //    else if (TypeAddress == "Edit") {
    //        AddressID = $(this).attr("AddressID");
    //    }
    //    Insert_StreetAddress(ActionType, FeedChannelID, AddressName, AddressID, ParentAddressID, AddressTypeID, AddressStatusID);
    //    e.stopImmediatePropagation();
    //    M.toast({ html: "Address Created" }, 1000);
    //});

    //function Insert_StreetAddress(ActionType, FeedChannelID, AddressName, AddressID, ParentAddressID, AddressTypeID, AddressStatusID) {
    //    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    //    $http.get("/workplace/Insert_StreetAddress?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&AddressName=" + AddressName + "&AddressID=" + AddressID + "&ParentAddressID=" + ParentAddressID + "&AddressTypeID=" + AddressTypeID + "&AddressStatusID=" + AddressStatusID).then(function mySuccess(response) {
    //        if (ActionType == "Insert" || ActionType == "Update" || ActionType == "Get") {
    //            $scope.AddressNameList = response.data;
    //            //crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID);
    //        }
    //        else {
    //            Insert_StreetAddress("Get", FeedChannelID, "", "0", "0", "0", "0");
    //        }
    //        crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID);
    //        showhidedelete();
    //    })
    //}
    //$(document).on("click", ".DeleteAddress", function (e) {
    //    var AddressID = $(this).attr("AddressID");
    //    var AddressName = $(this).attr("AddressName");
    //    $("#PageAddressname").html(AddressName);
    //    $(".DeletePageAddress").attr("AddressID", AddressID);
    //    e.stopImmediatePropagation();
    //});
    //$(document).on("click", ".DeletePageAddress", function (e) {
    //    var AddressID = $(this).attr("AddressID");
    //    var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    Insert_StreetAddress("Delete", FeedChannelID, "", AddressID, "0", "0", "0");
    //    M.toast({ html: "Address Deleted." }, 1000);
    //    e.stopImmediatePropagation();
    //});
    //$(document).on("click", ".SetLocationEditPage", function (e) {
    //    var AddressName = $(this).attr("AddressName");
    //    var AddressID = $(this).attr("AddressID");
    //    var ParentAddressID = $(this).attr("ParentAddressID");
    //    var AddressTypeID = $(this).attr("AddressTypeID");
    //    $(".UpdatePageAddress").attr("AddressID", AddressID);
    //    $(".SaveServiceAreaPage").attr("AddressID", AddressID);
    //    $(".UpdatePageAddress").attr("ParentAddressID", ParentAddressID);
    //    $(".UpdatePageAddress").attr("AddressTypeID", AddressTypeID);
    //    $(".ContactAddresstype[value='" + AddressTypeID + "']").prop("checked", true);
    //    $(".EditLocationHeaderTitle").html("");
    //    $(".EditLocationHeaderTitle").html(AddressName);
    //    var ServiceAreaTitle = AddressName + " - Service Area";
    //    $(".EditLocationServiceAreaHeaderTitle").html("");
    //    $(".EditLocationServiceAreaHeaderTitle").html(ServiceAreaTitle);

    //    $.each($scope.Page_Addresses._PlaceNametable, function (i) {
    //        if (AddressID == this.AddressID) {
    //            var AddressName = this.AddressName;
    //            var ContactAddressType = this.ContactAddressType;
    //            var Address1 = this.Address1;
    //            var Address2 = this.Address2;
    //            var City = this.City;
    //            var CityID = this.CityID;
    //            var Locality = this.Locality;
    //            var LocalityID = this.LocalityID;
    //            var PinCode = this.PinCode;
    //            var Place = this.Place;
    //            var StreetAddress = Address1 + "," + Address2 + "," + Locality + "," + City + "," + PinCode;
    //            if (CityID == "" || CityID == null || CityID == undefined || CityID == "0") {
    //                var Lat = $("#Latitude").val();
    //                var Long = $("#Longitude").val();
    //                $.ajax({
    //                    type: "GET",
    //                    url: "/workplace/ode_Insert_Contact_CurrentLocation",
    //                    data: {
    //                        PlaceID: "", Formatted_address: "",
    //                        Placename: "", CityID: "", LocalityID: "",
    //                        ContactID: "", Latitude: Lat, Longitude: Long,
    //                        Distance: "", LocationMode: "CurrentLocationMode",
    //                        PlaceIDjson: "", FeedID: "", CheckINFlag: ""
    //                    },
    //                    async: false,
    //                    success: function (response) {
    //                        var result = $.parseJSON(response.ActionResult.result).table;
    //                        var PlaceID = result[0].placeid;
    //                        var Formatted_address = result[0].formatted_address;
    //                        var Placename = result[0].placename;
    //                        var CityID = result[0].cityid;
    //                        var CityName = result[0].cityname;
    //                        var LocalityID = result[0].localityid;
    //                        var LocalityName = result.localityname;
    //                        $(".CityName").html("");
    //                        $(".CityName").html(CityName);
    //                        $(".PageCity").val(CityName);
    //                        $(".PageCity").attr("CityID", CityID);
    //                        $(".LocalityName").html("");
    //                        $(".LocalityName").html(LocalityName);
    //                        $(".PageLocality").val(LocalityName);
    //                        $(".PageLocality").attr("LocalityID", LocalityID);
    //                        $(".LocationShowAdd1").html("");
    //                        $(".LocationShowAdd1").html(Formatted_address);
    //                        $(".LocationShowAdd2").html("");
    //                        $(".PageZipCodeHtml").html("");
    //                        $(".PageAddressType").html("");
    //                        $(".PageAddressType").html(ContactAddressType);
    //                        $(".PageAddress1").val(Formatted_address);
    //                        $(".PageAddress1").html(Formatted_address);
    //                        $(".LocationShowAdd2").html("");
    //                        $(".PageAddress2").val("");
    //                        $(".PageAddress2").html("");
    //                        $(".PageZipCode").val("");
    //                        $(".PageLocationAddress").attr("Longitude", Long);
    //                        $(".PageLocationAddress").attr("Latitude", Lat);
    //                        initializeMap(Lat, Long);
    //                    }
    //                })
    //            }
    //            else {
    //                $(".PageAddressType").html("");
    //                $(".PageAddressType").html(ContactAddressType);
    //                $(".LocationShowMapAdd").html("");
    //                $(".LocationShowMapAdd").html(Place);
    //                $(".LocationShowAdd1").html("");
    //                $(".LocationShowAdd1").html(Address1);
    //                $(".PageAddress1").val(Address1);
    //                $(".PageAddress1").html(Address1);
    //                $(".LocationShowAdd2").html("");
    //                $(".LocationShowAdd2").html(Address2);
    //                $(".PageAddress2").val(Address2);
    //                $(".PageAddress2").html(Address2);
    //                $(".CityName").html("");
    //                $(".CityName").html(City);
    //                $(".PageCity").val(City);
    //                $(".PageCity").attr("CityID", CityID);
    //                $(".LocalityName").html("");
    //                $(".LocalityName").html(Locality);
    //                $(".PageLocality").val(Locality);
    //                $(".PageLocality").attr("LocalityID", LocalityID);
    //                $(".PageZipCodeHtml").html("");
    //                $(".PageZipCodeHtml").html(PinCode);
    //                $(".PageZipCode").val(PinCode);
    //                var PlaceName = this.PlaceName;
    //                var Longitude = this.Longitude;
    //                var Latitude = this.Latitude;
    //                $(".PageLocationAddress").attr("PlaceName", PlaceName);
    //                $(".PageLocationAddress").attr("Longitude", Longitude);
    //                $(".PageLocationAddress").attr("Latitude", Latitude);
    //                $(".PageLocationAddress").attr("Address", Place);
    //                initializeMap(Latitude, Longitude);
    //            }
    //        }
    //    });
    //    $(".ServiceArea").html("");
    //    var ServiceArea = $scope.Page_Addresses._ServiceArea;
    //    $.each(ServiceArea, function (i) {
    //        if (AddressID == ServiceArea[i].AddressID) {
    //            var ServiceAreaTypeID = ServiceArea[i].ServiceAreaTypeID;
    //            var ServiceAreaID = ServiceArea[i].ServiceAreaID;
    //            var CountryID = ServiceArea[i].CountryID;
    //            var StateID = ServiceArea[i].StateID;
    //            var CityID = ServiceArea[i].CityID;
    //            var RegionID = ServiceArea[i].RegionID;
    //            var LocalityID = ServiceArea[i].LocalityID;
    //            var name = ServiceArea[i].name;
    //            var State_Name = ServiceArea[i].State_Name;
    //            var district_name = ServiceArea[i].district_name;
    //            var region_name = ServiceArea[i].region_name;
    //            var locality_name = ServiceArea[i].locality_name;
    //            $(".SaveServiceAreaPage").attr("AddressID", AddressID);
    //            $(".SaveServiceAreaPage").attr("ServiceAreaTypeID", ServiceAreaTypeID);
    //            $(".SaveServiceAreaPage").attr("CountryID", CountryID);
    //            $(".SaveServiceAreaPage").attr("StateID", StateID);
    //            $(".SaveServiceAreaPage").attr("CityID", CityID);
    //            $(".SaveServiceAreaPage").attr("RegionID", RegionID);
    //            $(".SaveServiceAreaPage").attr("LocalityID", LocalityID);
    //            if (name != "") {
    //                $(".ServiceArea").append("<span class='bged paddinglr10px bold_ex brds20px f13px'>" + ServiceArea[i].name + "</span>");
    //            }
    //            else if (State_Name != "") {
    //                $(".ServiceArea").append("<span class='bged paddinglr10px bold_ex brds20px f13px'>" + ServiceArea[i].State_Name + "</span>");
    //            }
    //            else if (district_name != "") {
    //                $(".ServiceArea").append("<span class='bged paddinglr10px bold_ex brds20px f13px'>" + ServiceArea[i].district_name + "</span>");
    //            }
    //            else if (region_name != "") {
    //                $(".ServiceArea").append("<span class='bged paddinglr10px bold_ex brds20px f13px'>" + ServiceArea[i].region_name + "</span>");
    //            }
    //            else if (locality_name != "") {
    //                $(".ServiceArea").append("<span class='bged paddinglr10px bold_ex brds20px f13px'>" + ServiceArea[i].locality_name + "</span>");
    //            }
    //            name = "";
    //            State_Name = "";
    //            district_name = "";
    //            region_name = "";
    //            locality_name = "";
    //        }
    //    });
    //});

    //function GetAllCities() {
    //    $http.get("/workplace/GetAllCities").then(function mySuccess(response) {
    //        $scope.Cities = response.data;
    //    });
    //}
    //function GetAllLocalities(CityID) {
    //    $http.get("/workplace/GetAllLocalities?CityID=" + CityID).then(function mySuccess(response) {
    //        $scope.Localities = response.data;
    //    });
    //}
    //$(document).on("click", ".PageLocality", function (e) {
    //    var CityID = $(".PageCity").attr("CityID");
    //    GetAllLocalities(CityID);
    //    e.stopImmediatePropagation();
    //});

    //$(document).on("click", ".GetAllCities", function (e) {
    //    GetAllCities();
    //    e.stopImmediatePropagation();
    //});
    //$(document).on("click", ".SelectCity", function (e) {
    //    var CityName = $(this).attr("CityName");
    //    var CityID = $(this).attr("CityID");
    //    $(".PageCity").val(CityName);
    //    $(".PageCity").attr("CityID", CityID);
    //    $(".CityName").html(CityName);
    //    $(".CityName").parent().parent().removeClass("d-none");
    //    $(".LocalityName").html("");
    //    $(".LocalityName").parent().parent().removeClass("d-none");;
    //    GetAllLocalities($(this).attr("CityID"));
    //    e.stopImmediatePropagation();
    //});
    //$(document).on("click", ".SelectLocality", function (e) {
    //    var LocalityName = $(this).attr("LocalityName");
    //    var LocalityID = $(this).attr("LocalityID");
    //    $(".LocalityName").html(LocalityName);
    //    $(".LocalityName").parent().parent().removeClass("d-none");
    //    $(".PageLocality").val(LocalityName);
    //    $(".PageLocality").attr("LocalityID", LocalityID);
    //    e.stopImmediatePropagation();
    //});
    //$(document).on("click", ".SetServiceArea", function () {
    //    var CountryID = $(this).attr("CountryID");
    //    var StateID = $(this).attr("StateID");
    //    var CityID = $(this).attr("CityID");
    //    var RegionID = $(this).attr("RegionID");
    //    var LocalityID = $(this).attr("LocalityID");
    //    var PlaceName = $(this).attr("PlaceName");
    //    var PlaceType = $(this).attr("PlaceType");
    //    $(".ServiceArea").html("");
    //    $(".ServiceArea").html(PlaceName);
    //    $("#AppendService").append("<a href='#!' class='chip c_black bold'>" + PlaceName + "<i class='close material-icons RemoveDivServiceArea'>close</i></a>");
    //    $(".SaveServiceAreaPage").attr("PlaceType", PlaceType);
    //    $(".SaveServiceAreaPage").attr("CountryID", CountryID);
    //    $(".SaveServiceAreaPage").attr("StateID", StateID);
    //    $(".SaveServiceAreaPage").attr("CityID", CityID);
    //    $(".SaveServiceAreaPage").attr("RegionID", RegionID);
    //    $(".SaveServiceAreaPage").attr("LocalityID", LocalityID);
    //});
    //$(document).on("click", ".RemoveDivServiceArea", function () {
    //    $(this).parent().remove();
    //});
    //$(document).on("click", ".SaveServiceAreaPage", function () {
    //    var AddressID = $(this).attr("AddressID");
    //    var PlaceType = $(this).attr("PlaceType");
    //    var CountryID = $(this).attr("CountryID");
    //    var StateID = $(this).attr("StateID");
    //    var CityID = $(this).attr("CityID");
    //    var RegionID = $(this).attr("RegionID");
    //    var LocalityID = $(this).attr("LocalityID");
    //    var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
    //    var ServiceAreaTypeID = "4";
    //    if (PlaceType == "RegionID") {
    //        ServiceAreaTypeID = "4";
    //    }
    //    else if (PlaceType == "StateID") {
    //        ServiceAreaTypeID = "2";
    //    }
    //    else if (PlaceType == "CityID") {
    //        ServiceAreaTypeID = "3";
    //    }
    //    else if (PlaceType == "LocalityID") {
    //        ServiceAreaTypeID = "5";
    //    }
    //    else if (PlaceType == "CountryID") {
    //        ServiceAreaTypeID = "1";
    //    }
    //    else if (PlaceType == "undefined" || PlaceType == undefined) {
    //        ServiceAreaTypeID = $(this).attr("ServiceAreaTypeID");
    //        if (ServiceAreaTypeID == "1") {
    //            CountryID = $(this).attr("CountryID");
    //        }
    //        else if (ServiceAreaTypeID == "2") {
    //            StateID = $(this).attr("StateID");
    //        }
    //        else if (ServiceAreaTypeID == "3") {
    //            CityID = $(this).attr("CityID");
    //        }
    //        else if (ServiceAreaTypeID == "4") {
    //            RegionID = $(this).attr("RegionID");
    //        }
    //        else if (ServiceAreaTypeID == "5") {
    //            LocalityID = $(this).attr("LocalityID");
    //        }
    //    }
    //    $http.get("/workplace/crm_insert_FeedChannel_ServiceArea?ActionType=Insert&FeedChannelID=" + FeedChannelID + "&AddressID=" + AddressID + "&ServiceAreatypeID=" + ServiceAreaTypeID + "&CountryID=" + CountryID + "&StateID=" + StateID + "&CityID=" + CityID + "&RegionID=" + RegionID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
    //        crm_get_feed_Page_Addresses(User_FeedChannelID, FeedChannelID);
    //    });
    //    $("#single_grapevinepage_more_editpage_page_info_service_area").modal("close");
    //});
    
    $(document).on("click", ".GetAllCountryCode", function (e) {
        show_country();
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        //Insert_StreetAddress("Get", FeedChannelID, "", "0", "0", "0", "0");
        e.stopImmediatePropagation();
    });
    function show_country() {
        $http.get("/workplace/show_country").then(function mySuccess(response) {
            $scope.Countries = response.data;
        });
    }

    $scope.SelectCountryPrefix = function () {
        var Prefix = this.x.idd_prefix;
        var CountryID = this.x.CountryID;
        $(".CountryPrefix").html(Prefix);
        $(".CountryPrefix").attr("CountryID", CountryID);
    }

    $(document).on("change", ".ServeAt", function (e) {
        var value = $(this).attr("value");
        var Text = $(this).attr("Text");
        $(".ServeAtText").html("");
        $(".ServeAtText").html(Text);
        e.stopImmediatePropagation();
    });
    $(document).on("change", ".ServiceAddress", function (e) {
        var AddressID = $(this).attr("value");
        var AddressName = $(this).attr("AddressName");
        $("#SelectedAddress").attr("AddressID", AddressID)
        $("#SelectedAddress").attr("AddressName", AddressName)
        $("#SelectedAddress").html("");
        $("#SelectedAddress").html(AddressName);
        var ServiceID = $("#newServiceID").attr("ServiceID");//on edit add have to update this id
        $.each($scope.ServiceTab._ServiceLocation, function (i) {
            if (AddressID == this.StreetAddressID && ServiceID == this.ServiceID) {
                var charges = this.Charges;
                var ServiceLines = this.ServiceLines;
                var FixedTimeSlots = this.FixedTimeSlots;
                $(".ServiceLocationCharges").val(charges);
                $(".ServiceResources").val(ServiceLines);
                if (FixedTimeSlots == "1") {
                    $("#FixedTimeslot").prop("checked", true);
                }
                else {
                    $("#FixedTimeslot").prop("checked", false);
                }
            }
        });
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SaveServiceLocation", function (e) {
        var ServiceID = $("#newServiceID").attr("ServiceID");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        var UpdateLocationFlag = "1";
        var AdderssID = $("#SelectedAddress").attr("AddressID");
        var Charges = $(".ServiceLocationCharges").val();
        var TaxInclusive = "0";
        var ServiceLines = $(".ServiceResources").val();
        var FixedTimeSlots = "1";
        if ($("#FixedTimeslot").prop("checked") == true) {
            FixedTimeSlots = "1";
        }
        else {
            FixedTimeSlots = "0";
        }
        InsertUpdateService("InsertUpdate", FeedChannelID, ServiceID, "0", "", "", "", "", "0", "0", "0", "", "", "", "", UpdateLocationFlag, AdderssID, "INR", Charges, TaxInclusive, ServiceLines, FixedTimeSlots, "0", "0", "0", "", "");
    });

    $(document).on("click", ".SaveService", function (e) {
        var UpdateType = $(this).attr("UpdateType");
        var ServiceID = "0";
        if (UpdateType == "Add") {
            ServiceID = "0";
        }
        else if (UpdateType == "Update") {
            ServiceID = $("#newServiceID").attr("ServiceID");
        }
        var UpdateServicesFlag = "1";
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        var Showservice = 1;
        var ServiceName = $("#ServiceName").val();
        var ServiceDescription = $("#ServiceDescription").val();
        var ServiceDeliveryAt = $(".ServeAt:checked").attr("Text");
        var ServiceDuration = $("#ServiceDuration").val();
        var SetupDuration = $("#SetupDuration").val();
        var ServiceCharges = $(".ServiceCharges").val();
        if ($("#Showservice").prop("checked") == true) {
            Showservice = 1;
        }
        else {
            Showservice = 0;

        }
        var ServiceImage = $("#ServiceImage").attr("FilePath");
        if (ServiceImage != undefined && ServiceImage != "") {
            ServiceImage = ServiceImage.replace("https://cdn.grapevine.work/grapevine.work", "");
        }
        else {
            ServiceImage = "";
        }
        InsertUpdateService("InsertUpdate", FeedChannelID, ServiceID, UpdateServicesFlag, ServiceName, ServiceDescription, ServiceDeliveryAt, "", ServiceDuration, SetupDuration, Showservice, "", "", "", ServiceImage, "0", "0", "INR", ServiceCharges, "0", "0", "0", "0", "0", "0", "", "");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SaveTimeSlot", function (e) {
        var ServiceID = $(this).attr("ServiceID");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        var serviceline = $(".serviceline").val();
        var slotnum = $(".slotnum").val();
        var slotstarttime = $(".slotstarttime").val();
        var slotendtime = $(".slotendtime").val();
        var UpdateSlotFlag = "1";
        InsertUpdateService("InsertUpdate", FeedChannelID, ServiceID, "0", "", "", "", "", "0", "0", "0", "", "", "", "", "0", "0", "", "0", "0", "0", "0", UpdateSlotFlag, serviceline, slotnum, slotstarttime, slotendtime);

    });
    function InsertUpdateService(ActionType, FeedChannelID, ServiceID, UpdateServicesFlag, ServiceName, ServiceDescription, ServiceDeliveryAt, OtherPlace, ServiceDuration, SetupDuration, ShowService, ServiceDurationPrefix, ServiceDurationSuffix, ServiceDurationAdvice, ServiceImage, UpdateLocationFlag, AdderssID, Currency, Charges, TaxInclusive, ServiceLines, FixedTimeSlots, UpdateSlotFlag, ServiceLineID, SlotID, StartTime, EndTime) {
        $.ajax({
            type: "GET",
            url: "/workplace/InsertUpdateService",
            data: {
                ActionType: ActionType, FeedChannelID: FeedChannelID, ServiceID: ServiceID, UpdateServicesFlag: UpdateServicesFlag, ServiceName: ServiceName,
                ServiceDescription: ServiceDescription, ServiceDeliveryAt: ServiceDeliveryAt, OtherPlace: OtherPlace, ServiceDuration: ServiceDuration,
                SetupDuration: SetupDuration, ShowService: ShowService, ServiceDurationPrefix: ServiceDurationPrefix, ServiceDurationSuffix: ServiceDurationSuffix,
                ServiceDurationAdvice: ServiceDurationAdvice, ServiceImage: ServiceImage, UpdateLocationFlag: UpdateLocationFlag, AdderssID: AdderssID,
                Currency: Currency, Charges: Charges, TaxInclusive: TaxInclusive, ServiceLines: ServiceLines, FixedTimeSlots: FixedTimeSlots,
                UpdateSlotFlag: UpdateSlotFlag, ServiceLineID: ServiceLineID, SlotID: SlotID, StartTime: StartTime, EndTime: EndTime
            },
            async: false,
            success: function (response) {
                if (ActionType == "InsertUpdate") {
                    var newServiceID = response.ServiceID;
                    $("#newServiceID").attr("ServiceID", newServiceID);
                    GetService("GET", FeedChannelID);
                }
                else if (ActionType == "GET") {
                }
                else {
                    GetService("GET", FeedChannelID);
                }
            }
        });
    }

    $(document).on("click", ".GetServiceData", function (e) {
        var UpdateType = $(this).attr("UpdateType");
        var ServiceID = "0";
        if (UpdateType == "Add") {
            ServiceID = "0";
            var UpdateServicesFlag = "1";
            var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
            var Showservice = 1;
            var ServiceName = $("#ServiceName").val();
            var ServiceDescription = $("#ServiceDescription").val();
            var ServiceDeliveryAt = $(".ServeAt:checked").attr("Text");
            var ServiceDuration = $("#ServiceDuration").val();
            var SetupDuration = $("#SetupDuration").val();
            var ServiceCharges = $(".ServiceCharges").val();
            if ($("#Showservice").prop("checked") == true) {
                Showservice = 1;
            }
            else {
                Showservice = 0;

            }
            var ServiceImage = $("#ServiceImage").attr("FilePath");
            if (ServiceImage != undefined && ServiceImage != "") {
                ServiceImage = ServiceImage.replace("https://cdn.grapevine.work/grapevine.work", "");
            }
            else {
                ServiceImage = "";
            }
            InsertUpdateService("InsertUpdate", FeedChannelID, ServiceID, UpdateServicesFlag, ServiceName, ServiceDescription, ServiceDeliveryAt, "", ServiceDuration, SetupDuration, Showservice, "", "", "", ServiceImage, "0", "0", "INR", ServiceCharges, "0", "0", "0", "0", "0", "0", "", "");
        }
        else {
            var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
            GetService("GET", FeedChannelID);
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".BindAddress", function (e) {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        Insert_StreetAddress("Get", FeedChannelID, "", "0", "0", "0", "0");
        e.stopImmediatePropagation();
    });
    function GetService(ActionType, FeedChannelID) {
        $http.get("/workplace/InsertUpdateService?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.ServiceTab = response.data;

        });
    }
    $(document).on("change", "#ServiceImageLever", function (e) {
        //if ($("#ServiceImageLever:checked") == true) {
        if ($(this).prop("checked") == true) {
            $("#UploadServiceImage").prop("disabled", false);
        }
        else {
            $("#UploadServiceImage").prop("disabled", true);
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".addServicepopup", function (e) {
        $(".SaveService").attr("UpdateType", "Add");
        $(".GetServiceData").attr("UpdateType", "Add");

    });
    $(document).on("click", ".SetServiceID", function (e) {
        $(".GetServiceData").attr("UpdateType", "Update");
        var ServiceID = $(this).attr("ServiceID");
        $("#newServiceID").attr("ServiceID", ServiceID);
        

        $scope.ServiceID = ServiceID;
        $(".SaveService").attr("UpdateType", "Update");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var ServiceName = $(this).attr("ServiceName");
        var ServiceDescription = $(this).attr("ServiceDescription");
        var ServiceDeliveryAt = $(this).attr("ServiceDeliveryAt");
        var ServiceDuration = $(this).attr("ServiceDuration");
        var SetupDuration = $(this).attr("SetupDuration");
        var ShowService = $(this).attr("ShowService");
        var ServiceImage = $(this).attr("ServiceImage");
        var charges = $(".ChargesSet[PriceServiceID=" + ServiceID + "]").attr("Charges");

        $("#Appointment_ServiceId").attr("ServiceLineID", ServiceID);
        $('#Appointment_ServiceName').html(ServiceName);


        $("#ServiceName").val(ServiceName);
        $("#ServiceDescription").val(ServiceDescription);
        $(".ServeAtText").html("");
        $(".ServeAtText").html(ServiceDeliveryAt);
        $("#ServiceDuration").val(ServiceDuration);
        $("#SetupDuration").val(SetupDuration);
        $(".ServiceCharges").val(charges);
        if (ShowService == "1") {
            $("#Showservice").prop("checked", true);
        }
        else {
            $("#Showservice").prop("checked", false);
        }
        if (ServiceDeliveryAt != null && ServiceDeliveryAt != "" && ServiceDeliveryAt != undefined) {
            $('.ServeAt[Text="' + ServiceDeliveryAt + '"]').prop("checked", true);
        }
        if (ServiceImage != null && ServiceImage != "" && ServiceImage != undefined) {
            $("#ServiceImage").attr("src", ServiceImage);
            $("#ServiceImage").attr("FilePath", ServiceImage);
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".setslotId", function (e) {

        var ServiceID = $(this).attr("ServiceID");
        var AddressID = $(this).attr("AddressID");
        $(".SaveTimeSlot").attr("ServiceID", ServiceID);
        $(".SaveTimeSlot").attr("AddressID", AddressID);
        $scope.ServiceAddressID = AddressID;
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page

        var html = "<div class='mb15px'>" +
            " <div class='padding5pxshadow_card white' tg_on_off >" +
            "<a href='#!' class='d-flexalignv padding5px black-text tg_on_off singleonoff'>" +
            "<div class='fg1'><div class='bold f18px text_ellipse1lines '> Service name 1 </div></div>" +

            "<span class='waves-effect boldd-flex alignvpoint-flex'><i class='material-icons on_drp_switch mr2px'>expand_more</i> </span>" +
            " </a>" +
            "<div class='off_switch mx50vh overflow_auto bordertop1pxed mt10 upwardeffect'>" +
            "<div class='right-align stickytop white'>" +
            "<a href='#addtimeslot_service' class='btn orange modal-trigger waves-effect mtb8px btn_smt bold'>Add Slots</a>" +
            " </div>" +
            "<table class=''>" +
            " <tr> <th> Slot No</th> <th class='center-align'>Start Time</th><th class='center-align'>End Time</th><th></th></tr>" +
            " <tr> <td>1</td><td class='center-align'>10:00 Am </td><td class='center-align'>10:00 Am </td><td class='right-align'><a href='#delete_timeslot' class='modal-trigger red-text circle waves-effect mzero'> <i class='point-flex box30px material-icons'>delete </i></a> </td></tr>" +
            " <tr> <td>1</td><td class='center-align'>10:00 Am </td><td class='center-align'>10:00 Am </td><td class='right-align'><a href='#delete_timeslot' class='modal-trigger red-text circle waves-effect mzero'> <i class='point-flex box30px material-icons'>delete </i></a> </td></tr>" +
            " <tr> <td>1</td><td class='center-align'>10:00 Am </td><td class='center-align'>10:00 Am </td><td class='right-align'><a href='#delete_timeslot' class='modal-trigger red-text circle waves-effect mzero'> <i class='point-flex box30px material-icons'>delete </i></a> </td></tr>" +
            " <tr> <td>1</td><td class='center-align'>10:00 Am </td><td class='center-align'>10:00 Am </td><td class='right-align'><a href='#delete_timeslot' class='modal-trigger red-text circle waves-effect mzero'> <i class='point-flex box30px material-icons'>delete </i></a> </td></tr>" +
            "</table>" +
            " </div>" +
            " </div>" +
            " </div>";
        var ServiceLineID = "";
        $("#SlotTimeView").html("");
        if (($scope.ServiceTab._ServiceTimeSlot.length > 0)) {
            var ServiceSlot = $scope.ServiceTab._ServiceTimeSlot;
            $.each(ServiceSlot, function (i) {
                if (ServiceLineID == "") {
                    ServiceLineID = ServiceSlot[i].ServiceLineID;
                    html = "<div class='mb15px'>" +
                        " <div class='padding5pxshadow_card white' tg_on_off >" +
                        "<a href='#!' class='d-flexalignv padding5px black-text tg_on_off singleonoff'>" +
                        "<div class='fg1'><div class='bold f18px text_ellipse1lines '> Service Line " + ServiceSlot[i].ServiceLineID + " </div></div>" +
                        "<span class='waves-effect boldd-flex alignvpoint-flex'><i class='material-icons on_drp_switch mr2px'>expand_more</i> </span>" +
                        " </a>" +
                        "<div class='off_switch mx50vh overflow_auto bordertop1pxed mt10 upwardeffect'>" +
                        "<div class='right-align stickytop white'>" +
                        "<a href='#addtimeslot_service' class='btn orange modal-trigger waves-effect mtb8px btn_smt bold SetAddSlot' ServiceLineID='" + ServiceSlot[i].ServiceLineID + "'>Add Slots</a>" +
                        " </div>" +
                        "<table class='' ServiceLineID='" + ServiceSlot[i].ServiceLineID + "'>" +
                        " <tr> <th> Slot No</th> <th class='center-align'>Start Time</th><th class='center-align'>End Time</th><th></th></tr>" +

                        "</table>" +
                        " </div>" +
                        " </div>" +
                        " </div>";
                    $("#SlotTimeView").html(html);
                }
                if (ServiceLineID != ServiceSlot[i].ServiceLineID) {
                    ServiceLineID = ServiceSlot[i].ServiceLineID;
                    html = "<div class='mb15px'>" +
                        " <div class='padding5pxshadow_card white' tg_on_off >" +
                        "<a href='#!' class='d-flexalignv padding5px black-text tg_on_off singleonoff'>" +
                        "<div class='fg1'><div class='bold f18px text_ellipse1lines '> Service Line " + ServiceSlot[i].ServiceLineID + " </div></div>" +

                        "<span class='waves-effect boldd-flex alignvpoint-flex'><i class='material-icons on_drp_switch mr2px'>expand_more</i> </span>" +
                        " </a>" +
                        "<div class='off_switch mx50vh overflow_auto bordertop1pxed mt10 upwardeffect'>" +
                        "<div class='right-align stickytop white'>" +
                        "<a href='#addtimeslot_service' class='btn orange modal-trigger waves-effect mtb8px btn_smt bold SetAddSlot' ServiceLineID='" + ServiceSlot[i].ServiceLineID + "'>Add Slots</a>" +
                        " </div>" +
                        "<table class='' ServiceLineID='" + ServiceSlot[i].ServiceLineID + "'>" +
                        " <tr> <th> Slot No</th> <th class='center-align'>Start Time</th><th class='center-align'>End Time</th><th></th></tr>" +

                        "</table>" +
                        " </div>" +
                        " </div>" +
                        " </div>";
                    $("#SlotTimeView").append(html);
                }

                $("#SlotTimeView").find("table[ServiceLineID='" + ServiceSlot[i].ServiceLineID + "']").append("<tr> <td>" + ServiceSlot[i].SlotID + "</td> " +
                    " <td class='center-align'>" + ServiceSlot[i].StartTime + "</td><td class='center-align'>" + ServiceSlot[i].EndTime + " </td>" +
                    "<td class='right-align'><a href='#delete_timeslot'StartTime='" + ServiceSlot[i].StartTime + "' EndTime='" + ServiceSlot[i].EndTime + "' FeedChannelID='" + ServiceSlot[i].FeedChannelID + "' SlotID='" + ServiceSlot[i].SlotID + "' StreetAddressID='" + ServiceSlot[i].StreetAddressID + "' ServiceLineID='" + ServiceSlot[i].ServiceLineID + "' class='modal-trigger red-text circle waves-effect mzero SetDeleteTimeSlotParam'>" +
                    " <i class='point-flex box30px material-icons'>delete </i></a> </td></tr>");
            });
        }
        else {
            $("#SlotTimeView").html(html);
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SetAddSlot", function (e) {
        var ServiceLineID = $(this).attr("ServiceLineID");
        $(".SaveTimeSlot").attr("ServiceLineID", ServiceLineID);
        $(".serviceline").val(ServiceLineID);
    });
    function ServiceTimeSlot(ActionType, FeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/ServiceTimeSlot",
            data: {
                ActionType: ActionType, FeedChannelID: FeedChannelID
            },
            async: false,
            success: function (response) {
                $("#slottime").html("");
                $("#slottime").html(response);
            }
        });
    }
    $(document).on("click", ".SetDeleteSerParam", function (e) {
        var ServiceID = $(this).attr("ServiceID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".DeleteService").attr("ServiceID", ServiceID);
        $(".DeleteService").attr("FeedChannelID", FeedChannelID);
    });
    $(document).on("click", ".DeleteService", function (e) {
        var ServiceID = $(this).attr("ServiceID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        InsertUpdateService("Delete", FeedChannelID, ServiceID, "1", "", "", "", "", "0", "0", "0", "", "", "", "", "0", "0", "", "0", "0", "0", "0", "0", "0", "0", "", "");
    });
    $(document).on("click", ".SetDeleteSerLocParam", function (e) {
        var ServiceID = $(this).attr("ServiceID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var StreetAddressID = $(this).attr("StreetAddressID");
        $(".DeleteServiceLocation").attr("ServiceID", ServiceID);
        $(".DeleteServiceLocation").attr("FeedChannelID", FeedChannelID);
        $(".DeleteServiceLocation").attr("StreetAddressID", StreetAddressID);
    });
    $(document).on("click", ".DeleteServiceLocation", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var StreetAddressID = $(this).attr("StreetAddressID");
        var ServiceID = $(this).attr("ServiceID");
        InsertUpdateService("Delete", FeedChannelID, ServiceID, "0", "", "", "", "", "0", "0", "0", "", "", "", "", "1", StreetAddressID, "", "0", "0", "0", "0", "1", "0", "0", "", "");
    });
    $(document).on("click", ".SetDeleteTimeSlotParam", function (e) {
        var StreetAddressID = $(this).attr("StreetAddressID");
        var ServiceLineID = $(this).attr("ServiceLineID");
        var SlotID = $(this).attr("SlotID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var StartTime = $(this).attr("StartTime");
        var EndTime = $(this).attr("EndTime");
        $(".DeleteTimeSlot").attr("ServiceLineID", ServiceLineID);
        $(".DeleteTimeSlot").attr("StreetAddressID", StreetAddressID);
        $(".DeleteTimeSlot").attr("SlotID", SlotID);
        $(".DeleteTimeSlot").attr("FeedChannelID", FeedChannelID);
        $(".ShowDeleteStarttime").html("");
        $(".ShowDeleteStarttime").html(StartTime);
        $(".ShowDeleteEndtime").html("");
        $(".ShowDeleteEndtime").html(EndTime);
    });
    $(document).on("click", ".DeleteTimeSlot", function (e) {
        var SlotID = $(this).attr("SlotID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var StreetAddressID = $(this).attr("StreetAddressID");
        var ServiceLineID = $(this).attr("ServiceLineID");
        InsertUpdateService("Delete", FeedChannelID, "0", "0", "", "", "", "", "0", "0", "0", "", "", "", "", "0", StreetAddressID, "", "0", "0", "0", "0", "1", ServiceLineID, SlotID, "", "");
    });
    $(document).on("click", ".setAppointmentTime", function (e) {
        var ServiceID = $(this).attr("ServiceID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var ServiceName = $(this).attr("ServiceName");
        var ServiceDeliveryAt = $(this).attr("ServiceDeliveryAt");
        var ServiceDuration = $(this).attr("ServiceDuration");
        var SetupDuration = $(this).attr("SetupDuration");
        var ServiceImage = $(this).attr("ServiceImage");
        var ChargesService = $(".ChargesService[ChargesServiceID=" + ServiceID + "]").attr("Charges");
        $(".PageServiceBooking").attr("ServiceID", ServiceID);
        $(".ServiceAppoint").html("");
        $(".ServiceAppoint").html(ServiceName);
        $(".ServiceDurationAppoint").html("");
        $(".ServiceDurationAppoint").html(ServiceDuration);
        $(".ServicePriceAppoint").html("");
        $(".ServicePriceAppoint").html(ChargesService);
        $(".ServiceImageAppoint").attr("src", ServiceImage);
        var ServiceLineID = ""
        $("#SlotTimePage").html("");
        if (($scope.ServiceTab._ServiceTimeSlot.length > 0)) {
            var ServiceSlot = $scope.ServiceTab._ServiceTimeSlot;
            $.each(ServiceSlot, function (i) {
                if (ServiceLineID == "") {
                    ServiceLineID = ServiceSlot[i].ServiceLineID;
                    html = "<div class='mb15px'>" +
                        " <div class='padding5pxshadow_card white' tg_on_off >" +
                        "<a href='#!' class='d-flexalignv padding5px black-text tg_on_off singleonoff'>" +
                        "<div class='fg1'><div class='bold f18px text_ellipse1lines '> Service Line " + ServiceSlot[i].ServiceLineID + " </div></div>" +
                        "<span class='waves-effect boldd-flex alignvpoint-flex'><i class='material-icons on_drp_switch mr2px'>expand_more</i> </span>" +
                        " </a>" +
                        "<div class='off_switch mx50vh overflow_auto bordertop1pxed mt10 upwardeffect'>" +
                        "<table class='' ServiceLineID='" + ServiceSlot[i].ServiceLineID + "'>" +
                        " <tr> <th> Slot No</th> <th class='center-align'>Start Time</th><th class='center-align'>End Time</th></tr>" +

                        "</table>" +
                        " </div>" +
                        " </div>" +
                        " </div>";
                    $("#SlotTimePage").html(html);
                }
                if (ServiceLineID != ServiceSlot[i].ServiceLineID) {
                    ServiceLineID = ServiceSlot[i].ServiceLineID;
                    html = "<div class='mb15px'>" +
                        " <div class='padding5pxshadow_card white' tg_on_off >" +
                        "<a href='#!' class='d-flexalignv padding5px black-text tg_on_off singleonoff'>" +
                        "<div class='fg1'><div class='bold f18px text_ellipse1lines '> Service Line " + ServiceSlot[i].ServiceLineID + " </div></div>" +

                        "<span class='waves-effect boldd-flex alignvpoint-flex'><i class='material-icons on_drp_switch mr2px'>expand_more</i> </span>" +
                        " </a>" +
                        "<div class='off_switch mx50vh overflow_auto bordertop1pxed mt10 upwardeffect'>" +
                        "<table class='' ServiceLineID='" + ServiceSlot[i].ServiceLineID + "'>" +
                        " <tr> <th> Slot No</th> <th class='center-align'>Start Time</th><th class='center-align'>End Time</th></tr>" +

                        "</table>" +
                        " </div>" +
                        " </div>" +
                        " </div>";
                    $("#SlotTimePage").append(html);
                }
                $("#SlotTimePage").find("table[ServiceLineID='" + ServiceSlot[i].ServiceLineID + "']").append("<tr class='TimeSlotRowPage' StartTime='" + ServiceSlot[i].StartTime + "' EndTime='" + ServiceSlot[i].EndTime + "' SlotID='" + ServiceSlot[i].SlotID + "' ServiceLineID='" + ServiceSlot[i].ServiceLineID + "'> <td>" + ServiceSlot[i].SlotID + "</td> " +
                    " <td class='center-align'>" + ServiceSlot[i].StartTime + "</td><td class='center-align'>" + ServiceSlot[i].EndTime + " </td></tr>");
            });
        }
    });
    $(document).on("click", ".TimeSlotRowPage", function (e) {
        var StartTime = $(this).attr("StartTime");
        var EndTime = $(this).attr("EndTime");
        var ServiceLineID = $(this).attr("ServiceLineID");
        var SlotID = $(this).attr("SlotID");
        var BookingDate = $(".DatePage").val();
        $("#request_appointment").modal("open");
        $("#showdatepage").attr("BookingDate", BookingDate);
        $(".PageServiceBooking").attr("BookingDate", BookingDate);
        $(".PageServiceBooking").attr("StartTime", StartTime);
        $(".PageServiceBooking").attr("EndTime", EndTime);
        $(".PageServiceBooking").attr("ServiceLineID", ServiceLineID);
        $(".PageServiceBooking").attr("SlotID", SlotID);
        $("#showdatepage").html("");
        $("#showdatepage").html(BookingDate);
        $("#StartTimePage").html("");
        $("#StartTimePage").html(StartTime);
        $("#EndTimePage").html("");
        $("#EndTimePage").html(EndTime);
    });
    $(document).on("click", ".PageServiceBooking", function (e) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var PageFeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        var PageStreetAddressID = $(this).attr("PageStreetAddressID");
        if (PageStreetAddressID == undefined || PageStreetAddressID == "" || PageStreetAddressID == null || PageStreetAddressID == "undefined") {
            PageStreetAddressID = "1";
        }
        var ServiceID = $(this).attr("ServiceID");
        var ServiceLineID = $(this).attr("ServiceLineID");
        var SlotID = $(this).attr("SlotID");
        var BookingDate = $(this).attr("BookingDate");
        var StartTime = $(this).attr("StartTime");
        var EndTime = $(this).attr("EndTime");

        Page_Service_Booking("Insert", LoginFeedChannelID, PageFeedChannelID, PageStreetAddressID, ServiceID, ServiceLineID, SlotID, BookingDate, StartTime, EndTime);
    });

    function Page_Service_Booking(ActionType, LoginFeedChannelID, PageFeedChannelID, PageStreetAddressID, ServiceID, ServiceLineID, SlotID, BookingDate, StartTime, EndTime) {
        $.ajax({
            type: "GET",
            url: "/workplace/Page_Service_Booking",
            data: {
                ActionType: ActionType, LoginFeedChannelID: LoginFeedChannelID, PageFeedChannelID: PageFeedChannelID,
                PageStreetAddressID: PageStreetAddressID, ServiceID: ServiceID, ServiceLineID: ServiceLineID, SlotID: SlotID, BookingDate: BookingDate,
                StartTime: StartTime, EndTime: EndTime
            },
            async: false,
            success: function (response) {
                $("#request_appointment").modal("close");
                $("#select_appointment_timedate").modal("close");
            }
        });
    }
    //$(document).on("click", ".OpenEventPopup", function (e) {
    //    $("#create_grapvineactivity").modal("open");
    //    crm_feed_activity_type();
    //    $("#CreateEvent").html("Create");
    //    e.stopImmediatePropagation();
    //    $(".gonext_screen").attr("Pagetype", "Page");
    //    var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
    //    $(".gonext_screen").attr("FeedChannelID", FeedChannelID);
    //});
    function crm_feed_activity_type() {
        $http.get("/workplace/crm_feed_activity_type").then(function mySuccess(response) {
            $scope.Crm_ActivityType = response.data;
        })
    }
    $(document).on('change', "#PageLogoImageupdate", function () {
        resizePhotos(this).then((response) => {
            var FeedchannelId = $('.GotoPostPage').attr("feedchannelid");
            var fileUpload = $("#PageLogoImageupdate").get(0);
            var FeedObjectFilePath = $("#PageLogoImageupdate").prev().attr("src");
            var files = fileUpload.files;
            $("#PageLogoImageupdate").prev().attr("src", URL.createObjectURL(files[0]));
            if (window.FormData !== undefined) {
                var fileUpload = $("#PageLogoImageupdate").get(0);
                var files = fileUpload.files;
                var fileData = new FormData();
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);
                }
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=Page/Logo',
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            crm_update_feed_coverPhoto_profilePic(FeedchannelId, "", url.replace("https://cdn.grapevine.work/grapevine.work", ""))
                        });
                        var LoginFeedChannelID = $("#user_FeedChannelID").val();
                        GetPageDetails(FeedchannelId, LoginFeedChannelID, "28", "SinglePage");
                    }
                });
            }
        });
    });

    $(document).on("click", ".modalBtnOpen", function () {
        var ToolbarButtonID = $(this).attr("ToolbarButtonID");
        var SortOrder = $(this).attr("SortOrder");
        var Buttonname = $(this).attr("Buttonname");
        $(".ButtonActionData").val("");
        $(".ButtonActionData").html("");
        if (ToolbarButtonID == '2' || ToolbarButtonID == '4' || ToolbarButtonID == '15' || ToolbarButtonID == '16' || ToolbarButtonID == '17' || ToolbarButtonID == '18' || ToolbarButtonID == '19') {
            $("#addlink_website_pagebutton").modal("open");
            $(".Buttonname").html(Buttonname);
            $(".CreateButton").attr("NewToolbarButtonID", ToolbarButtonID);
            $(".CreateButton").attr("NewSortOrder", SortOrder);
        }
        if (ToolbarButtonID == '3') {
            $("#addcontact_pagebutton").modal("open");
            $(".Buttonname").html(Buttonname);
            $(".CreateButton").attr("NewToolbarButtonID", ToolbarButtonID);
            $(".CreateButton").attr("NewSortOrder", SortOrder);
        }
        if (ToolbarButtonID == '5') {
            $("#addmessage_pagebutton").modal("open");
            $(".Buttonname").html(Buttonname);
            $(".CreateButton").attr("NewToolbarButtonID", ToolbarButtonID);
            $(".CreateButton").attr("NewSortOrder", SortOrder);
        }
        if (ToolbarButtonID == '6') {
            $("#addmailaddress_pagebutton").modal("open");
            $(".Buttonname").html(Buttonname);
            $(".CreateButton").attr("NewToolbarButtonID", ToolbarButtonID);
            $(".CreateButton").attr("NewSortOrder", SortOrder);
        }
        if (ToolbarButtonID == '12') {
            $("#save_replacebutton_action").modal("open");
            $(".Buttonname").html(Buttonname);
            $(".CreateButton").attr("NewToolbarButtonID", ToolbarButtonID);
            $(".CreateButton").attr("NewSortOrder", SortOrder);
        }
        if (ToolbarButtonID == '11') {
            $("#share_replacebutton_action").modal("open");
            $(".Buttonname").html(Buttonname);
            $(".CreateButton").attr("NewToolbarButtonID", ToolbarButtonID);
            $(".CreateButton").attr("NewSortOrder", SortOrder);
        }
        if (ToolbarButtonID == '8') {
            $("#direaction_replacebutton_action").modal("open");
            $(".Buttonname").html(Buttonname);
            $(".CreateButton").attr("NewToolbarButtonID", ToolbarButtonID);
            $(".CreateButton").attr("NewSortOrder", SortOrder);
        }
    });
    $(document).on("click", ".changebuttonorder", function () {
        var ToolbarButtonID = $(this).attr("ToolbarButtonID");
        var SortOrder = $(this).attr("SortOrder");
        var Buttonname = $(this).attr("Buttonname");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var ButtonActionData = $(this).attr("ButtonActionData");
        $(".CreateButton").attr("OldToolbarButtonID", ToolbarButtonID);
        $(".CreateButton").attr("OldButtonActionData", ButtonActionData);
        $(".CreateButton").attr("OldSortOrder", SortOrder);

        $(".SaveButtonDetails").attr("ToolbarButtonID", ToolbarButtonID);
        $(".SaveButtonDetails").attr("SortOrder", SortOrder);
        $(".EditButtonActionData").val(ButtonActionData);
        if (SortOrder == '50' || SortOrder == '60') {
            if (ToolbarButtonID == "3") {
                $("#SaveMessageAction").attr("ToolbarButtonID", ToolbarButtonID);
                crm_insert_feed_feedchannel_toolbarbutton_agents("Get", FeedChannelID, ToolbarButtonID, "0", "1")
                $("#CallMessageAction").modal("open");
            }
            else {
                $("#buttoncustomize").modal("open");
                $(".ButtonnameCustomize").html(Buttonname);
            }

        }
        if (SortOrder == '10') {
            if (ToolbarButtonID == "3") {
                $("#SaveMessageAction").attr("ToolbarButtonID", ToolbarButtonID);
                crm_insert_feed_feedchannel_toolbarbutton_agents("Get", FeedChannelID, ToolbarButtonID, "0", "1")
                $("#CallMessageAction").modal("open");
            }
            else {
                $("#different_page_buttons").modal("open");
            }
        }
    });
    $(document).on("click", ".SaveButtonDetails", function () {
        var ToolbarButtonID = $(this).attr("ToolbarButtonID");
        var SortOrder = $(this).attr("SortOrder");
        var FeedChannelPageID = $(this).attr("FeedChannelPageID");
        var ButtonActionDataList = $(".EditButtonActionData").val();
        if (ButtonActionDataList == null || ButtonActionDataList == "null" || ButtonActionDataList == undefined || ButtonActionDataList == "") {
            M.toast({ html: "Enter Details" }, 1000);
            return false;
        }
        createButtonData(FeedChannelPageID, ToolbarButtonID, SortOrder, ButtonActionDataList);

    });
    $(document).on("click", ".CreateButton", function () {
        var NewToolbarButtonID = $(this).attr("NewToolbarButtonID");
        var NewSortOrder = $(this).attr("NewSortOrder");
        var OldSortOrder = $(this).attr("OldSortOrder");
        var OldToolbarButtonID = $(this).attr("OldToolbarButtonID");
        var OldButtonActionData = $(this).attr("OldButtonActionData");
        var FeedChannelPageID = $(this).attr("FeedChannelPageID");
        var ButtonActionDataList = $(".ButtonActionData").val();
        if (NewSortOrder == "10" || NewSortOrder == "20" || NewSortOrder == "30" || NewSortOrder == "40" || NewSortOrder == "50" || NewSortOrder == "60") {
            M.toast({ html: "Already on page. Select a different button." }, 1000);
            return false;
        }
        if (ButtonActionDataList == null || ButtonActionDataList == "null" || ButtonActionDataList == undefined || ButtonActionDataList == "") {
            if (NewToolbarButtonID == '5' || NewToolbarButtonID == '9' || NewToolbarButtonID == '10' || NewToolbarButtonID == '11' || NewToolbarButtonID == '12') {
                ButtonActionDataList = ",";
                createButtonData(FeedChannelPageID, NewToolbarButtonID, OldSortOrder, ButtonActionDataList);

            }
            else {
                M.toast({ html: "Enter Details" }, 1000);
                return false;
            }
        }
        else {
            createButtonData(FeedChannelPageID, NewToolbarButtonID, OldSortOrder, ButtonActionDataList);
        }
        if (OldButtonActionData == "" || OldButtonActionData == null || OldButtonActionData == "null" || OldButtonActionData == undefined) {
            OldButtonActionData = ",";
            createButtonData(FeedChannelPageID, OldToolbarButtonID, "1000", OldButtonActionData);
        }
        else {
            createButtonData(FeedChannelPageID, OldToolbarButtonID, "1000", OldButtonActionData);
        }
    });
    function createButtonData(FeedChannelPageID, ButtonIDList, ButtonSortOrderList, ButtonActionDataList) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_PageTemplateTabsButtons",
            data: { PageID: FeedChannelPageID, TemplateFlag: "0", PageTemplateID: "", TabSortOrderFlag: "0", TabIDList: "", TabSortOrderList: "", ButtonSortOrderFlag: "1", ButtonIDList: ButtonIDList, ButtonSortOrderList: ButtonSortOrderList, ButtonActionDataList: ButtonActionDataList, DefaultTabsFlag: "0", DefaultButtonsFlag: "0" },
            async: false,
            success: function (response) {
                var LoginFeedChannelID = $("#user_FeedChannelID").val();
                var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
                GetPageDetails(FeedChannelID, LoginFeedChannelID, "28", "SinglePage");
                $("#addlink_website_pagebutton").modal("close");
                $("#addcontact_pagebutton").modal("close");
                $("#addmessage_pagebutton").modal("close");
                $("#addmailaddress_pagebutton").modal("close");
                $("#share_replacebutton_action").modal("close");
                $("#save_replacebutton_action").modal("close");
                $("#direaction_replacebutton_action").modal("close");
            }
        });
    }
    $(document).on("click", ".AddaTab", function () {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var PageTemplateID = $(this).attr("PageTemplateID");
        var FeedChannelPageID = $(this).attr("FeedChannelPageID");
        var TabIDList = $(this).attr("TabID");
        var TabSortOrderList = $("#TabLength").attr("Tablength");
        TabSortOrderList = parseInt(TabSortOrderList);
        TabSortOrderList = TabSortOrderList * 5;
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_PageTemplateTabsButtons",
            data: { PageID: FeedChannelPageID, TemplateFlag: "0", PageTemplateID: "", TabSortOrderFlag: "1", TabIDList: TabIDList, TabSortOrderList: TabSortOrderList, ButtonSortOrderFlag: "0", ButtonIDList: "", ButtonSortOrderList: "", ButtonActionDataList: "", DefaultTabsFlag: "0", DefaultButtonsFlag: "0" },
            async: false,
            success: function (response) {
                GetPageDetails(FeedChannelID, LoginFeedChannelID, "28", "SinglePage");
            }
        });
    });

    $(document).on("click", ".gettaborder", function () {
        var PageTemplateID = $(this).attr("PageTemplateID");
        var FeedChannelPageID = $(this).attr("FeedChannelPageID");
        $(".DragEditTabOrderSeq").attr("FeedChannelPageID", FeedChannelPageID);
        crm_get_Feed_pageTemplates(PageTemplateID, '0');
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        //GetService("GET", FeedChannelID);
        var SearchString = $("#PageName").attr("PageName");
       // GetAllFeedsCommunity(SearchString);
       //crm_get_feed_page_community(FeedChannelID);
    });
    $(document).on("touchend", ".DragEditTabOrderSeq", function () {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var SortOrtder = "";
        var SetSortOrtder = [];
        var SetTabID = [];
        $(".DragEditTabOrderSeq").each(function (i) {
            var order_sq = $(this).attr("order_sq");
            order_sq = parseInt(order_sq);
            var TabID = $(this).attr("TabID");
            SortOrtder = (order_sq + 1) * 5;
            SetTabID.push(TabID);
            SetSortOrtder.push(SortOrtder);
        });
        var SetTabIDList = SetTabID.join(",");
        var SetTabSortOrderList = SetSortOrtder.join(",");
        var FeedChannelPageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_PageTemplateTabsButtons",
            data: { PageID: FeedChannelPageID, TemplateFlag: "0", PageTemplateID: "", TabSortOrderFlag: "1", TabIDList: SetTabIDList, TabSortOrderList: SetTabSortOrderList, ButtonSortOrderFlag: "0", ButtonIDList: "", ButtonSortOrderList: "", ButtonActionDataList: "", DefaultTabsFlag: "0", DefaultButtonsFlag: "0" },
            async: false,
            success: function (response) {
                GetPageDetails(FeedChannelID, LoginFeedChannelID, "28", "SinglePage");
            }
        });
    });
    $(document).on("click", ".DefaultButtonsFlag", function () {
        var DefaultButtonsFlag = "1";
        DefaultTabsButtons("0", DefaultButtonsFlag, "0", "1");
    });
    $(document).on("click", ".DefaultTabsFlag", function () {
        var DefaultTabsFlag = "1";
        DefaultTabsButtons(DefaultTabsFlag, "0", "1", "0");
    });
    function DefaultTabsButtons(DefaultTabsFlag, DefaultButtonsFlag, TabSortOrderFlag, ButtonSortOrderFlag) {
        var FeedChannelPageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_PageTemplateTabsButtons",
            data: { PageID: FeedChannelPageID, TemplateFlag: "0", PageTemplateID: "", TabSortOrderFlag: TabSortOrderFlag, TabIDList: "", TabSortOrderList: "", ButtonSortOrderFlag: ButtonSortOrderFlag, ButtonIDList: "", ButtonSortOrderList: "", ButtonActionDataList: "", DefaultTabsFlag: DefaultTabsFlag, DefaultButtonsFlag: DefaultButtonsFlag },
            async: false,
            success: function (response) {
                GetPageDetails(FeedChannelID, LoginFeedChannelID, "28", "SinglePage");
            }
        });
    }
    $(document).on("click", ".SetFeedIDOfFiles", function () {
        var FeedID = $(this).attr("FeedID");
        var FileName = $(this).attr("FileName");
        var FeedObjectFilePath = $(this).attr("FeedObjectFilePath");
        $(".SendLinkToUser").attr("FeedObjectFilePath", FeedObjectFilePath);
        $(".FileDownload").attr("href", "intent://downloadfile&" + FeedObjectFilePath + "#Intent;scheme=http;");
        $(".FileDownload").attr("target", "noaction");
        $(".SendLinkToUser").attr("FileName", FileName);
        $(".DeleteGroupFile").attr("FeedID", FeedID);
    });
    $(document).on("click", ".SendLinkToUser", function () {
        var FileName = $(this).attr("FileName");
        var FeedObjectFilePath = $(this).attr("FeedObjectFilePath");
        $("#ForwardMessage").attr("SendLink", "SendLink");
        $("#ForwardMessage").attr("FeedObjectFilePath", FeedObjectFilePath);
        $("#ForwardMessage").attr("FileName", FileName);
        GetMyFriends("0");
    })
    $(document).on("click", ".DeleteGroupFile", function () {
        var FeedID = $(this).attr("FeedID");
        $.ajax({
            type: "GET",
            url: "/workplace/DeletePost",
            data: { FeedID: FeedID, DeleteMode: "0" },
            async: false,
            success: function (response) {
                M.toast({ html: "File has been deleted." }, 1000);
                GetAllDocumentsOfGroup();
                $("#filemoreoption").modal("close");
            }
        })
    })

    $(document).on("click", ".MessageButtonSetting", function () {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        var ToolbarButtonID = $(this).attr("ToolbarButtonID");
        $("#SaveMessageAction").attr("ToolbarButtonID", ToolbarButtonID);
        crm_insert_feed_feedchannel_toolbarbutton_agents("Get", FeedChannelID, ToolbarButtonID, "0", "1")
        $("#CallMessageAction").modal("open");
    });
    function crm_insert_feed_feedchannel_toolbarbutton_agents(ActionType, FeedChannelID, ToolbarButtonID, AgentFeedChannelID, Active) {
        $http.get("/workplace/crm_insert_feed_feedchannel_toolbarbutton_agents?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&ToolbarButtonID=" + ToolbarButtonID + "&AgentFeedChannelID=" + AgentFeedChannelID + "&Active=" + Active).then(function mySuccess(response) {
            if (ActionType == "Get") {
                $scope.Toolbarbutton_agents = response.data;
            }
            else {
                crm_insert_feed_feedchannel_toolbarbutton_agents("Get", FeedChannelID, response.data, "0", "1")
            }
        });
    }
    $(document).on("click", "#SaveMessageAction", function () {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var ToolbarButtonID = $(this).attr("ToolbarButtonID");
        $(".MessageAction:checked").each(function (i) {
            var AgentFeedChannelID = $(this).attr("AdminContactFeedChannelID");
            crm_insert_feed_feedchannel_toolbarbutton_agents("Insert", FeedChannelID, ToolbarButtonID, AgentFeedChannelID, "1")
        });
        crm_insert_feed_feedchannel_toolbarbutton_agents("Get", FeedChannelID, ToolbarButtonID, "0", "1")
    });
    $(document).on("click", ".deleteToolbarbutton_agents", function () {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var AgentFeedChannelID = $(this).attr("AgentFeedChannelID");
        var ToolbarButtonID = $(this).attr("ToolbarButtonID");
        crm_insert_feed_feedchannel_toolbarbutton_agents("Delete", FeedChannelID, ToolbarButtonID, AgentFeedChannelID, "1")
    });

    $(document).on("click", ".GetPageTemplateOnID", function (e) {
        var TemplateID = $(this).attr("TemplateID");
        crm_get_Feed_pageTemplates(TemplateID, "0");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".ApplyTemplate", function (e) {
        var TemplateID = $(this).attr("TemplateID");
        var FeedChannelPageID = $(this).attr("FeedChannelPageID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_PageTemplateTabsButtons",
            data: { PageID: FeedChannelPageID, TemplateFlag: "1", PageTemplateID: TemplateID, TabSortOrderFlag: "0", TabIDList: "", TabSortOrderList: "", ButtonSortOrderFlag: "0", ButtonIDList: "", ButtonSortOrderList: "", ButtonActionDataList: "", DefaultTabsFlag: "0", DefaultButtonsFlag: "0" },
            async: false,
            success: function (response) {
                var LoginFeedChannelID = $("#user_FeedChannelID").val();
                var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                GetPageDetails(FeedChannelID, LoginFeedChannelID, "28", "SinglePage");
                crm_get_Feed_pageTemplates("0", TemplateID);
                $("#singleviewtemplate").modal("close");
            }
        });
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".GetAllPageTemplates", function (e) {
        var CurrentTemplateID = $(this).attr("FeedChannelTemplateID");
        crm_get_Feed_pageTemplates("0", CurrentTemplateID);
        var LegalEntityID = $(this).attr("LegalEntityID");
        if (LegalEntityID != "" && LegalEntityID != undefined && LegalEntityID != null && LegalEntityID != "0") {
            GetCompanyDetail(LegalEntityID);
        }
        else {
            $(".AddComapnyShowHide").removeClass("hide");
            $(".EditComapnyShowHide").addClass("hide");
        }
        e.stopImmediatePropagation();
    });
    function GetCompanyDetail(CompanyID) {
        $http.get("/workplace/Company_List?CompanyID=" + CompanyID).then(function mySuccess(response) {
            $scope.CompanyDetails = $.parseJSON(response.data.ActionResult.result);
            $(".AddComapnyShowHide").addClass("hide");
            $(".EditComapnyShowHide").removeClass("hide");
        });
    }
    function crm_get_Feed_pageTemplates(FeedChannelPageTepmplateID, CurrentTemplateID) {
        $http.get("/workplace/GetFeedChannel_Templates?FeedChannelPageTepmplateID=" + FeedChannelPageTepmplateID + "&CurrentTemplateID=" + CurrentTemplateID).then(function mySuccess(response) {
            if (FeedChannelPageTepmplateID == "0") {
                $scope.FeedChannel_Templates = response.data;
            }
            else {
                $scope.SingleFeedChannel_Templates = response.data;
            }

        });
    }

    $scope.contactCompany = function (tabtype) {
        var Data = $("#ProfileCompany").html();
        if (Data != undefined) {
            if (Data.trim() == "") {
                ProfileCompanyAdd(0);
            }
        }
        var From = "Pages";//Only when From Edit Page else do it blank
        contactcompanyModal("open", tabtype, From);
    }
    function ProfileCompanyAdd(CompanyID) {
        $.ajax({
            type: "GET",
            url: "/web/ProfileCompanyAdd",
            data: {
                CompanyID: CompanyID,
            },
            async: true,
            success: function (response) {
                try {
                    var instance = M.Tabs.getInstance($(".PagetabButtons"))
                    instance.destroy();
                }
                catch (ex){

                }
                var result = $compile(response)($scope);
                $("#ProfileCompanyHtml").html(result);
                  setTimeout(function () {
                    //$("#txtCompanytypeId").formSelect();
                    //$("#txtTaxStatusID").formSelect();
                    $("#ExecutiveCompanyAddressID").formSelect();
                    
                    $(".tabs").tabs();
                    basicModal();
                }, 1000);

            }
        })
    }
    $(document).on("click", ".DeleteLinkedCompany", function (e) {
        Linkedcrm_update_feed_PageDetails();
    });
    function Linkedcrm_update_feed_PageDetails() {
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        var Company_ID = "0";//delete
        $.ajax({
            url: "/workplace/crm_update_feed_PageDetails",
            type: 'get',
            data: {
                OnlineGoodsServices: "0", WebsiteAddress: "0", updateMode: "3", PhysicalAddress: "0", PhysicalLocation: "0", AppointmentInvitation: "0",
                TravelToCustomers: "0", PageID: PageID, PageTypeID: "0", PageName: "", PageDescription: "", PageWebsite: "", CagtegoryIDList: "",
                LegalEntityID: Company_ID
            },
            async: false,
            success: function (response) {
                if (response == "1") {
                    $(".AddComapnyShowHide").removeClass("hide");
                    $(".EditComapnyShowHide").addClass("hide");
                }
                else if (response == "-1") {
                    alert("Cannot delete");
                }
            }
        });
    }
    $(document).on("click", ".CompanyDetailsBtn", function () {//Here Only for page linked 
        var r = confirm("Do you want to Link this Company to this page?");
        if (r == true) {
        } else {
            return false;
        }
        var Company_ID = $(this).attr("Company_ID");
        var Company_Typeid = $(this).attr("Company_Typeid");
        var PageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
        $.ajax({
            url: "/workplace/crm_update_feed_PageDetails",
            type: 'get',
            data: {
                OnlineGoodsServices: "0", WebsiteAddress: "0", updateMode: "3", PhysicalAddress: "0", PhysicalLocation: "0", AppointmentInvitation: "0",
                TravelToCustomers: "0", PageID: PageID, PageTypeID: "0", PageName: "", PageDescription: "", PageWebsite: "", CagtegoryIDList: "",

                LegalEntityID: Company_ID
            },
            async: false,
            success: function (response) {
                if (response == "1") {
                    alert("Successfully Linked");
                    GetCompanyDetail(Company_ID);
                    $(".AddComapnyShowHide").addClass("hide");
                    $(".EditComapnyShowHide").removeClass("hide");
                }
                else if (response == "-1") {
                    alert("Company already linked to some other page");
                }
            }
        });
    });
    $(document).on("click", ".BlockPeoplePage", function (e) {
        var FeedChannelParticipantGroupID = $(this).attr("FeedChannelParticipantGroupID");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        var BanType = $(this).attr("BanType");
        if (BanType == "Unblock") {
            BlockMember(FeedChannelParticipantGroupID, FeedChannelID, "Active");
        }
        else if (BanType == "block") {
            BlockMember(FeedChannelParticipantGroupID, FeedChannelID, "Blocked");
        }
        e.stopImmediatePropagation();
    });
    function BlockMember(ContactID, FeedChannelID, Status_Type) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Block_friend",
            data: { FeedChannelID: FeedChannelID, ContactID: ContactID, Status_Type: Status_Type },
            async: false,
            success: function (response) {
                $rootScope.SearchFriendsPartial("", "0", FeedChannelID, "1", "50");
            }
        });
    }
    $(document).on("click", ".ViewTAb", function () {
        var TabID = $(this).attr("TabID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        var PageName = $(this).attr("PageName");
        var ContactID = $("#customer_applicant").val();
        if (TabID == "2") {
            $("#vieweditpost_tabs").modal("open");
        }
        else if (TabID == "3") {
            BindListing();
            $("#CommonJobsPages").attr("FeedListCategoryID", "1");
            $("#CommonJobsPages").attr("FeedListCategory", "Jobs");
            $("#CommonJobsPages").html("Jobs");
            var ListingCategory = $("#CommonJobsPages").attr("FeedListCategory");
            $("#MagageTypeResponse").html("Manage" + " " + ListingCategory);
            $("#SelectResponsePageGroup").attr("PageName", PageName);
            $("#SelectResponsePageGroup").attr("feedchannel_id", FeedChannelID);
            $("#SelectResponsePageGroup").html(PageName);
            $(".GellAllGroupsPageManage").attr("PageType", "SinglePage");
            $(".create_grapvinelisting").attr("PageType", "SinglePage");
            $("#Post").attr("PageType", "SinglePage");
            $(".CreateNew").attr("PageType", "SinglePage");
            $(".CreateNew").attr("ModeCreateNew", "EditSinglePage");
            $(".CreateNew").attr("feedchannel_id", FeedChannelID);
            $(".CreateNew").attr("feedchanneltitle", PageName);
            $(".CreateNew").attr("feedchannelparticiapnttypeid", "15");
            $(".CreateNew").attr("feedchannelcontactid", ContactID);
            GetJobResponse(FeedChannelID);
        }
        else if (TabID == "4") {
            $("#event_HQtabs").modal("open");
        }
        else if (TabID == "5") {
            $("#review_HQtabs").modal("open");
        }
        else if (TabID == "6") {
            $("#vieweditvideo_tabs").modal("open");
            GetDetailVedio(UserFeedChannelID, FeedChannelID, "6", "1", "1", "5");
            GetDetailVedio(UserFeedChannelID, FeedChannelID, "6", "2", "1", "5");
            GetDetailVedio(UserFeedChannelID, FeedChannelID, "6", "3", "1", "5");
        }
        else if (TabID == "7") {
            $("#VieweditphotosTabs").modal("open");
            GetAllAlbums("0", "", "1", "", FeedChannelID, "1", "1", "5", "", "0");
            GetAllAlbums("0", "", "2", "", FeedChannelID, "1", "1", "10", "", "0");
            GetAllAlbums("0", "", "3", "", FeedChannelID, "1", "1", "10", "", "0");
        }
        else if (TabID == "8") {
            $("#about_HQtabs").modal("open");
        }
        if (TabID == "9") {
            $("#VieweditCommunityTabs").modal("open");
        }
        else if (TabID == "10") {
            BindListing();

            $("#CommonJobsPages").attr("FeedListCategoryID", "2");
            $("#CommonJobsPages").attr("FeedListCategory", "Offers");
            $("#CommonJobsPages").html("Offers");
            var ListingCategory = $("#CommonJobsPages").attr("FeedListCategory");
            $("#MagageTypeResponse").html("Manage" + " " + ListingCategory);
            $("#SelectResponsePageGroup").attr("PageName", PageName);
            $("#SelectResponsePageGroup").attr("feedchannel_id", FeedChannelID);
            $("#SelectResponsePageGroup").html(PageName);
            $(".CreateNew").attr("PageType", "SinglePage");
            $("#Post").attr("PageType", "SinglePage");
            $(".CreateNew").attr("ModeCreateNew", "EditSinglePage");
            $(".CreateNew").attr("feedchannel_id", FeedChannelID);
            $(".CreateNew").attr("feedchanneltitle", PageName);
            $(".CreateNew").attr("feedchannelparticiapnttypeid", "15");
            $(".CreateNew").attr("feedchannelcontactid", ContactID);
            GetJobResponse(FeedChannelID);
        }
        else if (TabID == "11") {
            $("#vieweditAnnouncements_tabs").modal("open");
            $(".pageloader").addClass("showloader");
            $.ajax({
                type: "GET",
                url: "/workplace/GetAllFeeds",
                data: { PageName: PageName, FeedChannelID: FeedChannelID, ContactID: "",
                    FeedBy: "", PageNo: "1", SearchID: "0", FeedID: "0", ActivityID: "0", 
                    ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "1" },
                async: false,
                success: function (response) {
                    $(".PageAllFeedsAnnouncements").html(response);
                    $(".pageloader").removeClass("showloader");
                }
            });
        }
        else if (TabID == "12") {
            $("#upload_file_tab").modal("open");
        }
        else if (TabID == "14") {
            $("#VieweditAlbumsTabs").modal("open");
        }
        else if (TabID == "16") {
            $("#vieweditFeeds_tabs").modal("open");
        }
        else if (TabID == "17") {
            $("#service_HQtabs").modal("open");
        }
        else if (TabID == "18") {
            BindListing();
            $("#CommonJobsPages").attr("FeedListCategoryID", "3");
            $("#CommonJobsPages").attr("FeedListCategory", "Shop");
            $("#CommonJobsPages").html("Shop");
            var ListingCategory = $("#CommonJobsPages").attr("FeedListCategory");
            $("#MagageTypeResponse").html("Manage" + " " + ListingCategory);
            $("#SelectResponsePageGroup").attr("PageName", PageName);
            $("#SelectResponsePageGroup").attr("feedchannel_id", FeedChannelID);
            $("#SelectResponsePageGroup").html(PageName);
            $("#Post").attr("PageType", "SinglePage");
            $(".CreateNew").attr("PageType", "SinglePage");
            $(".CreateNew").attr("ModeCreateNew", "EditSinglePage");
            $(".CreateNew").attr("feedchannel_id", FeedChannelID);
            $(".CreateNew").attr("feedchanneltitle", PageName);
            $(".CreateNew").attr("feedchannelparticiapnttypeid", "15");
            $(".CreateNew").attr("feedchannelcontactid", ContactID);
            GetJobResponse(FeedChannelID);
        }
        else if (TabID == "20") {
            $("#create_groups_tabs").modal("open");
            $http.get("/workplace/InsertLinkedGroups?FeedChannel1=" + FeedChannelID + "&FeedChannel2=&ActionType=Get").then(function mySuccess(response) {
                $scope.GetLinkedGroups = response.data;
            });
        }
        else if (TabID == "23") {
            $("#index_saved_item").modal("open");
            var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
            var FeedChannelPageType = $scope.FeedChannelPageType;
            var AlbumTypeID = "6";
            if (FeedChannelPageTypeID == "14") {
                AlbumTypeID = "6";
            }
            else {
                AlbumTypeID = "4";
            }
            $scope.AlbumTypeID = AlbumTypeID;
            $(".SavedItemTitle").html(FeedChannelPageType);
            GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID, "1", "3", "");
            GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "2", "");
            $(".CreateNewPlayListShowHide").removeClass("hide");
            $(".CreateCollectionSaved").attr("CreateMode", "Page");
            $(".CreateCollectionSaved").attr("AlbumTypeID", AlbumTypeID);

        }
        else if (TabID == "25") {
            $("#vieweditaudio_tabs").modal("open");
            GetDetailVedio(UserFeedChannelID, FeedChannelID, "13", "1", "1", "5");
            GetDetailVedio(UserFeedChannelID, FeedChannelID, "13", "2", "1", "5");
            GetDetailVedio(UserFeedChannelID, FeedChannelID, "13", "3", "1", "5");
        }
    });
    $(document).on("click", ".EditTab", function () {
        var TabID = $(this).attr("TabID");
        if (TabID == "8") {
            $("#about_edit_HQtabs").modal("open");
        }
    });
    //function GetVideos(FeedChannelID) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/GetAllFeeds",
    //        data: { FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: "1", SearchID: "0", FeedID: "0", ActivityID: "0", ObjectTypeID: "6", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
    //        async: false,
    //        success: function (response) {
    //            $("#VideoPostsEditView").html(response);
    //        }
    //    });
    //}
    $(document).on("click", ".GetSingleAlbumPhotos", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var AlbumName = $(this).attr("AlbumName");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        GetAllAlbums(AlbumID, "", "4", AlbumName, FeedChannelID, "1", "1", "20", "", "0");
        e.stopImmediatePropagation();
    });
    $("#SeeAllPastEvents,#SeeAllUpcomingEvents").scroll(function (e) {
        if ($("#SeeAllPastEvents").hasClass("open")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find("#EventPagePastHeight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $("#EventPagePastHeight").find(".PagesList").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
                GetAllActivitiesMore(FeedChannelID, "0", PageNo, "1", "0")
            }
        }
        if ($("#SeeAllUpcomingEvents").hasClass("open")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find("#EventPageHeight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $("#EventPageHeight").find(".PagesList").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
                GetAllActivitiesMore(FeedChannelID, "0", PageNo, "0", "1")
            }
        }

    });
    $(document).on("click", ".GetEvents", function (e) {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        //GetAllActivities(FeedChannelID, "0", "1", "10", "0", "0", "0", "0", "0");//Allevents
        GetAllActivities(FeedChannelID, "0", "1", "10", "0", "0", "0", "0", "1");//upcomingevents
        GetAllActivities(FeedChannelID, "0", "1", "10", "0", "0", "0", "1", "0");//pastevents
        GetPartial("_UpcomingEvents");
        GetPartial("_PastEvents");
    });
    $(document).on("click", ".GetGroups", function (e) {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        crm_insert_feed_linkedFeedChannels(FeedChannelID);
        ////$("#create_groups_tabs").modal("open");
        //$http.get("/workplace/InsertLinkedGroups?FeedChannel1=" + FeedChannelID + "&FeedChannel2=&ActionType=Get").then(function mySuccess(response) {
        //    $scope.GetLinkedGroups = response.data;
        //});
    });

    $(document).on("click", ".SelectEvent", function () {
        var FeedID = $(this).attr("FeedID");
        var ActivityID = $(this).attr("ActivityID");
        var ActivityTypeID = $(this).attr("ActivityTypeID");
        $(".pageloader").addClass("showloader");
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
        if (FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == null) {
            FeedChannelID = $(this).attr("FeedChannelID");
        }
        $('#gravine_browser').modal("open");
        $(".pageloader").addClass("showloader");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/EventSinglePage?FeedChannelID=" + FeedChannelID + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID + "&ActivityID=" + ActivityID + "&PageFrom=iframe&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            setTimeout(function () {
                $(".pageloader").removeClass("showloader");
                $("iframe[name=gravine_browser]").contents().find("#BackToHome").removeClass("d-none");
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#BackToHome");
                $(backtohomefromiframe).click(function () {
                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                });
            }, 5000);
        }
    });
    $(document).on("keyup", "#GroupName", function () {
        if ($(this).val() == "") {
            $("#CreateUserGroup").addClass("disabled");
        }
        else {
            $("#CreateUserGroup").removeClass("disabled");
        }
    });

    $(document).on("click", ".GetGroupCategory", function (e) {
        GetGroupCategory();
        e.stopImmediatePropagation();
    })

    $(document).on("click", ".SelectGroupType", function (e) {
        var GroupType = $(this).attr("GroupType");
        var Grouptypeid = $(this).attr("Grouptypeid");
        var catGrouptypeid = $(".GroupCategory").attr("Grouptypeid");
        if (catGrouptypeid != Grouptypeid) {
            $(".GroupCategory").html("");
            $(".GroupCategory").attr("CategoryID", "0");
            $(".GroupCategory").attr("Grouptypeid", "0");
        }
        $(".GroupType").html(GroupType);
        $(".GroupType").attr("Grouptypeid", Grouptypeid);
        
    });

    function GetGroupCategory() {
        $http.get("/workplace/GetGroupCategory").then(function mySuccess(response) {
            $scope.GroupCategory = response.data;
        })
    }
    function Get_Crm_FeedWorkTeamType() {
        $http.get("/workplace/Get_Crm_FeedWorkTeamType").then(function mySuccess(response) {
            $scope.WorkTeamType = response.data;
        })
    }
    $(document).on("click", "#CreateUserGroup", function (e) {
        var GroupTypeID = $(".SelectGroupType.fwcheck").attr("Grouptypeid");
        var PrivacyTypeID = $(".GroupPrivacyType:checked").attr("value");
        var GroupName = $("#GroupName").val();
        var ContactID = "";
        var CategoryID = $(".GroupCategory").attr("CategoryID");
        if ($(".SelectGroupType.fwcheck").length > 0) {
            $.ajax({
                type: "GET",
                url: "/workplace/crm_insert_Feed_Group",
                data: { GroupName: GroupName, GroupDescription: "", GroupTypeID: GroupTypeID, GroupPrivacyTypeID: PrivacyTypeID, GroupBanner: "", GroupCategories: CategoryID },
                async: false,
                success: function (response) {
                    var FeedChannelID = "";
                    var GroupID = "";
                    var FeedID = "";
                    if (response != "") {
                        response = response.split("-");
                        GroupID = response[0];
                        FeedChannelID = response[1];
                        FeedID = response[2];
                        if ($(".MemberForPage:checked").length > 0) {
                            $(".MemberForPage:checked").each(function () {
                                var ContactID = $(this).attr("ContactID");
                                $.ajax({
                                    type: "GET",
                                    url: "/workplace/InsertInvitations",
                                    data: { ToApplicantID: ContactID, FeedChannelID: FeedChannelID },
                                    async: false,
                                    success: function (response) {
                                    }
                                });
                            });
                        }
                        var Place = "";
                        var PlaceName = $("#GroupLocation").val();
                        Place = PlaceName.split(",");
                        if (Place.length == 1) {
                            Place = Place[0].trim();
                        }
                        else if (Place.length == 2) {
                            Place = Place[0].trim() + ", " + place[1].trim();
                        }
                        else if (Place.length == 3) {
                            Place = Place[0].trim() + ", " + place[1].trim() + ", " + place[2].trim();
                        }
                        else if (Place.length > 3) {
                            Place = Place[0].trim() + ", " + place[1].trim() + ", " + place[2].trim() + ", " + place[3].trim();
                        }
                        else {
                            Place = "";
                        }
                        var Latitude = $("#GroupLocation").attr("Latitude");
                        var Longitude = $("#GroupLocation").attr("Longitude");
                        var LocalityID = GetLocalityID(PlaceName);
                        var PlaceID = GetPlaceID(Latitude, Longitude);
                        var PlaceName = $("#GroupLocation").attr("Address");
                        Insert_FeedLocation(FeedID, PlaceName, Latitude, Longitude, LocalityID, PlaceID, "0", Place);
                        M.toast({ html: "Group created successfully." }, 1000);
                        UploadGroupCoverPhoto(FeedChannelID);
                    }



                    var PageFeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
                    var LinkFeedChannelID = FeedChannelID;
                    $.ajax({
                        url: "/workplace/InsertLinkedGroups",
                        type: 'get',
                        data: { ActionType: 'Insert', FeedChannel1: PageFeedChannelID, FeedChannel2: LinkFeedChannelID },
                        async: false,
                        success: function (response) {
                            crm_insert_feed_linkedFeedChannels(FeedChannelID);
                            //crm_get_feed_groupsPages("7", "Your Groups", "0", "0", "1", "1000", "");
                        }
                    });
                }
            })
        }
        else {
            M.toast({ html: "Please select a group type." }, 1000);
        }
        e.stopImmediatePropagation();
    });
    function UploadGroupCoverPhoto(FeedChannelID) {
        if (window.FormData !== undefined) {
            var fileUpload = $("#GroupCoverPhoto").get(0);
            var files = fileUpload.files;
            var fileData = new FormData();
            for (var i = 0; i < files.length; i++) {
                fileData.append(FeedChannelID + "_" + files[i].name, files[i]);
            }
            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/SendFileToFTP?FolderPath=Groups/Cover',
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        crm_update_feed_coverPhoto_profilePic(FeedChannelID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "");
                    })
                    if (FeedChannelID != "" && FeedChannelID != "0") {
                        var inputlength = $(".SearchID").length;
                        var SearchID = $(".SearchID")[inputlength - 1];
                        SearchID = $(SearchID).val();
                        crm_feed_remove_searchResults(SearchID);
                        //if ($("#CreateUserGroup").attr("FromMessage") == undefined) {
                        //    $(".pageloader").addClass("showloader");
                        //    window.location.href = "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!");
                        //}
                    }
                }
            });
        }
    }

    function crm_insert_feed_linkedFeedChannels(FeedChannelID) {
        $http.get("/workplace/crm_insert_feed_linkedFeedChannels?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.result);
            $scope.GetLinkedGroups = Data.table;
            
        });
    }
 

PageCalDayContainer = 	function () {
var AppointmentCurrentdate  = new Date();
	  let mycal  = Calender($("#PageCalDayContainerCalender"), { rettypeof: 'calv', open: true, setDate: AppointmentCurrentdate })
	$scope.$apply(function () { 
	 $scope.apppointmentSeletedDate =  mycal.calendars[0]
	  $scope.pageappointmentWeekdaylist=  mycal.calendars[1].monthDetails;
   })
 $(".DayContainerBox").scroll(function(){

      let pos  = $(".DayContainer").last()[0].getBoundingClientRect().left
	  console.log(pos) 
   if(pos == 0){
   AppointmentCurrentdate = new Date(AppointmentCurrentdate.getFullYear(), AppointmentCurrentdate.getMonth() + 1, 1);
    let mycal  = Calender($("#PageCalDayContainerCalender"), { rettypeof: 'calv', open: true, setDate:AppointmentCurrentdate })
	$scope.$apply(function () { 
	 $scope.apppointmentSeletedDate =  mycal.calendars[0]
	 
	var arr1 = $scope.pageappointmentWeekdaylist
	 $scope.pageappointmentWeekdaylist = arr1.concat(mycal.calendars[1].monthDetails)

  
	
	})
	
 
   }
    })
 

}
});
var PageCalDayContainer ;
 


