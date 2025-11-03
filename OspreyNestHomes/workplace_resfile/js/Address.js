
app.controller("AddressPage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {

//Page Address
    $scope.AddressEdit = "0";
    $(document).on("click", ".GetAddressName", function (e) {
        var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        Insert_StreetAddress("Get", FeedChannelID, "", "0", "0", "0", "0");
        e.stopImmediatePropagation();
    })
$(document).on("click", ".AddPageLocation", function (e) {
    var AddressTypeID = $(".PageAddressType").attr("AddresstypeID");
    var FeedChannelID = $(this).attr("FeedChannelID");
    var CanEdit = $(this).attr("CanEdit");
    $scope.FeedChannelID = FeedChannelID;
    //$scope.AddressEdit = CanEdit;
    if (FeedChannelID != "" && FeedChannelID != undefined && FeedChannelID != "0") {
        $(".CreateAddressName").attr("FeedChannelID", FeedChannelID);
        if (AddressTypeID == undefined) {
            AddressTypeID = "0";
        }
        ShowContactAddressType(AddressTypeID);
        Insert_StreetAddress("Get", FeedChannelID, "", "0", "0", "0", "0");
    }
    else {
        $("#see_all_address_EditPage").modal("close");
    }
    e.stopImmediatePropagation();
});

    $(document).on("click", ".GetPageInfo", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var AddressName = $(this).attr("AddressName");
        $scope.FeedChannelID = FeedChannelID;
        $scope.AddressName = AddressName;
    });
    


