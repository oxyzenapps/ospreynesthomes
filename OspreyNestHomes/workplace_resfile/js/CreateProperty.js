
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

app.controller("PropertyPage", function ($scope, $http, $timeout, $filter, $compile) {

    setTimeout(function () {

        if (urlParam("wizard") == "Sale Land/Plot Wizard") {
            $(".landproperty").attr("style", "display:block!important");
            $(".flatproperty").attr("style", "display:none!important");
            $(".commercialproperty").attr("style", "display:none!important");
            $("#msgproperty").html("Land/Bungalow");
            $(".AmountText").html("Expected Land/Bungalow Amount");
            GetProjectType("1");
            GetProjectConfig("1");
        }
        else if (urlParam("wizard") == "Sale Flat/Apartment Wizard") {
            $(".landproperty").attr("style", "display:none!important");
            $(".flatproperty").attr("style", "display:block!important");
            $(".commercialproperty").attr("style", "display:none!important");
            $("#msgproperty").html("Flat/Apartment");
            $(".AmountText").html("Expected Flat/Apartment Amount");
            GetProjectType("2");
            GetProjectConfig("2");
        }
        else if (urlParam("wizard") == "Sale Commercial Wizard") {
            $("#setprojectsubtype1.landproperty").attr("style", "display:none!important");
            $(".flatproperty").attr("style", "display:none!important");
            $(".commercialproperty").attr("style", "display:block!important");
            $("#msgproperty").html("Commercial");
            $(".AmountText").html("Expected Commercial Amount");
            GetProjectType("6");
            GetProjectConfig("6");
        }
        $("#overlayer_Loder").hide();
        GetAreaUnits("Area");
        if (urlParam("user_name") != "") {
            var Name = urlParam("user_name");
            var Name = $("#user_name").val();
            $("#GetPropertyTitle").val(Name +"'s Property");
        }
        loadImagesContact(urlParam("customer_applicant"), "", "0", urlParam("FeedChannelID"));
    }, 3000);
    function GetProjectType(Type) {
        $http.get("/workplace/GetProjectSub_typeOverHometab?Project_Typeid=" + Type).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result);
            $scope.ProjectTypeList = obj.table;
            //$scope.ProjectTypeList = response.data;
        });
    }
    function GetProjectConfig(tabid) {
        $http.get("/workplace/GetBHKDetail?tabid=" + tabid).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ConfigList = Data.table;
        });
    }
    function GetAreaUnits(Unit_type) {
        $http.get("/workplace/GetUnit?Unit_type=" + Unit_type).then(function mySuccess(response) {
            $scope.AreaUnitsList = response.data;
            if ($scope.AreaUnitsList.rowid == '4') {

            }
            $.each($scope.AreaUnitsList, function (i) {
                if ($scope.AreaUnitsList[i].rowid == '4') {
                    $scope.ConstrutionArea = $scope.AreaUnitsList[i].Unit_name;
                    $scope.PlotArea = $scope.AreaUnitsList[i].Unit_name;
                }                
            })            
            $("#ShowAreaValue").val("Square Feet");
            $("#ShowConsAreaValue").val("Square Feet");
            M.updateTextFields();
        });
    }
    $(document).on("change", ".SelectPropertyPlotArea", function () {
        var value = $(this).attr("value");
        $("#ShowAreaValue").val(value);
    });
    $(document).on("change", ".SelectPropertyConstArea", function () {
        var value = $(this).attr("value");
        $("#ShowConsAreaValue").val(value);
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
    setTimeout(function () {
        CreateGrapevinePage();
    }, 2000);
    function CreateGrapevinePage() {

        $.ajax({
            type: "GET",
            url: "/PartialPage/CreateGrapevinePage",
            data: {},
            async: false,
            success: function (response) {
                response = $compile(response)($scope);
                $("#CreateGrapevinePage").html(response);
                basicModal($("#CreateGrapevinePage").find(".modal"));
            }
        });
    }
    var currentTab = 0;
    var GlobalListingID = "";
    var FeedChannelListingID = "";
    // Current tab is set to be the first tab (0)
    $(document).ready(function () {
        var full_Address = urlParam("full_Address");
        $("#full_Address").html("");
        $("#full_Address").html(full_Address);
        //showLandJsTab(currentTab); // Display the crurrent tab
    });
    loadGoogleChartsAPI();
    CurrentLocationDetails(urlParam("Latitude"), urlParam("Longitude"));
    $(document).on("keyup", "#TextCHSRWA", function () {
        var SearchString = $(this).val();
        var CityID = $("#CityLocality").attr("CityID");
        var LocalityID = $("#CityLocality").attr("LocalityID");
        if (CityID == undefined) {
            CityID = "0";
            LocalityID = "0";
        }
        GetCHSRWA(SearchString, CityID, "0");
        if (SearchString.length > 0) {
            $(".CHSListShowHide").removeClass("hide");
        }
        else {
            $(".CHSListShowHide").addClass("hide");
        }
    });
    function GetCHSRWA(SearchString, CityID, LocalityID) {
        $http.get("/workplace/GetCHSRWA?SearchString=" + SearchString + "&CityID=" + CityID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
            $scope.CHSRWAList = response.data;

        });
    }
    //GetProjectpopup("","0","0","0");
    $(document).on("keyup", "#getPropertyProjectname", function () {
        var SearchString = $(this).val();
        var CHSRWAID = $("#getCHSRWA").attr("txtvalue");
        if (CHSRWAID == undefined) {
            CHSRWAID = "0";
        }
        var CityID = $("#CityLocality").attr("CityID");
        var LocalityID = $("#CityLocality").attr("LocalityID");
        if (CityID == undefined) {
            CityID = "0";
            LocalityID = "0";
        }
        var ProjectTypeID = "1";
        if (urlParam("wizard") == "Sale Land/Plot Wizard") {
            ProjectTypeID = "1";
        }
        else if (urlParam("wizard") == "Sale Flat/Apartment Wizard") {
            ProjectTypeID = "2";
        }
        else if (urlParam("wizard") == "Sale Commercial Wizard"){
            ProjectTypeID = "6";
        }
        GetProjectpopup(SearchString, CHSRWAID, CityID, "0", ProjectTypeID);
        if (SearchString.length > 0) {
            $(".ProjectListShowHide").removeClass("hide");
        }
        else {
            $(".ProjectListShowHide").addClass("hide");
        }
    })
    function GetProjectpopup(ProjectName, CHSRWAID, CityID, LocalityID, ProjectTypeID) {
        $http.get("/workplace/GetProjectpopup?ProjectName=" + ProjectName + "&ProjectTypeID=" + ProjectTypeID+"&CHSRWAID=" + CHSRWAID + "&CityID=" + CityID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
            $scope.ProjectsList = response.data;

        });
    }
    function OH_get_project_configuration(ProjectID) {
        $http.get("/workplace/OH_get_project_configuration?project_id=" + ProjectID + "&ReraID=0").then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result);
            $scope.ProjectsConfigList = obj.table1;
            var Data = $scope.ProjectsConfigList[0];
            $scope.ProConfig = Data.projectconfig;
            var Land_Area = Data.land_area;
            var Salable_Area = Data.salable_area;
            var Unit_name = Data.unit_name;
            var areatypeid = Data.areatypeid;
            var Land_Value = Data.land_value;
            var Construction_Value = Data.construction_value;
            var Total_Value = Data.total_value;
            $("#getpropertylandarea").val(Land_Area + " " + Unit_name);
            $("#getsaleablearea").val(Salable_Area + " " + Unit_name);
            $("#GettotalLandamount1").val(Land_Value);
            $("#Gettotalconstamount").val(Construction_Value);
            $("#GetSaleListingFinalAmount").val(Total_Value);
            $(".SelectPropertyPlotArea").find("[rowid='" + areatypeid + "']").attr("checked", "checked");
            $(".SelectPropertyConstArea").find("[rowid='" + areatypeid + "']").attr("checked", "checked");
            $("#getpropertylandarea").addClass("disabled");
            $("#getsaleablearea").addClass("disabled");
            M.updateTextFields();
            $(".SelectConfig[Housing_ConfigID='" + Data.housingunitconfigid + "']").prop("checked", true);
        });
    }
    $scope.SetCHSRWA = function () {
        var Data = this.x;
        var rwaname = Data.SocietyRWADescription;
        var rwaid = Data.CHSRWAID;
        var ProjectID = Data.Project_ID;
        if (ProjectID != "" && ProjectID != "0") {
            var ProjectName = Data.ProjectName;
            $("#getPropertyProjectname").val(ProjectName);
            $("#getPropertyProjectname").attr("txtvalue", ProjectID);
        }
        $(".CHSListShowHide").addClass("hide");
        $("#getCHSRWA").attr("txtvalue", rwaid);
        $("#getCHSRWA").val(rwaname);
        $("#PropertyPincode").val(Data.Pincode);
        $("#texthiddenlocalityid").val(Data.LocalityID);
        $("#texthiddencityid").val(Data.CityID);
        $("#Landlat").val(Data.latitude);
        $("#Landlong").val(Data.longitude);
        $("#getAdreesline1").val(Data.AddressLine1);
        $("#getAdreesline2").val(Data.AddressLine2);
        $(".PropertyAddress").html(Data.AddressLine1 + " " + Data.AddressLine2);
        $(".PropertyLocalityCity").html(Data.Locality + " , " + Data.City);
        initializeMap(Data.latitude, Data.longitude);
    }
    $scope.SetProject = function () {
        var Data = this.x;
        var Name = Data.Name;
        var Project_id = Data.Project_id;
        var Project_SubType = Data.Project_SubType;
        $("#getPropertyProjectname").val(Name);
        $("#getPropertyProjectname").attr("txtvalue", Project_id);
        $(".ProjectListShowHide").addClass("hide");
        $("#PropertyPincode").val(Data.Pincode);
        $("#texthiddenlocalityid").val(Data.Locality_Id);
        $("#texthiddencityid").val(Data.City_Id);
        $("#Landlat").val(Data.Lattitude);
        $("#Landlong").val(Data.Longitude);
        $("#getAdreesline1").val(Data.Site_Address);
        $("#getAdreesline2").val("");
        $(".PropertyAddress").html(Data.Site_Address);
        $(".PropertyLocalityCity").html(Data.Locality + " , " + Data.City);
        initializeMap(Data.Lattitude, Data.Longitude);
        setTimeout(function () {
            $.each($scope.ProjectTypeList, function (i) {
                if ($scope.ProjectTypeList[i].sub_type_name == Project_SubType) {
                    $(".SelectPropertyType[value='" + Project_SubType + "']").prop("checked", true);
                    //$(".SelectPropertyType").find("[rowid=4]").attr("checked", "checked");
                    $("#ShowType").val(Project_SubType);
                }
            });
        }, 1000);
        OH_get_Project_Photos(Project_id);
        OH_get_project_configuration(Project_id);
        $(".ProjectConfigShowHide").removeClass("hide");
        $(".ConfigShowHide").addClass("hide");
        M.updateTextFields();
    }
    //Map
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
            var Latitude = $("#Landlat").val();
            var Longitude = $("#Landlong").val();
            if (Latitude == "" || Latitude == undefined) {
                Latitude = urlParam("Latitude");
                Longitude = urlParam("Longitude");
                $("#Landlat").val(Latitude);
                $("#Landlong").val(Longitude);
                $("#Latitude").val(Latitude);
                $("#Longitude").val(Longitude);
            }
            initializeMap(Latitude, Longitude);
        }
        $("#MapPartial").modal("open");
    });
    function initializeMap(lat, long) {

        var mapOptions = {
            zoom: 14,
            center: new google.maps.LatLng(lat, long),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };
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
                        $("#Latitude").val(Latitude);
                        $("#Longitude").val(Longitude);
                        $("#Landlat").val(Latitude);
                        $("#Landlong").val(Longitude);
                        DragLocation(Latitude, Longitude);
                    }
                });
            }
            if (document.getElementById('PropertyDisplay') != null) {
                map2 = new google.maps.Map(document.getElementById('PropertyDisplay'), mapOptions);               
                $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                    .click(function () {
                        var that = $(this);
                        if (!that.data('win')) {
                            that.data('win', new google.maps.InfoWindow({
                                content: 'this is the center'
                            }));
                            that.data('win').bindTo('position', map2, 'center');
                        }
                        that.data('win').open(map2);
                    });
            }

        }, 3000)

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
                $(".PropertyLocalityCity").html(CityName);
                $(".PropertyAddress").html(Formatted_address);
                $("#getAdreesline1").val(Formatted_address);
                $(".PropertyLocalityCity").attr("LocalityID", LocalityID);
                $(".PropertyLocalityCity").attr("CityID", CityID);
                var mapOptions = {
                    zoom: 14,
                    center: new google.maps.LatLng(Latitude, Longitude),
                    mapTypeId: google.maps.MapTypeId.ROADMAP,
                    radius: 1500,

                };
                if (document.getElementById('PropertyDisplay') != null) {
                    map = new google.maps.Map(document.getElementById('PropertyDisplay'), mapOptions);                    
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
            }
        })
    }
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        if (Latitude == "") {
            Latitude = urlParam("Latitude");
            Longitude = urlParam("Longitude");
            $("#Latitude").val(Latitude);
            $("#Longitude").val(Longitude);
        }
        var GoogleApiKey = $("#GoogleApiKey").val();

        script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000&callback=initialize";
        script.type = "text/javascript";
        document.getElementsByTagName("head")[0].appendChild(script);
    }
    //Map end
    $(document).on("click", ".GotoBackUrl", function () {
        var backpageurl = urlParam("backpage");
        if (backpageurl != undefined) {
            window.location.href = backpageurl;
        }
    });
    $(document).on("click", ".SaveLocation", function () {
        var Latitude = $("#Landlat").val();
        var Longitude = $("#Landlong").val();
        initializeMap(Latitude, Longitude);
    });
