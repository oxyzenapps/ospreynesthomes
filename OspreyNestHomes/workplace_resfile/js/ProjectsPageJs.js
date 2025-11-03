
var Is_pageLoaded = false;
var chatMessageChannel = "";
var LocationSearch;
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
var Min_Price = "";
var Max_Price = "";
var app = angular.module("Projects", ['angular.filter']).config([
    '$compileProvider',
    function ($compileProvider) {
        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent|tel):/);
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
app.controller("ProjectsPage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    var customer_applicant = $("#customer_applicant").val();
    var IsBrowser = false;
    var LoggedIn = 0;
    var SecondPartCount = 0;
    $scope.ProjVediosIndex = 0;
    $scope.main_model = {};
    var NewFrom = "";
    var filterparameter = [];
    var parameter1 = [];
    var parameter2 = [];
    var Latitude = "";
    var Longitude = "";
    var full_Address = "";
    var user_address = "";
    var user_name = "";
    $scope.T_Pic = "/workplace_resfile/images/transparent_img.png";
    $scope.P_Pic = "../workplace_resfile/images/icons/picture.png";
    $(".OfferShowHide").addClass("hide");
    getMobileOperatingSystem();
    loadGoogleChartsAPI();
    
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    function getMobileOperatingSystem() {
        var userAgent = navigator.userAgent || navigator.vendor || window.opera;
        if (/windows/i.test(userAgent)) {
            IsBrowser = true;
            $("#AndroidAppLink").parent().removeClass("hide");
        }
        if (/linux/i.test(userAgent)) {
            IsBrowser = true;
            $("#AndroidAppLink").parent().removeClass("hide");
        }
        if (/android webview/i.test(agent)) {
            IsBrowser = false;
            $("#AndroidAppLink").parent().addClass("hide");
        }
        if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
            IsBrowser = true;
            $("#AndroidAppLink").parent().removeClass("hide");
        }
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
    //LoginSection
    $(document).on("click", ".SendOtp", function () {
        if (urlParam("NoOTP") == "1") {
            userlogin1();
        }
        else {
            userlogin();
        }
    });
    function userlogin() {
        var idd_prefix = "+91";
        var UserLoginNumber = $("#UserLoginNumber").val();
        if (UserLoginNumber != "") {
            if ($.isNumeric(UserLoginNumber)) {
                if (UserLoginNumber.length == 10) {
                    UserLoginNumber = idd_prefix + UserLoginNumber;
                    $(".LoginShowHide").addClass("hide");
                    $(".OTPShowHide").removeClass("hide");
                    SendgrapevineOTP(UserLoginNumber);
                }
                else {
                    alert('Please enter valid mobile no.');
                }
            }
            else {
                alert('Please enter valid user mobile.');
            }
        }
    }
    function SendgrapevineOTP(username) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendOTP",
            data: { MobileNo: username },
            async: false,
            success: function (response) {
                $("#VerifyGrapeVineOTP").addClass("disabled");
                sessionStorage.setItem("OTP", response);
            }
        })
    }
    $(document).on("keyup", "#LoginOTP", function () {
        if ($(this).val().length == 6) {
            $("#VerifyGrapeVineOTP").removeClass("disabled");
        }
        else {
            $("#VerifyGrapeVineOTP").addClass("disabled");
        }
    });
    $(document).on("click", "#VerifyGrapeVineOTP", function () {
        var GrapevineOTP = $("#LoginOTP").val();
        var SentOTP = sessionStorage.getItem("OTP");
        if (GrapevineOTP == SentOTP) {
            userlogin1();
        }
        else {
            M.toast({ html: "Invalid Otp." }, 1000);
        }
    });
    function userlogin1() {
        var GrapevineOTP = $("#LoginOTP").val();
        var userid = $("#UserLoginNumber").val();
        var NoOtp = urlParam("NoOTP");
        if (NoOtp == undefined) {
            NoOtp = "";
        }
        if (userid.trim() != "") {

            $.ajax({
                type: "GET",
                url: "/workplace/LoginWithMobile",
                data: { usermobile: userid, OTP: GrapevineOTP },
                success: function (response) {
                    var msg = response.msg;
                    M.toast({ html: "Verification successful." }, 1000);
                    $("#UserLoginPopup").modal("close");
                    if (msg == "No Name") {
                        Saveusersignin();
                    }
                    else {
                        if (NewFrom == "") {
                            window.location.reload();
                        }
                        else {
                            var Url = window.location.href;
                            Url = Url + "&NewFrom=" + NewFrom;
                            window.location.href = Url;
                            window.location.reload();
                        }
                    }
                }
            })
        }
        else {
            alert("Please enter a valid mobile no");
        }

    };
    function Saveusersignin() {

        var mobile = $("#UserLoginNumber").val();
        var username = $("#LoginUserName").val();
        var useremail = "";
        var Gender = "";
        var Salutation = "";
        $.ajax({
            type: "GET",
            url: "/workplace/CheckSignin",
            data: { name: username, password: "", email: useremail, mobile: mobile, gender: Gender, salutation: Salutation },
            success: function (response) {
                if (response.msg == 'Email Already Exists' || response.msg == "Email already exists with other account." || response.msg == "Mobile already exists with other account.") {
                    M.toast({ html: response.msg });
                }
                else {
                    window.location.reload();
                }

            }
        });
    };

    //End LoginSection
    $(document).on("click", ".ContinueByTrueCaller", function () {
        var val = TrueCallerCheck();
    })
    $scope.SingleProjectPage = function (ProjectID) {
        $http.get("/workplace/SingleProjectPage?Project_id=" + ProjectID).then(function mySuccess(response) {
            $scope.Proj = response.data;
            if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
                if (urlParam("NoOTP") != "1") {
                    setTimeout(function () {
                        $("#Model_Welcome").modal("open");
                    }, 100);
                }
                else {
                    setTimeout(function () {
                        $("#Model_Welcome").modal("open");
                    }, 20000);
                }
            }
            if ($scope.Proj._PropertyDetail1[0].Project_id == 0) {
                //$("#SingleProjectPage").modal("close");
                return false;
            }
            var obj = $scope.Proj._ProjectImg.filter(x => x.KnowledgeBaseArticleClassID == "17");
            if (obj.length > 0) {
                $scope.ProjBannerImage = obj[0].Full_File_Path;
            }
            $scope.ProjectName = $scope.Proj._PropertyDetail1[0].Name;
            ProjectPagePhotos($scope.Proj._PropertyDetail1[0].Project_id);
            ProjectPageVedios($scope.Proj._PropertyDetail1[0].Project_id);
            OH_get_Buildings_Details($scope.Proj._PropertyDetail1[0].Project_id, "");
            $scope.ConfigFilter = "";
            OH_get_project_configuration($scope.Proj._PropertyDetail1[0].Project_id, $scope.Proj._PropertyDetail1[0].ReraID, "0");
            crm_feed_Get_FeedChannel_Details($scope.Proj._PropertyDetail1[0].FeedChannelID);
            Name = $scope.Proj._PropertyDetail1[0].Name;
            var Lattitude = $scope.Proj._PropertyDetail1[0].Lattitude;
            var Longitude = $scope.Proj._PropertyDetail1[0].Longitude;
            if (Lattitude != "" && Lattitude != null) {
                setTimeout(function () {
                    initializeMap(Lattitude, Longitude);
                    matcarousel($("#SiteLayout2DPhotoslide"));

                }, 1000);
            }
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
            if (urlParam("NewFrom") == "Like") {
                var FeedID = $scope.Proj._PropertyDetail1[0].FeedID;
                crm_Insert_Feed_Likes(FeedID);
                $(".listLikeinteraction").find(".reactioninput").prop("checked", true).attr("checked", "checked");
            }
            $("#SingleProjectPage").scrollTop(0);
            PageScrollFeed = 0;
            OnLoadProjStories($scope.Proj._PropertyDetail1[0].FeedChannelID);
            $scope.GetProjectOffers($scope.Proj._PropertyDetail1[0].Project_id, "2", "1");
            $scope.OH_Insert_Projects_QuesAns("Get", $scope.Proj._PropertyDetail1[0].Project_id, "0", "", "", "0");
            $scope.OH_Insert_Bank_Approvals("Get", $scope.Proj._PropertyDetail1[0].Project_id, "", "", "", "", "", "");
            GetPieChartData($scope.Proj._PropertyDetail1[0].Project_id);
            if (SecondPartCount == 0) {
                LoadSecondPartial();
                SecondPartCount = 1;
            }
        });
    }
    if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
        if (urlParam("NoOTP") == "1") {
            var ProjectID = urlParam("ProjectID");
            $scope.SingleProjectPage(ProjectID);
            $(".LoginClose").removeClass("hide");
        }
        else {
            var ProjectID = urlParam("ProjectID");
            $scope.SingleProjectPage(ProjectID);
        }
    }
    else {
        var ProjectID = urlParam("ProjectID");
        $scope.SingleProjectPage(ProjectID);
        $(".LoginClose").removeClass("hide");
    }
    function LoadSecondPartial() {
        GetProjectSub_typeOverHometab("2");
        GetListing_user_preferences();
        ProfileCompanyAdd();
        FeedPopUps();
        //SavedItems();
        ReturnPartial("_Review");
        ReturnPartial("_AddressPage");
        ReturnPartial("_Collection");
    }
    function ReturnPartial(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                basicModal($(".AppendPartial[PageName='" + PageName + "']").find(".modal"));
                if (PageName == "_RealStatePopups") {
                    setTimeout(function () {
                        ScrollLoaded();
                        $(".tabs").tabs();
                    }, 1000);
                }
            }
        });
    }
    function FeedPopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/FeedPopUps",
            data: {},
            async: true,
            success: function (response) {
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);

                ReturnPartial("_WatchVideos");
                basicModal($("#feedrefresh").find(".modal"));
            }
        });
    }
    function ProfileCompanyAdd(CompanyID) {
        $.ajax({
            type: "GET",
            url: "/web/ProfileCompanyAdd",
            data: {
                CompanyID: CompanyID,

            },
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#ProfileCompany").html(result);
                setTimeout(function () {
                    $("#ExecutiveCompanyAddressID").formSelect();
                    basicModal($("#ProfileCompany").find(".modal"));
                }, 1000);
            }
        })
    }
    function GetProjectSub_typeOverHometab(Project_Typeid) {
        if (Project_Typeid == 0 && $scope.AllProjectSub_type && $scope.AllProjectSub_type.length > 0) {
            return false;
        }
        $http.get("/workplace/GetProjectSub_typeOverHometab?Project_Typeid=" + Project_Typeid).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result);
            if (Project_Typeid == 0) {
                $scope.AllProjectSub_type = obj.table1
            }
            else {
                $scope.ProjectSub_type = obj.table;
            }
            $(".FirstLoadShowHide").removeClass("hide");
        });
    }
    function GetListing_user_preferences() {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/GetListing_user_preferences",
            data: { ActionType: "get", FeedChannelID: FeedChannelID, ListingCategoryID: "7", ManageFeedChannelID: "0", ListingID: "0" },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    $scope.UserPref = response;
                    var Data = $scope.UserPref;
                    $(".OpenProfile").attr("FeedChannelID", Data[0].ManageFeedChannelID);
                    if (FeedChannelID == Data[0].ManageFeedChannelID) {
                        $(".OpenProfile").attr("PageCategory", "0");
                    }
                    else {
                        $(".loginUserImage").attr("src", Data[0].Logo);
                        crm_feed_get_page_type_category(Data[0].ManageFeedChannelID);
                    }
                }
            }
        });

    }
    function crm_feed_get_page_type_category(FeedChannelID) {
        var PageCategory = "0";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_get_page_type_category",
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                if (response != null && response != undefined) {
                    PageCategory = response.FeedChannelPageCategoryID;
                }
                else {
                    PageCategory = "0";
                }
                $(".OpenProfile").attr("PageCategory", PageCategory);
            }
        });
    }
    $scope.GetProjectOffers = function (CustomInt3, CustomInt2, PageID) {
        $http.get("/workplace/GetProjectOffers?CustomInt3=" + CustomInt3 + "&CustomInt2=" + CustomInt2 + "&PageID=" + PageID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result).table;
            if (obj.length > 0) {
                $(".OfferShowHide").removeClass("hide");
            }
        });
    }
    $scope.OH_Insert_Projects_QuesAns = function (ActionType, Project_ID, QuestionID, Question, Answer, SortOrder) {
        $http.get("/workplace/OH_Insert_Projects_QuesAns?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&QuestionID=" + QuestionID + "&Question=" + Question +
            "&Answer=" + Answer + "&SortOrder=" + SortOrder).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.QuesAndAnsList = obj;
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.OH_Insert_Projects_QuesAns("Get", Project_ID, "0", "", "", "0");
                }
            });
    }
    $scope.OH_Insert_Bank_Approvals = function (ActionType, Project_ID, Building_ID, FI_FeedChannelID, FI_AddressID, APFNumber, APF_date, APF_Letter_FeedID, Mode) {
        $http.get("/workplace/OH_Insert_Bank_Approvals?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&Building_ID=" + Building_ID + "&FI_FeedChannelID=" + FI_FeedChannelID +
            "&FI_AddressID=" + FI_AddressID + "&APFNumber=" + APFNumber + "&APF_date=" + APF_date + "&APF_Letter_FeedID=" + APF_Letter_FeedID).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.Bank_ApprovalList = obj;
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    if (Mode == "FileUpload") {
                        var fileUpload = $("#APFLetterImage").get(0);
                        var files = fileUpload.files;
                        if (files.length > 0) {
                            var Path = "APFLetter/" + FI_FeedChannelID;

                            UploadWithFeedID(FI_FeedChannelID, "APFLetterImage", Path, Building_ID);

                        }
                    }
                    else {
                        $scope.OH_Insert_Bank_Approvals("Get", Project_ID, "", "", "", "", "", "");
                    }
                }
            });
    }
    function GetPieChartData(project_id) {
        $http.get("/workplace/GetPieChartData?project_id=" + project_id).then(function mySuccess(response) {
            $scope.ProjPriceChart = response.data;
            //StateCityChart($scope.ProjPriceChart);
            var xValues = [];
            var yValues = [];
            $.each($scope.ProjPriceChart, function (i) {
                xValues.push($scope.ProjPriceChart[i].Name);
                yValues.push(parseFloat($scope.ProjPriceChart[i].Value));
            })
            var max_of_array = Math.max.apply(Math, yValues) + 1000;
            //var min_of_array = Math.min.apply(Math, yValues) - 1000;
            var min_of_array = 0;

            //xValues.join(",");
            //yValues.join(",");

            //var xValues = [50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150];
            //var yValues = [7, 8, 8, 9, 9, 9, 10, 11, 14, 14, 15];

            new Chart("chart_div", {
                type: "line",
                data: {
                    labels: xValues,
                    datasets: [{
                        fill: true,
                        lineTension: 0,
                        backgroundColor: "rgba(0,255,10,0.20)",
                        borderColor: "rgba(0,0,255,0.1)",
                        data: yValues
                    }]
                },
                options: {
                    legend: { display: false },
                    scales: {
                        yAxes: [{ ticks: { min: min_of_array, max: max_of_array } }],
                    }
                }
            });
        });
    }
    function ProjectPagePhotos(id) {
        $http.get("/workplace/PopupPartialProjPage?id=" + id).then(function mySuccess(response) {
            $scope.ProjPhotos = response.data;
        });
    }
    function ProjectPageVedios(id) {
        $http.get("/workplace/OH_get_Project_articles?ProjectID=" + id + "&KnowledgeBaseFileTypeGroupID=3").then(function mySuccess(response) {
            $scope.ProjVedios = $.parseJSON(response.data.ActionResult.result);
        });
    }
    function OH_get_Buildings_Details(ProjectID, RERAID) {
        $http.get("/workplace/OH_get_Buildings_Details?ProjectID=" + ProjectID + "&RERAID=" + RERAID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.BuildingList = Data.table;
        });
    }
    function OH_get_project_configuration(project_id, ReraID, Building_ID, From) {
        $http.get("/workplace/OH_get_project_configuration?project_id=" + project_id + "&ReraID=" + ReraID + "&Building_ID=" + Building_ID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ProjPriceConfigList = Data.table1;
            $scope.ProjectConfigList = Data.table;
            $scope.ProjConfigList = Data.table;
            if (From == "BidBuyers") {
                $scope.BidProjData = Data.table2;
                $scope.ConfigList = Data.table;
            }
        });
    }
    function crm_feed_Get_FeedChannel_Details(FeedChannelID) {
        $http.get("/workplace/crm_feed_Get_FeedChannel_Details?EntityFeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.FeedChannel_Details = response.data;
        });
    }
    function crm_Insert_Feed_Likes(FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Insert_Feed_Likes",
            data: { FeedID: FeedID, CommentID: "0", FeedLikeTypeID: "1", ObjectID: "0" },
            async: false,
            success: function (response) {
            }
        });
    }
    function OnLoadProjStories(FeedChannelID) {
        var ListingID = "0";
        GetStories = 1;
        var SelfStories = "0";
        var IgnoreHoursToKeepLive = "1";
        crm_get_Feed_StoriesProj(SelfStories, "1", "0", IgnoreHoursToKeepLive, FeedChannelID, "10", ListingID, "0");
        setTimeout(function run() {
            if (GetStories == 1) {
                setTimeout(run, 1000);
            }
            else {
                if ($scope.User_single_Stories != undefined) {

                    if ($scope.User_single_Stories.length > 0) {
                        basicModal($("#myuploadstoryslider_single"), "open");
                    }
                    else {
                        M.toast({ html: "No story available." }, 1000);
                        setTimeout(function () {
                            $("#toast-container").remove();
                        }, 1000)
                    }
                }
            }
        }, 1000);

    }
    function crm_get_Feed_StoriesProj(SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID) {
        $http.get("/workplace/crm_get_Feed_Stories?SelfStories=" + SelfStories + "&PageNo=" + PageNo + "&SearchID=" + SearchID +
            "&IgnoreHoursToKeepLive=" + IgnoreHoursToKeepLive + "&FeedChannelID=" + FeedChannelID + "&PageSize=" + PageSize +
            "&ListingID=" + ListingID + "&ActivityID=" + ActivityID).then(function mySuccess(response) {
                GetStories = 0;
                $scope.User_single_Stories = $.parseJSON(response.data.ActionResult.result).table1;
                if ($scope.User_single_Stories != undefined) {
                    $scope.Stories_Single_SearchID = $.parseJSON(response.data.ActionResult.result).table2[0].searchid;
                }
                if ($scope.User_single_Stories != undefined) {

                    if ($scope.User_single_Stories.length > 0) {
                        setTimeout(function () {

                            $(".tabs").tabs();
                            dom_pxvalue();
                            screenlavel();
                        }, 700);
                    }
                }

            });
    }
    $scope.ShareUrl = function (Url, title) {
        Url = Url.replace(/&/g, '%');
        var Short_Url = crm_insert_feed_Short_url("Insert", Url, "");
        Url = Short_Url;

        var GrpvShareobj = "";
        GrpvShareobj = { title: title, text: "", url: Url }
        GrpvShare(GrpvShareobj);
    }
    function crm_insert_feed_Short_url(ActionType, Url, CodeUrl) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_Short_url",
            data: { ActionType: ActionType, Url: Url, CodeUrl: CodeUrl },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    $(document).on("click", ".OpenSinglePageUser", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        OpenSinglePageUser(FeedChannelID);
    });
    function OpenSinglePageUser(FeedChannelID) {
        var val = TrueCallerCheck();
        if (val) {
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            $('#gravine_browser').modal("open");
            $("iframe[name=gravine_browser]").attr("src", "/workplace/SinglePageUser?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&UrlType=SinglePageUser&UploadImage=True&backpage=" + window.location.href);
            $("body").css("overflow", "hidden");
            document.getElementById('gravine_browser_iframe').onload = function () {
                $(".pageloader").removeClass("showloader");
                $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
                $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
                $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".gobackPageIframe");

                $(backtohomefromiframe).click(function () {
                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $("#gravine_browser").modal("close");

                    $("iframe[name=gravine_browser]").attr("src", "");
                });
            };
        }

    }
    $(document).on("click", ".ProjectLead", function () {
        var customer_applicant = $("#customer_applicant").val();
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            NewFrom = $(this).attr("NewFrom");
        }
        var val = TrueCallerCheck();
        if (val) {
            var ProjectID = $(this).attr("Project_id");
            var ProjectTypeID = $(this).attr("ProjectTypeID");
            var FeedChannelID = $(this).attr("FeedChannelID");
            var ResponseStatusID = $(this).attr("ResponseStatusID");
            SaveProjectLoginResponse(ProjectID, ProjectTypeID, ResponseStatusID);
            $http.get("/workplace/crm_insert_application_Feed_groups?ProjectID=" + ProjectID).then(function mySuccess(response) {
                var GroupFeedChannelId = response.data;
                InsertInvitations(GroupFeedChannelId);
            });
            InsertInvitations(FeedChannelID);
        }
    });
    function InsertInvitations(FeedChannelID) {
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/InsertInvitations",
            data: { ToApplicantID: '', FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID },
            async: false,
            success: function (response) {
            }
        });
    }
    $scope.Lead_Associate = [];
    $(document).on("click", ".GetAssociate", function (e) {

        var ProjectID = $(this).attr("Project_id");
        var ProjectTypeID = $(this).attr("ProjectTypeID");
        $(".ProjResponseCall").attr("Project_id", ProjectID)
        $(".ProjResponseMessage").attr("Project_id", ProjectID)
        $(".ProjResponseSiteVisit").attr("Project_id", ProjectID)
        $(".ProjAskNowQuestion").attr("Project_id", ProjectID)
        $(".ProjAskNowQuestion").attr("ProjectTypeID", ProjectTypeID)
        var From = $(this).attr("From");
        var HousingUnitConfigID = $(this).attr("HousingUnitConfigID");
        if (HousingUnitConfigID == undefined) {
            HousingUnitConfigID = "";
        }
        $(".ProjResponseCall").attr("HousingUnitConfigID", HousingUnitConfigID);
        var AssociateFeedChannelID = urlParam("AssociateFeedChannelID");
        if (AssociateFeedChannelID && AssociateFeedChannelID!="0") {
            var ob = GetUserName(AssociateFeedChannelID);
            $scope.$apply(function () {
                $scope.Lead_Associate = [{
                    AssociateFeedChannelID: ob.FeedChannelID, AssociateMobile: ob.mobile,
                    AssociateName: ob.full_name, Associate_email: ob.email,
                    Pic: ob.Profile_Pic, ProjectName: $scope.Proj._PropertyDetail1[0].Name,
                }];
            });
        }
        else {
            OH_Get_Next_Lead_Associate(ProjectID, ProjectTypeID, From);
        }
        if (From == "Call") {
            if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
                $("#OpenCallPopupProj").modal("close");
                NewFrom = "Message";
            }
            var val = TrueCallerCheck();
            if (val) {
                $("#OpenCallPopupProj").modal("open");
            }
        }
        else if (From == "Message") {
            if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
                $("#OpenMessagePopupProj").modal("close");
                NewFrom = "Message";
            }
            var val = TrueCallerCheck();
            if (val) {
                $("#OpenMessagePopupProj").modal("open");
            }
        }
        else if (From == "SiteVisit") {
            if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
                $("#ProjResponse").modal("close");
                NewFrom = "SiteVisit";
            }
            var val = TrueCallerCheck();
            if (val) {
                $("#ProjResponse").modal("open");
                $(".CallShowHide").addClass("hide");
                $(".MessageShowHide").addClass("hide");
                $(".SiteVisitShowHide").removeClass("hide");
                $(".QuestionShowHide").addClass("hide");
                $(".ProjResponseHeader").html("Request Site Visit");
            }
            else {
                $("#ProjResponse").modal("close");
            }
        }
        else if (From == "Question") {
            if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
                NewFrom = "Question";
            }
            var val = TrueCallerCheck();
            if (val) {
                $("#ProjResponse").modal("open");
                $(".CallShowHide").addClass("hide");
                $(".MessageShowHide").addClass("hide");
                $(".SiteVisitShowHide").addClass("hide");
                $(".QuestionShowHide").removeClass("hide");
                $(".ProjResponseHeader").html("Ask Question");
            }
            else {
                $("#ProjResponse").modal("close");
            }
        }

    });
    function OH_Get_Next_Lead_Associate(ProjectID, ProjectTypeID, From) {
        $http.get("/workplace/OH_Get_Next_Lead_Associate?ProjectID=" + ProjectID + "&ProjectTypeID=" + ProjectTypeID).then(function mySuccess(response) {
            $scope.Lead_Associate = response.data;
            if (From != "" && From != undefined && From != "Message" && From != "Call") {
                $("#ProjResponse").modal("open");
            }
            if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
                $("#ProjResponse").modal("close");
            }
        });
    }
    $(document).on("click", ".showpropertyimage_silder", function (e) {
        var Project_id = $(this).attr("Project_id")
        showpropertyimage_silder(Project_id, "SingleProperty");
    });
    function showpropertyimage_silder(id, Ptype) {
        $('.listcameraicon').children().css("color", "hotpink");
        if ($scope.ProjPhotos.length > 0) {
            $(".sliderShowHide").addClass("hide");
            $("#ShowPicProj").modal("open");
        }
        else {
            $(".sliderShowHide").removeClass("hide");
        }
        $("#ProjPageImageslider").find(".indicators").each(function () {
            $(this).remove();
        })
        setTimeout(function () {
            matcarousel($("#ProjPageImageslider"));

        })
    }
    $(document).on("click", ".GoToOfferListing", function (e) {

        var val = TrueCallerCheck();
        if (val) {
            var ResponseStatusID = "43";//Checked Offer
            var ProjectID = $(this).attr("Project_id");
            var ResponseFeedChannelID = $("#user_FeedChannelID").val();
            //SaveProjectResponse("0", ProjectID, ResponseFeedChannelID, ResponseStatusID, "", "0", "", "");
            $.ajax({
                url: "/workplace/SaveProjectResponse",
                data: {
                    ResponseID: "0", ProjectID: ProjectID, ResponseFeedChannelID: ResponseFeedChannelID, ResponseStatusID: ResponseStatusID, ResponseText: "",
                    AssociateFeedChannelID: "0", ResponseChannelID: ""
                },
                success: function (Response) {
                }
            });
            $("#gravine_browser").modal("open");
            $(".gravine_browser .load_address").text();
            $("iframe[name=gravine_browser]").attr("src", "/workplace/OffersPage?ProjectID=" + ProjectID + "&From=RealState");
            $("body").css("overflow", "hidden");
            $(".pageloader").removeClass("showloader");
            document.getElementById('gravine_browser_iframe').onload = function () {
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".RealstateIframe");
                $(backtohomefromiframe).click(function () {
                    $("#gravine_browser").modal("close");
                    $("#gravine_browser_iframe").html("");
                    $("body").css("overflow", "scroll");
                    $(".pageloader").removeClass("showloader");
                    $("iframe[name=gravine_browser]").attr("src", "");
                })
            };
        }
    });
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
                    mapPage = new google.maps.Map(document.getElementById('mapPagePartialMap'), {
                        center: { lat: parseFloat(lat), lng: parseFloat(long) },
                        zoom: 13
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
                        if (Longitude != undefined) {
                            $(".RealStateAddress").attr("Latitude", Latitude);
                            $(".RealStateAddress").attr("Longitude", Longitude);
                            DragLocation(Latitude, Longitude);
                        }
                    });
                }
                if (document.getElementById('SingleProjectMap') != null) {
                    var Option = {
                        zoom: 15,
                        center: new google.maps.LatLng(lat, long),
                        mapTypeId: google.maps.MapTypeId.ROADMAP,
                        radius: 1500,
                    };
                    map2 = new google.maps.Map(document.getElementById('SingleProjectMap'),
                        Option);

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
            }, 3000)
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
                var PlaceID = result[0].placeid;
                var Formatted_address = result[0].formatted_address;
                var Placename = result[0].placename;
                var CityID = result[0].cityid;
                var CityName = result[0].cityname;
                var LocalityID = result[0].localityid;
                var LocalityName = result[0].localityname;
                var Pincode = result[0].pincode;
                var CityLocalityName = CityName;
                if (LocalityName != "" && LocalityName != undefined) {
                    CityLocalityName = LocalityName + " , " + CityName;
                }
                $scope.Main_LocalityID = LocalityID;
                $scope.Main_LocalityName = LocalityName;
                $(".RealStateAddress").attr("LocalityID", LocalityID);
                $(".RealStateAddress").attr("CityID", CityID);
                $(".RealStateAddress").attr("CityName", CityName);
                $(".FilterLocationCityID").attr("CityID", CityID);
                $(".FilterLocationCityName").html(CityName);
                $scope.FilterCityID = CityID;
                $(".RealStateAddress").html(Formatted_address);
                $(".City_Locality").html(CityLocalityName);
                $(".HomesCity").html(CityName);
            }
        })
    }
    $(document).on("change", ".FollowMainButton", function (e) {
        var Follow = $(this).attr("Follow");
        var From = $(this).attr("From");
        if (Follow == "1") {
            Follow = "0";
        }
        else {
            Follow = "1";
        }
        if (From == "ProjectPage") {
            if (Follow == "1") {
                $(this).attr("Follow", "1");
                $(".FollowText").html("Unfollow");
            }
            else {
                $(".FollowText").html("Follow");
                $(this).attr("Follow", "0");
            }
        }
        var FeedChannelID = $(this).attr("FeedChannelID");
        Follow_Friend(FeedChannelID, Follow);//All feed js
    });
    $(document).on("click", ".GotoGroupPage", function () {

        var val = TrueCallerCheck();
        if (val) {
            var Project_id = $(this).attr("Project_id");
            crm_insert_application_Feed_groups(Project_id);
        }
    });
    function crm_insert_application_Feed_groups(ProjectID) {
        $http.get("/workplace/crm_insert_application_Feed_groups?ProjectID=" + ProjectID).then(function mySuccess(response) {
            $scope.GroupDetail = response.data;
            var FeedChannelID = $scope.GroupDetail;
            $("#gravine_browser").modal("open");
            $(".gravine_browser .load_address").text();
            $("iframe[name=gravine_browser]").attr("src", "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&ObjectTypeID=0&ParticipantTypeID=7&FeedTypeID=&SinglePage=");
            $("body").css("overflow", "hidden");
            $(".pageloader").removeClass("showloader");
            document.getElementById('gravine_browser_iframe').onload = function () {
                $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");


                $(backtohomefromiframe).click(function () {
                    $("#gravine_browser").modal("close");
                    $("#gravine_browser_iframe").html("");
                    $("body").css("overflow", "scroll");
                    $(".pageloader").removeClass("showloader");
                    $("iframe[name=gravine_browser]").attr("src", "");

                })
            };
        });
    }
    $(document).on('click', '.buildingoverRERA', function () {
        var Project_id = $(this).attr('Project_id');
        var reraid = $(this).attr('reraid');
        $('.buildingoverRERA').removeClass('highlightselected');
        $(this).addClass('highlightselected');
        OH_get_Buildings_Details(Project_id, reraid);
    });
    $(document).on('click', '.GetBFloorLayout', function () {
        var project_id = $(this).attr('Project_Id');
        var BuildingID = $(this).attr('Building_Id');
        $(".ForFloorsShowHide").addClass("hide");
        $(".ForBuildingShowHide").removeClass("hide");
        BindBuildingFloor(project_id, BuildingID, "0");
    });
    function BindBuildingFloor(project_id, BuildingID, FloorLayoutID) {
        $http.get("/workplace/BindBuildingFloor?ProjectID=" + project_id + "&BuildingID=" + BuildingID + "&FloorLayoutID=" + FloorLayoutID).then(function mySuccess(response) {
            $scope.BFloorLayout = response.data;
        });

    }
    $(document).on('click', '.GetBAvail', function () {
        var project_id = $(this).attr('Project_Id');
        var BuildingID = $(this).attr('Building_Id');
        $scope.BProject_id = project_id;
        $scope.BBuildingID = BuildingID;
        $scope.ShowInventoryUpdate = "0";
        $(".Building_ProjectShowHide").addClass("hide");
        if ($("#Project_Prices_Details").hasClass("open")) {
            BuildingID = "0";
            $(".Building_ProjectShowHide").removeClass("hide");
            $scope.ShowInventoryUpdate = "1";
        }
        $http.get("/workplace/BindBuildingComponent?ProjectID=" + project_id + "&BuildingID=" + BuildingID).then(function mySuccess(response) {
            $scope.BAvailComponent = response.data;
            $scope.BuildingComp = response.data._BuildingComp;
        });
        Building_Availability(project_id, BuildingID, "0", "0", "", "0", "0", "3", "");
    });
    $(document).on("change", ".BuildingComp", function () {
        var Project_id = $scope.BProject_id;
        var BuildingID = $(".BuildingComp:checked").attr("Building_Id");
        $http.get("/workplace/BindBuildingComponent?ProjectID=" + Project_id + "&BuildingID=" + BuildingID).then(function mySuccess(response) {
            $scope.BAvailComponent = response.data;
            $scope.BAvailComponent._BuildingComp = $scope.BuildingComp;
        });
    });
    $(document).on("change", ".BuildingComp,.WingComp,.UnitComp, .StatusComp,.FloorComp,.AreaComp,.ViewComp", function () {
        var Project_id = $scope.BProject_id;
        var BuildingID = $scope.BBuildingID;
        if ($("#Project_Prices_Details").hasClass("open")) {
            BuildingID = $(".BuildingComp:checked").attr("Building_Id");
            if (!BuildingID) {
                M.toast({ html: "Select Building" }, 1000);
                return false;
            }
        }
        var Wing = $(".WingComp:checked").attr("Wing_ID");
        var FloorNo = $(".FloorComp:checked").attr("FloorNumber");
        var UnitCode = $(".UnitComp:checked").attr("Unit_Code");
        var Project_Config_Id = $(".AreaComp:checked").attr("Project_Config_ID");
        var UnitStatusID = $(".StatusComp:checked").attr("Unit_StatusId");
        var ViewText = $(".ViewComp:checked").attr("ViewText");
        if (!UnitCode) {
            UnitCode = "";
        }
        if (!UnitStatusID) {
            UnitStatusID = "3";
        }
        Building_Availability(Project_id, BuildingID, Wing, FloorNo, UnitCode, Project_Config_Id, "0", UnitStatusID, ViewText);

    });
    $scope.ProjBookNow = function (Project_id, generate_unit_name) {
        var ResponseStatusID = "45";
        var ResponseFeedChannelID = $("#user_FeedChannelID").val();
        var ResponseText = $scope.ProjectName + "-" + generate_unit_name;
        var ResponseID = "0";
        var AssociateFeedChannelID = "0";
        SaveProjectResponse(ResponseID, Project_id, ResponseFeedChannelID, ResponseStatusID, ResponseText, AssociateFeedChannelID, "", $scope.ProjectName);
        M.toast({ html: "Booking Request Sent." }, 1000);
    }
    $(document).on("click", ".clearFilter", function () {
        var Project_id = $scope.BProject_id;
        var BuildingID = $scope.BBuildingID;
        $(".CompText").html("None");
        $(".BuildingComp,.WingComp,.FloorComp,.UnitComp,.AreaComp,.StatusComp").prop("checked", false).removeAttr("checked");
        if ($("#Project_Prices_Details").hasClass("open")) {
            BuildingID = "0";
            $(".BuildingComp[Building_Id='0']").prop("checked", true);
        }
        $(".WingComp[Wing_ID='0']").prop("checked", true);
        $(".FloorComp[FloorNumber='0']").prop("checked", true);
        $(".UnitComp[Unit_Code='']").prop("checked", true);
        $(".AreaComp[Project_Config_ID='0']").prop("checked", true);
        $(".StatusComp[Unit_StatusId='3']").prop("checked", true);

        Building_Availability(Project_id, BuildingID, "0", "0", "", "0", "0", "3", "");
    });
    function Building_Availability(project_id, BuildingID, WingID, FloorNo, UnitCode, Project_Config_Id, RERAID, UnitStatusID, ViewText) {
        $http.get("/workplace/Building_Availability?project_id=" + project_id + "&BuildingID=" + BuildingID + "&WingID=" + WingID + "&FloorNo=" + FloorNo + "&UnitCode=" + UnitCode + "&Project_Config_Id=" + Project_Config_Id + "&RERAID=" + RERAID + "&UnitStatusID=" + UnitStatusID + "&ViewText=" + ViewText).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.BAvailFloor = Data.table;
            $scope.BAvailFloorList = Data.table1;
        });
    }
    $(document).on("change", ".imgView", function () {
        var value = $(this).attr("value");
        if (value == "2D") {
            $(".Image2dShowhide").removeClass("hide");
            $(".Image3dShowhide").addClass("hide");
        }
        else if (value == "3D") {
            $(".Image2dShowhide").addClass("hide");
            $(".Image3dShowhide").removeClass("hide");
        }
    });
    $(document).on('click', '.DownloadRera', function () {
        var agent = navigator.userAgent.toLowerCase();
        var isAndroid = agent.indexOf("android webview") > -1;
        if (!isAndroid) {
            var ReraFile = $(this).attr("ReraFile");
            window.open(ReraFile, "_blank");
        }
        else {
            var ReraFile = $(this).attr("ReraFile");
            window.location.href = "intent://downloadfile&" + ReraFile + "#Intent;scheme=http;";
        }

    });
    $(document).on('click', '.TabActiveProj', function () {
        var tabName = $(this).attr("tabName");
        var classname = $(this).attr("classname");
        tab(tabName, classname)
        if (tabName == "3d") {
            matcarousel($("#SiteLayout3DPhotoslide"));
        }
        if (tabName == "2d") {
            matcarousel($("#SiteLayout2DPhotoslide"));
        }
    })
    $scope.HighLightDetail = function () {
        //var highlights = this.Proj._PropertyDetail1[0].highlights;
        //var Name = this.Proj._PropertyDetail1[0].Name;
        $("#PopupProjHighlights").modal("open");
    }
    $scope.DescDetail = function () {
        var Short_Desc = this.Proj._PropertyDetail1[0].Short_Desc;
        var description = this.Proj._PropertyDetail1[0].description;
        var Data = Short_Desc + description;
        showpopdiv(Data);
    }
    function showpopdiv(response) {
        $("#ShowContentProjPopup").html(response);
        $("#ShowPopupProj").modal("open");
    }
    $scope.showbuildingdetails = function (ProjectID, Building_Id) {
        $http.get("/workplace/OH_get_Buildings_Details?ProjectID=" + ProjectID + "&Building_Id=" + Building_Id).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.BuildingDetails = Data.table;
            $scope.BuildingImages = Data.table1;
            $("#Building").modal("open");
            setTimeout(function () { matcarousel($("#Buildingcarousel")); }, 500)
        });

    }
    $scope.GetConfigOnBuilding = function () {
        var BuildingID = $scope.main_model.building_id;
        OH_get_project_configuration($scope.Proj._PropertyDetail1[0].Project_id, $scope.Proj._PropertyDetail1[0].ReraID, BuildingID);
    }
    $scope.Price_Config = function (housingunitconfigid) {
        $scope.ConfigFilter = housingunitconfigid;
    }
    $scope.showconfig_details = function () {
        var Data = this.x;
        $scope.ProjConfig = Data;
        $scope.P_ConfigName = Data.config;
        $("#Projconfiguration").modal("open");
        $http.get("/workplace/bindconfigroomdetails?project_config_id=" + Data.project_config_id).then(function mySuccess(response) {
            $scope.ProjRooms = response.data;
            $scope.ProjRooms.proname = Data.project_name;
        });
    }
    $(document).on("click", ".SingleProjAskQuestion", function (e) {
        var val = TrueCallerCheck();
        if (val) {
            var ResponseStatusID = "30";
            var Project_id = $(this).attr("Project_id");
            var ResponseFeedChannelID = $("#user_FeedChannelID").val();
            var ResponseText = $("#ProjQuestionText").val();
            var ResponseID = "0";
            var AssociateFeedChannelID = $(this).attr("FeedChannelID");
            var ProjectTitle = "";
            SaveProjectResponse(ResponseID, Project_id, ResponseFeedChannelID, ResponseStatusID, ResponseText, AssociateFeedChannelID, "", ProjectTitle);
            M.toast({ html: "Request Sent." }, 1000);
            $("#ProjQuestionText").val("");
        }
    });
    function SaveProjectResponse(ResponseID, ProjectID, ResponseFeedChannelID, ResponseStatusID, ResponseText, AssociateFeedChannelID, ResponseChannelID, ProjectTitle) {
        $.ajax({
            url: "/workplace/SaveProjectResponse",
            data: {
                ResponseID: ResponseID, ProjectID: ProjectID, ResponseFeedChannelID: ResponseFeedChannelID, ResponseStatusID: ResponseStatusID, ResponseText: ResponseText,
                AssociateFeedChannelID: AssociateFeedChannelID, ResponseChannelID: ResponseChannelID
            },
            success: function (Response) {}
        });
    }
    $scope.showAmenities = function () {
        $scope.ProjCatID = this.Pa.Features_catid;
        $scope.ProjCatName = this.Pa.Category_Name;
        $scope.AllAmenities = this.Proj._PropertyDetail1[0]._Features_Type;
        $scope.AllAmenitiesSub = this.Proj._PropertyDetail1[0]._Features_Subtype;
    }
    $scope.Proj_DevDetail = function (Developer_Id, project_id) {
        $("#DeveloperDetail_page").modal("open");
        $http.get("/workplace/BindProjectDevelopDetails?Developer_Id=" + Developer_Id + "&project_id=" + project_id).then(function mySuccess(response) {
            $scope.DeveDetails = response.data;
        });
    }
    var PRefreshVideo = 0;
    $(document).on("click", ".GetAllVideos", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        $("#ProjectVideos").attr("FeedChannelID", FeedChannelID);
        PRefreshVideo = 0;
        GetAllVideos(FeedChannelID, "1");
    });
    function GetAllVideos(FeedChannelID, PageNo) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { FeedChannelID: FeedChannelID, ObjectTypeID: "6", SearchString: "", ContactID: "", FeedBy: "", PageNo: PageNo, SearchID: "0", FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
            async: true,
            success: function (response) {
                if (PageNo == "1") {
                    $("#ProjectVideos").html(response);
                }
                else {
                    if (response.trim() != "") {
                        PRefreshVideo = 0;
                        $("#ProjectVideos").append(response);
                    }
                }
            }
        });
    }
    $("#Project_Videos").scroll(function () {
        if (PRefreshVideo == 0) {
            var ele = $("#ProjectVideos").find(".mypost").last();

            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $("#Project_Videos").height()) {
                    var inputlength = $("#ProjectVideos").find(".SearchID").length;
                    var SearchID = $("#ProjectVideos").find(".SearchID")[inputlength - 1];
                    SearchID = $(SearchID).val();
                    var pageno = $("#ProjectVideos").find(".PageNo")[inputlength - 1];
                    pageno = $(pageno).val();
                    pageno = parseInt(pageno) + 1;


                    PRefreshVideo = 1;
                    var FeedChannelID = $("#ProjectVideos").attr("FeedChannelID");
                    GetAllVideos(FeedChannelID, pageno);

                    $("body").removeClass("bottomloader");
                }
                $("body").removeClass("bottomloader");
            }
        }
    })
    $(document).on('click', '.DownloadDoc', function () {
        var agent = navigator.userAgent.toLowerCase();
        var isAndroid = agent.indexOf("android webview") > -1;
        if (!isAndroid) {
            var UrlDoc = $(this).attr("UrlDoc");
            window.open(UrlDoc, "_blank");
        }
        else {
            var UrlDoc = $(this).attr("UrlDoc");
            window.location.href = "intent://downloadfile&" + UrlDoc + "#Intent;scheme=http;";
        }

    });
    $(document).on("click", ".ProjEmi", function () {
        var ProjectConfigID = $(this).attr("project_config_id");
        var DownPayment = "0.0";
        var BaseInterestRate = "6.5";
        OH_Get_Project_Config_EMIs(ProjectConfigID, DownPayment, BaseInterestRate);
    });
    $(document).on("change", ".ProjEmiInputs", function () {
        var ProjectConfigID = $(".ProjEmi").attr("project_config_id");
        var DownPayment = $("#DownPaymentEmi").val();
        var BaseInterestRate = $("#InterestEmi").val();
        OH_Get_Project_Config_EMIs(ProjectConfigID, DownPayment, BaseInterestRate);
    });
    function OH_Get_Project_Config_EMIs(ProjectConfigID, DownPayment, BaseInterestRate) {
        $http.get("/workplace/OH_Get_Project_Config_EMIs?ProjectConfigID=" + ProjectConfigID + "&DownPayment=" + DownPayment + "&BaseInterestRate=" + BaseInterestRate).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ProjEMIList = Data.table;
            $scope.ProjEMIData = Data.table1;
        });
    }

    var RecentLat = "";
    var RecentLong = "";
    //$(document).on("click", ".OpenMapDefault", function (e) {
    $scope.OpenMap_Essential = function (From) {
        var Locality = "";
        var City = "";
        $(".Map_Call,.Map_ProjCall").addClass("hide");
        if (From == "Project List") {
            $(".Map_ProjCall").removeClass("hide");
            var Data = $scope.SLP_Obj;
            $scope.Map_Project_id = Data.project_id;
            $scope.Map_ProjectTypeID = Data.projecttypeid;
            $scope.Map_Name = Data.Name;
            $scope.Map_Logo = Data.Project_Logo;
            RecentLat = Data.Lattitude;
            RecentLong = Data.Longitude;
            Locality = Data.locality_name;
            City = Data.district_name;
        }
        else if (From == "Project") {
            $(".Map_ProjCall").removeClass("hide");
            var Data = this.Proj._PropertyDetail1[0];
            $scope.Map_Project_id = Data.Project_id;
            $scope.Map_ProjectTypeID = Data.ProjectTypeID;
            $scope.Map_Name = Data.Name;
            $scope.Map_Logo = Data.Project_Logo;
            RecentLat = Data.Lattitude;
            RecentLong = Data.Longitude;
            Locality = Data.locality_name;
            City = Data.City_Name;
        }
        else if (From == "Property") {
            var Data = this.SingleProp;
            $scope.Map_Name = Data.PropertyTitle;
            RecentLat = Data.Lattitude;
            RecentLong = Data.Longitude;
            Locality = Data.locality_name;
            City = Data.Cityname;
            $(".Map_Call").removeClass("hide");
            $(".Map_Call").attr("FeedChannelID", Data.FeedChannelID);
            $(".Map_Call").attr("Mobile", Data.mobile);
            $(".Map_Call").attr("PropertyTitle", Data.PropertyTitle);
            $(".Map_Call").attr("ListingID", Data.ListingID);
        }
        if (RecentLat != "" && RecentLat != null && RecentLat != undefined) {
            $(".LocationEssentialShowHide").addClass("hide");
            $(".LocationEssential").html(Locality + "," + City);
            $(".ShareLocation").attr("Url", "intent://ShareToAnother&https://maps.google.com/?q=" + RecentLat + "," + RecentLong + "#Intent;scheme=https;");
            //initializeMap(RecentLat, RecentLong);
            BindIDMap("DefaultMapShow");
        }
        else {
            $("#SinglePageMapLocation").modal("close");
        }
    }
    function BindIDMap(MapID) {
        var mapOptions = {
            zoom: 13,
            center: new google.maps.LatLng(RecentLat, RecentLong),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };
        if (document.getElementById(MapID) != null) {
            map = new google.maps.Map(document.getElementById(MapID),
                mapOptions);
            var marker = new google.maps.Marker({
                map: map,
                position: new google.maps.LatLng(RecentLat, RecentLong),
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
    $scope.Bind_MoreMap = function () {
        $("#More_MapLocation").modal("open");
        MoreMapShow("MoreMapShow", $scope.Map_Name);
    }
    function MoreMapShow(MapID, Name) {
        var mapOptions = {
            zoom: 13,
            center: new google.maps.LatLng(RecentLat, RecentLong),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };
        if (document.getElementById(MapID) != null) {
            map = new google.maps.Map(document.getElementById(MapID),
                mapOptions);
            var marker = new google.maps.Marker({
                map: map,
                position: new google.maps.LatLng(RecentLat, RecentLong),
            });
            google.maps.event.addListener(marker, 'click', function () {
                infowindow.setContent("<b>Name:" + Name);
                infowindow.open(map, this);
            });
        }
    }
    $(document).on("click", ".ContactFrom", function () {
        var Mode = $(this).attr("Mode");
        var Project_id = $(this).attr("Project_id");
        var Project_Name = $(this).attr("Project_Name");
        var Project_Logo = $(this).attr("Project_Logo");
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".GetContactDetails").attr("Mode", Mode);
        $(".CSProjName").html(Project_Name);
        $(".CSProjLogo").attr("src", Project_Logo);
        if (Mode == "Single") {
            $(".GetContactDetails").attr("Project_id", Project_id);
            $(".GetContactDetails").attr("Project_Name", Project_Name);
            $(".GetContactDetails").attr("FeedChannelID", FeedChannelID);
        }

    });
    $(document).on("click", ".CalculateEmi", function () {
        var CityID = $scope.CalCityID;
        var Amount = $("#Amount").val();
        var InterestRate = $("#InterestRate").val();
        var TenureYear = $("#TenureYear").val();
        var TenureMonth = $("#TenureMonth").val();

        EmiChart(CityID, Amount, InterestRate, TenureYear, TenureMonth);
    });
    function EmiChart(CityID, Amount, InterestRate, TenureYear, TenureMonth) {
        $http.get("/workplace/Emi?CityID=" + CityID + "&Amount=" + Amount + "&InterestRate=" + InterestRate + "&TenureYear=" + TenureYear + "&TenureMonth=" + TenureMonth).then(function mySuccess(response) {
            $scope.EmiCalDetail = response.data;
            var totalAmount = $("#Amount").val();
            totalAmount = "Total Amount : ₹" + totalAmount;


            var TotalInterest = $scope.EmiCalDetail[$scope.EmiCalDetail.length - 1].TotalInterest.replace("?", "");
            TotalInterest = "Total Interest : " + TotalInterest;

            var Amount = $("#Amount").val();
            var Interest = $scope.EmiCalDetail[$scope.EmiCalDetail.length - 1].TotalInterest;
            Interest = Interest.replace("₹", "").replace(",", "").replace(",", "").replace(",", "");

            var percent = parseInt(Amount, 10) + parseInt(Interest, 10);
            var Amountpercent = parseFloat(Amount * 100 / percent);
            var Interestpercent = Interest * 100 / percent;
            Interestpercent = Interestpercent.toFixed(2);
            Amountpercent = Amountpercent.toFixed(2);
            var xValues = [TotalInterest, totalAmount];
            var yValues = [Interestpercent, Amountpercent];
            var barColors = [
                "#00aba9",
                "#2b5797"
            ];
            new Chart("EmiPaiChart", {
                type: "pie",
                data: {
                    labels: xValues,
                    datasets: [{
                        backgroundColor: barColors,
                        data: yValues
                    }]
                },
                options: {
                    title: {
                        display: true,
                        text: ""
                    }
                }
            });
        });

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
        var currentDate = yyyy + "-" + MM + "-" + dd;

        return currentDate;
    }
    function Get3MonBefore() {
        var tdate = new Date();
        tdate.setMonth(tdate.getMonth() - 3);
        var dd = tdate.getDate(); //yields day
        var MM = tdate.getMonth() + 1; //yields month
        var yyyy = tdate.getFullYear(); //yields year

        if (parseInt(dd) < 10) {
            dd = "0" + dd;
        }
        if (parseInt(MM) < 10) {
            MM = "0" + MM;
        }
        var currentDate = yyyy + "-" + MM + "-" + dd;

        return currentDate;
    }
    $scope.CalTool = function (CityID, Mode) {

        if (!CityID) {
            CityID = $scope.FilterCityID;
        }
        $scope.CalCityID = CityID;
        if (Mode == "EMI") {
            $scope.EmiAmount = "2000000";
            $scope.Emi_Interest = "7";
            $scope.Emi_Year = "20";
            $scope.Emi_month = "0";
            $("#EMICalculator_page").modal("open");
            EmiChart(CityID, $scope.EmiAmount, $scope.Emi_Interest, $scope.Emi_Year, $scope.Emi_month);
        }
        else if (Mode == "RateChange") {
            $("#CheckRateChange_page").modal("open");
            var Amount = "2000000";
            var BaseInterestRate = "7";
            var TenureYear = "20";
            var TenureMonth = "0";
            var NewInterestRate = "8";

            $("#RCAmount").val(Amount);
            $("#RCTenureYear").val(TenureYear);
            $("#RCTenureMonth").val(TenureMonth);

            $("#BaseInterestRate").val(BaseInterestRate);
            $("#NewInterestRate").val(NewInterestRate);
            $("#LoanYearMonth").val();
            var RateChangeYearMonth = GetTodayDate();
            var LoanYearMonth = Get3MonBefore();

            $("#LoanYearMonth").val(LoanYearMonth);
            $("#RateYearMonth").val(RateChangeYearMonth);
            $(".BtnRateChange").addClass("disabled");
            $scope.RateChangeAction();
            RateChangeChart(CityID, Amount, BaseInterestRate, TenureYear, TenureMonth, LoanYearMonth, NewInterestRate, RateChangeYearMonth, "SameEmi")

        }
        else if (Mode == "LoanTransfer") {
            $("#LoanTransfer_page").modal("open");
            $scope.LT_Amount = "200000";
            $scope.LT_BaseInterest = "7";
            $scope.LT_Years = "20";
            $scope.LT_Month = "0";
            $scope.LT_Date = "2019-01-01";

            $scope.LT_NewInterest = "9";
            $scope.LT_NewYears = "20";
            $scope.LT_NewMonth = "0";
            $scope.LT_NewDate = "2022-01-01";
            $scope.LoanTransfer(CityID, $scope.LT_Amount, $scope.LT_BaseInterest, $scope.LT_Years, $scope.LT_Month, $scope.LT_Date, $scope.LT_NewInterest, $scope.LT_NewYears, $scope.LT_NewMonth,
                $scope.LT_NewDate);
        }
        else if (Mode == "Affordability") {
            $("#Affordability_Cal").modal("open");
            $scope.AF_Amount = "2000000";
            $scope.AF_GrossInc = "50000";
            $scope.AF_Statutory = "2000";
            $scope.AF_Years = "5";
            $scope.AF_InterstRate = "7.5";
            $scope.AF_OtherEMIs = "0";
            var Months = "0";
            $scope.LoanAffordability($scope.AF_GrossInc, $scope.AF_Statutory, $scope.AF_OtherEMIs, $scope.AF_Years, Months, $scope.AF_Amount, $scope.AF_InterstRate);
        }
        else if (Mode == "Prepayment") {
            $("#Prepayment_Cal").modal("open");
            $scope.PP_Amount = "2000000";
            $scope.PP_InterestRate = "7";
            $scope.PP_Year = "5";
            $scope.PP_Month = "0";
            $scope.PP_EMIsPaid = "0";
            $scope.PP_Prepay_Amount = "0";
            $scope.PP_EmiDate = "";
            $scope.PrePayment(CityID, $scope.PP_Amount, $scope.PP_InterestRate, $scope.PP_Year, $scope.PP_Month, $scope.PP_EMIsPaid, $scope.PP_Prepay_Amount);
        }
    }
    $scope.CheckPrepayment = function () {
        $scope.PrePayment($scope.CalCityID, $scope.PP_Amount, $scope.PP_InterestRate, $scope.PP_Year, $scope.PP_Month, $scope.PP_EMIsPaid, $scope.PP_Prepay_Amount);
    }
    $scope.CheckAffordability = function () {
        var Months = "0";
        $scope.LoanAffordability($scope.AF_GrossInc, $scope.AF_Statutory, $scope.AF_OtherEMIs, $scope.AF_Years, Months, $scope.AF_Amount, $scope.AF_InterstRate);
    }
    $scope.CompareLoanTransfer = function () {
        $scope.LoanTransfer($scope.CalCityID, $scope.LT_Amount, $scope.LT_BaseInterest, $scope.LT_Years, $scope.LT_Month, $scope.LT_Date, $scope.LT_NewInterest, $scope.LT_NewYears, $scope.LT_NewMonth,
            $scope.LT_NewDate);
    }
    $scope.RateChangeAction = function () {
        $(".BtnRateChange").addClass("disabled");
        var LoanDate = $("#LoanYearMonth").val();
        var ChangeDate = $("#RateYearMonth").val();
        var d1 = new Date(LoanDate);
        var d2 = new Date(ChangeDate);
        if (d1 && d2) {
            var months;
            months = (d2.getFullYear() - d1.getFullYear()) * 12;
            months -= d1.getMonth();
            months += d2.getMonth();
            months <= 0 ? 0 : months;
            if (months > 0) {
                $(".BtnRateChange").removeClass("disabled");
            }
            else {
                $(".BtnRateChange").addClass("disabled");
            }
        }        
    }
    $(document).on("click", ".BtnRateChange", function () {
        var Amount = $("#RCAmount").val();
        var BaseInterestRate = $("#BaseInterestRate").val();
        var TenureYear = $("#RCTenureYear").val();
        var TenureMonth = $("#RCTenureMonth").val();
        var NewInterestRate = $("#NewInterestRate").val();
        var CityID = $scope.CalCityID;
        var LoanYearMonth = $("#LoanYearMonth").val();
        var RateChangeYearMonth = $("#RateYearMonth").val();
        RateChangeChart(CityID, Amount, BaseInterestRate, TenureYear, TenureMonth, LoanYearMonth, NewInterestRate, RateChangeYearMonth, "SameEmi");
    });
    function RateChangeChart(CityID, Amount, BaseInterestRate, TenureYear, TenureMonth, LoanYearMonth, NewInterestRate, RateChangeYearMonth, flag) {
        $http.get("/workplace/RateChange?CityID=" + CityID + "&Amount=" + Amount + "&BaseInterestRate=" + BaseInterestRate + "&TenureYear=" + TenureYear + "&TenureMonth=" + TenureMonth + "&LoanYearMonth=" + LoanYearMonth + "&NewInterestRate=" + NewInterestRate + "&RateChangeYearMonth=" + RateChangeYearMonth + "&flag=" + flag).then(function mySuccess(response) {
            $scope.RateChangeCal = response.data;
            var Data = $scope.RateChangeCal;
            var total_interest = Data[0].TotalInterest;
            var new_interest = Data[1].TotalInterest;
            if (parseInt(total_interest) > parseInt(new_interest)) {
                var baseinper = total_interest * 100 / total_interest;
                var newinper = new_interest * 100 / total_interest;
                $("#BaseHeight").css({ "width": +baseinper + "%" });
                $("#NewHeight").css({ "width": +newinper + "%" });

                var total_interest2 = Data[0].TotalInterest;
                var new_interest2 = Data[2].TotalInterest;

                var baseinper2 = total_interest2 * 100 / total_interest2;
                var newinper2 = new_interest2 * 100 / total_interest2;
                $("#BaseHeight2").css({ "width": +baseinper2 + "%" });
                $("#NewHeight2").css({ "width": +newinper2 + "%" });
            }
            else {
                var baseinper = new_interest * 100 / new_interest;
                var newinper = total_interest * 100 / new_interest;
                $("#BaseHeight").css({ "width": +newinper + "%" });
                $("#NewHeight").css({ "width": +baseinper + "%" });

                var total_interest2 = Data[0].TotalInterest;
                var new_interest2 = Data[2].TotalInterest;

                var baseinper2 = new_interest2 * 100 / new_interest2;
                var newinper2 = total_interest2 * 100 / new_interest2;
                $("#BaseHeight2").css({ "width": +newinper2 + "%" });
                $("#NewHeight2").css({ "width": +baseinper2 + "%" });
            }

        });
    }
    $scope.LoanTransfer = function (CityID, Amount, BaseInterestRate, CurrentTenureYear, CurrentTenureMonth, CurrentLoanYearMonth, NewInterestRate, NewTenureYear, NewTenureMonth,
        NewLoanYearMonth) {
        $http.get("/workplace/LoanTransfer?CityID=" + CityID + "&Amount=" + Amount + "&BaseInterestRate=" + BaseInterestRate + "&CurrentTenureYear=" + CurrentTenureYear +
            "&CurrentTenureMonth=" + CurrentTenureMonth + "&CurrentLoanYearMonth=" + CurrentLoanYearMonth + "&NewInterestRate=" + NewInterestRate +
            "&NewTenureYear=" + NewTenureYear + "&NewTenureMonth=" + NewTenureMonth + "&NewLoanYearMonth=" + NewLoanYearMonth).then(function mySuccess(response) {
                var Data = $.parseJSON(response.data.ActionResult.result);
                $scope.LoanTransferCal = Data;
            });
    }
    $scope.LoanAffordability = function (GrossMonthlySalary, StatutoryDeductions, OtherEMIs, Years, Months, DownPayment, InterestRatePA) {
        $http.get("/workplace/LoanAffordability?GrossMonthlySalary=" + GrossMonthlySalary + "&StatutoryDeductions=" + StatutoryDeductions + "&OtherEMIs=" + OtherEMIs +
            "&Years=" + Years + "&Months=" + Months + "&DownPayment=" + DownPayment + "&InterestRatePA=" + InterestRatePA).then(function mySuccess(response) {
                var Data = $.parseJSON(response.data.ActionResult.result);
                $scope.AffordabilityCal = Data[0];
            });
    }
    $scope.PrePayment = function (CityID, Amount, InterestRate, TenureYear, TenureMonth, EMIsPaid, PrepaymentAmount) {
        $http.get("/workplace/PrePayment?CityID=" + CityID + "&Amount=" + Amount + "&InterestRate=" + InterestRate + "&TenureYear=" + TenureYear +
            "&TenureMonth=" + TenureMonth + "&EMIsPaid=" + EMIsPaid + "&PrepaymentAmount=" + PrepaymentAmount).then(function mySuccess(response) {
                var Data = $.parseJSON(response.data.ActionResult.result);
                $scope.PrePaymentCal = Data;
                $scope.PrePaymentObj = Data[Data.length-1];
            });
    }
    $(document).on("click", ".GotoPostPageProject", function (e) {
        var Allow = "1";
        var FeedChannelID = $(this).attr("FeedChannelID");
        var customer_applicant = $("#customer_applicant").val();
        var checkin = $(this).attr("checkin");
        var pagetype = "PagesSinglePage";
        if (checkin == "checkin") {
            window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&Page=" + pagetype + "&type=checkin&ContactID=" + customer_applicant + "&backpage=" + window.location.href.replace(/&/g, "!");
        }
        else {
            $('#gravine_browser').modal("open");
            $("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&ContactID=" + customer_applicant + "&ActivityID=0&FeedID=0&Page=Pages&Allow=" + Allow + "&backpage=" + window.location.href);
            $("body").css("overflow", "hidden");

            document.getElementById('gravine_browser_iframe').onload = function () {
                $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
                $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
                $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohome");
                var Post_Feed = $("iframe[name=gravine_browser]").contents().find("#Post_Feed");
                var SaveAsDraft = $("iframe[name=gravine_browser]").contents().find("#SaveAsDraft");
                var discardpostingpostfromback = $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback");
                $(SaveAsDraft).click(function () {

                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                    $("iframe[name=gravine_browser]").attr("src", "");

                })
                $(discardpostingpostfromback).click(function () {
                    if (!$(Post_Feed).hasClass("enable-valid-enable")) {

                        $("body").css("overflow", "scroll");
                        $("#gravine_browser_iframe").html("");
                        $(".pageloader").removeClass("showloader");
                        $('#gravine_browser').modal("close");
                        $("iframe[name=gravine_browser]").attr("src", "");
                    }
                })
                $(backtohomefromiframe).click(function () {
                    var SavePost = $(backtohomefromiframe).attr("SavePost");
                    if (SavePost == undefined) {

                        $("body").css("overflow", "scroll");
                        $("#gravine_browser_iframe").html("");
                        $(".pageloader").removeClass("showloader");
                        $('#gravine_browser').modal("close");
                        $("iframe[name=gravine_browser]").attr("src", "");
                    }
                });
                $(Post_Feed).click(function () {

                    $("#gravine_browser_iframe").html("");
                    $("body").css("overflow", "scroll");

                    $("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");
                    setTimeout(function () {
                        $(".pageloader").removeClass("showloader");
                    }, 5000);
                    $('#gravine_browser').modal("close");
                });
            };
        }
    });
    $(document).on("click", ".OpenSpinPage", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        SpinPage(FeedChannelID);
    });
    function SpinPage(FeedChannelID) {
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/SpinVideos?FeedChannelID=" + FeedChannelID + "&From=RealState&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".gobackPageIframe");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $("#gravine_browser").modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    $(document).on("click", ".ProjPageFeeds", function (e) {
        var Name = $(this).attr("Name");
        var Project_Logo = $(this).attr("Project_Logo");
        $(".AllPostLogo").attr("src", Project_Logo);
        $(".AllPostName").html(Name);
        var FeedChannelID = $(this).attr("FeedChannelID");
        $("#SeeAllPostProject").attr("FeedChannelID", FeedChannelID);
        ProjPageFeeds(FeedChannelID, "0")
    });
    function ProjPageFeeds(FeedChannelID, ObjectTypeID) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: {
                FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: "15",
                ObjectTypeID: ObjectTypeID, FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0"
            },
            async: true,
            success: function (response) {
                $(".PostOfPage").html(response);
                if (response.trim() == "") {
                    if (ObjectTypeID == "0") {
                        $(".ProjPageFeeds").addClass("hide");
                    }
                }
                else {
                    var Length = 0;
                    $("#ProjectPagePost").find(".mypost").each(function () {
                        Length = Length + 1;
                        if (Length > 2) {
                            $(this).addClass("hide");
                        }
                    })
                }
                $(".FeedLocation").each(function () {
                    var Latitude = $(this).attr("Latitude");
                    var Longitude = $(this).attr("Longitude");
                    var address = $(this).attr("address");
                    SetmapToLocation(Latitude, Longitude, address, $(this));
                });
            }
        });
    }
    $(document).on("click", ".SaveUserRentCall", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponseRent(ListingID, ResponseStatusID, PropertyTitle, "", "0", "");
    });
    $(document).on("click", ".SaveUserResponseCall", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponse(ListingID, ResponseStatusID, PropertyTitle, "", "0", "", "call");
    });
    $(document).on("click", ".SetCallDetail", function () {
        var ListingID = $(this).attr("ListingID");
        $(".SaveUserResponseCall").attr("ListingID", ListingID);

        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        $(".SaveUserResponseCall").attr("FeedChannelID", FeedChannelID);
        $(".SaveUserResponseCall").attr("PropertyTitle", PropertyTitle);

        $("#SendMessage").attr("sendtofeedchannelid", FeedChannelID);
        $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
        $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);

        var Mobile = $(this).attr("Mobile");
        Mobile = Mobile.replace('-', '').replace('+91', '');
        var Intent = "tel:" + Mobile;
        $(".SetValuesCall").attr("href", Intent);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenCallPopup").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenCallPopup").find(".AgentName").html(FeedChannel_Name);
        $("#OpenCallPopup").find(".AgentMobile").html(Mobile);
        window.location.href = "intent://CheckPermission#Intent;scheme=http;";
    });
    function GetUserName(FeedChannelID) {
        var result = "";

        $.ajax({
            type: "GET",
            url: "/workplace/GetUserDetailOverFeedChannelID",
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    $(document).on("click", ".SetProjVal", function () {
        var Mode = $(this).attr("Mode");
        if (Mode == "Buy") {
            $(".ForProjBuySeeAll").removeClass("hide");
            $(".ForProjRentSeeAll").addClass("hide");
        }
        else if (Mode == "Rent") {
            $(".ForProjBuySeeAll").addClass("hide");
            $(".ForProjRentSeeAll").removeClass("hide");
        }
    });

    $(document).on("change", ".ProjConfigVal", function () {
        var Project_id = $(".SeachProjectBuyList").attr("Project_id");
        var Config = "";
        $(".ProjConfigVal:checked").each(function () {
            if (Config == "") {
                Config = $(this).attr("housingunit_configid");
            }
            else {
                Config = Config + "," + $(this).attr("housingunit_configid");
            }
        })
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        if (Project_id != "") {
            Pushfiltervalues(30, Project_id, '');
        }
        if (Config != "") {
            Pushfiltervalues(59, Config, '');
        }
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");

        ProjectBuyListing("1", "5", "", "4", "", "0");
    });
    function Updatefiltervalues(filterparameter, parameter1, parameter2, SearchID, searchforid, From) {
        if (searchforid == "" || searchforid == "0" || searchforid == 0 || searchforid == undefined) { searchforid = 2; }
        var CityID = $scope.FilterCityID;
        var LocalityID = $scope.Main_LocalityID;
        var DistanceInKm = $(".DistanceFilter:checked").attr("value");
        if (!CityID) {
            CityID = "0";
        }
        if (!LocalityID) {
            LocalityID = "0";
        }
        if (!DistanceInKm) {
            DistanceInKm = "0";
        }
        var postData = JSON.stringify({
            filterparameter: filterparameter, parameter1: parameter1, parameter2: parameter2, searchforid: searchforid, SearchID: SearchID,
            CityID: CityID, LocalityID: LocalityID, DistanceInKm: DistanceInKm
        });

        $.ajax({
            type: "POST",
            url: "/workplace/UpdateFilterparameter",
            data: postData,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            async: false,
            success: function (data) {
                if (From == "SearchID") {
                    $scope.Search_Listing.Search_ID = data;
                }
                else if (From == "AdvanceSearch") {
                    //Getfilterparameterdetails(data, "1", "AdvanceSearch");
                }
            },

        });
    }
    function ProjectBuyListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID, From, Developer_Id, Locality_Id, ProjectSubTypeID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            $(".FirstLoadShowHide").removeClass("hide");
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.ProjectBuySearch = response.data;
                $scope.ProjectBuySearch.Search_ID = response.data.Search_ID;
                $scope.ProjectBuySearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.ProjectBuySearch._Propertysearch_page = $scope.ProjectBuySearch._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.ProjectBuySearch.Search_ID = response.data.Search_ID;
                $scope.ProjectBuySearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_sale_List_count(pageno, $scope.ProjectBuySearch.Search_ID, sort, ListingStatusID, "0", MyFeedChannelID, "ProjectBuySearch");
            //$scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.ProjectBuySearch.Search_ID, sort, "ProjectBuySearch");
            $("body").removeClass("bottomloader");
            if (From == "Scroll") {
                filterparameter = [];
                parameter1 = [];
                parameter2 = [];
                if (Developer_Id != "" && Developer_Id != undefined) {
                    Pushfiltervalues(31, Developer_Id, '');
                }
                Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
                MoreProjectListDev("1", "5", "", "", "0", "Similar", Locality_Id, ProjectSubTypeID);
            }
        });
    }
    function Pushfiltervalues(filterid, param1, param2) {
        filterparameter.push(filterid);
        parameter1.push(param1);
        parameter2.push(param2);
    }
    function MoreProjectListDev(pageno, PageSize, sort, Mode, OldSearchID, From, LocalityID, ProjectSubTypeID) {
        if (Mode == undefined) {
            OldSearchID = "0";
            Mode = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/MoreProjectListDev?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.MoreDevProj = response.data;
                $scope.MoreDevProj.Search_ID = response.data.Search_ID;
                $scope.MoreDevProj.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.MoreDevProj._PropertyDetail = $scope.MoreDevProj._PropertyDetail.concat(response.data._PropertyDetail);
                $scope.MoreDevProj.Search_ID = response.data.Search_ID;
                $scope.MoreDevProj.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.MoreDevProj.Search_ID, sort, "MoreDevProj");

            if (From == "Similar") {
                filterparameter = [];
                parameter1 = [];
                parameter2 = [];
                if (LocalityID != "" && LocalityID != undefined) {
                    Pushfiltervalues(3, LocalityID, '');
                }
                if (ProjectSubTypeID != "" && ProjectSubTypeID != undefined) {
                    Pushfiltervalues(14, ProjectSubTypeID, '');
                }
                Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
                SimilarProjectList("1", "5", "", "", "0", "SaleProp", LocalityID, ProjectSubTypeID);
            }
            $("body").removeClass("bottomloader");
        });
    }
    function SimilarProjectList(pageno, PageSize, sort, Mode, OldSearchID, From, LocalityID, ProjectSubTypeID) {
        if (Mode == undefined) {
            OldSearchID = "0";
            Mode = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/MoreProjectListDev?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.SimilarProj = response.data;
                $scope.SimilarProj.Search_ID = response.data.Search_ID;
                $scope.SimilarProj.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.SimilarProj._PropertyDetail = $scope.SimilarProj._PropertyDetail.concat(response.data._PropertyDetail);
                $scope.SimilarProj.Search_ID = response.data.Search_ID;
                $scope.SimilarProj.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.SimilarProj.Search_ID, sort, "SimilarProj");
            $("body").removeClass("bottomloader");
            if (From == "SaleProp") {
                filterparameter = [];
                parameter1 = [];
                parameter2 = [];
                if (LocalityID != "" && LocalityID != undefined) {
                    Pushfiltervalues(3, LocalityID, '');
                }
                if (ProjectSubTypeID != "" && ProjectSubTypeID != undefined) {
                    Pushfiltervalues(14, ProjectSubTypeID, '');
                }
                Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
                SalePropertiesListing("1", "5", "", "4", "", "0");
            }
        });
    }
    function SalePropertiesListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID, From) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.SalePropList = response.data;
                $scope.SalePropList.Search_ID = response.data.Search_ID;
                $scope.SalePropList.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.SalePropList._Propertysearch_page = $scope.SalePropList._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.SalePropList.Search_ID = response.data.Search_ID;
                $scope.SalePropList.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_sale_List_count(pageno, $scope.SalePropList.Search_ID, sort, ListingStatusID, "0", MyFeedChannelID, "SalePropList");
            //$scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.SalePropList.Search_ID, sort, "SalePropList");
            if (From == "SingleProp") {
                filterparameter = [];
                parameter1 = [];
                parameter2 = [];
                var FeedChannelID = $("#singleproperty").attr("ContactFeedChannelID");
                if (FeedChannelID != "" && FeedChannelID != undefined) {
                    Pushfiltervalues(44, FeedChannelID, '');
                }
                Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
                MorePropertiesListing("1", "5", "", "4", "", "0");
            }
        });
    }
    function MorePropertiesListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageBuyListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.MorePropList = response.data;
                $scope.MorePropList.Search_ID = response.data.Search_ID;
                $scope.MorePropList.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.MorePropList._Propertysearch_page = $scope.MorePropList._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.MorePropList.Search_ID = response.data.Search_ID;
                $scope.MorePropList.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.OH_get_search_sale_List_count(pageno, $scope.MorePropList.Search_ID, sort, ListingStatusID, "0", MyFeedChannelID, "MorePropList");
            //$scope.OH_get_search_project_List_count(MyFeedChannelID, $scope.MorePropList.Search_ID, sort, "MorePropList");

        });
    }

    $scope.OH_get_search_project_List_count = function (MyFeedChannelID, Search_ID, sort, Type) {
        $http.get("/workplace/OH_get_search_project_List_count?MyFeedChannelID=" + MyFeedChannelID + "&Search_ID=" + Search_ID + "&sort=" + sort).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            if (Data.length > 0) {
                var obj = Data[0].reccount;
                if (Type == "MoreDevProj") {
                    $scope.MoreDevProj.property_count = obj;
                }
                else if (Type == "SimilarProj") {
                    $scope.SimilarProj.property_count = obj;
                }
            }
        });
    }
    $scope.OH_get_search_sale_List_count = function (PageNo, Search_ID, sort, ListingStatusID, FeedChannelID, MyFeedChannelID, Type) {
        $http.get("/workplace/OH_get_search_sale_List_count?PageNo=" + PageNo + "&Search_ID=" + Search_ID + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&FeedChannelID=" + FeedChannelID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            if (Data.length > 0) {
                var obj = Data[0].reccount;
                if (Type == "ForYouListing") {
                    $scope.ForYouListing.property_count = obj;
                }
                else if (Type == "NewListingSearch") {
                    $scope.NewListingSearch.property_count = obj;
                }
                else if (Type == "ProjectBuySearch") {
                    $scope.ProjectBuySearch.property_count = obj;
                }
                else if (Type == "SalePropList") {
                    $scope.SalePropList.property_count = obj;
                }
                else if (Type == "MorePropList") {
                    $scope.MorePropList.property_count = obj;
                }
                else if (Type == "AgeDevBuySearch") {
                    $scope.AgeDevBuySearch.property_count = obj;
                }
            }
        });
    }
    $("#SeeAllProjBuyRentList").scroll(function () {
        if (!$(".ForProjBuySeeAll").hasClass("hide")) {
            var ele = $(".ForProjBuySeeAll").find(".ViewModify").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $("#SeeAllProjBuyRentList").height()) {
                    $("body").addClass("bottomloader");
                    var PageNo = $scope.ProjectBuySearch.pageno;
                    var Search_ID = $scope.ProjectBuySearch.Search_ID;
                    PageNo = parseInt(PageNo) + 1;

                    if (refreshsuggested == 0) {
                        refreshsuggested = 1;
                        ProjectBuyListing(PageNo, "5", "", "4", "SearchAgain", Search_ID, "", "")
                    }
                    $("body").addClass("bottomloader");
                }
                $("body").addClass("bottomloader");
            }
        }
        if ($(".ForProjBuySeeAll").hasClass("hide")) {
            var ele = $(".ForProjRentSeeAll").find(".ViewModify").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $("#SeeAllProjBuyRentList").height()) {
                    $("body").addClass("bottomloader");
                    var PageNo = $scope.ProjectRentSearch.pageno;
                    var Search_ID = $scope.ProjectRentSearch.Search_ID;
                    PageNo = parseInt(PageNo) + 1;

                    if (refreshsuggested == 0) {
                        refreshsuggested = 1;
                        ProjectRentListing(PageNo, "5", "", "4", "SearchAgain", Search_ID)
                    }
                    $("body").addClass("bottomloader");
                }
                $("body").addClass("bottomloader");
            }
        }
    })
    $(document).on("change", ".ProjConfigValRent", function () {
        var Project_id = $(".SeachProjectRentList").attr("Project_id");
        var Config = "";
        $(".ProjConfigValRent:checked").each(function () {
            if (Config == "") {
                Config = $(this).attr("housingunit_configid");
            }
            else {
                Config = Config + "," + $(this).attr("housingunit_configid");
            }
        })
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        if (Project_id != "") {
            Pushfiltervalues(30, Project_id, '');
        }
        if (Config != "") {
            Pushfiltervalues(59, Config, '');
        }
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3");

        ProjectRentListing("1", "5", "", "4", "", "0");
    });
    $(document).on("click", ".SeachProjectRentList", function () {
        var Project_id = $(this).attr("Project_id");
        var Config = "";
        $(".ProjConfigValRent:checked").each(function () {
            if (Config == "") {
                Config = $(this).attr("housingunit_configid");
            }
            else {
                Config = Config + "," + $(this).attr("housingunit_configid");
            }
        })
        filterparameter = [];
        parameter1 = [];
        parameter2 = [];
        if (Project_id != "") {
            Pushfiltervalues(30, Project_id, '');
        }
        if (Config != "") {
            Pushfiltervalues(59, Config, '');
        }
        Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3");

        ProjectRentListing("1", "5", "", "4", "", "0");
    });
    function ProjectRentListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageRentListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.ProjectRentSearch = response.data;
                $scope.ProjectRentSearch.Search_ID = response.data.Search_ID;
                $scope.ProjectRentSearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.ProjectRentSearch._Propertysearch_page = $scope.ProjectRentSearch._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.ProjectRentSearch.Search_ID = response.data.Search_ID;
                $scope.ProjectRentSearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.Show_rent_Listing_count($scope.ProjectRentSearch.Search_ID, ListingStatusID, sort, "0", MyFeedChannelID, "ProjectRentSearch");
            $("body").removeClass("bottomloader");
        });
    }
    $scope.Show_rent_Listing_count = function (Search_ID, ListingStatusID, sort, FeedChannelID, MyFeedChannelID, Type) {
        $http.get("/workplace/Show_rent_Listing_count?Search_ID=" + Search_ID + "&ListingStatusID=" + ListingStatusID + "&sort=" + sort + "&FeedChannelID=" + FeedChannelID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            if (Data.length > 0) {
                var obj = Data[0].reccount;
                if (Type == "ForYouRent") {
                    $scope.ForYouRent.property_count = obj;
                }
                else if (Type == "NewListingRent") {
                    $scope.NewListingRent.property_count = obj;
                }
                else if (Type == "PropRentSearch") {
                    $scope.PropRentSearch.property_count = obj;
                }
                else if (Type == "ProjectRentSearch") {
                    $scope.ProjectRentSearch.property_count = obj;
                }
                else if (Type == "AgeDevRentSearch") {
                    $scope.AgeDevRentSearch.property_count = obj;
                }
            }
        });
    }
    $(document).on("click", ".SetRentCallDetail", function () {
        var ListingID = $(this).attr("ListingID");
        $(".SaveUserRentCall").attr("ListingID", ListingID);
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        $(".SaveUserRentCall").attr("PropertyTitle", PropertyTitle);
        $("#SendMessage").attr("sendtofeedchannelid", FeedChannelID);
        $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
        $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
        var Mobile = $(this).attr("Mobile");
        Mobile = Mobile.replace('-', '').replace('+91', '');
        var Intent = "tel:" + Mobile;
        $(".RentValuesCall").attr("href", Intent);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenRentCallPopup").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenRentCallPopup").find(".AgentName").html(FeedChannel_Name);
        $("#OpenRentCallPopup").find(".AgentMobile").html(Mobile);
        window.location.href = "intent://CheckPermission#Intent;scheme=http;";
    });
    $(document).on("click", ".SearchMoreProj", function (e) {
        var Project_id = $(this).attr("Project_id");
        $("#gravine_browser").modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/RealState?ProjectID=" + Project_id + "&From=ProjectPage&ListingCategoryID=0");
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".SingleProjectPageBack");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    });
    $(document).on("click", ".ShareOfferMoreOption,.ShareUrl,.ShareLocation", function (e) {
        var Url = $(this).attr("Url");
        $scope.ShareUrl(Url, "Homes");
    });
    
    $(document).on("click", ".ProjectTop", function () {
        $("#SingleProjectPage").scrollTop(0);
    });
    $(document).on("click", ".ProjResponseCall", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var Project_id = $(this).attr("Project_id");
        var ResponseFeedChannelID = $("#user_FeedChannelID").val();
        var ResponseText = $(".ProjResponseCall").attr("HousingUnitConfigID");
        var ResponseID = "0";
        var AssociateFeedChannelID = $(this).attr("FeedChannelID");
        $("#SendMessage").attr("sendtofeedchannelid", AssociateFeedChannelID);
        var ProjectTitle = "";
        SaveProjectResponse(ResponseID, Project_id, ResponseFeedChannelID, ResponseStatusID, ResponseText, AssociateFeedChannelID, "", ProjectTitle);
    });
    $(document).on("click", ".ProjResponseMessage", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var Project_id = $(this).attr("Project_id");
        var ResponseFeedChannelID = $("#user_FeedChannelID").val();
        var ResponseText = "";
        var ResponseID = "0";
        var AssociateFeedChannelID = $(this).attr("FeedChannelID");
        var ResponseChannelID = $(this).attr("ResponseChannelID");
        var ProjectTitle = "";
        SaveProjectResponse(ResponseID, Project_id, ResponseFeedChannelID, ResponseStatusID, ResponseText, AssociateFeedChannelID, ResponseChannelID, ProjectTitle);
    });
    $(document).on("click", ".SetProjCallValue", function () {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            $("#OpenCallPopupProj").modal("close");
            NewFrom = "Call";
        }
        var val = TrueCallerCheck();
        if (val) {
            var FeedChannelID = $(this).attr("FeedChannelID");
            $(".ProjResponseCall").attr("FeedChannelID", FeedChannelID);
            $("#SendMessage").attr("sendtofeedchannelid", FeedChannelID);
            $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
            $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);

            var Mobile = $(this).attr("Mobile");
            Mobile = Mobile.replace('-', '').replace('+91', '');
            var Intent = "tel:" + Mobile;
            $(".SetValuesCallProj").attr("href", Intent);
            window.location.href = "intent://CheckPermission#Intent;scheme=http;";
        }
    });
    $(document).on('click', '.SetMessageDetailProj', function () {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            $("#OpenMessagePopupProj").modal("close");
            NewFrom = "Message";
        }
        var val = TrueCallerCheck();
        if (val) {
            var FeedChannelID = $(this).attr("FeedChannelID");
            $(".gotofeedsgroup").attr("FeedChannelID", FeedChannelID);
            var Mobile = $(this).attr("Mobile");
            var Associate_email = $(this).attr("Associate_email");
            //var Link = "whatsapp://send?text=&phone=91" + Mobile;
            var Link = "https://wa.me/91" + Mobile + "/?text="
            $(".SetValueswhatsappProj").attr("href", Link);
            var Mail = "mailto:" + Associate_email;
            $(".SetMailProj").attr("href", Mail);
            var FeedChannelID = $(this).attr("FeedChannelID");
            $(".ProjResponseMessage").attr("FeedChannelID", FeedChannelID);
        }
    });
    $(document).on("click", ".ProjResponseSiteVisit", function () {
        if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
            NewFrom = "SiteVisit";
        }
        var val = TrueCallerCheck();
        if (val) {
            var ResponseID = "0";
            var ResponseStatusID = "26";//Site Visit Requested
            var Project_id = $(this).attr("Project_id");
            var ResponseText = "";
            var ResponseFeedChannelID = $("#user_FeedChannelID").val();
            var AssociateFeedChannelID = $(this).attr("FeedChannelID");
            var ProjectTitle = "";
            SaveProjectResponse(ResponseID, Project_id, ResponseFeedChannelID, ResponseStatusID, ResponseText, AssociateFeedChannelID, "", ProjectTitle);
            M.toast({ html: "Your request for site visit has been sent." }, 1000);
        }
    });
    $(document).on("click", ".setProjValuesQuestion", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".ProjAskNowQuestion").attr("FeedChannelID", FeedChannelID);
    });
    $(document).on("click", ".ProjAskNowQuestion", function (e) {
        var ResponseStatusID = "30";
        var Project_id = $(this).attr("Project_id");
        var ProjectTypeID = $(this).attr("ProjectTypeID");
        var ResponseFeedChannelID = $("#user_FeedChannelID").val();
        var ResponseText = $("#ProjAskQuestionText").val();
        var ResponseID = "0";
        var AssociateFeedChannelID = $(this).attr("FeedChannelID");
        //var Associate = Project_Associate(ProjectID, ProjectTypeID);
        //if (Associate.length > 0) {
        //    AssociateFeedChannelID = Associate[0].AssociateFeedChannelID;
        //}
        var ProjectTitle = "";
        SaveProjectResponse(ResponseID, Project_id, ResponseFeedChannelID, ResponseStatusID, ResponseText, AssociateFeedChannelID, "", ProjectTitle);
    });
    $scope.SetUpdateInventory = function () {
        var Data = this.y;
        $scope.Inventory_Id = Data.inventory_id;
        var Unit_StatusID = Data.unit_statusid;
        $(".UpdateFloorStatus").prop("checked", false).removeAttr("checked");
        $(".UpdateFloorStatus[Unit_StatusId='" + Unit_StatusID + "']").prop("checked", true).attr("checked", "checked");
    }
    $(document).on("change", ".UpdateFloorStatus", function () {
        var Inventory_ID = $scope.Inventory_Id;
        var Unit_StatusID = $(this).attr("Unit_StatusId");
        $http.get("/workplace/updateInventoryStatus?Inventory_ID=" + Inventory_ID + "&Unit_StatusID=" + Unit_StatusID).then(function mySuccess(response) {
            Get_Inventory();
        });
    });
    function Get_Inventory() {
        var Project_id = $scope.BProject_id;
        var BuildingID = $scope.BBuildingID;
        if ($("#Project_Prices_Details").hasClass("open")) {
            BuildingID = $(".BuildingComp:checked").attr("Building_Id");
            if (BuildingID == undefined) {
                BuildingID = "0";
            }
        }
        var Wing = $(".WingComp:checked").attr("Wing_ID");
        var FloorNo = $(".FloorComp:checked").attr("FloorNumber");
        var UnitCode = $(".UnitComp:checked").attr("Unit_Code");
        var Project_Config_Id = $(".AreaComp:checked").attr("Project_Config_ID");
        var UnitStatusID = $(".StatusComp:checked").attr("Unit_StatusId");
        var ViewText = $(".ViewComp:checked").attr("ViewText");
        if (!UnitCode) {
            UnitCode = "";
        }
        if (!UnitStatusID) {
            UnitStatusID = "3";
        }
        Building_Availability(Project_id, BuildingID, Wing, FloorNo, UnitCode, Project_Config_Id, "0", UnitStatusID, ViewText);
    }


    $scope.SaveUnitNamingConvention = function () {
        var Project_ID = $scope.InventoryProjID;
        var UnitNaming_ConventionID = "0";
        if ($scope.UNC_Mode == "Edit") {
            UnitNaming_ConventionID = $scope.UnitNaming_ConventionID;
        }
        var General_Prefix = $("#Add_UNC_GeneralPrefix").val();
        var General_Suffix = $("#Add_UNC_GeneralSuffix").val();
        var Building_Name = "0";
        if ($("#Add_UNC_Building").prop("checked")) {
            Building_Name = "1";
        }
        else {
            Building_Name = "0";
        }
        var BuildingName_WingNameJoining = $("#Add_UNC_Building_Wing_Text").val();
        var Wing_Name = "0";
        if ($("#Add_UNC_Wing").prop("checked")) {
            Wing_Name = "1";
        }
        else {
            Wing_Name = "0";
        }
        var WingName_FloorCode_JoiningText = $("#Add_UNC_Wing_Floor_Text").val();
        var FloorCode_UnitCode_JoiningText = $("#Add_UNC_Floor_Unit_Text").val();
        $scope.OH_Insert_Unit_Naming_Convention("Insert", Project_ID, UnitNaming_ConventionID, General_Prefix, General_Suffix, Building_Name, BuildingName_WingNameJoining, Wing_Name,
            WingName_FloorCode_JoiningText, FloorCode_UnitCode_JoiningText);
    }
    $scope.DeleteUNC = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "UNC";
        $scope.DataToDelete.UnitNaming_ConventionID = $scope.UnitNaming_ConventionID;
    }
    $scope.Clear_UNC_Form = function () {
        $scope.UNC_Mode = "Add";
        $("#Add_UNC_GeneralPrefix").val("");
        $("#Add_UNC_GeneralSuffix").val("");
        $("#Add_UNC_Building_Wing_Text").val("");
        $("#Add_UNC_Wing_Floor_Text").val("");
        $("#Add_UNC_Floor_Unit_Text").val("");
        $("#Add_UNC_Building").prop("checked", false);
        $("#Add_UNC_Wing").prop("checked", false);
    }
    $scope.SetUNC_Form = function (Data) {
        $scope.UNC_Mode = "Edit";
        $scope.UnitNaming_ConventionID = Data.unitnaming_conventionid;
        $("#Add_UNC_GeneralPrefix").val(Data.general_prefix);
        $("#Add_UNC_GeneralSuffix").val(Data.general_suffix);
        $("#Add_UNC_Building_Wing_Text").val(Data.buildingname_wingnamejoining);
        $("#Add_UNC_Wing_Floor_Text").val(Data.wingname_floorcode_joiningtext);
        $("#Add_UNC_Floor_Unit_Text").val(Data.floorcode_unitcode_joiningtext);
        if (Data.building_name == true) {
            $("#Add_UNC_Building").prop("checked", true);
        }
        else {
            $("#Add_UNC_Building").prop("checked", false);
        }
        if (Data.wing_name == true) {
            $("#Add_UNC_Wing").prop("checked", true);
        }
        else {
            $("#Add_UNC_Wing").prop("checked", false);
        }
    }
    $scope.OH_Insert_Unit_Naming_Convention = function (ActionType, Project_ID, UnitNaming_ConventionID, General_Prefix, General_Suffix, Building_Name, BuildingName_WingNameJoining, Wing_Name,
        WingName_FloorCode_JoiningText, FloorCode_UnitCode_JoiningText) {
        $http.get("/workplace/OH_Insert_Unit_Naming_Convention?ActionType=" + ActionType + "&Project_ID=" + Project_ID + "&UnitNaming_ConventionID=" + UnitNaming_ConventionID +
            "&General_Prefix=" + General_Prefix + "&General_Suffix=" + General_Suffix + "&Building_Name=" + Building_Name + "&BuildingName_WingNameJoining=" + BuildingName_WingNameJoining +
            "&Wing_Name=" + Wing_Name + "&WingName_FloorCode_JoiningText=" + WingName_FloorCode_JoiningText + "&FloorCode_UnitCode_JoiningText=" + FloorCode_UnitCode_JoiningText).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    $scope.UNC_List = obj.table;
                    if ($scope.UNC_List.length > 0) {
                        $scope.SetUNC_Form($scope.UNC_List[0]);
                    }
                    else {
                        $scope.Clear_UNC_Form();
                    }
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.OH_Insert_Unit_Naming_Convention("Get", Project_ID, "", "", "", "", "", "", "", "");
                }
            });
    }
    $scope.GenerateInventory = function () {
        var Project_ID = $scope.InventoryProjID;
        $http.get("/workplace/OH_generate_inventory?Project_ID=" + Project_ID).then(function mySuccess(response) {
            M.toast({ html: "Generated Successfully." }, 1000);
        });
    }
    $(document).on('click', '.ProjAvailability', function () {
        var project_id = $(this).attr('project_id');
        var Project_Config_Id = $(this).attr('project_config_id');
        var ReraID = $(".buildingoverRERA .highlightselected").attr("ReraID");
        if (ReraID == undefined) {
            ReraID = $(".ProjReraID").attr("ReraID");
        }
        $http.get("/workplace/Partial_Availability?Project_Config_Id=" + Project_Config_Id + "&project_id=" + project_id + "&ReraID=" + ReraID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ProjAvailTab1 = Data.table;
            $scope.ProjAvail = Data.table1;

        });
    });
    $(document).on('click', '.Projfloorlayout', function () {
        var FloorLayoutID = $(this).attr("Floor_LayoutID");
        var project_id = $(this).attr('Project_Id');
        var BuildingID = "0";
        $(".ForFloorsShowHide").removeClass("hide");
        $(".ForBuildingShowHide").addClass("hide");
        BindBuildingFloor(project_id, BuildingID, FloorLayoutID);

    });
    ///*********** Show Detailed Price *************/////
    $scope.showdetailPrice = function (ProjectID, proconfigid) {
        $scope.PD_ProjectID = ProjectID;
        $scope.PD_ConfigID = proconfigid;
        $scope.MobileDetailPricesheet(ProjectID, proconfigid, "0", "0", "0", "0", "0", "0", "", "", "0", "0");
        $scope.OH_get_project_component_details(ProjectID, "0", "0", "0");
        $(".ClearFields").html("Select");
    }
    $scope.CalPrice = function () {
        var salesprice = $("#txtpricetab").val();
        var Landrate = $("#txtlandrate").val();
        var Building_Id = $("#PD_Build").val();
        var Wing_ID = $("#PD_Wing").val();
        var FloorID = $("#PD_Floor").val();
        var Floor_LayoutID = "0";

        var obj = $scope.PDComp.Floor.filter(y => y.floornumber == FloorID);
        if (obj.length > 0) {
            Floor_LayoutID = obj[0].floor_layoutid;
        }
        var UnitID = $("#PD_Unit").val();
        var ViewText = $("#PD_View").val();
        var PlcValue = $("#PD_PlcValue").val();
        var Inventory_ID = "0";
        var obj = $scope.PDComp.Unit.filter(y => y.unit_code == UnitID);
        if (obj.length > 0) {
            Inventory_ID = obj[0].inventory_id;
        }
        if (Inventory_ID && Inventory_ID != "0") {
            Building_Id = "0";
            Wing_ID = "0";
            FloorID = "0";
            Floor_LayoutID = "0";
            UnitID = "";
            ViewText = "";
        }
        $scope.MobileDetailPricesheet($scope.PD_ProjectID, $scope.PD_ConfigID, salesprice, Landrate, Building_Id, Wing_ID, Floor_LayoutID, FloorID, UnitID, ViewText, PlcValue, Inventory_ID);
    }
    $scope.MobileDetailPricesheet = function (ProjectID, proconfigid, salesprice, Landrate, Building_Id, Wing_ID, Floor_LayoutID, FloorID, UnitID, ViewText, PlcValue, InventoryID) {
        $http.get("/workplace/MobileDetailPricesheet?ProjectID=" + ProjectID + "&Project_Config_Id=" + proconfigid + "&SalesPrice=" + salesprice + "&landrate=" + Landrate +
            "&Building_Id=" + Building_Id + "&Wing_ID=" + Wing_ID + "&Floor_LayoutID=" + Floor_LayoutID + "&FloorID=" + FloorID + "&UnitID=" + UnitID + "&ViewText=" + ViewText +
            "&PlcValue=" + PlcValue + "&InventoryID=" + InventoryID).then(function mySuccess(response) {
                $scope.PriceDetails = response.data;
            });
    }
    $(document).on("click", ".PriceCalTotal", function () {
        var Totalprice = $("#lblaiv").val();
        var ConsturctionRate = $("#txtpricetab").val();
        var Landrate = $("#txtlandrate").val();
        var Areatypeid = $(".areadropdown").find("option:selected").attr("value");
        var Building_Id = $("#PD_Build").val();
        var Wing_ID = $("#PD_Wing").val();
        var FloorID = $("#PD_Floor").val();
        var Floor_LayoutID = "0";
        var obj = $scope.PDComp.Floor.filter(y => y.floornumber == FloorID);
        if (obj.length > 0) {
            Floor_LayoutID = obj[0].floor_layoutid;
        }
        var UnitID = $("#PD_Unit").val();
        var ViewText = $("#PD_View").val();
        var PlcValue = $("#PD_PlcValue").val();
        var Inventory_ID = "0";
        var VaryWhichRate = $(".VaryWhichRate:checked").attr("value");

        var obj = $scope.PDComp.Unit.filter(y => y.unit_code == UnitID);
        if (obj.length > 0) {
            Inventory_ID = obj[0].inventory_id;
        }
        if (Inventory_ID && Inventory_ID != "0") {
            Building_Id = "0";
            Wing_ID = "0";
            FloorID = "0";
            Floor_LayoutID = "0";
            UnitID = "";
            ViewText = "";
        }
        $scope.PricesheetTotal($scope.PD_ProjectID, $scope.PD_ConfigID, Totalprice, ConsturctionRate, Landrate, Building_Id, Wing_ID, Floor_LayoutID, FloorID, UnitID, ViewText, PlcValue,
            Inventory_ID, Areatypeid, VaryWhichRate);
    });
    $scope.PricesheetTotal = function (ProjectID, proconfigid, Totalprice, ConsturctionRate, Landrate, Building_Id, Wing_ID, Floor_LayoutID, FloorID, UnitID, ViewText, PlcValue,
        InventoryID, Areatypeid, VaryWhichRate) {
        $http.get("/workplace/PricesheetTotal?ProjectID=" + ProjectID + "&Project_Config_Id=" + proconfigid + "&SalesPrice=" + Totalprice + "&ConsturctionRate=" + ConsturctionRate +
            "&landrate=" + Landrate + "&Building_Id=" + Building_Id + "&Wing_ID=" + Wing_ID + "&Floor_LayoutID=" + Floor_LayoutID + "&FloorID=" + FloorID + "&UnitID=" + UnitID +
            "&ViewText=" + ViewText + "&PlcValue=" + PlcValue + "&InventoryID=" + InventoryID + "&BasicAreaTypeID=" + Areatypeid + "&VaryWhichRate=" + VaryWhichRate).then(function mySuccess(response) {
                $scope.PriceDetails = response.data;
                $scope.PriceDetails._pricesheet[0].landrate = $scope.PriceDetails._pricesheet[0].NewLandPrice;
                $scope.PriceDetails._pricesheet[0].SalesPrice = $scope.PriceDetails._pricesheet[0].NewConstructionPrice;
            });
    }
    $scope.PDComp = [];
    $scope.PD_Val = [];
    $scope.OH_get_project_component_details = function (ProjectID, BuildingID, FloorLayoutID, FloorNo, Type) {
        $http.get("/workplace/OH_get_project_component_details?ProjectID=" + ProjectID + "&BuildingID=" + BuildingID + "&FloorLayoutID=" + FloorLayoutID + "&FloorNo=" + FloorNo).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result);
            if (!BuildingID || BuildingID == "0") {
                $scope.PDComp = obj;
                $scope.PDComp.Building = obj.table;
                $scope.PDComp.Wing = obj.table1;
                $scope.PDComp.Floor = obj.table3;
                $scope.PDComp.Unit = obj.table4;
                $scope.PDComp.View = obj.table5;
            }
            if (Type == "Building") {
                $scope.PDComp.Wing = obj.table1;
                $scope.PDComp.Floor = obj.table3;
                $scope.PDComp.Unit = obj.table4;
                $scope.PDComp.View = obj.table5;
            }
            else if (Type == "Floor") {
                $scope.PDComp.Unit = obj.table4;
                $scope.PDComp.View = obj.table5;
            }
            else if (Type == "Unit") {
                $scope.PDComp.View = obj.table5;
            }
            else {

            }

        });
    }
    $scope.PD_Change = function (Type) {
        var BuildingID = $("#PD_Build").val();
        var Floor = $("#PD_Floor").val();
        var Unit = $("#PD_Unit").val();
        var FloorLayoutID = "0";
        var obj = $scope.PDComp.Floor.filter(y => y.floornumber == Floor);
        if (obj.length > 0) {
            FloorLayoutID = obj[0].floor_layoutid;
            $scope.PD_Val.FloorLayoutID = FloorLayoutID;
        }
        if (Type == "Building") {
            FloorLayoutID = "0";
            Floor = "0";
        }
        else if (Type == "Floor") {
            $scope.PD_Val.Floor = Floor;
            var obj2 = $scope.PDComp.Floor.filter(y => y.floornumber == Floor);
            if (obj2.length > 0) {
                FloorLayoutID = obj2[0].floor_layoutid;
                $scope.PD_Val.FloorLayoutID = FloorLayoutID;
            }
            //Floor = "0";
        }
        else if (Type == "Unit") {
            //FloorLayoutID = $scope.PD_Val.FloorLayoutID;
            //if (!FloorLayoutID) {
            //    FloorLayoutID = "0";
            //}
            var obj3 = $scope.PDComp.Unit.filter(y => y.unit_code == Unit);
            if (obj3.length > 0) {
                var ViewText = obj3[0].viewtext;
                $(".ViewTextName").html(ViewText);
                $("#PD_View option").removeAttr("selected");
                $("#PD_View").find("option[value='" + ViewText + "']").attr("selected", "selected");
            }
            return false;
        }
        $scope.OH_get_project_component_details($scope.PD_ProjectID, BuildingID, FloorLayoutID, Floor, Type);
    }
    $(document).on('click', '.pdf_download', function () {
        var ProjectID = $(this).attr('ProjectID');
        var proconfigid = $(this).attr('Project_Config_Id');
        var Mode = $(this).attr("Mode");
        var DownloadType = $(this).attr("DownloadType");
        var SalesPrice = $("#txtpricetab").val();
        var landrate = $("#txtlandrate").val();

        var BasicAreaTypeID = $(".areadropdown").find("option:selected").attr("value");
        if (BasicAreaTypeID == undefined) {
            BasicAreaTypeID = "";
        }
        var Building_Id = $("#PD_Build").val();
        var Wing_ID = $("#PD_Wing").val();
        var FloorID = $("#PD_Floor").val();
        var Floor_LayoutID = "0";
        var obj = $scope.PDComp.Floor.filter(y => y.floornumber == FloorID);
        if (obj.length > 0) {
            Floor_LayoutID = obj[0].floor_layoutid;
        }
        var UnitID = $("#PD_Unit").val();
        var ViewText = $("#PD_View").val();
        var PlcValue = $("#PD_PlcValue").val();
        var Inventory_ID = "0";
        var obj = $scope.PDComp.Unit.filter(y => y.unit_code == UnitID);
        if (obj.length > 0) {
            Inventory_ID = obj[0].inventory_id;
        }
        if (Inventory_ID && Inventory_ID != "0") {
            Building_Id = "0";
            Wing_ID = "0";
            FloorID = "0";
            Floor_LayoutID = "0";
            UnitID = "";
            ViewText = "";
        }
        $http.get("/workplace/PricSheetReport?ProjectID=" + ProjectID + "&Project_Config_Id=" + proconfigid + "&id=" + Mode + "&SalesPrice=" + SalesPrice +
            "&landrate=" + landrate + "&FloorID=" + FloorID + "&UnitID=" + UnitID + "&BasicAreaTypeID=" + BasicAreaTypeID +
            "&Building_Id=" + Building_Id + "&Wing_ID=" + Wing_ID + "&Floor_LayoutID=" + Floor_LayoutID + "&InventoryID=" + Inventory_ID + "&ViewText=" + ViewText + "&PlcValue=" + PlcValue).then(function mySuccess(response) {
                var UrlDoc = response.data;
                if (DownloadType == "Share") {
                    $scope.ShareUrl(UrlDoc, "Homes");
                }
                else if (DownloadType == "Mail") {
                    var email = $("#user_email").attr("value");
                    var name = $("#user_name").attr("value");
                    var Project_name = $scope.PriceDetails.name;
                    $http.get("/OxyzenCRM/SendMailPriceSheet?Url=" + UrlDoc + "&Project_name=" + Project_name + "&email=" + email + "&name=" + name).then(function mySuccess(response) {
                        if (response.data == "Accepted") {
                            M.toast({ html: "Mail sent on your email." }, 1000);
                        }
                    });
                }
                else if (DownloadType == "Print") {
                    //$('#frmPDF').attr('src', '@Url.Content("~/")' + result);
                    //$('#gravine_browser').modal("open");
                    //$("iframe[name=gravine_browser]").attr("src", "https://m.oxyzenhomes.com/web/RateChange?CityID=" + CityID + "&From=Grapevine&backpage=" + window.location.href);
                    //$("body").css("overflow", "hidden");
                    //setTimeout(function () {
                    //    frame = document.getElementById("frmPDF");
                    //    frameframedoc = frame.contentWindow;
                    //    framedoc.focus();
                    //    framedoc.print();
                    //}, 1000);
                }
                else {
                    var agent = navigator.userAgent.toLowerCase();
                    var isAndroid = agent.indexOf("android webview") > -1;
                    if (!isAndroid) {
                        //window.location.href = UrlDoc;
                        window.open(UrlDoc, "_blank");
                    }
                    else {
                        window.location.href = "intent://downloadfile&" + UrlDoc + "#Intent;scheme=http;";
                    }
                }

            });
    });