function ShowContactAddressType(AddressTypeID) {
    $http.get("/workplace/ShowContactAddressType?AddressTypeID=" + AddressTypeID).then(function mySuccess(response) {
        $scope.ContactAddressType = response.data;
    })
}
    function Insert_StreetAddress(ActionType, FeedChannelID, AddressName, AddressID, ParentAddressID, AddressTypeID, AddressStatusID, OpenStatusID=""
        , TemporaryServiceCharges = "", TemporaryServiceMode = "", PickupDeliveryServiceURL = "", AddressCode = "", DefaultAddress="0") {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/Insert_StreetAddress?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&AddressName=" + AddressName + "&AddressID=" + AddressID + "&ParentAddressID=" + ParentAddressID + "&AddressTypeID=" + AddressTypeID + "&AddressStatusID=" + AddressStatusID + "&OpenStatusID=" + OpenStatusID + "&TemporaryServiceCharges= " + TemporaryServiceCharges + "&TemporaryServiceMode= " + TemporaryServiceMode + "&PickupDeliveryServiceURL= " + PickupDeliveryServiceURL + "&AddressCode= " + AddressCode).then(function mySuccess(response) {

            if (ActionType == "Insert" || ActionType == "Update" || ActionType == "Get") {
                $scope.AddressNameList = response.data;

                if (ActionType == "Insert" || ActionType == "Update") {
                    if (DefaultAddress == "1") {
                        Insert_StreetAddress("Set Default", FeedChannelID, AddressName, $scope.AddressNameList.AddressID, ParentAddressID, AddressTypeID, AddressStatusID, OpenStatusID
                            , TemporaryServiceCharges, TemporaryServiceMode, PickupDeliveryServiceURL, AddressCode, DefaultAddress);
                    }

                    Insert_StreetAddress("Get", FeedChannelID, "", "0", "0", "0", "0");
                }
            }

            
                
            
            crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID);
            showhidedelete2();
        })
    }
    $scope.ShowDigitalAddressType = function () {
        $http.get("/workplace/ShowDigitalAddressType").then(function mySuccess(response) {
            $scope.DigitalAddressType = $.parseJSON(response.data.ActionResult.result);            
        });
    }
    $scope.show_country = function () {
        $http.get("/workplace/show_country").then(function mySuccess(response) {
            $scope.CountryCode = response.data;
        });
    }
    $scope.ShowDigitalAddressType();
    $scope.show_country();
    $scope.SaveDigitalAddress = function () {
        var DigitalAddressTypeID = $("#DigitalAddTypeID").val();
        var DigitalAddressID = "0";
        var FeedChannelID = $scope.FeedChannelID;
        var AddressID = $scope.AddressID;
        var EmployeeFeedChannelID = $("#user_FeedChannelID").val();
        var DigitalAddressCountryID = $("#DigitalCountryID").val();
        var DigitalAddressExtension = $("#DigitalAddressExtension").val();
        if (!DigitalAddressCountryID || DigitalAddressCountryID == "0") {
            DigitalAddressCountryID = "1";
        }
        var DigitalAddress = $("#DigitalAddress").val();
        Save_DigitalAddress("Insert", DigitalAddressID, FeedChannelID, AddressID, EmployeeFeedChannelID, DigitalAddressTypeID, DigitalAddressCountryID, DigitalAddress, DigitalAddressExtension);
    }
    function Save_DigitalAddress(ActionType, DigitalAddressID, FeedChannelID, AddressID, EmployeeFeedChannelID, DigitalAddressTypeID, DigitalAddressCountryID, DigitalAddress, DigitalAddressExtension) {
        $http.get("/workplace/crm_insert_Feed_PageDigitalAddress?ActionType=" + ActionType + "&DigitalAddressID=" + DigitalAddressID + "&FeedChannelID=" + FeedChannelID + "&AddressID=" + AddressID + "&EmployeeFeedChannelID=" + EmployeeFeedChannelID + "&DigitalAddressTypeID=" + DigitalAddressTypeID + "&DigitalAddressCountryID=" + DigitalAddressCountryID + "&DigitalAddress=" + DigitalAddress + "&DigitalAddressExtension=" + DigitalAddressExtension).then(function mySuccess(response) {
            //if (DigitalAddressTypeID == "3") {
            //    $(".PageContactNoHtml").html(DigitalAddress);
            //}
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID);
        });
    }
    function crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID, AddressID) {
    $http.get("/workplace/crm_get_feed_Page_Addresses?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
        $scope.Page_Addresses = response.data;
        if ($scope.Page_Addresses._PlaceNametable) {
            if ($scope.Page_Addresses._PlaceNametable.length > 0) {
                $scope.AddressEdit = $scope.Page_Addresses._PlaceNametable[0].CanEdit;
            }
        }
        $(".PageAddress1").html(response.data._PlaceNametable[0].Address1);
        $(".PageAddress2").html(response.data._PlaceNametable[0].Address2);
        $(".CityName").html(response.data._PlaceNametable[0].City);
        //$(".LocalityName").html(response.data._PlaceNametable[0].Locality);
        $(".PostCode").html(response.data._PlaceNametable[0].PinCode);

        setTimeout(function () {
            showhidedelete2();
        }, 2000)
    });
    }
    $scope.OpenDigitalAddress = function (Mode) {
        $scope.AddressMode = Mode;
        if (Mode == "Edit") {
            var obj = this.x;
            $("#DigitalAddTypeID option[value='" + obj.DigitalAddressTypeID + "']").attr("selected", "selected");
            $("#DigitalCountryID option[value='" + obj.DigitalAddressCountryID + "']").attr("selected", "selected");
            $("#DigitalAddressExtension").val(obj.DigitalAddressExtension);
            $("#DigitalAddress").val(obj.DigitalAddress);
            $(".DigitalAddTypeName").html(obj.DigitalAddressTypeDescription);
            var name = $("#DigitalCountryID option[value='" + obj.DigitalAddressCountryID + "']").html();
            $(".DigitalCountryName").html(name);
        }
        else {
            $("#DigitalAddTypeID option[value='0']").attr("selected", "selected");
            $("#DigitalCountryID option[value='0']").attr("selected", "selected");
            $(".DigitalCountryName,.DigitalAddTypeName").html("Select");
            $("#DigitalAddress,#DigitalAddressExtension").val("");
        }
    }
    $scope.DeleteDigitalAddress = function () {
        var Data = this.x;
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "DigitalAddress";
        $scope.DataToDelete.DigitalAddressID = Data.DigitalAddressID;
    }
    $scope.DeleteDataAddress = function () {
        var Data = $scope.DataToDelete;
        var FeedChannelID = $scope.FeedChannelID;
        if (Data.Mode == "DigitalAddress") {
            var DigitalAddressID = Data.DigitalAddressID;
            Save_DigitalAddress("Delete", DigitalAddressID, FeedChannelID, "0", "", "", "", "", "");
        }
    }
