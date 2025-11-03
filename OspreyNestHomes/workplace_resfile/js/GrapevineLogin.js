var Latitude = "";
var Longitude = "";
var tokenid = "";
let searchParams = new URLSearchParams(window.location.search);
let type = searchParams.get('type');
Latitude = searchParams.get("Latitude");
Longitude = searchParams.get("Longitude");
tokenid = searchParams.get("DeviceID");
function urlParam(name) {
    var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
    if (results == null) {
        return null;
    }
    else {
        return decodeURI(results[1]) || 0;
    }
}
var count = 0;


var app = angular.module("Login", []);

app.controller("GrapevineLogin", function ($scope, $http, $timeout) {
    $http.get("/workplace/show_country").then(function mySuccess(response) {
        $scope.Countries = response.data;
    });
    $scope.G_Email = 0;
    $scope.G_Mobile = 0;
    Showgenderandorientation();



    //-----------fb login-----------///


    var FBaccessToken = "";
    var userID = "";
    var appId = "";
    function GetAppID(ActionType, WebsiteID) {
        $.ajax({
            type: "GET",
            url: "/workplace/ode_Insert_website_social_media",
            data: { ActionType: ActionType, WebsiteID: WebsiteID },
            async: false,
            success: function (response) {

                var obj = $.parseJSON(response.ActionResult.result);
                if (obj.length > 0) {
                    $.each(obj, function (i) {
                        if (obj[i].social_media_id == 1) {
                            appId = obj[i].appid;
                        }
                    })

                }
            }
        });
    }
    GetAppID("Get", "9");
    window.fbAsyncInit = function () {
        FB.init({
            appId: appId,
            cookie: true,
            xfbml: true,
            version: 'v23.0'
        });
        FB.AppEvents.logPageView();

    };

    (function (d, s, id) {
        var js, fjs = d.getElementsByTagName(s)[0];
        if (d.getElementById(id)) { return; }
        js = d.createElement(s); js.id = id;
        js.src = "https://connect.facebook.net/en_US/sdk.js";
        fjs.parentNode.insertBefore(js, fjs);
    }(document, 'script', 'facebook-jssdk'));

    $(document).on("click", ".ConnectSocialMedia", function () {
        var social_media_name = $(this).attr("social_media_name");
        if (social_media_name == "Facebook") {
            var fbLoginUrl = "https://www.facebook.com/v18.0/dialog/oauth?client_id=860265559611233&redirect_uri=https://www.grapevine.work&scope=email,public_profile&response_type=code";
            //window.open(fbLoginUrl, "_blank");

            checkLoginState('Get Pages');
        }

    });
    function checkLoginState(type) {
        FB.getLoginStatus(function (response) {
            statusChangeCallback(response, type);
        });
        return FB;
    }
    $scope.ode_insert_social_media = function () {
        $http.get("/workplace/ode_insert_social_media").then(function mySuccess(response) {
            $scope.BindSocialMediaList = $.parseJSON(response.data.ActionResult.result);
        });
    }
    $scope.ode_insert_social_media();
    function statusChangeCallback(response, type) {  // Called with the results from FB.getLoginStatus().
        console.log('statusChangeCallback');
        console.log(response);                   // The current login status of the person.
        if (response.status === 'connected') {   // Logged into your webpage and Facebook.
            FBaccessToken = response.authResponse.accessToken;
            userID = response.authResponse.userID;
            if (type == "Get Pages") {
                var fields = [
                    'id',
                    'name',
                    'first_name',
                    'middle_name',
                    'last_name',
                    'gender',
                    'email']
                FB.api(
                    "/" + userID + "/", { fields: fields },
                    function (response) {
                        if (response && !response.error) {
                            /* handle the result */
                            //var FeedChannelID = $("#user_FeedChannelID").val();
                            //var Social_Media_Id = 1;
                            //var Contact_Social_Media_ID = response.email;
                            $("#GrapevineUserName").html(response.email);
                            userlogin1();
                            //var Contact_Social_Media_Name = response.first_name + " " + response.last_name;
                            //var SocialMediaSystemID = userID;
                            //var IsConnect = 1;
                            //Insert_SocialMediaContact("Insert", "", FeedChannelID, Social_Media_Id,
                            //    Contact_Social_Media_ID, Contact_Social_Media_Name, SocialMediaSystemID, IsConnect);
                            //GetPages(userID);
                        }
                    }
                );
            }

            //testAPI();
        } else if (response.status === 'unknown') {
            FB.login(function (response) {
                statusChangeCallback(response,type);
            }, {
                scope: 'email,public_profile,pages_show_list,pages_manage_posts,pages_read_engagement',
                config_id: '1088976742685207'
            });
            //FB.login(function (response) {
            //    statusChangeCallback(response)
            //}, {
            //    scope: 'email,public_profile', config_id: '1088976742685207' });
        }
        else {                                 // Not logged into your webpage or we are unable to tell.
            //document.getElementById('status').innerHTML = 'Please log ' +
            //    'into this webpage.';
        }
    }



    //-----------fb login-----------///



    function userlogin1() {
        var GrapevineOTP = $("#GrapevineOTP").val();
        var userid = urlParam("email_id");
        if (!userid) {
            userid = $("#GrapevineUserName").html().trim();
        }
        var applicant_id = GetCustomerAppID();
        
        if (applicant_id != "") {
            
            GotoSharePage(applicant_id);
        }
        else {
            //var userid = $("#GrapevineUserName").html().trim();
            if (userid.trim() != "") {

                $.ajax({
                    type: "GET",
                    url: "/workplace/LoginWithMobile",
                    data: { usermobile: userid, OTP: GrapevineOTP },
                    success: function (response) {
                        applicant_id = GetCustomerAppID();
                        var pageTo = urlParam("PageTo");
                        if (pageTo) {
                            GotoSharePage(applicant_id);
                        }
                        else {
                            LoginUserDetails();
                            GetUserDetail("Login");
                            updategenderandorientation("Get", "0", "0", "7");
                            EducationalDetailsContactID(applicant_id);
                            EducationInstitutes();
                        }
                        //$("#yourmailaddress").modal("open");

                        //window.location.href = '/workplace/UserSignin?email_id=' + userid + '&applicant_id=' + applicant_id;

                    }
                })
            }
            else {
                alert("Please enter a valid mobile no");
            }
        }
        

    };

    function GotoSharePage(applicant_id) {
        var pageTo = urlParam("PageTo");
        if (pageTo) {
            var LoginFeedChannelID = urlParam("FeedChannelID");
            var ApplicantID = urlParam("ContactID");
            var SharedLink = urlParam("SharedLink");
            if (SharedLink) {
                window.location.href = "/workplace/SharePost?FeedChannelID=0&Page=Profile&type=ShareLink&Link=" + SharedLink.replace("&", "!") + "&ContactID=" + ApplicantID + "&backpage=https://www.grapevine.work/Grapevine/Index.html";
            }
            else {
                window.location.href = "/workplace/" + pageTo + "?FeedChannelID=" + LoginFeedChannelID + "&Page=Profile&type=ShareImage&Link=&ContactID=" + ApplicantID + "&backpage=https://www.grapevine.work/Grapevine/Index.html";
            }

        }
        else {
            window.location.href = "/main.html?ApplicantID=" + applicant_id;
        }
    }
    function LoginUserDetails() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetLoginUserDetail",
            data: {},
            async: false,
            success: function (response) {
                if (response._ListLoginInfo.length > 0 && (response._ListLoginInfo[0].email != ""
                    && response._ListLoginInfo[0].name.trim() != "" && response._ListLoginInfo[0].image != "")) {
                    window.location.href = "/main.html?ContactID=" + response.ContactID;

                }
            }
        });
    }
    $(document).ready(function () {
        var customer_applicant = $("#customer_applicant").val();

        let type = urlParam('type');
        //alert(type)
        //alert(customer_applicant);
        if (customer_applicant != null && customer_applicant != undefined && customer_applicant != "" && type != "signinbtn") {
            LoginUserDetails();
            $(".HideWithLogin").addClass("hide");
            GetUserDetail("Login");
            updategenderandorientation("Get", "0", "0", "7");
            //applicant_id = GetCustomerAppID();
            EducationalDetailsContactID(customer_applicant);
            EducationInstitutes();
            //$("#yourmailaddress").modal("open");
        }
        else if (type == "signinbtn") {
            $(".HideWithLogin").addClass("hide");
            userlogin1();
        }
        else {
            TrueCallerCheck();
        }
    });

    function generate_code(n) {
        var add = 1, max = 12 - add;

        if (n > max) {
            return generate(max) + generate(n - max);
        }

        max = Math.pow(10, n + add);
        var min = max / 10;
        var number = Math.floor(Math.random() * (max - min + 1)) + min;

        return ("" + number).substring(add);
    }

    function GetLoginInfo(RequestID) {
        setTimeout(function run() {
            if (LoggedIn == 0) {
                $.ajax({
                    type: "GET",
                    url: "/workplace/InsertToken",
                    data: { RequestID: RequestID, Access_Token: "", EndPoint_Url: "", ActionType: "Get" },
                    async: false,
                    success: function (response) {
                        $.ajax({
                            type: "GET",
                            url: "/workplace/GetLoginInfo",
                            async: false,
                            success: function (response) {
                                if (response.length > 0) {
                                    var loginInfo = response.loginInfo;
                                    if (loginInfo[0].name != "") {
                                        LoggedIn = 1;
                                        window.location.reload();
                                    }
                                    else {
                                        setTimeout(run, 1000);
                                    }
                                }
                            }
                        })
                    }
                })

            }
            else {
                LoggedIn = 0;
                setTimeout(run, 100);
            }
        }, 100)
    }

    function TrueCallerCheck() {
        if (!customer_applicant) {
            if (IsBrowser) {
                var resuestNonce = generate_code(9);
                var url = "truecallersdk://truesdk/web_verify?type=btmsheet&requestNonce=" + resuestNonce +
                    "&partnerKey=UV2Nh46ca3a524e854186b960d12b4fb311e8&partnerName=Grapevine1&lang=en&title=Test";
                window.location = url;
                setTimeout(function () {
                    if (document.hasFocus()) {
                        $("#UserLoginPopup").modal("open");
                    } else {
                        LoggedIn = 0;
                        GetLoginInfo(resuestNonce);
                    }
                }, 600);
            }
            else {
                setTimeout(function () {
                    $("#UserLoginPopup").modal("open");
                }, 100);
            }
            return false;
        }
        else {
            return true;

        }
    }

    $(document).on("click", ".LoginPopup", function () {
        var PopupType = $(this).attr("PopupType");
        $("#loginnumber").modal("open");
        if (PopupType == "Mobile") {
            $(".CCode").removeClass("d-none");
            $(".CCode").show();
            $("#NumEmail").html("");
            $("#NumEmail").html("My number is");
        }
        if (PopupType == "Email") {
            $(".CCode").addClass("d-none");
            $(".CCode").hide();
            $("#NumEmail").html("");
            $("#NumEmail").html("My Email is");
        }
        $("#GrapevineContinue").attr("PopupType", PopupType);
    });
    //$(document).on("click", "#GrapevineContinue", function () {
    //    var PopupType = $(this).attr("PopupType");
    //    if (PopupType == "Mobile") {
    //        var username = $("#useridMob").val();
    //    }
    //    if (PopupType == "Email") {
    //        var username = $("#useridEmail").val();
    //    }
    //});
    $(document).on("click", "#GrapevineContinue", function () {
        $(".resendMsgDiv").addClass("hide");
        userlogin();
    });
    $(document).on("click", ".ResendOtp", function () {
        $(".resendMsgDiv").removeClass("hide");
        userlogin();
        M.toast({ html: "Otp Resend Successfully." }, 1000);

    });
    var idd_prefix = "+91";
    $(document).on("click", ".countrycode", function () {
        idd_prefix = $(this).attr("idd_prefix");

    });
    var resend_timer = "";
    
    function startTime() {
        var timer2 = "00:30";
        $(".Resend_Timer[divType='Timer']").removeClass("hide");
        $(".Resend_Timer[divType='resendBtn']").addClass("hide");
        resend_timer=setInterval(function () {
            
            
                var timer = timer2.split(':');
                //by parsing integer, I avoid all extra string processing                
                var minutes = parseInt(timer[0], 10);
                var seconds = parseInt(timer[1], 10);
                seconds--;
                
                if (seconds < 10) {
                    seconds = "0" + seconds;
                }                
                timer2 = minutes + ":" + seconds;
                $('.timer_count').html(timer2);
                if (parseInt(seconds) == 0) {
                    timer2 = "00:30";
                    $('.timer_count').html(timer2);
                    $(".Resend_Timer[divType='Timer']").addClass("hide");
                    $(".Resend_Timer[divType='resendBtn']").removeClass("hide");
                    clearInterval(resend_timer);
                }
            
        },1000)
    }

    function userlogin() {

        var username = $("#userid").val();
        $("#GrapevineUserName").html(username);
        $(".spnMobileNo").html(username);
        if (username != "") {
            if (username.indexOf('@') != -1) {
                SendgrapevineOTPEmail(username);
            }
            else {
                if ($.isNumeric(username)) {
                    if (username.length == 10) {
                        username = idd_prefix + username;
                        SendgrapevineOTP(username);
                        startTime();
                    }
                    else {
                        alert('Please enter valid mobile no.');
                    }
                }
                else {
                    alert('Please enter valid user email/ mobile.');
                }


            }
        }
    }
    $(document).on("click", "#VerifyGrapeVineOTP", function () {
        var GrapevineOTP = $("#GrapevineOTP").val();
        var SentOTP = sessionStorage.getItem("OTP");
        if (GrapevineOTP == SentOTP) {
            M.toast({ html: "Otp verification successful." }, 1000);
            userlogin1();
        }
        else {
            M.toast({ html: "Invalid Otp." }, 1000);
        }
    })

    function SendgrapevineOTP(username) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendOTP",
            data: { MobileNo: username },
            async: false,
            success: function (response) {
                //$("#GrapevineOTP").val(response);
                $('#VerifyGrapeVineOTP').removeClass("disabled");
                $("#loginnumber_otp").modal("open");
                sessionStorage.setItem("OTP", response);
            }
        })
    }
    function SendgrapevineOTPEmail(email) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendEmailOTP",
            data: { Email: email },
            async: false,
            success: function (response) {
                //$("#GrapevineOTP").val(response);
                $('#VerifyGrapeVineOTP').removeClass("disabled");
                $("#loginnumber_otp").modal("open");
                sessionStorage.setItem("OTP", response);
            }
        });
    }

    
    function EducationalDetailsContactID(ContactID) {
        $http.get("/workplace/EducationalDetailsContactID?ContactID=" + ContactID).then(function mySuccess(response) {
            $scope.EducationalDetails = response.data;
        });
    }
    function EducationInstitutes() {
        $http.get("/workplace/EducationInstitutes").then(function mySuccess(response) {
            $scope.EducationInstitutes = response.data;
        });
    }
    $(document).on("click", ".SetEducationInstitutes", function () {
        var EducationInstituteID = $(this).attr("EducationInstituteID");
        var EducationInstitute = $(this).attr("EducationInstitute");
        var CityId = $(this).attr("CityId");
        $("#UniversityName").attr("EducationInstituteID", EducationInstituteID);
        $("#UniversityName").attr("EducationInstitute", EducationInstitute);
        $("#UniversityName").attr("CityId", CityId);
        $("#UniversityName").val(EducationInstitute);
        UpdateInstitute(EducationInstitute, CityId, "3", EducationInstituteID);
    });
    $(document).on("click", ".SelectCity", function () {
        var CityName = $(this).attr("CityName")
        var CityID = $(this).attr("CityID")
        $("#CustomCollegeCity").attr("attrid", CityID);
        $("#CustomCollegeCity").val("");
        $("#CustomCollegeCity").val(CityName);
        $("#UniversityName").attr("CityID",CityID);

    });

    $(document).on("click", "#SaveInstituteCustom", function () {
        var AddInstituteName = $("#AddInstituteName").val();
        $("#UniversityName").attr("EducationInstitute", AddInstituteName);
        var CustomCollegeCityID = $("#CustomCollegeCity").attr("attrid");
        var CustomCollegeCityName = $("#CustomCollegeCity").val();
        var CollegeID = 0;
        $.ajax({
            type: "GET",
            url: "/workplace/SaveInstituteCustom",
            data: { AddInstituteName: AddInstituteName, CustomCollegeCityID: CustomCollegeCityID },
            async: false,
            success: function (response) {
                CollegeID = response;
                UpdateInstitute(AddInstituteName, CustomCollegeCityID, "3", CollegeID);
            }
        })
        $("#UniversityName").val("");
        $("#UniversityName").val(AddInstituteName);
        $("#UniversityName").attr("EducationInstituteID", CollegeID);
        $("#UniversityName").attr("attrid", CustomCollegeCityID);
        $("#searchuniversity").modal("close");
    });
        
    function UpdateInstitute(EducationInstitute, cityid, visibilityid, EducationInstituteID) {
        var ContactID = GetCustomerAppID();
            $.ajax({
                type: "get",
                url: "/workplace/SaveHighSchool",
                data: {
                    ActionType: "", ContactID: ContactID, EducationInstituteFeedChannelID: "", EducationInstitute: EducationInstitute, CityId: cityid, LocalityID: "", EducationQualificationID:"",
                    EducationInstituteID: EducationInstituteID, StartYearMonth: "", CompletionYearMonth: "", EducationDisciplineID: "", OtherDiscipline_describe: "", MarkSheet_Transcript: "", Certificate: "",
                    VisibilityID: visibilityid
                },
                async: false,
                success: function (response) {
                }
            })
        }
    function GetContactFeatureImages(ImageNo) {
        var ContactID = GetCustomerAppID();
        $http.get("/workplace/GetContactFeatureImages?ImageNo=" + ImageNo + "&ContactID=" + ContactID).then(function mySuccess(response) {
            $scope.GetContactFeatureImages = response.data;
            var ImagesLength = response.data.length;
            if (response.data.length > 0) {
                var FeedID = response.data[0].FeedID;
                $("#Userprofilepic").attr("FeedID", FeedID);
                $("#UploadPic").removeClass("disabled");
            }
            else {
                $("#UploadPic").addClass("disabled");
            }
            $("#Userprofilepic").attr("ImagesLength", ImagesLength);
            $("#UserprofilepicCamera").attr("ImagesLength", ImagesLength);
            $("#LoginImages").html("");
            for (var i = 0; i < 9; i++) {
                if (i == 0) {

                    if ($scope.GrapevineUser_Details.Profile_Pic != "" && $scope.GrapevineUser_Details.Profile_Pic != null && ImagesLength != "0") {
                        $("#LoginImages").append('<div class="myframe">' +
                            '<img class= "useruploadpic" Index="' + i + '" ImageNo="1" src="' + $scope.GrapevineUser_Details.Profile_Pic + '" >' +
                            ' <a href="#uploadphoto_profile" Index="' + i + '" ImageNo="1" class="modal-trigger SetIndexImage"> </a>' +
                            '</div>');
                    }
                    else {
                        $("#LoginImages").append('<div class="myframe">' +
                            '<img class= "useruploadpic" src="" Index="' + i + '">' +
                            ' <a href="#uploadphoto_profile" Index="' + i + '" FeedID="" ImageNo="" class="modal-trigger SetIndexImage"> </a>' +
                            '</div>');
                    }
                }
                else {
                    if (response.data.length > i) {
                        $("#LoginImages").append('<div class="myframe">' +
                            '<img class= "useruploadpic" Index="' + i + '" FeedID="' + response.data[i].FeedID + '" ObjectID="' + response.data[i].ObjectID + '" ImageNo="' + response.data[i].ImageNo + '" src="' + response.data[i].ImagePath + '" >' +
                            ' <a href="#uploadphoto_profile" Index="' + i + '" FeedID="' + response.data[i].FeedID + '" ImageNo="' + response.data[i].ImageNo + '" class="modal-trigger SetIndexImage"> </a>' +
                            '</div>');
                    }
                    else {
                        $("#LoginImages").append('<div class="myframe">' +
                            '<img class= "useruploadpic" src="" Index="' + i + '">' +
                            ' <a href="#uploadphoto_profile" Index="' + i + '" FeedID="" ImageNo="" class="modal-trigger SetIndexImage"> </a>' +
                            '</div>');
                    }
                }
                
            }
            //for (var i = 0; i < 9; i++) {
            //    if (response.data.length > i) {
            //        $("#LoginImages").append('<div class="myframe">' +
            //            '<img class= "useruploadpic" Index="' + i + '" FeedID="' + response.data[i].FeedID + '" ObjectID="' + response.data[i].ObjectID +'" ImageNo="' + response.data[i].ImageNo +'" src="' + response.data[i].ImagePath + '" >' +
            //            ' <a href="#uploadphoto_profile" Index="' + i + '" FeedID="' + response.data[i].FeedID + '" ImageNo="' + response.data[i].ImageNo +'" class="modal-trigger SetIndexImage"> </a>' +
            //            '</div>');
            //    }
            //    else {
            //        $("#LoginImages").append('<div class="myframe">' +
            //            '<img class= "useruploadpic" src="" Index="' + i + '">' +
            //            ' <a href="#uploadphoto_profile" Index="' + i + '" FeedID="" ImageNo="" class="modal-trigger SetIndexImage"> </a>' +
            //            '</div>');
            //    }
            //}
        });

    }
    $(document).on("click", ".SetIndexImage", function () {
        var Index = $(this).attr("Index");
        var FeedID = $(this).attr("FeedID");
        var ImageNo = $(this).attr("ImageNo");
        $("#Userprofilepic").attr("Index", Index);
        //$("#Userprofilepic").attr("FeedID", FeedID);
        $("#Userprofilepic").attr("ImageNo", ImageNo);
        $("#UserprofilepicCamera").attr("Index", Index);
        //$("#UserprofilepicCameras").attr("FeedID", FeedID);
        $("#UserprofilepicCamera").attr("ImageNo", ImageNo);
    });
    $(document).on("click", ".UpdateDOB", function () {
        
        var DOB = $("#DateofBirth").val();
        //var length = DOB.length;
        if (DOB == "" || DOB == "01-Jan-1900") {
            M.toast({ html: "Select valid DOB" }, 1000);
            return false;
        }
        var DateofBirthTime = $("#DateofBirthTime").val();
        var Final_Dob = DOB + " " + DateofBirthTime; 
        ode_update_contact_birthDetails(Final_Dob);
    });
    
    function ode_update_contact_birthDetails(DOBTime) {
        var ContactID = GetCustomerAppID();
        $http.get("/workplace/ode_update_contact_birthDetails?ApplcantID=" + ContactID + "&DOBTime=" + DOBTime).then(function mySuccess(response) {
            //$scope.ode_update_contact_birthDetails = response.data;
            //GetUserDetail();
        });
    }
    
    function GetUserDetail(Mode) {
        //if (type == "signinbtn") {
        //    $(".HideWithLogin").addClass("hide");
        //    //userlogin1();
        //}
        $http.get("/workplace/GrapevineUser_Details").then(function mySuccess(response) {
            //M.toast({ html: "test" }, 1000)
            var type = urlParam("type");
            if (type == "signinbtn") {
                $(".HideWithLogin").addClass("hide");
                userlogin1();
            }
            $scope.GrapevineUser_Details = response.data;
            if (Mode == "Login") {
                if (!$scope.GrapevineUser_Details.mobile) {
                    $scope.G_Mobile = 1;
                    $("#yourmailaddress").modal("open");
                }
                if (!$scope.GrapevineUser_Details.email) {
                    $scope.G_Email = 1;
                    if (!$("#yourmailaddress").hasClass("open")) {
                        $("#yourmailaddress").modal("open");
                    }
                }
                if ($scope.GrapevineUser_Details.mobile && $scope.GrapevineUser_Details.email) {
                    $("#signupprocess").modal("open");
                }
            }
            if ($scope.GrapevineUser_Details.full_name == "Dummy Channel for Message") {
                $scope.GrapevineUser_Details.full_name = "";
            }
            else {
                var DOB = $scope.GrapevineUser_Details.formatdob;
                if (DOB != null) {
                    DOB = DOB.split(" ");
                    $("#DateofBirth").val(DOB[0]);
                    $("#DateofBirth").attr("Final_Dob", DOB[0]);
                    if (DOB.length == 3) {
                        var value = DOB[1] + " " + DOB[2];
                        $("#DateofBirthTime").val(value);
                        $("#DateofBirthTime").attr("Final_Dob", value);
                    }
                }
            }
            $("#customer_mobile").attr("mobile", $scope.GrapevineUser_Details.mobile);
            
            GetContactFeatureImages("0");
            
            //var DateofBirthTime = $("#DateofBirthTime").val();

            //var salutation = response.data.salutation;
            //if (salutation == "Mr") {
            //    $(".gender[value='Male']").prop("checked",true)
            //}
            //else if (salutation == "Mrs") {
            //    $(".gender[value='Female']").prop("checked", true)
            //}
            //else if (salutation == "Others") {
            //    $(".gender[value='Others']").prop("checked", true)
            //}
        });
    }
    
    function Showgenderandorientation() {
        $http.get("/workplace/Showgenderandorientation").then(function mySuccess(response) {
            $scope.Showgenderandorientation = response.data;
        });

    }
    $(document).on("click", ".GetAllCities", function () {
        GetAllCities();
    });
    function GetAllCities() {
        $http.get("/workplace/GetAllCities").then(function mySuccess(response) {
            $scope.Cities = response.data;
        });
    }
    $(document).on("click", ".UpdateGender", function () {
        if ($(this).prop("checked") == true) {
            var GenderID = $(this).attr("GenderID");
            updategenderandorientation("Insert", GenderID, "0", "7");
            $(".CheckGender").removeClass("disabled");
        }
        //updategenderandorientation("Get", "0", "0", "7");
    });
    $(document).on("change", "#SaveVisibility", function () {
        if ($(this).prop("checked") == true) {
            var GenderID = $(".UpdateGender:checked").attr("GenderID");
            updategenderandorientation("Insert", GenderID, "0", "3");
        }
        else {
            var GenderID = $(".UpdateGender:checked").attr("GenderID");
            updategenderandorientation("Insert", GenderID, "0", "7");
        }
        //updategenderandorientation("Get", "0", "0", "7");
    });
    function updategenderandorientation(Type, GenderID, OrientationID, VisibilityID) {
        var applicant_id = GetCustomerAppID();
        $http.get("/workplace/updategenderandorientation?ActionType=" + Type + "&ContactID=" + applicant_id + "&GenderID=" + GenderID + "&OrientationID=" + OrientationID + "&VisibilityID=" + VisibilityID).then(function mySuccess(response) {
            $scope.updategenderandorientation = response.data;
            if (Type == "Get") {
                var GenderID = response.data.GenderID;
                if (GenderID == "1") {
                    $(".UpdateGender[GenderID='1']").prop("checked", true)
                    $(".CheckGender").removeClass("disabled");
                }
                else if (GenderID == "2") {
                    $(".UpdateGender[GenderID='2']").prop("checked", true)
                    $(".CheckGender").removeClass("disabled");
                }
                else {
                    $(".UpdateGender[value='Others']").prop("checked", true)
                    $(".UpdateGender[GenderID='" + GenderID + "']").prop("checked", true)
                }
            }
        });
    }
    $(document).on("click", ".CheckGender", function () {
        usersignin1();
        GetContactFeatureImages("0");
    });
    $(document).on("click", ".GrapevineContinueUpdateEmail", function () {
        var Email = $("#UserNewEmail").val();
        if (Email.indexOf('@') != -1) {
            if ($scope.G_Mobile == 0) {
                $("#signupprocess").modal("open");
            }
            usersignin1();
            var Name = $("#username").val().trim();
            if (Name != "" && Name != null && Name != undefined && Name != "undefined" && Name != "null") {
                $(".GrapevineContinueUpdateName").removeClass("disabled");
            }
        }
        else {
            M.toast({ html: "Enter Correct Email" }, 1000);
            return false;
        }
        
    });
    $scope.CheckName = function () {
        var Name = $("#username").val().trim();
        if (Name != "" && Name != null && Name != undefined && Name != "undefined" && Name != "null") {
            $(".GrapevineContinueUpdateName").removeClass("disabled");
        }
    }
    $(document).on("click", ".GrapevineContinueUpdateMobile", function () {
        var Mobile = $("#UserNewMobile").val();
        if ($.isNumeric(Mobile)) {
            if (Mobile.length == 10) {
                usersignin1();
                $("#signupprocess").modal("open");
            }
            else {
                M.toast({ html: "Please enter valid mobile number" }, 1000);
                return false;
            }
        }
        else {
            M.toast({ html: "Please enter valid mobile number" }, 1000);
            return false;
        }
    });
    $(document).on("input", "#username", function () {
        var Name = $("#username").val().trim();
        if (Name != "" && Name != null && Name != undefined && Name != "undefined" && Name != "null") {
            $(".GrapevineContinueUpdateName").removeClass("disabled");
        }
        else {
            $(".GrapevineContinueUpdateName").addClass("disabled");
        }

    });
    $(document).on("click", ".GrapevineContinueUpdateName", function () {
        var Name = $("#username").val().trim();
        if (Name != "" && Name != null && Name != undefined && Name != "undefined" && Name != "null") {
            //var applicant_id = GetCustomerAppID();
            //New_User_SignUp(applicant_id);
            var DOB = $("#DateofBirth").val();
            if (DOB == "" || DOB == "01-Jan-1900") {
                //M.toast({ html: "Select valid DOB" }, 1000);
                //return false;
                $(".UpdateDOB").addClass("disabled");
            }
        }
        else {
            M.toast({ html: "Enter Name" }, 1000);
            return false;
        }
        
    });
    function New_User_SignUp(ContactID) {
        $.ajax({
            type: "GET",
            url: "/workplace/New_User_SignUp",
            data: { ContactID: ContactID },
            async:false,
            success: function () {

            }
        })
    }
    $(document).on("change", "#DateofBirth", function () {
        var DateofBirth = $("#DateofBirth").val();
        var DateofBirthTime = $("#DateofBirthTime").val();
        var Final_Dob = DateofBirth + " " + DateofBirthTime;
        $("#DateofBirth").attr("Final_Dob", Final_Dob);
        $(".UpdateDOB").removeClass("disabled");
    });
   
    $("#DateofBirth").datepicker({
        autoClose: true,
        format: 'dd mmm, yyyy',
        //maxDate: datemax,
        changeMonth: true,
        changeYear: true,
        yearRange: [1950,2020]
    });
    $(document).on("change", "#DateofBirthTime", function () {
        var DateofBirth = $("#DateofBirth").val();
        var DateofBirthTime = $("#DateofBirthTime").val();
        var Final_Dob = DateofBirth + " " + DateofBirthTime;
        $("#DateofBirth").attr("Final_Dob", Final_Dob);
    });
    function usersignin1() {
        //var userid = $("#username").val();
        //var userid = searchParams.get('email_id');
        var mobile = $("#userid").val();
        if ($scope.G_Mobile == 1) {
            mobile = $("#UserNewMobile").val();
        }
        var username = $("#username").val();
        var useremail = $("#useremail").val();
        if ($scope.G_Email == 1) {
            useremail = $("#UserNewEmail").val();
        }
        var Gender = $(".UpdateGender:checked").attr("GenderID");
        if (Gender == undefined || Gender == "undefined") {
            Gender = "";
        }
        var Salutation = "";
        if (Gender == "1") {
            Salutation = "Mr";
            Gender = "Male";
        }
        else if (Gender == "2") {
            Salutation = "Mrs";
            Gender = "Female";
        }
        else if (Gender != "1" && Gender != "2" && Gender != "") {
            Salutation = "Others";
            Gender = "Others";
        }
       
        if (mobile != "") {
            if (mobile.indexOf('@') != -1) {
                mobile = $("#customer_mobile").attr("mobile");
            }
            //else {
            //    if ($.isNumeric(mobile)) {
            //        mobile = mobile;
            //    }
            //}
        }
        else if (mobile == "") {
            mobile = $("#customer_mobile").attr("mobile");
        }
        M.toast({ html: "Welcome " + username });
        $.ajax({
            type: "GET",
            url: "/workplace/CheckSignin",
            data: { name: username, password: "", email: useremail, mobile: mobile, gender: Gender, salutation: Salutation },
            success: function (response) {
                //alert(response.msg);
                if (response.msg == 'Email Already Exists' || response.msg == "Email already exists with other account." || response.msg == "Mobile already exists with other account.") {
                    
                    M.toast({ html: response.msg });
                    $("#signupprocess").modal("close");
                }
                else{
                    //GetUserDetail();
                }
               
            }
        });

    };

    $(document).on("click", ".clearOtpField", function () {
        $("#GrapevineOTP").val("");
    })

    $(document).on("change", "#UserprofilepicCamera", function () {
        var path = [];
        var name = [];
        resizePhotos(this).then((response) => {
            var Index = $("#UserprofilepicCamera").attr("Index");
            var FeedID = $("#UserprofilepicCamera").attr("FeedID");
            var ImageNo = $("#UserprofilepicCamera").attr("ImageNo");
            var ImagesLength = $("#UserprofilepicCamera").attr("ImagesLength");
            var insertimg = $("#UserprofilepicCamera").attr("uploadimgid")
            for (var i = 0; i < $("#UserprofilepicCamera").get(0).files.length; ++i) {
                name.push($("#UserprofilepicCamera").get(0).files[i].name);
                path.push(URL.createObjectURL($("#UserprofilepicCamera").get(0).files[i]));
            $(".useruploadpic[Index='" + Index + "']").attr("src", path[i]);
            $("#uploadphoto_profile").modal("close");
        }
        if (ImagesLength == "0") {
            uploadprofilepic();
        }
        else {
            if (Index == "0") {
                uploadprofilepic();
            }
            else if (Index != "0") {
                if (ImageNo == "") {
                    var length = ImagesLength;
                    length = parseInt(length);
                    length = length + 1;
                    var IndexNo = length;
                    uploadProfileOtherImages(FeedID, IndexNo);
                }
                else {
                    uploadProfileOtherImages(FeedID, ImageNo);
                }
            }
        }
    });
    });
    
    $(document).on("change", "#Userprofilepic", function () {
        var path = [];
        var name = [];
        resizePhotos(this).then((response) => {
            var Index = $("#Userprofilepic").attr("Index");
            var FeedID = $("#Userprofilepic").attr("FeedID");
            var ImageNo = $("#Userprofilepic").attr("ImageNo");
            var ImagesLength = $("#Userprofilepic").attr("ImagesLength");
            var insertimg = $("#Userprofilepic").attr("uploadimgid")
            for (var i = 0; i < $("#Userprofilepic").get(0).files.length; ++i) {
                name.push($("#Userprofilepic").get(0).files[i].name);
                path.push(URL.createObjectURL($("#Userprofilepic").get(0).files[i]));
            $(".useruploadpic[Index='"+Index+"']").attr("src", path[i]);
            $("#uploadphoto_profile").modal("close");
        }
        if (ImagesLength == "0") {
            uploadprofilepic();
        }
        else {
            if (Index == "0") {
                uploadprofilepic();
            }
            else if (Index != "0") {
                if (ImageNo == "") {
                    var length = ImagesLength;
                    length = parseInt(length);
                    length = length + 1;
                    var IndexNo = length;
                    uploadProfileOtherImages(FeedID, IndexNo);
                }
                else {
                    uploadProfileOtherImages(FeedID, ImageNo);
                }
            }
        }
    });
    });

    function uploadprofilepic() {
        var FeedID = "";
        var ObjectId = "";
        var FullPath = "";
        var applicant_id = GetCustomerAppID();
        
            if (window.FormData !== undefined) {
                $(".oxyloader").show();
                $(".loginform").hide();
                var fileUpload = $("#Userprofilepic").get(0);
                if (fileUpload.files.length < 1) {
                    fileUpload = $("#UserprofilepicCamera").get(0);
                }
                var files = fileUpload.files;
                //var Propertyid = fileUpload.attributes[3].nodeValue
                // Create FormData object
                var fileData = new FormData();

                // Looping over all files and add it to FormData object
                if (files.length > 0) {
                    for (var i = 0; i < files.length; i++) {
                        fileData.append(files[i].name, files[i]);
                    }
                    $.ajax({
                        url: "/workplace/UpdateProfileImage?ContactID=" + applicant_id + "&DateOfBirth=" + $("#DateofBirth").val() + "&type=0",
                        type: "POST",
                        contentType: false, // Not to set any content header
                        processData: false, // Not to process data
                        data: fileData,

                        success: function (response) {
                            FeedID = response.FeedID;
                            ObjectId = response.ObjectId;
                            FullPath = response.FullPath;
                            $.ajax({
                                url: "/workplace/UpdateProfileImage?ContactID=" + applicant_id + "&DateOfBirth=" + $("#DateofBirth").val() + "&type=1",
                                type: "POST",
                                contentType: false, // Not to set any content header
                                processData: false, // Not to process data
                                data: fileData,

                                success: function (response1) {
                                    //var ContactID = GetParameterValues("ContactID");
                                    var feedobjectfilepathfull = $(this).attr("feedobjectfilepathfull");
                                    //var objectid = $(this).attr("objectid");
                                    $.ajax({
                                        type: "GET",
                                        url: "/workplace/AddFeaturedImages",
                                        data: { ImageNo: 1, ObjectID: ObjectId },
                                        async: false,
                                        success: function (response2) {
                                            //alert("Featured Image Add SuccessFully");
                                            //GetAllFeatureIme();
                                            $(".oxyloader").hide();
                                            $("#UploadPic").removeClass("disabled");
                                            GetUserDetail();
                                            //GetContactFeatureImages("0");
                                        }
                                    })
                                }
                            })

                        }
                    })

                }
            }
      
    }
    $(document).on("click", "#UploadPic", function () {
        var source = $($(".useruploadpic")[0]).attr("src");
        if (source == "https://cdn.grapevine.work/grapevine.work" || source == "https://cdn.oxyzenhomes.com/ode.oxyzen" || source == "" || source == undefined) {
            M.toast({ html: "Please Upload Profile Pic" }, 1000);
            $("#loader").modal("close");
            return false;
        }
        else {
            var AndroidID = urlParam("AndroidID");
            var DeviceOS = urlParam("DeviceOS");
            var applicant_id = GetCustomerAppID();
            window.location.href = "/main.html?ContactID=" + applicant_id + "&AndroidID=" + AndroidID + "&DeviceOS=" + DeviceOS;
        }

    });
    
    function uploadProfileOtherImages(FeedID,ImageNo) {
        applicant_id = GetCustomerAppID();
        var FolderPath = "FeatureImages" + "/" + applicant_id;
        var fileUpload = $("#Userprofilepic").get(0);
        if (fileUpload.files.length < 1) {
            fileUpload = $("#UserprofilepicCamera").get(0);
        }
        var files = fileUpload.files;
        //var Propertyid = fileUpload.attributes[3].nodeValue
        // Create FormData object
        var fileData = new FormData();
        if (files.length > 0) {
            resizePhotos(this).then((response) => {
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);

                $.ajax({
                    cache: false,
                    type: "POST",
                    //url: '/workplace/SendFileToPost?FeedChannelID='+$("#user_FeedChannelID").val(),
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
                            image(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), ImageFileLength, FeedObjectTypeID, ImageNo);
                        })

                    }
                });
                }
            });
        }
    }
    function image(FeedID, FeedObjectFilePath, FileSize, FeedObjectTypeID ,ImageNo) {
        var ObjectID = "";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_object",
            data: { FeedID: FeedID, FeedObjectFilePath: FeedObjectFilePath, FileSize: FileSize, ObjectSourceID: "2", FeedObjectTypeID: FeedObjectTypeID },
            async: false,
            success: function (response) {
                ObjectID = response;
                $.ajax({
                    type: "GET",
                    url: "/workplace/AddFeaturedImages",
                    data: { ImageNo: ImageNo, ObjectID: ObjectID },
                    async: false,
                    success: function (response2) {
                        $("#UploadPic").removeClass("disabled");
                        GetContactFeatureImages("0");
                        //alert("Featured Image Add SuccessFully");
                        //GetAllFeatureIme();
                    }
                })
            }
        })
        
    }
});




