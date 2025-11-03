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
    Showgenderandorientation();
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
        userlogin();
    });
    var idd_prefix = "+91";
    $(document).on("click", ".countrycode", function () {
        idd_prefix = $(this).attr("idd_prefix");

    });

    function userlogin() {

        var username = $("#userid").val();
        $("#GrapevineUserName").html(username);
        if (username != "") {
            if (username.indexOf('@') != -1) {
                SendgrapevineOTPEmail(username);
            }
            else {
                if ($.isNumeric(username)) {
                    if (username.length == 10) {
                        username = idd_prefix + username;
                        SendgrapevineOTP(username);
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

    function userlogin1() {
        var GrapevineOTP = $("#GrapevineOTP").val();
        var userid = $("#GrapevineUserName").html().trim();
        if (userid.trim() != "") {

            $.ajax({
                type: "GET",
                url: "/workplace/LoginWithMobile",
                data: { usermobile: userid, OTP: GrapevineOTP },
                success: function (response) {
                    GetUserDetail();
                    updategenderandorientation("Get", "0", "0", "7");
                    applicant_id = GetGetCustomerAppID();
                    EducationalDetailsContactID(applicant_id);
                    EducationInstitutes();
                    GetContactFeatureImages("0");
                    $("#yourmailaddress").modal("open");

                    //window.location.href = '/workplace/UserSignin?email_id=' + userid + '&applicant_id=' + applicant_id;

                }
            })
        }
        else {
            alert("Please enter a valid mobile no");
        }

    };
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
        UpdateInstitute(EducationInstitute, CityId, "3");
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
                UpdateInstitute(AddInstituteName, CustomCollegeCityID, "3");
            }
        })
        $("#UniversityName").val("");
        $("#UniversityName").val(AddInstituteName);
        $("#UniversityName").attr("EducationInstituteID", CollegeID);
        $("#UniversityName").attr("attrid", CustomCollegeCityID);
        $("#searchuniversity").modal("close");
    });
        
    function UpdateInstitute(EducationInstitute, cityid, visibilityid) {
        var ContactID = GetGetCustomerAppID();
            $.ajax({
                type: "get",
                url: "/workplace/SaveHighSchool",
                data: { AutoID: "", ContactID: ContactID, educationqualificationid: "", educationdisciplineid: "", otherdiscipline_describe: "", educationinstitute: EducationInstitute, completionyearmonth: "", cityid: cityid, visibilityid: visibilityid, StartYearMonth: "" },
                async: false,
                success: function (response) {
                }
            })
        }
    function GetContactFeatureImages(ImageNo) {
        $http.get("/workplace/GetContactFeatureImages?ImageNo=" + ImageNo).then(function mySuccess(response) {
            $scope.GetContactFeatureImages = response.data;
            var ImagesLength = response.data.length;
            var FeedID = response.data[0].FeedID;
            $("#Userprofilepic").attr("FeedID", FeedID);
            $("#Userprofilepic").attr("ImagesLength", ImagesLength);
            for (var i = 0; i < 9; i++) {
                if (response.data.length > i) {
                    $("#LoginImages").append('<div class="myframe">' +
                        '<img class= "useruploadpic" Index="' + i + '" FeedID="' + response.data[i].FeedID + '" ObjectID="' + response.data[i].ObjectID +'" ImageNo="' + response.data[i].ImageNo +'" src="' + response.data[i].ImagePath + '" >' +
                        ' <a href="#uploadphoto_profile" Index="' + i + '" FeedID="' + response.data[i].FeedID + '" ImageNo="' + response.data[i].ImageNo +'" class="modal-trigger SetIndexImage"> </a>' +
                        '</div>');
                }
                else {
                    $("#LoginImages").append('<div class="myframe">' +
                        '<img class= "useruploadpic" src="" Index="' + i + '">' +
                        ' <a href="#uploadphoto_profile" Index="' + i + '" FeedID="" ImageNo="" class="modal-trigger SetIndexImage"> </a>' +
                        '</div>');
                }
            }
        });

    }
    $(document).on("click", ".SetIndexImage", function () {
        var Index = $(this).attr("Index");
        var FeedID = $(this).attr("FeedID");
        var ImageNo = $(this).attr("ImageNo");
        $("#Userprofilepic").attr("Index", Index);
        //$("#Userprofilepic").attr("FeedID", FeedID);
        $("#Userprofilepic").attr("ImageNo", ImageNo);
    });
    
    function GetUserDetail() {

        $http.get("/workplace/GrapevineUser_Details").then(function mySuccess(response) {
            $scope.GrapevineUser_Details = response.data;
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
        }
        updategenderandorientation("Get", "0", "0", "7");
    });
    function updategenderandorientation(Type, GenderID, OrientationID, VisibilityID) {
        var applicant_id = GetGetCustomerAppID();
        $http.get("/workplace/updategenderandorientation?ActionType=" + Type + "&ContactID=" + applicant_id + "&GenderID=" + GenderID + "&OrientationID=" + OrientationID + "&VisibilityID=" + VisibilityID).then(function mySuccess(response) {
            $scope.updategenderandorientation = response.data;
            if (Type == "Get") {
                var GenderID = response.data.GenderID;
                if (GenderID == "1") {
                    $(".UpdateGender[GenderID='1']").prop("checked", true)
                }
                else if (GenderID == "2") {
                    $(".UpdateGender[GenderID='2']").prop("checked", true)
                }
                else {
                    $(".UpdateGender[value='Others']").prop("checked", true)
                    $(".UpdateGender[GenderID='" + GenderID + "']").prop("checked", true)
                }
            }
        });
    }

    $(document).on("click", ".GrapevineContinueUpdate", function () {
        usersignin1();
    });
    function usersignin1() {
        //var userid = $("#username").val();
        //var userid = searchParams.get('email_id');
        var userid = $("#userid").val();
        var username = $("#username").val();
        var useremail = $("#useremail").val();
        var Gender = $(".gender:checked").val();
        if (Gender == undefined || Gender == "undefined") {
            Gender = "";
        }
        var Salutation = "";
        if (Gender == "Male") {
            Salutation = "Mr";
        }
        else if (Gender == "Female") {
            Salutation = "Mrs";
        }
        else {
            Salutation = "Others";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/CheckSignin",
            data: { name: username, password: "", email: useremail, mobile: userid, gender: Gender, salutation: Salutation },
            success: function (response) {
                GetUserDetail();
                //if (response.msg == 'Email Id already exists') {
                //    alert(response.msg);
                //    //M.toast({ html: response.msg });
                //}
                //if (response.islogin == false) {
                //    if (response.msg == "No Pic or Email") {
                //        applicant_id = GetGetCustomerAppID();
                //        $("#uploadphoto_profile").modal("open");
                //        //window.location.href = "/workplace/UserProfilePic?ContactID=" + applicant_id;
                //    }
                //    //alert(response.msg);
                //    //M.toast({ html: response.msg });
                //}
                //else {
                //    //$window.location.href = '/rentalapp/property/UserEmail';
                //    applicant_id = GetGetCustomerAppID();
                //    $("#uploadphoto_profile").modal("open");
                //    //window.location.href = "/workplace/UserProfilePic?ContactID=" + applicant_id;
                //    //window.location.href = "/workplace/Index?ContactID=" + applicant_id;
                //}
            }
        });

    };
    $(document).on("change", "#Userprofilepic", function () {
        var path = [];
        var name = [];
        var Index = $(this).attr("Index");
        var FeedID = $(this).attr("FeedID");
        var ImageNo = $(this).attr("ImageNo");
        var ImagesLength = $(this).attr("ImagesLength");
        var insertimg = $(this).attr("uploadimgid")
        for (var i = 0; i < $(this).get(0).files.length; ++i) {
            name.push($(this).get(0).files[i].name);
            path.push(URL.createObjectURL(event.target.files[i]));
            $(".useruploadpic[Index='"+Index+"']").attr("src", path[i]);
            $("#uploadphoto_profile").modal("close");
        }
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
    });

    function uploadprofilepic() {
        var FeedID = "";
        var ObjectId = "";
        var FullPath = "";
        var applicant_id = GetGetCustomerAppID();
        if (window.FormData !== undefined) {
            $(".oxyloader").show();
            $(".loginform").hide();
            var fileUpload = $("#Userprofilepic").get(0);
            var files = fileUpload.files;
            //var Propertyid = fileUpload.attributes[3].nodeValue
            // Create FormData object
            var fileData = new FormData();

            // Looping over all files and add it to FormData object
            if (files.length > 0) {
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);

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
                                        }
                                    })
                                    //window.location.href = "/workplace/Index?ContactID=" + applicant_id;
                                }
                            })
                        }
                    })

                }
            }
        }
    }
    $(document).on("click", "#UploadPic", function () {
        var applicant_id = GetGetCustomerAppID();
        window.location.href = "/workplace/Index?ContactID=" + applicant_id;
    });
    //$(document).on("click", "#UploadPic", function () {
    //    var FeedID = "";
    //    var ObjectId = "";
    //    var FullPath = "";
    //    var applicant_id = GetGetCustomerAppID();
    //    if (window.FormData !== undefined) {
    //        $(".oxyloader").show();
    //        $(".loginform").hide();
    //        var fileUpload = $("#Userprofilepic").get(0);
    //        var files = fileUpload.files;
    //        //var Propertyid = fileUpload.attributes[3].nodeValue
    //        // Create FormData object
    //        var fileData = new FormData();

    //        // Looping over all files and add it to FormData object
    //        if (files.length > 0) {
    //            for (var i = 0; i < files.length; i++) {
    //                fileData.append(files[i].name, files[i]);
                    
    //                    $.ajax({
    //                        url: "/workplace/UpdateProfileImage?ContactID=" + applicant_id + "&DateOfBirth=" + $("#DateofBirth").val() + "&type=0",
    //                        type: "POST",
    //                        contentType: false, // Not to set any content header
    //                        processData: false, // Not to process data
    //                        data: fileData,

    //                        success: function (response) {
    //                            FeedID = response.FeedID;
    //                            ObjectId = response.ObjectId;
    //                            FullPath = response.FullPath;
    //                            $.ajax({
    //                                url: "/workplace/UpdateProfileImage?ContactID=" + applicant_id + "&DateOfBirth=" + $("#DateofBirth").val() + "&type=1",
    //                                type: "POST",
    //                                contentType: false, // Not to set any content header
    //                                processData: false, // Not to process data
    //                                data: fileData,

    //                                success: function (response1) {
    //                                    //var ContactID = GetParameterValues("ContactID");
    //                                    var feedobjectfilepathfull = $(this).attr("feedobjectfilepathfull");
    //                                    //var objectid = $(this).attr("objectid");
    //                                    $.ajax({
    //                                        type: "GET",
    //                                        url: "/workplace/AddFeaturedImages",
    //                                        data: { ImageNo: 1, ObjectID: ObjectId },
    //                                        async: false,
    //                                        success: function (response2) {
    //                                            //alert("Featured Image Add SuccessFully");
    //                                            //GetAllFeatureIme();
    //                                        }
    //                                    })
    //                                    //window.location.href = "/workplace/Index?ContactID=" + applicant_id;
    //                                }
    //                            })
    //                        }
    //                    })
                    
    //                if (i >= 1) {

    //                    $.ajax({
    //                        cache: false,
    //                        type: "POST",
    //                        //url: '/workplace/SendFileToPost?FeedChannelID='+$("#user_FeedChannelID").val(),
    //                        url: '/workplace/SendFileToFTP?FolderPath=' + FullPath,
    //                        data: fileData,
    //                        processData: false,
    //                        contentType: false,
    //                        complete: function (response) {
    //                            response = JSON.parse(response.responseText);
    //                            $.each(response, function (i) {
    //                                var url = response[i].FileUrl;
    //                                var ImageFileLength = response[i].ImageFileLength;
    //                                var FeedObjectTypeID = response[i].FeedObjectTypeID;
    //                                image(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), ImageFileLength, FeedObjectTypeID, i+2);
    //                            })
                                
    //                        }
    //                    });
                        
                        
    //                }
    //            }
    //        }
    //        else {

    //            $.ajax({
    //                url: "/workplace/UpdateProfileImage?ContactID=" + applicant_id + "&DateOfBirth=" + $("#DateofBirth").val() + "&type=",
    //                type: "POST",
    //                contentType: false, // Not to set any content header
    //                processData: false, // Not to process data
    //                data: fileData,

    //                success: function (response) {

    //                }
    //            })

    //            if ($(".useruploadpic").attr("src") != "https://www.hapai.co.nz/sites/default/files/user-img_1.jpg" && $(".useruploadpic").attr("src") != "") {
    //                window.location.href = "/workplace/Index?ContactID=" + applicant_id;
    //            }
    //            else {
    //                $(".oxyloader").hide();
    //                $(".loginform").show();
    //                M.toast({ html: "Please upload an image" }, 1000);
    //            }

    //        }

    //    }
    //});
    function uploadProfileOtherImages(FeedID,ImageNo) {
        applicant_id = GetGetCustomerAppID();
        var FolderPath = "FeatureImages" + "/" + applicant_id;
        var fileUpload = $("#Userprofilepic").get(0);
        var files = fileUpload.files;
        //var Propertyid = fileUpload.attributes[3].nodeValue
        // Create FormData object
        var fileData = new FormData();
        if (files.length > 0) {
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
                        //alert("Featured Image Add SuccessFully");
                        //GetAllFeatureIme();
                    }
                })
            }
        })
    }
});









