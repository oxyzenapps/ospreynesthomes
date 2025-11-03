//var app = angular.module("EditProfile", []);
var app = angular.module("EditProfile", ['angular.filter', 'd-FileUpload']).config([
    '$compileProvider',
    function ($compileProvider) {
        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent):/);
    }
]);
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

app.controller("EditUserProfile", function ($scope, $http, $timeout, $compile, $rootScope) {
    
    $scope.LogUserDetail = [];
    function LoginUserDetails() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetLoginUserDetail",
            data: {},
            async: false,
            success: function (response) {
                if (response._ListLoginInfo.length > 0) {
                    $scope.GoogleApiKey = response._ListLoginInfo[0].GoogleApiKey;
                    $scope.Latitude = response._ListLoginInfo[0].Latitude;
                    $scope.Longitude = response._ListLoginInfo[0].Longitude;
                    $scope.customer_applicant = response._ListLoginInfo[0].ContactID;
                    $scope.FeedChannelID = response._ListLoginInfo[0].FeedChannelID;
                    loadGoogleChartsAPI($scope.Latitude, $scope.Longitude, $scope.GoogleApiKey);
                    $scope.UserName = response._ListLoginInfo[0].name;
                    
                }
            }
        })
    }
    LoginUserDetails();
    function NearByPlacePopup() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/NearByPlacePopup",
            success: function (response) {
                response = $compile(response)($scope);
                $("#NearByPlacePopup").append(response);
                setTimeout(function () {
                    basicModal($("#NearByPlacePopup").find(".modal"));
                }, 500);
            }
        });
    }
    //NearByPlacePopup();
    function loadGoogleChartsAPI(Latitude, Longitude, GoogleApiKey) {
        var script = document.createElement("script");
        //var Latitude = $("#Latitude").val();
        //var Longitude = $("#Longitude").val();
        //var GoogleApiKey = $("#GoogleApiKey").val();

        script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000";
        script.type = "text/javascript";
        document.getElementsByTagName("head")[0].appendChild(script);
        setTimeout(function () {
            //infowindow = new google.maps.InfoWindow();

        }, 3000)
    }
    //setTimeout(function () {
    //    CreateGrapevinePage();
    //}, 2000);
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

    $scope.urlParam = function (name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    

    function GetParameterValues(param) {
        var url = window.location.href.slice(window.location.href.indexOf('?') + 1).split('&');
        for (var i = 0; i < url.length; i++) {
            var urlparam = url[i].split('=');
            if (urlparam[0] == param) {
                return urlparam[1].split("#")[0];
            }
        }
    }

    $rootScope.GetSkillRating = function (FeedChannelID, SkillID, Rating, RatedByFeedChannelID) {
        $http.get("/workplace/GetMySkill?FeedChannelID=" + FeedChannelID + "&SkillID=" + SkillID + "&Rating=" + Rating + "&RatedByFeedChannelID=" + RatedByFeedChannelID).then(function mySuccess(response) {
            $scope.ContactSkills = response.data;
        });
    }


    $rootScope.Edit_ProfileJson = function (ContactID) {
        $http.get("/workplace/Edit_ProfileJson?ContactID=" + ContactID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.UserEditProfile = Data.table;


            //var DefaultPopUpId = GetParameterValues("PopUpIdFor");
            //var FromPage = GetParameterValues("FromPage");
            //if ((DefaultPopUpId != "" && DefaultPopUpId != undefined && DefaultPopUpId != null) && FromPage == "UserProfile") {
            //    if (DefaultPopUpId == "Work") {
            //        $(".editdetail").trigger("click");
            //        $scope.AddWorkDetails()
            //        $("#addworkplace").modal("open");
            //    }
            //    else if (DefaultPopUpId == "FamilyMembers") {
            //        $(".editdetail").trigger("click");
            //        $scope.AddWorkDetails()
            //        $("#addworkplace").modal("open");
            //    }


            //    else if (DefaultPopUpId == "Education") {
            //        $(".editdetail").trigger("click");
            //        $(".ShowEducationPop").trigger("click");
            //    }
            //    else if (DefaultPopUpId == "CurrentCity") {
            //        $scope.EditCurrentCity();
            //        $("#addcurentcity").modal("open");
            //    }
            //    else if (DefaultPopUpId == "HomeTown") {
            //        $scope.EditHometownCity();
            //        $("#addhometown").modal("open");
            //    }
            //    else if (DefaultPopUpId == "ContactInfo" || DefaultPopUpId == "BasicInfo") {
            //        $(".Editname").trigger("click");
            //    }
            //    else if (DefaultPopUpId == "EditRelationship") {
            //        $(".EditRelationship").trigger("click");

            //    }



            //}

        });
    }

    $rootScope.AboutAllInfoProfileDetail = function () {
        var ContactID = $("#customer_applicant").val();
        var ssn = $scope.urlParam("Contact_ID");

        AboutAllInfoProfile(ContactID);
        //ReturnPartial("_AboutInfoPage");
        GetContactFamily();
        //AboutAllInfoMoreProfile(ContactID);

        $scope.Mode = "";
        if (ContactID == ssn) {
            $scope.Mode = "Edit";
        }
        else {
            $scope.Mode = "Display";
        }
    }

    function AboutAllInfoProfile(ContactID) {
        $http.get("/workplace/AboutAllInfoProfile?ContactID=" + ContactID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.BasicDetail = Data.table[0];
            $scope.BasicDetail.ContactID = ContactID;
            $scope.EduInfo = Data.table1;
            $scope.WorkInfo = Data.table2;
            $scope.RelationShip = Data.table3[0];
            $scope.HobbyInfo = Data.table4;
            $scope.Social_MediaInfo = Data.table5;
            $scope.LangInfo = Data.table6;
            $scope.GroupInfo = Data.table7;
            $scope.PagesInfo = Data.table8;
            $scope.FeaImageInfo = Data.table9;
            $scope.ProfileImageInfo = Data.table10;
        });
    }

    function GetContactFamily() {
        var ContactFeedChannelID = $scope.urlParam("FeedChannelID");
        $http.get("/workplace/GetContactFamily?ContactFeedChannelID=" + ContactFeedChannelID + "&relatedfeedchannelid=").then(function mySuccess(response) {

            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ContactFamily = Data.table;

        });
    }

    $rootScope.GetCustomerHobbies = function (ContactID) {
        var ContactFeedChannelID = $scope.urlParam("FeedChannelID");
        $http.get("/workplace/GetCustomerHobbies?ContactFeedChannelID=" + ContactFeedChannelID).then(function mySuccess(response) {
            //$scope.ContactHobbies = response.data;
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ContactHobbies = Data.table;
        });
    }

    $rootScope.SkillOnLoad = function (ContactID) {
        var FeedChannelID = GetFeedChannelID();
        $rootScope.GetSkillRating(FeedChannelID, "0", "0", "", ContactID);
    }

    $scope.UserContactID = GetParameterValues("ContactID");
    var ContactID = GetParameterValues("ContactID");
    
    $rootScope.Edit_ProfileJson(ContactID);
    
    //$rootScope.SkillOnLoad($scope.UserContactID);
    $rootScope.GetCustomerHobbies(ContactID);
    $(".BankAccountTypeID").formSelect();


    

    

    $(document).on("click", ".ShowEditProfilePopUp", function () {
        //$('#seemoreuserprofile').modal("open");
        var PopupId = $(this).attr("PopupId");
        $("#" + PopupId).modal("open");
    });

    //--------------------------social media links-------------------------

    $scope.ode_insert_social_media=function () {
        $scope.SocialMediaOtherAccountsAdd = "0";
        $http.get("/workplace/ode_insert_social_media").then(function mySuccess(response) {
            $scope.BindSocialMediaList = $.parseJSON(response.data.ActionResult.result);


        });
    }

    Show_Insert_SocialMediaContact()

    function Show_Insert_SocialMediaContact() {
        var FeedChannelID = GetFeedChannelID();
        $("#AddOtherAccounts").val("");
        $("#AddSocialMediaListId").val("0");
        $(".AddSocialMediaListIdHtml").html("Select");


        $http.get("/workplace/Show_Insert_SocialMediaContact?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.SocialMediaContactList = $.parseJSON(response.data.ActionResult.result);

            
        });
    }
    //--------------------------social media links-------------------------

    

    $scope.SaveSocialMedia = function (ActionType) {
        var FeedChannelID = GetFeedChannelID();
        var Social_Media_Id = 0;
        var IsConnect = 1;
        var Contact_Social_Media_URL = "";
        if (ActionType == "Delete") {
            Social_Media_Id = this.x.social_media_id;
        }
        else if (ActionType == "Insert") {
            Social_Media_Id = $scope.main_model.social_media_id;
            Contact_Social_Media_URL = $scope.main_model.contact_social_media_url;
        }
        var Contact_Social_Media_ID = "";
        var Contact_Social_Media_Name = "";
        var SocialMediaSystemID = "";

        //Contact_Social_Media_ID = "harshit.rastogi23@yahoo.com";
        //Contact_Social_Media_Name = "Harshit Rastogi";
        //SocialMediaSystemID = "8646022225513903";

        $http.get("/workplace/Insert_SocialMediaContact?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&Social_Media_Id=" + Social_Media_Id
            + "&IsConnect=" + IsConnect + "&Contact_Social_Media_URL=" + Contact_Social_Media_URL + "&Contact_Social_Media_ID=" + Contact_Social_Media_ID
            + "&Contact_Social_Media_Name=" + Contact_Social_Media_Name + "&SocialMediaSystemID=" + SocialMediaSystemID).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    $scope.UserMediaList = $.parseJSON(response.data.ActionResult.result);
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.SaveSocialMedia("Get");
                }
            });
    }

    
    $rootScope.BindHobbies = function () {
        $http.get("/workplace/BindHobbies").then(function mySuccess(response) {
            $scope.HobbiesList = response.data;
        });
    }
    $rootScope.BindHobbies();
    
   
    //GetUSerHobbies();
    //function GetUSerHobbies() {
    //    var FeedChannelID = GetFeedChannelID();
    //    $http.get("/workplace/GetUSerHobbies?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
    //        $scope.UserHobbies = response.data;
    //    });
    //}
    GetAllLanguages();
    function GetAllLanguages() {
        $http.get("/workplace/GetAllContactLanguages").then(function mySuccess(response) {
            $scope.AllLanguages = response.data;
        });
    }

    

    BindStates();
    function BindStates() {
        $http.get("/workplace/BindStates").then(function mySuccess(response) {
            $scope.AllStates = response.data;
        });
    }
    
    $rootScope.GetEucationalDetails = function(ContactID) {
        var FeedChannelID = GetFeedChannelID();
        $http.get("/workplace/GetEucationalDetails?FeedChannelID=" + FeedChannelID + "&EducationID=0").then(function mySuccess(response) {
            $scope.EucationalList = $.parseJSON(response.data.ActionResult.result);
            $.each($scope.EucationalList, function (i) {
                $("#Education" + $scope.EucationalList[i].educationqualificationid).addClass("hide");
            });
        });
    }

    $rootScope.GetEucationalDetails($scope.UserContactID);
    
    GetCustomerFamilyMember($scope.UserContactID);
    function GetCustomerFamilyMember(ContactID) {
        $http.get("/workplace/GetCustomerFamilyMember?ContactID=" + ContactID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.CustomerFamilyMember = Data.table;
        });
    }
    GetContactFamily();

    function GetContactFamily() {
        var ContactFeedChannelID = GetFeedChannelID();
        $http.get("/workplace/GetContactFamily?ContactFeedChannelID=" + ContactFeedChannelID + "&relatedfeedchannelid=").then(function mySuccess(response) {

            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ContactFamily = Data.table;

        });
    }

    
    

    GetCountryCode();
    function GetCountryCode() {
        $http.get("/OxyzenCRM/bind_CountryCode").then(function mySuccess(response) {
            $scope.CountryCodeList = $.parseJSON(response.data.ActionResult.result);

        });
    }

    
    GetApplicantAdress($scope.UserContactID);
    function GetApplicantAdress(ContactID) {
        var FeedChannelID = GetFeedChannelID();
        
        
        $http.get("/workplace/GetUserAddress?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.ApplicantAdress = response.data;
        });

        //$http.get("/workplace/GetApplicantAdress?ContactID=" + ContactID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
        //    $scope.ApplicantAdress = response.data;
        //});
    }
    //GetContactFEaturedImages(ContactID);
    //function GetContactFEaturedImages(ContactID) {
    //    $http.get("/workplace/GetContactFEaturedImages?ContactID=" + ContactID).then(function mySuccess(response) {
    //        $scope.userFeaImage = response.data;
    //    });
    //}
    //Company_Profile_Details("");
    //$(document).on("keyup", "#SearchCompany", function () {
    //    var SearchString = $(this).val();
    //    if (SearchString.length > 3) {
    //        Company_Profile_Details(SearchString);
    //    }
    //});
    //function Company_Profile_Details(FilterName) {
    //    var ContactID = $scope.UserContactID;
    //    var PageSizees = "10";
    //    $http.get("/Home/Company_Profile_Details?Applicant_id=" + ContactID + "&FilterName=" + FilterName+"&PageSizees=" + PageSizees).then(function mySuccess(response) {
    //        $scope.CompanyList = response.data;
    //    });
    //}



    



    function show_AddressRegistration(company_id) {
        $http.get("/web/show_AddressRegistration?company_id=" + company_id).then(function mySuccess(response) {
            $scope.CompanyAddress = response.data;
        });
    }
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
    $(document).on("keyup", ".SearchAudioFile", function () {
        //var SearchString = $(this).prev().val();
        var SearchString = $(this).val();
        if (SearchString.length > 3) {
            if ($("#addmusic_media").hasClass("active")) {
                crm_get_Feed_media_details(gFeedChannelID, "0", "0", "0", "0", "0", "1", "0", "0", SearchString, "0", "0", "0", "0", "0", "0", "1", "10")
            }
            else {
                GetAllSpinVideosJson("0", "13", "", "0", "1", SearchString);
            }
            //GetAllSpinVideosJson("0", "13", "", "0", "1", SearchString);
        }
    });
    $(document).on("click", ".OpenMyAnthem", function () {

        GetAllSpinVideosJson("0", "13", "", "0", "1", "");
    });
    function GetAllSpinVideosJson(FeedChannelID, ObjectTypeID, ContactID, SearchID, PageNo, SearchString, GetType) {
        GetFeedChannelID();

        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=" + SearchID + "&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() + "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=" + FeedChannelID + "&ContactID=" + ContactID + "&ActivityID=0&FeedBy=&PageNo=" + PageNo + "&FeedID=0&SearchString=" + SearchString + "&ParticipantTypeID=0&ObjectTypeID=" + ObjectTypeID + "&Isposted=1&ExcludeContactID=&DateUpto=0&LoginFeedChannelID=" + gFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;

            if (PageNo == "1" && SearchString == "") {
                $scope.AllSpinAudio = response.data;
            }
            else {
                $scope.AllSpinAudio._AllFeeds = $scope.AllSpinAudio._AllFeeds.concat(response.data._AllFeeds);
                $scope.AllSpinAudio.PageNo = PageNo;
            }
            setTimeout(dom_pxvalue, 1000);

            //if (SearchString != "") {
            //    $scope.AllSpinSearchedAudio = response.data;
            //}
        });
        //if (PageNo == "1" && SearchString == "") {
        //    crm_get_Feed_media_details(gFeedChannelID, "0", "0", "0", "0", "0", "1", "0", "0", SearchString, "0", "0", "0", "0", "0", "0", "1", "10");
        //}
        //else {
        //    crm_get_Feed_media_details(gFeedChannelID, "0", "0", "0", "0", "0", "1", "0", "0", SearchString, "0", "0", "0", "0", "0", "0", PageNo, "10");
        //}
    }
    $(document).on("click", ".MediaAnthem", function () {
        //var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_get_Feed_media_details(gFeedChannelID, "0", "0", "0", "0", "0", "1", "0", "0", "", "0", "0", "0", "0", "0", "0", "1", "10");

    });

    


    function crm_get_Feed_media_details(LoginFeedChannelID, PageID, ArtistTypeFlag, ArtistFlag, AlbumFlag, SeasonFlag, TrackFlag, PlaylistFlag, SpotLightFlag, SearchString, FeedAlbumID, PlayListID, SectionID, AudioBitRateFlag, VideoBitRateFlag, VideoResolutionFlag, PageNo, PageSize) {
        if (PageNo == undefined) {
            PageNo = "1";
        }
        if (PageSize == undefined) {
            PageSize = "10";
        }
        $http.get("/workplace/crm_get_Feed_media_details?LoginFeedChannelID=" + LoginFeedChannelID + "&PageID=" + PageID + "&AudioBitRateFlag=" + AudioBitRateFlag + "&VideoBitRateFlag=" + VideoBitRateFlag + "&VideoResolutionFlag=" + VideoResolutionFlag + "&ArtistTypeFlag=" + ArtistTypeFlag + "&ArtistFlag=" + ArtistFlag + "&AlbumFlag=" + AlbumFlag + "&SeasonFlag=" + SeasonFlag + "&TrackFlag=" + TrackFlag + "&PlaylistFlag=" + PlaylistFlag + "&SpotLightFlag=" + SpotLightFlag + "&SearchString=" + SearchString + "&FeedAlbumID=" + FeedAlbumID + "&PlayListID=" + PlayListID + "&SectionID=" + SectionID + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (PageNo == "1" && SearchString == "") {
                $scope.AllMediaAudio = response.data;
            }
            else {
                $scope.AllMediaAudio._MediaTrack = $scope.AllMediaAudio._MediaTrack.concat(response.data._MediaTrack);
                $scope.AllMediaAudio.PageNo = PageNo;
            }
            setTimeout(dom_pxvalue, 1000);
            //if (SearchString != "") {
            //    $scope.AllSpinSearchedAudio = response.data;
            //}
        });
    }
    $scope.AllSpinSearchedAudio = function () {
        if ($("#addmusic_uploads").hasClass("active")) {
            $scope.AllSpinSearchedAudio = $scope.AllSpinAudio;
        }
        else {
            $scope.AllSpinSearchedAudio = $scope.AllMediaAudio;
        }
    }
    $(document).on("click", ".SelectAnthemSong", function () {
        var Statustext = $(this).attr("Statustext");
        var AnthemTrackFeedID = $(this).attr("AnthemTrackFeedID");
        GetFeedChannelID();
        StatusAnthem(Statustext, AnthemTrackFeedID, "1");
    });
    function StatusAnthem(Statustext, AnthemTrackFeedID, PinAnthemToProfile) {
        $.ajax({
            url: "/workplace/crm_update_feedChannel_StatusAnthem",
            type: 'POST',
            data: { FeedChannelID: gFeedChannelID, Statustext: Statustext, AnthemTrackFeedID: AnthemTrackFeedID, PinAnthemToProfile: PinAnthemToProfile },
            async: false,
            success: function (response) {
                M.toast({ html: "Song Added" }, 1000);
                EditAnthemDetails();
                $("#addMusic").modal("close");
            }
        });
    }

    $("#addMusic").scroll(function (e) {
        var windowheight = $("#addMusic").height();
        var documentheight = $(this).find(".AllSpinAudio").height();
        if ($("#addmusic_media").hasClass("active")) {
            documentheight = $(this).find(".AllSpinMediaAudio").height();
        }
        var scrolltop = $("#addMusic").scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $("#addMusic").find(".AllSpinAudio").last().attr("PageNo");
            if ($("#addmusic_media").hasClass("active")) {
                PageNo = $("#addMusic").find(".AllSpinMediaAudio").last().attr("PageNo");
            }
            var SearchID = $("#addMusic").find(".AllSpinAudio").last().attr("SearchID");
            var FeedChannelID = "0";
            var ContactID = "";
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                if ($("#addmusic_media").hasClass("active")) {
                    crm_get_Feed_media_details(gFeedChannelID, "0", "0", "0", "0", "0", "1", "0", "0", "", "0", "0", "0", "0", "0", "0", PageNo, "10")
                }
                else {
                    GetAllSpinVideosJson(FeedChannelID, "13", ContactID, SearchID, PageNo, "", "");
                }
            }
        } else {
            // $("body").removeClass("bottomloader");
        }
    });

    $(document).on("click", ".EditAnthemSong", function () {
        EditAnthemDetails();
    });
    $(document).on("change", ".PinAnthem", function () {
        var Statustext = $(this).attr("Statustext");
        var AnthemTrackFeedID = $(this).attr("AnthemTrackFeedID");
        var PinAnthemToProfile = $(this).prop("checked");
        if (PinAnthemToProfile == true) {
            PinAnthemToProfile = "1";
        }
        else {
            PinAnthemToProfile = "0";
        }
        GetFeedChannelID();
        $.ajax({
            url: "/workplace/crm_update_feedChannel_StatusAnthem",
            type: 'POST',
            data: { FeedChannelID: gFeedChannelID, Statustext: Statustext, AnthemTrackFeedID: AnthemTrackFeedID, PinAnthemToProfile: PinAnthemToProfile },
            async: false,
            success: function (response) {
            }
        });
    });

    function EditAnthemDetails() {
        var ContactID = $scope.UserContactID;
        $http.get("/workplace/EditAnthemDetails?ContactID=" + ContactID).then(function mySuccess(response) {
            $scope.AnthemDetails = response.data;

            var name = $scope.AnthemDetails._FeedObjectFilePath[0].FeedText;
            if (name == "") {
                name = $scope.AnthemDetails._FeedObjectFilePath[0].FileName;
            }
            $(".NameEditSong").html(name);
            setTimeout(dom_pxvalue, 1000);
        });
    }
    search_Friends("");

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
        var ContactID = $(this).attr("ContactID");
        var full_name = $(this).attr("full_name");
        var FriendFeedChannelID = $(this).attr("FriendFeedChannelID");
        $(".selectuserulFamily").hide();
        $("#NameoftheFamilyMember").val(full_name);
        $("#NameoftheFamilyMember").attr("ContactID", ContactID);
        $("#NameoftheFamilyMember").attr("RelatedFeedChannelID", FriendFeedChannelID);


        $("#CustomListMember").val(full_name);
        $("#CustomListMember").attr("ContactID", ContactID);
        $("#CustomListMember").attr("FriendFeedChannelID", FriendFeedChannelID);
    });
    $(document).on("keyup", "#NameoftheFamilyMember", function () {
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


    $(document).on("click", ".selectlistname", function () {
        var listname = $(this).attr("listname");

        $(".selecturlcustomlist").hide();
        $("#listname").val(listname);
        $("#listname").attr("listname", listname);
    });
    $(document).on("keyup", "#listname", function () {
        if ($(this).val().trim() != "") {
            $(".selecturlcustomlist").show();
        }

    });


    

    







    
    

    

    //function InsertNonBankAccount(NonBankCompanyID, AddressID, AccountNumber, BankAccountTypeID, AccountDescription, OpenedSince, Status, primary) {
    //    $http.get("/workplace/InsertNonBankAccount?NonBankCompanyID=" + NonBankCompanyID + "&AddressID=" + AddressID + "&AccountNumber=" + AccountNumber
    //        + "&BankAccountTypeID=" + BankAccountTypeID + "&AccountDescription=" + AccountDescription + "&OpenedSince=" + OpenedSince + "&Status=" + Status + "&primary=" + primary).then(function mySuccess(response) {
    //    });
    //}
    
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


    

    

    $(document).on("click", ".DeleteRelationship", function () {
        var ContactFeedChannelID = GetFeedChannelID();
        var RelationshipWithFeedChannelID = $(this).attr("relationshipwithfeedchannelid");
        //var ContactID = $scope.UserContactID;
        //var WebsiteID = GetParameterValues("WebsiteID");
        //var PrevPage = GetParameterValues("PrevPage");
        $.ajax({
            type: "GET",
            url: "/workplace/DeleteRelationship",
            data: { ContactFeedChannelID: ContactFeedChannelID, RelationshipWithFeedChannelID: RelationshipWithFeedChannelID },
            async: false,
            success: function (response) {
                M.toast({ html: "Deleted Successfully" });
                var ContactID = GetParameterValues("ContactID");
                $rootScope.Edit_ProfileJson(ContactID);
                // window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID;

                //Geteditdetail();

            }
        })
    });


    //$(document).on("click", ".EditImages", function () {
    //    var ContactID = GetParameterValues("ContactID");
    //    var WebsiteID = GetParameterValues("WebsiteID");
    //    var PrevPage = GetParameterValues("PrevPage");
    //    var ImageID=0;
    //    $.ajax({
    //        url: "/web/GetContactFEaturedImages",
    //        type: 'POST',
    //        data: { ContactID:ContactID,ImageID:ImageID},
    //        async: false,
    //        success: function (response) 
    //        {
    //            $.each(response, function (i) {
    //                $("#images"+i).attr("src", response[i].ImagePath);  
    //                $("#images"+i).attr("ImageID", response[i].ImageID);  
    //                $("#images"+i).attr("ContactID", response[i].ContactID);  
    //            });      
    //        }
    //    });
    //    $("#featured").modal("open");

    //});


    


    //----------------------------

    $(document).on("change", ".CreatePublic", function () {

        var VisibilityID = 3;
        var types = $(this).attr("types");
        var FeedChannelID = GetFeedChannelID();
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
        if (ContactAddressId == "" || ContactAddressId == null || ContactAddressId == undefined) {
            ContactAddressId = "0";
        }

        $http.get("/workplace/UpdateVisibilty?FeedChannelID=" + FeedChannelID + "&CustomListID=" + CustomListID + "&FriendFeedChannelID=" + FriendFeedChannelID + "&VisibilityID=" + VisibilityID + "&types=" + types + "&ContactAddressId=" + ContactAddressId).then(function mySuccess(response) {
            var ContactID = $scope.UserContactID;
            $rootScope.Edit_ProfileJson(ContactID);
        });
    }
    //------------------------------------




    function DeleteCustomerList(CustomListID, friendid, ContactID) {

        $.ajax({
            type: "GET",
            url: "/workplace/DeleteCustomList",
            data: { CustomListID: CustomListID, friendid: friendid, ContactID: ContactID },
            async: false,
            success: function (response) {

            }
        })

    }

    //$(document).on("change", ".CreatePublic", function () {

    //    var ContactID = GetParameterValues("ContactID");
    //    var WebsiteID = GetParameterValues("WebsiteID");
    //    var AutoID = $(this).attr("AutoID");
    //    var VisibilityID = 3;
    //    var types = $(this).attr("types");
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/UpdateVisibilty",
    //        data: { ContactID: ContactID, AutoID: AutoID, VisibilityID: VisibilityID, types: types },
    //        async: false,
    //        success: function (response) {

    //        }
    //    })

    //});

    //$(document).on("click", ".SaveCustomList", function () {
    //    var ContactID = GetParameterValues("ContactID");
    //    var WebsiteID = GetParameterValues("WebsiteID");
    //    var PrevPage = GetParameterValues("PrevPage");
    //    var CustomListMember = $("#CustomListMember").attr("contactid");
    //    var CustomListName = $('#CustomListName option:selected').val();
    //    var FeedVisibilityID = $(this).attr("VisibilityID");
    //    var listid = $(".AddCustomListMember").attr("customlistid");


    //    var CustomListImagepath = "";

    //    if (ContactID == null || ContactID == "" || ContactID == undefined) {

    //        return false;
    //    }
    //    if (CustomListMember == null || CustomListMember == "" || CustomListMember == undefined) {

    //        alert("Please Member")
    //        return false;
    //    }
    //    if (CustomListName == null || CustomListName == "" || CustomListName == undefined) {

    //        alert("Pleas Custom List Name ");
    //        return false;

    //    }

    //    else {
    //        if (OldCustomListId > 0) {
    //            DeleteCustomerList(OldCustomListId, CustomListMember, ContactID)

    //        }

    //        $.ajax({
    //            url: "/workplace/CreateCustomList",
    //            type: 'POST',
    //            data: { ContactID: ContactID, CreateNewCustomListName: CustomListName, CustomListID: CustomListID, FriendID: CustomListMember, FeedVisibilityID: FeedVisibilityID },
    //            async: false,
    //            success: function (response) {

    //            }
    //        });
    //        //$.ajax({
    //        //    type: "GET",
    //        //    url: "/web/SaveCustomListMembers",
    //        //    data: { FeedContactID: ContactID, CustomListName: CustomListName, CustomListImagepath: CustomListImagepath, FriendID: CustomListMember },
    //        //    async: false,
    //        //    success: function (response) {

    //        //    }
    //        //})
    //        GetAllCustomListMember(ContactID, listid);
    //    }
    //});



    $(document).on("change", ".FileUploador", function () {
        var ContactID = $scope.UserContactID;
        //var WebsiteID = GetParameterValues("WebsiteID");
        //var PrevPage = GetParameterValues("PrevPage");
        var id = $(this).attr("id");
        var imgid = $(this).attr("imgid");
        resizePhotos(this).then((response) => {
            var ImageID = $("#" + imgid).attr("ImageID");

            if (ImageID == null || ImageID == undefined || ImageID == "") {
                ImageID = 0
            }
            var fileUpload = $("#" + id).get(0);
            var files = fileUpload.files;
            var data = new FormData();
            data.append("ImageID", ImageID);

            var FeaturedImages = document.getElementById(id).files[0];
            data.append("FeaturedImages", FeaturedImages);
            if (imgid == "" || imgid == null || imgid == undefined) {
                return false;
            } else {
                $("#" + imgid).fadeIn("fast").attr('src', URL.createObjectURL(document.getElementById(id).files[0]));
            }
            data.append("FeaturedImages", FeaturedImages);
            data.append("ContactID", ContactID);
            if (ContactID == "" || ContactID == null || ContactID == undefined) {
            }
            else {
                var FolderPath = "UserFeatureImages/" + ContactID;
                $.ajax({
                    cache: false,
                    type: "POST",
                    // url: 'web/SendFileToFTP?FolderPath=test&website_id=7',
                    url: '/workplace/SendFileToFTP?FolderPath=' + FolderPath + '&website_id=7',
                    //url: '/workplace/UploadWorkTeamLog?WorkTeamID=' + FeedChannelID+'&PhotoType=Logo',
                    data: data,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            //crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                            var activeDir = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                            SaveUserFeatureImages(ContactID, ImageID, activeDir);
                        })
                    }

                });
                //$.ajax({
                //    cache: false,
                //    type: "POST",
                //    url: '/web/AddFeaturedImages',
                //    data: data,
                //    processData: false,
                //    contentType: false,
                //    complete: function (data) {

                //    },
                //    error: function (xhr, ajaxOptions, thrownError) {
                //    },
                //    traditional: true
                //})
            }
        });
    });
    function SaveUserFeatureImages(ContactID, ImageID, activeDir) {
        $.ajax({
            url: "/workplace/SaveUserFeatureImages",
            type: 'POST',
            data: { ContactID: ContactID, ImageID: ImageID, activeDir: activeDir },
            async: false,
            success: function (response) {
                TotalImageCount = response;
            }
        });
    }

    $(document).on("change", "#FeaturedImages", function () {
        resizePhotos(this).then((response) => {
            var input = document.getElementById('FeaturedImages');
            var ContactID = $scope.UserContactID;
            //var WebsiteID = GetParameterValues("WebsiteID");
            //var PrevPage = GetParameterValues("PrevPage");
            var ImageID = 0;
            var TotalImageCount = 0;
            var FinalRemaining = 0;
            var fileUpload = $("#FeaturedImages").get(0);
            var files = fileUpload.files;
            var data = new FormData();
            data.append("ImageID", ImageID);
            data.append("ContactID", ContactID);

            $.ajax({
                url: "/workplace/GetContactImageCount",
                type: 'POST',
                data: { ContactID: ContactID },
                async: false,
                success: function (response) {
                    TotalImageCount = response;
                }
            });
            FinalRemaining = 9 - TotalImageCount;
            if (input.files.length > FinalRemaining) {

            } else {

                FinalRemaining = input.files.length;
            }
            if (input.files.length > FinalRemaining) {
                alert("Sorry Only" + FinalRemaining + "Images is Uploaded");
                for (var i = 0; i < FinalRemaining; i++) {
                    TotalImageCount = parseInt(TotalImageCount) + i;
                    $("#images" + TotalImageCount).fadeIn("fast").attr('src', URL.createObjectURL($("#FeaturedImages").get(0).files[i]));
                }

                for (var i = 0; i < FinalRemaining; i++) {
                    var FeaturedImages = document.getElementById("FeaturedImages").files[i];
                    data.append("FeaturedImages", FeaturedImages);
                    var FolderPath = "UserFeatureImages/" + ContactID;
                    $.ajax({
                        cache: false,
                        type: "POST",
                        // url: 'web/SendFileToFTP?FolderPath=test&website_id=7',
                        url: '/workplace/SendFileToFTP?FolderPath=' + FolderPath + '&website_id=7',
                        //url: '/workplace/UploadWorkTeamLog?WorkTeamID=' + FeedChannelID+'&PhotoType=Logo',
                        data: data,
                        processData: false,
                        contentType: false,
                        complete: function (response) {
                            response = JSON.parse(response.responseText);
                            $.each(response, function (i) {
                                var url = response[i].FileUrl;
                                var ImageFileLength = response[i].ImageFileLength;
                                var FeedObjectTypeID = response[i].FeedObjectTypeID;
                                //crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                                var activeDir = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                                SaveUserFeatureImages(ContactID, ImageID, activeDir);
                            })
                        }

                    });
                    //$.ajax({
                    //    cache: false,
                    //    type: "POST",
                    //    url: '/web/AddFeaturedImages',
                    //    data: data,
                    //    processData: false,
                    //    contentType: false,
                    //    complete: function (data) {

                    //    },
                    //    error: function (xhr, ajaxOptions, thrownError) {
                    //    },
                    //    traditional: true
                    //})
                }

            } else {

                for (var i = 0; i < FinalRemaining; i++) {
                    TotalImageCount = parseInt(TotalImageCount) + i;
                    $("#images" + TotalImageCount).fadeIn("fast").attr('src', URL.createObjectURL($("#FeaturedImages").get(0).files[i]));
                }

                for (var i = 0; i < FinalRemaining; i++) {
                    var FeaturedImages = document.getElementById("FeaturedImages").files[i];
                    data.append("FeaturedImages", FeaturedImages);
                    var FolderPath = "UserFeatureImages/" + ContactID;
                    $.ajax({
                        cache: false,
                        type: "POST",
                        // url: 'web/SendFileToFTP?FolderPath=test&website_id=7',
                        url: '/workplace/SendFileToFTP?FolderPath=' + FolderPath + '&website_id=7',
                        //url: '/workplace/UploadWorkTeamLog?WorkTeamID=' + FeedChannelID+'&PhotoType=Logo',
                        data: data,
                        processData: false,
                        contentType: false,
                        complete: function (response) {
                            response = JSON.parse(response.responseText);
                            $.each(response, function (i) {
                                var url = response[i].FileUrl;
                                var ImageFileLength = response[i].ImageFileLength;
                                var FeedObjectTypeID = response[i].FeedObjectTypeID;
                                //crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                                var activeDir = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                                SaveUserFeatureImages(ContactID, ImageID, activeDir);
                            })
                        }

                    });
                    //$.ajax({
                    //    cache: false,
                    //    type: "POST",
                    //    url: '/web/AddFeaturedImages',
                    //    data: data,
                    //    processData: false,
                    //    contentType: false,
                    //    complete: function (data) {

                    //    },
                    //    error: function (xhr, ajaxOptions, thrownError) {
                    //    },
                    //    traditional: true
                    //})

                }
            }
        });
    });
    //$(document).on("click", ".finalySaveAllImage", function () {To be Check
    //    var ContactID = $scope.UserContactID;
    //    var WebsiteID = GetParameterValues("WebsiteID");
    //    var PrevPage = GetParameterValues("PrevPage");
    //    window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=editpersonal";
    //});

    $rootScope.GetContactLanguages = function () {
        var ContactFeedchannelID = GetFeedChannelID();
        $http.get("/workplace/GetContactLanguages?ContactFeedchannelID=" + ContactFeedchannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ContactLanguage = Data.table;
        });
    }
    $rootScope.GetContactLanguages();

    //----------------------------------------
    $(document).on("keyup", "#EducationCompanyPage", function () {
        if ($(this).val().trim() != "") {
            $(".selectEduPageDiv").show();
            if ($(this).val().trim().length > 2) {
                get_SearchGrapevine($(this).val().trim(), "0", "1", "15", "0", "1", "1", "20");
            }
        }
        else {
            $(".selectEduPageDiv").hide();
        }
    });
    $(document).on("click", ".EduselectPageFeedchannelId", function () {
        var FeedChannel_ID = $(this).attr("FeedChannel_ID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        $(".selectEduPageDiv").hide();
        $("#EducationCompanyPage").val(FeedChannelTitle);
        $("#EducationCompanyPage").attr("FeedChannel_ID", FeedChannel_ID);
    });
    $(document).on("click", ".SetEducationLocation", function () {
        var PlaceName = $(this).attr("PlaceName");
        var CityID = $(this).attr("CityID");
        var LocalityID = $(this).attr("LocalityID");
        $("#GraduatedCity").attr("CityID", CityID);
        $("#GraduatedCity").attr("LocalityID", LocalityID);
        $("#GraduatedCity").val(PlaceName);
    });
    
    

    

    function search_Company(CompanyFilterName) {
        $http.get("/workplace/GetCompanyName?CompanyFilterName=" + CompanyFilterName).then(function mySuccess(response) {
            $scope.search_Company = response.data;

        });
    }

    $(document).on("click", ".selectuser", function () {
        var Company_ID = $(this).attr("Company_ID");
        var CompanyName = $(this).attr("CompanyName");
        var PageFeedChannelID = $(this).attr("PageFeedChannelID");
        $(".selectuserul").hide();
        $("#CompanyName").val(CompanyName);
        $("#CompanyName").attr("Company_ID", Company_ID);
        //$("#CompanyName").attr("PageFeedChannelID", PageFeedChannelID);
    });
    
    
    
    
    
    
    

    
    
    
    

    var AutoID = "";
    var ContactID = "";
    var RecordID = "";
    var CompanyIDs = "";
    var DateofJoining = "";
    var DateofLastIncrement = "";
    var WorkEmailID = "";
    var WorkMobilenumber = "";
    var CityIds = "";
    var VisibilityID = "";
    var DescribeWork = "";
    var CompanyName = "";
    var city = "";

    

    $scope.BindInstituteType = function () {
        var FeedChannelPageTypeID = "9";
        crm_get_Feed_PageCategory(FeedChannelPageTypeID, "Business");
    }

    function crm_get_Feed_PageCategory(FeedChannelPageTypeID, Mode) {
        $http.get("https://grapevine.work/workplace/crm_get_Feed_PageCategory?FeedChannelPageTypeID=" + FeedChannelPageTypeID).then(function mySuccess(response) {

            
            $scope.PageCategory = response.data;
            
        });
    }

    
    //$(document).on("click", ".EditWorkDetails", function () {
    //    ContactID = $(this).attr("ContactID");
    //    AutoID = $(this).attr("autoid");
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/GetWorkDetails",
    //        data: { ContactID: ContactID, AutoID: AutoID },
    //        async: false,
    //        success: function (response) {  
    //            $("#SaveWorkData").attr("Mode", "Edit");
    //            $("#CompanyName").attr("Company_ID", response[0].CompanyID);
    //            $("#CompanyName").val(response[0].CompanyName);
    //            $("#WorkCompanyPage").attr("FeedChannel_ID", response[0].CompanyFeedChannelID);
    //            var TitlePage = response[0].CompanyFeedChannelTitle;
    //            if (TitlePage == "Dummy Channel For Message") {
    //                TitlePage = "";
    //            }
    //            $("#WorkCompanyPage").val(TitlePage);
    //            $("#CurrentDesignation").val(response[0].CurrentDesignation);
    //            var Locality = response[0].Locality;
    //            var City = response[0].City;
    //            if (Locality != '') {
    //                $("#WorkplceCity").val(Locality+","+City);
    //            }
    //            else {
    //                $("#WorkplceCity").val(City);
    //            }
    //            $("#WorkEmailID").val(response[0].WorkEmailID);
    //            $("#WorkMobilenumber").val(response[0].WorkMobilenumber);
    //            $("#DescribeWork").val(response[0].DescribeWork);
    //            $("#DateofJoining").val(response[0].DateofJoining);
    //            $("#DateofLeaving").val(response[0].LeavingYearandMonth);
    //            if (response[0].CurrentlyWorkhere == "1") {
    //                $(".CheckWorking[value='1']").prop("checked", true);
    //                $("#DateLeavingDiv").addClass("d-none");
    //            }
    //            else {
    //                $(".CheckWorking[value='0']").prop("checked", true);
    //                $("#DateLeavingDiv").removeClass("d-none");
    //            }
    //            $("#WorkplceCity").attr("CityID", response[0].CityID);
    //            $("#WorkplceCity").attr("LocalityID", response[0].LocalityID);                
    //            $(".VisibiltyWork").attr("VisibilityID", response[0].VisibilityID);
    //            if (response[0].VisibilityID == "3") {
    //                $(".VisibiltyWork").html("Public");
    //            }
    //            else if (response[0].VisibilityID == "4") {
    //                $(".VisibiltyWork").html("Friends");
    //            }
    //            else if (response[0].VisibilityID == "7") {
    //                $(".VisibiltyWork").html("Only me");
    //            }
    //            $("#WorkSalary").val(response[0].Salary);
    //            $("#WorkSalaryCurrency [Symbol='" + response[0].SalaryCurrency + "']").prop("selected", true);
    //            $("#WorkSalaryCurrency").formSelect();
    //            $("#WorkSalaryType [unitid='" + response[0].SalaryPeriodTypeID + "']").prop("selected", true);
    //            $("#WorkSalaryType").formSelect();

    //            $("#AppointmentLetterDocname").val(response[0].AppointmentLetter.replace("/WorkDoc/" + ContactID + "/", ""));
    //            $("#ExperienceLetterDocname").val(response[0].ExperienceLetter.replace("/WorkDoc/" + ContactID + "/", ""));
    //            $("#RelievingLetterDocname").val(response[0].RelievingLetter.replace("/WorkDoc/" + ContactID + "/", ""));
    //            $("#IncrementLetterDocname").val(response[0].IncrementLetters.replace("/WorkDoc/" + ContactID + "/", ""));
    //            $("#SalarySlipDocname").val(response[0].SalarySlips.replace("/WorkDoc/" + ContactID + "/", ""));
    //            $("#WorkAppointmentLetterDoc").attr("Path", response[0].AppointmentLetter);
    //            $("#WorkExperienceLetterDoc").attr("Path", response[0].ExperienceLetter);
    //            $("#WorkRelievingLetterDoc").attr("Path", response[0].RelievingLetter);
    //            $("#WorkIncrementLetterDoc").attr("Path", response[0].IncrementLetters);
    //            $("#WorkSalarySlipDoc").attr("Path", response[0].SalarySlips);
    //            //   AutoID =response[0].AutoID; 
    //            //   ContactID = response[0].ContactID;
    //            //    RecordID = response[0].RecordID;
    //            CompanyIDs = response[0].CompanyID;
    //            //    DateofJoining = response[0].DateofJoining;
    //            DateofLastIncrement = response[0].DateofLastIncrement;
    //            WorkEmailID = response[0].WorkEmailID;
    //            WorkMobilenumber = response[0].WorkMobilenumber;
    //            CityIds = response[0].CityID;
    //            VisibilityID = response[0].VisibilityID;
    //            DescribeWork = response[0].DescribeWork;
    //            CompanyName = response[0].CompanyName;
    //            //city = response[0].city;
    //            M.updateTextFields();

    //        }
    //    })
    //    $("#addworkplace").modal("open");
    //});

    var Latitute = "";
    var Longtitute = "";
    var CurrentAddress = "";

    ////$(document).on("click", ".GetCurrentAddress", function () {

    ////    var ContactID = $scope.UserContactID;
    ////    //var WebsiteID = GetParameterValues("WebsiteID");
    ////    //var PrevPage = GetParameterValues("PrevPage");
    ////    $.ajax({
    ////        type: "GET",
    ////        url: "/workplace/GetCurrentLoation",
    ////        data: { ContactID: ContactID, WebsiteID: "9" },
    ////        async: false,
    ////        success: function (response) {
    ////            //$("#AddressLine1").val(response[0].Address);

    ////            if (response.length > 0) {
    ////                CurrentAddress = response[0].Address;
    ////                $("#PinCode").val(response[0].Pincode);
    ////                $("#AddCity").val(response[0].district_name);
    ////                $("#AddCity").attr("attrid", response[0].CityID);
    ////                $("#locality_name").val(response[0].locality_name);
    ////                $("#locality_name").attr("locality_id", response[0].LocalityID);

    ////                Latitute = response[0].latitude;
    ////                Longtitute = response[0].longitude;
    ////                initialize(Latitute, Longtitute);
    ////            }
    ////            else {
    ////                GetLocation();
    ////            }

    ////        }
    ////    })
    ////});

//    $(document).on("click", ".GetCurrentAddress", function () {
//        var getPosition = {
//            enableHighAccuracy: false,
//            timeout: 9000,
//            maximumAge: 0
//        };

//        function success(gotPosition) {
//            var Latitude = gotPosition.coords.latitude;
//            var Longitude = gotPosition.coords.longitude;
//            $("#Latitude").val(Latitude);
//            $("#Longitude").val(Longitude);
//            $(".OpenMap").attr("Longitude", Longitude);
//            $(".OpenMap").attr("Latitude", Latitude);

//            initializeMap(Latitude, Longitude,"mapid");
            
//        };

//        function error(err) {
//            console.warn(`ERROR(${err.code}): ${err.message}`);
//        };

//        navigator.geolocation.getCurrentPosition(success, error, getPosition);
//});
    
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
                $(".OpenMap").attr("Longitude", Longitude);
                $(".OpenMap").attr("Latitude", Latitude);

                initializeMap(Latitude, Longitude,"mapPagePartialMap");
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

    function initializeMap(lat, long,mapid) {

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

    function initialize(Latitute, Longtitute) {
        var latlng = new google.maps.LatLng(Latitute, Longtitute);
        var map = new google.maps.Map(document.getElementById('map'), {
            center: latlng,
            zoom: 13
        });
        var marker = new google.maps.Marker({
            map: map,
            position: latlng,
            draggable: false,
            anchorPoint: new google.maps.Point(0, -29)
        });
        var mapOptions = {
            zoom: 14,
            center: latlng,
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };
        var infowindow = new google.maps.InfoWindow();
        google.maps.event.addListener(marker, 'click', function () {
            var iwContent = '<div id="iw_container">' +
                '<div class="iw_title"><b>Location</b> :' + CurrentAddress + '</div></div>';
            // including content to the infowindow
            infowindow.setContent(iwContent);
            // opening the infowindow in the current map and at the current marker location
            infowindow.open(map, marker);
        });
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
            
        }

    }
    //google.maps.event.addDomListener(window, 'load', initialize);

    function get_sequence_FeedID(SequenceID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/get_sequence_FeedID",
            async: false,
            data: { SequenceID: SequenceID },
            success: function (response) {

                result = response;
            }
        });
        return result;
    }
    function crm_insert_feed_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, VideoType, ObjectID, AudioReference, ObjectText="") {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_objects",
            data: {
                WebsiteID: "9", FeedID: FeedID, FeedObjectFilePath: FeedObjectFilePath, FeedChannelID: FeedChannelID, FileSize: FileSize, ObjectSourceID: ObjectSourceID, PlayDuration: PlayDuration, VideoType: VideoType, ObjectID: ObjectID, AudioReference: AudioReference
                , ObjectText: ObjectText            },
            async: false,
            success: function (response) {
            },
            error: function (response) {
            }
        });
    };


    $rootScope.GetWorkDetails = function (ContactID) {
        var ContactFeedChannelID = $scope.urlParam("FeedChannelID");
        $http.get("/workplace/GetWorkDetails?FeedChannelID=" + ContactFeedChannelID).then(function mySuccess(response) {
            $scope.WorkList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    


    $rootScope.AddprofileSectionDetail = function (FeedChannelID) {
        var ActionType = "Get ProfileSection Details";
        $http.get("/workplace/GetProfileSectionTypesList?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $rootScope.ProfileSectionDetails = Data.table;
            //$rootScope.ProfileSectionDetailsFeedChannelList = Data.table[1];

        });
    }

    //$(document).on("click", ".SaveWorkAdvanced", function () {
    //    var ActionType = "Update";
    //    var ContactID = $scope.UserContactID;
    //    var Company_ID = $("#CompanyName").attr("Company_ID");
    //    var CompanyFeedChannelID = $("#WorkCompanyPage").attr("FeedChannel_ID");
    //    var DateofJoining = "";
    //    var DateofLastIncrement = "";
    //    var CurrentDesignation = $("#CurrentDesignation").val();
    //    var WorkEmailID = "";
    //    var WorkMobilenumber = "";
    //    var CityId = "0";
    //    var LocalityID = "0";
    //    var VisibilityID = "0";
    //    var CurrentlyWorkhere = $('.CheckWorking:checked').attr("value");
    //    var LeavingYearandMonth = "";

    //    var SalaryCurrency = $("#WorkSalaryCurrency option:selected").attr("Symbol");
    //    var Salary = $("#WorkSalary").val();
    //    var SalaryPeriodTypeID = $("#WorkSalaryType option:selected").attr("unitid");
    //    var AppointmentLetter = $("#WorkAppointmentLetterDoc").attr("Path");
    //    if (AppointmentLetter == null || AppointmentLetter == "null" || AppointmentLetter == undefined) {
    //        AppointmentLetter = "";
    //    }
    //    var ExperienceLetter = $("#WorkExperienceLetterDoc").attr("Path");
    //    if (ExperienceLetter == null || ExperienceLetter == "null" || ExperienceLetter == undefined) {
    //        ExperienceLetter = "";
    //    }
    //    var RelievingLetter = $("#WorkRelievingLetterDoc").attr("Path");
    //    if (RelievingLetter == null || RelievingLetter == "null" || RelievingLetter == undefined) {
    //        RelievingLetter = "";
    //    }
    //    var IncrementLetters = $("#WorkIncrementLetterDoc").attr("Path");
    //    if (IncrementLetters == null || IncrementLetters == "null" || IncrementLetters == undefined) {
    //        IncrementLetters = "";
    //    }
    //    var SalarySlips = $("#WorkSalarySlipDoc").attr("Path");
    //    if (SalarySlips == null || SalarySlips == "null" || SalarySlips == undefined) {
    //        SalarySlips = "";
    //    }
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/WorkDetails",
    //        data: {
    //            ActionType: ActionType, ContactID: ContactID, Company_ID: Company_ID, CompanyFeedChannelID: CompanyFeedChannelID, DateofJoining: DateofJoining, DateofLastIncrement: DateofLastIncrement,
    //            CurrentDesignation: CurrentDesignation, WorkEmailID: WorkEmailID, WorkMobilenumber: WorkMobilenumber, CityId: CityId, LocalityID: LocalityID, VisibilityID: VisibilityID,
    //            DescribeWork: DescribeWork, CompanyName: CompanyName, CurrentlyWorkhere: CurrentlyWorkhere, LeavingYearandMonth: LeavingYearandMonth, SalaryCurrency: SalaryCurrency,
    //            Salary: Salary, SalaryPeriodTypeID, SalaryPeriodTypeID, AppointmentLetter: AppointmentLetter, ExperienceLetter: ExperienceLetter, RelievingLetter: RelievingLetter,
    //            IncrementLetters: IncrementLetters, SalarySlips: SalarySlips
    //        },
    //        async: false,
    //        success: function (response) {
    //           //Geteditdetail();
    //        }
    //    })
    //});
    

    function ode_Insert_contact_Documents(ActionType, FeedChannelID, ReferenceID, DocumentTypeID, DocumentDescription, FeedID, DocumentCatID) {
        $http.get("/workplace/ode_Insert_contact_Documents?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&ReferenceID=" + ReferenceID + "&DocumentTypeID=" + DocumentTypeID + "&DocumentDescription=" + DocumentDescription + "&FeedID=" + FeedID).then(function mySuccess(response) {
            $scope.Get_WorkDoc(DocumentCatID);
        });
    }


    

    
    
  
    $(document).on("change", "#WorkAppointmentLetterDoc", function () {
        var fileUpload = $("#WorkAppointmentLetterDoc").get(0);
        var files = fileUpload.files;
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
            $("#AppointmentLetterDocname").val(files[i].name);
        }
        var ContactID = $scope.UserContactID;
        var FolderPath = "WorkDoc/" + ContactID;
        if (files.length > 0) {
            $.ajax({
                cache: false,
                type: "POST",
                url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=9",
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        //crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                        var activeDir = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                        activeDir = activeDir.replace("https://cdn.grapevine.work/grapevine.work", "");
                        $("#WorkAppointmentLetterDoc").attr("Path", activeDir);
                    })
                }
            });
        }
    });
    $(document).on("change", "#WorkExperienceLetterDoc", function () {
        var fileUpload = $("#WorkExperienceLetterDoc").get(0);
        var files = fileUpload.files;
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
            $("#ExperienceLetterDocname").val(files[i].name);
        }
        var ContactID = $scope.UserContactID;
        var FolderPath = "WorkDoc/" + ContactID;
        if (files.length > 0) {
            $.ajax({
                cache: false,
                type: "POST",
                url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=9",
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        //crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                        var activeDir = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                        activeDir = activeDir.replace("https://cdn.grapevine.work/grapevine.work", "");
                        $("#WorkExperienceLetterDoc").attr("Path", activeDir);
                        //UpdateFeaturedImages(ContactID, activeDir);
                    })
                }
            });
        }
    });
    $(document).on("change", "#WorkRelievingLetterDoc", function () {
        var fileUpload = $("#WorkRelievingLetterDoc").get(0);
        var files = fileUpload.files;
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
            $("#RelievingLetterDocname").val(files[i].name);
        }
        var ContactID = $scope.UserContactID;
        var FolderPath = "WorkDoc/" + ContactID;
        if (files.length > 0) {
            $.ajax({
                cache: false,
                type: "POST",
                url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=9",
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        //crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                        var activeDir = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                        activeDir = activeDir.replace("https://cdn.grapevine.work/grapevine.work", "");
                        $("#WorkRelievingLetterDoc").attr("Path", activeDir);
                    })
                }
            });
        }
    });
    $(document).on("change", "#WorkIncrementLetterDoc", function () {
        var fileUpload = $("#WorkIncrementLetterDoc").get(0);
        var files = fileUpload.files;
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
            $("#IncrementLetterDocname").val(files[i].name);
        }
        var ContactID = $scope.UserContactID;
        var FolderPath = "WorkDoc/" + ContactID;
        if (files.length > 0) {
            $.ajax({
                cache: false,
                type: "POST",
                url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=9",
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        //crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                        var activeDir = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                        activeDir = activeDir.replace("https://cdn.grapevine.work/grapevine.work", "");
                        $("#WorkIncrementLetterDoc").attr("Path", activeDir);
                    })
                }
            });
        }
    });
    $(document).on("change", "#WorkSalarySlipDoc", function () {
        var fileUpload = $("#WorkSalarySlipDoc").get(0);
        var files = fileUpload.files;
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
            $("#SalarySlipDocname").val(files[i].name);
        }
        var ContactID = $scope.UserContactID;
        var FolderPath = "WorkDoc/" + ContactID;
        if (files.length > 0) {
            $.ajax({
                cache: false,
                type: "POST",
                url: "/workplace/SendFileToFTP?FolderPath=" + FolderPath + "&website_id=9",
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        //crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                        var activeDir = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                        activeDir = activeDir.replace("https://cdn.grapevine.work/grapevine.work", "");
                        $("#WorkSalarySlipDoc").attr("Path", activeDir);
                    })
                }
            });
        }
    });




    //-------------------------------------------
    $(document).on("click", "#saveBio", function () {
        var ContactID = $scope.UserContactID;
        var AddBiodata = $("#AddBiodata").val().replace("'","''");
        var Email = "";
        var mobile_no = "";
        var Name = "";
        var Gender = "";
        var salutation = "";
        var FeedChannelID = GetFeedChannelID();

        $.ajax({
            url: "/workplace/GetUpdateUserEmail",
            type: 'get',
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                Email = response[0].Email;
                mobile_no = response[0].mobile_no;
                Name = response[0].Names;
                Gender = response[0].Gender;
                salutation = response[0].salutation;

            }
        });

        var FeedChannelID = GetFeedChannelID();
        
        var GenderId = $("#Gender option:selected").val();
        $.ajax({
            type: "GET",
            url: "/workplace/saveBio",
            data: {
                AddBiodata: AddBiodata, ContactID: ContactID, FeedChannelID: FeedChannelID, Email: Email, mobile_no: mobile_no
                , Name: Name, Gender: Gender, GenderId: GenderId, salutation: salutation},
            async: false,
            success: function (response) {
                M.toast({ html:"Save BioData Successfully"}, 1000);
                $("#editbio").hide();
                GetUserProfileData();
            }
        })
    });
    //ContactID=APL-82901 harshit sir




    $(document).on("change", "#UpdateUserProfile", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#UpdateUserProfile").get(0);
            var files = fileUpload.files;
            $("#NewProfilePic").attr("src", URL.createObjectURL(files[0]));
            $("#ProfilePhotImages").modal("open");
        });

    });
    $(document).on("click", "#ChangeProfilePic", function () {
        var ContactID = $scope.UserContactID;
        var WebsiteID = GetParameterValues("WebsiteID");
        if (WebsiteID == null || WebsiteID == undefined || WebsiteID == "null") {
            WebsiteID = "7";
        }
        var Profiletext = $(".Profiletext").html();
        var checkstr = confirm('Are you sure to ' + Profiletext + ' Profile Picture !');
        if (checkstr == true) {
            var NewProfilePic = $("#NewProfilePic").attr("src");
            $("#ProfilePic").attr("src", NewProfilePic);
            $(".modal").modal("close");
            //UpadteProfile(ContactID, WebsiteID, "0");
            UpadteProfile(ContactID, WebsiteID, "1");
        }
        else {

            return false;

        }
    });
    //ContactID = APL - 82901 harshit sir
    // ContactID = APL-89663 sonu rajput
    function UpadteProfile(ContactID, WebsiteID, type) {
        var type1 = 0;
        var type2 = 0;
        var fileUpload = $("#UpdateUserProfile").get(0);
        var files = fileUpload.files;

        $("#UpdateUserProfile").attr("src", URL.createObjectURL(files[0]));
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
        }
        var FolderPath = FolderPathProfile(ContactID);
        if (FolderPath != "" && FolderPath != "undefined") {
            var WebsiteID = "7";
            var dtaa = "";
            if (type == "0") {
                WebsiteID = "7";
            }
            else {
                WebsiteID = "9";
                //$.ajax({
                //    type: "Get",
                //    url: "/web/ProfileImage",
                //    data: { ContactID: ContactID },
                //    async: false,
                //    success: function (response) {
                //        dtaa = response;
                //        fileData.append(dtaa);
                //        if (type == "0") {
                //            //UpdateCoverImage(ContactID, WebsiteID, "1");

                //        }
                //    }
                //});
            }
            $.ajax({
                cache: false,
                type: "POST",
                // url: 'web/SendFileToFTP?FolderPath=test&website_id=7',
                url: '/workplace/SendFileToFTP?FolderPath=' + FolderPath + '&website_id=' + WebsiteID,
                //url: '/workplace/UploadWorkTeamLog?WorkTeamID=' + FeedChannelID+'&PhotoType=Logo',
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        //crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                        var activeDir = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                        activeDir = activeDir.replace("https://cdn.grapevine.work/grapevine.work", "");
                        ProfilePhoto(ContactID, WebsiteID, activeDir, ImageFileLength, type);
                    })
                }
            });
        }
        //    $.ajax({
        //        url: "/web/UpdateProfileImage?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&type=" + type,
        //        type: "POST",
        //        contentType: false, // Not to set any content header  
        //        processData: false, // Not to process data  
        //        data: fileData,
        //        success: function (result) {

        //            if (type == "0") {
        //                UpadteProfile(ContactID, WebsiteID, "1");
        //            }
        //            else {
        //                // window.location.reload();
        //            }

        //        },
        //        error: function (err) {
        //            // alert(err.statusText);
        //        }
        //    });
        //}
        ////GetUserProfileData();
    }
    function FolderPathProfile(ContactID) {
        var FolderPath = "";
        $.ajax({
            type: "Get",
            url: "/workplace/GetBannerLogoPath",
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                FolderPath = response.LogoPathdatabase;
            }
        });
        return FolderPath;
    }
    function ProfilePhoto(ContactID, WebsiteID, activeDir, ImageFileLength, type) {
        $.ajax({
            type: "Get",
            url: "/workplace/ProfilePhoto",
            data: { ContactID: ContactID, WebsiteID: WebsiteID, activeDir: activeDir, ImageFileLength: ImageFileLength },
            async: false,
            success: function (response) {
                if (type == "0") {
                    UpadteProfile(ContactID, WebsiteID, "1");
                }
            }
        });
    }
    $(document).on("change", "#UpdateCoverImage", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#UpdateCoverImage").get(0);
            var files = fileUpload.files;
            $("#NewCoverPhots").attr("src", URL.createObjectURL(files[0]));
            $("#UpdateCoverImagess").modal("open");
        });

    });
    $(document).on("click", "#ChangeCoverPhotos", function () {
        var ContactID = $scope.UserContactID;
        var WebsiteID = GetParameterValues("WebsiteID");
        if (WebsiteID == null || WebsiteID == undefined || WebsiteID == "null") {
            WebsiteID = "7";
        }
        var Covertext = $(".Covertext").html();
        var checkstr = confirm('Are you sure to ' + Covertext + ' Cover Photo');
        if (checkstr == true) {
            var NewCoverPhots = $("#NewCoverPhots").attr("src");
            $("#CoverPhotoImage").attr("src", NewCoverPhots);
            $(".modal").modal("close");
            UpdateCoverImage(ContactID, WebsiteID, "0");

        }
        else {

            return false;

        }
    });

    function UpdateCoverImage(ContactID, WebsiteID, type) {

        var type1 = 0;
        var type2 = 0;
        var fileUpload = $("#UpdateCoverImage").get(0);
        var files = fileUpload.files;

        $("#UpdateCoverImage").attr("src", URL.createObjectURL(files[0]));
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
        }
        var FolderPath = FolderPathrec(ContactID);

        if (FolderPath != "" && FolderPath != "undefined") {
            var WebsiteID = "7";
            var dtaa = "";
            if (type == "0") {
                WebsiteID = "7";
            }
            else {
                WebsiteID = "9";
                //$.ajax({
                //    type: "Get",
                //    url: "/web/CoverImage",
                //    data: { ContactID: ContactID },
                //    async: false,
                //    success: function (response) {
                //        dtaa = response;
                //        fileData.append(dtaa);
                //        if (type == "0") {
                //            //UpdateCoverImage(ContactID, WebsiteID, "1");

                //        }
                //    }
                //});
            }
            $.ajax({
                cache: false,
                type: "POST",
                // url: 'web/SendFileToFTP?FolderPath=test&website_id=7',
                url: '/workplace/SendFileToFTP?FolderPath=' + FolderPath + '&website_id=' + WebsiteID,
                //url: '/workplace/UploadWorkTeamLog?WorkTeamID=' + FeedChannelID+'&PhotoType=Logo',
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        //crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                        var activeDir = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                        activeDir = activeDir.replace("https://cdn.grapevine.work/grapevine.work", "");
                        CoverPhoto(ContactID, WebsiteID, activeDir, ImageFileLength, type);
                    })
                }
            });
        }
        //$.ajax({
        //    url: "/web/UpdateCoverImage?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&type=" + type,
        //    type: "POST",
        //    contentType: false, // Not to set any content header  
        //    processData: false, // Not to process data  
        //    data: fileData,
        //    success: function (result) {

        //        if (type == "0") {
        //            UpdateCoverImage(ContactID, WebsiteID, "1");
        //        }
        //        else {
        //            //window.location.reload();
        //        }

        //    },
        //    error: function (err) {
        //        // alert(err.statusText);
        //    }
        //});
        // GetUserProfileData();
    }
    function FolderPathrec(ContactID) {
        var FolderPath = "";
        $.ajax({
            type: "Get",
            url: "/workplace/GetBannerLogoPath",
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                FolderPath = response.BannerPathdatabase;
            }
        });
        return FolderPath;
    }

    function CoverPhoto(ContactID, WebsiteID, activeDir, ImageFileLength, type) {
        $.ajax({
            type: "Get",
            url: "/workplace/CoverPhoto",
            data: { ContactID: ContactID, WebsiteID: WebsiteID, activeDir: activeDir, ImageFileLength: ImageFileLength },
            async: false,
            success: function (response) {
                if (type == "0") {
                    UpdateCoverImage(ContactID, WebsiteID, "1");
                }
            }
        });
    }



    $(document).on("click", "#saveFeaturedImages", function () {
        var ContactID = $scope.UserContactID;
        UpdateFeaturedImages(ContactID);
    });




    function UpdateFeaturedImages(ContactID) {
        {
            var fileUpload = $("#FeaturedImages").get(0);
            var files = fileUpload.files;
            var fileData = new FormData();
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }
            $.ajax({
                cache: false,
                type: "POST",
                // url: 'web/SendFileToFTP?FolderPath=test&website_id=7',
                url: '/workplace/SendFileToFTP?FolderPath=my-account/uploads/Profile&website_id=7',
                //url: '/workplace/UploadWorkTeamLog?WorkTeamID=' + FeedChannelID+'&PhotoType=Logo',
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        //crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                        $("#ProfilePic").src("src", url);
                        var activeDir = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
                        UpdateFeaturedImages(ContactID, activeDir);
                    })
                }
            });
            //$.ajax({
            //    url: "/web/UpdateFeaturedImages?ContactID=" + ContactID,
            //    type: "POST",
            //    contentType: false, // Not to set any content header  
            //    processData: false, // Not to process data  
            //    data: fileData,
            //    success: function (response) {
            //        $("#ProfilePic").src("src", response);
            //        //alert(result);
            //    },
            //    error: function (err) {
            //        // alert(err.statusText);
            //    }
            //});

        }
    }
    function UpdateFeaturedImages(ContactID, pathdatabase) {
        $.ajax({
            type: "Get",
            url: "/workplace/UpdateFeaturedImages",
            data: { ContactID: ContactID, pathdatabase: pathdatabase },
            async: false,
            success: function (response) {
            }
        });
    }




    //GetContactAddressType();

    //function GetContactAddressType() {
    //    $.ajax({
    //        type: "Get",
    //        url: "/workplace/GetContactAddressType",
    //        data: {},
    //        success: function (response) {
    //            $("#ContactAddressTypeId").html(" ");
    //            $("#UpdateContactAddressTypeId").html(" ");
    //            $.each(response, function (i) {
    //                $("#ContactAddressTypeId").append("<option distid='" + response[i].ContactAddressTypeID + "' value='" + response[i].ContactAddressTypeID + "'>" + response[i].ContactAddressType + "</option>");
    //                $("#UpdateContactAddressTypeId").append("<option distid='" + response[i].ContactAddressTypeID + "' value='" + response[i].ContactAddressTypeID + "'>" + response[i].ContactAddressType + "</option>");
    //            })
    //        }
    //    });
    //}







    $(document).on("click", "#SaveDigitalAddress", function () {
        var ContactID = $scope.UserContactID;
        var ContactAddressTypeID = $("#ContactAddressTypeID Option:Selected").val();
        var AddressNickName = $("#AddressNickName").val();
        var RWA_CHS_ID = $("#RWA_CHS_ID").val();
        var AddressLine1 = $("#AddressLine1").val();
        var AddressLine2 = $("#AddressLine2").val();
        var PinCode = $("#PinCode").val();
        var Locality = $("#Locality").val();
        var Locality = $(".selectuser[locality_name='" + locality_name + "']").attr("locality_id");
        var Landmark1 = $("#Landmark1").val();
        var Landmark2 = $("#Landmark2").val();
        var City = $("#City").attr("AttrID");


        $.ajax({
            type: "GET",
            url: "/workplace/SaveDigitalAddress",
            data: {
                ContactID: ContactID,
                ContactAddressTypeID: ContactAddressTypeID,
                AddressNickName: AddressNickName,
                RWA_CHS_ID: RWA_CHS_ID,
                AddressLine1: AddressLine1,
                AddressLine2: AddressLine2,
                PinCode: PinCode,
                Locality: Locality,
                City: City,
                Landmark1: Landmark1,
                Landmark2: Landmark2
            },
            async: false,
            success: function (response) {
                //alert("Save High School details Successfully");
                window.location.reload();

            }
        })
    });


    //Pending
    function GetDetails() {
        var ContactID = $scope.UserContactID;
        $.ajax({
            type: "GET",
            url: "/web/GetUSerEducationdetails",
            data: { ContactID: ContactID },
            success: function (response) {
                $("#UserEducation").html(response);
            }
        });
    }

    

    
    

    
    
    

    
    //$(document).on("click", ".EditGovermentId", function () {

    //    var ContactID = $scope.UserContactID;
    //    var Government_ID = $(this).attr("government_id");

    //    $.ajax({
    //        type: "Get",
    //        url: "/workplace/GetCustomerDocumentID",
    //        data: { ContactID: ContactID, Government_ID: Government_ID },
    //        success: function (response) {
    //            $("#updatedescription").val(response[0].description);
    //            $("#UpdateID_Issue_Date").val(response[0].ID_Issue_Date);
    //            $("#UpdateID_Validity_Date").val(response[0].ID_Validity_Date);
    //            $("#UpdateID_Number").val(response[0].ID_Number);
    //            $("#Government_IDs").find("option[value='" + response[0].Government_ID + "']").attr("selected", "selected");


    //        }
    //    });
    //    $("#Updategovermentid").modal("open");

    //});

    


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
    $(document).on("keyup", "#Updatelocality_name", function () {
        var length = $(this).length;
        if (length >= 3) {
            if ($(this).val().trim() != "") {
                $(".selectuserul").show();
                //var district_id = $("#UpdateAddCity").attr("attrid");
                var district_id = $(".PageCity").attr("CityID");
                search_locality(district_id);
            }
        }
    })
    function search_locality(district_id) {
        $http.get("/workplace/Get_Locality?locality_id=" + district_id).then(function mySuccess(response) {
            $scope.search_locality = response.data;
        });
    }


    $(document).ready(function () {
        // $("#AddCity").change(function () {
        $(document).on("change", "#UpdateAddCity", function () {
            //var district_id = $("#UpdateAddCity").attr("attrid");
            var district_id = $(".PageCity").attr("CityID");
            $.ajax({
                url: "/workplace/Get_Locality",
                type: 'get',
                data: { locality_id: district_id },
                async: false,
                success: function (response) {
                    search_locality(district_id);
                    $(document).on("click", ".selectuser", function () {
                        var locality_id = $(this).attr("locality_id");
                        var locality_name = $(this).attr("locality_name");
                        $(".selectuserul").hide();
                        $("#Updatelocality_name").val(locality_name);
                        $("#Updatelocality_name").attr("locality_id", locality_id);
                    });
                }
            });
        })
        $(document).on("change", "#AddCity", function () {
            //var district_id = $("#AddCity").attr("attrid");
            var district_id = $(".PageCity").attr("CityID");
            $.ajax({
                url: "/workplace/Get_Locality",
                type: 'get',
                data: { locality_id: district_id },
                async: false,
                success: function (response) {
                    search_locality(district_id);
                    $(document).on("click", ".selectuser", function () {
                        var locality_id = $(this).attr("locality_id");
                        var locality_name = $(this).attr("locality_name");
                        $(".selectuserul").hide();
                        $("#locality_name").val(locality_name);
                        $("#locality_name").attr("locality_id", locality_id);
                    });
                }
            });
        })
        //var ContactID = $scope.UserContactID;
        //$.ajax({
        //    url: "/workplace/GetEucationalDetails",
        //    type: 'GETs',
        //    data: { ContactID: ContactID },
        //    async: false,
        //    success: function (response) {
        //        $.each(response, function (i) {
        //            $("#Education" + response[i].EducationQualificationID).addClass("hide");
        //        });
        //    }
        //});
    });


    $(document).ready(function () {
        $(".saveaddressedit").click(function () {
            var ContactAddressId = Applicant_Address_ID;
            //var ContactID = GetParameterValues("ContactID");
            //var WebsiteID = GetParameterValues("WebsiteID");
            //var PrevPage = GetParameterValues("PrevPage");

            var ContactAddressTypeID = $("#UpdateContactAddressTypeId :selected").val();
            var type = "Update";
            var AddressNickName = $("#UpdateAddressNickName").val();
            var RWA_CHS_ID = $("#UpdateRWA_CHS_ID").val();
            var AddressLine1 = $("#UpdateAddressLine1").val();
            var AddressLine2 = $("#UpdateAddressLine2").val();
            var StreetName = $("#UpdatePinCode").val();

            
            var PlaceName = $("#LocationAutoComplete").val();
            var PlaceAddress = $("#LocationAutoComplete").attr("Address");
            var Latitude = $("#LocationAutoComplete").attr("Latitude");
            var Longitude = $("#LocationAutoComplete").attr("Longitude");
            var PlaceID=$("#LocationAutoComplete").attr("place_id");


            //var CityIDs = $('#UpdateAddCity').attr('attrid');

            var CityIDs = $(".PageCity").attr("CityID");
            //var locality1 = $("#UpdateGetlocality:selected").val();
            var locality1 = $('#Updatelocality_name').attr('locality_id');
            var Landmark1 = $("#UpdateLandmark1").val();
            var Landmark2 = $("#UpdateLandmark2 ").val();
            var FlatUnitNoBuildingName = $("#UpdateFlatUnitNoBuildingName").val();
            var FeedChannelID = GetFeedChannelID();
            var Pincode = $('#PinCode').val();
            var ProjectId = "";
            $.ajax({

                url: "/workplace/Save_Update_Applicant",
                type: 'get',
                data: {
                    ContactAddressId: ContactAddressId, type: type, ContactAddressTypeID: ContactAddressTypeID
                    , AddressNickName: AddressNickName, RWA_CHS_ID: RWA_CHS_ID, AddressLine1: AddressLine1, AddressLine2: AddressLine2
                    , ProjectId: ProjectId, StreetName: StreetName, Locality: locality1, Landmark1: Landmark1, Landmark2: Landmark2, CityIDs: CityIDs
                    , FlatUnitNoBuildingName: FlatUnitNoBuildingName, FeedChannelID: FeedChannelID, Pincode: Pincode, PlaceName: PlaceName, PlaceAddress: PlaceAddress
                    , PlaceID: PlaceID
                },
                async: false,
                success: function (response) {
                    alert("Addres Save");
                    Geteditdetail();

                    // window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&EditProfilePop=yes";
                }
            });



        });
    });
    
    //04 jan 2020-------------------------------------------------------------------

    
    
    $(document).on("click", ".AddCustomlist", function () {
        var ContactID = $scope.UserContactID;

        $.ajax({
            type: "GET",
            url: "/workplace/GetContactCustomList",
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                $("#CustomListName").html(" ");

                $.each(response, function (i) {
                    $("#CustomListName").append("<option  value='" + response[i].CustomListName + "'>" + response[i].CustomListName + "</option>");
                })
            }
        })
        $("#CustomListName").append('<option value="Acquaintances">Acquaintances</option>' +
            '<option value="Close friends">Close friends</option>' +
            '<option value="Family Members"> Family Members</option>');
        $("#AddCustomList").modal("open");
    });

    



    


    //------------------Hometown-------
    

    $(document).on("click", ".UpdateHometownCity", function () {
        var ContactID = $scope.UserContactID;

        $.ajax({
            url: "/workplace/GetHomeTownCity",
            type: 'get',
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                $("#UpdateHometownCity").val(response[0].HometownCity);
            }
        });
        $("#Updatehometown").modal("open");
    });

    $(document).on("click", "#UpdateHometownCityID", function () {
        var ContactID = $scope.UserContactID;
        var HometownCity = $("#UpdateHometownCity").attr("AttrID");

        if (HometownCity == "") {
            window.location.reload();
        }
        else {
            $.ajax({
                type: "GET",
                url: "/workplace/SaveHometownCity",
                data: { ContactID: ContactID, HometownCity: HometownCity },
                async: false,
                success: function (response) {
                    Geteditdetail();

                }
            })
        }


    });
    //------------------Hometown-------


    $(document).on("click", ".editbioData", function () {
        var ContactID = $scope.UserContactID;

        $.ajax({
            url: "/workplace/GetDescribeyourself",
            type: 'get',
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                $("#AddBiodata").val(response[0].AddBiodata);
            }
        });
        $("#editbios").modal("open");
    });


    //--------------------8 jan---------------------------------------

    //GetRelationshipStatus();
    //function GetRelationshipStatus() {
    //    $.ajax({
    //        type: "Get",
    //        url: "/web/GetRelationshipStatus",
    //        data: {},
    //        success: function (response) {
    //            $(".RelationShipStatusID").html(" ");
    //            $.each(response, function (i) {
    //                $(".RelationShipStatusID").append("<option RelationShipStatusID='" + response[i].RelationshipstatusID + "' value='" + response[i].RelationshipstatusID + "'>" + response[i].RelationshipStatus + "</option>");
    //            })
    //        }
    //    });
    //} 
    //$(document).on("change", "#RelationShipStatus", function () {
    //    if ($(this).val() == 2 || $(this).val() == 4 || $(this).val() == 6) {
    //        $("#NameofPerson").show();
    //    }

    //    if ($(this).val() == 1 || $(this).val() == 3 || $(this).val() == 5 || $(this).val() == 7 || $(this).val() == 8 || $(this).val() == 9 || $(this).val() == 10 || $(this).val() == 11 || $(this).val() == 12) {
    //        $("#NameofPerson").hide();
    //    }
    //});


    
    var gFeedChannelID = "";
    



    

    //function GetCityLocalityIdByAdd(address) {
    //    $http.get("/web/GetCityLocalityIdByAdd?address=" + address).then(function mySuccess(response) {
    //         GCityId = response.data[0].CityID;
    //         GLocalityID = response.data[0].LocalityID;
    //    });
    //        }
    //Pending
    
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
    


    
    //$(document).on("click", "#Savename", function () {
    //    var ContactID = GetParameterValues("ContactID");
    //    GetFeedChannelID();
    //    $.ajax({
    //        url: "/web/UpdateContactBirthDetails",
    //        type: 'POST',
    //        data: {
    //            FeedchannelID: gFeedChannelID,ContactID: ContactID
    //        },
    //        async: false,
    //        success: function (response) {

    //            var TimeZone = response[0].TimeZone;
    //            $("#TimeZone").val(TimeZone);
    //            var Longitude = response[0].Longitude;
    //            var Latitude = response[0].Latitude;
    //            $("#LongitudeGoogle").val(Longitude);
    //            $("#LatitudeGoogle").val(Latitude);
    //            //var CityName = response[0].CityName;
    //            //$("#CityNameGoogle").val(CityName);
    //            //var DoBTime = response[0].DoBTime;
    //            //DoBTime = DoBTime.split(" ");
    //            //var DoBDate = DoBTime[0];
    //            //DoBDate = DoBDate.split("-");
    //            //var DobDay = DoBDate[0];
    //            //var DobMonth = DoBDate[1];
    //            //var DobYear = DoBDate[2];

    //        }
    //    });

    //});

    

    //   GetEducationQualifications();
    function GetEducationQualifications() {
        //$.ajax({
        //    type: "Get",
        //    url: "/web/GetEducationQualifications",
        //    data: {},
        //    success: function (response) {
        //        $(".EducationQualification").html("");
        //        $.each(response, function (i) {
        //            $(".EducationQualification").append("<option EducationQualificationID='" + response[i].EducationQualificationID + "' value='" + response[i].EducationQualificationID + "'>" + response[i].EducationQualification + "</option>");
        //        })
        //        $("#primaryEducationQualificationID").val("1");
        //        $("#highEducationQualificationID").val("2");
        //        $("#CollegeEducationQualificationID").val("3");
        //        $("#OtherEducationQualificationID").val("4");
        //    }
        //});
    }
    
    
        //$.ajax({
        //    type: "Get",
        //    url: "/workplace/GetEducationDiscipline",
        //    data: {},
        //    success: function (response) {
        //        $(".EducationDiscipline").html(" ");
        //        $.each(response, function (i) {
        //            $(".EducationDiscipline").append("<option EducationDisciplineID='" + response[i].EducationDisciplineID + "' value='" + response[i].EducationDisciplineID + "'>" + response[i].EducationDiscipline + "</option>");
        //        })
        //        //$("#primaryEducationDisciplineID").val("1");
        //        //$("#highEducationDisciplineID").val("1");
        //        //$("#CollegeEducationDisciplineID").val("1");
        //        //$("#OtherEducationDisciplineID").val("1");
        //    }
        //});
    



    $(document).on("change", "#primaryEducationDisciplineID", function () {
        if ($(this).val() == 11) {
            $("#primaryOtherDiscipline_describe").show();
        }
        if ($(this).val() == 1 || $(this).val() == 3 || $(this).val() == 4 || $(this).val() == 5 || $(this).val() == 6 || $(this).val() == 7 || $(this).val() == 8 || $(this).val() == 9 || $(this).val() == 10) {
            $("#primaryOtherDiscipline_describe").hide();
        }
    });
    $(document).on("change", "#highEducationDisciplineID", function () {
        if ($(this).val() == 11) {
            $("#highotherdiscipline_describe").show();
        }
        if ($(this).val() == 1 || $(this).val() == 3 || $(this).val() == 4 || $(this).val() == 5 || $(this).val() == 6 || $(this).val() == 7 || $(this).val() == 8 || $(this).val() == 9 || $(this).val() == 10) {
            $("#highotherdiscipline_describe").hide();
        }
    });
    $(document).on("change", "#CollegeEducationDisciplineID", function () {
        if ($(this).val() == 11) {
            $("#CollegeOtherDiscipline_describe").show();
        }
        if ($(this).val() == 1 || $(this).val() == 3 || $(this).val() == 4 || $(this).val() == 5 || $(this).val() == 6 || $(this).val() == 7 || $(this).val() == 8 || $(this).val() == 9 || $(this).val() == 10) {
            $("#CollegeOtherDiscipline_describe").hide();
        }
    });

    //$(document).on("click", "#SavePrimarySchoolDetails", function () {
    //    var ContactID = $scope.UserContactID;
    //    //var WebsiteID = GetParameterValues("WebsiteID");
    //    //var PrevPage = GetParameterValues("PrevPage");

    //    var educationqualificationid = $("#primaryEducationQualificationID  option:selected").val();
    //    var educationdisciplineid = $("#primaryEducationDisciplineID  option:selected").val();
    //    var otherdiscipline_describe = $("#primaryOtherDiscipline_describe").val();
    //    var educationinstitute = $("#AddPrimarySchools").val();
    //    var completionyearmonth = $("#primarycompletionyearmonth").val();
    //    var visibilityid = $("#primaryvisibilityid").val();
    //    var cityid = $("#primarySchoolCity").attr("attrid");
    //    if (educationinstitute == "" || educationinstitute == undefined || educationinstitute == null) {
    //        alert("please Primary  school name");
    //        return false;
    //    }
    //    if (cityid == "" || cityid == undefined || cityid == null) {
    //        alert("please  select city  ");
    //        return false;
    //    }

    //    if (educationqualificationid == "" || educationqualificationid == undefined || educationqualificationid == null) {
    //        alert("please select education qualification   ");
    //        return false;
    //    }
    //    $.ajax({
    //        type: "get",
    //        url: "/workplace/SaveHighSchool",

    //        data: { AutoID: CustomerEducationID, ContactID: ContactID, educationqualificationid: educationqualificationid, educationdisciplineid: educationdisciplineid, otherdiscipline_describe: otherdiscipline_describe, educationinstitute: educationinstitute, completionyearmonth: completionyearmonth, cityid: cityid, visibilityid: visibilityid },
    //        async: false,
    //        success: function (response) {
    //            //alert("save high school details successfully");
    //            //  window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=editpersonal";
    //        }
    //    })

    //    var CollegeMarksheet = document.getElementById("PrimaryMarksheet").files[0];
    //    var CollegeCertificate = document.getElementById("PrimaryCertificate").files[0];
    //    var data = new FormData();

    //    data.append("ContactID", ContactID);
    //    data.append("educationqualificationid", educationqualificationid);
    //    data.append("educationdisciplineid", educationdisciplineid);
    //    data.append("otherdiscipline_describe", otherdiscipline_describe);
    //    data.append("educationinstitute", educationinstitute);
    //    data.append("completionyearmonth", completionyearmonth);
    //    data.append("visibilityid", visibilityid);
    //    data.append("cityid", cityid);
    //    //data.append("educationqualificationid", educationqualificationid);
    //    data.append("CollegeMarksheet", CollegeMarksheet);
    //    data.append("CollegeCertificate", CollegeCertificate);
    //    //Pending
    //    //$.ajax({
    //    //    cache: false,
    //    //    type: "POST",
    //    //    url: '/workplace/Upload_Old_Items',
    //    //    data: data,
    //    //    processData: false,
    //    //    contentType: false,
    //    //    complete: function (data) {
    //    //    },
    //    //    error: function (xhr, ajaxOptions, thrownError) {
    //    //    },
    //    //    traditional: true
    //    //})
    //    //window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=editpersonal";
    //});
    //$(document).on("click", "#SaveHighSchoolDetails", function () {
    //    var ContactID = $scope.UserContactID;
    //    //var WebsiteID = GetParameterValues("WebsiteID");
    //    //var PrevPage = GetParameterValues("PrevPage");


    //    var educationqualificationid = $("#highEducationQualificationID  option:selected").val();
    //    var educationdisciplineid = $("#highEducationDisciplineID  option:selected").val();
    //    var otherdiscipline_describe = $("#highotherdiscipline_describe").val();
    //    var educationinstitute = $("#HighSchoolName").val();
    //    var completionyearmonth = $("#heighcompletionyearmonth").val();
    //    var visibilityid = PrivacyID;

    //    if (visibilityid == null || visibilityid == "" || visibilityid == undefined) {
    //        visibilityid = 7;
    //    }
    //    var cityid = $("#HighSchoolCity").attr("attrid");
    //    if (educationinstitute == "" || educationinstitute == undefined || educationinstitute == null) {
    //        alert("please enter high school name");
    //        return false;
    //    }
    //    if (cityid == "" || cityid == undefined || cityid == null) {
    //        alert("please  select city  ");
    //        return false;
    //    }

    //    if (educationqualificationid == "" || educationqualificationid == undefined || educationqualificationid == null) {
    //        alert("please select education qualification   ");
    //        return false;
    //    }
    //    $.ajax({
    //        type: "get",
    //        url: "/workplace/SaveHighSchool",
    //        data: { ContactID: ContactID, educationqualificationid: educationqualificationid, educationdisciplineid: educationdisciplineid, otherdiscipline_describe: otherdiscipline_describe, educationinstitute: educationinstitute, completionyearmonth: completionyearmonth, cityid: cityid, visibilityid: visibilityid },
    //        async: false,
    //        success: function (response) {
    //            //window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=editpersonal";
    //        }
    //    })
    //});
    $scope.Delete_Education = function (EducationID) {
        var FeedChannelID = GetFeedChannelID();
        $http.get("/workplace/Delete_Education?FeedChannelID=" + FeedChannelID + "&EducationID=" + EducationID).then(function mySuccess(response) {
            $rootScope.GetEucationalDetails($scope.UserContactID);
        });
    }

    $scope.ShowDocumentsUplaodPopUp_Title = function (title) {
        $('.DocumentsUplaodforwork_page_Title').html(title);
        
    }

	
    


    

    


    
    //function Update_Old_Item_Pic(ContactID, activeDir, educationqualificationid, type) {
    //    $.ajax({
    //        type: "get",
    //        url: "/web/Update_Old_Item_Pic",
    //        data: { ContactID: ContactID, ImagePath: activeDir, educationqualificationid: educationqualificationid, type: type},
    //        async: false,
    //        success: function (response) {
    //        }
    //    })
    //}
    //$(document).on("click", "#SaveOtherDetails", function () {
    //    var ContactID = GetParameterValues("ContactID");
    //    var educationqualificationid = $("#OtherEducationQualificationID  option:selected").val();
    //    var educationdisciplineid = $("#OtherEducationDisciplineID  option:selected").val();
    //    var otherdiscipline_describe = $("#OtherOtherDiscipline_describe").val();
    //    var educationinstitute = $("#OtherName").val();
    //    var completionyearmonth = $("#Othercompletionyearmonth").val();
    //    var visibilityid = PrivacyID;

    //    if (visibilityid == null || visibilityid == "" || visibilityid == undefined) {
    //        visibilityid = 7;
    //    }

    //    var cityid = $("#OtherCity").attr("attrid");
    //    if (educationinstitute == "" || educationinstitute == undefined || educationinstitute == null) {
    //        alert("please Enter College name");
    //        return false;
    //    }
    //    if (cityid == "" || cityid == undefined || cityid == null) {
    //        alert("please  select city  ");
    //        return false;
    //    }

    //    if (educationqualificationid == "" || educationqualificationid == undefined || educationqualificationid == null) {
    //        alert("please select education qualification   ");
    //        return false;
    //    }
    //    $.ajax({
    //        type: "get",
    //        url: "/workplace/SaveHighSchool",

    //        data: { ContactID: ContactID, educationqualificationid: educationqualificationid, educationdisciplineid: educationdisciplineid, otherdiscipline_describe: otherdiscipline_describe, educationinstitute: educationinstitute, completionyearmonth: completionyearmonth, cityid: cityid, visibilityid: visibilityid },
    //        async: false,
    //        success: function (response) {
    //            //window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=editpersonal";
    //        }
    //    })
    //});
    $(document).on("click", ".DeleteEducation", function () {
        //var ContactID = GetParameterValues("ContactID");
        //var WebsiteID = GetParameterValues("WebsiteID");
        //var PrevPage = GetParameterValues("PrevPage");

        var AutoID = $(this).attr("autoid");

        if (AutoID == undefined || AutoID == null || AutoID == "") { }
        else {
            $.ajax({
                type: "GET",
                url: "/workplace/DeleteContactEducation",

                data: { AutoID: AutoID },
                async: false,
                success: function (response) {
                    // window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=editpersonal";
                }
            })

            Geteditdetail();
        }

    });

    $(document).on("click", "#SaveInstituteCustom", function () {
        var AddInstituteName = $("#AddInstituteName").val();
        if (AddInstituteName.trim() == "") {
            M.toast({ html: "Enter Name." }, 1000);
            return false;
        }
        var CustomCollegeCityID = $("#CustomCollegeCity").attr("attrid");
        var LocalityID = $("#CustomCollegeCity").attr("LocalityID");
        var ShortInstituteNames = $("#AddShortInstituteName").val();
        var CustomCollegeCityName = $("#CustomCollegeCity").val();
        var EducationInstituteID = 0;
        var EducationInstituteFeedChannelID = 0;

        
        EducationInstituteFeedChannelID = $("#AddInstituteName").attr("EducationInstituteFeedChannelID");
        if (!EducationInstituteFeedChannelID) {
            EducationInstituteFeedChannelID = 0
        }
        
        $.ajax({
            type: "GET",
            url: "/workplace/SaveInstituteCustom",
            data: {
                AddInstituteName: AddInstituteName, CustomCollegeCityID: CustomCollegeCityID,
                ShortInstituteNames: ShortInstituteNames, LocalityID: LocalityID
            },
            async: false,
            success: function (response) {
                var Data = $.parseJSON(response.ActionResult.result[0]);
                EducationInstituteID = Data[0].educationinstituteid;
                EducationInstituteFeedChannelID = Data[0].educationinstitutefeedchannelid;
            }
        })
        $("#CollegeName").val(AddInstituteName);
        $("#CollegeName").attr("EducationInstituteID", EducationInstituteID);
        $("#CollegeName").attr("EducationInstituteFeedChannelID", EducationInstituteFeedChannelID);
        $("#GraduatedCity").val(CustomCollegeCityName);
        $("#GraduatedCity").attr("CityID", CustomCollegeCityID);

        //$("#AddPrimarySchools").val(AddInstituteName);
        //$("#AddPrimarySchools").attr("EducationInstituteID", CollegeID);
        //$("#primarySchoolCity").val(CustomCollegeCityName);
        //$("#primarySchoolCity").attr("attrid", CustomCollegeCityID);
    });

    


    //$(document).on("click", ".OpenPrimaryPop", function () {
    //    var ContactID = GetParameterValues("ContactID");
    //    var AutoID = $(this).attr("autoid");

    //    $.ajax({
    //        url: "/web/GetHighSchoolDetails",
    //        type: 'get',
    //        data: { ContactID: ContactID, AutoID: AutoID},
    //        async: false,
    //        success: function (response) {
    //            //$("#primarycompletionyearmonth").val(response[0].CompletionYearMonth);
    //            $("#primaryvisibilityid").val(response[0].VisibilityID);
    //            $("#primarySchoolName").val(response[0].EducationInstituteID);
    //            $("#primaryOtherDiscipline_describe").val(response[0].OtherDiscipline_describe);
    //            //$("#primarySchoolName").val(response[0].EducationInstitute);
    //            $("#primaryEducationQualificationID").val(response[0].EducationQualificationID);
    //            $("#EducationDisciplineID").val(response[0].EducationDisciplineID);
    //            $("#primarySchoolCity").val(response[0].CityID);

    //        }
    //    });
    //    $("#UpdateprimarySchoolName").modal("open");
    //});


    //---------------11 jan 2020---------------

    

    

    $(document).on("click", ".DeleteHometownCity", function () {
        var ContactID = $scope.UserContactID;
        //var WebsiteID = GetParameterValues("WebsiteID");
        //var PrevPage = GetParameterValues("PrevPage");
        $.ajax({
            type: "GET",
            url: "/workplace/DeleteHometownCity",
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                //window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=editpersonal";
                Geteditdetail();
            }
        })
    });
    var CustomerEducationID = 0;


    //$(document).on("click", ".OpenPrimaryPop", function () {
    //    var ContactID = $scope.UserContactID;
    //    //var WebsiteID = GetParameterValues("WebsiteID");
    //    //var PrevPage = GetParameterValues("PrevPage");

    //    CustomerEducationID = $(this).attr("AutoID");
    //    $("#SetschoolLevel").html("");
    //    $("#SetschoolLevel").html("Update School");
    //    $("#primaryEducationQualificationID").html(" ");
    //    $("#primaryEducationQualificationID").html('<option educationqualificationid="1" value="1">Middle School, (8th Class)</option>'
    //        + '<option educationqualificationid="2" value="2">High School, SSC (10th Class)</option>'
    //        + '<option educationqualificationid="3" value="3">Intermediate, HSC (12th Class)</option>'
    //        + '<option educationqualificationid="4" value="4">Graduate (Bachelor’s Degree)</option>'
    //        + '<option educationqualificationid="5" value="5">Post Graduate (Master’s Degree)</option>'
    //        + '<option educationqualificationid="6" value="6">Doctor of Philosophy (PHD)</option>'
    //        + '<option educationqualificationid="7" value="7">Diploma (Diploma Course)</option>'
    //        + '<option educationqualificationid="8" value="8">Other</option>');
    //    //$.ajax({
    //    //    type: "GET",
    //    //    url: "/workplace/GetEucationalDetails",
    //    //    data: { ContactID: ContactID, EducationQualificationID: CustomerEducationID },
    //    //    async: false,
    //    //    success: function (response) {
    //    //        $("#AddPrimarySchools").val(response[0].EducationInstitute);
    //    //        $("#AddPrimarySchools").attr("educationinstituteid", response[0].EducationInstituteID)
    //    //        $("#primaryEducationQualificationID").find("option[value='" + response[0].EducationQualificationID + "']").attr("selected", "selected");
    //    //        $("#primaryEducationDisciplineID").find("option[value='" + response[0].EducationDisciplineID + "']").attr("selected", "selected");
    //    //        $("#primaryOtherDiscipline_describe").val(response[0].OtherDiscipline_describe);
    //    //        $("#primarycompletionyearmonth").val(response[0].CompletionYearMonth);
    //    //        $("#primarySchoolCity").val(response[0].district_name);
    //    //        $("#primarySchoolCity").attr("attrid", response[0].district_id);
    //    //    }
    //    //})
    //    var Data = "";
    //    $.each($scope.EucationalList, function (i) {
    //        if ($scope.EucationalList[i].EducationQualificationID == CustomerEducationID) {
    //            Data = $scope.EucationalList[i];
    //        }
    //    })
    //    $("#AddPrimarySchools").val(Data.EducationInstitute);
    //    $("#AddPrimarySchools").attr("educationinstituteid", Data.EducationInstituteID)
    //    $("#primaryEducationQualificationID").find("option[value='" + Data.EducationQualificationID + "']").attr("selected", "selected");
    //    $("#primaryEducationDisciplineID").find("option[value='" + Data.EducationDisciplineID + "']").attr("selected", "selected");
    //    $("#primaryOtherDiscipline_describe").val(Data.OtherDiscipline_describe);
    //    $("#primarycompletionyearmonth").val(Data.CompletionYearMonth);
    //    $("#primarySchoolCity").val(Data.district_name);
    //    $("#primarySchoolCity").attr("attrid", Data.district_id);

    //    $("#addprimarySchoolName").modal("open");


    //});

    //$(document).on("click", ".OpenCollegePop", function () {
    //    var ContactID = $scope.UserContactID;
    //    //var WebsiteID = GetParameterValues("WebsiteID");
    //    //var PrevPage = GetParameterValues("PrevPage");

    //    CustomerEducationID = $(this).attr("AutoID");
    //    $("#setcollegelevel").html("Update");
    //    $("#CollegeEducationQualificationID").removeClass("disabled");

    //    $("#SaveCollegeSchoolDetails").attr("Mode", "Edit");
    //    //$("#CollegeEducationQualificationID").html(" ");
    //    //$("#CollegeEducationQualificationID").html('<option educationqualificationid="1" value="1">Middle School, (8th Class)</option>'
    //    //    + '<option educationqualificationid="2" value="2">High School, SSC (10th Class)</option>'
    //    //    + '<option educationqualificationid="3" value="3">Intermediate, HSC (12th Class)</option>'
    //    //    + '<option educationqualificationid="4" value="4">Graduate (Bachelor’s Degree)</option>'
    //    //    + '<option educationqualificationid="5" value="5">Post Graduate (Master’s Degree)</option>'
    //    //    + '<option educationqualificationid="6" value="6">Doctor of Philosophy (PHD)</option>'
    //    //    + '<option educationqualificationid="7" value="7">Diploma (Diploma Course)</option>'
    //    //    + '<option educationqualificationid="8" value="8">Other</option>');
    //    //$.ajax({
    //    //    type: "GET",
    //    //    url: "/workplace/GetEucationalDetails",
    //    //    data: { ContactID: ContactID, EducationQualificationID: CustomerEducationID },
    //    //    async: false,
    //    //    success: function (response) {
    //    var Data = "";
    //    $.each($scope.EucationalList, function (i) {
    //        if ($scope.EucationalList[i].EducationQualificationID == CustomerEducationID) {
    //            Data = $scope.EucationalList[i];
    //        }
    //    })
    //    $("#CollegeName").val(Data.EducationInstitute);
    //    $("#CollegeName").attr("EducationInstituteID", Data.EducationInstituteID);
    //    $("#CollegeEducationQualificationID").find("option[value='" + Data.EducationQualificationID + "']").attr("selected", "selected");
    //    $("#CollegeEducationDisciplineID").find("option[value='" + Data.EducationDisciplineID + "']").attr("selected", "selected");
    //    $("#CollegeOtherDiscipline_describe").val(Data.OtherDiscipline_describe);
    //    $("#CollegeStartedYearmonth").val(Data.StartYearMonth);
    //    $("#CollegeMarksheetName").val(Data.MarkSheet_Transcript);
    //    $("#CollegeMarksheetName").attr("Path", Data.MarkSheet_Transcript);
    //    $("#CollegeCertificateName").val(Data.Certificate);
    //    $("#CollegeCertificateName").attr("Path", Data.Certificate);
    //            // $("#CollegeStartedYearmonth").val(response[0].FormatStartYearMonth);

    //            // $("#CollegeOtherDiscipline_describe").val(response[0].OtherDiscipline_describe);


    //    if (Data.CompletionYearMonth == null || Data.CompletionYearMonth == undefined || Data.CompletionYearMonth == "") { }

    //    else {
    //        $("#Collegecompletionyearmonth").val(Data.CompletionYearMonth);
    //        $("#CollegeCompletionDiv").removeClass("d-none");
    //        $("#CheckedGraduate").prop("checked", "checked");
    //    }

    //    $("#GraduatedCity").val(Data.district_name);
    //    $("#GraduatedCity").attr("CityID", Data.district_id);

    //    //    }
    //    //})

    //    $("#addcollege").modal("open");
    //   // $("#primaryEducationQualificationID").html(" ");


    //});
    


    $(document).on("click", "#SaveCity", function () {
        var SelectCountry = $("#SelectCountry").attr("contactid");
        var SelectState = $('#SelectState option:selected').val();
        var NewCityAdd = $('#NewCityAdd').val();
        $.ajax({
            type: "GET",
            url: "/workplace/SaveCity",
            data: { SelectState: SelectState, SelectCountry: SelectCountry, NewCityAdd: NewCityAdd },
            async: false,
            success: function (response) {
                $("#GraduatedCity").val(NewCityAdd);
                $("#GraduatedCity").attr("CityID", response);
            }
        })
    });


    
    var RelationshipwithContactIDs = "";
    var RelationShipStatusIDs = "";
    var NameofPerson = "";
    var AnniversaryDate = "";
    var RelationshipStatusID = "";


    $(document).on("change", "#CurrentlyWorkhere", function () {
        var value = $("#CurrentlyWorkhere:checked").length;
        if (value == "1") {
            $("#DateLeavingDiv").addClass("d-none");
        }
        else {
            $("#DateLeavingDiv").removeClass("d-none");
        }
    });
    $(document).on("change", ".UpdateSocialMedialAccount", function () {
        var ContactID = $(this).attr("contact_id");
        var Social_Media_Id = $(this).attr("social_media_id");
        var Contact_Social_Media_ID = $(this).val();
        var rowid = $(this).attr("rowid");
        if (ContactID == null || ContactID == "" || ContactID == undefined) {

            return false;
        }
        if (Social_Media_Id == null || Social_Media_Id == "" || Social_Media_Id == undefined) {

            alert("Please Select Social Media")
            return false;
        }
        if (Contact_Social_Media_ID == null || Contact_Social_Media_ID == "" || Contact_Social_Media_ID == undefined) {

            alert("Please Enter Social Media Account")
            return false;

        }
        else {


            $.ajax({
                type: "GET",
                url: "/workplace/SaveSocialMedialLinks",
                data: { Contact_ID: ContactID, Social_Media_Id: Social_Media_Id, Contact_Social_Media_ID: Contact_Social_Media_ID, rowid: rowid },
                async: false,
                success: function (response) {

                }
            })
        }
    });



    $(document).on("click", ".DeleteSocialLinks", function () {
        //var ContactID = GetParameterValues("ContactID");
        //var WebsiteID = GetParameterValues("WebsiteID");
        //var PrevPage = GetParameterValues("PrevPage");
        var rowid = $(this).attr("rowid");
        if (rowid == null || rowid == "" || rowid == undefined) {

            return false;
        }

        else {
            $.ajax({
                type: "GET",
                url: "/workplace/DeleteSocialMediaLink",
                data: { rowid: rowid },
                async: false,
                success: function (response) {
                    // window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=editpersonal";
                }
            })
        }
        GetAllSocialLinks();
    });


    function GetSocialMedia() {
        $.ajax({
            type: "Get",
            url: "/workplace/GetSocialMedia",
            data: {},
            success: function (response) {
                $(".SocialMediaList").html(" ");
                $.each(response, function (i) {
                    $(".SocialMediaList").append("<option SocialMediaId='" + response[i].SocialMediaId + "' value='" + response[i].SocialMediaId + "'>" + response[i].SocialMediaName + "</option>");
                })
            }
        });
    }
    var FamilyRowID = 0;



    //var OldCustomListId = 0;
    //$(document).on("click", ".EditCustomList", function () {
    //    var CustomListID = $(this).attr("CustomListID");
    //    var friendid = $(this).attr("friendid");
    //    var ContactID = GetParameterValues("ContactID");
    //    var WebsiteID = GetParameterValues("WebsiteID");
    //    OldCustomListId = $(this).attr("CustomListID");
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/GetContactCustomList",
    //        data: { ContactID: ContactID },
    //        async: false,
    //        success: function (response) {
    //            $("#CustomListName").html(" ");

    //            $.each(response, function (i) {
    //                $("#CustomListName").append("<option  value='" + response[i].CustomListName + "'>" + response[i].CustomListName + "</option>");
    //            })
    //        }
    //    })
    //    $("#CustomListName").append('<option value="Acquaintances">Acquaintances</option>' +
    //        '<option value="Close friends">Close friends</option>' +
    //        '<option value="Family Members"> Family Members</option>');
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/GetCustomList",
    //        data: { ContactID: ContactID, FriendID: friendid, CustomListID: CustomListID },
    //        async: false,
    //        success: function (response) {
    //            $("#CustomListMember").val(response[0].name);
    //            $("#CustomListMember").attr("contactid", response[0].FriendID)
    //            $("#CustomListName").find("option[value='" + response[0].CustomListName + "']").attr("selected", "selected");
    //        }
    //    })
    //    $("#AddCustomList").modal("open");
    //});


    $(document).on("change", "#Predefinedcustomlist", function () {
        var name = $("#Predefinedcustomlist").val();
        $("#CreateNewCustomListName").val("");
        $("#CreateNewCustomListName").val(name);
    });

    $(document).on("click", ".GetAllCustomMember", function () {
        $(".SaveCustomList").attr("CustomListID", "")
        $("#NameoftheMember").attr("contactid", "");
        $("#NameoftheMember").attr("FriendFeedChannelID", "");
        $("#NameoftheMember").val("");

        var ContactID = GetParameterValues("ContactID");
        var WebsiteID = GetParameterValues("WebsiteID");
        var PrevPage = GetParameterValues("PrevPage");
        var CustomListID = $(this).attr("CustomListID");
        var CustomListName = $(this).attr("CustomListName");
        $("#memberlist").attr("CustomListName", CustomListName)
        $("#memberlist").attr("CustomListID", CustomListID)

        $(".SaveCustomList").attr("CustomListID", CustomListID)
        //$("#ShowAllcustomListMember").modal("open");

        GetAllCustomListMember(CustomListID)


    });

    function GetAllCustomListMember(CustomListID) {
        var ActionType = "get Custom List Members";
        var FeedChannelID = $scope.FeedChannelID;
        var FeedVisibilityID = "3";
        var FriendFeedChannelID = "";

        $http.get("/workplace/GetCustomlistmember?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&CustomListID=" + CustomListID + "&FriendFeedChannelID=" + FriendFeedChannelID + "&FeedVisibilityID=" + FeedVisibilityID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.Customlistmember = Data.table;
        });

        $("#AddCustomList").modal("open");

        //$.ajax({
        //    type: "Get",
        //    url: "/workplace/GetCustomlistmember",
        //    data: { ContactID: ContactID, CustomListID: CustomListID },
        //    success: function (response) {
        //        $("#AllCustomerListMemberinList").html(" ");
        //        $.each(response, function (i) {
        //            $("#AllCustomerListMemberinList").append('<div class="d-flex alignv bottomborder_ccc">' +
        //                '<div class="crbox fg1 left-align padddingno activeno cr_iconleft cr_circleicon">' +
        //                '<div class="cr_content"> <div class="fg1 d-flex alignv">' +
        //                '<img id="ProfilePic" src="' + response[i].profile_pic + '" class="coversize circle radiusnone_with_materialboxed" height="30" width="30" alt_firstleter="' + response[i].firstlattername + '">' +
        //                '<div class="f14px c_black bold ml10px">' + response[i].name + '</div> </div> </div>' +
        //                '<a href="#!" class="c_light_black linkactive  EditCustomList" FeedContactID="' + response[i].FeedContactID + '"        FriendID="' + response[i].FriendID + '"      CustomListID="' + response[i].CustomListID + '"><i class="material-icons">edit</i></a>' +
        //                '<a href="#!" class="c_light_black linkactive ml5px DeletCustomList" FeedContactID="' + response[i].FeedContactID + '"        FriendID="' + response[i].FriendID + '"      CustomListID="' + response[i].CustomListID + '"><i class="material-icons">delete</i></a></div>  </div>');




        //        })
        //    }
        //});

        //$("#ShowAllcustomListMember").modal("open");
    }

    GetCustomlists();
    function GetCustomlists() {
        $("#CreateNewCustomList").attr("CustomListID", "0");
        var FeedChannelID = $scope.FeedChannelID;

        $http.get("/workplace/Customlists?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.Customlists = Data.table;
        });
    }

    






    //var DelCustomListId = "";
    //var DelFriendid = "";
    //$(document).on("click", ".DeletCustomList", function () {
    //    var CustomListID = $(this).attr("CustomListID");
    //    var friendid = $(this).attr("friendid");
    //    var ContactID = GetParameterValues("ContactID");
    //    var WebsiteID = GetParameterValues("WebsiteID");
    //    var PrevPage = GetParameterValues("PrevPage");
    //    var r = confirm("are you want sure  to remove member from list!");
    //    if (r == true) {
    //        DeleteCustomerList(CustomListID, friendid, ContactID);
    //        //window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=editpersonal";
    //        GetAllCustomListMember(ContactID, CustomListID);
    //    }
    //    else {

    //    }


    //});

    //function DeleteCustomerList(CustomListID, friendid, ContactID) {

    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/DeleteCustomList",
    //        data: { CustomListID: CustomListID, friendid: friendid, ContactID: ContactID },
    //        async: false,
    //        success: function (response) {

    //        }
    //    })

    //}


    
    $(document).on("click", ".EditFriendList", function () {
        var contactfeedchannelid = $(this).attr("contactfeedchannelid");
        var relatedfeedchannelid = $(this).attr("relatedfeedchannelid");
        //var WebsiteID = GetParameterValues("WebsiteID");

        $http.get("/workplace/GetContactFamily?ContactFeedChannelID=" + contactfeedchannelid + "&relatedfeedchannelid=" + relatedfeedchannelid + "").then(function mySuccess(response) {

            var Data = $.parseJSON(response.data.ActionResult.result);
            var ContactFamily = Data.table;
            $(".VisibiltyFamilyMember").attr("VisibilityID", ContactFamily[0].visibilityid);
            $("#NameoftheMember").val(ContactFamily[0].relatedtitle);
            $(".GetMemberList").html(ContactFamily[0].relatedtitle);
            
            $(".GetMemberList").attr("RelatedFeedChannelID", ContactFamily[0].relatedfeedchannelid);
            $("#FamilyMemberStatusId").find("option[value='" + ContactFamily[0].relationsshipid + "']").attr("selected", "selected");
        });

        $("#AddFamilyMembers").modal("open");
    });

    $(document).on("click", ".DeletFreindList", function () {

        var contactfeedchannelid = $(this).attr("contactfeedchannelid");
        var relatedfeedchannelid = $(this).attr("relatedfeedchannelid");
        SaveUpdateFamilyMembers("Delete", contactfeedchannelid, relatedfeedchannelid, "", "", "3");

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
                GetContactFamily();
                //Geteditdetail();
                //window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&PopType=editpersonal";

            }
        })
    }
    

    $(document).on("click", ".editdetail", function () {
        //$(".pageloader").addClass("showloader");
        //setTimeout(function () {
        //    Geteditdetail();
        //    search_Company("");
        //}, 10);
        Geteditdetail();
        search_Company("");
        EditAnthemDetails();
        GetEducationExaminationAuthority("");
    });
    function GetEducationExaminationAuthority(SearchExaminiatonAuthority) {
        $http.get("/workplace/GetEducationExaminationAuthority?SearchExaminiatonAuthority=" + SearchExaminiatonAuthority).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ExaminationAuthorityList = Data.table;
        });
    }

    function Geteditdetail() {

        var ContactID = GetParameterValues("ContactID");
        //$(".modal").modal("close");
        //$.ajax({
        //    type: "GET",
        //    url: "/workplace/_EditUserDetails",
        //    data: { ContactID: ContactID },
        //    async: false,
        //    success: function (response) {
        //        $("#editdetail").html(" ");
        //        $("#editdetail").append(response);
        //    }
        //})
        //$(".pageloader").removeClass("showloader");
        $("#editdetail").modal("open");
    }

    //$(document).on("click", ".paymentaccounts", function () {
    //    GetNonBankAccount();
    //    PaymentSectionsPages();

    //});

    
    function PaymentSectionsPages() {

        var ContactID = GetParameterValues("ContactID");
        $(".modal").modal("close");
        var res = 0;
        $.ajax({
            type: "GET",
            url: "/workplace/_PaymentSections",
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                response = $compile(response)($scope);
                $("#paymentaccounts").html(" ");
                $("#paymentaccounts").append(response);

            }
        })

        $("#paymentaccounts").modal("open");

    }

    
    
    function AllUserHobbies() {
        //var ContactID = GetParameterValues("ContactID");
        var FeedChannelID = GetFeedChannelID();
        $.ajax({
            type: "GET",
            url: "/workplace/GetUSerHobbies",
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                $("#AllUserHobies").html("");
                $.each(response, function (i) {

                    $("#AllUserHobies").append('<div class="chip blue">' +
                        '<img src="' + response[i].HobbyIcon + '" class="vam mr8px">' +
                        '<label class="c_white">' + response[i].Hobby + '</label> <i class="close material-icons RemoveHobbies" HobbyID="' + response[i].HobbyID + '" ContactID="' + response[i].ContactID + '">close</i>' +
                        '</div>')
                });

            }
        })

    }
    function GetUserProfileData() {

        var ContactID = GetParameterValues("ContactID");
        //Edit_ProfileJson(ContactID);
        $rootScope.Edit_ProfileJson(ContactID);
        $rootScope.GetContactLanguages(ContactID);
        //$.ajax({
        //    type: "GET",
        //    url: "/workplace/GetUserProfileData",
        //    data: { ContactID: ContactID },
        //    async: false,
        //    success: function (response) {
        //        $(".ProfileData").html("");
        //        $(".ProfileData").append(response);
        //    }
        //})
        $(".modal").modal("close");

    }
    var ImageID = "0";
    $(document).on("click", ".EditImages", function () {
        var FeedChannelID = "";
        var count = 0;
        var ContactID = GetParameterValues("ContactID");

        $.ajax({
            type: "GET",
            url: "/workplace/GetContactFEaturedImages",
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                $.each(response, function (i) {
                    count = count + 1;
                });

            }
        })

        if (count >= 9) {

            //alert("only add 9 items ! Please Click any Image and Replace it");
            M.toast({ html: "only add 9 items ! Please Click any Image and Replace it" }, 1000);
            return false;
        }
        else {
            ImageID = count + 1;
            //$(".pageloader").addClass("showloader");
            $("#WorkPlaceAlbum").modal("open");
            setTimeout(function () { AllUserAlbumPics("1"); }, 10);
        }


    });

    $(document).on("click", ".UpdatefeatureImages", function () {
        ImageID = $(this).attr("imageid");
        var FeedChannelID = "";
        //$(".pageloader").addClass("showloader");
        setTimeout(function () { AllUserAlbumPics("1"); }, 10);
    });
    function AllUserAlbumPics(PageID) {
        var ContactID = GetParameterValues("ContactID");
        var FeedChannelID = GetFeedChannelID();
        //$(".modal").modal("close");

        $http.get("/workplace/GetAlbumPic?FeedChannelID="+FeedChannelID+"&ContactID=" + ContactID + "&PageID=" + PageID).then(function mySuccess(response) {
            if (PageID == "1") {
                $scope.AlbumPics = response.data;
            }
            else {
                $scope.AlbumPics = $scope.AlbumPics.concat(response.data);
                Load = 0;
            }
            $scope.AlbumPageID = PageID;
            $('#WorkPlaceAlbum').modal("open");
        });
    }
    var Load = 0;
    $("#WorkPlaceAlbum").scroll(function (e) {
        var windowheight = $(this).height();
        var documentheight = $(this).find(".albumworkplace").height();
        var scrolltop = $(this).scrollTop();
        var x = scrolltop + windowheight;
        if (documentheight > 0) {
            if (x == documentheight || x > documentheight) {
                $("#WorkPlaceAlbum").addClass("bottomloader");
                var PageNo = $scope.AlbumPageID;
                PageNo = parseInt(PageNo) + 1;
                if (Load == 0) {
                    Load = 1;
                    AllUserAlbumPics(PageNo);
                    $("#WorkPlaceAlbum").removeClass("bottomloader");
                }
            } else {
                $("#WorkPlaceAlbum").removeClass("bottomloader");

            }
        }

    });
    //function AllUserAlbumPics() {
    //    var ContactID = GetParameterValues("ContactID");
    //    $(".modal").modal("close");

    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/GetAlbumPic",
    //        data: { ContactID: ContactID },
    //        async: false,
    //        success: function (response) {
    //            $(".albumworkplace").html("");
    //            $.each(response, function (i) {
    //                $(".albumworkplace").append('<a href="#!" class="fileuploadbtn SelectAlbumPics"  FeedObjectFilePathFull="' + response[i].FeedObjectFilePathFull + '" WebsiteID="' + response[i].WebsiteID + '"  FeedID="' + response[i].FeedID + '" ObjectID="' + response[i].ObjectID + '" /*ObjectSourceID="' + response[i].ObjectSourceID + '"*/ FeedObjectTypeID="' + response[i].FeedObjectTypeID + '" FeedObjectFilePathFull="' + response[i].FeedObjectFilePathFull + '" FeedVisibilityID="' + response[i].FeedVisibilityID + '"><img src="' + response[i].FeedObjectFilePathFull + '" height="100" alticon=""></a>')
    //            });

    //        }
    //    })
    //    //$(".pageloader").removeClass("showloader");
    //    $("#WorkPlaceAlbum").modal("open");

    //}
    $(document).on("click", ".SelectAlbumPics", function () {
        var ContactID = GetParameterValues("ContactID");
        var FeedObjectFilePathFull = $(this).attr("FeedObjectFilePathFull");
        var ObjectID = $(this).attr("ObjectID");
        var FeedChannelID = GetFeedChannelID();

        //$.ajax({
        //    type: "GET",
        //    url: "/workplace/AddFeaturedImages",
        //    data: { ImageID: ImageID, ContactID: ContactID, activeDir: FeedObjectFilePathFull, ObjectID: ObjectID },
        //    async: false,
        //    success: function (response) {
        //        alert("Featured Image Add SuccessFully");
        //        GetAllFeatureIme();
        //    }
        //})

        if (ImageID >= 10) {

            //alert("only add 9 items ! Please Click any Image and Replace it");
            M.toast({ html: "only add 9 items ! Please Click any Image and Replace it" }, 1000);
            return false;
        }
        else {

        $.ajax({
            type: "GET",
            url: "/workplace/AddFeaturedImages",
            data: { FeedChannelID: FeedChannelID, ImageNo: ImageID, ObjectID: ObjectID },
            async: false,
            success: function (response) {
                if (response == "1")
                {
                    ImageID = ImageID + 1;

                    M.toast({ html: "Featured Image Add SuccessFully" }, 1000);
                    GetAllFeatureIme();
                }
                else
                    {
                    M.toast({ html: "Featured Image Already Exists" }, 1000);
                    }
                
            }
        })
    }

    });
    function GetAllFeatureIme() {
        var ContactID = GetParameterValues("ContactID");
        $.ajax({
            type: "GET",
            url: "/workplace/GetContactFEaturedImages",
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                var count = 0;
                $.each(response, function (i) {
                    count = count + 1;
                });
                ImageID = count+1;
                $(".allfImagess").html("");
                $.each(response, function (i) {
                    $(".allfImagess").append('<a href="#!" class="UpdatefeatureImages" ContactID="' + response[i].ContactID + '" ImagePath="' + response[i].ImagePath + '" ImageID="' + response[i].ImageID + '"><img src="' + response[i].ImagePath + '" class="vam   coversize" ></a>')
                });

            }
        })
        columnergrid();
    }
    var devicewidth = $(window).width();
    function columnergrid() {
        $("[mxeqlimgbox]").each(function () {
            var colval = $(this).attr("mxeqlimgbox")
            var gutterval = $(this).attr("gutter")
            var mxeql3_link_mr = $(this).attr("mxeql3_link_mr")
            var includeheight = $(this).attr("includeheight");
            var aftergutter = devicewidth - gutterval;
            var mxeql3img = aftergutter / colval;
            var linkwidth = mxeql3img - (mxeql3_link_mr * 2);

            var linkheight = parseInt(includeheight) + mxeql3img;
            $(this).children().each(function () {

                //var includeheight = $(this).find(".includeheight").innerHeight();

                if ($(this).hasClass("checkdiv")) {


                    $(this).find("div.wh_container").css({ "width": linkwidth + "px", "height": mxeql3img + "px" })
                    $(this).css({ "width": linkwidth + "px", "height": linkheight + "px", "margin": mxeql3_link_mr + "px" })

                }
                else {

                    $(this).find("img").css({ "width": linkwidth + "px", "height": mxeql3img + "px" })
                    $(this).css({ "width": linkwidth + "px", "height": linkheight + "px", "margin": mxeql3_link_mr + "px" })

                }
            })


        });
    }


    //------------------------political views---------------
    GetPoliticalViews();
    function GetPoliticalViews() {
        var ContactFeedChannelID = GetFeedChannelID();
        var ActionType = "Get";

        $http.get("/workplace/GetPoliticalViews?ActionType=" + ActionType + "&ContactFeedChannelID=" + ContactFeedChannelID).then(function mySuccess(response) {

            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.Political_Views = Data.table;

            if ($scope.Political_Views.length > 0) {
                var PrivacyID = $scope.Political_Views[0].feedvisibilityid;
                $(".VisibiltyPoliticalViews").attr("VisibilityID", PrivacyID);
                if (PrivacyID == 3) {
                    $(".VisibiltyPoliticalViews").html("Public");
                }
                else if (PrivacyID == 4) {
                    $(".VisibiltyPoliticalViews").html("Friends");
                }
                else if (PrivacyID == 7) {
                    $(".VisibiltyPoliticalViews").html("Only me");
                }
            }
            else {
                $(".VisibiltyPoliticalViews").html("Public");
                $(".VisibiltyPoliticalViews").attr("VisibilityID", "3");
            }
        });
    }

    $(document).on("click", ".EditPoliticalViews", function () {
        GetPoliticalViews();
    });
    
    $(document).on("keyup", "#Search_Political_Party", function () {
        if ($(this).val().trim() != "") {
            if ($(this).val().trim().length > 2) {
                get_SearchGrapevine($(this).val().trim(), "0", "1", "15", "0", "1", "1", "20");
            }
        } 
    });

    $(document).on("click", ".selectPoliticalPartyFeedChannelID", function () {
        var PoliticalPartyFeedChannelID = $(this).attr("PoliticalPartyFeedChannelID");
        var PoliticalParty = $(this).attr("PoliticalParty");

        $('#Show_Search_Political_Party_Popup').val(PoliticalParty);
        $('#Show_Search_Political_Party_Popup').attr("PoliticalPartyFeedChannelID", PoliticalPartyFeedChannelID);

        $('#Search_Political_Party_Popup').modal("close");
    });

    $(document).on("click", ".SavePoliticalViews", function () {

        var ActionType = "Insert";
        var FeedChannelID = GetFeedChannelID();
        var PoliticalPartyFeedChannelID = $('#Show_Search_Political_Party_Popup').attr("PoliticalPartyFeedChannelID");
        var VisibilityID = $(".VisibiltyPoliticalViews").attr("VisibilityID");

        $http.get("/workplace/ode_insert_Contact_Political_Views?ActionType=" + ActionType + "&ContactFeedChannelID=" + FeedChannelID + "&PoliticalPartyFeedChannelID=" + PoliticalPartyFeedChannelID + "&FeedVisibilityID=" + VisibilityID).then(function mySuccess(response) {
            M.toast({ html: "Political Views Added" }, 1000);
            $('#Political_popup').modal('close');
            GetPoliticalViews();
        });

    });

    $(document).on("click", ".DeletePoliticalViews", function () {
        var ActionType = "Delete";
        var FeedChannelID = GetFeedChannelID();

        $http.get("/workplace/ode_insert_Contact_Political_Views?ActionType=" + ActionType + "&ContactFeedChannelID=" + FeedChannelID + "&PoliticalPartyFeedChannelID=&FeedVisibilityID=").then(function mySuccess(response) {
            M.toast({ html: "Political Views Deleted" }, 1000);
            GetPoliticalViews();
        });
    });

    
    //------------------------political views---------------


    //--------edit your about info---------

    function ReturnPartial(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                $(".AppendPartial[PageName='" + PageName + "']").find(".modal").each(function () {
                    //$(this).modal();
                    basicModal($(this));
                });

                
            }
        });
    }

    

    $scope.Delete_Work = function (WorkID) {
        var FeedChannelID = GetFeedChannelID();
        $http.get("/workplace/Delete_Work?FeedChannelID=" + FeedChannelID + "&WorkID=" + WorkID).then(function mySuccess(response) {
            $rootScope.GetWorkDetails($scope.UserContactID);
        });
    }

    $(document).on("click", ".forloginUser", function (e) {
        var ContactID = $scope.customer_applicant;
        var ssn = $scope.urlParam("Contact_ID");
        ReturnPartial("_AboutInfoPage");

        AboutAllInfoProfile(ContactID);
        AboutAllInfoMoreProfile(ContactID);

        $scope.Mode = "";
        if (ContactID == ssn) {
            $scope.Mode = "Edit";
        }
        else {
            $scope.Mode = "Display";
        }


        
    });

    

    function OpenEditProfilePopUp() {
        var ContactID = $scope.urlParam("Contact_ID");
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/Edit_User_Profile?ContactID=" + ContactID + "&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backbutton");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }

    function AboutAllInfoProfile(ContactID) {
        $http.get("/workplace/AboutAllInfoProfile?ContactID=" + ContactID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.BasicDetail = Data.table[0];
            $scope.BasicDetail.ContactID = ContactID;
            $scope.EduInfo = Data.table1;
            $scope.WorkInfo = Data.table2;
            $scope.RelationShip = Data.table3[0];
            $scope.HobbyInfo = Data.table4;
            $scope.Social_MediaInfo = Data.table5;
            $scope.LangInfo = Data.table6;
            $scope.GroupInfo = Data.table7;
            $scope.PagesInfo = Data.table8;
            $scope.FeaImageInfo = Data.table9;
            $scope.ProfileImageInfo = Data.table10;
        });
    }
    function AboutAllInfoMoreProfile(ContactID) {
        $http.get("/workplace/AboutAllInfoMoreProfile?ContactID=" + ContactID).then(function mySuccess(response) {
            $scope.FamilyMemberInfo = response.data._GetFamilyMember;
            $scope.FollowersInfo = response.data._Followers;
            $scope.CustomerFamilyMemberInfo = response.data.CustomerFamilyMember;

        });
    }
    //--------edit your about info---------

        //------------------------Religion---------------

    

    var CasteID = "", Castes="";
    var DietTypeid = "", DietType = "";
    var SubCasteid = "", SubCaste = "";

    GetReligion("Get Religions");
    GetDietType("Get DietType");
    GetReligion("Get");

    

    function GetReligion(ActionType, ReligionID = "", CasteID = "", SubCasteID = "", DietID = "", FeedVisibilityID = "") {
        var ContactFeedChannelID = GetFeedChannelID();
       
        $http.get("/workplace/ode_contact_religion?ActionType=" + ActionType + "&ContactFeedChannelID=" + ContactFeedChannelID + "&ReligionID=" + ReligionID + "&CasteID=" + CasteID + "&SubCasteID=" + SubCasteID + "&DietID=" + DietID + "&FeedVisibilityID=" + FeedVisibilityID).then(function mySuccess(response) {

            if (ActionType == "Insert" || ActionType == "Delete") {
                GetReligion("Get", "", "", "", "", "")
            }
            else if (ActionType == "Get") {
                var Data = $.parseJSON(response.data.ActionResult.result);
                $scope.ReligiousViews = Data.table;
         

                if ($scope.ReligiousViews.length > 0) {
                    var religionid = $scope.ReligiousViews[0].religionid;
                    $scope.ReligionId = religionid;
                    var religiondescription = $scope.ReligiousViews[0].religiondescription;
                    $('#SelectReligion').val(religionid);
                    $('#SelectReligion').siblings().find(".select-in-data").html(religiondescription);

                    CasteID = $scope.ReligiousViews[0].casteid;
                    Castes = $scope.ReligiousViews[0].castdescription;
                    GetReligion("Get Castes", religionid, CasteID, "", "", "");
                    
                    setTimeout(function () {
                    $('#SelectCaste').val(CasteID);
                    $('#SelectCaste').siblings().find(".select-in-data").html(Castes);
                    }, 1000);

                    setTimeout(function () {
                    GetReligion("Get SubCastes", religionid, CasteID, "", "", "");
                    SubCasteid = $scope.ReligiousViews[0].subcasteid;
                        SubCaste = $scope.ReligiousViews[0].subcastedescription;

                        setTimeout(function () {
                            $('#SelectSubCaste').val(SubCasteid);
                        }, 1000);
                            $('#SelectSubCaste').siblings().find(".select-in-data").html(SubCaste);

                    }, 1000);

                    

                    DietTypeid = $scope.ReligiousViews[0].dietid;
                    DietType = $scope.ReligiousViews[0].diettype;

                    $('#SelectDietType').val(DietTypeid);
                    $('#SelectDietType').siblings().find(".select-in-data").html(DietType);

                    CasteID = $scope.ReligiousViews[0].casteid;

                    var PrivacyID = $scope.ReligiousViews[0].feedvisibilityid;
                    if (PrivacyID == 3) {

                        $(".VisibiltyReligiousViews").html("Public");
                        $(".VisibiltyReligiousViews").attr("VisibilityID", PrivacyID);
                    }
                    else if (PrivacyID == 4) {

                        $(".VisibiltyReligiousViews").html("Friends");
                        $(".VisibiltyReligiousViews").attr("VisibilityID", PrivacyID);

                    }
                    else if (PrivacyID == 7) {

                        $(".VisibiltyReligiousViews").html("Only me");
                        $(".VisibiltyReligiousViews").attr("VisibilityID", PrivacyID);
                    }
                }
                else {
                    $(".VisibiltyReligiousViews").html("Public");
                    $(".VisibiltyReligiousViews").attr("VisibilityID", "3");

                }
            }

            else if (ActionType == "Get Religions") {
                $scope.ReligionId = "0";
                $scope.CastesId = "0";
                $scope.ReligionList = $.parseJSON(response.data.ActionResult.result).table;
            }
            else if (ActionType == "Get Castes") {
                $scope.CastesList = $.parseJSON(response.data.ActionResult.result).table;

                
            }
            else if (ActionType == "Get SubCastes") {
                $scope.SubCastesList = $.parseJSON(response.data.ActionResult.result).table;

                
            }
            else if (ActionType == "Get DietType") {
                $scope.DietTypeList = $.parseJSON(response.data.ActionResult.result).table;

                
                
            }
 
        });

        
    }

    function GetDietType(ActionType) {
        var ContactFeedChannelID = GetFeedChannelID();

        $http.get("/workplace/ode_contact_religion?ActionType=" + ActionType).then(function mySuccess(response) {
            $scope.DietTypeList = $.parseJSON(response.data.ActionResult.result).table;
        });
    }

    

    $scope.EditReligiousViews = function () {
        GetReligion("Get");
    };

    $scope.GetCastesList = function () {
        var ActionType = "Get Castes";
        var ReligionID = $scope.ReligionId;
        GetReligion(ActionType, ReligionID, "", "", "", "")
    };

    $scope.GetSubCasteList = function () {
        var ActionType = "Get SubCastes";
        var ReligionID = $scope.ReligionId;
         CasteID = $scope.CastesId;
        GetReligion(ActionType, ReligionID, CasteID, "", "", "")
    };

    $(document).on("click", ".SaveReligiousViews", function () {

        var ActionType = "Insert";
        var FeedChannelID = GetFeedChannelID();
        var ReligionID = $('#SelectReligion option:selected').val();
        var CasteID = $('#SelectCaste').val();
        var SubCasteid = $('#SelectSubCaste').val();
        var DietID = $('#SelectDietType option:selected').val();
        var FeedVisibilityID = $(".VisibiltyReligiousViews").attr("VisibilityID");

        if (ReligionID == null || ReligionID == "" || ReligionID == "0" || ReligionID == undefined) {
            M.toast({ html: "Select Religion" });
            return false;
        }
        else if (CasteID == null || CasteID == "" || CasteID == "0" || CasteID == undefined) {
            M.toast({ html: "Select Caste" });
            return false;
        }
        //else if (SubCasteid == null || SubCasteid == "" || SubCasteid == "0" || SubCasteid == undefined) {
        //    M.toast({ html: "Select SubCaste" });
        //    return false;
        //}
        else if (DietID == null || DietID == "" || DietID == "0" || DietID == undefined) {
            M.toast({ html: "Select Diet" });
            return false;
        }
        else {
            GetReligion(ActionType, ReligionID, CasteID, SubCasteid, DietID, FeedVisibilityID)

            M.toast({ html: "Religious Views Added" }, 1000);
            $('#ReligiousViews_popup').modal('close');
        }
        

    });

    $(document).on("change", "#SelectSubCaste", function () {
        SubCasteid = $('#SelectSubCaste option:selected').val();
    });

    $(document).on("click", ".DeleteReligiousViews", function () {

        var ActionType = "Delete";
        var FeedChannelID = GetFeedChannelID();

        GetReligion(ActionType, "", "", "", "", "")

        M.toast({ html: "Religious Views Deleted" }, 1000);

    });
    
    


    $scope.GetReligiousViews = function () {
        
        GetReligion("Get");
   
        }

    //------------------------Religion---------------

 

    //$.ajax({
    //    cache: false,
    //    type: "POST",
    //    url: 'https://cdn.grapevine.work/grapevine.work/SendFileToFTP?FolderPath=PropertyPics_Docs/APL-5&website_id=3',
    //    //url: '/workplace/UploadWorkTeamLog?WorkTeamID=' + FeedChannelID+'&PhotoType=Logo',
    //    data: fileData,
    //    processData: false,
    //    contentType: false,
    //    complete: function (response) {
    //        response = JSON.parse(response.responseText);
    //        $.each(response, function (i) {
    //            var url = response[i].FileUrl;
    //            var ImageFileLength = response[i].ImageFileLength;
    //            var FeedObjectTypeID = response[i].FeedObjectTypeID;
    //            crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), url.replace("https://cdn.grapevine.work/grapevine.work", ""));
    //        })
    //    }

    //});

})

