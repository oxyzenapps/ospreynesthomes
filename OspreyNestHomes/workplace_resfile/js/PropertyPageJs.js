
var Is_pageLoaded = false;
var chatMessageChannel = "";
var LocationSearch;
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
var app = angular.module("Property", ['angular.filter']).config([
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
app.controller("PropertyPage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    var customer_applicant = $("#customer_applicant").val();
    var IsBrowser = false;
    var LoggedIn = 0;
    var SecondPartCount = 0;
    var PageScrollListing = 0;

    $scope.ProjVediosIndex = 0;

    var filterparameter = [];
    var parameter1 = [];
    var parameter2 = [];
    var Latitude = "";
    var Longitude = "";
    var full_Address = "";
    var user_address = "";
    var user_name = "";
    $scope.T_Pic = "/workplace_resfile/images/transparent_img.png";
    $scope.P_Pic = "../workplace_resfile/images/icons/picture.png";
    
    var infowindow;
    function LoadAllPartials() {
        loadGoogleChartsAPI();
        SingleUserStoriesPartial();
        FeedPopUps();
    }
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        var GoogleApiKey = $("#GoogleApiKey").val();
        if (GoogleApiKey) {
            script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000";
            script.type = "text/javascript";
            document.getElementsByTagName("head")[0].appendChild(script);
        }
    }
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
    function SingleUserStoriesPartial() {
        if (customer_applicant) {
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
    }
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
                basicModal($("#feedrefresh").find(".modal"));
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
                basicModal($(".AppendPartial[PageName='" + PageName + "']").find(".modal"));
                if (PageName == "_RealStatePopups") {
                    setTimeout(function () {
                        ScrollLoaded();
                        $(".tabs").tabs();
                    }, 1000);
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
    function getMobileOperatingSystem() {
        var userAgent = navigator.userAgent || navigator.vendor || window.opera;
        if (/windows/i.test(userAgent)) {
            IsBrowser = true;
            $("#AndroidAppLink").parent().removeClass("hide");
        }
        if (/linux/i.test(userAgent)) {
            IsBrowser = true;
            $("#AndroidAppLink").parent().removeClass("hide");
        }
        if (/android webview/i.test(agent)) {
            IsBrowser = false;
            $("#AndroidAppLink").parent().addClass("hide");
        }
        if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
            IsBrowser = true;
            $("#AndroidAppLink").parent().removeClass("hide");
        }
    }
    $scope.SingleSaleProperty = function (PropertyID, FeedID, ListingID, FeedChannelID, Lattitude, Longitude, SaleListingID) {
        if (!FeedID) {
            FeedID = "0";
        }
        if (!ListingID) {
            ListingID = "0";
        }
        if (!FeedChannelID) {
            FeedChannelID = "0";
        }
        if (!Lattitude) {
            Lattitude = "0";
        }
        if (!Longitude) {
            Longitude = "0";
        }
        if (!SaleListingID) {
            SaleListingID = "0";
        }
        if (!PropertyID) {
            M.toast({ html: "Error Occured." }, 1000);
            return false;
        }
        $http.get("/workplace/SingleSalePropertyNew?Property_id=" + PropertyID + "&FeedID=" + FeedID + "&SaleListID=" + SaleListingID).then(function mySuccess(response) {
            $scope.SingleProp = response.data;
            $scope.PropertyID = PropertyID;
            if ($scope.SingleProp.PreferredEditWizard == "Sale Commercial Wizard") {
                $scope.PropertyCommercial_Data(PropertyID);
            }
            $scope.SingleProp.FeedID = FeedID;
            $scope.SingleProp.ListingID = ListingID;
            $scope.SingleProp.FeedChannelID = FeedChannelID;
            $scope.SingleProp.ProjectAmenities = $scope.SingleProp.Amenities.filter(x => x.FeatureCategoryID == "1");
            $scope.SingleProp.InternalAmenities = $scope.SingleProp.Amenities.filter(x => x.FeatureCategoryID == "2");
            $scope.SingleProp.BuildingAmenities = $scope.SingleProp.Amenities.filter(x => x.FeatureCategoryID == "3");
            setTimeout(function () {
                dom_pxvalue();
                matcarousel($("#SinglePageImageslider"));
            }, 1000)
            if (!Lattitude || Lattitude =="0") {
                Lattitude = $scope.SingleProp.Lattitude;
                Longitude = $scope.SingleProp.Longitude;
            }
            $(".ShareLocation").attr("Url", "intent://ShareToAnother&https://maps.google.com/?q=" + Lattitude + "," + Longitude + "#Intent;scheme=https;");
            initializeMap(Lattitude, Longitude);
        });
    }
    $scope.SingleSaleProperty(urlParam("PropertyID"), urlParam("FeedID"), urlParam("ListingID"), urlParam("FeedChannelID"), urlParam("Lattitude"), urlParam("Longitude"), urlParam("SaleListingID"));
    $scope.AddToCollection = function (FeedID, FeedChannelID, AlbumTypeID, Mode) {
        var val = TrueCallerCheck();
        if (val) {
            var User_FeedChannelID = $("#user_FeedChannelID").val();
            if (!FeedChannelID) {
                FeedChannelID = User_FeedChannelID;
            }
            if (!AlbumTypeID) {
                AlbumTypeID = $scope.AlbumTypeID;
            }
            $rootScope.CollectionFeedID = FeedID;
            $rootScope.CollectionFeedChannelID = FeedChannelID;
            $rootScope.CollectionMode = Mode;
            $rootScope.AlbumTypeID = AlbumTypeID;
            Homes_crm_get_feed_album_types(AlbumTypeID);
            $("#selected_item_move").modal("open");
            $("#selected_item_move").attr("SaveItem", "Add");
            $("#saveditem_recnet_more_option").attr("FeedID", FeedID);
            $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
            if (Mode == "Buy" || Mode == "Project" || Mode == "Rent" || Mode == "MyRent" || Mode == "SingleProp") {
                $(".ShowHideCity").removeClass("hide");
            }
        }
    }
    function getMobileOperatingSystem() {
        var userAgent = navigator.userAgent || navigator.vendor || window.opera;
        if (/windows/i.test(userAgent)) {
            IsBrowser = true;
            $("#AndroidAppLink").parent().removeClass("hide");
        }
        if (/linux/i.test(userAgent)) {
            IsBrowser = true;
            $("#AndroidAppLink").parent().removeClass("hide");
        }
        if (/android webview/i.test(agent)) {
            IsBrowser = false;
            $("#AndroidAppLink").parent().addClass("hide");
        }
        if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
            IsBrowser = true;
            $("#AndroidAppLink").parent().removeClass("hide");
        }
    }
    function GetLoginInfo(RequestID) {
        setTimeout(function run() {
            if (LoggedIn == 0) {
                $.ajax({
                    type: "GET",
                    url: "/workplace/InsertToken",
                    data: { RequestID: RequestID, Access_Token: "", EndPoint_Url: "", ActionType: "Get" },
                    async: false,
                    success: function (response) {
                        $.ajax({
                            type: "GET",
                            url: "/workplace/GetLoginInfo",
                            async: false,
                            success: function (response) {
                                if (response.length > 0) {
                                    var loginInfo = response.loginInfo;
                                    if (loginInfo[0].name != "") {
                                        LoggedIn = 1;
                                        window.location.reload();
                                    }
                                    else {
                                        setTimeout(run, 1000);
                                    }
                                }
                            }
                        })
                    }
                })

            }
            else {
                LoggedIn = 0;
                setTimeout(run, 100);
            }
        }, 100)
    }
    function generate_code(n) {
        var add = 1, max = 12 - add;

        if (n > max) {
            return generate(max) + generate(n - max);
        }

        max = Math.pow(10, n + add);
        var min = max / 10;
        var number = Math.floor(Math.random() * (max - min + 1)) + min;

        return ("" + number).substring(add);
    }
    function TrueCallerCheck() {
        if (!customer_applicant) {
            if (IsBrowser) {
                var resuestNonce = generate_code(9);
                var url = "truecallersdk://truesdk/web_verify?type=btmsheet&requestNonce=" + resuestNonce +
                    "&partnerKey=UV2Nh46ca3a524e854186b960d12b4fb311e8&partnerName=Grapevine1&lang=en&title=Test";
                window.location = url;
                setTimeout(function () {
                    if (document.hasFocus()) {
                        $("#UserLoginPopup").modal("open");
                    } else {
                        LoggedIn = 0;
                        GetLoginInfo(resuestNonce);
                    }
                }, 600);
            }
            else {
                setTimeout(function () {
                    $("#UserLoginPopup").modal("open");
                }, 100);
            }
            return false;
        }
        else {
            return true;

        }
    }
    $rootScope.GetAllAlbums = function (AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum,
        Longitude, Latitude, GlobalLocation, CityID, LocalityID) {
        if (FeedChannelID == "0") {
            FeedChannelID = urlParam("FeedChannelID");
            if (FeedChannelID == null || FeedChannelID == "null" || FeedChannelID == "") {
                FeedChannelID = $("#user_FeedChannelID").val();
            }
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
        if (!IncludePublicAlbum) {
            IncludePublicAlbum = "0";
        }
        if (!ExcludeMediaAlbum) {
            ExcludeMediaAlbum = "0";
        }
        if (!GlobalLocation) {
            GlobalLocation = "0";
        }
        if (!Longitude) {
            Longitude = "";
            Latitude = "";
        }
        if (!CityID) {
            CityID = "0";
            LocalityID = "0";
        }
        $http.get("/workplace/GetAllAlbums?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName +
            "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum +
            "&ExcludeMediaAlbum=" + ExcludeMediaAlbum + "&Longitude=" + Longitude + "&Latitude=" + Latitude + "&GlobalLocation=" + GlobalLocation + "&CityID=" + CityID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
                if (AlbumMode == "1") {
                    if (AlbumTypeID == "1") {
                        $scope.AlbumDetails = response.data._AlbumDetails;
                    }
                    else {
                        if (PageID == "1") {
                            $scope.SavedItemDetails = response.data._AlbumDetails;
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
                    }
                    else {
                        if (PageID == "1") {
                            $scope.SavedItemRecents = response.data._AllPhotosAndUploads;
                        }
                        else {
                            $scope.SavedItemRecents = $scope.SavedItemRecents.concat(response.data._AllPhotosAndUploads);
                        }
                    }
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
                    else {
                        if (PageID == "1") {
                            $scope.GetAllCollectionSingle = response.data;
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

    function Homes_crm_get_feed_album_types(AlbumTypeID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_get_feed_album_types",
            data: { AlbumTypeID: AlbumTypeID },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    Line1 = "Add to new " + response[response.length - 1].AlbumTypes + " Collection";
                    $(".TypeofMovedItem").html(Line1);
                    Line2 = "Create  a new private " + response[response.length - 1].AlbumTypes + " Collection";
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

    $scope.PropertyCommercial_Data = function (PropertyID) {
        $http.get("/workplace/PropertyCommercial_Data?PropertyID=" + PropertyID).then(function mySuccess(response) {
            var CapObj = $.parseJSON(response.data.ActionResult.result[0]);
            var LeasedObj = $.parseJSON(response.data.ActionResult.result[1]);
            var LocObj = $.parseJSON(response.data.ActionResult.result[2]);
            $scope.FloorWiseData = $.parseJSON(response.data.ActionResult.result[3]);
            if (CapObj.length > 0) {
                $scope.CapacityData = CapObj[0];
            }
            if (LeasedObj.length > 0) {
                $scope.LeasedData = LeasedObj[0];
            }
            if (LocObj) {
                if (LocObj.table.length > 0) {
                    $scope.LocationHubData = LocObj.table[0];
                }
                if (LocObj.table1.length > 0) {
                    $scope.SuitableForData = LocObj.table1[0].column1;
                }
                if (LocObj.table2.length > 0) {
                    $scope.LocationNearData = LocObj.table2[0].column1;
                }
            }
        });
    }


    //add Media
    $(document).on("click", ".SetValueMedia", function () {
        var FeedID = $(this).attr("FeedID");
        var ListingId = $(this).attr("ListingId");
        $("#UploadPics").attr("FeedID", FeedID);
        $("#UploadPics").attr("ListingId", ListingId);
        $("#SendImages").attr("ListingId", ListingId);
        $("#PostSpinVideo").attr("ListingId", ListingId);
    });
    $(document).on("change", "#UploadPics", function () {
        var name = [];
        var path = [];
        $(".BigImageShow").html("");
        $(".sliderimgshow").html("");
        var id = $(this).attr("id");
        resizePhotos(this).then((response) => {
            $("#SendImages").attr("UploadTo", "Story");

            var files = $("#" + id).get(0).files;
            for (var i = 0; i < files.length; ++i) {
                name.push(files[i].name);
                path.push(URL.createObjectURL(files[i]));
                draimgbig(URL.createObjectURL(files[i]));
                if (i == 0) {
                    $(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
                }
                $(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");

                $(".showon_galleryimgscreen > img:first-child").addClass("active");
            }
            $("#SendImages").attr("UploadTo", "Photo");
            var FeedID = $("#" + id).attr("FeedID");
            var ListingId = $("#" + id).attr("ListingId");
            $("#SendImages").attr("ListingId", ListingId);
            $("#SendImages").attr("FeedID", FeedID);
            basicModal($("#gallerysendpick"), "open");
        });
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
        var ListingID = "0";
        if (UploadTo == "Audio" || UploadTo == "Photo") {
            //FeedID = $(this).attr("FeedID");
            FeedChannelID = User_FeedChannelID;
            TextMessage = "";
            FeedVisibilityID = "3";
            FeedByContactid = $("#customer_applicant").val();
            pubnubchannel = "";
            isPosted = "0";
            ListingID = $(this).attr("ListingId");
        }
        var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
        var isPosted = "1";
        if (UploadTo == "Story" || UploadTo == "StoryWithMusic") {
            FeedChannelID = User_FeedChannelID;
            TextMessage = "";
            FeedVisibilityID = "7";
            FeedByContactid = $("#customer_applicant").val();
            pubnubchannel = "";
            isPosted = "0";
        }


        crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", ListingID, CustomListID, FeedID, isPosted);

        var url = uploadfiles(FeedID, FeedChannelID, "Image", pubnubchannel);
        crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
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
    });
    function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID, IsPosted) {
        return new Promise((resolve) => {
            var Link = FormatText;
            if (FeedObjectTypeID == "15") {
                FormatText = "";
            }
            $.ajax({
                type: "POST",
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
        var ListingID = "0";
        //if (UploadTo == "Story") {
        FeedChannelID = User_FeedChannelID;
        TextMessage = "";
        FeedVisibilityID = "7";
        FeedByContactid = $("#customer_applicant").val();
        pubnubchannel = "";
        isPosted = "0";
        ListingID = $scope.ListingIDLogin;
        //}
        crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
            Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", ListingID, CustomListID, FeedID, isPosted);

        //if (UploadTo == "Story") {
        crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
        //}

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
    function GetAllMessages(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, type) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllMessages",
            data: { FeedChannelID: FeedChannelID, SearchID: SearchID, PageNo: PageNo, SearchString: SearchString, CustomFriendListID: CustomFriendListID, FeedID: FeedID },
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
                setTimeout(function () {
                    seemoretext()
                    dom_pxvalue();
                    $('.materialboxed').materialbox();
                }, 500)
            }
        })

        return result;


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
                    fileUpload = $("#UploadPics").get(0);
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
                        if (uploadto == "Audio") {
                            var ListingId = $("#SendImages").attr("ListingId");
                            UploadAudioStory(FeedID, url, "0", ImageFileLength);
                            UpdateTheJobActivityDetails(FeedID, ListingId);
                        }
                        if (uploadto == "Photo") {
                            UpdateTheJobActivityDetails(FeedID, ListingId);
                        }
                    });

                    $(".pageloader").removeClass("showloader");
                    var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
                    var isBlocked = $("#SendMessage").attr("isBlocked");
                    var msgtype = "";
                    if (pubnubchannel == "") {
                        $("#gallerysendpick").modal("close");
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
                success: function (response) {

                }
            });
            resolve(true);
        })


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
        var File = new Blob([arr], { type: 'image/png' });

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
    $(document).on("click", ".ScrollTop", function () {
        $("#singlepropertyTop").scrollTop(0);
    });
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

        crm_insert_feed_object(FeedID, OutPutVideopath, "0.0", "2", "13", duration, "1", "0", "", "", "0", "", "", AudioObjectID, "");

        var BacthFileName = "SPINAUDIO.bat";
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
                $("#previewscreen").modal();
                $("#previewscreen").modal('open');
                $(".UploadTrimmedVideo").css({ "z-index": "9" });
            }

        }
    });
    $(document).on("click", ".SetListingfeed", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        get_LoginUser_detail(FeedChannelID);
        GetAllHashTags("0", "", "100317", "1", "20", 0, 0);
        crm_insert_feed_media_user_settings("Get Settings", FeedChannelID, "0", "0", "50");

    });
    //scroll in Function ScollLoaded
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
                if (UploadTo == "Story") {
                    crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
                }
                Crm_update_Feed_string(FeedID);
                $(".FileProgressInPerc").css({ "width": "100%" });
                $(".FileProgressInPerc_").html("100%");
                $(".FileProgress[progresstype='Loading']").addClass("d-none");
                $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                $(".FileProgress[progresstype='Error']").addClass("d-none");
                $(".pageloader").removeClass("showloader");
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
                var OutPutVideopath = "/" + FeedID + "/SPIN-" + Filename + ".mp4";
                var VideoHLSPath = "/" + FeedID + "/" + Filename + ".m3u8";
                var VideoMPDPath = "/" + FeedID + "/" + Filename + ".mpd";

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
                var ffmpeg_path = $rootScope.CDN_PATH + $rootScope.ffmpegpath;
                var BatchFileParametres = '"' + ffmpeg_path + '"' + ' ' + '"' + VideoStartPoint + '"' + ' ' + '"' + VideoDuration + '"' + ' ' + '"' + $rootScope.CDN_PATH + '\\grapevine.work\\' + FeedID + '"' + ' ' + '"' + Filename + '.mp4"' + ' ' + '"' + AudioStartPoint + '"' + ' ' + '"' + AudioDuration + '"' + ' ' + '"' + audioPath + '"' + ' ' + '"' + ObjectID + '"';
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
                $("#grapevine_camera").modal();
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
        $("#SendImages").attr("UploadTo", "Audio");
        var Image = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Photo");
        Image = $scope.SingleAudio._FeedObjectFilePath[Image].FeedObjectFilePath;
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
        draimgbig(path);
        $(".showon_galleryimgscreen").html("");
        $(".showon_galleryimgscreen").append("<img src='" + path + "' org_src='" + path + "' class='galleryimgscreen waves-effect'>");

        $(".showon_galleryimgscreen > img:first-child").addClass("active");
        $("#gallerysendpick").modal("open");

        storysongscreen(Image, FeedText, Artist);
    });
    $(document).on("click", ".GetAllAudioFeeds", function () {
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
        $("#grapevine_camera").modal();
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
    //add media end
    var RecentLat = "";
    var RecentLong = "";
    //$(document).on("click", ".OpenMapDefault", function (e) {
    $scope.OpenMap_Essential = function (From) {
        var Locality = "";
        var City = "";
        $(".Map_Call,.Map_ProjCall").addClass("hide");
        if (From == "Project List") {
            $(".Map_ProjCall").removeClass("hide");
            var Data = $scope.SLP_Obj;
            $scope.Map_Project_id = Data.project_id;
            $scope.Map_ProjectTypeID = Data.projecttypeid;
            $scope.Map_Name = Data.Name;
            RecentLat = Data.Lattitude;
            RecentLong = Data.Longitude;
            Locality = Data.locality_name;
            City = Data.district_name;
        }
        else if (From == "Project") {
            $(".Map_ProjCall").removeClass("hide");
            var Data = this.Proj._PropertyDetail1[0];
            $scope.Map_Project_id = Data.Project_id;
            $scope.Map_ProjectTypeID = Data.ProjectTypeID;
            $scope.Map_Name = Data.Name;
            RecentLat = Data.Lattitude;
            RecentLong = Data.Longitude;
            Locality = Data.locality_name;
            City = Data.City_Name;
        }
        else if (From == "Property") {
            var Data = this.SingleProp;
            $scope.Map_Name = Data.PropertyTitle;
            RecentLat = Data.Lattitude;
            RecentLong = Data.Longitude;
            Locality = Data.locality_name;
            City = Data.Cityname;
            $(".Map_Call").removeClass("hide");
            $(".Map_Call").attr("FeedChannelID", Data.FeedChannelID);
            $(".Map_Call").attr("Mobile", Data.mobile);
            $(".Map_Call").attr("PropertyTitle", Data.PropertyTitle);
            $(".Map_Call").attr("ListingID", Data.ListingID);
        }
        if (RecentLat != "" && RecentLat != null && RecentLat != undefined) {
            $(".LocationEssentialShowHide").addClass("hide");
            $(".LocationEssential").html(Locality + "," + City);
            $(".ShareLocation").attr("Url", "intent://ShareToAnother&https://maps.google.com/?q=" + RecentLat + "," + RecentLong + "#Intent;scheme=https;");
            //initializeMap(RecentLat, RecentLong);
            BindIDMap("DefaultMapShow");
        }
        else {
            $("#SinglePageMapLocation").modal("close");
        }
    }
    function BindIDMap(MapID) {
        var mapOptions = {
            zoom: 13,
            center: new google.maps.LatLng(RecentLat, RecentLong),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,
        };
        if (document.getElementById(MapID) != null) {
            map = new google.maps.Map(document.getElementById(MapID),
                mapOptions);
            var marker = new google.maps.Marker({
                map: map,
                position: new google.maps.LatLng(RecentLat, RecentLong),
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
    $scope.SingleProjectPage = function(Project_id) {
        $('#gravine_browser').modal();
        setTimeout(function () {
            $("#gravine_browser").modal("open");
        }, 100);
        $("iframe[name=gravine_browser]").attr("src", "/Home/Projects?ProjectID=" + Project_id + "&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".SingleProjectPageBack");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $("#gravine_browser").modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    $scope.SingleOfferMess = function () {
        var Message = this.SingleProp.OfferMessage;
        if (Message == "" || Message == null) {
            Message = "No ongoing offers at present.";
        }
        $(".OfferMessageHtml").html(Message);
    }
    $(document).on("click", ".setValuesQuestion", function () {
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".AskNowQuestion").attr("ListingID", ListingID);
        $(".AskNowQuestion").attr("PropertyTitle", PropertyTitle);
        $(".AskNowQuestion").attr("FeedChannelID", FeedChannelID);
    });
    $(document).on("click", ".ResponseSiteVisit", function () {
        var ResponseStatusID = "26";//Site Visit Requested
        var ListingID = $(this).attr("ListingID");
        var Starred = "0";
        var ResponseText = "";
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponse(ListingID, ResponseStatusID, PropertyTitle, ResponseText, Starred, "", "Site Visit");
        M.toast({ html: "Your request for site visit has been sent." }, 1000);
    });
    function SaveUserResponse(ListingID, ResponseStatusID, PropertyTitle, ResponseText, Starred, ResponseOfferValue, ResponseStatus) {
        var ResponseButtonID = "1";
        var LabelID = "1";
        var ResponseName = $("#user_name").val();
        var ResponseEmail = $("#user_email").val();
        var ResponseMobile = $("#user_mobile").val();
        var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        var ResponsebyListingID = "0";
        if (ListingID == "" || ListingID == null || ListingID == undefined) {
            alert("Some Thing Wrong");
            return;
        }
        else {
            $.ajax({
                url: "/workplace/SaveUserResponse",
                data: {
                    ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: ResponsebyListingID, ResponseButtonID: ResponseButtonID,
                    ResponseStatusID: ResponseStatusID, Starred: Starred, LabelID: LabelID, ResponseText: ResponseText, ResponseName: ResponseName, ResponseEmail: ResponseEmail,
                    ResponseOfferValue: ResponseOfferValue, ResponseMobile: ResponseMobile
                },
                success: function (Response) {
                    var ResponseStatus = "";
                    var Resp = $scope.Response_Status;
                    if (Resp != undefined) {
                        $.each(Resp, function () {
                            if (ResponseStatusID == this.ResponseStatusID) {
                                ResponseStatus = this.ResponseStatus;
                            }
                        })
                    }
                    else {
                        ResponseStatus = GetResponse_Status("7", ResponseStatusID);
                    }
                    var Data = GetListingFeedChannel(ListingID, "7");

                    var ListingByFeedChannelID = Data.ContactFeedChannelID;
                    var ListingPic = Data.FeedObjectFilePath;
                    var ListingByName = Data.name;
                    var Title = $("#user_name").val();
                    var Photo = $("#user_image").val();
                    var FeedChannel_Detail = GetUserName(ListingByFeedChannelID);
                    var FeedChannel_Name = FeedChannel_Detail.full_name;
                    var FeedChannel_email = FeedChannel_Detail.email;
                    var Profile_Pic = FeedChannel_Detail.Profile_Pic;
                    var AlertType = "CallMessage";
                    var Message = ResponseName + " has " + ResponseStatus + " for your Sale Listing" + " " + PropertyTitle + "!~" + ListingID + "~" + AlertType + "~" + ResponseByFeedChannelID + "~" + Response;
                    //if (ResponseStatusID == "25") {
                    //    Message = "You have received a message from " + ResponseName + " for the following listing!~" + ListingID + "~" + Response;
                    //}
                    var UserFeedChannelID = $("#user_FeedChannelID").val();
                    //SendMessageNotification(UserFeedChannelID, ListingByFeedChannelID, Message, "Oxy_Homes", "0", "0", ListingPic, FeedChannel_Name);
                    //Message = Message.split("!");
                    //$("#TextMessage").val(Message[0]);
                    var ContactID = FeedChannel_Detail.ContactID;
                    var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
                    $("#SendMessage").attr("sendToFeedChannelID", ListingByFeedChannelID);
                    $("#SendMessage").attr("sendToFeedChannelGroupID", ContactID);
                    $("#SendMessage").attr("participanttypeid", ParticipantTypeID);
                    //PostFeed("SendMessage");
                    var MessageEmail = ResponseName + " has " + ResponseStatus + " for your Sale Listing" + " " + PropertyTitle;
                    //if (ResponseStatusID == "25") {
                    //    MessageEmail = ResponseName + ", messaged for your property" + " " + PropertyTitle;
                    //}
                    var EmailType = "Homes Advertiser";
                    if (ResponseStatusID == "27") {
                        EmailType = "Homes Advertiser Bid";
                    }
                    SendgrapevineEmail(FeedChannel_email, FeedChannel_Name, ListingID, ResponseByFeedChannelID, MessageEmail, "CallMessage", EmailType);
                    //SinglePageApplyMessage("CallMessage", MessageEmail);
                    ///NotificationListing(ResponseByFeedChannelID, ListingID, "CallMessage", MessageEmail);
                }
            })
        }
    }
    function GetResponse_Status(ListCategoryID, ResponseStatusID) {
        var result = "";
        $.ajax({
            url: "/workplace/crm_get_feed_listing_Response_Status",
            data: {
                ListCategoryID: ListCategoryID
            },
            async: false,
            success: function (Response2) {
                $scope.Response_Status = Response2;
                Resp = $scope.Response_Status;
                if (Resp.length > 0) {
                    $.each(Resp, function () {
                        if (ResponseStatusID == this.ResponseStatusID) {
                            result = this.ResponseStatus;
                        }
                    })
                }
            }
        });
        return result;
    }
    function GetListingFeedChannel(ListingID, ListingCategoryID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetListingDetails",
            data: { ListingID: ListingID, ListingCategoryID: ListingCategoryID },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    function SendgrapevineEmail(email, Name, ListingID, ResponseByFeedChannelID, Message, From, EmailType) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendEmailListingRealState",
            data: { Email: email, Name: Name, ListingID: ListingID, Message: Message, ResponseByFeedChannelID: ResponseByFeedChannelID, From: From, EmailType: EmailType },
            async: false,
            success: function (response) {
            }
        });
    }
    $scope.OtherCharges = function () {
        var va = this.SingleProp;
        var area = "";
        if (va.PreferredEditWizard == "Sale Flat/Apartment Wizard") {
            area = va.FlatSaleableArea;
        }
        else {
            area = va.SaleableLandArea;
        }
        Propertyothercharges("4", va.TaxGroupID, va.CityID, va.LocalityID, va.ListingStartDateTime, va.PropertyStatusID, va.Project_Config_ID, area, va.ExpectedLandAmount, va.ExpectedConstructionAmount);
    }
    function Propertyothercharges(Area_Unit, TaxGroupID, CityID, LocalityID, CalcDate, Property_Status, ProjectConfig_ID, Area, LandAmount, ConstructionAmount) {
        if (Property_Status == null) {
            Property_Status = "0";
        }
        $http.get("/workplace/Propertyothercharges?Currency=`&Area_Unit=" + Area_Unit + "&TaxGroupID=" + TaxGroupID + "&CityID=" + CityID + "&LocalityID=" + LocalityID + "&CalcDate=" + CalcDate + "&Property_Status=" + Property_Status + "&ProjectConfig_ID=" + ProjectConfig_ID + "&Area=" + Area + "&LandAmount=" + LandAmount + "&ConstructionAmount=" + ConstructionAmount).then(function mySuccess(response) {
            $scope.OtherChargesSingle = response.data;
        });
    }
    $(document).on("click", ".ShareOfferMoreOption,.ShareUrl,.ShareLocation", function (e) {
        var Url = $(this).attr("Url");
        $scope.ShareUrl(Url, "Homes");
    });
    $scope.ShareUrl = function (Url, title) {
        Url = Url.replace(/&/g, '%');
        var Short_Url = crm_insert_feed_Short_url("Insert", Url, "");
        Url = Short_Url;

        var GrpvShareobj = "";
        GrpvShareobj = { title: title, text: "", url: Url }
        GrpvShare(GrpvShareobj);
    }
    $(document).on("click", ".BindAmenitiesMap", function () {
        var valis = $(this).attr("valis");
        var Mode = $(this).attr("Mode");
        $scope.IconType = Mode;
        search_types(valis);
        $(".Esse_List").addClass("onoff_switch");
        //initMap();
    });
    function search_types(type) {
        $scope.SearchType = type;
        var pyrmont1 = new google.maps.LatLng(RecentLat, RecentLong);
        var icon = "https://www.oxyzenhomes.com/images/" + type + ".png";
        $scope.Esse_Icon = icon;
        ss(5000);
        function ss(rad) {
            var request = {
                location: pyrmont1,
                radius: rad,
                types: [type] //e.g. school, restaurant,bank,bar,city_hall,gym,night_club,park,zoo
            };

            var service = new google.maps.places.PlacesService(map);
            service.search(request, function (results, status) {
                if (results.length == 0) {
                    ss(50000);
                }
                //   map.setZoom(16);
                if (status == google.maps.places.PlacesServiceStatus.OK) {
                    //$scope.$apply(function () {
                    //    $scope.Maptypes = results;
                    //});
                    $scope.Maptypes = results;
                    $(".LocationEssentialShowHide").removeClass("hide");
                    var Placeid = [];
                    var Icon = [];
                    var LocationNames = [];
                    $.each(results, function (i) {
                        Placeid.push(results[i].place_id);
                        Icon.push(results[i].icon);
                        LocationNames.push(results[i].name);
                        $scope.ode_Insert_Saved_Locations(results[i].place_id);
                    })
                    Placeid = Placeid.join(",");
                    Icon = Icon.join(",");
                    LocationNames = LocationNames.join(",");
                    $scope.ode_get_location_distances(Placeid, Icon, LocationNames, RecentLat, RecentLong);

                }
            });
        }
        $(".gmnoprint").last().css("position", "relative");
    }
    $scope.ode_Insert_Saved_Locations = function (Place_ID) {
        $http.get("/workplace/ode_Insert_Saved_Locations?Place_ID=" + Place_ID).then(function mySuccess(response) {
        });
    }
    $scope.ode_get_location_distances = function (PlaceIDs, Icon, LocationNames, Lat, lng) {
        LocationNames = LocationNames.replace(/'/g, "");
        $.ajax({
            type: "GET",
            url: "/workplace/ode_get_location_distances",
            data: { PlaceIDs: PlaceIDs, Icon: Icon, LocationNames: LocationNames, Lat: Lat, lng: lng, },
            async: false,
            success: function (response) {
                $scope.MapRecord = $.parseJSON(response.ActionResult.result).table;
                BindIDMap("DefaultMapShow");
                $.each($scope.MapRecord, function (i) {
                    var index = $scope.MapRecord.findIndex(x => x.place_id == $scope.Maptypes[i].place_id);
                    if (index != "-1") {
                        createMarker($scope.Maptypes[i], $scope.Esse_Icon);
                    }
                })
            }
        });
    }
    function createMarker(place, icon) {
        var placeLoc = place.geometry.location;
        const marker = new google.maps.Marker({
            map: map,
            position: placeLoc,
            icon: icon,
            visible: true,
            title: place.name
        });
        google.maps.event.addListener(marker, 'click', function () {
            var infowindow = new google.maps.InfoWindow({
                content: "<b>Name:" + place.name + "<br><b>Address:" + place.vicinity + "<br><b>Rating:" + place.rating
                //infowindow.setContent("<b>Name:" + place.name + "<br><b>Address:" + place.vicinity + "<br><b>Rating:" + place.rating);
            });
            infowindow.open(map, marker);

        });
    }
    $scope.MoreDesc = function (obj) {
        showpopdiv(obj);
    }
    function showpopdiv(response) {
        $("#ShowContentProjPopup").html(response);
        $("#ShowPopupProj").modal("open");
    }
    $(document).on('click', '.DownloadDoc', function () {
        var agent = navigator.userAgent.toLowerCase();
        var isAndroid = agent.indexOf("android webview") > -1;
        if (!isAndroid) {
            var UrlDoc = $(this).attr("UrlDoc");
            window.open(UrlDoc, "_blank");
        }
        else {
            var UrlDoc = $(this).attr("UrlDoc");
            window.location.href = "intent://downloadfile&" + UrlDoc + "#Intent;scheme=http;";
        }

    });
    $scope.AmenitiesPopup = function () {
        $scope.SingleAmenities = this.SingleProp.Amenities;
        $scope.SingleAmenities.FeatureCate = "1";

    }
    $scope.InternalAmenitiesPopup = function () {
        $scope.SingleAmenities = this.SingleProp.Amenities;
        $scope.SingleAmenities.FeatureCate = "2";

    }
    $scope.BuildingAmenitiesPopup = function () {
        $scope.SingleAmenities = this.SingleProp.Amenities;
        $scope.SingleAmenities.FeatureCate = "3";

    }
    $(document).on("click", ".AskNowQuesSingelProp", function () {
        var ResponseStatusID = "30";//Site Visit Requested
        var ListingID = $(this).attr("ListingID");
        var Starred = "0";
        var ResponseText = $("#AskQuestionTextSingleProp").val();
        if (ResponseText == "") {
            M.toast({ html: "Question Cannot be blank" }, 1000);
            return false;
        }
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponse(ListingID, ResponseStatusID, PropertyTitle, ResponseText, Starred, "", "Question");
        M.toast({ html: "Your Question has been sent." }, 1000);
    });
    $scope.NextProperty = function () {
        var Data = this.x;
        var PropertyID = Data.PropertyID;
        var SaleListingID = Data.SaleListingID;
        var FeedID = Data.FeedID;
        var ListingID = Data.ListingID;
        var FeedChannelID = Data.FeedChannelID;
        $("#gravine_browser").modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/Home/Property?PropertyID=" + PropertyID + "&FeedChannelID=" + FeedChannelID + "&SaleListingID=" + SaleListingID + "&FeedID=" + FeedID + "&ListingID=" + ListingID + "&From=BuyPropertyPage");
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".SinglePropertyPageBack");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    $(document).on("click", ".SetCallDetail", function () {
        var ListingID = $(this).attr("ListingID");
        $(".SaveUserResponseCall").attr("ListingID", ListingID);

        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        $(".SaveUserResponseCall").attr("FeedChannelID", FeedChannelID);
        $(".SaveUserResponseCall").attr("PropertyTitle", PropertyTitle);

        $("#SendMessage").attr("sendtofeedchannelid", FeedChannelID);
        $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
        $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);

        var Mobile = $(this).attr("Mobile");
        Mobile = Mobile.replace('-', '').replace('+91', '');
        var Intent = "tel:" + Mobile;
        $(".SetValuesCall").attr("href", Intent);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenCallPopup").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenCallPopup").find(".AgentName").html(FeedChannel_Name);
        $("#OpenCallPopup").find(".AgentMobile").html(Mobile);
        window.location.href = "intent://CheckPermission#Intent;scheme=http;";
    });
    $(document).on('click', '.SetMessageDetail', function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".gotofeedsgroup").attr("FeedChannelID", FeedChannelID);
        var Mobile = $(this).attr("Mobile");
        //var Link = "whatsapp://send?text=&phone=91" + Mobile;
        var Link = "https://wa.me/91" + Mobile + "/?text="
        $(".SetValueswhatsapp").attr("href", Link);
        var ListingID = $(this).attr("ListingID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        $(".SaveUserResponseMessage").attr("ListingID", ListingID);
        $(".SaveUserResponseMessage").attr("FeedChannelID", FeedChannelID);
        $(".SaveUserResponseMessage").attr("PropertyTitle", PropertyTitle);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenMessagePopup").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenMessagePopup").find(".AgentName").html(FeedChannel_Name);
        $("#OpenMessagePopup").find(".AgentMobile").html(Mobile);

    });
    $(document).on("click", ".SaveUserResponseCall", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponse(ListingID, ResponseStatusID, PropertyTitle, "", "0", "", "call");
    });
    $(document).on("click", ".SaveUserResponseMessage", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");

        SaveUserResponse(ListingID, ResponseStatusID, PropertyTitle, "", "0", "", "message");
    });
    var SaleableArea = "";
    var LandArea = "";
    $scope.MakeOfferProp = function () {
        var Data = this.SingleProp;
        var LandAreaUnit = "";
        var ConstructionAreaUnit = "";
        var LandRate = "";
        var CoveredRate = "";
        var SaleListingID = "";
        var BidConsRate = "";
        var ExpectedLandAmount = "";
        var ExpectedConstructionAmount = "";
        if (Data.PreferredEditWizard == "Sale Flat/Apartment Wizard") {
            $(".LandShowhide").addClass("hide");
            SaleableArea = Data.FlatSaleableArea;
            ConstructionAreaUnit = Data.AreaUnit;
            CoveredRate = Data.FlatSaleAbleRate;
            BidConsRate = CoveredRate;
            ExpectedConstructionAmount = Data.ExpectedConstructionAmount;
        }
        else {
            $(".LandShowhide").removeClass("hide");
            LandArea = Data.SaleableLandArea;
            SaleableArea = Data.FlatSaleableArea;
            LandAreaUnit = Data.fLandAreaUnit
            ConstructionAreaUnit = Data.AreaUnit;
            LandRate = Data.LandRate;
            CoveredRate = Data.SaleAbleRate;
            ExpectedLandAmount = Data.ExpectedLandAmount;
            ExpectedConstructionAmount = Data.ExpectedConstructionAmount;
        }


        $(".GetLandarea").html(LandArea + " " + LandAreaUnit);
        $(".GetConstructionLandarea").html(SaleableArea + " " + ConstructionAreaUnit);
        $(".GetLandRate").html(LandRate);
        $(".GetConstructionRate").html(CoveredRate);
        $(".GetLandAmount").html(ExpectedLandAmount);
        $(".GetConstructionLandAmount").html(ExpectedConstructionAmount);
        $("#SendOffer").attr("ListingID", Data.ListingID);
        $("#SendOffer").attr("FeedChannelID", Data.FeedChannelID);
        $("#SendOffer").attr("PropertyTitle", Data.PropertyTitle);
        if (BidConsRate != "" && BidConsRate != undefined && BidConsRate != null) {
            BidConsRate = BidConsRate.replace(",", "");
            $("#GettotalBidConstructionrate").val(parseInt(BidConsRate));
        }
    }
    $(document).on("click", "#SendOffer", function () {
        var ResponseStatusID = "27";//Offered
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        var GettotalBidLandamount = $("#GettotalBidLandamount").val();
        var GettotalBidConstructionamount = $("#GettotalBidConstructionamount").val();
        var ResponseOfferValue = GettotalBidLandamount + "," + GettotalBidConstructionamount;
        SaveUserResponse(ListingID, ResponseStatusID, PropertyTitle, "", "0", ResponseOfferValue, "Bid");
        M.toast({ html: "Bid Submitted, Wait for Reply" }, 1000);
    });
    $(document).on("click", ".GetResponseOnListing", function () {
        var ListingID = $(this).attr("ListingID");
        ListingIDResponsesRealState("0", ListingID);
    });
    function ListingIDResponsesRealState(ResponseByFeedChannelID, ListingID, ResponseID) {
        if (!ResponseID) {
            ResponseID = "0";
        }
        $http.get("/workplace/ListingIDResponsesRealState?ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingID=" + ListingID + "&ResponseID=" + ResponseID + "&ListingCategoryID=7").then(function mySuccess(response) {
            $scope.ResponseOnListing = response.data;
        });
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
        if (parseInt(Sec) < 10) {
            Sec = "0" + Sec;
        }
        if (parseInt(Min) > 0) {
            Min = parseInt(Min) - 1;
        }
        if (parseInt(Min) < 10) {
            Min = "0" + Min;
        }
        var currentDate = yyyy + "-" + MM + "-" + dd + " " + Hours + ":" + Min + ":" + Sec;

        return currentDate;
    }
    $(document).on("change", ".MarkComplete", function () {
        var ActionId = "7";
        var ListingID = $(this).attr("ListingID");
        if ($(this).prop("checked")) {
            var ExpiryDate = GetTodayDateTime();
            var Expires = "1";
            DisableDeletePropertyListing(ListingID, ActionId, "", ExpiryDate, Expires);
        }
        else {
            var ExpiryDate = "";
            var Expires = "0";
        }
    });
    function DisableDeletePropertyListing(ListingID, Flag, SchduleDate, ExpiryDate, Expires) {
        $.ajax({
            type: "GET",
            url: "/workplace/DisableDeletePropertyListing",
            data: { ListingID: ListingID, Flag: Flag, SchduleDate: SchduleDate, ExpiryDate: ExpiryDate, Expires: Expires },
            success: function (data) {
                var Sort = $(".MySort:checked").attr("value");
                var MyFeedChannelID = $("#user_FeedChannelID").val();
                var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
                var ListingStatusID = $(".MyListingStatus:checked").attr("value");
                var value = $(".MyListingType:checked").attr("value");
                if (value == "Rent") {
                    MySelfListingRent("1", "10", Sort, ListingStatusID, "SearchAgain", $scope.MyListingsRent.Search_ID, FeedChannelID, MyFeedChannelID);
                }
                else {
                    MySelfListing("1", Sort, ListingStatusID, "SearchAgain", $scope.MyListings.Search_ID, FeedChannelID, MyFeedChannelID);
                }

            }
        });
    }
    function MySelfListing(pageno, sort, ListingStatusID, Mode, OldSearchID, FeedChannelID, MyFeedChannelID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (!ListingStatusID) {
            ListingStatusID = "4";
        }
        $http.get("/workplace/OH_get_search_sale_List?pageno=" + pageno + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&FeedChannelID=" + FeedChannelID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.MyListings = $.parseJSON(response.data.ActionResult.result[0]).table;
                $scope.MyListings.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                $scope.MyListings.pageno = $.parseJSON(response.data.ActionResult.result[2]);

                $.each($scope.MyListings, function (i) {
                    $scope.MyListings[i]._Feed_Like_Reactions = $scope.GetAllReactions($scope.MyListings[i].feedid, "0");
                });
            }
            else {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                if (obj.table.length > 0) {
                    $scope.MyListings = $scope.MyListings.concat(obj.table);
                    $scope.MyListings.Search_ID = $.parseJSON(response.data.ActionResult.result[1]);
                    $scope.MyListings.pageno = $.parseJSON(response.data.ActionResult.result[2]);
                }
                $.each(obj.table, function (i) {
                    var index = $scope.MyListings.findIndex(x => x.feedid == obj.table[i].feedid);
                    $scope.MyListings[index]._Feed_Like_Reactions = $scope.GetAllReactions(obj.table[i].feedid, "0");
                });
            }
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
            $("body").removeClass("bottomloader");
        });
    }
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
        var ActionId = "9";
        DisableDeletePropertyListing(ListingID, ActionId, RenewScheduleDate, RenewExpiryDate, ExpiryStatus);
        $("#RenewListing").modal("close");
    });
    $(window).scroll(function () {
        var LocalityID = $("#singleproperty").attr("LocalityID");
        var PropertySubType = $("#singleproperty").attr("PropertySubType");
        if (PageScrollListing == 0) {
            PageScrollListing = 1;
            filterparameter = [];
            parameter1 = [];
            parameter2 = [];
            if (LocalityID != "" && LocalityID != undefined) {
                Pushfiltervalues(3, LocalityID, '');
            }
            if (PropertySubType != "" && PropertySubType != undefined) {
                Pushfiltervalues(14, PropertySubType, '');
            }
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
            SalePropertiesListing("1", "5", "", "4", "", "0", "SingleProp");
        }
    });
    function Pushfiltervalues(filterid, param1, param2) {
        filterparameter.push(filterid);
        parameter1.push(param1);
        parameter2.push(param2);
    }
    function Updatefiltervalues(filterparameter, parameter1, parameter2, SearchID, searchidid, From) {
        if (searchidid == "" || searchidid == "0" || searchidid == 0 || searchidid == undefined) { searchidid = 2; }
        var CityID = $scope.FilterCityID;
        var LocalityID = $scope.Main_LocalityID;
        var DistanceInKm = $(".DistanceFilter:checked").attr("value");
        if (!CityID) {
            CityID = "0";
        }
        if (!LocalityID) {
            LocalityID = "0";
        }
        if (!DistanceInKm) {
            DistanceInKm = "0";
        }
        var postData = JSON.stringify({
            filterparameter: filterparameter, parameter1: parameter1, parameter2: parameter2, searchidid: searchidid, SearchID: SearchID,
            CityID: CityID, LocalityID: LocalityID, DistanceInKm: DistanceInKm
        });

        $.ajax({
            type: "POST",
            url: "/workplace/UpdateFilterparameter",
            data: postData,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            async: false,
            success: function (data) {
                if (From == "SearchID") {
                    $scope.Search_Listing.Search_ID = data;
                }
                else if (From == "AdvanceSearch") {
                    //Getfilterparameterdetails(data, "1", "AdvanceSearch");
                }
            },

        });
    }
    function SalePropertiesListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID, From) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.SalePropList = response.data;
                $scope.SalePropList.Search_ID = response.data.Search_ID;
                $scope.SalePropList.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.SalePropList._Propertysearch_page = $scope.SalePropList._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.SalePropList.Search_ID = response.data.Search_ID;
                $scope.SalePropList.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_sale_List_count(pageno, $scope.SalePropList.Search_ID, sort, ListingStatusID, "0", MyFeedChannelID, "SalePropList");
            //$scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.SalePropList.Search_ID, sort, "SalePropList");
            if (From == "SingleProp") {
                filterparameter = [];
                parameter1 = [];
                parameter2 = [];
                var FeedChannelID = $("#singleproperty").attr("ContactFeedChannelID");
                if (FeedChannelID != "" && FeedChannelID != undefined) {
                    Pushfiltervalues(44, FeedChannelID, '');
                }
                Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
                MorePropertiesListing("1", "5", "", "4", "", "0");
            }
        });
    }
    function MorePropertiesListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.MorePropList = response.data;
                $scope.MorePropList.Search_ID = response.data.Search_ID;
                $scope.MorePropList.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.MorePropList._Propertysearch_page = $scope.MorePropList._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.MorePropList.Search_ID = response.data.Search_ID;
                $scope.MorePropList.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_sale_List_count(pageno, $scope.MorePropList.Search_ID, sort, ListingStatusID, "0", MyFeedChannelID, "MorePropList");
            //$scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.MorePropList.Search_ID, sort, "MorePropList");

        });
    }
    $scope.OH_get_search_sale_List_count = function (PageNo, Search_ID, sort, ListingStatusID, FeedChannelID, MyFeedChannelID, Type) {
        $http.get("/workplace/OH_get_search_sale_List_count?PageNo=" + PageNo + "&Search_ID=" + Search_ID + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&FeedChannelID=" + FeedChannelID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            if (Data.length > 0) {
                var obj = Data[0].reccount;
                if (Type == "ForYouListing") {
                    $scope.ForYouListing.property_count = obj;
                }
                else if (Type == "NewListingSearch") {
                    $scope.NewListingSearch.property_count = obj;
                }
                else if (Type == "ProjectBuySearch") {
                    $scope.ProjectBuySearch.property_count = obj;
                }
                else if (Type == "SalePropList") {
                    $scope.SalePropList.property_count = obj;
                }
                else if (Type == "MorePropList") {
                    $scope.MorePropList.property_count = obj;
                }
                else if (Type == "AgeDevBuySearch") {
                    $scope.AgeDevBuySearch.property_count = obj;
                }
            }
        });
    }
    $("#SeeAllSaleProp").scroll(function () {
        var ele = $(".SeeAllSalePropDiv").find(".ViewModify").last();
        if (ele.length > 0) {
            var pos = $(ele)[0].getBoundingClientRect();

            if (parseFloat(pos.top) <= $("#SeeAllSaleProp").height()) {
                $("body").addClass("bottomloader");
                var PageNo = $scope.SalePropList.pageno;
                var Search_ID = $scope.SalePropList.Search_ID;
                PageNo = parseInt(PageNo) + 1;

                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    SalePropertiesListing(PageNo, "5", "", "4", "SearchAgain", Search_ID)
                }
                $("body").addClass("bottomloader");
            }
            $("body").addClass("bottomloader");
        }

    })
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
                if (document.getElementById('mapPagePartialMap') != null) {
                    mapPage = new google.maps.Map(document.getElementById('mapPagePartialMap'), {
                        center: { lat: parseFloat(lat), lng: parseFloat(long) },
                        zoom: 13
                    });
                    //var marker = new google.maps.Marker({
                    //    map: mapPage,
                    //    position: new google.maps.LatLng(lat, long),
                    //});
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
                            $(".RealStateAddress").attr("Latitude", Latitude);
                            $(".RealStateAddress").attr("Longitude", Longitude);
                            DragLocation(Latitude, Longitude);
                        }
                    });
                }
                if (document.getElementById('DefaultMapShow') != null) {
                    map2 = new google.maps.Map(document.getElementById('DefaultMapShow'),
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
                if (document.getElementById('SinglePropertyMap') != null) {
                    var Option = {
                        zoom: 15,
                        center: new google.maps.LatLng(lat, long),
                        mapTypeId: google.maps.MapTypeId.ROADMAP,
                        radius: 1500,

                    };
                    map2 = new google.maps.Map(document.getElementById('SinglePropertyMap'),
                        Option);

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
            });
        }
        catch (ex) {
        }
    }
});