$(document).ready(function () {

    $("#OtherEmail").click(function () {
        var username = $("#username").val();
        if (username == "") {
            alert('Please enter user name.');
        }
        else {
            $(".mailaccounts").hide();
            $(".manualinput").show();
            //$(".eyeforpass>a>i:first-child").css({ "display": "none" });
            count = 1;
        }

    });
    $("#ResetPassword").click(function () {
        var userOTP = $("#ConfirmPassword").val();
        $.ajax({
            type: "GET",
            url: "/RentalApp/Property/ChangePassword",
            data: { userid: sessionStorage.getItem("userid"), newpassword: userOTP },
            async: false,
            success: function (response) {
                if (response == "0") {
                    window.location.href = '/rentalapp/Property/Userlogin';
                }
                else {
                    alert("Login detail did not find");
                }
            }
        })
    })
})

function VerifyOTP() {
    var userOTP = $("#userOTP").val();
    $.ajax({
        tyep: "GET",
        url: "/RentalApp/Property/VerifyOTP",
        data: { userOTP: userOTP },
        async: false,
        success: function (response) {
            if (response == "Verified") {
                window.location.href = '/rentalapp/Property/UserChangePassword';
            }
            else {
                if (confirm("OTP does not match.Resend OTP?")) {
                    $.ajax({
                        type: "GET",
                        url: "/RentalApp/Property/ForgetPassword",
                        data: { userstring: sessionStorage.getItem("userid") },
                        async: false,
                        success: function (response) {
                            if (response == "successful") {
                                alert('OTP has been resent to your registered mobile no.');
                                window.location.href = '/rentalapp/Property/UserForgotPassword';
                            }
                        }
                    })
                }
            }
        }
    })

}
function CheckPassword() {
    var NewPassword = $("#NewPassword").val();
    var ConfirmPassword = $("#ConfirmPassword").val();
    if (ConfirmPassword != NewPassword) {
        $("#alertpassword").show();
        $("#ResetPassword").attr("disabled", "disabled");
    }
    else {
        $("#alertpassword").hide();
        $("#ResetPassword").removeAttr("disabled");
    }
}