///*********** End Show Detailed Price *************/////
    $(document).on("click", ".ContactFrom", function () {
        var Mode = $(this).attr("Mode");
        var Project_id = $(this).attr("Project_id");
        var Project_Name = $(this).attr("Project_Name");
        var Project_Logo = $(this).attr("Project_Logo");
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".GetContactDetails").attr("Mode", Mode);
        $(".CSProjName").html(Project_Name);
        $(".CSProjLogo").attr("src", Project_Logo);
        if (Mode == "Single") {
            $(".GetContactDetails").attr("Project_id", Project_id);
            $(".GetContactDetails").attr("Project_Name", Project_Name);
            $(".GetContactDetails").attr("FeedChannelID", FeedChannelID);
        }

    });
    $(document).on("click", ".GetContactDetails", function () {
        var val = TrueCallerCheck();
        if (val) {
            var Project_id = $(this).attr("Project_id");
            var Mode = $(this).attr("Mode");
            var Project_Name = $(this).attr("Project_Name");
            var user_FeedChannelID = $("#user_FeedChannelID").val();
            var FeedChannel_Detail = GetUserName(user_FeedChannelID);
            var FeedChannel_Name = FeedChannel_Detail.full_name;
            var salutation = FeedChannel_Detail.salutation;
            var mobile = FeedChannel_Detail.mobile;
            var FeedChannel_email = FeedChannel_Detail.email;
            var Config = "";
            var Message = "";
            $(".SellerConfig:checked").each(function () {
                if (Config == "") {
                    Config = $(this).attr("config_name") + "-" + $(this).attr("config_extension");
                }
                else {
                    Config = Config + "," + $(this).attr("config_name") + "-" + $(this).attr("config_extension");
                }
            });
            var ResponseByFeedChannelID = user_FeedChannelID;
            if (Config != "") {
                Message = salutation + " " + FeedChannel_Name + "," + mobile + "," + FeedChannel_email + ", wish to get in touch, for " + Config + " in " + Project_Name + "!~https://www.grapevine.work/workplace/RealState?Project_id=" + Project_id + "&From=ContactToSeller&ResponseByFeedChannelID=" + ResponseByFeedChannelID;
            }
            else {
                Message = salutation + " " + FeedChannel_Name + "," + mobile + "," + FeedChannel_email + ", wish to get in touch, for " + Project_Name + "!~https://www.grapevine.work/workplace/RealState?Project_id=" + Project_id + "&From=ContactToSeller&ResponseByFeedChannelID=" + ResponseByFeedChannelID;
            }
            if (Mode == "Single") {
                var FeedChannelID = $(this).attr("FeedChannelID");
                SendAlertsToChannel(user_FeedChannelID, FeedChannelID, Message, "", "Message", "");
                SaveProjectResponse("0", Project_id, user_FeedChannelID, "42", Message, FeedChannelID, "", "");
            }
            else if (Mode == "All") {
                $.each($scope.SellerContList, function (i) {
                    var FeedChannelIDLoop = $scope.SellerContList[i].feedchannelid;
                    SaveProjectResponse("0", Project_id, user_FeedChannelID, "42", Message, FeedChannelIDLoop, "", "");
                    SendAlertsToChannel(user_FeedChannelID, FeedChannelIDLoop, Message, "", "Message", "");
                })
            }
            $("#ContactSellersin_page").modal("close");
            M.toast({ html: "Your Contact request has been sent." }, 1000);

        }
    });
    function SendAlertsToChannel(FromFeedChannelID, ToFeedChannelID, AlertMessage, AlertMessageID, type, FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendAlertsToChannel",
            data: {
                FromFeedChannelID: FromFeedChannelID, ToFeedChannelID: ToFeedChannelID, AlertMessage: AlertMessage, AlertMessageID: AlertMessageID, type: type, FeedID: FeedID
            },
            async: false,
            success: function (response) {
            }
        });
    }
    $(document).on("click", ".FeedsObjectType", function (e) {
        var FeedChannelID = $("#SeeAllPostProject").attr("FeedChannelID");
        var ObjectTypeID = $(this).attr("ObjectTypeID");
        ProjPageFeeds(FeedChannelID, ObjectTypeID)
    });
    $scope.DeleteData = function () {
        var Data = $scope.DataToDelete;
        var Project_ID = $scope.InventoryProjID;
        if (Data.Mode == "UNC") {
            var UnitNaming_ConventionID = Data.UnitNaming_ConventionID;
            $scope.OH_Insert_Unit_Naming_Convention("Delete", Project_ID, UnitNaming_ConventionID, "", "", "", "", "",
                "", "");
        }
    }
    function OH_get_project_sellers(ProjectID) {
        $http.get("/workplace/OH_get_project_sellers?ProjectID=" + ProjectID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.SellerContList = Data.table;
        });
    }
    function GetDetailVedio(LoginFeedChannelID, FeedChannelID, FeedObjectTypeID, SortOn, PageID, PageSize) {
        $http.get("/workplace/crm_feed_get_popular_objects?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&SortOn=" + SortOn + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            $scope.AllVedios = response.data;
            setTimeout(function () { dom_pxvalue(); }, 500);
        });
    }
    var PageScrollFeed = 0;
    $("#SingleProjectPage").scroll(function () {
    //$(window).scroll(function () {
        var Developer_Id = $("#SingleProjectPage").attr("Developer_Id");
        var FeedChannelID = $("#SingleProjectPage").attr("FeedChannelID");
        var Locality_Id = $("#SingleProjectPage").attr("Locality_Id");
        var ProjectSubTypeID = $("#SingleProjectPage").attr("ProjectSubTypeID");
        if (PageScrollFeed == 0) {
            ProjPageFeeds(FeedChannelID, "0");
            var Project_id = $("#SingleProjectPage").attr("Project_id");
            OH_get_project_sellers(Project_id);
            var user_FeedChannelID = $("#user_FeedChannelID").val();
            GetDetailVedio(user_FeedChannelID, FeedChannelID, "6", "2", "1", "1");
            filterparameter = [];
            parameter1 = [];
            parameter2 = [];
            if (Project_id != "") {
                Pushfiltervalues(30, Project_id, '');
            }
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "2");
            ProjectBuyListing("1", "5", "", "4", "", "0", "Scroll", Developer_Id, Locality_Id, ProjectSubTypeID);

        }
        PageScrollFeed = 1;
    });
    $scope.AddToCollection = function (FeedID, FeedChannelID, AlbumTypeID, Mode) {
        var val = TrueCallerCheck();
        if (val) {
            var User_FeedChannelID = $("#user_FeedChannelID").val();
            if (!FeedChannelID) {
                FeedChannelID = User_FeedChannelID;
            }
            if (!AlbumTypeID) {
                AlbumTypeID = $scope.AlbumTypeID;
            }
            $rootScope.CollectionFeedID = FeedID;
            $rootScope.CollectionFeedChannelID = FeedChannelID;
            $rootScope.CollectionMode = Mode;
            $rootScope.AlbumTypeID = AlbumTypeID;
            Homes_crm_get_feed_album_types(AlbumTypeID);
            $("#selected_item_move").modal("open");
            $("#selected_item_move").attr("SaveItem", "Add");
            $("#saveditem_recnet_more_option").attr("FeedID", FeedID);
            $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
            if (Mode == "Buy" || Mode == "Project" || Mode == "Rent" || Mode == "MyRent" || Mode == "SingleProp") {
                $(".ShowHideCity").removeClass("hide");
            }
        }
    }
    $rootScope.GetAllAlbums = function (AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum,
        Longitude, Latitude, GlobalLocation, CityID, LocalityID) {
        if (FeedChannelID == "0") {
            FeedChannelID = urlParam("FeedChannelID");
            if (FeedChannelID == null || FeedChannelID == "null" || FeedChannelID == "") {
                FeedChannelID = $("#user_FeedChannelID").val();
            }
        }
        if (!PageID) {
            PageID = "1";
        }
        if (!PageSize) {
            PageSize = "20";
        }
        if (!SearchString) {
            SearchString = "";
        }
        if (!IncludePublicAlbum) {
            IncludePublicAlbum = "0";
        }
        if (!ExcludeMediaAlbum) {
            ExcludeMediaAlbum = "0";
        }
        if (!GlobalLocation) {
            GlobalLocation = "0";
        }
        if (!Longitude) {
            Longitude = "";
            Latitude = "";
        }
        if (!CityID) {
            CityID = "0";
            LocalityID = "0";
        }
        $http.get("/workplace/GetAllAlbums?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName +
            "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum +
            "&ExcludeMediaAlbum=" + ExcludeMediaAlbum + "&Longitude=" + Longitude + "&Latitude=" + Latitude + "&GlobalLocation=" + GlobalLocation + "&CityID=" + CityID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
                if (AlbumMode == "1") {
                    if (AlbumTypeID == "1") {
                        $scope.AlbumDetails = response.data._AlbumDetails;
                    }
                    else {
                        if (PageID == "1") {
                            $scope.SavedItemDetails = response.data._AlbumDetails;
                        }
                        else {
                            $scope.SavedItemDetails = $scope.SavedItemDetails.concat(response.data._AlbumDetails);
                            if (ExcludeMediaAlbum == "1") {
                                $scope.PageNoMusicPriPlaylist = response.data._AlbumDetails[0].PageNo;
                            }
                        }
                    }
                }
                else if (AlbumMode == "2") {
                    if (AlbumTypeID == "1") {
                        $scope.PhotosOfYou = response.data._AllPhotosAndUploads;
                    }
                    else {
                        if (PageID == "1") {
                            $scope.SavedItemRecents = response.data._AllPhotosAndUploads;
                        }
                        else {
                            $scope.SavedItemRecents = $scope.SavedItemRecents.concat(response.data._AllPhotosAndUploads);
                        }
                    }
                }
                else if (AlbumMode == "4") {
                    if (AlbumTypeID == "1") {
                        $scope.GetAllAlbumsSingle = response.data;
                        if (response.data._AlbumDetails.length > 0) {

                            setTimeout(function () {
                                $(".tabs").tabs();

                                $("#upload_albums_tab_viewscreen").modal("open");
                                if (AlbumID == "0") {
                                    $(".FeedBack_OfAlbum").addClass("hide-im");
                                }
                                else {
                                    $(".FeedBack_OfAlbum").removeClass("hide-im");
                                }
                            }, 3000)
                        }
                        else {
                            $("#upload_albums_tab_viewscreen").modal("close");
                        }
                    }
                    else {
                        if (PageID == "1") {
                            $scope.GetAllCollectionSingle = response.data;
                        }
                        else {
                            $scope.GetAllCollectionSingle._AllPhotosAndUploads = $scope.GetAllCollectionSingle._AllPhotosAndUploads.concat(response.data._AllPhotosAndUploads);
                        }
                    }
                }
                $(".CreateNewPlayListShowHide").removeClass("hide");
                $(".ShowHideAddDiv").removeClass("hide");

            })
    }
    function Homes_crm_get_feed_album_types(AlbumTypeID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_get_feed_album_types",
            data: { AlbumTypeID: AlbumTypeID },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    Line1 = "Add to new " + response[response.length - 1].AlbumTypes + " Collection";
                    $(".TypeofMovedItem").html(Line1);
                    Line2 = "Create  a new private " + response[response.length - 1].AlbumTypes + " Collection";
                    $(".TypeofMovedItemDes").html(Line2);
                    Line3 = "New " + response[response.length - 1].AlbumTypes;
                    Line4 = "Who can see this " + response[response.length - 1].AlbumTypes;
                    Line5 = "Who can add to this " + response[response.length - 1].AlbumTypes;
                    Line6 = response[response.length - 1].AlbumTypes + " Name";
                    $("#CollectionSavedName").attr("placeholder", Line6);
                    $(".CollectionHeaderLine").html(Line3);
                    $(".PrivacyLine").html(Line4);
                    $(".ContributorLine").html(Line5);

                }
            }
        });
    }
    $(document).on('click', '.listingtrread-more', function () {

        $(this).closest(".showelement").removeClass("fisttwo_ele");
        $(this).addClass("listingtrread-more_for_add");
        $(this).removeClass("listingtrread-more");
        $(this).closest(".showelement").css("height", "auto");
        $(this).closest(".arrow_sec").css("transform", "rotate(-180deg)");

    });
    $(document).on('click', '.listingtrread-more_for_add', function () {
        $(this).closest(".arrow_sec").css("transform", "rotate(0deg)");
        $(this).closest(".showelement").css("height", "300px");
        $(this).closest(".showelement").addClass("fisttwo_ele");
        $(this).addClass("listingtrread-more");
        $(this).removeClass("listingtrread-more_for_add");
    });
    $(function () {
        $('.scroll_btn_click').on('click', function () {
            var divid = $(this).attr('divid');
            $('.click_div').removeClass("mh100px");
            $('.' + divid).addClass("mh100px");

        });
    });
    $(document).on("click", ".BindAmenitiesMap", function () {
        var valis = $(this).attr("valis");
        var Mode = $(this).attr("Mode");
        $scope.IconType = Mode;
        search_types(valis);
        $(".Esse_List").addClass("onoff_switch");
        //initMap();
    });
    function search_types(type) {
        $scope.SearchType = type;
        var pyrmont1 = new google.maps.LatLng(RecentLat, RecentLong);
        var icon = "https://www.oxyzenhomes.com/images/" + type + ".png";
        $scope.Esse_Icon = icon;
        ss(5000);
        function ss(rad) {
            var request = {
                location: pyrmont1,
                radius: rad,
                types: [type] //e.g. school, restaurant,bank,bar,city_hall,gym,night_club,park,zoo
            };

            var service = new google.maps.places.PlacesService(map);
            service.search(request, function (results, status) {
                if (results.length == 0) {
                    ss(50000);
                }
                //   map.setZoom(16);
                if (status == google.maps.places.PlacesServiceStatus.OK) {
                    //$scope.$apply(function () {
                    //    $scope.Maptypes = results;
                    //});
                    $scope.Maptypes = results;
                    $(".LocationEssentialShowHide").removeClass("hide");
                    var Placeid = [];
                    var Icon = [];
                    var LocationNames = [];
                    $.each(results, function (i) {
                        Placeid.push(results[i].place_id);
                        Icon.push(results[i].icon);
                        LocationNames.push(results[i].name);
                        $scope.ode_Insert_Saved_Locations(results[i].place_id);
                    })
                    Placeid = Placeid.join(",");
                    Icon = Icon.join(",");
                    LocationNames = LocationNames.join(",");
                    $scope.ode_get_location_distances(Placeid, Icon, LocationNames, RecentLat, RecentLong);

                }
            });
        }
        $(".gmnoprint").last().css("position", "relative");
    }
    $scope.ode_Insert_Saved_Locations = function (Place_ID) {
        $http.get("/workplace/ode_Insert_Saved_Locations?Place_ID=" + Place_ID).then(function mySuccess(response) {
        });
    }
    $scope.ode_get_location_distances = function (PlaceIDs, Icon, LocationNames, Lat, lng) {
        LocationNames = LocationNames.replace(/'/g, "");
        $.ajax({
            type: "GET",
            url: "/workplace/ode_get_location_distances",
            data: { PlaceIDs: PlaceIDs, Icon: Icon, LocationNames: LocationNames, Lat: Lat, lng: lng, },
            async: false,
            success: function (response) {
                $scope.MapRecord = $.parseJSON(response.ActionResult.result).table;
                BindIDMap("DefaultMapShow");
                $.each($scope.MapRecord, function (i) {
                    var index = $scope.MapRecord.findIndex(x => x.place_id == $scope.Maptypes[i].place_id);
                    if (index != "-1") {
                        createMarker($scope.Maptypes[i], $scope.Esse_Icon);
                    }
                })
            }
        });
    }
    function createMarker(place, icon) {
        var placeLoc = place.geometry.location;
        const marker = new google.maps.Marker({
            map: map,
            position: placeLoc,
            icon: icon,
            visible: true,
            title: place.name
        });
        google.maps.event.addListener(marker, 'click', function () {
            var infowindow = new google.maps.InfoWindow({
                content: "<b>Name:" + place.name + "<br><b>Address:" + place.vicinity + "<br><b>Rating:" + place.rating
                //infowindow.setContent("<b>Name:" + place.name + "<br><b>Address:" + place.vicinity + "<br><b>Rating:" + place.rating);
            });
            infowindow.open(map, marker);

        });
    }
    $("#SeeAllProjBuyRentList").scroll(function () {
        if (!$(".ForProjBuySeeAll").hasClass("hide")) {
            var ele = $(".ForProjBuySeeAll").find(".ViewModify").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $("#SeeAllProjBuyRentList").height()) {
                    $("body").addClass("bottomloader");
                    var PageNo = $scope.ProjectBuySearch.pageno;
                    var Search_ID = $scope.ProjectBuySearch.Search_ID;
                    PageNo = parseInt(PageNo) + 1;

                    if (refreshsuggested == 0) {
                        refreshsuggested = 1;
                        ProjectBuyListing(PageNo, "5", "", "4", "SearchAgain", Search_ID, "", "")
                    }
                    $("body").addClass("bottomloader");
                }
                $("body").addClass("bottomloader");
            }
        }
        if ($(".ForProjBuySeeAll").hasClass("hide")) {
            var ele = $(".ForProjRentSeeAll").find(".ViewModify").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $("#SeeAllProjBuyRentList").height()) {
                    $("body").addClass("bottomloader");
                    var PageNo = $scope.ProjectRentSearch.pageno;
                    var Search_ID = $scope.ProjectRentSearch.Search_ID;
                    PageNo = parseInt(PageNo) + 1;

                    if (refreshsuggested == 0) {
                        refreshsuggested = 1;
                        ProjectRentListing(PageNo, "5", "", "4", "SearchAgain", Search_ID)
                    }
                    $("body").addClass("bottomloader");
                }
                $("body").addClass("bottomloader");
            }
        }
    })
    $("#SeeAllProjByDev").scroll(function () {
        var ele = $(".SeeallByDevDiv").find(".ViewModify").last();
        if (ele.length > 0) {
            var pos = $(ele)[0].getBoundingClientRect();

            if (parseFloat(pos.top) <= $("#SeeAllProjByDev").height()) {
                $("body").addClass("bottomloader");
                var PageNo = $scope.MoreDevProj.pageno;
                var Search_ID = $scope.MoreDevProj.Search_ID;
                PageNo = parseInt(PageNo) + 1;

                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    MoreProjectListDev(PageNo, "5", "", "SearchAgain", Search_ID);
                }
                $("body").addClass("bottomloader");
            }
            $("body").addClass("bottomloader");
        }

    })
    $("#SeeAllSimilarProj").scroll(function () {
        var ele = $(".SeeAllSimilar").find(".ViewModify").last();
        if (ele.length > 0) {
            var pos = $(ele)[0].getBoundingClientRect();

            if (parseFloat(pos.top) <= $("#SeeAllSimilarProj").height()) {
                $("body").addClass("bottomloader");
                var PageNo = $scope.SimilarProj.pageno;
                var Search_ID = $scope.SimilarProj.Search_ID;
                PageNo = parseInt(PageNo) + 1;

                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    SimilarProjectList(PageNo, "5", "", "SearchAgain", Search_ID);
                }
                $("body").addClass("bottomloader");
            }
            $("body").addClass("bottomloader");
        }

    })
    $("#SeeAllSaleProp").scroll(function () {
        var ele = $(".SeeAllSalePropDiv").find(".ViewModify").last();
        if (ele.length > 0) {
            var pos = $(ele)[0].getBoundingClientRect();

            if (parseFloat(pos.top) <= $("#SeeAllSaleProp").height()) {
                $("body").addClass("bottomloader");
                var PageNo = $scope.SalePropList.pageno;
                var Search_ID = $scope.SalePropList.Search_ID;
                PageNo = parseInt(PageNo) + 1;

                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    SalePropertiesListing(PageNo, "5", "", "4", "SearchAgain", Search_ID)
                }
                $("body").addClass("bottomloader");
            }
            $("body").addClass("bottomloader");
        }

    })
    $("#Project_Videos").scroll(function () {
        if (PRefreshVideo == 0) {
            var ele = $("#ProjectVideos").find(".mypost").last();

            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $("#Project_Videos").height()) {
                    var inputlength = $("#ProjectVideos").find(".SearchID").length;
                    var SearchID = $("#ProjectVideos").find(".SearchID")[inputlength - 1];
                    SearchID = $(SearchID).val();
                    var pageno = $("#ProjectVideos").find(".PageNo")[inputlength - 1];
                    pageno = $(pageno).val();
                    pageno = parseInt(pageno) + 1;


                    PRefreshVideo = 1;
                    var FeedChannelID = $("#ProjectVideos").attr("FeedChannelID");
                    GetAllVideos(FeedChannelID, pageno);

                    $("body").removeClass("bottomloader");
                }
                $("body").removeClass("bottomloader");
            }
        }
    })

});