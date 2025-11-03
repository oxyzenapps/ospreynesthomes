//var app = angular.module("GrapevinePage", ['angular.filter', 'd-FileUpload']).config([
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

app.controller("CreatePagePartial", function ($scope, $http, $timeout, $filter, $compile) {
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    //var IsCreateGrapevinePage = false;
    //function CreateGrapevinePage() {

    //    $.ajax({
    //        type: "GET",
    //        url: "/PartialPage/CreateGrapevinePage",
    //        data: {},
    //        async: false,
    //        success: function (response) {
    //            IsCreateGrapevinePage = true;
    //            response = $compile(response)($scope);
    //            $("#CreateGrapevinePage").html(response);
    //            setTimeout(function () {
    //                basicModal($("#CreateGrapevinePage").find(".modal"));

    //                $("#create_grapvinepages").modal("open");
    //            }, 1000);
    //        }
    //    });
    //}

    //CreateGrapevinePage();
    $(document).on("click", ".gonext_screenChange", function (e) {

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
                    var EndDate = Date.setDate(Date.getDate() + 3);
                    if (Date < 10) {
                        Date = "0" + Date;
                    }
                    if (EndDate < 10) {
                        EndDate = "0" + EndDate;
                    }

                    var year = currentdate.getFullYear();
                    SearchFriendsPartial("", "0", "0", "1", "50");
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
                    openSlideScreenbox($('#AllPagesSlides'), 'next');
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
                    openSlideScreenbox($('#AllPagesSlides'), 'next');
                    //openSlideScreenbox($('.AllPagesSlides'),'prev');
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
                    openSlideScreenbox($('#AllPagesSlides'), 'next');
                    //openSlideScreenbox($('.AllPagesSlides').find(".screenbox-active").next());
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
            //if (count == 1) {
            //$(this).closest(".screenbox").find(".screen-items>.screenbox-active").next().addClass("screenbox-active")
            //$(this).closest(".screenbox").find(".screen-items>.screenbox-active").prev().removeClass("screenbox-active")
            //$(this).closest(".screenbox").find(".screen_indicators>span:nth-child(" + indicator_trns + ")").addClass("indicator-active");
            //}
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
    $(document).on("click", ".gobackHome", function () {
        var backurl = urlParam("backpage");
        window.location.href = backurl.replace(/!/g, "&");
    })
    $(document).ready(function () {
        if (window.location.href.indexOf("CreateGrapevinePage") != -1) {
            $("#create_grapvinepages").modal("open");
        }
    })
    

    $(document).on("click", ".showhidelocatioAndType", function () {
        $(".ShowHideLocation").removeClass("hide");
        //$(".ShowHideBussinessCategory").removeClass("hide");
        //$(".GetBussinessCategory").addClass("hide");
        $(".LocalityShowHide").addClass("hide");
        crm_get_Feed_PageCategory("21");
        $("#CreatePageGoogle").attr("PageTypeID", "21");
        $("#StaticMap").removeClass("hide");
        $("#mapPage").addClass("hide");
        var PlaceName = $("#user_address").val();
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();

        $("#GooglePageLocation").attr("Latitude", Latitude);
        $("#GooglePageLocation").attr("Longitude", Longitude);
        $.ajax({
            type: "GET",
            url: "https://grapevine.work/workplace/ode_Insert_Contact_CurrentLocation",
            data: {
                PlaceID: "", Formatted_address: "",
                Placename: "", CityID: "", LocalityID: "",
                ContactID: "", Latitude: Latitude, Longitude: Longitude,
                Distance: "", LocationMode: "CurrentLocationMode",
                PlaceIDjson: "", FeedID: "", CheckINFlag: ""
            },
            async: false,
            success: function (response) {
                var result = $.parseJSON(response.ActionResult.result).table;
                var CityName = result[0].cityname;
                var LocalityName = result[0].localityname;
                if (LocalityName != "" && LocalityName != undefined && CityName != "" && CityName != undefined) {
                    var Final = LocalityName + "," + CityName;
                    $("#GooglePageLocation").val(Final);
                    $(".LocationFilterValue").html("");
                    $(".LocationFilterValue").html(Final);
                    $("iframe[name=StaticMapApi]").attr("src", "https://www.google.com/maps/embed/v1/place?key=AIzaSyC1dfOwGL9-4hEDTVAKePnjNPhA_SLH4pE&q=" + Final);
                }
                else if (CityName != "" && CityName != undefined) {
                    $("#GooglePageLocation").val(CityName);
                    $(".LocationFilterValue").html("");
                    $(".LocationFilterValue").html(CityName);
                    $("iframe[name=StaticMapApi]").attr("src", "https://www.google.com/maps/embed/v1/place?key=AIzaSyC1dfOwGL9-4hEDTVAKePnjNPhA_SLH4pE&q=" + CityName);
                }
                else {
                    $("iframe[name=StaticMapApi]").attr("src", "https://www.google.com/maps/embed/v1/place?key=AIzaSyC1dfOwGL9-4hEDTVAKePnjNPhA_SLH4pE&q=" + PlaceName);
                }
            }
        })
        //window.location.href = "intent://GetCurrentLocation&FeedID=0#Intent;scheme=http;";
    });


    $scope.OpenMapToCreatePage = function () {
        if ($('#createpage_withmap').find(".ShowHideBussinessCategory").hasClass("hide")) {
            M.toast({ html: "Select business type." }, 1000);
        }
        else
            if ($('#createpage_withmap').find(".ShowHideLocation").hasClass("hide")) {
                M.toast({ html: "Select city, locality" }, 1000);

            }
            else {
                $("#GooglePagechoosemaplocation").modal("open");
            }
    }


    $scope.SetPageType = function () {
        var TypeID = this.x.FeedChannelPageTypeID;
        var TypeName = this.x.FeedChannelPageType;
        $("#PageTypes").val(TypeName);
        $("#PageTypes").attr("TypeID", TypeID);

        $("#PageBusinessTypes").val(TypeName);
        $("#CreatePageGoogle").attr("PageTypeID", TypeID);
        //$("#BusinessTypeFilterValue").val(TypeName);
        $(".BusinessTypeFilterValue").html("");
        $(".BusinessTypeFilterValue").html(TypeName);
        $("#PageBusinessTypes").attr("TypeID", TypeID);
        $(".GetBussinessType").addClass("hide");
        $(".ShowHideBussinessType").removeClass("hide");
        $("#BussinessType").modal("close");
        



        crm_get_Feed_PageCategory(TypeID);
        $("#PageCategories").val("");
        $("#PageCategories").removeAttr("CategoryID");

        
        //if ($("#PageTypes").val().trim() == "") {
        //    $("#PageTypes").val(TypeName);
        //    $("#PageTypes").attr("TypeID", TypeID);
        //    crm_get_Feed_PageCategory(TypeID);
        //    $("#PageCategories").val("");
        //    $("#PageCategories").removeAttr("CategoryID");
        //}
        //else {
        //    M.toast({ html: "Select only one page type." }, 1000);
        //}
    }
    $scope.SetPageCategory = function () {
        var CategoryID = $("#PageCategories").attr("CategoryID");
        var CategoryName = $("#PageCategories").val();
        if (CategoryName.trim() == "") {
            CategoryName = this.x.FeedChannelPageCategory;
            CategoryID = this.x.FeedChannelPageCategoryID;
            $("#PageCategories").val(CategoryName);
            $("#PageCategories").attr("CategoryID", CategoryID);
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
                }
            }
            else {
                M.toast({ html: "Already selected" }, 1000);
            }
        }
    }

    $scope.SetBusinessCategory = function () {
        var CategoryID = this.x.FeedChannelPageCategoryID;
        var CategoryName = this.x.FeedChannelPageCategory;
        $("#PageBusinessCategories").val(CategoryName);
        $("#PageBusinessCategories").attr("CategoryID", CategoryID);
        $(".BusinesCategoryFilterValue").html("");
        $(".BusinesCategoryFilterValue").html(CategoryName);
        $(".GetBussinessCategory").addClass("hide");
        $(".ShowHideBussinessCategory").removeClass("hide");
        $("#BussinessCategory").modal("close");
    }
    $(document).on("change", "#PageCoverImage,#PageLogoImage", function () {
        var id = $(this).attr("id");
        resizePhotos(this).then((response) => {
            var fileUpload = $("#" + id).get(0);
            var files = fileUpload.files;
            $("#" + id).prev().attr("src", URL.createObjectURL(files[0]));
        });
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
        if (!PageName) {
            M.toast({ html: "Enter Page Name" }, 1000);
            return false;
        }
        if (!PageTypeID) {
            M.toast({ html: "Select Page Type" }, 1000);
            return false;
        }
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
                    if (response[0].trim() == "0" || response[1].trim() == "0") {
                        M.toast({ html: "Sorry. Page Name Exists." }, 1000);
                    }
                    else {
                        var fileUpload = $("#PageCoverImage").get(0);
                        var files = fileUpload.files;
                        if (files.length > 0) {
                            UploadPageBanner(response[0].trim(), response[1].trim());
                        }
                        else {
                            M.toast({ html: "Select a cover photo." }, 1000);
                        }
                    }
                }
            }
        });
    }
    function UploadPageBanner(PageID, FeedChannelID) {
        if (window.FormData !== undefined) {
            var fileUpload = $("#PageCoverImage").get(0);
            var files = fileUpload.files;
            var fileData = new FormData();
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
                        coverPhoto_profilePic(FeedChannelID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "")
                    });
                    var fileUpload = $("#PageLogoImage").get(0);
                    var files = fileUpload.files;
                    if (files.length > 0) {
                        UploadPageLogo(PageID, FeedChannelID.trim());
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
            var fileData = new FormData();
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
                        coverPhoto_profilePic(FeedChannelID, "", url.replace("https://cdn.grapevine.work/grapevine.work", ""))
                    });
                    //$("#create_grapvinepages").modal("close");
                    $(".pageloader").removeClass("showloader");
                    var backurl = urlParam("backpage");
                    window.location.href = backurl.replace(/!/g, "&");
                }
            });
        }
    }
    function coverPhoto_profilePic(FeedChannelID, CoverPhoto, ProfilePic) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_coverPhoto_profilePic",
            data: { FeedChannelID: FeedChannelID, CoverPhoto: CoverPhoto, ProfilePic: ProfilePic },
            async: false,
            success: function (response) {
            }
        })
    }

