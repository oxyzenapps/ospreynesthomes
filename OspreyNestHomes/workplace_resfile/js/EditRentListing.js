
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
    $scope.EditMode = 'Flat';

    if (urlParam("EditMode") == "Land") {
        $scope.EditMode = 'Land';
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
    $scope.PropertyData = function (Project_TypeID) {
        if ($scope.EditMode == "Land") {
            Project_TypeID = "1";
        }
        $http.get("/workplace/Rent_PropertyData?Project_TypeID=" + Project_TypeID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result[0]);
            $scope.RentalPart_List = obj.table;
            $scope.DepositMethod_List = obj.table1;
            $scope.Frequenct_List = obj.table2;
            $scope.HouseConfig_List = $.parseJSON(response.data.ActionResult.result[1]);
            var obj2 = $.parseJSON(response.data.ActionResult.result[2]);
            $scope.Occupants = obj2.table;
            $scope.FoodType = obj2.table1;
            $scope.Religion = obj2.table2;
            $scope.Profession = obj2.table3;
            $scope.Rules = obj2.table4;
            $scope.BedTypes_List = obj2.table5;
            $scope.Utility_List = obj2.table6;
            $scope.AreaType_List = $.parseJSON(response.data.ActionResult.result[3]);
            var obj_Amen = $.parseJSON(response.data.ActionResult.result[4]);
            $scope.Amen_Cat = obj_Amen.table;
            $scope.Amen_Type = obj_Amen.table1;
            $scope.Amen_SubType = obj_Amen.table2;
            $scope.Assets_List = $.parseJSON(response.data.ActionResult.result[5]);
            $scope.RentAmenities_List = $.parseJSON(response.data.ActionResult.result[6]);
            $scope.Parking_List = $.parseJSON(response.data.ActionResult.result[7]);
            $scope.SubTypes_List = $.parseJSON(response.data.ActionResult.result[8]);
            $scope.FurnishedStatus_List = $.parseJSON(response.data.ActionResult.result[9]);
            var Preference_List = $.parseJSON(response.data.ActionResult.result[10]);
            $scope.Get_SinglePropertyData(urlParam("Property_id"), urlParam("SaleListingID"));
        });
    }
    $scope.Get_SinglePropertyData = function (Property_id, SaleListID) {
        if (Property_id && SaleListID) {
            $scope.Property_id = Property_id;
            $scope.GlobalSaleListingID = SaleListID;
            $http.get("/workplace/Rent_SinglePropertyData?Property_id=" + Property_id + "&SaleListID=" + SaleListID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);//Slide1-2
                var obj1 = $.parseJSON(response.data.ActionResult.result[1]);//Address
                var obj2 = $.parseJSON(response.data.ActionResult.result[2]);
                var obj3 = $.parseJSON(response.data.ActionResult.result[3]);
                var obj4 = $.parseJSON(response.data.ActionResult.result[4]);
                var obj5 = $.parseJSON(response.data.ActionResult.result[5]);
                var obj_SL = $.parseJSON(response.data.ActionResult.result[6]);
                var obj7 = $.parseJSON(response.data.ActionResult.result[7]);
                $scope.P_Images = $.parseJSON(response.data.ActionResult.result[8]);
                if (obj) {
                    if (obj.table.length > 0) {
                        $scope.P_Proj = obj.table[0];
                        $scope.PropertyTitle = $scope.P_Proj.propertytitle;
                    }
                }
                if (obj1) {
                    if (obj1.table.length > 0) {
                        $scope.P_Address = obj1.table[0];
                        BindIDMap("MapListing", $scope.P_Address.latitude, $scope.P_Address.longitude);
                    }
                }
                if (obj2 && obj2.length > 0) {
                    $scope.P_Ptypes = obj2[0];
                }
                if (obj4) {
                    if (obj4.table3.length > 0) {
                        $scope.P_LandArea = obj4.table3[0];
                    }
                }
                if (obj5 && obj5.length > 0) {
                    $scope.P_SaleableArea = obj5[0];
                }
                if (obj_SL && obj_SL.length > 0) {
                    obj_SL = obj_SL[0];
                    $scope.obj_SL = obj_SL;
                }
                $scope.PropertyTitle = $scope.P_Proj.propertytitle;
                $scope.main_model.CityID = $scope.P_Proj.cityid;
                $scope.main_model.LocalityID = $scope.P_Proj.localityid;
                $scope.main_model.RegionID = $scope.P_Proj.regionid;
                $scope.main_model.PlaceName = $scope.P_Proj.locality + "," + $scope.P_Proj.region + "," + $scope.P_Proj.city;
                $scope.main_model.CHSRWAID = $scope.P_Proj.chsid;
                $scope.main_model.CHSRWA_Name = $scope.P_Proj.chsname;
                $scope.TransactionID = obj_SL.transactionid;
                $scope.RentStructureID = obj_SL.rentstructureid;
                $scope.Get_SingleProperty_MoreData(Property_id, $scope.TransactionID, $scope.RentStructureID);

                $scope.GlobalRentListingID = obj_SL.rentlistingid;
                $scope.GlobalFeedChannelListingID = obj_SL.feedchannellistingid;
                //if (responce.LandPlotID != undefined) {
                //    GlobalLandPlotID = responce.LandPlotID;
                //}
                //else {
                //    GlobalLandPlotID = "0";
                //}
                GetListingDetails($scope.GlobalFeedChannelListingID);
                //$scope.GlobalFeedChannelListingID = obj_SL.feedchannellistingid;
                $("#DD_SaleType").find("option[value='" + obj_SL.saletype + "']").attr("selected", "selected");
                $(".AgencyShowHide,.DevShowHide").addClass("hide");
                if (obj_SL.listingbyid == "3") {
                }
                else if (obj_SL.listingbyid == "2") {
                    $(".AgencyShowHide").removeClass("hide");
                    $(".AgencyName").html(obj_SL.listingbyname);
                    $("#AgencyFeedChannelID").val(obj_SL.listingbyfeedchanelid);
                }
                else if (obj_SL.listingbyid == "1") {
                    $(".DevShowHide").removeClass("hide");
                    $(".DeveloperName").html(obj_SL.listingbyname);
                    $("#DevFeedChannelID").val(obj_SL.listingbyfeedchanelid);
                }

            });
        }
    }
    function GetListingDetails(ListingID) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetListingDetailsRent",
            data: { ListingID: ListingID, ListingCategoryID: "6" },
            async: false,
            success: function (response) {
                var result = response;
                $("#ListingContractTypeID").val(result.ListingContractTypeID);
                $(".ListingContractTypeName").html(result.ListingContractType);
            }
        })
    }
    $scope.Get_SingleProperty_MoreData = function (Property_id, TransactionID, RentStructureID) {
        if (TransactionID) {
            $scope.TransactionID = TransactionID;
            $http.get("/workplace/Rent_SingleProperty_MoreData?Property_id=" + Property_id + "&TransactionID=" + TransactionID + "&RentStructureID=" + RentStructureID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                var obj1 = $.parseJSON(response.data.ActionResult.result[1]);
                var obj2 = $.parseJSON(response.data.ActionResult.result[2]);
                var obj3 = $.parseJSON(response.data.ActionResult.result[3]);
                var obj4 = $.parseJSON(response.data.ActionResult.result[4]);
                var obj_Amen = $.parseJSON(response.data.ActionResult.result[5]);
                var RentLayout = $.parseJSON(response.data.ActionResult.result[6]);
                var Fixed_UC = $.parseJSON(response.data.ActionResult.result[7]);
                var Estimate_UC = $.parseJSON(response.data.ActionResult.result[8]);
                $scope.RentLayout_Room = RentLayout.table;
                $scope.RentLayout_Bed = RentLayout.table1;
                $scope.RentLayout_RoomBedTotal = RentLayout.table2;
                if (obj && obj.length > 0) {
                    $scope.RentDetails = obj[0];
                }
                //Prefrences
                $(".Occupants,.FoodTypes,.Religious,.Professions").prop("checked", false);
                $scope.P_Occupants = obj1;
                $scope.P_FoodTypes = obj2;
                $scope.P_Religious = obj3;
                $scope.P_Professions = obj4;
                $.each($scope.P_Occupants, function (i) {
                    $(".Occupants[value='" + $scope.P_Occupants[i].rentaloccupanttypeid + "']").prop("checked", true);
                })
                $.each($scope.P_FoodTypes, function (i) {
                    $(".FoodTypes[value='" + $scope.P_Occupants[i].foodtypeid + "']").prop("checked", true);
                })
                $.each($scope.P_Religious, function (i) {
                    $(".Religious[value='" + $scope.P_Occupants[i].religionid + "']").prop("checked", true);
                })
                $.each($scope.P_Professions, function (i) {
                    $(".Professions[value='" + $scope.P_Professions[i].professionid + "']").prop("checked", true);
                })
                //Prefrences End
                //Amenities
                $(".Amenties_SubType").prop("checked", false);
                $scope.Amenities = obj_Amen.table;
                $scope.P_Parking = obj_Amen.table1;
                $scope.P_Assets = obj_Amen.table2;
                $scope.P_RentAmenities = obj_Amen.table3;
                $.each($scope.Amenities, function (i) {
                    $(".Amenties_SubType[Feature_subtypeid='" + $scope.Amenities[i].feature_subtypeid + "']").prop("checked", true);
                });
                $.each($scope.P_Parking, function (i) {
                    $(".CB_Parking[value='" + $scope.P_Parking[i].parkingtypeid + "']").prop("checked", true);
                });
                $.each($scope.P_Assets, function (i) {
                    $(".CB_Assets[value='" + $scope.P_Assets[i].inventoryassettypeid + "']").prop("checked", true);
                    $(".AssetsValue[InventoryAssetTypeID='" + $scope.P_Assets[i].inventoryassettypeid + "']").val($scope.P_Assets[i].itemcount);
                    $(".AssetsDesc[InventoryAssetTypeID='" + $scope.P_Assets[i].inventoryassettypeid + "']").val($scope.P_Assets[i].assetspecs);
                });
                $.each($scope.P_RentAmenities, function (i) {
                    $(".CB_RentAmenities[value='" + $scope.P_RentAmenities[i].rentamenitiesid + "']").prop("checked", true);
                })
                //Amenties End
                $scope.GetTotalinventory(TransactionID, RentStructureID);
            });
        }
    }
    $scope.GetTotalinventory = function (TransactionID, RentStructureID) {
        $http.get("/workplace/GetTotalinventory?TransactionID=" + TransactionID + "&RentStructureID=" + RentStructureID).then(function mySuccess(response) {
            $scope.Totalinventory = $.parseJSON(response.data.ActionResult.result[0]);
        });
    }
    $scope.Getcrm_feed_ListingContractType = function (FeedListCategoryID) {
        $http.get('/workplace/Getcrm_feed_ListingContractType?FeedListCategoryID=' + FeedListCategoryID).then(function mySuccess(response) {
            $scope.ListingContractType_List = response.data;
        });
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
        var PreferredEditWizard = "Rent Your Property Wizard";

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
        $.ajax({
            type: "Post",
            url: "/workplace/InsertNonTabPropertyDetail",
            data: {
                PropertyID: GetPropertyId, PropertyTitle: PropertyTitle, CityID: CityID, LocalityID: LocalityID, ProjectName: ProjectName, RWACHS: RWACHS,
                ProjectID: Project_ID, RWACHSID: RWACHSID, GatedCommunityTypeID: "0", SectorName: ""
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
        var AddressLine1 = $('#Address1').val();
        var AddressLine2 = $('#Address2').val();
        var Landmark1 = $('#Landmark1').val();
        var Landmark2 = $('#Landmark2').val();
        var Latitude = $(".ListingLocation").attr("Latitude");
        var Longitude = $(".ListingLocation").attr("Longitude");
        var Pincode = $("#PinCode").val();
        $.ajax({
            type: "Get",
            url: "/workplace/PropertyAddressModification",
            data: {
                PropertyID: GetPropertyId, PlotApartmentUnitNumbers: "0", AddressLine1: AddressLine1,
                AddressLine2: AddressLine2, Taluka: "", Village: "", Landmark1: Landmark1, Landmark2: Landmark2, Longitude: Longitude, Latitude: Latitude,
                Pincode: Pincode, SurveyNumber: "", PlotNumber: ""
            },
            async: false,
            success: function (response) {
            },
            error: function (response) {
            }
        });
    }
    function PropertyConstructionModification() {
        GetPropertyId = $scope.Property_id;
        var SaleableArea = $('#SaleableArea').val();
        SaleableArea = SaleableArea.replace(/,/g, "");
        SaleableArea = SaleableArea.split(" ");
        SaleableArea = SaleableArea[0];
        var ConstructionAreaUnit = $('#ConstructionAreaUnit').val();
        $.ajax({
            type: "Get",
            url: "/workplace/PropertyConstructionModification",
            data: {
                PropertyID: GetPropertyId, ConstructionCommencementDate: '', ConstructionCompletionDate: "",
                OccupationCertificateDate: '', RERACarpetArea: "", ExtensionArea: "", TotalArea: "",
                SaleableArea: SaleableArea, ConstructionLengthUnit: "4", ConstructionAreaUnit: ConstructionAreaUnit
            },
            async: false,
            success: function (response) {

            },
            error: function (response) {
            }
        });
    }
    function Insert_UpdateLandPlot_Details() {
        GetPropertyId = urlParam("id");
        var LandArea = $('#LandArea').val();
        LandArea = LandArea.replace(/,/g, "");
        LandArea = LandArea.split(" ");
        LandArea = LandArea[0];
        var SaleableLandArea = $('#SaleableArea').val();
        SaleableLandArea = SaleableLandArea.replace(/,/g, "");
        SaleableLandArea = SaleableLandArea.split(" ");
        SaleableLandArea = SaleableLandArea[0];
        var LandAreaUnit = $('#AreaUnit').val();
        var ConstructionLengthUnit = $('#ConstructionLengthUnit').val();
        if (LandAreaUnit == "" || LandAreaUnit == undefined) {
            LandAreaUnit = "4";
        }
        if (ConstructionLengthUnit == "" || ConstructionLengthUnit == undefined) {
            ConstructionLengthUnit = "4";
        }
        $.ajax({
            type: "Get",
            url: "/workplace/Insert_UpdateLandPlot_Details",
            data: {
                Property_id: GetPropertyId, PlotNumber: "0", LandArea: LandArea, FSIArea: "", PlotLocationId: "", PlotShapeId: "",
                FrontLength: "", Width: "", FSItype: "", SurveyNumber: "", querytype: "Insert",
                ViewTypeID: "0", ViewText: "", PlotEntryDirection: "", ProjectEntryDiretion: "", LengthUnit: "4",
                AreaUnit: LandAreaUnit, FSIValue: "1", LandPlotID: GlobalLandPlotID
            },
            async: false,
            success: function (response) {
                GlobalLandPlotID = response;
            },
            error: function (response) {
            }
        });
    }
    function update_property_project_details() {
        GetPropertyId = $scope.Property_id;
        var OwnershipType = "0";
        var Project_Config_ID = "0";
        var ProjectSubTypeID = $('#ProjectSubType').val();
        var ConfigurationID = $("#Configuration").val();
        //if ($scope.EditMode == "Land") {
        var LandTypeID = "0";
        var LandConstructionTypeID = "0";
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
        //}
        //else {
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
        //}
    }

    function InsertRentStructure(SlideName) {

        var petallowed = $("#PetsAllowed").prop('checked') == true ? 1 : 0;
        var vastuallowed = $("#VastuCompliant").prop('checked') == true ? 1 : 0;
        var gstinclude = $("#GSTIncluded").prop('checked') == true ? 1 : 0;
        var maintanceinclude = $("#MaintenanceIncluded").prop('checked') == true ? 1 : 0;
        var AgeRestriction = $("#AgeRestriction").prop('checked') == true ? 1 : 0;
        var AgeFrom = $("#AgeFrom").val();
        var Ageto = $("#AgeTo").val();
        var RentPeriodicityID = $("#RentPeriodicityID").val();
        var RentablePartsID = $("#RentPartID").val();
        var FurnishedStatusID = $("#FurnishingStatus").val();
        var MinimumRentPeriods = $("#MinimumRentPeriods").val();
        var MaximumRentPeriods = $("#MaximumRentPeriods").val();
        var PenaltyNoticePeriods = $("#LockInPeriods").val();
        var TerminationNoticePeriods = $("#TerminationNoticePeriods").val();
        var SecurityDepositMethodID = $("#DepositMethodID").val();
        var rentperiod = $("#rentperiod").val();
        var RentPayableat = $("#RentalPaybleID").val();
        var GraceDays = $("#GraceDays").val();
        var LockInPeriods = $("#LockInPeriods").val();

        var ActionType = "update";
        var TransactionID = $scope.TransactionID;
        var RentStructureID = $scope.RentStructureID;

        $http.get("/workplace/rent_insert_rentlayout?TransactionID=" + TransactionID + "&RentPeriodicityID=" + RentPeriodicityID + "&RentablePartsID=" + RentablePartsID + "&FurnishedStatusID=" + FurnishedStatusID +
            "&OnboardingChargesText=0&MinimumRentPeriods=" + MinimumRentPeriods + "&MaximumRentPeriods=" + MaximumRentPeriods + "&PenaltyNoticePeriods=" + PenaltyNoticePeriods +
            "&TerminationNoticePeriods=" + TerminationNoticePeriods + "&TerminationText=&PetsAllowed=" + petallowed + "&VastuCompliant=" + vastuallowed + "&AgeRestrictions=" + AgeRestriction +
            "&AgeFrom=" + AgeFrom + "&AgeTo=" + Ageto + "&ComplexPowerBackup=0&Inverter=0&GSTIncluded=" + gstinclude + "&MaintenanceIncluded=" + maintanceinclude +
            "&Negotiable=0&SecurityDepositMethodID=" + SecurityDepositMethodID + "&SecurityDepositPeriods=" + rentperiod + "&RentPayableat=" + RentPayableat + "&GraceDays=" + GraceDays +
            "&LockInPeriods=" + LockInPeriods + "&ActionType=" + ActionType + "&SlideName=" + SlideName + "&RentStructureID=" + RentStructureID).then(function mySuccess(response) {

            });
    }
    function InsertPreference() {

        var TransactionID = $scope.TransactionID;
        var RentStructureID = $scope.RentStructureID;


        $.ajax({
            url: "/workplace/DeletePrefrence",
            data: { TransactionID: TransactionID, RentStructureID: RentStructureID },
            type: 'POST',
            async: false,
            success: function (response) {
                var Occupant = [];
                var Food = [];
                var Religion = [];
                var Profession = [];
                $(".Occupants:checked").each(function () {
                    Occupant.push($(this).val());
                });
                if (Occupant.length > 0) {
                    $http.get("/workplace/rent_insert_occuupants?TransactionID=" + TransactionID + "&RentStructureID=" + RentStructureID + "&Listvalues=" + Occupant).then(function mySuccess(response) {
                    });
                }
                $('.FoodTypes:checked').each(function () {
                    Food.push($(this).val());
                });
                if (Food.length > 0) {
                    $http.get("/workplace/rent_insert_FoodType?TransactionID=" + TransactionID + "&RentStructureID=" + RentStructureID + "&Listvalues=" + Food).then(function mySuccess(response) {
                    });
                }
                $('.Religious:checked').each(function () {
                    Religion.push($(this).val());
                });
                if (Religion.length > 0) {
                    $http.get("/workplace/rent_insert_ReligionList?TransactionID=" + TransactionID + "&RentStructureID=" + RentStructureID + "&Listvalues=" + Religion).then(function mySuccess(response) {
                    });
                }
                $('.Professions:checked').each(function () {
                    Profession.push($(this).val());
                });
                if (Profession.length > 0) {
                    $http.get("/workplace/rent_insert_ProfessionList?TransactionID=" + TransactionID + "&RentStructureID=" + RentStructureID + "&Listvalues=" + Profession).then(function mySuccess(response) {
                    });
                }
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
        $('.CB_Parking:checked').each(function () {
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
                }
            });
        });

    }
    function Insert_Assets_RentAmenities() {
        var RentAmenities = [];
        $('.CB_RentAmenities:checked').each(function () {
            RentAmenities.push($(this).val());
        });
        if (RentAmenities.length > 0) {
            $http.get("/workplace/insert_rent_amentities?TransactionID=" + TransactionID + "&RentStructureID=" + RentStructureID + "&Listvalues=" + RentAmenities).then(function mySuccess(response) {
            });
        }

        $('.CB_Assets:checked').each(function () {
            var InventoryAssetTypeID = $(this).val();
            var ItemCount = $(this).closest(".AssetsDiv").find(".AssetsValue").val();
            var AssetSpecs = $(this).closest(".AssetsDiv").find(".AssetsDesc").val();
            $http.get("/workplace/insert_property_inventoy?TransactionID=" + TransactionID + "&RentStructureID=" + RentStructureID + "&InventoryAssetTypeID=" + InventoryAssetTypeID +
                "&AssetSpecs=" + AssetSpecs + "&ItemCount=" + ItemCount).then(function mySuccess(response) {
                });
        });
    }
    function InsertUpdateSaleListingForm() {
        var PropertyID = $scope.Property_id;
        var Contact_ID = $("#customer_applicant").val();
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (!LoginFeedChannelID) {
            LoginFeedChannelID = "0";
        }
        var ShareEmail = "0";
        if ($("#ShareEmail").prop("checked")) {
            ShareEmail = "1";
        }
        var ShareMobile = "0";
        if ($("#ShareMobile").prop("checked")) {
            ShareMobile = "1";
        }
        var BookingAmount = "";
        if ($("#RentBookingAmount").val() != undefined) {
            BookingAmount = $("#RentBookingAmount").val().replace(/,/g, "").replace("₹ ", "");
        }

        if (!BookingAmount) {
            BookingAmount = "0.00";
        }
        var AutoBookingConfirmation = 0;
        if ($("#AutoBookingConfirmation").prop("checked")) {
            AutoBookingConfirmation = 1;
        }
        var RentingOptionType = $('.RentingOptions:checked').attr("RentingOptionType");

        var TransactionID = $scope.TransactionID;
        var RentStructureID = $scope.RentStructureID;
        var ListingBy = 3;
        var DeveloperID = 0;
        var AgencyID = "";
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
        var CityID = $scope.main_model.CityID;
        var ListingStartDateTime = GetTodayDateTime();
        var ListingContractTypeID = $("#ListingContractTypeID").val();
        var FeedChannelListingID = $scope.GlobalFeedChannelListingID;
        var ListingID = $scope.GlobalRentListingID;
        $.ajax({
            type: "POST",
            url: "/Portfolio/InsertUpdateSaleListingForm",
            data: {
                ContactID: Contact_ID, TaxGroupID: "0", ListingTypeID: '1', SaleType: "", ListingByID: ListingBy, Developer_ID: DeveloperID, Agency_ID: AgencyID,
                BookingAmount: BookingAmount, CommissionText: "", ShareEmail: ShareEmail, ShareMobile: ShareMobile, ExpectedLandAmount: "0",
                ExpectedConstructionAmount: "0", ExpectedTotalAmount: "0", OfferMessage: "", Taxes: "0", Negotiable: "0", ListingStatusID: "1",
                ListingStartDateTime: ListingStartDateTime, StatusType: 'RentListing', PropertyID: PropertyID, LoginFeedChannelID: LoginFeedChannelID, ListingID: ListingID, CityID: CityID,
                FeedChannelListingID: FeedChannelListingID, FeedChannelID: FeedChannelID, ActionType: "Update", RentingOptionType: RentingOptionType,
                AutoBookingConfirmation: AutoBookingConfirmation, TransactionID: TransactionID, RentStructureID: RentStructureID, ListingContractTypeID: ListingContractTypeID
            },
            async: false,
            success: function (response) {
                if (response == "1") {
                }
                else {
                }
            },
            error: function (response) {
                alert(response);
            }
        });
    }
    function GetTodayDateTime() {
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
        var time = tdate.getHours() + ":" + tdate.getMinutes() + ":" + tdate.getSeconds();
        var currentDateTime = currentDate + " " + time;
        return currentDateTime;
    }
    function InsertRules() {

        var TransactionID = $scope.TransactionID;
        var RentStructureID = $scope.RentStructureID;


        $.ajax({
            url: "/workplace/DeleteRulesoccupent",
            data: { TransactionID: TransactionID, RentStructureID: RentStructureID, RentOccupantTypeID: 0 },
            type: 'POST',
            async: false,
            success: function (response) {
                var Rules = [];
                $(".Occupants:checked").each(function () {
                    Occupant.push($(this).val());
                    $http.get("/workplace/rent_insert_occuupants?TransactionID=" + TransactionID + "&RentStructureID=" + RentStructureID + "&RentOccupantTypeID=" + RentOccupantTypeID +
                        "&Customrule=" + Customrule + "&StandardID=" + StandardID).then(function mySuccess(response) {
                        });
                });
            }
        });
    }

    $scope.SaveData = function (Mode) {
        //Mode = "";
        if (Mode == "Account") {//1
            insert_PropertyManaged();
        }
        else if (Mode == "Project") {
            InsertNonTabPropertyDetail();
        }
        else if (Mode == "Address") {
            PropertyAddressModification();
        }
        else if (Mode == "Construction") {
            PropertyConstructionModification();
            Insert_UpdateLandPlot_Details();
            update_property_project_details();
        }
        else if (Mode == "Other") {
            InsertRentStructure('Other Details');
        }
        else if (Mode == "Periods") {
            InsertRentStructure('Rent Periods');
        }
        else if (Mode == "Security") {
            InsertRentStructure('Security Deposit Notice Period');
        }
        else if (Mode == "Rent") {
            InsertRentStructure('Rent');
        }
        else if (Mode == "Prefrence") {
            InsertPreference();
        }
        else if (Mode == "RentListing") {
            InsertUpdateSaleListingForm();
            var ListingID = $scope.GlobalRentListingID;
            OH_update_SalesListing_search_tag_values(ListingID);
        }
        else if (Mode == "Amenities") {
            Insert_ProjectAmenities();
            Insert_ProjectAmenitiesParking();
            Insert_Assets_RentAmenities();

        }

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

    $scope.OpenRoomBed = function (Mode) {
        $scope.RoomBedMode = Mode;
        if (Mode == "RoomEdit" || Mode == "AddBed") {
            var obj = this.x;
            $scope.RentLayoutID = obj.rentlayoutid;
            $scope.RentPartID = obj.rentpartid;
            $("#RoomName").val(obj.rentpartname);
            $("#AreaType").val(obj.areaid);
            $(".AreaTypeName").html(obj.areatype);
            if (obj.attachedbathroom == true) {
                $("#AttachedBathroom").prop('checked', true);
            }
            else {
                $("#AttachedBathroom").prop('checked', false);
            }
            $("#Room_Person").val(obj.persons);
            $("#Room_AvailableFrom").val(obj.favailablefrom);
            $("#BedRoomName").val(obj.rentpartname);

        }
        else {
            $("#RoomName,#Room_Person,#Room_AvailableFrom").val("");
            $("#AttachedBathroom").prop('checked', false);
            $("#AreaType").val("0");
            $(".AreaTypeName").html("Select");
            $("#DD_AreaType").find("option").removeAttr("selected");
            $("#DD_AreaType").find("option[value=0]").attr("selected", "selected");

        }
    }
    $scope.SaveRoomBed = function (Type) {

        var RentLayoutID = "0";
        var TransactionID = $scope.TransactionID;
        var RentStructureID = $scope.RentStructureID;
        var RentPartID = $("#RentPartID").val();
        var ParentRentLayoutID = "1";
        var RentPartName = $("#RoomName").val();
        var AreaID = $("#AreaType").val();
        var AttachedBathroom = $("#AttachedBathroom").prop('checked') == true ? 1 : 0;
        var Persons = $("#Room_Person").val();
        var AvailableFrom = $("#Room_AvailableFrom").val();
        var BedID = "0";
        var BedTypeID = "0";
        var PersonsPerBed = "0";
        if ($scope.RoomBedMode == "RoomEdit") {
            RentLayoutID = $scope.RentLayoutID;
            RentPartID = $scope.RentPartID;
        }
        if (Type == "Room") {

        }
        else if (Type == "Bed") {
            AreaID = "0";
            RentLayoutID = $scope.RentLayoutID;
            RentPartName = $("#BedName").val();

            RentPartID = "5";
            BedTypeID = $("#BedType").val();
            var obj = $scope.BedTypes_List.filter(y => y.bedid == BedTypeID);
            if (obj.length > 0) {
                PersonsPerBed = obj[0].totalguest;
            }
        }
        $scope.rent_insert_rentlayout(RentLayoutID, TransactionID, RentStructureID, RentPartID, ParentRentLayoutID, RentPartName, AreaID, AttachedBathroom, Persons,
            BedID, BedTypeID, PersonsPerBed, AvailableFrom);
    }
    $scope.rent_insert_rentlayout = function (RentLayoutID, TransactionID, RentStructureID, RentPartID, ParentRentLayoutID, RentPartName, AreaID, AttachedBathroom, Persons,
        BedID, BedTypeID, PersonsPerBed, AvailableFrom) {
        $http.get("/workplace/rent_insert_rentlayout?RentLayoutID=" + RentLayoutID + "&TransactionID=" + TransactionID + "&RentStructureID=" + RentStructureID +
            "&RentPartID=" + RentPartID + "&ParentRentLayoutID=" + ParentRentLayoutID + "&RentPartName=" + RentPartName + "&AreaID=" + AreaID + "&AttachedBathroom=" + AttachedBathroom +
            "&Persons=" + Persons + "&BedID=" + BedID + "&BedTypeID=" + BedTypeID + "&PersonsPerBed=" + PersonsPerBed + "&AvailableFrom=" + AvailableFrom).then(function mySuccess(response) {
                var obj = $.parseJSON(response.data.ActionResult.result[0]);
                $scope.RentLayoutID = obj[0].RentLayoutID;
            });
    }
    $(document).on("change", "#ListingImages", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#ListingImages").get(0);
            var files = fileUpload.files;
            var name = files[0].name;
            $("#ListingImagesSrc").attr("src", URL.createObjectURL(files[0]));
            $(".ListingImagesName").html(name);
        });
    });
    $scope.SubmitPictureRecord = function () {
        GetPropertyId = $scope.Property_id;
        var PicDescription = $("#ImageDescription").val();
        var SortOrder = "1";
        var fileUpload = $("#ListingImages").get(0);
        var files = fileUpload.files;
        if (window.FormData != undefined && files.length > 0) {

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
                //if (Images) {
                //    $("#GridPicstab").html("");
                //}
                //if (Images) {
                //    $.each(Images, function (data, value) {
                //        if ($('#GridPicstab').find("img[src='" + value.documentfile + "']").length == 0) {
                //            var Contenthtml = $("#Div_Pics").get(0).innerHTML;
                //            $("#GridPicstab").append(Contenthtml);
                //            $("#GridPicstab").find(".ListAppendele:last-child").find(".ListAppendImage").attr("src", value.documentfile);
                //            $("#GridPicstab").find(".ListAppendele:last-child").find(".ListAppendData").attr("documentid", value.documentid).attr("From", "Image")
                //        }
                //    });
                //}
            }
        });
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
    });
    
    $scope.DefineRent = function (Mode) {
        var ob = "";
        if (Mode == "Entire") {
            ob = this.x;
        }
        else if (Mode == "Room") {
            ob = this.y;
        }
        else if (Mode == "Bed") {
            ob = this.z;
        }
        var ExpectedRentPerUnit = ob.expectedrentperunit;
        var OnboardingChargesEstimate = ob.onboardingchargesestimate;
        var SecurityDepositAmount = ob.securitydepositamount;
        var RentPartName = ob.rentpartname;
        var UtilitiesActualEstimates = ob.utilitiesactualestimates;
        var UtilitiesFixedAmount = ob.utilitiesfixedamount;
        $("#SecurityDepositAmount").val(SecurityDepositAmount);
        $("#OnboardingChargesEstimate").val(OnboardingChargesEstimate);
        $("#ExpectedRentPerUnit").val(ExpectedRentPerUnit);
        $("#header").text(RentPartName);

        var RentPartID = ob.rentpartid;
        $("#RentPartid").val(RentPartID);
        $("#iscopy").hide();
        $("#renttype").val(0);
        //if ($("#RentablePartsID").val() == "1" || $("#RentablePartsID").val() == "2") {
        //    $scope.instance3.open();
        //}
        if ($("#DepositMethodID").val() == "2") {
            $("#SecurityDepositAmount").prop("disabled", true);
        }
        else {
            $("#SecurityDepositAmount").prop("disabled", false);
        }
        var RentStructureID = $scope.RentStructureID;
        var RentLayoutID = ob.rentlayoutid;
        //var TransactionID = $scope.TransactionID;
        var TransactionID = "772";

        $("#submitRent").attr("RentLayoutID", RentLayoutID);
        $http.get('/workplace/GetExpectedRent?TransactionID=' + TransactionID + '&RentStructureID=' + RentStructureID + '&RentLayoutID=' + RentLayoutID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result[0]);
            var ob = obj.table;
            var ob1 = obj.table1;
            var ob2 = obj.table2;
            $("#Fixedcharge").text(response.data.totalfixedamount);
            $("#Estimatecharge").text(response.data.totalactualestimates);
            $(".Fixedcharge").val(response.data.FixedAmount);
            $(".Estimatecharge").val(response.data.ActualEstimates);
            //var UtData = response.data._UtilityCharges;
            //if (UtData.length > 0) {
            //    $.each(UtData, function (i) {
            //        $("#Utilities").find("input[type=checkbox][value='" + UtData[i].UtilityTypeID + "']").prop("checked", true);
            //        var UtilityType = UtData[i].UtilityType;
            //        if (UtilityType == "1") {
            //            $("#FixedUtilities").find("input[type=checkbox][value='" + UtData[i].UtilityTypeID + "']").prop("checked", true);
            //            $("#FixedUtilities").find("#amount[UtilityTypeID='" + UtData[i].UtilityTypeID + "']").val(UtData[i].FixedAmount);
            //        }
            //        else if (UtilityType == "2") {
            //            $("#EstimateUtilities").find(".row[UtilityTypeID='" + UtData[i].UtilityTypeID + "']").show();
            //            $("#EstimateUtilities").find("input[type=checkbox][value='" + UtData[i].UtilityTypeID + "']").prop("checked", true);
            //            $("#EstimateUtilities").find("#amount2[UtilityTypeID='" + UtData[i].UtilityTypeID + "']").val(UtData[i].ActualEstimates);
            //        }
            //    });
            //}
            //else {
            //    $("#Utilities").find("input[type=checkbox]").each(function () {
            //        $(this).prop("checked", false);
            //    });
            //    $("#FixedUtilities").find(".UtilityList").each(function () {
            //        $(this).hide();
            //    });
            //    $("#FixedUtilities").find(".amount").each(function () {
            //        $(this).val("");
            //    });
            //    $("#EstimateUtilities").find(".UtilityList").each(function () {
            //        $(this).hide();
            //    });
            //    $("#EstimateUtilities").find(".amount2").each(function () {
            //        $(this).val("");
            //    });
            //}

        });


    };

    $scope.PropertyData("2");
    $scope.Get_Agency_Dev('99', '1', '', "Load");
    $scope.Get_Agency_Dev('1', '1', '', "Load");
    $scope.GetUnit("Area");
    $scope.GetUnit("Length");
    $scope.showProjectStatus();
    $scope.Getcrm_feed_ListingContractType("6");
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