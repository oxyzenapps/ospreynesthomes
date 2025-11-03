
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
var app = angular.module("RentProperty", ['angular.filter']).config([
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
app.controller("RentPropertyPage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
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
    $scope.SingleRentProperty = function(PropertyID, FeedID, ListingID, FeedChannelID, Lattitude, Longitude, SaleListingID) {
        $http.get("/workplace/SingleRentProperty?Property_id=" + PropertyID + "&FeedID=" + FeedID + "&SaleListID=" + SaleListingID).then(function mySuccess(response) {
            $scope.SingleRentProp = response.data;
            $scope.AllAmount = [];
            $scope.SingleRentProp.FeedID = FeedID;
            $scope.SingleRentProp.ListingID = ListingID;
            $scope.SingleRentProp.FeedChannelID = FeedChannelID;
            $scope.SingleRentProp.ProjectAmenities = $scope.SingleRentProp.Amenities.filter(x => x.FeatureCategoryID == "1");
            $scope.SingleRentProp.InternalAmenities = $scope.SingleRentProp.Amenities.filter(x => x.FeatureCategoryID == "2");
            $scope.SingleRentProp.BuildingAmenities = $scope.SingleRentProp.Amenities.filter(x => x.FeatureCategoryID == "3");
            setTimeout(function () {
                $(".tabs.RentTabsRules").tabs();
                dom_pxvalue();
                matcarousel($('#ImagesRentSingle'));
            })
            if (Lattitude == "" || Lattitude == null) {
                Lattitude = $scope.SingleRentProp.Lattitude;
                Longitude = $scope.SingleRentProp.Longitude;
            }
            $(".ShareLocation").attr("Url", "intent://ShareToAnother&https://maps.google.com/?q=" + Lattitude + "," + Longitude + "#Intent;scheme=https;");
            initializeMap(Lattitude, Longitude);

            var LocalityID = $scope.SingleRentProp.LocalityID;
            var PropertySubType = $scope.SingleRentProp.ProjectSubtype1;
            filterparameter = [];
            parameter1 = [];
            parameter2 = [];
            if (LocalityID != "" && LocalityID != undefined) {
                Pushfiltervalues(3, LocalityID, '');
            }
            if (PropertySubType != "" && PropertySubType != undefined) {
                Pushfiltervalues(14, PropertySubType, '');
            }
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3");

            PropertyRentListing("1", "5", "", "4", "", "0");
        });
    }
    $scope.SingleRentProperty(urlParam("PropertyID"), urlParam("FeedID"), urlParam("ListingID"), urlParam("FeedChannelID"), urlParam("Lattitude"), urlParam("Longitude"), urlParam("SaleListingID"));

});