function crm_get_Feed_PageCategory(FeedChannelPageTypeID,Mode) {
$http.get("https://grapevine.work/workplace/crm_get_Feed_PageCategory?FeedChannelPageTypeID=" + FeedChannelPageTypeID).then(function mySuccess(response) {

    $scope.PageCategory = response.data;
    if (Mode == "Business") {
        $scope.BusinessPageCategory = response.data;
    }

$("#PageBusinessCategories").val(response.data[0].FeedChannelPageCategory);
$("#PageBusinessCategories").attr("CategoryID", response.data[0].FeedChannelPageCategoryID);
//$(".BusinessTypeFilterValue").html("");
//$(".BusinessTypeFilterValue").html(response.data[0].FeedChannelPageCategory);
});
}
crm_get_feed_PageType();

function crm_get_feed_PageType() {
$http.get("https://grapevine.work/workplace/bindCRM_FeedChannelPageType").then(function mySuccess(response) {
$scope.PageType = response.data;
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
url: "https://grapevine.work/workplace/GetCurrentLocationProgram",
data: {},
async: false,
success: function (response) {

}
});
var Latitude = $("#Latitude").val();
var Longitude = $("#Longitude").val();
}
$("#MapPartial").modal("open");
});
//setTimeout(function () {
//    crm_get_Feed_PageCategory("21","Business");
//$("#CreatePageGoogle").attr("PageTypeID", "21");
//}, 2000);
    $(document).on("click", ".setBusinessCategoryCartPage", function () {
        var FeedChannelPageTypeID = $(this).attr("FeedChannelPageTypeID");
        var FeedChannelPageType = $(this).attr("FeedChannelPageType");
        if (FeedChannelPageTypeID == "" || FeedChannelPageTypeID == null || FeedChannelPageTypeID == undefined) {
            FeedChannelPageTypeID = "21" //--------for Business----------
            $(".BusinessTypeFilterValue").html("Residential and Commercial Complex");
            $(".EditHideBussinessType").addClass("hide");

            $(".BusinesCategoryFilterValue").html("Gated Community");
            $(".EditBussinessCategory").addClass("hide");

        }

        else {
            $(".EditHideBussinessType").removeClass("hide");
            $(".EditBussinessCategory").removeClass("hide");
        }

        if (FeedChannelPageTypeID == "9")//---------------education---------
        {
            $(".GetBussinessType").addClass("hide");
            $(".ShowHideBussinessType").removeClass("hide");
            $(".BusinessTypeFilterValue").html("Institutes");
            $(".EditHideBussinessType").addClass("hide");
        }
        
        crm_get_Feed_PageCategory(FeedChannelPageTypeID,"Business");
        $("#CreatePageGoogle").attr("PageTypeID", FeedChannelPageTypeID);
});