$(document).on("change", "#LocationTextSlider", function () {
    if ($(this).prop("checked")) {
        $("#Uncheckedslider").addClass("hide");
        $("#Checkedslider").removeClass("hide");
        $(".CurrentLocationDiv").addClass("hide");
    }
    else {
        $("#Uncheckedslider").removeClass("hide");
        $("#Checkedslider").addClass("hide");
        $(".CurrentLocationDiv").removeClass("hide");
    }
});
    $(document).on("change", ".LocationType", function () {
        var value = $(".LocationType:checked").attr("value");
        if (value =="currentlocation") {
            $(".CurrentLocationDiv").addClass("hide");
            var agent = navigator.userAgent.toLowerCase();
            var isAndroid = agent.indexOf("android webview") > -1;
            if (!isAndroid) {
                ode_get_current_location();
            }
            else {
                window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
                ode_get_current_location();
            }
            
        }
        else {
            $(".CurrentLocationDiv").removeClass("hide");
        }
        
    });

    $(document).on("click", "#CreateProperty", function () {
        if ($('#GridPicstab').find("img").length == 0) {
            M.toast({ html: "Select atleast one image." }, 1000);
            return false;
        }
        if ($("#PropertyShortDescription").val().length < 50) {
            M.toast({ html: "Short Description, Enter min 50 Chars." }, 1000);
            return false;
        }
        $(this).addClass("disabled");
        PropertyID = OpenLandProp();
        $("#PropertyID").val(PropertyID);
        if (PropertyID > 0) {
            insertion(PropertyID);
            //SaveRealStateListing(PropertyID);
            //$("#nextBtn").hide();
        }
    });
