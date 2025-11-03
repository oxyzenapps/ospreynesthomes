
var Is_pageLoaded = false;
var chatMessageChannel = "";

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
var app = angular.module("EditRent", ['angular.filter']).config([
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
app.controller("EditRentPage", function ($scope, $http, $timeout, $filter, $compile, ListingFactory, $rootScope) {
    $scope.main_model = {};
    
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
    function LoadAllPartials() {
        loadGoogleChartsAPI();
    }
    var infowindow;
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        var GoogleApiKey = $("#GoogleApiKey").val();

        script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000";
        script.type = "text/javascript";
        document.getElementsByTagName("head")[0].appendChild(script);
    }

    $scope.Get_Agency_Dev = function (PageCategoryID, PageID, SearchString, Mode) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        ListingFactory.Get_Agency_Dev(LoginFeedChannelID, PageCategoryID, PageID, SearchString).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result).table;
            if (PageCategoryID == "99") {
                $scope.AgencyList = obj;
            }
            else {
                $scope.DevList = obj;
            }
            if (Mode != "Load") {
                setTimeout(function () {
                    SelectInWrap($(".Listing_AgencyDev"));
                }, 100)
            }
        });
    }
    $scope.GetUnit = function (Unit_type) {
        $http.get("/workplace/GetUnit?Unit_type=" + Unit_type).then(function mySuccess(response) {
            if (Unit_type == "Area") {
                $scope.AreaUnit = response.data;
            }
            else if (Unit_type == "Length") {
                $scope.LengthUnitList = response.data;
            }
        });
    }
    $scope.showProjectStatus = function () {
        ListingFactory.showProjectStatus().then(function mySuccess(response) {
            $scope.ProjectStatus_List = $.parseJSON(response.ActionResult.result).table;
        });
    }
    $scope.SetCityLocality = function () {
        var obj = this.x;
        $scope.main_model.CityID = obj.CityID;
        $scope.main_model.LocalityID = obj.LocalityID;
        $scope.main_model.RegionID = obj.RegionID;
        $scope.main_model.PlaceName = obj.PlaceName;
    }
    $(document).on("keyup", ".SearchLocation_search", function () {
        var SearchString = $(this).val();
        if (SearchString.length >= 3) {
            $scope.ode_get_location_search(SearchString);
        }

    });
    $scope.ode_get_location_search = function (SearchString) {
        $http.get("/workplace/ode_get_location_search?SearchString=" + SearchString).then(function mySuccess(response) {
            $scope.location_search = response.data;
        });
    }
    $(document).on("keyup", ".SearchCHSRWA", function () {
        var value = $(this).val();
        if (value.length > 3) {
            $scope.GetCHSRWA(value);
        }
    });
    $scope.SetCHSRWA = function () {
        var obj = this.x;
        $scope.main_model.CHSRWAID = obj.CHSRWAID;
        $scope.main_model.CHSRWA_Name = obj.SocietyRWADescription;
    }
    $scope.GetCHSRWA = function (SearchString) {
        var CityID = $scope.main_model.CityID;
        if (!CityID) {
            CityID = "0";
        }
        ListingFactory.GetCHSRWA(SearchString, CityID).then(function mySuccess(response) {
            $scope.CHSRWAList = response;
        });
    }
    $scope.SearchProjectpopup = function (ProjectName) {
        var ProjectTypeID = "2";
        if ($scope.EditMode == "Land") {
            ProjectTypeID = "1";
        }
        else if ($scope.EditMode == "Flat") {
            ProjectTypeID = "2";
        }
        else if ($scope.EditMode == "Commercial") {
            ProjectTypeID = "6";
        }
        var CHSRWAID = $scope.main_model.CHSRWAID;
        if (!CHSRWAID) {
            CHSRWAID = "0";
        }
        var CityID = $scope.main_model.CityID;
        if (!CityID) {
            CityID = "0";
        }
        var LocalityID = $scope.main_model.LocalityID;
        if (!LocalityID) {
            LocalityID = "0";
        }
        $scope.GetProjectpopup(ProjectName, CHSRWAID, CityID, LocalityID, ProjectTypeID, "");
    }
    $scope.GetProjectpopup = function (ProjectName, CHSRWAID, CityID, LocalityID, ProjectTypeID, Mode) {
        ListingFactory.GetProjectpopup(ProjectName, CHSRWAID, CityID, LocalityID, ProjectTypeID).then(function mySuccess(response) {
            $scope.ProjectsList = response;
            if (Mode != "Load") {
                setTimeout(function () {
                    SelectInWrap($(".Listing_Project"));
                }, 100)
            }
        });
    }
    function BindIDMap(MapID, Lat, Lng) {
        var mapOptions = {
            zoom: 13,
            center: new google.maps.LatLng(Lat, Lng),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,
        };
        if (document.getElementById(MapID) != null) {
            map = new google.maps.Map(document.getElementById(MapID),
                mapOptions);
            var marker = new google.maps.Marker({
                map: map,
                position: new google.maps.LatLng(Lat, Lng),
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
    $(document).on("click", ".OpenMap", function (e) {
        var Longitude = $(this).attr("Longitude");
        var Latitude = $(this).attr("Latitude");
        if (Longitude != "" && Longitude != "0" && Longitude != undefined && Latitude != "" && Latitude != "0" && Latitude != undefined) {
            initializeMap(Latitude, Longitude);
        }
        else {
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
                            $(".ListingLocation").attr("Latitude", Latitude);
                            $(".ListingLocation").attr("Longitude", Longitude);
                            $("#LocationAutoComplete").attr("Latitude", Latitude);
                            $("#LocationAutoComplete").attr("Longitude", Longitude);
                            DragLocation(Latitude, Longitude);
                        }
                    });
                }
            }, 1000)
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
                var Formatted_address = result[0].formatted_address;
                var Pincode = result[0].pincode;
                $("#PinCode").val(Pincode);
                $("#Address1").val(Formatted_address);
            }
        })
    }
    $(document).on("click", ".Getcurrentlocation", function (e) {
        var agent = navigator.userAgent.toLowerCase();
        var isAndroid = agent.indexOf("android webview") > -1;
        if (!isAndroid) {
            ode_get_current_location();
        }
        else {
            window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
            ode_get_current_location();
        }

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
                var Address = Data.Address;
                var latitude = Data.latitude;
                var longitude = Data.longitude;
                $("#Address1").val(Address);
                $(".ListingLocation").attr("Latitude", latitude);
                $(".ListingLocation").attr("Longitude", longitude);
                $("#Latitude").val(latitude);
                $("#Longitude").val(longitude);
                BindIDMap("MapListing", latitude, longitude);
            },
            error: function (response) {
            }
        })
    }
    $(document).on("click", ".SaveLocation", function () {
        var Latitude = $("#LocationAutoComplete").attr("Latitude");
        var Longitude = $("#LocationAutoComplete").attr("Longitude");
        var Place = $("#LocationAutoComplete").val();
        if (Latitude) {
            BindIDMap("MapListing", Latitude, Longitude);
            $("#Address1").val(Place);
        }
    });
    $scope.Get_Agency_Dev('99', '1', '', "Load");
    $scope.Get_Agency_Dev('1', '1', '', "Load");
    $scope.GetUnit("Area");
    $scope.GetUnit("Length");
    $scope.showProjectStatus();
});
app.factory('ListingFactory', function ($http, $timeout, $q) {
    return {
        Get_Agency_Dev: function (LoginFeedChannelID, PageCategoryID, PageID, SearchString) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'LoginFeedChannelID': LoginFeedChannelID, 'PageCategoryID': PageCategoryID, 'PageID': PageID, 'SearchString': SearchString
            });
            $http({ method: 'POST', url: '/workplace/Get_Agency_Dev', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        GetCHSRWA: function (SearchString, CityID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'SearchString': SearchString, 'CityID': CityID
            });
            $http({ method: 'POST', url: '/workplace/GetCHSRWA', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        GetProjectpopup: function (ProjectName, CHSRWAID, CityID, LocalityID, ProjectTypeID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ProjectName': ProjectName, 'CHSRWAID': CHSRWAID, 'CityID': CityID, 'LocalityID': LocalityID, 'ProjectTypeID': ProjectTypeID
            });
            $http({ method: 'POST', url: '/workplace/GetProjectpopup', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        showProjectStatus: function () {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({});
            $http({ method: 'POST', url: '/workplace/showProjectStatus', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
    }
});
$(document).ready(function () {
    screenlavel($("#Listing_ScreenBox"));
})