function ForgetPassword() {
    userid = $("#userid").val();
    if (userid != "") {
        sessionStorage.setItem("userid", userid);
        $.ajax({
            type: "GET",
            url: "/Property/ForgetPassword",
            data: { userstring: userid },
            success: function (response) {
                if (response == "successful") {

                    alert('OTP has been sent to your registered mobile no.');
                    window.location.href = '/rentalapp/Property/UserForgotPassword';
                }
                else {
                    alert(response.data);
                }
            }
        })
        //$http.get('/Property/ForgetPassword?userstring=' + userid).then(function mySuccess(response) {

        //});
    }
    else {
        alert('Please Enter User Id');
    }

}


function SendOTPPassword(SessionCount) {
    var userid = urlParam("email_id");
    if (userid == "null" || userid == null) {
        userid = $("#userid").val();
    }
    //userid = $("#userid").val();
    if (userid != "") {
        sessionStorage.setItem("userid", userid);

        $.ajax({
            type: "GET",
            url: "/Property/ForgetPassword",
            data: { userstring: userid },
            async: false,
            success: function (response) {
                if (response == "successful") {
                    $("#lblSendOTP").show();
                    $("#lblSendOTP").text("OTP has been sent to your mobile no. :- " + userid);
                    //alert('OTP has been sent to your registered mobile no.');
                    $("#password").show();
                    $("#password").removeAttr("disabled");
                    $("#SendOTP").text('Resend OTP');
                }
                else {
                    $("#lblSendOTP").show();
                    $("#lblSendOTP").text("Your mobile no. :- " + userid + " doesn't exists");
                }
            }
        });



    }
    else {
        alert('Please Enter User Id');
    }

}