//function showLandJsTab(n) {
//    // This function will display the specified tab of the form...
//    if (urlParam("Mode") != null) {
//        var PropertyID = "";
//        var x = document.getElementsByClassName("custab");
//        if (n == (x.length - 1)) {
//            PropertyID = OpenLandProp();
//            $("#PropertyID").val(PropertyID);
//            if (PropertyID > 0) {
//                insertion(PropertyID);
//                //SaveRealStateListing(PropertyID);
//                $("#nextBtn").hide();
//            }
//        }
//        if (PropertyID > 0) {
//            if (x.length > 0) {
//                x[n].style.animation = "tass .2s linear";
//                x[n].style.display = "block";
//            }
//        }
//        else {
//            if (n != 0) {
//                if (x.length > 0) {
//                    x[n - 1].style.animation = "tass .2s linear";
//                    x[n - 1].style.display = "block";
//                    $("#nextBtn").show();
//                }
//            }
//            else {
//                if (x.length > 0) {
//                    x[n].style.animation = "tass .2s linear";
//                    x[n].style.display = "block";
//                }
//            }
//        }
//    }
//}
function LocationCity() {
    var Latitude = $("#Landlat").val();
    var Longitude = $("#Landlong").val();
    if (Latitude == "" || Latitude == undefined) {
        Latitude = urlParam("Latitude");
        Longitude = urlParam("Longitude");
        $("#Landlat").val(Latitude);
        $("#Landlong").val(Longitude);
    }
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
            $("#texthiddencityid").val(result[0].cityid);
            $("#texthiddenlocalityid").val(result[0].localityid);
        }
    });
    }
    function LocationDetail(Latitude, Longitude) {
        var PlaceID = "";
        if (Latitude != undefined && Latitude != "") {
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
                    PlaceID = result[0].placeid;
                }
            });
        }
        return PlaceID;
    }

    function CurrentLocationDetails(Latitude, Longitude) {
        if (Latitude != undefined && Latitude!="") {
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

                    $(".PropertyAddress").html(Formatted_address);
                    $("#CityLocality").attr("CityID", CityID);
                    $("#CityLocality").attr("LocalityID", LocalityID);
                    if (LocalityName != "" && LocalityName != undefined) {
                        CityName = LocalityName + " , " + CityName;
                    }
                    $("#CityLocality").val(CityName);
                    $(".PropertyLocalityCity").html(CityName);

                    //GetCHSRWA("", CityID, LocalityID);
                    //var ProjectTypeID = "1";
                    //if (urlParam("wizard") == "Sale Land/Plot Wizard") {
                    //    ProjectTypeID = "1";
                    //}
                    //else if (urlParam("wizard") == "Sale Flat/Apartment Wizard") {
                    //    ProjectTypeID = "2";
                    //}
                    //else if (urlParam("wizard") == "Sale Commercial Wizard") {
                    //    ProjectTypeID = "6";
                    //}
                    //GetProjectpopup("", "0", CityID, LocalityID, ProjectTypeID);
                }
            });
        }
    }
    $scope.SetBusinessCategory = function () {
        var CategoryID = this.x.FeedChannelPageCategoryID;
        var CategoryName = this.x.FeedChannelPageCategory;
        $("#PageBusinessCategories").val(CategoryName);
        $("#PageBusinessCategories").attr("CategoryID", CategoryID);
        $(".BusinessTypeFilterValue").html("");
        $(".BusinessTypeFilterValue").html(CategoryName);
        $(".GetBussinessCategory").addClass("hide");
        $(".ShowHideBussinessCategory").removeClass("hide");
        $("#BussinessCategory").modal("close");

    }
    function ode_get_current_location() {
        $.ajax({
            type: "Post",
            url: "/workplace/ode_get_current_location",
            data: { WebsiteID: "9", ContactID: urlParam("ContactID"), FeedChannelID: "0" },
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
                //LocationMode = Data.LocationMode;
                $("#CityLocality").val(Locality + "," + City);
                $("#CityLocality").attr("CityID", CityID);
                $("#CityLocality").attr("LocalityID", LocalityID);
                $("#Landlat").val(latitude);
                $("#Landlong").val(longitude);
                initializeMap(latitude, longitude);
                //GetCHSRWA("", CityID, LocalityID);
                //var ProjectTypeID = "1";
                //if (urlParam("wizard") == "Sale Land/Plot Wizard") {
                //    ProjectTypeID = "1";
                //}
                //else if (urlParam("wizard") == "Sale Flat/Apartment Wizard") {
                //    ProjectTypeID = "2";
                //}
                //else if (urlParam("wizard") == "Sale Commercial Wizard") {
                //    ProjectTypeID = "6";
                //}
                //GetProjectpopup("", "0", CityID, LocalityID, ProjectTypeID);
            },
            error: function (response) {
            }
        })
    }

function OpenLandProp() {
    var PropertyID = "";
    var CustomerAppId = $("#texthiddencontactid").val();
    if (CustomerAppId == "") {
        CustomerAppId = urlParam("customer_applicant");
    }
    var CityID = $("#texthiddencityid").val();
    if (CityID == "" || CityID == "0") {
        LocationCity();
        CityID = $("#texthiddencityid").val();
    }
    var LocalityID = $("#texthiddenlocalityid").val();
    if (LocalityID == "0") {
        LocationCity();
        LocalityID = $("#texthiddenlocalityid").val();
    }
    var AddressLine1 = $('#getAdreesline1').val();
    var AddressLine2 = $('#getAdreesline2').val();
    var PlaceID = "";
    var streetaddress = AddressLine1 + " " + AddressLine2;
    var Latitude = $("#Landlat").val();
    var Longitude = $("#Landlong").val();
    if (Latitude == "" || Latitude == undefined) {
        Latitude = urlParam("Latitude");
        Longitude = urlParam("Longitude");
        $("#Landlat").val(Latitude);
        $("#Landlong").val(Longitude);
    }
    var Pincode = $("#PropertyPincode").val();
    var FeedChannelID = urlParam("FeedChannelID");
    if (FeedChannelID == undefined) {
        FeedChannelID = "0";
    }
    var LocationMode = "CurrentLocationMode";
    var value = $(".LocationType:checked").attr("value");
    if (value == "currentlocation") {
        window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
        LocationMode = "CurrentLocationMode";
        CityID = "0";
        LocalityID = "0";
        
        Pincode = "";
        streetaddress = "";
        Latitude = "";
        Longitude = "";
    }
    else {
        LocationMode = "FeedLocationMode";
        PlaceID = LocationDetail(Latitude, Longitude);
    }
    if (LocalityID == "0") {
        M.toast({ html: "Location Not Proper, Please Select Again." }, 1000);
        return false;
    }
    var ProjectTypeID = "1";
    if (urlParam("wizard") == "Sale Land/Plot Wizard") {
        ProjectTypeID = "1";
    }
    else if (urlParam("wizard") == "Sale Flat/Apartment Wizard") {
        ProjectTypeID = "2";
    }
    else if (urlParam("wizard") == "Sale Commercial Wizard") {
        ProjectTypeID = "6";
    }
    $.ajax({
        type: "Post",
        url: "/workplace/CreatePropertyDetail",
        data: {
            WebsiteID: "9", Applicant_id: CustomerAppId, CityID: CityID, LocalityID: LocalityID, Latitude: Latitude, Longitude: Longitude, address: streetaddress,
            Pincode: Pincode, PreferredEditWizard: urlParam("wizard"), FeedChannelID: FeedChannelID, LocationMode: LocationMode,
            PlaceID: PlaceID, LoginFeedChannelID: urlParam("GlobalLoginFeedChannelID"), ProjectTypeID: ProjectTypeID
        },
        async: false,
        success: function (response) {
            if (response.j > 0) {
                PropertyID = response.j;
                GlobalListingID = response.ListingID;
                FeedChannelListingID = response.FeedChannelListingID;
            } else {
                alert(response.msg);
            }
        },
        error: function (response) {
        }
    });
    return PropertyID;
}