$(document).on("click", ".SetGooglePageLocationIndep", function () {
var PlaceType = $(this).attr("PlaceType");
var PlaceName = $(this).attr("PlaceName");
var CountryID = $(this).attr("CountryID");
var StateID = $(this).attr("StateID");
var CityID = $(this).attr("CityID");
var RegionID = $(this).attr("RegionID");
    var LocalityID = $(this).attr("LocalityID");
    var longitude = $(this).attr("longitude");
    var latitude = $(this).attr("latitude");


$("#GooglePageLocation").val(PlaceName);
$(".LocationFilterValue").html("");
$(".LocationFilterValue").html(PlaceName);
$(".ShowHideLocation").removeClass("hide");
$("#GooglePageLocation").attr("PlaceType", PlaceType);
$("#GooglePageLocation").attr("CountryID", CountryID);
$("#GooglePageLocation").attr("StateID", StateID);
$("#GooglePageLocation").attr("CityID", CityID);
$("#GooglePageLocation").attr("RegionID", RegionID);
    $("#GooglePageLocation").attr("LocalityID", LocalityID);
    $("#GooglePageLocation").attr("longitude", longitude);
    $("#GooglePageLocation").attr("latitude", latitude);
$(".ShowHideLocation").removeClass("hide");
$(".LocalityShowHide").addClass("hide");
$("#LocationSearchGooglePage").modal("close");
$("#StaticMap").removeClass("hide");
$("#mapPage").addClass("hide");
var hours = 0;
 
$("iframe[name=StaticMapApi]").attr("src", "https://www.google.com/maps/embed/v1/place?key=AIzaSyC1dfOwGL9-4hEDTVAKePnjNPhA_SLH4pE&q=" + PlaceName);
//return new Promise(function (resolve, reject) {
//var request = new XMLHttpRequest();
//var method = 'GET';

//var url = "https://maps.googleapis.com/maps/api/place/textsearch/xml?query=" + PlaceName + "&location=&radius=&key=AIzaSyC1dfOwGL9-4hEDTVAKePnjNPhA_SLH4pE";
//var async = false;

//var proxyurl = "https://cors-anywhere.herokuapp.com/";
//request.open(method, proxyurl + url, async);
//request.onreadystatechange = function () {
//if (request.readyState == 4) {
//if (request.status == 200) {
//var data = $.parseXML(request.responseText);

//var Latitude = $(data).find("lat").html();
//var Longitude = $(data).find("lng").html();
//$("#GooglePageLocation").attr("Latitude", Latitude);
//$("#GooglePageLocation").attr("Longitude", Longitude);

//}
//else {
//reject(request.status);
//}
//}
//};
//request.send();
//});


});
//$(document).on("click", "#CreatePageGoogle", function () {