function showhidedelete2() {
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

    $scope.GetMapForAddressPage = function () {
        $("#NearByPlacesAddressMapPartial").addClass("hide");
        $("#NearByPlacesAddressMapPartial").html("");
    }


$(document).on("click", ".UpdatePageAddress", function (e) {
    //var FeedChannelID = $(".AddPageLocation").attr("FeedChannelID");
    var FeedChannelID = $scope.FeedChannelID;

    

    if ($("#GetMapLocationFrom").val() == "dragend") {
        var Latitude = $scope.SelectedLatitude;
        var Longitude = $scope.SelectedLongitude;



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

                $("#lattitude").val(Latitude);
                $("#lattitude").val(Longitude);


                if (Placename == "") {
                    Address = Formatted_address;
                }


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
                $(".PageAddress1").html(Placename);
                $("#PageAddress1").val(Placename);
                $(".PageLocationAddress").attr("PlaceName", Placename);

                $(".PageAddress2").val(Address);
                $(".PageAddress2").html(Address);
                $("#PageAddress2").val(Address);
                $(".PageLocationAddress").attr("Address", Address);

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
                $(".PageLocationAddress").attr("Latitude", Latitude);
                $(".PageLocationAddress").attr("Longitude", Longitude);


                $("#LocationAutoComplete").attr("Latitude", Latitude);
                $("#LocationAutoComplete").attr("Longitude", Longitude);
                $("#LocationAutoComplete").val(Formatted_address);

                $("#AddForm_Site_Address").val(Formatted_address);
                $("#AddForm_Site_Address").attr("Lattitude", Latitude);
                $("#AddForm_Site_Address").attr("Longitude", Longitude);
                $("#AddForm_Site_Address").attr("PlaceID", PlaceID);
                $("#AddForm_Pincode").val(Pincode);
            }
        })
    }



    var PageAddress1 = $("#PageAddress1").val();
    var PageAddress2 = $("#PageAddress2").val();
    var PageCity = $("#PageCity").val();
    var PageLocality = $(".PageLocality").val();
    var PageZipCode = $(".PageZipCode").val();
    var AddressID = $(this).attr("AddressID");
    if (AddressID == "" || AddressID == undefined || AddressID == null) {
        AddressID = "0";
    }


    var ParentAddressID = $(this).attr("ParentAddressID");
    var AddressTypeID = $(".ContactAddresstype:checked").attr("value");
    var AddressStatusID = "1";
    var cityID = $(".PageCity").attr("CityID");
    var OldcityID = $(".PageCity").attr("OldcityID");

    var LocalityID = $(".PageLocality").attr("LocalityID");
    var OldLocalityID = $(".PageLocality").attr("OldLocalityID");

    var AddressString = PageAddress1 + "+" + PageAddress2 + "++" + PageLocality + "+" + PageCity + "+" + PageZipCode;
    var PlaceName = $(".PageLocationAddress").attr("PlaceName");
    if (PlaceName == undefined) {
        PlaceName = "";
    }
    var PlaceAddress = $(".PageLocationAddress").attr("Address");
    if (PlaceAddress == undefined) {
        PlaceAddress = "";
    }
    var Longitude = $(".PageLocationAddress").attr("Longitude");
    if (Longitude == undefined || Longitude == "") {
        Longitude = "0.00";
    }
    var Latitude = $(".PageLocationAddress").attr("Latitude");
    if (Latitude == undefined || Latitude == "") {
        Latitude = "0.00";
    }

    var CityIDInput = 0, LocalityIDInput = 0;
    if (Latitude != undefined && Latitude != "" && Longitude != undefined && Longitude != "") {
        if (cityID != OldcityID) {
            CityIDInput = 1;
        }

        if (LocalityID != OldLocalityID) {
            LocalityIDInput = 1;
        }
    }
    var PlaceID = "";
    if (Latitude != "0.00") {
        PlaceID = GetPlaceID(Latitude, Longitude);
    }
    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    $.ajax({
        type: "GET",
        url: "/workplace/crm_insert_Feed_PageAddress",
        data: {
            FeedChannelID: FeedChannelID, AddressID: AddressID,
            cityID: cityID, LocalityID: LocalityID, AddressString: AddressString,
            PlaceID: PlaceID, PlaceName: PlaceName,
            PlaceAddress: PlaceAddress, Longitude: Longitude,
            Latitude: Latitude, Pincode: PageZipCode, CityIDInput: CityIDInput, LocalityIDInput: LocalityIDInput
        },
        aysnc: false,
        success: function (response) {
            if (response != "0") {
                $(".AddPageLocation").attr("AddressID", response);
            }
            M.toast({ html: "Address Saved." }, 1000);
            crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID, AddressID);
            
            $("#single_grapevinepage_more_editpage_page_info_edit_location_street").modal("close");
        }
    });
    e.stopImmediatePropagation();
});

    


    function GetPlaceID(Latitude, Longitude) {
        var PlaceID = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetPlaceID",
            data: { Latitude: Latitude, Longitude: Longitude, Place: "", FeedID: "", LocalityID: "", CheckInFlag: "0", PlaceName: "" },
            async: false,
            success: function (response) {
                PlaceID = response;
            }
        });
        return PlaceID;
    }