//function nextPrev(n) {
//    // This function will figure out which tab to display
//    var x = document.getElementsByClassName("custab");
//    // Exit the function if any field in the current tab is invalid:
//    // Hide the current tab:
//    //if (!validateForm()) return false;
//    if (n == 1 && currentTab == 1 && !gridvalidate()) return false;
//    //if (n == 1 && currentTab == 16 && !Docgridvalidate()) return false;
//    if (n == 1 && currentTab == 0) {
//        var GettotalLandamount1 = $("#GettotalLandamount1").val();
//        var Gettotalconstamount = $("#Gettotalconstamount").val();
//        var GetSaleListingFinalAmount = $("#GetSaleListingFinalAmount").val();
//        var PropertyTitle = $("#GetPropertyTitle").val();
//        var getPropertyOverview = $("#getPropertyOverview").val();
//        var getpropertylandarea = $("#getpropertylandarea").val();
//        var getsaleablearea = $("#getsaleablearea").val();
//        if ((getpropertylandarea == "" || getpropertylandarea == "0") && urlParam("wizard") == "Sale Land/Plot Wizard") {
//            alert("Please Enter Property Land Area.");
//            $("#getpropertylandarea").addClass("warning");
//            return false;
//        }
//        else if ((getsaleablearea == "" || getsaleablearea == "0") && urlParam("wizard") == "Sale Flat/Apartment Wizard") {
//            alert("Please Enter Property Construction Area.");
//            $("#getsaleablearea").addClass("warning");
//            return false;
//        }
//        else if ((GettotalLandamount1 == "" || GettotalLandamount1 == "0") && urlParam("wizard") == "Sale Land/Plot Wizard") {
//            alert("Please Enter Expected Land Amount.");
//            $("#GettotalLandamount1").addClass("warning");
//            return false;
//        }
//        else if (Gettotalconstamount == "" || Gettotalconstamount == "0" && urlParam("wizard") == "Sale Flat/Apartment Wizard") {
//            alert("Please Enter Expected Construction Amount.");
//            $("#Gettotalconstamount").addClass("warning");
//            return false;
//        }
//        else if (PropertyTitle == "") {
//            alert("Please Enter Property Title.");
//            $("#GetPropertyTitle").addClass("warning");
//            return false;
//        }
//        else if (getPropertyOverview == "") {
//            alert("Please Enter Property Description.");
//            $("#getPropertyOverview").addClass("warning");
//            return false;
//        }
//        else {
//            $("#GettotalLandamount1").removeClass("warning");
//            $("#Gettotalconstamount").removeClass("warning");
//            $("#GetPropertyTitle").removeClass("warning");
//            $("#getPropertyOverview").removeClass("warning");
//            $("#getpropertylandarea").removeClass("warning");
//            $("#getsaleablearea").removeClass("warning");
//        }
//    }
//    x[currentTab].style.display = "none";
//    // Increase or decrease the current tab by 1:
//    currentTab = currentTab + n;
//    if (n == -1 && currentTab == -1) {
//        if (urlParam("view") == "mobileview") {
//            //window.location.href = "http://m.oxyzenhomes.com/web/Index";
//        }
//    }
//    else {
//        // if you have reached the end of the form...
//        if (currentTab >= x.length) {
//            // ... the form gets submitted:
//            $.each(document.getElementById("nextBtn").classList, function (i) {
//                var value = $(this);
//                if (document.getElementById("nextBtn").classList[i] == "submitnow") {
//                    $("#overlayer_Loder").show();
//                    currentTab = 0;
//                    //// propertyID();
//                    //Insertion();
//                    if (urlParam("view") == "mobileview") {
//                        //window.location.href = "http://m.oxyzenhomes.com/web/PostedProperty";
//                    }
//                }
//            });
//        }
//        else {
//            //showLandJsTab(currentTab);
//            if (currentTab == 0) {
//                $("#Heading").text('Property Account');
//                $("#pagenumber").text("1/2");
//                GetLandPropertyId();
//            }
//            else if (currentTab == 1) {
//                $("#Heading").text('Add Land/Bungalow Property');
//                $("#pagenumber").text("2/2");
//            }
//        }
//        // Otherwise, display the correct tab:
//    }
//}
//function gridvalidate() {
//    var x, y, i, valid = true;
//    x = document.getElementsByClassName("custab");
//    //y = x[currentTab].getElementById("GridPicstab");
//    // A loop that checks every input field in the current tab:
//    var agency = "0";
//    $("input[type=radio][name=agency]").each(function () {
//        if ($(this).prop('checked')) {
//            agency = this.value;
//        }
//    });
//    var table = document.getElementById('GridPicstab');
//    var rowLength = $('#GridPicstab').children().length;
//    if (agency == "2") {
//        if (rowLength < 1) {
//            alert('Upload Atleast One Image');
//            valid = false;
//        }
//        else if (rowLength > 10) {
//            alert('Max ten images are allowed');
//            valid = false;
//        }
//        else {
//            valid = true;
//        }
//    }
//    else {
//        if (rowLength < 1) {
//            alert('Upload Atleast One Image');
//            valid = false;
//        }
//        else if (rowLength > 10) {
//            alert('Max ten images are allowed');
//            valid = false;
//        }
//        else {
//            valid = true;
//        }
//    }
//    return valid;
//}

function IndianFormat(value) {
    value = value.toString();
    var lastThree = value.substring(value.length - 3);
    var otherNumbers = value.substring(0, value.length - 3);
    if (otherNumbers != '')
        lastThree = ',' + lastThree;
    var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
    return res;
}

$(document).on("change", "#getlandmaintenancecharge,#getpurchasevalue,#GettotalLandamount1,#Gettotalconstamount", function () {
    var x = IndianFormat($(this).val());
    $(this).val(x);
});

$(document).on("change", "#GettotalLandamount1", function () {

    var GettotalLandamount = $(this).val();
    GettotalLandamount = GettotalLandamount.replace(/,/g, "");
    var Gettotalconstamount = $("#Gettotalconstamount").val();
    Gettotalconstamount = Gettotalconstamount.replace(/,/g, "");
    if (Gettotalconstamount == "") {
        Gettotalconstamount = "0";
        $("#Gettotalconstamount").val("0");
    }
    var GetSaleListingFinalAmount = parseInt(GettotalLandamount) + parseInt(Gettotalconstamount);

    var x = GetSaleListingFinalAmount;
    x = x.toString();
    var lastThree = x.substring(x.length - 3);
    var otherNumbers = x.substring(0, x.length - 3);
    if (otherNumbers != '')
        lastThree = ',' + lastThree;
    var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;


    $("#GetSaleListingFinalAmount").val(res);
    M.updateTextFields();
});