function CheckEmail() {
    var email = $("#useremail").val();
    var MessageType = "Email Verification";
    //var viewstatus = $("#emailotpdiv").attr("view");
    var EmailOTP = $("#emailotp").val();
    if (signupcount == 2) {

        //$("#lblemailIncorrectOTP").text("Invalid OTP, Please check your email or send OTP again");
        //window.location.href = "/RentalApp/Property/UserNotification";
        $.ajax({
            type: "GET",
            url: "/workplace/CheckEmailOTP",
            data: { EmailOTP: "" },
            async: false,
            success: function (response) {
                usersignin1();
                //                if (response == "OTP Verified")
                //                {
                //                    usersignin1();
                //                    //$("#emailotpdiv").hide();
                //                    //$("#emailotpdiv").attr("view", "no");
                //                    //$("#passworddiv").show();
                //                    //$("#otpbtn").hide();
                //                    //$("#signupbutton").show();
                //                    //$("#lblmsg").hide();
                //                    //$("#emailiddiv").hide();
                //                    //window.location.href = "/RentalApp/Property/UserMobile";
                //                   // window.location.href = "/RentalApp/Property/UserNotification";
                //                }
                //                else {
                //                    if (email.trim() != "") {
                //                        $("#usernamediv").hide();
                //                        $("#useremaildiv").show();
                //                        $("#changeemaildiv").hide();
                //                        $("#emailotpdiv").hide();
                //                        $("#verifyemailbtn").text("Verify Email");

                //                        signupcount = 1;
                //                        $("#IncorrectOTPdiv").show();
                //                    }
                //                    else
                //                    {
                //                        alert("Please enter email");
                //                    }
                //                    //$("#otpbtn").show();
                //                    //$("#signupbutton").hide();

                //}

            }
        });

    }
    else {
        if (email.trim() != "") {
            // $("#lblemailSendOTP").text("OTP has been sent to your email id " + email);
            $.ajax({
                type: "GET",
                url: "/workplace/SendEmailOTP",
                data: { Email: email },
                async: false,
                success: function (response) {
                    //$("#emailotpdiv").show();
                    //$("#emailotpdiv").attr("view", "yes");
                    //$("#passworddiv").hide();
                    //$("#lblemailSendOTP").show();
                    //$("#lblemailSendOTP").text("OTP has been sent to your email id " + email);

                    usersignin1();
                }
            });
        }
        else {
            alert("Please enter email");
        }


    }

}