$(document).on("change", ".ContactAddresstype", function (e) {
    var ContactAddressTypeID = $(this).attr("value");
    var ContactAddressType = $(this).attr("ContactAddressType");
    $(".PageAddressType").attr("AddresstypeID", ContactAddressTypeID);
    $(".PageAddressType").html(ContactAddressType);
    $(".PageAddressType").parent().parent().removeClass("d-none");
    e.stopImmediatePropagation();
});
    $(document).on("click", ".SetParentAddressID", function (e) {
        var FeedChannelID = $scope.FeedChannelID;
    var TypeAddress = $(this).attr("TypeAddress");
    var AddressID = $(this).attr("AddressID");
    var AddressName = $(this).attr("AddressName");
    var AddressTypeID = $(this).attr("AddressTypeID");
    if (TypeAddress == "Add") {
        $(".addeditLocationHeaderTitle").html("");
        $(".addeditLocationHeaderTitle").html("Create New Address Name");
        $(".CreateAddressName").attr("ParentAddressID", AddressID);
        $(".CreateAddressName").attr("TypeAddress", TypeAddress);
        $(".CreateAddressName").html("Create");
        $("#AddressName").html("");
        $("#AddressName").val("");
        $("#AddressType[value='1']").prop("checked", true);
    }
    else if (TypeAddress == "Edit") {
        $("#createnewaddressname").addClass("bottomloader");

        $(".addeditLocationHeaderTitle").html("");
        $(".addeditLocationHeaderTitle").html("Edit Address Name");
        $(".CreateAddressName").attr("AddressID", AddressID);
        $(".CreateAddressName").attr("TypeAddress", TypeAddress);
        $(".CreateAddressName").html("Edit");

        Insert_StreetAddress("Get", FeedChannelID, "", AddressID, "0", "0", "0");

        setTimeout(function () {
            var Data = $scope.AddressNameList._FeedChannel_AddressName[0];

            $("#AddressName").html("");
            $("#AddressName").html(AddressName);
            $("#AddressName").val("");
            $("#AddressName").val(AddressName);

            $("#AddressType").find("option").removeAttr("selected");
            $("#AddressType").find(".SelectAddressType[value='" + Data.AddressTypeID + "']").attr("selected", "selected");
            $(".AddressTypeHtml").html(Data.ContactAddressType);
            
            $("#AddressStatus").find("option").removeAttr("selected");
            $("#AddressStatus").find("option[value='" + Data.AddressStatusID + "']").attr("selected", "selected");
            $(".AddressStatusHtml").html($("#AddressStatus option:selected").text());


            $("#AddressOpenStatusID").find("option").removeAttr("selected");
            $("#AddressOpenStatusID").find("option[value='" + Data.OpenStatusID + "']").attr("selected", "selected");
            $(".AddressOpenStatusIDHtml").html($("#AddressOpenStatusID option:selected").text());

            $("#DefaultAddressStatus").prop("checked", Data.DefaultAddress);
            $("#AddressCode").val(Data.AddressCode);
            $("input[name=Temporary_service_changes][value='" + Data.TemporaryServiceCharges + "']").prop("checked", true);
            $("#createnewaddressname").find("input[name=Temporary_service_changes_Options]").removeAttr("checked");
            $("#txtPickupDeliveryServiceURL").val("");
            var TemporaryServiceMode = Data.TemporaryServiceMode.replace(/ /g, '').split(",");
            if (Data.TemporaryServiceCharges == "1")//-------------------Open with service changes-----------------
            {
                var i = 0;
                
                $("#createnewaddressname").find('input[name=Temporary_service_changes_Options]').each(function () {
                    var value = $(this).val().replace(/ /g, '');
                    $(this).prop("checked", ($.inArray(value, TemporaryServiceMode) != -1));
                });

                $("#txtPickupDeliveryServiceURL").val(Data.PickupDeliveryServiceURL);
            }
            $("#createnewaddressname").removeClass("bottomloader");
        }, 2000);

        
        

        
    }
    e.stopImmediatePropagation();
})
    $(document).on("click", ".CreateAddressName", function (e) {
        var thisid = $(this);
        var TypeAddress = $(this).attr("TypeAddress");
        var ActionType = "Insert";
        var FeedChannelID = $scope.FeedChannelID;
        var AddressID = "";
        var ParentAddressID = $(this).attr("ParentAddressID");
        if (TypeAddress == "Add") {
            AddressID = "0";
        }
        else if (TypeAddress == "Edit") {
            AddressID = $(this).attr("AddressID");
        }

        var AddressName = $("#AddressName").val().replace(/'/g, '"');
        var AddressTypeID = $("#AddressType").val();
        var AddressStatusID = $("#AddressStatus option:selected").val();
        var OpenStatusID = $("#AddressOpenStatusID option:selected").val();
        var DefaultAddress = $("#DefaultAddressStatus:checked").length;
        var AddressCode = $("#AddressCode").val().replace(/'/g, '"');
        var TemporaryServiceCharges = $("input[name=Temporary_service_changes]:checked").val();
        var TemporaryServiceMode = "";
        var PickupDeliveryServiceURL = "";
        if (TemporaryServiceCharges == "1")//-------------------Open with service changes-----------------
        {
            var i = 0;
            //TemporaryServiceMode = $("input[name=Temporary_service_changes_Options]:checked").val();
            $("#createnewaddressname").find('input[name=Temporary_service_changes_Options]:checked').each(function () {
                TemporaryServiceMode += $(this).val() + ",";
            });

            TemporaryServiceMode = TemporaryServiceMode.substring(0, TemporaryServiceMode.length - 1);

            PickupDeliveryServiceURL = $("#txtPickupDeliveryServiceURL").val().replace(/'/g, '"');
        }
        

        if (AddressTypeID == "0") {
            M.toast({ html: "Select Address Type" }, 1000);
            return false;
        }

        if (AddressName == "" || AddressName == null || AddressName == undefined) {
            M.toast({ html: "Enter Address Name" }, 1000);
            return false;
        }


        $("#createnewaddressname").addClass("bottomloader");
        $(".CreateAddressName").addClass("disabled");
        Insert_StreetAddress(ActionType, FeedChannelID, AddressName, AddressID, ParentAddressID, AddressTypeID, AddressStatusID, OpenStatusID
            , TemporaryServiceCharges, TemporaryServiceMode, PickupDeliveryServiceURL, AddressCode, DefaultAddress);

        
        //e.stopImmediatePropagation();


        setTimeout(function () {
            M.toast({ html: "Address Created" }, 1000);
            $("#createnewaddressname").modal("close");
            $("#createnewaddressname").removeClass("bottomloader");
            $(".CreateAddressName").removeClass("disabled");
        }, 2000)

    });

    $scope.SetDefaultAddressStatus = function () {
        var TypeAddress = $(".CreateAddressName").attr("TypeAddress");
        if (TypeAddress == "Edit") {
        
        var ActionType = "Set Default";
        var FeedChannelID = $scope.FeedChannelID;
        var DefaultAddress = $("#DefaultAddressStatus:checked").length;
        var AddressID = $(".CreateAddressName").attr("AddressID");

        if (DefaultAddress == "1")
            Insert_StreetAddress(ActionType, FeedChannelID, "", AddressID, "", "", "", ""
                , "", "", "", "", "");
        }
    }

$(document).on("click", ".DeleteAddress", function (e) {
    var AddressID = $(this).attr("AddressID");
    var AddressName = $(this).attr("AddressName");
    $("#PageAddressname").html(AddressName);
    $(".DeletePageAddress").attr("AddressID", AddressID);
    e.stopImmediatePropagation();
});
$(document).on("click", ".DeletePageAddress", function (e) {
    var AddressID = $(this).attr("AddressID");
    var FeedChannelID = $scope.FeedChannelID;
    Insert_StreetAddress("Delete", FeedChannelID, "", AddressID, "0", "0", "0");
    M.toast({ html: "Address Deleted." }, 1000);
    e.stopImmediatePropagation();
});
    $scope.LocationInfo = function (Mode) {
        var obj = "";
        if (Mode == "x") {
            obj=this.x;
        }
        else if (Mode == "y") {
            obj=this.y;
        }
        else if (Mode == "z") {
            obj=this.z;
        }
        else if (Mode == "a") {
            obj=this.a;
        }
        else if (Mode == "b") {
            obj=this.b;
        }

        $scope.SingleAddr = [];
        $scope.SingleAddr = obj;
        $scope.AddressName = obj.AddressName;
        $scope.AddressID = obj.AddressID;
        $scope.ParentAddressID = obj.ParentAddressID;
        $scope.AddressTypeID = obj.AddressTypeID;


        $(".UpdatePageAddress").attr("AddressID", obj.AddressID);
        $(".SaveServiceAreaPage").attr("AddressID", obj.AddressID);
        $(".UpdatePageAddress").attr("ParentAddressID", obj.ParentAddressID);
        $(".UpdatePageAddress").attr("AddressTypeID", obj.AddressTypeID);
        $(".ContactAddresstype[value='" + obj.AddressTypeID + "']").prop("checked", true);
        if (obj.Latitude) {
            $(".PageLocationAddress").attr("Longitude", obj.Longitude);
            $(".PageLocationAddress").attr("Latitude", obj.Latitude);
            BindMapOnID("AddressMap", obj.Latitude, obj.Longitude);
            BindMapOnID("PageLocation", obj.Latitude, obj.Longitude);
        }
        else {
            var Lat = $("#Latitude").val();
            var Long = $("#Longitude").val();
            BindMapOnID("AddressMap", Lat, Long);
            BindMapOnID("PageLocation", Lat, Long);
        }
        $(".PageCity").attr("CityID", obj.CityID);
        $(".PageCity").attr("OldCityID", obj.CityID);
        $("#PageCity").attr("CityID", obj.CityID);
        $(".PageLocality").attr("LocalityID", obj.LocalityID);
        $(".PageLocality").attr("OldLocalityID", obj.LocalityID);

    }
//$(document).on("click", ".SetLocationEditPage", function (e) {
//    var AddressName = $(this).attr("AddressName");
//    var AddressID = $(this).attr("AddressID");
//    $scope.AddressID = AddressID;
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
//                        //initializeMap(Lat, Long);
//                        BindMapOnID("AddressMap", Lat, Long);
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
//                //initializeMap(Latitude, Longitude);
//                BindMapOnID("AddressMap", Latitude, Longitude);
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
    function BindMapOnID(MapID, Latitude, Longitude) {
        //var mapOptions = {
        //    zoom: 13,
        //    center: new google.maps.LatLng(Latitude, Longitude),
        //    mapTypeId: google.maps.MapTypeId.ROADMAP,
        //    radius: 1500,

        //};
        //if (document.getElementById(MapID) != null) {
        //    map = new google.maps.Map(document.getElementById(MapID),
        //        mapOptions);
        //    var marker = new google.maps.Marker({
        //        map: map,
        //        position: new google.maps.LatLng(Latitude, Longitude),
        //    });
        //    google.maps.event.addListener(marker, 'click', function () {
        //        var infowindow = new google.maps.InfoWindow({
        //            content: "<b>Name:" + $scope.Map_Name
        //            //infowindow.setContent("<b>Name:" + Name);
        //        });
        //        infowindow.open(map, marker);
        //    });
        //}

        mapPage = new google.maps.Map(document.getElementById(MapID), {
            center: new google.maps.LatLng(Latitude, Longitude),
            zoom: 13
        });
        var marker = new google.maps.Marker({
            map: mapPage,
            position: new google.maps.LatLng(Latitude, Longitude)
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


            $("#GetMapLocationFrom").val("dragend");
            $scope.SelectedLatitude = Latitude;
            $scope.SelectedLongitude = Longitude;
            
            
        });
    }

function GetAllCities() {
    $http.get("/workplace/GetAllCities").then(function mySuccess(response) {
        $scope.Cities = response.data;
    });
}
function GetAllLocalities(CityID) {
    $http.get("/workplace/GetAllLocalities?CityID=" + CityID).then(function mySuccess(response) {
        $scope.Localities = response.data;
    });
}
$(document).on("click", ".PageLocality", function (e) {
    var CityID = $(".PageCity").attr("CityID");
    GetAllLocalities(CityID);
    e.stopImmediatePropagation();
});

$(document).on("click", ".GetAllCities", function (e) {
    GetAllCities();
    e.stopImmediatePropagation();
});
    $(document).on("click", ".SelectCity", function (e) {
        var CityName = $(this).attr("CityName");
        var CityID = $(this).attr("CityID");
        $(".PageCity").val(CityName);
        $(".PageCity").attr("CityID", CityID);

        $("#PageCity").val(CityName);
        $("#PageCity").attr("CityID", CityID);

        $(".CityName").html(CityName);
        $(".CityName").parent().parent().removeClass("d-none");
        $(".LocalityName").html("");
        $(".LocalityName").parent().parent().removeClass("d-none");;
        GetAllLocalities($(this).attr("CityID"));
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SelectLocality", function (e) {
        var LocalityName = $(this).attr("LocalityName");
        var LocalityID = $(this).attr("LocalityID");
        $(".LocalityName").html(LocalityName);
        $(".LocalityName").parent().parent().removeClass("d-none");
        $(".PageLocality").val(LocalityName);
        $(".PageLocality").attr("LocalityID", LocalityID);
        e.stopImmediatePropagation();
    });
$(document).on("click", ".SetServiceArea", function () {
    var CountryID = $(this).attr("CountryID");
    var StateID = $(this).attr("StateID");
    var CityID = $(this).attr("CityID");
    var RegionID = $(this).attr("RegionID");
    var LocalityID = $(this).attr("LocalityID");
    var PlaceName = $(this).attr("PlaceName");
    var PlaceType = $(this).attr("PlaceType");
    $(".ServiceArea").html("");
    $(".ServiceArea").html(PlaceName);
    $("#AppendService").append("<a href='#!' class='chip c_black bold'>" + PlaceName + "<i class='close material-icons RemoveDivServiceArea'>close</i></a>");
    $(".SaveServiceAreaPage").attr("PlaceType", PlaceType);
    $(".SaveServiceAreaPage").attr("CountryID", CountryID);
    $(".SaveServiceAreaPage").attr("StateID", StateID);
    $(".SaveServiceAreaPage").attr("CityID", CityID);
    $(".SaveServiceAreaPage").attr("RegionID", RegionID);
    $(".SaveServiceAreaPage").attr("LocalityID", LocalityID);
});
    $(document).on("click", ".RemoveDivServiceArea", function () {
        var AddressID = $(this).attr("AddressID");
        var CityID = $(this).attr("CityID");
        var LocalityID = $(this).attr("LocalityID");
        //var FeedChannelID = urlParam("FeedChannelID");

        var FeedChannelID = $scope.FeedChannelID;
        $http.get("/workplace/crm_insert_FeedChannel_ServiceArea?ActionType=Delete&FeedChannelID=" + FeedChannelID + "&AddressID=" + AddressID + "&ServiceAreatypeID=0&CountryID=0&StateID=0&CityID=" + CityID + "&RegionID=0&LocalityID=" + LocalityID).then(function mySuccess(response) {
            $(this).parent().remove();
        });
    
});
$(document).on("click", ".SaveServiceAreaPage", function () {
    var AddressID = $(this).attr("AddressID");
    var PlaceType = $(this).attr("PlaceType");
    var CountryID = $(this).attr("CountryID");
    var StateID = $(this).attr("StateID");
    var CityID = $(this).attr("CityID");
    var RegionID = $(this).attr("RegionID");
    var LocalityID = $(this).attr("LocalityID");
    var FeedChannelID = $scope.FeedChannelID;
    //var FeedChannelID = urlParam("FeedChannelID");

    
    var ServiceAreaTypeID = "4";
    if (PlaceType == "RegionID") {
        ServiceAreaTypeID = "4";
    }
    else if (PlaceType == "StateID") {
        ServiceAreaTypeID = "2";
    }
    else if (PlaceType == "CityID") {
        ServiceAreaTypeID = "3";
    }
    else if (PlaceType == "LocalityID") {
        ServiceAreaTypeID = "5";
    }
    else if (PlaceType == "CountryID") {
        ServiceAreaTypeID = "1";
    }
    else if (PlaceType == "undefined" || PlaceType == undefined) {
        ServiceAreaTypeID = $(this).attr("ServiceAreaTypeID");
        if (ServiceAreaTypeID == "1") {
            CountryID = $(this).attr("CountryID");
        }
        else if (ServiceAreaTypeID == "2") {
            StateID = $(this).attr("StateID");
        }
        else if (ServiceAreaTypeID == "3") {
            CityID = $(this).attr("CityID");
        }
        else if (ServiceAreaTypeID == "4") {
            RegionID = $(this).attr("RegionID");
        }
        else if (ServiceAreaTypeID == "5") {
            LocalityID = $(this).attr("LocalityID");
        }
    }

    if (AddressID == "undefined") {
        AddressID = "0";
    }
    var LoginFeedChannelID = $("#user_FeedChannelID").val();

    $http.get("/workplace/crm_insert_FeedChannel_ServiceArea?ActionType=Insert&FeedChannelID=" + FeedChannelID + "&AddressID=" + AddressID + "&ServiceAreatypeID=" + ServiceAreaTypeID + "&CountryID=" + CountryID + "&StateID=" + StateID + "&CityID=" + CityID + "&RegionID=" + RegionID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
        crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID);
    });
    $("#single_grapevinepage_more_editpage_page_info_service_area").modal("close");
});
    //Page Addreess End
    $(document).on("change", ".DayOpenStatus", function () {
        var StatusID = $(this).attr("value");
        var StatusName = $(this).attr("StatusName");
        $(".DayOpenStatusHtml").html(StatusName);
        if (StatusID == "3") {
            $("#BussinessEditHours").removeClass("hide");
        }
        else {
            $("#BussinessEditHours").addClass("hide");
        }
    })

    $(document).on("click", ".RemoveBusinessHoursDiv", function (e) {
        $(this).parent().parent().parent().remove();
    });

    $(document).on("click", ".UpdatePageOpeningTime", function (e) {
        var AddressID = $(".Page_Address_Name").val();
        var OpenStatusID = $(".DayOpenStatus:checked").attr("value");
        var ActionType = "Insert";
        var DayoftheWeek = "";
        var PageFeedChannelID = $scope.FeedChannelID;
        var ShiftNo = "1";


        $(".DayOfWeek").each(function () {
            var thisid = $(this);
            if (thisid.hasClass("fwchecksq")) {
                var DayFrom = "";
                var DayTo = "";
                DayoftheWeek = $(this).attr("DayofTheWeek");
                ShiftNo = thisid.parent().parent().find(".DayFrom").length;
                thisid.parent().parent().find(".DayFrom").each(function (i) {
                    //ampm = "";
                    DayFrom = $(this).val();
                    ShiftNo = i + 1;
                    DayTo = $($(this).parent().parent().find(".DayTo")).val();
                    crm_insert_Feed_PageOpenDaysTimings(PageFeedChannelID, AddressID, DayoftheWeek, OpenStatusID, ShiftNo, ActionType, DayFrom, DayTo);
                });
            }
            else {
                var DayFrom = "";
                var DayTo = "";
                ShiftNo = "0";
                DayoftheWeek = $(this).attr("DayofTheWeek");
                crm_insert_Feed_PageOpenDaysTimings(PageFeedChannelID, AddressID, DayoftheWeek, OpenStatusID, ShiftNo, ActionType, DayFrom, DayTo);
            }
        });

        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $scope.FeedChannelID;

        setTimeout(function () {
            M.toast({ html: "Record Saved." }, 1000);
        }, 2000)

        crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID);
        e.stopImmediatePropagation();
    });

    $scope.DeletePageOpeningTime = function (AddressID, Dayoftheweek, ShiftNo) {
        var ActionType = "Delete";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var PageFeedChannelID = $scope.FeedChannelID;

        crm_insert_Feed_PageOpenDaysTimings(PageFeedChannelID, AddressID, Dayoftheweek, "", ShiftNo, ActionType, "", "")
        setTimeout(function () {
            M.toast({ html: "Record Delete." }, 1000);
            crm_get_feed_Page_Addresses(LoginFeedChannelID, PageFeedChannelID);
        }, 2000)
    }
    

    function crm_insert_Feed_PageOpenDaysTimings(PageFeedChannelID, AddressID, DayoftheWeek, OpenStatusID, ShiftNo, ActionType, From, To) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_PageOpenDaysTimings",
            data: {
                PageFeedChannelID: PageFeedChannelID, AddressID: AddressID, DayoftheWeek: DayoftheWeek, OpenStatusID: OpenStatusID, ShiftNo: ShiftNo, ActionType: ActionType, From: From, To: To},
            async: false,
            success: function () {
            }
        });
    }

});