//var Place_ID = $(this).attr("Place_ID");
//if (Place_ID == "" || Place_ID == undefined || Place_ID == null) {
//M.toast({ html: "Sorry!! Select on Map Again" }, 1000);
//return false;
//}
//var LoginFeedChannelID = $("#user_FeedChannelID").val();
//if (LoginFeedChannelID == null || LoginFeedChannelID == undefined || LoginFeedChannelID == "" || LoginFeedChannelID == "0") {
//LoginFeedChannelID = urlParam("LoginFeedChannelID");
//}
//var CategoryID = $("#PageBusinessCategories").attr("CategoryID");
//if (CategoryID == "" || CategoryID == undefined || CategoryID == null) {
//M.toast({ html: "Please Select Business Type" }, 1000);
//return false;
//}
//var PageTypeID = $(this).attr("PageTypeID");
//$.ajax({
//type: "GET",
//url: "/workplace/crm_update_feed_page_from_google_Business",
//data: { LoginFeedChannelID: LoginFeedChannelID, Place_ID: Place_ID, PlaceIDJSON: "", AddressTypeID: "1", PageID: "0", PageCategoryID: CategoryID, PageTypeID: PageTypeID },
//async: false,
//success: function (response) {
//if (response.NewFeedChannelID != "0" && response.NewFeedChannelID != 0 && response.NewFeedChannelID != null && response.NewFeedChannelID != "null" && response.NewFeedChannelID != undefined) {
//var NewFeedChannelID = response.NewFeedChannelID;
//var CHSRWAID = response.CHSRWAID;
//var Srach = "";
//var district_id = "";
//$(".PreCreatePageDiv").addClass("hide");
//M.toast({ html: "Successfully Created." }, 1000);
//$("#createpage_withmap").modal("close");
//GetAllSociety(CHSRWAID, Srach, district_id);
//}
//else if (response.NewFeedChannelID == "0" || response.NewFeedChannelID == 0) {
//var SearchString = $(".GooglePageBusinessName").attr("Name");
//$(".PreCreatePageDiv").removeClass("hide");
//}