var signupcount = 0;

function ResendEmailOTP() {
    var email = $("#useremail").val();
    var MessageType = "Email Verification";
    //var viewstatus = $("#emailotpdiv").attr("view");
    var EmailOTP = $("#emailotp").val();
    $.ajax({
        type: "GET",
        url: "/Property/SendAlertsToAllChannels",
        data: { WebsiteID: 9, ContactID: email, Message: '', MessageType: MessageType, ALertMessageTemplates: null },
        async: false,
        success: function (response) {
            //$("#emailotpdiv").show();
            //$("#emailotpdiv").attr("view", "yes");
            //$("#passworddiv").hide();
            $("#lblemailSendOTP").show();
            $("#lblemailSendOTP").text("OTP has been re-sent to your email id " + email);
        }
    });
}
function ChangeEmail() {
    $("#usernamediv").hide();
    $("#useremaildiv").show();
    $("#changeemaildiv").hide();
    $("#emailotpdiv").hide();
    $("#IncorrectOTPdiv").hide();
    $("#verifyemailbtn").text("Verify Email");
    signupcount = 1;
}

function usersignin() {
    let usermobile = searchParams.get('email_id');
    //var username = $("#userid").val();
    //var username = $("#username").val();
    var username = $("#username").val();
    var useremail = $("#useremail").val();
    var emailotp = $("#emailotp").val();
    var isVerified = $("#useremail").attr("isVerified");
    if (isVerified == "1") {

        usersignin1();
    }
    else {
        if (username.trim() != "") {
            if (signupcount == 0) {
                $("#usernamediv").hide();
                $("#useremaildiv").show();
                $("#changeemaildiv").hide();
                $("#emailotpdiv").hide();
                $("#IncorrectOTPdiv").hide();
                $("#verifyemailbtn").text("Continue");
                signupcount = 1;
                //signupcount = 2;
                //CheckEmail();

            }
            else if (signupcount == 1) {
                if (useremail.trim() != "" && useremail.indexOf("@") != -1) {
                    //$("#usernamediv").hide();
                    //$("#useremaildiv").hide();
                    //$("#emailotpdiv").show();
                    //$("#changeemaildiv").show();
                    //$("#IncorrectOTPdiv").hide();
                    //$("#verifyemailbtn").text("Verify OTP");
                    CheckEmail();
                    signupcount = 2;
                }
                else {
                    alert("Please enter a valid email");
                }

            }
            else {
                CheckEmail();
            }
        }
        else {
            alert("Please enter your name");
        }
    }




}
function usersignin1() {
    //var userid = $("#username").val();
    var userid = searchParams.get('email_id');
    var username = $("#username").val();
    var useremail = $("#useremail").val();
    var Gender = $(".gender:checked").val();
    var Salutation = "";
    if (Gender == "Male") {
        Salutation = "Mr";
    }
    else if (Gender == "Female") {
        Salutation = "Mrs";
    }
    else {
        Salutation = "Others";
    }
    if (username.trim() != "" && useremail.trim() != "") {
        $.ajax({
            type: "GET",
            url: "/workplace/CheckSignin",
            data: { name: username, password: "", email: useremail, mobile: userid, gender: Gender, salutation: Salutation },
            success: function (response) {
                if (response.msg == 'Email Id already exists') {
                    alert(response.msg);
                    //M.toast({ html: response.msg });
                }
                else if (response.islogin == false) {
                    if (response.msg == "No Pic or Email") {
                        applicant_id = GetGetCustomerAppID();
                        window.location.href = "/workplace/UserProfilePic?ContactID=" + applicant_id;
                    }
                    //alert(response.msg);
                    //M.toast({ html: response.msg });
                }
                else {
                    //$window.location.href = '/rentalapp/property/UserEmail';
                    applicant_id = GetGetCustomerAppID();
                    window.location.href = "/workplace/UserProfilePic?ContactID=" + applicant_id;
                    //window.location.href = "/workplace/Index?ContactID=" + applicant_id;
                }
            }
        });
    }
    else {
        alert("Please fill all the field");
    }




};


