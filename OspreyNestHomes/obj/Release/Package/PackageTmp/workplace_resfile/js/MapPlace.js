
    $(document).on("keyup", "#LocationAutoComplete", function () {
        if ($(this).val().length > 3) {
            GetPlaces($(this).val());
            $("#NearByPlacesAddressMapPartial").removeClass("hide");
        }

    });
    $(document).on("keyup", "#LocationAutoCompleteGroup", function () {
        if ($(this).val().length > 3) {
            GetPlaces($(this).val());
            
        }

    });
    $(document).on("keyup", "#LocationAutoCompleteMapPartial", function () {
        if ($(this).val().length > 3) {
            var value = $(this).val();
    var City = $(".OpenMap").attr("City");
    var Locality = $(".OpenMap").attr("Locality");
    if (City !== "" && City != undefined) {
        value = value + "+" + City;
            }
    else if (Locality !== "" && Locality != undefined) {
        value = value + "+" + Locality;
            }
    $(".MapListShowHide").removeClass("hide");
    GetPlaces(value);
    $("#StaticMapPartial").addClass("hide");
    $("#mapPagePartialMap").removeClass("hide");
        }

    });
    $(document).on("keyup", "#LocationAutoCompleteGooglePage", function () {
        if ($(this).val().length > 3) {
        //var City = $("#GooglePageLocation").val();
        //var category = $("#PageBusinessCategories").val();
        //var value = City + "," + category + "," + $(this).val();
        $(".GoogleAutocompletelist").removeClass("d-none");
    var value = $(this).val();
    GetPlaces(value, "GooglePage");
    $("#StaticMap").addClass("hide");
    $("#mapPage").removeClass("hide");
        }

    });

        $(document).on("click", ".setNearByPlace", function () {
            //try {
            //    initialize();
            //}
            //catch(err){
            //    loadGoogleMaps();
            //}
            $("#GetMapLocationFrom").val("searchlocation");
            var LocationID = $(this).attr("LocationID");
            if (LocationID == undefined || LocationID == null || LocationID == "") {
                LocationID = "0";
            }
            var sessiontoken = $(this).attr("sessiontoken");
            var place_id = $(this).attr("place_id");

            //Address = PlaceName + "," + Address;
            var Address = $(this).attr("Address");
            var Longitude = $(this).attr("Longitude");
            var Latitude = $(this).attr("Latitude");
            var PlaceName = $(this).attr("PlaceName");
            var City = $(this).attr("cityname");
            var pincode = $(this).attr("pincode");
            $("#lattitude").val(Latitude);
            $("#lattitude").val(Longitude);
            $("#LocationAutoComplete").attr("Latitude", Latitude);
            $("#LocationAutoComplete").attr("Longitude", Longitude);
            $("#LocationAutoComplete").attr("Address", Address);
            $(".EventAddress").html(Address);
            $("#selectedLocation").html(PlaceName);
            $(".event_settingaddress").html(Address);
            $(".event_settingaddress").html(Address);
            $(".RealStateAddress").html(Address);
            $(".TravelAddress").html(Address);

            

            $(".DefaultAddress").html(Address);
            $(".DefaultAddress").attr("Latitude", Latitude);
            $(".DefaultAddress").attr("Longitude", Longitude);
            $(".DefaultAddress").attr("PlaceID", place_id);
            $(".DefaultAddressMap").attr("Latitude", Latitude);
            $(".DefaultAddressMap").attr("Longitude", Longitude);
            $("#LocationAutoComplete").attr("LocationID", LocationID);
            $("#LocationAutoComplete").val(PlaceName);
            $("#jobPagelocation").html(PlaceName);
            $("#jobPagelocation").removeClass("hide");
            $("#LocationAutoCompleteMapPartial").val(PlaceName);
            $("#VehiclePlaceName").html(PlaceName);

            $("#CreateOfferMapPage").attr("Latitude", Latitude);
            $("#CreateOfferMapPage").attr("Longitude", Longitude);
            $("#CreateOfferMap").html(PlaceName);
            $("#JobPreferences").html(PlaceName);
            $("#OfferPreferences").html(PlaceName);
            $("#VehiclePreferences").html(PlaceName);
            $("#FilterLatLng").html(PlaceName);
            $("#ResumeFilterLatLng").html(PlaceName);

            $("#AddForm_Site_Address").val(Address);
            $("#AddForm_Site_Address").attr("Lattitude", Latitude);
            $("#AddForm_Site_Address").attr("Longitude", Longitude);
            $("#AddForm_Site_Address").attr("PlaceID", place_id);
            var TypeFromAttr = $(this).attr("TypeFromAttr");
            if (TypeFromAttr == undefined) {
                TypeFromAttr = "";
            }
            if (TypeFromAttr == "GooglePage") {
                $("#CreatePageGoogle").attr("Place_ID", place_id);
                $(".GooglePageBusinessName").html("");
                $(".GooglePageBusinessName").html(PlaceName);
                $(".GoogleAutocompletelist").addClass("d-none");
                if (place_id != "" && place_id != undefined) {
                    $("#CreatePageGoogle").removeClass("disabled");
                }
                $("#LocationAutoCompleteGooglePage").attr("Latitude", Latitude);
                $("#LocationAutoCompleteGooglePage").attr("Longitude", Longitude);
                $("#LocationAutoCompleteGooglePage").attr("Address", Address);
                $("#LocationAutoCompleteGooglePage").attr("LocationID", LocationID);
                $("#LocationAutoCompleteGooglePage").val(PlaceName);
            }
            if (TypeFromAttr == "MapPartial") {
                $("#LocationAutoCompleteMapPartial").attr("Place_ID", place_id);
                $("#LocationAutoCompleteMapPartial").html("");
                $("#LocationAutoCompleteMapPartial").html(PlaceName);
                $(".MapListShowHide").addClass("hide");

            }
            if (TypeFromAttr == "MapAddressPartial") {
                $(".MapListShowHide").addClass("hide");

            }
            $("#EventLocation").val(PlaceName);
            $("#GroupLocation").val(PlaceName);
            $("#GroupLocation").attr("Address", Address);
            $.ajax({
                type: "GET",
                url: "https://www.grapevine.work/workplace/ode_Insert_Contact_CurrentLocation",
                data: {
                    PlaceID: place_id, Formatted_address: "",
                    Placename: "", CityID: "", LocalityID: "",
                    ContactID: "", Latitude: "", Longitude: "",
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
                    var pincode = result[0].pincode;
                    $(".CityName").html("");
                    $(".CityName").html(CityName);
                    $(".PageZipCode").val(pincode);
                    $(".PageCity").val(CityName);
                    $(".PageCity").attr("CityID", CityID);

                    $("#PageCity").val(CityName);
                    $("#PageCity").attr("CityID", CityID);
                    $(".LocalityName").html("");
                    $(".LocalityName").html(LocalityName);
                    $(".PageLocality").val(LocalityName);
                    $(".PageLocality").attr("LocalityID", LocalityID);
                    $(".PageAddress1").val(Placename);
                    $("#PageAddress1").val(Placename);

                    $(".PageAddress2").val(Address);
                    $("#PageAddress2").val(Address);

                    $(".PageAddress1").html(Placename);
                    $(".PageAddress2").html(Address);
                    $(".LocationShowAdd1").html("");
                    $(".LocationShowAdd1").html(Formatted_address);
                    $(".LocationShowAdd2").html("");
                    $(".PageZipCodeHtml").html(pincode);
                    //$(".PageAddressType").html("");
                    //$(".PageAddressType").html(ContactAddressType);
                }
            })
            $(".PageLocationAddress").attr("PlaceName", PlaceName);

            $(".PageLocationAddress").attr("Address", Address);
            $(".PageLocationAddress").attr("Longitude", Longitude);
            $(".PageLocationAddress").attr("Latitude", Latitude);
            $("#GroupLocation").attr("Longitude", Longitude);
            $("#GroupLocation").attr("Latitude", Latitude);
            $("#LocationAutoCompleteGroup").attr("Latitude", Latitude);
            $("#LocationAutoCompleteGroup").attr("Longitude", Longitude);
            $("#EventLocation").val(Address);




            $("#LocationAutoCompleteGroup").attr("PlaceName", PlaceName);
            $("#LocationAutoCompleteGroup").attr("Place_ID", place_id);
            $("#LocationAutoCompleteGroup").attr("CheckInFlag", "0");
            $("#LocationAutoCompleteGroup").val(Address);

            $("#GroupMemberAppLocation").attr("Place_ID", place_id);
            $(".AutoJoinLocationcheckbox:checkbox").prop("checked", true);
            $(".MapText").html(Address);

            Address = Address.split(",");
            Address = Address[Address.length - 1];
            $("#CityName").html(Address);
            $("#jobloc").html(Address);
            $("#jobloc").removeClass("hide");
            $(".enable-valid-me").addClass("enable-valid-enable");

            if (window.location.href.indexOf("Post_Feed") != -1) {
                $("#LocationAutoComplete").attr("CheckInFlag", "1");
                $("#LocationAutoComplete").attr("Place_ID", place_id);
                $("#tagpeopleforpost").modal("open");
            }
            Get_PlaceDetails(place_id, sessiontoken, TypeFromAttr);
            var Param = $(this).attr("Param");
            if (Param == "General") {

            }
            else if (Param == "Auto") {
                var Address = $(this).attr("Address");
                var Longitude = $(this).attr("Longitude");
                var Latitude = $(this).attr("Latitude");
                var PlaceName = $(this).attr("PlaceName");
                var City = $(this).attr("cityname");
                var Place_ID = $(this).attr("place_id");
                var CommunityGroupID = $("#CommunityGroupID").attr("CommunityGroupID");
                var CommunityGroupName = $("#CommunityGroupName").attr("CommunityGroupName");
                var CommunityGroupDescription = $("#CommunityGroupDescription").attr("CommunityGroupDescription");
                var CommunityGroupTypeID = $("#CommunityGroupTypeID").attr("CommunityGroupTypeID");
                var LocalityID = GetLocalityID(Address);

                $.ajax({
                    type: "GET",
                    url: "https://www.grapevine.work/workplace/LocationFeedId",
                    data: {
                        CommunityGroupID: CommunityGroupID, CommunityGroupName: CommunityGroupName, communityGroupDescription: CommunityGroupDescription, CommunityGroupTypeID: CommunityGroupTypeID,
                        Longitude: Longitude, latitude: Latitude, LocalityID: LocalityID, PlaceID: Place_ID, PlaceName: PlaceName, PlaceAddress: Address
                    },
                    async: false,
                    success: function (response) {
                        var LocationFeedId = response.LocationFeedId;
                        $(".AutoJoinLocationcheckbox").attr("LocationFeedId", LocationFeedId);
                        UpdateGroupSetting();
                    }
                })
            }
            //GetLocation();
        });
    function GetNearByPlaces(Latitude, Longitude, DistancInKM, SearchString, PageID, PageSize) {
        $.ajax({
            type: "GET",
            url: "https://www.grapevine.work/workplace/crm_feed_Get_Nearby_Locations",
            data: { Latitude: Latitude, Longitude: Longitude, DistancInKM: DistancInKM, SearchString: SearchString, PageID: PageID, PageSize: PageSize },
            success: function (response) {
                response = $.parseJSON(response.ActionResult.result);
                if (PageSize == "20") {
                    $(".NearByPlaces").html("");
                }

                $.each(response, function (i) {
                    $(".NearByPlaces").append("<a class='d-flex modal-close paddding5px12px alignv activelink setNearByPlace backtopost' " +
                        "sessiontoken='' LocationID='" + response[i].LocationID + "' place_id='" + response[i].place_id + "' PlaceName='" + response[i].name + "' Address='" + response[i].formatted_address +
                        "' Longitude='" + response[i].lng + "' Latitude='" + response[i].lat + "'>" +
                        "<img src='/workplace_resfile/images/hotelicon.png' class='circle mw40px bged actualsize padding5px' height='40' width='40'>" +
                        "<div class='fg1 ml5px'>" +
                        //"<div class='c_black bold f17px'>" + response[i].name + "</div>" +
                        "<div class='c_light_black f13px'>" + response[i].formatted_address + "</div>" +
                        "<div class='c_light_black f13px'> <i class='fa fa-map-signs' aria-hidden='true'></i> " + response[i].distanceinkm + " km</div>" +
                        //"<div class='c_ccc f13px'>19,23,232 checks-ins</div>"+

                        "</div>" +
                        "</a>");
                })
            }
        })
    }