//}
//});
//});

function initializeMap(lat, long) {

var mapOptions = {
zoom: 14,
center: new google.maps.LatLng(lat, long),
mapTypeId: google.maps.MapTypeId.ROADMAP,
radius: 1500,

};
setTimeout(function () {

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
if (document.getElementById('PropertyDisplay') != null) {
map = new google.maps.Map(document.getElementById('PropertyDisplay'), mapOptions);
marker.Circle = new google.maps.Circle({
center: new google.maps.LatLng(lat, long),
radius: 1000,
map: map,
color: 'Red'
});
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
}, 3000)

    }

    $(document).on("click", "#CreatePageGoogle", function () {
        var Place_ID = $(this).attr("Place_ID");
        if (Place_ID == "" || Place_ID == undefined || Place_ID == null) {
            M.toast({ html: "Sorry!! Select on Map Again" }, 1000);
            return false;
        }
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var CategoryID = $("#PageBusinessCategories").attr("CategoryID");
        if (CategoryID == "" || CategoryID == undefined || CategoryID == null) {
            M.toast({ html: "Please Select Business Type" }, 1000);
            return false;
        }
        var PageTypeID = $(this).attr("PageTypeID");

        
        

        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_page_from_google_Business",
            data: { LoginFeedChannelID: LoginFeedChannelID, Place_ID: Place_ID, PlaceIDJSON: "", AddressTypeID: "1", PageID: "0", PageCategoryID: CategoryID, PageTypeID: PageTypeID },
            async: false,
            success: function (response) {
                if (response.NewFeedChannelID != "0" && response.NewFeedChannelID != 0 && response.NewFeedChannelID != null && response.NewFeedChannelID != "null" && response.NewFeedChannelID != undefined) {
                    var NewFeedChannelID = response.NewFeedChannelID;
                    var CHSRWAID = response.CHSRWAID;
                    var Srach = "";
                    var district_id = "";
                    $(".PreCreatePageDiv").addClass("hide");
                    M.toast({ html: "Successfully Created." }, 1000);
                    $("#createpage_withmap").modal("close");
                    GetAllSociety(CHSRWAID, Srach, district_id);


                    var GooglePageBusinessName = $(".GooglePageBusinessName").attr("name");
                    //--------------------------------
                    if (PageTypeID == "9") {//------------------------colleges----------------

                        $("#CollegeName").val(GooglePageBusinessName);
                        $("#CollegeName").attr("educationinstitutefeedchannelid", NewFeedChannelID);

                        //$("#AddInstituteName").val(GooglePageBusinessName);
                        //$("#AddInstituteName").attr("EducationInstituteFeedChannelID", NewFeedChannelID);
                        //$(".InstituteTypeHtml").html($(".BusinessTypeFilterValue").html());
                        //$("#ddlinstitutetype option:selected").val(CategoryID);
                        //var cityname = $("#GooglePageLocation").val();
                        //var cityid = $("#GooglePageLocation").attr("cityid");
                        //var localityid = $("#GooglePageLocation").attr("cityid");
                        //$("#CustomCollegeCity").val(cityname);
                        //$("#CustomCollegeCity").attr("attrid", cityid);
                        //$("#CustomCollegeCity").attr("localityid", localityid);
                        //$(".InstituteTypeHtml").parent().addClass("disabled");
                    }

                    else if (PageTypeID == "3") {//------------------------company----------------
                        $("#WorkCompanyPage").val(GooglePageBusinessName);
                        $("#WorkCompanyPage").attr("FeedChannel_ID", NewFeedChannelID);
                        $("#search_Company_Page").modal("close");
                    }

                    //---------------------------
                   

                }
                else if (response.NewFeedChannelID == "0" || response.NewFeedChannelID == 0) {
                    var SearchString = $(".GooglePageBusinessName").attr("Name");
                    get_SearchGrapevineGoogle(SearchString, "0", "1", "15", "", "1", "1", "1");
                    $(".PreCreatePageDiv").removeClass("hide");
                }
            }
        });
    });
    function get_SearchGrapevineGoogle(SearchString, Posts, FeedChannels, ParticipantTypeID, ExFeedChannelParticipantTypeID, WhereOneCanPostOnly, PageNo, PageSize) {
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

function GetAllSociety(CHSRWAID, Srach, district_id) {
$.ajax({
type: "GET",
url: "https://grapevine.work/workplace/show_SocietyRWA",
data: { Srach: Srach, district_id: district_id, CHSRWAID: CHSRWAID },
async: false,
success: function (response) {

$("#City").attr("localityid", response[0].LocalityIDs);
$("#City").attr("district_id", response[0].CityIDs);
$("#City").val(response[0].LocalityID + ',' + response[0].CityID);
$("#RWA_Society").attr("latitude", response[0].latitude);
$("#RWA_Society").attr("longitude", response[0].longitude);
$("#RWA_Society").attr("chsrwaid", response[0].CHSRWAID);
$("#RWA_Society").val(response[0].SocietyRWADescription);
$("#address1").val(response[0].AddressLine1);
$("#address2").val(response[0].AddressLine2);
$("#pincode").val(response[0].Pincode);

$("#getCHSRWA").attr("txtvalue", response[0].CHSRWAID);
$("#getCHSRWA").val(response[0].SocietyRWADescription);
$("#PropertyPincode").val(response[0].Pincode);
$("#texthiddenlocalityid").val(response[0].LocalityIDs);
$("#texthiddencityid").val(response[0].CityIDs);
$("#Landlat").val(response[0].latitude);
$("#Landlong").val(response[0].longitude);
$("#getAdreesline1").val(response[0].AddressLine1);
$("#getAdreesline2").val(response[0].AddressLine2);
$(".PropertyAddress").html(response[0].AddressLine1 + " " + response[0].AddressLine2);
initializeMap(response[0].latitude, response[0].longitude);
M.updateTextFields();
M.textareaAutoResize($('.materialize-textarea'));
}
})

    }

    //$scope.show_SocietyRWA = function () {
    //    $http.get("/workplace/GetAllSociety?SearchString=" + SearchString + "&CityID=" + CityID).then(function mySuccess(response) {
    //        $scope.CHSRWAList = response.data;
    //    });
    //}
    //$scope.show_SocietyRWA();
});