document.onreadystatechange = function () {
    var state = document.readyState
    if (state == 'interactive') {
        //$(".loginform").hide();
        //$(".oxyloader").show();

    } else if (state == 'complete') {
        setTimeout(function () {

            //$(".oxyloader").hide();
            //$(".loginform").show();
            if (type == "Facebook") {

                LoginWithFb();
            }
            else if (type == "Google") {
                LoginWithGoogle();
            }
            else if (type == "signinbtn") {
                userlogin1();
            }
            else if (type == "signupbtn") {

                usersignin();
            }
            else if (type == "skipbtn") {
                applicant_id = GetGetCustomerAppID();

                window.location.href = "/workplace/Index?ContactID=" + applicant_id + "&Latitude=" + Latitude + "&Longitude=" + Longitude + "&WebsiteID=5";
            }

        }, 1000);
    }
}

function LoginWithFb() {
    var i = 0;
    var applicant_id = "";
    var email = searchParams.get('email_id');

    var name = searchParams.get('UserName');
    var user = name.split(" ");
    var lname = "";
    var fname = "";
    var length = "";
    if (user.length > 0) {
        fname = user[0];
        length = user.length;
        length = length - 1;
        lname = user[length];
    }

    var id = searchParams.get('ChannelId');
    $.ajax({
        type: "GET",
        url: "/RentalApp/Property/CheckUserLoginBySocialMedia",
        data: { Email: email },
        async: false,
        success: function (response) {
            if (response == "New User") {
                $.ajax({
                    type: "POST",
                    url: "/RentalApp/Property/checkfbid",
                    data: "{}",
                    contentType: "application/json; charset=utf-8",
                    dataType: "json",
                    data: "{'fbid':'" + id + "','loantypeid':'', 'currassetstatus':'', 'appl_loc':'', 'asset_loc':'', 'loanamount':'0','bankid':'','email':'" + email + "','statusq':'','incmtypeid':'','citgntypeid':'',Website_ID:5}",
                    success: function (data) {

                        if (data == "1") {
                            //  alert("Fbid Already Exists.");
                            //$.jStorage.set("age", age);
                            //$.jStorage.set("gender", gender);
                            //$.jStorage.set("dob", dob);
                            //   saveasset(iasset, iiasset, iiiasset, ivasset, vasset, loanmethod);
                            picsave();
                            location.reload();
                            //window.location.href = "http://easyloandeals.com/search.html";
                        } else if (data == "55") {
                            picsave();
                            location.reload();
                            // window.location.href = "http://easyloandeals.com/index.html";
                        } else {
                            idinsrt();
                            //picsave();
                        }
                    },
                    failure: function (response) {
                    },
                    error: function (response) {
                    }
                });
            }
            else if (response == "Mobile number is not available") {
                window.location.href = '/RentalApp/Property/UserMobile';
            }
            else if (response == "Login Successfull") {
                applicant_id = GetGetCustomerAppID();
                window.location.href = '/RentalApp/Property/Index?applicant_id=' + applicant_id + '&Latitude=' + Latitude + '&Longitude=' + Longitude + '&WebsiteID=5';
            }
        }
    })

    //function picsave() {
    //    $.ajax({
    //        type: "POST",
    //        url: "/RentalApp/Property/fbprofilepic",
    //        contentType: "application/json; charset=utf-8",
    //        dataType: "json",
    //        async: "",
    //        data: "{'fbid':'" + response.id + "','pic':'" + pic + "'}",
    //        success: function (data) {
    //            //   alert(data);

    //        },
    //        failure: function (response) {
    //        },
    //        error: function (response) {
    //        }
    //    });
    //}


    function idinsrt() {
        // alert(i);

        if (email == "" || email == undefined || email == "undefined") {
            i = 1;
            //     alert("No Email");
        }

        var emailcheck = "";

        if (i == 0) {
            $.ajax({
                type: "POST",
                url: "/RentalApp/Property/applicanthomeloan",
                data: "{}",
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                async: "",
                data: "{'loantypeid':'', 'currassetstatus':'', 'appl_loc':'', 'asset_loc':'', 'loanamount':'0', 'years':'', 'gender':'', 'name':'" + name + "', 'mobno':'','email':'" + email + "', 'dob':'','bankid':'','country_code':'','medium':'fb','pswrd':'','fbid':'" + id + "','fname':'" + fname + "','lname':'" + lname + "','statusq':'','incmtypeid':'','citgntypeid':'','emailcheck':'',Website_ID:5}",
                success: function (data) {
                    if (data == "3" || data == "4" || data == "1") {
                        //   alert("Email Already Exists.");
                        $(".btnsigninsh").click();
                        $(".txtemaillogin").val(email);
                        errorsignup("That email address is already in use. Please log in.");
                    } else if (data == "55") {
                        //location.reload();
                        window.location.href = "/RentalApp/Property/UserMobile";
                        //window.location.href = "http://easyloandeals.com/index.html";
                    } else {
                        // alert("Email Not Exists.");
                        //$.jStorage.set("gender", gender);
                        //$.jStorage.set("dob", dob);
                        //$.jStorage.set("age", age);
                        //saveasset(iasset, iiasset, iiiasset, ivasset, vasset, loanmethod);
                        location.reload();
                        //window.location.href = "http://easyloandeals.com/search.html";
                    }
                },
                failure: function (response) {
                },
                error: function (response) {
                }
            });
        } else {
            //valdata(email, fname, lname, dob, gender, idf, name);
        }
    }
}