document.onreadystatechange = function () {
    var state = document.readyState
    if (state == 'interactive') {
        //$(".loginform").hide();
        //$(".oxyloader").show();

    } else if (state == 'complete') {
        setTimeout(function () {

            //$(".oxyloader").hide();
            //$(".loginform").show();
            //if (type == "Facebook") {

            //    LoginWithFb();
            //}
            //else if (type == "Google") {
            //    LoginWithGoogle();
            //}
            //else
                if (type == "signinbtn") {
                //userlogin1();
            }
            else if (type == "signupbtn") {

                //usersignin();
            }
            else if (type == "skipbtn") {
                //applicant_id = GetCustomerAppID();
                var AndroidID = urlParam("AndroidID");
                var DeviceOS = urlParam("DeviceOS");
                var applicant_id = GetCustomerAppID();
                window.location.href = "/main.html?ContactID=" + applicant_id + "&AndroidID=" + AndroidID + "&DeviceOS=" + DeviceOS;
                //window.location.href = "/workplace/Index?ContactID=" + applicant_id + "&Latitude=" + Latitude + "&Longitude=" + Longitude + "&WebsiteID=5";
                //window.location.href = "/Grapevine/Index?ContactID=" + applicant_id + "&Latitude=" + Latitude + "&Longitude=" + Longitude + "&WebsiteID=5";

            }

        }, 1000);
    }
}




