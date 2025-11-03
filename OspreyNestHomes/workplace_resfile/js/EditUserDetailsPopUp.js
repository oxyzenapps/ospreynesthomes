
app.controller("EditUserDetailsPopUps", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    //-------SaveCurrentCity------
    

        function urlParam(name) {
            var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
            if (results == null) {
                return null;
            }
            else {
                return decodeURI(results[1]) || 0;
            }
        }

        var ssn = $("#customer_applicant").val();
        var Contact_ID = urlParam("Contact_ID");
        $scope.UserContactID = Contact_ID;
    if (Contact_ID == ssn) {
        $scope.Mode = "Edit";

        
        //$rootScope.Edit_ProfileJson(Contact_ID);
        //Edit_ProfileJson(Contact_ID)
        }
    $rootScope.SkillOnLoad(Contact_ID);
    //$rootScope.GetSkillRating(urlParam("FeedChannelID"), "0", "0", urlParam("FeedChannelID"));

    

    //-------------------------SAVE RECOMMENDATION---------------
    $rootScope.EditGivenRecommendation = function () {
        var obj = this.x;

        
        var ReceiverFeedChannelID = obj.feedchannelid;
        var ReceiverFeedChannelTitle = obj.title;
        $scope.RecommendationReceiverFeedChannelID = ReceiverFeedChannelID;
        $scope.RecommendationReceiverFeedChannelTitle = ReceiverFeedChannelTitle;

        var GiverFeedChannelID = $("#user_FeedChannelID").val();
        GetWorkEducationRelationships(GiverFeedChannelID, ReceiverFeedChannelID);

        //---------------------------work detail-------------------------------

        $http.get("/workplace/GetEucationalDetails?FeedChannelID=" + ReceiverFeedChannelID + "&EducationID=0").then(function mySuccess(response) {
            $rootScope.RecommendEucationalList = $.parseJSON(response.data.ActionResult.result);
        });


        $http.get("/workplace/GetWorkDetails?FeedChannelID=" + ReceiverFeedChannelID).then(function mySuccess(response) {
            $rootScope.RecommendWorkList = $.parseJSON(response.data.ActionResult.result);
        });
        //---------------------------work detail-------------------------------
    }

    

    
    $rootScope.EditRequestRecommendPageSelection = function () {
        var obj = this.x;
        var GiverFeedChannelID = obj.feedchannelid;
        $scope.RequestRecommendationGiverFeedChannelID = obj.feedchannelid;
        $scope.RequestRecommendationGiverFeedChannelTitle = obj.title;

        var ReceiverFeedChannelID = $("#user_FeedChannelID").val();
        //var GiverFeedChannelID = urlParam("FeedChannelID");
        GetWorkEducationRelationships(GiverFeedChannelID, ReceiverFeedChannelID);


        var FeedChannelID = $("#user_FeedChannelID").val();


        //---------------------------work detail-------------------------------

        $http.get("/workplace/GetEucationalDetails?FeedChannelID=" + FeedChannelID + "&EducationID=0").then(function mySuccess(response) {
            $rootScope.RequestRecommendEucationalList = $.parseJSON(response.data.ActionResult.result);
        });


        $http.get("/workplace/GetWorkDetails?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $rootScope.RequestRecommendWorkList = $.parseJSON(response.data.ActionResult.result);
        });
        //---------------------------work detail-------------------------------


    }

    //-----------------OpenPopUpSearchUserRecommendation---------------

    $rootScope.CloseAddRequestARecommendationPopUp = function () {
        $("#AddRequestarecommendation_page").modal("close");
    }

    $rootScope.SearchUserRecommendationPopUp = function (RecommendationType) {
        //$scope.SearchUserRecommendationText = RecommendationText;
        $("#searchRequestarecommendation_page").attr("RecommendPopUpType", RecommendationType);
    }

    $(document).on("keyup", "#SearchUserForRecommendation", function (e) {
        var SearchString = $(this).val();
        var Posts = $(this).attr("posts");
        var FeedChannels = $(this).attr("FeedChannels");
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        if (SearchString.length >= 3) {
            $("#searchRequestarecommendation_page").addClass("bottomloader");
            get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");

            setTimeout(function () {
                $("#searchRequestarecommendation_page").removeClass("bottomloader");
            }, 1000);
           
        }
        
        e.stopImmediatePropagation();
    });

    $rootScope.OpenRecommendPopUpAfterSearch=function()
    {
        var obj = this.x;
        var FeedChannelID = obj.FeedChannel_ID;
        var FeedChannelTitle = obj.FeedChannelTitle;
        var RecommendationType = $("#searchRequestarecommendation_page").attr("RecommendPopUpType");
        if (RecommendationType == "AskForRecommendation") {
            $("#Requestarecommendation_page").modal("open");
            $rootScope.GetRequestRecommendPageSelection(FeedChannelID, FeedChannelTitle);
        }
        else if (RecommendationType == "GiveRecommendation") {
            $("#Recommend_page").modal("open");
            $rootScope.GetRecommendPageSelection(FeedChannelID, FeedChannelTitle);
        }
    }
    
    //-----------------OpenPopUpSearchUserRecommendation---------------

    //-----------------------Recommend-------------------

    $rootScope.GetRecommendPageSelection = function (ReceiverFeedChannelID, ReceiverFeedChannelTitle) {
        //var ReceiverFeedChannelID = urlParam("FeedChannelID");
        $scope.RecommendationReceiverFeedChannelID = ReceiverFeedChannelID;
        $scope.RecommendationReceiverFeedChannelTitle = ReceiverFeedChannelTitle;
        var GiverFeedChannelID = $("#user_FeedChannelID").val();
        GetWorkEducationRelationships(GiverFeedChannelID, ReceiverFeedChannelID);

        var FeedChannelID = urlParam("FeedChannelID");
        var ContactID = urlParam("ContactID");


        //---------------------------work detail-------------------------------

        $http.get("/workplace/GetEucationalDetails?FeedChannelID=" + FeedChannelID + "&EducationID=0").then(function mySuccess(response) {
            $rootScope.RecommendEucationalList = $.parseJSON(response.data.ActionResult.result);
        });


        $http.get("/workplace/GetWorkDetails?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $rootScope.RecommendWorkList = $.parseJSON(response.data.ActionResult.result);
        });
        //---------------------------work detail-------------------------------


    }

    function GetWorkEducationRelationships(GiverFeedChannelID, ReceiverFeedChannelID) {

        //var ReceiverFeedChannelID = urlParam("FeedChannelID");
        $http.get("/workplace/GetWorkEducationRelationships?GiverFeedChannelID=" + GiverFeedChannelID + "&ReceiverFeedChannelID=" + ReceiverFeedChannelID).then(function mySuccess(response) {
            $rootScope.WorkEducationRelationships = $.parseJSON(response.data.ActionResult.result);

        })
    }

    $rootScope.WriteRecommendation = function () {
        var ActionType = "Recommend";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        //var ReceiverFeedChannelID = urlParam("FeedChannelID");

        var FeedChannelID = $scope.RecommendationReceiverFeedChannelID;
        var WorkEducationRelationShipID = $("#Recommend_page_Relationship option:selected").val();
        var WorkEducationFeedID = $("#Recommend_page_Position option:selected").val();

        var GiverRelationshipText = "";
        var ReceiverRelationshipText = "";
        var RequestMessage = "";
        var RecommendationText = $("#WriteRecommendationDesc").val();
        var RecommendationStatusID = "1";

        insert_contact_recommendations(ActionType, LoginFeedChannelID, FeedChannelID, WorkEducationRelationShipID, WorkEducationFeedID, GiverRelationshipText, ReceiverRelationshipText, RequestMessage, RecommendationText, RecommendationStatusID);

    }

    //function insert_contact_recommendations(ActionType, LoginFeedChannelID, FeedChannelID, WorkEducationRelationShipID, WorkEducationFeedID, GiverRelationshipText, ReceiverRelationshipText, RequestMessage, RecommendationText, RecommendationStatusID) {
    //    $http.get("/workplace/ode_insert_contact_recommendations?ActionType=" + ActionType + "&LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&WorkEducationRelationShipID=" + WorkEducationRelationShipID + "&WorkEducationFeedID=" + WorkEducationFeedID + "&GiverRelationshipText=" + GiverRelationshipText + "&ReceiverRelationshipText = " + ReceiverRelationshipText + "&RequestMessage=" + RequestMessage + "&RecommendationText=" + RecommendationText + "&RecommendationStatusID=" + RecommendationStatusID).then(function mySuccess(response) {

    //    })
    //}
    //-----------------------Recommend-------------------

    //-----------------------Request Recommend-------------------
    $rootScope.GetRequestRecommendPageSelection = function (GiverFeedChannelID, GiverFeedChannelTitle) {
        $scope.RequestRecommendationGiverFeedChannelID = GiverFeedChannelID;
        $scope.RequestRecommendationGiverFeedChannelTitle = GiverFeedChannelTitle;

        var ReceiverFeedChannelID = $("#user_FeedChannelID").val();
        //var GiverFeedChannelID = urlParam("FeedChannelID");
        GetWorkEducationRelationships(GiverFeedChannelID, ReceiverFeedChannelID);


        var FeedChannelID = $("#user_FeedChannelID").val();


        //---------------------------work detail-------------------------------

        $http.get("/workplace/GetEucationalDetails?FeedChannelID=" + FeedChannelID + "&EducationID=0").then(function mySuccess(response) {
            $rootScope.RequestRecommendEucationalList = $.parseJSON(response.data.ActionResult.result);
        });


        $http.get("/workplace/GetWorkDetails?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $rootScope.RequestRecommendWorkList = $.parseJSON(response.data.ActionResult.result);
        });
        //---------------------------work detail-------------------------------


    }

    $rootScope.WriteRequestRecommendation = function () {
        var ActionType = "Request";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        //var FeedChannelID = urlParam("FeedChannelID");
        var FeedChannelID = $scope.RequestRecommendationGiverFeedChannelID;
        var WorkEducationRelationShipID = $("#RequestRecommend_page_Relationship option:selected").val();
        var WorkEducationFeedID = $("#RequestRecommend_page_Position option:selected").val();
        var GiverRelationshipText = "";
        var ReceiverRelationshipText = "";
        var RequestMessage = $("#WriteRequestRecommendationDesc").val();
        var RecommendationText = "";
        var RecommendationStatusID = "1";

        insert_contact_recommendations(ActionType, LoginFeedChannelID, FeedChannelID, WorkEducationRelationShipID, WorkEducationFeedID, GiverRelationshipText, ReceiverRelationshipText, RequestMessage, RecommendationText, RecommendationStatusID);

    }
    //-----------------------Request Recommend-------------------
    //-------------------------SAVE RECOMMENDATION---------------




    $rootScope.RecommendationPublishedShowTab = function (RecommendationStatusID, Action, TabId) {
        var ActionType = Action;
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        insert_contact_recommendations(ActionType, LoginFeedChannelID, "", "", "", "", "", "", "", RecommendationStatusID);
    }
    
    $rootScope.RecommendationShowTab = function ( Action, TabId) {
        var ActionType = Action;
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var RecommendationStatusID = "";
        var ssn = $("#customer_applicant").val();
        var Contact_ID = urlParam("Contact_ID");
        $scope.UserContactID = Contact_ID;
        $rootScope.LoginFeedChannelID = LoginFeedChannelID;

        if (ActionType == "Get Given" || ActionType == "Get Received") {
            if (Contact_ID == ssn) {
                $rootScope.CanEdit = "1";
                RecommendationStatusID = 0;

            }
            else {
                $rootScope.CanEdit = "0";
                RecommendationStatusID = 2;
            }
        }
        insert_contact_recommendations(ActionType, LoginFeedChannelID, "", "", "", "", "", "", "", RecommendationStatusID);
    }

    $rootScope.PublishRecommendation = function (RecommendedbyFeedChannelID) {
        var ActionType = "Publish";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        insert_contact_recommendations(ActionType, LoginFeedChannelID, RecommendedbyFeedChannelID, "", "", "", "", "", "", "");
    }

    function insert_contact_recommendations(ActionType, LoginFeedChannelID, FeedChannelID, WorkEducationRelationShipID, WorkEducationFeedID, GiverRelationshipText, ReceiverRelationshipText, RequestMessage, RecommendationText, RecommendationStatusID) {
        $rootScope.RecommendationReceivedList = [];
        $rootScope.RecommendationGivenList = [];

        $http.get("/workplace/ode_insert_contact_recommendations?ActionType=" + ActionType + "&LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&WorkEducationRelationShipID=" + WorkEducationRelationShipID + "&WorkEducationFeedID=" + WorkEducationFeedID + "&GiverRelationshipText=" + GiverRelationshipText + "&ReceiverRelationshipText = " + ReceiverRelationshipText + "&RequestMessage=" + RequestMessage + "&RecommendationText=" + RecommendationText + "&RecommendationStatusID=" + RecommendationStatusID).then(function mySuccess(response) {
            if (ActionType == "Recommend") {
                M.toast({ html: "Your save was successfull" }, 1000);
                $("#Recommend_page_Relationship").val(0);
                $("#Recommend_page_Position").val(0);
                $("#WriteRecommendationDesc").val("");
                $(".Recommend_page_RelationshipHtml").html("Please select");
                $(".Recommend_page_PositionHtml").html("Please select");
            }
            else if (ActionType == "Request") {
                M.toast({ html: "Your save was successfull" }, 1000);
                $("#RequestRecommend_page_Relationship").val(0);
                $("#RequestRecommend_page_Position").val(0);
                $("#WriteRequestRecommendationDesc").val("");
                $(".RequestRecommend_page_RelationshipHtml").html("Please select");
                $(".RequestRecommend_page_PositionHtml").html("Please select");

            }
            else if (ActionType == "Get Received") //--------show publish received-------------
            {
                $rootScope.RecommendationReceivedList  = JSON.parse(response.data.ActionResult.result);
            }
            else if (ActionType == "Get Given") {
                $rootScope.RecommendationGivenList = JSON.parse(response.data.ActionResult.result);
            }

            else if (ActionType == "Publish") {
                M.toast({ html: "Publish Successfully" });
                $rootScope.RecommendationShowTab("Get Received", "");
            }
            
            else if (ActionType == "Delete")//-----------------delete given------------
            {
                $(".DeleteGivenRecommendation").attr("FeedChannelId", "");
                M.toast({ html: "Record Deleted" });
                $("#RecommendationShowallGivengmore_popup").modal("close");
                $("#Confirmation_RecommendationDelete").modal("close");

                ActionType = "Get Given";
                RecommendationStatusID = "1";
                insert_contact_recommendations(ActionType, LoginFeedChannelID, "", "", "", "", "", "", "", RecommendationStatusID);
            }
            //else if (ActionType == "Get Given" && RecommendationStatusID == "1") {
            //    $rootScope.RecommendationRequests_tabList = JSON.parse(response.data.ActionResult.result);
            //}
        })
    }

    $rootScope.ShowDeleteGivenRecommendation=function(FeedChannelId)
    {
        $(".DeleteGivenRecommendation").attr("FeedChannelId", FeedChannelId);
    }

    $rootScope.CloseConfirmation_RecommendationDeletePopUp = function () {
        $("#Confirmation_RecommendationDelete").modal("close");
    }

    $rootScope.DeleteRecommendationData = function(Action)
    {
        var ActionType = Action;
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelId = $(".DeleteGivenRecommendation").attr("FeedChannelId");
        insert_contact_recommendations(ActionType, LoginFeedChannelID, FeedChannelId, "", "", "", "", "", "", "");
    }

    
        

    $scope.EditCurrentCity = function () {
        var visibilityid = $(".VisibiltyCurrentCity").attr("VisibilityID");

        if (visibilityid == 3) {
            $(".VisibiltyCurrentCity").html("Public");
        }
        else if (visibilityid == 4) {
            $(".VisibiltyCurrentCity").html("Friends");
        }
        else if (visibilityid == 7) {
            $(".VisibiltyCurrentCity").html("Only me");
        }
        };

        function GetFeedChannelID() {
            var ContactID = $scope.UserContactID;
            //$http.get("/web/GetFeedChannelID?ContactID=" + ContactID).then(function mySuccess(response) {
            //    gFeedChannelID = response.data;
            //});
            var FeedChannelID = "";

            if (ContactID != "null" && ContactID != undefined && ContactID != "") {
                $.ajax({
                    url: "/workplace/GetFeedChannelID",
                    type: 'POST',
                    data: { ssn: ContactID },
                    async: false,
                    success: function (response) {
                        gFeedChannelID = response;
                        FeedChannelID = response;
                    }
                });
            }

            return FeedChannelID;
        }

    $(document).on("click", "#SaveCurrentCity", function () {
        var ContactID = $scope.UserContactID;
        var CurrentCity = $("#CurrentCity").attr("AttrID");
        var VisibilityID = $(".VisibiltyCurrentCity").attr("VisibilityID");
        var FeedChannelID = GetFeedChannelID();
        var types = "Current City";

        $("#SaveCurrentCity").addClass("disabled");
        $("#addcurentcity").addClass("bottomloader");

        $.ajax({
            type: "GET",
            url: "/workplace/SaveCurrentCity",
            data: { ContactID: ContactID, CurrentCity: CurrentCity },
            async: false,
            success: function (response) {


                UpdateVisibilty(FeedChannelID, "", "", VisibilityID, types);
                //Edit_ProfileJson(ContactID);
                $rootScope.Edit_ProfileJson(ContactID);
                $rootScope.AboutAllInfoProfileDetail(ContactID);
                $("#SaveCurrentCity").removeClass("disabled");
                $("#addcurentcity").removeClass("bottomloader");
                $("#addcurentcity").modal("close");
                M.toast({ html: "Current City Added" });
                
            }
        })
    });

        function UpdateVisibilty(FeedChannelID, CustomListID, FriendFeedChannelID, VisibilityID, types, ContactAddressId) {
            if (ContactAddressId == "" || ContactAddressId == null || ContactAddressId == undefined) {
                ContactAddressId = "0";
            }

            $http.get("/workplace/UpdateVisibilty?FeedChannelID=" + FeedChannelID + "&CustomListID=" + CustomListID + "&FriendFeedChannelID=" + FriendFeedChannelID + "&VisibilityID=" + VisibilityID + "&types=" + types + "&ContactAddressId=" + ContactAddressId).then(function mySuccess(response) {
                var ContactID = $scope.UserContactID;
                $rootScope.Edit_ProfileJson(ContactID);
            });
        }

    $(document).on("click", ".Updatecurentcity", function () {
        var ContactID = $scope.UserContactID;

        $.ajax({
            url: "/workplace/GetCurrentCityID",
            type: 'get',
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                $("#UpdateCurrentCity").val(response[0].CurrentCity);
            }
        });
        $("#Updatecurentcity").modal("open");
    });

    $(document).on("click", "#updateCurrentCity", function () {
        var ContactID = $scope.UserContactID;
        var CurrentCityName = $("#UpdateCurrentCity").val();
        var CurrentCity = $("#UpdateCurrentCity").attr("AttrID");

        if (CurrentCityName == "") {
            M.toast({ html: "Enter Current City" });
            return false;
        }
        else {
            $.ajax({
                type: "GET",
                url: "/workplace/SaveCurrentCity",
                data: { ContactID: ContactID, CurrentCity: CurrentCity },
                async: false,
                success: function (response) {


                }
            })
            Geteditdetail();
        }


    });

    $(document).on("click", ".Deletecurentcity", function () {
        var ContactID = $scope.UserContactID;
        //var WebsiteID = GetParameterValues("WebsiteID");
        //var PrevPage = GetParameterValues("PrevPage");
        $.ajax({
            type: "GET",
            url: "/workplace/Deletecurentcity",
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                // window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=editpersonal";
                Geteditdetail();
            }
        })
    });

    //-------SaveCurrentCity------


        //------------------Hometown-------

        $scope.EditHometownCity = function () {
            var ContactID = $scope.UserContactID;
            $rootScope.Edit_ProfileJson(ContactID);
            var visibilityid = $(".VisibiltyHometownCity").attr("VisibilityID");

            if (visibilityid == 3) {
                $(".VisibiltyHometownCity").html("Public");
            }
            else if (visibilityid == 4) {
                $(".VisibiltyHometownCity").html("Friends");
            }
            else if (visibilityid == 7) {
                $(".VisibiltyHometownCity").html("Only me");
            }
        };


        $(document).on("click", "#SaveHometownCity", function () {
            var ContactID = $scope.UserContactID;
            var HometownCity = $("#HometownCity").attr("AttrID");

            SaveHometownCity(ContactID, HometownCity)

        });
        function SaveHometownCity(ContactID, HometownCity) {
            $http.get("/workplace/SaveHometownCity?ContactID=" + ContactID + "&HometownCity=" + HometownCity).then(function mySuccess(response) {


                var FeedChannelID = GetFeedChannelID();
                var VisibilityID = $(".VisibiltyHometownCity").attr("VisibilityID");
                var types = "Home City";
                UpdateVisibilty(FeedChannelID, "", "", VisibilityID, types);
                $rootScope.Edit_ProfileJson(ContactID);
                $rootScope.AboutAllInfoProfileDetail(ContactID);

                $("#addhometown").modal("close");
                M.toast({ html: "Hometown City Added" });
            });

            $rootScope.Edit_ProfileJson(ContactID);
        }
    //------------------Hometown-------

        $(document).on("click", ".CityModal", function () {
        var From = $(this).attr("From");
        $("#CityAttr").attr("From", From);
    });

    $(document).on("keyup", ".SearchLocation_search", function () {
        var SearchString = $(this).val();
        if (SearchString.length >= 3) {
            $http.get("/workplace/ode_get_location_search?SearchString=" + SearchString).then(function mySuccess(response) {
                $rootScope.location_search = response.data;
            });
        }

    });

    $(document).on("keyup", "#CompanyName", function () {
        if ($(this).val().trim() != "") {
            $(".selectuserul").show();
            //if ($(this).val().trim().length > 2) {
            //    search_Company($(this).val().trim());
            //}
        }
        else {
            $(".selectuserul").hide();
        }

    });

    $(document).on("click", ".selectuser", function () {
        var Company_ID = $(this).attr("Company_ID");
        var CompanyName = $(this).attr("CompanyName");
        var PageFeedChannelID = $(this).attr("PageFeedChannelID");
        $(".selectuserul").hide();
        $("#CompanyName").val(CompanyName);
        $("#CompanyName").attr("Company_ID", Company_ID);
        //$("#CompanyName").attr("PageFeedChannelID", PageFeedChannelID);
    });

    function search_Company(CompanyFilterName) {
        $http.get("/workplace/GetCompanyName?CompanyFilterName=" + CompanyFilterName).then(function mySuccess(response) {
            $scope.search_Company = response.data;

        });
    }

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

    //----------------basic detail----------------------
    $(document).on("click", ".Editname", function () {
        var ContactID = $scope.UserContactID;
        var Email = "";
        var Name = "";
        var mobile_no = "";
        var FeedChannelID = GetFeedChannelID();

        $.ajax({
            url: "/workplace/GetUpdateUserEmail",
            type: 'get',
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                $("#Email").val(response[0].Email);
                $("#Name").val(response[0].title);
                $("#mobile_no").val(response[0].mobile_no);

                var Gender = response[0].Gender;
                var GenderID = response[0].GenderID;
                var salutation = response[0].salutation;
                var LanguageId = response[0].Languageid;
                var Languages = response[0].Languages;

                $("#editprofleLanguage").val(response[0].Languages);
                $("#editprofleLanguage").attr("languageid", LanguageId);

                $(".GenderHtml").html(response[0].Gender);

                $(".salutationRB").find("option[value='" + salutation + "']").attr("selected", "selected");
                $(".SalutationHtml").html(response[0].salutation);
                //$(".salutationRB[value='" + salutation + "']").prop("checked", true);

                Showgenderandorientation(LanguageId);

                setTimeout(function () {
                    $("#Gender").find("option[value=" + GenderID + "]").attr("selected", "selected");
                }, 1000);




                $("#Gender").formSelect();
                $(".salutationRB").formSelect();
            }
        });
        $("#Addname").modal("open");
    });

    function Showgenderandorientation(LanguageID) {
        $http.get("/workplace/Showgenderandorientation?LanguageID=" + LanguageID).then(function mySuccess(response) {
            $scope.Showgenderandorientation = response.data;
        });

    }
    $(document).on("click",".GetWhatsAppQRCode",function(){
        var instance_id="";
        
        var ContactID = $scope.UserContactID;
        var FeedChannelID = GetFeedChannelID();
        $.ajax({
            type: "GET",
            url: "/workplace/CreateInstance",
            async: false,
            success: function (response) {
                instance_id = $.parseJSON(response).instance_id;
            }

        });
        ode_insert_get_application_user_keys("12", ContactID, FeedChannelID, instance_id, "","");
        $.ajax({
            type:"GET",
            url:"/workplace/SetZiperWebhook",
            data:{InstanceID:instance_id},
            async:false,
            success:function(response){

            }
        })

        $.ajax({
            type: "GET",
            url: "/workplace/GetQRCode",
            data: { InstanceID: instance_id },
            async: false,
            success: function (response) {
                var img = $.parseJSON(response).base64;
                $(".WhatsAppQRCode").attr("src", img);
                $(".WhatsAppQRCode").attr("instance_id", instance_id);
            }

        });
    });

    $(document).on("click", "#Savename", function () {
        var Name = $("#Name").val().trim();
        var Email = $("#Email").val();
        var Gender = $("#Gender option:selected").text();
        var GenderId = $("#Gender option:selected").val();
        var salutation = $(".salutationRB option:selected").val();
        //var salutation = $(".salutationRB:checked").attr("value");

        var LanguageId = $("#editprofleLanguage").attr("languageid");

        var CountryCode = $("#editprofile_CountryCode option:selected").val();
        var mobile_no = $("#mobile_no").val();
        var ContactID = $scope.UserContactID;
        var FeedChannelID = GetFeedChannelID();
        var AddBiodata = $("#AddBiodata").val();
        //var WebsiteID = GetParameterValues("WebsiteID");
        //var PrevPage = GetParameterValues("PrevPage");
        if (salutation == "Mr") {
            if (Gender == "Man") { }
            else {
                M.toast({ html: "Select Gender and Salutation Carefully" });
                return false;
            }
        }
        else if (salutation == "Ms" || salutation == "Mrs") {
            if (Gender == "Woman") { }
            else {
                M.toast({ html: "Select Gender and Salutation Carefully" });
                return false;
            }
        }
        if (Name == "" || Name == undefined || Name == null) {
            M.toast({ html: "Enter Person name" });
            //alert("enter Person name");
            return false;
        }

        else if (Email == "" || Email == undefined || Email == null) {
            M.toast({ html: "Enter Email" });
            //alert("enter Email ");
            return false;
        }
        else if (mobile_no == "" || mobile_no == undefined || mobile_no == null) {
            M.toast({ html: "Enter Mobile No." });
            //alert("enter Email ");
            return false;
        }
        else {
            var instance_id=$(".WhatsAppQRCode").attr("instance_id");
            if(!instance_id){
                instance_id="";
            }
            $.ajax({
                url: "/workplace/UpdateUserEmail",
                type: 'POST',
                data: { ContactID: ContactID, Gender: Gender, GenderId: GenderId,
                    salutation: salutation, Email: Email, mobile_no: mobile_no, 
                    Name: Name, CountryCode: CountryCode, FeedChannelID: FeedChannelID, 
                    AddBiodata: AddBiodata, LanguageID: LanguageId },
                async: false,
                success: function (response) {
                    //ode_insert_get_application_user_keys("12", ContactID, FeedChannelID, instance_id, "ad1ec3672bc8b6fab5127092cf0342e5","");
                    $rootScope.Edit_ProfileJson(ContactID);
                    $rootScope.AboutAllInfoProfileDetail(ContactID);
                    M.toast({ html: "Record Added" });
                    $("#Addname").modal("close");
                    //  window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage;
                    // window.location.reload();
                }
            });
        }
    });
    function ode_insert_get_application_user_keys(ApplicationID, ContactID, FeedChannelID, AuthKey, Token,Status){
        $.ajax({
            type:"GET",
            url:"/workplace/ode_insert_get_application_user_keys",
            data:{ApplicationID:ApplicationID, ContactID:ContactID, FeedChannelID:FeedChannelID, AuthKey:AuthKey, Token:Token,Status:Status},
            async:false,
            success:function(respons){

            }
        })
    }
    //----------------basic detail----------------------


    //----------------------dob------------------------------------
    $(document).on("click", ".appenddata", function () {
        var Minutes = "";
        var Seconds = "";
        var BirthHours = "";
        var BirthDate = "";
        var BirthYear = "";

        var options = '';
        for (i = 0; i <= 59; i++) {
            Minutes += '<option value="' + i + '">' + i + '</option>';
            Seconds += '<option value="' + i + '">' + i + '</option>';

        }
        for (l = 1; l <= 24; l++) {
            BirthHours += '<option value="' + l + '">' + l + '</option>';
        }
        $("#BirthHours").append(BirthHours);
        for (j = 1; j <= 31; j++) {
            BirthDate += '<option value="' + j + '">' + j + '</option>';
        }
        for (k = 1950; k <= 2020; k++) {
            BirthYear += '<option value="' + k + '">' + k + '</option>';
        }
        $("#BirthYear").append(BirthYear);
        $("#BirthDate").append(BirthDate);
        $("#Minutes").append(Minutes);
        $("#Seconds").append(Seconds);
        ///-------

        var ContactID = $scope.UserContactID;
        GetFeedChannelID();
        $.ajax({
            url: "/workplace/GetUpdateContactBirthDetails",
            type: 'POST',
            data: {
                FeedchannelID: gFeedChannelID, ContactID: ContactID
            },
            async: false,
            success: function (response) {

                var TimeZone = response[0].TimeZone;
                $("#TimeZone").val(TimeZone);
                var Longitude = response[0].Longitude;
                var Latitude = response[0].Latitude;
                $("#LongitudeGoogle").val(Longitude);
                $("#LatitudeGoogle").val(Latitude);
                var CityName = response[0].City;
                $("#CityNameGoogle").val(CityName);
                var DoB = response[0].DoBTime;
                DoB = DoB.split(" ");

                //-------------------DOB------------
                var DoBDate = DoB[0];
                DoBDate = DoBDate.split("/");
                var DobDay = DoBDate[1];
                var DobMonth = DoBDate[0];
                var DobYear = DoBDate[2];

                $("#BirthDate").val(DobDay);
                $('#BirthDate').siblings().find(".select-in-data").html(DobDay);

                $("#BirthMonth").val(DobMonth);
                $('#BirthMonth').siblings().find(".select-in-data").html(DobMonth);

                $("#BirthYear").val(DobYear);
                $('#BirthYear').siblings().find(".select-in-data").html(DobYear);
                //-------------------DOB------------


                //-------------------Time------------

                var DoBTime = DoB[1];
                DoBTime = DoBTime.split(":");
                var TimeHr = parseInt(DoBTime[0]);
                var TimeMin = parseInt(DoBTime[1]);
                var Timesec = parseInt(DoBTime[2]);


                $("#BirthHours").val(TimeHr);
                $('#BirthHours').siblings().find(".select-in-data").html(TimeHr);

                $("#Minutes").val(TimeMin);
                $('#Minutes').siblings().find(".select-in-data").html(TimeMin);

                $("#Seconds").val(Timesec);
                $('#Seconds').siblings().find(".select-in-data").html(Timesec);
                //-------------------Time------------


            }
        });
    });
    $(document).on("change", "#Seconds", function () {
        toTimestamp(1965, 7, 12, 10, 10, 10);
        //var dateString = '17-09-2013 10:08',
        //    dateTimeParts = dateString.split(' '),
        //    timeParts = dateTimeParts[1].split(':'),
        //    dateParts = dateTimeParts[0].split('-'),
        //    date;

        //date = new Date(dateParts[2], parseInt(dateParts[1], 10) - 1, dateParts[0], timeParts[0], timeParts[1]);

        //var timestamp=console.log(date.getTime()); //1379426880000
        //var Date = console.log(date); //Tue Sep 17 2013 10:08:00 GMT-0400
    });

    function toTimestamp(year, month, day, hour, minute, second) {
        var datum = new Date(Date.UTC(year, month - 1, day, hour, minute, second));
        var data = datum.getTime() / 1000;

    }

    $(document).on("click", ".setNearByPlace", function () {

        var Address = $(this).attr("Address");
        var Longitude = $(this).attr("Longitude");
        var Latitude = $(this).attr("Latitude");
        var PlaceName = $(this).attr("PlaceName");
        var place_id = $(this).attr("place_id");

        //var City = $(this).attr("cityname");
        //var City = Address.split(",");
        //City = City[City.length - 1].trim();
        //Address = PlaceName + "," + Address;
        $("#LocationAutoComplete").attr("Latitude", Latitude);
        $("#LocationAutoComplete").attr("Longitude", Longitude);

        $("#Latitude").val(Latitude);
        $("#Longitude").val(Longitude);

        $("#LocationAutoComplete").attr("Address", Address);
        $("#LocationAutoComplete").attr("place_id", place_id);
        $("#LocationAutoComplete").val(PlaceName);
        //Address = Address.split(",");
        //Address = Address[Address.length - 1];
        var cityname = PlaceName.split(",");
        cityname = cityname[cityname.length - 1];
        $("#CityNameGoogle").attr("place_id", place_id);
        $("#CityNameGoogle").attr("PlaceName", PlaceName);
        $("#CityNameGoogle").html(cityname);
        $("#CityNameGoogle").val(cityname);
        $("#LongitudeGoogle").html(Longitude);
        $("#LongitudeGoogle").val(Longitude);
        $("#LatitudeGoogle").html(Latitude);
        $("#LatitudeGoogle").val(Latitude);

        $(".enable-valid-me").addClass("enable-valid-enable");
        //GetLocation();
        var ContactID = $scope.UserContactID;
        //var WebsiteID = GetParameterValues("WebsiteID");
        ode_Insert_Contact_CurrentLocation(place_id, ContactID, "9");
        //GetCityLocalityIdByAdd(Address);
    });
    var GCityId = "";
    var GLocalityID = "";

    function ode_Insert_Contact_CurrentLocation(PlaceID, ContactID, WebsiteID) {
        if (WebsiteID == "" || WebsiteID == undefined) {
            WebsiteID == "9";
        }
        $http.get("/workplace/ode_Insert_Contact_CurrentLocation?PlaceID=" + PlaceID + "&ContactID=" + ContactID + "&WebsiteID=" + WebsiteID).then(function mySuccess(response) {
            GCityId = response.data.CityID;
            GLocalityID = response.data.LocalityID;
        });
    }

    $(document).on("click", "#SaveBirthDetails", function () {
        var BirthDate = $("#BirthDate option:selected").val();
        if (BirthDate.length == "1") {
            BirthDate = "0" + BirthDate;
        }
        var BirthMonth = $("#BirthMonth option:selected").val();
        if (BirthMonth == "01" || BirthMonth == "03" || BirthMonth == "05" || BirthMonth == "07" || BirthMonth == "08" || BirthMonth == "10" || BirthMonth == "12") {
            if (BirthDate == "31") {
                M.toast({ html: "Choose Correct Date" });
                return false;
            }
        }
        var BirthYear = $("#BirthYear option:selected").val();
        var BirthHours = $("#BirthHours option:selected").val();
        if (BirthHours.length == 1) {
            BirthHours = "0" + BirthHours;
        }
        var Minutes = $("#Minutes option:selected").val();
        if (Minutes.length == 1) {
            Minutes = "0" + Minutes;
        }
        var Seconds = $("#Seconds option:selected").val();
        if (Seconds.length == 1) {
            Seconds = "0" + Seconds;
        }
        var DOBTime = BirthYear + '-' + BirthMonth + '-' + BirthDate + ' ' + BirthHours + ':' + Minutes + ':' + Seconds;

        if (DOBTime.indexOf("DD") != -1 || DOBTime.indexOf("MM") != -1 || DOBTime.indexOf("YY") != -1 || DOBTime.indexOf("HH") != -1 || DOBTime.indexOf("MIN") != -1 || DOBTime.indexOf("SEC") != -1) {
            DOBTime = $(".DateOfBirthSet").attr("DateOfBirthSet");
        }
        var CityName = $("#CityNameGoogle").val();
        var Longitude = $("#LongitudeGoogle").val();
        var Latitude = $("#LatitudeGoogle").val();
        var googlePlaceID = $("#CityNameGoogle").attr("place_id");
        var FeedVisibilityID = "3";
        var TimeZone = $("#TimeZone").val();
        GetFeedChannelID();
        var ContactID = $scope.UserContactID;
        //var WebsiteID = GetParameterValues("WebsiteID");
        //ode_Insert_Contact_CurrentLocation(googlePlaceID, ContactID, WebsiteID);
        $.ajax({
            url: "/workplace/UpdateContactBirthDetails",
            type: 'POST',
            data: {
                FeedchannelID: gFeedChannelID, DOBTime: DOBTime, ContactID: ContactID, CityID: GCityId,
                LocalityID: GLocalityID, googlePlaceID: googlePlaceID, Longitude: Longitude, Latitude: Latitude, FeedVisibilityID: FeedVisibilityID, TimeZone: TimeZone
            },
            async: false,
            success: function (response) {
                M.toast({ html: "DOB Updated!!" });
                $("#dateofbirth").modal("close");

                $rootScope.Edit_ProfileJson(ContactID);
                $rootScope.AboutAllInfoProfileDetail(ContactID);
            }
        });
    });
    //----------------------dob------------------------------------


    //---------------------languages-----------------------

    $(document).on("click", ".GetContactLanguages", function () {
        
        $rootScope.GetContactLanguages();
        
    });

    $(document).on("click", ".SaveAllContact", function () {
        var ContactID = $scope.UserContactID;
        //var WebsiteID = GetParameterValues("WebsiteID");
        //var PrevPage = GetParameterValues("PrevPage");
        var ContactFeedchannelID = GetFeedChannelID();
        $(".GetAllLanguages").each(function (i) {
            var languageid = $(this).attr("languageid");
            var AddSpeak = $("#" + languageid + "-AddSpeak:checked").length;
            var AddRead = $("#" + languageid + "-AddRead:checked").length;
            var Addwrite = $("#" + languageid + "-Addwrite:checked").length;

            $.ajax({
                type: "GET",
                url: "/workplace/SaveContactLanguages",
                data: { ContactFeedchannelID: ContactFeedchannelID, Languageid: languageid, Speak: AddSpeak, Read: AddRead, write: Addwrite },
                async: false,
                success: function (response) {
                    

                }
            })
        });

        $rootScope.Edit_ProfileJson(ContactID);
        $rootScope.AboutAllInfoProfileDetail(ContactID);
        M.toast({ html: "Languages Updated" });
        $("#addlanguages").modal("close");

        
        //  window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=editpersonal";
    });
    //---------------------languages-----------------------

    //-----------------------relationship-------------------

    GetFamilyRelation();
    function GetFamilyRelation() {
        $.ajax({
            type: "Get",
            url: "/workplace/GetFamilyReltions",
            data: {},
            success: function (response) {
                $(".FamilyMemberStatusId").html(" ");
                //  $("#RelationShipStatus").html(" ");
                $.each(response, function (i) {
                    $(".FamilyMemberStatusId").append("<option RelationshipID='" + response[i].RelationshipID + "' value='" + response[i].RelationshipDescription + "'>" + response[i].RelationshipDescription + "</option>");
                    //$("#RelationShipStatus").append("<option RelationShipStatusID='" + response[i].RelationshipstatusID + "' value='" + response[i].RelationshipstatusID + "'>" + response[i].RelationshipStatus + "</option>");
                })
            }
        });
    }
    GetRelationshipStatus();
    function GetRelationshipStatus() {
        $.ajax({
            type: "Get",
            url: "/workplace/GetRelationshipStatus",
            data: {},
            success: function (response) {
                $(".RelationShipStatusID").html(" ");
                $("#RelationShipStatus").html(" ");
                $.each(response, function (i) {
                    $(".RelationShipStatusID").append("<option RelationShipStatusID='" + response[i].RelationshipstatusID + "' value='" + response[i].RelationshipstatusID + "'>" + response[i].RelationshipStatus + "</option>");
                    //$("#RelationShipStatus").append("<option RelationShipStatusID='" + response[i].RelationshipstatusID + "' value='" + response[i].RelationshipstatusID + "'>" + response[i].RelationshipStatus + "</option>");
                })
            }
        });
    }


    $("#AnniversaryDate").hide();
    $(document).on("change", "#RelationShipStatus", function () {
        if ($(this).val() == 4 || $(this).val() == 6) {
            $("#NameofPerson").show();
            $("#AnniversaryDate").show();
            $("#AnniversaryDate").attr("placeholder", "Since");
        }
        if ($(this).val() == 2) {
            $("#NameofPerson").show();
            $("#AnniversaryDate").show();
            $("#AnniversaryDate").attr("placeholder", "AnniversaryDate");
        }
        if ($(this).val() == 1 || $(this).val() == 3 || $(this).val() == 5 || $(this).val() == 7 || $(this).val() == 8 || $(this).val() == 9 || $(this).val() == 10 || $(this).val() == 11 || $(this).val() == 12) {
            $("#NameofPerson").hide();
            $("#AnniversaryDate").hide();
            $("#NameofPerson").val("");
            $("#AnniversaryDate").val("");
        }
    });

    $(document).on("click", ".EditRelationship", function () {
        var ContactID = urlParam("ContactID");
        var ContactFeedChannelID = GetFeedChannelID();
        $.ajax({
            type: "GET",
            url: "/workplace/GetContactRelationships",
            data: { ContactFeedChannelID: ContactFeedChannelID },
            async: false,
            success: function (response) {

                if (response.length > 0) {
                    //$("#RelationShipStatus").val(response[0].ContactRelationshipStatusID);
                    $("#RelationShipStatus option[relationshipstatusid=" + response[0].ContactRelationshipStatusID + "]").attr("selected", "selected");
                    $("#RelationShipStatus").siblings().find(".select-in-data").html($("#RelationShipStatus option:selected").text());
                    RelationShipStatusIDs = response[0].ContactRelationshipStatusID;
                    //$("#NameofPerson").val(response[0].NameofPerson);

                    $("#NameoftheMember").val(response[0].NameofPerson);
                    $(".GetMemberList").html(response[0].NameofPerson);

                    if (RelationShipStatusIDs == 4 || RelationShipStatusIDs == 6 || RelationShipStatusIDs == 2) {
                        $("#NameofPerson").show();
                        $("#AnniversaryDate").show();
                        search_Friends(response[0].NameofPerson);
                    }

                    var Anniversary = response[0].AnniversaryDate.split(" ");
                    var AnniversaryDate = Anniversary[0].split("-");
                    var AnniversaryMonth = AnniversaryDate[1];
                    var AnniversaryDay = AnniversaryDate[0];
                    var AnniversaryYear = AnniversaryDate[2];

                    const date = new Date(AnniversaryYear, AnniversaryMonth, AnniversaryDay);  // 2009-11-10
                    const AnniversaryMonthName = date.toLocaleString('default', { month: 'short' });


                    $("#AnniversaryDate").val(AnniversaryMonthName + " " + AnniversaryDay + ", " + AnniversaryYear);
                    $("#VisibilityID").val(response[0].VisibilityID);

                    //RelationshipwithContactIDs = response[0].RelationshipwithContactID;
                    RelationshipwithContactIDs = response[0].RelationshipWithFeedChannelID;
                }
            }
        })
        $("#relationship").modal("open");
    });

    $(document).on("click", "#SaveRelationShipStatus", function () {
        //var NameofPerson = $("#NameofPerson").val();
        //var RelationshipwithContactID = $(".selectuser[full_name='" + NameofPerson + "']").attr("ContactID");
        //var RelationshipWithFeedChannelID = $(".selectuser[full_name='" + NameofPerson + "']").attr("FriendFeedChannelID");

        var NameofPerson = $(".GetMemberList").html();
        var RelationshipwithContactID = $(".GetMemberList").attr("ContactID");
        var RelationshipWithFeedChannelID = $(".GetMemberList").attr("RelatedFeedChannelID");

        if (RelationshipwithContactID == undefined) {
            RelationshipwithContactID = "";
        }
        //var RelationshipwithContactID = $(".RelationshipwithContactID").val();
        var RelationshipStatusID = $(".RelationShipStatusID").val();
        // var VisibilityID = $("#VisibilityID").val();
        var VisibilityID = PrivacyID;
        //  var visibilityid = PrivacyID;

        if (VisibilityID == null || VisibilityID == "" || VisibilityID == undefined) {
            VisibilityID = 3;
        }
        var AnniversaryDate = $("#AnniversaryDate").val();

        if (AnniversaryDate.indexOf("undefined") > -1) {
            AnniversaryDate = "";
        }
        var ContactID = $scope.UserContactID;
        var ContactFeedChannelID = GetFeedChannelID();


        var WebsiteID = urlParam("WebsiteID");
        var PrevPage = urlParam("PrevPage");
        if (RelationshipStatusID == "" || RelationshipStatusID == undefined || RelationshipStatusID == null) {
            M.toast({ html: "Select Relationship Status" });
            return false;
        }
        else {

            $.ajax({
                url: "/workplace/Save_ContactRelationships",
                type: 'POST',
                data: { ContactFeedChannelID: ContactFeedChannelID, NameofPerson: NameofPerson, RelationshipwithContactID: RelationshipwithContactID, RelationshipStatusID: RelationshipStatusID, VisibilityID: VisibilityID, AnniversaryDate: AnniversaryDate, RelationshipWithFeedChannelID: RelationshipWithFeedChannelID },
                async: false,
                success: function (response) {

                    $("#NameoftheMember").val("");
                    $(".GetMemberList").attr("ContactID", "");
                    $(".GetMemberList").attr("RelatedFeedChannelID", "");
                    $(".GetMemberList").html("Enter Name of Person");

                    $("#relationship").modal("close");
                    $rootScope.Edit_ProfileJson(ContactID);
                    $rootScope.AboutAllInfoProfileDetail(ContactID);
                    M.toast({ html: "Relationship Updated" });
                    
                    //$("#NameofPerson").val("");
                    //$("#AnniversaryDate").val("");
                    //$("#RelationshipStatusID").val("");
                    //Geteditdetail();
                }
            });
        }
    });

    //-----------------------relationship-------------------


    search_Friends("");

    function search_Friends(SearchString) {
        var ContactID = $scope.UserContactID;
        var WebsiteID = "9";

        $http.get("/workplace/RelationshipwithContactID?WebsiteID=" + WebsiteID + "&ContactID=" + ContactID + "&SearchString=" + SearchString).then(function mySuccess(response) {
            $scope.search_Friends = response.data;

        });
        //$http.get("/workplace/RelationshipwithContactID?WebsiteID=" + GetParameterValues("WebsiteID") + "&ContactID=" + ContactID + "&SearchString=" + SearchString).then(function mySuccess(response) {
        //    $scope.search_Friends = response.data;

        //});
    }

    var PrivacyID = "";
    $(document).on("click", ".Visibilty", function () {
        PrivacyID = $(this).attr("PrivacyID");
        if (PrivacyID == 3) {
            $(".VisiblityName").html("Public");
            $(".UpdateVisiblityName").html("Public");
            $(".VisibiltyFamilyMember").html("Public");
            $(".VisibiltyFamilyMember").attr("VisibilityID", PrivacyID);
            $(".VisibiltyRelationship").html("Public");
            $(".VisibiltyRelationship").attr("VisibilityID", PrivacyID);
            $(".VisibiltyCustomMember").html("Public");
            $(".VisibiltyCustomMember").attr("VisibilityID", PrivacyID);
            $(".VisibiltyWork").html("Public");
            $(".VisibiltyWork").attr("VisibilityID", PrivacyID);
            $(".VisibiltyPoliticalViews").html("Public");
            $(".VisibiltyPoliticalViews").attr("VisibilityID", PrivacyID);
            $(".VisibiltyReligiousViews").html("Public");
            $(".VisibiltyReligiousViews").attr("VisibilityID", PrivacyID);
            $(".VisibiltyCurrentCity").html("Public");
            $(".VisibiltyCurrentCity").attr("VisibilityID", PrivacyID);
            $(".VisibiltyHometownCity").html("Public");
            $(".VisibiltyHometownCity").attr("VisibilityID", PrivacyID);


        }
        else if (PrivacyID == 4) {
            $(".VisiblityName").html("Friends");
            $(".UpdateVisiblityName").html("Friends");
            $(".VisibiltyFamilyMember").html("Friends");
            $(".VisibiltyFamilyMember").attr("VisibilityID", PrivacyID);
            $(".VisibiltyRelationship").html("Friends");
            $(".VisibiltyRelationship").attr("VisibilityID", PrivacyID);
            $(".VisibiltyCustomMember").html("Friends");
            $(".VisibiltyCustomMember").attr("VisibilityID", PrivacyID);
            $(".VisibiltyWork").html("Friends");
            $(".VisibiltyWork").attr("VisibilityID", PrivacyID);
            $(".VisibiltyPoliticalViews").html("Friends");
            $(".VisibiltyPoliticalViews").attr("VisibilityID", PrivacyID);
            $(".VisibiltyReligiousViews").html("Friends");
            $(".VisibiltyReligiousViews").attr("VisibilityID", PrivacyID);
            $(".VisibiltyCurrentCity").html("Friends");
            $(".VisibiltyCurrentCity").attr("VisibilityID", PrivacyID);
            $(".VisibiltyHometownCity").html("Friends");
            $(".VisibiltyHometownCity").attr("VisibilityID", PrivacyID);

        }
        else if (PrivacyID == 7) {
            $(".VisiblityName").html("Only me");
            $(".UpdateVisiblityName").html("Only me");
            $(".VisibiltyFamilyMember").html("Only me");
            $(".VisibiltyFamilyMember").attr("VisibilityID", PrivacyID);
            $(".VisibiltyRelationship").html("Only me");
            $(".VisibiltyRelationship").attr("VisibilityID", PrivacyID);
            $(".VisibiltyCustomMember").html("Only me");
            $(".VisibiltyCustomMember").attr("VisibilityID", PrivacyID);
            $(".VisibiltyWork").html("Only me");
            $(".VisibiltyWork").attr("VisibilityID", PrivacyID);
            $(".VisibiltyPoliticalViews").html("Only me");
            $(".VisibiltyPoliticalViews").attr("VisibilityID", PrivacyID);
            $(".VisibiltyReligiousViews").html("Only me");
            $(".VisibiltyReligiousViews").attr("VisibilityID", PrivacyID);
            $(".VisibiltyCurrentCity").html("Only me");
            $(".VisibiltyCurrentCity").attr("VisibilityID", PrivacyID);
            $(".VisibiltyHometownCity").html("Only me");
            $(".VisibiltyHometownCity").attr("VisibilityID", PrivacyID);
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


        var ContactID = $(this).attr("ContactID");
        var full_name = $(this).attr("full_name");
        var FriendFeedChannelID = $(this).attr("FriendFeedChannelID");
        $(".selectuserulFamily").hide();
        $("#NameoftheMember").val(full_name);
        $(".GetMemberList").attr("ContactID", ContactID);
        $(".GetMemberList").attr("RelatedFeedChannelID", FriendFeedChannelID);

        $('#NameofPerson_list_page').modal("close");

        $(".GetMemberList").html(full_name);

        var Company_ID = $(this).attr("Company_ID");
        var CompanyName = $(this).attr("CompanyName");
        var PageFeedChannelID = $(this).attr("PageFeedChannelID");
        $(".selectuserul").hide();
        $("#CompanyName").val(CompanyName);
        $("#CompanyName").attr("Company_ID", Company_ID);




        $("#CustomListMember").val(full_name);
        $("#CustomListMember").attr("ContactID", ContactID);
        $("#CustomListMember").attr("FriendFeedChannelID", FriendFeedChannelID);
    });
    $(document).on("keyup", "#NameofPerson", function () {
        if ($(this).val().trim() != "") {
            $(".selectuserul").show();
        }
        if ($(this).val().trim().length >= 3) {
            var SearchString = $(this).val().trim();
            search_Friends(SearchString);
        }
        else if ($(this).val().trim().length == 0) {
            search_Friends("");
        }
    })

    $(document).on("click", ".selectuserFamily", function () {
        
    });
    


    //-------search Member List-------------
    $(document).on("keyup", "#NameoftheMember", function () {
        if ($(this).val().trim() != "") {
            $(".selectuserulFamily").show();
        }
        if ($(this).val().trim().length >= 3) {
            var SearchString = $(this).val().trim();
            search_Friends(SearchString);
        }
        else if ($(this).val().trim().length == 0) {
            search_Friends("");
        }
    });

    $(document).on("click", ".selectuser", function () {
        var ContactID = $(this).attr("ContactID");
        var full_name = $(this).attr("full_name");
        var FriendFeedChannelID = $(this).attr("FriendFeedChannelID");
        $(".selectuserulFamily").hide();
        $("#NameoftheMember").val(full_name);
        $(".GetMemberList").attr("ContactID", ContactID);
        $(".GetMemberList").attr("RelatedFeedChannelID", FriendFeedChannelID);

        $('#NameofPerson_list_page').modal("close");

        $(".GetMemberList").html(full_name);

    });

    $(document).on("click", ".GetMemberList", function () {
        $(".GetMemberList").html("Enter Name of Person");
        $("#NameoftheMember").val("");
        $("#NameoftheMember").attr("ContactID", "");
        $("#NameoftheMember").attr("RelatedFeedChannelID", "");
    });
    //-------search Member List-------------



    //-----------------followers--------------
    $(document).on("click", ".ShowAllFollowers", function (e) {
        var FeedChannelID = $(this).attr("feedchannelid");
        var PageID = "1";
        $("#showallfollowersonscroll").addClass("bottomloader");
        BindAllFollowers(FeedChannelID, PageID);

    });

    function BindAllFollowers(FeedChannelID, PageID) {

        $http.get("/workplace/Getallfallowers?FeedChannelID=" + FeedChannelID + "&PageID=" + PageID).then(function mySuccess(response) {
            if (PageID == 1) {
                refreshsuggested = 0;
                var Data = JSON.parse(response.data.ActionResult.result[0]);
                $scope.showallfollowers = Data.table2

            }
            else {
                var Data = JSON.parse(response.data.ActionResult.result[0]);

                refreshsuggested = 0;
                $scope.showallfollowers = $scope.showallfollowers.concat(Data.table2);
                $("#showallfollowers").attr("PageNo", PageID);
            }
            setTimeout(function () {
                $("#showallfollowersonscroll").removeClass("bottomloader");
            }, 1000)
        })

    }

    $("#showallfollowers").scroll(function (e) {


        if ($("#showallfollowers").hasClass("open")) {

            var windowheight = $(this).height();
            var documentheight = $(this).find("#showallfollowersonscroll").height();
            var scrolltop = $(this).scrollTop();

            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("#showallfollowersonscroll").addClass("bottomloader");

                var pageno = $(this).attr("PageNo");
                pageno = parseInt(pageno) + 1;
                var FeedChannelID = $(".ShowAllFollowers").attr("feedchannelid");
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    BindAllFollowers(FeedChannelID, pageno);
                }

            }
        }
    });
    //-----------------followers--------------

    //-----------------------following------
    $(document).on("click", ".GetUserFollowings", function () {
        var OnlyPages = $(this).attr("OnlyPages"),
            OnlyGroups = $(this).attr("OnlyGroups"),
            OnlyWorkteams = $(this).attr("OnlyWorkteams"),
            OnlyPeople = $(this).attr("OnlyPeople");
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        if (ParticipantTypeID != "0") {
            var index = $scope.LoginUserFollowing.table1.findIndex(x => x.feedchannelparticiapnttypeid == ParticipantTypeID)
            $scope.SelectedFollowing = $scope.LoginUserFollowing.table1[index];
        }

        crm_get_feed_following(OnlyPages, OnlyGroups, OnlyWorkteams, OnlyPeople, "", "1", "20", "4");
    });

    function crm_get_feed_following(OnlyPages, OnlyGroups, OnlyWorkteams, OnlyPeople, SearchString, PageID, PageSize, RowNum, SortOption, Following, IgnoreSeeFirst) {
        if (!RowNum) {
            RowNum = 10000;
        }
        if (!SortOption) {
            SortOption = 1;
        }
        if (!Following && Following != 0) {
            Following = 1;
        }
        if (!IgnoreSeeFirst && IgnoreSeeFirst != 0) {
            IgnoreSeeFirst = 1;
        }
        $http.get("/workplace/crm_get_feed_following?OnlyPages=" + OnlyPages + "&OnlyGroups=" + OnlyGroups
            + "&OnlyWorkteams=" + OnlyWorkteams + "&OnlyPeople=" + OnlyPeople + "&SearchString=" + SearchString + "&PageID=" +
            PageID + "&PageSize=" + PageSize + "&RowNum=" + RowNum + "&SortOption=" + SortOption + "&Following=" + Following + "&IgnoreSeeFirst=" + IgnoreSeeFirst).then(function mySuccess(response) {
                $("#userprofilefollowing_more").attr("PageNo", PageID);
                refreshsuggested = 0;
                var obj = JSON.parse(response.data.ActionResult.result[0]);
                if (OnlyPages == "0" && OnlyGroups == "0" && OnlyWorkteams == "0" && OnlyPeople == "0") {
                    $scope.LoginUserFollowing = JSON.parse(response.data.ActionResult.result[0]);
                }
                else if (OnlyPages == "1" && OnlyGroups == "0" && OnlyWorkteams == "0" && OnlyPeople == "0") {

                    if (PageID == "1") {

                        $scope.LoginUserPageFollowing = obj;
                    }
                    else {
                        $scope.LoginUserPageFollowing.table2 = $scope.LoginUserPageFollowing.table2.concat(obj.table2);
                    }
                    if (obj.table2.length > 0) {
                        $scope.LoginUserPageFollowing.PageNo = PageID;
                    }
                }
                else if (OnlyPages == "0" && OnlyGroups == "1" && OnlyWorkteams == "0" && OnlyPeople == "0") {
                    if (PageID == "1") {
                        $scope.LoginUserGroupsFollowing = obj;
                    }
                    else {
                        obj = JSON.parse(response.data.ActionResult.result[0]).table2;
                        $scope.LoginUserGroupsFollowing.table2 = $scope.LoginUserGroupsFollowing.table2.concat(obj.table2);
                    }
                }
                else if (OnlyPages == "0" && OnlyGroups == "0" && OnlyWorkteams == "1" && OnlyPeople == "0") {
                    if (PageID == "1") {
                        $scope.LoginUserWorkteamsFollowing = obj;
                    }
                    else {
                        $scope.LoginUserWorkteamsFollowing.table2 = $scope.LoginUserWorkteamsFollowing.table2.concat(obj.table2);
                    }
                }
                else if (OnlyPages == "0" && OnlyGroups == "0" && OnlyWorkteams == "0" && OnlyPeople == "1") {
                    if (PageID == "1") {
                        $scope.LoginUserPeopleFollowing = obj;
                    }
                    else {
                        $scope.LoginUserPeopleFollowing.table2 = $scope.LoginUserPeopleFollowing.table2.concat(obj.table2);
                    }
                    if (obj.table2.length > 0) {
                        $scope.LoginUserPeopleFollowing.PageNo = PageID;
                    }
                }
            });
    }
    //-----------------------following------
    $(document).on("click", ".SetWorkLocation", function () {
        var PlaceName = $(this).attr("PlaceName");
        var CityID = $(this).attr("CityID");
        var LocalityID = $(this).attr("LocalityID");
        $("#WorkplaceCity").attr("CityID", CityID);
        $("#WorkplaceCity").attr("LocalityID", LocalityID);
        $("#WorkplaceCity").val(PlaceName);
    });

    $(document).on("keyup", "#WorkCompanyPage", function () {
        if ($(this).val().trim() != "") {
            $(".selectPageDiv").show();
            if ($(this).val().trim().length > 2) {
                get_SearchGrapevine($(this).val().trim(), "0", "1", "15", "0", "1", "1", "20");
            }
        }
        else {
            $(".selectPageDiv").hide();
        }
    });

    function get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, ExFeedChannelParticipantTypeID, WhereOneCanPostOnly, PageNo, PageSize) {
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
                    $rootScope.SearchFriends = response.data;
                    CountLoad = 0;
                }
                else {
                    if (response.data._Feed_Channel_List.length > 0) {
                        $rootScope.SearchFriends._Feed_Channel_List = $rootScope.SearchFriends._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                    }
                }
                $rootScope.SearchGrapevine = "";
                //$(".pageloader").removeClass("showloader");
            }
            else {
                if (PageNo == "1") {
                    $rootScope.SearchGrapevine = response.data;

                    CountLoad = 0;
                }
                else {

                    if (response.data._Feed_Channel_List.length > 0) {
                        $rootScope.SearchGrapevine._Feed_Channel_List = $rootScope.SearchGrapevine._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                    }

                }
                $rootScope.SearchFriends = "";
                refreshsuggested = 0;
                setTimeout(function () {
                    if ($("#shortvideos").hasClass("open") || $("#UploadSpinVideo").attr("UploadTo") == "Story") {
                        $(".SelectFeedChannelForActivity").attr("spin", "spin");
                        $(".Cancel").attr("spin", "spin");
                    }
                }, 1000);

                //$(".pageloader").removeClass("showloader");
            }

        });

    }


    //------------------------WorkDetails------------------------------

    //----------------------------------Add profile section--------------------------------------------

    $rootScope.GetProfileSectionTypes = function () {
        var ActionType = "Get ProfileSection Types";
        $http.get("/workplace/GetProfileSectionTypesList?ActionType=" + ActionType).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $rootScope.ProfileSectionTypesList = Data.table;

        });

        //---------------------------work detail-------------------------------

        $rootScope.GetEucationalDetails('');

        $rootScope.GetWorkDetails('');
        //---------------------------work detail-------------------------------
    }

    $rootScope.OpenProfileSectionForm = function (x) {
        $rootScope.ProfileSectionSelectedFormDetails = [];
        //$("input[name=ProfileSectionCurrentlyWorking]").removeAttr("checked");
        $rootScope.ProfileSectionFormDetail = x;
        $rootScope.SelectedUser = [];
        $rootScope.EditSelectedUser = [];
        $rootScope.IsDisabledEndMonthYear = false
        
    }

    $rootScope.OpenProfileSectionAddForm = function (x, Mode) {
        $rootScope.ProfileSectionSelectedFormDetails = [];
        $rootScope.EditSelectedUser = [];
        $scope.ProfileSectionEditId = "";
        var ActionType1 = "Get ProfileSection Types";
        var ProfileSectionID = x.profilesectionid;
        var ProfileSectionTypeID = x.profilesectiontypeid;
        var FeedChannelID= x.feedchannelid;
        $http.get("/workplace/GetProfileSectionTypesList?ActionType=" + ActionType1 + "&ProfileSectionTypeID=" + ProfileSectionTypeID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $rootScope.ProfileSectionFormDetail = Data.table[0];

        });

        if (Mode == "Edit") {
            $rootScope.EditSelectedUser = [];
            $scope.ProfileSectionEditId = ProfileSectionID;
           var ActionType = "Get ProfileSection Details";
            $http.get("/workplace/GetProfileSectionTypesList?ActionType=" + ActionType + "&ProfileSectionTypeID=" + ProfileSectionTypeID + "&FeedChannelID=" + FeedChannelID + "&ProfileSectionID=" + ProfileSectionID).then(function mySuccess(response) {
                var Data = $.parseJSON(response.data.ActionResult.result);
                $rootScope.ProfileSectionSelectedFormDetails = Data.table[0];
                $rootScope.EditSelectedUser = Data.table1;
            });
           
        }
        
        
    }

    $rootScope.GetProfileSectionSelectedList = function (x) {
        $scope.ProfileSectionEditId = "";
        
        var ProfileSectionTypeID = x.profilesectiontypeid;
        var ProfileSectionID = x.profilesectionid;
        var FeedChannelID = urlParam("FeedChannelID");
        var ProfileSectionID = "";
        BindProfileSectionDetails(ProfileSectionTypeID, FeedChannelID, ProfileSectionID);

        
    }

    function BindProfileSectionDetails(ProfileSectionTypeID, FeedChannelID, ProfileSectionID) {
        var ActionType = "Get ProfileSection Details";
       
        $http.get("/workplace/GetProfileSectionTypesList?ActionType=" + ActionType + "&ProfileSectionTypeID=" + ProfileSectionTypeID + "&FeedChannelID=" + FeedChannelID + "&ProfileSectionID=" + ProfileSectionID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $rootScope.ProfileSectionSelectedList = Data.table;
            $rootScope.SelectedUser = Data.table1;
           
        });
        
    }

    $rootScope.DeleteMode = [];
    $rootScope.DeleteData = function () {
        var Mode = $rootScope.DeleteMode;

        if (Mode == "DeleteProfileSection") {
            $("#ProfileSectionSelectedList_PopUp").addClass("bottomloader");
            var ActionType = "Delete ProfileSection Details";
            var FeedChannelID = urlParam("FeedChannelID");
            var ProfileSectionID = $rootScope.ProfileSectionID;
            var ProfileSectionTypeID = $rootScope.ProfileSectionTypeID;
            $http.get("/workplace/GetProfileSectionTypesList?ActionType=" + ActionType + "&ProfileSectionTypeID=&FeedChannelID=" + FeedChannelID + "&ProfileSectionID=" + ProfileSectionID).then(function mySuccess(response) {

                M.toast({ html: "Record Deleted" }, 1000);

                var FeedChannelID = urlParam("FeedChannelID");
                $rootScope.AddprofileSectionDetail(FeedChannelID);
                BindProfileSectionDetails(ProfileSectionTypeID, FeedChannelID, "");
                $("#ProfileSectionSelectedList_PopUp").removeClass("bottomloader");
            });
        }
    }

    $rootScope.DeleteProfileSectionDetail = function (x) {
        $rootScope.DeleteMode = "DeleteProfileSection";
        $rootScope.ProfileSectionID = x.profilesectionid;
        $rootScope.ProfileSectionTypeID = x.profilesectiontypeid;
        
    }

    $rootScope.ChkProfileSectionPendingStatus = function (x) {
        if (x == "1") {
            $rootScope.ProfileSectionFormDetail.askfordatetext = "Issue Date";
        }
        else {
            $rootScope.ProfileSectionFormDetail.askfordatetext = "Filing Date";
        }
    }

    

    $(document).on("keyup", "#SearchProfileSectionUserProfile", function (e) {
        var SearchString = $(this).val();
        var Posts = $(this).attr("posts");
        var FeedChannels = $(this).attr("FeedChannels");
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        if (SearchString.length >= 3) {

            get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");



        }

        e.stopImmediatePropagation();
    });

    
    //$rootScope.AddUserProfileSection = function () {
    //    //console.log($rootScope.SelectedUser);
    //    $rootScope.EditSelectedUser = [];
        
    //        var arr = [];
    //    for (var i = 0; i < $scope.SearchFriends._Feed_Channel_List.length; i++) {
    //        if ($scope.SearchFriends._Feed_Channel_List[i].Selected) {
    //            var FeedChannelTitle = $scope.SearchFriends._Feed_Channel_List[i].FeedChannelTitle;
    //            var FeedChannelLogo = $scope.SearchFriends._Feed_Channel_List[i].FeedChannelLogo;
    //            var FeedChannel_ID = $scope.SearchFriends._Feed_Channel_List[i].FeedChannel_ID;
    //            arr.push({
    //                title: FeedChannelTitle,
    //                logo: FeedChannelLogo,
    //                feedchannelid: FeedChannel_ID
    //            });
    //            }
    //    }
        
    //    //console.log($rootScope.SelectedUser[0]);
    //    $rootScope.EditSelectedUser=arr;
    //    return $rootScope.EditSelectedUser;
        
    //}

    $rootScope.EditSelectedUser = [];
    $rootScope.AddUserProfileSection = function (x, event) {
        var arr = [];
        var FeedChannel_ID = x.FeedChannel_ID;
        if (event == true) {
            var FeedChannelTitle = x.FeedChannelTitle;
            var FeedChannelLogo = x.FeedChannelLogo;
            
            arr.push({
                title: FeedChannelTitle,
                logo: FeedChannelLogo,
                feedchannelid: FeedChannel_ID
            });
            $rootScope.EditSelectedUser = $scope.EditSelectedUser.concat(arr);
        }
        else {
            arr = $scope.EditSelectedUser;
            arr = arr.filter(function (elem) {
                return elem.feedchannelid !== FeedChannel_ID;
            });
            $rootScope.EditSelectedUser = arr;
        }
        
        

        
    }

    
    

    $rootScope.ProfileSectionSelectedFormDetails = [];
    $rootScope.SaveProfileSectionFormDetail = function () {
        var ActionType = "Insert ProfileSection Details";
        var FeedChannelID = GetFeedChannelID();
        var ProfileSectionID = $scope.ProfileSectionEditId;
        var ProfileSectionTypeID = $scope.ProfileSectionFormDetail.profilesectiontypeid;
        var Title = $("#ProfileSectionTitle").val().trim().replace("'", "''");
        var TitleFeedChannelID = $("#ProfileSectionTitle").attr("FeedChannelID");
        var SubTitle = $("#ProfileSectionSubTitle").val().trim().replace("'", "''");
        var SubTitleFeedChannelID = $("#ProfileSectionSubTitle").attr("FeedChannelID");
        if (!SubTitle) {
            SubTitle = "";
            SubTitleFeedChannelID = "";
        }
        else {
            SubTitle = SubTitle.trim().replace("'", "''");
        }

        var ExtraInformation = $("#ExtrraInformationId").val();
        if (!ExtraInformation) {
            ExtraInformation = "";
        }
        else {
            ExtraInformation = ExtraInformation.trim().replace("'", "''");
        }

        var WorkEducationFeedID = $("#ProfileSectionAssociatedAs option:selected").val();
        if (!WorkEducationFeedID)
            WorkEducationFeedID = 0;

        var ProfileSectionStatusID = $("input[name=askpendingstatus]:checked").length;
        if (!ProfileSectionStatusID)
            ProfileSectionStatusID = 0;

        var ProfileSectionDate = $("#ProfileSectionAskForDateId").val();
        if (!ProfileSectionDate) {
            ProfileSectionDate = "";
        }
        else {
            ProfileSectionDate = ProfileSectionDate.trim().replace("'", "''");
        }

        var CurrentlyThere = $("input[name=ProfileSectionCurrentlyWorking]:checked").length;
        if (!CurrentlyThere)
            CurrentlyThere = 0;

        var StartMonthYear = $("#ProfileSectionStartMonthId").val();
        if (!StartMonthYear) {
            StartMonthYear = "";
        }
        else {
            StartMonthYear = StartMonthYear.trim().replace("'", "''");
        }
        var EndMonthYear = $("#ProfileSectionEndMonthId").val();
        if (!EndMonthYear) {
            EndMonthYear = "";
        }
        else {
            EndMonthYear = EndMonthYear.trim().replace("'", "''");
        }
        var URL = $("#ProfileSectionUrlTextId").val();
        if (!URL) {
            URL = "";
        }
        else {
            URL = URL.trim();
        }

        var Description = $("#ProfileSectionDescriptionTextId").val();
        if (!Description) {
            Description = "";
        }
        else {
            Description = Description.trim().replace("'", "''");
        }

        var FeedChannelIDList = "";
        for (var i = 0; i < $rootScope.EditSelectedUser.length; i++) {
            FeedChannelIDList += $rootScope.EditSelectedUser[i].feedchannelid + ",";
        }
        if (FeedChannelIDList.length > 0) {
            FeedChannelIDList = FeedChannelIDList.substring(0, FeedChannelIDList.length - 1);
        }


        

        $http.get("/workplace/ode_insert_contact_profile_section_details?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&ProfileSectionID=" + ProfileSectionID + "&ProfileSectionTypeID=" + ProfileSectionTypeID + "&Title=" + Title + "&TitleFeedChannelID=" + TitleFeedChannelID + "&SubTitle=" + SubTitle + "&SubTitleFeedChannelID=" + SubTitleFeedChannelID + "&ExtraInformation=" + ExtraInformation + "&WorkEducationFeedID=" + WorkEducationFeedID + "&FeedChannelIDList=" + FeedChannelIDList + "&ProfileSectionStatusID=" + ProfileSectionStatusID + "&ProfileSectionDate=" + ProfileSectionDate + "&CurrentlyThere=" + CurrentlyThere + "&StartMonthYear=" + StartMonthYear + "&EndMonthYear=" + EndMonthYear + "&URL=" + URL + "&Description=" + Description).then(function mySuccess(response) {
            
                M.toast({ html: "Record Saved" }, 1000);

            var FeedChannelID = urlParam("FeedChannelID"); 
            $rootScope.AddprofileSectionDetail(FeedChannelID);
            BindProfileSectionDetails(ProfileSectionTypeID, FeedChannelID, "");
            $rootScope.ProfileSectionSelectedFormDetails = [];
            $scope.ProfileSectionEditId = "";
            $rootScope.EditSelectedUser = [];
            
        });
    }

    $rootScope.RemoveSelectedUser=function(x)
    {
        var RemovedItem = x.feedchannelid;
        var list = $rootScope.EditSelectedUser;

        var myNewArray = list.filter(function (item) {
            return item.feedchannelid !== RemovedItem
        });

       
        $rootScope.EditSelectedUser = [];
        $rootScope.EditSelectedUser = myNewArray;
    }

    $rootScope.ChkProfileSectionCurrentlyWorking = function (event) {
            $rootScope.ProfileSectionSelectedFormDetails.endmonthyear = "";
            $rootScope.IsDisabledEndMonthYear = event;
    }
    //----------------------------------Add profile section--------------------------------------------

    //------------------------Add Services------------------
    $(document).on("click", ".SaveService", function (e) {
        var UpdateType = $(this).attr("UpdateType");
        var ServiceID = "0";
        if (UpdateType == "Add") {
            ServiceID = "0";
        }
        //else if (UpdateType == "Update") {
        //    ServiceID = $("#newServiceID").attr("ServiceID");
        //}
        var UpdateServicesFlag = "1";
        var FeedChannelID = GetFeedChannelID();
        var Showservice = 1;
        var ServiceName = $("#OpenTo_AddServices").val();
        var ServiceDescription = $("#OpenTo_AddDescription").val();
        var ServiceDeliveryAt = "";
        var ServiceDuration = "";
        var SetupDuration = "";
        var ServiceCharges = $("#OpenTo_ServicesCharges").val();
        
        var ServiceImage = "";
        if (ServiceImage != undefined && ServiceImage != "") {
            ServiceImage = ServiceImage.replace("https://cdn.grapevine.work/grapevine.work", "");
        }
        else {
            ServiceImage = "";
        }
        InsertUpdateService("InsertUpdate", FeedChannelID, ServiceID, UpdateServicesFlag, ServiceName, ServiceDescription, ServiceDeliveryAt, "", ServiceDuration, SetupDuration, Showservice, "", "", "", ServiceImage, "0", "0", "INR", ServiceCharges, "0", "0", "0", "0", "0", "0", "", "");
        e.stopImmediatePropagation();
    });

    function InsertUpdateService(ActionType, FeedChannelID, ServiceID, UpdateServicesFlag, ServiceName, ServiceDescription, ServiceDeliveryAt, OtherPlace, ServiceDuration, SetupDuration, ShowService, ServiceDurationPrefix, ServiceDurationSuffix, ServiceDurationAdvice, ServiceImage, UpdateLocationFlag, AdderssID, Currency, Charges, TaxInclusive, ServiceLines, FixedTimeSlots, UpdateSlotFlag, ServiceLineID, SlotID, StartTime, EndTime) {
        $.ajax({
            type: "GET",
            url: "/workplace/InsertUpdateService",
            data: {
                ActionType: ActionType, FeedChannelID: FeedChannelID, ServiceID: ServiceID, UpdateServicesFlag: UpdateServicesFlag, ServiceName: ServiceName,
                ServiceDescription: ServiceDescription, ServiceDeliveryAt: ServiceDeliveryAt, OtherPlace: OtherPlace, ServiceDuration: ServiceDuration,
                SetupDuration: SetupDuration, ShowService: ShowService, ServiceDurationPrefix: ServiceDurationPrefix, ServiceDurationSuffix: ServiceDurationSuffix,
                ServiceDurationAdvice: ServiceDurationAdvice, ServiceImage: ServiceImage, UpdateLocationFlag: UpdateLocationFlag, AdderssID: AdderssID,
                Currency: Currency, Charges: Charges, TaxInclusive: TaxInclusive, ServiceLines: ServiceLines, FixedTimeSlots: FixedTimeSlots,
                UpdateSlotFlag: UpdateSlotFlag, ServiceLineID: ServiceLineID, SlotID: SlotID, StartTime: StartTime, EndTime: EndTime
            },
            async: false,
            success: function (response) {
                if (ActionType == "InsertUpdate") {
                    var newServiceID = response.ServiceID;
                    //$("#newServiceID").attr("ServiceID", newServiceID);
                    //GetService("GET", FeedChannelID);
                }
                else if (ActionType == "GET") {
                }
                else {
                    //GetService("GET", FeedChannelID);
                }
            }
        });
    }
    //------------------------Add Services------------------



   //----------- open to(add preference)-------------------

    $rootScope.AddJobPreference = function () {
        crm_feed_ListingContractType();
        var FeedChannelID = urlParam("FeedChannelID");
        $http.get("/workplace/Get_listing_response_preferences?ActionType=Get&FeedChannelID=" + FeedChannelID + "&ListingCategoryID=1").then(function mySuccess(response) {
            $scope.SettingPreferences = response.data;
        })
    }


    //var Hiringjob_Jobtype=$("input[name=Hiringjob_Jobtype]:checked").val();
    //var Hiringjob_workplace = $("input[name=Hiringjob_workplace]:checked").val();
    //var Hiringjob_Title = $("input[name=Hiringjob_Title]:checked").val();
    //var SettingPrefrenceBrands = $("input[name=SettingPrefrenceBrands]:checked").val();
    

    $scope.Get_preferences = function () {

        $scope.JobTitleFilter_data = [];
        $scope.SettingPreferences = [];
        $(".SearchTitleSettings").val("");
        
    }

    $(document).on("keyup", ".SearchTitleSettings", function () {
        var Title = $(this).val();
        if (Title.length > 1) {
            JobTitleFilter(Title);
        }
    });

    function JobTitleFilter(SearchText) {
        $http.get("/workplace/JobTitleFilter?SearchText=" + SearchText).then(function mySuccess(response) {
            $scope.JobTitleFilter_data = response.data;
        });
    }

    $scope.JobTitle = [];
    $scope.SettingSelectJobTitle = function (x, event) {
        var arr = [];
        var JobTitleList = $scope.JobTitle;
        if (JobTitleList.indexOf(x.ListingTitleOptions)!=-1) {
            var a = "";
        }
        if (event == true) {
            //var index = $scope.JobTitle.filter(item => { return item.indexOf(x.ListingTitleOptions) != -1; });
            //let index = JobTitleList.findIndex((item) => item.ListingTitleOptions === x.ListingTitleOptions);
            //if (index.length == "0") {
                arr.push({
                    ListingTitleOptions: x.ListingTitleOptions
                })

                $scope.JobTitle = $scope.JobTitle.concat(arr);
            //}
        }
        else if (event == false) {
            var RemovedItem = x.ListingTitleOptions;
            var list = $scope.JobTitle;
            var myNewArray = list.filter(function (item) {
                return item.ListingTitleOptions !== RemovedItem
            });
            $scope.JobTitle = myNewArray;
        }
       
       
        
        

        


        //$rootScope.EditSelectedUser = [];
        //$rootScope.EditSelectedUser = myNewArray;
        //alert($scope.ListingTitleOptions);
    }

    $(document).on("change", "#GlobalSearchJob", function () {
        if ($(this).prop("checked") == true) {
            $(".GlobalSearchDistance").addClass("disabled-content");
            $("#JobDistanceKm").val(0);
        }
        else {
            $(".GlobalSearchDistance").removeClass("disabled-content");
        }
    });

    

    function crm_feed_ListingContractType() {
        $http.get("/workplace/Getcrm_feed_ListingContractType?FeedListCategoryID=1").then(function mySuccess(response) {
            $scope.crm_feed_ListingContractType_data = response.data;
        });
    }

    $rootScope.SaveJobPreference = function () {
        crm_insert_feed_listing_response_preferences();
    };
    function crm_insert_feed_listing_response_preferences() {
        var Global = "0";
        var DistanceinKM = "";
        var lat = $("#Latitude").val();
        var Lng = $("#Longitude").val();
        if (Global == true) {
            DistanceinKM = "0";
            Global = "1";
        }
        else {
            Global = "0";
            lat = $("#JobPreferences").attr("Latitude");
            Lng = $("#JobPreferences").attr("Longitude");
            if (lat == undefined || lat == "" || lat == "0" || lat == null) {
                lat = $("#Latitude").val();
                Lng = $("#Longitude").val();
            }
        }
        var FeedChannelID = $("#user_FeedChannelID").val();
        //var FeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
        //if (FeedChannelID == "null" || FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == "0") {
        //    FeedChannelID = $("#user_FeedChannelID").val();
        //}
        var ListingTopicPreferences = "";
        
        var ListingTitlePreferences = "";
        $(".DivSelectTitle").find(".AppendTitle").each(function () {
            if (ListingTitlePreferences == "") {
                ListingTitlePreferences = $(this).attr("value");
            }
            else {
                ListingTitlePreferences = ListingTitlePreferences + "," + $(this).attr("value");
            }
        });
        var ListingCategoryID = "1";
        var LastUsedFeedChannelID = "";
        if (LastUsedFeedChannelID == "null" || LastUsedFeedChannelID == "" || LastUsedFeedChannelID == undefined || LastUsedFeedChannelID == "0") {
            LastUsedFeedChannelID = $("#user_FeedChannelID").val();
        }
        var PreferredBrandFeedchannelIDs = "";
        

        var ListingContractType = [];
        $(".SelectJobTypePrefrences:checked").each(function () {
            var value = $(this).attr("listingcontracttypeid");
            ListingContractType.push(value);
        });
        var ListingContractTypeID = ListingContractType.join(",");
        var ListingValuefrom = "";
        var ListingValueTo = "";
        var ListingValueUnit = "";
        var ProfileStatus = "";
        var LocalityID = $("#JobPreferences").attr("LocalityID");
        var CityID = $("#JobPreferences").attr("CityID");
        var HideMyProfile = $("#HideMyProfileJob").prop("checked");
        if (HideMyProfile == true) {
            HideMyProfile = "1";
        }
        else {
            HideMyProfile = "0";
        }
        var currentLocationFlag = $("#CurrentLocationSlider").prop("checked");
        if (currentLocationFlag == true) {
            currentLocationFlag = "1";
        }
        else {
            currentLocationFlag = "0";
        }
        var ListingLocationTypeiD = $("input[name=ListingLocationTypeiD]:checked").val();
        var MustHaveNow = $("input[name=MustHaveNow]:checked").val();

        $.ajax({
            type: "GET",
            url: "/workplace/ode_Insert_Contact_CurrentLocation",
            data: {
                PlaceID: "", Formatted_address: "",
                Placename: "", CityID: "", LocalityID: "",
                ContactID: "", Latitude: lat, Longitude: Lng,
                Distance: "", LocationMode: "CurrentLocationMode",
                PlaceIDjson: "", FeedID: "", CheckINFlag: ""
            },
            async: false,
            success: function (response) {
                var result = $.parseJSON(response.ActionResult.result).table;
                CityID = result[0].cityid;
                LocalityID = result[0].localityid;
            }
        });
        //$.ajax({
        //    url: "/workplace/crm_insert_feed_listing_response_preferences",
        //    type: "GET",
        //    data: {
        //        ActionType: "Insert", FeedChannelID: FeedChannelID, ListingTitlePreferences: ListingTitlePreferences, ListingTopicPreferences: ListingTopicPreferences,
        //        DistanceinKM: DistanceinKM, Global: Global, ListingCategoryID: ListingCategoryID, LastUsedFeedChannelID: LastUsedFeedChannelID,
        //        PreferredBrandFeedchannelIDs: PreferredBrandFeedchannelIDs, ListingContractTypeID: ListingContractTypeID, ListingValueCurrency: 'INR', ListingValuefrom: ListingValuefrom,
        //        ListingValueTo: ListingValueTo, lat: lat, Lng: Lng, ListingValueUnit: ListingValueUnit, ProfileStatus: ProfileStatus, LocalityID: LocalityID, CityID: CityID, HideMyProfile: HideMyProfile,
        //        MediaFeedID: "0", currentLocationFlag: currentLocationFlag, ListingLocationTypeiD: ListingLocationTypeiD, MustHaveNow: MustHaveNow
        //    },
        //    async: false,
        //    success: function (response) {
        //        M.toast({ html: "Setting Saved." }, 1000);
        //        Get_ProfileStatuspreferences(FeedChannelID);
        //    }
        //});
    }


    //-----------------------hiring---------------------
    $(document).on("keyup", "#SearchPagesJobs", function (e) {
        var Posts = "0";
        var FeedChannels = "1";
        var ParticipantTypeID = "15";
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
        }
        e.stopImmediatePropagation();
    });

    $scope.BindBrandPages = function () {
        var Posts = "0";
        var FeedChannels = "1";
        var ParticipantTypeID = "15";
        get_SearchGrapevine("", Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
    };

    $scope.SelectHiringjobWorkplace = function (value,type) {
        $(".HiringWorkplace").html(type);
        $(".HiringWorkplace").attr("HiringWorkplaceId",value);
    }

    $scope.SelectHiringJobtype = function (x) {
        var value = x.ListingContractTypeID;
        var type = x.ListingContractType;
        $(".Hiringjob_Jobtype").html(type);
        $(".Hiringjob_Jobtype").attr("Hiringjob_JobtypeId", value);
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

    function GetLocalityID(Place) {
        var LocalityID = "";
        $.ajax({
            type: "GET",
            url: "https://www.oxyzenhomes.com/RentalApp/Property/FindLocalityCity",
            data: { country: "", state: "", City: "", Locality: "", Pincode: "", address: Place },
            async: false,
            success: function (response) {
                LocalityID = response.LocalityID;
            }
        });
        return LocalityID;
    }

    function UpdateQuestionForJobs(ListingId, QuestionID, QuestionText, QuestionReplyTypeID) {
        var Place_ID = "";
        $.ajax({
            type: "POST",
            url: "/workplace/UpdateQuestionForJobs",
            data: { ListingId: ListingId, QuestionID: QuestionID, QuestionText: QuestionText, QuestionReplyTypeID: QuestionReplyTypeID },
            async: false,
            beforeSend: function () {
            },
            success: function (response) {
                //Place_ID = response;
            },
            error: function (data) {
                alert("Something Went Wrong...");
                //        //location.reload()
            }
        });
    }

    $(document).on("click", "#post", function () {
        var insertmode = 0;
        var JobTitle = $("#JobTitle").val();
        var JobCategory = "";
        var JobDescription = $("#JobDescription").val();
        var JobScheduleDate = GetTodayDate();
var JobExpiryDate = "";
        var index = "0";
        var JobExpiryStatus = 0;
        var ListingTopicsIDList = $(".SelectJobCategory:checked").attr("FeedListTopicID");
        if (JobTitle == "") {
            M.toast({ html: 'Job posts require a job title to be published!', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
            $("#post").addClass("disabled");
            return false;
        }
        var joblocation = $("#jobPagelocation").html();
        //if (joblocation == '') {
        //    M.toast({ html: 'Please include a location for the job you hiring for', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
        //    $("#post").addClass("disabled");
        //    return false;
        //}
        var sallfrom = "";
        var sallto = "";

        var sallrytypespan = "";
        var jobtypespan = $(".Hiringjob_Jobtype").html();
        if (jobtypespan == undefined) {
            M.toast({ html: 'please fill job type Type', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
            $("#post").addClass("disabled");
            return false;
        }
        var jobemail = $("#jobemail").attr("FeedChannelID");

        var friendsNameJob = $("#jobemail").val();
        var addquestion = "";
        var avilablestart = "";
        var addqqqqqqq = "";
        var jobId = "1";//ListingCategoryID
        var FeedChannelID = urlParam("FeedChannelID");
        var listingcontracttypeid = $(".Hiringjob_Jobtype").attr("Hiringjob_JobtypeId");
        var ResponseContactFeedChannelID = $("#jobemail").attr("FeedChannelID");
        var Latitude = $("#LocationAutoComplete").attr("Latitude");
        if (Latitude == undefined) {
            Latitude = $("#Latitude").val();
        }
        var Longitude = $("#LocationAutoComplete").attr("Longitude");
        if (Longitude == undefined) {
            Longitude = $("#Longitude").val();
        }
        var Place = $("#LocationAutoComplete").val();
        //$('#joblocation').val(Place);
        //$('#joblocation').attr('value', Place);
        //$('#joblocation').text(Place);

        var split = [];
        split = Place.split(",");
        var PlaceName = split[0];
        if (PlaceName == undefined) {
            PlaceName = '';
        }
        var CheckInFlag = $("#LocationAutoComplete").attr("CheckInFlag");
        if (CheckInFlag == undefined) {
            CheckInFlag = 0;
        }

        var place_id = getplaceId(Latitude, Longitude, '', '', '', '', '');
        if (place_id == undefined) {
            place_id = 0;
        }

        var LocalityID = GetLocalityID(Place);
        if (LocalityID == undefined) {
            LocalityID = 0;
        }

        var unitid = "";
        var AllowReponseDocument = "0";
        var IsPosted = "0";
        var BrandByFeedChannelID = $("#jobForBrand").attr("FeedChannel_ID");
        if (BrandByFeedChannelID == undefined || BrandByFeedChannelID == "null" || BrandByFeedChannelID == "") {
            BrandByFeedChannelID = FeedChannelID;
        }
        var AgeFrom = "";
        var AgeTo = "";
        var PreferredGenderID = "";
        $.ajax({
            type: "POST",
            url: "/workplace/insertjobs",
            data: {
                insertmode: insertmode, JobTitle: JobTitle, JobDescription: JobDescription, joblocation: joblocation, sallrytypespan: unitid, jobtypespan: jobtypespan, jonem: jobemail,
                addquestion: addquestion, avilablestart: avilablestart, addqqqqqqq: addqqqqqqq, jobId: jobId, FeedChannelID: FeedChannelID, sallfrom: sallfrom, sallto: sallto,
                listingcontracttypeid: listingcontracttypeid, ResponseContactFeedChannelID: ResponseContactFeedChannelID, Latitude: Latitude, Longitude: Longitude,
                LocalityID: LocalityID, Place: Place, place_id: place_id, CheckInFlag: CheckInFlag, PlaceName: PlaceName, friendsNameJob: friendsNameJob,
                unitid: unitid, AllowReponseDocument: AllowReponseDocument, JobScheduleDate: JobScheduleDate, JobExpiryDate: JobExpiryDate, JobExpiryStatus: JobExpiryStatus,
                ListingTopicsIDList: ListingTopicsIDList, IsPosted: IsPosted, BrandByFeedChannelID: BrandByFeedChannelID, AgeFrom: AgeFrom, AgeTo: AgeTo, PreferredGenderID: PreferredGenderID
            },
            async: false,
            beforeSend: function () {
            },
            success: function (response) {
                if (response.ListingId != null && response.FeedID != null) {
                    var ListingId = response.ListingId;
                    if ($(".questionjobedit").find(".OpenQuesModal").length > 0) {
                        $(".OpenQuesModal").each(function () {
                            if ($(this).attr("questype") == "Edit") {
                                var QuestionID = $(this).attr("length");
                                var QuestionText = $(this).attr("addjobquestion");
                                var questypeedit = $(this).attr("questypeedit");
                                var QuestionReplyTypeID = "0";
                                if (questypeedit == "FreeText") {
                                    QuestionReplyTypeID = "0";
                                }
                                else if (questypeedit == "YesorNo") {
                                    QuestionReplyTypeID = "1";
                                }
                                else if (questypeedit == "MultipleChoice") {
                                    QuestionReplyTypeID = "2";
                                }
                                UpdateQuestionForJobs(ListingId, QuestionID, QuestionText, QuestionReplyTypeID)
                            }
                        });

                    }
                    

                    $("#JobTitle").val(""); $("#JobDescription").val(""); $("#joblocation").val(""); $("#sallrytypespan").val(""); $("#jobtypespan").val(""); $("#jonem").attr("value", "");
                    $("#jobemail").text(''); $("#joblocation").val(); $("#addquestion").val(""); $("#addquestion").text(""); $("#avilablestart").val(""); $("#addqqqqqqq").val(""); $("#addqqqqqqq").text("");
                    $("#jobtextarea").val(""); $("#jobtit").text(""); $("#sallfrom").attr("value", ""); $("#sallfrom").val(""); $("#sallto").text(""); $("#sallto").attr("value", "");
                    $("#craetejob_grapevine_next").modal("close");
                    $("#craetejob_grapevine").modal("close");
                    var PostFeedChannelID = $("#user_FeedChannelID").val();
                    var PageType = $(this).attr("PageType");
                    if (PageType == "SinglePage") {
                        PostFeedChannelID = $("#SetTeamTitles").attr("feedchannel_id");
                    }
                    else {
                        PostFeedChannelID = $("#user_FeedChannelID").val();
                    }
                    //BindPostedJobs(PostFeedChannelID, 0, 0, 0, 0);
                    //PostJobShowonProfile(PostFeedChannelID);
                    M.toast({ html: "Job Saved in Drafts." }, 1000);
                }
                else {
                    M.toast({ html: "Something went wrong." }, 1000);
                }
            },
            error: function (data) {
                alert("Something Went Wrong...");

            }
        });

    });

    

    $(document).on("change", ".SelectBrandFeedchannelID", function () {
        var FeedChannel_ID = $(this).attr("FeedChannel_ID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        $("#jobForBrand").attr("FeedChannel_ID", FeedChannel_ID);
        $("#jobForBrand").text(FeedChannelTitle);
        $("#jobForBrand").val(FeedChannelTitle);
        M.updateTextFields();
    });

    $(document).on("click", ".OpenQuesModal", function () {
        var QuesType = $(this).attr("QuesType");
        if (QuesType == "FreeText") {
            $("#jobdone").attr("QuesType", QuesType);
            $(".YesOrNoDiv").addClass("hide");
            $("#AddQuesTitle").html("");
            $("#AddQuesTitle").html("Free Text");
        }
        else if (QuesType == "YesorNo") {
            $("#jobdone").attr("QuesType", QuesType);
            $(".YesOrNoDiv").removeClass("hide");
            $("#AddQuesTitle").html("");
            $("#AddQuesTitle").html("Yes or No");
        }
        else if (QuesType == "Edit") {
            var QuesTypeEdit = $(this).attr("QuesTypeEdit");
            var addQuestionText = $(this).attr("addjobquestion");
            $(".jobtextarea").text(addQuestionText);
            $(".jobtextarea").html(addQuestionText);
            $(".jobtextarea").val(addQuestionText);
            $(".jobtextarea").attr("value", addQuestionText);
            $(".jobtextarea").attr("placeholder", addQuestionText);
            var length = $(this).attr("length");

            $(".deletetempQues").attr("length", length);
            if (QuesTypeEdit == "FreeText") {
                $("#jobdone").attr("QuesType", QuesType);
                $(".YesOrNoDiv").addClass("hide");
                $("#AddQuesTitle").html("");
                $("#AddQuesTitle").html("Free Text");
            }
            else if (QuesTypeEdit == "YesorNo") {
                $("#jobdone").attr("QuesType", QuesType);
                $(".YesOrNoDiv").removeClass("hide");
                $("#AddQuesTitle").html("");
                $("#AddQuesTitle").html("Yes or No");
            }
            else {
                $("#jobdone").attr("QuesType", QuesType);
                $(".YesOrNoDiv").removeClass("hide");
                $("#AddQuesTitle").html("");
                $("#AddQuesTitle").html("Multiple Choice");
            }
        }
        else {
            $("#jobdone").attr("QuesType", QuesType);
            $(".YesOrNoDiv").removeClass("hide");
            $("#AddQuesTitle").html("");
            $("#AddQuesTitle").html("Multiple Choice");
        }
    });
    $(document).on("click", ".addjobquestion", function () {
        $("#jobtextarea").val('');
        $("#jobdone").attr("question", "addjobque");
    });
    $(document).on("click", "#jobdone", function () {
        var valueattr = $(this).attr("question");
        var QuestionID = $(this).attr("questionid");

        if (QuestionID == null || QuestionID == "" || QuestionID == undefined) {
            QuestionID = 0;
        }
        if (valueattr == "addjobque") {
            var addjobquestion = $("#jobtextarea").val();
            var QuesType = $(this).attr("QuesType");
            var length = $(".questionjobedit").find(".OpenQuesModal").length;
            $(".questionjobedit").append('<a href="#freetext_forquestion"  class="modal-trigger d-flex aligntop padding8px mb15px border1pxccc avilablestartclass OpenQuesModal" QuesType="Edit" QuesTypeEdit=' + QuesType + ' length=' + length + ' addjobquestion=' + addjobquestion + '> <div class=" fg1 avilablestartclass black-text mr10px"><span>' + addjobquestion + '</span></div><i class="material-icons f18px green-text">edit</i></a>');
        }
    });
    $(document).on("click", ".deletetempQues", function () {
        var Length = $(this).attr("length");
        $(".questionjobedit").find(".OpenQuesModal[length='" + Length + "']").remove();
    });

    $(document).on("click", ".CreateSelectTitle", function () {
        var Title = $(this).attr("Title");
        $("#SearchTitle").val(Title);
        $("#JobTitle").val(Title);
        $("#JobTitle").html(Title);
    });

    $scope.JobHiringNextPage = function () {
        var grouptab = $(this).attr("grouptab");
        var FeedChannelID = $("#selectedGroupPagesandWorkTeams").attr("FeedChannel_ID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (grouptab == "Your Work Teams" || grouptab == "Your groups") {
            $http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + FeedChannelID + "&PageNo=1&PageSize=20").then(function mySuccess(response) {

                $scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);

                $scope.GroupWorkteamEmail = $scope.GroupRecord.table[0];
                $scope.GroupWorkteamEmail._GroupAdminMembers = $scope.GroupRecord.table1;

                $scope.GroupWorkteamEmail._GroupMembers = $scope.GroupRecord.table2;
            });
        }
        else if (grouptab == "Your Pages") {
            $http.get("/workplace/GetPageDetails?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
                $scope.PageEmailfriends = response.data;
            });
            $(".ForPageEmailDiv").removeClass("hide");
            $(".ForGroupWorkteamEmailDiv").addClass("hide");
            $(".ForMytimelineDiv").addClass("hide");
        }
        else {
            SearchFriendsPartial("", "0", "1", "1", "50");
            $(".ForPageEmailDiv").addClass("hide");
            $(".ForGroupWorkteamEmailDiv").addClass("hide");
            $(".ForMytimelineDiv").removeClass("hide");
        }
        e.stopImmediatePropagation();
    }

    function SearchFriendsPartial(SearchString, Requested, FeedChannelParticipantTypeID, PageID, PageSize) {
        if (PageID == undefined || PageID == "" || PageID == null) {
            PageID = "1";
        }

        if (PageSize == undefined || PageSize == "" || PageSize == null) {
            PageSize = "20";
        }
        if (Requested == "1") {
            $http.get("/workplace/SearchRequestsFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=0&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
                if (PageID == "1") {
                    $scope.SearchedFriends = response.data;
                }
                else {
                    refreshsuggested = 0;
                    $("body").removeClass("bottomloader");
                    $scope.SearchedFriends = $scope.SearchedFriends.concat(response.data);
                }


            });

            $("#SearchedFriends").find(".AddFriends").parent().addClass("hide");
            $("#SearchedFriends").find(".AddFriends").parent().next().removeClass("hide");

        }
        else {
            $http.get("/workplace/SearchAllFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=0&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
                if (FeedChannelParticipantTypeID == "15") {
                    $scope.AllLikedPages = response.data;
                }
                else {
                    if (PageID == "1") {
                        $scope.usersallfriends = response.data;
                        setTimeout(function () {
                            $.each(SelectedCohosts, function (i) {

                                $(".Forwardtofriends[FeedChannelID='" + SelectedCohosts[i].FeedChannelID + "']").addClass("select_img_link");


                            });
                            $("#broadcastselected").html("");
                            $("#TaggedRecipientsMembers").html("");
                            $.each(RecipientsMembers, function (i) {
                                $(".RecipientsMembers[ContactID='" + RecipientsMembers[i].contactid + "']").prop("checked", true);
                                $(".BroadCastFriends[ContactID='" + RecipientsMembers[i].contactid + "']").addClass("select_img_link");
                                $("#TaggedRecipientsMembers").append(" <a href='#!' class='c_black center-align mlr8px-im'>" +
                                    "<img src='" + RecipientsMembers[i].Profile_Pic + "' alt_firstleter='" + RecipientsMembers[i].Full_Name.substring(0, 1) + "' height='35' width='35' class='vam  circle'>" +
                                    "<div class=''>" + RecipientsMembers[i].Full_Name + "</div>" +
                                    "</a>");

                                $("#broadcastselected").append("<a href='#!' class='c_black center-align mlr8px-im padding5pxtb' removeself>" +
                                    " <span class='img_cross d-inline DeselectList' FeedChannelID='" + RecipientsMembers[i].FeedChannelID + "'>" +
                                    "      <img src='" + RecipientsMembers[i].Profile_Pic + "' alt_firstleter='" + RecipientsMembers[i].Full_Name.substring(0, 1) + "' height='50' width='50' class='vam  circle coversize'>" +
                                    "   </span>" +
                                    "<div class='text_ellipse2lines'>" + RecipientsMembers[i].Full_Name + "</div>" +
                                    "</a>");
                            });
                        }, 1000);

                    }
                    else {
                        refreshsuggested = 0;
                        $("body").removeClass("bottomloader");
                        $scope.usersallfriends = $scope.usersallfriends.concat(response.data);
                    }


                }
            });

        }

    }

    $(document).on("click", "#confirmemail", function () {
        var friendemailContactID = "";
        var FeedChannelID = "";
        var FriendName = "";
        $(".friendemail").each(function () {
            if ($(this).prop("checked") == true) {
                if (FeedChannelID == "") {
                    FeedChannelID = $(this).attr("friendsfeedchannelid");
                }
                else {
                    FeedChannelID = FeedChannelID + "," + $(this).attr("friendsfeedchannelid");
                }
                friendemailContactID += ($(this).attr("friendsfeedchannelid"));
                if (FriendName == "") {
                    FriendName = $(this).attr("friendname").split(" ")[0];
                }
                else {
                    FriendName = FriendName + "," + $(this).attr("friendname").split(" ")[0];
                }
                
            }
            //else {
            //    $(".AddEmailShowhide").removeClass("hide");
            //    $(".AddEmailShoeHideValue").addClass("hide");
            //}
        });

        $("#jobemail").attr("FeedChannelID", FeedChannelID);
        $("#jobemail").text(FriendName);
        $("#jobemail").val(FriendName);
        M.updateTextFields();
    });
    
    //-----------------------hiring---------------------
    //----------- open to(add preference)-------------------



    bind_Currency_Country();

    function bind_Currency_Country() {
        $http.get("/workplace/bind_Currency").then(function mySuccess(response) {
            $scope.bind_Currency_Country = response.data;
            setTimeout(function () {
                $("#WorkSalaryCurrency").formSelect();
            }, 500);
        });
    }

    get_Units();
    function get_Units() {
        $http.get("/workplace/get_Units").then(function mySuccess(response) {
            $scope.get_Units_data = response.data;
            setTimeout(function () {
                $("#WorkSalaryType").formSelect();
            }, 500);
        });
    }
    
    $rootScope.GetWorkDetails($scope.UserContactID);

    function ode_get_loan_document_type(DocumentCatID, DocumentTypeID) {
        $http.get("/workplace/ode_get_loan_document_type?DocumentCatID=" + DocumentCatID + "&DocumentTypeID=" + DocumentTypeID).then(function mySuccess(response) {
            $scope.DocTypeList = $.parseJSON(response.data.ActionResult.result);

            //if (DocumentCatID == "10") {
            //    $scope.WorkDocTypeList = $.parseJSON(response.data.ActionResult.result);
            //}
            //else {
            //    $scope.EduDocTypeList = $.parseJSON(response.data.ActionResult.result);
            //}
        });
    }

    function BindEmploymentType() {
        var FeedListCategoryID = "1";
        $http.get("/workplace/Getcrm_feed_ListingContractType?FeedListCategoryID=" + FeedListCategoryID).then(function mySuccess(response) {
            $scope.EmploymentTypeList = response.data;
        });
    }

    $scope.SelectEmploymentType = function (listingcontracttypeid, listingcontracttype) {
        $("#WorkEmploymentType").attr("listingcontracttypeid", listingcontracttypeid);
        $("#WorkEmploymentType").val(listingcontracttype);
        $(".SearchEmploymentTypeList").hide();
    }

    $scope.SearchEmploymentType = function (e) {
        var value = e.target.value;
        $("#WorkEmploymentType").attr("listingcontracttypeid", "0");

        if (value == "") {
            $(".SearchEmploymentTypeList").hide();
        }
        else {
            $(".SearchEmploymentTypeList").show();
        }
    }

    $scope.BindFeedPageCategory = function (FeedChannelPageTypeID, FeedChannelPageType) {

        crm_get_Feed_PageCategory(FeedChannelPageTypeID, FeedChannelPageType);
    }

    function crm_get_Feed_PageCategory(FeedChannelPageTypeID, Mode) {
        $http.get("https://grapevine.work/workplace/crm_get_Feed_PageCategory?FeedChannelPageTypeID=" + FeedChannelPageTypeID).then(function mySuccess(response) {


            $scope.PageCategory = response.data;

        });
    }

    $scope.Get_WorkDoc = function (DocumentCatID) {
        var ContactID = $scope.UserContactID;
        var FeedChannelID = GetFeedChannelID();
        var ReferenceID = $scope.WorkID;
        if (DocumentCatID == "9") {
            ReferenceID = $scope.EducationID;
        }
        $scope.DocumentCatID = DocumentCatID;
        //var DocumentCatID = "10";
        Get_Contact_Documents(ReferenceID, FeedChannelID, "0", DocumentCatID);
    }
    function Get_Contact_Documents(ReferenceID, FeedChannelID, DocumentTypeID, DocumentCatID) {
        $http.get("/workplace/Get_Contact_Documents?ReferenceID=" + ReferenceID + "&FeedChannelID=" + FeedChannelID + "&DocumentTypeID=" + DocumentTypeID + "&DocumentCatID=" + DocumentCatID).then(function mySuccess(response) {
            $scope.DocumentList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $(document).on("click", ".DownloadFile", function () {
        var agent = navigator.userAgent.toLowerCase();
        var isAndroid = agent.indexOf("android webview") > -1;
        if (!isAndroid) {
            var FileUrl = $(this).attr("FileUrl");
            window.open(FileUrl, "_blank");
            //window.location.href =  ReraFile;
        }
        else {
            var FileUrl = $(this).attr("FileUrl");
            window.location.href = "intent://downloadfile&" + FileUrl + "#Intent;scheme=http;";
        }

    });
    $(document).on("change", "#WorkDocumentFile", function () {

        var fileUpload = $("#WorkDocumentFile").get(0);
        var files = fileUpload.files;
        var name = files[0].name;
        //$("#Config_360PlanSrc").attr("src", URL.createObjectURL(files[0]));
        $(".WorkDocumentFileName").attr("name", name);
        $(".WorkDocumentFileName").html(name);

    });
    $(document).on("click", ".DeleteWork", function () {
        var AutoID = $(this).attr("autoid");
        $.ajax({
            type: "GET",
            url: "/workplace/DeleleWork",
            data: { AutoID: AutoID },
            async: false,
            success: function (response) {

            }
        })
        
    });
    


    $rootScope.AddWorkDetails = function () {
        $("#SaveWorkData").attr("Mode", "Add");
        $("#CompanyName").val("");
        $("#WorkCompanyPage").attr("FeedChannel_ID", "0");
        $("#WorkCompanyPage").val("");
        $("#CurrentDesignation").val("");
        $("#WorkplaceCity").val("");
        $("#WorkEmailID").val("");
        $("#WorkMobilenumber").val("");
        $("#DescribeWork").val("");
        $("#DateofJoining").val("");
        $("#DateofLeaving").val("");
        $("#DateofLastIncrement").val("");
        $(".CheckWorking[value='1']").prop("checked", true);
        $("#DateLeavingDiv").addClass("d-none");
        $("#WorkplaceCity").attr("CityID", "0");
        $("#WorkplaceCity").attr("LocalityID", "0");
        $(".VisibiltyWork").attr("VisibilityID", "7");
        $(".VisibiltyWork").html("Only me");
        $("#WorkEmploymentType").attr("listingcontracttypeid", "");
        $("#WorkSalary").val("0");
        BindEmploymentType();
        M.updateTextFields();
        $scope.BindFeedPageCategory("3", "industry");
        ode_get_loan_document_type("10", "0");
    }

    function GetWorkDetailDoc(FeedID) {
        $http.get("/workplace/Get_Feed_FileObjectPathJson?FeedID=" + FeedID + "&ObjectID=&ActivityID=&FeedObjectTypeID=").then(function mySuccess(response) {
            $scope.WorkDetailList = response.data;

        });
    }

    $(document).on("click", ".selectPageFeedchannelId", function () {
        var FeedChannel_ID = $(this).attr("FeedChannel_ID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        crm_feed_Get_FeedChannel_Details(FeedChannel_ID);
        $(".selectPageDiv").hide();
        $("#WorkCompanyPage").val(FeedChannelTitle);
        $("#WorkCompanyPage").attr("FeedChannel_ID", FeedChannel_ID);
        $("#CompanyName").val(FeedChannelTitle);
        
    });

    function crm_feed_Get_FeedChannel_Details(FeedChannelID) {
        $http.get("/workplace/crm_feed_Get_FeedChannel_Details?EntityFeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.FeedChannel_Details = response.data;
            if ($scope.FeedChannel_Details.length > 0) {
                var CompanyName = $(".selectuserul").find(".selectuser[Company_ID='" + $scope.FeedChannel_Details[0].LegalEntityID + "']").attr("CompanyName");
                //$("#CompanyName").val(CompanyName);
                //$("#CompanyName").attr("Company_ID", $scope.FeedChannel_Details[0].LegalEntityID);
            }

        });
    }

    $(document).on("click", "#SaveWorkData", function () {
        $scope.Get_WorkDoc("10");
        var ActionType = "Insert";
        var WorkID = "0", WorkFeedID = "0";
        var Mode = $(this).attr("Mode");
        if (Mode == "Edit") {
            WorkID = $scope.WorkID;
            WorkFeedID = $scope.feedid;
        }
        
        var CompanyName = $("#WorkCompanyPage").val();
        //var CompanyName = $("#CompanyName").val();
        //var Company_ID = $("#CompanyName").attr("Company_ID");
        ////var Company_ID = $(".selectuser[CompanyName='" + CompanyName + "']").attr("Company_ID");
        //if (Company_ID == undefined || Company_ID == null || Company_ID == "") {
        //    Company_ID = CompanyIDs;
        //}
        var ContactID = $scope.UserContactID;
        var FeedChannelID = GetFeedChannelID();
        var CompanyFeedChannelID = $("#WorkCompanyPage").attr("FeedChannel_ID");
        if (CompanyFeedChannelID == "" || CompanyFeedChannelID == undefined || CompanyFeedChannelID == "0" || CompanyFeedChannelID == null) {
            CompanyFeedChannelID = "";
            //M.toast({ html: "Please select company" }, 1000);
            //return false;
        }
        var DateofJoining = $("#DateofJoining").val();
        if (!DateofJoining) {
            M.toast({ html: "Please enter Date of Joining" }, 1000);
            return false;
        }
        var DateofLastIncrement = $("#DateofLastIncrement").val();
        var CurrentDesignation = $("#CurrentDesignation").val();
        if (!CurrentDesignation) {
            M.toast({ html: "Please enter designation" }, 1000);
            return false;
        }

        var WorkEmailID = $("#WorkEmailID").val();
        var WorkMobilenumber = $("#WorkMobilenumber").val();
        var CityId = $("#WorkplaceCity").attr("CityID");
        if (CityId == "" || CityId == undefined || CityId == null) {
            CityId = CityIds;
        }
        var LocalityID = $("#WorkplaceCity").attr("LocalityID");
        var VisibilityID = $(".VisibiltyWork").attr("VisibilityID");
        if (VisibilityID == null || VisibilityID == "" || VisibilityID == undefined) {
            VisibilityID = 7;
        }
        var DescribeWork = $("#DescribeWork").val();
        //var CurrentlyWorkhere = $('.CheckWorking:checked').attr("value")
        var CurrentlyWorkhere = $('#CurrentlyWorkhere:checked').length;

        var LeavingYearandMonth = $("#DateofLeaving").val();
        if (CurrentlyWorkhere == 1) {
            LeavingYearandMonth = "";
        }
        //Update
        var SalaryCurrency = $("#WorkSalaryCurrency option:selected").attr("Symbol");
        var Salary = $("#WorkSalary").val();
        var SalaryPeriodTypeID = $("#WorkSalaryType option:selected").attr("unitid");
        var EmploymentTypeID = $("#WorkEmploymentType").attr("listingcontracttypeid");
        var IndustryID = $("#WorkIndustryType option:selected").val();
        var IndustryDescription = $("#WorkIndustryType option:selected").text();
        //var AppointmentLetter = "";
        //var ExperienceLetter = "";
        //var RelievingLetter = "";
        //var IncrementLetters = "";
        //var SalarySlips = "";

        //Update end
        $.ajax({
            type: "GET",
            url: "/workplace/WorkDetails",
            data: {
                //ContactID: ContactID,
                WorkID: WorkID, ActionType: ActionType, FeedChannelID: FeedChannelID, CompanyFeedChannelID: CompanyFeedChannelID,
                DateofJoining: DateofJoining, DateofLastIncrement: DateofLastIncrement,
                CurrentDesignation: CurrentDesignation, WorkEmailID: WorkEmailID, WorkMobilenumber: WorkMobilenumber, CityId: CityId, LocalityID: LocalityID, VisibilityID: VisibilityID,
                DescribeWork: DescribeWork, CompanyName: CompanyName, CurrentlyWorkhere: CurrentlyWorkhere, LeavingYearandMonth: LeavingYearandMonth, SalaryCurrency: SalaryCurrency,
                Salary: Salary, SalaryPeriodTypeID, SalaryPeriodTypeID, EmploymentTypeID: EmploymentTypeID, IndustryID: IndustryID, IndustryDescription: IndustryDescription
                //AppointmentLetter: AppointmentLetter, ExperienceLetter: ExperienceLetter, RelievingLetter: RelievingLetter,
                //IncrementLetters: IncrementLetters, SalarySlips: SalarySlips
            },
            async: false,
            success: function (response) {
                var Data = $.parseJSON(response.ActionResult.result[0]);
                if (Mode != "Edit") {
                    $scope.WorkID = Data[0].workid;
                    $scope.WorkFeedID = Data[0].feedid;
                }
                $('#DocumentsUplaodforwork_page').modal("open");
                //Geteditdetail();
                $rootScope.GetWorkDetails($scope.UserContactID);
                $("#addworkplace").modal("close");
                $("#Advancedaddworkplace").modal("close");
            }
        })
        //Geteditdetail();
    });

    $rootScope.EditWorkDetails = function () {
        var Data = this.x;
        $scope.WorkID = Data.workid;
        $scope.WorkFeedID = Data.feedid;
        $("#SaveWorkData").attr("Mode", "Edit");

        BindEmploymentType();
        $scope.BindFeedPageCategory("3", "industry");

        
        $("#CompanyName").val(Data.companyname);
        $("#WorkCompanyPage").attr("FeedChannel_ID", Data.companyfeedchannelid);
        var TitlePage = Data.companyfeedchanneltitle;
        if (TitlePage == "Dummy Channel For Message") {
            TitlePage = "";
        }
        else if (TitlePage == "") {
            TitlePage = Data.companyname;
        }
        $("#WorkCompanyPage").val(TitlePage);
        $("#CurrentDesignation").val(Data.currentdesignation);
        var Locality = Data.locality;
        var City = Data.city;
        if (Locality != '') {
            $("#WorkplaceCity").val(Locality + "," + City);
        }
        else {
            $("#WorkplaceCity").val(City);
        }
        $("#WorkEmailID").val(Data.workemailid);
        $("#WorkMobilenumber").val(Data.workmobilenumber);
        $("#DescribeWork").val(Data.describework);
        $("#DateofJoining").val(Data.fdateofjoining.replace("Jan,1900", ""));
        $("#DateofLeaving").val(Data.fleavingyearandmonth.replace("Jan,1900", ""));
        $("#DateofLastIncrement").val(Data.fdateoflastincrement.replace("Jan,1900", ""));
        if (Data.currentlyworkhere == 1) {
            $("#CurrentlyWorkhere").prop("checked", true);
            $("#DateLeavingDiv").addClass("d-none");
        }
        else {
            $("#CurrentlyWorkhere").prop("checked", false);
            $("#DateLeavingDiv").removeClass("d-none");
        }
        $("#WorkplaceCity").attr("CityID", Data.cityid);
        $("#WorkplaceCity").attr("LocalityID", Data.localityid);
        $(".VisibiltyWork").attr("VisibilityID", Data.visibilityid);
        if (Data.visibilityid == 3) {
            $(".VisibiltyWork").html("Public");
        }
        else if (Data.visibilityid == 4) {
            $(".VisibiltyWork").html("Friends");
        }
        else if (Data.visibilityid == 7) {
            $(".VisibiltyWork").html("Only me");
        }
        $("#WorkSalary").val(Data.salary);
        $("#WorkSalaryCurrency [Symbol='" + Data.salarycurrency + "']").attr("selected", "selected");
        $("#WorkSalaryCurrency").formSelect();
        if (Data.salarycurrency != null) {
            $(".WorkSalaryCurrencyName").html(Data.salarycurrency);
        }
        $("#WorkSalaryType [unitid='" + Data.salaryperiodtypeid + "']").attr("selected", "selected");
        $("#WorkSalaryType").formSelect();
        if (Data.salarycurrency != null) {
            var name = $("#WorkSalaryType [unitid='" + Data.salaryperiodtypeid + "']").text();
            $(".WorkSalaryTypeName").html(name);
        }



        $("#WorkEmploymentType").attr("listingcontracttypeid", Data.employmenttypeid);
        $("#WorkEmploymentType").val(Data.employmenttype);

        setTimeout(function () {
            $("#WorkIndustryType").find("option[value='" + Data.industryid + "']").attr("selected", "selected");
        }, 1000);



        $(".WorkIndustryTypeHtml").html(Data.industry);

        //DateofLastIncrement = response[0].DateofLastIncrement;
        //WorkEmailID = response[0].WorkEmailID;
        //WorkMobilenumber = response[0].WorkMobilenumber;
        //CityIds = response[0].CityID;
        //VisibilityID = response[0].VisibilityID;
        //DescribeWork = response[0].DescribeWork;
        //CompanyName = response[0].CompanyName;
        //city = response[0].city;
        M.updateTextFields();
        GetWorkDetailDoc(Data.feedid)
        $("#addworkplace").modal("open");
        ode_get_loan_document_type("10", "0");
    }

    $scope.SaveWorkDoc = function () {
        var WorkID = $scope.WorkID;
        var EducationID = $scope.EducationID;
        var FeedID = $scope.WorkFeedID;

        var ActionType = "Insert";
        var ContactID = $scope.UserContactID;
        var FeedChannelID = GetFeedChannelID();
        var DocumentTypeID = $("#WorkDocumentType").val();
        var DocumentDescription = $("#WorkDocumentDescription").val();
        var fileUpload = $("#WorkDocumentFile").get(0);
        var files = fileUpload.files;
        // Create FormData object
        var fileData = new FormData();
        // Looping over all files and add it to FormData object
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
        }
        var ContactID = $scope.UserContactID;
        //var FolderPath = "WorkDoc/" + ContactID;
        var FolderPath = "WorkDoc/" + FeedChannelID;
        if ($scope.DocumentCatID == "9") {
            //FolderPath = "CollegeDocument/" + ContactID;
            FolderPath = "CollegeDocument/" + FeedChannelID;
        }
        if (files.length > 0) {
            $.ajax({
                cache: false,
                type: "POST",
                url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath,
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {

                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        //var FeedObjectTypeID = "10";
                        url = url.replace("https://cdn.grapevine.work/grapevine.work", "");
                        //var FeedID = get_sequence_FeedID(1);
                        crm_Insert_Feed_Post(FeedChannelID, "0", "", FeedObjectTypeID, "1", "7", "1", "1",
                            "0", "", "", "", "", "", "0", "Text", "0", "0", "", FeedID, "0", "");
                        crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, FeedObjectTypeID, "0.0");
                        if ($scope.DocumentCatID == "10") {
                            ode_Insert_contact_Documents(ActionType, FeedChannelID, WorkID, DocumentTypeID, DocumentDescription, FeedID, "10");
                        }
                        else {
                            ode_Insert_contact_Documents(ActionType, FeedChannelID, EducationID, DocumentTypeID, DocumentDescription, FeedID, "9");
                        }
                    });
                }
            });


            setTimeout(function () {
                GetWorkDetailDoc(FeedID);
            }, 1000);
        }
    }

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
                }
            })
            resolve(FeedID);
        })
    }

    function crm_insert_feed_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, VideoType, ObjectID, AudioReference, ObjectText = "") {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_objects",
            data: {
                WebsiteID: "9", FeedID: FeedID, FeedObjectFilePath: FeedObjectFilePath, FeedChannelID: FeedChannelID, FileSize: FileSize, ObjectSourceID: ObjectSourceID, PlayDuration: PlayDuration, VideoType: VideoType, ObjectID: ObjectID, AudioReference: AudioReference
                , ObjectText: ObjectText
            },
            async: false,
            success: function (response) {
            },
            error: function (response) {
            }
        });
    };
    //------------------------WorkDetails------------------------------

    //----------------------education---------------------

    search_College("");

    ode_Get_EducationQualifications("");
    function ode_Get_EducationQualifications(SearchEducationQualification) {
        $http.get("/workplace/ode_Get_EducationQualifications?Project_id=&SearchEducationQualification=" + SearchEducationQualification).then(function mySuccess(response) {
            $scope.EduQualList = $.parseJSON(response.data.ActionResult.result);
        });
    }

    //----------------------ExaminationAuthority------------------
    $scope.GetSelectedExaminationAuthority = function (examinationauthorityid, ExaminationAuthority) {
        $("#CollegeExaminationAuthority").attr("examinationauthorityid", examinationauthorityid);
        $("#CollegeExaminationAuthority").val(ExaminationAuthority);
        $(".ExaminationAuthorityList").hide();
    }

    $scope.SearchCollegeExaminationAuthority = function (e) {
        var value = e.target.value;
        $("#CollegeExaminationAuthority").attr("examinationauthorityid", "0");

        if (value == "") {
            $(".ExaminationAuthorityList").hide();
        }
        else {
            if (value.trim().length > 2) {
                GetEducationExaminationAuthority(value);
                $(".ExaminationAuthorityList").show();
            }
        }
    }


    //----------------------ExaminationAuthority------------------



    //--------------------------EducationDiscipline---------------------
    GetAllLanguages();
    function GetAllLanguages() {
        $http.get("/workplace/GetAllContactLanguages").then(function mySuccess(response) {
            $scope.AllLanguages = response.data;
        });
    }

    GetEducationDiscipline("");

    function GetEducationDiscipline(SearchDiscipline) {
        $http.get("/workplace/GetEducationDiscipline?SearchDiscipline=" + SearchDiscipline).then(function mySuccess(response) {
            $scope.EduDisciplineList = response.data;
        });
    }

    $scope.GetSelectedEducationDiscipline = function (EducationDisciplineID, EducationDiscipline) {
        $("#CollegeEducationDisciplineID").attr("EducationDisciplineID", EducationDisciplineID);
        $("#CollegeEducationDisciplineID").val(EducationDiscipline);
        $(".EducationDisciplineList").hide();
    }

    $(document).on("change", ".UploadEducationDocFile", function () {
        var FileUploadId = $(this).attr("id");
        var ImagePathId = $(this).attr("ImagePathId");
        //var ObjectId = $(this).attr("objectid");
        //var FeedID = $(this).attr("FeedID");
        //var ViewType = $(this).attr("ViewType");
        //var FeedChannelID = $scope.FeedChannelID;
        //var Mode = $(".SaveGovermentDocument").attr("Mode");


        resizePhotos(this).then((response) => {
            var fileUpload = $("#" + FileUploadId).get(0);
            var files = fileUpload.files;

            $("#" + ImagePathId).attr("src", URL.createObjectURL(files[0]));

        });


    });

    $scope.SearchEducationDiscipline = function (e) {
        var value = e.target.value;
        $("#CollegeEducationDisciplineID").attr("EducationDisciplineID", "0");


        if (value == "") {
            $(".EducationDisciplineList").hide();
        }
        else {
            if (value.trim().length > 2) {
                GetEducationDiscipline(value);
                $(".EducationDisciplineList").show();
            }
        }
    }
    //--------------------------EducationDiscipline---------------------


    //---------------EducationQualification------------------------------------
    $scope.GetSelectedEducationQualification = function (educationqualificationid, EducationQualification) {
        $("#CollegeEducationQualificationID").attr("educationqualificationid", educationqualificationid);
        $("#CollegeEducationQualificationID").val(EducationQualification);
        $(".EducationQualificationList").hide();
    }

    $scope.SearchEducationQualification = function (e) {
        var value = e.target.value;
        $("#CollegeEducationQualificationID").attr("educationqualificationid", "0");

        if (value == "") {
            $(".EducationQualificationList").hide();
        }
        else {
            if (value.trim().length > 2) {
                ode_Get_EducationQualifications(value);
                $(".EducationQualificationList").show();
            }

        }
    }
    //---------------EducationQualification------------------------------------

    $(document).on("change", "#CheckedGraduate", function () {

        if ($("#CheckedGraduate").prop('checked') == true) {
            //$("#CollegeCompletionDiv").removeClass("d-none");

        } else {
            //$("#CollegeCompletionDiv").addClass("d-none");
        }

    });

    function search_College(EducationInstitute) {
        $http.get("/workplace/GetContactCollege?EducationInstitute=" + EducationInstitute).then(function mySuccess(response) {
            $scope.search_College = $.parseJSON(response.data.ActionResult.result);

        });
    }

    $scope.SelectCollegeUser = function () {
        //$(document).on("click", ".SelectCollegeUser", function () {
        var Data = this.x;
        $(".SelectCollege").hide();
        $("#CollegeName").val(Data.educationinstitute);
        $("#CollegeName").attr("EducationInstituteID", Data.educationinstituteid);
        $("#CollegeName").attr("EducationInstituteFeedChannelID", Data.educationinstitutefeedchannelid);
        $("#GraduatedCity").val(Data.city);
        $("#GraduatedCity").attr("CityID", Data.cityid);

        //$("#AddPrimarySchools").val(EducationInstitute);
        //$("#AddPrimarySchools").attr("EducationInstituteID", EducationInstituteID);

        //$("#primarySchoolCity").val(City);
        //$("#primarySchoolCity").attr("attrid", CityID);
    }
    $(document).on("keyup", "#AddPrimarySchools", function () {
        if ($(this).val().trim() != "") {
            $(".SelectCollege").show();
        }

    })

    $(document).on("keyup", "#CollegeName", function () {
        if ($(this).val().trim() != "" && $(this).val().length > 2) {
            var EducationInstitute = $(this).val().trim();
            search_College(EducationInstitute)
            $(".SelectCollege").show();
        }
        else {
            $(".SelectCollege").hide();
        }

    })

    $rootScope.OpenCollegePop = function () {

        var Data = this.x;
        $scope.EducationID = Data.educationid;
        var FeedID = Data.feedid;
        $("#setcollegelevel").html("Update");
        $("#SaveCollegeSchoolDetails").attr("Mode", "Edit");
        $("#SaveCollegeSchoolDetails").attr("FeedID", "");

        PrivacyID = Data.visibilityid;
        $(".VisiblityName").attr("VisibilityID", Data.visibilityid);
        if (Data.visibilityid == 3) {
            $(".VisiblityName").html("Public");
        }
        else if (Data.visibilityid == 4) {
            $(".VisiblityName").html("Friends");
        }
        else if (Data.visibilityid == 7) {
            $(".VisiblityName").html("Only me");
        }


        $("#CollegeName").val(Data.educationinstitute);
        $("#CollegeName").attr("EducationInstituteID", Data.educationinstituteid);
        $("#CollegeName").attr("EducationInstituteFeedChannelID", Data.educationinstitutefeedchannelid);
        $("#GraduatedCity").val(Data.district_name);
        $("#GraduatedCity").attr("CityID", Data.district_id);
        $("#GraduatedCity").attr("LocalityID", "");
        $("#CollegeEducationQualificationID").val(Data.educationqualification);
        $("#CollegeEducationQualificationID").attr("educationqualificationid", Data.educationqualificationid);
        $("#CollegeEducationQualificationID").removeClass("disabled");
        $("#CollegeExaminationAuthority").val(Data.examinationauthority + " " + Data.examinationauthorityshortname);
        $("#CollegeExaminationAuthority").attr("examinationauthorityid", Data.examinationauthorityid);
        $("#CollegeEducationDisciplineID").val(Data.educationdiscipline);
        $("#CollegeEducationDisciplineID").attr("EducationDisciplineID", Data.educationdisciplineid);
        $("#StudyLanguageID").find("option[value='" + Data.studylanguage + "']").attr("selected", "selected");
        $(".EducationLanguagesName").html($("#StudyLanguageID option:selected").text());
        $("#CollegeGrade").val(Data.grade);


        $("#CollegeStartedYearmonth").val(Data.startyearmonth);
        $("#Collegecompletionyearmonth").val(Data.completionyearmonth);
        $("#txtactivities_societies").val(Data.activitiesnsocieties);
        $("#txteducationdescription").val(Data.edescription);
        $("#CheckedGraduate").prop("checked", Data.graduated);
        $("#UploadEducationMarksheetDocFileImagePath").attr("src", "https://cdn.grapevine.work/grapevine.work" + Data.marksheet_transcript);
        $("#UploadEducationCertificateDocFileImagePath").attr("src", "https://cdn.grapevine.work/grapevine.work" + Data.certificate);
        //---------------------------------------------------------------


        $("#addcollege").modal("open");
        GetEucationalMediaDetails(FeedID);
        ode_get_loan_document_type("9", "0");
    }



    function GetEucationalMediaDetails(FeedID) {
        $http.get("/workplace/Get_Feed_FileObjectPathJson?FeedID=" + FeedID + "&ObjectID=&ActivityID=&FeedObjectTypeID=").then(function mySuccess(response) {
            $scope.EducationFileObjectList = response.data;

        });
    }

    $(document).on("click", ".ShowEducationPop", function () {
        var type = $(this).attr("type");
        $("#SaveCollegeSchoolDetails").attr("Mode", "Add");
        $("#SaveCollegeSchoolDetails").attr("FeedID", "");
        $("#CollegeName").val("");
        $("#CollegeOtherDiscipline_describe").val("");
        $("#CollegeStartedYearmonth").val("");
        $("#Collegecompletionyearmonth").val("");
        $("#addcollege").modal("open");
        $("#setcollegelevel").html("");
        $(".EducationDisciplineName").html("Select");
        if (type == "primaryschool") {
            $("#CollegeEducationQualificationID").find("option[value='1']").attr("selected", "selected");
            //$("#CollegeEducationQualificationID").addClass("disabled");
            $("#setcollegelevel").html("Add Primary School");
            $(".EducationQualificationName").html("Middle School, (8th Class)");
            $("#CollegeName").attr("placeholder", "Enter Primary School");
        }
        else if (type == "highschool") {
            $("#CollegeEducationQualificationID").find("option[value='2']").attr("selected", "selected");
            $("#CollegeEducationQualificationID").addClass("disabled");
            $("#setcollegelevel").html("Add High School");
            $(".EducationQualificationName").html("High School, SSC (10th Class)");
            $("#CollegeName").attr("placeholder", "Enter High School");
        }
        else if (type == "Addcollege") {
            $("#CollegeEducationQualificationID").find("option[value='4']").attr("selected", "selected");
            $("#CollegeEducationQualificationID").removeClass("disabled");
            $("#setcollegelevel").html("Add College School");
            $(".EducationQualificationName").html("Graduate (Bachelor’s Degree)");
            $("#CollegeName").attr("placeholder", "Enter College");
        }
        else if (type == "Other") {
            $("#CollegeEducationQualificationID").find("option[value='5']").attr("selected", "selected");
            $("#CollegeEducationQualificationID").removeClass("disabled");
            $("#setcollegelevel").html("Add Other");
            $(".EducationQualificationName").html("Post Graduate (Master’s Degree)");
            $("#CollegeName").attr("placeholder", "Enter Other");
        }
        ode_get_loan_document_type("9", "0");
        GetEducationExaminationAuthority("");
    });

    $(document).on("click", "#SaveCollegeSchoolDetails", function () {
        var thisid = $(this);
        $scope.Get_WorkDoc("9");
        var ContactID = $scope.UserContactID;
        var FeedChannelID = GetFeedChannelID();
        var ActionType = "Insert";
        var Mode = $("#SaveCollegeSchoolDetails").attr("Mode");
        var EducationID = "0";
        if (Mode == "Edit") {
            EducationID = $scope.EducationID;
        }


        var VisibilityID = PrivacyID;
        var EducationInstitute = $("#CollegeName").val().replace("'", "''");
        var EducationInstituteID = $("#CollegeName").attr("EducationInstituteID");
        var EducationInstituteFeedChannelID = $("#CollegeName").attr("EducationInstituteFeedChannelID");
        var CityId = $("#GraduatedCity").attr("CityID");
        var LocalityID = $("#GraduatedCity").attr("LocalityID");
        var EducationQualificationID = $("#CollegeEducationQualificationID").attr("educationqualificationid");
        var EducationQualification = $("#CollegeEducationQualificationID").val();
        var ExaminationAuthorityID = $("#CollegeExaminationAuthority").attr("examinationauthorityid");
        var ExaminationAuthority = $("#CollegeExaminationAuthority").val();
        var EducationDisciplineID = $("#CollegeEducationDisciplineID").attr("EducationDisciplineID");
        var OtherDiscipline_describe = "";
        if (EducationDisciplineID == "0") {
            OtherDiscipline_describe = ExaminationAuthority
        }
        var StudyLanguage = $("#StudyLanguageID option:selected").val();
        var Grade = $("#CollegeGrade").val().replace("'", "''");







        //---------------------------------------------------------------


        var FolderPath = "CollegeDocument/" + ContactID;
        var StartYearMonth = $("#CollegeStartedYearmonth").val();
        var Graduated = $("#CheckedGraduate:checked").length;
        var CompletionYearMonth = $("#Collegecompletionyearmonth").val().replace("/'/g", "");
        var ActivitiesNSocieties = $("#txtactivities_societies").val().replace("/'/g", "");
        var EDescription = $("#txteducationdescription").val().replace("/'/g", "`");

        if (!ExaminationAuthority) {
            M.toast({ html: "Please select examination authority" }, 1000);
            return false;
        }

        if (!EducationDisciplineID) {
            M.toast({ html: "Please select field of study" }, 1000);
            return false;
        }

        if (!EducationInstituteFeedChannelID) {
            EducationInstituteFeedChannelID = "0";
        }

        if (!EducationInstitute) {
            M.toast({ html: "Please enter college name" }, 1000);
            return false;
        }

        if (!CityId) {
            M.toast({ html: "Please  select city  " }, 1000);
            return false;
        }

        if (!VisibilityID) {
            VisibilityID = 3;
        }
        if (!EducationQualificationID) {
            M.toast({ html: "Please select degree   " }, 1000);
            return false;
        }


        if (StartYearMonth == "" || StartYearMonth == undefined || StartYearMonth == null) {
            M.toast({ html: "Please select started year" }, 1000);
            return false;
        }


        $("#addcollege").addClass("bottomloader");
        $("#SaveCollegeSchoolDetails").addClass("disabled");
        //--------------------EducationMarksheetDoc------------

        var EducationMarksheetDocImage = $("#UploadEducationMarksheetDocImage").get(0);
        var files_MarksheetDoc = EducationMarksheetDocImage.files;
        var MarkSheet_Transcript = "";

        var fileData = new FormData();

        for (var i = 0; i < files_MarksheetDoc.length; i++) {
            fileData.append(files_MarksheetDoc[i].name, files_MarksheetDoc[i]);
        }

        if (files_MarksheetDoc.length > 0) {
            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/SendFileToFTP?FolderPath=' + FolderPath,
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        MarkSheet_Transcript = url.replace("https://cdn.grapevine.work/grapevine.work", "")

                    })
                }
            });
        }
        //--------------------EducationMarksheetDoc------------


        //--------------------EducationCertificateDoc------------
        var EducationCertificateDocImage = $("#UploadEducationCertificateDocImage").get(0);
        var files_CertificateDoc = EducationCertificateDocImage.files;
        var Certificate = "";

        var fileData1 = new FormData();

        for (var i = 0; i < files_CertificateDoc.length; i++) {
            fileData1.append(files_CertificateDoc[i].name, files_CertificateDoc[i]);
        }



        if (files_CertificateDoc.length > 0) {
            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/SendFileToFTP?FolderPath=' + FolderPath,
                data: fileData1,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        Certificate = url.replace("https://cdn.grapevine.work/grapevine.work", "")

                    })
                }
            });
        }



        //--------------------EducationCertificateDoc------------

        setTimeout(function () {

            $.ajax({
                type: "get",
                url: "/workplace/SaveHighSchool",

                data: {
                    EducationID: EducationID, ActionType: ActionType, FeedChannelID: FeedChannelID, EducationInstituteFeedChannelID: EducationInstituteFeedChannelID,
                    EducationInstitute: EducationInstitute, CityId: CityId, LocalityID: LocalityID,
                    EducationQualificationID: EducationQualificationID, EducationQualification: EducationQualification, EducationInstituteID: EducationInstituteID, StartYearMonth: StartYearMonth, CompletionYearMonth: CompletionYearMonth, Graduated: Graduated,
                    EducationDisciplineID: EducationDisciplineID, OtherDiscipline_describe: OtherDiscipline_describe, VisibilityID: VisibilityID,
                    ExaminationAuthorityID: ExaminationAuthorityID, ExaminationAuthority: ExaminationAuthority, StudyLanguage: StudyLanguage,
                    ActivitiesNSocieties: ActivitiesNSocieties, EDescription: EDescription, Grade: Grade,
                    MarkSheet_Transcript: MarkSheet_Transcript, Certificate: Certificate,
                },
                async: false,
                success: function (response) {
                    var Data = $.parseJSON(response.ActionResult.result[0]);
                    $scope.EducationID = Data[0].educationid;
                    $scope.FeedID = Data[0].feedid;
                    $("#SaveCollegeSchoolDetails").attr("FeedID", $scope.FeedID);

                    $("#addcollege").removeClass("bottomloader");
                    $("#SaveCollegeSchoolDetails").removeClass("disabled");
                    $rootScope.AboutAllInfoProfileDetail($scope.UserContactID)

                    thisid.closest(".screenbox").find(".screen-items>.screenbox-active").next().addClass("screenbox-active")
                    thisid.closest(".screenbox").find(".screen-items>.screenbox-active").prev().removeClass("screenbox-active")
                    //$(this).closest(".screenbox").find(".screen-items>.screenbox-active").prevAll().addClass("enable-screen")
                    //$(this).closest(".screenbox").find(".screen-items>.screenbox-active").nextAll().addClass("dis_enable-screen")

                    var indicator_trns_temp = thisid.closest(".screenbox").find(".screen-items>.screenbox-active").prevAll().length;
                    var indicator_trns = indicator_trns_temp + 1;
                    thisid.closest(".screenbox").find(".screen_indicators>span:nth-child(" + indicator_trns + ")").addClass("indicator-active");
                }
            });
        }, 15000);
        //data.append("ContactID", ContactID);
        //data.append("educationqualificationid", educationqualificationid);
        //data.append("educationdisciplineid", educationdisciplineid);
        //data.append("otherdiscipline_describe", otherdiscipline_describe);
        //data.append("educationinstitute", educationinstitute);
        //data.append("completionyearmonth", completionyearmonth);
        //data.append("visibilityid", visibilityid);
        //data.append("cityid", cityid);
        //data.append("CollegeMarksheet", CollegeMarksheet);
        //data.append("CollegeCertificate", CollegeCertificate);

        //$.ajax({
        //    cache: false,
        //    type: "POST",
        //    // url: 'web/SendFileToFTP?FolderPath=test&website_id=7',
        //    url: '/web/SendFileToFTP?FolderPath='+FolderPath+'&website_id=7',
        //    //url: '/workplace/UploadWorkTeamLog?WorkTeamID=' + FeedChannelID+'&PhotoType=Logo',
        //    data: data,
        //    processData: false,
        //    contentType: false,
        //    complete: function (response) {
        //        response = JSON.parse(response.responseText);
        //        //$.each(response, function (i) {
        //        //    var url = response[i].FileUrl;
        //        //    var ImageFileLength = response[i].ImageFileLength;
        //        //    var FeedObjectTypeID = response[i].FeedObjectTypeID;
        //        //    //crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), url.replace("https://cdn.grapevine.work/grapevine.work", ""));
        //        //    var activeDir = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
        //        //    if (i == 0) {

        //        //        Update_Old_Item_Pic(ContactID, activeDir, educationqualificationid, "CollegeMarksheet");
        //        //    }
        //        //    else {

        //        //        Update_Old_Item_Pic(ContactID, activeDir, educationqualificationid, "CollegeCertificate");
        //        //    }
        //        //})
        //    }

        //});
        //$.ajax({
        //    cache: false,
        //    type: "POST",
        //    url: '/web/Upload_Old_Items',
        //    data: data,
        //    processData: false,
        //    contentType: false,
        //    complete: function (data) {
        //    },
        //    error: function (xhr, ajaxOptions, thrownError) {
        //    },
        //    traditional: true
        //})
        //Geteditdetail();
    });

    function GetEducationExaminationAuthority(SearchExaminiatonAuthority) {
        $http.get("/workplace/GetEducationExaminationAuthority?SearchExaminiatonAuthority=" + SearchExaminiatonAuthority).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ExaminationAuthorityList = Data.table;
        });
    }

    $scope.SaveEducationMedia = function () {
        var ContactID = $scope.UserContactID;
        var FeedID = $("#SaveCollegeSchoolDetails").attr("FeedID");
        var FolderPath = "CollegeDocument/" + ContactID;
        var EducationMediaDesccription = $("#EducationMediaDesccription").val();
        var EducationMediaDesccriptionFile = $("#EducationMediaDesccriptionFile").get(0);
        var files_EducationMedia = EducationMediaDesccriptionFile.files;
        var Certificate = "";

        var fileData = new FormData();

        for (var i = 0; i < files_EducationMedia.length; i++) {
            fileData.append(files_EducationMedia[i].name, files_EducationMedia[i]);
        }

        if (files_EducationMedia.length > 0) {
            $("#addcollege").addClass("bottomloader");
            $("#SaveEducationMedia").addClass("disabled");
            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/SendFileToFTP?FolderPath=' + FolderPath,
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;

                        crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, FeedObjectTypeID, "0.0", "", "", "", EducationMediaDesccription);
                        setTimeout(function () {
                            M.toast({ html: "Record Saved." }, 1000);
                            $("#addcollege").removeClass("bottomloader");
                            $("#SaveEducationMedia").removeClass("disabled");
                            GetEucationalMediaDetails(FeedID);
                        }, 2000);

                    })

                }

            });
        }
    }

    $scope.CloseEducationPopup = function () {
        $("#SaveCollegeSchoolDetails").attr("FeedID", "");


        $("#addcollege").modal("close");


        $rootScope.GetEucationalDetails($scope.UserContactID);
    }

    //-------------------education-------------------------


    //--------------------add family member-------------------
    $(document).on("click", ".SaveContactFamilyMembers", function () {
        //var ContactID = GetParameterValues("ContactID");
        var ContactID = GetFeedChannelID();

        //var WebsiteID = GetParameterValues("WebsiteID");
        //var PrevPage = GetParameterValues("PrevPage");
        var VisibilityID = $(".VisibiltyFamilyMember").attr("VisibilityID");
        var FamilyMemberId = $(".GetMemberList").attr("contactid");
        var FamilyMemberStatusId = $(".GetMemberList").attr("RelatedFeedChannelID");
        var FamilyMemberStatus = $("#FamilyMemberStatusId option:selected").text();
        var RelationshipId = $("#FamilyMemberStatusId option:selected").attr("relationshipid");

        if (ContactID == null || ContactID == "" || ContactID == undefined) {

            return false;
        }
        if (FamilyMemberStatusId == null || FamilyMemberStatusId == "" || FamilyMemberStatusId == undefined) {
            M.toast({ html: "Please Select Family Member" }, 1000);
            
            return false;
        }
        if (FamilyMemberStatus == null || FamilyMemberStatus == "" || FamilyMemberStatus == undefined) {
            M.toast({ html: "Please Select Relation " }, 1000);
            
            return false;

        }
        
        else {
            if (VisibilityID == null || VisibilityID == "" || VisibilityID == undefined) {

                VisibilityID = "3";
            }
            SaveUpdateFamilyMembers("Insert", ContactID, FamilyMemberStatusId, RelationshipId, FamilyMemberStatus, VisibilityID);
        }
    });

    function SaveUpdateFamilyMembers(ActionType, Applicant_ID, Related_Applicant_ID, RelationshipId, Relationship, VisibilityID) {
        $.ajax({
            type: "GET",
            url: "/workplace/SaveUpdateFamilyMembers",
            data: { ActionType: ActionType, Applicant_ID: Applicant_ID, Related_Applicant_ID: Related_Applicant_ID, RelationshipId: RelationshipId, Relationship: Relationship, VisibilityID: VisibilityID },
            async: false,
            success: function (response) {

                if (ActionType == "Insert") {
                    M.toast({ html: "Family Member Added" }, 1000);
                }

                if (ActionType == "Delete") {
                    M.toast({ html: "Record Deleted" }, 1000);
                }

                $("#NameoftheMember").val("");
                $(".GetMemberList").attr("ContactID", "");
                $(".GetMemberList").attr("RelatedFeedChannelID", "");
                $(".GetMemberList").html("Enter Name of Person");

                $('#AddFamilyMembers').modal("close");
                $rootScope.Edit_ProfileJson($scope.UserContactID);
                $rootScope.AboutAllInfoProfileDetail($scope.UserContactID);
                //Geteditdetail();
                //window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=editpersonal";

            }
        })
    }
    //--------------------add family member-------------------

    //-----------------------------hobbies--------------------
    $(document).on("click", ".RemoveHobbies", function () {
        var HobbyID = $(this).attr("HobbyID");
        var ContactID = $(this).attr("ContactID");
        var FeedChannelID = GetFeedChannelID();
        var ActionType = "Delete";
        $.ajax({
            type: "GET",
            url: "/workplace/RemoveCustomerHobbies",
            data: { ActionType: ActionType, HobbyID: HobbyID, FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                $rootScope.GetCustomerHobbies(ContactID);
                //GetUSerHobbies();
                

            }
        })


    });

    $(document).on("click", "#SaveHobbiesbtn", function () {
        var ContactID = $scope.UserContactID;
        ////  var ContactID = GetParameterValues("ContactID");
        var FeedChannelID = GetFeedChannelID();
        //var WebsiteID = GetParameterValues("WebsiteID");
        //var PrevPage = GetParameterValues("PrevPage");
        var ActionType = "Insert";
        var HobbyID = "";
        $(".Hobbies:checked").each(function () {
            if (HobbyID == "") {
                HobbyID = $(this).attr("HobbyID");
            }
            else {
                HobbyID = HobbyID + "," + $(this).attr("HobbyID");
            }

        });


        $.ajax({
            type: "GET",
            url: "/workplace/InsertUpdateHobbies",
            data: { ActionType: ActionType, HobbyID: HobbyID, FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                M.toast({ html: "Hobbies Saved" });
                $("#hobbies").modal("close");
                //AllUserHobbies();
                $rootScope.GetCustomerHobbies(ContactID);
            }
        })
    })

    

    $(document).on("click", ".DeleteSkillRating", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var SkillID = $(this).attr("SkillID");
        var Rating = "0";
        var RatedByFeedChannelID = FeedChannelID;
        InsertSkillRating("Delete", FeedChannelID, SkillID, Rating, RatedByFeedChannelID);
        $("#AllUserSkills").find(".SkillDiv[SkillID='" + SkillID + "']").remove();
    });

    //skills
    

    function GetSkill() {
        $http.get("/workplace/GetSkill").then(function mySuccess(response) {
            $scope.Skills = response.data;

        });
    }
    $(document).on("click", ".SaveSkillRating", function () {
        var FeedChannelID = GetFeedChannelID();
        var SkillID = $(this).attr("SkillID");
        var Rating = $("#Ratingslider").val();
        var RatedByFeedChannelID = $("#user_FeedChannelID").val();
        InsertSkillRating("Insert", FeedChannelID, SkillID, Rating, RatedByFeedChannelID);
    });
    function InsertSkillRating(ActionType, FeedChannelID, SkillID, Rating, RatedByFeedChannelID) {
        $http.get("/workplace/InsertSkillRating?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&SkillID=" + SkillID + "&Rating=" + Rating + "&RatedByFeedChannelID=" + RatedByFeedChannelID).then(function mySuccess(response) {

            //$rootScope.GetSkillRating(FeedChannelID, "0", "0", FeedChannelID);
            $rootScope.GetSkillRating(FeedChannelID, "0", "0", "");
  
        });
    }
    
    $(document).on("click", ".GetContactSkillRating", function () {
        GetSkill();
        var FeedChannelID = GetFeedChannelID();
        $rootScope.GetSkillRating(FeedChannelID, "0", "0", FeedChannelID);
    });
    

    
    $(document).on("click", ".AllSkillUser", function () {
        var SkillID = $(this).attr("SkillID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        GetUserOnSkill(FeedChannelID, SkillID, "0");
    });
    function GetUserOnSkill(FeedChannelID, SkillID, RatedByFeedChannelID) {
        $http.get("/workplace/GetUserOnSkill?FeedChannelID=" + FeedChannelID + "&SkillID=" + SkillID + "&Rating=0&RatedByFeedChannelID=" + RatedByFeedChannelID).then(function mySuccess(response) {
            $scope.AllUserSkills = response.data;

        });
    }
    $(document).on("click", ".setSkillID", function () {
        var SkillID = $(this).attr("SkillID");
        
        $(".SaveSkillRating").attr("SkillID", SkillID);
    });
    $(document).on("click", ".clearSkill", function () {
        $(".SearchSkillDiv").addClass("hide");
    });
    $(document).on("keyup", "#SearchSkill", function () {
        if ($(this).val().length > 0) {
            $(".SearchSkillDiv").removeClass("hide");
        }
        else {
            $(".SearchSkillDiv").addClass("hide");
        }
    });
    //skills end



    $(document).on("change", ".Hobbies", function () {
        var set = new Array();
        var hobbyid = $(this).attr("hobbyid");
        var hobbyimg = $(this).attr("hobbyimg");
        var hobbyname = $(this).attr("hobbyname");

        $("#Savehobbies").html(" ");
        if ($(".Hobbies:checked").length > 0) {
            $("#SaveHobbiesbtn").removeClass("disabled");
        }
        else {
            $("#SaveHobbiesbtn").addClass("disabled");
        }
        $(".Hobbies:checked").each(function () {
            var hobbyid = $(this).attr("hobbyid");
            var hobbyimg = $(this).attr("hobbyimg");
            var hobbyname = $(this).attr("hobbyname");
            $("#Savehobbies").append('<div class="chip blue"><img src=' + hobbyimg + ' class="vam mr8px"><label class="c_white">' + hobbyname + '</label> <i class="close material-icons UnselectHobbies" HobbyID=' + hobbyid + '>close</i></div>');
        });
    });
    $(document).on("click", ".UnselectHobbies", function () {
        var HobbyID = $(this).attr("HobbyID");
        $('#hobbies-' + HobbyID).prop('checked', false);
    });
    //-----------------------------hobbies--------------------

})