$(document).on("change", "#Gettotalconstamount", function () {
    var GettotalLandamount = $("#GettotalLandamount1").val();
    GettotalLandamount = GettotalLandamount.replace(/,/g, "");
    var Gettotalconstamount = $(this).val();
    Gettotalconstamount = Gettotalconstamount.replace(/,/g, "");
    if (GettotalLandamount == "") {
        GettotalLandamount = "0";
        $("#GettotalLandamount1").val("0");
    }
    var GetSaleListingFinalAmount = parseInt(GettotalLandamount) + parseInt(Gettotalconstamount);

    var x = GetSaleListingFinalAmount;
    x = x.toString();
    var lastThree = x.substring(x.length - 3);
    var otherNumbers = x.substring(0, x.length - 3);
    if (otherNumbers != '')
        lastThree = ',' + lastThree;
    var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;


    $("#GetSaleListingFinalAmount").val(res);
});
    $(document).on("change", "#getPicTabImagefile", function () {
        submitpicturerecord();
    });
function submitpicturerecord() {
    var ContactID = $("#texthiddencontactid").val();
    if (ContactID == "") {
        ContactID = urlParam("customer_applicant");
    }
    var AgencyID = "";
    var DeveloperID = "";
    var UserTypeID = $("#texthiddenusertypeid").val();
    var UserType = $("#texthiddenusertype").val();

    if (UserType == "Developer") {
        DeveloperID = UserTypeID;
        AgencyID = "";
    }
    else if (UserType == "Agency") {
        DeveloperID = "0";
        AgencyID = UserTypeID;
    }
    if (window.FormData !== undefined) {

        var fileUpload = $("#getPicTabImagefile").get(0);
        var files = fileUpload.files;
        //var Propertyid = fileUpload.attributes[3].nodeValue
        // Create FormData object  
        var fileData = new FormData();

        // Looping over all files and add it to FormData object  
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
        }
        // Adding one more key to FormData object  
        // fileData.append('username', ‘Manas’);  
        //   '&Picid=' + Picid
        var Path = "PropertyPics_Docs/" + ContactID;
        var FeedChannelID = urlParam("FeedChannelID");
        if (FeedChannelID == undefined) {
            FeedChannelID = "0";
        }
        $.ajax({
            cache: false,
            type: "POST",
            url: '/workplace/SendFileToFTP?FolderPath='+Path+'&website_id=3',
            data: fileData,
            processData: false,
            contentType: false,
            complete: function (response) {
                response = JSON.parse(response.responseText);
                $.each(response, function (i) {
                    var url = response[i].FileUrl;
                    var activeDir = url.replace("https://cdn.oxyzenhomes.com/oxyzenhomes", "");
                    $.ajax({
                        type: "Get",
                        url: "/workplace/SaveContactPropertyPics",
                        data: {
                            ContactID: ContactID, qrytype: "Insert", url: activeDir, AgencyID: AgencyID, DeveloperID: DeveloperID, PreferredWizard: urlParam("wizard"),
                            FeedChannelID: FeedChannelID
                        },
                        async: false,
                        success: function (response) {
                            $.ajax({
                                type: "Get",
                                url: "/workplace/GetContactPropertyPic",
                                data: {
                                    ContactID: ContactID, qrytype: "Get", url: "", AgencyID: AgencyID, DeveloperID: DeveloperID, PreferredWizard: "",
                                    FeedChannelID: FeedChannelID
                                },
                                async: false,
                                success: function (response) {
                                    $.each(response, function (data, value) {
                                        if ($('#GridPicstab').find("img[src='" + value.PicUrl + "']").length == 0) {
                                            $('#GridPicstab').append("<div class='mr10px mwfc relative brds5px '>" +
                                                "<div class='box60px mw60px relative padding10px'>" +
                                                " <a zms='' href='#!' PicUrl='" + value.PicUrl + "' class='absolute-im topright0px  border3pxinherit  red white-text waves-effect z1 f17px  material-icons box25px mw25px point-flex circle deletepictab'>delete</a>" +
                                                "      <img src='" + value.PicUrl + "' PicUrl='" + value.PicUrl + "' PicDescription='' KnowledgeBaseFileTypeGroupID='1' KnowledgeBaseFileTypeID='0' KnowledgeBaseArticleClassID='0' ContentID='0' class='wh100 vam  brds5px  materialboxed coverszie ImgLength'>" +
                                                "   </div>" +
                                                "</div >");                                                
                                        }
                                    });
                                }
                            });
                        }
                    });
                })
            }
        });
        $(".savebtn").attr("data-dismiss", "modal");
    } else {
        alert("FormData is not supported.");
    }
}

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
function SaveRealStateListing(PropertyID) {
    var Contact_ID = $("#texthiddencontactid").val();
    if (Contact_ID == "") {
        Contact_ID = urlParam("customer_applicant");
    }
    var LocalityID = $("#texthiddenlocalityid").val();
    var AddressLine1 = $('#getAdreesline1').val();
    var AddressLine2 = $('#getAdreesline2').val();
    var streetaddress = AddressLine1 + " " + AddressLine2;
    var Latitude = $("#Landlat").val();
    var Longitude = $("#Landlong").val();
    var FeedChannelID = urlParam("FeedChannelID");
    if (FeedChannelID == undefined) {
        FeedChannelID = "0";
    }
    var PropertyTitle = $('#GetPropertyTitle').val();
    var PropertyLongDescription = $('#getPropertyOverview').val();
    var PropertyShortDescription = $('#PropertyShortDescription').val();
    var place_id = getplaceId(Latitude, Longitude, '', '', '', '', '');
    var FinalAmount = $('#GetSaleListingFinalAmount').val();
    FinalAmount = FinalAmount.replace(" ", "");
    FinalAmount = FinalAmount.replace(/,/g, "");
    var ScheduleDate = GetTodayDate();
    $.ajax({
        type: "POST",
        url: "https://www.oxyzenhomes.com/Portfolio/GetPortFolioSaleListingForm",
        data: {
            Property_id: PropertyID
        },
        async: false,
        success: function (response) {
            var SaleListingID = response._List_Salelisting[0].SaleListingID;
            $.ajax({
                type: "POST",
                url: "/workplace/SaveRealStateListing",
                data: {
                    CustomerAppId: Contact_ID, FeedChannelID: FeedChannelID, ListingTitle: PropertyTitle, ListingHeadline: "", ListingDescription: PropertyLongDescription,
                    ListingValueFrom: "0", ListingValueTo: FinalAmount, insertmode: "0", ScheduleDate: ScheduleDate, ListingTopicsIDList: "",
                    Longitude: Longitude, Latitude: Latitude, LocalityID: LocalityID, Place: streetaddress, place_id: place_id, PlaceName: "", IsPosted: "0",
                    CustomInt1: PropertyID, CustomNvarchar1: SaleListingID, CustomNvarchar2: ""
                },
                async: false,
                success: function (response) {
                },
                error: function (response) {
                    alert(response);
                }
            });
        },
        error: function (response) {
            alert(response);
        }
    });
   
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
    var HousingUnitConfigID = "";
function insertion(GetPropertyId) {
    var ListingStatusID = $("#ListingStatusID").val();

    var Contact_ID = $("#texthiddencontactid").val();
    if (Contact_ID == "") {
        Contact_ID = urlParam("customer_applicant");
    }
    var AgencyID = "";
    var DeveloperID = "0";
    var ListingByID = "3";//Updation
    var LandTypeID = "";
    var LandConstructionTypeID = "";
    if (urlParam("wizard") == "Sale Land/Plot Wizard") {
        //setprojectsubtype1 = $(".landproperty").val();
        LandTypeID = "1";// "Residential NA";
        LandConstructionTypeID = "2";//"Bungalow";

    }
    else if (urlParam("wizard") == "Sale Flat/Apartment Wizard") {
        //setprojectsubtype1 = $(".flatproperty").val();
        LandTypeID = "1";// "Residential NA";
        LandConstructionTypeID = "2";//"Bungalow";
    }
    else if (urlParam("wizard") == "Sale Commercial Wizard") {
        //setprojectsubtype1 = $(".commercialproperty").val();
        LandTypeID = "3";// "Commercial";
        LandConstructionTypeID = "7";//"Commercial Structure";
    }
    var ProjectSubTypeID = $(".SelectPropertyType:checked").attr("Project_subtypeid");
    var LandAmount = $('#GettotalLandamount1').val();

    LandAmount = LandAmount.replace(/,/g, "");
    LandAmount = LandAmount.replace(/\D/g, "");
    var Constamount = $('#Gettotalconstamount').val();

    Constamount = Constamount.replace(/,/g, "");
    Constamount = Constamount.replace(/\D/g, "");
    var FinalAmount = $('#GetSaleListingFinalAmount').val();
    FinalAmount = FinalAmount.replace(" ", "");
    FinalAmount = FinalAmount.replace(/,/g, "");
    FinalAmount = FinalAmount.replace(/\D/g, "");
    var CityID = $("#texthiddencityid").val();
    var LocalityID = $("#texthiddenlocalityid").val();
    var FeedChannelID = urlParam("FeedChannelID");
    if (FeedChannelID == undefined) {
        FeedChannelID = "0";
    }
    UploadGridPic(GetPropertyId);
    var ListingID = GlobalListingID;
    var ListingStartDateTime = GetTodayDateTime();
    $.ajax({
        type: "POST",
        url: "/workplace/InsertUpdateSaleListingForm",
        data: {
            ContactID: Contact_ID, TaxGroupID: "0", ListingTypeID: "1", SaleType: "Resale", ListingByID: ListingByID, Developer_ID: DeveloperID, Agency_ID: AgencyID,
            BookingAmount: "50000.00", CommissionText: "", ShareEmail: "0", ShareMobile: "0", ExpectedLandAmount: LandAmount, ExpectedConstructionAmount: Constamount,
            ExpectedTotalAmount: FinalAmount, OfferMessage: "", Taxes: "0", Negotiable: "0", ListingStatusID: ListingStatusID, ListingStartDateTime: ListingStartDateTime,
            StatusType: "SaleListing", PropertyID: GetPropertyId, CityID: CityID, LoginFeedChannelID: urlParam("GlobalLoginFeedChannelID"), ListingID: ListingID, FeedChannelListingID: FeedChannelListingID,
            InsertUpdateSaleListingForm: "0", FeedChannelID: FeedChannelID, ActionType: "Update", ListingContractTypeID:"33"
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
    var LandArea = $('#getpropertylandarea').val();
    LandArea = LandArea.replace(/\D/g, "");
    var LandAreaUnit = $(".SelectPropertyPlotArea:checked").attr("rowid");    
    var ConfigurationID = $(".SelectConfig:checked").attr("Housing_ConfigID");
    if (ConfigurationID == undefined) {
        ConfigurationID = HousingUnitConfigID;
        if (ConfigurationID == "") {
            ConfigurationID = "0";
        }
    }
    var ProjectConfigID = $(".SelectProjectConfig:checked").attr("Project_Config_Id");
    if (ProjectConfigID == undefined) {
        ProjectConfigID = "";
    }
    if (urlParam("wizard") != "Sale Land/Plot Wizard") {
        $.ajax({
            type: "Get",
            url: "/workplace/update_property_project_details",
            data: {
                PropertyID: GetPropertyId, ProjectSubTypeID: ProjectSubTypeID, ProjectConfigID: ProjectConfigID, OwnerShipTypeID: "",
                ConfigurationID: ConfigurationID
            },
            async: false,
            success: function (response) {},
            error: function (response) {
            }
        });
    }
    if (urlParam("wizard") == "Sale Land/Plot Wizard") {
        $.ajax({
            type: "Get",
            url: "/workplace/Insert_UpdateLandPlot_Details",
            data: {
                Property_id: GetPropertyId, PlotNumber: "", LandArea: LandArea, FSIArea: "", PlotLocationId: "", PlotShapeId: "",
                FrontLength: "", Width: "", FSItype: "", SurveyNumber: "", querytype: "insert",
                ViewTypeID: "", ViewText: "", PlotEntryDirection: "", ProjectEntryDiretion: "", LengthUnit: "", AreaUnit: LandAreaUnit, FSIValue: "1",
                LandPlotID:"0"
            },
            async: false,
            success: function (response) {},
            error: function (response) {
            }
        });
        $.ajax({
            type: "Get",
            url: "/workplace/PropertyLandModification",
            data: {
                PropertyID: GetPropertyId, ProjectSubTypeID: ProjectSubTypeID, LandTypeID: LandTypeID, LandOwnerShipTypeID: "",
                ConfigurationID: ConfigurationID, LandConstructionTypeID: LandConstructionTypeID, ProjectConfigID: ProjectConfigID
            },
            async: false,
            success: function (response) {},
            error: function (response) {
            }
        });
    }
    var ConstructionAreaUnit = $(".SelectPropertyConstArea:checked").attr("rowid");    
    var SaleableArea = $('#getsaleablearea').val();
    SaleableArea = SaleableArea.replace(/\D/g, "");
    $.ajax({
        type: "Get",
        url: "/workplace/PropertyConstructionModification",
        data: {
            PropertyID: GetPropertyId, ConstructionCommencementDate: '', ConstructionCompletionDate: "",
            OccupationCertificateDate: "", RERACarpetArea: "", ExtensionArea: "", TotalArea: "",
            SaleableArea: SaleableArea, ConstructionLengthUnit: "4", ConstructionAreaUnit: ConstructionAreaUnit
        },
        async: false,
        success: function (response) {},
        error: function (response) {
        }
    });
    var AddressLine1 = $('#getAdreesline1').val();
    var AddressLine2 = $('#getAdreesline2').val();
    var Latitude = $("#Landlat").val();
    var Longitude = $("#Landlong").val();
    var PropertyPincode = $("#PropertyPincode").val();
    $.ajax({
        type: "Get",
        url: "/workplace/PropertyAddressModification",
        data: {
            PropertyID: GetPropertyId, PlotApartmentUnitNumbers: "0", AddressLine1: AddressLine1,
            AddressLine2: AddressLine2, Taluka: "", Village: "", Landmark1: "", Landmark2: "", Longitude: Longitude, Latitude: Latitude,
            Pincode: PropertyPincode, SurveyNumber: "", PlotNumber: ""
        },
        async: false,
        success: function (response) {
        },
        error: function (response) {
        }
    });
    var PropertyTitle = $('#GetPropertyTitle').val();
    var PropertyLongDescription = $('#getPropertyOverview').val();
    var PropertyShortDescription = $('#PropertyShortDescription').val();
    $.ajax({
        type: "Get",
        url: "/workplace/PropertyOverviewModification",
        data: {
            PropertyID: GetPropertyId, PropertyShortDescription: PropertyShortDescription, PropertyLongDescription: PropertyLongDescription,
            TitleVerified: "0",ValuationReport: "0", ExistingHomeLoan: "0", HomeLoantoBuyer: "0"
        },
        async: false,
        success: function (response) {

        },
        error: function (response) {
        }
    });
    var ProjectName = $("#getPropertyProjectname").val();
    var ProjectID = $("#getPropertyProjectname").attr("txtvalue");
    var RWACHS = $("#getCHSRWA").val();
    var RWACHSID = $("#getCHSRWA").attr("txtvalue");
    $.ajax({
        type: "Post",
        url: "/workplace/InsertNonTabPropertyDetail",
        data: {
            PropertyID: GetPropertyId, PropertyTitle: PropertyTitle, CityID: CityID, LocalityID: LocalityID, ProjectName: ProjectName, RWACHS: RWACHS,
            ProjectID: ProjectID, RWACHSID: RWACHSID, GatedCommunityTypeID: "1", SectorName: ""
        },
        async: false,
        success: function (response) {
        },
        error: function (response) {
        }
    });

    //UploadGridPic(GetPropertyId);
    M.toast({ html: "created Successfully." }, 1000);
    $("#EditInfo").modal();
    $("#EditInfo").modal("open");
    OH_update_SalesListing_search_tag_values(GlobalListingID);

    }
    $scope.SetProjectValues = function () {
        var Data = this.x;
        var Land_Area = Data.land_area;
        var Salable_Area = Data.salable_area;
        var Unit_name = Data.unit_name;
        var areatypeid = Data.areatypeid;
        var Land_Value = Data.land_value;
        var Construction_Value = Data.construction_value;
        var Total_Value = Data.total_value;
        $("#getpropertylandarea").val(Land_Area + " " + Unit_name);
        $("#getsaleablearea").val(Salable_Area + " " + Unit_name);
        $("#GettotalLandamount1").val(Land_Value);
        $("#Gettotalconstamount").val(Construction_Value);
        $("#GetSaleListingFinalAmount").val(Total_Value);
        $(".SelectPropertyPlotArea").find("[rowid='" + areatypeid + "']").attr("checked", "checked");
        $(".SelectPropertyConstArea").find("[rowid='" + areatypeid + "']").attr("checked", "checked");
        $("#getpropertylandarea").addClass("disabled");
        $("#getsaleablearea").addClass("disabled");
        $(".ProjectDisEna").addClass("disabled");
        M.updateTextFields();
        $(".SelectConfig[Housing_ConfigID='" + Data.housingunitconfigid + "']").prop("checked", true);
    }
    $(document).on("keyup", ".SearchLocation_search", function () {
        var SearchString = $(this).val();
        if (SearchString.length >= 3) {
            $http.get("/workplace/ode_get_location_search?SearchString=" + SearchString).then(function mySuccess(response) {
                $scope.location_search = response.data;
            });
        }
    });
    $(document).on("click", ".SetLocationSearch", function () {
        var PlaceName = $(this).attr("PlaceName");
        var CityID = $(this).attr("CityID");
        var LocalityID = $(this).attr("LocalityID");
        $(".SearchLocation_search").val(PlaceName);
        $("#CityLocality").val(PlaceName);
        $("#CityLocality").attr("CityID", CityID);
        $("#CityLocality").attr("LocalityID", LocalityID);
        $("#texthiddenlocalityid").val(LocalityID);
        $("#texthiddencityid").val(CityID);
        //GetCHSRWA("", CityID, LocalityID);
        //var ProjectTypeID = "1";
        //if (urlParam("wizard") == "Sale Land/Plot Wizard") {
        //    ProjectTypeID = "1";
        //}
        //else if (urlParam("wizard") == "Sale Flat/Apartment Wizard") {
        //    ProjectTypeID = "2";
        //}
        //else if (urlParam("wizard") == "Sale Commercial Wizard") {
        //    ProjectTypeID = "6";
        //}
        //GetProjectpopup("", "0", CityID, LocalityID, ProjectTypeID);
    });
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
    $(document).on("click", ".OpenIframe", function () {
        //CreateChs();
    });
    function CreateChs() {
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/CreateGrapevinePageIndep?backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".iframeClose");

            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
function UploadGridPic(GetPropertyId) {
    var rowLength = $('#GridPicstab').find(".ImgLength");
    $(rowLength).each(function () {
        var row = $(this).attr("PicUrl");
        var PropertyDocumentDescription = $(this).attr("PicDescription");
        var ImageTypeID = row.substr((row.lastIndexOf('.') + 1));
        var PicFileName = row.substr((row.lastIndexOf('/') + 1));
        var DocumentFileTypeGroupID = $(this).attr("KnowledgeBaseFileTypeGroupID");
        var DocumentTypeID = $(this).attr("KnowledgeBaseFileTypeID");
        var DocumentClassID = $(this).attr("KnowledgeBaseArticleClassID");
        var PropertyDocumentTypeID = $(this).attr("ContentID");
        row = row.replace("https://cdn.oxyzenhomes.com/oxyzenhomes", "");
        var ContactID = $("#texthiddencontactid").val();
        if (ContactID == "") {
            ContactID = urlParam("customer_applicant");
        }
        var FeedChannelID = urlParam("FeedChannelID");
        if (!FeedChannelID) {
            FeedChannelID = "0";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/InsertProjectPropertyDocument",
            async: false,
            data: {
                PropertyID: GetPropertyId, PlotApartmentUnitNumber: "0", DocumentID: "0", DocumentFile: row, DocUrl: "", DocumentFileTypeGroupID: DocumentFileTypeGroupID,
                DocumentTypeID: DocumentTypeID, DocumentClassID: DocumentClassID, PropertyDocumentTypeID: PropertyDocumentTypeID, PropertyDocumentDescription: PropertyDocumentDescription,
                DocumentAgencyName: "", OriginalAvailableForInspection: "0", FeedChannelID: FeedChannelID
            },
            success: function (response) {
            }
        });
        try {
            $.ajax({
                type: "GET",
                url: "/workplace/SaveContactPropertyPics",
                async: false,
                data: { ContactID: ContactID, qrytype: "Delete", url: row, AgencyID: "", DeveloperID: "0", PreferredWizard: "", FeedChannelID: "0" },
                success: function (response) {
                }
            });
        }
        catch {}
    })
}
$(document).on("click", ".submit_property", function () {
    var perform = $(this).attr("perform");
    var PropertyID = $("#PropertyID").val();
    var Contact_ID = $("#texthiddencontactid").val();
    if (Contact_ID == "" || Contact_ID == undefined || Contact_ID == null) {
        Contact_ID = urlParam("customer_applicant");
    }
    var FeedChannelID = urlParam("FeedChannelID");
    if (FeedChannelID == undefined) {
        FeedChannelID = "0";
    }
    if (perform == "GotoEditMode") {
        var GlobalLoginFeedChannelID = urlParam("GlobalLoginFeedChannelID");
        if (urlParam("wizard") == "Sale Land/Plot Wizard") {
            window.location.href = '../workplace/EditListing?Property_id=' + PropertyID + '&SaleListingID=' + GlobalListingID + '&FeedChannelID=' + FeedChannelID + '&EditMode=Land&PrevPage=' + window.location.href;
            //window.open('https://www.oxyzenhomes.com/Portfolio/AppLandProperty?appid=2&id=' + PropertyID + '&SaleListingID=' + GlobalListingID +'&Mode=Edit&view=mobileview&Contact_ID=' + Contact_ID + '&LoginFeedChannelID=' + GlobalLoginFeedChannelID + '&FeedChannelID='+FeedChannelID+'&From=Grapevine');
        }
        else if (urlParam("wizard") == "Sale Flat/Apartment Wizard") {
            window.location.href = '../workplace/EditListing?Property_id=' + PropertyID + '&SaleListingID=' + GlobalListingID + '&FeedChannelID=' + FeedChannelID + '&EditMode=Flat&PrevPage=' + window.location.href;
            //window.open('https://www.oxyzenhomes.com/Portfolio/AppFlatProperty?appid=2&id=' + PropertyID + '&SaleListingID=' + GlobalListingID +'&Mode=Edit&view=mobileview&Contact_ID=' + Contact_ID + '&LoginFeedChannelID=' + GlobalLoginFeedChannelID + '&FeedChannelID=' + FeedChannelID +'&From=Grapevine');
        }
        else if (urlParam("wizard") == "Sale Commercial Wizard") {
            window.location.href = '../workplace/EditListing?Property_id=' + PropertyID + '&SaleListingID=' + GlobalListingID + '&FeedChannelID=' + FeedChannelID + '&EditMode=Commercial&PrevPage=' + window.location.href;
            //window.open('https://www.oxyzenhomes.com/Portfolio/AppCommercialProperty?appid=2&id=' + PropertyID + '&SaleListingID=' + GlobalListingID +'&Mode=Edit&view=mobileview&Contact_ID=' + Contact_ID + '&LoginFeedChannelID=' + GlobalLoginFeedChannelID + '&FeedChannelID=' + FeedChannelID +'&From=Grapevine');
        }
    }
    else {
        window.location.href = "https://www.grapevine.work/workplace/RealState";
    }
});
    $(document).on("click", ".deletepictab", function () {
        $(this).parent().parent().remove();
    var url = $(this).attr("PicUrl");
    url = url.replace("https://cdn.oxyzenhomes.com/oxyzenhomes", "");
    var ContactID = $("#texthiddencontactid").val();
    if (ContactID == "") {
        ContactID = urlParam("customer_applicant");
    }
    var AgencyID = "";
    var DeveloperID = "";
    var UserTypeID = $("#texthiddenusertypeid").val();
    var UserType = $("#texthiddenusertype").val();

    if (UserType == "Developer") {
        DeveloperID = UserTypeID;
        AgencyID = "";
        UserType = "1";
    }
    else if (UserType == "Agency") {
        DeveloperID = "0";
        AgencyID = UserTypeID;
        UserType = "2";
    }
    else {
        DeveloperID = "0";
        UserType = "3";
        AgencyID = "";
    }
    var FeedChannelID = urlParam("FeedChannelID");
    if (FeedChannelID == undefined) {
        FeedChannelID = "0";
    }
    $.ajax({
        type: "GET",
        url: "/workplace/SaveContactPropertyPics",
        async: false,
        data: { ContactID: ContactID, qrytype: "Delete", url: url, AgencyID: AgencyID, DeveloperID: DeveloperID, PreferredWizard: urlParam("wizard"), FeedChannelID: FeedChannelID },
        success: function (response) {
        }
    });
});
    function loadImagesContact(ContactID, AgencyID, DeveloperID, FeedChannelID) {
        $.ajax({
            type: "Get",
            url: "/workplace/GetContactPropertyPic",
            data: { ContactID: ContactID, AgencyID: AgencyID, DeveloperID: DeveloperID, PreferredWizard: urlParam("wizard"), FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                $("#GridPicstab").html("");
                $.each(response, function (data, value) {
                    if ($('#GridPicstab').find("img[src='" + value.PicUrl + "']").length == 0) {
                        $('#GridPicstab').append("<div class='mr10px mwfc relative brds5px '>" +
                            "<div class='box60px mw60px relative padding10px'>" +
                            " <a zms='' href='#!' PicUrl='" + value.PicUrl + "' class='absolute-im topright0px  border3pxinherit  red white-text waves-effect z1 f17px  material-icons box25px mw25px point-flex circle deletepictab'>delete</a>" +
                            "      <img src='" + value.PicUrl + "' PicUrl='" + value.PicUrl + "' PicDescription='' KnowledgeBaseFileTypeGroupID='1' KnowledgeBaseFileTypeID='0' KnowledgeBaseArticleClassID='0' ContentID='0' class='wh100 vam  brds5px  materialboxed coverszie ImgLength'>" +
                            "   </div>" +
                            "</div >");
                    }
                });
            }
        });
    }
    function OH_get_Project_Photos(ProjectID) {
        $.ajax({
            type: "Get",
            url: "/workplace/OH_get_Project_Photos",
            data: { ProjectID: ProjectID},
            async: false,
            success: function (response) {
                //$("#GridPicstab").html("");
                $.each(response, function (data, value) {
                        $('#GridPicstab').append("<div class='mr10px mwfc relative brds5px '>" +
                            "<div class='box60px mw60px relative padding10px'>" +
                            " <a zms='' href='#!' PicUrl='" + value.PicFileName + "' class='absolute-im topright0px  border3pxinherit  red white-text waves-effect z1 f17px  material-icons box25px mw25px point-flex circle deletepictab'>delete</a>" +
                            "      <img src='" + value.FullPath + "' PicUrl='" + value.PicFileName + "' PicDescription='" + value.PicDescription + "' KnowledgeBaseFileTypeGroupID='" + value.KnowledgeBaseFileTypeGroupID + "' KnowledgeBaseFileTypeID='" + value.KnowledgeBaseFileTypeID + "' KnowledgeBaseArticleClassID='" + value.KnowledgeBaseArticleClassID + "' ContentID='" + value.ContentID+"' class='wh100 vam  brds5px  materialboxed coverszie ImgLength'>" +
                            "   </div>" +
                            "</div >");
                });
            }
        });
    }
$(document).on("change", "#getpropertylandarea", function () {
    var areaunit = $(".SelectPropertyPlotArea:checked").attr("shortform");    
    var getpropertylandarea = $("#getpropertylandarea").val();
    getpropertylandarea = getpropertylandarea.replace(/\D/g, "");
    $("#getpropertylandarea").val(getpropertylandarea + " " + areaunit);
});


$(document).on("change", "#getsaleablearea", function () {
    var areaunit = $(".SelectPropertyConstArea:checked").attr("shortform");
    var getpropertylandarea = $("#getsaleablearea").val();
    getpropertylandarea = getpropertylandarea.replace(/\D/g, "");
    $("#getsaleablearea").val(getpropertylandarea + " " + areaunit);
});
$(document).on("change", "#getConstructionareaunit", function () {
    var areaunit = $(".SelectPropertyConstArea:checked").attr("shortform");
    var getpropertylandarea = $("#getsaleablearea").val();
    getpropertylandarea = getpropertylandarea.replace(/\D/g, "");
    $("#getsaleablearea").val(getpropertylandarea + " " + areaunit);
});
$(document).on("change", "#getlandareaunit", function () {
    var areaunit = $(".SelectPropertyPlotArea:checked").attr("shortform");
    var getpropertylandarea = $("#getpropertylandarea").val();
    getpropertylandarea = getpropertylandarea.replace(/\D/g, "");
    $("#getpropertylandarea").val(getpropertylandarea + " " + areaunit);
});
});