//----------google login--------///

var clientId = "577914942480-j45ojc2dtlv2uikjtmu68fvu6s8sdloi.apps.googleusercontent.com";
var apiKey = "BfQtuts21esrws2CRxLUHZzf";
var scopes = 'https://www.googleapis.com/auth/userinfo.email';



// Our first function is used to set the api key and
// is run once the google api is loaded in the page header.
function handleClientLoad() {
    gapi.client.setApiKey(apiKey);
}

//Gets the result after the authorization and if successful,
//it makes the api call to get the  //user's information.
function handleAuthResult(authResult) {
    if (authResult && !authResult.error) {
        makeApiCall();
    }
}

//Make api call on button click to authorize client
var glogin = function handleAuthClick(event) {

    gapi.auth.authorize({
        client_id: clientId,
        scope: scopes, immediate: false
    }, handleAuthResult);

    return false;
}

//----------google login--------///










function InsertAlertChannel() {
    var count = 0;
    $(".Alerts").each(function () {
        var Type = "";
        if ($(this).prop("checked") == true) {
            Type = "Delete";
        }
        else {
            Type = "Insert";
        }
        var value = $(this).attr("value");
        $.ajax({
            type: "GET",
            url: "/Property/UpdateChannels",
            data: { WebsiteID: 5, ChannelID: value, Type: Type },
            async: false,
            success: function (response) {

                count = 1;


            }
        })
    })
    if (count == 1) {
        applicant_id = GetCustomerAppID();
        //window.location.href = '/rentalapp/property/UserNotification?applicant_id=' + applicant_id + '&Latitude=' + Latitude + '&Longitude=' + Longitude + '&WebsiteID=5';
        window.location.href = '/RentalApp/Property/UserLoginType?applicant_id=' + applicant_id + '&Latitude=' + Latitude + '&Longitude=' + Longitude + '&WebsiteID=5';
    }

}