function LoginWithGoogle() {
    var i = 0;
    var email = searchParams.get('email_id');

    var name = searchParams.get('UserName');
    var user = name.split(" ");
    var lname = "";
    var fname = "";
    var length = "";
    if (user.length > 0) {
        fname = user[0];
        length = user.length;
        length = length - 1;
        lname = user[length];
    }

    var id = searchParams.get('ChannelId');
    $.ajax({
        type: "GET",
        url: "/RentalApp/Property/CheckUserLoginBySocialMedia",
        data: { Email: email },
        async: false,
        success: function (response) {
            if (response == "New User") {
                $.ajax({
                    type: "POST",
                    url: "/Web/checkgmailid",
                    data: "{}",
                    contentType: "application/json; charset=utf-8",
                    dataType: "json",

                    data: "{'email':'" + email + "','loantypeid':'', 'currassetstatus':'', 'appl_loc':'', 'asset_loc':'', 'loanamount':'0','bankid':'','statusq':'','incmtypeid':'','citgntypeid':''}",
                    success: function (data) {
                        if (data == "1") {
                            //  alert("Fbid Already Exists.");
                            //     $.jStorage.set("age", age);
                            //     $.jStorage.set("gender", gender);
                            //      $.jStorage.set("dob", dob);

                            //window.location.href = "http://easyloandeals.com/search.html";
                            location.reload();
                        } else if (data == "55") {
                            //window.location.href = "http://easyloandeals.com/index.html";

                            location.reload();
                        } else {

                            idinsrt1();
                        }
                    },
                    failure: function (response) {
                    },
                    error: function (response) {
                    }
                });
            }
            else if (response == "Mobile number is not available") {
                window.location.href = '/RentalApp/Property/UserMobile';
            }
            else if (response == "Login Successfull") {
                applicant_id = GetGetCustomerAppID();
                window.location.href = '/RentalApp/Property/Index?applicant_id=' + applicant_id + '&Latitude=' + Latitude + '&Longitude=' + Longitude + '&WebsiteID=5';
            }
        }
    })

    // idinsrt();
    function idinsrt1() {

        if (email == "" || email == undefined || email == "undefined") {
            i = 1;
            //     alert("No Email");
        }


        if (i == 0) {
            var emailcheck = "";
            //   $.jStorage.get("emailcheck");
            $.ajax({
                type: "POST",
                url: "/RentalApp/Property/applicanthomeloan",
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                //data: "{'loantypeid':'', 'currassetstatus':'', 'appl_loc':'', 'asset_loc':'', 'loanamount':'0', 'years':'', 'gender':'', 'name':'" + name + "', 'mobno':'','email':'" + email + "', 'dob':'','bankid':'','country_code':'','medium':'fb','pswrd':'','fbid':'" + response.id + "','fname':'" + fname + "','lname':'" + lname + "','statusq':'','incmtypeid':'','citgntypeid':'','emailcheck':'',Website_ID:5}",
                data: "{'loantypeid':'', 'currassetstatus':'', 'appl_loc':'', 'asset_loc':'', 'loanamount':'0', 'years':'', 'gender':'', 'name':'" + name + "', 'mobno':'','email':'" + email + "', 'dob':'','bankid':'','country_code':'','medium':'gmail','pswrd':'','fbid':'" + id + "','fname':'" + fname + "','lname':'" + lname + "','statusq':'','incmtypeid':'','citgntypeid':'','emailcheck':'',Website_ID:5}",
                success: function (data) {
                    if (data == "3" || data == "4" || data == "1") {
                        //  alert("Email Already Exists.");
                        errorsignup("UserId Already Exists,Try login using from facebook.");
                    } else if (data == "55") {
                        window.location.href = "/RentalApp/Property/UserMobile";
                        //location.reload();
                        // window.location.href = "http://easyloandeals.com/index.html";
                    } else {
                        //  alert("Email Not Exists.");
                        location.reload();
                        //window.location.href = "http://easyloandeals.com/search.html";
                    }
                },
                failure: function (response) {
                },
                error: function (response) {
                }
            });
        } else {
            //valdata1(email, fname, lname, dob, gender, idf);
        }
    }
}


