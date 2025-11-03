var Is_pageLoaded = false;
function pageLoaded() {
    Is_pageLoaded = true;
}

var onlinechatclass = "border4pxinherit text-lighten-2 z-depth-1 green-text";
var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var ChatMessageChannel = "";
var full_month = ["January", "Feburary", "March",
    "April", "May", "June",
    "July", "August", "September",
    "October", "November", "December"];
Date.prototype.toShortFormat = function () {



    var day = this.getDate();
    var month_index = this.getMonth();
    var year = this.getFullYear();

    return "" + day + "-" + month[month_index] + "-" + year;
}
Date.prototype.addDays = function (days) {
    var date = new Date(this.valueOf());
    date.setDate(date.getDate() + days);
    return date;
}
function formatAMPM(date) {
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    var strTime = hours + ':' + minutes + ' ' + ampm;
    return strTime;
}
var today = new Date();

var pubnub_FeedChannelID = "";
var pubnub = "";
var input = "";
var box = "";
var globalChannel = "";
var ftpChannel = "";
var SpinChannel = "";
var Min_Price = "";
var Max_Price = "";
var app = angular.module("UserProfile", ['angular.filter']).config([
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
app.controller("UserProfilePage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        var GoogleApiKey = $("#GoogleApiKey").val();
        script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000";
        script.type = "text/javascript";
        document.getElementsByTagName("head")[0].appendChild(script);
    }
    $rootScope.ProfileSectionSelectedFormDetails = [];
    $rootScope.SkillOnLoad = function (ContactID) {
        var FeedChannelID = urlParam("FeedChannelID");
        $rootScope.GetSkillRating(FeedChannelID, "0", "0", "", ContactID);
    }

    $rootScope.GetSkillRating = function (FeedChannelID, SkillID, Rating, RatedByFeedChannelID) {
        $http.get("/workplace/GetMySkill?FeedChannelID=" + FeedChannelID + "&SkillID=" + SkillID + "&Rating=" + Rating + "&RatedByFeedChannelID=" + RatedByFeedChannelID).then(function mySuccess(response) {
            $scope.ContactSkills = response.data;
        });
    }

    $rootScope.BindHobbies = function () {
        $http.get("/workplace/BindHobbies").then(function mySuccess(response) {
            $scope.HobbiesList = response.data;
        });
    }
    $rootScope.BindHobbies();


    $rootScope.GetCustomerHobbies = function (ContactID) {
        var ContactFeedChannelID = urlParam("FeedChannelID");
        $http.get("/workplace/GetCustomerHobbies?ContactFeedChannelID=" + ContactFeedChannelID).then(function mySuccess(response) {
            //$scope.ContactHobbies = response.data;
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ContactHobbies = Data.table;
        });
    }


    $(document).ready(function () {

        

        setTimeout(function run() {
            if (Is_pageLoaded) {
                //alert('page is fully loaded');
                loadGoogleChartsAPI();
                LoadAllPartials();
                ReturnPartial("_SearchFriends")
            }
            else {
                setTimeout(run, 100);
            }
        }, 100);
    });
    var CountLoad = 0;
    var refreshsuggested = 0;
    $scope.GroupFeedChannelID = urlParam('FeedChannelID');
    $rootScope.CollectionFeedChannelID = urlParam('FeedChannelID');
    //$rootScope.AlbumTypeID = "2";
    var user_FeedChannelID = $("#user_FeedChannelID").val();

    

    function LoadAllPartials() {
        var Contact_ID = $("#customer_applicant").val();
        //loadGoogleChartsAPI();
        User_Profile_Friends(urlParam("Contact_ID"));
        $rootScope.GetCustomerHobbies(urlParam("Contact_ID"));


        GetAllFeedsSearch("","1");

        //$rootScope.GetSkillRating(urlParam("FeedChannelID"), "0", "0", urlParam("FeedChannelID"));
        NearByPlacePopup();
        //ReturnPartial("_PaymentSections");
        ReturnPartial("_Collection");
        ReturnPartial("_CreateStoryPartial");
        //ReturnPartial("_GrapevineLive");
        ReturnPartial("_EditUserDetailsPopUps");
        SingleUserStoriesPartial();
        LoadChat_Message_Partial();
        FeedPopUps();
        if (urlParam('FeedChannelID') != user_FeedChannelID) {
            //crm_get_Feed_StoriesProfile("0", "1", "0", "1", urlParam("FeedChannelID"), "10", 0, 0);
            crm_get_feed_logoBanner_feeds(urlParam('FeedChannelID'));

            $(".FriendProfileStory").attr("FeedChannelID", urlParam('FeedChannelID'))
        }
        MusicPage_Partial();
        FileProgressBar();
        //ReturnPartial("_CreateGrapevinePage");
        
        
    }


    function NearByPlacePopup() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/NearByPlacePopup",
            success: function (response) {
                response = $compile(response)($scope);
                $("#NearByPlacePopup").append(response);
                setTimeout(function () {
                    basicModal($("#NearByPlacePopup").find(".modal"));
                }, 500);
            }
        });
    }
    setTimeout(function () {
        playAudiosself($("#ProfileAnthem"), 0);
    }, 5000);
    $(document).on("click", "#backtohomefromiframe", function (e) {
        stopSelfaudio();
    });

    var IS_MusicPage_Partial = false;
    function MusicPage_Partial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/MusicPage_Partial",
            async: false,
            success: function (response) {
                IS_MusicPage_Partial = true;
                var result = $compile(response)($scope);
                $("#MusicPartialDiv").html(result);
                setTimeout(function () {
                    basicModal();
                    setTimeout(muiscwindow(), 100)
                }, 1000);

            }
        });
    }

    function GetAllFeedsSearch(SearchString,PageNo="1") {
        var FeedBy = "";
        var ParticipantTypeID = "0";
        var PageName = "";
        var FeedChannelID = urlParam("FeedChannelID");
        var ObjectTypeID = "0";
        var FeedID = "0";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: {
                PageName: PageName, FeedChannelID: FeedChannelID, FeedBy: FeedBy, ContactID: "",
                FeedID: "0", PageNo: PageNo, SearchID: "0", SearchString: SearchString, ParticipantTypeID: ParticipantTypeID,
                ObjectTypeID: ObjectTypeID, FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0",
                FeedID: FeedID
            },
            async: true,
            success: function (response) {
                refreshsuggested = 0;
                if (PageNo == "1") {
                    $("#allfeeds").html(response);
                    $(".pageloader").removeClass("showloader");
                }
                else {
                    $("#allfeeds").append(response);
                    $(".pageloader").removeClass("showloader");
                    $("body").removeClass("bottomloader");
                }


                //$("#allfeeds").html(response);
                //$(".pageloader").removeClass("showloader");
                if (response.trim() == "") {
                    $(".ProfileFinalLine").removeClass("hide")
                }
                $(".FeedLocation").each(function () {
                    var Latitude = $(this).attr("Latitude");
                    var Longitude = $(this).attr("Longitude");
                    var address = $(this).attr("address");
                    SetmapToLocation(Latitude, Longitude, address, $(this));
                });
            }
        });
    }

    $(document).on("click", ".GetLogoBannerFeed", function () {
        var Mode = $(this).attr("Mode");
        crm_get_feed_logoBanner_feeds(urlParam("FeedChannelID"));
    });

    $rootScope.GetWorkDetails = function (ContactID) {
        var ContactFeedChannelID = urlParam("FeedChannelID");
        $http.get("/workplace/GetWorkDetails?FeedChannelID=" + ContactFeedChannelID).then(function mySuccess(response) {
            $scope.WorkList = $.parseJSON(response.data.ActionResult.result);
        });
    }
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
                $(".FriendProfileLogo").attr("FeedID", FeedIDLogo);
            }
            if ($scope.BannerFeedIDList.length > 0) {
                var FeedIDBanner = $scope.BannerFeedIDList[0].bannerfeedid;

                $(".UserProfileBannerFeedID").attr("FeedID", FeedIDBanner);
                $(".FriendProfileBanner").attr("FeedID", FeedIDBanner);
            }

        });
    }
    //$(document).on("click", ".SlideSinglePhoto", function () {
    //    var Length = 0;
    //    var FeedID = $(this).attr("FeedID");
    //    var Data = $scope.LogoFeedIDList;
    //    $.each(Data, function (i) {
    //        if (Data[i].logofeedid == FeedID) {
    //            Length = i;

    //        }
    //        return;
    //    })
    //    Length = Length + 1;
    //    if (Data[Length]) {
    //        FeedID = Data[Length].logofeedid;
    //        GetAllSinglePhotos(FeedID, "0","SingleSlider");
    //    }

    //});
    //function NextPhoto() {
    //    var Length = 0;
    //    var FeedID = $(this).attr("FeedID");
    //    var Data = $scope.LogoFeedIDList;
    //    $.each(Data, function (i) {
    //        if (Data[i].logofeedid == FeedID) {
    //            Length = i;

    //        }
    //        return;
    //    })
    //    Length = Length + 1;
    //    if (Data[Length]) {
    //        FeedID = Data[Length].logofeedid;
    //        GetAllSinglePhotos(FeedID, "0", "SingleSlider");
    //    }
    //}


    

    $(document).on("click", ".LockUnlockProfile", function () {

        var Locked = $(this).attr("LockStatus");
        $http.get("/workplace/crm_update_feed_lock_profile?Locked=" + Locked).then(function mySuccess(response) {
            //$("LockedPopup").modal("open");
            $(".ShowOnLockUnlockProfile").addClass("hide");
            if (Locked == "1") {
                $(".ShowOnLockUnlockProfile[locked=1]").removeClass("hide");
            }
            else {
                $(".ShowOnLockUnlockProfile[locked=0]").removeClass("hide");
            }

            $("#ProfileUnlocking_page").modal("close");
            $("#Youlockedyourprofile_page").modal("close");
            $("#profilesetting_option").modal("close");
            Get_update_feed_lock_profile();


        })
    });
    Get_update_feed_lock_profile();
    function Get_update_feed_lock_profile() {

        var FeedChannelID = $("#user_FeedChannelID").val();
        var Contact_ID = urlParam("Contact_ID");
        $http.get("/workplace/Get_update_feed_lock_profile?Contact_ID=" + Contact_ID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.UserLockProfile = response.data;

        })
    }

    $(document).on("click", ".UpdatePinAnthemSong", function () {
        var Statustext = "";
        var AnthemTrackFeedID = $(this).attr("AnthemTrackFeedID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var PinAnthemToProfile = $(this).attr("PinAnthemToProfile");
        if (PinAnthemToProfile == "True") {
            PinAnthemToProfile = "0";
        }
        else {
            PinAnthemToProfile = "1";
        }
        $.ajax({
            url: "/workplace/crm_update_feedChannel_StatusAnthem",
            type: 'POST',
            data: { FeedChannelID: LoginFeedChannelID, Statustext: Statustext, AnthemTrackFeedID: AnthemTrackFeedID, PinAnthemToProfile: PinAnthemToProfile },
            async: false,
            success: function (response) {
                if (PinAnthemToProfile == "0") {
                    $(".UpdatePinAnthemSong").attr("PinAnthemToProfile", "False")
                    $("#TextPinanthem").html("Pin from Profile");
                    M.toast({ html: "UnPinned" }, 1000);
                }
                else {
                    $(".UpdatePinAnthemSong").attr("PinAnthemToProfile", "True");
                    $("#TextPinanthem").html("Unpin from Profile");
                    M.toast({ html: "Pinned" }, 1000);
                }
            }
        });
    });
    $(document).on("click", ".AddAnthemToStory", function () {
        var FeedID = $(this).attr("FeedID");
        var Files = GetAllFeedsDetailsForJsonFeeds("", "", "", FeedID);
        $scope.$apply(function () {
            $scope.SingleAudio = Files._AllFeeds[0];
        });
        var _FeedObjectFilePath = [];
        var id = FeedID;
        var Text = "";
        Text = Files._AllFeeds[0].FeedText;
        if (Text == "") {
            Text = Files._AllFeeds[0]._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Audio Clip");
            Text = Files._AllFeeds[0]._FeedObjectFilePath[Text].FileName;
        }
        var index = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Photo");
        if (index == -1) {
            $scope.SingleAudio._FeedObjectFilePath.push({ FeedObjectType: "Photo", FeedObjectFilePath: "https://grapevine.work/workplace_resfile/images/mp3_play_img.gif" });
        }
        $("#selectaudio_duration").modal("open");
        $(".audioclipdone").attr("actioncallbtnclass", "StoryWithMusic");
        $("#UploadImageForAudiotory").parent().removeClass("hide");
        $("#MyanthemDatingText").html(Text);
        $("#MyanthemDatingText").attr("AnthemID", id);
    })
    $(document).on("click", ".StoryWithMusic", function () {
        $("#SendImages").attr("UploadTo", "StoryWithMusic");
        var Image = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Photo");
        Image = "https://cors-anywhere.herokuapp.com/" + $scope.SingleAudio._FeedObjectFilePath[Image].FeedObjectFilePath;
        var Artist = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Artist");
        if (Artist > -1) {
            Artist = $scope.SingleAudio._FeedObjectFilePath[Artist].FeedText;
        }
        else {
            Artist = "";
        }
        var FeedText = $scope.SingleAudio._FeedObjectFilePath[0].FeedText;
        if (FeedText == "") {
            FeedText = $scope.SingleAudio.FeedText;
        }
        if (FeedText == "") {
            FeedText = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Audio Clip");
            FeedText = $scope.SingleAudio._FeedObjectFilePath[FeedText].FileName;
        }
        var path = "../workplace_resfile/images/music.png";
        draimgbig(path);

        $(".showon_galleryimgscreen").html("");
        $(".showon_galleryimgscreen").append("<img src='" + path + "' org_src='" + path + "' class='galleryimgscreen waves-effect'>");
        $(".showon_galleryimgscreen > img:first-child").addClass("active");
        $("#gallerysendpick").modal("open");
        storysongscreen(Image, FeedText, Artist);
    });

    $(window).scroll(function (e) {
        if ($(".ProfileTabs[value='Listings']").prop("checked")) {
            if ($("#ListingFeeds").html().trim() != "") {
                var ele = $("#ListingFeeds").find(".mypost").last();
                if (ele.length > 0) {
                    var pos = $(ele)[0].getBoundingClientRect();

                    if (parseFloat(pos.top) <= $(window).height()) {
                        //var windowheight = $(window).height();
                        //var documentheight = $("#ListingFeeds").height();
                        //var scrolltop = $(window).scrollTop();
                        //documentheight = documentheight + 50;
                        //var x = windowheight + scrolltop + 5;
                        //if (x == documentheight || x > documentheight) {
                        $("body").addClass("bottomloader");
                        var inputlength = $("#ListingFeeds").find(".SearchID").length;
                        var SearchID = $("#ListingFeeds").find(".SearchID")[inputlength - 1];
                        SearchID = $(SearchID).val();
                        var pageno = $("#ListingFeeds").find(".PageNo")[inputlength - 1];
                        pageno = $(pageno).val();
                        pageno = parseInt(pageno) + 1;
                        if (refreshsuggested == 0) {
                            refreshsuggested = 1;
                            GetFeedsListings(pageno, SearchID);
                        }
                        //}
                        //else {
                        //}
                    }
                }
            }
        }
        else if ($(".ProfileTabs[value='Photos']").prop("checked")) {
            //var windowheight = $(window).height();
            //var documentheight = $(".PhotosTab").height();
            //var scrolltop = $(window).scrollTop();

            //var x = windowheight + scrolltop + 5;
            //if (x == documentheight || x > documentheight) {
            var ele = $(".PhotosForYouScroll").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $(window).height()) {
                    if ($scope.PhotosOfYou != undefined) {
                        $("body").addClass("bottomloader");
                        var PageNo = $scope.PhotosOfYou.PageID;
                        PageNo = parseInt(PageNo) + 1;

                        if (refreshsuggested == 0) {
                            refreshsuggested = 1;
                            GetAllAlbums("0", "0", "2", "", "0", "1", PageNo, "20", "", "0");

                        }
                    }

                }
                else {
                }
            }
        }
        else if ($(".ProfileTabs[value='Home']").prop("checked")) {
            if ($("#allfeeds").html().trim() != "") {
                var ele = $("#allfeeds").find(".mypost").last();
                if (ele.length > 0) {
                    var pos = $(ele)[0].getBoundingClientRect();

                    if (parseFloat(pos.top) <= $(window).height()) {
                        //var windowheight = $(window).height();
                        //var documentheight = $("#ListingFeeds").height();
                        //var scrolltop = $(window).scrollTop();
                        //documentheight = documentheight + 50;
                        //var x = windowheight + scrolltop + 5;
                        //if (x == documentheight || x > documentheight) {
                        $("body").addClass("bottomloader");
                        var inputlength = $("#allfeeds").find(".SearchID").length;
                        var pageno = $("#allfeeds").find(".PageNo")[inputlength - 1];
                        pageno = $(pageno).val();
                        pageno = parseInt(pageno) + 1;
                        if (refreshsuggested == 0) {
                            refreshsuggested = 1;
                            GetAllFeedsSearch("", pageno);
                        }
                        //}
                        //else {
                        //}
                    }
                }
            }
        }
        else if ($("#ProfileTabShortVideos").hasClass("active")) {
            var ele = $(".TabShortVideos").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $(window).height()) {

                    //var windowheight = $(window).height();
                    //var documentheight = $("#ProfileTabShortVideos").find(".DivHeight").height();
                    //var scrolltop = $(window).scrollTop();

                    //var x = windowheight + scrolltop + 5;
                    //if (x == documentheight || x > documentheight) {

                    if ($scope.AllShortvideos != undefined) {
                        $("body").addClass("bottomloader");
                        var PageNo = $scope.AllShortvideos.PageNo;
                        var SearchID = $scope.AllShortvideos.SearchID
                        PageNo = parseInt(PageNo) + 1;

                        if (refreshsuggested == 0) {
                            refreshsuggested = 1;
                            var FeedChannelID = urlParam("FeedChannelID");
                            GetVedios_crm_get_Feed_media("50", FeedChannelID, "1", PageNo, SearchID);
                        }
                    }
                    //}
                    //else {
                    //}
                }
            }
        }
        else if ($("#ProfileTabVideos").hasClass("active")) {
            var ele = $(".TabVideos").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $(window).height()) {
                    //var windowheight = $(window).height();
                    //var documentheight = $("#ProfileTabVideos").find(".DivHeight").height();
                    //var scrolltop = $(window).scrollTop();

                    //var x = windowheight + scrolltop + 5;
                    //if (x == documentheight || x > documentheight) {
                    $("body").addClass("bottomloader");
                    var PageNo = $scope.Allvideos.PageNo;
                    var SearchID = $scope.Allvideos.SearchID;
                    PageNo = parseInt(PageNo) + 1;

                    if (refreshsuggested == 0) {
                        refreshsuggested = 1;
                        GetVedios_crm_get_Feed_media("6", FeedChannelID, "1", PageNo, SearchID);
                    }
                    //}
                    //else {
                    //}
                }
            }
        }
       
    });
    function GetFeedsListings(PageNo, SearchID) {
        var FeedBy = "";
        var ParticipantTypeID = "0";
        var PageName = "";
        var FeedChannelID = urlParam("FeedChannelID");
        var ObjectTypeID = "52";
        var FeedID = "0";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: {
                PageName: PageName, FeedChannelID: FeedChannelID, FeedBy: FeedBy, ContactID: "",
                FeedID: "0", PageNo: PageNo, SearchID: SearchID, SearchString: "", ParticipantTypeID: ParticipantTypeID,
                ObjectTypeID: ObjectTypeID, FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0",
                FeedID: FeedID
            },
            async: true,
            success: function (response) {
                refreshsuggested = 0;
                if (PageNo == "1") {
                    $("#ListingFeeds").html(response);
                    $(".pageloader").removeClass("showloader");
                }
                else {
                    $("#ListingFeeds").append(response);
                    $(".pageloader").removeClass("showloader");
                    $("body").removeClass("bottomloader");
                }
            }
        });
    }
    var IsFeedPopupLoaded = false;
    function FeedPopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/FeedPopUps",
            data: {},
            async: true,
            success: function (response) {
                response = $compile(response)($scope);
                $("#FeedPopup").append(response);
                var Length = $("#FeedPopup").find(".modal").length;
                $("#FeedPopup").find(".modal").each(function (i) {
                    //$(this).modal();
                    basicModal($(this));
                    if (i == Length - 1) {
                        IsFeedPopupLoaded = true;
                    }
                });
                ReturnPartial("_WatchVideos");
                ActivityChecklist_Partial();
                // DomFn();
                //basicModal();

                //scroll_feedpost();
            }
        });
    }
    function SingleUserStoriesPartial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/SingleUserStoriesPartial",
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Single_User_Story_Partial").html(result);
            }
        });
    }
    //if (urlParam("FeedChannelID") != user_FeedChannelID) {
    //    LoadChat_Message_Partial();
    //}
    function LoadChat_Message_Partial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetMessagePartial",
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Chat_Message_Partial").html(result);
                basicModal();
            }
        })
    }
    function FileProgressBar() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/FileProgressBar",
            success: function (response) {
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);
                $("#filedownload_progress").modal();
            }
        });
    }

    function ActivityChecklist_Partial() {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: "_ActivityDocuments" },
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#ActivityChecklistDiv").html(result);
                $("#CheckListDiv").addClass("hide");
                basicModal();
            }
        })
    }
    var IsStoryPartialLoaded = false;
    function ReturnPartial(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                $(".AppendPartial[PageName='" + PageName + "']").find(".modal").each(function () {
                    $(this).modal();
                });
                if (PageName == "_CreateStoryPartial") {
                    IsStoryPartialLoaded = true;
                }
            }
        });
    }

    $("#see_all_userfriends").scroll(function (e) {
        if ($("#see_all_userfriends_allfriends").is(":visible")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".see_all_userfriends_allfriendsHeight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(this).find(".see_all_userfriends_allfriendsHeight").find(".PageDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (CountLoad == 0) {
                    GetAllFriendsList(urlParam("Contact_ID"), "0", "0", "0", PageNo, "20", "", "0");
                    CountLoad = 1;
                }
            }
        }
    });
    $("#see_all_userfriends").scroll(function (e) {
        if ($("#see_all_userfriends_allfriendsrecent").hasClass("active")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".see_all_userfriends_allfriendsrecentHeight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(this).find(".see_all_userfriends_allfriendsrecentHeight").find(".PageDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (CountLoad == 0) {
                    GetAllFriendsList(urlParam("Contact_ID"), "0", "1", "0", PageNo, "20", "", "0");
                    CountLoad = 1;
                }
            }
        }
    });
    $("#see_all_userfriends").scroll(function (e) {
        if ($("#see_all_userfriends_allfriendsmutual").hasClass("active")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".see_all_userfriends_allfriendsmutualHeight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(this).find(".see_all_userfriends_allfriendsmutualHeight").find(".PageDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (CountLoad == 0) {
                    GetAllFriendsList(urlParam("Contact_ID"), "1", "0", "0", PageNo, "20", "", "0");
                    CountLoad = 1;
                }
            }
        }
    });
    $("#see_all_userfriends").scroll(function (e) {
        if ($("#see_all_userfriends_allfriendssuggestions").hasClass("active")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".see_all_userfriends_allfriendssuggestionsHeight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(this).find(".see_all_userfriends_allfriendssuggestionsHeight").find(".PageDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (CountLoad == 0) {
                    GetAllFriendsList(urlParam("Contact_ID"), "0", "0", "1", PageNo, "20", "", "0");
                    CountLoad = 1;
                }
            }
        }
    });
    $(document).on("click", ".GetAllFriendsList", function (e) {
        var mode = $(this).attr("mode");
        var contactid = $(".user_friendname").attr("ContactID");
        if (contactid == undefined) {
            contactid = urlParam("Contact_ID");
        }
        if (mode == "Recent") {
            GetAllFriendsList(contactid, "0", "1", "0", "1", "20", "", "0");
        }
        else if (mode == "Mutual") {
            GetAllFriendsList(contactid, "1", "0", "0", "1", "20", "", "0");
        }
        else if (mode == "Suggestions") {
            GetAllFriendsList(contactid, "0", "0", "1", "1", "20", "", "0");
        }
        else {
            if (mode == undefined) {
                var ProfileUsername = $("#ProfileUsername").val();
                $(".user_friendname").html(ProfileUsername);
                var contactid = urlParam("Contact_ID");
                $(".user_friendname").attr("ContactID", contactid);

            }
            GetAllFriendsList(contactid, "0", "0", "0", "1", "20", "", "0");
        }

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
                    CountLoad = 0;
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
    function AboutAllInfoProfile(ContactID) {
        $http.get("/workplace/AboutAllInfoProfile?ContactID=" + ContactID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.BasicDetail = Data.table[0];
            $scope.BasicDetail.ContactID = ContactID;
            $scope.EduInfo = Data.table1;
            $scope.WorkInfo = Data.table2;
            $scope.RelationShip = Data.table3[0];
            $scope.HobbyInfo = Data.table4;
            $scope.Social_MediaInfo = Data.table5;
            $scope.LangInfo = Data.table6;
            $scope.GroupInfo = Data.table7;
            $scope.PagesInfo = Data.table8;
            $scope.FeaImageInfo = Data.table9;
            $scope.ProfileImageInfo = Data.table10;
        });
    }
    $rootScope.AddprofileSectionDetail=function(FeedChannelID) {
        var ActionType = "Get ProfileSection Details";
        $http.get("/workplace/GetProfileSectionTypesList?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $rootScope.ProfileSectionDetails = Data.table;
            //$rootScope.ProfileSectionDetailsFeedChannelList = Data.table[1];

        });
    }
    
    function AboutAllInfoMoreProfile(ContactID) {
        $http.get("/workplace/AboutAllInfoMoreProfile?ContactID=" + ContactID).then(function mySuccess(response) {
            $scope.FamilyMemberInfo = response.data._GetFamilyMember;
            $scope.FollowersInfo = response.data._Followers;
            $scope.CustomerFamilyMemberInfo = response.data.CustomerFamilyMember;

        });
    }
    $rootScope.GetContactLanguages = function () {
        var ContactFeedchannelID = urlParam('FeedChannelID');
        $http.get("/workplace/GetContactLanguages?ContactFeedchannelID=" + ContactFeedchannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ContactLanguage = Data.table;
        });
    }

    $rootScope.Edit_ProfileJson = function (ContactID) {
        $http.get("/workplace/Edit_ProfileJson?ContactID=" + ContactID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.UserEditProfile = Data.table;


            //var DefaultPopUpId = GetParameterValues("PopUpIdFor");
            //var FromPage = GetParameterValues("FromPage");
            //if ((DefaultPopUpId != "" && DefaultPopUpId != undefined && DefaultPopUpId != null) && FromPage == "UserProfile") {
            //    if (DefaultPopUpId == "Work") {
            //        $(".editdetail").trigger("click");
            //        $scope.AddWorkDetails()
            //        $("#addworkplace").modal("open");
            //    }
            //    else if (DefaultPopUpId == "FamilyMembers") {
            //        $(".editdetail").trigger("click");
            //        $scope.AddWorkDetails()
            //        $("#addworkplace").modal("open");
            //    }


            //    else if (DefaultPopUpId == "Education") {
            //        $(".editdetail").trigger("click");
            //        $(".ShowEducationPop").trigger("click");
            //    }
            //    else if (DefaultPopUpId == "CurrentCity") {
            //        $scope.EditCurrentCity();
            //        $("#addcurentcity").modal("open");
            //    }
            //    else if (DefaultPopUpId == "HomeTown") {
            //        $scope.EditHometownCity();
            //        $("#addhometown").modal("open");
            //    }
            //    else if (DefaultPopUpId == "ContactInfo" || DefaultPopUpId == "BasicInfo") {
            //        $(".Editname").trigger("click");
            //    }
            //    else if (DefaultPopUpId == "EditRelationship") {
            //        $(".EditRelationship").trigger("click");

            //    }



            //}

        });
    }

    var ContactID = $("#customer_applicant").val();
    $rootScope.Edit_ProfileJson(ContactID);

    $rootScope.AboutAllInfoProfileDetail = function () {
        var ContactID = $("#customer_applicant").val();
        var ssn = urlParam("Contact_ID");
        var FeedChannelID = urlParam("FeedChannelID");

        AboutAllInfoProfile(ContactID);
        $rootScope.AddprofileSectionDetail(FeedChannelID);
        //ReturnPartial("_AboutInfoPage");
        GetContactFamily();
        //AboutAllInfoMoreProfile(ContactID);

        $scope.Mode = "";
        if (ContactID == ssn) {
            $scope.Mode = "Edit";
        }
        else {
            $scope.Mode = "Display";
        }
    }

    $(document).on("click", ".forloginUser", function (e) {
        var ContactID = $("#customer_applicant").val();
        var ssn = urlParam("Contact_ID");
        var FeedChannelID = urlParam("FeedChannelID");

        AboutAllInfoProfile(ContactID);
        $rootScope.AddprofileSectionDetail(FeedChannelID);
        //ReturnPartial("_AboutInfoPage");
        GetContactFamily();
        //AboutAllInfoMoreProfile(ContactID);

        $scope.Mode = "";
        if (ContactID == ssn) {
            $scope.Mode = "Edit";
        }
        else {
            $scope.Mode = "Display";
        }


        //$.ajax({
        //    url: "/workplace/Edit_User_Profile",
        //    type: 'GET',
        //    data: { ContactID: ContactID },
        //    async: false,
        //    success: function (response) {
        //        $("#seemoreuserprofile").html("");
        //        $("#seemoreuserprofile").html(response);

        //    }
        //});
    });

    function GetContactFamily() {
        var ContactFeedChannelID = urlParam('FeedChannelID');
        $http.get("/workplace/GetContactFamily?ContactFeedChannelID=" + ContactFeedChannelID + "&relatedfeedchannelid=").then(function mySuccess(response) {

            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ContactFamily = Data.table;

        });
    }

    $(document).on("click", ".Searchuser", function (e) {
        var ContactID = $(this).attr("contactid");
        AboutAllInfoProfile(ContactID);
        AboutAllInfoMoreProfile(ContactID);
        //$("#seemoreuserprofile").modal("open");
        //$.ajax({
        //    url: "/workplace/Edit_User_Profile",
        //    type: 'GET',
        //    data: { ContactID: ContactID },
        //    async: false,
        //    success: function (response) {
        //        $("#seemoreuserprofile").html("");
        //        $("#seemoreuserprofile").html(response);
        //    }
        //});
        //e.stopImmediatePropagation();
    });

    $(document).on("click", ".OpenURL", function () {
        var url = $(this).attr("url");
        window.location.href = url+"?backpage=" + window.location.href.replace(/&/g, "!");
    })

    $(document).on("click", ".showallGRoups", function (e) {
        var ContactID = $(this).attr("contactid");
        $.ajax({
            url: "/workplace/Getallgroups",
            type: 'GET',
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                $("#allgroups").html("");
                $.each(response, function (i) {
                    $("#allgroups").append('<a href="#!" class="d-flex linkactive paddding5px12px row mb0 borderbottom1pxed">' +
                        '<img src="' + response[i].Pic + '" height="40" width="40" class="circle vam coversize mr8px bgf6 mw40px" loadimg>' +
                        '<div class="fg1d-flex alignv wrap w100_div">' +
                        '<div class="bold f17px c_black">' + response[i].FeedChannelTitle + '</div>' +
                        '<div class="f15px c_black"><span></span></div>' +
                        '</div>' +
                        '</a>');
                });
                $("#ShowallGroups").modal("open");
            }
        });
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".ShowAllFollowers", function (e) {
        var FeedChannelID = $(this).attr("feedchannelid");
        var PageID = "1";
        $("#showallfollowersonscroll").addClass("bottomloader");
        BindAllFollowers(FeedChannelID, PageID);

    });

    $("#showallfollowers").scroll(function (e) {


        if ($("#showallfollowers").hasClass("open")) {

            var windowheight = $(this).height();
            var documentheight = $(this).find("#showallfollowersonscroll").height();
            var scrolltop = $(this).scrollTop();

            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("#showallfollowersonscroll").addClass("bottomloader");

                var pageno = $(this).attr("PageNo");
                pageno = parseInt(pageno) + 1;
                var FeedChannelID = $(".ShowAllFollowers").attr("feedchannelid");
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    BindAllFollowers(FeedChannelID, pageno);
                }

            }
        }
    });


    function BindAllFollowers(FeedChannelID, PageID)
    {

        $http.get("/workplace/Getallfallowers?FeedChannelID=" + FeedChannelID + "&PageID=" + PageID).then(function mySuccess(response) {
            if (PageID == 1) {
                refreshsuggested = 0;
                var Data = JSON.parse(response.data.ActionResult.result[0]);
                $scope.showallfollowers = Data.table2

            }
            else {
                var Data = JSON.parse(response.data.ActionResult.result[0]);

                refreshsuggested = 0;
                $scope.showallfollowers = $scope.showallfollowers.concat(Data.table2);
                $("#showallfollowers").attr("PageNo", PageID);
            }
            setTimeout(function () {
                $("#showallfollowersonscroll").removeClass("bottomloader");
            }, 1000)
        })
                

        
                
        //        //$("#followers").html("");
        //        //$.each(response, function (i) {
        //        //    $("#followers").append('<a href="#!" class="d-flexlinkactive paddding5px12px row mb0 borderbottom1pxed">' +
        //        //        '<img src="' + response[i].Followers_profile_pic + '" height="40" width="40" class="circle vam coversize mr8px bgf6 mw40px" loadimg>' +
        //        //        '<div class="fg1d-flex alignv wrap w100_div">' +
        //        //        '<div class="bold f17px c_black">' + response[i].Followersname + '</div>' +
        //        //        '<div class="f15px c_black"></div>' +
        //        //        '</div>' +
        //        //        '</a>');
        //        //});
        //    }
        //});
        //$("#showallfollowers").modal("open");
        //e.stopImmediatePropagation();
    }

    $(document).on("click", ".getallpages", function (e) {
        var ContactID = $(this).attr("ContactID");
        $.ajax({
            url: "/workplace/Edit_User_ProfileGrapevine",
            type: 'GET',
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                $("#seemoreuserprofile").html("");
                $("#seemoreuserprofile").html(response);
                $("#seemoreuserprofile").modal("open");
            }
        });
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".userdetails_on_dot", function (e) {
        var contactid = $(this).attr("contactid");
        var logo = $(this).attr("logo");
        var alt_firstleter = $(this).attr("firstleter");
        var full_name = $(this).attr("full_name");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var FriendSince = $(this).attr("FriendSince");
        var ParticipantStatusID = $(this).attr("ParticipantStatusID");
        var Follwoing = $(this).attr("isFollowing");
        var IsFriend = $(this).attr("IsFriend");
        var IsBlocked = $(this).attr("IsBlocked");
        var usercontact = $("#Applicant_IDoffreinds").val();
        var username = $("#Applicant_IDoffreinds").attr("full_name");
        $("#Applicant_IDoffreinds").val(usercontact + "," + contactid);
        $("#Applicant_IDoffreinds").attr("full_name", username + "," + full_name);
        if (parseInt(Follwoing) > 0) {
            $(".user_friend_action[type='Follow']").addClass("hide");
            $(".user_friend_action[type='Unfollow']").removeClass("hide");
        }
        else {
            $(".user_friend_action[type='Follow']").removeClass("hide");
            $(".user_friend_action[type='Unfollow']").addClass("hide");
        }
        if (parseInt(IsFriend) > 0) {
            $(".user_friend_action[type='Unfriend']").removeClass("hide");
            $(".user_friend_action[type='Friend']").addClass("hide");
        }
        else {
            $(".user_friend_action[type='Unfriend']").addClass("hide");
            $(".user_friend_action[type='Friend']").removeClass("hide");

        }
        if (parseInt(IsBlocked) > 0) {
            $(".user_friend_action[type='Block']").addClass("hide");
            $(".user_friend_action[type='Unblock']").removeClass("hide");
        }
        else {
            $(".user_friend_action[type='Block']").removeClass("hide");
            $(".user_friend_action[type='Unblock']").addClass("hide");
        }
        if (parseInt(ParticipantStatusID) == 9) {
            $(".user_friend_action[type='Snooze']").addClass("hide");
            $(".user_friend_action[type='WakeUp']").removeClass("hide");
        }
        else {
            $(".user_friend_action[type='Snooze']").removeClass("hide");
            $(".user_friend_action[type='WakeUp']").addClass("hide");
        }
        $(".user_friend_since").html(FriendSince);
        $(".user_friend_name").html(full_name);
        $(".user_friend_namefr").html(full_name + "'s");
        $(".user_friend_action").attr("contactid", contactid);
        $(".user_friend_action").attr("FeedChannelID", FeedChannelID);
        $(".user_friend_action").attr("FeedChannelLogo", logo);
        $(".user_friend_action").attr("FeedChannelGroupID", contactid);
        $(".user_friend_action").attr("FeedChannelTitle", full_name);
        $(".user_friend_img").attr("src", logo);
        $(".user_friend_img").attr("alt_firstleter", alt_firstleter);
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".finduser_friends", function (e) {
        var usercontact = $("#Applicant_IDoffreinds").val();
        var ContactIDToBeUsed = usercontact.split(",");
        ContactIDToBeUsed = ContactIDToBeUsed[ContactIDToBeUsed.length - 1];
        var username = $("#Applicant_IDoffreinds").attr("full_name");
        var ContactNameToBeUsed = username.split(",");
        ContactNameToBeUsed = ContactNameToBeUsed[ContactNameToBeUsed.length - 1];
        $(".user_friendname").html(ContactNameToBeUsed);
        $(".user_friendname").attr("ContactID",ContactIDToBeUsed);
        GetAllFriendsList(ContactIDToBeUsed, "0", "0", "0", "1", "50", "", "0");
    });

$(document).on("click", ".getbackuserfriends", function (e) {
var usercontact = $("#Applicant_IDoffreinds").val();
var username = $("#Applicant_IDoffreinds").attr("full_name");
var ContactIDToBeUsed = usercontact.split(",");
var ContactID = [];
var ContactName = [];
if (ContactIDToBeUsed.length > 1) {
$.each(ContactIDToBeUsed, function (i) {
if (i < ContactIDToBeUsed.length - 1) {
ContactID.push(ContactIDToBeUsed[i]);
}
}) 
$("#Applicant_IDoffreinds").val(ContactID.join(","));
ContactID = ContactID[ContactID.length - 1];
var ContactNameToBeUsed = username.split(",");
$.each(ContactNameToBeUsed, function (i) {
if (i < ContactNameToBeUsed.length - 1) {
ContactName.push(ContactNameToBeUsed[i]);
}
})
$("#Applicant_IDoffreinds").attr("full_name", ContactName.join(","));
ContactName = ContactName[ContactName.length - 1];
$(".user_friendname").html(ContactName);
GetAllFriendsList(ContactID, "0", "0", "0", "1", "50", "", "0");
} else {
$("#see_all_userfriends").modal("close");
}
});
    $(document).on("click", ".user_friend_action", function (e) {
        var FeedChannelGroupID = $(this).attr("contactid");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var type = $(this).attr("type");
        var LoggedInFeedChannelID = $("#user_FeedChannelID").val();
        var FriendName = $(".user_friend_name").html();
        if (type == "Message") {
            var FeedChannelLogo = $(".user_friend_img").attr("src");
            var FeedChannelTitle = $(".userdetails_on_dot[contactid='" + FeedChannelGroupID + "']").attr("full_name");
            $http.get("/workplace/GetUserInfo?ContactID=" + FeedChannelGroupID).then(function mySuccess(response) {
                $scope.GetUserDetails = response.data;
            });
            crm_get_feed_getcommongroups(LoggedInFeedChannelID, FeedChannelID);
            GetChatBackground(LoggedInFeedChannelID);
            GetAllFeedLabels("1", FeedChannelID, "1", LoggedInFeedChannelID);
            $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
            $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
            $(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
            $(".MessageBoxUserProfileName").html(FeedChannelTitle);
            $("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
            $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
            $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
            $("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
            $("#SingleHeader").removeClass("d-none");
            $("#SingleHeader").removeClass("hide");
            $("#GroupHeader").addClass("d-none");
            $("#GroupHeader").addClass("hide");
            $("#BroadcastHeader").addClass("d-none");
            $("#BroadcastHeader").addClass("hide");
            $("#PageHeader").addClass("d-none");
            $("#PageHeader").addClass("hide");
            $(".SendContactToUser").removeClass("d-none");
            $(".SendContactToUser").removeClass("hide");
            GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
        }
        else if (type == "Block") {
            $(".FriendNameToBeBlocked").html("Block " + FeedChannelTitle);
            $(".BlockFriend").attr("FeedChannelGroupID", FeedChannelGroupID);
        }
        else if (type == "Unblock") {
            BlockMember(FeedChannelGroupID, "0", "Active");
            M.toast({ html: FriendName + ' Unblocked' }, 1000);
            var Contact_ID = urlParam("Contact_ID");
            if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
                Contact_ID = $("#customer_applicant").val();
            }
            GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        }
        else if (type == "Unfriend") {
            $(".FriendNameToBeBlocked").html("Unfriend " + FriendName);
            $(".friendnametobeunfriend").html(FriendName);
            $(".UnFriend").attr("FeedChannelGroupID", FeedChannelGroupID);
            $(".UnFriend").attr("FeedChannelID", FeedChannelID);
        }
        else if (type == "Unfollow") {
            Follow_Friend(FeedChannelID, "0");
            M.toast({ html: FriendName + ' Unfollowed' }, 1000);
            var Contact_ID = urlParam("Contact_ID");
            if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
                Contact_ID = $("#customer_applicant").val();
            }
            GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        }
        else if (type == "Follow") {
            Follow_Friend(FeedChannelID, "1");
            M.toast({ html: FriendName + ' Followed' }, 1000);
            var Contact_ID = urlParam("Contact_ID");
            if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
                Contact_ID = $("#customer_applicant").val();
            }
            GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        }
        else if (type == "Snooze") {
            SnoozeFriend(LoggedInFeedChannelID, FeedChannelID);
            var Contact_ID = urlParam("Contact_ID");
            if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
                Contact_ID = $("#customer_applicant").val();
            }
            GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        }
        else if (type == "WakeUp") {
            SnoozeFriend(LoggedInFeedChannelID, FeedChannelID, $(".FeedByFeedChannelTitle").html().trim());
            var Contact_ID = urlParam("Contact_ID");
            if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
                Contact_ID = $("#customer_applicant").val();
            }
            GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".Unfrienduser", function () {
        var FeedChannelID = $(this).attr("feedchannelid");
        var feedchannelgroupid = $(this).attr("feedchannelgroupid");
        UnfriendMember(feedchannelgroupid, FeedChannelID);
        $(this).remove();
        $("#userproption").modal("close");
    });
    function UnfriendMember(ContactID, FeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_unfriend",
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                GetUser_Profile_Detail(ContactID, FeedChannelID);
            }
        });
    }
    $(document).on("click", ".UnFriend", function (e) {
        var FeedChannelGroupID = $(this).attr("FeedChannelGroupID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FriendName = $(".userdetails_on_dot[contactid='" + FeedChannelGroupID + "']").attr("full_name");
        RemoveMember(FeedChannelGroupID, FeedChannelID, "0");
        M.toast({ html: FriendName + ' Unfriended' }, 1000);
        var Contact_ID = urlParam("Contact_ID");
        if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
            Contact_ID = $("#customer_applicant").val();
        }
        GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        e.stopImmediatePropagation();
    });
    function RemoveMember(ContactID, FeedChannelID, FeedTypeID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Remove_friend",
            data: { FeedChannelID: FeedChannelID, ContactID: ContactID, FeedTypeID: FeedTypeID },
            async: false,
            success: function (response) {
                $rootScope.SearchFriendsPartial("", "0", FeedChannelID, "1", "50");
            }
        });
    }

    function SnoozeFriend(FeedChannelID, FriendFeedChannelID, FeedChannelTitle) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Snooze_friend",
            data: { FeedChannelID: FeedChannelID, FriendFeedChannelID: FriendFeedChannelID },
            async: false,
            success: function (response) {
                M.toast({ html: "You snoozed " + FeedChannelTitle + " for 30 days." }, 1000);
            }
        });
    }

    function Follow_Friend(FriendFeedChannelID, FollowFlag) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Follow_Friend",
            data: { FriendFeedChannelID: FriendFeedChannelID, FollowFlag: FollowFlag },
            async: false,
            success: function (response) {
            }
        })
    }
    $(document).on("click", ".GetPartial", function () {
        var PageName = $(this).attr("PageName");
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                if (PageName == "_SearchFriends") {
                    setTimeout(function () {
                        $("#searchAllgroupsfriends").find(".gotoprofile").removeClass("gotoprofile");
                        
                    }, 1000);
                    
                }
                
                $("#ads-type_img").modal();
            }
        });
    });
    $(document).on("click", ".GetFriendsNotifications", function (e) {
        $("#TabType").attr("TabType", "Friends");
        GetAllPendingInvitations("1", "5");
        GetAllPendingInvitations("1", "ALL");
        GetAllSuggested("", "1");
        GetAllAcceptedInvitations();
        e.stopImmediatePropagation();
    });
    function GetAllPendingInvitations(FeedChannelParticiapantTypeID, PageNo) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllPendingInvitations",
            data: { FeedChannelParticiapantTypeID: FeedChannelParticiapantTypeID, PageNo: PageNo },
            success: function (response) {
                if (PageNo != "ALL") {
                    $("#PendingRequests").html(response);
                }
                else {
                    $("#AllPendingRequests").html(response);
                }
            }
        });
    }
    $(document).on("click", ".ActionOnInvitation", function (e) {
        var Action = $(this).attr("Action");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var contactid = $(this).attr("contactid");
        var Button = $(this);
        var LoginID = $("#customer_applicant").val();
        var NotificationID = $(this).attr("NotificationID");
        if (NotificationID != undefined) {
            UpdateNotification(NotificationID, "2");
        }
        $.ajax({
            type: "GET",
            url: "/workplace/Crm_Feed_AcceptInvitation",
            data: { LoginID: LoginID, ActionName: Action, FeedChannelID: FeedChannelID, ContactID: contactid },
            async: false,
            success: function (response) {
                if ($("#see_all_userfriends_allfriendssuggestions").hasClass("active") == true) {
                    GetAllFriendsList(urlParam("Contact_ID"), "0", "0", "1", "1", "20", "", "0");
                }
                else {
                    $(".friendnotification[contactid='" + contactid + "'][FeedChannelID='" + FeedChannelID + "']").removeClass("hide-im");
                    if (Action == "Delete") {
                        $(".friendnotification[contactid='" + contactid + "'][FeedChannelID='" + FeedChannelID + "']").html("Request Removed");
                        $(Button).parent().addClass("hide");
                    }
                    else {
                        $(Button).parent().addClass("hide");
                        $(".friendnotification[contactid='" + contactid + "'][FeedChannelID='" + FeedChannelID + "']").html("You are now Friends");
                    }
                }
            }
        });
        e.stopImmediatePropagation();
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
    function GetAllAcceptedInvitations() {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAcceptedFriendsPartial",
            data: {},
            success: function (response) {
                $("#AcceptedFriends").html(response);
            }
        });
    }

    $(document).on("click", ".BlockFriend", function (e) {
        var FeedChannelGroupID = $(this).attr("FeedChannelGroupID");
        var FriendName = $(".userdetails_on_dot[contactid='" + FeedChannelGroupID + "']").attr("full_name");
        BlockMember(FeedChannelGroupID, "0", "Blocked");
        M.toast({ html: FriendName + ' Blocked' }, 1000);
        var Contact_ID = urlParam("Contact_ID");
        if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
            Contact_ID = $("#customer_applicant").val();
        }
        GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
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
    $(document).on("click", ".AddFriends", function (e) {
        var ContactID = $(this).attr("ParticipantID");
        var FeedChannelID = $(this).attr("ChannelID");
        var Button = $(this);
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/InsertInvitations",
            data: { ToApplicantID: ContactID, FeedChannelID: "0", UserFeedChannelID: "0" },
            async: false,
            success: function (response) {
                if ($(Button).attr("page") == "Index") {
                    $(Button).parent().addClass("hide");
                    $(Button).parent().next().removeClass("hide");
                }
                else if ($(Button).attr("page") == "Profile") {
                    $(Button).html("<i class='material-icons circular-fonticon xs'>how_to_reg</i>"
                        + "<div class='circular_title'>Cancel</div>");
                    $(Button).removeClass("AddFriends");
                    $(Button).addClass("CancelFriends");
                }
                else if ($(Button).attr("Page") == "ProfileFriend" || $(Button).attr("Page") == undefined) {
                    $(Button).addClass("silver");
                    $(Button).addClass("CancelFriends");
                    $(Button).removeClass("blue");
                    $(Button).removeClass("AddFriends");
                    $(Button).html("Cancel");
                }
                else if ($(Button).attr("page") == "FrindProfile") {
                    $(Button).html("<i class='material-icons circular-fonticon xs'>how_to_reg</i>");
                    $(Button).removeClass("AddFriends");
                    $(Button).addClass("CancelFriends");
                }
                else if ($(Button).attr("page") == "FriendProfilePartial") {
                    GetUser_Profile_Detail(ContactID, FeedChannelID);
                }
            }
        });
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".CancelFriends", function (e) {
        $(this).attr("page", "Profile");
        var ContactID = $(this).attr("ParticipantID");
        var FeedChannelID = $(this).attr("ChannelID");
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        var Button = $(this);
        if ($(this).attr("page") == "Index" || $(this).attr("page") == "Profile" || $(Button).attr("Page") == "ProfileFriend") {
            FeedChannelID = "0";
            UserFeedChannelID = "0";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Cancel_invite",
            data: { ContactID: ContactID, FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID },
            async: false,
            success: function (response) {
                if ($(Button).attr("page") == "Index") {
                    $(Button).parent().addClass("hide");
                    $(Button).parent().prev().removeClass("hide");
                }
                else if ($(Button).attr("page") == "Profile") {
                    $(Button).html("<i class='fa fa-user-plus circular-fonticon xs'></i>"
                        + "<div class='circular_title'>Add Friend</div>");
                    $(Button).removeClass("CancelFriends");
                    $(Button).addClass("AddFriends");
                }
                else if ($(Button).attr("Page") == "ProfileFriend") {
                    $(Button).removeClass("silver");
                    $(Button).removeClass("CancelFriends");
                    $(Button).addClass("blue");
                    $(Button).addClass("AddFriends");
                    $(Button).html("Add Friend");
                }
            }
        });
        e.stopImmediatePropagation();
    });

    function GetUser_Profile_Detail(ContactID, FeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetUser_Profile_Detail",
            data: { Contact_ID: ContactID, FeedChannelID: FeedChannelID },
            success: function (response) {
                var result = $compile(response)($scope);
                $("#ProfileSection").html(result);
                User_Profile_Friends(ContactID);
                setTimeout(function () {
                    columnergrid()
                }, 1000)
            }
        })
    }

    var SelectedCohosts = [];
    var RecipientsMembers = [];
    $rootScope.SearchFriendsPartial = function(SearchString, Requested, FeedChannelParticipantTypeID, PageID, PageSize, SortOption) {
        if (PageID == undefined || PageID == "" || PageID == null) {
            PageID = "1";
        }
        if (PageSize == undefined || PageSize == "" || PageSize == null) {
            PageSize = "20";
        }
        if (SortOption == undefined || SortOption == "" || SortOption == null) {
            SortOption = "0";
        }
        if (Requested == "1") {
            $http.get("/workplace/SearchRequestsFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested +
                "&FeedChannelID=0&PageID=" + PageID + "&PageSize=" + PageSize + "&SortOption=" + SortOption).then(function mySuccess(response) {
                    refreshsuggested = 0;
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
            $http.get("/workplace/SearchAllFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=0&PageID=" + PageID +
                "&PageSize=" + PageSize + "&SortOption=" + SortOption).then(function mySuccess(response) {
                    refreshsuggested = 0;
                    if (FeedChannelParticipantTypeID == "15") {
                        $scope.AllLikedPages = response.data;
                    }
                    else {
                        if (PageID == "1") {
                            $scope.usersallfriends = response.data;
                            setTimeout(function () {
                                $.each(SelectedCohosts, function (i) {
                                    $(".Forwardtofriends[FeedChannelID='" + SelectedCohosts[i].FeedChannelID + "']").addClass("select_img_link");
                                });
                                $("#broadcastselected").html("");
                                $("#TaggedRecipientsMembers").html("");
                                $.each(RecipientsMembers, function (i) {
                                    $(".RecipientsMembers[ContactID='" + RecipientsMembers[i].contactid + "']").prop("checked", true);
                                    $(".BroadCastFriends[ContactID='" + RecipientsMembers[i].contactid + "']").addClass("select_img_link");
                                    $("#TaggedRecipientsMembers").append(" <a href='#!' class='c_black center-align mlr8px-im'>" +
                                        "<img src='" + RecipientsMembers[i].Profile_Pic + "' alt_firstleter='" + RecipientsMembers[i].Full_Name.substring(0, 1) + "' height='35' width='35' class='vamcircle'>" +
                                        "<div class=''>" + RecipientsMembers[i].Full_Name + "</div>" +
                                        "</a>");
                                    $("#broadcastselected").append("<a href='#!' class='c_black center-align mlr8px-im padding5pxtb' removeself>" +
                                        " <span class='img_cross d-inline DeselectList' FeedChannelID='" + RecipientsMembers[i].FeedChannelID + "'>" +
                                        "<img src='" + RecipientsMembers[i].Profile_Pic + "' alt_firstleter='" + RecipientsMembers[i].Full_Name.substring(0, 1) + "' height='50' width='50' class='vamcircle coversize'>" +
                                        " </span>" +
                                        "<div class='text_ellipse2lines'>" + RecipientsMembers[i].Full_Name + "</div>" +
                                        "</a>");
                                });
                            }, 1000);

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
    $(document).on("click", ".gotoEdituserIframe", function () {
        OpenEditProfile();
    });
    function OpenEditProfile() {
        var ContactID = urlParam("Contact_ID");
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/Edit_User_Profile?ContactID=" + ContactID + "&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backbutton");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }

    $(document).on("click", ".ShowEditProfilePopUp", function () {
        var PopUpIdFor = $(this).attr("PopUpIdFor");
        var FromPage = "UserProfile";
        OpenEditProfilePopUp(PopUpIdFor, FromPage);

        
        
    });

    function OpenEditProfilePopUp(PopUpIdFor, FromPage) {
        var ContactID = urlParam("Contact_ID");
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/Edit_User_Profile?ContactID=" + ContactID + "&backpage=" + window.location.href + "&FromPage=" + FromPage+"&PopUpIdFor=" + PopUpIdFor);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backbutton");
            //$("#" + PopupId).modal("open");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    var files_duration = [];
    var vid = document.createElement('video');
    $(document).on("change", "#SendToPost", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var ProfileMode = $(this).attr("ProfileMode");
        if (window.FormData !== undefined) {
            //fileUpload = $("#SendToPost").get(0);
            fileUpload = $(this).get(0);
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
                    //$.each(response, function (i) {
                    //    var url = response[i].FileUrl;
                    //    var ImageFileLength = response[i].ImageFileLength;
                    //    var FeedObjectTypeID = response[i].FeedObjectTypeID;
                    //    UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, "0.0");
                    //})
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
                        UpdateTempFile($("#user_FeedChannelID").val(), url, ImageFileLength, FeedObjectTypeID, duration, videoWidth, videoHeight);
                    })
                    var ContactID = $("#customer_applicant").val();
                    var inputlength = $(".SearchID").length;
                    var SearchID = $(".SearchID")[inputlength - 1];
                    SearchID = $(SearchID).val();
                    crm_feed_remove_searchResults(SearchID);
                    window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&Page=Index&ProfileMode=" + ProfileMode+"&ContactID=" + ContactID + "&backpage=" + window.location.href.replace(/&/g, "!");
                }
            });
        }
    });
    function formatBytes(bytes, decimals) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
    function DeleteTempFiles(FeedChannelID, FeedObjectFilePath) {
        $.ajax({
            type: "GET",
            url: "/workplace/DeleteFileFromFtp",
            data: { FeedChannelID: FeedChannelID, FeedObjectFilePath: FeedObjectFilePath },
            async: false,
            success: function (response) {
            }
        });
    }
    function UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, Time_Duration, Width, Height) {
        $.ajax({
            type: "GET",
            url: "/workplace/UpdateTempFile",
            data: {
                url: url, FeedChannelID: FeedChannelID, ImageFileLength: ImageFileLength, FeedObjectTypeID: FeedObjectTypeID,
                Time_Duration: Time_Duration, Width: Width, Height: Height
            },
            async: false,
            function(response) {
            }
        })
    }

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
    $(document).on("click", "#ProfileFeedFilter", function (e) {
        var PostSelectedOption = $(".PostSelectedOption").attr("PostsBy");
        var ContactID = "";
        var ExcludeContactID = "0";
        if (PostSelectedOption == "You") {
            ContactID = $("#customer_applicant").val();
        }
        else if (PostSelectedOption == "Other") {
            ContactID = $("#customer_applicant").val();
            ExcludeContactID = "1";
        } else {
            ContactID = "";
            ExcludeContactID = "0";
        }
        var FeedChannelID = urlParam("FeedChannelID");
        var TaggedOnly = "0";
        if ($(".TaggedPost").prop("checked") == true) {
            TaggedOnly = "1";
        }

        var Visible = "1";
        if ($(".HiddenPost").prop("checked") == true) {
            Visible = "0";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { FeedChannelID: FeedChannelID, ContactID: ContactID, FeedBy: "", PageNo: "1", SearchID: "0", FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: ExcludeContactID, DateUpto: "0", TaggedOnly: TaggedOnly, Visible: Visible },
            async: false,
            success: function (response) {
                $("#allfeeds").html(response);
                $("#AllManagePosts").html(response);
                $("#filterpostupload").modal("close");
            }
        });

        e.stopImmediatePropagation();
    });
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
        if (index + 1 < 10) {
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
        if (index + 1 < 10) {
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
        if (ActivityTypeID == "1") {
            Place = "";
            Latitude = "";
            Longitude = "";
            GuestCanInvite = "0";
            CohostsFeedChannelID = LoginFeedChannelID;
            Attendees = "0";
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
        if (ActivityTypeID == "4" && EventPassword.trim() == "") {
            M.toast({ html: "Please enter password for private event." }, 1000);
            return false;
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

    $(document).on("click", ".BlockFriends", function (e) {
        var FeedChannelGroupID = $(this).attr("FeedChannelGroupID");
        var FeedChannelID = $(this).attr("feedchannelid");
        var FriendName = $(this).attr("feedchanneltitle");
        var Status_Type = "Blocked";
        BlockFriends(FeedChannelGroupID, FeedChannelID, "0");
        M.toast({ html: FriendName + ' Unfriended' }, 1000);
        //  GetAllFriendsList();
        e.stopImmediatePropagation();
    });
    function BlockFriends(ContactID, FeedChannelID, Status_Type) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Block_friend",
            data: { FeedChannelID: FeedChannelID, ContactID: ContactID, Status_Type: Status_Type },
            async: false,
            success: function (response) {
            }
        });
    }

    $(document).on("click", ".CopyLinks", function () {
        var copyText = document.getElementById("myInput");
        copyText.select();
        copyText.setSelectionRange(0, 99999); /*For mobile devices*/

        /* Copy the text inside the text field */
        document.execCommand("copy");

        /* Alert the copied text */
        alert("Copied the text: " + copyText.value);
    });
    $(document).on("click", ".FreindProfileSettings", function (e) {
        var ContactID = $(this).attr("FeedChannelGroupID");
        GetUserProfileSetting(ContactID);

    });
    function GetUserProfileSetting(ContactID) {
        if (ContactID != undefined) {
            $.ajax({
                type: "GET",
                url: "/home/GetUser_Information",
                data: { ContactID: ContactID },
                async: false,
                success: function (response) {
                    $(".UserfriendPortions").html("");
                    $(".UserfriendPortions").append(response);

                }
            });
        }
    }

    $(document).on("click", ".FreindProfileSettings", function (e) {
        var ContactID = $(this).attr("FeedChannelGroupID");
        Fallow_UnFallow_Friends(ContactID);

    });
    $(document).on("click", ".FallowUnfallow", function (e) {
        var feedchannelid = $(this).attr("feedchannelid");
        var followflag = $(this).attr("followflag");
        var ContactID = $(this).attr("FeedChannelGroupID");
        var WebsiteID = 9;
        Fallow_UnFallow_Friends(WebsiteID, feedchannelid, followflag, ContactID);

    });
    $(document).on("click", ".AddMemberToList", function () {
        var ContactID = "";
        var CustomListMember = $("#CustomListFrindID").attr("feedchannelgroupid");
        var CustomListName = $(this).attr("customlistname");
        var customlistid = $(this).attr("customlistid");
        var CustomListImagepath = "";

        if (ContactID == null || ContactID == "" || ContactID == undefined) {

            return false;
        }
        if (CustomListMember == null || CustomListMember == "" || CustomListMember == undefined) {

            alert("Please Member")
            return false;
        }
        if (CustomListName == null || CustomListName == "" || CustomListName == undefined) {

            alert("Pleas Custom List Name ");
            return false;

        }

        else {

            $.ajax({
                type: "GET",
                url: "/Home/SaveCustomListMembers",
                data: { FeedContactID: ContactID, CustomListName: CustomListName, CustomListImagepath: CustomListImagepath, FriendID: CustomListMember },
                async: false,
                success: function (response) {

                }
            })

        }

    });

    function Fallow_UnFallow_Friends(WebsiteID, feedchannelid, followflag, ContactID) {
        $.ajax({
            type: "GET",
            url: "/home/crm_feed_Follow_Friend",
            data: { WebsiteID: WebsiteID, FriendFeedChannelID: feedchannelid, FollowFlag: followflag },
            async: false,
            success: function (response) {
                GetUserProfileSetting(ContactID);

            }
        });
    }

    $(document).on("click", ".CreateCustomList", function () {
        var ContactID = $(this).attr("FeedChannelGroupID");
        $.ajax({
            type: "GET",
            url: "/home/CreateCustomList",
            data: { ContactID: ContactID, CreateNewCustomListName: 'Acquaintances', CustomListID: '0' },
            async: false,
            success: function (response) {

            }
        })
        $.ajax({
            type: "GET",
            url: "/home/CreateCustomList",
            data: { ContactID: ContactID, CreateNewCustomListName: 'Close friends', CustomListID: '0' },
            async: false,
            success: function (response) {

            }
        })
        $.ajax({
            type: "GET",
            url: "/home/CreateCustomList",
            data: { ContactID: ContactID, CreateNewCustomListName: 'Family Members', CustomListID: '0' },
            async: false,
            success: function (response) {
                GetCustomList();
            }
        })
        GetCustomList();

    });

    function GetCustomList() {

        $.ajax({
            type: "GET",
            url: "/home/GetCustomList",
            data: {},
            async: false,
            success: function (response) {
                $(".GetCustomList").html(" ");
                $.each(response, function (i) {
                    $(".GetCustomList").append('<div class="col s12 padding5pxtb center-align">' +
                        '<div class="lo_loop">' +
                        '<div class="d-flex alignv bottomborder_ccc">' +
                        '<div class="crbox fg1 left-align padddingno activeno cr_iconleft cr_circleicon">' +
                        '<input type="checkbox" class="CreatePublic AddMemberToList" types="CustomList" customlistname="' + response[i].CustomListName + '" customlistid="' + response[i].CustomListID + '" style="width:10%">' +
                        '<div class="cr_content paddingl35px " customlistname="' + response[i].CustomListName + '" customlistid="' + response[i].CustomListID + '">' +
                        '<div class="fg1 d-flex alignv">' +
                        '<img id="ProfilePic" src="https://img.favpng.com/1/23/20/computer-icons-icon-design-download-users-group-png-favpng-5mLyX8nd2maqY1EJhwQMSUJH3.jpg" height="30" width="30">' +
                        '<div class="f14px c_black bold ml10px">' + response[i].CustomListName + '</div>' +
                        '</div>' +
                        '</div>' +
                        ' </div>' +
                        '</div>' +
                        '</div>' +
                        '<div class="clearfix"></div>' + '</div>');
                });

            }
        });
    }

    $(document).on("click", ".SeeFirstFriend", function (e) {
        var FeedChannelID = $(this).attr("feedchannelid");
        var ContactID = $(this).attr("FeedChannelGroupID");
        var isSeeFirst = $(this).attr("isSeeFirst");
        if (isSeeFirst == 0) {
            $(this).attr("isSeeFirst", "1");
            $(this).find("span").html("See First");
        }
        else {
            $(this).attr("isSeeFirst", "0");
            $(this).find("span").html("Already See First");
        }

        $.ajax({
            type: "GET",
            url: "/home/crm_update_feed_SeeFirst",
            data: { FeedChannelID: FeedChannelID, SeeFirst: isSeeFirst },
            async: false,
            success: function (response) {
                GetUserProfileSetting(ContactID);

            }
        })

    });
    
    $(document).on("change", ".AccountManage", function () {
        var value = $(this).val();
        if (value == "Pages") {
            $(".PagesDiv").removeClass("hide");
            $(".GroupsDiv").addClass("hide");
            $(".WorkTeamsDiv").addClass("hide");
            crm_get_feed_groups("15", "Your Pages", "0", "1", "1", "20", "");
        }
        else if (value == "Groups") {
            $(".GroupsDiv").removeClass("hide");
            $(".PagesDiv").addClass("hide");
            $(".WorkTeamsDiv").addClass("hide");
            crm_get_feed_groups("7", "Your Groups", "0", "0", "1", "20", "", "");
        }
        else if (value == "WorkTeams") {
            $(".WorkTeamsDiv").removeClass("hide");
            $(".GroupsDiv").addClass("hide");
            $(".PagesDiv").addClass("hide");
            crm_get_feed_groups("9", "Your Work Teams", "0", "0", "1", "20", "", "");
        }
    });
    $(document).on("click", ".YourPages", function () {
        crm_get_feed_groups("15", "Your Pages", "0", "1", "1", "20", "");
        $(".SendPageInvitation").attr("ParticipantTypeID", "15");
        $(".SendPageInvitation").show();
        $(".SendPageInvitation").addClass("d-block");      

    });
    $("#acccountStatus").scroll(function (e) {
        var windowheight = $("#acccountStatus").height();
        var value = $(".AccountManage:checked").attr("value");
        var documentheight = "";
        if (value == "Pages") {
            documentheight = $(".PagesDiv").height();
        }
        else if (value == "Groups") {
            documentheight = $(".GroupsDiv").height();
        }
        else if (value == "WorkTeams") {
            documentheight = $(".WorkTeamsDiv").height();
        }
        var scrolltop = $("#acccountStatus").scrollTop();

        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $(".PagesDiv").find(".PageNo").last().attr("PageNo");//Pages
            if (value == "Groups") {
                PageNo = $(".GroupsDiv").find(".PageNo").last().attr("PageNo");
            }
            else if (value == "WorkTeams") {
                PageNo = $(".WorkTeamsDiv").find(".PageNo").last().attr("PageNo");
            }
            PageNo = parseInt(PageNo) + 1;

            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                if (value == "Pages") {
                    crm_get_feed_groups("15", "Your Pages", "0", "1", PageNo, "20", "");
                }
                else if (value == "Groups") {
                    crm_get_feed_groups("7", "Your Groups", "0", "0", PageNo, "20", "", "");
                }
                else if (value == "WorkTeams") {
                    crm_get_feed_groups("9", "Your Work Teams", "0", "0", PageNo, "20", "", "");
                }
            }
        }
        else {
        }
    });

    function crm_get_feed_groups(FeedChannelParticipantTypeID, grouptab, CommunityGroupTypeID, AdminRoleOnly, PageID, PageSize, SearchString, Sortby) {
        if (PageID == "undefined" || PageID == undefined || PageID == "null" || PageID == null || PageID == "") {
            PageID = "1";
        }
        if (PageSize == "undefined" || PageSize == undefined || PageSize == "null" || PageSize == null || PageSize == "") {
            PageSize = "10";
        }
        if (SearchString == "undefined" || SearchString == undefined || SearchString == "null" || SearchString == null) {
            SearchString = "";
        }
        if (Sortby == "undefined" || Sortby == undefined || Sortby == "null" || Sortby == null) {
            Sortby = "Most Visited";
        }
        $http.get("/workplace/crm_get_feed_groups?FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&CommunityGroupTypeID=" + CommunityGroupTypeID + "&grouptab=" + grouptab + "&AdminRoleOnly=" + AdminRoleOnly + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&Sortby=" + Sortby).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (grouptab == "Your Groups") {
                if (PageID == "1") {
                    $scope.crm_get_feed_groups = response.data;
                    $scope.crm_get_feed_groups._Feed_Channel_List_Created = response.data._Feed_Channel_List_Created;
                    setTimeout(function () {
                        $('.dropdown-trigger').dropdown();
                    }, 2000)
                } else {
                    slidercount = 0;
                    $scope.crm_get_feed_groups.PageNo = response.data.PageNo;
                    $scope.crm_get_feed_groups._Feed_Channel_List_Created = $scope.crm_get_feed_groups._Feed_Channel_List_Created.concat(response.data._Feed_Channel_List_Created);
                    $('.dropdown-trigger').dropdown();
                }
            }
            else if (grouptab == "Your Pages") {
                if (PageID == "1") {
                    $scope.crm_get_feed_Pages = response.data;
                    $scope.crm_get_feed_Pages._Feed_Channel_List_Created = response.data._Feed_Channel_List_Created;
                    setTimeout(function () {
                        $('.dropdown-trigger').dropdown();
                    }, 2000)
                } else {
                    slidercount = 0;
                    $scope.crm_get_feed_Pages.PageNo = response.data.PageNo;
                    $scope.crm_get_feed_Pages._Feed_Channel_List_Created = $scope.crm_get_feed_Pages._Feed_Channel_List_Created.concat(response.data._Feed_Channel_List_Created);
                    $('.dropdown-trigger').dropdown();
                }
            }
            else if (grouptab == "Your Work Teams") {
                if (PageID == "1") {
                    $scope.crm_get_feed_WorkTeams = response.data;
                    $scope.crm_get_feed_WorkTeams._Feed_Channel_List_Created = response.data._Feed_Channel_List_Created;
                    setTimeout(function () {
                        $('.dropdown-trigger').dropdown();
                    }, 2000)
                } else {
                    slidercount = 0;
                    $scope.crm_get_feed_WorkTeams.PageNo = response.data.PageNo;
                    $scope.crm_get_feed_WorkTeams._Feed_Channel_List_Created = $scope.crm_get_feed_WorkTeams._Feed_Channel_List_Created.concat(response.data._Feed_Channel_List_Created);
                    $('.dropdown-trigger').dropdown();
                }
            }
            $(".pageloader").removeClass("showloader");
            if (PageID == "1") {
                CountLoad = 0;
            }
        });
    }
    
    $(document).on("click", ".ProfileTabs", function () {
        var offtop = $(".profiletabsTriggerbox")[0].getBoundingClientRect().top + $(".profiletabsTriggerbox").outerHeight();
        $(".profiletabsbox").css("min-height", $(window).height() - offtop + "px");
        $(".VideosTab").addClass("hide");
        $(".HomeTab").addClass("hide");
        $(".AboutTab").addClass("hide");
        $(".PhotosTab").addClass("hide");
        $(".ListingsTab").addClass("hide");
        $(".feedscroll_event").removeClass("active");
        var value = $(this).val();
        
        if (value == "Home") {
            $(".feedscroll_event").addClass("active");
            $(".HomeTab").removeClass("hide");
        }
        else if (value == "About") {
            $(".AboutTab").removeClass("hide");
            $("#allfeeds").removeAttr("style");
        }
        else if (value == "FeaturePhotos") {
            $(".PhotosTab").removeClass("hide");
            $("#allfeeds").removeAttr("style");
        }
        else if (value == "Photos") {
            $(".PhotosTab").removeClass("hide");
            $("#allfeeds").removeAttr("style");
            //$("#useruploadphoto_userprofile").modal("open");
        }
        else if (value == "videos") {
            $(".VideosTab").removeClass("hide");
            $("#allfeeds").removeAttr("style");
            var FeedChannelID = urlParam("FeedChannelID");
            GetVedios_crm_get_Feed_media("6", FeedChannelID, "1", "1", "0");
        }
        else if (value == "Life Events") {
            $("#allfeeds").removeAttr("style");
            $("#lifeevents_userprofile").modal("open");
        }
        else if (value == "Saved Items") {
            $("#allfeeds").removeAttr("style");
            $("#index_saved_item").modal("open");   
        }
        else if (value == "Files") {
            $("#allfeeds").removeAttr("style");
            $("#upload_file_tab").modal("open");
           //GetAllDocumentsOfGroup();
        }
        else if (value == "Activities") {
            $("#allfeeds").removeAttr("style");
            $("#event_create_tab").modal("open");
            GetAllActivities("1", "10");
        }
        else if (value == "Listings") {
            $("#allfeeds").removeAttr("style");
            $(".ListingsTab").removeClass("hide");
            if ($("#ListingFeeds").html().trim() == "") {
                GetFeedsListings("1","0");
            }
        }
    });
    //$(document).on("click", ".CreateCollectionSavedItems", function (e) {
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

    //    if (AlbumID != "0") {
    //        AlbumName = $("#UpdateCollectionName").val();
           
    //    }
    //    var FeedChannelPageTypeID = $scope.FeedChannelPageTypeID;
    //    var AlbumTypeID = "2";
        
    //    var AlbumVisibilityID = "7";
    //    var CustomFriendListID = "";
        
        
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_New_Album",
    //        data: {
    //            FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: "", AlbumObjectTypeID: "0"
    //            , AlbumVisibilityID: AlbumVisibilityID, CustomFriendListID: CustomFriendListID, VisibilityExceptFriendList: ""
    //            , VisibilitySpecificFriendList: "", AlbumTypeID: AlbumTypeID
    //            , Longitude: "0", Latitude: "0", CityID: "0", LocalityID: "0"

    //        },
    //        async: false,
    //        success: function (response) {

    //            //GetAllAlbums("", "0", "4", "", "0", AlbumTypeID, "1", "20", "", "0", "0");
    //            GetAllAlbums("", "0", "1", "", "0", AlbumTypeID, "1", "20", "", "0", "0");
                
                   
                
    //            $("#collection_create_new").modal("close");
    //        }
    //    });
    //    //e.stopImmediatePropagation();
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
    //    var AlbumTypeID = "28";
    //    var Type = $(".SavedType:checked").attr("value");
    //    if (Type == "Projects") {
    //        AlbumTypeID = "29";
    //    }
    //    else if (Type == "Rent") {
    //        AlbumTypeID = "30";
    //    }
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_New_Album",
    //        data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: "", AlbumObjectTypeID: "0", AlbumVisibilityID: VisibilityID, CustomFriendListID: "0", VisibilityExceptFriendList: "", VisibilitySpecificFriendList: "", AlbumTypeID: AlbumTypeID },
    //        async: false,
    //        success: function (response) {
    //            if (AlbumID == "0") {
    //                GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "20");
    //            }
    //            else {
    //                GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, "1", "20");
    //            }
    //        }
    //    });
    //});

    //$scope.ShowAddSavedItemPopup = function (AlbumId) {
    //    $(".AddItemsToCollection").attr("AlbumId", AlbumId);
    //    $(".SearchGrapevineforItemsToCollection").attr("AlbumId", AlbumId);
    //}

    //$(document).on("click", ".AddItemsToCollection", function (e) {
    //    var AlbumID = $(".AddItemsToCollection").attr("AlbumId");
    //    var FeedChannelID = $("#user_FeedChannelID").val();
    //    var AlbumTypeID = "2"
    //    $(".ItemsForCollection").each(function () {
    //        var FeedID = $(this).attr("FeedID");
    //        if ($(this).is(":checked")) {
    //            InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", "", "", AlbumTypeID);
    //        }
    //    })
    //    M.toast({ html: "Items Added To Collection" }, 1000);
    //    GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID);

        
    //});

    //$(document).on("click", ".GetFeedObjectsForCollection", function () {
    //    var ObjectTypeID = $(this).attr("FeedObjectTypeId");
    //    var FeedObjectTypeName = $(this).attr("FeedObjectTypeName");
    //    var FeedChannelID = $("#user_FeedChannelID").val();
    //    var FeedChannelParticipantTypeID = $(this).attr("FeedChannelParticipantTypeID");
    //    if (FeedChannelParticipantTypeID == undefined) {
    //        FeedChannelParticipantTypeID = "0";
    //    }
    //    $(".FeedObjectTypeName").html(FeedObjectTypeName);
    //    $(".FeedObjectTypeName").attr("FeedObjectTypeid", ObjectTypeID);
    //    GetAllFeedsDetailsForJson("0", FeedChannelID, FeedChannelParticipantTypeID, ObjectTypeID, "0", "0");
    //});

    //$(document).on("click", ".AddFeedObjectToCollection", function () {
    //    if ($(this).is(":checked")) {
    //        var AlbumID = $(".SearchGrapevineforItemsToCollection").attr("AlbumId");
    //        var FeedID = $(this).attr("feedid");
    //        var FeedChannelID = $("#user_FeedChannelID").val();
    //        var AlbumTypeID = $(".FeedObjectTypeName").attr("FeedObjectTypeid");
    //        InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", "", "", AlbumTypeID);
    //    }
    //});

    //$(document).on("click", ".ItemsForCollection", function (e) {
    //    var SelectedItemsForCollectionCount = 0;
    //    $(".ItemsForCollection").each(function () {
    //        if ($(this).is(":checked")) {
    //            SelectedItemsForCollectionCount++;
    //        }
    //    })
    //    if (SelectedItemsForCollectionCount == 0) {
    //        $("#AddItemsToCollectionCount").html("");
    //    }
    //    else {
    //        $("#AddItemsToCollectionCount").html(SelectedItemsForCollectionCount);
    //    }

    //    var AlbumID = $(".AddItemsToCollection").attr("AlbumId");
    //    var FeedChannelID = $("#user_FeedChannelID").val();
    //    var FeedID = $(this).attr("FeedID");
    //    var AlbumTypeID = "2"
    //    if (!$(this).is(":checked")) {
    //        InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Delete", "", "", AlbumTypeID);
    //    }
    //});


    //$("#add_saveditem").scroll(function (e) {

    //    var windowheight = $(this).height();
    //    var documentheight = $(this).find(".SavedItemRecentsHeight").height();
    //    var scrolltop = $(this).scrollTop();

    //    var x = windowheight + scrolltop + 5;

    //    if (x == documentheight || x > documentheight) {
    //        $("#add_saveditem").addClass("bottomloader");
    //        var PageNo = $(".AddItemsToCollection").attr("PageNo");
    //        var AlbumID = $(".AddItemsToCollection").attr("AlbumId");
    //        PageNo = parseInt(PageNo) + 1;
    //        var FeedChannelID = $("#user_FeedChannelID").val();
            
    //        var AlbumTypeID = $scope.AlbumTypeID;
    //        if (AlbumTypeID == undefined) {
    //            AlbumTypeID = "2";
    //        };
            
    //        if (CountLoad == 0) {
    //            GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, PageNo, "10");
    //            CountLoad = PageNo;
    //        }
    //        if (CountLoad != PageNo) {
    //            GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, PageNo, "10");
    //            CountLoad = PageNo;
    //        }
    //        $("#add_saveditem").removeClass("bottomloader");
    //        $(".AddItemsToCollection").attr("PageNo", PageNo);

    //    } else {
    //        $("#add_saveditem").removeClass("bottomloader");
    //    }

    //});

    //function InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, ActionType, PageName, OldAlbumID, AlbumTypeiD) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_Album_Objects",
    //        async: false,
    //        data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, FeedID: FeedID, ObjectID: "0", ActionType: ActionType, AlbumTypeiD: AlbumTypeiD, OldAlbumID: OldAlbumID },
    //        success: function (response) {
                    
    //        }
    //    });
    //}



    function GetAllActivities(PageNo, PageSize) {
        $http.get("/workplace/GetAllActivities?FeedChannelID=" + urlParam("FeedChannelID") + "&FeedID=0&ActivityTypeID=0&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
            $scope.GetAllActivities = response.data;
        })
    }
    $(document).on("click", ".SelectEvent", function () {
        var FeedID = $(this).attr("FeedID");
        var ActivityID = $(this).attr("ActivityID");
        var ActivityTypeID = $(this).attr("ActivityTypeID");
        //$(".pageloader").addClass("showloader");
        GetAllActivitiesOnActivityID(FeedID, urlParam("FeedChannelID"), ActivityTypeID, ActivityID);
        Get_Feed_FileObjectPathJson("0", "0", ActivityID);
    })
    function Get_Feed_FileObjectPathJson(FeedID, ObjectID, ActivityID) {
        $http.get("/workplace/Get_Feed_FileObjectPathJson?FeedID=" + FeedID + "&ObjectID=" + ObjectID + "&ActivityID=" + ActivityID).then(function mySuccess(response) {
            $scope.GetAllActivitiesObject = response.data;
        });
    }
    function GetAllActivitiesOnActivityID(FeedID, feedchannelid, ActivityTypeID, ActivityID) {
        $http.get("/workplace/GetAllActivities?FeedChannelID=" + feedchannelid + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID).then(function mySuccess(response) {
            $scope.GetAllActivitiesOnActivityID = response.data;
            setTimeout(function () {
                $.ajax({
                    type: "GET",
                    url: "/workplace/GetAllFeeds",
                    data: { FeedChannelID: feedchannelid, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ActivityID: ActivityID, ListingID: "0", Isposted: "1" },
                    async: false,
                    success: function (response) {
                        $("#EventFeeds").html(response);
                        $(".pageloader").removeClass("showloader");
                    }
                });
            }, 2000)

        })
    }

    $(document).on("click", ".OpenActivityAction", function () {
        var ActivityID = $(this).attr("ActivityID");
        $(".CancelActivity").attr("ActivityID", ActivityID);
    })
    $(document).on("click", ".CancelActivity", function () {
        var ActivityID = $(this).attr("ActivityID");
        $.ajax({
            type: "GET",
            url: "/workpalce/crm_Feed_Cancel_activity",
            data: { ActivityID: ActivityID },
            async: false,
            success: function (response) {
                M.toast({ html: "Event Cancelled" }, 1000);
            }
        })
    })
    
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
        GetMyFriends();
    })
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
    })
    function GetAllDocumentsOfGroup() {
        $http.get("/workplace/GetAllDocumentsOfGroup?FeedChannelID=" + urlParam("FeedChannelID")).then(function mySuccess(response) {
            $scope.GetAllDocumentsOfGroup = response.data;
            setTimeout(function () {
                columnergrid();
            }, 2000);

        });
    }
    $(document).on("click", ".GetAllLifeEventFeeds", function (e) {
        var FeedChannelID = urlParam("FeedChannelID");
        var ObjectTypeID = "19";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: "0", ObjectTypeID: "19", FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
            async: true,
            success: function (response) {
                $("#AllLifeEventsFeed").html(response);
            }
        });
        e.stopImmediatePropagation();
    });


    //-------------------------------GetAllManagePosts---------------------------
    $(document).on("click", ".GetAllManagePosts", function (e) {
        var FeedChannelID = urlParam("FeedChannelID");
        var ObjectTypeID = "";
        $("#AllManagePosts").addClass("bottomloader");
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: "0", ObjectTypeID: "", FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
            async: true,
            success: function (response) {
                $("#AllManagePosts").html(response);
                $("#AllManagePosts").removeClass("bottomloader");
            }
        });
        e.stopImmediatePropagation();
    });

    $("#Manageposts_page").scroll(function (e) {


        if ($("#Manageposts_page").hasClass("open")) {

            var windowheight = $(this).height();
            var documentheight = $(this).find("#AllManagePosts").height();
            var scrolltop = $(this).scrollTop();

            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("#AllManagePosts").addClass("bottomloader");
                var proleng = $(".productcard>.productcarditem").length;
                var inputlength = $(this).find(".SearchID").length;
                var SearchID = "0";

                var pageno = $(this).find(".PageNo")[inputlength - 1];
                pageno = $(pageno).val();
                pageno = parseInt(pageno) + 1;
                var FeedChannelID = urlParam("FeedChannelID");
                var FeedBy = $("#feedby").html();
                var ContactID = urlParam("Contact_ID");

                if (ContactID == "" || ContactID == null || ContactID == "null" || ContactID == undefined) {
                    ContactID = "";
                }
                if (FeedBy == "" || FeedBy == null || FeedBy == "null" || FeedBy == undefined) {
                    FeedBy = "0";
                }
                var ObjectTypeID = urlParam("ObjectTypeID");
                var ParticipantTypeID = urlParam("ParticipantTypeID");
                var FeedTypeID = urlParam("FeedTypeID");
                var PageName = "Page";
                setTimeout(function () {
                    $.ajax({
                        type: "GET",
                        url: "/workplace/GetAllFeeds",
                        data: { PageName: PageName, FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: pageno, SearchID: SearchID, FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "0" },
                        async: false,
                        success: function (response) {
                            $(".pageloader").removeClass("showloader");
                            $("#AllManagePosts ").append(response);
                            setTimeout(function () { seemoretext() }, 500);
                            $("#AllManagePosts").removeClass("bottomloader");


                        }
                    })

                }, 10);

            }

        }
    });

    //-------------------------------GetAllManagePosts---------------------------


    //-------------------------------ActivityLog---------------------------

    function GetFeedPostForActivityLog(FeedID, FeedChannelID, ParticipantTypeID, ObjectTypeID, ExcludeContactID, DateUpto, ActivityID, PageNo, TaggedOnly, ContactID, ExcludeFeedChannelID, FeedBy) {
        if (ObjectTypeID == undefined) {
            ObjectTypeID = "0";
        }
        if (ActivityID == undefined) {
            ActivityID = "0";
        }

        
        if (FeedBy == undefined || FeedBy == "" || FeedBy == null) {
            FeedBy = "";
        }

        if (PageNo == undefined || PageNo == "" || PageNo == null) {
            PageNo = "1";
        }

        if (TaggedOnly == "" || TaggedOnly == null || TaggedOnly == undefined) {
            TaggedOnly = "0";
        }

        if (ContactID == "" || ContactID == null || ContactID == undefined) {
            ContactID = "";
        }

        if (ExcludeFeedChannelID == "" || ExcludeFeedChannelID == null || ExcludeFeedChannelID == undefined) {
            ExcludeFeedChannelID = "0";
        }




        var LoginFeedChannelID = $("#user_FeedChannelID").val();

        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() + "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=" + FeedChannelID + "&ContactID=" + ContactID + "&ActivityID=" + ActivityID + "&FeedBy=" + FeedBy+"&PageNo=" + PageNo + "&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=" + ParticipantTypeID + "&ObjectTypeID=" + ObjectTypeID + "&Isposted=1&ExcludeContactID=" + ExcludeContactID + "&DateUpto=" + DateUpto + "&LoginFeedChannelID=" + LoginFeedChannelID + "&TaggedOnly=" + TaggedOnly + "&ExcludeFeedChannelID=" + ExcludeFeedChannelID).then(function mySuccess(response) {
            if (PageNo != "1") {

                $scope.AllFeeds = $scope.AllFeeds.concat(response.data._AllFeeds);
            }
            else {
                $scope.AllFeeds = response.data._AllFeeds;
            }
        });
    }

    $(document).on("click", ".GetFeedPostForActivityLog", function (e) {
        var pageid="1";
        $("#Your_post").attr("pageid", pageid);
        $scope.AllFeeds = "";

        $scope.ActivityLogSelectedTabText = $(this).find("div").html();
        var FeedChannelID = urlParam("FeedChannelID");
        var FeedBy = "";
        if ($(this).attr("title") =="Group posts") {
            FeedBy = FeedChannelID;
            FeedChannelID = "0";
        }
      
        var FeedObjectTypeId = $(this).attr("FeedObjectTypeId");
        if (FeedObjectTypeId == null || FeedObjectTypeId == undefined) {
            FeedObjectTypeId = "";
        }

        var TaggedOnly = $(this).attr("TaggedOnly");
        if (TaggedOnly == "" || TaggedOnly == null || TaggedOnly == undefined) {
            TaggedOnly = "0";
        }

        var ExcludeContactID = $(this).attr("ExcludeContactID");
        if (ExcludeContactID == "" || ExcludeContactID == null || ExcludeContactID == undefined) {
            ExcludeContactID = "0";
        }

        var ContactID = $("#customer_applicant").val();
        $("#Your_post").addClass("bottomloader");
        

        var OtherPostsOnYourTimeLine = $(this).attr("OtherPostsOnYourTimtLine");
        if (OtherPostsOnYourTimeLine == "" || OtherPostsOnYourTimeLine == null || OtherPostsOnYourTimeLine == undefined) {
            OtherPostsOnYourTimeLine = "0";
        }

        var ExcludeFeedChannelID = $(this).attr("ExcludeFeedChannelID");
        if (ExcludeFeedChannelID == "" || ExcludeFeedChannelID == null || ExcludeFeedChannelID == undefined) {
            ExcludeFeedChannelID = "0";
        }

         FeedChannelParticipantTypeID = $(this).attr("ParticipantTypeid");
        if (FeedChannelParticipantTypeID == "" || FeedChannelParticipantTypeID == null || FeedChannelParticipantTypeID == undefined) {
            FeedChannelParticipantTypeID = "0";
        }

        
        $("#Your_post").attr("FeedObjectTypeId", FeedObjectTypeId);
        $("#Your_post").attr("TaggedOnly", TaggedOnly);
        $("#Your_post").attr("ExcludeContactID", ExcludeContactID);
        $("#Your_post").attr("OtherPostsOnYourTimtLine", OtherPostsOnYourTimeLine);
        $("#Your_post").attr("ExcludeFeedChannelID", ExcludeFeedChannelID);
        $("#Your_post").attr("ParticipantTypeid", FeedChannelParticipantTypeID);
        $("#Your_post").attr("FeedBy", FeedBy);
        $("#Your_post").attr("FeedChannelID", FeedChannelID);
        


        $scope.OtherPostsOnYourTimeLine = OtherPostsOnYourTimeLine;

        GetFeedPostForActivityLog("0", FeedChannelID, FeedChannelParticipantTypeID, FeedObjectTypeId, ExcludeContactID, "0", "", "1", TaggedOnly, ContactID, ExcludeFeedChannelID, FeedBy); 
        

        setTimeout(function () { $("#Your_post").removeClass("bottomloader") }, 3000);

        e.stopImmediatePropagation();


        //$scope.SearchFriends._Feed_Channel_List = $scope.SearchFriends._Feed_Channel_List.concat(response.data._Feed_Channel_List);
    });

    $("#Your_post").scroll(function (e) {
        if ($("#Your_post").hasClass("open")) {

            var windowheight = $(this).height();
            var documentheight = $(this).find("#ActivityLogFeedPosts").height();
            var scrolltop = $(this).scrollTop();

            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("#ActivityLogFeedPosts").addClass("bottomloader");
                var SearchID = "0";
                var pageid = $(this).attr("pageid");
                pageid = parseInt(pageid) + 1;
                var ActivityLog = $("#Your_post").attr("ActivityLog");

                var loginFeedChannelID = urlParam("FeedChannelID");
                $("#Your_post").attr("pageid", pageid);

                var ContactID = $("#customer_applicant").val();
                //var FeedChannelID = urlParam("FeedChannelID");
                var FeedObjectTypeId = $("#Your_post").attr("FeedObjectTypeId");
                var TaggedOnly = $("#Your_post").attr("TaggedOnly");
                var ExcludeContactID = $("#Your_post").attr("ExcludeContactID");
                var OtherPostsOnYourTimeLine = $("#Your_post").attr("OtherPostsOnYourTimtLine");
                $scope.OtherPostsOnYourTimeLine = OtherPostsOnYourTimeLine;
                var ExcludeFeedChannelID = $("#Your_post").attr("ExcludeFeedChannelID");
                var FeedChannelParticipantTypeID = $("#Your_post").attr("ParticipantTypeid");

                var FeedBy=$("#Your_post").attr("FeedBy");
                var FeedChannelID=$("#Your_post").attr("FeedChannelID");

                setTimeout(function () {


                    GetFeedPostForActivityLog("0", FeedChannelID, FeedChannelParticipantTypeID, FeedObjectTypeId, ExcludeContactID, "0", "", pageid, TaggedOnly, ContactID, ExcludeFeedChannelID, FeedBy);

                }, 10);

            }
        }

    });
    //---------------------------GetFeedLikesReactionsForActivityLog-----------------------
    $scope.GetOtherFeedActivityLog = function (ActivityLog, FeedChannelParticipantID) {
        $("#ActivityLogFeed").addClass("bottomloader");
        var pageid = "1";
        $scope.ActivityLogSelectedTabText = ActivityLog;
        $scope.crm_get_Activityfeed = "";
        $("#ActivityLogFeed").attr("pageid", pageid);
        if (FeedChannelParticipantID == '' || FeedChannelParticipantID == null || FeedChannelParticipantID == undefined) {
            FeedChannelParticipantID = "0";
        }
        $("#ActivityLogFeed").attr("FeedChannelParticipantID", FeedChannelParticipantID);
        
        GetOtherFeedActivityLog(pageid, ActivityLog, FeedChannelParticipantID);
    }

    function GetOtherFeedActivityLog(pageid, ActivityLog, FeedChannelParticipantID) {
        $("#FeedPostForActivityLog_PopUp").attr("ActivityLog", ActivityLog, FeedChannelParticipantID);
        var loginFeedChannelID = urlParam("FeedChannelID");
        

        $("#FeedPostForActivityLog_PopUp").attr("pageid", pageid);
        setTimeout(function () {
            $http.get("/workplace/crm_get_OtherFeedActivityLog?loginFeedChannelID=" + loginFeedChannelID + "&pageid=" + pageid + "&pagesize=20&ActivityLog=" + ActivityLog + "&FeedChannelParticipantID=" + FeedChannelParticipantID+"", config).then(function mySuccess(response) {

                if (response.data.length > 0) {
                    if (pageid != "1") {
                        $scope.crm_get_Activityfeed = $scope.crm_get_Activityfeed.concat(response.data);
                    }
                    else {
                        $scope.crm_get_Activityfeed = response.data;
                    }
                    
                }

                setTimeout(function () { $("#ActivityLogFeed").removeClass("bottomloader") }, 3000);
            })
        }, 10);
    }

    $("#FeedPostForActivityLog_PopUp").scroll(function (e) {
        if ($("#FeedPostForActivityLog_PopUp").hasClass("open")) {

            var windowheight = $(this).height();
            var documentheight = $(this).find("#ActivityLogFeed").height();
            var scrolltop = $(this).scrollTop();

            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("#ActivityLogFeed").addClass("bottomloader");
                var SearchID = "0";
                var pageid = $(this).attr("pageid");
                pageid = parseInt(pageid) + 1;
                var ActivityLog=$("#FeedPostForActivityLog_PopUp").attr("ActivityLog");
                var FeedChannelParticipantID=$("#ActivityLogFeed").attr("FeedChannelParticipantID");

                if (FeedChannelParticipantID == '' || FeedChannelParticipantID == null || FeedChannelParticipantID == undefined) {
                    FeedChannelParticipantID = "0";
                }

                //GetOtherFeedActivityLog(pageid, ActivityLog);
                //$("#FeedPostForActivityLog_PopUp").attr("ActivityLog", ActivityLog);
                var loginFeedChannelID = urlParam("FeedChannelID");
                $("#FeedPostForActivityLog_PopUp").attr("pageid", pageid);

                
                setTimeout(function () {
                   

                    $http.get("/workplace/crm_get_OtherFeedActivityLog?loginFeedChannelID=" + loginFeedChannelID + "&pageid=" + pageid + "&pagesize=20&ActivityLog=" + ActivityLog + "&FeedChannelParticipantID=" + FeedChannelParticipantID+"", config).then(function mySuccess(response) {
                        
                        if (response.data.length > 0) {
                            if (pageid != "1") {
                                $scope.crm_get_Activityfeed = $scope.crm_get_Activityfeed.concat(response.data);
                            }
                            else {
                                $scope.crm_get_Activityfeed = response.data;
                            }

                        }

                        setTimeout(function () { $("#ActivityLogFeed").removeClass("bottomloader") }, 3000);
                    })
                }, 10);

            }
        }

    });
    //---------------------------GetFeedLikesReactionsForActivityLog-----------------------



    //-------------------------------ActivityLog---------------------------

    $(document).on("click", ".SearchFeedByObjectId", function (e) {
        var FeedChannelID = urlParam("FeedChannelID");
        var ObjectTypeID = $(this).attr("");
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: "0", ObjectTypeID: "19", FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
            async: true,
            success: function (response) {
                $("#AllLifeEventsFeed").html(response);
            }
        });
        e.stopImmediatePropagation();
    });
    

    //----------------------ReviewPostsAndTags------------------------
    var GetNotifiedWhenTagged = "";
    var ReviewPostTaggedIn = "0";
    $(document).on("click", ".GetReviewPostsAndTags", function (e) {
        var FeedChannelID = urlParam("FeedChannelID");

        $("#ReviewPostsAndTagsDiv").addClass("bottomloader");
        
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: "0", ObjectTypeID: "", FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", TaggedOnly:"1" },
            async: true,
            success: function (response) {
                $("#ReviewPostsAndTagsDiv").html(response);
                $('.ReviewPosts_HideAddToProfile').removeClass("hide");
                $("#ReviewPostsAndTagsDiv").removeClass("bottomloader");
            }
        });
        e.stopImmediatePropagation();
    });

    $("#TimelineReview_page").scroll(function (e) {


        if ($("#TimelineReview_page").hasClass("open")) {

            var windowheight = $(this).height();
            var documentheight = $(this).find("#ReviewPostsAndTagsDiv").height();
            var scrolltop = $(this).scrollTop();

            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("#ReviewPostsAndTagsDiv").addClass("bottomloader");
                var proleng = $(".productcard>.productcarditem").length;
                var inputlength = $(this).find(".SearchID").length;
                var SearchID = "0";

                var pageno = $(this).find(".PageNo")[inputlength - 1];
                pageno = $(pageno).val();
                pageno = parseInt(pageno) + 1;
                var FeedChannelID = urlParam("FeedChannelID");
                var FeedBy = $("#feedby").html();
                var ContactID = urlParam("Contact_ID");

                if (ContactID == "" || ContactID == null || ContactID == "null" || ContactID == undefined) {
                    ContactID = "";
                }
                if (FeedBy == "" || FeedBy == null || FeedBy == "null" || FeedBy == undefined) {
                    FeedBy = "0";
                }
                var ObjectTypeID = urlParam("ObjectTypeID");
                var ParticipantTypeID = urlParam("ParticipantTypeID");
                var FeedTypeID = urlParam("FeedTypeID");
                var PageName = "Page";
                setTimeout(function () {
                    $.ajax({
                        type: "GET",
                        url: "/workplace/GetAllFeeds",
                        data: { PageName: PageName, FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: pageno, SearchID: SearchID, FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "0" },
                        async: false,
                        success: function (response) {
                            $(".pageloader").removeClass("showloader");
                            $("#ReviewPostsAndTagsDiv ").append(response);
                            setTimeout(function () { seemoretext() }, 500);
                            $("#ReviewPostsAndTagsDiv").removeClass("bottomloader");


                        }
                    })

                }, 10);

            }

        }
    });

    $scope.GetReviewPostsYouareTaggedInSetting= function()
    {
        var ActionType = "get";
        update_feed_profile_tagging_settting(ActionType, "", "")
    }

    $scope.ReviewPostsHideAddToProfile = function (ActionType) {
        alert(ActionType);
    }
    

    $(document).on("change", ".GetNotifiedWhenTagged", function (e) {
        GetNotifiedWhenTagged = $(".GetNotifiedWhenTagged:checked").val();
        var ActionType = "Update GetNotifiedWhenTagged";
        update_feed_profile_tagging_settting(ActionType,GetNotifiedWhenTagged, ReviewPostTaggedIn)
        e.stopImmediatePropagation();
    });

    $(document).on("change", "#ReviewPostTaggedIn", function (e) {
        ReviewPostTaggedIn = $("#ReviewPostTaggedIn:checked").length;
        var ActionType = "Update ReviewPostTaggedIn";
        update_feed_profile_tagging_settting(ActionType, GetNotifiedWhenTagged, ReviewPostTaggedIn)
        e.stopImmediatePropagation();
    });

    function update_feed_profile_tagging_settting(ActionType,GetNotifiedWhenTagged, ReviewPostTaggedIn) {
        var FeedChannelID = urlParam("FeedChannelID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_profile_tagging_settting",
            data: { ActionType:ActionType,FeedChannelID: FeedChannelID, GetNotifiedWhenTagged: GetNotifiedWhenTagged, ReviewPostTaggedIn: ReviewPostTaggedIn },
            async: true,
            success: function (response) {
                if (ActionType == "get") {
                    $('#ReviewPostsYouareTaggedInSetting_page').modal("open");
                    setTimeout(function () {
                        var Data = $.parseJSON(response.ActionResult.result);
                        $scope.ReviewPostsYouareTaggedInSetting = Data;
                    }, 2000)
                    
                    
                }
            }
        });
    }

    //-------------------ppost kudos----------------

    $scope.GetKudosList = function (FeedChannelID) {
        
        $http.get("/workplace/GetKudosList?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.KudosList = $.parseJSON(response.data.ActionResult.result);

            var obj = $scope.KudosList[0];
            var FeedChannelTitle = $("#ProfileUsername").val();
            $scope.kudoname = obj.kudoname;
            $scope.DrawKudosImg(obj, FeedChannelTitle);
        });
        
    }
    $scope.SelectKudosPostMedium = function () {
        $(".PostKudos").removeClass("gotofeedsgroup");
        //if ($scope.PostMedium == "MessageKudos") {
        //    $(".PostKudos").addClass("gotofeedsgroup");
        //}
    }

    var KhudosImgcanvas;
    $scope.PostKudos = function (obj, feedchannelid, MobileNo, FeedChannelTitle) {
        var SelectAward_type = $("input[name=SelectAward_type]:checked").val();
        var FeedChannelID = urlParam("FeedChannelID");

        if (SelectAward_type == undefined) {
            SelectAward_type = "PostKudos";
        }
        $("#GiveKudos_page").addClass("bottomloader");

        let path = KhudosImgcanvas.toDataURL("image/png");
        const file = DataURIToBlob(path)
        const fileData = new FormData();
        fileData.append('upload', file, 'image.jpg')
        var PostCommentText = $scope.KudoText;
        var Applicant_ID = $("#customer_applicant").val();




        DeleteTempFiles(FeedChannelID, "");
        $.ajax({
            cache: false,
            type: "POST",
            url: '/workplace/SendFileToFTP?FolderPath='+FeedChannelID,
            data: fileData,
            processData: false,
            contentType: false,
            complete: function (response) {
                response = JSON.parse(response.responseText);
                $.each(response, function (i) {
                    var url = response[i].FileUrl;
                    var ImageFileLength = response[i].ImageFileLength;
                    var FeedObjectTypeID = response[i].FeedObjectTypeID;
                    var duration = "0.0";
                    var videoWidth = "0";
                    var videoHeight = "0";
                    UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, duration, videoWidth, videoHeight);
                    setTimeout(function () {
                        var FeedText = encodeURIComponent(PostCommentText);

                        if (SelectAward_type == "PostKudos") {
                            window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&friendname=" + FeedChannelTitle+"&Page=PostKudos&FeedText=" + FeedText + "&ContactID=" + Applicant_ID + "&FeedID=0&backpage=" + window.location.href.replace(/&/g, "!");
                        }
                        else if (SelectAward_type == "WhatAppKudos") {
                            var message = FeedText + " - " + encodeURIComponent(url);
                            var whatsapp_url = "https://wa.me/+91" + MobileNo + "/?text=" + message;
                            window.location.href = whatsapp_url;
                        }
                        else if (SelectAward_type == "MessageKudos") {
                            var FeedByID = "1";
                            var FeedVisibilityID = "4";
                            var ApplicationFeedEventType_ID = "1";
                            var Target_ID = "1";
                            var BOTID = "0";
                            var FeedByContactid = "";
                            var Type = "Photos";
                            var FeedID = get_sequence_FeedID(1);

                            crm_Insert_Feed_Post(FeedChannelID, "0", PostCommentText, "31", FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", Type, "0", "0", "0", FeedID, "1");
                            crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", duration, "0");
                            $(".gotofeedsgroup").trigger("click");
                        }

                    }, 2000)
                });


            }
        });


    }

    $scope.DrawKudosImg = function (obj, FeedChannelTitle) {
        
        var FeedChannelID = $("#user_FeedChannelID").val();
        $scope.KudoText = obj.kudotext;
        let path;
        KhudosImgcanvas = $("#KudosCanvas")[0]
        let KhudosImgctx = KhudosImgcanvas.getContext("2d");

        let Khudosimg = new Image();
        Khudosimg.src = obj.kudoimage;
        Khudosimg.crossOrigin = "Anonymous";
        Khudosimg.onload = function () {
            KhudosImgcanvas.width = Khudosimg.width
            KhudosImgcanvas.height = Khudosimg.height
            KhudosImgctx.clearRect(0, 0, KhudosImgcanvas.width, KhudosImgcanvas.height)

            KhudosImgctx.drawImage(Khudosimg, 0, 0);
            KhudosImgctx.font = "25px Arial";
            KhudosImgctx.textAlign = "center";
            KhudosImgctx.fillText(obj.kudoname, KhudosImgcanvas.width / 2, 100);
            KhudosImgctx.font = "25px Arial";
            KhudosImgctx.textAlign = "center";
            KhudosImgctx.fillText(FeedChannelTitle, KhudosImgcanvas.width / 2, 150);

           

        }
        path = KhudosImgcanvas.toDataURL("image/png");


        
    }


    function DataURIToBlob(dataURI) {
        const splitDataURI = dataURI.split(',')
        const byteString = splitDataURI[0].indexOf('base64') >= 0 ? atob(splitDataURI[1]) : decodeURI(splitDataURI[1])
        const mimeString = splitDataURI[0].split(':')[1].split(';')[0]

        const ia = new Uint8Array(byteString.length)
        for (let i = 0; i < byteString.length; i++)
            ia[i] = byteString.charCodeAt(i)

        return new Blob([ia], { type: mimeString })
    }

    //-------------------ppost kudos----------------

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

    //----------------------ReviewPostsAndTags------------------------

    function User_Profile_Friends(Contact_ID) {
        $http.get("/workplace/SearchAllFriendsPartial?SearchString=&Requested=0&FeedChannelID=0&PageID=1&PageSize=6&Contact_ID=" + Contact_ID).then(function mySuccess(response) {
            $scope.User_Profile_Friends = response.data;
            setTimeout(function () {
                SetImage();
                //dom_pxvalue();
            }, 2000)
        })
    }
    function SetImage() {
        var devicewidth = $(window).width();
        $("[mxeql3imgbox]").each(function () {
            var gutterval = $(this).attr("gutter")
            var mxeql3_link_mr = $(this).attr("mxeql3_link_mr")
            var includeheight = $(this).find("[includeheight]").height();
            var aftergutter = devicewidth - gutterval;
            var mxeql3img = aftergutter / 3;
            var linkwidth = mxeql3img - (mxeql3_link_mr * 2);
            var linkheight = includeheight + mxeql3img;
            $(this).find("img").css({ "width": linkwidth + "px", "height": mxeql3img + "px" })
            $(this).find("a").css({ "width": linkwidth + "px", "height": linkheight + "px", "margin": mxeql3_link_mr + "px" })
        });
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
        $("#CreateAlbum").attr("Mode", "Edit");
        $("#CreateAlbum").attr("AlbumID", AlbumID);
        $("#AlbumName").val(AlbumName);
        $("#AlbumDescription").val(AlbumDescription);
        $(".SelectContributorsGroupType").removeClass("fwcheck");
        $(".SelectContributorsGroupType[grouptypeid='" + VisibilityID + "']").addClass("fwcheck");
        if (VisibilityID == "3" || VisibilityID == "10" || VisibilityID == "11") {
            $("#AddContributors").prop("checked", true);
            $(".contributorPrivacygroup").addClass("hide");
            $(".contributorPrivacy").removeClass("hide");
            if (Contributors != "" && Contributors != null && Contributors != undefined) {
                MemberContactID = Contributors.split(",");
                $.each(MemberContactID, function (i) {
                    $(".ContributorsFriends[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
                });
            }
        }
        else if (VisibilityID == "5") {
            $("#AddContributors").prop("checked", false);
            $(".contributorPrivacygroup").removeClass("hide");
            $(".contributorPrivacy").addClass("hide");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='5']").prop("checked", true);
            if (ExceptFriendList != "" && ExceptFriendList != null && ExceptFriendList != undefined) {
                MemberContactID = ExceptFriendList.split(",");
                $.each(MemberContactID, function (i) {
                    $(".FriendsExcept[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
                });
            }
        }
        else if (VisibilityID == "6") {
            $("#AddContributors").prop("checked", false);
            $(".contributorPrivacygroup").removeClass("hide");
            $(".contributorPrivacy").addClass("hide");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='6']").prop("checked", true);
            if (SpecificFriendList != "" && SpecificFriendList != null && SpecificFriendList != undefined) {
                MemberContactID = SpecificFriendList.split(",");
                $.each(MemberContactID, function (i) {
                    $(".SpecificFriends[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
                });
            }
        }
        else if (VisibilityID == "8") {
            $("#AddContributors").prop("checked", false);
            $(".contributorPrivacygroup").removeClass("hide");
            $(".contributorPrivacy").addClass("hide");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='6']").prop("checked", true);
            if (SpecificFriendList != "" && SpecificFriendList != null && SpecificFriendList != undefined) {
                MemberContactID = SpecificFriendList.split(",");
                $.each(MemberContactID, function (i) {
                    $(".SpecificFriends[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
                });
            }
        }
        else {
            $("#AddContributors").prop("checked", false);
            $(".contributorPrivacygroup").removeClass("hide");
            $(".contributorPrivacy").addClass("hide");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='" + VisibilityID + "']").prop("checked", true);
        }
        var FeedChannelID = urlParam("FeedChannelID");
        if (FeedChannelID == undefined || FeedChannelID == "") {
            FeedChannelID = "0";
        }
        GetAllAlbums(AlbumID, "0", "4", AlbumName, FeedChannelID, "1");
        GetAllFeedsDetailsForJson(FeedID, FeedChannelID, "0", "0", "0", "0");
        if (AlbumID == "0") {
            $(".FeedBack_OfAlbum").addClass("hide-im");
        }
        else {
            $(".FeedBack_OfAlbum").removeClass("hide-im");
        }
    }
    //$(document).on("click", "#CreateAlbum", function (e) {
    //    var AlbumID = "0";
    //    var Mode = $(this).attr("Mode");
    //    if (Mode == "Edit") {
    //        AlbumID = $(this).attr("AlbumID");
    //    }
    //    var FeedChannelID = urlParam("FeedChannelID");
    //    if (FeedChannelID == undefined || FeedChannelID == "") {
    //        FeedChannelID = "0";
    //    }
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
    //            GetAllAlbums("0", "0", "1", "", "0", "1");
    //            $(".GroupPrivacyType").attr("checked", false);
    //            $(".GroupPrivacyType").prop("checked", false);
    //            $(".GroupPrivacyType[value='4']").attr("checked", true);
    //            $("#postfeed_album_create_design").modal("close");
    //            $("#postfeed_album_create").modal("close");
    //        }
    //    });
    //    e.stopImmediatePropagation();
    //});

    function GetAllFeedsDetailsForJson(FeedID, FeedChannelID, ParticipantTypeID, ObjectTypeID, ExcludeContactID, DateUpto, ActivityID, PageNo, TaggedOnly, ContactID, ExcludeFeedChannelID) {
        if (ObjectTypeID == undefined) {
            ObjectTypeID = "0";
        }
        if (ActivityID == undefined) {
            ActivityID = "0";
        }

        if (PageNo == undefined || PageNo == "" || PageNo == null) {
            PageNo = "1";
        }

        if (TaggedOnly == "" || TaggedOnly == null || TaggedOnly == undefined) {
            TaggedOnly = "0";
        }

        if (ContactID == "" || ContactID == null || ContactID == undefined) {
            ContactID = "";
        }

        if (ExcludeFeedChannelID == "" || ExcludeFeedChannelID == null || ExcludeFeedChannelID == undefined) {
            ExcludeFeedChannelID = "0";
        }


        
        
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() + "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=" + FeedChannelID + "&ContactID=" + ContactID + "&ActivityID=" + ActivityID + "&FeedBy=&PageNo=" + PageNo + "&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=" + ParticipantTypeID + "&ObjectTypeID=" + ObjectTypeID + "&Isposted=1&ExcludeContactID=" + ExcludeContactID + "&DateUpto=" + DateUpto + "&LoginFeedChannelID=" + LoginFeedChannelID + "&TaggedOnly=" + TaggedOnly + "&ExcludeFeedChannelID=" + ExcludeFeedChannelID).then(function mySuccess(response) {
            $scope.AllFeeds = response.data;
        });
    }

    $(document).on("change", ".WorkTeamMembers", function () {
        $("#TaggedWorkteamMembers").append("<div class='chip WorkTeamMembersSelected' ContactID='" + $(this).attr("ContactID") + "'>" +
            "<img src='" + $(this).attr("Profile_Pic") + "' alt_firstleter='" + $(this).attr("Profile_Name").trim().substring(0, 1) + "'>" + $(this).attr("Profile_Name") + "" +
            "<i class='close material-icons'>close</i>" +
            "</div>");
    });
    $(document).on("click", ".setselectedfreinds", function () {
        var profile_name = "";
        $('.WorkTeamMembers').each(function () {
            if ($(this).prop('checked') == true) {
                var members = $(this).attr("profile_name");
                profile_name = profile_name + members + ",";
            }

        });
        $(".ListFriends").html(" ");
        $(".ListFriends").html(profile_name);
    });
    $(document).on("click", ".JobLocation", function () {
        $('#checkin').modal("open");
    });
    $scope.main_model = {};
    $(document).on("click", ".searchfriends", function (e) {
        var SearchType = $(this).attr("SearchType");
        if (SearchType == "AllFriends") {
            $scope.main_model.NewestFirst = "Newest Friends First";
            $scope.main_model.OldestFirst = "Oldest Friend First";
            $scope.main_model.FriendsSorting = "All Friends";
            $rootScope.SearchFriendsPartial("", "0", "1", "1", "50");
            $("#searchfriends").attr("SearchType", SearchType);
            $("#allfriends").attr("SearchType", SearchType);
        }
        else {
            $scope.main_model.FriendsSorting = "Requested Friends";
            $scope.main_model.NewestFirst = "Newest Requests First";
            $scope.main_model.OldestFirst = "Oldest Requests First";
            $rootScope.SearchFriendsPartial("", "1", "1", "1", "20");
            $("#searchfriends").attr("SearchType", SearchType);
            $("#allfriends").attr("SearchType", SearchType);
        }
        e.stopImmediatePropagation();
    });

    $(document).on("keyup", "#SearchInvitedFriends", function (e) {
        var SearchInvitedFriends = $(this).val();
        if (SearchInvitedFriends.length > 2) {
            $rootScope.SearchFriendsPartial(SearchInvitedFriends, "1", "1", "1", "20");
        }
    });


    //$(document).on("click", ".AddContributorsToCollection", function () {
    //    var FeedChannelID = $("#user_FeedChannelID").val();
    //    var AlbumID = $(".AddOptionsOfCollection").attr("AlbumID");
    //    var obj = $filter('filter')($scope.usersallfriends, { status: 1 });
    //    $.each(obj, function (i) {
    //        var FriendFeedChannelID = obj[i].FriendFeedChannelID;
    //        AddContributors(FeedChannelID, FriendFeedChannelID, "4", AlbumID);
    //    });
    //})


    //function AddContributors(FeedChannelID, FriendFeedChannelID, FeedVisibilityID, AlbumID) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_Feed_Album_Contributors",
    //        data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, ContributorFeedChannelID: FriendFeedChannelID, ActionType: "Add", VisibilityID: FeedVisibilityID },
    //        async: false,
    //        success: function () {
    //        }
    //    })
    //}


    $(document).on("click", ".searchAllgroups", function () {
        var Posts = $(this).attr("posts");
        var FeedChannels = $(this).attr("FeedChannels");
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        $scope.ParticipantTypeID = ParticipantTypeID;
        var Participant = $(this).attr("Participant");
        if (Participant == "Activities") {
            $("#eventlist_ondate").modal("open");
            $("#EventsByDateHeader").html("Activities");
            $("#EventsByCalendar").html("");
            $(".SearchEventsByText").attr("EventByLoginID", "0");
            $(".SearchEventsByText").attr("isCoHost", "0");
            $(".SearchEventsByText").attr("IsResponded", "0");
            $(".SearchEventsByText").attr("Past", "0");
        }
        else {
            $("#FilterGroupFriendByName").attr("posts", Posts);
            $("#FilterGroupFriendByName").attr("FeedChannels", FeedChannels);

            $("#FilterGroupFriendByName").val("");
            $("#FilterGroupFriendByName").attr("ParticipantTypeID", ParticipantTypeID);
            get_SearchGrapevine("", Posts, FeedChannels, ParticipantTypeID, "0", 1, "1", "20");
            $("#searchedAllgroupsfriends").removeClass("hide");
            $(".RecentSearchMain").addClass("hide");
        }
        CountLoad = 0;
    });

    $(document).on("click", ".GetPages", function (e) {
        var ParticipantTypeID = $(this).attr("feedchannelparticipanttypeid");
        var Posts = 0;
        var FeedChannels = 1;

        $scope.ParticipantTypeID = ParticipantTypeID;
        $("#FilterGroupFriendByName").attr("posts", Posts);
        $("#FilterGroupFriendByName").attr("FeedChannels", FeedChannels);
        $("#FilterGroupFriendByName").val("");
        $("#FilterGroupFriendByName").attr("ParticipantTypeID", ParticipantTypeID);
        get_SearchGrapevine("", Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
        e.stopImmediatePropagation();
    });
    $(document).on("keyup", "#FilterGroupFriendByName", function (e) {
        var SearchString = $(this).val();
        var Posts = $(this).attr("posts");
        var FeedChannels = $(this).attr("FeedChannels");
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        $scope.ParticipantTypeID = ParticipantTypeID;
        if (SearchString.length >= 3) {
            get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
            $("#searchedAllgroupsfriends").removeClass("hide");
            $(".RecentSearchMain").addClass("hide");
        }
        else if (SearchString.length < 3) {
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            crm_insert_feed_log_activity("Get", LoginFeedChannelID, "1", ParticipantTypeID, "0", SearchString);
            $("#searchedAllgroupsfriends").addClass("hide");
            $(".RecentSearchMain").removeClass("hide");
        }
        e.stopImmediatePropagation();
    });


    $(document).on("change", "#FilterGroupFriendByName", function () {
        var ActivityText = $(this).val();
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (ActivityText.length > 2) {
            crm_insert_feed_log_activity("Insert", LoginFeedChannelID, "1", ParticipantTypeID, "0", ActivityText);
        }
    });
    $(document).on("click", ".SearchfromRecentSearchName", function (e) {
        var ActivityText = $(this).attr("ActivityText");
        $("#FilterGroupFriendByName").val(ActivityText);
        var Posts = "0";
        var FeedChannels = "1";
        var ParticipantTypeID = $("#FilterGroupFriendByName").attr("ParticipantTypeID");
        get_SearchGrapevine(ActivityText, Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
        $("#searchedAllgroupsfriends").removeClass("hide");
        $(".RecentSearchMain").addClass("hide");
        e.stopImmediatePropagation();
    });
    
    function get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, ExFeedChannelParticipantTypeID, WhereOneCanPostOnly, PageNo, PageSize) {
        if (PageNo == undefined) {
            PageNo = "1";
        }
        if (PageSize == undefined) {
            PageSize = "20";
        }
        $http.get("/workplace/Getcrm_feed_search_grapevine?SearchString=" + SearchString + "&Posts=" + Posts + "&FeedChannels=" + FeedChannels + "&ParticipantTypeID=" + ParticipantTypeID + "&ExFeedChannelParticipantTypeID=" + ExFeedChannelParticipantTypeID + "&WhereOneCanPostOnly=" + WhereOneCanPostOnly + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {

            setTimeout(function () {
                SearchGrapevineResult = 1;
            }, 1000);
            if (ParticipantTypeID == "1") {
                $(".SearchGrapevineShowHide").hide();
                $(".SearchGrapevineFriendsContent").show();
                if (PageNo == "1") {
                    $scope.SearchFriends = response.data;
                    CountLoad = 0;
                }
                else {
                    if (response.data._Feed_Channel_List.length > 0) {
                        $scope.SearchFriends._Feed_Channel_List = $scope.SearchFriends._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                    }
                }
                $scope.SearchGrapevine = "";
                $(".pageloader").removeClass("showloader");
            }
            else {
                $(".SearchGrapevineShowHide").show();
                $(".SearchGrapevineFriendsContent").hide();
                if (PageNo == "1") {
                    $scope.SearchGrapevine = response.data;
                    CountLoad = 0;
                }
                else {
                    if (response.data._Feed_Channel_List.length > 0) {
                        $scope.SearchGrapevine._Feed_Channel_List = $scope.SearchGrapevine._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                    }
                }
                $scope.SearchFriends = "";
                refreshsuggested = 0;
                setTimeout(function () {
                    if ($("#shortvideos").hasClass("open") || $("#UploadSpinVideo").attr("UploadTo") == "Story") {
                        $(".SelectFeedChannelForActivity").attr("spin", "spin");
                        $(".Cancel").attr("spin", "spin");
                    }
                    else if ($("#golive").hasClass("open")) {
                        $(".SelectFeedChannelForActivity").attr("LiveVideo", "LiveVideo");
                        $(".Cancel").attr("LiveVideo", "LiveVideo");
                    }
                }, 1000);
                $(".pageloader").removeClass("showloader");
            }
        });
    }
    function crm_insert_feed_log_activity(ActionType, LogbyFeedChannelID, LogActivityTYpeID, FeedChannelParticipantTypeID, FeedChannelID, ActivityText) {
        $http.get("/workplace/crm_insert_feed_log_activity?ActionType=" + ActionType + "&LogbyFeedChannelID=" + LogbyFeedChannelID + "&LogActivityTYpeID=" + LogActivityTYpeID + "&FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&FeedChannelID=" + FeedChannelID + "&ActivityText=" + ActivityText).then(function mySuccess(response) {
            if (ActionType == "Delete") {
                crm_insert_feed_log_activity("Get", LogbyFeedChannelID, "1", FeedChannelParticipantTypeID, "0", "");
            }
            else {
                $scope.feed_log_activity = response.data;
            }
        });
    }

    $(document).on("click", ".GetAllUserAlbum", function (e) {
        GetAllAlbums("0", "0", "2", "", "0", "1", "1", "20", "", "0");
        $('.PhotosTab').removeClass("hide");
    });

    $("#see_all_userfriendsphotoalbum").scroll(function (e) {
        var ele = $(".PhotosForYouScroll").last();
        if (ele.length > 0) {
            var pos = $(ele)[0].getBoundingClientRect();

            if (parseFloat(pos.top) <= $(window).height()) {
                if ($scope.PhotosOfYou != undefined) {
                    $("body").addClass("bottomloader");
                    var PageNo = $scope.PhotosOfYou.PageID;
                    PageNo = parseInt(PageNo) + 1;

                    if (refreshsuggested == 0) {
                        refreshsuggested = 1;
                        GetAllAlbums("0", "0", "2", "", "0", "1", PageNo, "20", "", "0");

                    }
                }

            }
            else {
            }

        }
    });

    $(document).on("click", ".GetvideosCollection", function (e) {
        $(".VideosTab").removeClass("hide");
        $("#allfeeds").removeAttr("style");
        var FeedChannelID = urlParam("FeedChannelID");
        GetVedios_crm_get_Feed_media("6", FeedChannelID, "1", "1", "0");
    });
    

    $(document).on("click", ".getAllFriends", function (e) {
        GetAllAlbums("0", "0", "2", "", "0", "1", "1", "20", "", "0");
        GetAllAlbums("0", "0", "1", "", "0", "1", "1", "10", "", "0");
        GetAllAlbums("0", "0", "3", "", "0", "1", "1", "20", "", "0");
        $rootScope.SearchFriendsPartial("", "0", "1", "1", "50");
        $("#CreateAlbum").attr("Mode", "Add");
        e.stopImmediatePropagation();
    });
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
            refreshsuggested = 0;
            if (AlbumMode == "1") {
                if (AlbumTypeID == "1") {
                    $scope.AlbumDetails = response.data._AlbumDetails;
                    setTimeout(function () {
                        dom_pxvalue();
                    }, 1000)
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
                    if (PageID == "1") {
                        $scope.PhotosOfYou = response.data._AllPhotosAndUploads;
                    }
                    else {
                        $scope.PhotosOfYou = $scope.PhotosOfYou.concat(response.data._AllPhotosAndUploads);
                    }
                    $scope.PhotosOfYou.PageID = PageID;
                    $("body").removeClass("bottomloader");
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
                            //$(".tabs").tabs();
                            $("#upload_albums_tab_viewscreen").modal("open");
                            if (AlbumID == "0") {
                                $(".FeedBack_OfAlbum").addClass("hide-im");
                            }
                            else {
                                $(".FeedBack_OfAlbum").removeClass("hide-im");
                            }
                        }, 1000)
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
        });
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
            refreshsuggested = 0;
            if (AlbumMode == "1") {
                if (AlbumTypeID == "1") {
                    $scope.AlbumDetails = response.data._AlbumDetails;
                    setTimeout(function () {
                        dom_pxvalue();
                    }, 1000)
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
                    if (PageID == "1") {
                        $scope.PhotosOfYou = response.data._AllPhotosAndUploads;
                    }
                    else {
                        $scope.PhotosOfYou = $scope.PhotosOfYou.concat(response.data._AllPhotosAndUploads);
                    }
                    $scope.PhotosOfYou.PageID = PageID;
                    $("body").removeClass("bottomloader");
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
                            //$(".tabs").tabs();
                            $("#upload_albums_tab_viewscreen").modal("open");
                            if (AlbumID == "0") {
                                $(".FeedBack_OfAlbum").addClass("hide-im");
                            }
                            else {
                                $(".FeedBack_OfAlbum").removeClass("hide-im");
                            }
                        }, 1000)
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
        });
    }

    $scope.CreateProfileAlbum = function (e) {
        $("#postfeed_album_create_design").modal("open");
        $("#CreateAlbum").attr("Mode", "Add");
        e.stopImmediatePropagation();
    }

    //$(document).on("click", ".DeleteCollection", function (e) {
    //    var AlbumID = $(this).attr("AlbumID");
    //    var AlbumTypeID = $(this).attr("AlbumTypeID");

    //    var FeedChannelID = $("#user_FeedChannelID").val();
    //    if (AlbumID) {
    //        $.ajax({
    //            type: "GET",
    //            url: "/workplace/crm_delete_Feed_Album",
    //            data: { LoginFeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: "", AlbumTypeID: AlbumTypeID, FeedChannelID: FeedChannelID },
    //            async: false,
    //            success: function (response) {
    //                //var Type = $(".SavedType:checked").attr("value");
    //                //AlbumTypeID = "28";
    //                //if (Type == "Projects") {
    //                //    AlbumTypeID = "29";
    //                //}
    //                //else if (Type == "Rent") {
    //                //    AlbumTypeID = "30";
    //                //}
    //                GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "20", "", "0", "0");

    //                $("#delete_collection").modal("close");
    //                $("#saved_item_add_screen").modal("close");
    //                M.toast({ html: "Collection Deleted." }, 1000);
    //            }
    //        });
    //    }
    //});


    $(document).on("click", ".GetAllShortVideos", function (e) {
        var FeedChannelID = urlParam("FeedChannelID");
        GetVedios_crm_get_Feed_media("50", FeedChannelID, "1", "1", "0");

    });
    

    function GetVedios_crm_get_Feed_media(FeedObjectTypeID, FeedByFeedChannelID, FeedByFeedChannelFlag, PageNo, SearchID) {
        PageNo = parseInt(PageNo);
        $http.get("/workplace/GetVedios_crm_get_Feed_media?FeedObjectTypeID=" + FeedObjectTypeID + "&LatestFlag=0&FollowingFlag=0&FeedByFeedChannelID=" + FeedByFeedChannelID + "&FeedByFeedChannelFlag=" + FeedByFeedChannelFlag + "&PopularFlag=0&SuggestedFlag=0&SuggestedFeedChannelID=0&PageNo=" + PageNo + "&SearchID=" + SearchID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (FeedObjectTypeID == "6") {
                if (PageNo == 1) {
                    $scope.Allvideos = response.data._ProfileVideos;
                }
                else {
                    if (response.data._ProfileVideos.length > 0) {
                        $scope.Allvideos = $scope.Allvideos.concat(response.data._ProfileVideos);
                    }

                }
                if (response.data._ProfileVideos.length > 0) {
                    $scope.Allvideos.SearchID = response.data.SearchID;
                    $scope.Allvideos.PageNo = response.data.PageNo;
                }
                

            }
            else {
                if (PageNo == 1) {
                    $scope.AllShortvideos = response.data._ProfileVideos;
                }
                else {
                    if (response.data._ProfileVideos.length > 0) {
                        $scope.AllShortvideos = $scope.AllShortvideos.concat(response.data._ProfileVideos);
                    }
                    
                }
                if (response.data._ProfileVideos.length > 0) {
                    $scope.AllShortvideos.SearchID = response.data.SearchID;
                    $scope.AllShortvideos.PageNo = response.data.PageNo;
                }
            }
        });
    }
    
    $scope.get_single_video = function (FeedID, PageNo, FeedbyFeedChannelID, SearchID) {
        //window.location.href = "intent://SetFullScreen&do=true#Intent;scheme=http;";
        var ProfileType = "";
        if (ProfileType == "HashTag") {
            var TrendingParameterID = $scope.ProfileDetail.HashTagID;
            var SelectedLanguages = $scope.ProfileDetail.SelectedLanguages;
            $("#shortvideos_single").attr("btntype", ProfileType);
            $("#shortvideos_single").attr("TrendTypeID", "1");
            $("#shortvideos_single").attr("TrendingParameterID", TrendingParameterID);
            $("#shortvideos_single").attr("SelectedLanguages", SelectedLanguages);
            $("#shortvideos_single").attr("SearchID", SearchID);
            crm_get_Feed_Trend_Spin_feeds("1", TrendingParameterID, "0", "", "", "", "", "5000", "1", PageNo, SearchID, "50", SelectedLanguages, "Append", "", FeedID);
        }
        else {
            $("#shortvideos_single").attr("btntype", ProfileType);
            var FeedChannelID = urlParam("FeedChannelID");

            //crm_get_Feed_media(FeedObjectTypeID, LatestFlag, PopularFlag, SuggestedFlag, SuggestedFeedChannelID, PageNo, SearchID,FollowingFlag, FeedByFeedChannelID, FeedByFeedChannelFlag,appendtype,type,FeedID)
            crm_get_Feed_media("50", "0", "0", "0", "0", PageNo, SearchID, "0", FeedChannelID, "1", "Append", "", FeedID);
        }


        //crm_get_Feed_Trend_Spin_feeds(TrendTypeID, TrendingParameterID, TrendFeedChannelID, CurrentCountry, CurrentState, CurrentCity, CurrentLocality, LookbackHours, Isposted, PageNo, SearchID, FeedObjectTypeID, LanguageIDList, appendtype)
        $("#shortvideos_single").modal();
        $("#shortvideos_single").modal("open");
    }

    //$(document).on("click", ".GetAllSavedItems", function (e) {
    //    var PageName = $(this).attr("PageName");
    //    var FeedID = $(this).attr("FeedID");
    //    var AlbumID = $(this).attr("AlbumID");
    //    var FeedChannelID = $(this).attr("FeedChannelID");
    //    var ActivityID = $(this).attr("ActivityID");
    //    var AlbumTypeID = $(this).attr("AlbumTypeID");
    //    $scope.AlbumTypeID = AlbumTypeID;
    //    if (AlbumTypeID == undefined) {
    //        AlbumTypeID = "2";
    //    }
    //    if (PageName == "EventSinglePage") {
    //        AlbumTypeID = "3";
    //        setTimeout(function () {
    //            $(".SavePostOnCollection").attr("PageName", PageName);
    //            $(".SavePostOnCollection").attr("FeedID", FeedID);
    //            $(".SavePostOnCollection").attr("PrevAlbumID", AlbumID);
    //            $(".SavePostOnCollection").attr("FeedChannelID", FeedChannelID);
    //            $(".SavePostOnCollection").attr("ActivityID", ActivityID);
    //        }, 2000);
    //    }
    //    $(".CreateCollectionSaved").attr("AlbumTypeID", AlbumTypeID);
    //    if (AlbumTypeID == "2") {
    //        $(".SavedItemTitle").html("Saved Items");
    //        GetAllAlbums("0", "0", "2", "", "0", AlbumTypeID, "1", "10", "", "0");
    //        GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "10", "", "0");
    //    }
    //    else if (AlbumTypeID == "4") {
    //        $(".SavedItemTitle").html("Audio Playlists");
    //        GetAllAlbums("0", "0", "2", "", "0", AlbumTypeID, "1", "3", "", "1");
    //        GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "2", "", "1");
    //    }
    //    else if (AlbumTypeID == "6") {
    //        $(".SavedItemTitle").html("Vedio Playlists");
    //        GetAllAlbums("0", "0", "2", "", "0", AlbumTypeID, "1", "3", "", "1");
    //        GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "2", "", "1");
    //    }
    //    e.stopImmediatePropagation();
    //});
    //$(document).on("click", ".SeeAllRecentList", function (e) {
    //    var FeedChannelID = "0";
    //    var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
    //    if (CreateMode == "Page") {
    //        FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    }
    //    var AlbumTypeID = $scope.AlbumTypeID;
    //    GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID, "1", "10");
    //});
    //$(document).on("click", ".SeeAllCollection", function (e) {
    //    var FeedChannelID = "0";
    //    var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
    //    if (CreateMode == "Page") {
    //        FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    }
    //    var AlbumTypeID = $scope.AlbumTypeID;
    //    GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10");
    //});
    //$(document).on("click", ".GetCollectionDetails", function (e) {
    //    var ContributorCount = $(this).attr("ContributorCount")
    //    var AlbumID = $(this).attr("AlbumID");
    //    var AlbumName = $(this).attr("AlbumName");
    //    var FeedChannelID = "0";
    //    var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
    //    if (CreateMode == "Page") {
    //        FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //    }
    //    if (ContributorCount == "1" || ContributorCount == "0") {
    //        $("#saved_item_add_screen").modal("open");
    //    }
    //    else {
    //        $("#saved_item_add_screenContributor").modal("open");
    //    }
    //    //var AlbumTypeID = $scope.AlbumTypeID;
    //    var AlbumTypeID = $(this).attr("AlbumTypeID");
    //    GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID);
    //    $(".SingleAlbumtitle").html(AlbumName);
    //    e.stopImmediatePropagation();
    //});


    //$(document).on("change", "#UpdateCollectionCoverPhoto", function () {
    //    var path = [];
    //    var extn = [];
    //    resizePhotos(this).then((response) => {
    //        for (var i = 0; i < $("#UpdateCollectionCoverPhoto").get(0).files.length; ++i) {
    //            path.push(URL.createObjectURL($("#UpdateCollectionCoverPhoto").get(0).files[i]));
    //            extn.push($("#UpdateCollectionCoverPhoto").get(0).files[i].name.split(".")[1]);
    //            $("#CollectionImage").attr("src", path[i]);
    //        }
    //        if (window.FormData !== undefined) {
    //            var fileUpload = $("#UpdateCollectionCoverPhoto").get(0);
    //            var FeedID = $("#UpdateCollectionCoverPhoto").attr("FeedID");
    //            var AlbumID = $("#UpdateCollectionCoverPhoto").attr("AlbumID");
    //            var files = fileUpload.files;
    //            var fileData = new FormData();
    //            var file_name = "";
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
    //                        crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", "0.0", "0");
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

    //    })
    //});

    //function UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/UpdateCrmFeedObjectTypeID",
    //        data: { FeedObjectTypeID: FeedObjectTypeID, FeedID: FeedID },
    //        async: false,
    //        success: function (response) {
    //        }
    //    })
    //}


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

    //-----------------------following------
    $(document).on("click", ".GetUserFollowings", function () {
        var OnlyPages = $(this).attr("OnlyPages"),
            OnlyGroups = $(this).attr("OnlyGroups"),
            OnlyWorkteams = $(this).attr("OnlyWorkteams"),
            OnlyPeople = $(this).attr("OnlyPeople");
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        if (ParticipantTypeID != "0") {
            var index = $scope.LoginUserFollowing.table1.findIndex(x => x.feedchannelparticiapnttypeid == ParticipantTypeID)
            $scope.SelectedFollowing = $scope.LoginUserFollowing.table1[index];
        }

        crm_get_feed_following(OnlyPages, OnlyGroups, OnlyWorkteams, OnlyPeople, "", "1", "20", "4");
    });

    function crm_get_feed_following(OnlyPages, OnlyGroups, OnlyWorkteams, OnlyPeople, SearchString, PageID, PageSize, RowNum, SortOption, Following, IgnoreSeeFirst) {
        if (!RowNum) {
            RowNum = 10000;
        }
        if (!SortOption) {
            SortOption = 1;
        }
        if (!Following && Following != 0) {
            Following = 1;
        }
        if (!IgnoreSeeFirst && IgnoreSeeFirst != 0) {
            IgnoreSeeFirst = 1;
        }
        $http.get("/workplace/crm_get_feed_following?OnlyPages=" + OnlyPages + "&OnlyGroups=" + OnlyGroups
            + "&OnlyWorkteams=" + OnlyWorkteams + "&OnlyPeople=" + OnlyPeople + "&SearchString=" + SearchString + "&PageID=" +
            PageID + "&PageSize=" + PageSize + "&RowNum=" + RowNum + "&SortOption=" + SortOption + "&Following=" + Following + "&IgnoreSeeFirst=" + IgnoreSeeFirst).then(function mySuccess(response) {
                $("#userprofilefollowing_more").attr("PageNo", PageID);
                refreshsuggested = 0;
                var obj = JSON.parse(response.data.ActionResult.result[0]);
                if (OnlyPages == "0" && OnlyGroups == "0" && OnlyWorkteams == "0" && OnlyPeople == "0") {
                    $scope.LoginUserFollowing = JSON.parse(response.data.ActionResult.result[0]);
                }
                else if (OnlyPages == "1" && OnlyGroups == "0" && OnlyWorkteams == "0" && OnlyPeople == "0") {

                    if (PageID == "1") {

                        $scope.LoginUserPageFollowing = obj;
                    }
                    else {
                        $scope.LoginUserPageFollowing.table2 = $scope.LoginUserPageFollowing.table2.concat(obj.table2);
                    }
                    if (obj.table2.length > 0) {
                        $scope.LoginUserPageFollowing.PageNo = PageID;
                    }
                }
                else if (OnlyPages == "0" && OnlyGroups == "1" && OnlyWorkteams == "0" && OnlyPeople == "0") {
                    if (PageID == "1") {
                        $scope.LoginUserGroupsFollowing = obj;
                    }
                    else {
                        obj = JSON.parse(response.data.ActionResult.result[0]).table2;
                        $scope.LoginUserGroupsFollowing.table2 = $scope.LoginUserGroupsFollowing.table2.concat(obj.table2);
                    }
                }
                else if (OnlyPages == "0" && OnlyGroups == "0" && OnlyWorkteams == "1" && OnlyPeople == "0") {
                    if (PageID == "1") {
                        $scope.LoginUserWorkteamsFollowing = obj;
                    }
                    else {
                        $scope.LoginUserWorkteamsFollowing.table2 = $scope.LoginUserWorkteamsFollowing.table2.concat(obj.table2);
                    }
                }
                else if (OnlyPages == "0" && OnlyGroups == "0" && OnlyWorkteams == "0" && OnlyPeople == "1") {
                    if (PageID == "1") {
                        $scope.LoginUserPeopleFollowing = obj;
                    }
                    else {
                        $scope.LoginUserPeopleFollowing.table2 = $scope.LoginUserPeopleFollowing.table2.concat(obj.table2);
                    }
                    if (obj.table2.length > 0) {
                        $scope.LoginUserPeopleFollowing.PageNo = PageID;
                    }
                }
            });
    }
    //-----------------------following------


    //$("#saveditem_recnet_see_all").scroll(function (e) {
    //    var windowheight = $(this).height();
    //    var documentheight = $(this).find(".RecentAllDivHeight").height();
    //    var scrolltop = $(this).scrollTop();
    //    var x = windowheight + scrolltop + 5;
    //    if (x == documentheight || x > documentheight) {
    //        $("#saveditem_recnet_see_all").addClass("bottomloader");
    //        var PageNo = $(".PageNo").last().attr("PageNo");
    //        PageNo = parseInt(PageNo) + 1;
    //        var FeedChannelID = $("#user_FeedChannelID").val();
    //        var Mode = $(".CreateCollectionSaved").attr("CreateMode");
    //        if (Mode == "Page") {
    //            FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //        }
    //        var AlbumTypeID = $scope.AlbumTypeID;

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
    //        var FeedChannelID = $("#user_FeedChannelID").val();
    //        var Mode = $(".CreateCollectionSaved").attr("CreateMode");
    //        if (Mode == "Page") {
    //            FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //        }
    //        var AlbumTypeID = $scope.AlbumTypeID;
    //        if (AlbumTypeID == undefined) {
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
    //        var FeedChannelID = $("#user_FeedChannelID").val();
    //        var Mode = $(".CreateCollectionSaved").attr("CreateMode");
    //        if (Mode == "Page") {
    //            FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //        }
    //        var AlbumTypeID = $scope.AlbumTypeID;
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
    //        var FeedChannelID = $("#user_FeedChannelID").val();
    //        var Mode = $(".CreateCollectionSaved").attr("CreateMode");
    //        if (Mode == "Page") {
    //            FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
    //        }
    //        var AlbumTypeID = $scope.AlbumTypeID;
    //        if (CountLoad == 0) {
    //            GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, PageNo, "10", "", "0");
    //            CountLoad = PageNo;
    //        }
    //        if (CountLoad != PageNo) {
    //            GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, PageNo, "10", "", "0");
    //            CountLoad = PageNo;
    //        }
    //        $("#selected_item_move").removeClass("bottomloader");
    //    } else {
    //        $("#selected_item_move").removeClass("bottomloader");
    //    }
    //});

    //Story Highlights
    var GetStories = 0;
   
    function crm_get_Feed_StoriesProfile(SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID) {
        $http.get("/workplace/crm_get_Feed_Stories_new?SelfStories=" + SelfStories + "&PageNo=" + PageNo + "&SearchID=" + SearchID +
            "&IgnoreHoursToKeepLive=" + IgnoreHoursToKeepLive + "&FeedChannelID=" + FeedChannelID + "&PageSize=" + PageSize +
            "&ListingID=" + ListingID + "&ActivityID=" + ActivityID).then(function mySuccess(response) {
                refreshsuggested = 1;
                if (FeedChannelID != "0") {
                    if (SelfStories == "1") {
                        if (IgnoreHoursToKeepLive == "0") {
                            $scope.LoginUser_Stories = $.parseJSON(response.data.ActionResult.result).table1;
                        }
                        else {
                            //$scope.Stories_Users = $.parseJSON(response.data.ActionResult.result).table;
                            $scope.LoginUserAll_Stories = $.parseJSON(response.data.ActionResult.result).table1;
                            $scope.User_single_Stories = $.parseJSON(response.data.ActionResult.result).table1;
                            
                            
                            $scope.Stories_Single_SearchID = $.parseJSON(response.data.ActionResult.result).table2[0].searchid;
                        }
                        
                    }
                    else {
                        //$scope.Stories_Users = $.parseJSON(response.data.ActionResult.result).table;

                        $scope.User_Stories = $.parseJSON(response.data.ActionResult.result).table1;
                        var PollFeedIDs = $.parseJSON(response.data.ActionResult.result).table;
                        $.each(PollFeedIDs, function (i) {
                            if (PollFeedIDs[i].activityid != "0") {
                                crm_get_feed_activitiesJson(PollFeedIDs[i].feedchannelid, PollFeedIDs[i].feedid, PollFeedIDs[i].activitytypeid, "0", i, "User");
                            }
                        })
                    }
                    var searchid = $.parseJSON(response.data.ActionResult.result).table2;
                    if (searchid != undefined && searchid.length > 0) {
                        $scope.Stories_SearchID = searchid[0].searchid;
                    }
                }
                else {
                    GetStories = 0;
                    $scope.User_single_Stories = [];
                    $scope.Stories_Single_SearchID = [];
                    //$scope.Stories_Users = $.parseJSON(response.data.ActionResult.result).table;
                    $scope.User_single_Stories = $.parseJSON(response.data.ActionResult.result).table1;
                    $scope.Stories_Single_SearchID = $.parseJSON(response.data.ActionResult.result).table2[0].searchid;
                }
                setTimeout(function () {
                    //$(".tabs").tabs();
                    dom_pxvalue();
                    screenlavel();
                    
                }, 700);
                
            });
    }
    crm_get_Feed_StoriesProfile("1", "1", "0", "1", $("#user_FeedChannelID").val(), "40", 0, 0);
    $(document).on("click", ".get_UserSingleStoriesProfile", function () {
        var FeedID = $(this).attr("FeedID");

        if ($scope.User_single_Stories.length > 0) {
            $("#myuploadstoryslider_single").modal("open");
            if ($(".StoryActiveByFeed[FeedID='" + FeedID + "']").length > 0) {
                $(".StoryActiveByFeed").removeClass("screenbox-active");
                $(".StoryActiveByFeed[FeedID='" + FeedID + "']").addClass("screenbox-active");
            }
        }
        else {
            M.toast({ html: "No story available." }, 1000);
            setTimeout(function () {
                $("#toast-container").remove();
            }, 1000)
        }

    });

    $(document).on("click", ".FeedInsights", function () {
        var FeedID = $(this).attr("FeedID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        SingleFeed_Insights(LoginFeedChannelID, FeedID, "28");
    });
    function SingleFeed_Insights(LoginFeedChannelID, FeedID, InsightDays) {
        $http.get("/workplace/crm_get_feed_Insights?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedID=" + FeedID + "&InsightDays=" + InsightDays).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            
                $scope.FeedReach = Data.table[0];
                $scope.FeedViews = Data.table1[0];
                $scope.FeedLikes = Data.table2[0];
                $scope.FeedComments = Data.table3[0];
                $scope.FeedShares = Data.table4[0];
                $scope.FeedEngagements = Data.table5[0];
                $scope.FeedTotal = Data.table6[0];           

        });
    }
    $(document).on("click", ".ReportUser", function () {
        var ActionType = "Insert";
        var FeedChannelID = urlParam("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedReportReasonID = $(".SubReasons:checked").attr("FeedReportReasonID");
        var FeedReportSubReasonID = $(".SubReasons:checked").attr("FeedReportSubReasonID");
        crm_insert_feed_reportFeed(ActionType, "0", FeedChannelID, LoginFeedChannelID, FeedReportReasonID, FeedReportSubReasonID, "");
    });
    $(document).on("click", ".BindReportReason", function () {
        var From = $(this).attr("From");
        if (From == "Feeds") {
            $(".ReportHeader1").html("Report Post to Admins");
            $(".ReportHeader2").html("Let the admins know what's wrong with this post. No one else will see your name or the content of this report.");
        }
        else if (From == "PendingPost") {
            $(".ReportHeader1").html("Decline and Report post");
            $(".ReportHeader2").html("If someone  is in  immediate danger,get help before reporting to Grapevine. Don't wait");
        }
        var ActionType = "Get Reasons";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_insert_feed_reportFeed(ActionType, "0", "0", LoginFeedChannelID, "0", "0", "");
        $scope.ReportSubReason = [];
    });
    $(document).on("click", ".BindReportSubReason", function () {
        var FeedReportReasonID = $(this).attr("FeedReportReasonID");
        var FeedReportReasonText = $(this).attr("FeedReportReasonText");
        var ActionType = "Get SubReasons";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        //$(".ReportListText").html(" " + FeedReportReasonText);
        crm_insert_feed_reportFeed(ActionType, "0", "0", LoginFeedChannelID, FeedReportReasonID, "0", "");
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
                $("#ReportUserNext").modal("close");
                $("#ReportUser").modal("close");
            }
        });
    }

    $(document).on("click", ".ShareProfile", function (e) {
        var GrpvShareobj = "";
        GrpvShareobj = { title: 'Profile', text: "", url: Url }
        GrpvShare(GrpvShareobj);
    });
    function crm_feed_remove_searchResults(SearchID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_remove_searchResults",
            data: { SearchID: SearchID },
            async: false,
            success: function (response) {

            }
        })
    }
    $(document).on("click", ".SelectSharePostToEntities", function () {
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        var ParticipantName = $(this).attr("ParticipantName");
        var From = $(this).attr("From");
        var FeedID = $("#SharePost").attr("FeedID");
        if (From == "Privacy") {
            $("a[href='#Destination']").html(ParticipantName);
        }
        else {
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
        GetAllSharePostToEntities(ParticipantTypeID, ParticipantName, From);
    });
    function GetAllSharePostToEntities(ParticipantTypeID, ShareToPostHeader, From) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetSharePostToEntities",
            data: { ParticipantTypeID: ParticipantTypeID, Type: From },
            async: false,
            success: function (response) {
                if (From == "Share") {
                    $("#ShareToEntity").html(response);
                }
                else {
                    $("#SharePostToEntities").html(response);
                    $("#ShareToPostHeader").html(ShareToPostHeader);
                }
            }
        })
    }
    $(document).on("change", ".FriendsExcept", function () {
        if ($(".FriendsExcept:checked").length > 0) {
            $(".tooltipped").html("<i class='material-icons  rectbadge-icon'>people</i> Friends; except:" + $($(".FriendsExcept:checked")[0]).attr("fname"));
            $(".SpecificFriends").removeAttr("checked");
            $(".SpecificFriends").prop("checked", false);
            $(".CustomList").removeAttr("checked");
            $(".CustomList").prop("checked", false);
            $(".ShareGroupPrivacyType").removeAttr("checked");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='5']").prop("checked", true);
        }
        else {
            $(".ShareGroupPrivacyType").removeAttr("checked");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='4']").prop("checked", true);
        }

    });
    $(document).on("change", ".SpecificFriends", function () {
        if ($(".SpecificFriends:checked").length > 0) {
            if ($(".SpecificFriends:checked").length == 1) {
                $(".tooltipped").html("<i class='material-icons  rectbadge-icon'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname"));
            }
            else if ($(".SpecificFriends:checked").length == 2) {
                $(".tooltipped").html("<i class='material-icons  rectbadge-icon'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname") + " and " + $($(".SpecificFriends:checked")[1]).attr("fname"));
            }
            else if ($(".SpecificFriends:checked").length > 2) {
                $(".tooltipped").html("<i class='material-icons  rectbadge-icon'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname") + " and " + $($(".SpecificFriends:checked")[1]).attr("fname"));
            }
            $(".CustomList").removeAttr("checked");
            $(".CustomList").prop("checked", false);
            $(".FriendsExcept").removeAttr("checked");
            $(".FriendsExcept").prop("checked", false);
            $(".ShareGroupPrivacyType").removeAttr("checked");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='6']").prop("checked", true);
        }
        else {
            $(".ShareGroupPrivacyType").removeAttr("checked");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='4']").prop("checked", true);
        }

    });
    $(document).on("change", ".CustomList", function () {
        if ($(".CustomList:checked").length > 0) {
            $(".tooltipped").html("<i class='material-icons  rectbadge-icon'>people</i> Custom List");
            $(".FriendsExcept").removeAttr("checked");
            $(".FriendsExcept").prop("checked", false);
            $(".SpecificFriends").removeAttr("checked");
            $(".SpecificFriends").prop("checked", false);
            $(".ShareGroupPrivacyType").removeAttr("checked");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='8']").prop("checked", true);
        }
        else {
            $(".ShareGroupPrivacyType").removeAttr("checked");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='4']").prop("checked", true);
        }
    });
    $(document).on("change", ".ShareGroupPrivacyType", function () {
        $(".ShareGroupPrivacyType").removeAttr("checked");
        $(this).attr("checked", true);
    });
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    $(document).ready(function () {
        //$(".pageloader").addClass("showloader");
        setTimeout(function () {
            $(".pageloader").removeClass("showloader");
            $("#allfeeds").attr("style", "display:block!important");
            $("body").attr("style", "overflow:scroll");
        }, 3000)
    });
    $(document).on("click", "#backtohome", function () {
        var backurl = urlParam("backpage");
        $(".pageloader").addClass("showloader");
        var inputlength = $(".SearchID").length;
        var SearchID = $(".SearchID")[inputlength - 1];

        SearchID = $(SearchID).val();
        crm_feed_remove_searchResults(SearchID);
        if (backurl != '' && backurl != null) {
            window.location.href = backurl.replace(/~/g, "&").replace(/!/g, "&");
        }
        else {
            window.location.href = "/workplace/Index";
        }
    });
    $(document).on("click", ".gotoEdituser", function () {
        var inputlength = $(".SearchID").length;
        var SearchID = $(".SearchID")[inputlength - 1];
        SearchID = $(SearchID).val();
        crm_feed_remove_searchResults(SearchID);
        window.location.href = "https://m.oxyzenhomes.com/Web/Edit_User_Profile?ContactID=" + urlParam("Contact_ID") + "&WebsiteID=9&PrevPage=" + window.location.href.replace(/&/g, "!").replace(/!/g, "~");
    });

    //Map
    var infowindow;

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
    function initializeMap(lat, long) {
        try {
            var mapOptions = {
                zoom: 14,
                center: new google.maps.LatLng(lat, long),
                mapTypeId: google.maps.MapTypeId.ROADMAP,
                radius: 1500,
            };
            infowindow = new google.maps.InfoWindow();
            setTimeout(function () {

                if (document.getElementById('map_canvas') != null) {
                    mapPage = new google.maps.Map(document.getElementById('map_canvas'), {
                        center: { lat: parseFloat(lat), lng: parseFloat(long) },
                        zoom: 13
                    });
                    $('<div />').addClass('centerMarker').appendTo(mapPage.getDiv())
                        //do something onclick
                        .click(function () {
                            var that = $(this);
                            if (!that.data('win')) {
                                that.data('win', new google.maps.InfoWindow({
                                    content: 'this is the center'
                                }));
                                that.data('win').bindTo('position', mapPage, 'center');
                            }
                            that.data('win').open(mapPage);
                        });
                    google.maps.event.addListener(mapPage, 'dragend', function () {
                        var Latitude = mapPage.getCenter().lat();
                        var Longitude = mapPage.getCenter().lng();
                        if (Longitude != undefined) {
                            $("#Latitude").attr("Latitude", Latitude);
                            $("#Longitude").attr("Longitude", Longitude);
                            DragLocation(Latitude, Longitude);
                        }
                    });
                }
                if (document.getElementById('PageLocation') != null) {
                    map = new google.maps.Map(document.getElementById('PageLocation'), mapOptions);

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
                if (document.getElementById('map_job') != null) {
                    map2 = new google.maps.Map(document.getElementById('map_job'),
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
                }
            }, 3000)
        }
        catch (ex) {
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
                var Pincode = result[0].pincode;
                var CityLocalityName = CityName;
                if (LocalityName != "" && LocalityName != undefined) {
                    CityLocalityName = LocalityName + " , " + CityName;
                }
                if ($("#MyBuyPreferencese_page").hasClass("open")) {
                    $(".DefaultAddress").html(Formatted_address);
                    $(".DefaultAddress").attr("Latitude", Latitude);
                    $(".DefaultAddress").attr("Longitude", Longitude);
                    $(".DefaultAddress").attr("PlaceID", PlaceID);
                    $(".DefaultAddressMap").attr("Latitude", Latitude);
                    $(".DefaultAddressMap").attr("Longitude", Longitude);
                }
                else if ($("#ProjectAdd_EditForm1").hasClass("open")) {
                    $("#AddForm_Site_Address").val(Formatted_address);
                    $("#AddForm_Site_Address").attr("Latitude", Latitude);
                    $("#AddForm_Site_Address").attr("Longitude", Longitude);
                    $("#AddForm_Site_Address").attr("PlaceID", PlaceID);
                    $("#AddForm_Pincode").val(Pincode);
                }
                else {
                    $scope.Main_LocalityID = LocalityID;
                    $scope.Main_LocalityName = LocalityName;
                    $(".RealStateAddress").attr("LocalityID", LocalityID);
                    $(".RealStateAddress").attr("CityID", CityID);
                    $(".RealStateAddress").attr("CityName", CityName);
                    $(".FilterLocationCityID").attr("CityID", CityID);
                    $(".FilterLocationCityName").html(CityName);
                    $scope.FilterCityID = CityID;
                    $(".RealStateAddress").html(Formatted_address);
                    $(".City_Locality").html(CityLocalityName);
                    $(".HomesCity").html(CityName);
                }



            }
        })
    }
    //Map End

    $scope.ode_insert_social_media = function () {
        $scope.SocialMediaOtherAccountsAdd = "0";
        $http.get("/workplace/ode_insert_social_media").then(function mySuccess(response) {
            $scope.BindSocialMediaList = $.parseJSON(response.data.ActionResult.result);


        });

    }
    $scope.SaveSocialMedia = function (ActionType) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var Social_Media_Id = 0;
        var IsConnect = 1;
        var Contact_Social_Media_URL = "";
        if (ActionType == "Delete") {
            Social_Media_Id = this.x.social_media_id;
        }
        else if (ActionType == "Insert") {
            Social_Media_Id = $scope.main_model.social_media_id;
            Contact_Social_Media_URL = $scope.main_model.contact_social_media_url;
        }
        var Contact_Social_Media_ID = "";
        var Contact_Social_Media_Name = "";
        var SocialMediaSystemID = "";

        //Contact_Social_Media_ID = "harshit.rastogi23@yahoo.com";
        //Contact_Social_Media_Name = "Harshit Rastogi";
        //SocialMediaSystemID = "8646022225513903";

        $http.get("/workplace/Insert_SocialMediaContact?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&Social_Media_Id=" + Social_Media_Id
            + "&IsConnect=" + IsConnect + "&Contact_Social_Media_URL=" + Contact_Social_Media_URL + "&Contact_Social_Media_ID=" + Contact_Social_Media_ID
            + "&Contact_Social_Media_Name=" + Contact_Social_Media_Name + "&SocialMediaSystemID=" + SocialMediaSystemID).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    $scope.UserMediaList = $.parseJSON(response.data.ActionResult.result);
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.SaveSocialMedia("Get");
                }
            });
    }

});