function GetCustomerAppID() {
    var CustomerAppID = "";
    $.ajax({
        type: "GET",
        url: "/workplace/GetCustomerAppID",
        data: {},
        async: false,
        success: function (response) {
            CustomerAppID = response;

            //UpdateTokenID(CustomerAppID, tokenid, '3');

        }
    })
    return CustomerAppID;
}

function UpdateTokenID(applicantid, deviceid, websiteid) {
    $.ajax({
        type: "GET",
        url: "/workplace/InsertUpdateContactAlertKey",
        data: { ContactID: applicantid, DeviceID: deviceid, WebsiteID: websiteid },
        async: false,
        success: function (response) {
            var result = response;
        }
    })
}

function skipfromsignup() {
    applicant_id = GetCustomerAppID();
    window.location.href = '/rentalapp/property/UserNotification?applicant_id=' + applicant_id + '&Latitude=' + Latitude + '&Longitude=' + Longitude + '&WebsiteID=5';
}
function Skip() {
    //window.location.href = "/workplace/Index";
    //window.location.href = "/Grapevine/Index";
    var AndroidID = urlParam("AndroidID");
    var DeviceOS = urlParam("DeviceOS");
    var applicant_id = GetCustomerAppID();
    window.location.href = "/main.html?ContactID=" + applicant_id + "&AndroidID=" + AndroidID + "&DeviceOS=" + DeviceOS;
}