//-----------fb login-----------///

//-----------fb login-----------///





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
        applicant_id = GetGetCustomerAppID();
        //window.location.href = '/rentalapp/property/UserNotification?applicant_id=' + applicant_id + '&Latitude=' + Latitude + '&Longitude=' + Longitude + '&WebsiteID=5';
        window.location.href = '/RentalApp/Property/UserLoginType?applicant_id=' + applicant_id + '&Latitude=' + Latitude + '&Longitude=' + Longitude + '&WebsiteID=5';
    }

}



function GetGetCustomerAppID() {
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
    applicant_id = GetGetCustomerAppID();
    window.location.href = '/rentalapp/property/UserNotification?applicant_id=' + applicant_id + '&Latitude=' + Latitude + '&Longitude=' + Longitude + '&WebsiteID=5';
}
function Skip() {
    window.location.href = "/workplace/Index";
    //var pagename = urlParam("pagename");
    //var type=urlParam("type");

    //if (pagename == null) {
    //    applicant_id = GetGetCustomerAppID();
    //    window.location.href = '/RentalApp/Property/Index?applicant_id=' + applicant_id + '&Latitude=' + Latitude + '&Longitude=' + Longitude + '&WebsiteID=5';
    //}
    //else {
    //    window.location.href = '/rentalapp' + pagename.replace(/!/g, "&");
    //}
    //if (type == "signupbtn") {
    //    window.location.href = "/RentalApp/Property/UserMobile";
    //}
}