function GetPlaces(value, TypeFrom) {
    return new Promise(function (resolve, reject) {
        var request = new XMLHttpRequest();
        var GoogleApiKey = $("#GoogleApiKey").val();

        var City = "";
        var url = "";
        var method = 'GET';
        var type = ['establishment|geocode'];
        Latitude = $("#Latitude").val();
        Longitude = $("#Longitude").val();
        var digits = Math.floor(Math.random() * 9000000000) + 1000000000;
        if (TypeFrom == "GooglePage") {
            //type = $("#PageBusinessCategories").val();
            //type = ['store'];
            //City = $("#GooglePageLocation").val();
            //if (City != "" && City != undefined) {
            //    value = City + "," + value;
            //}
            var Latitude = $("#GooglePageLocation").attr("Latitude");
            var Longitude = $("#GooglePageLocation").attr("Longitude");
            if (Latitude == "" || Latitude == undefined || Longitude == "" || Longitude == undefined) {
                Latitude = $("#Latitude").val();
                Longitude = $("#Longitude").val();
            }
            //var GoogleApiKey = '@Model.loginInfo[0].GoogleApiKey';

            url = "https://maps.googleapis.com/maps/api/place/autocomplete/xml?query=" + value + "&types=" + type + "&origin=" + Latitude + "," + Longitude + "&offset=0&location=" + Latitude + "," + Longitude + "&radius=20000&strictbounds&key=" + GoogleApiKey + "&sessiontoken=" + digits;


        }
        else {
            url = "https://maps.googleapis.com/maps/api/place/autocomplete/xml?query=" + value + "&types=" + type + "&origin=" + Latitude + "," + Longitude + "&offset=0&location=" + Latitude + "," + Longitude + "&radius=20000&key=" + GoogleApiKey + "&sessiontoken=" + digits;
        }

        //var url = "https://maps.googleapis.com/maps/api/place/autocomplete/xml?input=" + value + "&types=" + type + "&origin=" + $("#Latitude").val() + "," + $("#Longitude").val() + "&offset=0&location=" + $("#Latitude").val() + "," + $("#Longitude").val() + "&radius=20000&key=AIzaSyC1dfOwGL9-4hEDTVAKePnjNPhA_SLH4pE&sessiontoken=" + digits;
        // var url = 'https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=' + $("#Latitude").val() + ',' + $("#Longitude").val() + '&libraries=places&radius=1500&keyword=' + value + '&key=AIzaSyC1dfOwGL9-4hEDTVAKePnjNPhA_SLH4pE'
        //var url = 'https://maps.googleapis.com/maps/api/place/nearby/json?key=AIzaSyC1dfOwGL9-4hEDTVAKePnjNPhA_SLH4pE&latlng=' + $("#Latitude").val() + ',' + $("#Longitude").val() + '&sensor=true';
        //var url = 'https://maps.googleapis.com/maps/api/geocode/json?key=AIzaSyC1dfOwGL9-4hEDTVAKePnjNPhA_SLH4pE&latlng=19.1179,72.8631&sensor=true';
        var async = false;

        $.ajax({
            type: "GET",
            url: "https://www.grapevine.work/workplace/GetPlaceStringAsXML",
            
            data: { value: value, type: type[0], Latitude: Latitude, Longitude: Longitude, GoogleApiKey: GoogleApiKey, digits: digits },
            async: false,
            success: function (response) {
                var data = $.parseXML(response);
                $(".NearByPlaces").html("");
                $("#NearByPlacesGroup").html("");
                $("#NearByPlacesAuto").html("");
                $("#NearByPlacesGooglePage").html("");
                $("#NearByPlacesMapPartial").html("");
                $("#NearByPlacesAddressMapPartial").html("");
                var structured_formatting = $(data).find("structured_formatting");
                var PlaceName = [];
                var Address = [];
                var distance = [];
                var place_id = [];
                $(data).find("description").each(function (i) {
                    var place = $(this).text();
                    var placestring = "";
                    if (i % 2 == 1) {
                        PlaceName.push(place);
                    }

                });
                $(data).find("distance_meters").each(function () {
                    var place = $(this).text();
                    place = parseFloat(place) / 1000;

                    distance.push(place + " km");

                });
                $(data).find("place_id").each(function (i) {
                    var place = $(this).text();

                    place_id.push(place);


                });
                $(data).find("description").each(function (i) {
                    var place = $(this).text();
                    if (i % 2 == 0) {
                        Address.push(place);
                    }

                });

                $.each(PlaceName, function (i) {
                    if (i <= 4) {
                        $(".NearByPlaces").append("<a class='d-flex modal-close paddding5px12px alignv activelink setNearByPlace backtopost' sessiontoken='" + digits + "' place_id='" + place_id[i] + "' PlaceName='" + PlaceName[i] + "' Address='" + Address[i] + "' Longitude='' Latitude=''>" +
                            "<img src='/workplace_resfile/images/hotelicon.png' class='circle mw40px bged actualsize padding5px' height='40' width='40'>" +
                            "<div class='fg1 ml5px'>" +
                            "<div class='c_black bold f17px'>" + PlaceName[i] + "</div>" +
                            "<div class='c_light_black f13px'>" + Address[i] + "</div>" +
                            "<div class='c_light_black f13px'> <i class='fa fa-map-signs' aria-hidden='true'></i> " + distance[i] + "</div>" +
                            //"<div class='c_ccc f13px'>19,23,232 checks-ins</div>"+

                            "</div>" +
                            "</a>");
                        $("#NearByPlacesGroup").append("<div class='fg1 d-flex mtb12px setNearByPlace' Param='General' sessiontoken='" + digits + "' place_id='" + place_id[i] + "' PlaceName='" + PlaceName[i] + "' Address='" + Address[i] + "' Longitude='' Latitude=''>" +
                            "<img src='/workplace_resfile/images/hotelicon.png' height='40' width='40' class='vam mr5px' />" +
                            "<div class='c_black f15px'>" + PlaceName[i] + "<div class='f14px c_light_black'>" + Address[i] + "</div>" + "</div>" +
                            "<input type='radio' class='visible_r-input' />" +
                            "</div >")
                        $("#NearByPlacesAuto").append("<div class='fg1 d-flex mtb12px setNearByPlace' Param='Auto' sessiontoken='" + digits + "' place_id='" + place_id[i] + "' PlaceName='" + PlaceName[i] + "' Address='" + Address[i] + "' Longitude='' Latitude=''>" +
                            "<img src='/workplace_resfile/images/hotelicon.png' height='40' width='40' class='vam mr5px' />" +
                            "<div class='c_black f15px'>" + PlaceName[i] + "<div class='f14px c_light_black'>" + Address[i] + "</div>" + "</div>" +
                            "<input type='radio' class='visible_r-input' />" +
                            "</div >");
                        $("#NearByPlacesGooglePage").append("<a class='d-flex paddding5px12px alignv activelink setNearByPlace backtopost' TypeFromAttr='GooglePage' sessiontoken='" + digits + "' place_id='" + place_id[i] + "' PlaceName='" + PlaceName[i] + "' Address='" + Address[i] + "' Longitude='' Latitude=''>" +
                            "<img src='/workplace_resfile/images/hotelicon.png' class='circle mw40px bged actualsize padding5px' height='40' width='40'>" +
                            "<div class='fg1 ml5px'>" +
                            "<div class='c_black bold f17px'>" + PlaceName[i] + "</div>" +
                            "<div class='c_light_black f13px'>" + Address[i] + "</div>" +
                            "<div class='c_light_black f13px'> <i class='fa fa-map-signs' aria-hidden='true'></i> " + distance[i] + "</div>" +
                            "</div>" +
                            "</a>");


                        $("#NearByPlacesMapPartial").append("<a href='#!' class='collection-item borderbottom1pxed padding5px brds0px black-text waves-effect d-flex-im aligntop setNearByPlace backtopost' TypeFromAttr='MapPartial' sessiontoken='" + digits + "' place_id='" + place_id[i] + "' PlaceName='" + PlaceName[i] + "' Address='" + Address[i] + "' Longitude='' Latitude=''>" +
                            "<img src='/workplace_resfile/images/hotelicon.png' class='mw35px box35px circle mr10px'>" +
                            "   <div class='fg1'>" +
                            "      <div class='f15px black-text bold4'>" + PlaceName[i] + "</div>" +
                            "     <div class='f13px black-text d-flex aligntop'><i class='fa fa-map-marker mw20px grey-text text-darken-1 center-align vam mt5'></i> <span>" + Address[i] + "</span></div>" +
                            "    <div class='f13px black-text d-flex aligntop'><i class='fa fa-map-signs vam mw20px grey-text text-darken-1 center-align mt5'></i> <span>" + distance[i] + "</span></div>" +
                            "</div>" +
                            "</a>");

                        $("#NearByPlacesAddressMapPartial").append("<a class='d-flex paddding5px12px alignv activelink setNearByPlace backtopost' TypeFromAttr='MapAddressPartial' sessiontoken='" + digits + "' place_id='" + place_id[i] + "' PlaceName='" + PlaceName[i] + "' Address='" + Address[i] + "' Longitude='' Latitude=''>" +
                            "<img src='/workplace_resfile/images/hotelicon.png' class='circle mw40px bged actualsize padding5px' height='40' width='40'>" +
                            "<div class='fg1 ml5px'>" +
                            "<div class='c_black bold f17px'>" + PlaceName[i] + "</div>" +
                            "<div class='c_light_black f13px'>" + Address[i] + "</div>" +
                            "<div class='c_light_black f13px'> <i class='fa fa-map-signs' aria-hidden='true'></i> " + distance[i] + "</div>" +
                            //"<div class='c_ccc f13px'>19,23,232 checks-ins</div>"+

                            "</div>" +
                            "</a>");
                    }
                    if (i == 4) {
                        GetNearByPlaces(Latitude, Longitude, "50", value, "1", "5");
                    }

                });
            }


        })
    });
}

