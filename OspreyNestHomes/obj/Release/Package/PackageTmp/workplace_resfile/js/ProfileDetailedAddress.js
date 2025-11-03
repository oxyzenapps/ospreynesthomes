app.controller("ProfileDetailedAddress", function ($scope, $http, $timeout, $filter, $compile) {
    
    GetContactAddressType();
    

    

    $(document).on("click", ".GetDetailedAddressList", function () {
        var ContactID = $(this).attr("Applicant_ID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        $scope.FeedChannelID = FeedChannelID;
        $scope.ContactID = ContactID;

        $(".GetContactIdForDetailedAddress").attr("feedchannelid", FeedChannelID);
        $(".GetContactIdForDetailedAddress").attr("applicant_id", ContactID);

        GetApplicantAdress();
    })

    $(document).on("click", ".GetContactIdForDetailedAddress", function()
    {
        var ContactID = $(this).attr("Applicant_ID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        $scope.FeedChannelID = FeedChannelID;
        $scope.ContactID = ContactID;

        $(".GetContactIdForDetailedAddress").attr("feedchannelid", FeedChannelID);
        $(".GetContactIdForDetailedAddress").attr("applicant_id", ContactID);
        GetCurrentAddress();
        GetApplicantAdress();
    })



    $(document).on("click", ".OpenMap", function (e) {
        var Longitude = $(this).attr("Longitude");
        var Latitude = $(this).attr("Latitude");
        var City = $(this).attr("City");
        var Locality = $(this).attr("Locality");
        if (Longitude != "" && Longitude != "0" && Longitude != undefined && Latitude != "" && Latitude != "0" && Latitude != undefined) {
            initializeMap(Latitude, Longitude, "mapPagePartialMap");
            $("#MapPartial").modal("open");
        }
        else if (City != "" && City != "0" && City != undefined) {
            var Latitude = $("#Latitude").val();
            var Longitude = $("#Longitude").val();
            initializeMap(Latitude, Longitude, "mapPagePartialMap");
            $("#MapPartial").modal("open");
        }
        else if (Locality != "" && Locality != "0" && Locality != undefined) {
            var Latitude = $("#Latitude").val();
            var Longitude = $("#Longitude").val();
            initializeMap(Latitude, Longitude, "mapPagePartialMap");
            $("#MapPartial").modal("open");
        }
        else {
            //var ContactID = $scope.UserContactID;
            //$.ajax({
            //    type: "GET",
            //    url: "/workplace/GetCurrentLoation",
            //    data: { ContactID: ContactID, WebsiteID: "9" },
            //    async: false,
            //    success: function (response) {
            //        //$("#AddressLine1").val(response[0].Address);

            //        if (response.length > 0) {
            //            CurrentAddress = response[0].Address;
            //            $("#PinCode").val(response[0].Pincode);
            //            $("#AddCity").val(response[0].district_name);
            //            $("#AddCity").attr("attrid", response[0].CityID);
            //            $("#locality_name").val(response[0].locality_name);
            //            $("#locality_name").attr("locality_id", response[0].LocalityID);

            //            Latitute = response[0].latitude;
            //            Longtitute = response[0].longitude;
            //            initialize(Latitute, Longtitute);
            //        }
            //        else {
            //            //GetLocation();
            //        }

            //    }
            //})

            $.ajax({
                type: "GET",
                url: "/workplace/GetCurrentLocationProgram",
                data: {},
                async: false,
                success: function (response) {

                }
            });
            var getPosition = {
                enableHighAccuracy: false,
                timeout: 9000,
                maximumAge: 0
            };

            function success(gotPosition) {
                var Latitude = gotPosition.coords.latitude;
                var Longitude = gotPosition.coords.longitude;
                $("#Latitude").val(Latitude);
                $("#Longitude").val(Longitude);
                //$(".OpenMap").attr("Longitude", Longitude);
                //$(".OpenMap").attr("Latitude", Latitude);

                initializeMap(Latitude, Longitude, "mapPagePartialMap");
                $("#MapPartial").modal("open");
            };

            function error(err) {
                console.warn(`ERROR(${err.code}): ${err.message}`);
            };

            navigator.geolocation.getCurrentPosition(success, error, getPosition);


            var Latitude = $("#Latitude").val();
            var Longitude = $("#Longitude").val();
        }

    });

    

    $(document).on("click", ".CityModal", function () {
        var From = $(this).attr("From");
        $("#CityAttr").attr("From", From);
    });

    $(document).on("keyup", ".SearchLocation_search", function () {
        var SearchString = $(this).val();
        if (SearchString.length >= 3) {
            $http.get("/workplace/ode_get_location_search?SearchString=" + SearchString).then(function mySuccess(response) {
                $scope.location_search = response.data;
            });
        }

    });

    $(document).on("click", ".SetCityLocation", function () {
        var From = $("#CityAttr").attr("From");
        var PlaceName = $(this).attr("PlaceName");
        var CityID = $(this).attr("CityID");
        var LocalityID = $(this).attr("LocalityID");
        if (From == "UpdateCity") {
            $("#UpdateCurrentCity").val(PlaceName);
            $("#UpdateCurrentCity").attr("AttrID", CityID);
        }
        else if (From == "CurrentCity") {
            $("#CurrentCity").val(PlaceName);
            $("#CurrentCity").attr("AttrID", CityID);
        }
        else if (From == "HometownCity") {
            $("#HometownCity").val(PlaceName);
            $("#HometownCity").attr("AttrID", CityID);
        }
        else if (From == "UpdateHometownCity") {
            $("#UpdateHometownCity").val(PlaceName);
            $("#UpdateHometownCity").attr("AttrID", CityID);
        }
        else if (From == "College") {
            $("#CustomCollegeCity").attr("attrid", CityID);
            $("#CustomCollegeCity").attr("LocalityID", LocalityID);
            $("#CustomCollegeCity").val(PlaceName);
        }
        else if (From == "UpdateHighSchoolCity") {
            $("#UpdateHighSchoolCity").attr("attrid", CityID);
            $("#UpdateHighSchoolCity").val(PlaceName);
        }
        else if (From == "HighSchoolCity") {
            $("#HighSchoolCity").attr("attrid", CityID);
            $("#HighSchoolCity").val(PlaceName);
        }
        else if (From == "AddCity") {
            $("#AddCity").attr("attrid", CityID);
            $("#AddCity").val(PlaceName);

            $(".PageCity").attr("CityID", CityID);
            $(".PageCity").val(PlaceName);
        }
        else if (From == "UpdateAddCity") {
            $("#UpdateAddCity").attr("attrid", CityID);
            $("#UpdateAddCity").val(PlaceName);
        }
        else if (From == "UpdateprimarySchoolCity") {
            $("#UpdateprimarySchoolCity").attr("attrid", CityID);
            $("#UpdateprimarySchoolCity").val(PlaceName);
        }
        else if (From == "primarySchoolCity") {
            $("#primarySchoolCity").attr("attrid", CityID);
            $("#primarySchoolCity").val(PlaceName);
        }
        else if (From == "OtherCity") {
            $("#OtherCity").attr("attrid", CityID);
            $("#OtherCity").val(PlaceName);
        }
        else if (From == "UpdateOtherCity") {
            $("#UpdateOtherCity").attr("attrid", CityID);
            $("#UpdateOtherCity").val(PlaceName);
        }

    });

    $(document).on("click", ".selectuser", function () {
        var ContactID = $(this).attr("ContactID");
        var full_name = $(this).attr("full_name");

        var locality_id = $(this).attr("locality_id");
        var locality_name = $(this).attr("locality_name");

        $("#Updatelocality_name").val(locality_name);
        $("#Updatelocality_name").attr("locality_id", locality_id);
        $("#locality_name").val(locality_name);
        $("#locality_name").attr("locality_id", locality_id);

        $(".selectuserul").hide();
        $("#NameofPerson").val(full_name);
        $("#NameofPerson").attr("ContactID", ContactID);
    });


    $(document).on("click", ".SaveAddress", function () {
        saveaddress();
    });
    function saveaddress() {
        var ContactID = $scope.ContactID;
        //var WebsiteID = GetParameterValues("WebsiteID");
        //var PrevPage = GetParameterValues("PrevPage");
        //var ContactAddressId = $('.ContactId:checked').attr("ContactAddressId");

        var ContactAddressId = $(".SaveAddress").attr("ContactAddressId");
        if (ContactAddressId == undefined) {
            ContactAddressId = 0;
        }
        //if ($(".ContactId:checked").length == 0) {
        //    ContactAddressId = 0;
        //}
        var ContactAddressTypeID = $("#ContactAddressTypeId :selected").val();
        var type = "insert";
        var AddressNickName = $("#AddressNickName").val();
        var RWA_CHS_ID = "";
        var ProjectId = "";


        //$("#RWA_CHS_ID").val(ProjectName);
        var SearchType = $("#RWA_CHS_ID").attr("SearchType");
        if (SearchType == "Project") {
            ProjectId = $("#RWA_CHS_ID").attr("CHSRWAID");
        }
        else {
            RWA_CHS_ID = $("#RWA_CHS_ID").attr("CHSRWAID");
        }

        var AddressLine1 = $("#AddressLine1").val();
        var AddressLine2 = $("#AddressLine2").val();
        var StreetName = $("#PinCode").val();
        //var CityIDs = $('#AddCity').attr('attrid');
        var locality1 = $("#locality_name").attr("locality_id");

        var City = $(".PageCity").val();
        var CityIDs = $(".PageCity").attr("CityID");
        //var locality1 = $(".PageLocality").attr("LocalityID");
        //var locality1 = $("#findlocality:selected").val();
        var Landmark1 = $("#Landmark1").val();
        var Landmark2 = $("#Landmark2 ").val();
        var FlatUnitNoBuildingName = $("#FlatUnitNoBuildingName").val();
        var Latitude = $('#Latitude').val();
        var Longitude = $('#Longitude').val();
        var PlaceName = $("#LocationAutoComplete").val();
        var PlaceAddress = $("#LocationAutoComplete").attr("Address");
        var PlaceID = $("#LocationAutoComplete").attr("place_id");

        var FeedChannelID = $scope.FeedChannelID;
        var Pincode = $('#PinCode').val();
        if (ContactAddressTypeID == "" || ContactAddressTypeID == null || ContactAddressTypeID == undefined) {
            alert("please Select Contact Address type");
            return false;
        }
        if ((RWA_CHS_ID == "" && RWA_CHS_ID == null && RWA_CHS_ID == undefined) && (ProjectId == "" && ProjectId == null && ProjectId == undefined)) {
            alert("please Enter CHSID or Project");
            return false;
        }
        if (AddressLine1 == "" || AddressLine1 == null || AddressLine1 == undefined) {
            alert("please Enter AddressLine1");
            return false;
        }
        if (AddressLine2 == "" || AddressLine2 == null || AddressLine2 == undefined) {
            alert("please Enter AddressLine2");
            return false;
        }
        if (StreetName == "" || StreetName == null || StreetName == undefined) {
            alert("please Enter PinCode");
            return false;
        }
        if (CityIDs == "" || CityIDs == null || CityIDs == undefined) {
            alert("please Enter City Name");
            return false;
        }
        if (Landmark2 == "" || Landmark2 == null || Landmark2 == undefined) {
            alert("please Enter Landmark2");
            return false;
        }

        $.ajax({
            url: "/workplace/Save_Update_Applicant",
            type: 'get',
            data: {
                ContactAddressId: ContactAddressId, ContactID: ContactID, type: type, ContactAddressTypeID: ContactAddressTypeID
                , AddressNickName: AddressNickName, RWA_CHS_ID: RWA_CHS_ID, AddressLine1: AddressLine1, AddressLine2: AddressLine2
                , ProjectId: ProjectId, StreetName: StreetName, Locality: locality1, City: City, Landmark1: Landmark1, Landmark2: Landmark2
                , CityIDs: CityIDs, FlatUnitNoBuildingName: FlatUnitNoBuildingName, FeedChannelID: FeedChannelID, Pincode: Pincode
                , latitude: Latitude, Longitude: Longitude, PlaceName: PlaceName, PlaceAddress: PlaceAddress
                , PlaceID: PlaceID
            },
            async: false,
            success: function (response) {
                M.toast({ html: "Address Save" });
                //$("#newaddress").modal("hide");
                $(".SaveAddress").attr("ContactAddressId", "0");
                $("#detailaddress").modal("close");
                GetApplicantAdress();
                $("#nickname").val("");
                $("#RWA_CHS_Project").val("");
                $("#address1").val("");
                $("#address2").val("");
                $("#streetname").val("");
                $("#locality").val("");
                $("#Landmark1").val("");
                $("#Landmark2 ").val("");
                //Geteditdetail();
            }
        });
    }

    $scope.SetDefaultAddress = function (AddressID) {
        $http.get("/workplace/SetDefaultAddress?AddressID=" + AddressID).then(function mySuccess(response) {
            
        });
    }

    $(document).on("click", ".EditAddresses", function () {
        var ContactID = $scope.ContactID;
        var ContactAddressId = $(this).attr("ContactAddressId");
        var addtype = "";
        var district_id = 0;
        var locality = "";
        var AddressNickName = "";
        var AddressLine1 = "";
        var AddressLine2 = "";
        var RWA_CHS_ID = "";
        var Landmark1 = "";
        var Landmark2 = "";
        var FeedChannelID = $scope.FeedChannelID;
        //$("#detailaddressUpdate").modal("open");
        $("#detailaddress").modal("open");

        $http.get("/workplace/GetUserAddress?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.ApplicantAdress = response.data;
        });
        $.ajax({
            url: "/workplace/GetUserAddress",
            //url: "/workplace/GetApplicantAdress",

            //url: "/workplace/Get_Applicant_Address_By_ContactAddressID",
            type: 'get',
            //data: { ContactID: ContactID, FeedChannelID: FeedChannelID, ContactAddressID: ContactAddressId },
            data: { FeedChannelID: FeedChannelID},
            async: false,
            success: function (response) {

                var type = "insert";
                $(".SaveAddress").attr("ContactAddressId", ContactAddressId);
                $("#ContactAddressTypeId").find("option[value='" + response[0].AddressTypeID + "']").attr("selected", "selected");
                $("#ContactAddressTypeId").siblings().find(".select-in-data").html(response[0].ContactAddressType);
                $("#AddressNickName").val(response[0].AddressName);

                if (response[0]._Address[0].ProjectID != "0" && response[0]._Address[0].ProjectId != "") {
                    $("#RWA_CHS_ID").attr("CHSRWAID", response[0]._Address[0].ProjectId);
                    $("#RWA_CHS_ID").attr("SearchType", "Project");
                    $("#RWA_CHS_ID").val(response[0]._Address[0].ProjectDescription);
                }
                else {
                    $("#RWA_CHS_ID").attr("CHSRWAID", response[0]._Address[0].RWA_CHS_ID);
                    $("#RWA_CHS_ID").val(response[0]._Address[0].SocietyRWADescription);
                }

                var Address = response[0]._Address[0].Address1.split(",");

                $("#AddressLine1").val(Address[0]);
                $("#AddressLine2").val(Address[1]);
                $("#PinCode").val(response[0]._Address[0].PinCode);
                $("#locality_name").val(response[0]._Address[0].Locality);
                $("#locality_name").attr("locality_id", response[0]._Address[0].LocalityID);
                $('#AddCity').val(response[0]._Address[0].city);
                $(".PageCity").attr("CityID", response[0]._Address[0].CityID);
                var Landmark = response[0]._Address[0].Landmark.split(",");
                $("#Landmark1").val(Landmark[0]);
                $("#Landmark2 ").val(Landmark[1]);
                $("#FlatUnitNoBuildingName").val(response[0]._Address[0].BuildingName);
                $("#Latitude").val(response[0]._Address[0].latitude);
                $("#Longitude").val(response[0]._Address[0].Longitude);
                initializeMap(response[0]._Address[0].latitude, response[0]._Address[0].Longitude, "mapid");

                var FeedChannelID = $scope.FeedChannelID;
                $('#PinCode').val(response[0]._Address[0].PinCode);




                //$('.ContactId:checked').attr("types", "update");
                //$("#UpdateAddressNickName").val(response[0].AddressNickName);
                //$("#UpdateFlatUnitNoBuildingName").val(response[0].FlatUnitNoBuildingName);
                //$("#UpdateAddressLine1").val(response[0].AddressLine1);
                //$("#UpdateAddressLine2").val(response[0].AddressLine2);
                //$("#UpdateRWA_CHS_ID").val(response[0].RWA_CHS_ID);
                //$("#UpdateLandmark1").val(response[0].Landmark1);
                //$("#UpdateLandmark2").val(response[0].Landmark2);
                //$("#UpdatePinCode").val(response[0].StreetName);

                //var City = response[0].City;
                //Applicant_Address_ID = ContactAddressId;
                //locality = response[0].Locality;
                //$("#Updatelocality_li").find("li[locality_id='" + response[0].locality + "']").attr("selected", "selected");
                //$("#Updatelocality_name").attr("locality_id", locality);
                //district_id = response[0].CityID;
                //$("#UpdateAddCity").val(City);
                //$("#UpdateAddCity").attr("AttrID", CityId);

                //$(".PageCity").attr("CityID", CityId);
                //$("#UpdateContactAddressTypeId").find("option[value='" + response[0].ContactAddressTypeID + "']").attr("selected", "selected");
            }
        });
        type = "update";
    });

    $(document).on("click", ".DelAddress", function () {
        //var ContactID = GetParameterValues("ContactID");
        //var WebsiteID = GetParameterValues("WebsiteID");
        //var PrevPage = GetParameterValues("PrevPage");
        var FeedChannelID = $scope.FeedChannelID;
        var contactaddressid = $(this).attr("contactaddressid");
        $.ajax({
            url: "/workplace/DeleteContactAddress",
            type: 'get',
            data: { FeedChannelID: FeedChannelID, contactaddressid: contactaddressid },
            async: false,
            success: function (response) {
                // window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=editpersonal";

                GetApplicantAdress();
            }
        });

    });

    $(document).on("keyup", "#TextCHSRWA", function () {
        var length = $(this).val();
        if (length.length >= 5) {
            var SearchString = $(this).val();
            //var CityID = $("#AddCity").attr("AttrID");
            var CityID = $(".PageCity").attr("CityID");
            $http.get("/workplace/GetAllSociety?SearchString=" + SearchString + "&CityID=" + CityID).then(function mySuccess(response) {
                $scope.CHSRWAList = response.data;

            });
        }
    });
    $(document).on("click", ".GetAllSociety", function () {
        var SocietyType = $(this).attr("SocietyType");
        // $("#GetAllSociety").modal("open");
        $(".SetSociety").attr("SocietyType", SocietyType);
    });
    $scope.SetCHSRWA = function () {
        var obj = this.x;
        var CHSRWAID = obj.CHSRWAID;
        $http.get("/workplace/GetAllSociety?SearchString=&CityID=&CHSRWAID=" + CHSRWAID).then(function mySuccess(response) {
            var SocietyDetail = response.data[0];

            $("#RWA_CHS_ID").attr("CHSRWAID", CHSRWAID);
            $("#RWA_CHS_ID").val(SocietyDetail.SocietyRWADescription);
            $("#AddressLine1").val(SocietyDetail.AddressLine1);
            $("#AddressLine2").val(SocietyDetail.AddressLine2);
            $("#Landmark1").val(SocietyDetail.LandmarkID1);
            $("#Landmark2").val(SocietyDetail.LandmarkID2);
            $("#PinCode").val(SocietyDetail.Pincode);
            $("#locality_name").val(SocietyDetail.Locality);
            $("#locality_name").attr("locality_id", SocietyDetail.LocalityIDs);

            $('#Search_CHSRWA').modal("close");
        });
    }

    $(document).on("keyup", "#locality_name", function () {
        var length = $(this).length;
        //if (length >= 3) {
        //if ($(this).val().trim() != "") {
        $(".selectuserul").show();
        //var district_id = $("#AddCity").attr("attrid");
        var district_id = $(".PageCity").attr("CityID");
        search_locality(district_id);
        //}
        //}
    });

    function search_locality(district_id) {
        $http.get("/workplace/Get_Locality?locality_id=" + district_id).then(function mySuccess(response) {
            $scope.search_locality = response.data;
        });
    }

    $(document).on("click", ".SetSociety", function () {
        var SocietyType = $(this).attr("SocietyType");
        if (SocietyType == "Add") {
            var CHSRWAID = $(this).attr("CHSRWAID");
            var SocietyRWADescription = $(this).attr("SocietyRWADescription");
            $("#RWA_CHS_ID").attr("CHSRWAID", CHSRWAID);
            $("#RWA_CHS_ID").val(SocietyRWADescription);
            var AddressLine1 = $(this).attr("AddressLine1");
            $("#AddressLine1").val(AddressLine1);
            var AddressLine2 = $(this).attr("AddressLine2");
            $("#AddressLine2").val(AddressLine2);
            var LandmarkID1 = $(this).attr("LandmarkID1");
            $("#Landmark1").val(LandmarkID1);
            var LandmarkID2 = $(this).attr("LandmarkID2");
            $("#Landmark2").val(LandmarkID2);
            var Pincode = $(this).attr("Pincode");
            $("#PinCode").val(Pincode);
            var Locality = $(this).attr("Locality");
            $("#locality_name").val(Locality);
            //$("#findlocality").find("li[locality_name='" + Locality + "']").attr("selected", "selected");
            var LocalityIDs = $(this).attr("LocalityIDs");
            $("#locality_name").attr("locality_id", LocalityIDs);
        }
        else if (SocietyType == "Update") {
            var CHSRWAID = $(this).attr("CHSRWAID");
            var SocietyRWADescription = $(this).attr("SocietyRWADescription");
            $("#UpdateRWA_CHS_ID").attr("CHSRWAID", CHSRWAID);
            $("#UpdateRWA_CHS_ID").val(SocietyRWADescription);
            var AddressLine1 = $(this).attr("AddressLine1");
            $("#UpdateAddressLine1").val(AddressLine1);
            var AddressLine2 = $(this).attr("AddressLine2");
            $("#UpdateAddressLine2").val(AddressLine2);
            var LandmarkID1 = $(this).attr("LandmarkID1");
            $("#UpdateLandmark1").val(LandmarkID1);
            var LandmarkID2 = $(this).attr("LandmarkID2");
            $("#UpdateLandmark2").val(LandmarkID2);
            var Pincode = $(this).attr("Pincode");
            $("#UpdatePinCode").val(Pincode);
            var Locality = $(this).attr("Locality");
            $("#Updatelocality_name").val(Locality);
            //$("#findlocality").find("li[locality_name='" + Locality + "']").attr("selected", "selected");
            var LocalityIDs = $(this).attr("LocalityIDs");
            $("#Updatelocality_name").attr("locality_id", LocalityIDs);
        }

    });


    //------------------------projects---------------
    $(document).on("click", ".GetAllProjects", function () {

        var PageId = 1;

        var CityID = $(".PageCity").attr("CityID");
        $http.get("/workplace/GetAllProjects?SearchString=&CityID=" + CityID + "&PageId=" + PageId).then(function mySuccess(response) {
            //$scope.GetAllProjects = response.data.actio;

            var Data = $.parseJSON(response.data.ActionResult.result[0]);
            $scope.GetAllProjects = Data;

        });


    });

    $(document).on("click", ".SetProjects", function () {

        var CHSRWAID = "";
        var SocietyRWADescription = "";


        var ProjectId = $(this).attr("Project_id");
        var ProjectName = $(this).attr("project_name");
        var SearchType = "Project";
        $("#RWA_CHS_ID").attr("CHSRWAID", ProjectId);
        $("#RWA_CHS_ID").val(ProjectName);
        $("#RWA_CHS_ID").attr("SearchType", SearchType);

        var AddressLine1 = $(this).attr("AddressLine1");
        $("#AddressLine1").val(AddressLine1);
        var AddressLine2 = $(this).attr("AddressLine2");
        $("#AddressLine2").val(AddressLine2);
        var LandmarkID1 = $(this).attr("LandmarkID1");
        $("#Landmark1").val(LandmarkID1);
        var LandmarkID2 = $(this).attr("LandmarkID2");
        $("#Landmark2").val(LandmarkID2);
        var Pincode = $(this).attr("Pincode");
        $("#PinCode").val(Pincode);
        var Locality = $(this).attr("Locality");
        $("#locality_name").val(Locality);
        //$("#findlocality").find("li[locality_name='" + Locality + "']").attr("selected", "selected");
        var LocalityIDs = $(this).attr("LocalityIDs");
        $("#locality_name").attr("locality_id", LocalityIDs);


    });

    $(document).on("keyup", "#GetProjects_Name", function () {
        var length = $(this).val();
        if (length.length >= 3) {
            var SearchString = $(this).val();
            var PageId = 1;

            var CityID = $(".PageCity").attr("CityID");
            $http.get("/workplace/GetAllProjects?SearchString=" + SearchString + "&CityID=" + CityID + "&PageId=" + PageId).then(function mySuccess(response) {
                //$scope.GetAllProjects = response.data.actio;

                var Data = $.parseJSON(response.data.ActionResult.result[0]);
                $scope.GetAllProjects = Data;

            });
        }
    });

    $(document).on('click', '.selectProjects', function () {
        var Project_id = $(this).attr("Project_id");
        var Project_Name = $(this).attr("Project_Name");
        var Project_SubType = $(this).attr("Project_SubType");

        $("#AssignProjects").val(Project_Name);
        $("#AssignProjects").attr("Project_id", Project_id);

        $("#LookUpsProjects").val(Project_Name);
        $("#LookUpsProjects").attr("Project_id", Project_id);
    });
    //------------------------projects---------------

    
    function GetApplicantAdress() {
        var ContactID = $scope.ContactID;
        var FeedChannelID = $scope.FeedChannelID;
        //var LoginFeedChannelID = $("#user_FeedChannelID").val();

        $http.get("/workplace/GetUserAddress?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.ApplicantAdress = response.data;
            

        });

        //$http.get("/workplace/GetApplicantAdress?ContactID=" + ContactID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
        //    $scope.ApplicantAdress = response.data;
        //});
    }

    
    $(document).on("change", ".CreatePublic", function () {

        var VisibilityID = 3;
        var types = $(this).attr("types");
        var FeedChannelID = $scope.FeedChannelID;
        var ContactAddressId = $(this).attr("autoid");
        var FriendFeedChannelID = $(this).attr("friendid");

        if ($(this).is(":checked")) {
            VisibilityID = 3;
        }
        else {
            VisibilityID = 7;
        }
        var CustomListID = $(this).attr("customlistid");

        if (CustomListID == "" || CustomListID == null || CustomListID == undefined) {
            CustomListID = "0";
        }

        if (FriendFeedChannelID == "" || FriendFeedChannelID == null || FriendFeedChannelID == undefined) {
            FriendFeedChannelID = "0";
        }

        if (ContactAddressId == "" || ContactAddressId == null || ContactAddressId == undefined) {
            ContactAddressId = "0";
        }

        UpdateVisibilty(FeedChannelID, CustomListID, FriendFeedChannelID, VisibilityID, types, ContactAddressId)


    });

    function UpdateVisibilty(FeedChannelID, CustomListID, FriendFeedChannelID, VisibilityID, types, ContactAddressId) {
        $http.get("/workplace/UpdateVisibilty?FeedChannelID=" + FeedChannelID + "&CustomListID=" + CustomListID + "&FriendFeedChannelID=" + FriendFeedChannelID + "&VisibilityID=" + VisibilityID + "&types=" + types + "&ContactAddressId=" + ContactAddressId).then(function mySuccess(response) {
            
            
        });
    }


    function GetContactAddressType() {
        $.ajax({
            type: "Get",
            url: "/workplace/GetContactAddressType",
            data: {},
            success: function (response) {
                $("#ContactAddressTypeId").html(" ");
                $("#UpdateContactAddressTypeId").html(" ");
                $.each(response, function (i) {
                    $("#ContactAddressTypeId").append("<option distid='" + response[i].ContactAddressTypeID + "' value='" + response[i].ContactAddressTypeID + "'>" + response[i].ContactAddressType + "</option>");
                    $("#UpdateContactAddressTypeId").append("<option distid='" + response[i].ContactAddressTypeID + "' value='" + response[i].ContactAddressTypeID + "'>" + response[i].ContactAddressType + "</option>");
                })
            }
        });
    }
    
    function GetCurrentAddress() {
        var ContactID = $scope.ContactID;
        $.ajax({
            type: "get",
            url: "/workplace/GetCurrentLoation",
            data: { ContactID: ContactID, WebsiteID: "9" },
            async: false,
            success: function (response) {
                //$("#AddressLine1").val(response[0].Address);

                if (response.length > 0) {
                    CurrentAddress = response[0].Address;
                    $("#PinCode").val(response[0].Pincode);
                    $("#AddCity").val(response[0].district_name);
                    $("#AddCity").attr("attrid", response[0].CityID);
                    $("#locality_name").val(response[0].locality_name);
                    $("#locality_name").attr("locality_id", response[0].LocalityID);

                    Latitute = response[0].latitude;
                    Longtitute = response[0].longitude;
                    initializeMap(Latitute, Longtitute, "mapid");
                }
                else {
                    GetLocation();
                }

            }
        })
    };

    function GetLocation() {
        var getPosition = {
            enableHighAccuracy: false,
            timeout: 9000,
            maximumAge: 0
        };

        function success(gotPosition) {
            var Latitude = gotPosition.coords.latitude;
            var Longitude = gotPosition.coords.longitude;
            $("#Latitude").val(Latitude);
            $("#Longitude").val(Longitude);
            $(".OpenMap").attr("Longitude", Longitude);
            $(".OpenMap").attr("Latitude", Latitude);

            initializeMap(Latitude, Longitude, "mapid");

        };

        function error(err) {
            console.warn(`ERROR(${err.code}): ${err.message}`);
        };

        navigator.geolocation.getCurrentPosition(success, error, getPosition);
    };

    
    function initializeMap(lat, long, mapid) {

        var mapOptions = {
            zoom: 14,
            center: new google.maps.LatLng(lat, long),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };
        setTimeout(function () {


            //map = new google.maps.Map(document.getElementById('mapPagePartialMap'),
            //    mapOptions);

            map = new google.maps.Map(document.getElementById(mapid),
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


        }, 3000)

    }
})