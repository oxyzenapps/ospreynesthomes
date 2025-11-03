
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
var app = angular.module("EditRealState", ['angular.filter']).config([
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
app.controller("EditRealStatePage", function ($scope, $http, $timeout, $filter, $compile, ListingFactory, $rootScope) {
    $scope.main_model = {};
    $scope.EditMode = 'Flat';

    if (urlParam("EditMode") == "Land") {
        $scope.EditMode = 'Land';
    }
    if (urlParam("EditMode") == "Commercial") {
        $scope.EditMode = 'Commercial';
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
    function LoadAllPartials() {
        loadGoogleChartsAPI();
    }
    var infowindow;
    var GetPropertyId;
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        var GoogleApiKey = $("#GoogleApiKey").val();

        script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000";
        script.type = "text/javascript";
        document.getElementsByTagName("head")[0].appendChild(script);
    }
    $scope.crm_bindKnowledgeBaseArticleClass = function () {
        $http.get("/workplace/crm_bindKnowledgeBaseArticleClass").then(function mySuccess(response) {
            $scope.ArticleClassList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.crm_bind_KnowledgeBaseContentID = function () {
        $http.get("/workplace/crm_bind_KnowledgeBaseContentID").then(function mySuccess(response) {
            $scope.KnowledgeBaseContent = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.crm_bindKnowledgeBaseArticleClass();
    $scope.crm_bind_KnowledgeBaseContentID();

    $scope.PropertyData = function (Project_TypeID) {
        if ($scope.EditMode == "Land") {
            Project_TypeID = "1";
        }
        else if ($scope.EditMode == "Commercial") {
            Project_TypeID = "6";
        }
        $http.get("/workplace/PropertyData?Project_TypeID=" + Project_TypeID).then(function mySuccess(response) {
            $scope.ProjSubType_List = $.parseJSON(response.data.ActionResult.result[0]);
            $scope.OwnershipType_List = $.parseJSON(response.data.ActionResult.result[1]);
            $scope.HouseConfig_List = $.parseJSON(response.data.ActionResult.result[2]);
            $scope.Direction_List = $.parseJSON(response.data.ActionResult.result[3]);
            $scope.ViewType_List = $.parseJSON(response.data.ActionResult.result[4]);
            $scope.AreaType_List = $.parseJSON(response.data.ActionResult.result[5]);
            $scope.FurnishedStatus_List = $.parseJSON(response.data.ActionResult.result[6]);
            $scope.PropertyStatus_List = $.parseJSON(response.data.ActionResult.result[7]);
            var obj_Amen = $.parseJSON(response.data.ActionResult.result[8]);
            $scope.Amen_Cat = obj_Amen.table;
            $scope.Amen_Type = obj_Amen.table1;
            $scope.Amen_SubType = obj_Amen.table2;
            $scope.Parking_List = $.parseJSON(response.data.ActionResult.result[9]);
            $scope.Electric_List = $.parseJSON(response.data.ActionResult.result[10]);
            $scope.Water_List = $.parseJSON(response.data.ActionResult.result[11]);
            $scope.RentPeriod_List = $.parseJSON(response.data.ActionResult.result[12]);
            $scope.LandType_List = $.parseJSON(response.data.ActionResult.result[13]);
            $scope.LandConsType_List = $.parseJSON(response.data.ActionResult.result[14]);
            $scope.PlotShape_List = $.parseJSON(response.data.ActionResult.result[15]);
            $scope.PlotLocation_List = $.parseJSON(response.data.ActionResult.result[16]);
            $scope.Get_SinglePropertyData(urlParam("Property_id"), urlParam("SaleListingID"));

        });
    }
    $scope.PropertyData("2");
    $scope.BindOnProject_Data = function (ProjectID) {
        $http.get("/workplace/BindOnProject_Data?ProjectID=" + ProjectID).then(function mySuccess(response) {
            var obj_Amen = $.parseJSON(response.data.ActionResult.result[0]);
            var obj_Config = $.parseJSON(response.data.ActionResult.result[1]);
            $scope.Rera_List = $.parseJSON(response.data.ActionResult.result[2]);
            $scope.ProjectImages_List = $.parseJSON(response.data.ActionResult.result[3]);
            $scope.ProjectDoc_List = $.parseJSON(response.data.ActionResult.result[4]);
        });
    }
    //$scope.BindOnProject_Data("606");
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
    $scope.GatedCommunityType = function () {
        ListingFactory.GatedCommunityType().then(function mySuccess(response) {
            $scope.GatedCommunityTypeList = $.parseJSON(response.ActionResult.result);
        });
    }
    function BindIDMap(MapID, Lat, Lng) {
        try {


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

        catch (exception) {
            //BindIDMap(MapID, Lat, Lng)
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
    $scope.showProjectStatus = function () {
        ListingFactory.showProjectStatus().then(function mySuccess(response) {
            $scope.ProjectStatus_List = $.parseJSON(response.ActionResult.result).table;
        });
    }
    $scope.BindTaxGroup = function () {
        ListingFactory.BindTaxGroup().then(function mySuccess(response) {
            $scope.TaxGroup_List = $.parseJSON(response.ActionResult.result);
        });
    }


    $(document).on("change", "#TaxInclusive", function () {
        if ($(this).prop("checked")) {
            $(".TaxDisabledContent").addClass("disabled-content");
        }
        else {
            $(".TaxDisabledContent").removeClass("disabled-content");
        }
    })
    $(document).on("change", ".ListingBy", function () {
        var value = $(this).attr("value");
        $(".AgencyShowHide,.DevShowHide,.CommissionShowHide").addClass("hide");
        if (value == "2") {
            $(".AgencyShowHide,.CommissionShowHide").removeClass("hide");
        }
        else if (value == "1") {
            $(".DevShowHide").removeClass("hide");
        }
    })
    $scope.Get_SingleProperty_MoreData = function (Property_id, TransactionId) {
        $http.get("/workplace/Get_SingleProperty_MoreData?Property_id=" + Property_id + "&TransactionId=" + TransactionId).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result[0]);
            var obj1 = $.parseJSON(response.data.ActionResult.result[1]);

        });
    }
    $scope.Get_SuitableFor = function (ProjectSubTypeID) {
        $http.get("/workplace/Get_SuitableFor?ProjectSubTypeID=" + ProjectSubTypeID).then(function mySuccess(response) {
            $scope.SuitableForList = $.parseJSON(response.data.ActionResult.result[0]);
        });
    }
    $scope.Get_LocationHub = function (ProjectSubTypeID) {
        $http.get("/workplace/Get_LocationHub?ProjectSubTypeID=" + ProjectSubTypeID).then(function mySuccess(response) {
            $scope.LocationHubList = $.parseJSON(response.data.ActionResult.result[0]);
        });
    }
    $scope.Get_ZoneType = function (ProjectSubTypeID) {
        $http.get("/workplace/Get_ZoneType?ProjectSubTypeID=" + ProjectSubTypeID).then(function mySuccess(response) {
            $scope.ZoneTypeList = $.parseJSON(response.data.ActionResult.result[0]);
        });
    }
    $scope.Get_LocationNear = function (ProjectSubTypeID) {
        $http.get("/workplace/Get_LocationNear?ProjectSubTypeID=" + ProjectSubTypeID).then(function mySuccess(response) {
            $scope.LocationNearList = $.parseJSON(response.data.ActionResult.result[0]);
        });
    }
    $scope.BindLocationHubFields = function (id) {
        $("#ProjectSubType").val(id);
        $scope.Get_SuitableFor(id);
        $scope.Get_LocationHub(id);
        $scope.Get_ZoneType(id);
        $scope.Get_LocationNear(id);
    }
    $scope.SelectRera = function (id) {
        $("#ReraState").val(id);
        var ob = $scope.Proj_ConfigList.filter(y => y.rerastate_id == id);
        if (ob.length > 0) {
            $("#RERANumber").val(ob[0].rera_registration_number);
            $(".ReraStateName").html(ob[0].rerastate);
        }
    }
    $scope.CheckSuitable = function () {
        $(".OtherSuitableFor").addClass("hide");
        $(".SuitableFor:checked").each(function () {
            var value = $(this).val();
            if (value == "15") {
                $(".OtherSuitableFor").removeClass("hide");
            }
        })
    }
    $scope.CheckZoneType = function () {
        $(".OtherZoneType").addClass("hide");
        $(".ZoneType:checked").each(function () {
            var value = $(this).val();
            if (value == "7") {
                $(".OtherZoneType").removeClass("hide");
            }
        })
    }
    $scope.CheckLocationHub = function () {
        $(".OtherLocationHub").addClass("hide");
        $(".LocationHub:checked").each(function () {
            var value = $(this).val();
            if (value == "3") {
                $(".OtherLocationHub").removeClass("hide");
            }
        })
    }
    $scope.CheckLocationNear = function () {
        $(".OtherLocationNear").addClass("hide");
        $(".LocationNear:checked").each(function () {
            var value = $(this).val();
            if (value == "8") {
                $(".OtherLocationNear").removeClass("hide");
            }
        })
    }
    $scope.SaveZone_location_hub_Suitablity = function () {
        var SuitableFor = [];
        var ZoneType = [];
        var LocationHub = [];
        var LocationNear = [];
        var Other_Suitablity = "";
        var Other_LocationHub = "";
        var Other_ZoneType = "";
        var Other_LocationNear = "";
        var PropertyID = $scope.Property_id;
        $(".SuitableFor:checked").each(function () {
            var value = $(this).val();
            SuitableFor.push(value);
            if (value == "15") {
                Other_Suitablity = $("#Other_Suitablity").val();
            }
        })
        $(".ZoneType:checked").each(function () {
            var value = $(this).val();
            ZoneType.push(value);
            if (value == "7") {
                Other_ZoneType = $("#Other_ZoneType").val();
            }
        })
        $(".LocationHub:checked").each(function () {
            var value = $(this).val();
            LocationHub.push(value);
            if (value == "3") {
                Other_LocationHub = $("#Other_LocationHub").val();
            }
        })
        $(".LocationNear:checked").each(function () {
            var value = $(this).val();
            LocationNear.push(value);
            if (value == "8") {
                Other_LocationNear = $("#Other_LocationNear").val();
            }
        })
        var ProjectSubTypeID = $("#ProjectSubType").val();
        var SuitablityID = "0";
        var LocationHubID = "0";
        var ZoneTypeID = "0";
        var LocationNearID = "0";
        if (SuitableFor.length > 0) {
            SuitablityID = SuitableFor.join(",");
        }
        if (ZoneType.length > 0) {
            ZoneTypeID = ZoneType.join(",");
        }
        if (LocationHub.length > 0) {
            LocationHubID = LocationHub.join(",");
        }
        if (LocationNear.length > 0) {
            LocationNearID = LocationNear.join(",");
        }

        $scope.Insert_Property_Zone_location_hub_Suitablity("Insert", PropertyID, ProjectSubTypeID, LocationHubID, SuitablityID, ZoneTypeID, LocationNearID, Other_LocationHub,
            Other_Suitablity, Other_ZoneType, Other_LocationNear);
    }
    $scope.floorindex = 0;
    $scope.PropertyCommercial_Data = function (PropertyID) {
        $http.get("/workplace/PropertyCommercial_Data?PropertyID=" + PropertyID).then(function mySuccess(response) {
            $scope.CapacityData = $.parseJSON(response.data.ActionResult.result[0]);
            $scope.LeasedData = $.parseJSON(response.data.ActionResult.result[1]);
            $scope.LocationHubData = $.parseJSON(response.data.ActionResult.result[2]).table;
            $scope.FloorWiseData = $.parseJSON(response.data.ActionResult.result[3]);
        });
    }
    $scope.AddFloorIndex = function () {
        var Findex = $scope.FloorWiseData.length;
        Findex = parseInt(Findex) + 1;
        var obj = {
            areaunit: "Sq Ft",
            areaunitid: 4,
            builtuparea: 0,
            carpetarea: 0,
            floor_number: Findex,
            height: 0,
            length: 0,
            lengthunit: "Ft",
            lengthunitid: 1,
            propertyid: $scope.Property_id,
            width: 0
        }
        $scope.FloorWiseData.push(obj);
    }
    $scope.GetRooms = function (Property_id) {
        $http.get("/workplace/GetRooms?Property_id=" + Property_id).then(function mySuccess(response) {
            $scope.P_Rooms = $.parseJSON(response.data.ActionResult.result[0]);
        });
    }
    $scope.DeleteRoom = function () {
        $scope.DataToDelete = {};
        var ob = this.x;
        $scope.DataToDelete.Mode = "Room";
        $scope.DataToDelete.AreaID = ob.areaid;
        $scope.DataToDelete.Plot = ob.plotapartmentunitnumber;
        $scope.DataToDelete.FloorNumber = ob.floornumber;
    }
    $scope.DeleteData = function () {
        var Data = $scope.DataToDelete;
        var Property_ID = $scope.Property_id;
        if (Data.Mode == "Room") {
            var AreaID = Data.AreaID;
            var Plot = Data.Plot;
            var FloorNumber = Data.FloorNumber;
            $scope.insert_update_Construction("Delete", Property_ID, Plot, FloorNumber, AreaID);
        }
    }
    $scope.Get_SinglePropertyData = function (Property_id, SaleListID) {
        if (Property_id && SaleListID) {
            $scope.Property_id = Property_id;
            $scope.GlobalSaleListingID = SaleListID;
            $http.get("/workplace/Get_SinglePropertyData?Property_id=" + Property_id + "&SaleListID=" + SaleListID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                var obj1 = $.parseJSON(response.data.ActionResult.result[1]);
                var obj2 = $.parseJSON(response.data.ActionResult.result[2]);//Flat
                var obj3 = $.parseJSON(response.data.ActionResult.result[3]);//land
                var obj4 = $.parseJSON(response.data.ActionResult.result[4]);
                var obj5 = $.parseJSON(response.data.ActionResult.result[5]);//Land
                var obj6 = $.parseJSON(response.data.ActionResult.result[6]);
                var obj7 = $.parseJSON(response.data.ActionResult.result[7]);
                var obj8 = $.parseJSON(response.data.ActionResult.result[8]);
                var obj9 = $.parseJSON(response.data.ActionResult.result[9]);
                var obj_SL = $.parseJSON(response.data.ActionResult.result[10]);
                var obj_Amen = $.parseJSON(response.data.ActionResult.result[11]);
                var obj12 = $.parseJSON(response.data.ActionResult.result[12]);
                var obj13 = $.parseJSON(response.data.ActionResult.result[13]);
                $scope.GetRooms(Property_id);
                //$scope.P_Rooms = $.parseJSON(response.data.ActionResult.result[14]);
                var response = obj;
                if ($scope.EditMode == "Commercial") {
                    $scope.PropertyCommercial_Data(Property_id);
                }
                if (obj) {
                    if (obj.table.length > 0) {
                        $scope.P_Proj = obj.table[0];
                    }
                }
                
                if (obj_SL && obj_SL.length > 0) {
                    obj_SL = obj_SL[0];
                    $scope.obj_SL = obj_SL;
                }
                //2
                $scope.PropertyTitle = $scope.P_Proj.propertytitle;
                $scope.main_model.CityID = $scope.P_Proj.cityid;
                $scope.main_model.LocalityID = $scope.P_Proj.localityid;
                $scope.main_model.RegionID = $scope.P_Proj.regionid;
                $scope.main_model.PlaceName = $scope.P_Proj.locality + "," + $scope.P_Proj.region + "," + $scope.P_Proj.city;
                $scope.main_model.CHSRWAID = $scope.P_Proj.chsid;
                $scope.main_model.CHSRWA_Name = $scope.P_Proj.chsname;
                //2 end
                //3-4
                if (obj1) {
                    if (obj1.table.length > 0) {
                        $scope.P_Address = obj1.table[0];
                        BindIDMap("MapListing", $scope.P_Address.latitude, $scope.P_Address.longitude);
                    }
                }
                //3 end
                //5
                if (obj13 && obj13.length > 0) {
                    $scope.Proj_ReraStateList = obj13;
                    $scope.P_Rera = obj13[0];
                }
                //5 end
                //6
                if (obj2 && obj2.length > 0) {
                    $scope.P_Ptypes = obj2[0];
                }
                if (obj3) {
                    if (obj3.table.length > 0) {
                        $scope.P_Landtypes = obj3.table[0];
                    }
                    if (obj3.table.length > 0) {
                        $scope.P_LandPSubtypes = obj3.table1[0];
                    }
                }

                //6 end
                //7-8
                if (obj4 && obj4.length > 0) {
                    $scope.P_Direc = obj4[0];
                }
                if (obj5) {
                    if (obj5.table.length > 0) {
                        $scope.P_LandDetail = obj5.table[0];
                        $scope.LandPlotID = $scope.P_LandDetail.landplotid;
                    }
                    if (obj5.table3.length > 0) {
                        $scope.P_LandFSI = obj5.table3[0];
                    }
                    if (obj5.table2.length > 0) {
                        $scope.P_FSIValue = obj5.table2[0];
                    }
                }
                
                //7-8 end
                //9
                if (obj6 && obj6.length > 0) {
                    $scope.P_Construction = obj6[0];
                }
                //9 end
                //10
                if (obj7) {
                    if (obj7.table.length > 0) {
                        $scope.P_Status = obj7.table[0];
                    }
                    if (obj7.table1.length > 0) {
                        $scope.P_Prop_Status = obj7.table1[0];
                    }
                }
                //10 end
                //11
                if (obj8 && obj8.length > 0) {
                    $scope.P_Utility = obj8[0];
                }
                //11 end
                //12-13
                if (obj9 && obj9.length > 0) {
                    $scope.P_More_SL = obj9[0];
                }
                //12-13 end
                $("#DD_SaleType").find("option").removeAttr("selected");
                //Amenities
                $(".Amenties_SubType").prop("checked", false);
                $scope.Amenities = obj_Amen.table;
                $.each($scope.Amenities, function (i) {
                    $(".Amenties_SubType[Feature_subtypeid='" + $scope.Amenities[i].feature_subtypeid + "']").prop("checked", true);
                })
                $(".CB_Parking").prop("checked", false);
                $scope.Amenities_Park = obj_Amen.table2;
                $.each($scope.Amenities_Park, function (i) {
                    $(".CB_Parking[value='" + $scope.Amenities_Park[i].parkingtypeid + "']").prop("checked", true);
                })

                //Amenties End
                //Image
                if (obj12 && obj12.length > 0) {
                    $scope.P_Images = obj12.filter(y => y.documentfiletypegroupid == 1);
                    $scope.P_Docs = obj12.filter(y => y.documentfiletypegroupid == 2);
                }
                //Image end
                $scope.TransactionID = obj_SL.transactionid;
                $scope.GlobalFeedChannelListingID = obj_SL.feedchannellistingid;
                $("#DD_SaleType").find("option[value='" + obj_SL.saletype + "']").attr("selected", "selected");
                $(".AgencyShowHide,.DevShowHide,.CommissionShowHide").addClass("hide");
                $(".CommissionShowHide").addClass("hide");
                if (obj_SL.listingbyid == "3") {
                }
                else if (obj_SL.listingbyid == "2") {
                    $(".AgencyShowHide,.CommissionShowHide").removeClass("hide");
                    $(".AgencyName").html(obj_SL.listingbyname);
                    $("#AgencyFeedChannelID").val(obj_SL.listingbyfeedchanelid);
                }
                else if (obj_SL.listingbyid == "1") {
                    $(".DevShowHide").removeClass("hide");
                    $(".DeveloperName").html(obj_SL.listingbyname);
                    $("#DevFeedChannelID").val(obj_SL.listingbyfeedchanelid);
                }
                $scope.BindFlatFieldsOverProject($scope.P_Proj.project_id, "Load");
                if ($scope.EditMode == "Commercial" && $scope.P_Ptypes.project_subtypeid && $scope.P_Ptypes.project_subtypeid != '0') {
                    $scope.Get_SuitableFor($scope.P_Ptypes.project_subtypeid);
                    $scope.Get_LocationHub($scope.P_Ptypes.project_subtypeid);
                    $scope.Get_ZoneType($scope.P_Ptypes.project_subtypeid);
                    $scope.Get_LocationNear($scope.P_Ptypes.project_subtypeid);
                }
                if ($scope.P_Ptypes.project_config_id && $scope.P_Ptypes.project_config_id != '0') {
                    $scope.bindFlatConstructArea($scope.P_Ptypes.project_config_id);
                }

                var Images = $scope.P_Images;
                if (Images.length>0) {
                    $("#GridPicstab").html("");
                    $.each(Images, function (data, value) {
                        if ($('#GridPicstab').find("img[src='" + value.documentfile + "']").length == 0) {
                            var Contenthtml = $("#Div_Pics").get(0).innerHTML;
                            $("#GridPicstab").append(Contenthtml);
                            $("#GridPicstab").find(".ListAppendele:last-child").find(".ListAppendImage").attr("src", value.documentfile);
                            $("#GridPicstab").find(".ListAppendele:last-child").find(".ListAppendData").attr("documentid", value.documentid).attr("From","Image")
                        }
                    });
                }
                var Docs = $scope.P_Docs;
                if (Docs.length > 0) {
                    $("#GridDocstab").html("");
                    $.each(Docs, function (data, value) {
                        if ($('#GridDocstab').find("img[docurl='" + value.documentfile + "']").length == 0) {
                            var Contenthtml = $("#Div_Docs").get(0).innerHTML;
                            $("#GridDocstab").append(Contenthtml);
                            $("#GridDocstab").find(".ListAppendele:last-child").find(".ListAppendImage").attr("docurl", value.documentfile).attr("src", value.filetypeimage);
                            $("#GridDocstab").find(".ListAppendele:last-child").find(".ListAppendData").attr("documentid", value.documentid).attr("From", "Image");
                            $("#GridDocstab").find(".ListAppendele:last-child").find(".ListAppendName").html(value.propertydocumentdescription);
                        }
                    });
                }
                screenlavel($("#Listing_ScreenBox"));

            });
        }
    }
    $scope.bindFlatConstructArea = function (id) {
        if (id && $scope.Proj_ConfigList) {
            $('#ProjectConfigID').val(id);
            $(".ProjectDisabledContent").addClass("disabled-content")
            var Data = $scope.Proj_ConfigList.filter(y => y.project_config_id == id);
            if (Data.length > 0) {
                Data = Data[0];
                var ProjectConfigID = Data.project_config_id;
                var ProjectID = Data.project_id;
                $("#Cons_AreaUnit").val(Data.area_unitid);
                $(".Cons_AreaUnitName").html(Data.area_unit);
                $('#RERACarpetArea').val(Data.carpet_area_rera + " " + Data.area_unit);
                $('#ExtensionArea').val(Data.extension_area_rera + " " + Data.area_unit);
                $('#SaleableArea').val(Data.salable_area + " " + Data.area_unit);
                $('#TotalArea').val(Data.total_area_rera + " " + Data.area_unit);
                $("#totalconstamount").val(Data.total_value);
                //$scope.obj_SL.taxinclusive = true;
                $("#TaxInclusive").prop("checked", true);
                $(".TaxDisabledContent").addClass("disabled-content");
                $("#HousingConfig").val(Data.housingunit_configid);
                $(".HousingConfigName").html(Data.config);
                //BindRoomsproject(ProjectID, ProjectConfigID);

            }
            //$('#getFlatLandLengthunit').attr("disabled", "disabled");
            //$('#getFlatlandareaunit1').attr("disabled", "disabled");
        }
        else {
            $(".ProjectDisabledContent").removeClass("disabled-content")
            $("#TaxInclusive").prop("checked", false);
            $(".TaxDisabledContent").removeClass("disabled-content");
            $('#RERACarpetArea,#ExtensionArea,#SaleableArea,#TotalArea,#totalconstamount').val(0);
        }
    }

    function BindRoomsproject(ProjectID, ProjectConfigID) {
        $.ajax({
            url: "/workplace/BindRoomsproject",
            data: { ProjectID: ProjectID, ProjectConfigID: ProjectConfigID },
            async: false,
            success: function (response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                var SpaceLength = "";
                var SpaceWidth = "";
                var LandArea = "";
                if (obj.length > 0) {
                    $("#AreaType").val(obj.id);
                    $(".AreaTypeName").html();
                    SpaceLength = obj.length;
                    SpaceWidth = obj.width;
                    LandArea = obj.actual_area;
                    //SpaceLength = FlatIndianFormat(response.Length);
                    //SpaceWidth = FlatIndianFormat(response.Width);
                    //LandArea = FlatIndianFormat(response.Actual_Area);
                    $('#getFlatLandLengthunit').find("option[shortform='" + response.Length_Unit + "']").attr("selected", true);
                    //$('#getFlatlandareaunit').find("option[class='" + response.AreaUnit + "']").attr("selected", true);
                    $('#getFlatlandareaunit1').find("option[shortform='" + response.Area_Unit + "']").attr("selected", true);

                    $('#getFlatLandLengthunit').attr("disabled", "disabled");
                    $('#getFlatlandareaunit1').attr("disabled", "disabled");
                }
                $("#FlatLandLength").val(SpaceLength + " " + response.Length_Unit);
                $(".getFlatConstWidth").val(SpaceWidth + " " + response.Length_Unit);
                $(".getFlatConstArea").val(LandArea + " " + response.Area_Unit);
            }
        });
    }
    $scope.SelectProj = function (ProjectID) {
        $('#ProjectID').val(ProjectID);
        $scope.BindFlatFieldsOverProject(ProjectID, "");
    }
    $scope.BindFlatFieldsOverProject = function (ProjectID, Mode) {
    //function BindFlatFieldsOverProject(ProjectID,Mode) {
        if (ProjectID && ProjectID != "0") {
            $("#FlatProjectConfig").show();
            $.ajax({
                type: "POST",
                url: "/workplace/BindFieldsOverLandproject",
                data: { ProjectID: ProjectID },
                async: false,
                success: function (response) {
                    var obj = $.parseJSON(response.ActionResult.result[0]);
                    var obj1 = $.parseJSON(response.ActionResult.result[1]);
                    var obj2 = $.parseJSON(response.ActionResult.result[2]);
                    var obj3 = $.parseJSON(response.ActionResult.result[3]);
                    var obj4 = $.parseJSON(response.ActionResult.result[4]);
                    if (obj) {
                        if (obj.table2.length > 0) {
                            $scope.Proj_Amenities = obj.table2;
                        }
                    }
                    if (obj1) {
                        if (obj1.table1.length > 0) {
                            $scope.Proj_ConfigList = obj1.table1;
                        }
                    }
                    
                    if (Mode == "Load") {
                        if ($scope.Amenities.length < 1 && $scope.Proj_Amenities) {
                            $(".Amenties_SubType").prop("checked", false);
                            $.each($scope.Proj_Amenities, function (i,value) {
                                $(".Amenties_SubType[Feature_subtypeid='" + value.feature_subtypeid + "']").prop("checked", true);
                            })
                        }
                        var Project_Config_ID = $scope.P_Ptypes.project_config_id;
                        if (Project_Config_ID && Project_Config_ID != "0" && $scope.Proj_ConfigList) {
                            var Data = $scope.Proj_ConfigList.filter(y => y.project_config_id == Project_Config_ID);
                            if (Data) {
                                $(".ProjectConfigName").html(Data[0].projectconfig);
                            }
                        }
                        if (!$scope.P_Rera) {
                            if (obj4 && obj4.length > 0) {
                                $("#ReraRegistered").prop("checked", true);
                                $scope.Proj_ReraStateList = obj4;
                                $("#RERANumber").val(obj4[0].rera_registration_number);
                                $("#ReraState").val(obj4[0].rerastate_id);
                                $(".ReraStateName").html(obj4[0].rerastate);
                            }
                        }
                    }
                    else {
                        $(".Amenties_SubType").prop("checked", false);
                        $.each($scope.Proj_Amenities, function (i, value) {
                            $(".Amenties_SubType[Feature_subtypeid='" + value.feature_subtypeid + "']").prop("checked", true);
                        })

                        $("#ProjectConfigID").val("0");
                        $(".ProjectConfigName").html("Select");

                        if (obj4 && obj4.length > 0) {
                            $("#ReraRegistered").prop("checked", true);
                            $scope.Proj_ReraStateList = obj4;
                            $("#RERANumber").val(obj4[0].rera_registration_number);
                            $("#ReraState").val(obj4[0].rerastate_id);
                            $(".ReraStateName").html(obj4[0].rerastate);

                        }
                        else {
                            $("#ReraRegistered").prop("checked", false);
                            $scope.Proj_ReraStateList = {};
                            $("#RERANumber").val("");
                            $("#ReraState").val(0);
                            $(".ReraStateName").html("");
                        }
                    }
                    
                    ///$("#getFlatlandareaunit").find("option[shortform='" + x[0].Unit_name + "']").attr("selected", true);

                    $(".ProjectDisabledContent").addClass("disabled-content")
                    $(".TaxDisabledContent").addClass("disabled-content");
                    $("#TaxInclusive").prop("checked", true);

                    //BindRoomsproject(ProjectID, x[0].Project_Config_Id);
                    if (Mode == "" || (Mode == "Load" && $scope.P_Images.length < 1)) {
                        var Images = obj2;
                        $scope.ProjectImages_List = obj2;
                        if (Images) {
                            $("#GridPicstab").html("");
                        }
                        if (Images) {
                            $.each(Images, function (data, value) {
                                if ($('#GridPicstab').find("img[src='" + value.documentfile + "']").length == 0) {
                                    var Contenthtml = $("#Div_Pics").get(0).innerHTML;
                                    $("#GridPicstab").append(Contenthtml);
                                    $("#GridPicstab").find(".ListAppendele:last-child").find(".ListAppendImage").attr("src", value.full_file_path);
                                    $("#GridPicstab").find(".ListAppendele:last-child").find(".PicsEdit").addClass("hide");
                                    $("#GridPicstab").find(".ListAppendele:last-child").addClass("FromProj");
                                    $("#GridPicstab").find(".ListAppendele:last-child").find(".PicsDelete").attr("From", "Project")
                                }
                            });
                        }
                    }
                    if (Mode == "" || (Mode == "Load" && $scope.P_Docs.length < 1)) {
                        var Docs = obj3;
                        $scope.ProjectDoc_List = obj3;
                        if (Docs) {
                            $("#GridDocstab").html("");
                        }
                        if (Docs) {
                            $.each(Docs, function (data, value) {
                                if ($('#GridDocstab').find("img[docurl='" + value.documentfile + "']").length == 0) {
                                    var Contenthtml = $("#Div_Docs").get(0).innerHTML;
                                    $("#GridDocstab").append(Contenthtml);
                                    $("#GridDocstab").find(".ListAppendele:last-child").find(".ListAppendImage").attr("docurl", value.full_file_path).attr("src", value.filetypeimage);
                                    $("#GridDocstab").find(".ListAppendele:last-child").find(".DocsDelete").attr("From", "Project");
                                    $("#GridDocstab").find(".ListAppendele:last-child").find(".ListAppendName").html(value.title);
                                    $("#GridDocstab").find(".ListAppendele:last-child").find(".DocsEdit").addClass("hide");
                                    $("#GridDocstab").find(".ListAppendele:last-child").addClass("FromProj");
                                }
                            });
                        }
                    }
                    
                }
            })
        }
    }
    $scope.ImgDocData = {};
    $(document).on("click", ".PicsEdit", function () {
        $scope.PicDocMode = "EditPic";
        var documentid = $(this).attr("documentid");
        var ImageDetail = $scope.P_Images.filter(x => x.documentid == documentid);
        //$scope.EditDataImgDoc = ImageDetail[0];
        $scope.$apply(function () {
            $scope.ImgDocData = ImageDetail[0];
        });
    });
    $(document).on("click", ".DocsEdit", function () {
        $scope.PicDocMode = "EditDoc";
        var documentid = $(this).attr("documentid");
        var ImageDetail = $scope.P_Docs.filter(x => x.documentid == documentid);
        //$scope.ImgDocData = ImageDetail[0];
        $scope.$apply(function () {
            $scope.ImgDocData = ImageDetail[0];
        });
    });
    $scope.SaveEdit_ImageDoc = function () {
        var obj = $scope.ImgDocData;
        var original = "0";
        if (obj.originalavailableforinspection == true) {
            original = "1";
        }
        var Title = $("#TitleDesc").val();
        var sortorder = $("#EditSortorder").val();
        var AgencyName = $("#EditAgencyName").val();
        var DocumentClassID = $("#DocumentClassID").val();
        var ContentTypeID = $("#ContentTypeID").val();
        if (!AgencyName) {
            AgencyName = "";
        }
        var DocumentFile = obj.documentfile.replace("https://cdn.oxyzenhomes.com/oxyzenhomes", "");
        $scope.SavePicDoc(obj.propertyid, obj.plotapartmentunitnumber, obj.documentid, DocumentFile, obj.docurl, obj.documentfiletypegroupid, obj.documenttypeid, DocumentClassID,
            ContentTypeID, Title, AgencyName, original, sortorder, "Insert");
    }
    $scope.SavePicDoc = function (PropertyID, PlotApartmentUnitNumber, DocumentID, DocumentFile, DocUrl, DocumentFileTypeGroupID, DocumentTypeID, DocumentClassID,
        PropertyDocumentTypeID, PropertyDocumentDescription, DocumentAgencyName, OriginalAvailableForInspection, SortOrder, ActionType) {
        var FeedChannelID = urlParam("FeedChannelID");
        if (!FeedChannelID) {
            FeedChannelID = "0";
        }
        $http.get("/workplace/InsertProjectPropertyDocument?PropertyID=" + PropertyID + "&PlotApartmentUnitNumber=" + PlotApartmentUnitNumber + "&DocumentID=" + DocumentID +
            "&DocumentFile=" + DocumentFile + "&DocUrl=" + DocUrl + "&DocumentFileTypeGroupID=" + DocumentFileTypeGroupID + "&DocumentTypeID=" + DocumentTypeID + "&DocumentClassID=" + DocumentClassID + 
            "&PropertyDocumentTypeID=" + PropertyDocumentTypeID + "&PropertyDocumentDescription=" + PropertyDocumentDescription + "&DocumentAgencyName=" + DocumentAgencyName +
            "&OriginalAvailableForInspection=" + OriginalAvailableForInspection + "&SortOrder=" + SortOrder + "&ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
                Insert_ProjectPropertyDocument(PropertyID);
        });
    }
    $(document).on("click", ".PicsDelete", function () {
        $this = $(this);
        var From = $(this).attr("From");
        if (From == "Project") {
            $(this).closest(".ListAppendele").remove();
        }
        else {
            var DocumentID = $(this).attr("documentid");
            GetPropertyId = $scope.Property_id;
            if (DocumentID && DocumentID != "0") {
                $.ajax({
                    type: "Get",
                    url: "/workplace/InsertProjectPropertyDocument",
                    data: {
                        PropertyID: GetPropertyId, PlotApartmentUnitNumber: "", DocumentID: DocumentID, DocumentFile: "", DocUrl: "", DocumentFileTypeGroupID: "1",
                        DocumentTypeID: "0", DocumentClassID: "0", PropertyDocumentTypeID: "", PropertyDocumentDescription: "",
                        DocumentAgencyName: "", OriginalAvailableForInspection: "", ActionType: "Delete"
                    },
                    async: false,
                    success: function (response) {
                        $this.closest(".ListAppendele").remove();
                    }
                });
            }
        }
    });
    $(document).on("click", ".DocsDelete", function () {
        $this = $(this);
        var From = $(this).attr("From");
        if (From == "Project") {
            $(this).closest(".ListAppendele").remove();
        }
        else {
            var DocumentID = $(this).attr("documentid");
            GetPropertyId = $scope.Property_id;
            if (DocumentID && DocumentID != "0") {
                $.ajax({
                    type: "Get",
                    url: "/workplace/InsertProjectPropertyDocument",
                    data: {
                        PropertyID: GetPropertyId, PlotApartmentUnitNumber: "", DocumentID: DocumentID, DocumentFile: "", DocUrl: "", DocumentFileTypeGroupID: "2",
                        DocumentTypeID: "0", DocumentClassID: "0", PropertyDocumentTypeID: "", PropertyDocumentDescription: "",
                        DocumentAgencyName: "", OriginalAvailableForInspection: "", ActionType: "Delete"
                    },
                    async: false,
                    success: function (response) {
                        $this.closest(".ListAppendele").remove();
                    }
                });
            }
        }
    });

    //Save
    $scope.SaveData = function (Mode) {
    //$scope.SaveData = function () {
        var AgencyFeedChannelID = $("#AgencyFeedChannelID").val();
        var DevFeedChannelID = $("#DevFeedChannelID").val();
        if (Mode == "Account") {//1
            insert_PropertyManaged();
        }
        else if (Mode == "Project") {
            //var Lat = $("#Latitude").val();
            //var Lng = $("#Longitude").val();
            //BindIDMap("MapListing", Lat, Lng);
            InsertNonTabPropertyDetail();
        }
        else if (Mode == "Address") {
            PropertyAddressModification();
        }
        else if (Mode == "RERA") {
            Insert_Update_PropertyReraDetails();
        }
        else if (Mode == "project_details") {
            update_property_project_details();
        }
        else if (Mode == "Floors") {
            InsertPropertyFloors();            
        }
        else if (Mode == "LandDetails") {
            Insert_UpdateLandPlot_Details();
        }
        else if (Mode == "Add_Floors") {
            submitFlatrecord();
        }
        else if (Mode == "Construction") {
            PropertyConstructionModification();
        }
        else if (Mode == "Capacity_Facility") {
            $scope.Save_Capacity_Facility();
        }
        else if (Mode == "Leased_RentedDetails") {
            $scope.Save_Pre_Leased_RentedDetails();
        }
        else if (Mode == "LocationHub") {
            $scope.SaveZone_location_hub_Suitablity();
        }
        else if (Mode == "DimensionArea") {
            $scope.Save_Commercial_Dimensions_Area();
        }
        else if (Mode == "Status") {
            update_Property_vacant_furnished_status();
        }
        else if (Mode == "Amenities") {
            Insert_ProjectAmenities();
            Insert_ProjectAmenitiesParking();
        }
        else if (Mode == "WaterElectric") {
            PropertyWaterElectricity();
        }
        else if (Mode == "Description") {
            PropertyOverviewModification();
        }
        else if (Mode == "Pics") {
            UploadProjPic();
        }
        else if (Mode == "Documents") {
            UploadProjDocuments();
        }
        else if (Mode == "Purchase") {
            $scope.Save_Commercial_Dimensions_Area();
        }
        else if (Mode == "SaleListing") {
            InsertUpdateSaleListingForm();
            var ListingID = $scope.GlobalSaleListingID;
            OH_update_SalesListing_search_tag_values(ListingID);
            var PrevPage = urlParam("PrevPage");
            window.location.href = PrevPage;
        }
    }
    $scope.SavePurchase = function () {
        var PropertyID = $scope.Property_id;
        var TransactionID = $scope.TransactionID;
        var DeveloperID = 0;
        var BuyerFeedChannelID = 0;
        var SellerFeedChannelID = 0;
        var PurchaseType = "";
        $scope.update_property_transaction("Insert", PropertyID, TransactionID, Developer_ID, BuyerFeedChannelID, SellerFeedChannelID, PurchaseType, TransactionDate, PossessionDate, TotalAmount);
    }
    $scope.update_property_transaction = function (ActionType, PropertyID, TransactionID, Developer_ID, BuyerFeedChannelID, SellerFeedChannelID, PurchaseType, TransactionDate, PossessionDate, TotalAmount) {
        $http.get("/workplace/update_property_transaction?ActionType=" + ActionType + "&PropertyID=" + PropertyID + "&TransactionID=" + TransactionID + "&Developer_ID=" + Developer_ID +
            "&BuyerFeedChannelID=" + BuyerFeedChannelID + "&SellerFeedChannelID=" + SellerFeedChannelID + "&PurchaseType=" + PurchaseType + "&TransactionDate=" + TransactionDate +
            "&PossessionDate=" + PossessionDate + "&TotalAmount=" + TotalAmount).then(function mySuccess(response) {
            $scope.GetRooms(Property_ID);
        });
    }
    $scope.BindLengthWidthcalculate = function () {
        var areaunit = $(".AreaUnitName").html();
        var FrontLength = $("#FrontLength").val();
        FrontLength = FrontLength.replace(/\D/g, "");
        var Width = $("#Width").val();
        Width = Width.replace(/\D/g, "");
        if (!Width && Width == "0") {
            Width = 1;
        }
        //$("#Width").val(Width);
        //$("#FrontLength").val(FrontLength);
        var LandArea = FrontLength * Width;
        LandArea = LandArea.toString();
        $('#LandArea').val(LandArea + " " + areaunit);
        var TotalFSI = $("#TotalFSI").val();
        var FSIArea = parseFloat(TotalFSI) * parseInt(LandArea);
        FSIArea = FSIArea.toString();
        $("#FSIArea").val(FSIArea + " " + areaunit);
    }
    function insert_PropertyManaged() {
        var ManagedBy = 0;
        var TransactionID = $scope.TransactionID;
        var FeedChannelID = urlParam("FeedChannelID");
        $(".ListingBy:checked").each(function () {
            if (this.value == '3') {
                ManagedBy = 3;
                FeedChannelID = urlParam("FeedChannelID");
            }
            else if (this.value == '2') {
                ManagedBy = 2;
                FeedChannelID = $("#AgencyFeedChannelID").val();
                if (!FeedChannelID || FeedChannelID == "0") {
                    FeedChannelID = urlParam("FeedChannelID");
                }
            }
            else if (this.value == '1') {
                ManagedBy = 1;
                FeedChannelID = $("#DevFeedChannelID").val();
                if (!FeedChannelID || FeedChannelID == "0") {
                    FeedChannelID = urlParam("FeedChannelID");
                }
            }
        });
        var PreferredEditWizard = "Sale Flat/Apartment Wizard";
        if ($scope.EditMode == "Land") {
            PreferredEditWizard = "Sale Land/Plot Wizard";
        }
        else if ($scope.EditMode == "Flat") {
            PreferredEditWizard = "Sale Flat/Apartment Wizard";
        }
        else if ($scope.EditMode == "Commercial") {
            PreferredEditWizard = "Sale Commercial Wizard";
        }
        $.ajax({
            type: "POST",
            url: "/workplace/insert_PropertyManaged",
            data: { PreferredEditWizard: PreferredEditWizard, TransactionId: TransactionID, ManagedById: ManagedBy, FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
            }
        });
    }
    function InsertNonTabPropertyDetail() {
        GetPropertyId = $scope.Property_id;
        //var Project_Config_ID = $("#ProjectConfigID").val();
        var GatedCommunityTypeID = $("#GatedCommunityType").val();
        var CityID = $scope.main_model.CityID;
        var PropertyTitle = $('#PropertyTitle').val();
        var LocalityID = $scope.main_model.LocalityID;
        var Project_ID = $("#ProjectID").val();
        var ProjectName = $('.ProjectIDName').html();
        var RWACHS = $scope.main_model.CHSRWA_Name;
        var RWACHSID = $scope.main_model.CHSRWAID;
        if (!RWACHSID) {
            RWACHSID = "0";
        }
        //var ConfigurationID = $("#HousingConfig").val();
        //var Project_subtypeid1 = $('#ProjectSubType').val();
        //var Project_Statusid = $('#ProjectStatus').val();
        var Sector = $('#sector').val();

        $.ajax({
            type: "Post",
            url: "/workplace/InsertNonTabPropertyDetail",
            data: {
                PropertyID: GetPropertyId, PropertyTitle: PropertyTitle, CityID: CityID, LocalityID: LocalityID, ProjectName: ProjectName, RWACHS: RWACHS,
                //ConfigurationID: ConfigurationID, Project_Config_ID: Project_Config_ID, Project_Statusid: Project_Statusid,
                //Project_SubtypeIDs: Project_subtypeid1,
                ProjectID: Project_ID, RWACHSID: RWACHSID, GatedCommunityTypeID: GatedCommunityTypeID, SectorName: Sector
            },
            async: false,
            success: function (response) {
            },
            error: function (response) {
            }
        });
    }
    function PropertyAddressModification() {
        GetPropertyId = $scope.Property_id;
        var PlotApartmentUnitNumbers = $('#PlotApartmentUnitNumber').val();
        $('#RoomPlotApartmentUnitNumber').val(PlotApartmentUnitNumbers);
        var PlotNumber = $('#PlotNumber').val();
        var AddressLine1 = $('#Address1').val();
        var AddressLine2 = $('#Address2').val();
        var Taluka = $('#Taluka').val();
        var Village = $('#Village').val();
        var Landmark1 = $('#Landmark1').val();
        var Landmark2 = $('#Landmark2').val();
        var Latitude = $(".ListingLocation").attr("Latitude");
        var Longitude = $(".ListingLocation").attr("Longitude");
        var Pincode = $("#PinCode").val();
        var SurveyNumber = $("#SurveyNumber").val();
        $.ajax({
            type: "Get",
            url: "/workplace/PropertyAddressModification",
            data: {
                PropertyID: GetPropertyId, PlotApartmentUnitNumbers: PlotApartmentUnitNumbers, AddressLine1: AddressLine1,
                AddressLine2: AddressLine2, Taluka: Taluka, Village: Village, Landmark1: Landmark1, Landmark2: Landmark2, Longitude: Longitude, Latitude: Latitude,
                Pincode: Pincode, SurveyNumber: SurveyNumber, PlotNumber: PlotNumber
            },
            async: false,
            success: function (response) {
            },
            error: function (response) {
            }
        });
    }
    function Insert_Update_PropertyReraDetails() {
        GetPropertyId = $scope.Property_id;
        var RERARegistered = "0";
        if ($("#ReraRegistered").prop("checked") == true) {
            RERARegistered = "1";
        }
        var RERAStateID = $("#ReraState").val();
        var RERANumber = $("#RERANumber").val();
        if (!RERAStateID) {
            RERAStateID = "0";
        }
        $.ajax({
            type: "POST",
            url: "/workplace/Insert_Update_PropertyReraDetails",
            data: { RERARegistered: RERARegistered, RERAStateID: RERAStateID, RERANumber: RERANumber, PropertyID: GetPropertyId },
            success: function () {
            }
        });
    }
    function update_property_project_details() {
        GetPropertyId = $scope.Property_id;
        var OwnershipType = $("#OwnershipType").val();
        var Project_Config_ID = $("#ProjectConfigID").val();
        var ProjectSubTypeID = $('#ProjectSubType').val();
        var ConfigurationID = $("#HousingConfig").val();
        if ($scope.EditMode == "Land") {
            var LandTypeID = $("#LandType").val();
            var LandConstructionTypeID = $("#LandConstructionType").val();
            if (!LandConstructionTypeID) {
                LandConstructionTypeID = "0";
            }
            $.ajax({
                type: "Get",
                url: "/workplace/PropertyLandModification",
                data: {
                    PropertyID: GetPropertyId, ProjectSubTypeID: ProjectSubTypeID, LandTypeID: LandTypeID, LandOwnerShipTypeID: OwnershipType,
                    ConfigurationID: ConfigurationID, LandConstructionTypeID: LandConstructionTypeID, ProjectConfigID: Project_Config_ID
                },
                async: false,
                success: function (response) {

                },
                error: function (response) {
                }
            });
        }
        else {
            $.ajax({
                type: "Get",
                url: "/workplace/update_property_project_details",
                data: {
                    PropertyID: GetPropertyId, ProjectSubTypeID: ProjectSubTypeID, ProjectConfigID: Project_Config_ID, OwnerShipTypeID: OwnershipType,
                    ConfigurationID: ConfigurationID
                },
                async: false,
                success: function (response) {

                },
                error: function (response) {
                }
            });
        }
    }
    function InsertPropertyFloors() {
        GetPropertyId = $scope.Property_id;
        var FloorNo = $("#FloorNumber").val();
        $('#RoomFloorNumber').val(FloorNo);
        var TotalFloors = $("#TotalFloors").val();
        var UnitsOnFloor = $("#UnitsOnFloor").val();
        var Lifts = $("#Lifts").val();
        //var ViewText = '';
        var ViewText = $(".ViewTypeName").html();
        var ViewTypeID = $("#ViewType").val();
        if (!ViewTypeID) {
            ViewTypeID = 0;
            ViewText = "";
        }
        var BuildingEntryDirection = $('#Building_EntryDirection').val();
        var UnitEntryDirection = $('#UnitEntryDirection').val();
        $.ajax({
            type: "GET",
            url: "/workplace/InsertPropertyFloors",
            data: {
                PropertyID: GetPropertyId, TotalFloors: TotalFloors, UnitsOnFloor: UnitsOnFloor, Lifts: Lifts, FloorNo: FloorNo,
                ViewTypeID: ViewTypeID, ViewText: ViewText, UnitEntryDirection: UnitEntryDirection, BuildingEntryDiretion: BuildingEntryDirection
            },
            success: function () {
            }
        });
    }
    var LandPlotID = "0";
    function Insert_UpdateLandPlot_Details() {
        GetPropertyId = $scope.Property_id;
        var PlotNumber = $('#PlotNumber').val();
        var LandArea = $('#LandArea').val();
        LandArea = LandArea.replace(/,/g, "");
        LandArea = LandArea.split(" ");
        LandArea = LandArea[0];
        var FSIArea = $('#FSIArea').val();
        FSIArea = FSIArea.replace(/,/g, "");
        FSIArea = FSIArea.split(" ");
        FSIArea = FSIArea[0];
        var FSIValue = $('#TotalFSI').val();
        //FSIValue = FSIValue.replace(/,/g, "");
        //SaleableLandArea = SaleableLandArea.split(" ");
        //SaleableLandArea = SaleableLandArea[0];
        var LandLengthUnit = $('#LengthUnit').val();
        var LandAreaUnit = $('#AreaUnit').val();
        var PlotLocationId = $('#PlotLocation').val();
        var PlotShapeId = $('#PlotShape').val();
        var FrontLength = $('#FrontLength').val();
        FrontLength = FrontLength.replace(/\D/g, "");
        var Width = $('#Width').val();
        Width = Width.replace(/\D/g, "");       
        LandPlotID = $scope.LandPlotID;
        if (!LandPlotID) {
            LandPlotID = "0";
        }
        var SurveyHissaGatNo = $("#SurveyNumber").val();
        var ViewText = $(".ViewTypeName").html();
        var ViewTypeID = $("#ViewType").val();
        if (!ViewTypeID) {
            ViewTypeID = 0;
            ViewText = "";
        }
        var BuildingEntryDirection = $('#ProjectEntryDirection').val();
        var UnitEntryDirection = $('#UnitEntryDirection').val();
        $.ajax({
            type: "Get",
            url: "/workplace/Insert_UpdateLandPlot_Details",
            data: {
                Property_id: GetPropertyId, PlotNumber: PlotNumber, LandArea: LandArea, FSIArea: FSIArea, PlotLocationId: PlotLocationId, PlotShapeId: PlotShapeId,
                FrontLength: FrontLength, Width: Width, FSItype: "0", SurveyNumber: SurveyHissaGatNo, querytype: "Insert",
                ViewTypeID: ViewTypeID, ViewText: ViewText, PlotEntryDirection: UnitEntryDirection, ProjectEntryDiretion: BuildingEntryDirection, LengthUnit: LandLengthUnit,
                AreaUnit: LandAreaUnit, FSIValue: FSIValue, LandPlotID: LandPlotID
            },
            async: false,
            success: function (response) {
                LandPlotID = response;

            },
            error: function (response) {
            }
        });
    }
    function PropertyConstructionModification() {
        GetPropertyId = $scope.Property_id;
        var ConstructionCompletionDate = $('#ConstructionCompletionDate').val();
        var FlatLandLengthUnit = $('#LengthUnit').val();
        var LandAreaUnit = $('#AreaUnit').val();
        var RERACarpetArea = $('#RERACarpetArea').val();
        //RERACarpetArea = RERACarpetArea.replace(/\D/g, "");
        RERACarpetArea = RERACarpetArea.replace(/,/g, "");
        RERACarpetArea = RERACarpetArea.split(" ");
        RERACarpetArea = RERACarpetArea[0];
        var ExtensionArea = $('#ExtensionArea').val();
        ExtensionArea = ExtensionArea.replace(/,/g, "");
        ExtensionArea = ExtensionArea.split(" ");
        ExtensionArea = ExtensionArea[0];
        var TotalArea = $('#TotalArea').val();
        TotalArea = TotalArea.replace(/,/g, "");
        TotalArea = TotalArea.split(" ");
        TotalArea = TotalArea[0];
        var SaleableArea = $('#SaleableArea').val();
        SaleableArea = SaleableArea.replace(/,/g, "");
        SaleableArea = SaleableArea.split(" ");
        SaleableArea = SaleableArea[0];
        var ConstructionAreaUnit = LandAreaUnit;
        var ConstructionLengthUnit = FlatLandLengthUnit;
        $.ajax({
            type: "Get",
            url: "/workplace/PropertyConstructionModification",
            data: {
                PropertyID: GetPropertyId, ConstructionCommencementDate: '', ConstructionCompletionDate: ConstructionCompletionDate,
                OccupationCertificateDate: '', RERACarpetArea: RERACarpetArea, ExtensionArea: ExtensionArea, TotalArea: TotalArea,
                SaleableArea: SaleableArea, ConstructionLengthUnit: ConstructionLengthUnit, ConstructionAreaUnit: ConstructionAreaUnit
            },
            async: false,
            success: function (response) {

            },
            error: function (response) {
            }
        });
    }
    function update_Property_vacant_furnished_status() {
        GetPropertyId = $scope.Property_id;
        var Property_Satus = $('#PropertyStatus').val();
        var getFlatFurnishedStatus = $("#FurnishingStatus").val();
        var Project_Statusid = $('#ProjectStatus').val();

        $.ajax({
            type: "Get",
            url: "/workplace/update_Property_vacant_furnished_status",
            data: {
                PropertyID: GetPropertyId, PropertyStatusID: Property_Satus, FurnishedStatusID: getFlatFurnishedStatus, ProjectStatus: Project_Statusid
            },
            async: false,
            success: function (response) {

            },
            error: function (response) {
            }
        });
    }
    function Insert_ProjectAmenities() {
        GetPropertyId = $scope.Property_id;
        var TypeID = [];
        var TypeID1 = [];
        var TypeID2 = [];
        var type = 'Project';
        var FeatureCategoryID = "1";
        var FeatureCategoryID1 = "";
        var FeatureCategoryID2 = "";
        $(".Amenties_SubType[Features_catid='1']:checked").each(function () {
            TypeID.push($(this).attr("Feature_subtypeid"));
        });
        var type1 = 'Building';

        $(".Amenties_SubType[Features_catid='3']:checked").each(function () {

            TypeID1.push($(this).attr("Feature_subtypeid"));
        });
        var type2 = 'Internal';

        $(".Amenties_SubType[Features_catid='2']:checked").each(function () {
            TypeID2.push($(this).attr("Feature_subtypeid"));
        });
        var Parking_TypeID = '';
        var Parking_Description = '';
        var TransactionID = '';
        var RentStructureID = '';
        var AssetID = 0;
        var AreaID = '';
        var InventoryAssetTypeID = '';
        var AssetSpecs = '';
        var ItemCount = '';
        var RentAmenitiesTypeID = '';
        var AutoID = "";
        $.ajax({
            type: "POST",
            url: "/workplace/Insert_ProjectAmenities",
            data: JSON.stringify({
                ItemCount: ItemCount, TransactionID: TransactionID, RentStructureID: RentStructureID, AssetID: AssetID, AreaID: AreaID,
                InventoryAssetTypeID: InventoryAssetTypeID, AssetSpecs: AssetSpecs, type: type, Property_ID: GetPropertyId, Parking_TypeID: Parking_TypeID,
                Parking_Description: Parking_Description, RentAmenitiesTypeID: RentAmenitiesTypeID, TypeID: TypeID, FeatureCategoryID: FeatureCategoryID
            }),
            contentType: "application/json;charset=utf-8",
            dataType: "json",
            async: false,
            success: function (response) {
            }
        });

        $.ajax({
            type: "POST",
            url: "/workplace/Insert_ProjectAmenities",
            data: JSON.stringify({
                ItemCount: ItemCount, TransactionID: TransactionID, RentStructureID: RentStructureID, AssetID: AssetID, AreaID: AreaID,
                InventoryAssetTypeID: InventoryAssetTypeID, AssetSpecs: AssetSpecs, type: type1, Property_ID: GetPropertyId, Parking_TypeID: Parking_TypeID,
                Parking_Description: Parking_Description, RentAmenitiesTypeID: RentAmenitiesTypeID, TypeID: TypeID1, FeatureCategoryID: FeatureCategoryID1
            }),
            contentType: "application/json;charset=utf-8",
            dataType: "json",
            async: false,
            success: function (response) {
            }
        });
        $.ajax({
            type: "POST",
            url: "/workplace/Insert_ProjectAmenities",
            data: JSON.stringify({
                ItemCount: ItemCount, TransactionID: TransactionID, RentStructureID: RentStructureID, AssetID: AssetID, AreaID: AreaID,
                InventoryAssetTypeID: InventoryAssetTypeID, AssetSpecs: AssetSpecs, type: type2, Property_ID: GetPropertyId, Parking_TypeID: Parking_TypeID,
                Parking_Description: Parking_Description, RentAmenitiesTypeID: RentAmenitiesTypeID, TypeID: TypeID2, FeatureCategoryID: FeatureCategoryID2
            }),
            contentType: "application/json;charset=utf-8",
            dataType: "json",
            async: false,
            success: function (response) {
            }
        });
    }
    function Insert_ProjectAmenitiesParking() {
        var TypeID3 = [];
        GetPropertyId = $scope.Property_id;
        var type3 = 'Parking';
        $('input.getFlatParkingchecked:checkbox:checked').each(function () {
            TypeID3.push($(this).val());
            var Parking_Description = $(this).attr("amenityname");
            var TransactionID = '';
            var RentStructureID = '';
            var AssetID = 0;
            var AreaID = '';
            var InventoryAssetTypeID = '';
            var AssetSpecs = '';
            var ItemCount = '';
            var RentAmenitiesTypeID = '';
            var AutoID = "";
            var FeatureCategoryID3 = "";
            $.ajax({
                type: "POST",
                url: "/workplace/Insert_ProjectAmenities",
                data: JSON.stringify({
                    ItemCount: ItemCount, TransactionID: TransactionID, RentStructureID: RentStructureID, AssetID: AssetID, AreaID: AreaID,
                    InventoryAssetTypeID: InventoryAssetTypeID, AssetSpecs: AssetSpecs, type: type3, Property_ID: GetPropertyId, Parking_TypeID: "0",
                    Parking_Description: Parking_Description, RentAmenitiesTypeID: RentAmenitiesTypeID, TypeID: TypeID3, FeatureCategoryID: FeatureCategoryID3
                }),
                contentType: "application/json;charset=utf-8",
                dataType: "json",
                success: function (response) {
                    TypeID3.pop();
                }
            });
            //TypeID3.push($(this).val());
        });

    }
    function PropertyWaterElectricity() {
        GetPropertyId = $scope.Property_id;
        var WaterSupplyID = $("#WaterSupply").val();
        if (!WaterSupplyID) {
            WaterSupplyID = 0;
        }
        var ElectricitySupplyID = $("#ElectricSupply").val();
        if (!ElectricitySupplyID) {
            ElectricitySupplyID = 0;
        }
        var MonthlyMaintenanceCharges = $("#MaintenanceCharges").val();
        MonthlyMaintenanceCharges = MonthlyMaintenanceCharges.replace(/,/g, "");
        if (!MonthlyMaintenanceCharges) {
            MonthlyMaintenanceCharges = "0.00";
        }
        var getFlatlandmaintenancechargeperiods = $("#RentPeriod").val();

        $.ajax({
            type: "GET",
            url: "/workplace/PropertyWaterElectricity",
            data: {
                PropertyID: GetPropertyId, WaterSupplyID: WaterSupplyID, ElectricitySupplyID: ElectricitySupplyID, MonthlyMaintenance: MonthlyMaintenanceCharges,
                MaintenancePeriodsID: getFlatlandmaintenancechargeperiods
            },
            async: false,
            success: function (response) {

            },
            error: function (response) {

            }
        });
    }
    function PropertyOverviewModification() {
        GetPropertyId = $scope.Property_id;
        var PropertyShortDescription = $('#ShortDescription').val();
        var PropertyLongDescription = $('#LongDescription').val();
        //var TitleVerified = $('#getFlatTitleVerified').is(':checked');
        var TitleVerified, ValuationReport, ExistingHomeLoan, HomeLoantoBuyer = 0;
        if ($("#TitleVerified").prop("checked")) {
            TitleVerified = 1;
        }
        if ($("#ValuationReport").prop("checked")) {
            ValuationReport = 1;
        }
        if ($("#ExistingHomeLoan").prop("checked")) {
            ExistingHomeLoan = 1;
        }
        if ($("#HomeLoanToBuyer").prop("checked")) {
            HomeLoanToBuyer = 1;
        }
        $.ajax({
            type: "Get",
            url: "/workplace/PropertyOverviewModification",
            data: {
                PropertyID: GetPropertyId, PropertyShortDescription: PropertyShortDescription, PropertyLongDescription: PropertyLongDescription,
                TitleVerified: TitleVerified, ValuationReport: ValuationReport, ExistingHomeLoan: ExistingHomeLoan, HomeLoantoBuyer: HomeLoantoBuyer
            },
            async: false,
            success: function (response) {

            },
            error: function (response) {
            }
        });
    }
    function InsertUpdateSaleListingForm() {
        GetPropertyId = $scope.Property_id;
        var Contact_ID = $("#customer_applicant").val();
        var FlattaxGroupID = $("#TaxGroup").val();
        if (!FlattaxGroupID) {
            FlattaxGroupID = 0;
        }
        var ListingContractTypeID = "34";
        var SaleType = $('#SaleType').val();
        if (!SaleType || SaleType == "0") {
            SaleType = "Resale";
        }
        if (SaleType == "Resale") {
            ListingContractTypeID = "33";
        }
        var FlatBookingAmount = $("#bookingamount").val();
        FlatBookingAmount = FlatBookingAmount.replace(/,/g, "");
        if (FlatBookingAmount == "") {
            FlatBookingAmount = 0.00;
        }
        var FlatComissionText = $("#ComissionValue").val();
        var OfferMessage = $('#OfferMessage').html();
        var ListingBy = "";
        var DeveloperID = 0;
        var AgencyID = "";
        var TransactionID = $scope.TransactionID;
        var FeedChannelID = 0;
        $(".ListingBy:checked").each(function () {
            if (this.value == '3') {
                ListingBy = 3;
                FeedChannelID = urlParam("FeedChannelID");
            }
            else if (this.value == '2') {
                ListingBy = 2;
                FeedChannelID = $("#AgencyFeedChannelID").val();
                if (!FeedChannelID || FeedChannelID == "0") {
                    FeedChannelID = urlParam("FeedChannelID");
                }
            }
            else if (this.value == '1') {
                ListingBy = 1;
                FeedChannelID = $("#DevFeedChannelID").val();
                if (!FeedChannelID || FeedChannelID == "0") {
                    FeedChannelID = urlParam("FeedChannelID");
                }
            }
        });
        var ShareEmail = "0"; var ShareMobile = "0"; var Negotiable = "0";var TaxInclusive = "0";
        if ($("#ShareEmail").prop("checked")) {
            ShareEmail = "1";
        }
        if ($("#ShareMobile").prop("checked")) {
            ShareMobile = "1";
        }
        if ($("#Negotiable").prop("checked")) {
            Negotiable = "1";
        }
        if ($("#TaxInclusive").prop("checked")) {
            TaxInclusive = "1";
        }
        var Constamount = $('#totalconstamount').val();
        Constamount = Constamount.replace(/,/g, "");
        var ListingStatusID = $("#ListingStatusID").val();
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (!LoginFeedChannelID) {
            LoginFeedChannelID = "0";
        }
        var CityID = $scope.main_model.CityID;
        var GlobalSaleListingID = $scope.GlobalSaleListingID;
        var GlobalFeedChannelListingID = $scope.GlobalFeedChannelListingID
        $.ajax({
            type: "POST",
            url: "/workplace/InsertUpdateSaleListingForm",
            data: {
                ContactID: Contact_ID, TaxGroupID: FlattaxGroupID, ListingTypeID: '1', SaleType: SaleType, ListingByID: ListingBy, Developer_ID: DeveloperID, Agency_ID: AgencyID,
                BookingAmount: FlatBookingAmount, CommissionText: FlatComissionText, ShareEmail: ShareEmail, ShareMobile: ShareMobile, ExpectedLandAmount: "0",
                ExpectedConstructionAmount: Constamount, ExpectedTotalAmount: Constamount, OfferMessage: OfferMessage, Taxes: TaxInclusive, Negotiable: Negotiable, ListingStatusID: ListingStatusID,
                ListingStartDateTime: '', StatusType: 'SaleListing', PropertyID: GetPropertyId, LoginFeedChannelID: LoginFeedChannelID, ListingID: GlobalSaleListingID, CityID: CityID,
                FeedChannelListingID: GlobalFeedChannelListingID, FeedChannelID: FeedChannelID, ActionType: "Update", TransactionID: TransactionID, RentStructureID: "0",
                ListingContractTypeID: ListingContractTypeID
            },
            async: false,
            success: function (response) {
                if (response == "1") {
                }
                else {
                }
            },
            error: function (response) {
            }
        });
    }
    function UploadProjPic() {
        var PropertyID = $scope.Property_id;
        $(".ImgLength").each(function () {
            if ($(this).hasClass("FromProj")) {
                var path = $(this).find(".ListAppendImage").attr("src");
                var obj = $scope.ProjectImages_List.filter(y => y.full_file_path == path);
                if (obj.length > 0) {
                    obj = obj[0];
                    var activeDir = obj.file_path;
                    var PropertyDocumentTypeID = obj.contentid;
                    var DocumentClassID = obj.knowledgebasearticleclassid;
                    var DocumentFileTypeGroupID = obj.knowledgebasefiletypegroupid;
                    var PropertyDocumentDescription = obj.title;
                    var DocumentTypeID = obj.knowledgebasefiletypeid;
                    var FeedChannelID = urlParam("FeedChannelID");
                    if (!FeedChannelID) {
                        FeedChannelID = "0";
                    }
                    $.ajax({
                        type: "GET",
                        url: "/workplace/InsertProjectPropertyDocument",
                        data: {
                            PropertyID: PropertyID, PlotApartmentUnitNumber: "0", DocumentID: "0", DocumentFile: activeDir, DocUrl: "", DocumentFileTypeGroupID: DocumentFileTypeGroupID,
                            DocumentTypeID: DocumentTypeID, DocumentClassID: DocumentClassID, PropertyDocumentTypeID: PropertyDocumentTypeID, PropertyDocumentDescription: PropertyDocumentDescription,
                            DocumentAgencyName: "", OriginalAvailableForInspection: "0", FeedChannelID: FeedChannelID
                        },
                        async: false,
                        success: function (response) {
                        }
                    });
                }
                
            }
        });
    }
    function UploadProjDocuments() {
        var PropertyID = $scope.Property_id;
        $(".DocLength").each(function () {

            if ($(this).hasClass("FromProj")) {
                var path = $(this).find(".ListAppendImage").attr("docurl");
                var obj = $scope.ProjectDoc_List.filter(y => y.full_file_path == path);
                if (obj.length > 0) {
                    obj = obj[0];
                    var activeDir = obj.file_path;
                    var PropertyDocumentTypeID = obj.contentid;
                    var DocumentClassID = obj.knowledgebasearticleclassid;
                    var DocumentFileTypeGroupID = obj.knowledgebasefiletypegroupid;
                    var PropertyDocumentDescription = obj.title;
                    var DocumentTypeID = obj.knowledgebasefiletypeid;
                    var FeedChannelID = urlParam("FeedChannelID");
                    if (!FeedChannelID) {
                        FeedChannelID = "0";
                    }
                    $.ajax({
                        type: "GET",
                        url: "/workplace/InsertProjectPropertyDocument",
                        data: {
                            PropertyID: PropertyID, PlotApartmentUnitNumber: "0", DocumentID: "0", DocumentFile: activeDir, DocUrl: "", DocumentFileTypeGroupID: DocumentFileTypeGroupID,
                            DocumentTypeID: DocumentTypeID, DocumentClassID: DocumentClassID, PropertyDocumentTypeID: PropertyDocumentTypeID, PropertyDocumentDescription: PropertyDocumentDescription,
                            DocumentAgencyName: "", OriginalAvailableForInspection: "0", FeedChannelID: FeedChannelID
                        },
                        async: false,
                        success: function (response) {
                            //alert(response);
                        }
                    });
                }
            }
        });
    }

    function OH_update_SalesListing_search_tag_values(ListingID) {
        $.ajax({
            tyep: "GET",
            url: "/workplace/OH_update_SalesListing_search_tag_values",
            data: { ListingID: ListingID },
            async: false,
            success: function (response) {

            }
        })

    }
    $scope.CalA = {};
    $scope.CalArea = function () {
        var Length = $('#RoomLength').val();
        var Width = $('#RoomWidth').val();
        if (!Length || Length == "0") {
            Length = "1";
            $('#RoomLength').val(Length);
        }
        if (!Width || Width == "0") {
            Width = "1";
            $('#RoomWidth').val(Width);
        }
        var Area = parseFloat(Length) * parseFloat(Width);
        $('#RoomArea').val(Area);
    }
    $scope.insert_update_Construction = function (querytype,Property_ID, Plot, FloorNumber, AreaID) {
        $http.get("/workplace/Insert_Update_ConstructionDetail?querytype=" + querytype + "&Property_ID=" + Property_ID + "&PlotApartmentUnitNumber=" + Plot + "&FloorNumber=" + FloorNumber + "&AreaID=" + AreaID).then(function mySuccess(response) {
            $scope.GetRooms(Property_ID);
        });
    }
    function submitFlatrecord() {
        GetPropertyId = $scope.Property_id;
        var querytpe = 'Insert';
        //$("#saveFlatDetailbtn").attr("querytype");
        //var ConstPlotno = $('#getConstPlotNo').val();
        var ConstPlotno = $('#RoomPlotApartmentUnitNumber').val();
        var ConstPlotFloorno = $('#RoomFloorNumber').val();
        var ConstPlotDescription = '';
        var ConstPlotareatype = $('#AreaType').val();
        var ConstPlotLength = $('#RoomLength').val();
        ConstPlotLength = ConstPlotLength.replace(/,/g, "");
        ConstPlotLength = ConstPlotLength.replace(/\D/g, "");
        var ConstPlotWidth = $('#RoomWidth').val();
        ConstPlotWidth = ConstPlotWidth.replace(/,/g, '');
        ConstPlotWidth = ConstPlotWidth.replace(/\D/g, "");
        var ConstPlotArea = $('#RoomArea').val();
        ConstPlotArea = ConstPlotArea.replace(/,/g, "");
        ConstPlotArea = ConstPlotArea.replace(/\D/g, "");
        var ConstPlotWeightage = '1.0';
        var ConstPlotSaleArea = $('#RoomArea').val();
        ConstPlotSaleArea = ConstPlotSaleArea.replace(/\D/g, "");
        ConstPlotSaleArea = ConstPlotSaleArea.replace(/,/g, "");
        var ConstPlotAreaunit = '';
        var ConstructionLengthUnit = $("#LengthUnit").val();
        var ConstructionAreaUnit = $("#AreaUnit").val();
        $.ajax({
            type: "Get",
            url: "/workplace/Insert_Update_ConstructionDetail",
            data: {
                Property_ID: GetPropertyId, PlotApartmentUnitNumber: ConstPlotno, FloorNumber: ConstPlotFloorno, Description: ConstPlotDescription, AreaID: ConstPlotAreaunit,
                AreaTypeID: ConstPlotareatype, SpaceLength: ConstPlotLength, SpaceWidth: ConstPlotWidth, AreaWeightage: ConstPlotWeightage,
                //SaleArea: ConstPlotSaleArea, SpaceArea: ConstPlotArea
                querytype: querytpe, ConstructionLengthUnit: ConstructionLengthUnit, ConstructionAreaUnit: ConstructionAreaUnit
            },
            async: false,
            success: function (response) {
                $scope.GetRooms(GetPropertyId);
                //$("#GridFlatConstructiontab").find("tr:gt(0)").remove();
                //$.each(response._List_PlotConstruction, function (data, value) {
                //    $('#GridFlatConstructiontab').append("<tr class='table'>" +

                //        "<td><label class='newin'>" + value.AreaType + "</label></td>" +
                //        "<td><label class='newin'>" + value.SpaceLength + "</label></td>" +
                //        "<td><label class='newin'>" + value.SpaceWidth + "</label></td>" +
                //        "<td><label class='newin'>" + value.SpaceArea + "</label></td>" +

                //        "<td><a class='landgrid1delete checkFlatContructab' autoid=" + value.AutoId + "><i class='material-icons icol' style='margin-top: 0px; color: #aaaaaa; font-size: 21px;cursor: pointer;'>delete_forever</i></a></td>" +
                //        "</tr>");
                //});
                //$("#saveFlatDetailbtn").attr("data-dismiss", "modal");
            }
        });

    }
    $scope.SubmitPictureRecord = function () {
        GetPropertyId = $scope.Property_id;
        var PicDescription = $("#ImageDescription").val();
        var SortOrder = "1";
        var fileUpload = $("#ListingImages").get(0);
        var files = fileUpload.files;
        if (window.FormData != undefined && files.length>0) {
            
            // Create FormData object  
            var fileData = new FormData();
            // Looping over all files and add it to FormData object  
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }
            var Path = "PropertyPics_Docs/" + GetPropertyId;
            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/SendFileToFTP?FolderPath=' + Path + '&website_id=3',
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response1) {
                    response1 = JSON.parse(response1.responseText);
                    $.each(response1, function (i) {
                        var url = response1[i].FileUrl;
                        var DocumentFile = url.replace("https://cdn.oxyzenhomes.com/oxyzenhomes", "");
                        var FeedChannelID = urlParam("FeedChannelID");
                        if (!FeedChannelID) {
                            FeedChannelID = "0";
                        }
                        $.ajax({
                            type: "Get",
                            url: "/workplace/InsertProjectPropertyDocument",
                            data: {
                                PropertyID: GetPropertyId, PlotApartmentUnitNumber: "0", DocumentID: "0", DocumentFile: DocumentFile, DocUrl: "", DocumentFileTypeGroupID: "1",
                                DocumentTypeID: "0", DocumentClassID: "0", PropertyDocumentTypeID: "0", PropertyDocumentDescription: PicDescription,
                                DocumentAgencyName: "", OriginalAvailableForInspection: "0", SortOrder: SortOrder, FeedChannelID: FeedChannelID
                            },
                            async: false,
                            success: function (response) {
                                Insert_ProjectPropertyDocument(GetPropertyId);
                            }
                        });
                    });
                }
            });
        }
        else {
            M.toast({ html: "Select Image." }, 1000);
        }
    }
    function Insert_ProjectPropertyDocument(GetPropertyId) {
        $.ajax({
            type: "Get",
            url: "/workplace/Insert_ProjectPropertyDocument",
            data: { Property_id: GetPropertyId },
            async: false,
            success: function (response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (obj && obj.length > 0) {
                    $scope.P_Images = obj.filter(y => y.documentfiletypegroupid == 1);
                    $scope.P_Docs = obj.filter(y => y.documentfiletypegroupid == 2);
                }
                var Images = $scope.P_Images;
                if (Images) {
                    $("#GridPicstab").html("");
                }
                if (Images) {
                    $.each(Images, function (data, value) {
                        if ($('#GridPicstab').find("img[src='" + value.documentfile + "']").length == 0) {
                            var Contenthtml = $("#Div_Pics").get(0).innerHTML;
                            $("#GridPicstab").append(Contenthtml);
                            $("#GridPicstab").find(".ListAppendele:last-child").find(".ListAppendImage").attr("src", value.documentfile);
                            $("#GridPicstab").find(".ListAppendele:last-child").find(".ListAppendData").attr("documentid", value.documentid).attr("From", "Image")
                        }
                    });
                }
                var Docs = $scope.P_Docs;
                if (Docs) {
                    $("#GridDocstab").html("");
                }
                if (Docs) {
                    $.each(Docs, function (data, value) {
                        if ($('#GridDocstab').find("img[docurl='" + value.documentfile + "']").length == 0) {
                            var Contenthtml = $("#Div_Docs").get(0).innerHTML;
                            $("#GridDocstab").append(Contenthtml);
                            $("#GridDocstab").find(".ListAppendele:last-child").find(".ListAppendImage").attr("docurl", value.documentfile).attr("src", value.filetypeimage);
                            $("#GridDocstab").find(".ListAppendele:last-child").find(".ListAppendData").attr("documentid", value.documentid).attr("From", "Image");
                            $("#GridDocstab").find(".ListAppendele:last-child").find(".ListAppendName").html(value.propertydocumentdescription);
                        }
                    });
                }
            }
        });
    }
    $scope.SubmitDocumentRecord = function () {
        GetPropertyId = $scope.Property_id;
        var PlotApartmentUnitNumber = $('#PlotApartmentNo').val();
        var PropertyDocumentDescription = $('#DocDescription').val();
        var SortOrder = "1";
        if (window.FormData !== undefined) {

            var fileUpload = $("#UploadDocument").get(0);
            var files = fileUpload.files;
            // Create FormData object  
            var fileData = new FormData();

            // Looping over all files and add it to FormData object  
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }
            // Adding one more key to FormData object  
            var Path = "PropertyPics_Docs/" + GetPropertyId;
            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/SendFileToFTP?FolderPath=' + Path + '&website_id=3',
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response1) {
                    response1 = JSON.parse(response1.responseText);
                    $.each(response1, function (i) {
                        var url = response1[i].FileUrl;
                        var activeDir = url.replace("https://cdn.oxyzenhomes.com/oxyzenhomes", "");
                        var FeedChannelID = urlParam("FeedChannelID");
                        if (!FeedChannelID) {
                            FeedChannelID = "0";
                        }
                        $.ajax({
                            type: "Get",
                            url: "/workplace/InsertProjectPropertyDocument",
                            data: {
                                PropertyID: GetPropertyId, PlotApartmentUnitNumber: PlotApartmentUnitNumber, DocumentID: "0", DocumentFile: activeDir, DocUrl: "", DocumentFileTypeGroupID: "2",
                                DocumentTypeID: "0", DocumentClassID: "0", PropertyDocumentTypeID: "0", PropertyDocumentDescription: PropertyDocumentDescription,
                                DocumentAgencyName: "", OriginalAvailableForInspection: "0", SortOrder: SortOrder, FeedChannelID: FeedChannelID
                            },
                            async: false,
                            success: function (response) {
                                Insert_ProjectPropertyDocument(GetPropertyId);
                            }
                        });
                    });
                }
            });
        }
        else {
            alert("FormData is not supported.");
        }

    }
    $(document).on("change", "#UploadDocument", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#UploadDocument").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#UploadDocumentSrc").attr("src", URL.createObjectURL(files[0]));
            $(".UploadDocumentName").html(name);
        });
    });
    $(document).on("change", "#ListingImages", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#ListingImages").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#ListingImagesSrc").attr("src", URL.createObjectURL(files[0]));
            $(".ListingImagesName").html(name);
        });
    });
    $scope.Save_Capacity_Facility = function () {
        var PropertyID = $scope.Property_id;
        var MinSeats = $("#MinSeats").val();
        var MaxSeats = $("#MaxSeats").val();
        var StaffCabins = $("#StaffCabins").val();
        var MeetingRooms = $("#MeetingRooms").val();
        var Conference = $("#Conference").val();
        var DirectorCabins = $("#DirectorCabins").val();
        var PrivateWashroom = $("#PrivateWashroom").val();
        var PublicWashroom = $("#PublicWashroom").val();
        var SeperateToilet = $("#SeparateToilet").prop("checked") == true ? 1 : 0;
        var Pantry = $("#Pantry").val();
        var DiningSeats = $("#DiningSeats").val();
        var PublicParking = $("#PublicParking").val();
        var PrivateParking = $("#PrivateParking").val();
        var PassengerLifts = $("#PassengerLifts").val();
        var ServiceLifts = $("#ServiceLifts").val();
        var StairCases = $("#StairCases").val();

        $scope.Insert_Property_Capacity_Facility("Insert", PropertyID, MinSeats, MaxSeats, StaffCabins, MeetingRooms, Conference, DirectorCabins, PrivateWashroom, PublicWashroom,
            SeperateToilet, Pantry, DiningSeats, PublicParking, PrivateParking, PassengerLifts, ServiceLifts, StairCases);
    }
    $scope.Insert_Property_Capacity_Facility = function (ActionType, PropertyID, MinSeats, MaxSeats, StaffCabins, MeetingRooms, Conference, DirectorCabins, PrivateWashroom, PublicWashroom,
        SeperateToilet, Pantry, DiningSeats, PublicParking, PrivateParking, PassengerLifts, ServiceLifts, StairCases
    ) {
        $http.get("/workplace/Insert_Property_Capacity_Facility?ActionType=" + ActionType + "&PropertyID=" + PropertyID + "&MinSeats=" + MinSeats +
            "&MaxSeats=" + MaxSeats + "&StaffCabins=" + StaffCabins + "&MeetingRooms=" + MeetingRooms + "&Conference=" + Conference +
            "&DirectorCabins=" + DirectorCabins + "&PrivateWashroom=" + PrivateWashroom + "&PublicWashroom=" + PublicWashroom+"&SeperateToilet=" + SeperateToilet + "&Pantry=" + Pantry +
            "&DiningSeats=" + DiningSeats + "&PublicParking=" + PublicParking + "&PrivateParking=" + PrivateParking + "&PassengerLifts=" + PassengerLifts +
            "&ServiceLifts=" + ServiceLifts + "&StairCases=" + StairCases).then(function mySuccess(response) {
                //if (ActionType == "Get") {
                //    $scope.PricesBuildingList = $.parseJSON(response.data.ActionResult.result);
                //}
                //else {
                //    $scope.OH_insert_Buildings("Get", $scope.InventoryProjID, "0", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "");
                //}
            });
    }
    $scope.Save_Pre_Leased_RentedDetails = function () {
        var PropertyID = $scope.Property_id;
        var PreLease = $("#PreLease").prop("checked") == true ? 1 : 0;
        var LeaseAmount = $("#LeaseAmount").val();
        var Currency = $("#Currency").val();
        var LeaseYears = $("#LeaseYears").val();
        var ExpiringOn = $("#ExpiringOn").val();
        var Renewable = $("#Renewable").prop("checked") == true ? 1 : 0;
        var Renewable_Percent = $("#Renewable_Percent").val();
        var AssuredReturns = $("#AssuredReturns").val();
        var LeaseDetails = $("#LeaseDetails").val();

        $scope.Insert_Property_Pre_Leased_RentedDetails("Insert", PropertyID, PreLease, LeaseAmount, Currency, LeaseYears, ExpiringOn, Renewable, Renewable_Percent,
            AssuredReturns, LeaseDetails);
    }
    $scope.Insert_Property_Pre_Leased_RentedDetails = function (ActionType, PropertyID, PreLease, LeaseAmount, Currency, LeaseYears, ExpiringOn, Renewable, Renewable_Percent,
        AssuredReturns, LeaseDetails
    ) {
        $http.get("/workplace/Insert_Property_Pre_Leased_RentedDetails?ActionType=" + ActionType + "&PropertyID=" + PropertyID + "&PreLease=" + PreLease +
            "&LeaseAmount=" + LeaseAmount + "&Currency=" + Currency + "&LeaseYears=" + LeaseYears + "&ExpiringOn=" + ExpiringOn +
            "&Renewable=" + Renewable + "&Renewable_Percent=" + Renewable_Percent + "&AssuredReturns=" + AssuredReturns + "&LeaseDetails=" + LeaseDetails).then(function mySuccess(response) {
                
            });
    }
    //$scope.Save_Zone_location_hub_Suitablity = function () {
    //    var PropertyID = $scope.Property_id;
    //    var PreLease = $("#PreLease").prop("checked") == true ? 1 : 0;
    //    var LeaseAmount = $("#LeaseAmount").val();
    //    var Currency = $("#Currency").val();
    //    var LeaseYears = $("#LeaseYears").val();
    //    var ExpiringOn = $("#ExpiringOn").val();
    //    var Renewable = $("#Renewable").prop("checked") == true ? 1 : 0;
    //    var Renewable_Percent = $("#Renewable_Percent").val();
    //    var AssuredReturns = $("#AssuredReturns").val();
    //    var LeaseDetails = $("#LeaseDetails").val();

    //    $scope.Insert_Property_Pre_Leased_RentedDetails("Insert", PropertyID, PreLease, LeaseAmount, Currency, LeaseYears, ExpiringOn, Renewable, Renewable_Percent,
    //        AssuredReturns, LeaseDetails);
    //}
    $scope.Insert_Property_Zone_location_hub_Suitablity = function (ActionType, PropertyID, ProjectSubTypeID, LocationHubID, SuitablityID, ZoneTypeID, LocationNearID, Other_LocationHub,
        Other_Suitablity, Other_ZoneType, Other_LocationNear
    ) {
        $http.get("/workplace/Insert_Property_Zone_location_hub_Suitablity?ActionType=" + ActionType + "&PropertyID=" + PropertyID + "&ProjectSubTypeID=" + ProjectSubTypeID +
            "&LocationHubID=" + LocationHubID + "&SuitablityID=" + SuitablityID + "&ZoneTypeID=" + ZoneTypeID + "&LocationNearID=" + LocationNearID +
            "&Other_LocationHub=" + Other_LocationHub + "&Other_Suitablity=" + Other_Suitablity + "&Other_ZoneType=" + Other_ZoneType + "&Other_LocationNear=" + Other_LocationNear).then(function mySuccess(response) {
                
            });
    }
    $scope.Save_Commercial_Dimensions_Area = function () {
        var PropertyID = $scope.Property_id;
        var Floor_Number = $("#Comm_FloorNumber").val();
        var LengthUnitID = $("#Comm_LengthUnit").val();
        var AreaUnitID = $("#Comm_AreaUnit").val();
        var CarpetArea = $("#Comm_CarpetArea").val();
        var BuiltUpArea = $("#Comm_BuiltUpArea").val();
        var Width = $("#Comm_Width").val();
        var Length = $("#Comm_Length").val();
        var Height = $("#Comm_Height").val();
        $scope.Insert_Property_Commercial_Dimensions_Area("Insert", PropertyID, Floor_Number, CarpetArea, BuiltUpArea, Width, Length, Height, LengthUnitID, AreaUnitID);
    }
    $scope.Delete_Dimensions_Area = function () {
        var PropertyID = $scope.Property_id;
        var Floor_Number = $("#Comm_FloorNumber").val();
        $scope.Insert_Property_Commercial_Dimensions_Area("Delete", PropertyID, Floor_Number, "0", "0", "0", "0", "0", "0", "0");
    }
    $scope.Insert_Property_Commercial_Dimensions_Area = function (ActionType, PropertyID, Floor_Number, CarpetArea, BuiltUpArea, Width, Length, Height, LengthUnitID, AreaUnitID) {
        $http.get("/workplace/Insert_Property_Commercial_Dimensions_Area?ActionType=" + ActionType + "&PropertyID=" + PropertyID + "&Floor_Number=" + Floor_Number +
            "&CarpetArea=" + CarpetArea + "&BuiltUpArea=" + BuiltUpArea + "&Width=" + Width + "&Length=" + Length +
            "&Height=" + Height + "&LengthUnitID=" + LengthUnitID + "&AreaUnitID=" + AreaUnitID).then(function mySuccess(response) {                
            });
    }
    //Save End
    function BindCurrency() {
        $http.get("/workplace/BindCurrency").then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.CurrencyList = Data.table;
        });
    }
    $scope.Get_Agency_Dev('99', '1', '', "Load");
    $scope.Get_Agency_Dev('1', '1', '', "Load");
    $scope.GatedCommunityType();
    $scope.GetUnit("Area");
    $scope.GetUnit("Length");
    $scope.showProjectStatus();
    $scope.BindTaxGroup();
    BindCurrency();
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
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
        GatedCommunityType: function () {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ });
            $http({ method: 'POST', url: '/workplace/GatedCommunityType', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        showProjectStatus: function () {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ });
            $http({ method: 'POST', url: '/workplace/showProjectStatus', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        BindTaxGroup: function () {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ });
            $http({ method: 'POST', url: '/workplace/BindTaxGroup', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
    }
});

$(document).ready(function () {
    screenlavel($("#Listing_ScreenBox"));
})
function agbound(ele) {
    var fn = ele.attr('agbound');
    angular.element(document.getElementById('EditRealStateMainCtrl')).scope().fn;
}