function Get_PlaceDetails(place_id, sessiontoken, TypeFromAttr) {
    return new Promise(function (resolve, reject) {
        var request = new XMLHttpRequest();
        var GoogleApiKey = $("#GoogleApiKey").val();

        var method = 'GET';
        //var type = ['establishment|geocode'];
        //var digits = Math.floor(Math.random() * 9000000000) + 1000000000;
        var url = "https://maps.googleapis.com/maps/api/place/details/json?place_id=" + place_id + "&key=" + GoogleApiKey + "&fields=address_component,adr_address,business_status,formatted_address,geometry,icon,name,permanently_closed,photo,place_id,plus_code,type,url,utc_offset,vicinity&sessiontoken=" + sessiontoken;
        //var url = "https://maps.googleapis.com/maps/api/place/details/json?place_id=" + place_id + "&key=AIzaSyC1dfOwGL9-4hEDTVAKePnjNPhA_SLH4pE&fields=address_component,adr_address,business_status,formatted_address,geometry,icon,name,permanently_closed,photo,place_id,plus_code,type,url,utc_offset,vicinity&sessiontoken=" + sessiontoken;
        // var url = 'https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=' + $("#Latitude").val() + ',' + $("#Longitude").val() + '&libraries=places&radius=1500&keyword=' + value + '&key=AIzaSyC1dfOwGL9-4hEDTVAKePnjNPhA_SLH4pE'
        //var url = 'https://maps.googleapis.com/maps/api/place/nearby/json?key=AIzaSyC1dfOwGL9-4hEDTVAKePnjNPhA_SLH4pE&latlng=' + $("#Latitude").val() + ',' + $("#Longitude").val() + '&sensor=true';
        //var url = 'https://maps.googleapis.com/maps/api/geocode/json?key=AIzaSyC1dfOwGL9-4hEDTVAKePnjNPhA_SLH4pE&latlng=19.1179,72.8631&sensor=true';
        var async = false;
        //var GoogleApiKey='@Model.loginInfo[0].GoogleApiKey';
        $.ajax({
            type: "GET",
            url: "https://www.grapevine.work/workplace/GetPlaceDetailString",
            data: { place_id: place_id, GoogleApiKey: GoogleApiKey, sessiontoken: sessiontoken },
            async: false,
            success: function (response) {
                var data = $.parseJSON(response);
                var JsonData = response;
                //var data = $.parseXML(request.responseText);

                $("#LocationAutoComplete").attr("Latitude", data.result.geometry.location.lat);
                $("#LocationAutoComplete").attr("Longitude", data.result.geometry.location.lng);
                $("#JobPreferences").attr("Latitude", data.result.geometry.location.lat);
                $("#JobPreferences").attr("Longitude", data.result.geometry.location.lng);
                $("#OfferPreferences").attr("Latitude", data.result.geometry.location.lat);
                $("#OfferPreferences").attr("Longitude", data.result.geometry.location.lng);
                $("#FilterLatLng").attr("Latitude", data.result.geometry.location.lat);
                $("#FilterLatLng").attr("Longitude", data.result.geometry.location.lng);
                $("#ResumeFilterLatLng").attr("Latitude", data.result.geometry.location.lat);
                $("#ResumeFilterLatLng").attr("Longitude", data.result.geometry.location.lng);
                $("#AddrMapLocation").attr("Latitude", data.result.geometry.location.lat);
                $("#AddrMapLocation").attr("Longitude", data.result.geometry.location.lng);
                $(".RealStateAddress").attr("Latitude", data.result.geometry.location.lat);
                $(".RealStateAddress").attr("Longitude", data.result.geometry.location.lng);
                $("#VehiclePreferences").attr("Latitude", data.result.geometry.location.lat);
                $("#VehiclePreferences").attr("Longitude", data.result.geometry.location.lng);
                $("#CreateOfferMapPage").attr("Latitude", data.result.geometry.location.lat);
                $("#CreateOfferMapPage").attr("Longitude", data.result.geometry.location.lng);
                $("#AddForm_Site_Address").attr("Latitude", data.result.geometry.location.lat);
                $("#AddForm_Site_Address").attr("Longitude", data.result.geometry.location.lng);

                $(".ListingLocation").attr("Latitude", data.result.geometry.location.lat);
                $(".ListingLocation").attr("Longitude", data.result.geometry.location.lng);
                $.ajax({
                    type: "GET",
                    url: "https://www.grapevine.work/workplace/ode_Insert_Contact_CurrentLocation",
                    
                    data: {
                        PlaceID: "", Formatted_address: "",
                        Placename: "", CityID: "", LocalityID: "",
                        ContactID: "", Latitude: data.result.geometry.location.lat, Longitude: data.result.geometry.location.lng,
                        Distance: "", LocationMode: "FeedLocationMode",
                        PlaceIDjson: "", FeedID: "", CheckINFlag: ""
                    },
                    async: false,
                    success: function (response) {
                        var result = $.parseJSON(response.ActionResult.result).table;
                        var CityID = result[0].cityid;
                        var CityName = result[0].cityname;
                        var LocalityID = result[0].localityid;
                        var LocalityName = result[0].localityname;
                        var Pincode = result[0].pincode;
                        var Formatted_address = result[0].formatted_address;
                        if (LocalityName != "" && LocalityName != undefined) {
                            CityName = LocalityName + " , " + CityName;
                        }
                        $("#JobPreferences").html("");
                        $("#JobPreferences").html(CityName);
                        $("#OfferPreferences").html("");
                        $("#OfferPreferences").html(CityName);
                        $("#LocationAutoComplete").attr("LocalityID", LocalityID);
                        $("#LocationAutoComplete").attr("CityID", CityID);
                        $("#JobPreferences").attr("LocalityID", LocalityID);
                        $("#JobPreferences").attr("CityID", CityID);
                        $("#OfferPreferences").attr("LocalityID", LocalityID);
                        $("#OfferPreferences").attr("CityID", CityID);
                        $("#ResumeFilterLatLng").html("");
                        $("#ResumeFilterLatLng").html(CityName);
                        $("#AddrMapLocation").val(CityName);
                        //$(".RealStateAddress").html(CityName);
                        $(".RealStateAddress").attr("LocalityID", LocalityID);
                        $(".RealStateAddress").attr("CityID", CityID);
                        $(".RealStateAddress").attr("CityName", CityName);
                        $("#VehiclePreferences").attr("LocalityID", LocalityID);
                        $("#VehiclePreferences").attr("CityID", CityID);
                        $("#AddForm_Pincode").val(Pincode);
                        $("#AddForm_Pincode").val(Pincode);

                        $("#PropertyPincode").val(Pincode);
                        $("#texthiddenlocalityid").val(LocalityID);
                        $("#texthiddencityid").val(CityID);
                        $("#Landlat").val(data.result.geometry.location.lat);
                        $("#Landlong").val(data.result.geometry.location.lng);
                        $(".PropertyLocalityCity").html(CityName);
                        $(".PropertyAddress").html(Formatted_address);
                        $("#getAdreesline1").val(Formatted_address);
                        $(".PropertyLocalityCity").attr("LocalityID", LocalityID);
                        $(".PropertyLocalityCity").attr("CityID", CityID);
                    }
                });
                if (TypeFromAttr == "GooglePage") {
                    $("#CreatePageGoogle").attr("JsonData", JsonData);
                    $(".GooglePageBusinessName").html("");
                    $(".GooglePageBusinessName").html(data.result.name);
                    $(".GooglePageBusinessName").attr("Name", data.result.name);
                    $(".GooglePageBusinessType").html("");
                    $(".GooglePageBusinessType").html(data.result.types[0]);
                    $(".GooglePageBusinessAddress").html("");
                    $(".GooglePageBusinessAddress").html(data.result.formatted_address);
                    if (data.result.photos != undefined) {
                        var photo_reference = data.result.photos[0].photo_reference;
                        var Image = "https://maps.googleapis.com/maps/api/place/photo?maxwidth=200px&photo_reference=" + photo_reference + "&sensor=false&key=" + GoogleApiKey;
                        $(".googlepageImage").attr("src", Image);
                    }

                }
                //$("#tagpeopleforpost").modal("open");
                //$("#withinkm").show();
                $('#mapdiv').show();
                $('#mapdiv').attr("visiblity", "show");
                if (document.getElementById('map_canvas') != null) {
                    map = new google.maps.Map(document.getElementById('map_canvas'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 13
                    });
                    var marker = new google.maps.Marker({
                        map: "",
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById('PrefMap') != null) {
                    map = new google.maps.Map(document.getElementById('PrefMap'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 13
                    });
                    var marker = new google.maps.Marker({
                        map: "",
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById('MapListing') != null) {
                    map = new google.maps.Map(document.getElementById('MapListing'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 13
                    });
                    var marker = new google.maps.Marker({
                        map: "",
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById('mapRentProperty') != null) {
                    map = new google.maps.Map(document.getElementById('mapRentProperty'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 13
                    });
                    var marker = new google.maps.Marker({
                        map: "",
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById('GroupMemberAppLocation') != null) {
                    map = new google.maps.Map(document.getElementById('GroupMemberAppLocation'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 13
                    });
                    var marker = new google.maps.Marker({
                        map: "",
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById('mylocation') != null) {
                    map = new google.maps.Map(document.getElementById('mylocation'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 15
                    });
                    var marker = new google.maps.Marker({
                        map: map,
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById('mapPage') != null) {
                    map = new google.maps.Map(document.getElementById('mapPage'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 15
                    });
                    var marker = new google.maps.Marker({
                        map: map,
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById('mapJobPage') != null) {
                    map = new google.maps.Map(document.getElementById('mapJobPage'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 15
                    });
                    var marker = new google.maps.Marker({
                        map: map,
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById('CreateOfferMapPage') != null) {
                    map = new google.maps.Map(document.getElementById('CreateOfferMapPage'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 15
                    });
                    var marker = new google.maps.Marker({
                        map: map,
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById('vehicleMapPage') != null) {
                    map = new google.maps.Map(document.getElementById('vehicleMapPage'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 15
                    });
                    var marker = new google.maps.Marker({
                        map: map,
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById('mapPagePartialMap') != null) {
                    mapPage = new google.maps.Map(document.getElementById('mapPagePartialMap'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 13
                    });
                    var marker = new google.maps.Marker({
                        map: mapPage,
                        position: data.result.geometry.location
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
                        var Longitude = mapPage.getCenter().lng()
                        $(".RealStateAddress").attr("Latitude", Latitude);
                        $(".RealStateAddress").attr("Longitude", Longitude);
                        $(".ListingLocation").attr("Latitude", Latitude);
                        $(".ListingLocation").attr("Longitude", Longitude);
                        //ode_Insert_Contact_CurrentLocation("", "", "", "", "", "", lat, lng, "", "CurrentLocationMode", "", "", "");
                        $.ajax({
                            type: "GET",
                            url: "https://www.grapevine.work/workplace/ode_Insert_Contact_CurrentLocation",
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
                                var Pincode = result[0].pincode;
                                var CityID = result[0].cityid;
                                var CityName = result[0].cityname;
                                var LocalityID = result[0].localityid;
                                var LocalityName = result[0].localityname;
                                var pincode = result[0].pincode;

                                $(".RealStateAddress").attr("LocalityID", LocalityID);
                                $(".RealStateAddress").attr("CityID", CityID);
                                $(".RealStateAddress").attr("CityName", CityName);
                                $(".RealStateAddress").html(Formatted_address);

                                $(".CityName").html("");
                                $(".CityName").html(CityName);
                                $(".PageCity").val(CityName);
                                $(".PageCity").attr("CityID", CityID);

                                $("#PageCity").val(CityName);
                                $("#PageCity").attr("CityID", CityID);

                                $(".LocalityName").html("");
                                $(".LocalityName").html(LocalityName);
                                $(".PageLocality").val(LocalityName);
                                $(".PageLocality").attr("LocalityID", LocalityID);
                                $(".LocationShowAdd1").html("");
                                $(".LocationShowAdd1").html(Formatted_address);
                                $(".LocationShowAdd2").html("");

                                $(".PageAddress1").val(Placename);
                                $("#PageAddress1").val(Placename);

                                $(".PageAddress2").val(Address);
                                $("#PageAddress2").val(Address);

                                $(".PageAddress1").html(Placename);
                                $(".PageAddress2").html(Address);
                                $(".PageZipCodeHtml").html(pincode);

                                var arr = Formatted_address.split(',');
                                $("#address1").val(arr[0]);
                                $("#address2").val(arr[1] + arr[2]);
                                var length = parseInt(arr.length) - 1;
                                var pincode = arr[length];
                                var pincode = pincode.replace(/[^0-9]/g, '');
                                $("#pincode").val(pincode);
                                $("#City").attr("localityid", LocalityID);
                                $("#City").attr("district_id", CityID);
                                $("#City").val(LocalityName + "," + CityName);

                                $(".DefaultAddress").html(Formatted_address);
                                $(".DefaultAddress").attr("Latitude", Latitude);
                                $(".DefaultAddress").attr("Longitude", Longitude);
                                $(".DefaultAddress").attr("PlaceID", PlaceID);
                                $(".DefaultAddressMap").attr("Latitude", Latitude);
                                $(".DefaultAddressMap").attr("Longitude", Longitude);
                                $("#RWA_Society").attr("latitude", Latitude);
                                $("#RWA_Society").attr("longitude", Longitude);

                                $("#LocationAutoComplete").attr("Latitude", Latitude);
                                $("#LocationAutoComplete").attr("Longitude", Longitude);
                                $("#LocationAutoComplete").val(Formatted_address);

                                $("#AddForm_Site_Address").val(Formatted_address);
                                $("#AddForm_Site_Address").attr("Lattitude", Latitude);
                                $("#AddForm_Site_Address").attr("Longitude", Longitude);
                                $("#AddForm_Site_Address").attr("PlaceID", PlaceID);
                                $("#AddForm_Pincode").val(Pincode);
                                M.textareaAutoResize($('#address1'));
                                M.updateTextFields();

                                if (document.getElementById('PrefMap') != null) {
                                    map = new google.maps.Map(document.getElementById('PrefMap'), {
                                        center: { lat: Latitude, lng: Longitude },
                                        zoom: 13
                                    });
                                    var marker = new google.maps.Marker({
                                        map: "",
                                        position: data.result.geometry.location
                                    });
                                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                                }
                            }
                        })
                    });

                }
                if (document.getElementById('VehicleSettingMap') != null) {
                    map = new google.maps.Map(document.getElementById('VehicleSettingMap'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 13
                    });
                    var marker = new google.maps.Marker({
                        map: "",
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById('OfferSettingMap') != null) {
                    map = new google.maps.Map(document.getElementById('OfferSettingMap'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 13
                    });
                    var marker = new google.maps.Marker({
                        map: "",
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById('JobSettingMap') != null) {
                    map = new google.maps.Map(document.getElementById('JobSettingMap'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 13
                    });
                    var marker = new google.maps.Marker({
                        map: "",
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById('CompanyAddressMap') != null) {
                    map = new google.maps.Map(document.getElementById('CompanyAddressMap'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 15
                    });
                    var marker = new google.maps.Marker({
                        map: map,
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById('AddForm_LocationMap') != null) {
                    map = new google.maps.Map(document.getElementById('AddForm_LocationMap'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 15
                    });
                    var marker = new google.maps.Marker({
                        map: map,
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }

                if (document.getElementById("PageLocation") != null) {
                    map = new google.maps.Map(document.getElementById('PageLocation'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 13
                    });
                    var marker = new google.maps.Marker({
                        map: map,
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }

                var Longitude = data.result.geometry.location.lng;
                var Latitude = data.result.geometry.location.lat;
                $(".PageLocationAddress").attr("Latitude", Latitude);
                $(".PageLocationAddress").attr("Longitude", Longitude);
                $(".PageLocationAddress").attr("Longitude", Longitude);
                $(".PageLocationAddress").attr("Latitude", Latitude);
                $("#GroupLocation").attr("Longitude", Longitude);
                $("#GroupLocation").attr("Latitude", Latitude);
                $("#LocationAutoCompleteGroup").attr("Latitude", Latitude);
                $("#LocationAutoCompleteGroup").attr("Longitude", Longitude);
                //$("#tagpeopleforpost").modal("open");
                //$("#withinkm").show();

                if (document.getElementById("map") != null) {
                    map = new google.maps.Map(document.getElementById('map'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 13
                    });
                    var marker = new google.maps.Marker({
                        map: map,
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById("map_job") != null) {
                    map = new google.maps.Map(document.getElementById('map_job'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 13
                    });
                    var marker = new google.maps.Marker({
                        map: map,
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                if (document.getElementById("group_map") != null) {
                    map = new google.maps.Map(document.getElementById('group_map'), {
                        center: { lat: data.result.geometry.location.lat, lng: data.result.geometry.location.lng },
                        zoom: 13
                    });
                    var marker = new google.maps.Marker({
                        map: map,
                        position: data.result.geometry.location
                    });
                    $('<div />').addClass('centerMarker').appendTo(map.getDiv())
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
                }
                

                google.maps.event.addListener(map, 'dragend', function () {
                    var Latitude = map.getCenter().lat();
                    var Longitude = map.getCenter().lng()
                    //ode_Insert_Contact_CurrentLocation("", "", "", "", "", "", lat, lng, "", "CurrentLocationMode", "", "", "");
                    $.ajax({
                        type: "GET",
                        url: "https://www.grapevine.work/workplace/ode_Insert_Contact_CurrentLocation",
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
                            var pincode = result[0].pincode;


                            $(".CityName").html("");
                            $(".CityName").html(CityName);
                            $(".PageCity").val(CityName);
                            $(".PageCity").attr("CityID", CityID);

                            $("#PageCity").val(CityName);
                            $("#PageCity").attr("CityID", CityID);

                            $(".LocalityName").html("");
                            $(".LocalityName").html(LocalityName);
                            $(".PageLocality").val(LocalityName);
                            $(".PageLocality").attr("LocalityID", LocalityID);
                            $(".LocationShowAdd1").html("");
                            $(".LocationShowAdd1").html(Formatted_address);
                            $(".LocationShowAdd2").html("");


                            $(".PageAddress1").val(Placename);
                            $("#PageAddress1").val(Placename);

                            $(".PageAddress2").val(Address);
                            $("#PageAddress2").val(Address);

                            $(".PageAddress1").html(Placename);
                            $(".PageAddress2").html(Address);
                            $(".PageZipCodeHtml").html(pincode);


                            $("#City").attr("localityid", LocalityID);
                            $("#City").attr("district_id", CityID);
                            $("#City").val(LocalityName + "," + CityName);

                            $("#RWA_Society").attr("latitude", Latitude);
                            $("#RWA_Society").attr("longitude", Longitude);


                        }
                    })
                });
            }
        });
    })
}


function getplaceId(Latitude, Longitude, Place, FeedID, LocalityID, CheckInFlag, PlaceName) {
    var Place_ID = "";
    $.ajax({
        type: "POST",
        url: "https://www.grapevine.work/workplace/GetPlaceID",
        data: { Latitude: Latitude, Longitude: Longitude, Place: Place, FeedID: FeedID, LocalityID: LocalityID, CheckInFlag: CheckInFlag, PlaceName: PlaceName },
        async: false,
        beforeSend: function () {
        },
        success: function (response) {
            Place_ID = response;
        },
        error: function (data) {
            alert("Something Went Wrong...");
            //        //location.reload()
        }
    });
    return Place_ID;
}
function ode_Insert_Contact_CurrentLocation(PlaceID, Formatted_address, Placename, CityID, LocalityID, ContactID, Latitude, Longitude, Distance, LocationMode, PlaceIDjson, FeedID, CheckINFlag) {
    $.ajax({
        type: "GET",
        url: "https://www.grapevine.work/workplace/ode_Insert_Contact_CurrentLocation",
        data: {
            PlaceID: PlaceID, Formatted_address: Formatted_address,
            Placename: Placename, CityID: CityID, LocalityID: LocalityID,
            ContactID: ContactID, Latitude: Latitude, Longitude: Longitude,
            Distance: Distance, LocationMode: LocationMode,
            PlaceIDjson: PlaceIDjson, FeedID: FeedID, CheckINFlag: CheckINFlag
        },
        async: false,
        success: function (response) {
            var PlaceID = response.PlaceID;
            var Formatted_address = response.Formatted_address;
            var Placename = response.Placename;
            var CityID = response.CityID;
            var LocalityID = response.LocalityID;
        }
    })
}