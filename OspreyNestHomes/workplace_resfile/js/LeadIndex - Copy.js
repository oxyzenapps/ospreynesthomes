var ChatMessageChannel = "";
var pubnub_FeedChannelID = "";
var today = new Date();
var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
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
Date.prototype.addHours = function (h) {
    this.setTime(this.getTime() + (h * 60 * 60 * 1000));
    return this;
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

var app = angular.module("LeadIndex", ['angular.filter']).config([
    '$compileProvider',
    function ($compileProvider) {
        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|tel|ftp|mailto|chrome-extension|intent):/);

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
var refreshsuggested = 0;
var FilerValues = 0;
app.controller("LeadIndexChannel", function ($scope, $http, $timeout, $filter, $compile, LeadIndexFactory, $rootScope) {
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    $scope.Currency_Symbol = "₹";
    $scope.DashboardName = "Pipeline";
    $scope.EntryMode = "Direct Mode";

    $scope.AgencyFeedChannelID = "0";
    $scope.AgencyContactFeedChannelID = "0";
    $scope.selectedOption = 1;
    $scope.main_model = {};
    $scope.LeadProjects = [];
    $scope.main_model.lead_hot = false;
    $scope.main_model.lead_active = false;
    $scope.main_model.lead_inactive = false;
    $scope.main_model.lead_won = false;
    $scope.main_model.lead_interested = false;
    $scope.main_model.lead_reassign = false;
    $scope.main_model.PipelineThreshold1 = "0";
    $scope.main_model.PipelineThreshold2 = "100";
    $scope.LogUserDetail = { ContactID: "", AgencyID: "", DevelperID: "", EntityFeedChannelID: "", LoginFeedChannelID: "" };
    function LoginUserDetails() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetLoginUserDetail",
            data: {},
            async: false,
            success: function (response) {
                //ContactID: "APL-5"
                //EntityID: "IND-MUM-00002"
                //EntityTypeID: "2"
                if (response.ContactID == "" || response.ContactID == undefined || response.ContactID == null) {
                    setTimeout(function () {
                        $("#Model_Welcome").modal("open");
                    }, 100);

                    $(".LoginClose").addClass("hide");
                    //setTimeout(function () {
                    //    $("#UserLoginPopup").modal("open");
                    //}, 100);
                }
                else {

                    $scope.LogUserDetail.ContactID = response.ContactID;
                    $scope.LogUserDetail.EntityFeedChannelID = response.EntityFeedChannelID;
                    $scope.LogUserDetail.LoginFeedChannelID = response.LoginFeedChannelID;
                    if (response.EntityTypeID == "2") {
                        $scope.LogUserDetail.AgencyID = response.EntityID;
                    }
                    else if (response.EntityTypeID == "1") {
                        $scope.LogUserDetail.DevelperID = response.EntityID;
                    }
                    if (response._ListLoginInfo.length > 0) {
                        $scope.LogUserDetail.LoginName = response._ListLoginInfo[0].name;
                        $scope.LogUserDetail.LoginLogo = response._ListLoginInfo[0].image;
                        $scope.LogUserDetail.LoginMobile = response._ListLoginInfo[0].mobile;
                    }
                }
            }
        })
    }
    LoginUserDetails();
    $(document).on("click", "#LogOut", function () {
        localStorage.clear();
        Logout();
    });
    function Logout() {
        $.ajax({
            type: "POST",
            url: "/workplace/DeleteCookies",
            async: false,
            success: function () {
                window.location.reload();
                //window.location.href = "/workplace/GrapevineLogin?type=backtologin";
            }
        });
    }
    const isWebView = agent.includes('wv');
    var IsBrowser = false;
  
    var userAgent;
    //Useragent detection from http://stackoverflow.com/questions/21741841/detecting-ios-android-operating-system
    function getMobileOperatingSystem() {
         userAgent = navigator.userAgent || navigator.vendor || window.opera;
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
      getMobileOperatingSystem();
    var LoggedIn = 0;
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
                                var loginInfo = response.loginInfo;
                                if (loginInfo[0].name != "") {
                                    LoggedIn = 1;
                                    window.location.reload();
                                }
                                else {
                                    setTimeout(run, 1000);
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
        var add = 1, max = 12 - add;   // 12 is the min safe number Math.random() can generate without it starting to pad the end with zeros.   

        if (n > max) {
            return generate(max) + generate(n - max);
        }

        max = Math.pow(10, n + add);
        var min = max / 10; // Math.pow(10, n) basically
        var number = Math.floor(Math.random() * (max - min + 1)) + min;

        return ("" + number).substring(add);
    }
    function TrueCallerCheck() {
        if (!$scope.LogUserDetail.LoginFeedChannelID) {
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
    $scope.ContinueByTrueCaller = function () {
        var val = TrueCallerCheck();
    }
    loadGoogleChartsAPI();
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        var GoogleApiKey = $("#GoogleApiKey").val();

        script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000&callback=initialize";
        script.type = "text/javascript";
        document.getElementsByTagName("head")[0].appendChild(script);
    }
    var From = urlParam("From");
    if (From == "RealState") {
        var AgencyFeedChannelID = urlParam("AgencyFeedChannelID");
        var AgencyContactFeedChannelID = urlParam("AgencyContactFeedChannelID");
        $scope.AgencyFeedChannelID = AgencyFeedChannelID;
        $scope.AgencyContactFeedChannelID = AgencyContactFeedChannelID;
        $scope.EntryMode = "Channel Partner Mode";
    }
    $scope.Search_Text_Base_Project = function () {
        var txtProjectSearch = $scope.main_model.txtProjectSearch;
        $scope.GetProjectLeadRecord(txtProjectSearch, "0", "", "1", "20", "0", "");
    }

    $scope.GetProjectLeadRecord = function (search,
        city_id, PeriodType, PageID, PageSize, ProjectID, From) {


        var applicant_id = $scope.LogUserDetail.ContactID,
            agency = $scope.LogUserDetail.AgencyID,
            developer = $scope.LogUserDetail.DevelperID,
            EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID,
            LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var date = $scope.main_model.Filter_Leads_Date;
        var date1 = $scope.main_model.Filter_Leads_Date1;
        var source = $scope.main_model.Filter_Project_SourceName;
        var leadtagvalue = $scope.main_model.Filter_Project_Project_ID;
        var locality_id = $scope.main_model.Filter_Project_LocationID;
        var project_typeid = $scope.main_model.Filter_Project_Project_TypeID;
        var associate_id = $scope.main_model.Filter_Project_AssociateID;
        var AssociateFeedChannelID = $scope.main_model.Filter_Project_AssociateFeedChannelID;
        var campaignId = $scope.main_model.Filter_Project_CampaignID;
        var mediaid = $scope.main_model.Filter_Project_MediaID;
        var PipelineThreshold1 = $scope.main_model.PipelineThreshold1;
        var PipelineThreshold2 = $scope.main_model.PipelineThreshold2;
        var StageID = $scope.main_model.Filter_Project_StageID;
        var StatusID = $scope.main_model.Filter_StatusID;
        var AgencyFeedChannelID = $scope.AgencyFeedChannelID;
        var AgencyContactFeedChannelID = "0";
        if ($scope.EntryMode == "Channel Partner Mode") {
            LoginFeedChannelID = "0";
            //EntityFeedChannelID = "0";
            //AgencyFeedChannelID = $scope.AgencyFeedChannelID;
            AgencyContactFeedChannelID = $scope.AgencyContactFeedChannelID;
            if (AgencyFeedChannelID == "0") {
                AgencyFeedChannelID = urlParam("AgencyFeedChannelID");
                AgencyContactFeedChannelID = urlParam("AgencyContactFeedChannelID");
            }
            
        }
        if ($("#Lead_Tag_customers").hasClass("open")) {
            LoginFeedChannelID = "0";
            EntityFeedChannelID = "0";
            AgencyFeedChannelID = "0";
            AgencyContactFeedChannelID = "0";
        }
        if (!StatusID) {
            StatusID = "";
        }
        if (date == undefined) {
            date = "";
        }
        if (date1 == undefined) {
            date1 = "";
        }
        if (source == undefined) {
            source = "";
        }
        if (locality_id == undefined) {
            locality_id = "";
        }
        if (associate_id == undefined) {
            associate_id = "";
        }
        if (AssociateFeedChannelID == undefined) {
            AssociateFeedChannelID = "";
        }
        if (campaignId == undefined) {
            campaignId = "";
        }
        if (mediaid == undefined) {
            mediaid = "";
        }
        //$scope.main_model.Filter_Project_StageID = "";
        if (ProjectID && ProjectID != "0") {
            leadtagvalue = ProjectID;
        }
        if (leadtagvalue == undefined) {
            leadtagvalue = "";
        }
        if (PipelineThreshold2 == undefined || PipelineThreshold2 == "0") {
            PipelineThreshold2 = "100";
        }
        LeadIndexFactory.GetProjectLead(applicant_id, search, leadtagvalue, date, date1, associate_id, project_typeid, locality_id, campaignId, mediaid,
            source, agency, developer, city_id, PeriodType, EntityFeedChannelID, AssociateFeedChannelID,
            PageID, PageSize, LoginFeedChannelID, PipelineThreshold1, PipelineThreshold2, StageID, StatusID, AgencyFeedChannelID, AgencyContactFeedChannelID).then(function mySuccess(response) {
                refreshsuggested = 0;
                var obj = $.parseJSON(response.ActionResult.result[0]);

                if (From == "Update") {
                    if ($scope.LeadProjects.length > 0) {
                        var index = $scope.LeadProjects.findIndex(x => x.leadtagvalue == ProjectID);
                        if (index != -1 && obj.length > 0) {
                            $scope.LeadProjects[index] = obj[0];
                            $scope.SingleLeadProjects = obj[0];
                        }
                    }


                }
                else if (From == "Dashboard" || From=="Notifications") {
                    $scope.SingleLeadProjects = obj[0];
                    if (From == "Notifications") {
                        var LeadThreadID = urlParam("ThreadID");
                        $scope.GetAllleadschildRecord("", ProjectID, "", "1", "", "20", LeadThreadID);
                    }
                }
                else {
                    if (PageID == "1") {
                        if ($scope.EntryMode == "Channel Partner Mode" && search != "") {
                            $scope.AddLeadProjList = obj;
                            if ($("#GrapevineCrm").hasClass("open")) {
                                $scope.SingleLeadProjects = obj[0];
                            }
                        }
                        else if ($("#GrapevineCrm").hasClass("open")) {
                            $scope.SingleLeadProjects = obj[0];
                        }
                        else {
                            $scope.LeadProjects = obj;
                            $scope.AddLeadProjList = obj;
                            if (urlParam("From") == "WorkTeam" || $("#Lead_Tag_customers").hasClass("open")) {
                                $scope.SingleLeadProjects = obj[0];
                            }
                        }
                        
                    }
                    else {
                        $scope.LeadProjects = $scope.LeadProjects.concat(obj);
                    }
                    if (obj.length > 0) {
                        $scope.LeadPageID = PageID;
                    }
                }
            });
    }

    var ProjectID = urlParam("ProjectID");
    

    $scope.GetCrmProjects = function () {
        $scope.main_model.PipelineThreshold1 = "0";
        $scope.main_model.PipelineThreshold2 = "0";
        $scope.main_model.Filter_Project_StageID = "";
        $scope.main_model.Filter_Leads_Date = "";
        $scope.main_model.Filter_Leads_Date1 = "";
        $scope.main_model.Filter_Leads_AssociateFeedChannelID = "";
        $scope.GetProjectLeadRecord("", "0", "", "1", "20", "0", "");


    }
    $scope.GetProject_WithRecord = function (Type, For) {
        var Date = $scope.main_model.crm_FromDate;
        var Date1 = $scope.main_model.crm_ToDate;
        var ProjectID = 0;
        if (Type == "Leads" || Type == "Pipeline" || Type == "Final Negotiation") {
            $scope.SingleLeadProjects = {};
            $scope.SingleLeadChildPageID = [];

            var Filter_Leads_AssociateFeedChannelID = '';
            ProjectID = this.x.leadtagvalue;
            if (For == "Project") {
                Filter_Leads_AssociateFeedChannelID = '';
            }
            else {
                Filter_Leads_AssociateFeedChannelID = this.y.associatefeedchannelid;
            }
            //$scope.main_model.Filter_Leads_Date = Date;
            //$scope.main_model.Filter_Leads_Date1 = Date1;
            //$scope.main_model.Filter_Leads_AssociateFeedChannelID = Filter_Leads_AssociateFeedChannelID;
            if (Type == "Pipeline") {
                $scope.main_model.PipelineThreshold1 = "45";
                $scope.main_model.PipelineThreshold2 = "90";
                $scope.main_model.Filter_Leads_Date = "";
                $scope.main_model.Filter_Leads_Date1 = "";
                Date = "";
                Date1 = "";
            }
            else if (Type == "Final Negotiation") {
                $scope.main_model.PipelineThreshold1 = "80";
                $scope.main_model.PipelineThreshold2 = "90";
                $scope.main_model.Filter_Leads_Date = "";
                $scope.main_model.Filter_Leads_Date1 = "";
                Date = "";
                Date1 = "";
            }
            else {
                $scope.main_model.PipelineThreshold1 = "0";
                $scope.main_model.PipelineThreshold2 = "100";
            }
            OpenLead_Quote_BookingPopups(Type, ProjectID, Filter_Leads_AssociateFeedChannelID, Date, Date1)
            //$scope.GetProjectLeadRecord("", "0", "", "1", "20", ProjectID, "Dashboard");
            //$scope.GetAllleadschildRecord("", ProjectID, "", "1", "", "20", "");
            //$("#GrapevineCrm").modal("open");
        }
        else if (Type == "Activities" || Type == "Site Visit" || Type == "Site Visit Expected") {
            ProjectID = this.x.leadtagvalue;
            var subtype = "";
            var Lead_Associate_feedchannelid = "";
            if (For == "Project") {
                Lead_Associate_feedchannelid = "";
                //if (Type == "Site Visit") {
                //    $scope.main_model.Activities_ActivitySubTypeID = ["AST-8","AST-9"];
                //    subtype = "AST-8,AST-9";
                //}
            }
            else {
                Lead_Associate_feedchannelid = this.y.associatefeedchannelid;
                //if (Type == "Site Visit") {
                //    $scope.main_model.Activities_ActivitySubTypeID = ["AST-8", "AST-9"];
                //    subtype = "AST-8,AST-9";
                //}
            }

            OpenLead_Quote_BookingPopups(Type, ProjectID, Lead_Associate_feedchannelid, Date, Date1);

            //$scope.main_model.Lead_Lists_Project_ID = ProjectID;
            //$scope.main_model.Lead_Associate_feedchannelid = [];
            //$scope.main_model.Lead_Associate_feedchannelid.push(Lead_Associate_feedchannelid);
            //$scope.main_model.Activities_Fromdate = Date;
            //$scope.main_model.Activities_Todate = Date1;

            //$scope.main_model.Activities_Level = 1;

            //$scope.crm_get_lead_activity_project("1", ProjectID);
            //$scope.main_model.Activities_Level = 2;
            ////$scope.crm_get_lead_activity_project("1", ProjectID);
            ////if (For == "Associates") {
            ////    $scope.main_model.Activities_Level = 1;

            ////    $scope.crm_get_lead_activity_project("1", ProjectID);
            ////    $scope.main_model.Activities_Level = 2;

            ////    $scope.main_model.Activity_Project_ID = ProjectID;
            ////    //$scope.crm_get_lead_activity_project("1", ProjectID);
            ////    $("#page2").modal("open");
            ////}
            ////else {
            ////    $("#page2").modal("open");
            ////}
            //$("#page2").modal("open");
            ////setTimeout(function run() {
            ////    var val = $scope.List_Activities_Customers;
            ////    var Level = $scope.List_Activities_Customers_Level;
            ////    if ((val != undefined && val.length > 0) && (Level != undefined && Level =="2")) {
            //        $scope.main_model.Lead_Activity_View_chk = false;
            //        $scope.List_Activities_Customers_Level = "0";
            //        $scope.main_model.Activity_Project_ID = ProjectID;
            //        $scope.main_model.CRMActivity_FromDate = Date;
            //        $scope.main_model.CRMActivity_Todate = Date1;
            //        $scope.main_model.CRMActivity_AssociateFeedChannelID = Lead_Associate_feedchannelid;
            //        $(".Lead_Activity_View_chk").prop("checked", false);
            //        $scope.Lead_Activity_View(false,subtype);
            ////    }
            ////    else {
            ////        setTimeout(run, 100);
            ////    }
            ////}, 100)


        }
        else if (Type == "Quotations") {
            $scope.GetQuotesFilterValues();
            var Lead_Associate_feedchannelid = 0;
            ProjectID = this.x.leadtagvalue;
            if (For == "Project") {
                Lead_Associate_feedchannelid = 0;
            }
            else {
                Lead_Associate_feedchannelid = this.y.associatefeedchannelid;
            }
            OpenLead_Quote_BookingPopups(Type, ProjectID, Lead_Associate_feedchannelid, Date, Date1);
            //$scope.main_model.Quote_ProjectID = ProjectID;
            //$scope.main_model.Lead_Lists_Project_ID = ProjectID;
            //$scope.main_model.Lead_Associate_feedchannelid = Lead_Associate_feedchannelid;
            //$scope.crm_get_lead_quotes(ProjectID);
            //$("#projectquotation").modal("open");

        }
        else if (Type == "Bookings") {
            ProjectID = this.x.leadtagvalue;
            var AssociateFeedChannelID = "";
            if (For == "Project") {
                AssociateFeedChannelID = 0;
            }
            else {
                AssociateFeedChannelID = this.y.associatefeedchannelid;
            }
            OpenLead_Quote_BookingPopups(Type, ProjectID, AssociateFeedChannelID, "", "");
            //$scope.main_model.BookingAssociateFeedChannelID = 0;
            //$scope.re_get_Sales_bookings("1", "20", ProjectID);
            //$scope.main_model.BookingAssociateFeedChannelID = AssociateFeedChannelID;
            //$scope.main_model.Get_Booking_ProjectID = ProjectID;
            //$scope.re_get_Sales_bookings("1", "20", ProjectID);
            //$scope.re_get_BookingStatus('0');
            //$scope.re_get_LoanStatus('0');
            //$scope.show_Relationships();
            //$("#postbookingListing").modal("open");
        }
    }

    function OpenLead_Quote_BookingPopups(Type, ProjectID, AssociateFeedChannelID, Date, Date1) {
        if (Type == "Leads" || Type == "Pipeline" || Type == "Final Negotiation") {
            $scope.main_model.Filter_Leads_Date = Date;
            $scope.main_model.Filter_Leads_Date1 = Date1;
            $scope.main_model.Filter_Leads_AssociateFeedChannelID = AssociateFeedChannelID;
            $scope.GetProjectLeadRecord("", "0", "", "1", "20", ProjectID, "Dashboard");
            $scope.GetAllleadschildRecord("", ProjectID, "", "1", "", "20", "");
            $("#GrapevineCrm").modal("open");
        }
        else if (Type == "Quotations") {
            $scope.main_model.Quote_ProjectID = ProjectID;
            $scope.main_model.Lead_Lists_Project_ID = ProjectID;
            $scope.main_model.Leads_Quotes_Date = Date;
            $scope.main_model.Leads_Quotes_Date1 = Date1;
            $scope.main_model.Lead_Associate_feedchannelid = AssociateFeedChannelID;
            $scope.crm_get_lead_quotes(ProjectID);
            $("#projectquotation").modal("open");
        }
        else if (Type == "Bookings") {
            $scope.main_model.BookingAssociateFeedChannelID = 0;
            $scope.re_get_Sales_bookings("1", "20", ProjectID);
            $scope.main_model.BookingAssociateFeedChannelID = AssociateFeedChannelID;
            $scope.main_model.Get_Booking_ProjectID = ProjectID;
            $scope.re_get_Sales_bookings("1", "20", ProjectID);
            $scope.re_get_BookingStatus('0');
            $scope.re_get_LoanStatus('0');
            $scope.show_Relationships();
            $("#postbookingListing").modal("open");
        }
        else if (Type == "Activities" || Type == "Site Visit" || Type == "Site Visit Expected" || Type == "Completed Visits" || Type == "Revisits" || Type == "ShortListed" || Type == "Calls") {
            var subtype = "";
            var statusID = "";
            if (Type == "Site Visit" || Type == "Site Visit Expected") {
                $scope.main_model.Activities_ActivitySubTypeID = ["AST-8", "AST-9"];
                subtype = "AST-8,AST-9";
                if (Type == "Site Visit Expected") {
                    statusID = "AS-1,AS-2,AS-6";
                }
                else {
                    statusID = "AS-3,AS-4";
                }
            }
            else if (Type == "Completed Visits") {
                $scope.main_model.Activities_ActivitySubTypeID = ["AST-8", "AST-9"];
                $scope.main_model.CRMActivitystatusID = ["AS-3", "AS-4"];
                statusID = "AS-3,AS-4";
                subtype = "AST-8,AST-9";
            }
            else if (Type == "Revisits") {
                $scope.main_model.Activities_ActivitySubTypeID = ["AST-9"];
                $scope.main_model.CRMActivitystatusID = [];
                subtype = "AST-8,AST-9";
                statusID = "";
            }
            else if (Type == "ShortListed") {
                $scope.main_model.Activities_ActivitySubTypeID = ["AST-8", "AST-9"];
                $scope.main_model.CRMActivitystatusID = [];
                subtype = "AST-8,AST-9";
                statusID = "";
            }
            else if (Type == "Calls") {
                $scope.main_model.Activities_ActivitySubTypeID = ["AST-2"];
                $scope.main_model.CRMActivitystatusID = [];
                subtype = "AST-2";
                statusID = "";
            }

            $scope.main_model.Lead_Lists_Project_ID = ProjectID;
            $scope.main_model.Lead_Associate_feedchannelid = [];
            $scope.main_model.Lead_Associate_feedchannelid.push(AssociateFeedChannelID);
            $scope.main_model.Activities_Fromdate = Date;
            $scope.main_model.Activities_Todate = Date1;

            $scope.main_model.Activities_Level = 1;

            $scope.crm_get_lead_activity_project("1", ProjectID);
            $scope.main_model.Activities_Level = 2;
            if (Type == "ShortListed") {
                $scope.main_model.LeadTagValue = ProjectID;
                $scope.main_model.AssociateFeedChannelID = AssociateFeedChannelID;
                $scope.main_model.Date1 = Date;
                $scope.main_model.Date2 = Date1;
                $scope.main_model.SaveShortlist_Action = "Get On Project Associate";
                $("#Project_Shortlisted_Activities").modal("open");
                $scope.crm_insert_lead_activity_shortlisted_assets();
            }
            else {
                $("#page2").modal("open");
                $scope.main_model.Lead_Activity_View_chk = false;
                $scope.List_Activities_Customers_Level = "0";
                $scope.main_model.Activity_Project_ID = ProjectID;
                $scope.main_model.CRMActivity_FromDate = Date;
                $scope.main_model.CRMActivity_Todate = Date1;
                $scope.main_model.CRMActivity_AssociateFeedChannelID = AssociateFeedChannelID;
                $(".Lead_Activity_View_chk").prop("checked", false);
                $scope.Lead_Activity_View(false, subtype, statusID);
            }
            

            
        }
    }

    $scope.GetProject_WithLeads_FromDashboard = function (From) {

        var ProjectID = this.x.leadtagvalue;
        $scope.SingleLeadProjects = {};
        $scope.SingleLeadChildPageID = [];
        if (From == "Dashboard") {
            $scope.main_model.Filter_Leads_AssociateFeedChannelID = this.y.associatefeedchannelid;
            var Date = $scope.main_model.crm_FromDate;
            var Date1 = $scope.main_model.crm_ToDate;
            $scope.main_model.Filter_Leads_Date = Date;
            $scope.main_model.Filter_Leads_Date1 = Date1;
        }
        $scope.GetProjectLeadRecord("", "0", "", "1", "20", ProjectID, "Dashboard");
        $scope.GetAllleadschildRecord("", ProjectID, "", "1", "", "20", "");
        $("#GrapevineCrm").modal("open");

    }

    $scope.RefreshPage = function () {
        window.location.reload();
    }
    $scope.Show_crm_projectPipeline = function (search, type) {
        $scope.DashboardName = type;
        var LoginID = $scope.LogUserDetail.ContactID;
        var agency_id = $scope.LogUserDetail.AgencyID;
        var developer_id = $scope.LogUserDetail.DevelperID;
        var date = "";
        var date1 = "";
        var Leadtagvalue = "";
        var associateID = "";
        var projecttypeID = "";
        var stage = "";
        var status = "";
        var City_ID = "";
        var Locality_Id = "";
        var CampaignId = "";
        var Mediaid = "";
        var Source = "";
        var PipelineThreshold1 = "0";
        var PipelineThreshold2 = "100";
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var AssociateFeedChannelID = "0";
        if (type == "Pipeline") {
            PipelineThreshold1 = "45";
            PipelineThreshold2 = "90";

        }
        else if (type == "Upcoming Asset Inspection") {
            PipelineThreshold1 = "45";
            PipelineThreshold2 = "60";
            stage = "LTS5,LTS16";
        }
        else if (type == "Assets Inspection") {
            PipelineThreshold1 = "50";
            PipelineThreshold2 = "70";
        }
        else if (type == "Final Negotiation") {
            PipelineThreshold1 = "80";
            PipelineThreshold2 = "90";
        }
        $scope.Crm_Pipeline_Record = [];
        $scope.main_model.PipelineThreshold1 = PipelineThreshold1;
        $scope.main_model.PipelineThreshold2 = PipelineThreshold2;
        $scope.main_model.Filter_Leads_StageID = stage;
        $scope.main_model.Filter_Project_StageID = stage;
        LeadIndexFactory.Show_crm_projectPipeline(date, date1, Leadtagvalue, associateID,
            projecttypeID, stage, status, City_ID, Locality_Id, CampaignId, Mediaid, Source, search,
            PipelineThreshold1, PipelineThreshold2, LoginFeedChannelID, EntityFeedChannelID, AssociateFeedChannelID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                $scope.Crm_Pipeline_Record = obj;
            });
    }
    //$scope.Show_crm_projectPipeline("");

    $("#Scroll_Parent_Leads").scroll(function (e) {
        var windowheight = $(this).height();

        var documentheight = $("#presale_leads").height();
        var scrolltop = $(this).scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            if ($("#presale_leads").hasClass("active")) {
                var PageNo = $scope.LeadPageID;
                PageNo = parseInt(PageNo) + 1;
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    $("#toast-container").show();
                    M.toast({ html: "loading" }, 1000);
                    setTimeout(function () {
                        $("#toast-container").hide();
                    }, 1000)
                    $scope.GetProjectLeadRecord("", "0", "", PageNo, "20");
                }
            }
            else if ($("#presale_list").hasClass("active")) {
                var PageNo = $scope.Leads_Lists.PageID;
                PageNo = parseInt(PageNo) + 1;
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    $("#toast-container").show();
                    M.toast({ html: "loading" }, 1000);
                    setTimeout(function () {
                        $("#toast-container").hide();
                    }, 1000)
                    $scope.ShowLists(PageNo, "10");
                }
            }


        } else {

        }
    });

    $("#GrapevineCrm").scroll(function (e) {
        var windowheight = $(this).height();

        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $(this).scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {

            var PageNo = $scope.SingleLeadChildPageID;
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                $("#toast-container").show();
                M.toast({ html: "loading" }, 1000);
                setTimeout(function () {
                    $("#toast-container").hide();
                }, 1000);
                $scope.Refresh_Child_Leads(PageNo, "");


            }

        } else {

        }
    });

    $scope.get_single_project_leads = function () {
        $scope.SingleLeadProjects = this.x;
        var ProjectID=this.x.leadtagvalue;
        if ($scope.Filter_Leads_Projects) {
            for (var i = 0; i < $scope.Filter_Leads_Projects.length; i++) {

                $scope.Filter_Leads_Projects[i].status = false;
            }
            var index = $scope.Filter_Leads_Projects.findIndex(x => x.projectid == ProjectID);
            $scope.Filter_Leads_Projects[index].status = true;
          
            
        }
        var StatusID = "";
        if ($(".WonProjects").hasClass("active")) {
            StatusID = $scope.main_model.Filter_StatusID;
        }
        //GetAllleadschildRecord(status, Leadtagvalue, search_text, PageID, city_id, PageSize)
        $scope.GetAllleadschildRecord(StatusID, this.x.leadtagvalue, "", "1", "", "20", "", "");
        $("#GrapevineCrm").modal("open");
    }
    $("#Lead_Tag_customers").scroll(function (e) {
        if ($("#Tags_tab").hasClass("active")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".modal-content").height();
            var scrolltop = $(this).scrollTop();
            var x = windowheight + scrolltop + 5;
            if (x == documentheight || x > documentheight) {
                var PageNo = 1;
                if ($scope.SingleLeadChildPageID) {
                    PageNo = $scope.SingleLeadChildPageID;
                    PageNo = parseInt(PageNo) + 1;
                }

                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    $("#toast-container").show();
                    M.toast({ html: "loading" }, 1000);
                    setTimeout(function () {
                        $("#toast-container").hide();
                    }, 1000);
                    var Project_ID = $scope.main_model.Lead_Project_ID;
                    if (!Project_ID) {
                        Project_ID = "0";
                    }
                    $scope.Tag_Lead("", Project_ID, PageNo);
                }

            } else {

            }
        }
    });
    $scope.Tag_Lead = function (StatusID, ProjectID,PageNo) {
        $scope.GetAllleadschildRecord(StatusID, ProjectID, "", PageNo, "", "20", "", "");
    }
    $scope.Open_Single_Child_Lead = function () {
        $scope.SingleChildLeadProjects = this.x;
        var Government_ID="0"
        GetChildLeadDetails(Government_ID);
    }
    function GetChildLeadDetails(Government_ID) {
        if (!Government_ID)
        {
            Government_ID = "0";
        }
        //$scope.ShowLeadTabsRecord('Quotes');
        $scope.ShowLeadTabsRecord('Overview');
        //$scope.ShowLeadTabsRecord('History');
        //$scope.ShowLeadTabsRecord('Activities');
        Crm_Get_All_Address($scope.SingleChildLeadProjects.feedchannelid);
        GetDocumentUser($scope.SingleChildLeadProjects.contactid, Government_ID);
    }
    function Crm_Get_All_Address(FeedChannelID) {
        $http.get("/Home/Crm_Get_All_Address?EntityFeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.Lead_Address = response.data;
            if ($scope.Lead_Address.length > 0) {
                if ($scope.Lead_Address[0].latitude != '0' && $scope.Lead_Address[0].latitude != '' && $scope.Lead_Address[0].latitude != null) {
                    initializeMap($scope.Lead_Address[0].latitude, $scope.Lead_Address[0].Longitude);
                }
            }

        });
    }
    function GetDocumentUser(ContactID, Government_ID) {
        $http.get("/Home/GetCustomerDocumentID?ContactID=" + ContactID + "&Government_ID=" + Government_ID).then(function mySuccess(response) {
            $scope.DocLeadUser = response.data;
            $scope.IncomeTaxPAN = "0";
            $scope.AADHAR = "0";
            $scope.Passport = "0";
            $scope.DrivingLicense = "0";
            $scope.VotersID = "0";
            if ($scope.DocLeadUser.length > 0) {
                $.each($scope.DocLeadUser, function (i) {
                    if ($scope.DocLeadUser[i].Government_ID == "1") {
                        $scope.IncomeTaxPAN = "1";
                    }
                    else if ($scope.DocLeadUser[i].Government_ID == "2") {
                        $scope.AADHAR = "1";
                    }
                    else if ($scope.DocLeadUser[i].Government_ID == "3") {
                        $scope.Passport = "1";
                    }
                    else if ($scope.DocLeadUser[i].Government_ID == "4") {
                        $scope.DrivingLicense = "1";
                    }
                    else if ($scope.DocLeadUser[i].Government_ID == "5") {
                        $scope.VotersID = "1";
                    }
                });
            }
            else {
                $scope.IncomeTaxPAN = "0";
                $scope.AADHAR = "0";
                $scope.Passport = "0";
                $scope.DrivingLicense = "0";
                $scope.VotersID = "0";
            }
            
        });
    }
    $scope.EditLeadUser = function () {
        var Data = this.SingleChildLeadProjects;
        $http.get("/Home/People_Profile_Details?ContactID=" + Data.contactid + "&FeedChannelID=" + Data.feedchannelid).then(function mySuccess(response) {
            $scope.ProfileDetails = response.data;
            $(".ContactSalutationName").html($scope.ProfileDetails.salutation);
            $(".ContactCountryCodeName").html($scope.ProfileDetails.mobile_Country_Code);
            $("#ContactSalutation").find("option[value='" + $scope.ProfileDetails.salutation + "']").attr("selected", "selected");
            $("#ContactCountryCode").find("option[value='" + $scope.ProfileDetails.mobile_Country_Code + "']").attr("selected", "selected");
        });
        //$(".filterChatclearHishavKitab").addClass("disabled")
        //$(".GetAllCompany").addClass("disabled");
        $(".AddNewContact").attr("From", "LeadUser");
        
    }
    //$scope.contactCompany = function (tabtype) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/Home/AddNewCompanyContactPartial",
    //        async: false,
    //        success: function (response) {
    //            var result = $compile(response)($scope);
    //            $(".AddCompanyContact").html(" ");
    //            $(".AddCompanyContact").html(result);
    //            var From = "Pages";//Only when From Edit Page else do it blank
    //            contactcompanyModal("open", tabtype, From)
    //        }
    //    });
    //}
    function initializeMap(lat, long) {

        var mapOptions = {
            zoom: 14,
            center: new google.maps.LatLng(lat, long),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };
        var marker = new google.maps.Marker({
            map: map,
        });
        marker.Circle = new google.maps.Circle({
            center: new google.maps.LatLng(lat, long),
            radius: 100,
            map: map
        });
        setTimeout(function () {
            if (document.getElementById('LeadLocationMap') != null) {
                map2 = new google.maps.Map(document.getElementById('LeadLocationMap'),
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
        }, 3000)

    }
    function LoadChat_Message_Partial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetMessagePartial",
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Chat_Message_Partial").html(result);
            }
        })
    }
    LoadChat_Message_Partial();
    function GetFeedPopUpsPartial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetFeedPopUpsPartial",
            async: false,
            data: {},
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Feed_PopUps_Partial").html(result);
                ReturnPartial("_WatchVideos");
            }
        })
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
            }
        });
    }
    GetFeedPopUpsPartial();
    ReturnPartial("_AddressPage");
    //function AddNewCompanyContactPartial() {
    //    $.ajax({
    //        type: "GET",
    //        url: "/Home/AddNewCompanyContactPartial",
    //        data: {},
    //        async: false,
    //        success: function (response) {
    //            var result = $compile(response)($scope);
    //            $("#AddBuyers").html(result);
    //        }
    //    })
    //}
    $scope.BtnName = "CP";
    $scope.SelectionMode = function (type) {
        $scope.EntryMode = type;
        var LoginMode = "P";
        if (type == "Direct Mode") {
            $scope.BtnName = "CP";
            LoginMode = "P";
            LoginUserDetails();
            $scope.GetUserSavedPreferencesJson();
            $scope.AgencyFeedChannelID = "0";
            $scope.AgencyContactFeedChannelID = "0";
            M.toast({ html: "Welcome as Principal" }, 1000);
            setTimeout(function () {
                $("#toast-container").hide();
            }, 1000);
        }
        else {
            $scope.BtnName = "P";
            LoginMode = "CP";
            var AgencyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
            var AgencyContactFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
            //var AgencyFeedChannelID = urlParam("AgencyFeedChannelID");
            //var AgencyContactFeedChannelID = urlParam("AgencyContactFeedChannelID");
            $scope.AgencyFeedChannelID = AgencyFeedChannelID;
            $scope.AgencyContactFeedChannelID = AgencyContactFeedChannelID;
            $scope.LogUserDetail.EntityFeedChannelID = "0";
            $scope.LogUserDetail.LoginFeedChannelID = "0";
            var Data = GetUserName(AgencyFeedChannelID);
            $("#CompanyLogo").attr("src", Data.Logo);
            $("#CompanyName").html(Data.Title);
            $scope.LogUserDetail.EntityFeedChannelID = "0";
            $scope.LogUserDetail.LoginFeedChannelID = "0";
            $scope.main_model.Lead_Project_Agency_Contact = GetUserName(AgencyContactFeedChannelID).full_name;
            $scope.main_model.Lead_Project_Agency_Contact_FeedChannelID = AgencyContactFeedChannelID;

            $scope.main_model.Lead_Project_Agency = GetUserName(AgencyFeedChannelID).full_name;
            $scope.main_model.Lead_Project_Agency_FeedChannelID = AgencyFeedChannelID;
            $(".SettingDisabled").addClass("disabled-content");
            M.toast({ html: "Welcome as Channel Partner/Agency" }, 1000);
            setTimeout(function () {
                $("#toast-container").hide();
            }, 1000);
            $scope.Clear_Filter_Leads();
        }
        $scope.UDF_DateRange();
        $scope.crm_get_lead_channelpartners_principals(LoginMode, $scope.LogUserDetail.EntityFeedChannelID, $scope.LogUserDetail.LoginFeedChannelID, "0", "1", "", "1", "10");

    }
    $scope.ResetFilter = function () {
        $scope.Clear_Filter_Leads();
        $scope.main_model.Selected_Date_Type = "Today";
        $scope.main_model.Selected_dateType = "Today";
        $scope.UDF_DateRange();
    }
    //AddNewCompanyContactPartial();
    var openPop = urlParam("OpenPop");
    $scope.TagCompany = 0;
    $(document).ready(function () {
        if ($scope.LogUserDetail.LoginFeedChannelID != "" && $scope.LogUserDetail.LoginFeedChannelID != undefined) {
            var ProjectID = urlParam("ProjectID");
            var From = urlParam("From");
            if (From == "RealState") {
                //$("#MainTabs").tabs("select", "presale_leads");
                if (openPop == "LeadTags") {
                    setTimeout(function () {
                        $("#Lead_Tag_customers").modal("open");
                        $(".AgencyTagShowhide").addClass("hide");
                        $(".AgencyTagDisabled").addClass("disabled-content");
                        $scope.Insert_feed_TaglogUsers("Get", $scope.LogUserDetail.LoginFeedChannelID, $scope.AgencyFeedChannelID, "", "", "");
                    }, 1000);
                    $scope.bind_CountryCode("TagsCust");
                }
                else if (openPop == "Booking") {
                    if (urlParam("Mode") == "Personal") {
                        $scope.LeadFeedChannelID = urlParam("AgencyContactFeedChannelID");
                        $scope.AgencyFeedChannelID = "0";
                        $scope.AgencyContactFeedChannelID = "0";
                        $scope.LogUserDetail.EntityFeedChannelID = "0";
                        $scope.LogUserDetail.LoginFeedChannelID = "0";
                    }
                    else {
                        $scope.LeadFeedChannelID = "0";
                    }
                    $(".BookingDisabled").addClass("disabled-content");
                    $scope.Get_All_Bookings("", "");
                    $("[TabFor='PreSales']").removeAttr("checked").prop("checked", false);
                    $("[TabFor='PostSales']").attr("checked", "checked").prop("checked", true);
                    $("#GrapevineCrmtabs_presale").attr("style", "display:none");
                    $("#GrapevineCrmtabs_postsale").attr("style", "display:block");
                    $("#postsale_booking").attr("style", "display:block");
                    //$("#GrapevineCrmtabs_postsale").find(".tabs").tabs();
                }
                else {
                    setTimeout(function () {
                        $(".Realstate").addClass("active");
                        $(".Dashboard").removeClass("active");
                        $("#MainTabs").tabs();
                        //$("#MainTabs").tabs('updateTabIndicator');
                        $("#presale_leads").attr("style", "display:block")
                        $(".ContentDisabled").addClass("disabled-content");

                    }, 2000);
                }
                if (urlParam("Mode") != "Personal") {
                    var AgencyFeedChannelID = $scope.AgencyFeedChannelID;
                    var AgencyContactFeedChannelID = $scope.AgencyContactFeedChannelID;
                    if (AgencyFeedChannelID == undefined || AgencyFeedChannelID == "" || AgencyFeedChannelID == "0") {
                        AgencyFeedChannelID = urlParam("AgencyFeedChannelID");
                        AgencyContactFeedChannelID = urlParam("AgencyContactFeedChannelID");
                        $scope.AgencyFeedChannelID = AgencyFeedChannelID;
                        $scope.AgencyContactFeedChannelID = AgencyContactFeedChannelID;
                    }

                    $scope.main_model.Lead_Project_Agency_Contact = GetUserName(AgencyContactFeedChannelID).full_name;
                    $scope.main_model.Lead_Project_Agency_Contact_FeedChannelID = AgencyContactFeedChannelID;

                    $scope.main_model.Lead_Project_Agency = GetUserName(AgencyFeedChannelID).full_name;
                    $scope.main_model.Lead_Project_Agency_FeedChannelID = AgencyFeedChannelID;
                    $scope.TagCompany = 1;
                    var Data = GetUserName(AgencyFeedChannelID);
                    $("#CompanyLogo").attr("src", Data.Profile_Pic);
                    $("#CompanyName").html(Data.full_name);
                    $(".TagAgencyImage").attr("src", Data.Profile_Pic);
                    $(".TagAgencyName").html(Data.full_name);
                    $scope.LogUserDetail.EntityFeedChannelID = "0";
                    $scope.LogUserDetail.LoginFeedChannelID = "0";
                }
                setTimeout(function () {
                    $(".ContentDisabled").addClass("disabled-content");
                }, 2000);
            }
            else {
                $(".ContentDisabled").removeClass("disabled-content");
                setTimeout(function () {
                    if (openPop != "LeadTags") {
                        $("#WorkAsLead").modal("open");
                    }
                    //$("#GrapevineCrm").modal("open");

                }, 1000)
            }
            if (openPop == "Leads") {

                $scope.GetProjectLeadRecord("", "0", "", "1", "20", ProjectID, "Notifications");
            }
            else if (openPop == "Activity") {

                $scope.main_model.Lead_Lists_Project_ID = ProjectID;
                $scope.GetAllActivitiesProject('1', 'Notification');
            }
            else if (openPop == "Quotes") {
                $scope.main_model.Lead_Lists_Project_ID = ProjectID;
                $scope.crm_get_lead_quotes("");
            }
            else if (openPop == "Bookings") {
                GetSalesBookings(ProjectID);
            }
            else if (openPop == "LeadTags" && From != "RealState") {
                setTimeout(function () {

                    $("#Lead_Tag_customers").modal("open");
                    $(".AgencyTagShowhide").removeClass("hide");
                    $(".AgencyTagDisabled").removeClass("disabled-content");
                    $scope.Insert_feed_TaglogUsers("Get", $scope.LogUserDetail.LoginFeedChannelID, "", "", "", "");
                }, 1000);
                $scope.bind_CountryCode("TagsCust");
            }
        }
        else {
            $("#Model_Welcome").modal("open");
        }
    })
    $(document).on("keyup", ".ProjectSearchText", function () {
        var value = $(this).val();
        if (value.length > 3) {
            var CallingFrom = $scope.CallingFrom;
            $scope.OH_get_projects(value, "1",CallingFrom);
        }
    });
    $scope.BindProjectList = function () {
        $scope.OH_get_projects("","1","");
    }
    $scope.OH_get_projects = function (ProjectName, PageID, CallingFrom) {
        if (!CallingFrom) {
            CallingFrom = "";
        }
        $scope.CallingFrom = CallingFrom;
        LeadIndexFactory.OH_get_projects(ProjectName, PageID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (PageID == "1") {
                  $scope.ProjectsList = obj.table;
            }
            else {
                $scope.ProjectsList = $scope.ProjectsList.concat(obj.table);
            }
      
            refreshsuggested = 0;
            
            if (obj.table.length > 0) {
                $scope.oh_project_page_id = PageID;
            }
        });
    }
    $("#CP_ProjectItem").scroll(function (e) {
        var windowheight = $(this).height();

        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $(this).scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {

            var PageNo = $scope.oh_project_page_id;
            
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                $("#toast-container").show();
                M.toast({ html: "loading" }, 1000);
                setTimeout(function () {
                    $("#toast-container").hide();
                }, 1000);
                
                var CallingFrom = $scope.CallingFrom;
                $scope.OH_get_projects("", PageNo, CallingFrom);

            }

        } else {

        }
    });
    $scope.Show_InActiveReason = false;
    $scope.GetAllleadschildRecord = function (status, Leadtagvalue, search_text, PageID, city_id, PageSize, LeadThreadID) {
        var applicant_id = $scope.LogUserDetail.ContactID,
            agencyID = $scope.LogUserDetail.AgencyID,
            developerID = $scope.LogUserDetail.DevelperID,
            EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID,
            LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;

        var associateID = $scope.main_model.Filter_Leads_AssociateID;
        if (associateID == undefined) {
            associateID = "";
        }
        var AssociateFeedChannelID = $scope.main_model.Filter_Leads_AssociateFeedChannelID;
        if (AssociateFeedChannelID == undefined) {
            AssociateFeedChannelID = "";
        }
        var CampaignID = $scope.main_model.Filter_Leads_CampaignID;
        if (CampaignID == undefined) {
            CampaignID = "";
        }
        var MediaID = $scope.main_model.Filter_Leads_MediaID;
        if (MediaID == undefined) {
            MediaID = "";
        }
        var stage = $scope.main_model.Filter_Leads_StageID;
        if (stage == undefined) {
            stage = "";
        }
        var Source = $scope.main_model.Filter_Leads_SourceName;
        if (Source == undefined) {
            Source = "";
        }
        var date = $scope.main_model.Filter_Leads_Date;
        if (date == undefined) {
            date = "";
        }
        var date1 = $scope.main_model.Filter_Leads_Date1;
        if (date1 == undefined) {
            date1 = "";
        }
        var PipelineThreshold1 = $scope.main_model.PipelineThreshold1;
        if (PipelineThreshold1 == undefined) {
            PipelineThreshold1 = "0";
        }
        var PipelineThreshold2 = $scope.main_model.PipelineThreshold2;
        if (PipelineThreshold2 == undefined || PipelineThreshold2 == "0") {
            PipelineThreshold2 = "100";
        }
        if (date == undefined) {
            date = "";
        }
        if (date1 == undefined) {
            date1 = "";
        }
        //var LocalityID = $scope.main_model.Filter_Leads_LocationID;
        //var projecttypeID = $scope.main_model.Filter_Leads_Project_TypeID;
        //var PeriodType = "";
        var StageID = $scope.main_model.Filter_Leads_StageID;
        if (StageID == undefined) {
            StageID = "";
        }
        var StatusID = status;
        var AgencyFeedChannelID = $scope.AgencyFeedChannelID;
        var AgencyContactFeedChannelID = "0";
        if ($scope.EntryMode == "Channel Partner Mode") {
            //AgencyFeedChannelID = $scope.AgencyFeedChannelID;
            AgencyContactFeedChannelID = $scope.AgencyContactFeedChannelID;
            //EntityFeedChannelID = "0";
            LoginFeedChannelID = "0";
          //  AssociateFeedChannelID = "0";
        }
        if ($("#Lead_Tag_customers").hasClass("open") && $scope.EntryMode == "Direct Mode") {
            AgencyFeedChannelID = $scope.main_model.Lead_Project_Agency_FeedChannelID;
            AgencyContactFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
            EntityFeedChannelID = "0";
            LoginFeedChannelID = "0";
        }
        LeadIndexFactory.GetAllleadschild(status, Leadtagvalue, search_text, PageID, date, associateID, date1, stage,
            CampaignID, MediaID, Source, city_id, PageSize, AssociateFeedChannelID, applicant_id, agencyID, developerID,
            EntityFeedChannelID, LoginFeedChannelID, PipelineThreshold1, PipelineThreshold2,
            StatusID, StageID, LeadThreadID, AgencyFeedChannelID, AgencyContactFeedChannelID).then(function mySuccess(response) {
                refreshsuggested = 0;
                $scope.main_model.keyup = 0;
                var obj = $.parseJSON(response.ActionResult.result[0]);

                if (LeadThreadID != "" && LeadThreadID != null && LeadThreadID != undefined) {
                    if ($scope.SingleLeadChildProjects) {
                        var index = $scope.SingleLeadChildProjects.findIndex(x => x.leadthreadid == LeadThreadID);
                        $scope.SingleLeadChildProjects[index] = obj[0];
                    }
                    
                    $scope.SingleChildLeadProjects = obj[0];

                    GetChildLeadDetails();
                    $("#workteam_myleads").modal("open");
                }
                else {
                    if (PageID == "1") {
                        $scope.SingleLeadChildProjects = obj;
                    }
                    else {
                        if ($scope.SingleLeadChildPageID < PageID) {
                            $scope.SingleLeadChildProjects = $scope.SingleLeadChildProjects.concat(obj);
                        }
                        
                    }
                    if (obj.length > 0) {
                        $scope.SingleLeadChildPageID = PageID;
                    }
                    

                    setTimeout(function () {
                        $(".lead_dropdown").dropdown();
                    }, 1000)
                }




            })

    }
    $scope.Apply_Filter_Values = function () {

        var type = $scope.Filter_Type;
        if (type == "Project") {
            $scope.GetProjectLeadRecord("", "0", "", "1", "20");
        }
        else if (type == "LeadStatistics") {
            var obj = [];
            obj.push({ leadtagvalue: $scope.SummaryProjectID, project: $scope.SummaryProjectName, project_logo: $scope.SummaryProjectLogo });
            $scope.Lead_For_Stats(obj[0]);
        }
        else {
            var leadtagvalue = $scope.SingleLeadProjects.leadtagvalue;
            if (leadtagvalue && leadtagvalue!="0") {
                $scope.GetProjectLeadRecord("", "0", "", "1", "20", leadtagvalue);
            }
            $scope.Refresh_Child_Leads("1", "");
        }

    }
    $(document).on("keyup", ".MobileLeadNumber", function () {
        if ($(this).val().length > 0) {
            var n = $(".MobileLeadNumber").length;
            var nextIndex = $(".MobileLeadNumber").index(this) + 1;
            if (nextIndex < n) {
                var i = nextIndex + 1;
                $(".MobileLeadNumber[Box='" + i + "']").focus();
            }
        }
        
    });
    var ValueGliveRetreived = 0;
    var ValueOxyzenRetreived = 0;
    $scope.Get_FilterValues = function () {
        var applicant_id = $scope.LogUserDetail.ContactID;
        //$scope.ShowProjects();


        LeadIndexFactory.RE_getMediaType($scope.LogUserDetail.EntityFeedChannelID, applicant_id).then(function mySuccess(response) {
            refreshsuggested = 0;

            var obj = $.parseJSON(response.ActionResult.result[0]);
            //$scope.Filter_Leads_Projects = obj.table;
            $scope.Filter_Leads_Source = obj.table;
            $scope.Filter_Leads_Stages = obj.table1;
            $scope.Filter_Leads_Media = obj.table4;
            $scope.Filter_Leads_Campaign = obj.table5;
            $scope.Filter_Leads_Associates = obj.table6;
            $scope.Filter_Leads_Locality = obj.table8;
            ValueGliveRetreived = 1;
            //$scope.Filter_Leads_Project_Types = obj;

        });
        $scope.crm_Get_FilterValuesOxyzen("Filter");

    }
    $scope.crm_Get_FilterValuesOxyzen = function (type) {
        var applicant_id = $scope.LogUserDetail.ContactID;
        LeadIndexFactory.crm_Get_FilterValuesOxyzen($scope.LogUserDetail.EntityFeedChannelID, applicant_id).then(function mySuccess(response) {
            refreshsuggested = 0;
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (type == "Filter") {
                $scope.Filter_Leads_Projects = obj.table;

                $scope.Filter_Leads_Project_Types = obj.table2;

                ValueOxyzenRetreived = 1;
            }
            else {
                $scope.Leads_Projects = obj.table;

                $scope.Leads_Project_Types = obj.table2;

                ValueOxyzenRetreived = 1;
            }

        });
    }
    //$scope.Get_FilterValues();
    $scope.Filter_Type = "Project";
    $scope.Refresh_Fields = function () {
        for (var i = 0; i < $scope.Filter_Leads_Source.length; i++) {
            $scope.Filter_Leads_Source[i].status = false;
        }
        for (var i = 0; i < $scope.Filter_Leads_Stages.length; i++) {
            $scope.Filter_Leads_Stages[i].status = false;
        }
        for (var i = 0; i < $scope.Filter_Leads_Media.length; i++) {
            $scope.Filter_Leads_Media[i].status = false;
        }
        for (var i = 0; i < $scope.Filter_Leads_Campaign.length; i++) {
            $scope.Filter_Leads_Campaign[i].status = false;
        }
        for (var i = 0; i < $scope.Filter_Leads_Associates.length; i++) {
            $scope.Filter_Leads_Associates[i].status = false;
        }
        for (var i = 0; i < $scope.Filter_Leads_Locality.length; i++) {
            $scope.Filter_Leads_Locality[i].status = false;
        }
        for (var i = 0; i < $scope.Filter_Leads_Projects.length; i++) {
            $scope.Filter_Leads_Projects[i].status = false;
        }
        for (var i = 0; i < $scope.Filter_Leads_Project_Types.length; i++) {
            $scope.Filter_Leads_Project_Types[i].status = false;
        }
    }
    $scope.Get_FilterValues();
    $scope.Set_Filter_Type = function (type) {
        ValueGliveRetreived = 0;
        ValueOxyzenRetreived = 0;

        $scope.Refresh_Fields();
        $scope.Filter_Type = type;
        if (type != "Project" || urlParam("From") == "WorkTeam") {
            $(".Lead_Project_Filter").addClass("disabled-content");
            $scope.main_model.Filter_Lead_Project_ID = $scope.SingleLeadProjects.leadtagvalue;
        }
        else {
            if (urlParam("From") != "WorkTeam") {
                $(".Lead_Project_Filter").removeClass("disabled-content");
            }


        }
        var Filter_Project_ID = "";
        var Filter_LocationID = "";
        var Filter_Project_TypeID = "";
        var Filter_AssociateID = "";
        var Filter_CampaignID = "";
        var Filter_MediaID = "";
        var Filter_StageID = "";
        var Filter_SourceName="";
        $("#toast-container").show();
        M.toast({ html: "Filter Refreshed" }, 1000);
        setTimeout(function () {
            $("#toast-container").hide();
        }, 1000);

        if (urlParam("From") == "WorkTeam") {
            Filter_Project_ID = urlParam("ProjectID");
        }
        if (type == "Project") {
            Filter_Project_ID = $scope.main_model.Filter_Project_Project_ID;
            Filter_LocationID = $scope.main_model.Filter_Project_LocationID;
            Filter_Project_TypeID = $scope.main_model.Filter_Project_Project_TypeID;
            Filter_AssociateID = $scope.main_model.Filter_Project_AssociateID;
            Filter_CampaignID = $scope.main_model.Filter_Project_CampaignID;
            Filter_MediaID = $scope.main_model.Filter_Project_MediaID;
            Filter_StageID = $scope.main_model.Filter_Project_StageID;
            Filter_SourceName = $scope.main_model.Filter_Project_SourceName;
        }
        else {
            Filter_Project_ID = $scope.main_model.Filter_Lead_Project_ID;
            Filter_LocationID = $scope.main_model.Filter_Leads_LocationID;
            Filter_Project_TypeID = $scope.main_model.Filter_Leads_Project_TypeID;
            Filter_AssociateID = $scope.main_model.Filter_Leads_AssociateID;
            Filter_CampaignID = $scope.main_model.Filter_Leads_CampaignID;
            Filter_MediaID = $scope.main_model.Filter_Leads_MediaID;
            Filter_StageID = $scope.main_model.Filter_Leads_StageID;
            Filter_SourceName = $scope.main_model.Filter_Leads_SourceName;
        }
        if (Filter_Project_ID == undefined) {
            Filter_Project_ID = "";
        }
        if (Filter_LocationID == undefined) {
            Filter_LocationID = "";
        }
        if (Filter_Project_TypeID == undefined) {
            Filter_Project_TypeID = "";
        }
        if (Filter_AssociateID == undefined) {
            Filter_AssociateID = "";
        }
        if (Filter_CampaignID == undefined) {
            Filter_CampaignID = "";
        }
        if (Filter_MediaID == undefined) {
            Filter_MediaID = "";
        }
        if (Filter_StageID == undefined) {
            Filter_StageID = "";
        }
        if (Filter_SourceName == undefined) {
            Filter_SourceName = "";
        }
        //if (Filter_Project_ID.indexOf(",") != -1) {
        //    Filter_Project_ID = Filter_Project_ID.split(",");
        //}
        //if (Filter_LocationID.indexOf(",") != -1) {
        //    Filter_LocationID = Filter_LocationID.split(",");
        //}
        //if (Filter_Project_TypeID.indexOf(",") != -1) {
        //    Filter_Project_TypeID = Filter_Project_TypeID.split(",");
        //}
        //if (Filter_AssociateID.indexOf(",") != -1) {
        //    Filter_AssociateID = Filter_AssociateID.split(",");
        //}
        //if (Filter_CampaignID.indexOf(",") != -1) {
        //    Filter_CampaignID = Filter_CampaignID.split(",");
        //}
        //if (Filter_MediaID.indexOf(",") != -1) {
        //    Filter_MediaID = Filter_MediaID.split(",");
        //}
        //if (Filter_StageID.indexOf(",") != -1) {
        //    Filter_StageID = Filter_StageID.split(",");
        //}
        Filter_Project_ID = Filter_Project_ID.toString().split(",");
        
        Filter_LocationID = Filter_LocationID.toString().split(",");
        Filter_Project_TypeID = Filter_Project_TypeID.toString().split(",");
        Filter_AssociateID = Filter_AssociateID.toString().split(",");
        Filter_CampaignID = Filter_CampaignID.toString().split(",");
        Filter_MediaID = Filter_MediaID.toString().split(",");
        Filter_StageID = Filter_StageID.toString().split(",");
        Filter_SourceName = Filter_SourceName.toString().split(",");

        if (Filter_Project_ID.length > 0) {
            for (var i = 0; i < Filter_Project_ID.length; i++) {
                var k = $scope.Filter_Leads_Projects.findIndex(x => x.projectid == Filter_Project_ID[i]);
                if (k != -1) {
                    $scope.Filter_Leads_Projects[k].status = true;
                }

            }
        }

        if (Filter_StageID.length > 0) {
            for (var i = 0; i < Filter_StageID.length; i++) {
                var k = $scope.Filter_Leads_Stages.findIndex(x => x.threadstageid == Filter_StageID[i]);
                if (k != -1) {
                    $scope.Filter_Leads_Stages[k].status = true;
                }

            }
        }
        if (Filter_MediaID.length > 0) {
            for (var i = 0; i < Filter_MediaID.length; i++) {
                var k = $scope.Filter_Leads_Media.findIndex(x => x.mediaid == Filter_MediaID[i]);
                if (k != -1) {
                    $scope.Filter_Leads_Media[k].status = true;
                }

            }
        }
        if (Filter_CampaignID.length > 0) {
            for (var i = 0; i < Filter_CampaignID.length; i++) {
                var k = $scope.Filter_Leads_Campaign.findIndex(x => x.campaignid == Filter_CampaignID[i]);
                if (k != -1) {
                    $scope.Filter_Leads_Campaign[k].status = true;
                }

            }
        }
        if (Filter_AssociateID.length > 0) {
            for (var i = 0; i < Filter_AssociateID.length; i++) {
                var k = $scope.Filter_Leads_Associates.findIndex(x => x.associate_id == Filter_AssociateID[i]);
                if (k != -1) {
                    $scope.Filter_Leads_Associates[k].status = true;
                }

            }
        }
        if (Filter_LocationID.length > 0) {
            for (var i = 0; i < Filter_LocationID.length; i++) {
                var k = $scope.Filter_Leads_Locality.findIndex(x => x.locality_id == Filter_LocationID[i]);
                if (k != -1) {
                    $scope.Filter_Leads_Locality[k].status = true;
                }

            }
        }
        if (Filter_Project_TypeID.length > 0) {
            for (var i = 0; i < Filter_Project_TypeID.length; i++) {
                var k = $scope.Filter_Leads_Project_Types.findIndex(x => x.project_subtypeid == Filter_Project_TypeID[i]);
                if (k != -1) {
                    $scope.Filter_Leads_Project_Types[k].status = true;
                }

            }
        }
        if (Filter_SourceName.length > 0) {
            for (var i = 0; i < Filter_SourceName.length; i++) {
                var k = $scope.Filter_Leads_Source.findIndex(x => x.source == Filter_SourceName[i]);
                if (k != -1) {
                    $scope.Filter_Leads_Source[k].status = true;
                }

            }
        }
        if ($scope.Filter_Type == "Project") {
            ////$scope.main_model.Filter_Date = $scope.main_model.Filter_Project_Date;
            ////$scope.main_model.Filter_Date1 = $scope.main_model.Filter_Project_Date1;
            $scope.main_model.Filter_Leads_Date = $scope.main_model.Filter_Project_Date;
            $scope.main_model.Filter_Leads_Date1 = $scope.main_model.Filter_Project_Date1;
            //$scope.main_model.Filter_SourceName = $scope.main_model.Filter_Project_SourceName;
        }
        else {
            //$scope.main_model.Filter_SourceName = $scope.main_model.Filter_Leads_SourceName;
            ////$scope.main_model.Filter_Date = $scope.main_model.Filter_Leads_Date;
            $scope.main_model.Filter_Leads_Date = $scope.main_model.Filter_Leads_Date;
            $scope.main_model.Filter_Leads_Date1 = $scope.main_model.Filter_Leads_Date1;

        }
        $scope.Set_Filter_Lead_Values();

    }
    $scope.set_location_for_tags = function () {
        $scope.main_model.Tag_Location = this.x.PlaceName;
        $(".Lead_Tag_Locality").val(this.x.PlaceName);
    }
    $(document).on("keyup", ".SearchLocation_search", function () {
        var SearchString = $(this).val();
        if (SearchString.length >= 3) {
            $http.get("/workplace/ode_get_location_search?SearchString=" + SearchString).then(function mySuccess(response) {
                $scope.location_search = response.data;
            });
        }

    });



    $scope.Set_Filter_Lead_Values = function () {
        $scope.Clear_Filter_Leads(0);

        var Filter_SourceName = $filter('filter')($scope.Filter_Leads_Source, { status: true });
        var Filter_Leads_StageName = $filter('filter')($scope.Filter_Leads_Stages, { status: true });
        var Filter_Leads_MediaName = $filter('filter')($scope.Filter_Leads_Media, { status: true });
        var Filter_Leads_CampaignName = $filter('filter')($scope.Filter_Leads_Campaign, { status: true });
        var Filter_Leads_AssociateName = $filter('filter')($scope.Filter_Leads_Associates, { status: true });
        var Filter_Leads_LocationName = $filter('filter')($scope.Filter_Leads_Locality, { status: true });
        var Filter_Lead_Project_Name = $filter('filter')($scope.Filter_Leads_Projects, { status: true });
        var Filter_Leads_Project_TypeName = $filter('filter')($scope.Filter_Leads_Project_Types, { status: true });

        for (var i = 0; i < Filter_Leads_Project_TypeName.length; i++) {
            if ($scope.main_model.Filter_Leads_Project_TypeName == "") {
                $scope.main_model.Filter_Leads_Project_TypeName = Filter_Leads_Project_TypeName[i].sub_type_name;

                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_Project_TypeID = Filter_Leads_Project_TypeName[i].project_subtypeid;
                }
                else {
                    $scope.main_model.Filter_Leads_Project_TypeID = Filter_Leads_Project_TypeName[i].project_subtypeid;
                }


            }
            else {
                $scope.main_model.Filter_Leads_Project_TypeName = $scope.main_model.Filter_Leads_Project_TypeName + ", " + Filter_Leads_Project_TypeName[i].sub_type_name;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_Project_TypeID = $scope.main_model.Filter_Project_Project_TypeID + "," + Filter_Leads_Project_TypeName[i].project_subtypeid;
                }
                else {
                    $scope.main_model.Filter_Leads_Project_TypeID = $scope.main_model.Filter_Leads_Project_TypeID + "," + Filter_Leads_Project_TypeName[i].project_subtypeid;
                }

            }
        }
        for (var i = 0; i < Filter_Lead_Project_Name.length; i++) {
            if ($scope.main_model.Filter_Lead_Project_Name == "") {
                $scope.main_model.Filter_Lead_Project_Name = Filter_Lead_Project_Name[i].projectname;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_Project_ID = Filter_Lead_Project_Name[i].projectid;
                }
                else {
                    $scope.main_model.Filter_Lead_Project_ID = Filter_Lead_Project_Name[i].projectid;
                }


            }
            else {
                $scope.main_model.Filter_Lead_Project_Name = $scope.main_model.Filter_Lead_Project_Name + ", " + Filter_Lead_Project_Name[i].projectname;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_Project_ID = $scope.main_model.Filter_Project_Project_ID + "," + Filter_Lead_Project_Name[i].projectid;
                }
                else {
                    $scope.main_model.Filter_Lead_Project_ID = $scope.main_model.Filter_Lead_Project_ID + "," + Filter_Lead_Project_Name[i].projectid;
                }

            }
        }
        for (var i = 0; i < Filter_Leads_LocationName.length; i++) {
            if ($scope.main_model.Filter_Leads_LocationName == "") {
                $scope.main_model.Filter_Leads_LocationName = Filter_Leads_LocationName[i].locality_name;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_LocationID = Filter_Leads_LocationName[i].locality_id;
                }
                else {
                    $scope.main_model.Filter_Leads_LocationID = Filter_Leads_LocationName[i].locality_id;
                }


            }
            else {
                $scope.main_model.Filter_Leads_LocationName = $scope.main_model.Filter_Leads_LocationName + ", " + Filter_Leads_LocationName[i].locality_name;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_LocationID = $scope.main_model.Filter_Project_LocationID + "," + Filter_Leads_LocationName[i].locality_id;
                }
                else {
                    $scope.main_model.Filter_Leads_LocationID = $scope.main_model.Filter_Leads_LocationID + "," + Filter_Leads_LocationName[i].locality_id;
                }

            }
        }
        for (var i = 0; i < Filter_Leads_AssociateName.length; i++) {
            if ($scope.main_model.Filter_Leads_AssociateName == "") {
                $scope.main_model.Filter_Leads_AssociateName = Filter_Leads_AssociateName[i].full_name;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_AssociateID = Filter_Leads_AssociateName[i].associate_id;
                    $scope.main_model.Filter_Project_AssociateFeedChannelID = Filter_Leads_AssociateName[i].feedchannelid;
                }
                else {
                    $scope.main_model.Filter_Leads_AssociateID = Filter_Leads_AssociateName[i].associate_id;
                    $scope.main_model.Filter_Leads_AssociateFeedChannelID = Filter_Leads_AssociateName[i].feedchannelid;
                }


            }
            else {
                $scope.main_model.Filter_Leads_AssociateName = $scope.main_model.Filter_Leads_AssociateName + ", " + Filter_Leads_AssociateName[i].full_name;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_AssociateID = $scope.main_model.Filter_Project_AssociateID + "," + Filter_Leads_AssociateName[i].associate_id;
                    $scope.main_model.Filter_Project_AssociateFeedChannelID = $scope.main_model.Filter_Project_AssociateFeedChannelID + "," + Filter_Leads_AssociateName[i].feedchannelid;
                }
                else {
                    $scope.main_model.Filter_Leads_AssociateID = $scope.main_model.Filter_Leads_AssociateID + "," + Filter_Leads_AssociateName[i].associate_id;
                    $scope.main_model.Filter_Leads_AssociateFeedChannelID = $scope.main_model.Filter_Leads_AssociateFeedChannelID + "," + Filter_Leads_AssociateName[i].feedchannelid;
                }

            }
        }
        for (var i = 0; i < Filter_Leads_CampaignName.length; i++) {
            if ($scope.main_model.Filter_Leads_CampaignName == "") {
                $scope.main_model.Filter_Leads_CampaignName = Filter_Leads_CampaignName[i].camapaigndescription;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_CampaignID = Filter_Leads_CampaignName[i].campaignid;
                }
                else {
                    $scope.main_model.Filter_Leads_CampaignID = Filter_Leads_CampaignName[i].campaignid;
                }


            }
            else {
                $scope.main_model.Filter_Leads_CampaignName = $scope.main_model.Filter_Leads_CampaignName + ", " + Filter_Leads_CampaignName[i].camapaigndescription;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_CampaignID = $scope.main_model.Filter_Project_CampaignID + "," + Filter_Leads_CampaignName[i].campaignid;
                }
                else {
                    $scope.main_model.Filter_Leads_CampaignID = $scope.main_model.Filter_Leads_CampaignID + "," + Filter_Leads_CampaignName[i].campaignid;
                }

            }
        }
        for (var i = 0; i < Filter_SourceName.length; i++) {

            if ($scope.main_model.Filter_SourceName == "") {
                $scope.main_model.Filter_SourceName = Filter_SourceName[i].source;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_SourceName = Filter_SourceName[i].source;
                }
                else {
                    $scope.main_model.Filter_Leads_SourceName = Filter_SourceName[i].source;
                }

            }
            else {
                $scope.main_model.Filter_SourceName = $scope.main_model.Filter_SourceName + ", " + Filter_SourceName[i].source;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_SourceName = $scope.main_model.Filter_Project_SourceName + ", " + Filter_SourceName[i].source;
                }
                else {
                    $scope.main_model.Filter_Leads_SourceName = $scope.main_model.Filter_Leads_SourceName + ", " + Filter_SourceName[i].source;
                }

            }
        }
        for (var i = 0; i < Filter_Leads_StageName.length; i++) {
            if ($scope.main_model.Filter_Leads_StageName == "") {
                $scope.main_model.Filter_Leads_StageName = Filter_Leads_StageName[i].description;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_StageID = Filter_Leads_StageName[i].threadstageid;
                }
                else {
                    $scope.main_model.Filter_Leads_StageID = Filter_Leads_StageName[i].threadstageid;
                }


            }
            else {
                $scope.main_model.Filter_Leads_StageName = $scope.main_model.Filter_Leads_StageName + ", " + Filter_Leads_StageName[i].description;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_StageID = $scope.main_model.Filter_Project_StageID + "," + Filter_Leads_StageName[i].threadstageid;
                }
                else {
                    $scope.main_model.Filter_Leads_StageID = $scope.main_model.Filter_Leads_StageID + "," + Filter_Leads_StageName[i].threadstageid;
                }

            }
        }
        for (var i = 0; i < Filter_Leads_MediaName.length; i++) {
            if ($scope.main_model.Filter_Leads_MediaName == "") {
                $scope.main_model.Filter_Leads_MediaName = Filter_Leads_MediaName[i].media_description;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_MediaID = Filter_Leads_MediaName[i].mediaid;
                }
                else {
                    $scope.main_model.Filter_Leads_MediaID = Filter_Leads_MediaName[i].mediaid;
                }


            }
            else {
                $scope.main_model.Filter_Leads_MediaName = $scope.main_model.Filter_Leads_MediaName + ", " + Filter_Leads_MediaName[i].media_description;
                if ($scope.Filter_Type == "Project") {
                    $scope.main_model.Filter_Project_MediaID = $scope.main_model.Filter_Project_MediaID + "," + Filter_Leads_MediaName[i].mediaid;
                }
                else {
                    $scope.main_model.Filter_Leads_MediaID = $scope.main_model.Filter_Leads_MediaID + "," + Filter_Leads_MediaName[i].mediaid;
                }

            }
        }
        if ($scope.Filter_Type == "Project") {
            ////$scope.main_model.Filter_Project_Date = $scope.main_model.Filter_Date;
            ////$scope.main_model.Filter_Project_Date1 = $scope.main_model.Filter_Date1;
            $scope.main_model.Filter_Project_Date = $scope.main_model.Filter_Leads_Date;
            $scope.main_model.Filter_Project_Date1 = $scope.main_model.Filter_Leads_Date1;
        }
        else {
            $scope.main_model.Filter_Leads_Date = $scope.main_model.Filter_Leads_Date;
            $scope.main_model.Filter_Leads_Date1 = $scope.main_model.Filter_Leads_Date1;
        }


    }
    $scope.Clear_Filter_Leads = function (val) {
        var type = $scope.Filter_Type;
        $scope.main_model.Filter_SourceName = "";

        $scope.main_model.Filter_Leads_StageName = "";

        $scope.main_model.Filter_Leads_MediaName = "";

        $scope.main_model.Filter_Leads_CampaignName = "";

        $scope.main_model.Filter_Leads_AssociateName = "";

        $scope.main_model.Filter_Leads_LocationName = "";


        $scope.main_model.Filter_Leads_Project_TypeName = "";

        if (type == "Project") {
            $scope.main_model.Filter_Lead_Project_Name = "";
            $scope.main_model.Lead_ProjectCollection_Name = "Project collection";
            $scope.main_model.Filter_Project_Project_ID = "";
            $scope.main_model.Filter_Project_LocationID = "";
            $scope.main_model.Filter_Project_Project_TypeID = "";
            $scope.main_model.Filter_Project_AssociateID = "";
            $scope.main_model.Filter_Project_AssociateFeedChannelID = "";
            $scope.main_model.Filter_Project_CampaignID = "";
            $scope.main_model.Filter_Project_MediaID = "";
            $scope.main_model.Filter_Project_StageID = "";

            $scope.main_model.Filter_Project_Date = "";
            $scope.main_model.Filter_Project_Date1 = "";
            $scope.main_model.Filter_Project_SourceName = "";

        }
        else {
            $scope.main_model.Filter_Lead_Project_Name = "";
            $scope.main_model.Lead_ProjectCollection_Name = "Project collection";
            //$scope.main_model.Filter_Lead_Project_ID = "";
            $scope.main_model.Filter_Leads_LocationID = "";
            $scope.main_model.Filter_Leads_Project_TypeID = "";
            $scope.main_model.Filter_Leads_AssociateID = "";
            $scope.main_model.Filter_Leads_AssociateFeedChannelID = "";
            $scope.main_model.Filter_Leads_CampaignID = "";
            $scope.main_model.Filter_Leads_MediaID = "";
            $scope.main_model.Filter_Leads_StageID = "";

            //$scope.main_model.Filter_Leads_Date = "";
            //$scope.main_model.Filter_Leads_Date1 = "";
            $scope.main_model.Filter_Leads_SourceName = "";

        }
        if (urlParam("From") == "WorkTeam") {
            $scope.main_model.Filter_Project_Project_ID = urlParam("ProjectID");
        }
        if (val != 0) {
            if (!$("#Lead_Tag_customers").hasClass("open") && urlParam("OpenPop") != "LeadTags") {
                if (type == "Project") {
                    $scope.GetProjectLeadRecord("", "0", "", "1", "20");
                }
                else {
                    $scope.Refresh_Child_Leads("1", "");
                }
            }
        }
        
    }
    $scope.Clear_Filter_Leads();

    $(document).on("change", "[name='campgin_tagetvalue']", function () {
        if ($(this).prop("checked")) {
            $("[name='campgin_tagetvalue']").prop("checked", false);
            $("[name='campgin_tagetvalue']").attr("checked", false);
            $(this).prop("checked", true);
        }
    });
    $(document).on("change", ".Activity_Close", function () {
        var btntype = $(this).attr("btntype");
        if ($(this).prop("checked")) {
            $(".Activity_Close").prop("checked", false);
            $(".Activity_Close").attr("checked", false);
            $(this).prop("checked", true);
        }
        if (btntype == "Close") {
            //$("#activity_form").addClass("disabled");
            $("#activity_form_close").addClass("hide");
            $("#activity_form").addClass("hide");
        }
        else if (btntype == "Completed") {
            $("#activity_form_close").removeClass("hide");
            $("#activity_form").addClass("hide");
        }
        else {
            $("#activity_form_close").addClass("hide");
            $("#activity_form").removeClass("hide");
            //$("#activity_form").removeClass("disabled");
        }

    })
    $(document).on("change", ".change_status_lead", function () {
        if ($(this).prop("checked")) {
            $(".change_status_lead").prop("checked", false);
            $(".change_status_lead").attr("checked", false);
            $(this).prop("checked", true);
            var leadthreadstatus = $(this).attr("leadthreadstatus");
            if (leadthreadstatus == "IN-ACTIVE") {
                $(".Show_InActiveReason").removeClass("d-none");
            }
            else {
                $(".Show_InActiveReason").addClass("d-none");
            }
            debugger;
        }
    });

    $(document).on("change", ".Lead_thread_stage_id", function () {
        if ($(this).prop("checked")) {
            $(".Lead_thread_stage_id").prop("checked", false);
            $(".Lead_thread_stage_id").attr("checked", false);
            $(this).prop("checked", true);

            debugger;
        }
    });
    $(document).on("change", ".Lead_Icons_Stage", function () {

        if ($(this).prop("checked")) {


            var color = $(this).attr("color");
            $(".Lead_Icons_Stage[color!='" + color + "']").prop("checked", false);
            $(".Lead_Icons_Stage[color!='" + color + "']").attr("checked", false);
            $scope.crm_get_lead_thread_status(0, color);
        }
        else {
            var leadtagvalue = $scope.SingleLeadProjects.leadtagvalue;

            $scope.GetAllleadschildRecord("", leadtagvalue, "", 1, "", "20", "");
        }
    });
    $scope.ClearTagDetails = function () {
        $("#TagName").val("");
        $(".MobileLeadNumber").val("");
    }
    $scope.Submit_LeadThread_TagTypeDate = function () {
        $.each($scope.Lead_Thread_Tag_Type, function (i) {
            var LeadThreadID = $scope.Selected_ThreadID;
            var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
            var LeadThreadTagTypeID = $scope.Lead_Thread_Tag_Type[i].tagtypeid;
            var LeadThreadTagValue = $(".Lead_Tag_" + $scope.Lead_Thread_Tag_Type[i].tagtypeid.replace('-', '_')).val();
            if (LeadThreadTagValue == undefined || LeadThreadTagValue == null) {
                LeadThreadTagValue = "";
            }
            if ($scope.main_model.InsertTagType == "Lead Tag") {
                if (LeadThreadTagValue != "") {
                    $scope.crm_insertLeadThreadTagdata(LeadThreadID, EntityFeedChannelID, LeadThreadTagTypeID, LeadThreadTagValue, i);
                    
                }
                if (i == ($scope.Lead_Thread_Tag_Type.length - 1)) {
                    $("#addtag_leads").modal("close");
                    $("#workteam_updateleads_update").modal("close");
                    $("#toast-container").show();
                    M.toast({ html: "Tag Saved successfully" }, 1000);

                    setTimeout(function () {
                        $("#toast-container").hide();
                    }, 1000);
                    $scope.ClearTagDetails();
                    $scope.Refresh_Child_Leads("1", "");
                }
            }
            else if ($scope.main_model.InsertTagType == "Activity Tag" || $scope.main_model.InsertTagType == "Site Visit Tag") {
                var ActivityThreadID = $scope.Selected_Activity_Detail.activitythreadid;
                LeadThreadTagValue = $(".Lead_Tag_Activity_" + $scope.Lead_Thread_Tag_Type[i].tagtypeid.replace('-', '_')).val();
                if (LeadThreadTagValue == undefined || LeadThreadTagValue == null) {
                    LeadThreadTagValue = "";
                }
                if (LeadThreadTagValue != "") {
                    $scope.crm_insert_Activity_ThreadData("Insert", ActivityThreadID, LeadThreadTagTypeID, LeadThreadTagValue, i);
                    if (i + 1 == $scope.Lead_Thread_Tag_Type.length) {
                        if ($scope.main_model.InsertTagType == "Activity Tag") {
                            $scope.ShowLeadTabsRecord('Activities');
                            $("#addtag_leads").modal("close");
                            $("#workteam_updateleads_update").modal("close");
                            $("#toast-container").show();
                            M.toast({ html: "Tag Saved successfully" }, 1000);
                        }
                        else {

                            $scope.main_model.activity_channel_id = "";
                            $scope.main_model.Visit_Description;

                            $scope.main_model.Visit_Associate_ID = "";
                            $scope.main_model.Visit_Report = "";
                            $scope.main_model.loaction_type_id = "";
                            //$("#leads_sitevisit").modal("close");
                            $("#addtag_leads").modal("close");
                            $("#toast-container").show();
                            M.toast({ html: "Saved successfully" }, 1000);
                        }


                        setTimeout(function () {
                            $("#toast-container").hide();
                        }, 1000);
                    }
                }

            }

        });
    }
    $scope.crm_insertLeadThreadTagdata = function (LeadThreadID, EntityFeedChannelID, LeadThreadTagTypeID, LeadThreadTagValue, i) {
        //if (LeadThreadTagValue == "") {
        //    return false;
        //}
        LeadIndexFactory.crm_insertLeadThreadTagdata(LeadThreadID, EntityFeedChannelID, LeadThreadTagTypeID, LeadThreadTagValue).then(function mySuccess(response) {
            if (i == ($scope.Lead_Thread_Tag_Type.length - 1)) {
                $("#addtag_leads").modal("close");
                $("#workteam_updateleads_update").modal("close");
                $("#toast-container").show();
                M.toast({ html: "Tag Saved successfully" }, 1000);

                setTimeout(function () {
                    $("#toast-container").hide();
                }, 1000);
                $scope.Refresh_Child_Leads("1", "");
            }
        });
    }
    $scope.crm_insert_Activity_ThreadData = function (ActionType, ActivityThreadID, ActivityThreadTagTypeID, ActivityThreadTagValue) {
        LeadIndexFactory.crm_insert_Activity_ThreadData(ActionType, ActivityThreadID, ActivityThreadTagTypeID, ActivityThreadTagValue, i).then(function mySuccess(response) {
            var length = 0;
            if (ActionType == "Insert") {
                if (i == ($scope.Lead_Thread_Tag_Type.length - 1)) {
                    $("#addtag_leads").modal("close");
                    $("#workteam_updateleads_update").modal("close");
                    $("#toast-container").show();
                    M.toast({ html: "Tag Saved successfully" }, 1000);

                    setTimeout(function () {
                        $("#toast-container").hide();
                    }, 1000);
                    $scope.Refresh_Child_Leads("1", "");
                }
            }
            else if (ActionType == "Get") {
                var obj = $.parseJSON(response.ActionResult.result);

                $scope.Activity_Saved_Tag_Types = obj;
                $.each(obj, function (i) {
                    $(".Lead_Tag_" + obj[i].activitythreadtagtypeid.replace('-', '_')).val(obj[i].activitythreadtagvalue);
                });
                setTimeout(function () {
                    $('.updateleads_select').formSelect();
                    M.updateTextFields();
                }, 1000);
            }
            
        });
    }

    $scope.Get_Site_Visits_By_ThreadID = function () {
       
        var obj = this.x;
        var ActionType = "Get";
        var ActivityThreadID = obj.activitythreadid;
        $scope.Selected_ThreadID = obj.leadthreadid;
        $scope.Tag_Profile_Name = $scope.Lead_User_Name;
        $scope.Selected_Activity_Detail = {};
        $scope.Selected_Activity_Detail.activitythreadid = ActivityThreadID;
        $scope.main_model.InsertTagType = "Site Visit Tag";
        $scope.crm_insert_Activity_ThreadData(ActionType, ActivityThreadID, "", "");

    }
    $(document).on("click", ".TagSubmit", function () {
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var EntityFeedChannelID = $scope.main_model.Lead_Channel_EntityFeedChannelID;
        var ProjectID = $scope.main_model.Lead_Project_ID;
        var MyAgencyFeedChannelID = $scope.main_model.Lead_Project_Agency_FeedChannelID;
        var AssociateFeedChannelID = $scope.main_model.AssociateFeedChannelID;
        if (!AssociateFeedChannelID) {
            AssociateFeedChannelID = "0";
        }
        if (ProjectID && MyAgencyFeedChannelID && EntityFeedChannelID) {
            $scope.Insert_feed_TaglogUsers("Insert", LoginFeedChannelID, MyAgencyFeedChannelID, ProjectID, EntityFeedChannelID, AssociateFeedChannelID);
        }
    });
    
    $scope.Insert_feed_TaglogUsers = function (ActionType, LoginFeedChannelID, AgencyFeedChannelID, ProjectID, EntityFeedChannelID, AssociateFeedChannelID) {
        LeadIndexFactory.crm_insert_lead_cp_tag_log(ActionType, LoginFeedChannelID, AgencyFeedChannelID, ProjectID, EntityFeedChannelID, AssociateFeedChannelID).then(function mySuccess(response) {
            if (ActionType == "Insert") {
            }
            else if (ActionType == "Get") {
                var obj = $.parseJSON(response.ActionResult.result);
                if (obj && obj.length>0) {
                    obj = obj[0];
                    $scope.TagCompany = 1;
                    $scope.main_model.Lead_Project_Agency_FeedChannelID = obj.agencyfeedchannelid;
                    $(".TagAgencyName").html(obj.agencytitle);
                    $(".TagAgencyImage").attr("src", obj.agencylogo);
                    $scope.main_model.Lead_Project_ID = obj.projectid;
                    $(".TagProjName").html(obj.projecttitle);
                    $(".TagProjImage").attr("src", obj.projectlogo);
                    $scope.main_model.Lead_Channel_EntityFeedChannelID = obj.entityfeedchannelid;
                    if ($scope.EntryMode == "Channel Partner Mode") {
                        $scope.LogUserDetail.EntityFeedChannelID = obj.entityfeedchannelid;
                    }
                    $(".TagChannelName").html(obj.entitytitle);
                    $(".TagChannelImage").attr("src", obj.entitylogo);
                    if (obj.projectid && obj.entityfeedchannelid) {
                        $scope.ForLeadAssociate(obj.projectid, obj.entityfeedchannelid);
                    }
                    $scope.main_model.AssociateFeedChannelID = obj.associatefeedchannelid;
                    $(".TagAssociateName").html(obj.associatetitle);
                    $(".TagAssociateImage").attr("src", obj.associatelogo);

                    $scope.main_model.CountryCode = "+91";
                    $("#TagCountryCode").val($scope.main_model.CountryCode);
                    $("#TagCountryCode").find("option[value='" + $scope.main_model.CountryCode + "']").attr("selected", "selected");
                    $scope.Selected_ThreadID = 0;
                    $scope.main_model.Leadcampaignid = 0;
                    $scope.main_model.media_descriptionID = 10;
                    $(".Lead_Media").html("None");
                    if ($scope.EntryMode == "Channel Partner Mode" || ($("#Lead_Tag_customers").hasClass("open") && urlParam("OpenPop") == "LeadTags")) {
                        $scope.main_model.sourcetext = "Agency";
                        $scope.main_model.LeadChannelsID = 1;
                        $(".Lead_LeadChannels").html("B2B Sales (Aggregators)");
                    }
                    else {
                        $scope.main_model.sourcetext = "Walk-In";
                        $scope.main_model.LeadChannelsID = 2;
                        $(".Lead_LeadChannels").html("B2C Sales (Direct)");
                    }
                    if (obj.projectid) {
                        $scope.GetProjectLeadRecord("", "0", "", "1", "20", obj.projectid, "");//Tags
                    }
                }
            }
        });
    }
    $scope.UpdateLead = function () {
        $(".TagSubmit").addClass("disabled");
        var Associate_ID = "";
        var AssociateFeedChannelID = "";
        var LeadThreadID = $scope.Selected_ThreadID;
        if ($scope.main_model.LeadAssociateID != "0" && $scope.main_model.LeadAssociateID) {

            AssociateFeedChannelID = $scope.main_model.AssociateFeedChannelID;
            //Associate_ID = $scope.main_model.LeadAssociateID;


        }
        var ProjectID = $scope.main_model.Lead_Project_ID;
        var ProjectCollectionAlbumID = $scope.main_model.Lead_ProjectCollection_AlbumID;
        var CampaignID = 0;

        var SalesChannelID = "";
        if ($scope.main_model.LeadChannelsID != 0 && $scope.main_model.LeadChannelsID != undefined) {

            SalesChannelID = $scope.main_model.LeadChannelsID;


        }
        var MediaID = 0;
        var MediaTypeID = 0;
        if ($scope.main_model.media_descriptionID != 0 && $scope.main_model.media_descriptionID != undefined) {

            MediaID = $scope.main_model.media_descriptionID;

        }
        if ($scope.main_model.Leadcampaignid != 0 && $scope.main_model.Leadcampaignid != undefined) {

            CampaignID = $scope.main_model.Leadcampaignid;

        }
        var salutation = $(".Lead_Associate_Salutation").val();
        var fname = $scope.main_model.Lead_Associate_Fname;
        var mname = "";
        var lname = $scope.main_model.Lead_Associate_Lname;
        var Full_Name = $scope.main_model.Lead_Associate_FullName;
        var TagName =  (fname + " " + lname).trim();
        var email = $scope.main_model.Lead_Associate_Email;
        var mobile = $scope.main_model.Lead_Associate_Mobile;
        var country_code = $scope.main_model.CountryCode;
        var Source = $scope.main_model.sourcetext;
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var AgencyFeedChannelID = $scope.main_model.Lead_Project_Agency_FeedChannelID;
        var AgencyContactFeedChannelID = $scope.main_model.Lead_Project_Agency_Contact_FeedChannelID;
        if ($scope.EntryMode == "Channel Partner Mode") {
            AgencyFeedChannelID = $scope.AgencyFeedChannelID;
            AgencyContactFeedChannelID = $scope.AgencyContactFeedChannelID;
        }
        if (LeadThreadID != 0 && LeadThreadID != undefined) {
            LeadIndexFactory.crm_update_DisplayFormDetail(LeadThreadID, "3", CampaignID,
                SalesChannelID, MediaTypeID, ProjectID, Associate_ID,
                salutation, fname, mname, lname, Full_Name,
                email, mobile, country_code, MediaID, Source, AgencyFeedChannelID, AgencyContactFeedChannelID).then(function mySuccess(response) {

                    $scope.Refresh_Child_Leads("1", "");
                    if ($scope.main_model.lead_activity_view == undefined) {
                        $scope.main_model.lead_activity_view = false;
                    }
                    $scope.Lead_Activity_View($scope.main_model.lead_activity_view);
                    $("#workteam_updateleads_update").modal("close");
                });
        }
        else {
            if (ProjectCollectionAlbumID != "0" && ProjectCollectionAlbumID != undefined) {
                var Data = SingleAlbumDetail(ProjectCollectionAlbumID, "0", "4", "", AgencyFeedChannelID, "29", "1", "10", "", "0", "0");
                $.each(Data, function (i) {
                    var projectname = Data[i].Title;
                    var FeedID = Data[i].FeedID;
                    var FeedIDData = ProjectDetail("", "1", "0", FeedID);
                    var Project_ID = FeedIDData[0].project_id;
                    var Tagtypedata = "ProjectId-" + Project_ID + "-" + projectname;
                    var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                    //if ($scope.EntryMode == "Channel Partner Mode") {
                    //    EntityFeedChannelID = FeedIDData[0].entityfeedchannelid;
                    //}
                    //else {
                    //    EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID
                    //}
                    var CheckLead = crm_lead_check_tags(EntityFeedChannelID,Project_ID, TagName, country_code, mobile);
                    if (CheckLead[0].createlead == "0" || CheckLead[0].createlead == 0) {
                        M.toast({ html: CheckLead[0].message }, 1000);
                        $(".TagSubmit").removeClass("disabled");
                    }
                    else {
                        if (!AssociateFeedChannelID || AssociateFeedChannelID=="0") {
                            AssociateFeedChannelID = LoginFeedChannelID;
                        }
                        LeadIndexFactory.AddLeadManual("3", Project_ID, salutation, fname, lname, email, country_code,
                            mobile, Tagtypedata, SalesChannelID, MediaTypeID, AssociateFeedChannelID, Source, MediaID, EntityFeedChannelID, AgencyFeedChannelID, AgencyContactFeedChannelID).then(function mySuccess(response) {
                                if (response != "") {
                                    $scope.Open_Tag_Pop_WithFields(fname + " " + lname, response, "Lead Tag");
                                }
                                else {
                                    $("#workteam_updateleads_update").modal("close");
                                }
                                $scope.Lead_Activity_View($scope.main_model.lead_activity_view);
                                $(".TagSubmit").removeClass("disabled");
                            })
                    }
                });
            }
            else {
                if ($("#Lead_Tag_customers").hasClass("open") && urlParam("OpenPop") == "LeadTags") {
                    TagName = $("#TagName").val();
                    if (TagName.trim() == "") {
                        M.toast({ html: "Enter name" }, 1000);
                        return false;
                    }
                    fname = TagName;
                    lname = "";
                    var MString1 = $(".MobileLeadNumber1").val();
                    var MString2 = $(".MobileLeadNumber2").val();
                    var MString3 = $(".MobileLeadNumber3").val();
                    var MString4 = $(".MobileLeadNumber4").val();
                    var MString5 = $(".MobileLeadNumber5").val();
                    var MString6 = $(".MobileLeadNumber6").val();
                    var MString7 = $(".MobileLeadNumber7").val();
                    var MString8 = $(".MobileLeadNumber8").val();
                    var MString9 = $(".MobileLeadNumber9").val();
                    var MString10 = $(".MobileLeadNumber10").val();
                    var FinalString = MString1 + MString2 + MString3 + MString4 + MString5 + MString6 + MString7 + MString8 + MString9 + MString10;
                    mobile = FinalString;
                    salutation = $("#TagSalutation").val();
                    country_code = $("#TagCountryCode").val();
                    AssociateFeedChannelID = $scope.main_model.AssociateFeedChannelID;
                    AgencyContactFeedChannelID = LoginFeedChannelID;
                    EntityFeedChannelID = $scope.main_model.Lead_Channel_EntityFeedChannelID;
                }
                if (!AssociateFeedChannelID || AssociateFeedChannelID == "0") {
                    AssociateFeedChannelID = LoginFeedChannelID;
                }
                var Developer_ID = $scope.LogUserDetail.DevelperID;
                var Agency_ID = $scope.LogUserDetail.AgencyID;
                var projectname = $scope.main_model.Lead_Project_Name;
                var Tagtypedata = "ProjectId-" + ProjectID + "-" + projectname;
                var InteractionFor = "";
                //if ($scope.EntryMode == "Channel Partner Mode") {                    
                //    if ($("#Lead_Tag_customers").hasClass("open") && urlParam("OpenPop") == "LeadTags") {
                //        EntityFeedChannelID = $scope.main_model.Lead_Channel_EntityFeedChannelID;
                //    }
                //    else {
                //        var FeedIDData = ProjectDetail("", "1", ProjectID, "0");
                //        EntityFeedChannelID = FeedIDData[0].entityfeedchannelid;
                //    }
                //}
                var CheckLead = crm_lead_check_tags(EntityFeedChannelID,ProjectID, TagName, country_code, mobile);
                if (CheckLead[0].createlead == "0" || CheckLead[0].createlead == 0) {
                    M.toast({ html: CheckLead[0].message }, 1000);
                    $(".TagSubmit").removeClass("disabled");
                }
                else {
                    LeadIndexFactory.AddLeadManual("3", ProjectID, salutation, fname, lname, email, country_code,
                        mobile, Tagtypedata, SalesChannelID, MediaTypeID, AssociateFeedChannelID, Source, MediaID, EntityFeedChannelID, AgencyFeedChannelID, AgencyContactFeedChannelID).then(function mySuccess(response) {
                            if (response != "") {
                                $scope.Open_Tag_Pop_WithFields(fname + " " + lname, response, "Lead Tag");
                            }
                            else {
                                $("#workteam_updateleads_update").modal("close");
                            }
                            $(".TagSubmit").removeClass("disabled");
                            $scope.Lead_Activity_View($scope.main_model.lead_activity_view);

                        })
                }
            }
            
        }

    }
    
    $(document).on("click", ".ShareUrl", function (e) {
        var GrpvShareobj = "";
        var Url = $(this).attr("Url");
        GrpvShareobj = { title: 'Lead', text: "", url: Url }
        GrpvShare(GrpvShareobj);
    });


    $scope.Open_Site_Visit_Form = function () {
        var obj = "";
        if ($("#workteam_myleads").hasClass("open")) {
            obj = $scope.SingleChildLeadProjects;
        }
        else {
            obj = this.x;
        }
        var LeadThreadID = obj.leadthreadid;
        var project_id = obj.leadtagvalue;
        var associate_id = obj.associate_id;
        var contactid = obj.contactid;
        var User_Fname = obj.fname;
        $scope.main_model.Lead_Project_Name = obj.pname;
        $scope.main_model.Lead_Project_ID = project_id;
        $scope.Selected_ThreadID = LeadThreadID;
        $scope.Lead_User_Name = User_Fname;
        $scope.crm_get_activity_location_type(); 
      
        $scope.main_model.TagSubtypeID = "AST-8";
        $scope.crm_get_ActivityThreadTagType();
        $scope.crm_get_workteam_members(project_id);
        $scope.Crm_Activity_Channel("CAT-4", "");
        today = new Date();
        var mon = month[today.getMonth()];
        var year = today.getFullYear();
        var date = String(today.getDate()).padStart(2, '0');
        var time = today.getTime();
        var dt = new Date();
        dt.setHours(dt.getHours() - 2);
        const BeforeTwoHour = dt
            .toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            })
            .toLowerCase();
        const now = today
            .toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            })
            .toLowerCase();
        var StartDate = mon + " " + date + ", " + year;
        $scope.main_model.Schedule_Date = StartDate;
        $scope.main_model.Schedule_Time = now;
        $scope.main_model.visit_start_time = BeforeTwoHour;
        $scope.main_model.visit_end_time = now;
        //$scope.Get_Site_visits();
        //$scope.buildingname(project_id);
        $scope.inventorywithgenerate_bind(0);
        $scope.OH_get_Buildings_Details(0);
        $scope.OH_Get_wingdetail(0);
        $scope.OH_get_bhknames(0);
        $scope.Projectconfiguration(project_id);
    
        setTimeout(function () {
            $(".Lead_Tag_Activity_ATTTID_1").val(obj.pname);
        
        }, 2000);
        setTimeout(function asso() {
            if ($scope.List_Crm_Activity_Channel) {
                $scope.main_model.activity_channel_id = "CHN-6";
                M.updateTextFields();
            }
            else {
                setTimeout(asso, 100);
            }
        }, 100)
        setTimeout(function asso() {
            if ($scope.Lead_Associate) {
                $scope.main_model.Visit_Associate_ID = associate_id;
                M.updateTextFields();
            }
            else {
                setTimeout(asso, 100);
            }
        }, 100)
        setTimeout(function Loca() {
            if ($scope.Location_Type) {
                    $scope.main_model.loaction_type_id = "7";
                    //$scope.main_model.loaction_type_id = 3;
                    M.updateTextFields();
            }
            else {
                setTimeout(Loca, 100);
            }
        }, 100)
        $scope.main_model.SaveShortlist_Action = "Get";
        $scope.New_Created_QuoteID = "Quote";
        //$scope.Get_Shortlisted_Items(LeadThreadID, "")
        
    }

    $scope.Get_Shortlisted_Items = function (LeadThreadID, ActivityThreadID, Pos) {
        var obj = this.x;
        if (Pos == "Child") {
            obj=this.y;
        }
            $scope.main_model.SaveShortlist_Action = "Get";
            $scope.main_model.SiteVisit_LeadThreadID = LeadThreadID;
            $scope.main_model.SiteVisit_ActivityThreadID = ActivityThreadID;
            $scope.main_model.LeadTagValue = "";
            $scope.main_model.AssociateFeedChannelID = "";
            $scope.main_model.Date1 = "";
            $scope.main_model.Date2 = "";
            $scope.crm_insert_lead_activity_shortlisted_assets();
            var project_id = 0;
            if (Pos == "Child") {
                project_id = this.y.leadtagvalue;
            }
            else {
                if (this.x) {
                    project_id = this.x.leadtagvalue;
                }
                else {
                    project_id = $scope.main_model.Lead_Project_ID;
                }
            }
            if (!$scope.SingleLeadProjects) {
                $scope.SingleLeadProjects = {};
                $scope.SingleLeadProjects.leadtagvalue = project_id;
                $scope.SingleLeadProjects.leadthreadid = LeadThreadID;
            }
            if (!$scope.SingleChildLeadProjects) {
                $scope.SingleChildLeadProjects = {};
                $scope.SingleChildLeadProjects.leadthreadid = LeadThreadID;
                
                $scope.SingleChildLeadProjects.leadtagvalue = project_id;
            }
        $scope.New_Created_QuoteID = "Quote";

            
            $scope.inventorywithgenerate_bind(0);
            $scope.OH_get_Buildings_Details(0);
            $scope.OH_Get_wingdetail(0);
            $scope.OH_get_bhknames(0);
            $scope.Projectconfiguration(project_id);

    }
    $scope.SetPriority = function (type) {
        $scope.main_model.site_priority = type;
    }
    $scope.Get_Unit_Details = function (type) {
        var val = this.x;
        var obj = {
            "generate_unit_name": "", "building_name": "", "wing_name": "", "bhk": "", "area": "", "unitname": "", "total_value": "",
            "currency_symbol": "", "ftotal_value": "", "inventory_id": "", "project_config_id": "", "housingunit_configid": "", "area_unit": ""
        }
        if (type == "Unit") {
            obj.generate_unit_name = val.generate_unit_name;
            obj.building_name = val.building_name;
            obj.wing_name = val.wing_name;
            //obj.bhk = val.bhk;
            obj.bhk = val.config;
            //obj.area = val.area;
            obj.area = val.salable_area;
            //obj.unitname = val.unitname;
            obj.unitname = val.unit_id1;
            obj.total_value = val.total_value;
            //obj.currency_symbol = val.currency_symbol;
            obj.currency_symbol = val.currency;
            //obj.ftotal_value = val.ftotal_value;
            obj.ftotal_value = val.ftotalvalue;
            obj.inventory_id = val.inventory_id;
            obj.project_config_id = val.project_config_id;
            obj.housingunit_configid = val.housingunit_configid;
            obj.area_unit = val.area_unit;
            $scope.SetShortListedValues(obj);
            $(".site_field").addClass("disabled");
        }
        else if (type == "Building") {
            $scope.main_model.site_building = val.building_name;
        }
        else if (type == "Wing") {
            $scope.main_model.site_wing = val.wing_name;
            $scope.main_model.Booking_Wing = val.wing_name;
            $scope.main_model.Booking_WingID = val.wing_id;
        }
        else if (type == "BHK") {
            $scope.main_model.site_bhk = val.basic_config_name;
            $scope.main_model.ConfigID2 = val.housingunit_configid;
        }
        else if (type == "Area Unit") {
            var value = val.total_value;
            value = value.replace(",", "");
            $scope.main_model.site_amount = val.total_value;
            $scope.main_model.site_amount_inr = val.currency + " " + val.ftotal_value;
            $scope.main_model.site_bhk = val.config;
            $scope.main_model.site_area = val.area + " " + val.unit_name;
            $scope.main_model.ConfigID1 = val.project_config_id;
            $scope.main_model.CurrencySymbol = val.currency;
            $scope.main_model.QuantityUnit = val.area_unitid;
            $(".site_field[divType='currency']").addClass("disabled");
            $(".site_field[divType='amount']").addClass("disabled");
        }


        
    }

    $scope.SetShortListedValues = function (val) {
        $scope.main_model.site_unit = val.generate_unit_name;
        $scope.main_model.site_building = val.building_name;
        $scope.main_model.site_wing = val.wing_name;
        $scope.main_model.site_bhk = val.bhk;
        $scope.main_model.site_area = val.area + " " + val.unitname;
        $scope.main_model.site_amount = val.total_value;
        $scope.main_model.site_amount_inr = val.currency_symbol + " " + val.ftotal_value

        $scope.main_model.Inventory_ID = val.inventory_id;
        $scope.main_model.ConfigID1 = val.project_config_id;
        $scope.main_model.ConfigID2 = val.housingunit_configid;
        $scope.main_model.QuantityUnit = val.area_unit;
        $scope.main_model.CurrencySymbol = val.currency_symbol;
    }
    $scope.ShortListed_Items = [];

    $(document).on("change", ".site_visit_unit", function () {
        var val = $(this).val();
        var find = $scope.Crm_Units.findIndex(x=>x.generate_unit_name == val) > -1;
        if (!find) {
            $(".site_field").removeClass("disabled");
            //var obj = {
            //    "generate_unit_name": $scope.main_model.site_unit, "building_name": "", "wing_name": "", "bhk": "", "area": "", "unitname": "", "total_value": "",
            //    "currency_symbol": "", "ftotal_value": "", "inventory_id": "", "project_config_id": "", "housingunit_configid": "", "area_unit": ""
            //}
            //$scope.SetShortListedValues(obj);
        }
    })

    $scope.Add_ShortListed_Assets = function () {
        var site_unit = $scope.main_model.site_unit;
        var site_building = $scope.main_model.site_building;
        var site_wing = $scope.main_model.site_wing;
        var site_bhk = $scope.main_model.site_bhk;
        var site_area = $scope.main_model.site_area;
        var site_amount = $scope.main_model.site_amount;
        var site_amount_inr = $scope.main_model.site_amount_inr;
        var site_priority = $scope.main_model.site_priority;
        var Inventory_ID = $scope.main_model.Inventory_ID;
        var ConfigID1 = $scope.main_model.ConfigID1;
        var ConfigID2 = $scope.main_model.ConfigID2;
        var QuantityUnit = $scope.main_model.QuantityUnit;
        if (!QuantityUnit) {
            QuantityUnit = 4;
        }
        var CurrencySymbol = $scope.main_model.CurrencySymbol;
        var val = $scope.main_model.ShortListed_Form_Type;
        var id = 0;
        
        if (val == "Add") {
            if ($scope.ShortListed_Item_List) {
                id = $scope.ShortListed_Item_List.length + 1;
            }
            else {
                id = 1;
            }
        }
        else {
            id = $scope.ShortListed_Item_ID;
        }
        var obj = {
            "ID": id,
            "Site_Unit": site_unit,
            "Site_Building": site_building,
            "Site_Wing": site_wing,
            "Site_BHK": site_bhk,
            "Site_Area": site_area,
            "Site_Amount": site_amount,
            "Site_Amount_Inr":site_amount_inr,
            "Site_Priority": site_priority,
            "InventoryUnitID": Inventory_ID,
            "ConfigID1": ConfigID1,
            "ConfigID2": ConfigID2,
            "QuantityUnit": QuantityUnit,
            "CurrencySymbol": CurrencySymbol
        }

        

        if (val == "Add") {
            $scope.ShortListed_Items = obj;
            $scope.main_model.ShortListID = 0;
            $scope.Update_Site_Visit_Form(2);
            $scope.Initialise_ShortListed_Form();
        
        }
        else {
            $scope.ShortListed_Items = obj;
            $scope.main_model.ShortListID = id;
            $scope.Update_Site_Visit_Form(2);
            $scope.Initialise_ShortListed_Form();
            //var i = $scope.ShortListed_Items.findIndex(x=>x.ID == $scope.ShortListed_Item_ID);
            //$scope.ShortListed_Items[i] = obj;

        }

    }
    $scope.Initialise_ShortListed_Form = function () {
        $scope.main_model.site_unit = "";
        $scope.main_model.site_building = "";
        $scope.main_model.site_wing = "";
        $scope.main_model.site_bhk = "";
        $scope.main_model.site_area = "";
        $scope.main_model.site_amount = "";
        $scope.main_model.site_priority = "Low";
        $scope.main_model.site_amount_inr = "";

        $scope.main_model.Inventory_ID = "";
        $scope.main_model.ConfigID1 = "";
        $scope.main_model.ConfigID2 = "";
        $scope.main_model.QuantityUnit = "";
        $scope.main_model.CurrencySymbol = "";
        $(".site_field").removeClass("disabled");
    }
    $scope.Open_ShortListed_Assets_Form = function (val) {
        $scope.main_model.ShortListed_Form_Type = val;
        $scope.main_model.site_priority = "Low";
        $scope.Initialise_ShortListed_Form();
        $scope.bind_Currency();
        if (val == "Edit") {
            var id = this.x.shortlistid;
            $scope.ShortListed_Item_ID = id;

            var site_unit = this.x.unitdescription;
            var site_building = this.x.spec1;
            var site_wing = this.x.spec2;
            var site_bhk = this.x.spec3;
            var site_area = this.x.quantity+" "+this.x.unitname;
            var site_amount = this.x.amount;
            var site_priority = this.x.priority;
            var InventoryUnitID = this.x.inventoryid;
            var ConfigID1 = this.x.configid1;
            var ConfigID2=this.x.configid2;
            var QuantityUnit = this.x.quantityunitid;
            var CurrencySymbol = this.x.currency;
            var QuoteID=this.x.quoteid;

            $scope.main_model.Inventory_ID = InventoryUnitID;
            $scope.main_model.ConfigID1 = ConfigID1;
            $scope.main_model.ConfigID2 = ConfigID2;
            $scope.main_model.QuantityUnit = QuantityUnit;
            $scope.main_model.CurrencySymbol = CurrencySymbol;

            $scope.main_model.site_unit = site_unit;
            $scope.main_model.site_building = site_building;
            $scope.main_model.site_wing = site_wing;
            $scope.main_model.site_bhk = site_bhk;
            $scope.main_model.site_area = site_area;
            $scope.main_model.site_amount = site_amount;
            $scope.main_model.site_priority = site_priority;
            $scope.New_Created_QuoteID = QuoteID;
           


            var val = $scope.Crm_Units.findIndex(x=>x.generate_unit_name == site_unit) > -1;
            //if (val) {
            //    $(".site_field").addClass("disabled");
            //}
            //else {
            //    $(".site_field").removeClass("disabled");
            //}

        }
        else if (val == "Delete") {
            $scope.ConfirmText="Do you want to delete ?"
            fnConfirmBoxPopup().then((response) => {
                if (response) {
                    var id = this.x.shortlistid;
                    $scope.main_model.SaveShortlist_Action = "Delete";
                    $scope.main_model.ShortListID = id;
                   
                    $scope.crm_insert_lead_activity_shortlisted_assets();
                    var i = $scope.ShortListed_Item_List.findIndex(x=>x.shortlistid == id);
                    $scope.ShortListed_Item_List.splice(i, 1);
                }
            })
        }
    }

    $scope.crm_insert_lead_activity_shortlisted_assets = function () {
        var ActionType = $scope.main_model.SaveShortlist_Action;
        var LeadThreadID = $scope.main_model.SiteVisit_LeadThreadID;
        var ActivityThreadID = $scope.main_model.SiteVisit_ActivityThreadID;
        var AssetID = $scope.main_model.AssetID;
        if (AssetID == undefined) {
            AssetID = "";
        }
        var InventoryUnitID = $scope.main_model.InventoryUnitID;
        if (InventoryUnitID == undefined) {
            InventoryUnitID = "";
        }
        var ConfigID1 = $scope.main_model.ConfigID1;
        if (ConfigID1 == undefined) {
            ConfigID1 = "";
        }
        var ConfigID2 = $scope.main_model.ConfigID2;
        if (ConfigID2 == undefined) {
            ConfigID2 = "";
        }
        var UnitDescription = $scope.main_model.UnitDescription;
        if (UnitDescription == undefined) {
            UnitDescription = "";
        }
        var Spec1 = $scope.main_model.Spec1;
        if (Spec1 == undefined) {
            Spec1 = "";
        }
        var Spec2 = $scope.main_model.Spec2;
        if (Spec2 == undefined) {
            Spec2 = "";
        }
        var Spec3 = $scope.main_model.Spec3;
        if (Spec3 == undefined) {
            Spec3 = "";
        }
        var Quantity = $scope.main_model.Quantity;
        if (Quantity == undefined) {
            Quantity = "";
        }
        var QuantityUnit = $scope.main_model.QuantityUnit;
        if (QuantityUnit == undefined) {
            QuantityUnit = "";
        }
        var CurrencySymbol = $scope.main_model.CurrencySymbol;
        if (CurrencySymbol == undefined) {
            CurrencySymbol = "";
        }
        //if ($scope.main_model.Amount) {
        //    $scope.main_model.Amount.replace
        //}
        var Amount = $scope.main_model.Amount;
        if (!Amount) {
            Amount = "";
        }
        else {
            Amount = Amount.toString();
            if (Amount.indexOf(",") != -1) {
                Amount = Amount.replace(/,/g, "");
            }
        }
        var Priority = $scope.main_model.Priority;
        if (Priority == undefined) {
            Priority = "";
        }
        var ShortListID = $scope.main_model.ShortListID;
        if (ShortListID == undefined) {
            ShortListID = "";
        }
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var LeadTagValue = $scope.main_model.LeadTagValue;
        if (!LeadTagValue) {
            LeadTagValue = "";
        }
        var AssociateFeedChannelID = $scope.main_model.AssociateFeedChannelID;
        if (!AssociateFeedChannelID) {
            AssociateFeedChannelID = "";
        }
        var Date1 = $scope.main_model.Date1;
        if (!Date1) {
            Date1 = "";
        }
        var Date2 = $scope.main_model.Date2;
        if (!Date2) {
            Date2 = "";
        }
        var QuoteID = $scope.main_model.QuoteID;
        LeadIndexFactory.crm_insert_lead_activity_shortlisted_assets(ActionType, LeadThreadID, ActivityThreadID, AssetID,
             InventoryUnitID, ConfigID1, ConfigID2, UnitDescription, Spec1, Spec2, Spec3,
             Quantity, QuantityUnit, CurrencySymbol, Amount, Priority,ShortListID,QuoteID,
             EntityFeedChannelID, LeadTagValue, AssociateFeedChannelID, Date1, Date2).then(function mySuccess(response) {
                 if (ActionType == "Insert") {
                     $scope.main_model.SaveShortlist_Action = "Get";
                     $scope.crm_insert_lead_activity_shortlisted_assets();
                 }
                 else if (ActionType == "Get") {
                     var obj = $.parseJSON(response.ActionResult.result);
                     $scope.ShortListed_Item_List = obj;
                 }
                 else if (ActionType == "Get On Project Associate") {
                     var obj = $.parseJSON(response.ActionResult.result);
                     $scope.ShortListed_Item_List_Project = obj;
                 }
             })
    }

    $scope.Get_Site_visits = function () {
        $scope.main_model.Activityleadthreadid = $scope.Selected_ThreadID;
        $scope.main_model.ActivityThreadID = "";
        $scope.main_model.CRMActivityTypeID = "";
        $scope.main_model.CRMActivitySubTypeID = "";
        $scope.main_model.CRMActivitystatusID = "";
        $scope.main_model.LeadTagValue = $scope.main_model.Lead_Project_ID;
        $scope.List_Activities_Customers = [];
        $scope.crm_get_lead_activity("1", "20","1");
    }

    $scope.Update_Site_Visit_Form = function (Level) {
        $scope.main_model.InsertTagType = "Site Visit Tag";
        var LeadThreadID = $scope.Selected_ThreadID;
        var OldActivityThreadID = "";
        var ActivitySubTypeID = "AST-8";
        var ActivityChannelID = $scope.main_model.activity_channel_id;
        var ActivityDescription = $scope.main_model.Visit_Description;
       // var schedule_date = $scope.main_model.Schedule_Date + " " + $scope.main_model.Schedule_Time;
        var schedule_date = "";
        if ($scope.main_model.Schedule_Date) {
            schedule_date = GetSqlFormatDate($scope.main_model.Schedule_Date);
        }
        if ($scope.main_model.Schedule_Time == undefined) {
            $scope.main_model.Schedule_Time = "";
        }
        if ($scope.main_model.Schedule_Time) {
            schedule_date = schedule_date + " " + $scope.main_model.Schedule_Time;
        }
        
        var Schedule_Enddate = "";
        var AssociateID = $scope.main_model.Visit_Associate_ID;
        var ActivityReport = $scope.main_model.Visit_Report;
        var OldActivityReport = "";
        var Enddatetime = "";
        var ActivityTagtypedata = "";
        var ActivityLocationTypeID = $scope.main_model.loaction_type_id;

        var site_visit_date = "";
        if ($scope.main_model.Schedule_Date) {
            site_visit_date = GetSqlFormatDate($scope.main_model.Schedule_Date);
        }
        var ActualStart = "";

        if ($scope.main_model.visit_start_time) {
            ActualStart = site_visit_date + " " + $scope.main_model.visit_start_time;
            ActualStart = ActualStart.trim();
        }
        var ActualEnd = "";
        if ($scope.main_model.visit_end_time) {
            ActualEnd = site_visit_date + " " + $scope.main_model.visit_end_time;
            ActualEnd = ActualEnd.trim();
        }
        
        var ActivityStatusID = "";
        var btntype = $(".Activity_Close:checked").attr("btntype");
        if (btntype == "Close") {
            
            ActivityStatusID = "AS-3";
        }
        else {
            ActivityStatusID = "AS-4";
        }
        
        if (Level == 1) {
            if ($("#leads_sitevisit").hasClass("open") && OldActivityThreadID == "") {
                ActivityStatusID = "";
                ActualStart = "";
                ActualEnd = "";
                ActivityReport = "";
            }
            $scope.Crm_Add_Activity(LeadThreadID, OldActivityThreadID, ActivitySubTypeID, ActivityChannelID,
           ActivityDescription, schedule_date, Schedule_Enddate, AssociateID, ActivityReport, OldActivityReport,
            Enddatetime, ActivityTagtypedata, ActivityLocationTypeID, ActualStart, ActualEnd,"",ActivityStatusID);
            //$scope.Selected_Activity_Detail = {};
            //$scope.Selected_Activity_Detail.activitythreadid = "CLA-94096-0000004415";
          
        }
        else if (Level == 2) {
          
            $scope.main_model.SaveShortlist_Action = "Insert";
            $scope.main_model.SiteVisit_LeadThreadID = LeadThreadID;
            $scope.main_model.SiteVisit_ActivityThreadID = $scope.Selected_Activity_Detail.activitythreadid;
            $scope.main_model.AssetID = 0;
          
                var obj = $scope.ShortListed_Items;

                $scope.main_model.InventoryUnitID = obj.InventoryUnitID;

                $scope.main_model.ConfigID1 = obj.ConfigID1;
                $scope.main_model.ConfigID2 = obj.ConfigID2;
                $scope.main_model.UnitDescription = obj.Site_Unit;
                $scope.main_model.Spec1 = obj.Site_Building;
                $scope.main_model.Spec2 = obj.Site_Wing;
                $scope.main_model.Spec3 = obj.Site_BHK;
                $scope.main_model.Quantity = obj.Site_Area.split(" ")[0];
                $scope.main_model.QuantityUnit = obj.QuantityUnit;
                $scope.main_model.CurrencySymbol = obj.CurrencySymbol;
                $scope.main_model.Amount = obj.Site_Amount;
                $scope.main_model.Priority = obj.Site_Priority;
                $scope.main_model.QuoteID = $scope.New_Created_QuoteID;

                if ($scope.main_model.QuoteID == "Quote") {
                    $scope.main_model.QuoteID = "0";
                }

                $scope.crm_insert_lead_activity_shortlisted_assets();
            
        }
        else if (Level == 3) {
            $scope.Submit_LeadThread_TagTypeDate();
        }

       
 

    }
    $scope.CloseQuoteForm = function () {
        var QuoteAmount = {};
        if ($("#addeditshortlistedassest").hasClass("open")) {
            var QuoteID=$scope.New_Created_QuoteID;
            var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
            var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
            var leadtagvalue = $scope.Selected_Lead_Activity.leadtagvalue;
            $.ajax({
                type: "GET",
                url: "/OxyzenCRM/crm_get_lead_quotes",
                data: {
                    LoginFeedChannelID: LoginFeedChannelID, EntityFeedChannelID: EntityFeedChannelID, AssociateFeedChannelID: ""
                    , LeadTagValue: leadtagvalue, LeadStatusID: "", date: "", date1: "", LeadFeedChannelID: "", DealStatusID: "", Buildingid: "", Unitid: "", ConfigurationID: "",
                    city_id: "", LocalityID: "", QuoteID: QuoteID, AgencyFeedChannelID: "0", AgencyContactFeedChannelID: "0"
                },
                async: false,
                success: function (response) {
                    var obj = $.parseJSON(response.ActionResult.result[0]);
                    $scope.main_model.site_amount = obj.table1[0].aiv;
                    $scope.main_model.CurrencySymbol = obj.table1[0].currency;
                }


            });
        }
    }

    $scope.crm_get_activity_location_type = function () {
        LeadIndexFactory.crm_get_activity_location_type().then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result);

            $scope.Location_Type = obj;
            setTimeout(function () {
                $('.updateleads_select').formSelect();
                M.updateTextFields();
            }, 1000);
        });
    
    }

    $scope.main_model.InsertTagType = "Lead Tag";
    $scope.Open_Tag_Pop_WithFields = function (Name, ThreadID, Btntype,Pos) {
        $scope.main_model.InsertTagType = Btntype;
        $scope.Tag_Profile_Name = Name;
        var obj = this.x;
        if (Pos == "Child") {
            obj = this.y;
        }

        if (Btntype == "Lead Tag") {
            $scope.Selected_ThreadID = ThreadID;
            $scope.crm_get_LeadThreadTagType();
            $scope.crm_showLeadThreadTagType(ThreadID);
        }
        else if (Btntype == "Activity Tag") {
            $scope.Selected_Activity_Detail = obj;
            $scope.main_model.TagSubtypeID = obj.activitysubtypeid;
            $scope.crm_get_ActivityThreadTagType();

            
            var ActionType = "Get";
            var ActivityThreadID = obj.activitythreadid;
            $scope.Selected_ThreadID = obj.leadthreadid;
            $scope.Tag_Profile_Name = $scope.Lead_User_Name;
            //$scope.Selected_Activity_Detail = {};
            //$scope.Selected_Activity_Detail.activitythreadid = ActivityThreadID;
            //$scope.main_model.InsertTagType = "Site Visit Tag";
            $scope.crm_insert_Activity_ThreadData(ActionType, ActivityThreadID, "", "");

        }
        $("#addtag_leads").modal("open");
    }

    $scope.crm_get_ActivityThreadTagType = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var ApplicationID = "1";
        var ActivitySubTypeID = $scope.main_model.TagSubtypeID;
        LeadIndexFactory.crm_get_ActivityThreadTagType(EntityFeedChannelID, ApplicationID, ActivitySubTypeID).then(function mySuccess(response) {
            $scope.Lead_Thread_Tag_Type = $.parseJSON(response.ActionResult.result[0]);
            $scope.crm_get_ActivityThreadTag_optionList();
        });
    }

    $scope.crm_get_ActivityThreadTag_optionList = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var ApplicationID = "1";
        LeadIndexFactory.crm_get_ActivityThreadTag_optionList(EntityFeedChannelID, ApplicationID).then(function mySuccess(response) {
            $scope.Lead_Thread_Tag_Options = $.parseJSON(response.ActionResult.result[0]);
            setTimeout(function () {
                $('.updateleads_select').formSelect();
                M.updateTextFields();
                $(".tag_label_locality").addClass("active");
                $(".tag_label").removeClass("active");
            }, 1000)
        })
    }
    $scope.crm_showLeadThreadTagType = function (LeadThreadID) {
        LeadIndexFactory.crm_showLeadThreadTagType(LeadThreadID).then(function mySuccess(response) {
            $scope.Get_Lead_ThreadTagType = $.parseJSON(response.ActionResult.result[0]);
            setTimeout(function () {
                $.each($scope.Get_Lead_ThreadTagType, function (i) {
                    var leadthreadtagdescription = $scope.Get_Lead_ThreadTagType[i].leadthreadtagdescription;
                    var AutoID = $scope.Get_Lead_ThreadTagType[i].leadthreadtagtypeid.replace("-", "_");
                    var value = $scope.Get_Lead_ThreadTagType[i].value;
                    $(".Lead_Tag_" + AutoID).val(value);

                });
            }, 1000);
        });
    }

    $scope.crm_get_LeadThread_Tag_OptionList = function () {
        LeadIndexFactory.crm_get_LeadThread_Tag_OptionList($scope.LogUserDetail.EntityFeedChannelID).then(function mySuccess(response) {
            $scope.Lead_Thread_Tag_Options = $.parseJSON(response.ActionResult.result[0]);
            setTimeout(function () {
                $('.updateleads_select').formSelect();
                M.updateTextFields();
                $(".tag_label_locality").addClass("active");
                $(".tag_label").removeClass("active");
            }, 1000)
        });
    }
    $scope.crm_get_LeadThreadTagType = function () {
        LeadIndexFactory.crm_get_LeadThreadTagType($scope.LogUserDetail.EntityFeedChannelID).then(function mySuccess(response) {
            $scope.Lead_Thread_Tag_Type = $.parseJSON(response.ActionResult.result[0]);
            $scope.crm_get_LeadThread_Tag_OptionList();
        });
    }

    $scope.Lead_For_Stats = function (obj,Mode) {
        
        if (Mode == "Once") {
            $scope.main_model.Selected_Date_Type = "Lifetime";
            $scope.main_model.Selected_dateType = "Lifetime";
            $scope.main_model.Selected_MinDate = "";
            $scope.main_model.Selected_MaxDate = "";
            $scope.main_model.Selected_Count = 0;
            $scope.UDF_DateRange();

        }
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        //var AssociateFeedChannelID = "";
        var Leadtagvalue = obj.leadtagvalue;
        if (obj.project != undefined) {
            $scope.SummaryProjectID = obj.leadtagvalue;
            $scope.SummaryProjectName = obj.project;
            $scope.SummaryProjectLogo = obj.project_logo;
        }        
        var AgencyFeedChannelID = $scope.AgencyFeedChannelID;
        var AgencyContactFeedChannelID = "0";
        if ($scope.EntryMode == "Channel Partner Mode") {
            //AgencyFeedChannelID = $scope.AgencyFeedChannelID;
            AgencyContactFeedChannelID = $scope.AgencyContactFeedChannelID;
            LoginFeedChannelID = "0";
            //EntityFeedChannelID = "0";
        }
        var date = $scope.main_model.Filter_Leads_Date;
        var date1 = $scope.main_model.Filter_Leads_Date1;
        var Source = $scope.main_model.Filter_Leads_SourceName;
        var AssociateFeedChannelID = $scope.main_model.Filter_Leads_AssociateFeedChannelID;
        var CampaignID = $scope.main_model.Filter_Leads_CampaignID;
        var MediaID = $scope.main_model.Filter_Leads_MediaID;
        var PipelineThreshold1 = $scope.main_model.PipelineThreshold1;
        var PipelineThreshold2 = $scope.main_model.PipelineThreshold2;
        var StageID = $scope.main_model.Filter_Leads_StageID;
        var StatusID = $scope.main_model.Filter_StatusID;
        if (!StatusID) {
            StatusID = "";
        }
        if (date == undefined) {
            date = "";
        }
        if (date1 == undefined) {
            date1 = "";
        }
        if (Source == undefined) {
            Source = "";
        }
        if (AssociateFeedChannelID == undefined) {
            AssociateFeedChannelID = "";
        }
        if (CampaignID == undefined) {
            CampaignID = "";
        }
        if (MediaID == undefined) {
            MediaID = "";
        }
        if (PipelineThreshold2 == undefined || PipelineThreshold2 == "0") {
            PipelineThreshold2 = "100";
        }
        var LeadThreadID = "";
        var search_text = "";
        var Index = "0";
        LeadIndexFactory.crm_get_Lead_Project_summary(LoginFeedChannelID, EntityFeedChannelID, AssociateFeedChannelID, Leadtagvalue,
            StatusID, LeadThreadID, search_text, date, date1, StageID, CampaignID, MediaID, Source, PipelineThreshold1, PipelineThreshold2, Index,
            AgencyFeedChannelID, AgencyContactFeedChannelID, "1", "20").then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Project_Stats = obj;
        })
    }
    $scope.Lead_Title = "Add Lead";
    $scope.Lead_For_Create = function (project_id, pname) {
        $scope.Lead_Title = "Add Lead";
        $scope.main_model.Lead_Project_Name = pname;
        $scope.main_model.Lead_Project_ID = project_id;
        $scope.main_model.Lead_ProjectCollection_Name = "Project collection";
        $scope.ShowChannels();
        $scope.main_model.sourcetext = "Walk-In";
        FilerValues = 1;
        $scope.RE_getMediaType();
        $scope.ShowProjects();
        $scope.bind_CountryCode();
        //$scope.ShowAssociateDetails(project_id);
        
        
        if ($scope.EntryMode == "Channel Partner Mode") {
            $scope.main_model.LeadChannelsID = 1;
            $(".Lead_LeadChannels").html("B2B Sales (Aggregators)");
            $scope.main_model.sourcetext = "Agency";
            $(".EnabledForAgency").removeClass("disabled-content");
            $(".DisabledForAgency").addClass("disabled-content");
            var AgencyFeedChannelID = $scope.AgencyFeedChannelID;
            $scope.main_model.Lead_ProjectCollection_Name = "";
            $scope.crm_get_Campaign(0, AgencyFeedChannelID);
        }
        else {
            if (project_id == "0") {
                $(".EnabledForAgency").removeClass("disabled-content");
            }
            else {
                $(".EnabledForAgency").addClass("disabled-content");
            }
            $(".DisabledForAgency").removeClass("disabled-content");
            $scope.main_model.LeadChannelsID = 2;
            $(".Lead_LeadChannels").html("B2C Sales (Direct)");

            //$scope.crm_get_workteam_members(project_id);
            $scope.ForLeadAssociate(project_id, $scope.LogUserDetail.EntityFeedChannelID);
            $scope.crm_get_Campaign(0, $scope.LogUserDetail.EntityFeedChannelID);
        }
        //$(".Lead_Project_Name").addClass("disabled-content");
        $scope.Selected_ThreadID = 0;
        $scope.main_model.Leadcampaignid = 0;
        
        $scope.main_model.media_descriptionID = 10;
        $(".Lead_Media").html("None");
        $scope.main_model.LeadAssociateID = "";
        $scope.main_model.AssociateFeedChannelID = "0";
        $(".Lead_AssociateName").html($scope.LogUserDetail.LoginName);
        $scope.main_model.Lead_Associate_Fname = "";
        $scope.main_model.Lead_Associate_Lname = "";
        $scope.main_model.Lead_Associate_Email = "";
        $scope.main_model.Lead_Associate_Mobile = "";
        $scope.main_model.CountryCode = "+91";
        setTimeout(function run() {
            if (FilerValues == 0) {
                $(".Lead_Media_ID").val("10");
                if ($scope.EntryMode == "Channel Partner Mode") {
                    $(".Lead_Sales_Channel").find("option[value='1']").attr("selected", "selected");
                }
                else {
                    $(".Lead_Sales_Channel").find("option[value='2']").attr("selected", "selected");
                }
                $('.updateleads_select').formSelect();
                //$('#Lead_Media_ID').formSelect();
                //$('#Lead_Sales_Channel').formSelect();
                M.updateTextFields();
            }
            else {
                setTimeout(run, 1000);
            }

        }, 1000);
    }
    $scope.ProjectCollection = function () {
        var FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        
        if ($scope.EntryMode == "Channel Partner Mode") {
            FeedChannelID = $scope.AgencyFeedChannelID;
        }
        var AlbumTypeID = "29";
        GetAllAlbumsDetail("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0", "0");
    }
    function SingleAlbumDetail(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum) {
        var Result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllAlbums",
            data: { AlbumID: AlbumID, Uploads: Uploads, AlbumMode: AlbumMode, AlbumName: AlbumName, FeedChannelID: FeedChannelID, AlbumTypeID: AlbumTypeID, PageID: PageID, PageSize: PageSize, SearchString: SearchString, IncludePublicAlbum: IncludePublicAlbum, ExcludeMediaAlbum: ExcludeMediaAlbum },
            async: false,
            success: function (response) {
                Result = response._SingleAlbumPhotos;
            }

        })
        return Result;
    }
    function crm_lead_check_tags(EntityFeedChannelID,ProjectID, TagName, TagMobileCountryCode, TagMobile) {
        var Result = "";
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/crm_lead_check_tags",
            data: { EntityFeedChannelID:EntityFeedChannelID,ProjectID: ProjectID, TagName: TagName, TagMobileCountryCode: TagMobileCountryCode, TagMobile: TagMobile },
            async: false,
            success: function (response) {
                Result = $.parseJSON(response.ActionResult.result[0]);
            }
        })
        return Result;
    }
    function ProjectDetail(ProjectName, PageID, ProjectID, FeedID) {
        var Result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/OH_get_projects",
            data: { ProjectName: ProjectName, PageID: PageID, ProjectID: ProjectID, FeedID: FeedID },
            async: false,
            success: function (response) {
                Result = $.parseJSON(response.ActionResult.result).table;
            }
        })
        return Result;
    }
    function GetAllAlbumsDetail(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum) {
        var result = "";
        LeadIndexFactory.GetAllAlbums(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum).then(function mySuccess(response) {
            if (AlbumMode == "1") {
                if (PageID == "1") {
                    $scope.SavedItemDetails = response._AlbumDetails;                    
                }
                else {
                    $scope.SavedItemDetails = $scope.SavedItemDetails.concat(response._AlbumDetails);
                }
            }
            else if (AlbumMode == "4") {
                if (PageID == "1") {
                    $scope.GetAllCollectionSingle = response._SingleAlbumPhotos;
                }
                else {
                    $scope.GetAllCollectionSingle._SingleAlbumPhotos = $scope.GetAllCollectionSingle._SingleAlbumPhotos.concat(response._SingleAlbumPhotos);
                }
                result = $scope.GetAllCollectionSingle;
            }
            
        })
        
    }

    $scope.Get_Associate_Details = function () {
        var obj = "";
        var FeedChannelID = "";
        if ($("#workteam_myleads").hasClass("open")) {
            obj = $scope.SingleChildLeadProjects;
        }

        else {
            obj = this.x;
            $scope.SingleChildLeadProjects = this.x;
        }
        if (obj != undefined) {
            FeedChannelID = obj.associatefeedchannelid;
            $scope.main_model.EntityName = obj.entityname;
        }

        if ($("#projectquotation").hasClass("open")) {
            $scope.main_model.EntityName = this.key.split(",")[6];
            FeedChannelID = this.key.split(",")[7];
        }
        LeadIndexFactory.get_LoginUser_detail(FeedChannelID).then(function mySuccess(response) {
            $scope.Lead_Associate_Details = response;
        });
    }
    $scope.Open_Reassign_Form = function () {
        var obj = "";
        var LeadThreadID = "";
        var project_id = "";
        var associate_id = "";
        var entityname = "";
        var full_name = "";
        var pname = "";
        var entityfeedchannelid = "";
        var associatefeedchannelid = "";
        if ($("#workteam_myleads").hasClass("open")) {
            obj = $scope.SingleChildLeadProjects;
        }
        else {
            obj = this.x;
            if ($("#workteam_leaduserinfo").hasClass("open")) {
                obj = $scope.SingleChildLeadProjects;
            }
        }
        if ($scope.EntryMode == "Channel Partner Mode") {
            $(".DisableForPartner").addClass("disabled-content");
        }
        else {
            $(".DisableForPartner").removeClass("disabled-content");
        }
        $(".SelectEntityForReassign").addClass("disabled-content");
        if ($("#projectquotation").hasClass("open")) {


            LeadThreadID = this.key.split(",")[4];
            $scope.Selected_ThreadID = LeadThreadID;
            project_id = this.key.split(",")[8];
            associate_id = this.key.split(",")[10];
            entityname = this.key.split(",")[6];
            full_name = this.key.split(",")[12];
            pname = this.key.split(",")[9];
            entityfeedchannelid = this.key.split(",")[11];
            associatefeedchannelid = this.key.split(",")[7];
        }
        if ($("#LeadStatistics").hasClass("open")) {
            var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
            project_id = $scope.SummaryProjectID;
            associate_id = 0;
            entityname = GetUserName(EntityFeedChannelID).full_name;;
            full_name = obj.title;
            pname = $scope.SummaryProjectName;
            entityfeedchannelid = EntityFeedChannelID;
            associatefeedchannelid = obj.associatefeedchannelid;
        }
        else {
            if (obj != undefined) {

                LeadThreadID = obj.leadthreadid;
                $scope.Selected_ThreadID = LeadThreadID;
                project_id = obj.leadtagvalue;
                associate_id = obj.associate_id;
                entityname = obj.entityname;
                full_name = obj.full_name;
                pname = obj.pname;
                entityfeedchannelid = obj.entityfeedchannelid;
                associatefeedchannelid = obj.associatefeedchannelid;
            }
        }

        $scope.main_model.Lead_EntityList_Name = entityname;
        $scope.main_model.Lead_Associate_Name = full_name;
        $scope.main_model.Lead_Associate_ID = associate_id;
        $scope.main_model.Lead_Project_Name = pname;
        $scope.main_model.Lead_Project_ID = project_id;
        $scope.main_model.Old_ProjectID = project_id;
        $scope.main_model.Old_EntityFeedChannelID = entityfeedchannelid;
        $scope.main_model.Old_AssociateFeedChannelID = associatefeedchannelid;
        $scope.main_model.Lead_Associate_FeedChannel_ID = associatefeedchannelid;
        $scope.ShowProjects();
        $scope.crm_get_workteam_members(project_id);
        $scope.Get_EntityList();
    }
    $scope.Select_Lead_Project = function () {
        $scope.main_model.Lead_Project_Name = this.x.name;
        $scope.main_model.Lead_Project_ID = this.x.project_id;
        $scope.main_model.Filter_Lead_Project_Name = this.x.name;
        $scope.main_model.Filter_Leads_ProjectID = this.x.project_id;
        $scope.main_model.Lead_Associate_Name = "";
        $scope.main_model.Lead_Associate_ID = 0;
        var project_id = this.x.project_id;
        //$scope.ShowAssociateDetails(project_id);
        $scope.crm_get_workteam_members(project_id);
        $scope.ForLeadAssociate(project_id, $scope.LogUserDetail.EntityFeedChannelID);
    }
    $scope.Select_Lead_ProjCollection = function () {
        $scope.main_model.Lead_ProjectCollection_Name = this.x.AlbumName;
        $scope.main_model.Lead_ProjectCollection_FeedID = this.x.FeedID;
        $scope.main_model.Lead_ProjectCollection_AlbumID = this.x.AlbumID;
        $("#ProjCollectionName").html();
    }

    $scope.Select_Tag_Project = function () {
        $scope.main_model.Lead_Project_Name = this.x.project_name;
        $scope.main_model.Lead_Project_ID = this.x.project_id;
        $scope.main_model.Filter_Lead_Project_Name = this.x.project_name;
        $scope.main_model.Filter_Leads_ProjectID = this.x.project_id;
        $scope.main_model.Lead_Associate_Name = "";
        $scope.main_model.Lead_Associate_ID = 0;
        $(".TagProjName").html(this.x.project_name);
        $(".TagProjImage").attr("src", this.x.projectlogo);
        $scope.main_model.CountryCode = "+91";
        $("#TagCountryCode").val($scope.main_model.CountryCode);
        $("#TagCountryCode").find("option[value='" + $scope.main_model.CountryCode + "']").attr("selected", "selected");
        $scope.Selected_ThreadID = 0;
        $scope.main_model.Leadcampaignid = 0;
        $scope.main_model.media_descriptionID = 10;
        $(".Lead_Media").html("None");
        if ($scope.EntryMode == "Channel Partner Mode" || ($("#Lead_Tag_customers").hasClass("open") && urlParam("OpenPop") == "LeadTags")) {
            $scope.main_model.sourcetext = "Agency";
            $scope.main_model.LeadChannelsID = 1;
            $(".Lead_LeadChannels").html("B2B Sales (Aggregators)");
        }
        else {
            $scope.main_model.sourcetext = "Walk-In";
            $scope.main_model.LeadChannelsID = 2;
            $(".Lead_LeadChannels").html("B2C Sales (Direct)");
        }
        $scope.GetProjectLeadRecord("", "0", "", "1", "20", this.x.project_id, "");//Tags
        $scope.Tag_Lead("", this.x.project_id, "1");
    }
    $scope.SelectTagAgency = function () {
        
        $scope.main_model.Lead_Project_Agency = this.x.PageName;
        $scope.main_model.Lead_Project_Agency_FeedChannelID = this.x.FeedChannelID;
        if ($("#workteam_updateleads_update").hasClass("open")) {
            setTimeout(function () {
                M.updateTextFields();
            }, 300)
        }
        else {
            $scope.TagCompany = 1;
            $(".TagAgencyName").html(this.x.PageName);
            $(".TagAgencyImage").attr("src", this.x.PageLogo);
            var Project_ID = $scope.main_model.Lead_Project_ID;
            if (Project_ID) {
                $scope.Tag_Lead("", Project_ID, "1");
            }
            else {
                $scope.Tag_Lead("", "0", "1");
            }
        }
    }
    $(document).on("keyup", "#SearchAgencyTagText", function () {
        if ($(this).val().length > 3) {
            var MyPagesOnly = "0";
            if ($("#Lead_Tag_customers").hasClass("open")) {
                MyPagesOnly = "1";
            }
            $scope.GetTagAgency($(this).val(), MyPagesOnly);
        }
    })


    $scope.Select_Tag_Channel = function () {
        $scope.main_model.Lead_Channel_EntityFeedChannelID = this.x.feedchannelid;
        if ($scope.EntryMode == "Channel Partner Mode") {
            $scope.LogUserDetail.EntityFeedChannelID = this.x.feedchannelid;
        }
        //else {
        //    $scope.main_model.Lead_Project_Agency_FeedChannelID = this.x.feedchannelid;
        //}
        $scope.main_model.Logo = this.x.logo;
        $scope.main_model.Title = this.x.title;
        $(".TagChannelName").html(this.x.title);
        $(".TagChannelImage").attr("src", this.x.logo);
        var ProjectID = $scope.main_model.Lead_Project_ID;
        $scope.ForLeadAssociate(ProjectID, this.x.feedchannelid);
    }
    $scope.BindChannelList = function (LoginMode,Mode) {
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var EntityAgencyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var ProjectID = $scope.main_model.Lead_Project_ID;
        if (Mode == "Add_CP") {
            //ProjectID = $scope.main_model.CP_Project_ID;
            //if (!ProjectID) {
            //    alert("Select Project");
            //    return false;
            //}
            //$("#Add_CP").modal("open");
        }
        else {
            if (!ProjectID) {
                alert("Select Project");
                return false;
            }
            $("#LeadTag_Channel").modal("open");
        }
        //var LoginMode = "CP";
        if ($scope.EntryMode == "Channel Partner Mode") {
            //LoginMode = "P";
            //ProjectID = $scope.main_model.Lead_Project_ID;
            EntityAgencyFeedChannelID = $scope.AgencyFeedChannelID;
            //LoginFeedChannelID = "0";
        }
        if ($("#Lead_Tag_customers").hasClass("open") && urlParam("OpenPop") == "LeadTags") {
            EntityAgencyFeedChannelID = $scope.main_model.Lead_Project_Agency_FeedChannelID;
        }
        $scope.crm_get_lead_channelpartners_principals(LoginMode, EntityAgencyFeedChannelID, LoginFeedChannelID, ProjectID, "1", "", "1", "10");
    }
    $(document).on("keyup", "#ChannelText", function () {
        if ($(this).val().length > 3) {
            var LoginMode = "CP";
            var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
            var EntityAgencyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
            var ProjectID = $scope.main_model.Lead_Project_ID;
            if ($scope.EntryMode == "Channel Partner Mode") {
                EntityAgencyFeedChannelID = $scope.AgencyFeedChannelID;
            }
            if ($("#Lead_Tag_customers").hasClass("open") && urlParam("OpenPop") == "LeadTags") {
                EntityAgencyFeedChannelID = $scope.main_model.Lead_Project_Agency_FeedChannelID;
            }
            $scope.crm_get_lead_channelpartners_principals(LoginMode, EntityAgencyFeedChannelID, LoginFeedChannelID, ProjectID, "1", $(this).val(), "1", "10");
        }
    });
    $scope.Bind_AddCP = function () {

    }
    $scope.Select_Tag_Associate = function () {
        $scope.main_model.AssociateFeedChannelID = this.x.feedchannelid;
        $(".TagAssociateName").html(this.x.name);
        $(".TagAssociateImage").attr("src", this.x.pic);
    }
    $(document).on("keyup", ".ListSearchText", function () {
        if ($(this).val().length > 3) {
            var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
            var EntityAgencyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
            var ProjectID = "0";
            var LoginMode = "P";
            if ($scope.EntryMode == "Channel Partner Mode") {
                LoginMode = "CP";
                EntityAgencyFeedChannelID = $scope.AgencyFeedChannelID;
            }
            //if ($("#Add_CP").hasClass("open")) {
            //    LoginMode = "P";
            //}
            $scope.crm_get_lead_channelpartners_principals(LoginMode, EntityAgencyFeedChannelID, LoginFeedChannelID, ProjectID, "1", $(this).val(), "1", "10");
        }
    });
    $scope.crm_get_lead_channelpartners_principals = function (LoginMode, EntityAgencyFeedChannelID, LoginFeedChannelID, ProjectID, ApplicationID, SearchString, PageID, PageSize) {

        LeadIndexFactory.crm_get_lead_channelpartners_principals(LoginMode, EntityAgencyFeedChannelID, LoginFeedChannelID, ProjectID, ApplicationID, SearchString, PageID, PageSize).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Tag_ChannelList = obj;            
            //if (LoginMode=="CP") {
            //    $scope.AgencyFeedChannelID = obj[0].feedchannelid;
            //}
            //else if (LoginMode=="P") {
            //    $scope.LogUserDetail.EntityFeedChannelID = obj[0].feedchannelid;
            //}
        });
    }
    $scope.crm_get_lead_channelpartners_principals("P", $scope.LogUserDetail.EntityFeedChannelID, $scope.LogUserDetail.LoginFeedChannelID, "0", "1", "", "1", "10");
    $scope.Open_CP = function (Mode) {
        $scope.CP_Mode = Mode;
        if (Mode == "Edit") {
            var Data = this.x;
            $(".CP_EditMode").addClass("disabled-content");
            $scope.main_model.CP_Project_ID = Data.project_id;
            $scope.main_model.CP_FeedChannelID = Data.cpfeedchannelid;
            $scope.main_model.CP_AssociateFeedChannelID = Data.cpcontactfeedchannelid;
            $(".CP_Project_Title").html(Data.projecttitle);
            $(".CP_Project_Logo").attr("src", Data.projectlogo);
            $(".CP_Title").html(Data.cptitle);
            $(".CP_Logo").attr("src", Data.cplogo);
            $scope.ForLeadAssociate($scope.main_model.CP_Project_ID, Data.cpfeedchannelid);
            $(".CP_Contact_Title").html(Data.cpcontacttitle);
            $(".CP_Contact_Logo").attr("src", Data.cpcontactlogo);
            $(".CP_CommissionStructureName").html(Data.salescommissionname);
            $("#CP_CommissionStructure option").removeAttr("selected");
            $("#CP_CommissionStructure option[value='" + Data.salescommissionid + "']").attr("selected", "selected");
            var entityfeedchannelid = Data.entityfeedchannelid;
            var entitycontactfeedchannelid = Data.entitycontactfeedchannelid;
        }
        else {
            $scope.main_model.CP_Project_ID = "";
            $scope.main_model.CP_FeedChannelID = "";
            $scope.main_model.CP_AssociateFeedChannelID = "";
            $(".CP_Project_Title,.CP_Title,.CP_Contact_Title,.CP_CommissionStructureName").html("Select");
            $(".CP_Project_Logo,.CP_Logo,.CP_Contact_Logo").attr("src", "/workplace_resfile/images/userphotoicon.jpg");
            $("#CP_CommissionStructure option").removeAttr("selected");
            $("#CP_CommissionStructure option[value='0']").attr("selected", "selected");
            $(".CP_EditMode").removeClass("disabled-content");
        }
    }
    $scope.Select_CP = function () {
        $scope.main_model.CP_FeedChannelID = this.x.FeedChannelID;
        $scope.main_model.CP_Logo = this.x.PageLogo;
        $scope.main_model.CP_Title = this.x.PageName;
        $(".CP_Title").html(this.x.PageName);
        $(".CP_Logo").attr("src", this.x.PageLogo);
        $scope.ForLeadAssociate($scope.main_model.CP_Project_ID, this.x.FeedChannelID);
    }
    $scope.Select_CP_Contact = function () {
        $scope.main_model.CP_AssociateFeedChannelID = this.x.feedchannelid;
        $scope.main_model.CP_Contact_Logo = this.x.pic;
        $scope.main_model.CP_Contact_Title = this.x.name;
        $(".CP_Contact_Title").html(this.x.name);
        $(".CP_Contact_Logo").attr("src", this.x.pic);
    }
    $scope.Select_CP_Project = function () {
        $scope.main_model.CP_Project_Title = this.x.project_name;
        $scope.main_model.CP_Project_Logo = this.x.projectlogo;
        $scope.main_model.CP_Project_ID = this.x.project_id;
        $scope.main_model.Lead_Project_ID = this.x.project_id;
        $(".CP_Project_Title").html(this.x.project_name);
        $(".CP_Project_Logo").attr("src", this.x.projectlogo);
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        if ($scope.CallingFrom =="Booking") {
            $scope.Set_Booking_Project_Values($scope.main_model.CP_Project_Title, $scope.main_model.Lead_Project_ID)
        }
        //$scope.crm_insert_sales_commission("get project Commision", EntityFeedChannelID, "", "", "", "", "", "",
        //    "0", "", "", "", "0", "0", "0", $scope.main_model.Lead_Project_ID, "-1", "", "", "", "", "");
    }
    $scope.Bind_CP = function () {
        $scope.crm_get_workteam_members(0);
    }
    $scope.Save_CP = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var EntityContactFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        if ($scope.EntryMode == "Channel Partner Mode") {
            EntityContactFeedChannelID = $scope.AgencyContactFeedChannelID;
            EntityFeedChannelID = $scope.AgencyFeedChannelID;
        }
        var CPFeedChannelID = $scope.main_model.CP_FeedChannelID;
        var CPContactFeedChannelID = $scope.main_model.CP_AssociateFeedChannelID;
        var ProjectID = $scope.main_model.CP_Project_ID;
        if (!ProjectID) {
            alert("Select Project");
            return false;
        }
        if (!CPFeedChannelID) {
            alert("Select Channel");
            return false;
        }
        var CommissionStructureID = $("#CP_CommissionStructure").val();
        $scope.crm_insert_channel_partner_assignments("Insert", EntityFeedChannelID, EntityContactFeedChannelID, CPFeedChannelID, CPContactFeedChannelID, ProjectID, "", "", "", CommissionStructureID);
    }
    $scope.GetChannelPartners = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var EntityContactFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        if ($scope.EntryMode == "Channel Partner Mode") {
            EntityContactFeedChannelID = $scope.AgencyContactFeedChannelID;
            EntityFeedChannelID = $scope.AgencyFeedChannelID;
        }
        $scope.crm_insert_channel_partner_assignments("Get CP", EntityFeedChannelID, EntityContactFeedChannelID, "0", "0", "0", "", "", "", "");
        $scope.crm_insert_sales_commission("Get", EntityFeedChannelID, "", "", "", "", "", "",
            "0", "", "", "", "0", "0", "0", "", "", "", "", "", "0");

    }
    $scope.crm_insert_channel_partner_assignments = function (ActionType, EntityFeedChannelID, EntityContactFeedChannelID, CPFeedChannelID, CPContactFeedChannelID, ProjectID, InviteStatus, InvitedDate, JoiningDate, CommissionStructureID) {

        LeadIndexFactory.crm_insert_channel_partner_assignments(ActionType, EntityFeedChannelID, EntityContactFeedChannelID, CPFeedChannelID, CPContactFeedChannelID, ProjectID, InviteStatus, InvitedDate, JoiningDate, CommissionStructureID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ActionType == "Get P") {
                $scope.My_P_Lists = obj;
            }
            else if (ActionType == "Get CP") {
                $scope.My_CP_Lists = obj;
            }
            else if (ActionType == "Insert" || ActionType == "Delete") {
                $scope.crm_insert_channel_partner_assignments("Get CP", EntityFeedChannelID, EntityContactFeedChannelID, "0", "0", "0", "", "", "","");
            }
        });
    }
    $scope.Open_CP_Info = function () {
        $scope.CP_Name = this.x.cptitle;
        $scope.CP_projectlogo = this.x.projectlogo;
        $("#ChannelPartnerInfo_Page").modal("open");
    }
    $scope.Delete_CP = function () {
        $scope.DataToDelete = {};
        var Data = this.x;
        $scope.DataToDelete.Mode = "My_CP";
        $scope.DataToDelete.EntityFeedChannelID = Data.entityfeedchannelid;
        $scope.DataToDelete.EntityContactFeedChannelID = Data.entitycontactfeedchannelid;
        $scope.DataToDelete.CPFeedChannelID = Data.cpfeedchannelid;
        $scope.DataToDelete.CPContactFeedChannelID = Data.cpcontactfeedchannelid;
        $scope.DataToDelete.ProjectID = Data.projectid;
    }
    $scope.DeleteData = function () {
        var Data = $scope.DataToDelete;
        if (Data.Mode == "My_CP") {
            var EntityFeedChannelID = Data.EntityFeedChannelID;
            var EntityContactFeedChannelID = Data.EntityContactFeedChannelID;
            var CPFeedChannelID = Data.CPFeedChannelID;
            var CPContactFeedChannelID = Data.CPContactFeedChannelID;
            var ProjectID = Data.ProjectID;
            $scope.crm_insert_channel_partner_assignments("Delete", EntityFeedChannelID, EntityContactFeedChannelID, CPFeedChannelID, CPContactFeedChannelID, ProjectID, "", "", "","");

        }
        else if (Data.Mode == "Comm_Stru") {
            var EntityFeedChannelID = Data.EntityFeedChannelID;
            var SalesCommissionID = Data.SalesCommissionID;
            $scope.crm_insert_sales_commission("Delete", EntityFeedChannelID, SalesCommissionID, "", "", "", "", "",
                "0", "", "", "", "0", "0", "0", "", "", "", "", "", "0");
        }
        else if (Data.Mode == "Comm_St_Slab") {
            var EntityFeedChannelID = Data.EntityFeedChannelID;
            var SalesCommissionID = Data.SalesCommissionID;
            var SlabID = Data.SlabID;
            $scope.crm_insert_sales_commission("Delete slab", EntityFeedChannelID, SalesCommissionID, "", "", "", "", "",
                SlabID, "", "", "", "0", "0", "0", "", "", "", "", "", "0");
            $("#AddCommissionStructureDetails_page").modal("close");
        }
        else if (Data.Mode == "CS_Project") {
            var EntityFeedChannelID = Data.EntityFeedChannelID;
            //var ProjectID = Data.ProjectID;
            var WorkteamID = Data.WorkteamID;
            var WorkteamConfigID = Data.WorkteamConfigID;
            var CommissionDirection = Data.CommissionDirection;
            var ChannelPartnerFeedChannelID = Data.ChannelPartnerFeedChannelID;
            //var SalesChannelID = Data.SalesChannelID;
            //var WorkspaceID = Data.WorkspaceID;
            //var SpaceID = Data.SpaceID;
            var SalesCommissionID = Data.SalesCommissionID;
            //var ApplicationID = Data.ApplicationID;
            $scope.crm_insert_sales_commission("Delete project Commision", EntityFeedChannelID, SalesCommissionID, "", "", "", "", "",
                "0", "", "", "", "0", "0", "0", WorkteamID, WorkteamConfigID, CommissionDirection, ChannelPartnerFeedChannelID, "", "0");
        }
        else if (Data.Mode == "STR_Dis") {
            var EntityFeedChannelID = Data.EntityFeedChannelID;
            var ApplicationID = Data.ApplicationID;
            var CommissionRoleID = Data.CommissionRoleID;
            $scope.crm_insert_SalesTeamRevenue_Distribution("Delete", EntityFeedChannelID, ApplicationID, CommissionRoleID, "");
        }
        else if (Data.Mode == "STR_Share") {
            var EntityFeedChannelID = Data.EntityFeedChannelID;
            var WorkteamID = Data.WorkteamID;
            var WorkteamConfigID = Data.WorkteamConfigID;
            $scope.crm_insert_SalesTeamRevenue_Share("Delete", EntityFeedChannelID, WorkteamID, WorkteamConfigID, "0", "0","");
        }
        else if (Data.Mode == "P_ShareArticle") {
            var EntityFeedChannelID = Data.EntityFeedChannelID;
            var projectid = Data.projectid;
            var articleid = Data.articleid;
            $scope.crm_insert_knowledge_base_initial_share("Delete", projectid, articleid, "0", "0");
        }
        else if (Data.Mode == "PostSale_Comm_Member") {
            var EntityFeedChannelID = Data.EntityFeedChannelID;
            var ApplicationID = Data.ApplicationID;
            var CommissionRoleID = Data.CommissionRoleID;
            $scope.crm_insert_Sales_bill_commission_role_assignment("Delete", EntityFeedChannelID, ApplicationID, CommissionRoleID, "", "");
        }
        else if (Data.Mode == "Remarks") {
            var SystemDate = Data.SystemDate;
            var LeadThreadID = $scope.RemarkLeadThreadID;
            var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
            var LeadThreadTagTypeID = "LTTTID-11";
            $scope.InsertLeadThreadTagdata("Delete", LeadThreadID, LoginFeedChannelID, LeadThreadTagTypeID, "", SystemDate);
        }
    }
    $scope.ChannelFilter = 0;
    $scope.SetChannelFilter = function () {
        var obj = this.x;
        if ($scope.EntryMode == "Channel Partner Mode") {
            $scope.LogUserDetail.EntityFeedChannelID = obj.feedchannelid;
        }
        else {
            $scope.AgencyFeedChannelID = obj.feedchannelid;
        }
        $scope.ChannelFilterName = obj.title;
        $scope.ChannelFilterImage = obj.logo;
        $scope.ChannelFilter = 1;
        $(".SelectionData").attr("EntityFeedChannelID", obj.feedchannelid);
        $scope.Clear_Filter_Leads();
        $scope.UDF_DateRange();
    }
    $scope.RemoveChannelFilter = function () {
        $scope.ChannelFilter = 0;
        if ($scope.EntryMode == "Channel Partner Mode") {
            $scope.LogUserDetail.EntityFeedChannelID = "0";
        }
        else {
            $scope.AgencyFeedChannelID = "0";
        }
        $scope.Clear_Filter_Leads();
        $scope.UDF_DateRange();
    }
    $scope.GetComm_St = function () {
        $scope.bind_Currency();
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        $scope.crm_insert_sales_commission("Get", EntityFeedChannelID, "", "", "", "", "", "",
            "0", "", "", "", "0", "0", "0", "", "", "", "", "", "0");
    }
    $scope.Open_Comm_Stru = function (Mode) {
        $scope.Comm_Stru_Mode = Mode;
        if (Mode == "Edit") {
            var obj = this.x;
            $scope.SlabActive = 1;
            $scope.SalesCommissionID = obj.salescommissionid;
            $scope.CS_EntityFeedChannelID = obj.entityfeedchannelid;
            $scope.salescommissionname = obj.salescommissionname;
            if (obj.active == true) {
                $("#CommSt_Active").prop("checked", true);
            }
            else {
                $("#CommSt_Active").prop("checked", false);
            }
            $("#CommSt_Commision_Basis option").removeAttr("selected");
            $("#CommSt_SlabPeriod option").removeAttr("selected");
            $("#CommSt_Commision_Basis option[value='" + obj.commissionbasis + "']").attr("selected", "selected");
            $("#CommSt_SlabPeriod option[value='" + obj.slabperiodmonths + "']").attr("selected", "selected");
            $("#CommSt_Name").val(obj.salescommissionname);
            $(".CommSt_Commision_BasisName").html(obj.fcomissionbasis);
            $(".CommSt_SlabPeriodName").html(obj.fslabperiods);
            $scope.crm_insert_sales_commission("Get slab", obj.entityfeedchannelid, $scope.SalesCommissionID, "", "", "", "", "",
                "0", "", "", "", "0", "0", "0", "", "", "", "", "", "", "0");
        }
        else {
            $("#CommSt_Name").val("");
            $("#CommSt_Commision_Basis option[value='0']").attr("selected", "selected");
            $("#CommSt_SlabPeriod option[value='0']").attr("selected", "selected");
            $(".CommSt_Commision_BasisName").html("Gross Sales");
            $(".CommSt_SlabPeriodName").html("Infinity");
            $scope.SlabActive = 0;
            //var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
            //$scope.crm_insert_sales_commission("Get slab", EntityFeedChannelID, "", "", "", "", "", "",
            //    "0", "", "", "", "0", "0", "0", "", "", "", "", "", "", "");
            //$("#CS_Slab_From,#CS_Slab_To,#CS_Slab_CommValue,#CS_Slab_SortOrder").val("");
        }
    }
    
    $scope.SaveCommisionStructure = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var SalesCommissionID = "0";
        var SalesCommissionName = $("#CommSt_Name").val();
        var CommissionBasis = $("#CommSt_Commision_Basis").val();
        var SlabPeriodMonths = $("#CommSt_SlabPeriod").val();
        var StartMonth = "0";
        var Active = "0";
        if ($("#CommSt_Active").prop("checked")) {
            Active = "1";
        }
        $scope.crm_insert_sales_commission("Insert", EntityFeedChannelID, SalesCommissionID, SalesCommissionName, CommissionBasis, SlabPeriodMonths, StartMonth, Active,
            "0", "", "", "", "0", "0", "0", "", "", "", "", "", "0");
    }
    $scope.Delete_Comm_Stru = function () {
        $scope.DataToDelete = {};
        var Data = this.x;
        $scope.DataToDelete.Mode = "Comm_Stru";
        $scope.DataToDelete.EntityFeedChannelID = Data.entityfeedchannelid;
        $scope.DataToDelete.SalesCommissionID = Data.salescommissionid;
    }
    $scope.Open_Cs_Slab = function (Mode) {
        $scope.CS_Slab_Mode = Mode;
        if (Mode == "Edit") {
            var obj = this.x;
            $("#AddCommissionStructureDetails_page").modal("open");
            $scope.SalesCommissionID = obj.salescommissionid;
            $scope.CS_Slab_EntityFeedChannelID = obj.entityfeedchannelid;
            $scope.SlabID = obj.slabid;
            $("#CS_Slab_Currency option").removeAttr("selected");
            $("#CS_Slab_CalMethod option").removeAttr("selected");
            $("#CS_Slab_Currency option[value='" + obj.currency + "']").attr("selected", "selected");
            $("#CS_Slab_CalMethod option[value='" + obj.calculationmethodid + "']").attr("selected", "selected");
            $(".CS_Slab_CurrencyName").html(obj.currency);
            $(".CS_Slab_CalMethodName").html(obj.fcalculationmethod);
            $("#CS_Slab_From").val(obj.frombasisvalue);
            $("#CS_Slab_To").val(obj.tobasisvalue);
            $("#CS_Slab_CommValue").val(obj.commissionvalue);
            $("#CS_Slab_SortOrder").val(obj.sortorder);
        }
        else {
            if ($scope.Comm_Stru_Mode == "Add") {
                $scope.salescommissionname = $("#CommSt_Name").val();
            }
            $("#CS_Slab_From,#CS_Slab_To,#CS_Slab_CommValue,#CS_Slab_SortOrder").val("");
        }
    }
    $scope.Delete_CS_Slab = function () {
        $scope.DataToDelete = {};
        var Data = this.x;
        $scope.DataToDelete.Mode = "Comm_St_Slab";
        $scope.DataToDelete.EntityFeedChannelID = $scope.CS_Slab_EntityFeedChannelID;
        $scope.DataToDelete.SalesCommissionID = $scope.SalesCommissionID;
        $scope.DataToDelete.SlabID = $scope.SlabID;
    }
    $scope.SlabActive = 0;
    $scope.Save_CS_Slab = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var SalesCommissionID = $scope.SalesCommissionID;
        var SlabID = "0";
        var SortOrder = $("#CS_Slab_SortOrder").val();
        var CalculationMethodID = $("#CS_Slab_CalMethod").val();
        var Currency = $("#CS_Slab_Currency").val();
        var FromBasisValue = $("#CS_Slab_From").val();
        var ToBasisValue = $("#CS_Slab_To").val();
        var CommissionValue = $("#CS_Slab_CommValue").val();
        $scope.crm_insert_sales_commission("insert slab", EntityFeedChannelID, SalesCommissionID, "", "", "", "", "", SlabID,
            SortOrder, CalculationMethodID, Currency, FromBasisValue, ToBasisValue, CommissionValue, "", "", "", "", "", "0");
    }
    $scope.CommSt_Project = function () {
        var obj = this.x;
        $scope.SalesCommissionID = obj.salescommissionid;
        $scope.CS_Proj_EntityFeedChannelID = obj.entityfeedchannelid;
        $scope.salescommissionname = obj.salescommissionname;
        var ActionType = "get space";
        //var FeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var FeedChannelID ="0";
        var WorkSpaceID = "0";
        var workSpace = "";
        var SpaceID = "0";
        var Space = "";
        //var ApplicationID = $("#AssignApplication").attr("ApplicationID");

        //if (ApplicationID == "" || ApplicationID == undefined || ApplicationID == 0) {
        //    ApplicationID = 0;
        //}
        //else {
        //    FeedChannelID = 0;
        //}
        //$scope.ShowChannels();
        $scope.CommissionDirection = "-1";
        $scope.crm_insert_sales_commission("get project Commision", $scope.CS_Proj_EntityFeedChannelID, $scope.SalesCommissionID, "", "", "", "", "",
            "0", "", "", "", "0", "0", "0", "", "", $scope.CommissionDirection, "", "", "0");
        //Get_crm_insert_feed_workspace("get workspace", FeedChannelID, "1", WorkSpaceID, workSpace, SpaceID, Space);
        //Get_crm_insert_feed_workspace(ActionType, FeedChannelID, "1", WorkSpaceID, workSpace, SpaceID, Space);
    }
    //$scope.ApplicationChange = function (ApplicationID) {
    //    var WorkSpaceID = "0";
    //    var workSpace = "";
    //    var SpaceID = "0";
    //    var Space = "";
    //    //var FeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
    //    var FeedChannelID = "0";
    //    Get_crm_insert_feed_workspace("get workspace", FeedChannelID, ApplicationID, WorkSpaceID, workSpace, SpaceID, Space);
    //    //Get_crm_insert_feed_workspace("get space", FeedChannelID, ApplicationID, WorkSpaceID, workSpace, SpaceID, Space);
    //}
    //$scope.WorkSpaceChange = function (WorkSpaceID) {
    //    var ApplicationID = $("#CS_Proj_Application").val();
    //    if (ApplicationID && WorkSpaceID && WorkSpaceID != "0" && ApplicationID != "0") {
    //        Get_crm_insert_feed_workspace("get space", "0", ApplicationID, WorkSpaceID, "", "0", "");
    //    }
    //}
    $scope.Get_Sales_Commission = function (CommissionDirection) {
        $scope.CommissionDirection = CommissionDirection;
        $scope.crm_insert_sales_commission("get project Commision", $scope.CS_Proj_EntityFeedChannelID, $scope.SalesCommissionID, "", "", "", "", "",
            "0", "", "", "", "0", "0", "0", "","", $scope.CommissionDirection, "", "", "0");
    }
    $scope.Open_CS_Project = function (Mode, CommDir, CommDirName) {
        $scope.CS_ProjectMode = Mode;
        $scope.CommissionDirection = CommDir;
        $scope.CommissionDirectionName = CommDirName;
        $("#CS_Proj_CommissionDir,#CS_Proj_SalesChannel,#CS_Proj_Workspace,#CS_Proj_Space,#CS_Proj_Application,#CS_Proj_CalculateOn").find("option").removeAttr("selected");
        if (Mode == "Edit") {
            var obj = this.x;
            $scope.WorkteamID = obj.workteamid;
            $scope.WorkteamConfigID = obj.workteamconfigid;
            $("#CS_workteamConfigID").val(obj.workteamconfigid);
            $(".CS_WorkteamConfigName").html(obj.saleschanneldescription + ", " + obj.workspace + ", " + obj.space);
            $scope.STRShare_Name = obj.ptitle;
            $scope.STRShare_Logo = obj.plogo;
            $scope.SalesCommissionID = obj.salescommissionid;
            $scope.Get_crm_insert_Feed_Workteam("Get Spaces", $scope.WorkteamID);
            $scope.Get_crm_insert_Feed_Workteam("Get", $scope.WorkteamID);
            //$scope.EditSpace = [];
            //$scope.EditSpace.workspaceid = obj.workspaceid;
            //$scope.EditSpace.workspace = obj.workspace;
            //$scope.EditSpace.space = obj.space;
            //$scope.EditSpace.spaceid = obj.spaceid;
            //Get_crm_insert_feed_workspace("get workspace", "0", obj.applicationid, "0", "", "0", "","Edit_W");
            //Get_crm_insert_feed_workspace("get space", "0", obj.applicationid, obj.workspaceid, "", "0", "", "Edit_WS");
            $("#AddProjectstoCommission_page").modal("open");
            //$scope.main_model.Lead_Project_ID = obj.projectid;
            $scope.main_model.SalesCommissionID = obj.salescommissionid;
            //$scope.main_model.saleschannelid = obj.saleschannelid;
            $scope.main_model.Lead_Channel_EntityFeedChannelID = obj.channelpartnerfeedchannelid;
            $scope.main_model.CS_Proj_EntityFeedChannelID = obj.entityfeedchannelid;
            //$scope.main_model.WorkSpaceID = obj.workspaceid;
            //$scope.main_model.SpaceID = obj.spaceid;
            //$scope.main_model.ApplicationID = obj.applicationid;
            //if (obj.commissiondirection == 1) {
            //    $(".CS_Proj_CommissionDirName").html("Inward");
            //    $("#CS_Proj_CommissionDir option[value='1']").attr("selected", "selected");
            //}
            //else {
            //    $(".CS_Proj_CommissionDirName").html("Outward");
            //    $("#CS_Proj_CommissionDir option[value='-1']").attr("selected", "selected");
            //}
            //$(".CS_Proj_SalesChannelName").html(obj.saleschanneldescription);
            //$("#CS_Proj_SalesChannel option[value='" + obj.saleschannelid + "']").attr("selected", "selected");
            //$(".CS_Proj_WorkspaceName").html(obj.workspace);
            //$("#CS_Proj_Workspace option[value='" + obj.workspaceid + "']").attr("selected", "selected");
            //$(".CS_Proj_SpaceName").html(obj.space);
            //$("#CS_Proj_Space option[value='" + obj.spaceid + "']").attr("selected", "selected");
            //$(".CS_Proj_ApplicationName").html(obj.applicationdescription);
            //$("#CS_Proj_Application option[value='" + obj.applicationid + "']").attr("selected", "selected");
            $(".CS_Proj_CalculateOnName").html(obj.calculateon);
            $("#CS_Proj_CalculateOn option[value='" + obj.calculateonid + "']").attr("selected", "selected");
            $("#CS_Proj_FromDate").val(obj.fromdate);
            //$(".CP_Project_Title").html(obj.ptitle);
            $(".TagChannelName").html(obj.cptitle);
            $(".TagChannelImage").attr("src", obj.cplogo);
            //$(".CP_Project_Logo").attr("src", obj.plogo);
            
        }
        else {
            $scope.STRShare_Name = "Select";
            $scope.STRShare_Logo = "/workplace_resfile/images/transparent_img.png";
            $scope.WorkteamID = 0;
            $("#CS_workteamConfigID").val(0);
            $(".CS_WorkteamConfigName").html("Select");
            $("#DD_workteamConfigID").find("option[value='0']").attr("selected", "selected");

            //$scope.main_model.Lead_Project_ID = "";
            $scope.main_model.SalesCommissionID = "";
            //$scope.main_model.saleschannelid = "";
            $scope.main_model.Lead_Channel_EntityFeedChannelID = "";
            $scope.main_model.CS_Proj_EntityFeedChannelID = "";
            //$scope.main_model.WorkSpaceID ="";
            //$scope.main_model.SpaceID = "";
            //$scope.main_model.ApplicationID = "0";
            $(".CS_Proj_SalesChannelName,.CS_Proj_WorkspaceName,.CS_Proj_SpaceName,.CP_Project_Title,.TagChannelName,#CS_Proj_FromDate,.CS_Proj_ApplicationName").html("Select");
            $("#CS_Proj_SalesChannel,#CS_Proj_Workspace,#CS_Proj_Space,#CS_Proj_Application").find("option[value='0']").attr("selected", "selected");
            $(".TagChannelImage,.CP_Project_Logo").attr("src", "/workplace_resfile/images/userphotoicon.jpg");
            $(".CS_Proj_CalculateOnName").html("Basic Value");
            $("#CS_Proj_CalculateOn").find("option[value='1']").attr("selected", "selected");
        }
    }
    $scope.Save_CS_Project = function () {
        var EntityFeedChannelID = $scope.CS_Proj_EntityFeedChannelID;
        var SalesCommissionID = $scope.SalesCommissionID;
        //var ProjectID = $scope.main_model.Lead_Project_ID;
        var WorkteamID = $scope.WorkteamID;
        var workteamConfigID = $("#CS_workteamConfigID").val();

        var CommissionDirection = $scope.CommissionDirection;
        //$("#CS_Proj_CommissionDir").val();
        var ChannelPartnerFeedChannelID = $scope.main_model.Lead_Channel_EntityFeedChannelID;
        //var SalesChannelID = $("#CS_Proj_SalesChannel").val();
        var CalculateOnID = $("#CS_Proj_CalculateOn").val();
        //var WorkspaceID = $("#CS_Proj_Workspace").val();
        //var SpaceID = $("#CS_Proj_Space").val();
        var FromDate = $("#CS_Proj_FromDate").val();
        //var ApplicationID = $("#CS_Proj_Application").val();
        $scope.crm_insert_sales_commission("insert project Commision", EntityFeedChannelID, SalesCommissionID, "", "", "", "", "",
            "0", "", "", "", "0", "0", "0", WorkteamID, workteamConfigID, CommissionDirection, ChannelPartnerFeedChannelID, FromDate, CalculateOnID);
    }
    $scope.Delete_CS_Project = function () {
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "CS_Project";
        $scope.DataToDelete.WorkteamID = $scope.WorkteamID;
        $scope.DataToDelete.WorkteamConfigID = $scope.WorkteamConfigID;
        $scope.DataToDelete.EntityFeedChannelID = $scope.main_model.CS_Proj_EntityFeedChannelID;
        //$scope.DataToDelete.ProjectID = $scope.main_model.Lead_Project_ID;
        $scope.DataToDelete.CommissionDirection = $scope.CommissionDirection;
        $scope.DataToDelete.ChannelPartnerFeedChannelID = $scope.main_model.Lead_Channel_EntityFeedChannelID;
        //$scope.DataToDelete.SalesChannelID = $scope.main_model.saleschannelid;
        //$scope.DataToDelete.WorkspaceID = $scope.main_model.WorkSpaceID;
        //$scope.DataToDelete.SpaceID = $scope.main_model.SpaceID;
        //$scope.DataToDelete.ApplicationID = $scope.main_model.ApplicationID;
        $scope.DataToDelete.SalesCommissionID = $scope.SalesCommissionID;
    }
    $scope.crm_insert_sales_commission = function (ActionType, EntityFeedChannelID, SalesCommissionID, SalesCommissionName, CommissionBasis, SlabPeriodMonths, StartMonth, Active,
        SlabID, SortOrder, CalculationMethodID, Currency, FromBasisValue, ToBasisValue, CommissionValue, WorkteamID, workteamConfigID, CommissionDirection, ChannelPartnerFeedChannelID, FromDate, CalculateOnID) {

        LeadIndexFactory.crm_insert_sales_commission(ActionType, EntityFeedChannelID, SalesCommissionID, SalesCommissionName, CommissionBasis, SlabPeriodMonths, StartMonth, Active,
            SlabID, SortOrder, CalculationMethodID, Currency, FromBasisValue, ToBasisValue, CommissionValue, WorkteamID, workteamConfigID, CommissionDirection, ChannelPartnerFeedChannelID, FromDate, CalculateOnID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Get") {
                    $scope.CommSt_Lists = obj.table;
                    if (obj.table.length > 0 && $("#Lead_Tag_customers").hasClass("open")) {
                        $scope.PayoutStru = obj.table;
                    }
                }
                else if (ActionType == "Get slab") {
                    $scope.CommSt_Slab_Lists = obj.table;
                    if (obj.table.length > 0 && $("#Lead_Tag_customers").hasClass("open")) {
                        $scope.PayoutStru_Slab = obj.table;
                    }
                }
                else if (ActionType == "get project Commision") {
                    if (CommissionDirection == "1" || CommissionDirection == 1) {
                        $scope.CS_Project_Lists = obj.table;
                    }
                    else {
                        $scope.CS_Project_Outward_Lists = obj.table;
                    }
                    if (obj.table.length > 0 && $("#Lead_Tag_customers").hasClass("open")) {
                        var salescommissionid = obj.table[0].salescommissionid;
                        var Agency_FeedChannelID = $scope.main_model.Lead_Project_Agency_FeedChannelID;
                        $scope.crm_insert_sales_commission("Get", Agency_FeedChannelID, salescommissionid, "", "", "", "", "",
                            "0", "", "", "", "0", "0", "0", "", "", "", "", "", "0");
                        $scope.crm_insert_sales_commission("Get slab", Agency_FeedChannelID, salescommissionid, "", "", "", "", "",
                            "0", "", "", "", "0", "0", "0", "", "", "", "", "", "0");
                    }
                }
                else if (ActionType == "Insert") {
                    $scope.SalesCommissionID = obj[0].salescommissionid;
                    $scope.SlabActive = 1;
                    $scope.crm_insert_sales_commission("Get", EntityFeedChannelID, "", "", "", "", "", "",
                        "0", "", "", "", "0", "0", "0", "", "", "", "", "", "0");
                    $scope.crm_insert_sales_commission("Get slab", EntityFeedChannelID, $scope.SalesCommissionID, "", "", "", "", "",
                        "0", "", "", "", "0", "0", "0", "", "", "", "", "", "0");
                }
                else if (ActionType == "insert slab") {
                    $scope.SlabActive = 1;
                    $scope.crm_insert_sales_commission("Get slab", EntityFeedChannelID, $scope.SalesCommissionID, "", "", "", "", "",
                        "0", "", "", "", "0", "0", "0", "", "", "", "", "", "0");
                }
                else if (ActionType == "insert project Commision") {
                    $scope.CommissionDirection = "1";
                    if ($("#Outward").hasClass("active")) {
                        $scope.CommissionDirection = "-1";
                    }
                    $scope.crm_insert_sales_commission("get project Commision", EntityFeedChannelID, "", "", "", "", "", "",
                        "0", "", "", "", "0", "0", "0", "", $scope.CommissionDirection, "", "", "", "0");
                }
                else if (ActionType == "Delete") {
                    $scope.crm_insert_sales_commission("Get", EntityFeedChannelID, "", "", "", "", "", "",
                        "0", "", "", "", "0", "0", "0", "", "", "", "", "", "0");
                }
                else if (ActionType == "Delete slab") {
                    $scope.SlabActive = 1;
                    $scope.crm_insert_sales_commission("Get slab", EntityFeedChannelID, $scope.SalesCommissionID, "", "", "", "", "",
                        "0", "", "", "", "0", "0", "0", "", "", "", "", "", "0");
                }
                else if (ActionType == "Delete project Commision") {
                    $scope.CommissionDirection = "1";
                    if ($("#Outward").hasClass("active")) {
                        $scope.CommissionDirection = "-1";
                    }
                    $("#AddProjectstoCommission_page").modal("close");
                    $scope.crm_insert_sales_commission("get project Commision", EntityFeedChannelID, "", "", "", "", "", "",
                        "0", "", "", "", "0", "0", "0", "","", $scope.CommissionDirection, "", "", "0");
                }
            });
    }
    
    $scope.BindCheckTagAgency = function () {
            var ProjectID = $scope.main_model.CP_Project_ID;
            if (!ProjectID) {
                alert("Select Project");
                return false;
            }
            $("#Add_CP").modal("open");
        
        $scope.GetTagAgency("","0");
    }
    $scope.GetTagAgency = function (SearchString, MyPagesOnly) {
        
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        //var MyPagesOnly = "1";
        LeadIndexFactory.crm_get_feed_search_pages(LoginFeedChannelID, "3", "99", "1", "20", "", SearchString, MyPagesOnly).then(function mySuccess(response) {
            $scope.AgencyList = response;
        });
    }
    //$(document).on("keyup", ".SearchProjList", function () {
    //    var value = $(this).val();
    //    if (value.length > 3) {
    //        $scope.GetProjectLeadRecord(value, "0", "", "1", "20", "0", "");
    //    }
    //})
    $scope.Submit_Reassign_Form = function () {
        var WebsiteID = "3";
        var LeadThreadID = $scope.Selected_ThreadID;
        var NewTagTypeID = "ProjectID";
        var NewTagValueID = $scope.main_model.Lead_Project_ID;
        var AssociateID = $scope.main_model.Lead_Associate_ID;
        var AgencyFor = $scope.main_model.associatefor;
        var Developer_id = $scope.LogUserDetail.DevelperID;
        var Agency_id = $scope.LogUserDetail.AgencyID;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var AssociateFeedChannelID = $scope.main_model.Lead_Associate_FeedChannel_ID;
        if ($scope.main_model.Lead_Associate_ID == 0 && !$("#LeadStatistics").hasClass("open")) {
            $("#toast-container").show();
            M.toast({ html: "Select Associate.!" }, 1000);
            setTimeout(function () {
                $("#toast-container").hide();
            }, 1000);

            return false;
        }
        if ($("#workteam_leaduserinfo").hasClass("open") || $("#LeadStatistics").hasClass("open")) {
            var Old_ProjectID = $scope.main_model.Old_ProjectID;
            var Old_AssociateFeedChannelID = $scope.main_model.Old_AssociateFeedChannelID;
            var Old_EntityFeedChannelID = $scope.main_model.Old_EntityFeedChannelID;
            var NewProjectID = NewTagValueID;
            var NewAssociateFeedChannelID = AssociateFeedChannelID;
            var NewEntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
            $("body").addClass("bottomloader");
            var obj = [];
            obj.push({ leadtagvalue: Old_ProjectID })
            $scope.crm_lead_UpdateNewAssociates(Old_ProjectID, NewProjectID, Old_AssociateFeedChannelID, NewAssociateFeedChannelID, Old_EntityFeedChannelID, NewEntityFeedChannelID, obj);
            
        }
        else {
            LeadIndexFactory.CRM_LEAD_Reassign(WebsiteID, LeadThreadID, NewTagTypeID, NewTagValueID, AssociateID, AgencyFor, Developer_id, Agency_id, EntityFeedChannelID).then(function mySuccess(response) {
                $scope.Refresh_Child_Leads("1", "");
            });
        }

    }
    $scope.Get_EntityList = function () {
        LeadIndexFactory.Get_EntityList().then(function (response) {
            $scope.EntityList = response;
        })
    }
    $scope.Save_CP_tagging = function () {
        var ActionType = "Insert";
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var TagExpiryPeriod = $("#TagExpiryPeriod").val();
        var TagSiteVisitExpiryPeriod = $("#TagSiteVisitExpiryPeriod").val();
        var CustomerDetailShareProgress = $("#CustomerDetailShareProgress").val();
        LeadIndexFactory.insert_lead_CP_tagging(ActionType, EntityFeedChannelID, TagExpiryPeriod, TagSiteVisitExpiryPeriod, CustomerDetailShareProgress).then(function (response) {
            //$scope.Get_CP_tag();
            M.toast({ html: "Saved Successfully" }, 1000);
        })
    }
    $scope.Get_CP_tag = function () {
        $scope.GET_CP_tagging_parameters();
    }
    $scope.GET_CP_tagging_parameters = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        LeadIndexFactory.GET_CP_tagging_parameters(EntityFeedChannelID).then(function mySuccess(response) {
            $scope.CP_tagList = $.parseJSON(response.ActionResult.result[0]);
        });
    }
    $scope.crm_lead_UpdateNewAssociates = function (ProjectID, NewProjectID, AssociateFeedChannelID, NewAssociateFeedChannelID, EntityFeedChannelID, NewEntityFeedChannelID,obj) {
        LeadIndexFactory.crm_lead_UpdateNewAssociates(ProjectID, NewProjectID, AssociateFeedChannelID, NewAssociateFeedChannelID, EntityFeedChannelID, NewEntityFeedChannelID).then(function mySuccess(response) {
            $("body").removeClass("bottomloader");
            $scope.Lead_For_Stats(obj[0]);
        })
    }
    $(document).on("keyup", ".txtSearchLeadProjects", function () {
        var value = $(this).val();
        var btntype = $(this).attr("btntype");
        if (value == "") {
            if (btntype == "Leads") {
                $scope.main_model.txtSearchChildLeads = "";
                $scope.Refresh_Child_Leads("1", "");
            }
            else {
                $scope.GetProjectLeadRecord("", "0", "", "1", "20");
            }
        }
        else {
            if (value.length > 3 && $scope.main_model.keyup == 0) {
                $scope.main_model.keyup = 1;
                $scope.main_model.txtSearchChildLeads = value;
                $scope.Refresh_Child_Leads("1", "");
            }
        }

    });
    $scope.Refresh_Child_Leads = function (PageNO, LeadThreadID) {
        var leadtagvalue = $scope.SingleLeadProjects.leadtagvalue;
        var SearchText = $scope.main_model.txtSearchChildLeads;
        var color = "";
        if ($(".Lead_Icons_Stage:checked").length > 0) {
            color = $(".Lead_Icons_Stage:checked").attr("color");
            $scope.crm_get_lead_thread_status(0, color, PageNO);
        }
        else {
            if (SearchText == undefined) {
                SearchText = "";
            }
            $scope.GetAllleadschildRecord("", leadtagvalue, SearchText, PageNO, "", "20", LeadThreadID);
        }
    }
    $scope.Select_Lead_EntityList = function () {
        $scope.main_model.Lead_EntityList_Name = this.x.EntityName;
        $scope.main_model.Lead_EntityList_FeedChannel_ID = this.x.EntityFeedChannelID;
    }
    $scope.Set_Associate_For_reassign = function () {
        $scope.main_model.Lead_Associate_Name = this.x.full_name;
        $scope.main_model.Lead_Associate_ID = this.x.memberid;
        $scope.main_model.associatefor = this.x.associatefor;
        $scope.main_model.Lead_Associate_FeedChannel_ID = this.x.associatefeedchannelid;
    }
    $rootScope.SelectCompany = function () {
        var tt = this.x;
        if (tt.name != undefined) {
            $scope.main_model.Lead_Project_Agency = tt.name.trim();
            $scope.main_model.Lead_Project_Agency_FeedChannelID = tt.pagefeedchannelid;
            $("#hisab-kitab-AddNew-Contact").modal("close");
            setTimeout(function () {
                M.updateTextFields();
            }, 300)
        }
        
    }
    $scope.contactCompany = function (tabtype) {
        var Data = $("#ProfileCompany").html();
        if (Data.trim() == "") {
            ProfileCompanyAdd(0);
        }
        var From = "Pages";//Only when From Edit Page else do it blank
        contactcompanyModal("open", tabtype, From)
        $rootScope.ChannelPageType();
        var SetPageTypeName = $(".SetPageType[feedchannelpagetypeid='3']").attr("feedchannelpagetype");
        $("#CompanyPageType").val(SetPageTypeName);
        $("#CompanyPageType").attr("feedchannelpagetypeid", "3");
        $rootScope.crm_get_Feed_PageCategory("3");
        var SetPageCategoryName = $(".SetPageCategory[FeedChannelPageCategoryID='99']").attr("feedchannelpagecategory");
        $("#CompanyPageCategory").val(SetPageCategoryName);
        $("#CompanyPageCategory").attr("feedchannelpagecategoryid","99");
    }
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
    $scope.Lead_For_Update = function () {
        $scope.Lead_Title = "Update Lead";
        var obj = "";
        if ($("#workteam_myleads").hasClass("open")) {
            obj = $scope.SingleChildLeadProjects;
        }
        else {
            obj = this.x;
        }
        //$(".Lead_Project_Name").removeClass("disabled-content");
        var LeadThreadID = obj.leadthreadid;
        var project_id = obj.leadtagvalue;
        var associate_id = obj.associate_id;
        var associate_feedchannelid = obj.associate_id;
        var contactid = obj.contactid;
        var AgencyFeedChannelID = obj.agencyfeedchannelid;
        var AgencyContactFeedChannelID = obj.agencycontactfeedchannelid;

        $scope.main_model.Lead_Project_Agency_Contact = GetUserName(AgencyContactFeedChannelID).full_name;
        $scope.main_model.Lead_Project_Agency_Contact_FeedChannelID = AgencyContactFeedChannelID;

        $scope.main_model.Lead_Project_Agency = GetUserName(AgencyFeedChannelID).full_name;
        $scope.main_model.Lead_Project_Agency_FeedChannelID = AgencyFeedChannelID;

        $scope.main_model.Lead_Project_Name = obj.pname;
        $scope.main_model.Lead_Project_ID = project_id;
        $scope.Selected_ThreadID = LeadThreadID;
        $scope.ShowChannels();
        FilerValues = 1;
        $scope.RE_getMediaType();
        $scope.ShowProjects();
        $scope.bind_CountryCode();
        //$scope.ShowAssociateDetails(project_id);
        //$scope.crm_get_workteam_members(project_id);
        $scope.ForLeadAssociate(project_id, $scope.LogUserDetail.EntityFeedChannelID);
        $scope.crm_get_Campaign(0, $scope.LogUserDetail.EntityFeedChannelID);
        $scope.main_model.Lead_Associate_Fname = obj.fname;
        $scope.main_model.Lead_Associate_Lname = obj.lname;
        $scope.main_model.Lead_Associate_FullName = (obj.fname + " " + obj.lname).trim();
        $scope.main_model.sourcetext = obj.source;
        var mediaid = obj.mediaid;
        var Salutation = obj.salutation;
        var saleschannelid = obj.saleschannelid;
        var campaignid = obj.campaignid;
        $scope.main_model.CountryCode=obj.mobile_country_code;
        $(".Lead_Associate_Salutation").find("option[value='" + Salutation + "']").attr("selected", "selected");
        $scope.main_model.Lead_Associate_Email = obj.email;
        $scope.main_model.Lead_Associate_Mobile = parseInt(obj.contact.replace("+91-", ""));

        setTimeout(function () {
            //var obj = $filter('filter')($scope.Lead_Associate, { memberid: associate_id });
            var obj = $filter('filter')($scope.Lead_Associate, { feedchannelid: associate_feedchannelid });
            if (obj.length > 0) {
                //$scope.main_model.LeadAssociateID = associate_id;
                $scope.main_model.AssociateFeedChannelID = associate_feedchannelid;
            }
            else {
                $scope.main_model.AssociateFeedChannelID = "";
                //$scope.main_model.LeadAssociateID = "";
            }
            obj = $filter('filter')($scope.LeadChannels, { saleschannelid: saleschannelid });
            if (obj.length > 0) {
                $scope.main_model.LeadChannelsID = saleschannelid;
                $(".Lead_LeadChannels").html(obj.saleschanneldescription);
            }
            else {
                $scope.main_model.LeadChannelsID = 0;
                $(".Lead_LeadChannels").html("Select");
            }
            setTimeout(function run() {
                if ($scope.Lead_MediaType != undefined) {
                    obj = $filter('filter')($scope.Lead_MediaType, { mediaid: mediaid });
                    if (obj.length > 0) {
                        $scope.main_model.media_descriptionID = mediaid;
                        $(".Lead_Media").html(obj.media_description);
 
                    }
                    else {
                        $scope.main_model.media_descriptionID = 0;
                        $(".Lead_Media").html("Select");
                    }
                    $(".Lead_Media_ID").find("option[value='" + mediaid + "']").attr("selected", "selected");
                }
                else {
                    setTimeout(run, 1000);
                }
            }, 1000)
            setTimeout(function run() {
                if ($scope.Lead_Campaign != undefined) {
                    obj = $filter('filter')($scope.Lead_Campaign, { campaignid: campaignid });
                    if (obj.length > 0) {
                        $scope.main_model.Leadcampaignid = campaignid;
                    }
                    else {
                        $scope.main_model.Leadcampaignid = 0;
                    }
                }
                else {
                    setTimeout(run, 1000)
                }
            }, 1000);
            if ($(".Lead_Associates").find("option[value='" + contactid + "']").length > 0) {
                $(".Lead_Associates").find("option[value='" + contactid + "']").attr("selected", "selected");
            }
            else {
                $(".Lead_Associates").find("option[value='" + associate_id + "']").attr("selected", "selected");
            }

            $(".Lead_Sales_Channel").find("option[value='" + saleschannelid + "']").attr("selected", "selected");

            $(".Lead_Campaign_ID").find("option[value='" + campaignid + "']").attr("selected", "selected");

            $('.updateleads_select').formSelect();


        }, 1000);
    }
    $scope.Change_Lead_Status = function () {
        var obj = "";
        if ($("#workteam_myleads").hasClass("open")) {
            obj = $scope.SingleChildLeadProjects;
        }
        else {
            obj = this.x;
        }
        var LeadThreadID = obj.leadthreadid;
        var project_id = obj.leadtagvalue;
        $scope.Selected_ThreadID = LeadThreadID;
        //$scope.ShowChannels();
        $scope.crm_get_lead_thread_status(0, '');
        $scope.Crm_InactiveReason();
        // $scope.RE_getMediaType();
        $scope.Crm_ShowInactiveReason(LeadThreadID);
        var StartDate = today.toShortFormat();

        var FormatAmPm = formatAMPM(new Date());
        StartDate = StartDate + " " + FormatAmPm;
        $scope.main_model.inactivedate = StartDate;

        setTimeout(function () { $('.inactivestatus_select').formSelect(); }, 1000)

        //$scope.ShowProjects();
        //$scope.ShowAssociateDetails(project_id);
    }

    $scope.ChangeStatus = function () {
        var threadID = $scope.Selected_ThreadID;
        var ThreadStatusID = $(".change_status_lead:checked").attr("ThreadStatusID");
        var InactiveReasonID = $scope.main_model.inactivereason;
        if (InactiveReasonID == undefined) {
            InactiveReasonID = "0";
        }
        var Targetdate = $scope.main_model.inactivedate;
        if (Targetdate == undefined) {
            Targetdate = "";
        }
        var WhyInactive = $scope.main_model.whyinactive;
        if (WhyInactive == undefined) {
            WhyInactive = "";
        }
        LeadIndexFactory.UpdateStatus(threadID, ThreadStatusID, Targetdate, WhyInactive, InactiveReasonID).then(function mySuccess(response) {
            $scope.Refresh_Child_Leads("1", threadID);
            var ProjectID = $scope.SingleLeadProjects.leadtagvalue;
            $scope.GetProjectLeadRecord("", "", "", "1", "20", ProjectID, "Update");
            $scope.Lead_Activity_View($scope.main_model.lead_activity_view);
            $("#workteam_updateleads_change").modal("close");
        })
    }

    $scope.ShowChannels = function () {
        LeadIndexFactory.ShowChannels().then(function mySuccess(response) {
            refreshsuggested = 0;
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.LeadChannels = [];
            if (obj.length > 0) {
                $scope.LeadChannels = obj;
            }

        });
    }
    $scope.Crm_InactiveReason = function () {
        LeadIndexFactory.Crm_InactiveReason().then(function mySuccess(response) {
            refreshsuggested = 0;
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Leads_InActiveReasons = [];
            if (obj.length > 0) {
                $scope.Leads_InActiveReasons = obj;
            }
        });
    }
    $scope.RE_getMediaType = function () {
        var applicant_id = $scope.LogUserDetail.ContactID;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        LeadIndexFactory.RE_getMediaType(EntityFeedChannelID, applicant_id).then(function mySuccess(response) {
            refreshsuggested = 0;
            FilerValues = 0;
            var obj = $.parseJSON(response.ActionResult.result[0]);


            $scope.Leads_Source = obj.table;
            $scope.Leads_Stages = obj.table1;
            $scope.Lead_MediaType = obj.table4;
            $scope.Leads_Campaign = obj.table5;
            $scope.Leads_Associates = obj.table6;
            $scope.Leads_Locality = obj.table8;
            setTimeout(function () {
                $('.updateleads_select').formSelect();
            }, 500);
        });
    }
    $scope.Crm_ShowInactiveReason = function (LeadThreadID) {
        LeadIndexFactory.Crm_ShowInactiveReason(LeadThreadID, "3").then(function mySuccess(response) {
            refreshsuggested = 0;
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (obj.length > 0) {
                $scope.Lead_InactiveReason = obj;
                $(".change_status_lead").prop("checked", false);
                $(".change_status_lead").attr("checked", false);
                $(".change_status_lead[leadthreadstatus='" + obj[0].leadthreadstatus + "']").attr("checked", true);
                leadthreadstatus = obj[0].leadthreadstatus;
                if (leadthreadstatus == "IN-ACTIVE") {
                    $(".Show_InActiveReason").removeClass("d-none");
                }
                else {
                    $(".Show_InActiveReason").addClass("d-none");
                }

            }
        });
    }
    $scope.ShowProjects = function () {
        LeadIndexFactory.ShowProjects().then(function mySuccess(response) {
            refreshsuggested = 0;
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Lead_Projects = [];
            if (obj.length > 0) {
                $scope.Lead_Projects = obj;
            }
        });
    }
    //$scope.ShowAssociateDetails = function (project_id) {

    //    LeadIndexFactory.ShowAssociateDetails(project_id, $scope.LogUserDetail.EntityFeedChannelID).then(function mySuccess(response) {
    //        refreshsuggested = 0;
    //        var obj = $.parseJSON(response.ActionResult.result[0]);
    //        $scope.Lead_Associate = [];
    //        if (obj.length > 0) {
    //            $scope.Lead_Associate = obj;
    //        }
    //    });
    //}
    
    $scope.crm_get_workteam_members = function (project_id, WorkteamID) {
        if (!WorkteamID) {
            WorkteamID = "0";
        }
        LeadIndexFactory.crm_get_workteam_members(project_id, $scope.LogUserDetail.EntityFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Lead_Associate = [];
            if (obj.length > 0) {
                $scope.Lead_Associate = obj;
            }
            setTimeout(function () {
                $(".updateleads_select").formSelect();
                M.updateTextFields();
            }, 1000);
            

        });
    }
    $scope.ForLeadAssociate = function (project_id, EntityFeedChannelID) {

        LeadIndexFactory.ForLeadAssociate(project_id, EntityFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.AddLead_Associate = [];
            if (obj.length > 0) {
                $scope.AddLead_Associate = obj;
            }
            setTimeout(function () {
                $(".updateleads_select").formSelect();
                M.updateTextFields();
            }, 1000);
            

        });
    }
    $scope.GetProjectsOnStatus = function (color) {
        refreshsuggested = 1;
        $scope.LeadProjects = [];
        $scope.crm_get_lead_thread_status(0, '', 0);
        setTimeout(function run() {
            if (refreshsuggested == 0) {
                var obj = $filter('filter')($scope.Lead_thread_status, { color: color });
                if (obj != undefined) {
                    if (obj.length > 0) {
                        var StatusID = obj[0].leadthreadstatusid;
                        $scope.main_model.Filter_StatusID = StatusID;
                        $scope.GetCrmProjects();
                    }
                }
            }
            else {
                setTimeout(run, 100);
            }
        },100)
    }
    
    $scope.crm_get_lead_thread_status = function (AutoID, Color, PageNo) {
        LeadIndexFactory.crm_get_lead_thread_status(AutoID, Color).then(function mySuccess(response) {
            refreshsuggested = 0;
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (obj.length > 0 && Color == "") {
                $scope.Lead_thread_status = obj;
            }
            else if (obj.length > 0 && Color != "") {
                var leadtagvalue = $scope.SingleLeadProjects.leadtagvalue;
                if (PageNo == undefined || PageNo == null && PageNo == "") {
                    PageNo = 1;
                }
                $scope.GetAllleadschildRecord(obj[0].leadthreadstatusid, leadtagvalue, "", PageNo, "", "20", "");
            }
        });
    }
    $scope.Re_crm_lead_thread_stage = function (leadthreadid) {
        LeadIndexFactory.Re_crm_lead_thread_stage(leadthreadid).then(function mySuccess(response) {
            refreshsuggested = 0;
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (obj.length > 0) {
                $scope.Lead_thread_stage = obj;
            }
        });
    }
    $scope.crm_get_Campaign = function (CampaignID, FeedChannelID) {
        LeadIndexFactory.crm_get_Campaign(CampaignID, FeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Lead_Campaign = [];
            if (obj.length > 0) {
                $scope.Lead_Campaign = obj;
            }
        });
    }

    $scope.Lead_Stage = function () {
        var obj = "";
        if ($("#workteam_myleads").hasClass("open")) {
            obj = $scope.SingleChildLeadProjects;
        }
        else {
            obj = this.x;
        }
        var LeadThreadID = obj.leadthreadid;
        $scope.Selected_ThreadID = LeadThreadID;
        $scope.Re_crm_lead_thread_stage(LeadThreadID);
        $(".Lead_thread_stage_id").prop("checked", false);
        $(".Lead_thread_stage_id").removeAttr("checked");
        $(".Lead_thread_stage_id").attr("checked", false);
        var Lead_thread_stage_id = obj.threadstageid;
        var sdate = obj.sdate;
        $scope.main_model.thread_stage_target_date = sdate;
        setTimeout(function () {
            $(".Lead_thread_stage_id[Lead_thread_stage_id='" + Lead_thread_stage_id + "']").attr("checked", true);

        }, 1000);
        $("#workteam_leadstage").modal("open")

    }
    $scope.SubmitThreadStage = function () {
        var threadstageid = $(".Lead_thread_stage_id:checked").attr("Lead_thread_stage_id");
        var Targetconversiondate = $scope.main_model.thread_stage_target_date;
        if (Targetconversiondate == undefined) {
            Targetconversiondate = "";
        }
        var Leadthreadid = $scope.Selected_ThreadID;
        LeadIndexFactory.crm_updateleadstage(threadstageid, Targetconversiondate, Leadthreadid).then(function mySucess(response) {
            var result = response;
            $scope.Refresh_Child_Leads("1", Leadthreadid);
            $("#workteam_leadstage").modal("close");
        });
    }
    $scope.main_model.EntityName = "";

    $scope.Set_Lead_List_Values = function () {
        $scope.main_model.Lead_Lists_Project_Name = "";
        var Lead_Lists_Project_Name = $filter('filter')($scope.Leads_Projects, { status: true });
        for (var i = 0; i < Lead_Lists_Project_Name.length; i++) {
            if ($scope.main_model.Lead_Lists_Project_Name == "") {
                $scope.main_model.Lead_Lists_Project_Name = Lead_Lists_Project_Name[i].projectname;

                $scope.main_model.Lead_Lists_Project_ID = Lead_Lists_Project_Name[i].projectid;



            }
            else {
                $scope.main_model.Lead_Lists_Project_Name = $scope.main_model.Lead_Lists_Project_Name + ", " + Lead_Lists_Project_Name[i].projectname;

                $scope.main_model.Lead_Lists_Project_ID = $scope.main_model.Lead_Lists_Project_ID + "," + Lead_Lists_Project_Name[i].projectid;

            }
        }
        if ($("#crm_Quotation_Filter").hasClass("open")) {
            $scope.ConfigurationFiltername($scope.main_model.Lead_Lists_Project_ID);
            $scope.UnitFiltername($scope.main_model.Lead_Lists_Project_ID);
            $scope.buildingFiltername($scope.main_model.Lead_Lists_Project_ID);
        }

    }

    $scope.ShowLists = function (PageID, PageSize) {
        var ContactID = $scope.LogUserDetail.ContactID;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var AgencyID = $scope.LogUserDetail.AgencyID;
        var DevelperID = $scope.LogUserDetail.DevelperID;
        var SearchText = $scope.main_model.txt_Search_LeadLists;
        var ListNameID = $scope.main_model.ListNameID;
        if (SearchText == undefined) {
            SearchText = "";
        }
        if (ListNameID == undefined) {
            ListNameID = 0;
        }
        $scope.ShowProjects();
        FilerValues = 1;
        $scope.RE_getMediaType();
        $scope.crm_Get_FilterValuesOxyzen("");
        LeadIndexFactory.ShowLists(EntityFeedChannelID, ContactID, PageID, PageSize, SearchText, ListNameID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            refreshsuggested = 0;
            if (PageID == 1 && (ListNameID == undefined || ListNameID == "0")) {
                $scope.Leads_Lists = obj;
            }
            else if ((ListNameID == undefined || ListNameID == "0") && PageID != 1) {

                $scope.Leads_Lists = $scope.Leads_Lists.concat(obj);
            }
            else if ((ListNameID != undefined && ListNameID != "0")) {
                $scope.main_model.ListNameID = 0;
                var i = $scope.Leads_Lists.findIndex(x => x.listid == ListNameID);
                if (i != -1) {
                    $scope.Leads_Lists[i] = obj[0];
                }
            }
            if (obj.length > 0) {
                $scope.Leads_Lists.PageID = PageID;
            }
        })
    }
    $scope.CreateCampaign = "Create";

    $scope.Select_SingleList_For_Edit = function (value) {
        var ProjectID = value.x.projectids.split(",");
        //$scope.main_model.Lead_Lists_Project_ID = ProjectID;
        //$scope.main_model.Lead_Lists_Project_Name = "";
        var AssociateID = value.x.associateids.split(",");
        $scope.main_model.LeadAssociateID = AssociateID;

        var Lead_Thread_StageID = value.x.leadthreadstageids.split(",");
        $scope.main_model.Lead_Thread_StageID = Lead_Thread_StageID;

        var Lead_MediaID = value.x.mediaids.split(",");
        $scope.main_model.Lead_MediaID = Lead_MediaID;

        var SourceText = value.x.sourcetext;
        $scope.main_model.Lead_List_Source = SourceText;

        var Leads_Lists_Date = value.x.dates.split("~")[0];

        Leads_Lists_Date = Leads_Lists_Date.split("-");
        var year = Leads_Lists_Date[0];
        var mon = Leads_Lists_Date[1];
        var day = parseInt(Leads_Lists_Date[2]);
        if (day < 10) {
            day = "0" + day;
        }
        mon = parseInt(mon) - 1;
        mon = month[mon];
        Leads_Lists_Date = mon + " " + day + ", " + year;

        var Leads_Lists_Date1 = value.x.dates.split("~")[1];

        Leads_Lists_Date1 = Leads_Lists_Date1.split("-");
        year = Leads_Lists_Date1[0];
        mon = Leads_Lists_Date1[1];

        day = parseInt(Leads_Lists_Date1[2]);
        if (day < 10) {
            day = "0" + day;
        }

        mon = parseInt(mon) - 1;
        mon = month[mon];
        Leads_Lists_Date1 = mon + " " + day + ", " + year;

        $scope.main_model.Leads_Lists_Date = Leads_Lists_Date;
        $scope.main_model.Leads_Lists_Date1 = Leads_Lists_Date1;

        var Project_TypeID = value.x.projecttypeids.split(",");
        $scope.main_model.Leads_Project_TypeID = Project_TypeID;

        var Lead_Thread_LocalityID = value.x.localityids.split(",");
        $scope.main_model.Lead_Thread_LocalityID = Lead_Thread_LocalityID;

        var Lead_CampaignID = value.x.campaignids;
        $scope.main_model.Lead_CampaignID = Lead_CampaignID;

        $("#crm_createlist").modal("open");

        if (ProjectID.length > 0) {
            for (var i = 0; i < ProjectID.length; i++) {
                var k = $scope.Leads_Projects.findIndex(x => x.projectid == ProjectID[i]);
                if (k != -1) {
                    $scope.Leads_Projects[k].status = true;
                }

            }
        }
        $scope.main_model.Lead_List_Name = value.x.namedescription;
        $scope.Set_Lead_List_Values();

    }
    $scope.List_Button_Text = "Create";
    $scope.Open_Form_To_CreateList = function (ListID) {
        $scope.NewListID = ListID;
        if (ListID != "0") {
            $scope.List_Button_Text = "Update";
            $scope.Select_SingleList_For_Edit(this);
        }
        else {
            $scope.List_Button_Text = "Create";
            $scope.main_model.Lead_List_Name = "";
            $scope.main_model.Lead_List_Source = "";
            $scope.main_model.LeadAssociateID = "";
            $scope.main_model.Lead_Thread_StageID = "";
            $scope.main_model.Lead_MediaID = "";
            $scope.main_model.Lead_Thread_LocalityID = "";
            $scope.main_model.Leads_Project_TypeID = "";
            $scope.main_model.Leads_Lists_Date = "";
            $scope.main_model.Leads_Lists_Date1 = "";
            for (var i = 0; i < $scope.Leads_Projects.length; i++) {

                $scope.Leads_Projects[i].status = false;


            }
            $scope.Set_Lead_List_Values();
        }
    }

    $scope.Submit_Lead_Lists = function () {
        var ProjectID = $scope.main_model.Lead_Lists_Project_ID;
        var AssociateID = $scope.main_model.LeadAssociateID;
        if ($scope.main_model.LeadAssociateID != undefined && $scope.main_model.LeadAssociateID != "") {
            AssociateID = $scope.main_model.LeadAssociateID.join(",");
        }
        var Project_TypeID = $scope.main_model.Leads_Project_TypeID;
        if ($scope.main_model.Leads_Project_TypeID != undefined && $scope.main_model.Leads_Project_TypeID != "") {
            Project_TypeID = $scope.main_model.Leads_Project_TypeID.join(",");
        }
        else {
            Project_TypeID = "";
        }
        var Lead_Thread_StageID = $scope.main_model.Lead_Thread_StageID;
        if ($scope.main_model.Lead_Thread_StageID != undefined && $scope.main_model.Lead_Thread_StageID != "") {
            Lead_Thread_StageID = $scope.main_model.Lead_Thread_StageID.join(",");
        }
        else {
            Lead_Thread_StageID = "";
        }
        var Lead_Thread_LocalityID = $scope.main_model.Lead_Thread_LocalityID;
        if ($scope.main_model.Lead_Thread_LocalityID != undefined && $scope.main_model.Lead_Thread_LocalityID != "") {
            Lead_Thread_LocalityID = $scope.main_model.Lead_Thread_LocalityID.join(",");
        }
        else {
            Lead_Thread_LocalityID = "";
        }
        var Lead_CampaignID = $scope.main_model.Lead_CampaignID;
        if ($scope.main_model.Lead_CampaignID != undefined && $scope.main_model.Lead_CampaignID != "") {
            Lead_CampaignID = $scope.main_model.Lead_CampaignID.join(",");
        }
        else {
            Lead_CampaignID = "";
        }
        var Lead_MediaID = $scope.main_model.Lead_MediaID;
        if ($scope.main_model.Lead_MediaID != undefined && $scope.main_model.Lead_MediaID != "") {
            Lead_MediaID = $scope.main_model.Lead_MediaID.join(",");
        }
        else {
            Lead_MediaID = "";
        }
        var SourceText = $scope.main_model.Lead_List_Source;
        if (SourceText == undefined) {
            SourceText = "";
        }
        var Leads_Lists_Date = $scope.main_model.Leads_Lists_Date;
        Leads_Lists_Date = Leads_Lists_Date.split(" ");

        var mon = Leads_Lists_Date[0];
        mon = month.findIndex(x => x == mon) + 1;
        var day = Leads_Lists_Date[1].replace(",", "");
        var year = Leads_Lists_Date[2];
        if (mon < 10) {
            mon = "0" + mon;
        }
        Leads_Lists_Date = year + "-" + mon + "-" + day;

        var Leads_Lists_Date1 = $scope.main_model.Leads_Lists_Date1;

        Leads_Lists_Date1 = Leads_Lists_Date1.split(" ");

        mon = Leads_Lists_Date1[0];
        mon = month.findIndex(x => x == mon) + 1;
        if (mon < 10) {
            mon = "0" + mon;
        }
        day = Leads_Lists_Date1[1].replace(",", "");
        year = Leads_Lists_Date1[2];
        Leads_Lists_Date1 = year + "-" + mon + "-" + day;

        var ListNameID = $scope.NewListID;
        var inserttype = "New";
        if (ListNameID != "0") {
            inserttype = "Update";
        }
        Create_Lists().then((response) => {
            if (response) {
                var NameDescription = $scope.main_model.Lead_List_Name;
                var ListCreatorID = $scope.LogUserDetail.ContactID;
                var ListSourceID = "2";

                var FileName = "";
                var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                LeadIndexFactory.CreateListname(NameDescription, ListCreatorID, ListSourceID, SourceText, FileName, EntityFeedChannelID, ListNameID).then(function mySuccess(response) {
                    var ListID = response;
                    $scope.NewListNameID = response;
                    $scope.ListCampaignID = "0";
                    $scope.CreateCampaign = "Create";
                    if (ListID.indexOf("Your role is not eligible for creating lists") != -1 || ListID.indexOf("List Test Updated") != -1) {
                        $("#toast-container").show();
                        M.toast({ html: ListID }, 1000);
                        setTimeout(function () {
                            $("#toast-container").hide();
                        }, 2000)
                    }
                    else {
                        $("#Create_Leads_Lists").modal("close");
                        if (inserttype == "Update") {
                            DeleteListOldParameters(ListID);
                        }
                        if (ProjectID != "") {
                            LeadIndexFactory.CreateListQuery(ListID, "ProjectID", ProjectID, "");
                        }
                        if (Lead_MediaID != "") {
                            LeadIndexFactory.CreateListQuery(ListID, "MediaID", Lead_MediaID, "");
                        }
                        if (AssociateID != "") {
                            LeadIndexFactory.CreateListQuery(ListID, "AssociateID", AssociateID, "");
                        }
                        if (Lead_Thread_StageID != "") {
                            LeadIndexFactory.CreateListQuery(ListID, "LeadThreadStageID", Lead_Thread_StageID, "");
                        }
                        if (Lead_Thread_LocalityID != "") {
                            LeadIndexFactory.CreateListQuery(ListID, "LocalityID", Lead_Thread_LocalityID, "");
                        }
                        if (Project_TypeID != "") {
                            LeadIndexFactory.CreateListQuery(ListID, "ProjectTypeID", Project_TypeID, "");
                        }
                        if (Lead_MediaID != "") {
                            LeadIndexFactory.CreateListQuery(ListID, "MediaTypeID", Lead_MediaID, "");
                        }
                        LeadIndexFactory.CreateListQuery(ListID, "Date", Leads_Lists_Date, Leads_Lists_Date1);
                        if (inserttype == "New") {
                            $scope.crm_insert_ListMembers(ListID, inserttype);
                        }
                        else {
                            $("#crm_createlist").modal("close");
                            $scope.main_model.ListNameID = ListID;
                            $scope.ShowLists(1, 10);
                        }

                    }
                });
            }
        });
    }
    function DeleteListOldParameters(ListNameID) {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/CreateListQuery",
            data: { ListNameID: ListNameID, FilterName: "", Filtervalue1: "", Filtervalue2: "" },
            async: false,
            success: function (response) {

            }
        })
    }

    $scope.crm_insert_ListMembers = function (ListID, Type) {
        if (Type == "Update") {
            $(".UpdateListRec[ListID='" + ListID + "']").addClass("fa-spin");
        }
        Clear_Member_ConfirmPop(Type).then(function (response) {
            var ClearPreviousData = 0;
            if (response) {
                ClearPreviousData = 1;
            }


            LeadIndexFactory.crm_insert_ListMembers(ListID, ClearPreviousData).then(function mySuccess(response) {
                $scope.ShowLists(1, 10);
                if (Type == "New") {
                    $("#crm_createlist").modal("close");

                }
                else {
                    $("#crm_createlist").modal("close");
                    $(".UpdateListRec[ListID='" + ListID + "']").removeClass("fa-spin");
                    $("#toast-container").show();
                    M.toast({ html: "List Updated" }, 1000);
                    setTimeout(function () {
                        $("#toast-container").hide();
                    }, 1000)
                }

            });
        })

    }


    function Clear_Member_ConfirmPop(value) {
        return new Promise((resolve) => {
            $(document).on("click", ".Clear_No", function () {
                resolve(true);
            });


            $(document).on("click", ".Clear_Yes", function () {

                $("#Clear_Member_ConfirmPop").modal("close");
                resolve(false);
            });
            if (value == "New") {
                resolve(true);
            }
            else {
                $("#Clear_Member_ConfirmPop").modal("open");
            }


        });
    }

    function Create_Lists() {
        return new Promise((resolve) => {
            $(document).on("click", ".Create_Lists", function () {
                resolve(true);
            });


            $(document).on("click", ".Cancel_Lists", function () {

                $("#Create_Leads_Lists").modal("close");
                resolve(false);
            });

            $("#Create_Leads_Lists").modal("open");
        });
    }
    $scope.Select_SingleList = function () {
        var ListID = this.x.listid;
        $scope.NewListNameID = ListID;
        $scope.Selected_List_Name = this.x.namedescription;
        $scope.ListCampaignID = "0";
        var Applicant_ID = $scope.LogUserDetail.ContactID;
        $scope.CreateCampaign = "Create";
        $scope.Selected_Lists = this.x;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        $scope.Crm_Get_List_Campaigns(EntityFeedChannelID, Applicant_ID, ListID);
        $scope.GetCampaign_purpose();
        $scope.Crm_GetActivitySubtype();
        $scope.Crm_ShowAssociateProjectsTargets();
    }

    $scope.Search_CampaignList_ByText = function (value) {
        if (value == "Blank") {
            $scope.main_model.txt_Campaign_List = "";
        }
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var Applicant_ID = $scope.LogUserDetail.ContactID;
        var ListID = $scope.NewListNameID;
        $scope.Crm_Get_List_Campaigns(EntityFeedChannelID, Applicant_ID, ListID);
    }

    $scope.GetCampaign_purpose = function () {
        LeadIndexFactory.GetCampaign_purpose().then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Campaign_Purpose = obj;
            setTimeout(function () {
                $('.updateleads_select').formSelect();
            }, 1000);
        });
    }
    $scope.Crm_GetActivitySubtype = function () {
        LeadIndexFactory.Crm_GetActivitySubtype().then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Campaign_ActivitySubtype = obj;
            setTimeout(function () {
                $('.updateleads_select').formSelect();
            }, 1000);
        });
    }
    $scope.Crm_ShowAssociateProjectsTargets = function () {

        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var ContactID = $scope.LogUserDetail.ContactID;
        LeadIndexFactory.Crm_ShowAssociateProjectsTargets(EntityFeedChannelID, ContactID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Campaign_ProjectsTargets = obj;
        });
    }
    $scope.Set_Lead_CampaignTargetTag_Values = function () {
        $scope.main_model.Lead_Campaign_Project_Name = this.x.name;
        //$(".Lead_Campaign_Project_Name").val($scope.main_model.Lead_Campaign_Project_Name);
        $scope.main_model.Lead_Campaign_Project_ID = this.x.id;
    }




    $scope.Create_Lead_Campaign = function () {
        var ListNameID = $scope.NewListNameID;
        var CampaignDescription = $scope.main_model.Lead_Campaign_Name;
        var ListCampaignPurpose_Id = $scope.main_model.Lead_PurposeID;
        var CampaignStatus_ID = "3";
        var Fromdate = $scope.main_model.Leads_Campaign_Date;
        if (CampaignDescription.trim() == "") {
            M.toast({ html: "Campaign name can't be blank!" }, 1000);
            setTimeout(function () {
                $("#toast-container").hide();
            }, 1000);
            return false;
        }
        //Fromdate = Fromdate.split(" ");

        //var mon = Fromdate[0];
        //mon = month.findIndex(x=>x == mon) + 1;
        //var day = Fromdate[1].replace(",", "");
        //var year = Fromdate[2];
        //if (mon < 10) {
        //    mon = "0" + mon;
        //}
        //Fromdate = day + "-" + mon + "-" + year;




        var todate = $scope.main_model.Leads_Campaign_Date1;

        //todate = todate.split(" ");

        //var mon = Fromdate[0];
        //mon = month.findIndex(x=>x == mon) + 1;
        //var day = todate[1].replace(",", "");
        //var year = todate[2];
        //if (mon < 10) {
        //    mon = "0" + mon;
        //}
        //todate = day + "-" + mon + "-" + year;


        var TargetTagValues = $scope.main_model.Lead_Campaign_Project_ID;
        var TargetActivitySubtype = $scope.main_model.Lead_CampaignActivitySubtypeID;
        var CampaignCreatorID = $scope.LogUserDetail.ContactID;
        var AgencyID = $scope.LogUserDetail.AgencyID;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var ListCampaignID = $scope.ListCampaignID;

        $scope.CreateActivityCampaign(EntityFeedChannelID, CampaignDescription, ListCampaignPurpose_Id,
            CampaignStatus_ID, Fromdate, todate, TargetTagValues,
            TargetActivitySubtype, CampaignCreatorID, ListNameID, ListCampaignID);
    }
    $scope.CreateActivityCampaign = function (EntityFeedChannelID, CampaignDescription, ListCampaignPurpose_Id,
        CampaignStatus_ID, Fromdate, todate, TargetTagValues,
        TargetActivitySubtype, CampaignCreatorID, ListNameID, ListCampaignID) {
        LeadIndexFactory.CreateActivityCampaign(EntityFeedChannelID, CampaignDescription, ListCampaignPurpose_Id,
            CampaignStatus_ID, Fromdate, todate, TargetTagValues,
            TargetActivitySubtype, CampaignCreatorID, ListNameID, ListCampaignID).then(function mySuccess(response) {
                $("#crm_Create_CampaignList").modal("close");
            });
    }

    $scope.Create_Campaign = function (ListCampaignID) {
        $scope.NewListNameID = $scope.Selected_Lists.listid;
        $scope.ListCampaignID = ListCampaignID;
        if (ListCampaignID != "0") {
            $scope.CreateCampaign = "Update";
            $scope.main_model.Lead_Campaign_Name = this.x.campaign;
            $scope.main_model.Lead_PurposeID = this.x.listcampaignpurpose_id;
            CampaignStatus_ID = "3";
            $scope.main_model.Leads_Campaign_Date = this.x.fromdate_format;
            $scope.main_model.Leads_Campaign_Date1 = this.x.todate_format;
            $scope.main_model.Lead_Campaign_Project_ID = this.x.tagvalue;
            $scope.main_model.Lead_Campaign_Project_Name = this.x.targettagvalue;
            $scope.main_model.Lead_CampaignActivitySubtypeID = this.x.targetactivitysubtype;
            if ($scope.Campaign_ProjectsTargets.length > 0) {
                var index = $scope.Campaign_ProjectsTargets.findIndex(x => x.id == this.x.tagvalue);
                $scope.Campaign_ProjectsTargets[index].status = true;
                $("[name='campgin_tagetvalue']").attr("checked", false);
                $("[name='campgin_tagetvalue']").prop("checked", false);
                $("[name='campgin_tagetvalue'][targettagvalue='" + this.x.tagvalue + "']").attr("checked", true);
            }

            //$(".Lead_PurposeID").find("option[value='" + $scope.main_model.Lead_PurposeID + "']").attr("selected", "selected");
            //$(".Lead_CampaignActivitySubtypeID").val($scope.main_model.Lead_CampaignActivitySubtypeID);

        }
    }

    $scope.Crm_Get_List_Campaigns = function (EntityFeedChannelID, Applicant_ID, ListID) {
        var SearchText = $scope.main_model.txt_Campaign_List;
        LeadIndexFactory.Crm_Get_List_Campaigns(EntityFeedChannelID, Applicant_ID, ListID, SearchText).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.crm_CampaignList = obj;
            $.each(obj, function (i) {
                LeadIndexFactory.crm_get_list_Campaign_assignments(obj[i].listcampaignid).then(function mySuccess(response2) {
                    var obj1 = $.parseJSON(response2.ActionResult.result[0]);
                    $scope.crm_CampaignList[i].TeleCallers = obj1;
                })
            });

        })
    }
    $scope.Get_All_TeleCallers = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var Applicant_ID = $scope.LogUserDetail.ContactID;
        if ($("a[href='#presale_list']").hasClass("active")) {
            $scope.SelectedList = this.x;
        }
        else {
            $scope.Selected_Campaign = this.x;
        }
        
        LeadIndexFactory.Crm_ShowAssociateTelecallers(EntityFeedChannelID, LoginFeedChannelID,"").then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.crm_TeleCallers_List = obj;
        });
    }
    $scope.ShareListToUser = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var ListNameID = $scope.SelectedList.listid;
        var ShareToFeedChannelID = this.x.feedchannel_id;

        $scope.crm_insert_Delete_listshare(ListNameID, ShareToFeedChannelID, EntityFeedChannelID, "Insert");
    }
    $scope.crm_insert_Delete_listshare = function () {
        LeadIndexFactory.crm_insert_Delete_listshare(ListNameID, ShareToFeedChannelID, EntityFeedChannelID, ActionType).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ActionType == "Insert") {
                $("#List_Share_Popup").modal("close");
            }

        });
    }
    $scope.Save_Campaign_TeleCallers = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var ListCampaignID = $scope.Selected_Campaign.listcampaignid;
        var loggedInUserID = $scope.LogUserDetail.ContactID;
        var InsertDeleteFlag = 0;
        var Active = 1;
        var obj = $filter('filter')($scope.crm_TeleCallers_List, { status: true });
        var TelecallerID = "";
        for (var i = 0; i < obj.length; i++) {
            if (TelecallerID == "") {
                TelecallerID = obj[i].memberid;
            }
            else {
                TelecallerID = TelecallerID + "," + obj[i].memberid;
            }


        }
        if (TelecallerID != "") {
            $scope.Insert_Update_Crm_ListCampaignAssignment(EntityFeedChannelID, ListCampaignID, loggedInUserID, InsertDeleteFlag, TelecallerID, Active);
        }

        $("#Campaign_TeleCallers_Popup").modal("close");

    }
    $scope.Delete_Campaign_TeleCaller = function () {
        var ListCampaignID = this.x.listcampaignid;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var loggedInUserID = $scope.LogUserDetail.ContactID;
        var InsertDeleteFlag = 1;
        var TelecallerID = this.y.telecallerid;
        var Active = 0;
        $scope.Insert_Update_Crm_ListCampaignAssignment(EntityFeedChannelID, ListCampaignID, loggedInUserID, InsertDeleteFlag, TelecallerID, Active)
    }
    $scope.Insert_Update_Crm_ListCampaignAssignment = function (EntityFeedChannelID, ListCampaignID, loggedInUserID, InsertDeleteFlag, TelecallerID, Active) {
        LeadIndexFactory.Insert_Update_Crm_ListCampaignAssignment(EntityFeedChannelID, ListCampaignID, loggedInUserID, InsertDeleteFlag, TelecallerID, Active).then(function mySuccess(response) {

            var ListID = $scope.NewListNameID;
            $scope.Crm_Get_List_Campaigns(EntityFeedChannelID, loggedInUserID, ListID)

        });
    }
    $scope.Get_Next_Call_Record = function () {
        $scope.Selected_Campaign = this.x;
        var ListCampaignID = this.x.listcampaignid;
        $scope.Selected_CampaignID = ListCampaignID;
        var loggedInUserID = $scope.LogUserDetail.ContactID;
        //loggedInUserID = "APL-102454";
        $scope.crm_getListNextCallRecord(ListCampaignID, loggedInUserID);
    }
    $scope.crm_getListNextCallRecord = function (ListCampaignID, TeleCallerID) {
        LeadIndexFactory.crm_getListNextCallRecord(ListCampaignID, TeleCallerID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (response.ActionResult.result[0] == "{}") {
                $("#toast-container").show();
                M.toast({ html: "No such person contacted so far!" }, 1000);
                setTimeout(function () {
                    $("#toast-container").hide();
                }, 1000)
                $("#createcampaign_call").modal("close");
                return false;
            }
            $scope.Call_Record_Detail = obj;

            $scope.Spinnercrm_ListAction(obj.table[0].actionon);

            var StartDate = today.toShortFormat();
            var FormatAmPm = formatAMPM(new Date());
            $scope.main_model.Call_Datetime = StartDate + " " + FormatAmPm;
            $(".Call_Datetime").addClass("active");

        });
    }

    $scope.Spinnercrm_ListAction = function (ActionOn) {
        LeadIndexFactory.Spinnercrm_ListAction(ActionOn).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Call_Connection_Status_Reasons = obj;
            setTimeout(function () {

                $scope.main_model.Call_Connection_Status_ReasonID = $scope.Call_Record_Detail.table[0].listaction_id;
                $(".Connection_Status_ReasonID").val($scope.main_model.Call_Connection_Status_ReasonID);
                $('.updateleads_select').formSelect();
            }, 1000);
        })
    }
    $(document).on("change", ".Call_Connect_status", function () {
        if ($(this).prop("checked") == true) {
            var btntype = $(this).attr("btntype");
            $scope.Spinnercrm_ListAction(btntype);
        }
    });
    $scope.Update_Call_Detail = function () {
        var CallLogID = $scope.Call_Record_Detail.table[0].calllogid;
        var ActionID = $scope.main_model.Call_Connection_Status_ReasonID;
        var VoiceFile = "";
        var Comments = $scope.Call_Record_Detail.table1[0].comments;
        var NextDateTime = $scope.main_model.Call_Datetime;
        var mon = "";
        var date2 = "";
        var CallDate = "";
        if (NextDateTime.indexOf("-") != -1) {
            NextDateTime = NextDateTime.split("-");
            mon = month.findIndex(x => x == NextDateTime[1]) + 1;
            if (mon < 10) {
                mon = "0" + mon;
            }
            date2 = NextDateTime[2].split(" ");



            CallDate = date2[0] + "-" + mon + "-" + NextDateTime[0] + " " + date2[1];
            //2021-02-11 2:07
        }
        else {
            NextDateTime = NextDateTime.split(" ");

            var mon = NextDateTime[0];
            mon = month.findIndex(x => x == mon) + 1;
            var day = NextDateTime[1].replace(",", "");
            var year = NextDateTime[2];
            if (mon < 10) {
                mon = "0" + mon;
            }
            CallDate = year + "-" + mon + "-" + day;
        }

        var result = "";
        LeadIndexFactory.Update_crm_calllog(CallLogID, ActionID, VoiceFile, Comments, CallDate).then(function mySuccess(response) {
            var ListCampaignID = $scope.Selected_CampaignID;
            var loggedInUserID = $scope.LogUserDetail.ContactID;
            //var loggedInUserID = "APL-47047";
            $scope.crm_getListNextCallRecord(ListCampaignID, loggedInUserID);

        });
    }
    $scope.Find_Call_Record_By_Text = function () {
        var ListCampaignID = $scope.Selected_CampaignID;
        var searchtext = $scope.main_model.call_record_text_find;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        LeadIndexFactory.Crm_find_list_campaign(ListCampaignID, searchtext, EntityFeedChannelID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (response.ActionResult.result[0] == "{}") {
                $("#toast-container").show();
                M.toast({ html: "No such person contacted so far!" }, 1000);
                setTimeout(function () {
                    $("#toast-container").hide();
                }, 1000)
                $("#createcampaign_call").modal("close");
                $("#Find_Call_record_Popup").modal("close");
                return false;
            }

            $scope.Call_Record_Detail = obj;
            $scope.Spinnercrm_ListAction(obj.table[0].actionon1);
            var StartDate = today.toShortFormat();
            var FormatAmPm = formatAMPM(new Date());
            $scope.main_model.Call_Datetime = StartDate + " " + FormatAmPm;
            $(".Call_Datetime").addClass("active");
        });
    }

    $scope.Get_Analysis_Detail = function (Level) {
        var TeleCallerID = "";
        var ActionID = "";
        var CallLogiD = "";
        var ListCampaignID = "0";
        if (Level == 1) {
            $scope.Selected_CampaignID = this.x.listcampaignid;
            ListCampaignID = $scope.Selected_CampaignID;
        }
        else if (Level == 2) {
            ListCampaignID = $scope.Selected_CampaignID;
        }
        else if (Level == 3) {
            ListCampaignID = $scope.Selected_CampaignID;
            TeleCallerID = this.x.telecallerid;
        }
        else if (Level == 4) {
            ActionID = this.y.actionid;
            ListCampaignID = $scope.Selected_CampaignID;
            TeleCallerID = this.x.telecallerid;
        }
        else if (Level == 5) {
            ActionID = this.y.actionid;
            ListCampaignID = $scope.Selected_CampaignID;
            TeleCallerID = this.x.telecallerid;
            CallLogiD = this.z.calllogid;
        }

        LeadIndexFactory.crm_show_ListCampaign_Analysis(ListCampaignID, Level, TeleCallerID, ActionID, CallLogiD).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (Level == 1) {
                $scope.Analysis_Record = obj[0];
                $scope.Analysis_Record.Level_Record_2 = [];
                $scope.Analysis_Record.Level_Record_3 = [];
                $scope.Analysis_Record.Level_Record_4 = [];
                $scope.Analysis_Record.comments = "";
            }
            else if (Level == 2) {
                $scope.Analysis_Record.Level_Record_2 = obj;
            }
            else if (Level == 3) {
                $scope.Analysis_Record.Level_Record_3 = obj;
            }
            else if (Level == 4) {
                $scope.Analysis_Record.Level_Record_4 = obj;
            }
            else if (Level == 5) {
                $scope.Analysis_Record.comments = obj[0].comments;
            }
        });
    }
    $scope.Get_Documents_For_Share_FromCall = function () {
        var LeadThreadID = "LTH300158503";
        $scope.main_model.Lead_Project_ID = $scope.Selected_Campaign.tagvalue;
        $scope.main_model.Lead_Project_Name = $scope.Selected_Campaign.targettagvalue;
        $scope.SelectedMobile = $scope.Call_Record_Detail.table[0].telephone;
        var ProjectID = $scope.main_model.Lead_Project_ID;
        $scope.Selected_ThreadID = LeadThreadID;
        //$scope.crm_insert_knowledge_base_initial_share("Get", $scope.main_model.Lead_Project_ID, "0");
        //$("#Lead_File_sharewithoption").modal("open");
        $scope.crm_show_knowledgebase(LeadThreadID);
    }

    $scope.Get_Documents_For_Share = function () {
        var obj = "";
        if ($("#workteam_myleads").hasClass("open")) {
            obj = $scope.SingleChildLeadProjects;
        }
        else {
            obj = this.x;
            $scope.SingleChildLeadProjects = obj;
        }
        var LeadThreadID = obj.leadthreadid;
        var project_id = obj.leadtagvalue;
        var associate_id = obj.associate_id;
        var contactid = obj.contactid;
        var contact = obj.contact;
        var FacebookUserID = obj.facebookuserid;
        var feedchannelid = obj.feedchannelid;
        $scope.main_model.Lead_Project_Name = obj.pname;
        $scope.main_model.Lead_Project_ID = project_id;

        $scope.Selected_ThreadID = LeadThreadID;
        $scope.SelectedMobile = contact;
        $scope.SelectedAssociateID = associate_id;
        $scope.SelectedFacebookUserID = FacebookUserID;
        $scope.crm_insert_knowledge_base_initial_share("Get", project_id, "0", "0", "0");
        $scope.ShareProjectListCount = [];
        isShareProjectListCount = 1;
        $scope.SelectedFeedChannelID = feedchannelid;
        $scope.crm_insert_knowledge_base_initial_share("get counts", project_id, "0", "0", "0");
        setTimeout(function run() {
            if (isShareProjectListCount == 0) {
                if ($scope.ShareProjectListCount == 0) {
                     M.toast({ html: "Nothing to share.!" }, 1000);
                        setTimeout(function () {
                            $("#toast-container").hide();
                        }, 1000)
                }
                else {
                    $("#Lead_File_sharewithoption").modal("open");
                }
            }
            else {
                setTimeout(run,100)
            }
        },100)
        //$scope.crm_show_knowledgebase(LeadThreadID);
        
    }
    var isShareProjectListCount=0;

    $scope.crm_sendWhatsappto_Leadthread = function (LeadThreadID, KnowledgeBaseContentDescription, Project_ID) {
        LeadIndexFactory.crm_sendWhatsappto_Leadthread(LeadThreadID, KnowledgeBaseContentDescription, Project_ID).then(function mySuccess(response) {
            debugger
            var obj = response;
            $scope.Files_ToShare = obj;
        })
    }
    $scope.GotoPostPageProject = function (ProjectID) {
        var Allow = "5";//Anyone can publish to the Page.
        var FeedIDData = ProjectDetail("", "1", ProjectID, "0");
        var FeedChannelID = FeedIDData[0].feedchannelid;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
            $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&EntityFeedChannelID=" + EntityFeedChannelID + "&ProjectID=" + ProjectID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&ActivityID=0&FeedID=0&Page=Pages&PostFrom=Leads&Allow=" + Allow + "&backpage=" + window.location.href);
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
                    // GetAllFeedsSearch("", "");
                    $(".pageloader").removeClass("showloader");
                }, 1000);
                $('#gravine_browser').modal("close");
            });
        };       
    }

   $scope.GetBaseID = function() {
        var value = $("#ShareKnowledgeBaseList").val();
        //$scope.crm_show_knowledgebaseoverall($scope.main_model.Share_Project_ID, value, 1);
       $scope.Newcrm_show_knowledgebaseoverall($scope.main_model.Share_Project_ID, value);
    }
    function crm_bindcrm_KnowledgeBase() {
        $http.get("/workplace/crm_bindcrm_KnowledgeBase").then(function mySuccess(response) {
            $scope.KnowledgeBaseList = $.parseJSON(response.data.ActionResult.result);

        });
    }
    var ArticleIDs = [];
    //var ArticleName = [];
    $scope.OpenProjShare = function (Mode) {
        $scope.OpenProjShareMode = Mode;
        if (Mode == "Add") {
            $(".ProjShowHide").addClass("hide");
            $scope.main_model.Share_Project_Name = "";
            $scope.main_model.Share_Project_ID = 0;
            $scope.KnowledgeBase_Document = [];
        }
        else if (Mode == "Edit"){
            $(".ProjShowHide").removeClass("hide");
            $scope.main_model.Share_Project_Name = this.x.title;
            $scope.main_model.Share_Project_ID = this.x.projectid;
            $scope.main_model.Lead_Project_ID = this.x.projectid;
            $(".ShareProjName").html(this.x.title);
            $(".ShareProjImage").attr("src", this.x.logo);
            $scope.KnowledgeBase_Document = [];
            $scope.crm_show_knowledgebaseArticle(this.x.projectid,"Edit");

        }
    }
    $(document).on("click", ".RemoveArticleChip", function () {
        var ArticleID = $(this).attr("ArticleID");
        $(".Article_ToShare[ArticleID='" + ArticleID + "']").prop("checked", false);
    });
    $scope.SelectArticleID = function (ID, Name) {
            //$(".DivArticle").removeClass("onoff_switch");
        var Items = "";
        ArticleIDs = [];
        $("#WrapArticleList").html("");
        $(".Article_ToShare:checked").each(function (i) {
            var ArticleID = $(this).attr("ArticleID");
            var ArticleName = $(this).attr("ArticleName");
                if (Items == "") {
                    Items = ArticleName;
                    ArticleIDs.push(ArticleID);
                }
                else {
                    Items = Items + "," + ArticleName;
                    ArticleIDs.push(ArticleID);
            }
            //$("#WrapArticleList").append("<div class='chip white border2pxinherit d-flex alignv yellow-text text-oxy'>" + ArticleName + " <i class='material-icons RemoveArticleChip' ArticleID='" + ArticleID + "'>close</i></div>")
            $("#WrapArticleList").append("<div class='chip  paddinglr5px whitespace_nowrap white bold mt5 d-flex alignv border1pxinherit blue-text text-oxy'>"+
                " <span class='paddinglr5px'>" + ArticleName + "</span>"+
                "<a class='material-icons close yellow-text text-oxy circle waves-effect  paddingno box30px mw30px point-flex RemoveArticleChip' ArticleID='" + ArticleID + "' href='#!'>close</a>"+
                        "</div>")

            });
            //$("#ShareArticleName").val(Items);
    }

    $scope.RemoveArticle = function () {
        $scope.DataToDelete = {};
        var Data = this.x;
        $scope.DataToDelete.Mode = "P_ShareArticle";
        $scope.DataToDelete.projectid = this.y.projectid;
        $scope.DataToDelete.articleid = this.y.articleid;
        $scope.crm_insert_knowledge_base_initial_share("Delete", this.y.projectid, this.y.articleid, "0", "0");
    }
    $scope.RemoveFeed = function () {
        $scope.crm_insert_knowledge_base_initial_share("Delete", this.y.projectid, "0", this.y.feedid, "0");
        //$scope.crm_insert_knowledge_base_initial_share("Get", this.y.projectid, "0", "0", "0");
    }
    $scope.OpenAddArticle = function () {
        var ProjectID = $scope.main_model.Share_Project_ID;
        if (ProjectID != 0 && ProjectID != "0") {
            var Project_Name = $scope.main_model.Share_Project_Name;
            $("#gravine_browser").modal("open");
            $("iframe[name=gravine_browser]").attr("src", "/workplace/RealState?ProjectID=" + ProjectID + "&Project_Name=" + Project_Name + "&From=AddArticle&backpage=" + window.location.href);
            $("body").css("overflow", "hidden");
            document.getElementById('gravine_browser_iframe').onload = function () {
                $(".pageloader").removeClass("showloader");
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".iframeMediaClose");

                $(backtohomefromiframe).click(function () {
                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                    $("iframe[name=gravine_browser]").attr("src", "");
                });
            };
        }
        else {
            M.toast({ html: "Select Project First..!" }, 1000);
        }
        
    }
    $scope.ViewAgencyPage = function (AgencyFeedChannelID) {
        var FeedChannelID = $scope.main_model.Lead_Project_Agency_FeedChannelID;
        if (AgencyFeedChannelID) {
            FeedChannelID = AgencyFeedChannelID;
        }
        if (FeedChannelID != 0 && FeedChannelID != "0") {
            $("#gravine_browser").modal("open");
            $("iframe[name=gravine_browser]").attr("src", "/workplace/RealState?FeedChannelID=" + FeedChannelID + "&From=AgencyPage&backpage=" + window.location.href);
            $("body").css("overflow", "hidden");
            document.getElementById('gravine_browser_iframe').onload = function () {
                $(".pageloader").removeClass("showloader");
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".iframeTagClose");

                $(backtohomefromiframe).click(function () {
                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                    $("iframe[name=gravine_browser]").attr("src", "");
                });
            };
        }
        else {
            M.toast({ html: "Select Agency ..!" }, 1000);
        }

    }
    $scope.crm_show_knowledgebaseArticle = function (project_id,Mode) {
        //$scope.crm_show_knowledgebaseoverall(project_id, "1", 1);
        $scope.Newcrm_show_knowledgebaseoverall(project_id, "1", Mode);
    }
    $scope.SaveShareProject = function () {        
        var ProjectID = $scope.main_model.Share_Project_ID;
        var FeedID = "0";
        var SortOrder = "0";
        var Data = $filter('filter')($scope.ShareProjList, { projectid: ProjectID });
        //$.each(Data, function (i) {
        if ($scope.OpenProjShareMode == "Edit") {
            $scope.crm_insert_knowledge_base_initial_share("Delete Articles", ProjectID, "0", "0", "0");
        }
        //});
        if ($scope.OpenProjShareMode == "Add") {
            $.each(ArticleIDs, function (i) {
                $scope.crm_insert_knowledge_base_initial_share("Insert", ProjectID, ArticleIDs[i], "0", "0");
            });
        }
        //$scope.crm_insert_knowledge_base_initial_share("Get", "0", "0", "0", "0");
    }
    $scope.ShareProjects = function () {
        var ProjectID ="0";
        var ArticleID = "0";
        $scope.crm_insert_knowledge_base_initial_share("Get", ProjectID, ArticleID, "0","0");
        crm_bindcrm_KnowledgeBase();
    }
    $(document).on("keyup", "#SearchProjectShareText", function (e) {
        var SearchString = $(this).val();
        if (SearchString.length > 3) {
            $scope.crm_insert_knowledge_base_initial_share("Get", ProjectID, ArticleID, "0", "0");
        }
    });
    $scope.crm_insert_knowledge_base_initial_share = function (ActionType, ProjectID, ArticleID, FeedID, ShareWhat, SearchString) {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var AssociateFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        //var FeedID = "0";
        var SortOrder = "0";
        if (!SearchString) {
            SearchString = "";
        }
        LeadIndexFactory.crm_insert_knowledge_base_initial_share(ActionType, EntityFeedChannelID, ProjectID, AssociateFeedChannelID, ArticleID, FeedID, SortOrder, ShareWhat, SearchString).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ActionType == "Delete" || ActionType == "Insert") {
                $scope.crm_insert_knowledge_base_initial_share("Get", "0", "0", "0","0");
            }
            else if (ActionType == "Delete Articles") {
                $.each(ArticleIDs, function (i) {
                    $scope.crm_insert_knowledge_base_initial_share("Insert", ProjectID, ArticleIDs[i], "0", "0");
                });
            }
            else if (ActionType == "Get") {
                $scope.ShareProjList = obj;
            }
            else if (ActionType == "get counts") {
                isShareProjectListCount = 0;
                
                if (obj.length > 0) {
                    $scope.ShareProjectListCount = obj[0].articlecount;
                }
                else {
                    $scope.ShareProjectListCount = 0;
                }
                
            }
        });
    }
    $scope.Select_Share_Project = function () {
        $(".ProjShowHide").removeClass("hide");
        $scope.main_model.Share_Project_Name = this.x.project_name;
        $scope.main_model.Share_Project_ID = this.x.project_id;
        $scope.main_model.Lead_Project_ID = this.x.project_id;
        $(".ShareProjName").html(this.x.project_name);
        $(".ShareProjImage").attr("src", this.x.projectlogo);
        $scope.KnowledgeBase_Document = [];
        $scope.KnowledgeBase_Document.Document1 = [];
        $scope.crm_show_knowledgebaseArticle(this.x.project_id);
    }
    $scope.crm_show_knowledgebase = function (LeadThreadID) {
        var project_id = $scope.main_model.Lead_Project_ID;
        LeadIndexFactory.crm_show_knowledgebase(LeadThreadID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.KnowledgeBase_Document = [];
            $scope.KnowledgeBase_Document.Document1 = [];
            //$scope.crm_show_knowledgebaseoverall(project_id, obj[0].knowledgebasecontentid, 1);
            $scope.Newcrm_show_knowledgebaseoverall(project_id, obj[0].knowledgebasecontentid, 1);

        });
    }
    $scope.Newcrm_show_knowledgebaseoverall = function (ProjectID, KnowledgeBaseID, Mode) {
        LeadIndexFactory.crm_show_knowledgebaseoverall(ProjectID,"0", KnowledgeBaseID).then(function (response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.KnowledgeBase_Document = obj;
            setTimeout(function () {
                if (Mode == "Edit") {
                    var Data = $filter('filter')($scope.ShareProjList, { projectid: ProjectID });
                    //var Data = $scope.ShareProjList;
                    $("#ShareArticleName").val("");
                    $("#WrapArticleList").val("");
                    $.each(Data, function (i) {
                        if (Data[i].projectid == parseInt(ProjectID) && Data[i].articleid != 0) {
                            $(".Article_ToShare[ArticleID='" + Data[i].articleid + "']").prop("checked", true);
                            var Name = $(".Article_ToShare[ArticleID='" + Data[i].articleid + "']").attr("ArticleName");
                            $("#WrapArticleList").append("<div class='chip  paddinglr5px whitespace_nowrap white bold mt5 d-flex alignv border1pxinherit blue-text text-oxy'>" +
                                " <span class='paddinglr5px'>" + Name + "</span>" +
                                "<a class='material-icons close yellow-text text-oxy circle waves-effect  paddingno box30px mw30px point-flex RemoveArticleChip' ArticleID='" + Data[i].articleid + "' href='#!'>close</a>" +
                                "</div>")
                            //var Text = $("#ShareArticleName").val();
                            //if (Text == "") {
                            //    $("#ShareArticleName").val(Name);
                            //}
                            //else {
                            //    Name = Text + "," + Name;
                            //    $("#ShareArticleName").val(Name);
                            //}
                        }
                    })
                }
            }, 2000)
            
        });
    }

    //$scope.crm_show_knowledgebaseoverall = function (ProjectID, ID, Level, parentIndex1, parentIndex2) {
    //    LeadIndexFactory.crm_show_knowledgebaseoverall(ProjectID, ID, KnowledgeBaseID).then(function (response) {
    //        var obj = $.parseJSON(response.ActionResult.result[0]);
    //        var projectid = $scope.main_model.Lead_Project_ID;
    //        if (Level == 1) {
    //            $scope.KnowledgeBase_Document.Document1 = obj;
    //            for (var i = 0; i < $scope.KnowledgeBase_Document.Document1.length; i++) {
    //                if (i == 0) {
    //                    $scope.crm_show_knowledgebaseoverall(projectid, $scope.KnowledgeBase_Document.Document1[i].knowledgebasecontentid, 2);
    //                }
    //                else if (i > 1 && $scope.KnowledgeBase_Document.Document1.knowledgebasecontentid != $scope.KnowledgeBase_Document.Document1.knowledgebasecontentid) {
    //                    $scope.crm_show_knowledgebaseoverall(projectid, $scope.KnowledgeBase_Document.Document1[i].knowledgebasecontentid, 2);
    //                }
    //            }
    //        }
    //        else if (Level == 2) {

    //            var index = $scope.KnowledgeBase_Document.Document1.findIndex(x => x.knowledgebasecontentid == ID);
    //            $scope.KnowledgeBase_Document.Document1[index].Document3 = obj;
    //            for (var i = 0; i < $scope.KnowledgeBase_Document.Document1[index].Document3.length; i++) {
    //                if (i == 0) {
    //                    $scope.crm_show_knowledgebaseoverall(projectid, $scope.KnowledgeBase_Document.Document1[index].Document3[i].knowledgebasecontentid, 3, index, 0);
    //                }
    //                else if (i > 1 && $scope.KnowledgeBase_Document.Document1[index].Document3[i - 1].knowledgebasecontentid != $scope.KnowledgeBase_Document.Document1[index].Document3[i].knowledgebasecontentid) {
    //                    $scope.crm_show_knowledgebaseoverall(projectid, $scope.KnowledgeBase_Document.Document1[index].Document3[i].knowledgebasecontentid, 3, index, 0);
    //                }
    //            }
    //        }
    //        else if (Level == 3) {

    //            var index = $scope.KnowledgeBase_Document.Document1[parentIndex1].Document3.findIndex(x => x.knowledgebasecontentid == ID);
    //            $scope.KnowledgeBase_Document.Document1[parentIndex1].Document3[index].Document4 = obj;
    //            for (var i = 0; i < $scope.KnowledgeBase_Document.Document1[parentIndex1].Document3[index].Document4.length; i++) {
    //                if (i == 0) {
    //                    $scope.crm_show_knowledgebaseoverall(projectid, $scope.KnowledgeBase_Document.Document1[parentIndex1].Document3[index].Document4[i].knowledgebasecontentid, 4, parentIndex1, index);
    //                }
    //                else if (i > 1 && $scope.KnowledgeBase_Document.Document1[parentIndex1].Document3[index].Document4[i - 1].knowledgebasecontentid != $scope.KnowledgeBase_Document.Document1[parentIndex1].Document3[index].Document4[i].knowledgebasecontentid) {
    //                    $scope.crm_show_knowledgebaseoverall(projectid, $scope.KnowledgeBase_Document.Document1[parentIndex1].Document3[index].Document4[i].knowledgebasecontentid, 4, parentIndex1, index);
    //                }
    //            }
    //        }
    //        else if (Level == 4) {

    //            var index = $scope.KnowledgeBase_Document.Document1[parentIndex1].Document3[parentIndex2].Document4.findIndex(x => x.knowledgebasecontentid == ID);
    //            $scope.KnowledgeBase_Document.Document1[parentIndex1].Document3[parentIndex2].Document4[index].Document5 = obj;

    //        }
    //    });
    //}

    $scope.Share_Quote_Via_Apps = function (MediaType) {
        var obj = $scope.Selected_Quote;
        var intent = "";

        var ProjectID = 0;
        if (!$scope.SingleChildLeadProjects) {
            ProjectID = $scope.Selected_Quote.project_id;
        }
        else {
            $scope.SingleChildLeadProjects.leadtagvalue;
        }
            var Building_Id = 0,
            Wing_ID = 0,
            Floor_LayoutID = 0,
            FloorID = 0,
            UnitID = 0,
            InventoryID = obj.inventory_id,
            Project_Config_Id = obj.project_config_id,
            SalesPrice = obj.price_caption.split("-")[0],
            CRM_InventoryID = obj.crm_inventoryid,
            QuotationRevisionNumber = obj.quotationrevisionnumber;

        if (MediaType == "Email") {
            LeadIndexFactory.QuotesMail(ProjectID, Building_Id, Wing_ID, Floor_LayoutID, FloorID, UnitID, InventoryID, Project_Config_Id,
                SalesPrice, CRM_InventoryID, QuotationRevisionNumber).then(function mySuccess(response) {
                    var result = response;
                    $("#toast-container").show();
                    M.toast({ html: "Email Sent..!" }, 1000);
                    setTimeout(function () {
                        $("#toast-container").hide();
                    }, 1000)
                })
        }
        else {
            if (MediaType == "WhatsApp") {
                //var chargename = [];
                //var chargevalue = [];
                var detail = "";
                //for (var i = 0; i < $scope.Quotes_Price_Details.length; i++) {
                //    chargename.push($scope.Quotes_Price_Details[i].chargename);
                //    chargevalue.push($scope.Quotes_Price_Details[i].value);
                //}
                //for (var i = 0; i < chargename.length; i++) {
                //    detail.push(chargename[i] + "!" + chargevalue[i]);
                //}
                //detail = detail.join("~");
                detail = $scope.Quote_Formatted_Text.formattedquote;
                var LeadID = obj.leadthreadid;
                var mobile = $scope.Quote_LeadDetail.mobile;
                //mobile = "9634496542";
                //var ProjectID = $scope.SingleChildLeadProjects.leadtagvalue;
                var FacebookUserID = "";
                detail = "*" + $scope.Quote_name.name + "*!!" + detail;
                var ProjectName = "";
                if (!$scope.SingleChildLeadProjects) {
                    ProjectName = $scope.Selected_Quote.project
                }
                else {
                    ProjectName = $scope.SingleChildLeadProjects.pname;
                }
                var LeadFeedChannelID = $scope.Quote_LeadDetail.leadfeedchannelid;
                //var Associate_ID = $scope.SingleChildLeadProjects.associate_id;
                var Associate_ID = "";
                if (!$scope.SingleChildLeadProjects) {
                    Associate_ID = $scope.Selected_Quote.associate_id
                }
                else {
                    Associate_ID = $scope.SingleChildLeadProjects.associate_id;
                }
                fnWhatsAppShareToPopup().then((response) => {
                    var ShareTo = response;
                    //alert(ShareTo)
                    if (ShareTo != "LeadUser") {
                        mobile = "";
                    }
                    intent = "intent://ShareCrmQuote&LeadID=" + LeadID + "&QuoteDetail=" + detail
                   + "&mobile=" + mobile + "&MediaType=" + MediaType + "&ProjectID=" + ProjectID
                   + "&FacebookUserID=" + FacebookUserID + "&Project_Name=" + ProjectName
                   + "&FeedChannelID=" + LeadFeedChannelID + "&AssociateID=" + Associate_ID + "#Intent;scheme=https;";
                    //alert(intent)
                    window.location.href = intent;
                })
               
            }
            else if (MediaType == "Grapevine Messages") {
                //var TextMessage = detail.replace(/!/g,"<br />").replace(/^/g,"    ").replace(/~/g,"%");
                var TextMessage = $scope.Quote_Formatted_Text.formattedquote;

                var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;

                var FeedChannelID ="";


                if (!$scope.SingleChildLeadProjects) {
                    FeedChannelID = $scope.Selected_Quote.associatefeedchannelid;
                }
                else {
                    FeedChannelID = $scope.SingleChildLeadProjects.feedchannelid;
                }

                var FeedChannelGroupID = "";

                if (!$scope.SingleChildLeadProjects) {
                    FeedChannelGroupID = $scope.Selected_Quote.associate_id;
                }
                else {
                    FeedChannelGroupID = $scope.SingleChildLeadProjects.contactid;
                }

                $scope.SendMessage(TextMessage, User_FeedChannelID, FeedChannelID, FeedChannelGroupID)

            }
            //if (intent != "") {
            //    if (MediaType == "") {
            //        fnWhatsAppMediaTypePopup().then((response) => {
            //            window.location.href = intent;
            //        })
            //    }
            //    else {
            //        window.location.href = intent;
            //    }
                
            //}

        }


    }
    function fnWhatsAppShareToPopup() {
        return new Promise((resolve) => {
            $(document).on("click", ".btnClickWhatsAppShareTo", function () {
                var ShareTo = $(this).attr("ShareTo");

                resolve(ShareTo);
                $("#Quote_Share_to_Whatsapp").modal("close");
            });
            $("#Quote_Share_to_Whatsapp").modal("open");
        });

    }
    $scope.setShareType = function (type) {
        $scope.ShareType = type;
    }

    $scope.Share_Leads_File = function (type) {
        if (!$scope.ShareType) {
            $scope.ShareType="Lead";
        }
        if ($scope.ShareType == "Lead") {
            ShareLeadFiles(type)
        }
        else if ($scope.ShareType == "Quote") {
            $scope.Share_Quote_Via_Apps(type);
        }
        

    }

    function ShareLeadFiles(type) {
        var Items = "";
        var LeadID = $scope.Selected_ThreadID;
        var mobile = $scope.SelectedMobile;
        var MediaType = type;
        var intent = "";
        var ProjectID = $scope.main_model.Lead_Project_ID;
        var AssociateID = $scope.SelectedAssociateID;
        $(".Lead_Files_ToShare:checked").each(function (i) {
            if (Items == "") {
                Items = $(this).attr("FileName");
            }
            else {
                Items = Items + "," + $(this).attr("FileName");
            }
        });
        $(".Article_ToShare:checked").each(function (i) {
            if (Items == "") {
                Items = $(this).attr("FileName");
            }
            else {
                Items = Items + "," + $(this).attr("FileName");
            }
        });
        //$.each($scope.ShareProjList, function (i) {
        //    if (Items == "") {
        //        if ($scope.ShareProjList[i].articletitle != "" && $scope.ShareProjList[i].articletitle != null) {
        //            Items = $scope.ShareProjList[i].articletitle;
        //        }
        //    }
        //    else {
        //        if ($scope.ShareProjList[i].articletitle != "" && $scope.ShareProjList[i].articletitle != null) {
        //            Items = Items + "," + $scope.ShareProjList[i].articletitle;
        //        }
        //    }
        //})
        var FacebookUserID = $scope.SelectedFacebookUserID;
        var FeedChannelID = $scope.SelectedFeedChannelID;
        var Project_Name = $scope.main_model.Lead_Project_Name;
        var threadstageid = "LTS12";
        if (MediaType == "Mail") {
            $.ajax({
                type: "GET",
                url: "/OxyzenCRM/crm_sendmailto_Leadthread",
                data: { LeadThreadID: LeadID, KnowledgeBaseContentDescription: Items },
                async: false,
                success: function (response) {
                    if (response == "Accepted") {
                        $("#toast-container").show();
                        M.toast({ html: "Email Sent..!" }, 1000);
                        setTimeout(function () {
                            $("#toast-container").hide();
                        }, 1000)
                        var ActivitySubTypeID = "AST-5";
                        var ActivityChannelID = "CHN-21";
                        var ActivityDescription = "Project Info, Images, Documents  Shared";
                        $scope.Crm_Add_Activity(LeadID, "", ActivitySubTypeID, ActivityChannelID,
               ActivityDescription, "", "", AssociateID, "", "",
               "", "", "", "", "", "Share", "");
                        LeadIndexFactory.crm_updateleadstage(threadstageid, "", LeadID).then(function mySucess(response) {
                            var result = response;
                            //$scope.Refresh_Child_Leads("1", Leadthreadid);
                            //$("#workteam_leadstage").modal("close");
                        });
                    }
                    else {
                        $("#toast-container").show();
                        M.toast({ html: "Something Went Wrong." }, 1000);
                        setTimeout(function () {
                            $("#toast-container").hide();
                        }, 1000)
                    }
                }
            })
        }
        else if (MediaType == "Grapevine Messages") {
            fnWhatsAppMediaTypePopup().then((response) => {
                var ShareWhat = response;
                $.ajax({
                    type: "GET",
                    url: "/OxyzenCRM/crm_sendWhatsappto_Leadthread",
                    data: { LeadThreadID: LeadID, KnowledgeBaseContentDescription: Items, Project_ID: ProjectID, ShareWhat: ShareWhat },
                    async: false,
                    success: function (response) {
                        var TextMessage = "";

                        var FeedObjectTypeID = "";
                        var User_FeedChannelID = $scope.SingleChildLeadProjects.associatefeedchannelid;

                        var FeedChannelID = $scope.SingleChildLeadProjects.feedchannelid;

                        var FeedChannelGroupID = $scope.SingleChildLeadProjects.contactid;
                        var obj = response._crm_show_docpath;
                        if (ShareWhat == "5") {
                            $.each(obj, function (i) {
                                if (TextMessage == "") {
                                    TextMessage = obj[i].ArticleFilePath;
                                }
                                else {
                                    TextMessage = TextMessage + ", " + obj[i].ArticleFilePath;
                                }

                            })
                            if (TextMessage == "") {
                                //$("#toast-container").show();
                                M.toast({ html: "Text information not found..!" }, 1000);
                                setTimeout(function () {
                                    $("#toast-container").hide();
                                }, 1000);
                                return false;
                            }
                        }
                        var FeedID = $scope.SendMessage(TextMessage, User_FeedChannelID, FeedChannelID, FeedChannelGroupID);
                        if (ShareWhat != "5") {
                            $.each(obj, function (i) {
                                var extn = obj[i].ArticleFilePath.replace(/^.*\./, '');
                                if (extn == "jpg" || extn == "jpeg" || extn == "png") {
                                    FeedObjectTypeID = "31";
                                }
                                else if (extn == "mp4" || extn == "mkv" || extn == "gif" || extn == "3gp" || extn == "wmv" || extn == "webm" || extn == "m4v") {
                                    FeedObjectTypeID = "31";
                                }
                                else if (extn == "xlsx" || extn == "xls" || extn == "doc" || extn == "docx" || extn == "ppt" || extn == "pptx" || extn == "txt" || extn == "pdf") {
                                    FeedObjectTypeID = "10";

                                }
                                else if (extn == "mp3" || extn == "m4a") {
                                    FeedObjectTypeID = "13";
                                }
                                if (FeedObjectTypeID == "5" || FeedObjectTypeID == "6") {
                                    FeedObjectTypeID = "31";
                                }
                                $scope.crm_insert_feed_objects(FeedID, obj[i].ArticleFilePath, "", "0.0", "4", "0.0");
                            });

                            $scope.UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
                        }

                        var ActivitySubTypeID = "AST-17";
                        var ActivityChannelID = "CHN-24";
                        var ActivityDescription = "Project Info, Images, Documents  Shared";
                        $scope.Crm_Add_Activity(LeadID, "", ActivitySubTypeID, ActivityChannelID,
               ActivityDescription, "", "", AssociateID, "", "",
               "", "", "", "", "", "Share", "");
                        LeadIndexFactory.crm_updateleadstage(threadstageid, "", LeadID).then(function mySucess(response) {
                            var result = response;
                            //$scope.Refresh_Child_Leads("1", Leadthreadid);
                            //$("#workteam_leadstage").modal("close");
                        });
                        // $("#toast-container").show();
                        M.toast({ html: "Message Sent..!" }, 1000);
                        setTimeout(function () {
                            $("#toast-container").hide();
                        }, 1000)
                    }

                });


            });

            //$scope.crm_sendWhatsappto_Leadthread(LeadID, Items, ProjectID);
        }
        else {
            intent = "intent://ShareCRMFile&LeadID=" + LeadID + "&Items=" + Items + "&mobile=" + mobile + "&MediaType=" + MediaType + "&ProjectID=" + ProjectID + "&FacebookUserID=" + FacebookUserID + "&ShareWhat=0&AssociateID=" + AssociateID + "&FeedChannelID=" + FeedChannelID + "&Project_Name=" + Project_Name + "#Intent;scheme=https;";
        }
        if (intent != "") {
            if (MediaType == "WhatsApp") {
                fnWhatsAppMediaTypePopup().then((response) => {
                    var ShareWhat = response;

                    intent = "intent://ShareCRMFile&LeadID=" + LeadID + "&Items=" + Items + "&mobile=" + mobile + "&MediaType=" + MediaType + "&ProjectID=" + ProjectID + "&FacebookUserID=" + FacebookUserID + "&ShareWhat=" + ShareWhat + "&AssociateID=" + AssociateID + "&FeedChannelID=" + FeedChannelID + "&Project_Name=" + Project_Name + "#Intent;scheme=https;";
                    window.location.href = intent;
                });
            }
            else {
                window.location.href = intent;
            }

        }
    }

     function fnWhatsAppMediaTypePopup() {
        return new Promise((resolve) => {
            $(document).on("click", ".btnClickWhatsAppMedia", function () {
                var ShareWhat = $(this).attr("ShareWhat");
                
                resolve(ShareWhat);
                
            });
            $("#WhatsAppShareType").modal("open");
        });
     
    }

    $scope.UpdateCrmFeedObjectTypeID = function (FeedObjectTypeID, FeedID) {
        LeadIndexFactory.UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID).then(function mySuccess(response) {
            var obj = response;
        })
    }
    $scope.crm_insert_feed_objects = function (FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, VideoType, ObjectID, AudioReference) {
        LeadIndexFactory.crm_insert_feed_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, VideoType, ObjectID, AudioReference).then(function mySuccess(response) {
            var obj = response;
        });
    }
    $scope.GetRemark = function (LeadThreadID, LeadThreadTagTypeID, SystemDate) {
        $scope.RemarksMode = "Add";
        var obj = this.x;
        $("#RemarkValue").val("");
        $scope.RemarkLeadName = obj.name;
        $scope.RemarkLeadThreadID = LeadThreadID;
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        $scope.InsertLeadThreadTagdata("Get", LeadThreadID, LoginFeedChannelID, LeadThreadTagTypeID, "", "");
    }
    $scope.SaveRemark = function () {
        var LeadThreadID = $scope.RemarkLeadThreadID;
        var LeadThreadTagValue = $("#RemarkValue").val();
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var LeadThreadTagTypeID = "LTTTID-11";
        var SystemDate = "";
        if ($scope.RemarksMode == "Edit") {
            SystemDate = $scope.SystemDate;
        }
        $scope.InsertLeadThreadTagdata("Insert", LeadThreadID, LoginFeedChannelID, LeadThreadTagTypeID, LeadThreadTagValue, SystemDate);
    }
    $scope.EditRemarks = function () {
        $scope.RemarksMode = "Edit";
        var obj = this.x;
        $("#RemarkValue").val(obj.leadtagvalue);
        $scope.SystemDate = obj.systemdatetime;

    }
    $scope.DeleteRemarks = function () {
        var obj = this.x;
        $scope.DataToDelete = {};
        $scope.DataToDelete.Mode = "Remarks";
        $scope.DataToDelete.SystemDate = obj.systemdatetime;
    }
    $scope.InsertLeadThreadTagdata = function (ActionType, LeadThreadID, LoginFeedChannelID, LeadThreadTagTypeID, LeadThreadTagValue, SystemDate) {
        LeadIndexFactory.InsertLeadThreadTagdata(ActionType, LeadThreadID, LoginFeedChannelID, LeadThreadTagTypeID, LeadThreadTagValue, SystemDate).then(function mySuccess(response) {
            if (ActionType == "Get") {
                $scope.RemarkList = $.parseJSON(response.ActionResult.result[0]);
            }
            else if (ActionType == "Insert" || ActionType=="Delete") {
                $("#RemarkValue").val("");
                $scope.RemarksMode = "Add";
                $scope.InsertLeadThreadTagdata("Get", LeadThreadID, LoginFeedChannelID, LeadThreadTagTypeID, "", "");
            }
        });
    }

    $scope.ShowLeadTabsRecord = function (TabType,LTID,RowNo) {
        var LeadThreadID = "";
        if (TabType == "Quotes") {
            
            LeadThreadID = $scope.SingleChildLeadProjects.leadthreadid;
            $scope.ShowQuotes('0');
        }
        else if (TabType == "Activities" || TabType == "All Activities") {
            if (TabType == "All Activities") {
                LeadThreadID = this.x.leadthreadid;
                $scope.Selected_Activity_Customer = this.x;
                $scope.main_model.Activityleadthreadid = LeadThreadID;
                $scope.main_model.LeadTagValue = "";
            }
            else {
                if (!$("#leads_sitevisit").hasClass("open")) {
                    if (LTID) {
                        LeadThreadID = LTID;
                    }
                    else {
                        LeadThreadID = $scope.SingleChildLeadProjects.leadthreadid;
                    }
                    $scope.main_model.Activityleadthreadid = LeadThreadID;
                }
                else {
                    $scope.main_model.Activityleadthreadid = $scope.Selected_ThreadID;
                }
                $scope.main_model.LeadTagValue = "";
                $scope.main_model.ActivityThreadID = "";
                $scope.main_model.CRMActivityTypeID = "";
                $scope.main_model.CRMActivitySubTypeID = "";
                $scope.main_model.CRMActivitystatusID = "";


                $scope.Activities_Filter = "Lead " + TabType;
                $scope.RE_getMediaType();
                $scope.crm_get_lead_thread_status(0, "");
                $scope.crm_get_activity_type(0);
                $scope.crm_get_activity_Sub_Type(0);
                $scope.crm_get_activity_status(0);
                $scope.crm_get_ActivityThreadSchedulingStatus(0);

                $scope.bind_workflowTypeID();
                $scope.main_model.TagSubtypeID = "";
                $scope.crm_get_ActivityThreadTagType();
                $scope.crm_Get_FilterValuesOxyzen("");

                $scope.main_model.Lead_Lists_Project_Name = "";
                $scope.main_model.Activities_Fromdate = "";
                $scope.main_model.Activities_Todate = "";
                $scope.main_model.Lead_Associate_feedchannelid = "";
                $scope.main_model.Activities_LeadFeedChannelID = "";
                $scope.main_model.Lead_Lists_Project_ID = "";
                $scope.main_model.Activities_ActivityTypeID = "";
                $scope.main_model.Activities_ActivitySubTypeID = "";
                $scope.main_model.Activities_ActivityStatusID = "";
                $scope.main_model.Activities_ActivityThreadSchedulingStatusID = "";
                $scope.main_model.Activities_Leadstage = "";
                $scope.main_model.Activities_LeadStatus = "";
                $scope.main_model.Activities_CityID = "";
                $scope.main_model.Activities_LocalityID = "";
            }
            if ($("#leads_sitevisit").hasClass("open")) {
                $scope.main_model.CRMActivitySubTypeID = "AST-8,AST-9";
                $scope.crm_get_lead_activity("1", "20", "1", "");
            }
            else {
                if (RowNo) {
                    $scope.crm_get_lead_activity("1", "20", RowNo, LeadThreadID);
                }
                else {
                    $scope.crm_get_lead_activity("1", "20", "-1", LeadThreadID);
                }
            }
        }
        else if (TabType == "History") {
            LeadThreadID = $scope.SingleChildLeadProjects.leadthreadid;
            $scope.showInteraction(LeadThreadID);
        }
        else if (TabType == "Assets") {
            if (!$("#leads_sitevisit").hasClass("open")) {
                LeadThreadID = $scope.SingleChildLeadProjects.leadthreadid;
            }
            else {
                LeadThreadID = $scope.Selected_ThreadID;
            }
            $scope.Get_Shortlisted_Items(LeadThreadID, "")
        }
        else if (TabType == "Overview") {
            $("#workteam_leadoverview").show();
        }
        else if (TabType == "Bookings") {
            var ProjectID = $scope.SingleChildLeadProjects.leadtagvalue;
            $scope.main_model.Get_Booking_LeadThreadID = $scope.SingleChildLeadProjects.leadthreadid;
            GetSalesBookings(ProjectID)
        }
    }




    $scope.ShowQuotes = function (QuoteID) {
        var LeadThreadID = $scope.SingleChildLeadProjects.leadthreadid;
        LeadIndexFactory.ShowQuotes(LeadThreadID, QuoteID).then(function (response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Crm_Lead_Quotes = obj;

        });
    }

    $scope.Get_Single_Quote_Revise = function () {
        $scope.Selected_Quote = this.x;
        $(".cb_Revise_Quote_Amount").attr("checked", false);
        $(".cb_Revise_Quote_Amount").prop("checked", false);
        $(".cb_Revise_Quote_Amount[btntype='Rate']").prop("checked", true);
        $scope.main_model.Revise_Rate = $scope.Selected_Quote.baserate;
        $scope.Crm_ShowArea_Rate("");
    }

    $(document).on("change", ".cb_Revise_Quote_Amount", function () {

        var btntype = $(this).attr("btntype");
        if ($(this).prop("checked")) {

            $(".cb_Revise_Quote_Amount").attr("checked", false);
            $(".cb_Revise_Quote_Amount").prop("checked", false);
            $(this).prop("checked", true);

            if (btntype == "Rate") {
                $scope.Crm_ShowArea_Rate("");
                $scope.main_model.Revise_Rate = $scope.Selected_Quote.baserate;
            }
            else {
                $scope.$apply(function () {
                    $scope.crm_Area_Rate_Detail.unit = "";
                    $scope.crm_Area_Rate_Detail.rate = "Total Value";
                    $scope.main_model.Revise_Rate = $scope.Selected_Quote.totalbal;
                });


            }
        }
    });

    $(document).on("change", ".Quote_Type", function () {
        var btntype = $(this).attr("btntype");
        $(".Quotes_Div").addClass("disabled-content");

        if ($(this).prop("checked")) {
            $(".Quotes_Div[btntype='" + btntype + "']").removeClass("disabled-content");
            $(".Quote_Type").attr("checked", false);
            $(".Quote_Type").prop("checked", false);
            $(this).prop("checked", true);
            //$scope.CalCulateArea();
            if (btntype == "Specific Unit") {
                //$(".cb_crm_Quote_Create_Booking").removeAttr("disabled");
                var Inventory_ID = $scope.main_model.building_unit_id;

                $scope.OH_get_project_config_applicable_areas("0", Inventory_ID);
            }
            else {
                //$(".cb_crm_Quote_Create_Booking").attr("disabled", "disabled");
                //$(".cb_crm_Quote_Create_Booking").prop("checked", false);
                //$(".cb_crm_Quote_Create_Booking").attr("checked", false);
                var project_config_id = $scope.main_model.project_config_id;
                if (project_config_id != "" && project_config_id != "0" && project_config_id != null && project_config_id != undefined) {
                    $scope.OH_get_project_config_applicable_areas(project_config_id, "0");
                }

            }

        }
    });
    $(document).on("change", ".Calc_Rate_Value", function () {


        if ($(this).prop("checked")) {

            $(".Calc_Rate_Value").attr("checked", false);
            $(".Calc_Rate_Value").prop("checked", false);
            $(this).prop("checked", true);
            $scope.CalCulateArea();
        }
    });

    $scope.Delete_Quotation = function () {
        var LeadThreadID = this.x.leadthreadid;
        var CRM_InventoryID = this.x.crm_inventoryid;
        var QuotationRevisionNumber = this.x.quotationrevisionnumber;
        $scope.ConfirmText = "Do you want to delete this quote.?";
        fnConfirmBoxPopup().then((response) => {
            if (response) {
                LeadIndexFactory.crm_delete_quote(LeadThreadID, CRM_InventoryID, QuotationRevisionNumber).then(function () {
                    if ($("#projectquotation").hasClass("open")) {
                        $scope.crm_get_lead_quotes();
                    }
                    else {
                        $scope.ShowQuotes();
                    }
                });
            }
            
        })
       
    }
    function fnConfirmBoxPopup() {
        return new Promise((resolve) => {
            $(document).on("click", ".btnDelete", function () {
                var btnType=$(this).attr("btnType");
                if (btnType == "Yes") {
                    resolve(true);
                }
                else {
                    resolve(false);
                }
                
            });
            $("#ConfirmDeletePopup").modal("open");
        });
     
    }
    $scope.Open_Create_Quote_Form = function () {
        var ProjectID = $scope.SingleLeadProjects.leadtagvalue;
        $scope.main_model.building_id = "";

        $scope.main_model.building_unit_id = "";
        $scope.main_model.project_config_id = "";

        $scope.crm_Area_Rate_Detail.price = "";
        $scope.crm_Area_Rate_Detail.price = "";

        $scope.main_model.Quote_Land_rate = "";

        $scope.main_model.ApplicableArea_Rate = "";

        $scope.main_model.ApplicableArea_LandArea = "";
        $scope.buildingname(ProjectID);
        $scope.Projectconfiguration(ProjectID);
         //$scope.PLCRate_ApplicableArea();
        $scope.main_model.areatype_id = "3";
        $scope.CalCulateArea();
    }

    $scope.buildingname = function (project_id) {
        LeadIndexFactory.buildingname(project_id).then(function (response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Crm_Building_Name = obj;
            setTimeout(function () {
                $(".updateleads_select").formSelect();
            }, 1000);
        })
    }
    $scope.PLCRate_ApplicableArea = function () {
        LeadIndexFactory.PLCRate_ApplicableArea().then(function (response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Crm_ApplicableArea = obj;
            setTimeout(function () {
                $scope.main_model.areatype_id = "3";
                $(".updateleads_select").formSelect();
            }, 1000);
        });
    }
    $scope.Get_Building_Units = function () {

        var Building_Id = $scope.main_model.building_id;
        $scope.inventorywithgenerate_bind(Building_Id);

        $scope.CalCulateArea();
        //setTimeout(fSelect, 1000);
        setTimeout(function () {
            $("#Quote_Building").formSelect();
        }, 2000);
    }
    $scope.Get_Unit_Desription = function () {
        var project_id = $scope.SingleLeadProjects.leadtagvalue;
        var Inventory_ID = $scope.main_model.building_unit_id;
        var Building_Id = $scope.main_model.building_id;
        $scope.get_salablewithproject(Inventory_ID);
        $scope.OH_get_project_config_applicable_areas("0", Inventory_ID);
        //setTimeout(fSelect, 1000);
        setTimeout(function () {
            $("#Quote_Building_Unit").formSelect();
        }, 2000);
        /*$scope.CalCulateArea();*/
        //$scope.Crm_ShowArea_Rate(project_id, Building_Id, Inventory_ID, "0");

    }

    $scope.Get_View_Floor = function () {

        //$scope.CalCulateArea();
        var project_config_id = $scope.main_model.project_config_id;
        $scope.OH_get_project_config_applicable_areas(project_config_id, "0");
    }

    $scope.get_salablewithproject = function (Inventory_ID) {
        LeadIndexFactory.get_salablewithproject(Inventory_ID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.main_model.unit_description_project_config = obj[0].salable_area;
            $scope.main_model.unit_description_project_config_id = obj[0].project_config_id;
            $(".Unit_Discription_label").addClass("active");


            $scope.CalCulateArea();
        })
    }
    $scope.inventorywithgenerate_bind = function (Building_Id, ProjectID) {
        var ProjectID = $scope.SingleLeadProjects.leadtagvalue;
        LeadIndexFactory.OH_show_availability(ProjectID, Building_Id, "", "", "", "", "", "", "", "","0").then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                $scope.Crm_Units = obj.table1;
                setTimeout(function () {
                    $(".updateleads_select").formSelect();
                    M.updateTextFields();
                }, 1000);
            })
        //LeadIndexFactory.inventorywithgenerate_bind(ProjectID, Building_Id).then(function mySuccess(response) {
        //    var obj = $.parseJSON(response.ActionResult.result[0]);
        //    $scope.Crm_Units = obj;
        //    setTimeout(function () {
        //        $(".updateleads_select").formSelect();
        //        M.updateTextFields();
        //    }, 1000);
        //})
    }
    var Oh_ShowInventoryData = 0;
    $scope.CreateBookingOverQuoation = function () {
        var obj = $scope.Selected_Quote;

        var QuoteID =obj.quoteid;
        var Project_ID = obj.project_id;
        var Inventory_ID = obj.inventory_id;
        var Project_Config_ID = obj.project_config_id;
        $scope.main_model.Booking_Project_ID = Project_ID;

        $scope.main_model.Booking_Buyers_FeedChannel_ID = obj.leadfeedchannelid;
        $scope.main_model.Booking_Buyers_Name = obj.leadtagname;
        $scope.main_model.Booking_Buyers_ID = obj.contactid;

        $scope.main_model.Booking_LeadthreadID = obj.leadthreadid;
       
        $scope.main_model.Booking_Unit_ID = Inventory_ID;
        $scope.main_model.Booking_Config_ID = Project_Config_ID;
        
        $scope.OH_Crm_Units_Inventory = [];

        Oh_ShowInventoryData = 1;
        $scope.main_model.OH_WingID = 0;
        $scope.main_model.OH_FloorNo = "";
        $scope.main_model.OH_UnitCode = "";
        $scope.main_model.OH_ProjectID = Project_ID;
        $scope.main_model.OH_BuildingID = 0;
        $scope.main_model.OH_Project_Config_Id = Project_Config_ID;
        $scope.main_model.OH_RERAID = 0;
        $scope.main_model.OH_UnitStatusID = 0;
        $scope.main_model.OH_ViewText = "";
        $scope.main_model.OH_Generated_Unit_Name = "";
        $scope.main_model.OH_InventoryID = Inventory_ID;
        $scope.OH_show_availability();

        $scope.main_model.Booking_Generated_Unit_No = "";
        $scope.main_model.Booking_Entry_Direction = "";
        $scope.main_model.Booking_Direction_Text = "";
        $scope.main_model.Booking_Wing = "";
        $scope.main_model.Booking_WingID = "";
        $scope.main_model.Booking_View_Text = "";
        $scope.main_model.Booking_Building_Name = "";
        $scope.main_model.Booking_BookingID = "";

        setTimeout(function run() {
            if (Oh_ShowInventoryData == 0) {
                if ($scope.OH_Crm_Units_Inventory && $scope.OH_Crm_Units_Inventory.length > 0) {
                    var obj1 = $scope.OH_Crm_Units_Inventory;
                        $scope.main_model.Booking_Generated_Unit_No = obj1[0].generate_unit_name;
                        $scope.main_model.Booking_Entry_Direction = obj1[0].entry_direction;
                        $scope.main_model.Booking_Direction_Text = obj1[0].entrydirectiontext;
                        $scope.main_model.Booking_Wing = obj1[0].wing_name;
                        $scope.main_model.Booking_WingID = obj1[0].wing_id;
                        $scope.Selected_Quote.unit_code = obj1[0].unit_code;
                        $scope.main_model.Booking_View_Text = obj1[0].viewtext;
                        $scope.main_model.Booking_Building_Name = obj1[0].building_name;
                        $scope.main_model.Booking_Building_ID = obj1[0].building_id;
                }
                $scope.main_model.Booking_Floor = "";
                $scope.main_model.Booking_Source_Type = "";
                $scope.main_model.Booking_Source_Text = "";
                $scope.main_model.Booking_Lead_MediaID = "";
                $scope.$apply(function () {
                    $scope.ConfirmText = "Do you wish to create booking?";
                })
                fnConfirmBoxPopup().then((response) => {
                    if (response) {
                        $scope.Re_insert_salesbooking();
                    }
                    
                });
            }
            else {
                setTimeout(run, 100);
            }
        }, 100);

        
    }

    $scope.get_OH_show_availability = function (InventoryID) {
        
        $scope.main_model.OH_WingID = $scope.main_model.Booking_WingID;
        $scope.main_model.OH_FloorNo = $scope.main_model.Booking_Floor;
        $scope.main_model.OH_UnitCode = $scope.main_model.Booking_Unit_Name;
        $scope.main_model.OH_ProjectID = $scope.SingleLeadProjects.leadtagvalue;
        $scope.main_model.OH_BuildingID = $scope.main_model.Booking_Building_ID;
        $scope.main_model.OH_Project_Config_Id = 0;
        $scope.main_model.OH_RERAID = 0;
        $scope.main_model.OH_UnitStatusID = 3;
        $scope.main_model.OH_ViewText = "";
        $scope.main_model.OH_Generated_Unit_Name = "";
        $scope.main_model.OH_InventoryID = 0;
        $scope.OH_show_availability();
    }
    $scope.OH_show_availability = function () {
        var project_id = $scope.main_model.OH_ProjectID;
        var BuildingID = $scope.main_model.OH_BuildingID;
        var WingID = $scope.main_model.OH_WingID;
        var FloorNo = $scope.main_model.OH_FloorNo;
        var UnitCode = $scope.main_model.OH_UnitCode;
        var Project_Config_Id = $scope.main_model.OH_Project_Config_Id;
        var RERAID = $scope.main_model.OH_RERAID;
        var UnitStatusID = $scope.main_model.OH_UnitStatusID;
        var ViewText = $scope.main_model.OH_ViewText;
        var Generated_Unit_Name = $scope.main_model.OH_Generated_Unit_Name;
        var InventoryID = $scope.main_model.OH_InventoryID;
        LeadIndexFactory.OH_show_availability(project_id, BuildingID, WingID, FloorNo, UnitCode, Project_Config_Id
            , RERAID, UnitStatusID, ViewText, Generated_Unit_Name,InventoryID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                Oh_ShowInventoryData = 0;
                if (InventoryID) {
                    
                    $scope.OH_Crm_Units_Inventory = obj.table1;
                }
                else {
                    $scope.OH_Crm_Units = obj.table1;
                }
                
        })
    }
    $scope.OH_get_Buildings_Details = function (Building_Id) {
        var ProjectID = $scope.SingleLeadProjects.leadtagvalue;
        LeadIndexFactory.OH_get_Buildings_Details(ProjectID, Building_Id).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Crm_Buildings = obj;
            setTimeout(function () {
                $(".updateleads_select").formSelect();
                M.updateTextFields();
            }, 1000);
        })
    }
    $scope.OH_Get_wingdetail = function (Building_Id, ProjectID) {
        if (!ProjectID) {
            ProjectID = $scope.SingleLeadProjects.leadtagvalue;
        }
        
        LeadIndexFactory.OH_Get_wingdetail(ProjectID, Building_Id).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Crm_Wings = obj;
            setTimeout(function () {
                $(".updateleads_select").formSelect();
                M.updateTextFields();
            }, 1000);
        })
    }

    $scope.OH_get_bhknames = function (ProjectTypeID) {
        var ProjectID = $scope.SingleLeadProjects.leadtagvalue;
        LeadIndexFactory.OH_get_bhknames(ProjectID, ProjectTypeID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Crm_BHK_Names = obj;
            setTimeout(function () {
                $(".updateleads_select").formSelect();
                M.updateTextFields();
            }, 1000);
        })
    }

    $scope.crm_Area_Rate_Detail = {};
    $scope.crm_Area_Rate_Detail.currency = "₹";
    $scope.crm_Area_Rate_Detail.unit = "P Sq Ft";
    $scope.crm_Area_Rate_Detail.rate = "Rate";
    $scope.crm_Area_Rate_Detail.price = 0;


    $scope.Crm_ShowArea_Rate = function (BtnType) {
        var areatypeid = $scope.main_model.areatype_id;
        if (areatypeid == undefined) {
            areatypeid = "0";
        }
        var Inventory_ID = $scope.main_model.building_id;
        if (Inventory_ID == undefined) {
            Inventory_ID = "0";
        }
        var Project_config_ID = $scope.main_model.unit_description_project_config_id;
        if (Project_config_ID == undefined) {
            Project_config_ID = "0";
        }
        var project_id = "0";
        if ($scope.SingleLeadProjects != undefined) {
            project_id = $scope.SingleLeadProjects.leadtagvalue;
        }

        if (project_id == undefined) {
            project_id = "0";
        }
        if (BtnType == "Specific Configuration") {
            Inventory_ID = "0";
            Project_config_ID = $scope.main_model.project_config_id;
        }
        else if (BtnType == "") {
            Project_config_ID = "0";
            Inventory_ID = "0";
            areatypeid = "1";
        }
        if (Project_config_ID == undefined) {
            Project_config_ID = "0";
        }
        LeadIndexFactory.Crm_ShowArea_Rate(project_id, Inventory_ID, Project_config_ID, areatypeid).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.crm_Area_Rate_Detail = obj[0];

        });
    }
    $scope.Crm_showtotalrate = function (BtnType) {

        var Inventory_ID = $scope.main_model.building_id;
        var Project_config_ID = $scope.main_model.project_config_id;
        if (BtnType == "Specific Configuration") {
            Inventory_ID = "0";
        }
        else {
            Project_config_ID = $scope.main_model.unit_description_project_config_id;
        }


        LeadIndexFactory.Crm_showtotalrate(Inventory_ID, Project_config_ID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.crm_Area_Rate_Detail = obj[0];
        });
    }
    $scope.Projectconfiguration = function (ProjectID) {
        LeadIndexFactory.Projectconfiguration(ProjectID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result);
            $scope.crm_Configurations = obj.table1;
            setTimeout(function () {
                $(".updateleads_select").formSelect();
            }, 1000);
        });
    }


    $scope.CalCulateArea = function () {

        var BtnType = $(".Calc_Rate_Value:checked").attr("btntype");
        var CalcType = $(".Quote_Type:checked").attr("BtnType");
        if (BtnType == "Rate") {
            $scope.Crm_ShowArea_Rate(CalcType);
        }
        else {
            $scope.Crm_showtotalrate(CalcType);
        }
        var area_typeid = $scope.main_model.areatype_id;
        if ($scope.Crm_ApplicableArea != undefined) {
            var obj = $filter('filter')($scope.Crm_ApplicableArea, { areatype_id: area_typeid });
            if (obj.length > 0) {
                $scope.main_model.ApplicableArea_Rate = obj[0].area;
                $scope.main_model.ApplicableArea_Rate_area_unit = obj[0].area_unit;
                $scope.main_model.ApplicableArea_LandArea = obj[0].landarea;
                //setTimeout(fSelect, 1000);
            }
        }

    }


    $scope.Create_Quotation = function () {

        var LeadThreadID = $scope.SingleChildLeadProjects.leadthreadid;
        var Project_ID = $scope.SingleChildLeadProjects.leadtagvalue;
        var Building_ID = $scope.main_model.building_id;
        var Wing_ID = "";
        var UnitNumber = "";
        var WebsiteID = "3"
        var Inventory_ID = $scope.main_model.building_unit_id;
        var Project_Config_ID = $scope.main_model.project_config_id;
        var CRM_InventoryID = "";
        var QuotationRevisionNumber = "";
        var BaseRate = $scope.crm_Area_Rate_Detail.price;
        var TotalAmount = $scope.crm_Area_Rate_Detail.price;
        var type = "Quotes";
        var btntype = $(".Calc_Rate_Value:checked").attr("btntype");
        if (btntype == "Total Value") {
            type = "Sales";
            BaseRate = "0";
        }
        else {
            TotalAmount = "0";
        }
        // type = "Sales";
        var AssociateID = $scope.LogUserDetail.ContactID
        var AreatypeId = $scope.main_model.areatype_id;
        var landrate = $scope.main_model.Quote_Land_rate;
        if (landrate == undefined) {
            landrate = "0.00";
        }
        var Quote_Type = $(".Quote_Type:checked").attr("btntype");
        if (Quote_Type == "Specific Unit") {
            //Project_Config_ID = $scope.main_model.unit_description_project_config_id;\
            Project_Config_ID = "0";
        }
        else {
            Inventory_ID = "0";
        }
        var ModifiedArea = $scope.main_model.ApplicableArea_Rate;
        if (ModifiedArea == undefined) {
            ModifiedArea = "0";
        }
        var ModifiedLandArea = $scope.main_model.ApplicableArea_LandArea;
        if (ModifiedLandArea == undefined) {
            ModifiedLandArea = "0";
        }
        var UnitReadyStatus = "0";
        if ($(".UnitReadyStatus[btntype='RTM']").prop("checked")) {
            UnitReadyStatus = "1";
        }
        
        if (Quote_Type == "Specific Unit" && !Inventory_ID)
        {
            M.toast({ html: "Please select building first." }, 1000);
            return false;
        }
        if (Quote_Type == "Specific Configuration" && !Project_Config_ID) {
            M.toast({ html: "Please select configuration." }, 1000);
            return false;
        }
        $(".pageloader").addClass("showloader");
        $scope.InsertQuotes(LeadThreadID, Project_ID, Building_ID, Wing_ID, UnitNumber,
            WebsiteID, Inventory_ID, Project_Config_ID, CRM_InventoryID, QuotationRevisionNumber,
            BaseRate, TotalAmount, type, AssociateID, AreatypeId, landrate, ModifiedArea, ModifiedLandArea,UnitReadyStatus)
    }


    $scope.InsertQuotes = function (LeadThreadID, Project_ID, Building_ID, Wing_ID, UnitNumber,
        WebsiteID, Inventory_ID, Project_Config_ID, CRM_InventoryID, QuotationRevisionNumber,
        BaseRate, TotalAmount, type, AssociateID, AreatypeId, landrate, ModifiedArea, ModifiedLandArea, UnitReadyStatus) {

        LeadIndexFactory.InsertQuotes(LeadThreadID, Project_ID, Building_ID, Wing_ID, UnitNumber,
            WebsiteID, Inventory_ID, Project_Config_ID, CRM_InventoryID, QuotationRevisionNumber,
            BaseRate, TotalAmount, type, AssociateID, AreatypeId, landrate, ModifiedArea, ModifiedLandArea, UnitReadyStatus).then(function mySuccess(response) {
                var ReturnValue = response.ReturnValue;
                if (ReturnValue == -2) {
                    M.toast({ html: "Quote already exists for this rate." }, 1000);
                    setTimeout(function () {
                        $("#toast-container").hide();
                    }, 2000);
                    $(".pageloader").removeClass("showloader");
                    return false;
                }
                var CRM_InventoryID = response.CRM_InventoryID;
                var QuoteID = response.QuoteID;
                $scope.New_Created_QuoteID = QuoteID;

                $(".pageloader").removeClass("showloader");
                if ($(".cb_crm_Quote_Create_Booking").prop("checked")) {

                    $scope.main_model.Booking_Project_ID = Project_ID;

                    $scope.main_model.Booking_Buyers_FeedChannel_ID = $scope.SingleChildLeadProjects.feedchannelid;
                    $scope.main_model.Booking_Buyers_Name = $scope.SingleChildLeadProjects.name;
                    $scope.main_model.Booking_Buyers_ID = $scope.SingleChildLeadProjects.contactid;

                    $scope.Selected_Quote = {};

                    $scope.main_model.Booking_LeadthreadID = $scope.SingleChildLeadProjects.leadthreadid;
                    $scope.Selected_Quote.associatefeedchannelid = $scope.SingleChildLeadProjects.associatefeedchannelid;
                    //$scope.SingleChildLeadProjects.associatefeedchannelid;
                    //$scope.LogUserDetail.LoginFeedChannelID;

                    $scope.Selected_Quote.saleschannelid = $scope.SingleChildLeadProjects.saleschannelid;
                    $scope.Selected_Quote.quoteid = QuoteID;
                    $scope.main_model.Booking_Unit_ID = Inventory_ID;
                    $scope.main_model.Booking_Config_ID = Project_Config_ID;
                    //$scope.main_model.Booking_Building_Name = "";
                    //var obj = $filter('filter')($scope.Crm_Building_Name, { building_id: Building_ID });
                    //if (obj.length > 0) {

                    //    $scope.main_model.Booking_Building_Name = obj[0].building_name;
                    //}

                    $scope.main_model.Booking_Generated_Unit_No = "";
                    $scope.main_model.Booking_Entry_Direction = "";
                    $scope.main_model.Booking_Direction_Text = "";
                    $scope.main_model.Booking_Wing = "";
                    $scope.main_model.Booking_WingID = "";
                    $scope.Selected_Quote.unit_code = "";
                    $scope.main_model.Booking_View_Text = "";
                    $scope.main_model.Booking_Building_Name = "";
                    $scope.main_model.Booking_Building_ID = "";
                    if (Inventory_ID) {
                        obj = $filter('filter')($scope.Crm_Units, { inventory_id: Inventory_ID });
                        if (obj && obj.length > 0) {

                            $scope.main_model.Booking_Generated_Unit_No = obj[0].generate_unit_name;
                            $scope.main_model.Booking_Entry_Direction = obj[0].entry_direction;
                            $scope.main_model.Booking_Direction_Text = obj[0].entrydirectiontext;
                            $scope.main_model.Booking_Wing = obj[0].wing_name;
                            $scope.main_model.Booking_WingID = obj[0].wing_id;
                            $scope.Selected_Quote.unit_code = obj[0].unit_code;
                            $scope.main_model.Booking_View_Text = obj[0].viewtext;
                            $scope.main_model.Booking_Building_Name = obj[0].building_name;
                            $scope.main_model.Booking_Building_ID = obj[0].building_id;
                        }
                    }
                   

                    $scope.main_model.Booking_Floor = "";



                    $scope.main_model.Booking_Source_Type = "";
                    $scope.main_model.Booking_Source_Text = "";
                    $scope.main_model.Booking_Lead_MediaID = "";

                    $scope.Re_insert_salesbooking();
                    //LeadIndexFactory.Re_CreateBookingAcceptQuote(LeadThreadID, "3", CRM_InventoryID, "0");
                }
                else {
                    $scope.CloseQuoteForm();
                }
                $("#crm_createquotes").modal("close");
                $scope.ShowQuotes("0");
            });
    }
    $scope.crm_Revise_Quotation = function () {

        var LeadThreadID = $scope.Selected_Quote.leadthreadid;
        var WebsiteID = "3";
        var CRM_InventoryID = $scope.Selected_Quote.crm_inventoryid;
        var QuotationRevisionNumber = $scope.Selected_Quote.quotationrevisionnumber;
        var BaseRate = $scope.main_model.Revise_Rate;
        var SalesPrice = BaseRate;
        var UpdateStatus = "";
        var type = "Quotes";
        if (!$(".cb_Revise_Quote_Amount[btntype='Rate']").prop("checked")) {
            type = "Sales";
            SalesPrice = 0;
        }
        else {
            BaseRate = "0";
        }
        var LandPrice = $scope.main_model.Revise_Land_Rate;
        if (LandPrice == undefined) {
            LandPrice = "0.0";
        }
        if ($(".cb_Revise_Quote_Amount_Update").prop("checked")) {
            //reviseno= Float.parseFloat(RevisionNo.getContentDescription().toString());
            UpdateStatus = "1";
        }
        else {
            //reviseno= Float.parseFloat(RevisionNo.getContentDescription().toString())+1;
            UpdateStatus = "0";
        }

        LeadIndexFactory.crm_lead_thread_quotation_update(LeadThreadID, CRM_InventoryID,
            QuotationRevisionNumber, BaseRate, UpdateStatus, type, LandPrice, SalesPrice).then(function mySuccess(response) {
                if ($("#projectquotation").hasClass("open")) {
                    $scope.crm_get_lead_quotes();
                }
                else {
                    $scope.ShowQuotes();
                }


                $("#workteam_leadquotos_revisequotes").modal("close");
            });
    }

    


    $scope.SendMessage = function (TextMessage, User_FeedChannelID, FeedChannelID, FeedChannelGroupID) {
        //var TextMessage = $scope.Quote_Formatted_Text.formattedquote;

        //var User_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;

        //var FeedChannelID = $scope.SingleChildLeadProjects.feedchannel_id;
        var CustomListID = "0";
        //var FeedChannelGroupID = $scope.SingleChildLeadProjects.contactid;

        var pubnubchannel = "";
        var FeedVisibilityID = "4";
        //if (CustomListID != undefined) {
        //    FeedChannelID = "0";
        //    FeedChannelGroupID = "0";
        //    pubnubchannel = CustomListID;
        //    FeedVisibilityID = "8";
        //}
        //else {
        //    if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
        //        pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
        //    }
        //    else {
        //        pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
        //    }

        //}
        var ParticipantTypeID = "1";
        //if (ParticipantTypeID != "1" && CustomListID == undefined) {
        //    pubnubchannel = FeedChannelID;
        //}

        var FeedObjectTypeID = "1";
        var FeedObjectFilePath = "";
        var FeedByID = "1";

        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = "";
        var Type = "MeesageFeed";

        var FeedID = get_sequence_FeedID(1);
        //var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
        var isPosted = "1";
        var IsMessageFeed = "1";
        LeadIndexFactory.crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID,
            FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID,
            FeedByContactid, "", Type, "", "", IsMessageFeed, "File", "0", "0", CustomListID,
            FeedID, isPosted, "0").then(function mySuccess(response) {
                FeedID = response;
            });
        return FeedID;
    }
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
    $scope.IsQuoteBooked = true;
    $scope.Crm_ShowPrice_Details = function (LeadThreadID, CRM_InventoryID, QuotationRevisionNumber,val) {
       
        if (val == "Click") {
            $scope.Selected_Quote = this.x;
            $scope.IsQuoteBooked = true;
            if (this.x.isbooked==1) {
                $scope.IsQuoteBooked=false;
            }
        }
        LeadIndexFactory.Crm_ShowPrice_Details(LeadThreadID, CRM_InventoryID, QuotationRevisionNumber).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Quotes_Price_Details = obj.table;
            $scope.Quote_name = obj.table7[0];
            $scope.Quotes_Schedule = obj.table1;
            $scope.Quote_Formatted_Text = obj.table3[0];
            $scope.Quote_LeadDetail = obj.table4[0];
            $("#workteam_leadquotos_quotedetails_tab1").show();
            //$("#workteam_leadquotos_quotedetails_tab2").hide();
            //$("#workteam_leadquotos_quotedetails_tab3").hide();
        });
    }

    

    $scope.Open_Add_Activity_Form = function (FormType, Pos) {
        var obj = this.x;
        if (Pos == "Child") {
            obj=this.y;
        }
        var CRMActivityTypeID = "";
        var Activity_SubTypeID = "";
        var CRMActivity_ChannelID = "";
        var workflow_id = 1;
        if (FormType == "Add") {
            $scope.Reschedule_Activity = false;
            $scope.main_model.activity_disable = false;
        }
        else {
            $scope.main_model.OldActivityThreadID = obj.activitythreadid;
            $scope.Reschedule_Activity = true;
            $scope.main_model.activity_disable = true;

            today = new Date();

            var mon = month[today.getMonth()];
            var year = today.getFullYear();
            var date = String(today.getDate()).padStart(2, '0');
            var time = today.getTime();
            var StartDate = mon + " " + date + ", " + year;
            $scope.main_model.Crm_Activity_Close_Start_Date = StartDate;

            //var endtime = today.addHours(1);

            var hours = today.getHours();
            var minutes = today.getMinutes();
            var ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12;
            hours = hours ? hours : 12;
            minutes = minutes < 10 ? '0' + minutes : minutes;
            var strTime = hours + ':' + minutes + " " + ampm;
            $scope.main_model.Crm_Activity_Close_End_Time = strTime;

            today.setTime(today.getTime() - (2 * 60 * 60 * 1000));
            var endtime = today;
            hours = endtime.getHours();
            minutes = endtime.getMinutes();
            ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12;
            hours = hours ? hours : 12;
            minutes = minutes < 10 ? '0' + minutes : minutes;
            var EndTime = hours + ':' + minutes + " " + ampm;
            $scope.main_model.Crm_Activity_Close_Start_Time = EndTime;

        }
        var btntype = $(".Activity_Close:checked").attr("btntype");
        if (btntype == "Close" && FormType != "Add") {
            $("#activity_form_close").addClass("hide");
            $("#activity_form").addClass("hide");
        }
        else if (btntype == "Completed" && FormType != "Add") {
            $("#activity_form_close").removeClass("hide");
            $("#activity_form").addClass("hide");
        }
        else {
            $("#activity_form_close").addClass("hide");
            $("#activity_form").removeClass("hide");
        }

        if ($scope.SingleChildLeadProjects != undefined) {
            $scope.main_model.CRM_Activity_Associate_ID = $scope.SingleChildLeadProjects.associate_id;
        }
        else {
            $scope.main_model.CRM_Activity_Associate_ID = obj.associate_id;
         
        }
        $scope.Crm_Activity_Sub_Type("", Activity_SubTypeID);
       
        //$scope.Crm_Activity_Type(CRMActivityTypeID, Activity_SubTypeID, CRMActivity_ChannelID);
        $scope.Crm_ShowWorkFlowSetUp(workflow_id);
        $scope.crm_ActivityThreadTag_optionList_Progress();
        var project_id = "";
        if ($scope.SingleChildLeadProjects != undefined) {
            project_id = $scope.SingleChildLeadProjects.leadtagvalue;
        }
        else {
            project_id = obj.leadtagvalue;
            $scope.SingleChildLeadProjects = {};
            $scope.SingleChildLeadProjects.leadthreadid = obj.leadthreadid;
        }
        $scope.crm_get_workteam_members(project_id);
        today = new Date();


        //var mon=String(today.getMonth() + 1).padStart(2, '0');
        var mon = month[today.getMonth()];
        var year = today.getFullYear();
        var date = String(today.getDate()).padStart(2, '0');
        var time = today.getTime();
        var StartDate = mon + " " + date + ", " + year;
        $scope.main_model.Crm_Activity_Schedule_Date = StartDate;

        //var endtime = today.addHours(1);

        var hours = today.getHours();
        var minutes = today.getMinutes();
        var ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        var strTime = hours + ':' + minutes + " " + ampm;
        $scope.main_model.Crm_Activity_Start_Time = strTime;

        today.setTime(today.getTime() + (1 * 60 * 60 * 1000));
        var endtime = today;
        hours = endtime.getHours();
        minutes = endtime.getMinutes();
        ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        var EndTime = hours + ':' + minutes + " " + ampm;
        //$scope.main_model.Crm_Activity_End_Time = EndTime;
        $scope.main_model.Crm_Activity_End_Time = "";

        mon = month[endtime.getMonth()];
        year = endtime.getFullYear();
        date = String(endtime.getDate()).padStart(2, '0');
        time = endtime.getTime();
        StartDate = mon + " " + date + ", " + year;
        //$scope.main_model.Crm_Activity_End_Date = StartDate;
        $scope.main_model.Crm_Activity_End_Date = "";
        setTimeout(function () {
            M.updateTextFields();
        }, 1000);


    }

    $scope.Change_Activity_Subtype = function () {
        
        var Activity_SubTypeID = $scope.main_model.Activity_SubTypeID;
        
        

        var index = $scope.List_Crm_Activity_Sub_Type.findIndex(x => x.activitysubtypeid == Activity_SubTypeID);
        var duration = $scope.List_Crm_Activity_Sub_Type[index].defaultduration;
        var CRMActivityTypeID = $scope.List_Crm_Activity_Sub_Type[index].crmactivitytypeid;
        $scope.Crm_Activity_Channel(CRMActivityTypeID, "");
        SetActivityEndDateTime(duration);
    }
    function SetActivityEndDateTime(duration) {
        var endtime = new Date();
        endtime.setTime(endtime.getTime() + (duration * 60 * 1000));

        hours = endtime.getHours();
        minutes = endtime.getMinutes();
        ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        var EndTime = hours + ':' + minutes + " " + ampm;
        // $scope.main_model.Crm_Activity_End_Time = EndTime;

        mon = month[endtime.getMonth()];
        year = endtime.getFullYear();
        date = String(endtime.getDate()).padStart(2, '0');
        time = endtime.getTime();
        StartDate = mon + " " + date + ", " + year;
        //$scope.main_model.Crm_Activity_End_Date = StartDate;
    }

    $scope.Crm_Activity_Type = function (CRMActivityTypeID, Activity_SubTypeID, CRMActivity_ChannelID) {
        LeadIndexFactory.Crm_Activity_Type(CRMActivityTypeID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.List_Crm_Activity_Type = obj;
            if (CRMActivityTypeID == "") {
                CRMActivityTypeID = obj[0].crmactivitytypeid;
            }

            $scope.main_model.Activity_TypeID = CRMActivityTypeID;
            $scope.Crm_Activity_Sub_Type(CRMActivityTypeID, Activity_SubTypeID);
            $scope.Crm_Activity_Channel(CRMActivityTypeID, CRMActivity_ChannelID);
            setTimeout(function () {
                $(".updateleads_select").formSelect();
                
                    M.updateTextFields();
                
            }, 1000);
        });
    }

    $scope.Get_Activity_Subtype = function () {
        var CRMActivityTypeID = $scope.main_model.Activity_TypeID;
        $scope.Crm_Activity_Sub_Type(CRMActivityTypeID, "");
        $scope.Crm_Activity_Channel(CRMActivityTypeID, "");

    }

    $scope.Crm_Activity_Sub_Type = function (CRMActivityTypeID, Activity_SubTypeID) {
        var OnlySchedule = 1;
        LeadIndexFactory.Crm_Activity_Sub_Type(CRMActivityTypeID,OnlySchedule).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.List_Crm_Activity_Sub_Type = obj;
            if (Activity_SubTypeID == "") {
                Activity_SubTypeID = obj[0].activitysubtypeid;
                SetActivityEndDateTime(obj[0].defaultduration);
                CRMActivityTypeID = obj[0].crmactivitytypeid
                $scope.Crm_Activity_Channel(CRMActivityTypeID, "");
            }
            $scope.main_model.Activity_SubTypeID = Activity_SubTypeID;

            setTimeout(function () {
                $(".updateleads_select").formSelect();
            }, 1000);
        })
    }
    $scope.Crm_Activity_Channel = function (CRMActivityTypeID, CRMActivity_ChannelID) {
        LeadIndexFactory.Crm_Activity_Channel(CRMActivityTypeID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.List_Crm_Activity_Channel = obj;
            if (CRMActivity_ChannelID == "") {
                CRMActivity_ChannelID = obj[0].activitychannelid;
            }
            $scope.main_model.CRMActivity_ChannelID = CRMActivity_ChannelID;

            setTimeout(function () {
                $(".updateleads_select").formSelect();
            }, 1000);
        })
    }
    $scope.Crm_ShowWorkFlowSetUp = function (workflow_id) {
        LeadIndexFactory.Crm_ShowWorkFlowSetUp().then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.List_Crm_WorkFlow = obj;
            if (workflow_id == "") {
                workflow_id = obj[0].workflowid;
            }
            $scope.main_model.workflow_id = workflow_id
            setTimeout(function () {
                $(".updateleads_select").formSelect();
                
                    M.updateTextFields();
                
            }, 1000);
        });
    }

    $scope.Open_Reschedule_Activity_Form = function () {
     today = new Date();
        var mon = month[today.getMonth()];
        var year = today.getFullYear();
        var date = String(today.getDate()).padStart(2, '0');
        var time = today.getTime();
        var StartDate = mon + " " + date + ", " + year;
        $scope.main_model.activity_reschedule_start_date = StartDate;

        var hours = today.getHours();
        var minutes = today.getMinutes();
        var ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        var strTime = hours + ':' + minutes + " " + ampm;
        $scope.main_model.activity_reschedule_start_time = strTime;

        $scope.main_model.activity_reschedule_reason = "Reschedule Reason";
        $scope.crm_get_ReScheduleReason(0);
    }
    $scope.crm_get_ReScheduleReason = function (AutoID) {
        
        LeadIndexFactory.crm_get_ReScheduleReason(AutoID).then(function mySuccess(response) {
            var result = $.parseJSON(response.ActionResult.result[0]);
            $scope.Reschedule_Reason = result;
        })
    }

    $scope.Select_RescheduleReason = function () {
        $scope.main_model.activity_reschedule_reason = this.x.reason_description;
        $scope.main_model.activity_reschedule_reasonid = this.x.reschedule_reasonid;
    }

    $scope.Update_Activity_Reschedule = function () {
        var ActionType = "Insert";
        var ActivityThreadID = $scope.Selected_Lead_Activity.activitythreadid;
        var schedule_date = "";
        if ($scope.main_model.activity_reschedule_start_date) {
            schedule_date = GetSqlFormatDate($scope.main_model.activity_reschedule_start_date);
        }
        var Startdatetime = $scope.main_model.activity_reschedule_start_time;
        if (Startdatetime) {
            schedule_date = schedule_date + " " + Startdatetime;
        }
        
        var Schedule_Enddate = "";

        if ($scope.main_model.activity_reschedule_end_date) {
            Schedule_Enddate = GetSqlFormatDate($scope.main_model.activity_reschedule_end_date);
        }
        var Enddatetime = $scope.main_model.activity_reschedule_end_time;
        if (Enddatetime) {
            Schedule_Enddate = Schedule_Enddate + " " + Enddatetime;
        }
       
        var ReSchedule_ReasonID = $scope.main_model.activity_reschedule_reasonid;
        var Reason_Description = $scope.main_model.activity_reschedule_other_reason;
        var SerialNumber = "";
        var ActualStart = "";
        var ActualEnd = "";
        var AssociateFeedChannelID = $scope.Selected_Lead_Activity.associatefeedchannelid;
        $scope.crm_insert_activity_schedule(ActionType, ActivityThreadID, schedule_date, Schedule_Enddate, ReSchedule_ReasonID, 
        Reason_Description, SerialNumber, ActualStart, ActualEnd, AssociateFeedChannelID);
    }

    $scope.Create_CRM_Activity = function () {
        var LeadThreadID = $scope.SingleChildLeadProjects.leadthreadid;

        var OldActivityThreadID = "";
        var ActivitySubTypeID = $scope.main_model.Activity_SubTypeID;
        var ActivityChannelID = $scope.main_model.CRMActivity_ChannelID;
        var ActivityDescription = $scope.main_model.Activity_TypeID;
        var schedule_date = "";
        if ($scope.main_model.Crm_Activity_Schedule_Date) {
            schedule_date = GetSqlFormatDate($scope.main_model.Crm_Activity_Schedule_Date);
        }
       
        var Schedule_Enddate = "";
       
        if ($scope.main_model.Crm_Activity_End_Date) {
            Schedule_Enddate = GetSqlFormatDate($scope.main_model.Crm_Activity_End_Date);
        }

        var AssociateID = $scope.main_model.CRM_Activity_Associate_ID;
        var ActivityReport = "";
        var OldActivityReport = "";
        var Enddatetime = $scope.main_model.Crm_Activity_End_Time;
        var StartTime = $scope.main_model.Crm_Activity_Start_Time;
        Schedule_Enddate = Schedule_Enddate + " " + Enddatetime;
        Schedule_Enddate = Schedule_Enddate.trim();
        schedule_date = schedule_date + " " + StartTime;
        schedule_date = schedule_date.trim();
        var ActivityTagtypedata = "";
        var ActivityLocationTypeID = "";
        Enddatetime = "";
        ActivityDescription = $scope.main_model.Crm_Activity_purpose;
        var ActivityStatusID = "";
        if ($scope.Reschedule_Activity) {
            OldActivityThreadID = $scope.main_model.OldActivityThreadID;
            var btntype = $(".Activity_Close:checked").attr("btntype");
            if (btntype == "Close") {
                ActivitySubTypeID = "0";
                ActivityStatusID = "AS-3";
            }
            else {
                ActivityStatusID = "AS-4";
            }
        }
        var ActualStart = "";
        var ActualEnd = "";
        if (ActivityStatusID != "AST-3")
        {
            if ($scope.main_model.Crm_Activity_Close_Start_Date) {
                ActualStart = GetSqlFormatDate($scope.main_model.Crm_Activity_Close_Start_Date);
            }
            if (ActualStart != "") {
                ActualStart = ActualStart + " " + $scope.main_model.Crm_Activity_Close_Start_Time;
                ActualStart = ActualStart.trim();
            }




            if ($scope.main_model.Crm_Activity_Close_Start_Date) {
                ActualEnd = GetSqlFormatDate($scope.main_model.Crm_Activity_Close_Start_Date);
            }
            if (ActualEnd != "") {
                ActualEnd = ActualEnd + " " + $scope.main_model.Crm_Activity_Close_End_Time;
                ActualEnd = ActualEnd.trim();
            }
        }
        
        $scope.Crm_Add_Activity(LeadThreadID, OldActivityThreadID, ActivitySubTypeID, ActivityChannelID,
            ActivityDescription, schedule_date, Schedule_Enddate, AssociateID, ActivityReport, OldActivityReport,
            Enddatetime, ActivityTagtypedata, ActivityLocationTypeID,ActualStart,ActualEnd,"",ActivityStatusID);
    }

    function GetSqlFormatDate(value) {
        value = value.replace(",", "").split(" ");
        date = value[1];
        mon = value[0];
        year = value[2];
        mon = month.findIndex(x => x == mon) + 1;

        if (mon < 10) {
            mon = "0" + mon;
        }
        value = year + "-" + mon + "-" + date;
        return value;
    }

    $scope.Crm_Add_Activity = function (LeadThreadID, OldActivityThreadID, ActivitySubTypeID, ActivityChannelID,
        ActivityDescription, schedule_date, Schedule_Enddate, AssociateID, ActivityReport, OldActivityReport,
        Enddatetime, ActivityTagtypedata, ActivityLocationTypeID, ActualStart, ActualEnd, ShareType, ActivityStatusID) {

        LeadIndexFactory.Crm_Add_Activity(LeadThreadID, OldActivityThreadID, ActivitySubTypeID, ActivityChannelID,
            ActivityDescription, schedule_date, Schedule_Enddate, AssociateID, ActivityReport, OldActivityReport,
            Enddatetime, ActivityTagtypedata, ActivityLocationTypeID, ActualStart, ActualEnd,ActivityStatusID).then(function mySuccess(response) {
               
                var result=$.parseJSON(response.ActionResult.result[0]);
                if (ActivitySubTypeID == "AST-8" && result.length>0) {
                    var ActivityThreadID = result[0].activitythreadid;
                    $scope.Selected_Activity_Detail = {};
                    $scope.Selected_Activity_Detail.activitythreadid = ActivityThreadID;

                    //$scope.Submit_LeadThread_TagTypeDate();
                    //$scope.main_model.SaveShortlist_Action = "Insert";
                    //$scope.main_model.SiteVisit_LeadThreadID = LeadThreadID;
                    //$scope.main_model.SiteVisit_ActivityThreadID = ActivityThreadID;
                    //$scope.main_model.AssetID = 0;
                    //$.each($scope.ShortListed_Items, function (i) {
                    //    var obj = $scope.ShortListed_Items[i];

                    //    $scope.main_model.InventoryUnitID = obj.InventoryUnitID;

                    //    $scope.main_model.ConfigID1 = obj.ConfigID1;
                    //    $scope.main_model.ConfigID2 = obj.ConfigID2;
                    //    $scope.main_model.UnitDescription = obj.Site_Unit;
                    //    $scope.main_model.Spec1 = obj.Site_Building;
                    //    $scope.main_model.Spec2 = obj.Site_Wing;
                    //    $scope.main_model.Spec3 = obj.Site_BHK;
                    //    $scope.main_model.Quantity = obj.Site_Area.split(" ")[0];
                    //    $scope.main_model.QuantityUnit = obj.QuantityUnit;
                    //    $scope.main_model.CurrencySymbol = obj.CurrencySymbol;
                    //    $scope.main_model.Amount = obj.Site_Amount;
                    //    $scope.main_model.Priority = obj.Site_Priority;
                    //    $scope.crm_insert_lead_activity_shortlisted_assets();
                    //});

                    
                       
                    
                }
                if ((!$("#activity_form_close").hasClass("hide") && ActivitySubTypeID != "") || (ShareType == "Share" && ActivitySubTypeID != "")) {
                    $scope.Crm_Add_Activity(LeadThreadID, ActivityThreadID, "", ActivityChannelID,
                    ActivityDescription, schedule_date, Schedule_Enddate, AssociateID, ActivityReport, OldActivityReport,
                    Enddatetime, ActivityTagtypedata, ActivityLocationTypeID, ActualStart, ActualEnd,ShareType,ActivityStatusID);
                }
                if ($("#leads_sitevisit").hasClass("open") && OldActivityThreadID == "" ) {
                    var ActivityStatusID = "AS-4";
                    var ActualStart = "";
                    if ($scope.main_model.visit_start_time) {
                        ActualStart = site_visit_date + " " + $scope.main_model.visit_start_time;
                        ActualStart = ActualStart.trim();
                    }
                    var ActualEnd = "";
                    if ($scope.main_model.visit_end_time) {
                        ActualEnd = site_visit_date + " " + $scope.main_model.visit_end_time;
                        ActualEnd = ActualEnd.trim();
                    }
                    var ActivityReport = $scope.main_model.Visit_Report;
                    if ($("#VisitCompleted").prop("checked") && ActualStart != "" && ActualEnd != "") {
                        $scope.Crm_Add_Activity(LeadThreadID, ActivityThreadID, "", ActivityChannelID,
                            ActivityDescription, schedule_date, Schedule_Enddate, AssociateID, ActivityReport, OldActivityReport,
                            Enddatetime, ActivityTagtypedata, ActivityLocationTypeID, ActualStart, ActualEnd, ShareType, ActivityStatusID);
                    }
                    
                }
                $scope.main_model.LeadTagValue = "";
                $scope.crm_get_lead_activity("1", "20","1");
                if (result.length == 0) {
                    alert("Something went wrong");
                }
                $("#crm_createactivity").modal("close");
            });
    }

    $scope.crm_ActivityThreadTag_optionList_Progress = function () {
        LeadIndexFactory.crm_ActivityThreadTag_optionList_Progress().then(function (response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Activity_Progress_Types = obj;
            setTimeout(function () {
                $(".updateleads_select").formSelect();
                M.updateTextFields();
            }, 1000);
        })
    }
    $scope.Lead_Activity_View = function (value, sub_type, statusID,Type) {
        //var value = $scope.main_model.Lead_Activity_View_chk;

        $scope.main_model.lead_activity_view = value;

        if (value) {

            $scope.CRM_List_Activity_Project = [];
            $scope.crm_get_lead_activity_project("1");
        }
        else {

            $scope.main_model.Activityleadthreadid = "";
            $scope.main_model.ActivityThreadID = "";
            if (openPop == "Activity") {
                var ThreadID = urlParam("ThreadID");
                $scope.main_model.ActivityThreadID = ThreadID;
            }
            
            
            $scope.main_model.CRMActivityTypeID = "";
            if (sub_type) {
                $scope.main_model.CRMActivitySubTypeID = sub_type;
            }
            else {
                $scope.main_model.CRMActivitySubTypeID = "";
            }
            
            $scope.main_model.CRMActivitystatusID = "";
            if (statusID) {
                $scope.main_model.CRMActivitystatusID = statusID;
            }
            $scope.main_model.LeadTagValue = $scope.main_model.Activity_Project_ID;
            $scope.List_Activities_Customers = [];
            $scope.LeadActivityViewType = Type;
            if (Type == "Site Visit") {
                $scope.main_model.Activity_Project_ID = "";
                $scope.main_model.LeadTagValue = "";
            }
            $scope.crm_get_lead_activity("1", "20","1","",Type);
        }
    }

    $scope.crm_get_lead_activity_over_thread_id = function () {
        var activitythreadid = this.x.activitythreadid;
        $(".GetAllActivitiesOverThreadID[ActivityThreadID!='" + activitythreadid + "']").removeClass("fa-rotate-180");
        if ($(".GetAllActivitiesOverThreadID[ActivityThreadID='" + activitythreadid + "']").hasClass("fa-rotate-180"))
        {
            $(".GetAllActivitiesOverThreadID[ActivityThreadID='" + activitythreadid + "']").removeClass("fa-rotate-180");
            $scope.CRM_List_LeadThreadID_Activity = [];
        }
        else {
            $(".GetAllActivitiesOverThreadID[ActivityThreadID='" + activitythreadid + "']").addClass("fa-rotate-180");
            var ThreadID = this.x.leadthreadid;
            $scope.crm_get_lead_activity("1", "20", "-1", ThreadID);
        }
       
    }

    $scope.crm_get_lead_activity = function (PageID, PageSize, RowNum, ThreadID, Type) {
        var LeadThreadID = $scope.main_model.Activityleadthreadid;
        var ActivityThreadID = $scope.main_model.ActivityThreadID;
        if (ActivityThreadID == undefined) {
            ActivityThreadID = "";
        }
        var CRMActivityTypeID = $scope.main_model.CRMActivityTypeID;
        if (CRMActivityTypeID == undefined) {
            CRMActivityTypeID = "";
        }
        var CRMActivitySubTypeID = $scope.main_model.CRMActivitySubTypeID;
        if (CRMActivitySubTypeID == undefined) {
            CRMActivitySubTypeID = "";
        }
        var CRMActivitystatusID = $scope.main_model.CRMActivitystatusID;
        if (CRMActivitystatusID == undefined) {
            CRMActivitystatusID = "";
        }
        var LeadTagValue = $scope.main_model.LeadTagValue;
        if (LeadTagValue == undefined) {
            LeadTagValue = "";
        }
        var AssociateFeedChannelID = $scope.main_model.CRMActivity_AssociateFeedChannelID;
        if (AssociateFeedChannelID == undefined) {
            AssociateFeedChannelID = "";
        }

        var Fromdate = $scope.main_model.CRMActivity_FromDate;
        var Todate = $scope.main_model.CRMActivity_Todate;
        var AgencyFeedChannelID = $scope.AgencyFeedChannelID;
        var AgencyContactFeedChannelID = "0";
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        if ($scope.EntryMode == "Channel Partner Mode") {
            //AgencyFeedChannelID = $scope.AgencyFeedChannelID;
            AgencyContactFeedChannelID = $scope.AgencyContactFeedChannelID;
            LoginFeedChannelID = "0";
        }
        if (RowNum == "-1") {
            LeadThreadID = ThreadID;
        }
        LeadIndexFactory.crm_get_lead_activity(LeadThreadID, ActivityThreadID,
            CRMActivityTypeID, CRMActivitySubTypeID, CRMActivitystatusID, LeadTagValue,
            PageID, PageSize, Fromdate, Todate, AssociateFeedChannelID, AgencyFeedChannelID, AgencyContactFeedChannelID, RowNum, LoginFeedChannelID,EntityFeedChannelID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActivityThreadID != "") {
                    if (openPop == "Activity") {
                        $("#page2").modal("open");
                        $scope.CRM_List_Activity_Project = obj;
                    }
                    else {
                        if ($scope.CRM_List_Activity) {


                            var index = $scope.CRM_List_Activity.findIndex(x => x.activitythreadid == ActivityThreadID);
                            $scope.CRM_List_Activity[index] = obj[0];
                        }
                        else if ($scope.CRM_List_Activity_Project) {
                            var index = $scope.CRM_List_Activity_Project.findIndex(x => x.activitythreadid == ActivityThreadID);
                            $scope.CRM_List_Activity_Project[index] = obj[0];
                            
                        }
                    }
                    
                }
                else if (LeadTagValue == "" && (RowNum == "1" || RowNum == "-1" || RowNum == "0") && Type!="Site Visit") {
                    $scope.CRM_List_Activity = obj;
                }
                else if(RowNum=="1" || Type=="Site Visit"){
                    if (PageID == 1) {
                        $scope.CRM_List_Activity_Project = obj;
                    }
                    else {
                        $scope.CRM_List_Activity_Project = $scope.CRM_List_Activity_Project.concat(obj);
                    }
                    
                }
                if ((RowNum == "1" || RowNum == "-1")) {
                    $scope.crm_Activity_PageNo = PageID;
                }
                else {
                    $scope.CRM_List_LeadThreadID_Activity = obj;
                }
                

            });
    }

    $scope.GetAllQuotes = function (ProjectID) {
        $scope.main_model.Quote_ProjectID = ProjectID;
        if (ProjectID != '') {
            $scope.Selected_Quote_Project = this.x;
            $scope.main_model.Lead_Lists_Project_ID = ProjectID;
        }
        else {
            $scope.main_model.Lead_Lists_Project_ID = "";
        }
        $scope.main_model.Lead_Associate_feedchannelid = "";

        $scope.main_model.Leads_Project_TypeID = "";
        $scope.main_model.Leads_Quotes_Date = "";
        $scope.main_model.Leads_Quotes_Date1 = "";
        $scope.main_model.Lead_Thread_deal_statusid = "";
        $scope.main_model.Lead_Thread_building_id = "";
        $scope.main_model.Lead_inventory_id = "";
        $scope.main_model.Lead_Project_Config_Id = "";
        $scope.main_model.Lead_Lists_Project_Name = "";
        if (urlParam("From") == "WorkTeam") {
            var ProjectID = urlParam("ProjectID");
            $scope.main_model.Lead_Lists_Project_ID = ProjectID;
            setTimeout(function run() {
                if ($scope.Leads_Projects != undefined && $scope.Leads_Projects.length > 0) {
                    var index = $scope.Leads_Projects.findIndex(x => x.project_id == ProjectID);
                    $scope.Leads_Projects[index].status = true;
                    $scope.Set_Lead_List_Values();
                }
                else {
                    setTimeout(run, 100);
                }
            }, 100);
            $(".ActivityProjectDiv").addClass("disabled-content");
        }
        $scope.crm_get_lead_quotes();
        $scope.GetQuotesFilterValues();
    }

    $scope.GetQuotesFilterValues = function () {

        FilerValues = 1;
        $scope.RE_getMediaType();
        $scope.crm_Dealstatus();
        $scope.crm_Get_FilterValuesOxyzen("");

    }

    //$scope.GetQuotesUnits = function () {
    //    var Building_Id = $scope.main_model.Lead_Thread_building_id;
    //    $scope.inventorywithgenerate_bind(Building_Id);

    //}

    $scope.crm_Dealstatus = function () {
        LeadIndexFactory.crm_Dealstatus().then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Quotes_Status = obj;
        });
    }
    $scope.ConfigurationFiltername = function (ProjectID) {
        LeadIndexFactory.ConfigurationFiltername(ProjectID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Quotes_Configuration = obj;
            setTimeout(function () {
                $('.updateleads_select').formSelect();
            }, 1000);
        });
    }
    $scope.UnitFiltername = function (ProjectID) {
        LeadIndexFactory.UnitFiltername(ProjectID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Quotes_Units = obj;
            setTimeout(function () {
                $('.updateleads_select').formSelect();
            }, 1000);
        });
    }
    $scope.buildingFiltername = function (ProjectID) {
        LeadIndexFactory.buildingFiltername(ProjectID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Quotes_Building_Name = obj;
            setTimeout(function () {
                $('.updateleads_select').formSelect();
            }, 1000);
        });
    }

    $scope.crm_get_lead_quotes = function (ProjectID) {
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var AssociateFeedChannelID = $scope.main_model.Lead_Associate_feedchannelid;
        var LeadTagValue = $scope.main_model.Lead_Lists_Project_ID;
        var LeadStatusID = $scope.main_model.Leads_Project_TypeID;
        if (LeadStatusID != "" && LeadStatusID != undefined) {
            LeadStatusID = LeadStatusID.join(",");
        }

        var date = $scope.main_model.Leads_Quotes_Date;
        var date1 = $scope.main_model.Leads_Quotes_Date1;
        if (date == undefined) {
            date = "";
        }
        if (date1 == undefined) {
            date1 = "";
        }
        var LeadFeedChannelID = "";
        var DealStatusID = $scope.main_model.Lead_Thread_deal_statusid;
        if (DealStatusID != "" && DealStatusID != undefined) {
            DealStatusID = DealStatusID.join(",");
        }
        else {
            DealStatusID = "";
        }

        var Buildingid = $scope.main_model.Lead_Thread_building_id;
        if (Buildingid != "" && Buildingid != undefined) {
            Buildingid = Buildingid.join(",");
        }
        else {
            Buildingid = "";
        }
        var Unitid = $scope.main_model.Lead_inventory_id;
        if (Unitid != "" && Unitid != undefined) {
            Unitid = Unitid.join(",");
        }
        else {
            Unitid = "";
        }

        var ConfigurationID = $scope.main_model.Lead_Project_Config_Id;
        if (ConfigurationID != "" && ConfigurationID != undefined) {
            ConfigurationID = ConfigurationID.join(",");
        }
        else {
            ConfigurationID = "";
        }

        var city_id = "";
        var LocalityID = "";
        if (ProjectID != "" && ProjectID != "0" && ProjectID != null && ProjectID != undefined) {
            LeadTagValue = ProjectID;
        }
        var QuoteID = $scope.main_model.QuoteID;
        if (QuoteID == undefined) {
            QuoteID = "0";
        }
        var AgencyFeedChannelID = $scope.AgencyFeedChannelID;
        var AgencyContactFeedChannelID = "0";
        if ($scope.EntryMode == "Channel Partner Mode") {
            //AgencyFeedChannelID = $scope.AgencyFeedChannelID;
            AgencyContactFeedChannelID = $scope.AgencyContactFeedChannelID;
            LoginFeedChannelID = "0";
            //EntityFeedChannelID = "0";
            //AssociateFeedChannelID = "0";
        }
        if (!LeadStatusID) {
            LeadStatusID = "";
        }
        if (AssociateFeedChannelID == "0") {
            AssociateFeedChannelID = "";
        }
        LeadIndexFactory.crm_get_lead_quotes(LoginFeedChannelID, EntityFeedChannelID, AssociateFeedChannelID, LeadTagValue,
            LeadStatusID, date, date1, LeadFeedChannelID, DealStatusID, Buildingid, Unitid, ConfigurationID,
            city_id, LocalityID, QuoteID, AgencyFeedChannelID, AgencyContactFeedChannelID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (LeadTagValue == "") {
                    $scope.All_Quotes_Projects = obj.table;
                }
                else {
                    if (LeadTagValue != "" && LeadTagValue != "0" && LeadTagValue != null && LeadTagValue != undefined) {
                        if (QuoteID == "0") {
                            $scope.Selected_Quote_Project = obj.table[0];
                        }
                        
                        if (openPop == "Quotes") {
                            $scope.main_model.QuoteID = urlParam("ThreadID");
                            if (QuoteID == "0") {
                                $scope.crm_get_lead_quotes('');
                            }
                            else {
                                var LeadThreadID = obj.table1[0].leadthreadid;
                                var CRM_InventoryID = obj.table1[0].crm_inventoryid;
                                var QuotationRevisionNumber = obj.table1[0].quotationrevisionnumber;
                                $scope.Selected_Quote = obj.table1[0];
                                $scope.Crm_ShowPrice_Details(LeadThreadID, CRM_InventoryID, QuotationRevisionNumber, "");
                                $("#workteam_leadquotos_quotedetails").modal("open");
                            }
                            
                        }
                    }

                    $scope.All_Quotes_Over_Project = obj.table1;
                    setTimeout(function () {
                        $(".lead_dropdown").dropdown();
                    }, 1000)
                }
            });
    }

    $scope.showInteraction = function (LeadThreadID) {
        LeadIndexFactory.showInteraction(LeadThreadID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.crm_Lead_History = obj;
        });
    }
    $(document).on("change", "#LeadUserprofilepic", function () {
        resizePhotos(this).then((response) => {
            $scope.uploadprofilepic();
        });
    })
    $scope.uploadprofilepic = function () {
        var FeedID = "";
        var ObjectId = "";
        var FullPath = "";
        var applicant_id = $scope.SingleChildLeadProjects.contactid;
        if (window.FormData !== undefined) {
            $(".oxyloader").show();
            $(".loginform").hide();
            var fileUpload = $("#LeadUserprofilepic").get(0);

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
                    url: "/workplace/UpdateProfileImage?ContactID=" + applicant_id + "&DateOfBirth=&type=0",
                    type: "POST",
                    contentType: false, // Not to set any content header
                    processData: false, // Not to process data
                    data: fileData,

                    success: function (response) {
                        FeedID = response.FeedID;
                        ObjectId = response.ObjectId;
                        FullPath = response.FullPath;
                        $scope.$apply(function () {
                            $scope.SingleChildLeadProjects.leadpic = "https://cdn.grapevine.work/grapevine.work" + FullPath;
                            $(".LeadUserprofilepic").attr("src", "https://cdn.grapevine.work/grapevine.work" + FullPath);

                        });
                        $.ajax({
                            url: "/workplace/UpdateProfileImage?ContactID=" + applicant_id + "&DateOfBirth=" + $("#DateofBirth").val() + "&type=1",
                            type: "POST",
                            contentType: false, // Not to set any content header
                            processData: false, // Not to process data
                            data: fileData,

                            success: function (response1) {

                            }
                        })

                    }
                })

            }
        }
    }
    $scope.IsActivityOpen = true;
    $scope.Select_List_Activity = function (type, Pos) {
        var obj = this.x;
        if (Pos == "Child") {
            obj=this.y;
        }
        $scope.Selected_Lead_Activity = obj;
        $scope.Selected_Activity_Detail = obj;
        var ActivityThreadID = obj.activitythreadid;
        $scope.Selected_ThreadID = obj.leadthreadid;
        if (type == "Schedule") {
            $scope.IsActivityOpen = true;
            if (obj.activitystatusid == "AS-4" || obj.activitystatusid == "AS-3") {
                 $scope.IsActivityOpen = false;
            }
            $scope.crm_insert_activity_schedule("Get", ActivityThreadID, "", "", "", "","0","","","0");
        }
        else if (type == "Outcome") {
            $scope.main_model.Update_Activity_Purpose = obj.purpose;
            $scope.main_model.Update_Activity_OutCome = obj.outcome;
        }
        else if (type == "Review") {
            $scope.crm_insert_activity_thread_reviews("Get", ActivityThreadID, "", "", "", "","0","","","0");
        }

    }
    $scope.crm_insert_activity_schedule = function (ActionType, ActivityThreadID, scheduledStart, scheduledEnd, ReSchedule_ReasonID, Reason_Description,
        SerialNumber, ActualStart, ActualEnd, AssociateFeedChannelID) {
        LeadIndexFactory.crm_insert_activity_schedule(ActionType, ActivityThreadID, scheduledStart, scheduledEnd, ReSchedule_ReasonID, Reason_Description,
        SerialNumber, ActualStart, ActualEnd, AssociateFeedChannelID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ActionType == "Get") {
                $scope.List_Activity_scheduled = obj;
            }
            else if (ActionType == "Insert") {
                $scope.crm_insert_activity_schedule("Get", ActivityThreadID, "", "", "", "");
            }

        });
    }
    $scope.Reschedule_Activity = false;
    $scope.Create_Activity_Report = function () {

        var ActionType = "Insert";
        var ActivityThreadID = $scope.Selected_Activity_Schedule.activitythreadid;
        var SerialNumber = $scope.Selected_Activity_Schedule.serialnumber;
        var AssociateFeedChannelID = $scope.Selected_Lead_Activity.associatefeedchannelid;
        var Confirmation_Report = $scope.main_model.Activity_Schedule_Report;
        var Confirmed = $(".Activity_Schedule_Status").val();
        if (Confirmation_Report == undefined || Confirmation_Report == "" || Confirmed == undefined) {
            $("#toast-container").show();
            M.toast({ html: "Please fill all fields" }, 1000);
            setTimeout(function () {
                $("#toast-container").hide();
            }, 1000);
            return false;
        }
        $scope.crm_insert_activity_thread_scheduling_confirmation(ActionType, ActivityThreadID, SerialNumber,
            AssociateFeedChannelID, Confirmation_Report, Confirmed);
    }
    $scope.GetActivityReports = function () {
        $scope.Selected_Activity_Schedule = this.x;
        var ActionType = "Get";
        var ActivityThreadID = this.x.activitythreadid;
        $scope.crm_insert_activity_thread_scheduling_confirmation(ActionType, ActivityThreadID, "",
            "", "", 0);
    }
    $scope.crm_insert_activity_thread_scheduling_confirmation = function (ActionType, ActivityThreadID, SerialNumber,
        AssociateFeedChannelID, Confirmation_Report, Confirmed) {
        LeadIndexFactory.crm_insert_activity_thread_scheduling_confirmation(ActionType, ActivityThreadID, SerialNumber,
            AssociateFeedChannelID, Confirmation_Report, Confirmed).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Get") {
                    $scope.List_Activity_Scheduled_Reports = obj;
                }
                else if (ActionType == "Insert") {
                    $scope.main_model.Activity_Schedule_Report = "";
                    $scope.main_model.Activity_Schedule_Status = "";
                    $scope.crm_insert_activity_thread_scheduling_confirmation("Get", ActivityThreadID, "",
                        "", "", 0);
                }
            });
    }

    $scope.Update_Activity_Purpose_Outcome = function () {
        var ActionType = "Insert";
        var ActivityThreadID = $scope.Selected_Lead_Activity.activitythreadid;
        var LeadThreadID = $scope.Selected_Lead_Activity.leadthreadid;
        var Purpose = $scope.main_model.Update_Activity_Purpose;
        var Outcome = $scope.main_model.Update_Activity_OutCome;
        $scope.crm_update_activity(ActionType, ActivityThreadID, Purpose, Outcome, LeadThreadID);
    }
    $scope.crm_update_activity = function (ActionType, ActivityThreadID, Purpose, Outcome, LeadThreadID) {
        LeadIndexFactory.crm_update_activity(ActionType, ActivityThreadID, Purpose, Outcome).then(function mySuccess(response) {
            if (ActionType == "Insert") {
                $scope.main_model.ActivityThreadID = ActivityThreadID;
                $scope.main_model.LeadTagValue = "";
                var Viewtype = $scope.LeadActivityViewType;
                if (!Viewtype) {
                    Viewtype = "";
                }
                $scope.crm_get_lead_activity("1", "20","1","",Viewtype);
                $("#activity_purposeoutcomes").modal("close");
                $scope.main_model.Update_Activity_Purpose = "";
                $scope.main_model.Update_Activity_OutCome = "";
            }

        });
    }

    $scope.Create_Activity_Review = function () {

        var ActivityThreadID = $scope.Selected_Lead_Activity.activitythreadid;
        var ActivityReviewedByFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var ReviewRecommendations = $scope.main_model.Activity_Thread_Review;
        if (ReviewRecommendations == undefined || ReviewRecommendations == "") {
            $("#toast-container").show();
            M.toast({ html: "Please add review." }, 1000);
            setTimeout(function () {
                $("#toast-container").hide();
            }, 1000);
            return false;
        }
        $scope.crm_insert_activity_thread_reviews("Insert", ActivityThreadID, ActivityReviewedByFeedChannelID, ReviewRecommendations);
    }
    $scope.Delete_activity_Review = function () {
        var ActivityThreadID = $scope.Selected_Lead_Activity.activitythreadid;
        var ActivityReviewedByFeedChannelID = this.x.activityreviewedbyfeedchannelid;
        $scope.crm_insert_activity_thread_reviews("Delete", ActivityThreadID, ActivityReviewedByFeedChannelID, "");
    }

    $scope.crm_insert_activity_thread_reviews = function (ActionType, ActivityThreadID, ActivityReviewedByFeedChannelID, ReviewRecommendations) {
        LeadIndexFactory.crm_insert_activity_thread_reviews(ActionType, ActivityThreadID, ActivityReviewedByFeedChannelID, ReviewRecommendations).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ActionType == "Get" || ActionType == "Delete") {
                $scope.List_Activity_Thread_Reviews = obj;
            }
            else if (ActionType == "Insert") {
                $scope.crm_insert_activity_thread_reviews("Get", ActivityThreadID, "0", "");
            }
        });
    }

    $("#page2").scroll(function (e) {
        var windowheight = $(this).height();

        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $(this).scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {

            var PageNo = $scope.List_Activities_Customers_PageNo;
            if (!$scope.main_model.lead_activity_view) {
                PageNo = $scope.crm_Activity_PageNo;
            }
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                $("#toast-container").show();
                M.toast({ html: "loading" }, 1000);
                setTimeout(function () {
                    $("#toast-container").hide();
                }, 1000);
                if (!$scope.main_model.lead_activity_view) {
                    $scope.crm_get_lead_activity(PageNo, "20","1");
                }
                else {
                    $scope.crm_get_lead_activity_project(PageNo);
                }



            }

        } else {

        }
    });
    $scope.Activities_Filter = "";
    $scope.Activities_Level = "";

    $scope.ClearActivitiesFilter = function () {
        $scope.main_model.ActivityThreadID = "";
        $scope.main_model.CRMActivityTypeID = "";
        $scope.main_model.CRMActivitySubTypeID = "";
        $scope.main_model.CRMActivitystatusID = "";

        $scope.main_model.Activityleadthreadid = "";
        $scope.main_model.Lead_Lists_Project_Name = "";
        $scope.main_model.Activities_Fromdate = "";
        $scope.main_model.Activities_Todate = "";
        $scope.main_model.Lead_Associate_feedchannelid = "";
        $scope.main_model.Activities_LeadFeedChannelID = "";
        $scope.main_model.Lead_Lists_Project_ID = "";
        $scope.main_model.Activities_ActivityTypeID = "";
        $scope.main_model.Activities_ActivitySubTypeID = "";
        $scope.main_model.Activities_ActivityStatusID = "";
        $scope.main_model.Activities_ActivityThreadSchedulingStatusID = "";
        $scope.main_model.Activities_Leadstage = "";
        $scope.main_model.Activities_LeadStatus = "";
        $scope.main_model.Activities_CityID = "";
        $scope.main_model.Activities_LocalityID = "";
        var Activities_Filter = $scope.Activities_Filter;
        if (Activities_Filter == "Lead Activities") {
            $scope.main_model.LeadTagValue = "";
            
            $scope.crm_get_lead_activity("1", "20","1");
        }
        else {
            $scope.GetAllActivitiesProject($scope.Activities_Level, "");
        }
    }

    $scope.ApplyActivitiesFilter = function () {
        var Activities_Filter = $scope.Activities_Filter;
        if (Activities_Filter == "Lead Activities") {
            $scope.main_model.ActivityThreadID = "";
            $scope.main_model.CRMActivityTypeID = $scope.main_model.Activities_ActivityTypeID;
            if ($scope.main_model.CRMActivityTypeID != undefined && $scope.main_model.CRMActivityTypeID != "") {
                $scope.main_model.CRMActivityTypeID = $scope.main_model.CRMActivityTypeID.join(",");
            }
            $scope.main_model.CRMActivitySubTypeID = $scope.main_model.Activities_ActivitySubTypeID;
            if ($scope.main_model.CRMActivitySubTypeID != undefined && $scope.main_model.CRMActivitySubTypeID != "") {
                $scope.main_model.CRMActivitySubTypeID = $scope.main_model.CRMActivitySubTypeID.join(",");
            }

            $scope.main_model.CRMActivitystatusID = $scope.main_model.Activities_ActivityStatusID;
            if ($scope.main_model.CRMActivitystatusID != undefined && $scope.main_model.CRMActivitystatusID != "") {
                $scope.main_model.CRMActivitystatusID = $scope.main_model.CRMActivitystatusID.join(",");
            }
            $scope.main_model.LeadTagValue = "";
            $scope.crm_get_lead_activity("1", "20","1");
        }
        else {
            $scope.GetAllActivitiesProject($scope.Activities_Level, "");
        }
    }


    $scope.GetAllActivitiesProject = function (Level, Filter) {
        $scope.main_model.Activities_Level = Level;
        $scope.Activities_Filter = Filter;
        $scope.Activities_Level = Level;
        if (Level == "1" && (Filter == "" || Filter == "Notification" || Filter == "Site Visits")) {
            $scope.RE_getMediaType();
            $scope.crm_get_lead_thread_status(0, "");
            $scope.crm_get_activity_type(0);
            $scope.crm_get_activity_Sub_Type(0);
            $scope.crm_get_activity_status(0);
            $scope.crm_get_ActivityThreadSchedulingStatus(0);

            $scope.bind_workflowTypeID();
            $scope.main_model.TagSubtypeID = "";
            $scope.crm_get_ActivityThreadTagType();
            $scope.crm_Get_FilterValuesOxyzen("");

            $scope.main_model.Lead_Lists_Project_Name = "";
            $scope.main_model.Activities_Fromdate = "";
            $scope.main_model.Activities_Todate = "";
            $scope.main_model.Lead_Associate_feedchannelid = "";
            $scope.main_model.Activities_LeadFeedChannelID = "";
            var ProjectID=$scope.main_model.Lead_Lists_Project_ID;
            if (Filter == "" || ProjectID==undefined) {
                
                ProjectID="";
            }
            $scope.main_model.Lead_Lists_Project_ID = "";
            $scope.main_model.Activities_ActivityTypeID = "";
            $scope.main_model.Activities_ActivitySubTypeID = "";
            if (Filter == "Site Visits") {
                $scope.main_model.Activities_ActivitySubTypeID = ["AST-8","AST-9"];
            }
            $scope.main_model.Activities_ActivityStatusID = "";
            $scope.main_model.Activities_ActivityThreadSchedulingStatusID = "";
            $scope.main_model.Activities_Leadstage = "";
            $scope.main_model.Activities_LeadStatus = "";
            $scope.main_model.Activities_CityID = "";
            $scope.main_model.Activities_LocalityID = "";

            $scope.crm_get_lead_activity_project("1", ProjectID);

        }
        else if (Level == "2") {
            

            OpenActivityView(this.x);

            //$scope.crm_get_lead_activity_project("1");
        }
        if ($scope.EntryMode == "Channel Partner Mode") {
            $(".DisableForPartner").addClass("disabled-content");
        }
        else {
            $(".DisableForPartner").removeClass("disabled-content");
        }

    }

    function OpenActivityView(obj) {
        $scope.main_model.CRMActivity_FromDate = "";
            $scope.main_model.CRMActivity_Todate = "";
            $scope.main_model.CRMActivity_AssociateFeedChannelID = "";
            $scope.main_model.Lead_Activity_View_chk = false;

            $scope.Selected_Activity_Project = obj;
            $scope.main_model.Activity_Project_ID = obj.projectid;
            $(".Lead_Activity_View_chk").prop("checked", false);
            $scope.Lead_Activity_View(false);
    }

    $scope.SetValuesInActivityFilter = function () {
        if (urlParam("From") == "WorkTeam") {
            var ProjectID = urlParam("ProjectID");
            $scope.main_model.Lead_Lists_Project_ID = urlParam("ProjectID");
            setTimeout(function run() {
                if ($scope.Leads_Projects != undefined && $scope.Leads_Projects.length > 0) {
                    var index = $scope.Leads_Projects.findIndex(x => x.project_id == ProjectID);
                    $scope.Leads_Projects[index].status = true;
                    $scope.Set_Lead_List_Values();
                }
                else {
                    setTimeout(run, 100);
                }
            }, 100);
            $(".ActivityProjectDiv").addClass("disabled-content");
        }
        else {
            $(".ActivityProjectDiv").removeClass("disabled-content");
        }
    }

    $scope.crm_get_activity_status = function (AutoID) {
        LeadIndexFactory.crm_get_activity_status(AutoID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.List_Activity_Status = obj;
            setTimeout(function () {
                $(".updateleads_select").formSelect();
            }, 1000);
        });
    }
    $scope.crm_get_ActivityThreadSchedulingStatus = function (AutoID) {
        LeadIndexFactory.crm_get_ActivityThreadSchedulingStatus(AutoID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.List_Activity_SchedulingStatus = obj;
            setTimeout(function () {
                $(".updateleads_select").formSelect();
            }, 1000);
        });
    }
    $scope.crm_get_activity_type = function (AutoID) {
        LeadIndexFactory.crm_get_activity_type(AutoID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.List_Activity_Type = obj;
            setTimeout(function () {
                $(".updateleads_select").formSelect();
            }, 1000);
        });
    }
    $scope.crm_get_activity_Sub_Type = function (AutoID) {
        LeadIndexFactory.crm_get_activity_Sub_Type(AutoID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.List_Activity_SubType = obj;
            setTimeout(function () {
                $(".updateleads_select").formSelect();
            }, 1000);
        });
    }

    $scope.bind_workflowTypeID = function () {
        LeadIndexFactory.bind_workflowTypeID().then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.List_Activity_WorkflowType = obj;
            setTimeout(function () {
                $(".updateleads_select").formSelect();
            }, 1000);
        });
    }

    $scope.crm_get_lead_activity_project = function (PageNo, ProjectID) {
        var Level = $scope.main_model.Activities_Level;
        var Fromdate = $scope.main_model.Activities_Fromdate;
        var Todate = $scope.main_model.Activities_Todate;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var loginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var AssociateFeedChannelID = $scope.main_model.Lead_Associate_feedchannelid;
        if (AssociateFeedChannelID != "" && AssociateFeedChannelID != undefined) {
            AssociateFeedChannelID = AssociateFeedChannelID.join(",");
        }
        else {
            AssociateFeedChannelID = "";
        }
        var LeadFeedChannelID = $scope.main_model.Activities_LeadFeedChannelID;
        var LeadTagValue = $scope.main_model.Lead_Lists_Project_ID;
        if ($scope.main_model.Activities_Level == "2") {
            LeadTagValue = $scope.main_model.Activity_Project_ID;
        }
        var ActivityTypeID = $scope.main_model.Activities_ActivityTypeID;
        if (ActivityTypeID != "" && ActivityTypeID != undefined) {
            ActivityTypeID = ActivityTypeID.join(",");
        }
        else {
            ActivityTypeID = "";
        }

        var ActivitySubTypeID = $scope.main_model.Activities_ActivitySubTypeID;
        if (ActivitySubTypeID != "" && ActivitySubTypeID != undefined) {
            ActivitySubTypeID = ActivitySubTypeID.join(",");
        } else {
            ActivitySubTypeID = "";
        }

        var ActivityStatusID = $scope.main_model.Activities_ActivityStatusID;
        if (ActivityStatusID != "" && ActivityStatusID != undefined) {
            ActivityStatusID = ActivityStatusID.join(",");
        }else {
            ActivityStatusID = "";
        }


        var ActivityThreadSchedulingStatusID = $scope.main_model.Activities_ActivityThreadSchedulingStatusID;
        if (ActivityThreadSchedulingStatusID != "" && ActivityThreadSchedulingStatusID != undefined) {
            ActivityThreadSchedulingStatusID = ActivityThreadSchedulingStatusID.join(",");
        } else {
            ActivityThreadSchedulingStatusID = "";
        }

        var Leadstage = $scope.main_model.Activities_Leadstage;
        if (Leadstage != "" && Leadstage != undefined) {
            Leadstage = Leadstage.join(",");
        } else {
            Leadstage = "";
        }

        var LeadStatus = $scope.main_model.Activities_LeadStatus;
        if (LeadStatus != "" && LeadStatus != undefined) {
            LeadStatus = LeadStatus.join(",");
        }
        else {
            LeadStatus = "";
        }
        var CityID = $scope.main_model.Activities_CityID;
        var LocalityID = $scope.main_model.Activities_LocalityID;
        var PageSize = "20";
        if (ProjectID != "0" && ProjectID != "" && ProjectID != null && ProjectID != undefined) {
            LeadTagValue = ProjectID;
        }
        var AgencyFeedChannelID = $scope.AgencyFeedChannelID;
        var AgencyContactFeedChannelID = "0";
        if ($scope.EntryMode == "Channel Partner Mode") {
            //AgencyFeedChannelID = $scope.AgencyFeedChannelID;
            AgencyContactFeedChannelID = $scope.AgencyContactFeedChannelID;
            loginFeedChannelID = "0";
            //EntityFeedChannelID = "0";
            //AssociateFeedChannelID = "0";
        }
        LeadIndexFactory.crm_get_lead_activity_project(Level, Fromdate, Todate, EntityFeedChannelID, loginFeedChannelID, AssociateFeedChannelID,
            LeadFeedChannelID, LeadTagValue, ActivityTypeID, ActivitySubTypeID, ActivityStatusID, ActivityThreadSchedulingStatusID,
            Leadstage, LeadStatus, CityID, LocalityID, PageNo, "20", AgencyFeedChannelID, AgencyContactFeedChannelID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                refreshsuggested = 0;
                if (Level == "1") {

                    if (ProjectID != "0" && ProjectID != "" && ProjectID != null && ProjectID != undefined) {
                        if (ActivitySubTypeID != "AST-8,AST-9") {
                            $scope.Selected_Activity_Project = obj[0];
                            if (openPop == "Activity") {
                                OpenActivityView(obj[0]);
                            }
                        }
                        else {
                            $scope.Selected_SiteVisit_Project = obj[0];
                        }
                        
                    }
                    else {
                        
                        if (ActivitySubTypeID == "AST-8,AST-9") {
                            $scope.List_SiteVisit_Project = obj;
                        }
                        else {
                            $scope.List_Activities_Project = obj;
                        }
                        
                    }

                }
                else if (Level == "2") {
                    $scope.List_Activities_Customers_Level = Level;
                    if (PageNo == "1") {
                        $scope.List_Activities_Customers = obj;
                        $scope.List_Activities_Customers_PageNo = PageNo;

                    }
                    else if (obj.length > 0) {

                        $scope.List_Activities_Customers = $scope.List_Activities_Customers.concat(obj);
                        $scope.List_Activities_Customers_PageNo = PageNo;
                    }
                }
            });
    }

    $scope.OH_get_project_config_applicable_areas = function (ProjectConfigID, InventoryID) {
        LeadIndexFactory.OH_get_project_config_applicable_areas(ProjectConfigID, InventoryID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Crm_ApplicableArea = obj;
            $scope.main_model.ApplicableArea_Rate = obj[0].area;
            $scope.main_model.ApplicableArea_Rate_area_unit = obj[0].area_unit;
            $scope.main_model.ApplicableArea_LandArea = obj[0].landarea;
            $scope.CalCulateArea();
            setTimeout(function () {
                $(".updateleads_select").formSelect();
            }, 1000);
        })
    }
    $scope.Clear_BookingFields = function () {
        $scope.main_model.Booking_Source_Type = "";
        $scope.main_model.Booking_Source_Text = "";
        $scope.main_model.Booking_Project_Name = "";
        $scope.main_model.Booking_Project_ID = "";
        $scope.main_model.Booking_Buyers_Name = "";
        $scope.main_model.Booking_Buyers_ID = "";
        $scope.main_model.Booking_Buyers_FeedChannel_ID = "";
        $scope.main_model.Booking_Building_ID = 0;
        $scope.main_model.Booking_Building_Name = "";
        $scope.main_model.Booking_Unit_ID = 0;
        $scope.main_model.Booking_Unit_Name = "";
        $scope.main_model.Booking_Config_ID = 0;
        $scope.main_model.Booking_Config_Name = "";
        $scope.main_model.Booking_Wing = "";
        $scope.main_model.Booking_WingID = 0;
        $scope.main_model.Booking_Floor = "";
        $scope.main_model.Booking_Entry_Direction = "";
        $scope.main_model.Booking_Unit_ID = "";
        $scope.main_model.Booking_Unit_Name = "";
        $scope.main_model.Booking_View_Text = "";
        $scope.main_model.Booking_Config_ID = "";
        $scope.main_model.Booking_Generated_Unit_No = "";
        $scope.main_model.Booking_Building_ID = "";
        $scope.main_model.Booking_Building_Name = "";
        $scope.Selected_Quote = {};
    }

    $scope.Open_Create_Booking_Form = function (Type,From) {
        //$scope.crm_Get_FilterValuesOxyzen('');
        
        $scope.OH_get_projects("", "1","Booking");
        $scope.RE_getMediaType();
        $scope.Clear_BookingFields();

        if (Type == "Edit") {
            var booking_obj = {};
            var obj = this.x;
            $scope.main_model.Booking_BookingID = obj.bookingid;
            //$scope.main_model.Get_Booking_LeadThreadID = obj.leadthreadid;
            //$scope.re_get_Sales_bookings("1", "20", obj.project_id);
            refreshsuggested = 1;
            $scope.Set_Booking_Project_Values(obj.project, obj.project_id);
            setTimeout(function run() {
                if (refreshsuggested == 0 && $scope.SingleLeadChildProjects) {
                    var ind = $scope.SingleLeadChildProjects.findIndex(x=>x.leadtagvalue == obj.project_id && x.feedchannelid == obj.leadfeedchannelid);
                    booking_obj = $scope.SingleLeadChildProjects[ind];
                    if (ind > -1) {
                        booking_obj.status = true;
                        $scope.SingleLeadChildProjects[ind] = booking_obj;
                       
                    }
                    else {
                        booking_obj = {};
                        booking_obj.name = obj.leadname;
                        booking_obj.contactid = obj.contactid;
                        booking_obj.feedchannelid = obj.leadfeedchannelid;
                        booking_obj.leadtagvalue = obj.project_id;
                        booking_obj.leadthreadid = obj.leadthreadid;
                        
                    }
                    $scope.Set_Booking_Buyers_Values(booking_obj);

                    setTimeout(function building() {
                        if ($scope.Crm_Building_Name.length > 0) {
                            var Building_bj = {};
                            Building_bj.building_id = obj.building_id;
                            Building_bj.building_name = obj.building;
                            $scope.Set_Booking_Building_Values(Building_bj);

                            $("#bookingbuilding").find("input[type='radio'][building_id='" + obj.building_id + "']").prop("checked", true);

                            setTimeout(function inv() {
                                if ($scope.Crm_Units && $scope.Crm_Units.length > 0) {
                                    var inv_obj = {};
                                    inv_obj.inventory_id = obj.inventoryid;
                                    //inv_obj.generate_unit_name = obj.generatedunitno;
                                    inv_obj.generate_unit_name = obj.generate_unit_name;
                                    inv_obj.unit_code = obj.unit_code;
                                    $scope.Set_Booking_Unit_Values(inv_obj);
                                    $("#bookingUnits").find("input[type='radio'][inventory_id='" + obj.inventoryid + "']").prop("checked", true);
                                }
                                else {
                                    setTimeout(inv, 100)
                                }
                            }, 100);

                            
                            setTimeout(function proj_fn() {

                                if ($scope.crm_Configurations && $scope.crm_Configurations.length>0) {

                                    var proj_obj = {};
                                    var ind=$scope.crm_Configurations.findIndex(x=>x.project_config_id==obj.projectconfigid);
                                    //var salable_area=$scope.crm_Configurations[ind].salable_area;
                                    var salable_area = $scope.crm_Configurations[ind].projectconfig;
                                    proj_obj.project_config_id = obj.projectconfigid;
                                    proj_obj.salable_area = salable_area;
                                    $scope.Set_Booking_Configuration_Values(proj_obj);

                                    $("#bookoingconfiguration").find("input[type='radio'][project_config_id='" + obj.project_config_id + "']").prop("checked", true);
                                }
                                else{
                                    setTimeout(proj_fn, 100)
                                }
                            },100)
                                
                        }
                        else {
                            setTimeout(building, 100);
                        }
                    }, 100)
                  
                  
                
               
                        
                  

                }
                else {
                    setTimeout(run,100)
                }
            },100)
         
           
            $scope.main_model.Booking_Wing = obj.wing;
            $scope.main_model.Booking_WingID = obj.wingid;
            $scope.main_model.Booking_Floor = obj.floorno;
            $scope.main_model.Booking_Flat_Number = obj.unitcode;
            $scope.main_model.Booking_Lead_MediaID = obj.mediaid;
            $scope.main_model.Booking_Direction_Text = obj.directiontext;
            $scope.main_model.Booking_Source_Type = obj.sourcetype;
            $scope.main_model.Booking_Entry_Direction = obj.entrydirection;
            $scope.main_model.Booking_Source_Text = obj.sourcetext;
            
        }
        else {
            $scope.main_model.Booking_BookingID = "";
        }
        if (From == "Lead") {
            $scope.Set_Booking_Project_Values($scope.SingleLeadProjects.project, $scope.SingleLeadProjects.leadtagvalue);
            $scope.Set_Booking_Buyers_Values($scope.SingleChildLeadProjects);
            $scope.main_model.Booking_LeadthreadID = $scope.SingleChildLeadProjects.leadthreadid;
        }
        

    }
    $scope.Set_Booking_Project_Values = function (ProjectName, ProjectID) {
        var obj = {};
        if (ProjectName && ProjectID) {
            obj.projectid = ProjectID;
            obj.projectname = ProjectName;
        }
        else {
            obj = this.x;
        }
        $scope.SingleLeadProjects = {};

        $scope.SingleLeadProjects.leadtagvalue = obj.projectid;
        $scope.main_model.Booking_Project_Name = obj.projectname;
        //$(".Lead_Campaign_Project_Name").val($scope.main_model.Lead_Campaign_Project_Name);
        $scope.main_model.Booking_Project_ID = obj.projectid;
        $scope.main_model.Booking_Buyers_Name = "";
        $scope.main_model.Booking_Buyers_ID = "";
        $scope.main_model.Booking_Buyers_FeedChannel_ID = "";
        $scope.main_model.Booking_Building_ID = 0;
        $scope.main_model.Booking_Building_Name = "";
        $scope.main_model.Booking_Unit_ID = 0;
        $scope.main_model.Booking_Unit_Name = "";
        $scope.main_model.Booking_Config_ID = 0;
        $scope.main_model.Booking_Config_Name = "";

        $scope.Selected_Quote = {};
        $scope.Refresh_Child_Leads("1", "");
    }



    $scope.Set_Booking_Buyers_Values = function (booking_obj) {
        if (!booking_obj) {
            booking_obj = this.x;
        }
        $scope.SingleChildLeadProjects = booking_obj;
        $scope.main_model.Booking_Buyers_Name = booking_obj.name;
        $scope.main_model.Booking_Buyers_ID = booking_obj.contactid;
        $scope.main_model.Booking_Buyers_FeedChannel_ID = booking_obj.feedchannelid;
        var ProjectID = booking_obj.leadtagvalue;

        $scope.main_model.Booking_Building_ID = 0;
        $scope.main_model.Booking_Building_Name = "";
        $scope.main_model.Booking_Unit_ID = 0;
        $scope.main_model.Booking_Unit_Name = "";
        $scope.main_model.Booking_Config_ID = 0;
        $scope.main_model.Booking_Config_Name = "";

        $scope.Selected_Quote = {};
        $scope.Crm_Building_Name = [];
        $scope.buildingname(ProjectID);
        $scope.Projectconfiguration(ProjectID);
        var LeadThreadID = booking_obj.leadthreadid;
        //$scope.SingleChildLeadProjects = {};
        //$scope.SingleChildLeadProjects.leadthreadid = LeadThreadID;
        $scope.main_model.Booking_LeadthreadID = LeadThreadID;
        $scope.ShowQuotes('0');
    }
    $scope.Set_Booking_Configuration_Values = function (obj) {
        if (!obj) {
            obj=this.x;
        }
        $scope.main_model.Booking_Config_ID = obj.project_config_id;
        $scope.main_model.Booking_Config_Name = obj.salable_area;
    }

    $scope.Set_Booking_Building_Values = function (obj) {
        if (!obj) {
            obj = this.x;
        }
        var Building_Id = obj.building_id;
        $scope.main_model.Booking_Building_ID = Building_Id;
        $scope.main_model.Booking_Building_Name = obj.building_name;
        $scope.Crm_Units=[];
        $scope.inventorywithgenerate_bind(Building_Id);

        $scope.OH_Get_wingdetail(Building_Id,$scope.SingleLeadProjects.leadtagvalue)
    }
    $scope.Set_Booking_Unit_Values = function (obj) {
        if (!obj) {
            obj = this.x;
        }
        $scope.main_model.Booking_Unit_ID = obj.inventory_id;
        //$scope.$apply(function () {
            $scope.main_model.Booking_Unit_Name = obj.unit_code;
            $scope.main_model.Booking_Generated_Unit_No = obj.generate_unit_name;
            $scope.main_model.Booking_Flat_Number = obj.generate_unit_name;
            $scope.main_model.Booking_Entry_Direction = obj.entry_direction;
            $scope.main_model.Booking_Direction_Text = obj.entrydirectiontext;
        //});
    }

    $scope.Select_Booking_Quotes = function () {
        $scope.Selected_Quote = this.x;
        $scope.main_model.Booking_Building_ID = this.x.buildingid;
        $scope.main_model.Booking_Building_Name = this.x.buildingname;
        $scope.inventorywithgenerate_bind(this.x.buildingid);
        $scope.main_model.Booking_Wing = this.x.wingname;
        $scope.main_model.Booking_WingID = this.x.wingid;
        $scope.main_model.Booking_Floor = this.x.floornumber;
        $scope.main_model.Booking_Entry_Direction = this.x.entrydirectiontext;
        $scope.main_model.Booking_Unit_ID = this.x.inventory_id;
        $scope.main_model.Booking_Unit_Name = this.x.generate_unit_name;
        $scope.main_model.Booking_View_Text = this.x.viewtext;
        $scope.main_model.Booking_Config_ID = this.x.project_config_id;
        $scope.main_model.Booking_Generated_Unit_No = this.x.generatedflatno;

        var obj = $filter('filter')($scope.crm_Configurations, { project_config_id: $scope.main_model.Booking_Config_ID });
        if (obj != undefined && obj.length > 0) {
            //$scope.main_model.Booking_Config_Name = obj[0].salable_area;
            $scope.main_model.Booking_Config_Name = obj[0].projectconfig;
        }

    }

    $scope.re_Delete_SalesBooking = function () {
        var BookingID = this.x.bookingid;
        $scope.ConfirmText = "Do you want to delete this booking.?";
        fnConfirmBoxPopup().then((response) => {
            if (response) {
                LeadIndexFactory.re_Delete_SalesBooking(BookingID).then(function mySuccess(response) {
                    $scope.re_get_Sales_bookings("1", "20");
                });
            }
           
        });

    }

    $scope.Re_insert_salesbooking = function () {

        var ProjectID = $scope.main_model.Booking_Project_ID;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var BuyerFeedChannelID = $scope.main_model.Booking_Buyers_FeedChannel_ID;
        var LeadThreadID = $scope.main_model.Booking_LeadthreadID;
        var BookingDateTime = "";
        var Pre_sales_associate_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var Sales_associate_FeedChannelID = $scope.Selected_Quote.associatefeedchannelid;
        var Post_Sales_Associate_FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var AgencyFeedChannelID = $scope.AgencyFeedChannelID;
        var SalesChannelID = $scope.Selected_Quote.saleschannelid;
        var QuoteID = $scope.Selected_Quote.quoteid;
        var InventoryID = $scope.main_model.Booking_Unit_ID;
        var ProjectConfigID = $scope.main_model.Booking_Config_ID;
        var HousingUnitConfigID = "";
        var Building = $scope.main_model.Booking_Building_Name;
        var BuildingID = $scope.main_model.Booking_Building_ID;
        var Wing = $scope.main_model.Booking_Wing;
        var WingID = $scope.main_model.Booking_WingID;
        var Floorno = $scope.main_model.Booking_Floor;
        var UnitCode = $scope.Selected_Quote.unit_code;
        if (!UnitCode) {
            UnitCode = $scope.main_model.Booking_Unit_Name;
        }
        var GeneratedUnitNO = $scope.main_model.Booking_Generated_Unit_No;
        var Entrydirection = $scope.main_model.Booking_Entry_Direction;
        var Directiontext = $scope.main_model.Booking_Direction_Text;
        var Viewtext = $scope.main_model.Booking_View_Text;
        var ShiftedBookedID = "0";
        var CommissiontypeID = "0";
        var Sourcetype = $scope.main_model.Booking_Source_Type;
        var SourceText = $scope.main_model.Booking_Source_Text;
        var Mediaid = $scope.main_model.Booking_Lead_MediaID;
        var Status = 0;
        var BookingID = $scope.main_model.Booking_BookingID;
        if (!QuoteID) {
            M.toast({ html: "Please select Quotation first." }, 1000);
            return false;
        }
        LeadIndexFactory.Re_insert_salesbooking(BookingID, QuoteID, Building, Wing, WingID, Floorno,
             UnitCode, GeneratedUnitNO, Entrydirection, Directiontext, Viewtext, ShiftedBookedID, Status,
             BuildingID, BookingDateTime, "0", "0").then(function mySuccess(response){
                 var obj = $.parseJSON(response.ActionResult.result[0]);
                 $("#activitiesBookings").modal("close");
                 $scope.re_get_Sales_bookings("1", "20");
                 $scope.CloseQuoteForm();
             })
        //LeadIndexFactory.Re_insert_salesbooking(ProjectID, EntityFeedChannelID, BuyerFeedChannelID, LeadThreadID, BookingDateTime,
        //    Pre_sales_associate_FeedChannelID, Sales_associate_FeedChannelID, Post_Sales_Associate_FeedChannelID, AgencyFeedChannelID,
        //    SalesChannelID, QuoteID, InventoryID, ProjectConfigID, HousingUnitConfigID, Building, Wing, Floorno,
        //    UnitCode, GeneratedUnitNO, Entrydirection, Directiontext, Viewtext, ShiftedBookedID, CommissiontypeID,
        //    Sourcetype, SourceText, Mediaid, Status,BuildingID,WingID,BookingID).then(function mySuccess(response) {
        //        var obj = $.parseJSON(response.ActionResult.result[0]);
        //        $("#activitiesBookings").modal("close");
        //        $scope.re_get_Sales_bookings("1", "20");
        //        $scope.CloseQuoteForm();
        //    });

    }
    $scope.TagMode = 0;

    $scope.Get_All_Bookings = function (ProjectID, LeadThreadID) {
        if (ProjectID != "" && LeadThreadID == '') {
            $scope.main_model.Get_Booking_ProjectID = ProjectID;
            $scope.Selected_Booking_Project = this.x;
            $scope.main_model.Get_Booking_LeadThreadID = "";
        }
        else if (LeadThreadID != "") {
            $scope.main_model.Get_Booking_LeadThreadID = LeadThreadID;
            $scope.Selected_Booking_Project_Bookings = this.x;
        }
        else if (ProjectID == "" && LeadThreadID == '') {
            $scope.main_model.Get_Booking_ProjectID = "";
            $scope.main_model.Get_Booking_LeadThreadID = "";
        }
        GetSalesBookings("0")
        if ($scope.EntryMode == "Channel Partner Mode") {
            $(".DisableForPartner").addClass("disabled-content");
        }
        else {
            $(".DisableForPartner").removeClass("disabled-content");
        }
        $("#postsale_booking").show();
        if ($("#Lead_Tag_customers").hasClass("open")) {
            $scope.TagMode = 1;
        }
        //DeletePaymentReceipt("receipt_PMT-94096-0000000001.pdf");
    }

    function GetSalesBookings(ProjectID) {
        $scope.re_get_Sales_bookings("1", "20",ProjectID);
        $scope.re_get_BookingStatus('0');
        $scope.re_get_LoanStatus('0');
        $scope.show_Relationships();
    }
    $scope.Get_Commission_ledger = function (ActionType, commissionTypeID, Due, ProjectID, SalesBillID) {
        var CommissionFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        /*var SalesBillID = 'BKG-94096-0000000001';*/
        if ($("#Lead_Tag_customers").hasClass("open")) {
            CommissionFeedChannelID = $scope.main_model.Lead_Project_Agency_FeedChannelID;
            SalesBillID = "";
           // ProjectID=
        }
        var EntityFeedChannelID = "0";
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        if (!ProjectID) {
            ProjectID = "";
        }
        if (!SalesBillID) {
            SalesBillID = "";
        }
        if (CommissionFeedChannelID) {
            $scope.crm_insert_Commission_ledger(ActionType, EntityFeedChannelID, SalesBillID, commissionTypeID, Due, CommissionFeedChannelID, LoginFeedChannelID, ProjectID);
        }
    }
    $scope.crm_insert_Commission_ledger = function (ActionType, EntityFeedChannelID, SalesBillID, commissionTypeID, Due, CommissionFeedChannelID, LoginFeedChannelID, ProjectID) {
        LeadIndexFactory.crm_insert_Commission_ledger(ActionType, EntityFeedChannelID, SalesBillID, commissionTypeID, Due, CommissionFeedChannelID, LoginFeedChannelID, ProjectID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ActionType == "Get" || ActionType=="get") {
                $scope.PostSales_Commission = obj;
                if ($("#Lead_Tag_customers").hasClass("open") && $scope.main_model.Lead_Project_ID && $scope.main_model.Lead_Project_ID!="0") {
                    $scope.Get_crm_insert_Feed_Workteam("Get", "0", $scope.main_model.Lead_Project_ID, $scope.main_model.Lead_Project_Agency_FeedChannelID);
                }
            }
            });
    }
    
    $scope.re_insert_salesbooking_commissions = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        LeadIndexFactory.re_insert_salesbooking_commissions(EntityFeedChannelID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            //$scope.PostSales_Commission = obj;
            });
    }

    $scope.BindMenmber = function () {
        $scope.crm_get_workteam_members(0, $scope.PostSale_WorkTeamID);
        var obj = this.x;
        $scope.PS_EntityFeedChannelID = obj.entityfeedchannelid;
        $scope.PS_ApplicationID = obj.applicationid;
        $scope.PS_CommissionRoleID = obj.commissionroleid;
        $scope.PS_PercentageShare = obj.percentageshare;
    }
    $scope.DeletePS_Member = function () {
        $scope.DataToDelete = {};
        var obj = this.x;
        $scope.DataToDelete.Mode = "PostSale_Comm_Member";
        $scope.DataToDelete.EntityFeedChannelID = obj.entityfeedchannelid;
        $scope.DataToDelete.ApplicationID = obj.applicationid;
        $scope.DataToDelete.CommissionRoleID = obj.commissionroleid;
    }
    $scope.SavePS_Comm_Member = function () {
        var FeedChannelID = $("#PS_Comm_Member").val();
        if (FeedChannelID && FeedChannelID!="0") {
            $scope.crm_insert_Sales_bill_commission_role_assignment("Insert", $scope.PS_EntityFeedChannelID, $scope.PS_ApplicationID, $scope.PS_CommissionRoleID, FeedChannelID, $scope.PS_PercentageShare);
        }
    }
    $scope.Post_SalesEditComm = function (WorkTeamID) {
        $scope.PostSale_WorkTeamID = WorkTeamID;
        $scope.crm_insert_Sales_bill_commission_role_assignment("Get", "", "", "", "", "");
    }
    
    $scope.crm_insert_Sales_bill_commission_role_assignment = function (ActionType, EntityFeedChannelID, ApplicationID, CommissionRoleID, FeedChannelID, PercentageShare) {
        LeadIndexFactory.crm_insert_Sales_bill_commission_role_assignment(ActionType, EntityFeedChannelID, ApplicationID, CommissionRoleID, FeedChannelID, PercentageShare).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ActionType == "Get") {
                $scope.PostSales_CommissionMember = obj;
            }
            else if (ActionType == "Insert" || ActionType=="Delete") {
                $scope.crm_insert_Sales_bill_commission_role_assignment("Get", "", "", "", "", "");
            }
        });
    }
    
    $scope.SetMarkDue = function (commissionTypeID) {
        var MarkDue = 0;
        if (commissionTypeID == "1") {
            if ($("#PostSalesInward_MarkDue").prop("checked")) {
                MarkDue = 1;
            }
        }
        else if (commissionTypeID == "-1") {
            if ($("#PostSales_MarkDue").prop("checked")) {
                MarkDue = 1;
            }
        }
        if (commissionTypeID) {
            $scope.Get_Commission_ledger("Mark Due", commissionTypeID, MarkDue);
        }
    }


    $scope.IfUser = false;
    $scope.Open_BuyerRegistrationForm = function () {
        var FeedChannelParticiapntTypeID = this.x.feedchannelparticiapnttypeid;
        //FeedChannelParticiapntTypeID = "15";
        if (FeedChannelParticiapntTypeID == "1") {
            $scope.IfUser = true;
        }
        else {
            $scope.IfUser = false;
        }
    }
    $scope.re_get_Sales_bookings = function (PageID, PageSize, ProjectID) {
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var AssociateFeedChannelID = $scope.main_model.BookingAssociateFeedChannelID;
        if (AssociateFeedChannelID == undefined || AssociateFeedChannelID == "" || AssociateFeedChannelID == null) {
            AssociateFeedChannelID = "";
        }
        var LeadTagValue = $scope.main_model.Get_Booking_ProjectID;
        if (LeadTagValue == undefined) {
            LeadTagValue = "";
        }
        var LeadFeedChannelID = "";
        var LeadThreadID = $scope.main_model.Get_Booking_LeadThreadID;
        if (LeadThreadID == undefined) {
            LeadThreadID = "";
        }
        var LeadStatusID = "";
        var date = "";
        var date1 = "";
        var BookingStatusID = "";
        var GeneratedUnitNumber = "";
        var BuildingID = "";
        var Wing = "";
        var Floor = "";
        var UnitCode = "";
        var ProjectConfigID = "";
        var HousingUnitConfigID = "";
        var City_ID = "";
        var LocalityID = "";

        if (ProjectID != "" && ProjectID != null && ProjectID != undefined && ProjectID != "0") {
            LeadTagValue = ProjectID;
        }
        var AgencyFeedChannelID = $scope.AgencyFeedChannelID;
        var AgencyContactFeedChannelID = "0";
        if ($scope.EntryMode == "Channel Partner Mode") {
            //AgencyFeedChannelID = $scope.AgencyFeedChannelID;
            AgencyContactFeedChannelID = $scope.AgencyContactFeedChannelID;
            LoginFeedChannelID = "0";
            //EntityFeedChannelID = "0";
            if (urlParam("Mode") == "Personal") {
                LeadFeedChannelID = $scope.LeadFeedChannelID;
                AgencyFeedChannelID = "0";
                AgencyContactFeedChannelID = "0";
            }
        }
        if ($("#Lead_Tag_customers").hasClass("open")) {
            EntityFeedChannelID = $scope.main_model.Lead_Project_Agency_FeedChannelID;
        }
        LeadIndexFactory.re_get_Sales_bookings(LoginFeedChannelID, EntityFeedChannelID, AssociateFeedChannelID, LeadTagValue,
            LeadFeedChannelID, LeadThreadID, LeadStatusID, date, date1, BookingStatusID, GeneratedUnitNumber,
            BuildingID, Wing, Floor, UnitCode, ProjectConfigID, HousingUnitConfigID, City_ID, LocalityID,
            PageID, PageSize, AgencyFeedChannelID, AgencyContactFeedChannelID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (LeadTagValue == "") {
                    $scope.Booking_Projects = obj.table;
                }
                else if (LeadTagValue != "" && LeadThreadID == "") {
                    $scope.Booking_Projects_Bookings = obj.table;
                }
                else if (LeadThreadID != "") {
                    $scope.Single_Booking_Projects_Bookings = obj;
                    if (obj.table1.length > 0) {
                        $rootScope.BuyerSetID = obj.table1[0].buyersetid;
                    }

                }
                if (LeadTagValue != "" && LeadTagValue != null && LeadTagValue != undefined && LeadTagValue != "0") {
                    $scope.Selected_Booking_Project = obj.table[0];
                }
                if (openPop == "Bookings" && LeadThreadID == "") {
                    $scope.main_model.Get_Booking_LeadThreadID = urlParam("ThreadID");
                    GetSalesBookings(ProjectID);
                }
                else if (openPop == "Bookings" && LeadThreadID != "") {
                    $scope.Selected_Booking_Project_Bookings = obj.table1[0];
                    $("#postbookingsingle").modal("open");
                }
            });
    }

    $scope.Delete_Demand = function () {
        var demandid = this.x.demandid;
        $scope.main_model.DemandID = demandid;
        $scope.main_model.PaymentStageID = "";
        $scope.main_model.ScheduleStageIDs = "";
        $scope.main_model.DemandIssuedate = "";

        $scope.main_model.PreviousBalance = "0.00";
        $scope.main_model.Interest = "0.00";
        var bookingid = $scope.Selected_Booking_Project_Bookings.bookingid;

        //$scope.$apply(function () {
            $scope.ConfirmText = "Delete Demand ?";
        //})
        fnConfirmBoxPopup().then((response) => {
            if (response) {
                 $scope.re_insert_demand_details("Delete", bookingid);
            }

        });
       
    }

    $scope.Select_Schedule_Detail = function (type) {
        var amount = 0;
        if (type == "Add") {
            $scope.Selected_Schedule_Detail = this.value;
            var obj = $filter('filter')($scope.Selected_Schedule_Detail, { chkstatus: true });
            $scope.Selected_Schedule_Detail = obj;

            for (var i = 0; i < obj.length; i++) {
                var stageamount = parseFloat(obj[i].stageamount);

                amount = amount + stageamount;
            }
            $scope.Selected_Schedule_Payment_Stage = this.key.split(',')[0];
            $scope.Selected_Schedule_Payment_StageID = this.key.split(',')[1];
            $scope.main_model.prev_balance = 0;
            $scope.main_model.txt_prev_balance = "";
            $scope.main_model.txt_prev_balance_interest = "";
            $scope.main_model.prev_balance_formatted = 0;
            $scope.main_model.prev_balance_interest = 0;
            $scope.main_model.prev_balance_interest_formatted = 0;
            var FinalTotal=amount
            FinalTotal = GetFormattedAmount(FinalTotal);
            $scope.main_model.prev_balance_Total_Formatted = FinalTotal;
            $scope.main_model.prev_balance_Total = 0;
            $scope.main_model.DemandID = "";
        }
        else {
            var demandid = this.x.demandid;
            $scope.Selected_Schedule_Payment_Stage = this.x.paymentstage;
            $scope.Selected_Schedule_Payment_StageID = this.x.paymentstageid;
            var obj = $filter('filter')($scope.Booking_Demands.table1, { demandid: demandid });
            $scope.main_model.DemandID = demandid;
            $scope.Selected_Schedule_Detail = obj;
            for (var i = 0; i < obj.length; i++) {
                var stageamount = parseFloat(obj[i].demandamount);
                amount = amount + stageamount;
            }
            $scope.main_model.prev_balance = this.x.previousbalance;
            $scope.main_model.prev_balance_formatted = GetFormattedAmount(this.x.previousbalance);

            $scope.main_model.prev_balance_interest = this.x.interest;
            $scope.main_model.prev_balance_interest_formatted = GetFormattedAmount(this.x.interest);

            $scope.main_model.txt_prev_balance = this.x.previousbalance;
            $scope.main_model.txt_prev_balance_interest = this.x.interest;
            var Date = this.x.fdemandissuedate;
            $scope.main_model.Booking_Demand_Date = Date.split('~')[0];
            $scope.main_model.Booking_Demand_Time = Date.split('~')[1];
            $scope.Sum_Schedule_Amount();

        }

        $scope.Selected_Schedule_Total_Amount = amount;
        amount = GetFormattedAmount(amount);
        $scope.Selected_Schedule_Total_Amount_Formatted = amount;
        //$scope.GetFormattedAmount(amount);


        today = new Date();
        var mon = month[today.getMonth()];
        var year = today.getFullYear();
        var date = String(today.getDate()).padStart(2, '0');
        var time = today.getTime();
        var StartDate = mon + " " + date + ", " + year;
        $scope.main_model.Booking_Demand_Date = StartDate;



        var hours = today.getHours();
        var minutes = today.getMinutes();
        var ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        var strTime = hours + ':' + minutes + " " + ampm;
        $scope.main_model.Booking_Demand_Time = strTime;
    }

    $scope.Sum_Schedule_Amount = function () {
        var txt_prev_balance = $scope.main_model.txt_prev_balance;
        var txt_prev_balance_interest = $scope.main_model.txt_prev_balance_interest;

        if (txt_prev_balance == "") {
            txt_prev_balance = 0;
        }
        else {
            txt_prev_balance = parseFloat(txt_prev_balance);
        }
        if (txt_prev_balance_interest == "") {
            txt_prev_balance_interest = 0;
        }
        else {
            txt_prev_balance_interest = parseFloat(txt_prev_balance_interest);
        }
        var interest_value = 0;
        var TotalAmount = parseFloat($scope.Selected_Schedule_Total_Amount);
        //if (txt_prev_balance_interest != 0) {
        //    interest_value = txt_prev_balance * txt_prev_balance_interest / 100;

        //}
        interest_value = txt_prev_balance + txt_prev_balance_interest + TotalAmount;
        $scope.main_model.prev_balance = txt_prev_balance;
        $scope.main_model.prev_balance_formatted = GetFormattedAmount(txt_prev_balance);
        $scope.main_model.prev_balance_interest = txt_prev_balance_interest;
        $scope.main_model.prev_balance_interest_formatted = GetFormattedAmount(txt_prev_balance_interest);;
        $scope.main_model.prev_balance_Total_Formatted = GetFormattedAmount(interest_value);
        $scope.main_model.prev_balance_Total = interest_value;
    }


    $scope.Create_Demand = function () {
        var PaymentStageID = $scope.Selected_Schedule_Payment_StageID;
        var ScheduleStageID = "";
        var obj = $scope.Selected_Schedule_Detail;
        for (var i = 0; i < obj.length; i++) {
            if (ScheduleStageID == "") {
                ScheduleStageID = obj[i].schdulestageid;
            }
            else {
                ScheduleStageID = ScheduleStageID + "," + obj[i].schdulestageid;
            }
        }
        var PrevBalance = $scope.main_model.prev_balance;
        var Interest = $scope.main_model.prev_balance_interest;
        var DemandIssueDate = new Date();
        $scope.main_model.PaymentStageID = PaymentStageID;
        $scope.main_model.ScheduleStageIDs = ScheduleStageID;
        //$scope.main_model.DemandIssuedate = DemandIssueDate.getDate();
        $scope.main_model.PreviousBalance = PrevBalance;
        $scope.main_model.Interest = Interest;
        var bookingid = $scope.Selected_Booking_Project_Bookings.bookingid;

        var demand_date = $scope.main_model.Booking_Demand_Date;
        demand_date = demand_date.replace(",", "").split(" ");
        var date = demand_date[1];
        var mon = demand_date[0];
        var year = demand_date[2];
        mon = month.findIndex(x => x == mon) + 1;

        if (mon < 10) {
            mon = "0" + mon;
        }
        demand_date = year + "-" + mon + "-" + date;
        //$scope.main_model.DemandIssuedate = demand_date + " " + $scope.main_model.Booking_Demand_Time;
        $scope.main_model.DemandIssuedate = demand_date;
        var type = "";
        var DemandID = $scope.main_model.DemandID;
        if (DemandID != "") {
            type = "Update";
        }
        else {
            type = "Insert";
        }
        $scope.re_insert_demand_details(type, bookingid);

    }

    function GetFormattedAmount(value) {
        var result = 0;
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetFormattedAmount",
            data: { Value: value },
            async: false,
            success: function (response) {
                response = $.parseJSON(response.ActionResult.result[0]);
                result = response[0].amount;
            }
        });
        return result;
    }

    $scope.GetAllBookingDemands = function () {
        $scope.main_model.PaymentStageID = "";
        $scope.main_model.ScheduleStageIDs = "";
        $scope.main_model.DemandIssuedate = "";

        $scope.main_model.PreviousBalance = "0.00";
        $scope.main_model.Interest = "0.00";
        var bookingid = $scope.Selected_Booking_Project_Bookings.bookingid;
        $scope.re_insert_demand_details("Get", bookingid);
    }

    $scope.re_insert_demand_details = function (ActionType, BookingID) {
        var PaymentStageID = $scope.main_model.PaymentStageID;
        var ScheduleStageIDs = $scope.main_model.ScheduleStageIDs;
        var DemandIssuedate = $scope.main_model.DemandIssuedate;
        var txtCurrency = "`";
        var PreviousBalacne = $scope.main_model.PreviousBalance;
        var Interest = $scope.main_model.Interest;
        var DemandID = $scope.main_model.DemandID;

        LeadIndexFactory.re_insert_demand_details(ActionType, BookingID, PaymentStageID, ScheduleStageIDs, DemandIssuedate,
            txtCurrency, PreviousBalacne, Interest, DemandID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Get") {
                    $scope.Booking_Demands = obj;
                    var table = obj.table1;
                    var amount = 0;
                    //for (var i = 0; i < table.length; i++) {
                    //    amount = amount + parseFloat(table[i].amount);
                    //}
                    amount = parseFloat(obj.table[0].previousbalance) + parseFloat(obj.table[0].interest);
                    $scope.Total_Amount = GetFormattedAmount(amount);

                }
                else if (ActionType == "Insert" || ActionType == "Update") {
                    $("#createDemandPaySchedule").modal("close");
                    if (ActionType == "Update") {
                        $scope.GetAllBookingDemands();
                    }
                }
                else if (ActionType == "Delete") {
                    $scope.GetAllBookingDemands();
                }
                GetSalesBookings("0");
            });
    }

    $scope.Open_Payment_Form = function (type) {
        $scope.bind_Payment_instrumentType();
        $scope.bind_Currency();
        $scope.Clear_BookingPayment_Fields();
        $("#PaymentAddpayment").modal("open");
        if (type == "Edit") {
            var obj = this.x;

            $scope.main_model.PaymentInstrument_Description = obj.paymentinstrument_description;
            $scope.main_model.Instrument_Bank_Type = obj.bankdetail;

            $scope.main_model.PaymentInstrument_TypeID = obj.instrumenttypeid;

            $scope.main_model.Instrument_Bank_Type_IFSC = obj.instrumentifsc;

            $scope.main_model.Instrument_No = obj.instrumentnumber;

            $scope.main_model.Instrument_Date = obj.instrumentdate;

            $scope.main_model.PaymentInstrument_Currency = obj.currency;

            $scope.main_model.payment_amount = obj.amount;

            $scope.main_model.BookingDemandID = "";
            $scope.main_model.BookingSettleAmount = obj.settled.replace(/,/g, "");
            $scope.main_model.BookingPaymentID = obj.paymentid;
        }
        //$scope.ode_get_bank_details("");
    }
    $scope.Get_All_Banks = function (value) {
        if (value.length > 5) {
            $scope.ode_get_bank_details(value,"1","20");
        }
    }
    $scope.bind_Currency = function () {
        LeadIndexFactory.bind_Currency().then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Instrument_Currency = obj;
        });
    }
    $scope.bind_Payment_instrumentType = function () {
        LeadIndexFactory.bind_Payment_instrumentType().then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Instrument_Type = obj;
        });
    }

    $scope.ode_get_bank_details = function (SearchString, PageID, PageSize) {
        LeadIndexFactory.ode_get_bank_details(SearchString,PageID, PageSize).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Bank_Type = obj;
        });
    }
    $scope.set_instrument_type = function () {
        $scope.main_model.PaymentInstrument_TypeID = this.x.paymentinstrument_typeid;
        $scope.main_model.PaymentInstrument_Description = this.x.paymentinstrument_description;
    }
    $scope.set_instrument_currency = function () {
        $scope.main_model.PaymentInstrument_CurrencyID = this.x.id;
        $scope.main_model.PaymentInstrument_Currency = this.x.currency_symbol;
    }
    $scope.Set_BankType_Values = function () {
        $scope.main_model.Instrument_Bank_Type = this.x.searchcolumn;
        $scope.main_model.Instrument_Bank_Type_IFSC = this.x.ifsc;
        $scope.main_model.Instrument_Bank_ID = this.x.id;
    }
    $scope.Create_BookingPayment = function () {
        var bookingid = $scope.Selected_Booking_Project_Bookings.bookingid;
        var ActionType = "Insert";
        $scope.re_insert_Booking_Paymentrecipt(ActionType, bookingid);
    }

    $scope.re_insert_Booking_Paymentrecipt = function (ActionType, BookingID) {

        var InstrumentTypeID = $scope.main_model.PaymentInstrument_TypeID;
        if (InstrumentTypeID == undefined) {
            InstrumentTypeID = "0";
        }
        var InstrumentIFSC = $scope.main_model.Instrument_Bank_Type_IFSC;
        if (InstrumentIFSC == undefined) {
            InstrumentIFSC = "";
        }
        var InstrumentNumber = $scope.main_model.Instrument_No;
        if (InstrumentNumber == undefined) {
            InstrumentNumber = "";
        }
        var InstrumentDate = $scope.main_model.Instrument_Date;
        if (InstrumentDate == undefined) {
            InstrumentDate = "";
        }
        var CurrencyType = $scope.main_model.PaymentInstrument_Currency;
        if (CurrencyType == undefined) {
            CurrencyType = "";
        }
        var Amount = $scope.main_model.payment_amount;
        if (Amount == undefined) {
            Amount = "0.00";
        }
        var PaymentStatusID = $scope.main_model.PaymentStatusID;
        if (!PaymentStatusID) {
            PaymentStatusID = "0";
        }
        var Declinereason = "";
        var PaymentByID = "Buyer";
        var LoanFIID = "0";
        var LoanSchemeID = "0";
        var DemandID = $scope.main_model.BookingDemandID;
        var SettleAmount = $scope.main_model.BookingSettleAmount;
        var PaymentID = $scope.main_model.BookingPaymentID;


        LeadIndexFactory.re_insert_Booking_Paymentrecipt(ActionType, BookingID, InstrumentTypeID, InstrumentIFSC, InstrumentNumber,
            InstrumentDate, CurrencyType, Amount, PaymentStatusID, Declinereason, PaymentByID, LoanFIID, LoanSchemeID,
            DemandID, SettleAmount, PaymentID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Insert" || ActionType == "Delete" || ActionType == "Update Status") {
                    $("#PaymentAddpayment").modal("close");
                    $scope.Clear_BookingPayment_Fields();
                    $scope.re_insert_Booking_Paymentrecipt("Get", BookingID);
                }
                else if (ActionType == "Get") {
                    $scope.All_Booking_Payments = obj;
                }
                else if (ActionType == "Get Settlement") {
                    $scope.All_Booking_Payment_Settlement = obj;
                    $scope.main_model.Total_Apply_Now_Amount = 0;
                    var Total_Apply_Now_Amount = 0;
                    for (var i = 0; i < obj.length; i++) {
                        Total_Apply_Now_Amount = Total_Apply_Now_Amount + obj[i].appliednow;
                    }
                    $scope.main_model.Total_Apply_Now_Amount = Total_Apply_Now_Amount;
                }
                else if (ActionType == "Insert Settlement" || ActionType == "Delete Settlement") {
                    $("#PaymentSettlement").modal("close");
                    $scope.Clear_BookingPayment_Fields();
                    $scope.re_insert_Booking_Paymentrecipt("Get", BookingID);
                }
                GetSalesBookings("0");
            });
    }

    $scope.Clear_BookingPayment_Fields = function () {
        $scope.main_model.PaymentInstrument_TypeID = 0;
        $scope.main_model.Instrument_Bank_Type_IFSC = "";
        $scope.main_model.Instrument_No = "";
        $scope.main_model.Instrument_Date = "";
        $scope.main_model.PaymentInstrument_CurrencyID = "";
        $scope.main_model.payment_amount = "0.00";
        $scope.main_model.BookingSettleAmount = "0.0";
        $scope.main_model.BookingDemandID = "";
        $scope.main_model.BookingPaymentID = "";
    }

    $scope.Open_Payment_Settlement_Form = function () {
        $scope.Clear_BookingPayment_Fields();
        $scope.Selected_Booking_Payment = this.x;
        $scope.main_model.BookingPaymentID = $scope.Selected_Booking_Payment.paymentid;
        $scope.re_insert_Booking_Paymentrecipt('Get Settlement', $scope.Selected_Booking_Project_Bookings.bookingid);
    }

    $scope.Set_Payment_Settlement_Values = function () {
        var obj = $filter('filter')($scope.All_Booking_Payment_Settlement, { status: true });
        $scope.main_model.Total_Apply_Now_Amount = 0;
        var PaymentAmount = $scope.Selected_Booking_Payment.amount;

        var Total_Apply_Now_Amount = 0;
        for (var i = 0; i < obj.length; i++) {
            Total_Apply_Now_Amount = Total_Apply_Now_Amount + obj[i].appliednow;
        }
        $scope.main_model.Total_Apply_Now_Amount = GetFormattedAmount(Total_Apply_Now_Amount);
        for (var i = 0; i < obj.length; i++) {

            var PendingNow = obj[i].pending;
            var BalanceAmount = PaymentAmount - Total_Apply_Now_Amount;
            if (PendingNow <= BalanceAmount) {
                var index = $scope.All_Booking_Payment_Settlement.findIndex(x => x.demandid == obj[i].demandid);

                $scope.All_Booking_Payment_Settlement[index].fappliednow = GetFormattedAmount(PendingNow);
                $scope.All_Booking_Payment_Settlement[index].appliednow = PendingNow;
                obj[i].appliednow = PendingNow;
            }
            else if (PendingNow > BalanceAmount) {
                var index = $scope.All_Booking_Payment_Settlement.findIndex(x => x.demandid == obj[i].demandid);

                $scope.All_Booking_Payment_Settlement[index].fappliednow = GetFormattedAmount(BalanceAmount);
                $scope.All_Booking_Payment_Settlement[index].appliednow = BalanceAmount;
                obj[i].appliednow = BalanceAmount;
            }

        }
        obj = $filter('filter')($scope.All_Booking_Payment_Settlement, { status: true });

        Total_Apply_Now_Amount = 0;
        for (var i = 0; i < obj.length; i++) {
            Total_Apply_Now_Amount = Total_Apply_Now_Amount + obj[i].appliednow;
        }
        $scope.main_model.Total_Apply_Now_Amount = GetFormattedAmount(Total_Apply_Now_Amount);

        obj = $filter('filter')($scope.All_Booking_Payment_Settlement, { status: false });
        for (var i = 0; i < obj.length; i++) {
            var index = $scope.All_Booking_Payment_Settlement.findIndex(x => x.demandid == obj[i].demandid);
            $scope.All_Booking_Payment_Settlement[index].fappliednow = 0;
            $scope.All_Booking_Payment_Settlement[index].appliednow = 0;
        }
    }

    $scope.Create_Booking_Settlement = function () {
        var BookingID = $scope.Selected_Booking_Project_Bookings.bookingid;
        $scope.main_model.BookingPaymentID = $scope.Selected_Booking_Payment.paymentid;
        $scope.main_model.PaymentInstrument_Currency = $scope.Selected_Booking_Project_Bookings.currency;

        //var obj = $filter('filter')($scope.All_Booking_Payment_Settlement, { status: true });
        var obj = $scope.All_Booking_Payment_Settlement;
        var ActionType = "Insert Settlement";
        for (var i = 0; i < obj.length; i++) {
            var DemandID = obj[i].demandid;
            $scope.main_model.BookingDemandID = DemandID;
            $scope.main_model.BookingSettleAmount = obj[i].appliednow;
            if (obj[i].appliednow > 0 && obj[i].status) {

                ActionType = "Insert Settlement";
                $scope.re_insert_Booking_Paymentrecipt(ActionType, BookingID);
            }
            else if (obj[i].appliednow > 0 && !obj[i].status) {
                ActionType = "Delete Settlement";
                $scope.re_insert_Booking_Paymentrecipt(ActionType, BookingID);
            }

        }

    }

    $scope.Open_Status_PopUp = function (BookingID, statusid, Type) {
        $scope.main_model.SelectedBookingID = BookingID;
        if (Type == "Booking") {
            for (var i = 0; i < $scope.BookingStatus.length; i++) {
                if ($scope.BookingStatus[i].bookingstatusid == statusid) {
                    $scope.BookingStatus[i].status = true;
                }
                else {
                    $scope.BookingStatus[i].status = false;
                }
            }
        }
        else if (Type == "Loan") {
            for (var i = 0; i < $scope.LoanStatus.length; i++) {
                if ($scope.LoanStatus[i].loanstatusid == statusid) {
                    $scope.LoanStatus[i].status = true;
                }
                else {
                    $scope.LoanStatus[i].status = false;
                }
            }
        }
        else if (Type == "Register") {
            if (statusid == "Registered") {
                $(".cdRegisterStatus").removeAttr("checked");
                $(".cdRegisterStatus").attr("checked", false);
                $(".cdRegisterStatus").prop("checked", false);
                $(".cdRegisterStatus[RegisterID=1]").prop("checked", true);

            }
            else {
                $(".cdRegisterStatus").removeAttr("checked");
                $(".cdRegisterStatus").attr("checked", false);
                $(".cdRegisterStatus").prop("checked", false);
                $(".cdRegisterStatus[RegisterID=0]").prop("checked", true);
            }
        }

    }
    $scope.main_model.bookingstatus = false;
    $scope.UpdateBookingStatus = function (StatusType, StatusValue) {

        if (StatusType == "Booking Status") {
            $scope.main_model.BookingStatusID = StatusValue;
            $scope.main_model.RegistrationStatusFlag = 0;
            $scope.main_model.RegistrationStatusID = "";
            $scope.main_model.LoanStatusID = "0";
        }
        else if (StatusType == "Loan Status") {
            $scope.main_model.BookingStatusID = "";
            $scope.main_model.RegistrationStatusFlag = 0;
            $scope.main_model.RegistrationStatusID = "";
            $scope.main_model.LoanStatusID = StatusValue;
        }
        else if (StatusType == "Register Status") {
            $scope.main_model.BookingStatusID = "0";
            $scope.main_model.RegistrationStatusFlag = 1;
            $scope.main_model.RegistrationStatusID = StatusValue;
            $scope.main_model.LoanStatusID = "0";
        }
        $scope.re_update_sales_booking();
    }

    $scope.re_get_BookingStatus = function (BookingStatusID) {
        LeadIndexFactory.re_get_BookingStatus(BookingStatusID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.BookingStatus = obj;
        });
    }
    $scope.re_get_LoanStatus = function (BookingStatusID) {
        LeadIndexFactory.re_get_LoanStatus(BookingStatusID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.LoanStatus = obj;
        });
    }
    $scope.re_update_sales_booking = function () {
        var Bookingid = $scope.main_model.SelectedBookingID;
        var BookingStatusID = $scope.main_model.BookingStatusID;
        var RegistrationStatusFlag = $scope.main_model.RegistrationStatusFlag;
        var RegistrationStatusID = $scope.main_model.RegistrationStatusID;
        var LoanStatusID = $scope.main_model.LoanStatusID;
        LeadIndexFactory.re_update_sales_booking(Bookingid, BookingStatusID, RegistrationStatusFlag, RegistrationStatusID, LoanStatusID).then(function (response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.re_get_Sales_bookings("1", "20");
        });
    }
    $rootScope.Re_insert_buyers = function (ActionType, BuyersetID, BuyerFeedChannelID, AuthorizedSignatoryFeedChannelID, Authorizeletter,
        Boardresolution, OperateThroughPOA, POAHolderFeedChannelID, POA, POATypeID, SigningOrder, RelationshipID, BuyerFrom) {
        LeadIndexFactory.Re_insert_buyers(ActionType, BuyersetID, BuyerFeedChannelID, AuthorizedSignatoryFeedChannelID, Authorizeletter,
            Boardresolution, OperateThroughPOA, POAHolderFeedChannelID, POA, POATypeID, SigningOrder, RelationshipID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (BuyerFrom == "POA Attorney Holder") {
                    $rootScope.POA_BuyerID = "";
                }
                else if (BuyerFrom == "Autorised Signatory") {
                    $rootScope.Autorised_BuyerID = "";
                }
                else if (BuyerFrom == "Board Resolution") {
                    $rootScope.Board_BuyerID = "";
                }
            });
    }
    $rootScope.Contact_FormType = "";
    $scope.Open_Add_Contact_Form = function (value) {
        $rootScope.Contact_FormType = value;
        $scope.main_model.Buyer_RelationShip = "";
        $scope.main_model.BuyersRelationshipID = "0";
        $rootScope.POA_UserPic = "";
        $rootScope.POA_UserName = "";
        $rootScope.Autorised_UserName = "";
        $rootScope.Autorised_UserPic = "";
        $rootScope.Board_UserPic = "";
        $rootScope.Board_UserName = "";
        $(".AddNewContact").attr("From", "");
    }
    $(document).on("click", ".GetBookingDetails", function () {
        var Contact_FormType = $rootScope.Contact_FormType;
        if (Contact_FormType == "Add Buyer") {
            $scope.re_get_Sales_bookings("1", "20");
        }
        else {
            var AgencyContact = $("#AddNewContactName").val();
            var AgencyContactFeedChannelID = $(".AddNewContact").attr("FeedChannelID");
            $scope.main_model.Lead_Project_Agency_Contact = AgencyContact;
            $scope.main_model.Lead_Project_Agency_Contact_FeedChannelID = AgencyContactFeedChannelID;

            setTimeout(function () {
                M.updateTextFields();
            },300)
        }
        $rootScope.Contact_FormType = "";

        
    });
    $scope.show_Relationships = function () {
        LeadIndexFactory.show_Relationships().then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.crm_RelationShips = obj;
        });
    }

    $scope.Update_Buyer_Registration_Detail = function () {
        var BookingID = $scope.Selected_Booking_Project_Bookings.bookingid;
        var BuyerSetID = $rootScope.BuyerSetID;
        var BuyerFeedChannelID = "";
        var POA_UserFeedChannelID = $rootScope.POA_UserFeedChannelID;
        var Autorised_UserFeedChannelID = $rootScope.Autorised_UserFeedChannelID;
        var Board_UserFeedChannelID = $rootScope.Board_UserFeedChannelID;
        var AuthorizedSignatoryFeedChannelID = "";
        var Authorizeletter = "";
        var Boardresolution = "";
        var OperateThroughPOA = "";
        var POAHolderFeedChannelID = "";
        var POA = "";
        var POATypeID = "0";
        var SigningOrder = "0";
        var RelationshipID = "0";
        if (!$scope.IfUser) {
            if (Autorised_UserFeedChannelID != "0") {
                BuyerFeedChannelID = Autorised_UserFeedChannelID;
                AuthorizedSignatoryFeedChannelID = Autorised_UserFeedChannelID;
                Authorizeletter = $("#fnp_Authority_Doc").attr("FilePath");
            }
            else {
                BuyerFeedChannelID = Board_UserFeedChannelID;
                Boardresolution = $("#fnp_BoardResolution_Doc").attr("FilePath");
            }
        }
        else {
            BuyerFeedChannelID = POA_UserFeedChannelID;
            OperateThroughPOA = 1;
            POA = $("#fnp_POA_Doc").attr("FilePath");
            POAHolderFeedChannelID = POA_UserFeedChannelID;
            RelationshipID = $scope.main_model.BuyersRelationshipID;
        }

        var BuyerFrom = "";

        $rootScope.Re_insert_buyers("Update", BuyerSetID, BuyerFeedChannelID, AuthorizedSignatoryFeedChannelID, Authorizeletter,
            Boardresolution, OperateThroughPOA, POAHolderFeedChannelID, POA, POATypeID, SigningOrder, RelationshipID, BuyerFrom);
    }

    $scope.Set_RelationShip_Values = function () {
        $scope.main_model.Buyer_RelationShip = this.x.relationshipdescription;
        $scope.main_model.BuyersRelationshipID = this.x.relationshipid;
    }

    $(document).on("change", "#fnp_POA_Doc", function () {
        var file_name = "";
        var FileSize = "";
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {

                var fileUpload = $("#fnp_POA_Doc").get(0);

                var files = fileUpload.files;
                var fileData = new FormData();
                for (var i = 0; i < files.length; i++) {
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                    fileData.append(files[i].name, files[i]);
                }
                //if (FileSize > 100000) {
                //    $("#filedownload_progress").modal("open");
                //}
                //FileSize = formatBytes(FileSize, 2);
                //$(".FileProgressFileName").html(file_name);
                //$(".FileProgressSize").html(FileSize);
                //$(".FileProgress[progresstype='Loading']").removeClass("d-none");
                //$(".FileProgress[progresstype='Complete']").addClass("d-none");
                //$(".FileProgress[progresstype='Error']").addClass("d-none");
                var BookingID = $scope.Selected_Booking_Project_Bookings.bookingid;
                var BuyerSetID = $rootScope.BuyerSetID;
                var BuyerID = $rootScope.POA_UserFeedChannelID;

                var FilePath = "Salesbookings/" + BookingID + "/POA/" + BuyerSetID + "/" + BuyerID
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FilePath,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        var url = response[0].FileUrl;
                        var ImageFileLength = response[0].ImageFileLength;

                        $("#fnp_POA_Doc").attr("FilePath", url.replace("https://cdn.grapevine.work/grapevine.work", ""));

                    }
                });
            }
        });
    })
    $(document).on("change", "#fnp_Authority_Doc", function () {
        var file_name = "";
        var FileSize = "";
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {

                var fileUpload = $("#fnp_Authority_Doc").get(0);

                var files = fileUpload.files;
                var fileData = new FormData();
                for (var i = 0; i < files.length; i++) {
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                    fileData.append(files[i].name, files[i]);
                }
                //if (FileSize > 100000) {
                //    $("#filedownload_progress").modal("open");
                //}
                // FileSize = formatBytes(FileSize, 2);
                //$(".FileProgressFileName").html(file_name);
                //$(".FileProgressSize").html(FileSize);
                //$(".FileProgress[progresstype='Loading']").removeClass("d-none");
                //$(".FileProgress[progresstype='Complete']").addClass("d-none");
                //$(".FileProgress[progresstype='Error']").addClass("d-none");
                var BookingID = $scope.Selected_Booking_Project_Bookings.bookingid;
                var BuyerSetID = $rootScope.BuyerSetID;
                var BuyerID = $rootScope.Autorised_UserFeedChannelID;

                var FilePath = "Salesbookings/" + BookingID + "/Authorised_Signatory/" + BuyerSetID + "/" + BuyerID
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FilePath,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        var url = response[0].FileUrl;
                        var ImageFileLength = response[0].ImageFileLength;

                        $("#fnp_Authority_Doc").attr("FilePath", url.replace("https://cdn.grapevine.work/grapevine.work", ""));

                    }
                });
            }
        });
    });
    $(document).on("change", "#fnp_BoardResolution_Doc", function () {
        var file_name = "";
        var FileSize = "";
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {

                var fileUpload = $("#fnp_BoardResolution_Doc").get(0);

                var files = fileUpload.files;
                var fileData = new FormData();
                for (var i = 0; i < files.length; i++) {
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                    fileData.append(files[i].name, files[i]);
                }
                //if (FileSize > 100000) {
                //    $("#filedownload_progress").modal("open");
                //}
                //FileSize = formatBytes(FileSize, 2);
                //$(".FileProgressFileName").html(file_name);
                //$(".FileProgressSize").html(FileSize);
                //$(".FileProgress[progresstype='Loading']").removeClass("d-none");
                //$(".FileProgress[progresstype='Complete']").addClass("d-none");
                //$(".FileProgress[progresstype='Error']").addClass("d-none");
                var BookingID = $scope.Selected_Booking_Project_Bookings.bookingid;
                var BuyerSetID = $rootScope.BuyerSetID;
                var BuyerID = $rootScope.Board_UserFeedChannelID;

                var FilePath = "Salesbookings/" + BookingID + "/Board_Resolution/" + BuyerSetID + "/" + BuyerID
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FilePath,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        var url = response[0].FileUrl;
                        var ImageFileLength = response[0].ImageFileLength;

                        $("#fnp_BoardResolution_Doc").attr("FilePath", url.replace("https://cdn.grapevine.work/grapevine.work", ""));

                    }
                });
            }
        });
    });
    $scope.Update_Payment_DueDate = function () {
        $scope.main_model.DueDate = this.x.fduedate;
        var PaymentStageID = this.x.paymentstageid;
        var ScheduleStageID = this.x.schdulestageid;
        $scope.main_model.PaymentStageID = PaymentStageID;
        $scope.main_model.ScheduleStageID = ScheduleStageID;
        $scope.re_insert_payment_schedule("Update");
    }
    $scope.re_insert_payment_schedule = function (ActionType) {
        var BookingID = $scope.Selected_Booking_Project_Bookings.bookingid;
        var PaymentStageID = $scope.main_model.PaymentStageID;
        var ScheduleStageID = $scope.main_model.ScheduleStageID;
        var DueDate = $scope.main_model.DueDate;
        LeadIndexFactory.re_insert_payment_schedule(ActionType, BookingID, PaymentStageID, ScheduleStageID, DueDate).then(function mySuccess(response) {
            $scope.re_get_Sales_bookings("1", "20");
        })
    }

    $scope.Delete_Booking_Payment = function () {
        $scope.Clear_BookingPayment_Fields();
        var bookingid = $scope.Selected_Booking_Project_Bookings.bookingid;
        var ActionType = "Delete";
        $scope.main_model.BookingPaymentID = this.x.paymentid;
       // $scope.$apply(function () {
            $scope.ConfirmText = "Delete Payment ?";
        //})
        fnConfirmBoxPopup().then((response) => {
            if (response) {
                $scope.re_insert_Booking_Paymentrecipt(ActionType, bookingid);
            }

        });
       
    }

    $scope.add_sub_dates = function (val) {
        $scope.main_model.Selected_Count = $scope.main_model.Selected_Count+val;
        $scope.UDF_DateRange();
    }

    $scope.UDF_DateRange = function () {
        var SearchType = $scope.main_model.Selected_dateType;
        var MinDate = $scope.main_model.Selected_MinDate;
        var MaxDate = $scope.main_model.Selected_MaxDate;
        var Count = $scope.main_model.Selected_Count;

        LeadIndexFactory.UDF_DateRange(SearchType, MinDate, MaxDate,Count).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (obj.length > 0) {
                $scope.main_model.crm_FromDate = obj[0].fromdate;
                $scope.main_model.crm_ToDate = obj[0].todate;
                $scope.main_model.crm_FromDate_Formatted = obj[0].formattedfromdate;
                $scope.main_model.crm_ToDate_Formatted = obj[0].formattedtodate;
                if (!$("#Lead_Tag_customers").hasClass("open") && urlParam("OpenPop") != "LeadTags") {
                    $scope.crm_get_dashboard();
                }
                if ($("#LeadStatistics").hasClass("open")) {
                    $scope.main_model.Filter_Leads_Date = obj[0].fromdate;
                    $scope.main_model.Filter_Leads_Date1 = obj[0].todate;
                    var obj = [];
                    obj.push({ leadtagvalue: $scope.SummaryProjectID, project: $scope.SummaryProjectName, project_logo: $scope.SummaryProjectLogo });
                    $scope.Lead_For_Stats(obj[0]);
                }
            }
        });
    }
    $scope.main_model.Selected_Date_Type = "Today";
    $scope.main_model.Selected_dateType = "Today";
    $scope.main_model.Selected_MinDate = "";
    $scope.main_model.Selected_MaxDate = "";
    $scope.main_model.Selected_Count = 0;
    $scope.UDF_DateRange();
    $scope.Select_Date_Range = function () {
        $scope.main_model.Selected_Date_Type = this.x.daterange;
        $scope.main_model.Selected_dateType = this.x.daterangeparam;
        $scope.main_model.Selected_MinDate = "";
        $scope.main_model.Selected_MaxDate = "";
        $scope.main_model.Selected_Count=0;
        $scope.UDF_DateRange();
    }
    $scope.ode_get_date_periods = function () {
        LeadIndexFactory.ode_get_date_periods().then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.crm_DatePeriods = obj;
        });
    }
    $scope.ode_get_date_periods();
    $scope.crm_get_dashboard = function () {
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var Date = $scope.main_model.crm_FromDate;
        var Date1 = $scope.main_model.crm_ToDate;
        var AgencyFeedChannelID = $scope.AgencyFeedChannelID;
        var AgencyContactFeedChannelID = "0";
        if ($scope.EntryMode == "Channel Partner Mode") {
            //AgencyFeedChannelID = $scope.AgencyFeedChannelID;
            AgencyContactFeedChannelID = $scope.AgencyContactFeedChannelID;
            LoginFeedChannelID = "0";
            //EntityFeedChannelID = "0";
        }
        LeadIndexFactory.crm_get_dashboard(LoginFeedChannelID, EntityFeedChannelID, Date, Date1, AgencyFeedChannelID, AgencyContactFeedChannelID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.crm_DashBoard_Leads = obj.table;
            $scope.crm_DashBoard_Activities = obj.table1;
            $scope.crm_DashBoard_Quotations = obj.table2;
            $scope.crm_DashBoard_Bookings = obj.table3;
            $scope.crm_DashBoard_SiteVisit = obj.table4;
            $scope.crm_DashBoard_PipeLine = obj.table5;
            $scope.crm_DashBoard_FinalNegotiation = obj.table6;
            $scope.crm_DashBoard_SiteVisitExpected = obj.table7;

            $scope.main_model.Dashboard_LeadTagValue = "0";
            $scope.main_model.Dashboard_AssociateFeedChannelID = "0";
            $scope.main_model.Dashboard_ActionType = "Get Counts";
            $scope.crm_get_dashboard_team_performance();
        });
    }
    $scope.Get_Chart_Count = function (type) {
        var obj = this.x;
        
        if (!this.x) {
            obj = this.value[0];
        }
        $scope.main_model.Dashboard_LeadTagValue = obj.leadtagvalue;
        $scope.main_model.Dashboard_AssociateFeedChannelID = obj.associatefeedchannelid;
        $scope.main_model.Dashboard_ActionType = type;
        $scope.crm_get_dashboard_team_performance();
        if (type == "Get Other Counts") {
            $scope.main_model.Dashboard_ActionType = "Get Lead Counts";
            $scope.crm_get_dashboard_team_performance();
        }
       
    }

    $scope.crm_get_dashboard_team_performance = function () {
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var Date = $scope.main_model.crm_FromDate;
        var Date1 = $scope.main_model.crm_ToDate;
        var LeadtagValue = $scope.main_model.Dashboard_LeadTagValue;
        var AssociateFeedChannelID = $scope.main_model.Dashboard_AssociateFeedChannelID;
        var ActionType = $scope.main_model.Dashboard_ActionType;
        var AgencyFeedChannelID = $scope.AgencyFeedChannelID;
        var AgencyContactFeedChannelID = "0";
        if ($scope.EntryMode == "Channel Partner Mode") {
            //AgencyFeedChannelID = $scope.AgencyFeedChannelID;
            AgencyContactFeedChannelID = $scope.AgencyContactFeedChannelID;
            LoginFeedChannelID = "0";
           // EntityFeedChannelID = "0";
            //AssociateFeedChannelID = "0";
        }
        LeadIndexFactory.crm_get_dashboard_team_performance(ActionType, LoginFeedChannelID,  EntityFeedChannelID,  Date,
            Date1, LeadtagValue, AssociateFeedChannelID, AgencyFeedChannelID, AgencyContactFeedChannelID).then(function mySuccess(response) {
                 var obj = $.parseJSON(response.ActionResult.result[0]);
                 if (ActionType == "Get Counts") {
                     $scope.crm_DashBoard_Teams_Workout = obj.table;
                 }
                 else if (ActionType == "Get Other Counts") {
                     $scope.crm_DashBoard_Teams_Workout_Counts = obj.table[0];
                 }
                 else if (ActionType == "Get Lead Counts"
                     || ActionType == "Get Quote Counts"
                     || ActionType == "Get Booking Counts"
                     || ActionType == "Get Visits Counts"
                     || ActionType == "Get Completed Visits Counts"
                     || ActionType == "Get Revisits Counts"
                     || ActionType == "Get ShortListed Counts"
                     || ActionType == "Get Calls Counts") {
                     $scope.crm_DashBoard_Teams_Workout_Count = obj.table;
                     var Dates = [];
                     var Counts = [];
                     var Colors = [];
                     $.each(obj.table, function (i) {
                         Dates.push(obj.table[i].rec_date);
                         Counts.push(obj.table[i].rec_count);
                         Colors.push(obj.table[i].color);
                     })
                     var xValues = Dates;
                     var yValues = Counts;
                     var barColors = Colors;/* /red/green/blue/orange/brown*/
                     var NameOfGraph = ActionType.replace("Get", "").replace("Counts", "").trim() + "s";
                     var myChart = "myChart_" + AssociateFeedChannelID + "_" + LeadtagValue;
                     var canvas = document.getElementById(myChart);
                     var context = canvas.getContext('2d');
                     context.clearRect(0, 0, canvas.width, canvas.height);
                     new Chart(myChart, {
                         type: "bar",
                         data: {
                             labels: xValues,
                             datasets: [{
                                 backgroundColor: barColors,
                                 data: yValues
                             }]
                         },
                         options: {
                             legend: { display: false },
                             title: {
                                 display: true,
                                 text:NameOfGraph
                             },
                             onClick: function (c, i) {
                         e = i[0];
                         console.log(e._index)
                         var x_value = this.data.labels[e._index];
                         var y_value = this.data.datasets[0].data[e._index];
                         console.log(x_value);
                         console.log(y_value);
                         var ProjectID = $scope.main_model.Dashboard_LeadTagValue;
                         var AssociateFeedChannelID = $scope.main_model.Dashboard_AssociateFeedChannelID;
                         var ActionType = $scope.main_model.Dashboard_ActionType;

                         var startDate = new window.Date(x_value);

                                 // seconds * minutes * hours * milliseconds = 1 day 
                         var day = 60 * 60 * 24 * 1000;

                         var endDate = new window.Date(startDate.getTime() + day);
                         endDate = endDate.toShortFormat();
                         startDate = x_value;
                         var Type = "";
                          if (ActionType == "Get Lead Counts") {
                              $scope.main_model.PipelineThreshold1 = "0";
                              $scope.main_model.PipelineThreshold2 = "100";
                              Type = "Leads";
                          }
                          else if (ActionType == "Get Quote Counts") {
                              Type = "Quotations";

                          }
                          else if (ActionType == "Get Booking Counts") {
                              Type = "Bookings";
                          }
                          else if (ActionType == "Get Visits Counts") {
                              Type = "Site Visit";
                          }
                          else if (ActionType == "Get Completed Visits Counts") {
                              Type = "Completed Visits";
                          }
                          else if (ActionType == "Get Revisits Counts") {
                              Type = "Revisits";
                          }
                          else if (ActionType == "Get ShortListed Counts") {
                              Type = "ShortListed";                              
                          }
                          else if (ActionType == "Get Calls Counts") {
                              Type = "Calls";
                          }
                          OpenLead_Quote_BookingPopups(Type, ProjectID, AssociateFeedChannelID, startDate, endDate);
                         
                     }
                         },
                         
                     });

                 }
            
            
        });
    }

    function handleClick(evt) {
        var activeElement = chart.getElementAtEvent(evt);
    }

    $scope.Get_PaymentPrint_Details = function () {
        var obj = this.x;
        var bookingid = this.x.bookingid;
        var paymentid = this.x.paymentid;
        $scope.main_model.crm_PaymentPrint_BookingID = bookingid;
        $scope.main_model.crm_PaymentPrint_PaymentID = paymentid;
        $scope.Re_Print_receipt();
    }

    $scope.Re_Print_receipt = function () {
        var bookingid = $scope.main_model.crm_PaymentPrint_BookingID;
        var paymentid = $scope.main_model.crm_PaymentPrint_PaymentID;
        LeadIndexFactory.Re_Print_receipt(bookingid, paymentid).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            var HTMLText = obj.table[0].templatehtml;
            var obj2 = obj.table1[0];

            var settlement = obj.table2
            var settlementHTML = "";
            if (settlement.length > 0) {
                $.each(settlement, function (i) {
                    settlementHTML += "<tr>" +
                        "<td style='text-align: center;'>" + settlement[i].demandid + "</td>" +
                        "<td style='text-align: center;'>" + settlement[i].demanddate + "</td>" +
                        "<td style='text-align: center;'>" + $scope.Currency_Symbol + " " + settlement[i].amount + "</td>" +
                        "</tr>";
                })
            }
            var ReceiptNo = obj2.receiptno;
            var DeveloperLogo = obj2.developerlogo;
            DeveloperLogo = "<img src='" + DeveloperLogo + "' style='height:200px;width:200px'/>";
            var DeveloperAddress = obj2.developeraddress;
            var DeveloperEmail = obj2.developeremail;
            var Date = obj2.receiptdate;
            var FIRSTBUYERNAME = obj2.buyers.split(",")[0];
            var SECONDBUYERNAME = obj2.buyers.split(",")[1];
            if (!SECONDBUYERNAME) {
                SECONDBUYERNAME="";
            }
            var AmountInWords = obj2.amountword;
            var ProjectAddress = obj2.site_address;
            var ProjectLogo = obj2.project_logo;
            ProjectLogo = "<img src='" + ProjectLogo + "' style='height:100px;width:100px'/>";
            var Building = obj2.building;
            var Wing = obj2.wing;
            var FlatNo = obj2.generateunitno;
            var Amount = obj2.amount;
            var InstrumentType = obj2.instrumenttype;
            var InstrumentNo = obj2.instrumentnumber;
            var InstrumentBank = obj2.bank;
            var DeveloperCompany = obj2.developername;
            //var Settlement = obj2.instrumentnumber;
            var Settlement = settlementHTML;


            HTMLText = HTMLText.replace("#ReceiptNo", ReceiptNo);
            HTMLText = HTMLText.replace("#DeveloperLogo", DeveloperLogo);
            HTMLText = HTMLText.replace("#DeveloperAddress", DeveloperAddress);
            HTMLText = HTMLText.replace("#DeveloperEmail", DeveloperEmail);
            HTMLText = HTMLText.replace("#Date", Date);
            HTMLText = HTMLText.replace("#FIRSTBUYERNAME", FIRSTBUYERNAME);
            HTMLText = HTMLText.replace("#SECONDBUYERNAME", SECONDBUYERNAME);
            HTMLText = HTMLText.replace("#ProjectLogo", ProjectLogo);
            HTMLText = HTMLText.replace("#AmountInWords", AmountInWords);
            HTMLText = HTMLText.replace("#ProjectAddress", ProjectAddress);
            HTMLText = HTMLText.replace("#Building", Building);
            HTMLText = HTMLText.replace("#Wing", Wing);
            HTMLText = HTMLText.replace("#FlatNo", FlatNo);
            HTMLText = HTMLText.replace("#Amount", Amount);
            HTMLText = HTMLText.replace("#InstrumentType", InstrumentType);
            HTMLText = HTMLText.replace("#InstrumentNo", InstrumentNo);
            HTMLText = HTMLText.replace("#InstrumentBank", InstrumentBank);
            HTMLText = HTMLText.replace("#DeveloperCompany", DeveloperCompany);
            HTMLText = HTMLText.replace("#Settlement", Settlement);
            //var html = "<!DOCTYPE html><html><head>    <title></title>    <meta charset='utf-8' /></head><body>"
            //    +"<table style='width:100%;text-align:center'><tr><td style='width:100%;text-align:center'>#allhtml</td></tr></table></body></html>";
            //HTMLText = html.replace("#allhtml", HTMLText);
            $scope.GeneratePaymentReceipt(HTMLText, paymentid);

            //HTMLText = $compile(HTMLText)($scope);

            //$("#payemntHTML").html(HTMLText);
            //$("#PaymentPrint").modal("open");
        });
    }
    $scope.GeneratePaymentReceipt = function (HtmlText, paymentid) {
        LeadIndexFactory.GeneratePaymentReceipt(HtmlText, paymentid).then(function mySuccess(response) {
            var obj = window.location.origin+"/" + response;
            if (IsBrowser) {
                window.open(obj, '_blank');
            }
            else {
                window.location.href = "intent://downloadreceipt&" + obj + "#Intent;scheme=http;"
            }
            
        });
    }

    function DeletePaymentReceipt(FileName) {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/DeletePaymentReceipt",
            data: { FileName: FileName },
            async: false,
            success: function (response) {
                alert(response);
            }
        });
    }
    

    $(document).on('click', '.AssignLeads', function () {
        var ActionType = "Insert";
        var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var ApplicationID = $("#AssignApplication").attr("ApplicationID");
        var WorkSpaceID = $("#AssignWorkSpace").attr("workspaceid");
        var SpaceID = $("#AssignWorkSpace").attr("spaceid");
        var ProjectID = $("#AssignProjects").attr("Project_id");
        var CityID = $("#AssignLocalty").attr("district_id");
        var RegionID = $("#AssignLocalty").attr("regionid");
        var LocalityID = $("#AssignLocalty").attr("localityid");
        var FeedChannelID = $("#EployeeName").attr("FeedChannelID");
        var Active = 1;
        var RecID = $(this).attr("recid");
        if (RecID == "" || RecID == undefined || RecID == 0) {
            ActionType = "Insert";
        }
        else {
            ActionType = "update";
        }

        if (WorkSpaceID == "" || WorkSpaceID == undefined) {
            WorkSpaceID = 0;
        }
        if (SpaceID == "" || SpaceID == undefined) {
            SpaceID = 0;
        }
        if (ProjectID == "" || ProjectID == undefined) {
            ProjectID = 0;
        }
        if (CityID == "" || CityID == undefined) {
            CityID = 0;
        }
        if (RegionID == "" || RegionID == undefined) {
            RegionID = 0;
        }
        if (LocalityID == "" || LocalityID == undefined) {
            LocalityID = 0;
        }

        if (ApplicationID == "" || ApplicationID == undefined) {
            ApplicationID = 0;
        }
        if (CompanyFeedChannelID == "" || CompanyFeedChannelID == undefined || CompanyFeedChannelID == 0) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Company From Left Panel</div></div>' });
        }
        else {
            crm_insert_feed_lead_assignment(ActionType, ApplicationID, CompanyFeedChannelID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID);
        }
    });


    $(document).on('click', '.ReplaceMembers', function ()
    {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var Name = $(this).attr("Name");
        var Pic = $(this).attr("Pic");
        var RECID = $(this).attr("RECID");
        var alt_firstleter = $(this).attr("alt_firstleters");


        $(".CurrentExecutiveImages").attr("src", Pic);
        $(".CurrentExecutiveImages").attr("alt_firstleter", alt_firstleter);
        $("#CurrentExecutiveName").html(Name);

        $(".ReplaceMeberNew").attr("RECID", RECID);
        $(".ReplaceMeberNew").attr("FeedChannelID", FeedChannelID);
    });
    $(document).on('click', '.ReplaceMeberNew', function ()
    {
        var ActionType = "Replace Member";
        var CompanyFeedChannelID = $(this).attr("companyfeedchannelid");
        var ApplicationID = 0;
        var WorkSpaceID = 0;
        var SpaceID = 0;
        var ProjectID = 0;
        var CityID = 0;
        var RegionID = 0;
        var LocalityID = 0;
        var RecID = $(this).attr("recid");
        var Active = "";
        var FeedChannelID = $(this).attr("FeedChannelID");
        var NewFeedChannelID = $("#ReplaceAssignReportingName").attr("FeedChannelID");
        if (NewFeedChannelID == "" || NewFeedChannelID == undefined || NewFeedChannelID == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Members</div></div>' });
        }
        else
        {
            Replace_crm_insert_feed_lead_assignment(ActionType, ApplicationID, CompanyFeedChannelID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID, NewFeedChannelID)
        }
    });

    function Replace_crm_insert_feed_lead_assignment(ActionType, ApplicationID, CompanyFeedChannelID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID, NewFeedChannelID)
    {
        var ActionTypes = ActionType;
        var RecIDs = RecID;
        var Actives = Active;
  
        $.ajax({
            url: "/OxyzenCRM/crm_insert_feed_lead_assignment",
            type: 'GET',
            data:
            {
                ActionType: ActionType,
                ApplicationID: ApplicationID,
                CompanyFeedChannelID: CompanyFeedChannelID,
                WorkSpaceID: WorkSpaceID,
                SpaceID: SpaceID,
                ProjectID: ProjectID,
                CityID: CityID,
                RegionID: RegionID,
                LocalityID: LocalityID,
                FeedChannelID: FeedChannelID,
                Active: Active,
                RecID: RecID,
                NewFeedChannelID: NewFeedChannelID
            },
            async: false,
            success: function (response)
            {

                if (ActionTypes == "Replace Member")
                {

                    var CompanyName = $(".ReplaceAddMemberCompany").html();
                    var MemberName = $("#CurrentExecutiveName").html();
                    var ReplaceMembers = $("#ReplaceAssignReportingName").html();                   
                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Replaced  ' + MemberName + '  With  ' + ReplaceMembers + ' From ' + CompanyName +'</div></div>' });
                    var ActionType = "Get members";
                    var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                    var ApplicationID = "0";
                    var WorkSpaceID = "0";
                    var SpaceID = "0";
                    var ProjectID = "0";
                    var CityID = "0";
                    var RegionID = "0";
                    var LocalityID = "0";
                    var FeedChannelID = "0";
                    var Active = Actives;
                    var RecID = RecIDs;
                    var SearchString = "";
                    Get_crm_insert_feed_lead_assignment(ActionType, CompanyFeedChannelID, ApplicationID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID, SearchString);
                }


            }
        });

    }


    $(document).on('click', '.AddMembers', function ()
    {
        var ActionType = "InsertMembers";
        var CompanyFeedChannelID = $(this).attr("companyfeedchannelid");
        var ApplicationID = $(this).attr("applicationid");
        var WorkSpaceID = $(this).attr("workspaceid");
        var SpaceID = $(this).attr("spaceid");
        var ProjectID = $(this).attr("projectid");
        var CityID = $(this).attr("cityid");
        var RegionID = $(this).attr("regionid");
        var LocalityID = $(this).attr("localityid");
        var RecID = $(this).attr("recid");
        var Active = $(this).attr("active");
        var FeedChannelID = $("#AssignReportingName").attr("FeedChannelID");
        if (Active == "True") {
            Active = 1;
        }
        else {
            Active = 0;
        }
        if (WorkSpaceID == "" || WorkSpaceID == undefined) {
            WorkSpaceID = 0;
        }
        if (SpaceID == "" || SpaceID == undefined) {
            SpaceID = 0;
        }
        if (ProjectID == "" || ProjectID == undefined) {
            ProjectID = 0;
        }
        if (CityID == "" || CityID == undefined) {
            CityID = 0;
        }
        if (RegionID == "" || RegionID == undefined) {
            RegionID = 0;
        }
        if (LocalityID == "" || LocalityID == undefined) {
            LocalityID = 0;
        }

        if (ApplicationID == "" || ApplicationID == undefined) {
            ApplicationID = 0;
        }
        if (FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == 0) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Members</div></div>' });
        }
        else {
            crm_insert_feed_lead_assignment(ActionType, ApplicationID, CompanyFeedChannelID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID);
        }
    });

    $(document).on('click', '.DelLead', function () {
        var CompanyFeedChannelID = $(this).attr("companyfeedchannelid");
        var ApplicationID = $(this).attr("applicationid");
        var WorkSpaceID = $(this).attr("workspaceid");
        var SpaceID = $(this).attr("spaceid");
        var ProjectID = $(this).attr("projectid");
        var CityID = $(this).attr("cityid");
        var RegionID = $(this).attr("regionid");
        var LocalityID = $(this).attr("localityid");
        var FeedChannelID = $(this).attr("feedchannelid");
        var RecID = $(this).attr("recid");
        var Active = $(this).attr("active");

        $(".ConfirmDelM").attr("CompanyFeedChannelID", CompanyFeedChannelID);
        $(".ConfirmDelM").attr("ApplicationID", ApplicationID);
        $(".ConfirmDelM").attr("WorkSpaceID", WorkSpaceID);
        $(".ConfirmDelM").attr("SpaceID", SpaceID);
        $(".ConfirmDelM").attr("ProjectID", ProjectID);
        $(".ConfirmDelM").attr("CityID", CityID);
        $(".ConfirmDelM").attr("RegionID", RegionID);
        $(".ConfirmDelM").attr("LocalityID", LocalityID);
        $(".ConfirmDelM").attr("FeedChannelID", FeedChannelID);
        $(".ConfirmDelM").attr("RecID", RecID);
        $(".ConfirmDelM").attr("Active", Active);


    });
    $(document).on('click', '.ConfirmDelLeads', function () {
        var ActionType = "Delete";
        var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var ApplicationID = $(this).attr("applicationid");
        var WorkSpaceID = $(this).attr("workspaceid");
        var SpaceID = $(this).attr("spaceid");
        var ProjectID = $(this).attr("projectid");
        var CityID = $(this).attr("cityid");
        var RegionID = $(this).attr("regionid");
        var LocalityID = $(this).attr("localityid");
        var FeedChannelID = $(this).attr("feedchannelid");
        var RecID = $(this).attr("recid");
        var Active = $(this).attr("active");
        if (Active == "True") {
            Active = 1;
        }
        else {
            Active = 0;
        }
        if (WorkSpaceID == "" || WorkSpaceID == undefined) {
            WorkSpaceID = 0;
        }
        if (SpaceID == "" || SpaceID == undefined) {
            SpaceID = 0;
        }
        if (ProjectID == "" || ProjectID == undefined) {
            ProjectID = 0;
        }
        if (CityID == "" || CityID == undefined) {
            CityID = 0;
        }
        if (RegionID == "" || RegionID == undefined) {
            RegionID = 0;
        }
        if (LocalityID == "" || LocalityID == undefined) {
            LocalityID = 0;
        }

        if (ApplicationID == "" || ApplicationID == undefined) {
            ApplicationID = 0;
        }
        if (CompanyFeedChannelID == "" || CompanyFeedChannelID == undefined || CompanyFeedChannelID == 0) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons red-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Company From Left Panel</div></div>' });
        }
        if (RecID == "" || RecID == undefined || RecID == 0) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons red-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
        }
        else {
            crm_insert_feed_lead_assignment(ActionType, ApplicationID, CompanyFeedChannelID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID);
        }
    });


    $(document).on('click', '.DeleMembers', function () {
        var FeedChannelID = $(this).attr("feedchannelid");
        var RecID = $(this).attr("recid");
        var Name = $(this).attr("Name");
        var Pic = $(this).attr("Pic");
        $(".ConfirmDelM").attr("FeedChannelID", FeedChannelID);
        $(".ConfirmDelM").attr("RecID", RecID);


        $(".ConfirmDel_Member_Pic").attr("src", Pic);
        var FirstLetters = Name.charAt(0);
        if (FirstLetters == "" || FirstLetters == undefined) {

        }
        else {
            $(".ConfirmDel_Member_Pic").attr("alt_firstleter", FirstLetters);
        }
        $(".ConfirmDel_Member_Name").html(" ");
        $(".ConfirmDel_Member_Name").html(Name);
    });
    $(document).on('click', '.ConfirmDelM', function () {
        var ActionType = "Delete Members";
        var CompanyFeedChannelID = 0
        var ApplicationID = 0;
        var WorkSpaceID = 0;
        var SpaceID = 0;
        var ProjectID = 0;
        var CityID = 0;
        var RegionID = 0;
        var LocalityID = 0;
        var FeedChannelID = $(this).attr("feedchannelid");
        var RecID = $(this).attr("recid");
        var Active = 0;

        if (FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == 0) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons red-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
        }
        else if (RecID == "" || RecID == undefined || RecID == 0) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons red-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
        }
        else {

            crm_insert_feed_lead_assignment(ActionType, ApplicationID, CompanyFeedChannelID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID);
        }
    });
    $(document).on('click', '.DLead', function () {
        var ActionType = "ActiveUpdate";
        var CompanyFeedChannelID = $(this).attr("companyfeedchannelid");
        var ApplicationID = $(this).attr("applicationid");
        var WorkSpaceID = $(this).attr("workspaceid");
        var SpaceID = $(this).attr("spaceid");
        var ProjectID = $(this).attr("projectid");
        var CityID = $(this).attr("cityid");
        var RegionID = $(this).attr("regionid");
        var LocalityID = $(this).attr("localityid");
        var FeedChannelID = 0;
        var RecID = $(this).attr("recid");
        var Active = 0;

        if (WorkSpaceID == "" || WorkSpaceID == undefined) {
            WorkSpaceID = 0;
        }
        if (SpaceID == "" || SpaceID == undefined) {
            SpaceID = 0;
        }
        if (ProjectID == "" || ProjectID == undefined) {
            ProjectID = 0;
        }
        if (CityID == "" || CityID == undefined) {
            CityID = 0;
        }
        if (RegionID == "" || RegionID == undefined) {
            RegionID = 0;
        }
        if (LocalityID == "" || LocalityID == undefined) {
            LocalityID = 0;
        }

        if (ApplicationID == "" || ApplicationID == undefined) {
            ApplicationID = 0;
        }
        if (CompanyFeedChannelID == "" || CompanyFeedChannelID == undefined || CompanyFeedChannelID == 0) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Company From Left Panel</div></div>' });
        }
        else {
            crm_insert_feed_lead_assignment(ActionType, ApplicationID, CompanyFeedChannelID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID);
        }
    });
    $(document).on('click', '.ALead', function () {
        var ActionType = "ActiveUpdate";
        var CompanyFeedChannelID = $(this).attr("companyfeedchannelid");
        var ApplicationID = $(this).attr("applicationid");
        var WorkSpaceID = $(this).attr("workspaceid");
        var SpaceID = $(this).attr("spaceid");
        var ProjectID = $(this).attr("projectid");
        var CityID = $(this).attr("cityid");
        var RegionID = $(this).attr("regionid");
        var LocalityID = $(this).attr("localityid");
        var FeedChannelID = 0;
        var RecID = $(this).attr("recid");
        var Active = 1;

        if (WorkSpaceID == "" || WorkSpaceID == undefined) {
            WorkSpaceID = 0;
        }
        if (SpaceID == "" || SpaceID == undefined) {
            SpaceID = 0;
        }
        if (ProjectID == "" || ProjectID == undefined) {
            ProjectID = 0;
        }
        if (CityID == "" || CityID == undefined) {
            CityID = 0;
        }
        if (RegionID == "" || RegionID == undefined) {
            RegionID = 0;
        }
        if (LocalityID == "" || LocalityID == undefined) {
            LocalityID = 0;
        }

        if (ApplicationID == "" || ApplicationID == undefined) {
            ApplicationID = 0;
        }
        if (CompanyFeedChannelID == "" || CompanyFeedChannelID == undefined || CompanyFeedChannelID == 0) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Company From Left Panel</div></div>' });
        }
        else {
            crm_insert_feed_lead_assignment(ActionType, ApplicationID, CompanyFeedChannelID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID)
        }
    });
    $(document).on('click', '.SelectWorkSpace', function () {
        var space = $(this).attr("space");
        var workspace = $(this).attr("workspace");
        var workspaceid = $(this).attr("workspaceid");
        var spaceid = $(this).attr("spaceid");
        workspace = workspace + " " + space;
        $("#AssignWorkSpace").val(workspace);
        $("#AssignWorkSpace").attr("workspaceid", workspaceid);
        $("#AssignWorkSpace").attr("spaceid", spaceid);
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
    $(document).on('click', '.SelecteExecutive', function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        var FeedChannelLogo = $(this).attr("FeedChannelLogo");
        var type = $("#CompExeS").attr("types");
        if (type == "Employee") {
            $(".EmployeeImages").attr("src", "");
            $(".EmployeeImages").attr("src", FeedChannelLogo);
            $("#EployeeName").html(FeedChannelTitle);
            $("#EployeeName").attr("FeedChannelID", FeedChannelID);
        }
        else if (type == "ReplaceExecutive")
        {
            $(".ReplaceExecutiveImages").attr("src", "");
            $(".ReplaceExecutiveImages").attr("src", FeedChannelLogo);
            $("#ReplaceAssignReportingName").html(FeedChannelTitle);
            $("#ReplaceAssignReportingName").attr("FeedChannelID", FeedChannelID);
        }
        else if (type == "LeadIntegrate")
        {

            $("#AssociatePic").attr("src", "");
            $("#AssociatePic").attr("src", FeedChannelLogo);
            $("#AssociateName").html(FeedChannelTitle);
            $("#AssociateName").attr("FeedChannelID", FeedChannelID);
        }
        else {
            $(".ExecutiveImages").attr("src", "");
            $(".ExecutiveImages").attr("src", FeedChannelLogo);
            $("#AssignReportingName").html(FeedChannelTitle);
            $("#AssignReportingName").attr("FeedChannelID", FeedChannelID);
        }
    });

    $(document).on('click', '.selectLoc ', function () {
        var district_id = $(this).attr("district_id");
        var regionid = $(this).attr("regionid");
        var localityid = $(this).attr("localityid");
        var placename = $(this).attr("placename");
        $("#AssignLocalty").val(placename);
        $("#AssignLocalty").attr("district_id", district_id);
        $("#AssignLocalty").attr("regionid", regionid);
        $("#AssignLocalty").attr("localityid", localityid);
    });
    $(document).on('click', '.selectApplications ', function () {
        var ApplicationID = $(this).attr("ApplicationID");
        var ApplicationDescription = $(this).attr("ApplicationDescription");
        $("#AssignApplication").val(ApplicationDescription);
        $("#AssignApplication").attr("ApplicationID", ApplicationID);
    });

    function crm_insert_feed_lead_assignment(ActionType, ApplicationID, CompanyFeedChannelID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID) {
        var ActionTypes = ActionType;
        var RecIDs = RecID;
        var Actives = Active;
        if (ActionType == "InsertMembers") {
            ActionType = "Insert";
        }
        $.ajax({
            url: "/OxyzenCRM/crm_insert_feed_lead_assignment",
            type: 'GET',
            data:
            {
                ActionType: ActionType,
                ApplicationID: ApplicationID,
                CompanyFeedChannelID: CompanyFeedChannelID,
                WorkSpaceID: WorkSpaceID,
                SpaceID: SpaceID,
                ProjectID: ProjectID,
                CityID: CityID,
                RegionID: RegionID,
                LocalityID: LocalityID,
                FeedChannelID: FeedChannelID,
                Active: Active,
                RecID: RecID,
            },
            async: false,
            success: function (response) {
                if (ActionTypes == "Insert") {
                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Lead Assign Done</div></div>' });
                    var ActionType = "Get";
                    var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                    var ApplicationID = "1";
                    var WorkSpaceID = "0";
                    var SpaceID = "0";
                    var ProjectID = "0";
                    var CityID = "0";
                    var RegionID = "0";
                    var LocalityID = "0";
                    var FeedChannelID = "0";
                    var Active = "1";
                    var RecID = "0";
                    var SearchString = "";
                    Get_crm_insert_feed_lead_assignment(ActionType, CompanyFeedChannelID, ApplicationID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID, SearchString);
                }
                else if (ActionTypes == "InsertMembers") {

                    var CompanyName = $(".AddMemberCompany").html();
                    var MemberName = $("#AssignReportingName").html();
                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Added  ' + MemberName + '  to  ' + CompanyName + '</div></div>' });
                    var ActionType = "Get members";
                    var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                    var ApplicationID = "0";
                    var WorkSpaceID = "0";
                    var SpaceID = "0";
                    var ProjectID = "0";
                    var CityID = "0";
                    var RegionID = "0";
                    var LocalityID = "0";
                    var FeedChannelID = "0";
                    var Active = "1";
                    var RecID = RecIDs;
                    var SearchString = "";
                    Get_crm_insert_feed_lead_assignment(ActionType, CompanyFeedChannelID, ApplicationID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID, SearchString);
                }
                else if (ActionTypes == "Delete") {
                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons red-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Lead Assign Delete Done</div></div>' });
                    var ActionType = "Get";
                    var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                    var ApplicationID = "1";
                    var WorkSpaceID = "0";
                    var SpaceID = "0";
                    var ProjectID = "0";
                    var CityID = "0";
                    var RegionID = "0";
                    var LocalityID = "0";
                    var FeedChannelID = "0";
                    var Active = "1";
                    var RecID = "0";
                    var SearchString = "";
                    Get_crm_insert_feed_lead_assignment(ActionType, CompanyFeedChannelID, ApplicationID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID, SearchString);
                }
                else if (ActionTypes == "update") {
                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Lead Assign update Done</div></div>' });
                    var ActionType = "Get";
                    var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                    var ApplicationID = "1";
                    var WorkSpaceID = "0";
                    var SpaceID = "0";
                    var ProjectID = "0";
                    var CityID = "0";
                    var RegionID = "0";
                    var LocalityID = "0";
                    var FeedChannelID = "0";
                    var Active = "1";
                    var RecID = "0";
                    var SearchString = "";
                    Get_crm_insert_feed_lead_assignment(ActionType, CompanyFeedChannelID, ApplicationID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID, SearchString);
                }
                else if (ActionTypes == "ActiveUpdate") {
                    if (Actives == "1") {
                        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Activated</div></div>' });
                    }
                    else {
                        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">InActivated</div></div>' });
                    }

                    var ActionType = "Get";
                    var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                    var ApplicationID = "1";
                    var WorkSpaceID = "0";
                    var SpaceID = "0";
                    var ProjectID = "0";
                    var CityID = "0";
                    var RegionID = "0";
                    var LocalityID = "0";
                    var FeedChannelID = "0";
                    var Active = "1";
                    var RecID = "0";
                    var SearchString = "";
                    Get_crm_insert_feed_lead_assignment(ActionType, CompanyFeedChannelID, ApplicationID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID, SearchString);
                }
                else if (ActionTypes == "Delete Members") {
                    var CompanyName = $(".Members_Company_Names").html();
                    var MemberName = $(".ConfirmDel_Member_Name").html();
                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Deleted  ' + MemberName + '  from   ' + CompanyName + '</div></div>' });
                    var ActionType = "Get members";
                    var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                    var ApplicationID = "0";
                    var WorkSpaceID = "0";
                    var SpaceID = "0";
                    var ProjectID = "0";
                    var CityID = "0";
                    var RegionID = "0";
                    var LocalityID = "0";
                    var FeedChannelID = "0";
                    var Active = "1";
                    var RecID = RecIDs;
                    var SearchString = "";
                    Get_crm_insert_feed_lead_assignment(ActionType, CompanyFeedChannelID, ApplicationID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID, SearchString);

                }

            }
        });

    }
    $(document).on("click", ".GetAllWorkSpaces", function () {
        var ActionType = "get space";
        var FeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var WorkSpaceID = "0";
        var workSpace = "";
        var SpaceID = "0";
        var Space = "";
        var ApplicationID = $("#AssignApplication").attr("ApplicationID");

        if (ApplicationID == "" || ApplicationID == undefined || ApplicationID == 0) {
            ApplicationID = 0;
        }
        else {
            FeedChannelID = 0;
        }
        Get_crm_insert_feed_workspace(ActionType, FeedChannelID, ApplicationID, WorkSpaceID, workSpace, SpaceID, Space);
    });

    function Get_crm_insert_feed_workspace(ActionType, FeedChannelID, ApplicationID, WorkSpaceID, workSpace, SpaceID, Space, Mode) {

        $http.get("/Web/crm_insert_feed_workspace?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&ApplicationID=" + ApplicationID + "&WorkSpaceID=" + WorkSpaceID + "&workSpace=" + workSpace + "&SpaceID=" + SpaceID + "&Space=" + Space).then(function mySuccess(response) {
            if (ActionType == "get workspace") {
                $scope.WorkSpaceList = response.data.workspace;
            }
            else {
                $scope.WorkSpaceResponse = response.data;
            }
            //setTimeout(function () {
            //    if (Mode == "Edit_W") {
            //        $(".CS_Proj_WorkspaceName").html($scope.EditSpace.workspace);
            //        $("#CS_Proj_Workspace option[value='" + $scope.EditSpace.workspaceid + "']").attr("selected", "selected");
            //    }
            //    if (Mode == "Edit_WS") {
            //        $(".CS_Proj_SpaceName").html($scope.EditSpace.space);
            //        $("#CS_Proj_Space option[value='" + $scope.EditSpace.spaceid + "']").attr("selected", "selected");
            //    }
            //},1000)
            
        });
    }
    $(document).on("click", ".GetAllProjects", function () {
        var ProjectName = $(".GetProjectString").val();
        if (ProjectName == undefined || ProjectName == "") {
            ProjectName = "";
        }
        var ProjectTypeID = ""
        var CHSRWAID = "";
        var CityID = $("#AssignLocalty").attr("district_id");
        var LocalityID = "";
        if (CityID == "" || CityID == undefined || CityID == 0) {
            $("#AssignProjectsPop").modal("open");
        }


        get_projects(ProjectName, ProjectTypeID, CHSRWAID, CityID, LocalityID)

    });
    $(document).on("keyup", ".GetProjectString", function () {
        var ProjectName = $(this).val();
        if (ProjectName == undefined || ProjectName == "") {
            ProjectName = "";
        }
        var ProjectTypeID = ""
        var CHSRWAID = "";
        var CityID = "";
        var LocalityID = "";

        get_projects(ProjectName, ProjectTypeID, CHSRWAID, CityID, LocalityID)

    });

    $(document).on("click", ".GetLocationList", function () {
        var project_id = $("#AssignProjects").attr("project_id");

        if (project_id == undefined || project_id == "" || project_id == 0) {
            $("#AssignLocations").modal("open");
        }
    });
    
    
    function get_projects(ProjectName, ProjectTypeID, CHSRWAID, CityID, LocalityID) {
        $http.get("/OxyzenCRM/get_projects?ProjectName=" + ProjectName + "&ProjectTypeID=" + ProjectTypeID + "&CHSRWAID=" + CHSRWAID + "&CityID=" + CityID + "&LocalityID=" + LocalityID).then(function mySuccess(response) {
            $scope.OxyProjects = response.data;
        });
    }
    $(document).on("click", ".GetCopanyExcutivesNames", function ()
    {
        var type = $(this).attr("types");
        $("#CompExeS").attr("types", type);
        var companyId = Company_Profile_Details($scope.LogUserDetail.EntityFeedChannelID);
        var EmployeeID = "0";
        var AutoID = "0";
        var SearchString = $(".GetCopanyExcutivesNames").val();
        if (SearchString == "" || SearchString == undefined)
        {
            SearchString = "";
        }
        if (companyId == "" || companyId == undefined || companyId == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons red-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Company Not Selected</div></div>' });
        }
        else
        {
            GetProfileCompanyExecutives(companyId, EmployeeID, AutoID, SearchString);
        }
    });

    $(document).on("Keyup", ".GetCopanyExcutivesNames", function ()
    {
        var type = $(this).attr("types");
        $("#CompExeS").attr("types", type);
        var companyId = Company_Profile_Details($scope.LogUserDetail.EntityFeedChannelID);
        var EmployeeID = "0";
        var AutoID = "0";
        var SearchString = $(".GetCopanyExcutivesNames").val();
        if (SearchString == "" || SearchString == undefined)
        {
            SearchString = "";
        }
        if (companyId == "" || companyId == undefined || companyId == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons red-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Company Not Selected</div></div>' });
        }
        else
        {
            GetProfileCompanyExecutives(companyId, EmployeeID, AutoID, SearchString);
        }
    });

    
    $(document).on("click", ".GetCopanyExcutives", function ()
    {
        var type = $(this).attr("type");
        $("#CompExeS").attr("types", type);
        var companyId = Company_Profile_Details($scope.LogUserDetail.EntityFeedChannelID);
        var EmployeeID = "0";
        var AutoID = "0";
        var SearchString = "";
        if (companyId == "" || companyId == undefined || companyId == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons red-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Company Not Selected</div></div>' });
        }
        else
        {
            GetProfileCompanyExecutives(companyId, EmployeeID, AutoID, SearchString);
        }
    });




    function GetProfileCompanyExecutives(companyId, EmployeeID, AutoID, SearchString)
    {
        $http.get("/Web/GetProfileCompanyExecutives?companyId=" + companyId + "&EmployeeID=" + EmployeeID + "&AutoID=" + AutoID + "&SearchString=" + SearchString).then(function mySuccess(response)
        {
            $scope.Executives = response.data;
        });
    }


    $(document).on("click", ".GetApplications", function () {
        var ApplicationID = "0";
        var ApplicationTypeID = "0";
        var ApplicationDescription = "0";
        var ApplicationFeedChannelID = 0;
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var flag = "SHOW";

        if (EntityFeedChannelID == "" || EntityFeedChannelID == undefined || EntityFeedChannelID == 0) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Select Default Company</div></div>' });

        }
        else {
            crm_FeedApplicationsProcedure(ApplicationID, ApplicationTypeID, ApplicationDescription, ApplicationFeedChannelID, EntityFeedChannelID, flag);
        }


    });


    function crm_FeedApplicationsProcedure(ApplicationID, ApplicationTypeID, ApplicationDescription, ApplicationFeedChannelID, EntityFeedChannelID, flag) {
        $http.get("/Web/crm_FeedApplicationsProcedure?ApplicationID=" + ApplicationID + "&ApplicationTypeID=" + ApplicationTypeID + "&ApplicationDescription=" + ApplicationDescription + "&ApplicationFeedChannelID=" + ApplicationFeedChannelID + "&flag=" + flag + "&EntityFeedChannelID=" + EntityFeedChannelID).then(function mySuccess(response) {
            $scope.Applications = response.data;
        });
    }


    $(document).on("click", ".GetLocations", function () {

        var SearchString = $("#AssignLeadLocations").val();
        if (SearchString == "" || SearchString == undefined) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Locations</div></div>' });

        }
        else {
            ode_get_location_search(SearchString);
        }
    });
    function ode_get_location_search(SearchString) {
        $http.get("/Home/ode_get_location_search?SearchString=" + SearchString).then(function mySuccess(response) {
            $scope.WorkLocations = response.data;
        });
    }
    function Company_Profile_Details(FeedChannelID) {
        var Company_ID = 0;
        $.ajax({
            type: "GET",
            url: "/Home/Company_Profile_Details",
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                if (response.CompanyListing.length > 0) {
                    Company_ID = response.CompanyListing[0].Company_ID;
                }

            }
        });
        return Company_ID

    }


    $(document).on("click", ".EditLeads", function () {

        var ApplicationID = $(this).attr("applicationid");
        var WorkSpaceID = $(this).attr("workspaceid");
        var SpaceID = $(this).attr("spaceid");
        var ProjectID = $(this).attr("projectid");
        var CityID = $(this).attr("cityid");
        var RegionID = $(this).attr("regionid");
        var LocalityID = $(this).attr("localityid");
        var RecID = $(this).attr("recid");

        var locality = $(this).attr("locality");
        var city = $(this).attr("city");
        var state = $(this).attr("state");
        var country = $(this).attr("country");
        var companyname = $(this).attr("companyname");
        var workspace = $(this).attr("workspace");
        var space = $(this).attr("space");

        var space = $(this).attr("space");
        var project_name = $(this).attr("project_name");
        var applicationdescription = $(this).attr("applicationdescription");

        $("#AssignApplication").val(applicationdescription);
        $("#AssignApplication").attr("applicationid", ApplicationID);

        $("#AssignWorkSpace").val(workspace, space);
        $("#AssignWorkSpace").attr("WorkSpaceID", WorkSpaceID);
        $("#AssignWorkSpace").attr("SpaceID", SpaceID);

        $("#AssignProjects").val(project_name);
        $("#AssignProjects").attr("applicationid", ProjectID);

        $("#AssignLocalty").val(locality, city, state, country);
        $("#AssignLocalty").attr("district_id", CityID);
        $("#AssignLocalty").attr("regionid", RegionID);
        $("#AssignLocalty").attr("localityid", LocalityID);
        $(".AssignLeads").attr("RecID", RecID);

    });
    $(document).on("click", ".AddNewLeads", function () {

        $("#AssignApplication").val(" ");
        $("#AssignApplication").attr("applicationid", "0");

        $("#AssignWorkSpace").val(" ");
        $("#AssignWorkSpace").attr("WorkSpaceID", "0");
        $("#AssignWorkSpace").attr("SpaceID", "0");

        $("#AssignProjects").val(project_name);
        $("#AssignProjects").attr("applicationid", ProjectID);

        $("#AssignLocalty").val(locality, city, state, country);
        $("#AssignLocalty").attr("district_id", CityID);
        $("#AssignLocalty").attr("regionid", RegionID);
        $("#AssignLocalty").attr("localityid", LocalityID);
        $(".AssignLeads").attr("RecID", RecID);

    });


    $(document).on("click", ".GetMembersData", function () {

        var companyfeedchannelid = $(this).attr("companyfeedchannelid");
        var ApplicationID = $(this).attr("applicationid");
        var WorkSpaceID = $(this).attr("workspaceid");
        var SpaceID = $(this).attr("spaceid");
        var ProjectID = $(this).attr("projectid");
        var CityID = $(this).attr("cityid");
        var RegionID = $(this).attr("regionid");
        var LocalityID = $(this).attr("localityid");
        var RecID = $(this).attr("recid");
        var active = $(this).attr("active");
        var project_name = $(this).attr("project_name");

        $(".AddMembers").attr("ApplicationID", ApplicationID);
        $(".AddMembers").attr("WorkSpaceID", WorkSpaceID);
        $(".AddMembers").attr("SpaceID", SpaceID);
        $(".AddMembers").attr("ProjectID", ProjectID);
        $(".AddMembers").attr("CityID", CityID);
        $(".AddMembers").attr("RegionID", RegionID);
        $(".AddMembers").attr("LocalityID", LocalityID);
        $(".AddMembers").attr("active", active);
        $(".AddMembers").attr("companyfeedchannelid", companyfeedchannelid);
        $(".AddMembers").attr("RecID", RecID);

        $(".AddMemberCompany").html(" ");
        $(".AddMemberCompany").html(project_name);

    });

    $(document).on("keyup", ".SearchLeadAssign", function () {

        var ActionType = "Get";
        var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var ApplicationID = "1";
        var WorkSpaceID = "0";
        var SpaceID = "0";
        var ProjectID = "0";
        var CityID = "0";
        var RegionID = "0";
        var LocalityID = "0";
        var FeedChannelID = "0";
        var Active = "1";
        var RecID = "0";
        var SearchString = $(this).val();
        if (SearchString == "" || SearchString == undefined) {
            SearchString = "";
        }

        if (CompanyFeedChannelID == "" || CompanyFeedChannelID == undefined || CompanyFeedChannelID == 0) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Select Default Company</div></div>' });

        }
        else {
            Get_crm_insert_feed_lead_assignment(ActionType, CompanyFeedChannelID, ApplicationID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID, SearchString);
        }
    });

    $(document).on("click", ".GetAllLeads", function ()
    {

        var ActionType = "Get";
        var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var ApplicationID = "1";
        var WorkSpaceID = "0";
        var SpaceID = "0";
        var ProjectID = "0";
        var CityID = "0";
        var RegionID = "0";
        var LocalityID = "0";
        var FeedChannelID = "0";
        var Active = "1";
        var RecID = "0";
        var SearchString = "";

        if (CompanyFeedChannelID == "" || CompanyFeedChannelID == undefined || CompanyFeedChannelID == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Select Default Company</div></div>' });

        }
        else
        {
            Get_crm_insert_feed_lead_assignment(ActionType, CompanyFeedChannelID, ApplicationID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID, SearchString);
        }
    });
    $(document).on("click", ".GetAllMembers", function () {

        var ActionType = "Get members";
        var CompanyFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var ApplicationID = "0";
        var WorkSpaceID = "0";
        var SpaceID = "0";
        var ProjectID = "0";
        var CityID = "0";
        var RegionID = "0";
        var LocalityID = "0";
        var FeedChannelID = "0";
        var Active = "0";
        var RecID = $(this).attr("recid");
        var SearchString = "";
        var Project_Name = $(this).attr("Project_Name");
        $(".Members_Company_Names").html(" ");
        $(".Members_Company_Names").html(Project_Name);
        if (RecID == "" || RecID == undefined || RecID == 0) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Select Default Company</div></div>' });

        }
        else {
            Get_crm_insert_feed_lead_assignment(ActionType, CompanyFeedChannelID, ApplicationID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID, SearchString);
        }


    });

    function Get_crm_insert_feed_lead_assignment(ActionType, CompanyFeedChannelID, ApplicationID, WorkSpaceID, SpaceID, ProjectID, CityID, RegionID, LocalityID, FeedChannelID, Active, RecID, SearchString) {
        $http.get("/OxyzenCRM/crm_insert_feed_lead_assignment?ActionType=" + ActionType + "&CompanyFeedChannelID=" + CompanyFeedChannelID + "&ApplicationID=" + ApplicationID + "&WorkSpaceID=" + WorkSpaceID + "&SpaceID=" + SpaceID + "&ProjectID=" + ProjectID + "&CityID=" + CityID + "&RegionID=" + RegionID + "&LocalityID=" + LocalityID + "&FeedChannelID=" + FeedChannelID + "&Active=" + Active + "&RecID=" + RecID + "&SearchString=" + SearchString).then(function mySuccess(response) {
            if (ActionType == "Get") {
                $scope.Leads = response.data;
            }
            else if (ActionType == "Get members") {
                $scope.Member = response.data;
            }

        });
    }
    $(document).on("click", ".GetRealStateApps", function () {


        ShowThirdPartyRealEstateApps();

    });
    function ShowThirdPartyRealEstateApps() {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        $http.get("/OxyzenCRM/ShowThirdPartyRealEstateApps?EntityFeedChannelID=" + EntityFeedChannelID).then(function mySuccess(response) {
            $scope.RealStateApps = response.data;
            setTimeout(function () {
                OH_Get_App_account();
            }, 1000)
        });
    }
    $(document).on("click", ".CreateAccessDetails", function () {
        var ActionType = "Get";
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var App_ID = $(this).attr("app_id");
        var AppAccountID = $(this).attr("AppAccountID");
        var Description = "";
        var AccountNumber = "";
        var login = "";
        var Password = "";
        var AccessToken = "";
        var FrequencyInMinutes = "";
        var Active = "1";
        var ProjectID = "0";
        var AppProjectID = "0";
        Get_OH_insert_AppAccounts(ActionType, EntityFeedChannelID, App_ID, Description, AccountNumber, login, Password, AccessToken, FrequencyInMinutes, Active, ProjectID, AppProjectID, "", "1", "50", AppAccountID);
    });

    $(document).on("click", ".GetLookUpdetails", function () {
        var ActionType = "Get lookup";
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var App_ID = $(this).attr("app_id");
        var App_Name = $(this).attr("App_Name");
        var AppAccountID = $(this).attr("AppAccountID");
        $(".lookUpTitles").html(" ");
        $(".lookUpTitles").html(App_Name);

        $(".AddLookUpTitles").html(" ");
        $(".AddLookUpTitles").html(App_Name);

        var Description = "";
        var AccountNumber = "";
        var login = "";
        var Password = "";
        var AccessToken = "";
        var FrequencyInMinutes = "";
        var Active = "1";
        var ProjectID = "0";
        var AppProjectID = "0";
        $(".LookupRealStateDetails").attr("App_ID", App_ID);
        $(".LookupRealStateDetails").attr("AppAccountID", AppAccountID);

        $(".AddLooKupDetails").attr("App_ID", App_ID);
        $(".AddLooKupDetails").attr("AppAccountID", AppAccountID);
        Get_OH_insert_AppAccounts(ActionType, EntityFeedChannelID, App_ID, Description, AccountNumber, login, Password, AccessToken, FrequencyInMinutes, Active, ProjectID, AppProjectID, "", "1", "50");
    });
    function Get_OH_insert_AppAccounts(ActionType, EntityFeedChannelID, App_ID, Description, AccountNumber, login, Password, AccessToken, FrequencyInMinutes, Active, ProjectID, AppProjectID, SearchString, PageID, PageSize) {
        $http.get("/OxyzenCRM/OH_insert_AppAccounts?ActionType=" + ActionType + "&EntityFeedChannelID=" + EntityFeedChannelID + "&App_ID=" + App_ID + "&Description=" + Description + "&AccountNumber=" + AccountNumber + "&login=" + login + "&Password=" + Password + "&AccessToken=" + AccessToken + "&FrequencyInMinutes=" + FrequencyInMinutes + "&Active=" + Active + "&ProjectID=" + ProjectID + "&AppProjectID=" + AppProjectID + "&SearchString=" + SearchString + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (PageID == "1") {
                $scope.RealStateDetails = response.data;
                $scope.RealStateDetails.PageID = response.data.PageID;
            }
            else {
                $scope.RealStateDetails._APP_Details = $scope.RealStateDetails._APP_Details.concat(response.data._APP_Details);
                $scope.RealStateDetails.PageID = response.data.PageID;
            }
            $("body").removeClass("bottomloader");

        });
    }
    $(document).on("click", ".SearchLookup", function () {
        var SearchString = $("#LookupSearchText").val();
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var App_ID = $(".LookupRealStateDetails").attr("App_ID");
        Get_OH_insert_AppAccounts("Get lookup", EntityFeedChannelID, App_ID, "", "", "", "", "", "", "1", "0", "0", SearchString, "1", "50");
    });
    $("#LookUpDetails").scroll(function (e) {
        var windowheight = $(this).height();
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $(this).scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageID = $scope.RealStateDetails.PageID;
            PageID = parseInt(PageID) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                var SearchString = $("#LookupSearchText").val();
                var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                var App_ID = $(".LookupRealStateDetails").attr("App_ID");
                Get_OH_insert_AppAccounts("Get lookup", EntityFeedChannelID, App_ID, "", "", "", "", "", "", "1", "0", "0", SearchString, PageID, "50");

            }
        } else { }
    });
    $(document).on("click", ".AddAccountDetails", function ()
    {
        var ActionType = "Insert";
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var App_ID = $(this).attr("app_id");
        var AppAccountID = $(this).attr("AppAccountID");
        var Description=$("#AccessDiscriptions").val();
        var AccountNumber = $("#AccountNumber").val();
        var login = $("#AccessLoginName").val();
        var Password = $("#AccessPassword").val();
        var AccessToken = $("#AccessTokens").val();
        var FrequencyInMinutes = $("#FrequencyInMinutes").val();
        var Active = $("#ActiveStatus").prop("checked");
        var ProjectID = "0"; 
        var AppProjectID = "0";
        if (Active == true)
        {
            Active = 1;
        }
        else
        {
            Active = 0;
        }
        if (EntityFeedChannelID == "" || EntityFeedChannelID == undefined || EntityFeedChannelID == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Select Default Company</div></div>' });

        }
        else if (App_ID == "" || App_ID == undefined || App_ID == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Some Thing Wrong</div></div>' });
        }
        else if (login == "" || login == undefined || login == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Enter login</div></div>' });
        }
        else if (Password == "" || Password == undefined || Password == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Enter Password</div></div>' });
        }
        else
        {
            OH_insert_AppAccounts(ActionType, EntityFeedChannelID, App_ID, Description, AccountNumber, login, Password, AccessToken, FrequencyInMinutes, Active, ProjectID, AppProjectID,"0");
        }      
    });
    $(document).on("click", ".DelLookUp", function ()
    {      
        var App_ID = $(this).attr("app_id");
        var ProjectID = $(this).attr("project_id");
        var AppProjectID = $(this).attr("app_projectid");
        $(".ConfirmDelLookup").attr("App_ID", App_ID);
        $(".ConfirmDelLookup").attr("ProjectID", ProjectID);
        $(".ConfirmDelLookup").attr("AppProjectID", AppProjectID);
    });
    $(document).on("click", ".ConfirmDelLookup", function ()
    {
        var ActionType = "Delete lookup";
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var App_ID = $(this).attr("app_id");
        var AppAccountID = $(this).attr("AppAccountID");
        var Description = "";
        var AccountNumber = "";
        var login = "";
        var Password = "";
        var AccessToken = "";
        var FrequencyInMinutes = "";
        var Active = "1";
        var ProjectID = $(this).attr("project_id");
        var AppProjectID = $(this).attr("app_projectid");
        if (EntityFeedChannelID == "" || EntityFeedChannelID == undefined || EntityFeedChannelID == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Select Default Company</div></div>' });

        }
        else if (App_ID == "" || App_ID == undefined || App_ID == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Some Thing Wrong</div></div>' });
        }
        else
        {
            OH_insert_AppAccounts(ActionType, EntityFeedChannelID, App_ID, Description, AccountNumber, login, Password, AccessToken, FrequencyInMinutes, Active, ProjectID, AppProjectID, "0", AppAccountID);
        }
    });
    $(document).on("click", ".AddLooKupDetails", function ()
    {
        var ActionType = "insert lookup";
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var App_ID = $(this).attr("app_id");
        var AppAccountID = $(this).attr("AppAccountID");
        var Description = "";
        var AccountNumber = "";
        var login = "";
        var Password = "";
        var AccessToken = "";
        var FrequencyInMinutes = "";
        var Active = "1";
        var ProjectID = $("#LookUpsProjects").attr("project_id");
        var AppProjectID = $("#AppProjectID").val();
        var AssociateFeedChannelID = $("#AssociateName").attr("FeedChannelID");
        if (AssociateFeedChannelID == "" || AssociateFeedChannelID == undefined) {
            AssociateFeedChannelID = "0";
        }
        if (EntityFeedChannelID == "" || EntityFeedChannelID == undefined || EntityFeedChannelID == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Select Default Company</div></div>' });
        }
        else if (App_ID == "" || App_ID == undefined || App_ID == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Some Thing Wrong</div></div>' });
        }
        else if (ProjectID == "" || ProjectID == undefined || ProjectID == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Select Projects</div></div>' });
        }
        else if (AppProjectID == "" || AppProjectID == undefined || AppProjectID == 0)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">App Project ID / Lead Form No / Post ID / Reference No</div></div>' });
        }
        else
        {
            OH_insert_AppAccounts(ActionType, EntityFeedChannelID, App_ID, Description, AccountNumber, login, Password, AccessToken, FrequencyInMinutes, Active, ProjectID, AppProjectID, AssociateFeedChannelID, AppAccountID);
        }
    });
    function OH_insert_AppAccounts(ActionType, EntityFeedChannelID, App_ID, Description, AccountNumber, login, Password, AccessToken, FrequencyInMinutes, Active, ProjectID, AppProjectID, AssociateFeedChannelID, AppAccountID)
    {
        $.ajax({
            url: "/OxyzenCRM/OH_insert_AppAccounts",
            type: 'GET',
            data:
            {
                ActionType: ActionType,
                EntityFeedChannelID: EntityFeedChannelID,
                App_ID: App_ID,
                Description: Description,
                AccountNumber: AccountNumber,
                login: login,
                Password: Password,
                AccessToken: AccessToken,
                FrequencyInMinutes: FrequencyInMinutes,
                Active: Active,
                ProjectID: ProjectID,
                AppProjectID: AppProjectID,
                AssociateFeedChannelID: AssociateFeedChannelID,
                AppAccountID: AppAccountID
            },
            async: false,
            success: function (response)
            {
                if (ActionType == "Insert")
                {
                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Saved Access Details</div></div>'});
                }
                else if(ActionType == "Active")
                {
                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Actived</div></div>' });
                }
                else if (ActionType == "insert lookup")
                {
                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Saved lookup</div></div>' });
                    ActionType = "Get lookup";
                    Description = "";
                    AccountNumber = "";
                    login = "";
                    Password = "";
                    AccessToken = "";
                    FrequencyInMinutes = "";
                    Active = "";
                    ProjectID = "0";
                    AppProjectID = "0";
                    Get_OH_insert_AppAccounts(ActionType, EntityFeedChannelID, App_ID, Description, AccountNumber, login, Password, AccessToken, FrequencyInMinutes, Active, ProjectID, AppProjectID, "", "1", "50");
                }
                else if (ActionType == "Delete lookup")
                {
                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Delete lookup</div></div>' });
                    ActionType = "Get lookup";
                    Description = "";
                    AccountNumber = "";
                    login = "";
                    Password = "";
                    AccessToken = "";
                    FrequencyInMinutes = "";
                    Active = "";
                    ProjectID = "0";
                    AppProjectID = "0";
                    Get_OH_insert_AppAccounts(ActionType, EntityFeedChannelID, App_ID, Description, AccountNumber, login, Password, AccessToken, FrequencyInMinutes, Active, ProjectID, AppProjectID, "", "1", "50");
                }
            }
        });
    }
    $(document).on("click", ".LookupRealStateDetails", function () {
        $("#AddUpdateLookUpText").html("Add");
    })
    $scope.EditLookupAssociate = function () {
        var Data = this.x;
        $("#LookUpsProjects").val(Data.Name);
        $("#LookUpsProjects").attr("Project_id", Data.Project_Id);
        $("#AppProjectID").val(Data.App_ProjectId);
        $(".AddLooKupDetails").attr("App_ID", Data.App_ID);
        $(".AddLooKupDetails").attr("AppAccountID", Data.AppAccountID);
        if (Data.AssociateFeedChannelID != "0" && Data.AssociateFeedChannelID != undefined) {
            $("#AssociatePic").attr("src", "");
            $("#AssociatePic").attr("src", Data.AssociatePic);
            $("#AssociateName").html(Data.AssociateName);
            $("#AssociateName").attr("FeedChannelID", Data.AssociateFeedChannelID);
        }
        else {
            $("#AssociatePic").attr("src", "/workplace_resfile/images/userphotoicon.jpg");
            $("#AssociateName").attr("FeedChannelID", "0");
            $("#AssociateName").html("Choose Associate name");
        }
        $("#AddUpdateLookUpText").html("Update");
        M.updateTextFields();

    }
    $(document).on("click", ".CloseSettingsPop", function ()
    {
        $("#GrapevineCrmtabs_settings").attr("style","display:none");
        $("#GrapevineCrmtabs_presale").attr("style","display:block");      
    });
    function OH_Get_App_account() {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        $http.get("/OxyzenCRM/OH_Get_App_account?EntityFeedChannelID=" + EntityFeedChannelID).then(function mySuccess(response) {
            $scope.IntegrateData = response.data;
            $.each($scope.IntegrateData, function (i) {
                var Active = $scope.IntegrateData[i].Active;
                if (Active == "True") {
                    $(".AppActiveLever[App_id='" + $scope.IntegrateData[i].App_ID + "']").prop("checked", true);
                }
                else {
                    $(".AppActiveLever[App_id='" + $scope.IntegrateData[i].App_ID + "']").prop("checked", false);
                }
                $(".GetLookUpdetails").attr("AppAccountID", $scope.IntegrateData[i].AppAccountID);
                $(".CreateAccessDetails").attr("AppAccountID", $scope.IntegrateData[i].AppAccountID);
            });
        });
    }
    function ReturnToDateAppAccount(FromDate) {
        var Todate = "";
        var AppID = $("#SyncApp").attr("App_ID");
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/ReturnToDateAppAccount",
            data: { EntityFeedChannelID: EntityFeedChannelID, FromDate: FromDate, AppID: AppID },
            async: false,
            success: function (response) {
                Todate = response;
            }
        });
        return Todate;        
    }
    $scope.OpenForSynced = function () {
        var AppID = this.x.App_id;

        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        $http.get("/OxyzenCRM/OH_Get_App_account?EntityFeedChannelID=" + EntityFeedChannelID).then(function mySuccess(response) {
            $scope.InteData = response.data;
            $.each($scope.InteData, function (i) {
                var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                if ($scope.InteData[i].App_ID == AppID && $scope.InteData[i].EntityFeedChannelID == EntityFeedChannelID) {

                    var Data = $scope.InteData[i];
                    var LastRundateTime = Data.LastRundateTime;
                    var App_Name = Data.App_Name;
                    var ToDateTime = Data.ToDateTime;
                    var LookBackPeriod = Data.LookBackPeriod;
                    if (LastRundateTime == "") {
                        var StartDate = today.toShortFormat();

                        var FormatAmPm = formatAMPM(new Date());
                        StartDate = StartDate + " " + FormatAmPm;
                        $("#SyncApp").attr("EndDate", StartDate);
                        var d = new Date();
                        var month = d.getMonth() + 1;
                        var day = d.getDate();
                        var year = this.getFullYear();
                        d.setDate(d.getDate() - 10);
                        $("#SyncApp").attr("StartDate", d);
                    }
                    else {
                        $("#SyncApp").attr("StartDate", LastRundateTime);
                        $("#SyncApp").attr("EndDate", ToDateTime);
                        if (LastRundateTime != "" && LastRundateTime != undefined) {
                            var SDate = LastRundateTime.split(" ");
                            var EDate = ToDateTime.split(" ");
                            $("#StartDate").val(SDate[0]);
                            $("#EndDate").val(EDate[0]);
                            $("#StartTime").val(EDate[1]);
                            $("#EndTime").val(EDate[1]);
                        }
                        
                    }

                    var App_ID = Data.App_ID;
                    var AppAccountID = Data.AppAccountID;
                    var EntityFeedChannelID = Data.EntityFeedChannelID;
                    var Accesstoken = Data.Accesstoken;
                    var appurl = Data.appurl;
                    var Login = Data.Login;
                    var Password = Data.Password;
                    $("#SyncApp").attr("App_ID", App_ID);
                    $("#SyncApp").attr("AppAccountID", AppAccountID);
                    $("#SyncApp").attr("EntityFeedChannelID", EntityFeedChannelID);
                    $("#SyncApp").attr("Accesstoken", Accesstoken);
                    $("#SyncApp").attr("appurl", appurl);
                    $("#SyncApp").attr("Login", Login);
                    $("#SyncApp").attr("Password", Password);
                    $("#SyncApp").attr("LookBackPeriod", LookBackPeriod);
                    $(".SyncTitle").html(App_Name);
                    $(".SyncType[value='DefaultRange']").prop("checked", true);
                    $(".DateRangeContent").addClass("disabled-content");
                    $("#IntegrationSync").modal("open");
                }

            })
        });

    }
    $(document).on("change", ".SyncType", function () {
        var value = $(this).attr("value");
        if (value == "DateRange") {
            $(".DateRangeContent").removeClass("disabled-content");
            //$(".ToDateDiv").addClass("disabled-content");
            var StartDate = today.toShortFormat();
            var FormatAmPm = formatAMPM(new Date());
            StartDate = StartDate + " " + FormatAmPm;
            var Data = ReturnToDateAppAccount(StartDate);
            var FromDate = Data.LastRundateTime;
            var ToDate = Data.ToDateTime;
            if (ToDate != "") {
                ToDate = ToDate.split("-");
                $("#EndDate").val(ToDate[0]);
                $("#EndTime").val(ToDate[1]);
                $("#StartDate").val(ToDate[0]);
                $("#StartTime").val(ToDate[1]);
            }
            var App_ID = $("#SyncApp").attr("App_ID");
            //if (App_ID == "1") {
                $(".ToDateDiv").removeClass("disabled-content");
            //}
        }
        else {
            $(".DateRangeContent").addClass("disabled-content");
        }
    });
    $(document).on("change", "#StartDate", function () {
        var value = $(this).val();
        var StartTime = $("#StartTime").val();
        var Time = value + " " + StartTime;
        var Data = ReturnToDateAppAccount(Time);
        var ToDate = Data.ToDateTime;
        var FromDate = Data.FromDateTime
        if (ToDate != "") {
            
            ToDate = ToDate.split("-");
            $("#EndDate").val(ToDate[0]);
            $("#EndTime").val(ToDate[1]);

            FromDate = FromDate.split("-");
            $("#StartDate").val(FromDate[0]);
            $("#StartTime").val(FromDate[1]);
        }
    });
    $(document).on("click", "#SyncApp", function () {
        var StartDate = $(this).attr("StartDate");
        var EndDate = $(this).attr("EndDate");
        var Mode = $(".SyncType:checked").attr("value");
        if (Mode == "DateRange") {
            StartDate = $("#StartDate").val();
            EndDate = $("#EndDate").val();
            StartTime = $("#StartTime").val();
            EndTime = $("#EndTime").val();
            StartDate = StartDate + " " + StartTime;
            EndDate = EndDate + " " + EndTime;
        }
        var App_ID = $(this).attr("App_ID");
        var AppAccountID = $(this).attr("AppAccountID");
        var EntityFeedChannelID = $(this).attr("EntityFeedChannelID");
        var Accesstoken = $(this).attr("Accesstoken");
        var appurl = $(this).attr("appurl");
        var Login = $(this).attr("Login");
        var Password = $(this).attr("Password");
        if (App_ID == "8") {
            HousingIntegration(StartDate, EndDate, App_ID, AppAccountID, EntityFeedChannelID, Mode);
        }
        else if (App_ID == "4") {
            FacebookIntegration(StartDate, EndDate, App_ID, AppAccountID, EntityFeedChannelID, Accesstoken, Mode)
        }
        else if (App_ID == "2") {
            MagicBricksIntegration(StartDate, EndDate, App_ID, AppAccountID, EntityFeedChannelID, Accesstoken, appurl, Mode)
        }
        else if (App_ID == "1") {
            AcresIntegration(StartDate, EndDate, App_ID, AppAccountID, EntityFeedChannelID, Login, Password, Mode)
        }
        $(".pageloader").addClass("showloader");
        $("#toast-container").show();
        M.toast({ html: "Inserting leads" }, 1000);
    })
    function HousingIntegration(StartDate, EndDate, App_ID, AppAccountIDHousing, EntityFeedChannelID, Mode) {
        $http.get("/OxyzenCRM/HousingIntegration?StartDate=" + StartDate + "&EndDate=" + EndDate + "&App_ID=" + App_ID + "&AppAccountIDHousing=" + AppAccountIDHousing + "&EntityFeedChannelID=" + EntityFeedChannelID + "&Mode=" + Mode).then(function mySuccess(response) {
            M.toast({ html: "Leads inserted succesfully" }, 1000);
            //$("#toast-container").hide();
            $(".pageloader").removeClass("showloader");
        });
    }
    function FacebookIntegration(StartDate, EndDate, App_ID, AppAccountID, EntityFeedChannelID, Accesstoken, Mode) {
        $http.get("/OxyzenCRM/FacebookIntegration?StartDate=" + StartDate + "&EndDate=" + EndDate + "&App_ID=" + App_ID + "&AppAccountID=" + AppAccountID + "&EntityFeedChannelID=" + EntityFeedChannelID + "&Accesstoken=" + Accesstoken + "&Mode=" + Mode).then(function mySuccess(response) {
            M.toast({ html: "Leads inserted succesfully" }, 1000);
            //$("#toast-container").hide();
            $(".pageloader").removeClass("showloader");
        });
    }
    function MagicBricksIntegration(StartDate, EndDate, App_ID, AppAccountID, EntityFeedChannelID, Accesstoken, appurl, Mode) {
        $http.get("/OxyzenCRM/MagicBricksIntegration?StartDate=" + StartDate + "&EndDate=" + EndDate + "&App_ID=" + App_ID + "&AppAccountID=" + AppAccountID + "&EntityFeedChannelID=" + EntityFeedChannelID + "&Accesstoken=" + Accesstoken + "&appurl=" + appurl + "&Mode=" + Mode).then(function mySuccess(response) {
            M.toast({ html: "Leads inserted succesfully" }, 1000);
            //$("#toast-container").hide();
            $(".pageloader").removeClass("showloader");
        });
    }
    function AcresIntegration(StartDate, EndDate, App_ID, AppAccountID, EntityFeedChannelID, Login, Password, Mode) {
        $http.get("/OxyzenCRM/AcresIntegration?StartDate=" + StartDate + "&EndDate=" + EndDate + "&App_ID=" + App_ID + "&AppAccountID=" + AppAccountID + "&EntityFeedChannelID=" + EntityFeedChannelID + "&Login=" + Login + "&Password=" + Password + "&Mode=" + Mode).then(function mySuccess(response) {
            if (response.Data == "Please try after sometime!Limit On Maximum Number Of Requests Exceeded") {
                var msg = response.Data;
                M.toast({ html: msg }, 1000);
            }
            else {
                M.toast({ html: "Leads inserted succesfully" }, 1000);
            }
            
            //$("#toast-container").hide();
            $(".pageloader").removeClass("showloader");
        });
    }
  
    $(document).on("click", ".GetAllBusiness", function (e) {
            GetAllBusinessSearch("", "1", "20");
        
    });
    $(document).on("keyup", "#SearchBusinessText", function (e) {
        var SearchString = $(this).val();
        var PageID = $scope.EntityCompList.PageID;
        if (SearchString.length > 3) {
            GetAllBusinessSearch(SearchString, PageID, "20");
        }
    });
    $("#AllBusiness").scroll(function (e) {
        var windowheight = $(this).height();
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $(this).scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageID = $scope.EntityCompList.PageID;
            PageID = parseInt(PageID) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                var SearchString = $("#SearchBusinessText").val();
                GetAllBusinessSearch(SearchString, PageID, "20");

            }
        } else { }
    });
    function GetAllBusinessSearch(SearchString, PageID, PageSize) {
        $http.get("/workplace/GetAllBusiness?SearchString=" + SearchString + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (PageID == "1") {
                $scope.EntityCompList = response.data;
                $scope.EntityCompList.PageID = response.data.PageID;
            }
            else {
                $scope.EntityCompList._List_EntityList = $scope.EntityCompList._List_EntityList.concat(response.data._List_EntityList);
                $scope.EntityCompList.PageID = $scope.EntityCompList.PageID.concat(response.data.PageID);
            }
        });
    }
    $(document).on("click", ".selectentitytype", function (e) {

        var EntityFeedChannelID = $(this).attr("EntityFeedChannelID");
        if ($scope.EntryMode == "Direct Mode") {
            $scope.LogUserDetail.EntityFeedChannelID = EntityFeedChannelID;

            $.ajax({
                type: "GET",
                url: "/workplace/SetEntityType",
                data: { EntityFeedChannelID: EntityFeedChannelID },
                async: false,
                success: function (response) {
                    //$.ajax({
                    //    url: "/workplace/crm_feed_Get_FeedChannel_Details",
                    //    type: 'GET',
                    //    data: { EntityFeedChannelID: EntityFeedChannelID },
                    //    async: true,
                    //    success: function (response) {
                    //        if (response != undefined && response.length > 0) {
                    //            $("#CompanyLogo").attr("src", response[0].Logo);
                    //            $("#CompanyName").html(response[0].Title);
                    //        }

                    //    }
                    //});
                    //$(".SelfSetEntity").attr("EntityFeedChannelID", EntityFeedChannelID);
                    $(".linkboardtabs>div[id]").css({ "display": "none", "overflow-y": "", "height": "" });
                    crm_update_feed_user_preferences("", "0", "0", "0", "0", "0", "0", "0", "0", "0", EntityFeedChannelID);
                    window.location.reload();
                }
            });
        }
        else {
            $scope.AgencyFeedChannelID = EntityFeedChannelID;
            var Data = GetUserName($scope.AgencyFeedChannelID);
            $("#CompanyLogo").attr("src", Data.Logo);
            $("#CompanyName").html(Data.Title);
            $scope.main_model.Lead_Project_Agency = GetUserName($scope.AgencyFeedChannelID).full_name;
            $scope.main_model.Lead_Project_Agency_FeedChannelID = $scope.AgencyFeedChannelID;
        }
        e.stopImmediatePropagation();
    });
    function crm_update_feed_user_preferences(FeedByID, LastUsedMediaButtonID, LastUsedActivityButtonID, LastUsedListingButtonID, LastUsedListingCategoryID, LastUsedListingTopicID, LastUsedVisibilityID, UpdateAudio, AudioStatus, LastUsedNewsViewTypeID, LastUsedEntityFeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_user_preferences",
            data: {
                FeedByID: FeedByID,
                LastUsedMediaButtonID: LastUsedMediaButtonID,
                LastUsedActivityButtonID: LastUsedActivityButtonID,
                LastUsedListingButtonID: LastUsedListingButtonID,
                LastUsedListingCategoryID: LastUsedListingCategoryID,
                LastUsedListingTopicID: LastUsedListingTopicID,
                LastUsedVisibilityID: LastUsedVisibilityID,
                UpdateAudio: UpdateAudio,
                AudioStatus: AudioStatus,
                LastUsedNewsViewTypeID: LastUsedNewsViewTypeID, LastUsedEntityFeedChannelID: LastUsedEntityFeedChannelID
            },
            async: false,
            success: function () {

            }
        })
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
                   
                    if (msg == "No Name") {
                        Saveusersignin();
                    }
                    else {
                        M.toast({ html: "Otp verification successful." }, 1000);
                        $("#UserLoginPopup").modal("close");
                        var islogin = response.islogin;
                        window.location.reload();                        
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
    function crm_feed_Get_FeedChannel_Details(EntityFeedChannelID) {
        $.ajax({
            url: "/workplace/crm_feed_Get_FeedChannel_Details",
            type: 'GET',
            data: { EntityFeedChannelID: EntityFeedChannelID },
            async: true,
            success: function (response) {
                if (response != undefined && response.length > 0) {
                    $("#CompanyLogo").attr("src", response[0].Logo);
                    $("#CompanyName").html(response[0].Title);
                }

            }
        });
    }
    $scope.GetUserSavedPreferencesJson = function () {
        $http.get("/workplace/GetUserSavedPreferencesJson").then(function (response) {
            $scope.UserSavedPreferences = response.data;
            var EntityFeedChannelID = $scope.UserSavedPreferences.LastUsedEntityFeedChannelID;
            var EntityFeedChannelID = $scope.UserSavedPreferences.LastUsedEntityFeedChannelID;
            crm_feed_Get_FeedChannel_Details(EntityFeedChannelID);
        })
    }
    $scope.GetUserSavedPreferencesJson();

    $scope.bind_CountryCode = function (Mode) {
        LeadIndexFactory.bind_CountryCode().then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result);
            $scope.CountryCode_Items = obj;
            setTimeout(function () {
                $(".updateleads_select").formSelect();
                M.updateTextFields();
                if (Mode == "TagsCust") {
                    $scope.main_model.CountryCode = "+91";
                    $("#TagCountryCode").find("option[value='" + $scope.main_model.CountryCode + "']").attr("selected", "selected");
                }
            }, 1000);

        })
    }
    $scope.Set_CountryCode = function () {
        $scope.main_model.CountryCode = this.x.country_id;
    }
    function ProfileCompanyAdd(CompanyID) {
        $.ajax({
            type: "GET",
            url: "/web/ProfileCompanyAdd",
            data: {
                CompanyID: CompanyID,
            },
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#ProfileCompany").html(result);
                setTimeout(function () {
                    //$("#txtCompanytypeId").formSelect();
                    //$("#txtTaxStatusID").formSelect();
                    $("#ExecutiveCompanyAddressID").formSelect();
                    basicModal($("#ProfileCompany").find(".modal"));
                    $("#presale_dashboard").show();
                }, 1000);
            }
        })
    };
    ProfileCompanyAdd(0);
    
    $scope.btnInsertLoanTask = function () {
        var BookingID = $scope.Selected_Booking_Project_Bookings.bookingid;
        LeadIndexFactory.re_insert_salesbooking_loan_management(BookingID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result);

        });
    }
    $scope.btnInsertBookingAccounts = function () {
        var BookingID = $scope.Selected_Booking_Project_Bookings.bookingid;
        LeadIndexFactory.re_insert_salesbooking_accounting(BookingID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result);
            
        });
    }

    $scope.openPaymentStatus = function () {
        var PaymentStatusID = this.x.paymentstatusid;
        $scope.main_model.BookingPaymentID = this.x.paymentid;
        LeadIndexFactory.ode_get_PaymentStatus(0).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result);
            $scope.PaymentStatus = obj;
            if (PaymentStatusID) {
                setTimeout(function run() {
                    $(".cbpaymentStatus").prop("checked", false);
                    $(".cbpaymentStatus[PaymentStatusID='" + PaymentStatusID + "']").prop("checked", true);
                }, 1000)
            }
            
        });
        $("#Payment_Status").modal("open");
    }
    $scope.UpdatePaymentStatus = function () {
        var bookingid = $scope.Selected_Booking_Project_Bookings.bookingid;
        var ActionType = "Update Status";
        $scope.main_model.PaymentStatusID = this.x.paymentstatusid;
        $scope.re_insert_Booking_Paymentrecipt(ActionType, bookingid);
    }
    $scope.MainDis = [];
    $scope.GetSTR_Dis = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        $scope.crm_insert_SalesTeamRevenue_Distribution("Get", EntityFeedChannelID, "0", "0", "0");
        $scope.crm_insert_SalesTeamRevenue_Distribution("Get Application Roles", "0", "0", "0", "0");
        $scope.ClearStrDis();
    }
    $scope.ClearStrDis = function () {
        $(".CommissionRoleName,.ApplicationName").html("Select");
        $("#STRDis_ApplicationID,#STRDis_CommissionRoleID").find("option[value='0']").attr("selected", "selected");
        $("#PercentageShare").val("0");
    }
    $scope.SaveSTR_Dis = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        //var PartnerRevenue = $scope.MainDis.PartnerRevenue;
        //var PreSalesAssociateRevenue = $scope.MainDis.PreSalesAssociateRevenue;
        //var PostSalesAssociateRevenue = $scope.MainDis.PostSalesAssociateRevenue;
        //var SalesAssociateRevenue = $scope.MainDis.SalesAssociateRevenue;
        //var AdjustExpenses = $("#AdjustExpenses").prop("checked") == true ? 1 : 0;
        //var CalculationCycle = $("#CalculationCycle").val();
        //if (!CalculationCycle) {
        //    CalculationCycle = "1";
        //}
        var ApplicationID = $("#STRDis_ApplicationID").val();
        var CommissionRoleID = $("#STRDis_CommissionRoleID").val();
        var PercentageShare = $("#PercentageShare").val();
        $scope.crm_insert_SalesTeamRevenue_Distribution("Insert", EntityFeedChannelID, ApplicationID, CommissionRoleID, PercentageShare);
        $scope.ClearStrDis();
    }
    $scope.DeleteSTR_Dis = function () {
        $scope.DataToDelete = {};
        var Data = this.y;
        $scope.DataToDelete.Mode = "STR_Dis";
        $scope.DataToDelete.EntityFeedChannelID = Data.entityfeedchannelid;
        $scope.DataToDelete.ApplicationID = Data.applicationid;
        $scope.DataToDelete.CommissionRoleID = Data.commissionroleid;
    }
    $scope.crm_insert_SalesTeamRevenue_Distribution = function (ActionType, EntityFeedChannelID, ApplicationID, CommissionRoleID, PercentageShare) {
        LeadIndexFactory.crm_insert_SalesTeamRevenue_Distribution(ActionType, EntityFeedChannelID, ApplicationID, CommissionRoleID, PercentageShare).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result);
                if (ActionType == "Insert") {
                    $scope.crm_insert_SalesTeamRevenue_Distribution("Get", EntityFeedChannelID, "0", "0", "0");
                }
                else if (ActionType == "Get") {
                    $scope.STRDis_List = obj;
                    //$scope.MainDis.PartnerRevenue = obj[0].partnerrevenue;
                    //$scope.MainDis.PreSalesAssociateRevenue = obj[0].presalesassociaterevenue;
                    //$scope.MainDis.PostSalesAssociateRevenue = obj[0].postsalesassociaterevenue;
                    //$scope.MainDis.SalesAssociateRevenue = obj[0].salesassociaterevenue;
                    //$scope.MainDis.AdjustExpenses = obj[0].adjustexpenses;
                    //$scope.MainDis.CalculationCycle = obj[0].calculationcycle;
                    //$scope.MainDis.CalculationCycleName = obj[0].calculationcyclename;
                }
                else if (ActionType == "Get Application Roles") {
                    $scope.ApplicationRoles = obj;
                }
        });
    }
    $scope.GetSTR_Share = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        $scope.crm_insert_SalesTeamRevenue_Share("Get", EntityFeedChannelID, "0", "0", "0", "0","");
        $scope.ClearStrShare();
    }
    $scope.SaveSTR_Share = function () {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var WorkteamID = $scope.WorkteamID;
        var WorkteamConfigID = $("#WorkteamConfigID").val();
        var SalesTeamRevenueShare = $scope.SalesTeamRevenueShare;
        var IncludeCPCommission = $("#IncludeCPCommission").prop("checked") == true ? 1 : 0;
        var CalculationCycle = $("#Share_CalculationCycle").val();
        $scope.crm_insert_SalesTeamRevenue_Share("Insert", EntityFeedChannelID, WorkteamID, WorkteamConfigID, SalesTeamRevenueShare, IncludeCPCommission, CalculationCycle);
        $scope.ClearStrShare();
    }
    $scope.Delete_STR_Share = function () {
        $scope.DataToDelete = {};
        var Data = this.x;
        $scope.DataToDelete.Mode = "STR_Share";
        $scope.DataToDelete.EntityFeedChannelID = Data.entityfeedchannelid;
        $scope.DataToDelete.WorkteamID = Data.workteamid;
        $scope.DataToDelete.WorkteamConfigID = Data.workteamconfigid;
    }
    $scope.crm_insert_SalesTeamRevenue_Share = function (ActionType, EntityFeedChannelID, WorkteamID, WorkteamConfigID, SalesTeamRevenueShare, IncludeCPCommission, CalculationCycle) {
        LeadIndexFactory.crm_insert_SalesTeamRevenue_Share(ActionType, EntityFeedChannelID, WorkteamID, WorkteamConfigID, SalesTeamRevenueShare, IncludeCPCommission, CalculationCycle).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result);
            if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.crm_insert_SalesTeamRevenue_Share("Get", EntityFeedChannelID, "0", "0", "0", "0","");                    
                }
                else if (ActionType == "Get") {
                    $scope.STR_ShareList = obj;
                }
            });
    }
    $scope.ClearStrShare = function () {
        $scope.STRShare_Name = "Select";
        $scope.STRShare_Logo = "/workplace_resfile/images/transparent_img.png";
        $scope.WorkteamID = 0;
        $(".WorkteamConfigName").html("Select");
        $("#WorkteamConfigID").find("option[value='0']").attr("selected", "selected");

    }
    $scope.Select_WorkTeam = function () {
        var obj = this.x;
        $scope.WorkteamID = obj.FeedChannelParticipantGroupID;
        $scope.STRShare_Name = obj.FeedChannelTitle;
        $scope.STRShare_Logo = obj.FeedChannelLogo;
        $scope.Get_crm_insert_Feed_Workteam("Get Spaces",$scope.WorkteamID);
        $scope.Get_crm_insert_Feed_Workteam("Get",$scope.WorkteamID);
    }
    $scope.GetWorkTeams = function () {
        $scope.crm_get_feed_groups("9", "Your Work Teams", "0", "0", "");
    }
    $(document).on("keyup", ".WorkTeamSearchText", function () {
        var value = $(this).val();
        if (value.length > 3) {
            $scope.crm_get_feed_groups("9", "Your Work Teams", "0", "0", value);
        }
    });
    $scope.crm_get_feed_groups = function (FeedChannelParticipantTypeID, grouptab, CommunityGroupTypeID, AdminRoleOnly, SearchString) {
        LeadIndexFactory.crm_get_feed_groups(FeedChannelParticipantTypeID, grouptab, CommunityGroupTypeID, AdminRoleOnly, SearchString).then(function mySuccess(response) {
            $scope.WorkTeam_List = response._Feed_Channel_List_Created;
            //$.parseJSON(response.ActionResult.result);
                
                    //$scope.WorkTeam_List = obj;
            });
    }
    $scope.Get_crm_insert_Feed_Workteam = function (ActionType, WorkteamID, ProjectID, EntityFeedChannelID) {
        if (!ProjectID) {
            ProjectID = "0";
        }
        if (!EntityFeedChannelID) {
            EntityFeedChannelID = "0";
        }
        $http.get("/workplace/Get_crm_insert_Feed_Workteam?ActionType=" + ActionType + "&WorkteamID=" + WorkteamID + "&ProjectID=" + ProjectID + "&EntityFeedChannelID=" + EntityFeedChannelID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result);
            if (ActionType =="Get Spaces") {
                $scope.WorkteamConfig_List = obj;
            }
            else if (ActionType == "Get") {
                $scope.WorkteamData = obj;
                if (ProjectID == "0") {
                    if (obj.length > 0) {
                        $scope.main_model.Lead_Project_ID = $scope.WorkteamData[0].projectid;
                    }
                    else {
                        $scope.main_model.Lead_Project_ID = 0;
                    }
                }
                else {
                    if (obj.length > 0) {
                        $scope.WorkteamID_Tag = $scope.WorkteamData[0].workteamid;
                    }
                    else {
                        $scope.WorkteamID_Tag = 0;
                    }
                }
            }
        });
    }
    $scope.GetPayOutStru = function () {
        var EntityFeedChannelID = $scope.main_model.Lead_Project_Agency_FeedChannelID;
        var CommissionDirection = "-1";
        $scope.crm_insert_sales_commission("get project Commision", EntityFeedChannelID, "0", "", "", "", "", "",
            "0", "", "", "", "0", "0", "0", $scope.WorkteamID_Tag, "", CommissionDirection, "", "", "0");
    }
    
});

app.factory('LeadIndexFactory', function ($http, $timeout, $q)
{
    return {
        GetProjectLead: function (applicant_id, search, leadtagvalue, date, date1, associate_id, project_typeid, locality_id, campaignId, mediaid,
        source, agency, developer, city_id, PeriodType, EntityFeedChannelID, AssociateFeedChannelID, PageID, PageSize, LoginFeedChannelID,
            PipelineThreshold1, PipelineThreshold2, StageID, StatusID, AgencyFeedChannelID, AgencyContactFeedChannelID ) {
            var deferred = $q.defer();

            var dataValue = JSON.stringify({'search': search, 'leadtagvalue': leadtagvalue, 'date': date, 'date1': date1,
                'associate_id': associate_id, 'campaignId': campaignId, 'mediaid': mediaid,
                'source': source, 'EntityFeedChannelID': EntityFeedChannelID,
                'AssociateFeedChannelID': AssociateFeedChannelID, 'PageID': PageID, 'PageSize': PageSize, 'LoginFeedChannelID': LoginFeedChannelID,
                'PipelineThreshold1': PipelineThreshold1, 'PipelineThreshold2': PipelineThreshold2, 'StageID': StageID, 'StatusID': StatusID, 'AgencyFeedChannelID': AgencyFeedChannelID,
                'AgencyContactFeedChannelID': AgencyContactFeedChannelID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/GetProjectLead', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        GetAllleadschild: function (status, Leadtagvalue, search_text, PageID, date, associateID, date1, stage,
            CampaignID, MediaID, Source, city_id, PageSize, AssociateFeedChannelID, applicant_id, agencyID,
            developerID, EntityFeedChannelID, LoginFeedChannelID, PipelineThreshold1, PipelineThreshold2,
            StatusID, StageID, LeadThreadID, AgencyFeedChannelID, AgencyContactFeedChannelID) {


            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'status': status, 'Leadtagvalue': Leadtagvalue, 'search_text': search_text, 'PageID': PageID, 'date': date,
                'associateID': associateID, 'date1': date1, 'stage': stage, 'CampaignID': CampaignID, 'MediaID': MediaID,
                'Source': Source, 'city_id': city_id, 'PageSize': PageSize, 'AssociateFeedChannelID': AssociateFeedChannelID,
                'applicant_id': applicant_id, 'agencyID': agencyID, 'developerID': developerID, 'EntityFeedChannelID': EntityFeedChannelID,
                'LoginFeedChannelID': LoginFeedChannelID, 'PipelineThreshold1': PipelineThreshold1, 'PipelineThreshold2': PipelineThreshold2,
                'StatusID': StatusID, 'StageID': StageID, 'LeadThreadID': LeadThreadID, 'AgencyFeedChannelID': AgencyFeedChannelID,
                'AgencyContactFeedChannelID': AgencyContactFeedChannelID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/GetAllleadschild', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },

        ShowChannels: function () {
            var deferred = $q.defer();
            var dataValue = '';
            $http({ method: 'POST', url: '/OxyzenCRM/ShowChannels', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        RE_getMediaType: function (EntityFeedChannelID,applicant_id) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'EntityFeedChannelID':EntityFeedChannelID,'applicant_id': applicant_id });
            $http({ method: 'POST', url: '/OxyzenCRM/RE_getMediaType', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Crm_ShowInactiveReason: function (LeadThreadID, WebsiteID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'LeadThreadID': LeadThreadID, 'WebsiteID': WebsiteID });
            $http({ method: 'POST', url: '/OxyzenCRM/Crm_ShowInactiveReason', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Crm_InactiveReason: function () {
            var deferred = $q.defer();
            var dataValue = '';
            $http({ method: 'POST', url: '/OxyzenCRM/Crm_InactiveReason', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        ShowProjects: function () {
            var deferred = $q.defer();
            var dataValue = '';
            $http({ method: 'POST', url: '/OxyzenCRM/ShowProjects', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        OH_get_projects: function (ProjectName, PageID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ProjectName': ProjectName, 'PageID': PageID });
            $http({ method: 'POST', url: '/workplace/OH_get_projects', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        ShowAssociateDetails: function (project_id, EntityFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'project_id': project_id, 'EntityFeedChannelID': EntityFeedChannelID });
            $http({ method: 'POST', url: '/OxyzenCRM/ShowAssociateDetails', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_get_workteam_members: function (project_id, EntityFeedChannelID, WorkteamID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'project_id': project_id, 'EntityFeedChannelID': EntityFeedChannelID, 'WorkteamID': WorkteamID });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_get_workteam_members', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        ForLeadAssociate: function (project_id, EntityFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'project_id': project_id, 'EntityFeedChannelID': EntityFeedChannelID });
            $http({ method: 'POST', url: '/OxyzenCRM/ForLeadAssociate', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_get_lead_thread_status: function (AutoID, Color) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'AutoID': AutoID, 'Color': Color });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_get_lead_thread_status', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        UpdateStatus: function (threadID, ThreadStatusID, Targetdate, WhyInactive, InactiveReasonID) {
            var deferred = $q.defer();
            
            var dataValue = JSON.stringify({  'threadID':threadID,  'ThreadStatusID':ThreadStatusID,  'Targetdate':Targetdate,  'WhyInactive':WhyInactive,  'InactiveReasonID':InactiveReasonID});
            $http({ method: 'POST', url: '/OxyzenCRM/UpdateStatus', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Re_crm_lead_thread_stage: function (leadthreadid) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'leadthreadid': leadthreadid });
            $http({ method: 'POST', url: '/OxyzenCRM/Re_crm_lead_thread_stage', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_updateleadstage: function (threadstageid,  Targetconversiondate,  Leadthreadid) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'threadstageid':threadstageid, 'Targetconversiondate':Targetconversiondate, 'Leadthreadid':Leadthreadid });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_updateleadstage', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_get_Campaign: function (CampaignID, FeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'CampaignID': CampaignID, 'FeedChannelID': FeedChannelID});
            $http({ method: 'POST', url: '/OxyzenCRM/crm_get_Campaign', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_get_LeadThread_Tag_OptionList: function ( EntityFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'EntityFeedChannelID': EntityFeedChannelID });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_get_LeadThread_Tag_OptionList', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_get_LeadThreadTagType: function (EntityFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'EntityFeedChannelID': EntityFeedChannelID });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_get_LeadThreadTagType', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_insertLeadThreadTagdata: function (LeadThreadID, EntityFeedChannelID, LeadThreadTagTypeID, LeadThreadTagValue) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'LeadThreadID': LeadThreadID, 'EntityFeedChannelID': EntityFeedChannelID, 'LeadThreadTagTypeID': LeadThreadTagTypeID, 'LeadThreadTagValue': LeadThreadTagValue });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_insertLeadThreadTagdata', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_update_DisplayFormDetail: function (LeadThreadID, WebsiteID, CampaignID,
                SalesChannelID, MediaTypeID, project_id, Associate_ID,
                salutation, fname, mname, lname,Full_Name,
                email, mobile, country_code, MediaID, Source, AgencyFeedChannelID, AgencyContactFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'LeadThreadID': LeadThreadID, 'WebsiteID': WebsiteID, 'CampaignID': CampaignID,
                'SalesChannelID': SalesChannelID, 'MediaTypeID': MediaTypeID, 'project_id': project_id, 'Associate_ID': Associate_ID,
                'salutation': salutation, 'fname': fname, 'mname': mname, 'lname': lname,'Full_Name':Full_Name,
                'email': email, 'mobile': mobile, 'country_code': country_code, 'MediaID': MediaID, 'Source': Source,
                'AgencyFeedChannelID': AgencyFeedChannelID, 'AgencyContactFeedChannelID': AgencyContactFeedChannelID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_update_DisplayFormDetail', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        AddLeadManual: function ( WebsiteID,  project_id,  Salutation,  FirstName,  LastName,  Email,  country_code,
            Mobile, Tagtypedata, SalesChannelID, MediaTypeID, AssociateFeedChannelID, Source, MediaID, EntityFeedChannelID, AgencyFeedChannelID, AgencyContactFeedChanelID)
        {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'WebsiteID': WebsiteID, 'project_id': project_id, 'Salutation': Salutation,
                'FirstName': FirstName, 'LastName': LastName, 'Email': Email, 'country_code': country_code,
                'Mobile': Mobile, 'Tagtypedata': Tagtypedata, 'SalesChannelID': SalesChannelID, 'MediaTypeID': MediaTypeID, 'AssociateFeedChannelID': AssociateFeedChannelID,
                'Source': Source, 'MediaID': MediaID, 'EntityFeedChannelID': EntityFeedChannelID, 'AgencyFeedChannelID': AgencyFeedChannelID, 'AgencyContactFeedChanelID': AgencyContactFeedChanelID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/AddLeadManual', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        CRM_LEAD_Reassign: function (WebsiteID, LeadThreadID, NewTagTypeID, NewTagValueID, AssociateID, AgencyFor, Developer_id, Agency_id, EntityFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'EntityFeedChannelID': EntityFeedChannelID,'WebsiteID': WebsiteID, 'LeadThreadID': LeadThreadID, 'NewTagTypeID': NewTagTypeID, 'NewTagValueID': NewTagValueID, 'AssociateID': AssociateID, 'AgencyFor': AgencyFor, 'Developer_id': Developer_id, 'Agency_id': Agency_id });
            $http({ method: 'POST', url: '/OxyzenCRM/CRM_LEAD_Reassign', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_showLeadThreadTagType: function (LeadThreadID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'LeadThreadID': LeadThreadID});
            $http({ method: 'POST', url: '/OxyzenCRM/crm_showLeadThreadTagType', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        get_LoginUser_detail: function (FeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'FeedChannelID': FeedChannelID });
            $http({ method: 'POST', url: '/OxyzenCRM/get_LoginUser_detail', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        GetAllAlbums: function (AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'FeedChannelID': FeedChannelID, 'AlbumID': AlbumID, 'Uploads': Uploads, 'AlbumMode': AlbumMode, 'AlbumName': AlbumName, 'AlbumTypeID': AlbumTypeID, 'PageID': PageID, 'PageSize': PageSize, 'SearchString': SearchString, 'IncludePublicAlbum': IncludePublicAlbum, 'ExcludeMediaAlbum': ExcludeMediaAlbum});
            $http({ method: 'POST', url: '/workplace/GetAllAlbums', data: dataValue, async: false }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_Get_FilterValuesOxyzen: function (EntityFeedChannelID, applicant_id) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'EntityFeedChannelID': EntityFeedChannelID, 'applicant_id': applicant_id });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_Get_FilterValuesOxyzen', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        ShowLists: function (EntityFeedChannelID, Applicant_ID, PageID, PageSize, SearchText) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'Applicant_ID': Applicant_ID, 'EntityFeedChannelID': EntityFeedChannelID,
                'PageID': PageID, 'PageSize': PageSize, 'SearchText': SearchText
            });
            $http({ method: 'POST', url: '/OxyzenCRM/ShowLists', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        CreateListname: function (NameDescription, ListCreatorID, ListSourceID, SourceText, FileName, EntityFeedChannelID, ListNameID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'NameDescription': NameDescription, 'ListCreatorID': ListCreatorID, 'ListSourceID': ListSourceID,
                'SourceText':SourceText,'FileName':FileName,
                'EntityFeedChannelID': EntityFeedChannelID, 'ListNameID': ListNameID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/CreateListname', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        CreateListQuery: function (ListNameID,  FilterName,  Filtervalue1, Filtervalue2) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ListNameID': ListNameID, 'FilterName': FilterName, 'Filtervalue1': Filtervalue1, 'Filtervalue2': Filtervalue2 });
            $http({ method: 'POST', url: '/OxyzenCRM/CreateListQuery', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_insert_ListMembers: function (ListNameID,ClearPreviousData) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ListNameID': ListNameID, 'ClearPreviousData ': ClearPreviousData });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_ListMembers', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        GetCampaign_purpose: function () {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ });
            $http({ method: 'POST', url: '/OxyzenCRM/GetCampaign_purpose', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Crm_GetActivitySubtype: function () {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({});
            $http({ method: 'POST', url: '/OxyzenCRM/Crm_GetActivitySubtype', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Crm_ShowAssociateProjectsTargets: function (EntityFeedChannelID, Applicant_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'EntityFeedChannelID': EntityFeedChannelID, 'Applicant_ID': Applicant_ID });
            $http({ method: 'POST', url: '/OxyzenCRM/Crm_ShowAssociateProjectsTargets', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        CreateActivityCampaign: function (EntityFeedChannelID, CampaignDescription, ListCampaignPurpose_Id,
             CampaignStatus_ID, Fromdate, todate, TargetTagValues, 
            TargetActivitySubtype, CampaignCreatorID, ListNameID, ListCampaignID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'EntityFeedChannelID': EntityFeedChannelID, 'CampaignDescription': CampaignDescription, 'ListCampaignPurpose_Id': ListCampaignPurpose_Id,
                'CampaignStatus_ID': CampaignStatus_ID, 'Fromdate': Fromdate, 'todate': todate, 'TargetTagValues': TargetTagValues,
                'TargetActivitySubtype': TargetActivitySubtype, 'CampaignCreatorID': CampaignCreatorID, 'ListNameID': ListNameID, 'ListCampaignID':ListCampaignID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/CreateActivityCampaign', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Crm_Get_List_Campaigns: function (EntityFeedChannelID, Applicant_ID, ListID, SearchString) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'EntityFeedChannelID': EntityFeedChannelID, 'Applicant_ID': Applicant_ID, 'ListID': ListID, 'SearchString': SearchString });
            $http({ method: 'POST', url: '/OxyzenCRM/Crm_Get_List_Campaigns', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Crm_ShowAssociateTelecallers: function (EntityFeedChannelID, LoginFeedChannelID,SearchString) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'EntityFeedChannelID': EntityFeedChannelID, 'LoginFeedChannelID': LoginFeedChannelID, 'SearchString': SearchString });
            $http({ method: 'POST', url: '/OxyzenCRM/Crm_ShowAssociateTelecallers', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Insert_Update_Crm_ListCampaignAssignment: function (EntityFeedChannelID, ListCampaignID, loggedInUserID, InsertDeleteFlag, TelecallerID, Active) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'EntityFeedChannelID': EntityFeedChannelID, 'ListCampaignID': ListCampaignID
                , 'loggedInUserID': loggedInUserID, 'InsertDeleteFlag': InsertDeleteFlag, 'TelecallerID': TelecallerID, 'Active':Active
            });
            $http({ method: 'POST', url: '/OxyzenCRM/Insert_Update_Crm_ListCampaignAssignment', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_get_list_Campaign_assignments: function (ListCampaignID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ListCampaignID': ListCampaignID });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_get_list_Campaign_assignments', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_getListNextCallRecord: function (ListCampaignID, TeleCallerID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ListCampaignID': ListCampaignID, 'TeleCallerID': TeleCallerID });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_getListNextCallRecord', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Update_crm_calllog: function (CallLogID,ActionID,VoiceFile,Comments, NextDateTime) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'CallLogID': CallLogID, 'ActionID': ActionID, 'VoiceFile': VoiceFile, 'Comments': Comments, 'NextDateTime': NextDateTime });
            $http({ method: 'POST', url: '/OxyzenCRM/Update_crm_calllog', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Spinnercrm_ListAction: function (ActionOn) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ActionOn': ActionOn });
            $http({ method: 'POST', url: '/OxyzenCRM/Spinnercrm_ListAction', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Crm_find_list_campaign: function (ListCampaignID, searchtext, EntityFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ListCampaignID': ListCampaignID, 'searchtext': searchtext, 'EntityFeedChannelID': EntityFeedChannelID });
            $http({ method: 'POST', url: '/OxyzenCRM/Crm_find_list_campaign', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_show_ListCampaign_Analysis: function (ListCampaignID, LevelNo, TeleCallerID, ActionID, CallLogiD) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ListCampaignID': ListCampaignID, 'LevelNo': LevelNo,
                'TeleCallerID': TeleCallerID, 'ActionID': ActionID, 'CallLogiD': CallLogiD
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_show_ListCampaign_Analysis', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_show_knowledgebase: function (Leadthreadid) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'Leadthreadid': Leadthreadid });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_show_knowledgebase', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_show_knowledgebaseoverall: function (ProjectID, ID, KnowledgeBaseID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ProjectID': ProjectID, 'ID': ID, 'KnowledgeBaseID': KnowledgeBaseID });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_show_knowledgebaseoverall', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Show_crm_projectPipeline: function (date, date1, Leadtagvalue, associateID,
                 projecttypeID, stage, status, City_ID, Locality_Id, CampaignId, Mediaid, Source, search,
                 PipelineThreshold1, PipelineThreshold2,LoginFeedChannelID, EntityFeedChannelID, AssociateFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'date': date, 'date1': date1, 'Leadtagvalue': Leadtagvalue, 'associateID': associateID,
                'projecttypeID': projecttypeID, 'stage': stage, 'status': status, 'City_ID': City_ID, 'Locality_Id': Locality_Id, 'CampaignId': CampaignId,
                'Mediaid': Mediaid, 'Source': Source, 'search': search,'PipelineThreshold1': PipelineThreshold1, 'PipelineThreshold2':PipelineThreshold2,
                'LoginFeedChannelID': LoginFeedChannelID, 'EntityFeedChannelID': EntityFeedChannelID, 'AssociateFeedChannelID':AssociateFeedChannelID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/Show_crm_projectPipeline', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        ShowQuotes: function (LeadThreadID, QuoteID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'LeadThreadID': LeadThreadID, 'QuoteID': QuoteID });
            $http({ method: 'POST', url: '/OxyzenCRM/ShowQuotes', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        buildingname: function (project_id) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'project_id': project_id });
            $http({ method: 'POST', url: '/OxyzenCRM/buildingname', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        inventorywithgenerate_bind: function (project_id, Building_Id) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'project_id': project_id, 'Building_Id': Building_Id });
            $http({ method: 'POST', url: '/OxyzenCRM/inventorywithgenerate_bind', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        PLCRate_ApplicableArea: function () {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ });
            $http({ method: 'POST', url: '/OxyzenCRM/PLCRate_ApplicableArea', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Crm_ShowArea_Rate: function (project_id, Inventory_ID, Project_config_ID, areatypeid) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'project_id': project_id, 'Inventory_ID': Inventory_ID, 'Project_config_ID': Project_config_ID, 'areatypeid': areatypeid });
            $http({ method: 'POST', url: '/OxyzenCRM/Crm_ShowArea_Rate', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Crm_showtotalrate: function (Inventory_ID, Project_config_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'Inventory_ID': Inventory_ID, 'Project_config_ID': Project_config_ID });
            $http({ method: 'POST', url: '/OxyzenCRM/Crm_showtotalrate', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        get_salablewithproject: function (Inventory_ID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'Inventory_ID': Inventory_ID });
            $http({ method: 'POST', url: '/OxyzenCRM/get_salablewithproject', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Projectconfiguration: function (project_id) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'project_id': project_id });
            $http({ method: 'POST', url: '/OxyzenCRM/Projectconfiguration', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        InsertQuotes: function (LeadThreadID,  Project_ID,  Building_ID,  Wing_ID,  UnitNumber,
             WebsiteID, Inventory_ID, Project_Config_ID,  CRM_InventoryID, QuotationRevisionNumber,
             BaseRate, TotalAmount, type, AssociateID, AreatypeId, landrate, ModifiedArea, ModifiedLandArea, UnitReadyStatus) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'LeadThreadID': LeadThreadID, 'Project_ID': Project_ID, 'Building_ID': Building_ID, 'Wing_ID': Wing_ID, 'UnitNumber': UnitNumber,
                'WebsiteID': WebsiteID, 'Inventory_ID': Inventory_ID, 'Project_Config_ID': Project_Config_ID, 'CRM_InventoryID': CRM_InventoryID, 
                'QuotationRevisionNumber': QuotationRevisionNumber, 'BaseRate': BaseRate, 'TotalAmount': TotalAmount, 'type': type,
                'AssociateID': AssociateID, 'AreatypeId': AreatypeId, 'landrate': landrate, 'ModifiedArea': ModifiedArea, 'ModifiedLandArea': ModifiedLandArea,
                'UnitReadyStatus': UnitReadyStatus
            });
            $http({ method: 'POST', url: '/OxyzenCRM/InsertQuotes', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Re_CreateBookingAcceptQuote: function (LeadThreadID, WebsiteID, CRM_InventoryID, QuotationRevisionNumber) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'LeadThreadID': LeadThreadID, 'WebsiteID': WebsiteID, 'CRM_InventoryID': CRM_InventoryID, 'QuotationRevisionNumber': QuotationRevisionNumber });
            $http({ method: 'POST', url: '/OxyzenCRM/Re_CreateBookingAcceptQuote', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_lead_thread_quotation_update: function (LeadThreadID, CRM_InventoryID,
            QuotationRevisionNumber, BaseRate, UpdateStatus, type, LandPrice, SalesPrice) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'LeadThreadID': LeadThreadID, 'CRM_InventoryID': CRM_InventoryID,
                'QuotationRevisionNumber': QuotationRevisionNumber, 'BaseRate': BaseRate,
                'UpdateStatus': UpdateStatus, 'type': type, 'LandPrice': LandPrice, 'salesprice': SalesPrice
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_lead_thread_quotation_update', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Crm_ShowPrice_Details: function (LeadThreadID, CRM_InventoryID, QuotationRevisionNumber) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'LeadThreadID': LeadThreadID, 'CRM_InventoryID': CRM_InventoryID, 'QuotationRevisionNumber': QuotationRevisionNumber });
            $http({ method: 'POST', url: '/OxyzenCRM/Crm_ShowPrice_Details', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_lead_UpdateNewAssociates: function ( ProjectID, NewProjectID, AssociateFeedChannelID, NewAssociateFeedChannelID, EntityFeedChannelID, NewEntityFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ProjectID': ProjectID, 'NewProjectID': NewProjectID, 'AssociateFeedChannelID': AssociateFeedChannelID,
                'NewAssociateFeedChannelID': NewAssociateFeedChannelID, 'EntityFeedChannelID': EntityFeedChannelID, 'NewEntityFeedChannelID': NewEntityFeedChannelID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_lead_UpdateNewAssociates', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Get_EntityList: function () {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({});
            $http({ method: 'POST', url: '/workplace/Get_EntityList', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        QuotesMail: function (ProjectID, Building_Id, Wing_ID, Floor_LayoutID, FloorID, UnitID, InventoryID, Project_Config_Id,
            SalesPrice, CRM_InventoryID, QuotationRevisionNumber) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ProjectID': ProjectID, 'Building_Id': Building_Id, 'Wing_ID': Wing_ID,
                'Floor_LayoutID': Floor_LayoutID, 'FloorID': FloorID, 'UnitID': UnitID,
                'InventoryID': InventoryID, 'Project_Config_Id': Project_Config_Id, 'SalesPrice': SalesPrice,
                'CRM_InventoryID': CRM_InventoryID, 'QuotationRevisionNumber': QuotationRevisionNumber});
            $http({ method: 'POST', url: '/OxyzenCRM/QuotesMail', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        Crm_Activity_Type: function (CRMActivityTypeID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'CRMActivityTypeID': CRMActivityTypeID });
            $http({ method: 'POST', url: '/OxyzenCRM/Crm_Activity_Type', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
         },
        Crm_Activity_Sub_Type: function (CRMActivityTypeID, OnlySchedule) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'CRMActivityTypeID': CRMActivityTypeID, 'OnlySchedule': OnlySchedule });
             $http({ method: 'POST', url: '/OxyzenCRM/Crm_Activity_Sub_Type', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         Crm_ShowWorkFlowSetUp: function () {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({});
             $http({ method: 'POST', url: '/OxyzenCRM/Crm_ShowWorkFlowSetUp', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         Crm_Activity_Channel: function (CRMActivityTypeID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'CRMActivityTypeID': CRMActivityTypeID });
             $http({ method: 'POST', url: '/OxyzenCRM/Crm_Activity_Channel', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         Crm_Add_Activity: function (LeadThreadID, OldActivityThreadID, ActivitySubTypeID, ActivityChannelID,
             ActivityDescription, schedule_date, Schedule_Enddate, AssociateID, ActivityReport, OldActivityReport,
             Enddatetime, ActivityTagtypedata, ActivityLocationTypeID, ActualStart, ActualEnd,ActivityStatusID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'LeadThreadID': LeadThreadID, 'OldActivityThreadID': OldActivityThreadID, 'ActivitySubTypeID': ActivitySubTypeID, 'ActivityChannelID': ActivityChannelID,
                 'ActivityDescription': ActivityDescription, 'schedule_date': schedule_date, 'Schedule_Enddate': Schedule_Enddate, 'AssociateID': AssociateID,
                 'ActivityReport': ActivityReport, 'OldActivityReport': OldActivityReport, 'Enddatetime': Enddatetime, 'ActivityTagtypedata': ActivityTagtypedata,
                 'ActivityLocationTypeID': ActivityLocationTypeID, 'ActualStart': ActualStart, 'ActualEnd': ActualEnd,'ActivityStatusID':ActivityStatusID
             });
             $http({ method: 'POST', url: '/OxyzenCRM/Crm_Add_Activity', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_ActivityThreadTag_optionList_Progress: function () {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_ActivityThreadTag_optionList_Progress', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_get_lead_activity: function (LeadThreadID, ActivityThreadID, CRMActivityTypeID, CRMActivitySubTypeID, CRMActivitystatusID,
             LeadTagValue, PageID, PageSize, Fromdate, Todate, AssociateFeedChannelID, AgencyFeedChannelID, AgencyContactFeedChannelID, RowNum, LoginFeedChannelID, EntityFeedChannelID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'LeadThreadID': LeadThreadID, 'ActivityThreadID': ActivityThreadID, 'CRMActivityTypeID': CRMActivityTypeID,
                 'CRMActivitySubTypeID': CRMActivitySubTypeID, 'CRMActivitystatusID': CRMActivitystatusID,
                 'LeadTagValue': LeadTagValue, 'PageID': PageID, 'PageSize': PageSize, 'Fromdate': Fromdate, 'Todate': Todate,
                 'AssociateFeedChannelID': AssociateFeedChannelID, 'AgencyFeedChannelID': AgencyFeedChannelID,
                 'AgencyContactFeedChannelID': AgencyContactFeedChannelID, 'RowNum': RowNum, 'LoginFeedChannelID': LoginFeedChannelID, 'EntityFeedChannelID': EntityFeedChannelID
             });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_get_lead_activity', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_Insert_Feed_Post: function (FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID,
        ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList,
        VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID, IsPosted, LanguageID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'FeedChannelID': FeedChannelID, 'WorkTeamID': WorkTeamID, 'FormatText': FormatText, 'FeedObjectTypeID': FeedObjectTypeID, 'FeedByID': FeedByID,
                 'FeedVisibilityID': FeedVisibilityID, 'ApplicationFeedEventType_ID': ApplicationFeedEventType_ID,
                 'Target_ID': Target_ID, 'BOTID': BOTID, 'FeedByContactid': FeedByContactid, 'MemberContactID': MemberContactID,
                 'Type': Type, 'VisibilityExceptFriendList': VisibilityExceptFriendList,
                 'VisibilitySpecificFriendList': VisibilitySpecificFriendList, 'IsMessageFeed': IsMessageFeed
                    , 'IsPosted': IsPosted, 'ActivityID': ActivityID, 'ListingID': ListingID, 'CustomFriendListID': CustomFriendListID,
                 'FeedID': FeedID, 'LanguageID': LanguageID
             });
             $http({ method: 'POST', url: '/workplace/crm_Insert_Feed_Post', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_sendWhatsappto_Leadthread: function (LeadThreadID,  KnowledgeBaseContentDescription,  Project_ID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'LeadThreadID': LeadThreadID, 'KnowledgeBaseContentDescription': KnowledgeBaseContentDescription, 'Project_ID': Project_ID });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_sendWhatsappto_Leadthread', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         UpdateCrmFeedObjectTypeID: function (FeedObjectTypeID, FeedID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'FeedObjectTypeID': FeedObjectTypeID, 'FeedID': FeedID });
             $http({ method: 'POST', url: '/workplace/UpdateCrmFeedObjectTypeID', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_insert_feed_objects: function (FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, VideoType, ObjectID,  AudioReference) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'WebsiteID': "9", 'FeedID': FeedID, 'FeedObjectFilePath': FeedObjectFilePath,
                 'FeedChannelID': FeedChannelID, 'FileSize': FileSize, 'ObjectSourceID': ObjectSourceID,
                 'PlayDuration': PlayDuration, 'VideoType': VideoType, 'ObjectID': ObjectID, 'AudioReference': AudioReference
             });
             $http({ method: 'POST', url: '/workplace/crm_insert_feed_objects', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_get_lead_quotes: function (LoginFeedChannelID, EntityFeedChannelID, AssociateFeedChannelID, LeadTagValue,
            LeadStatusID, date, date1, LeadFeedChannelID, DealStatusID, Buildingid, Unitid, ConfigurationID,
             city_id, LocalityID, QuoteID, AgencyFeedChannelID, AgencyContactFeedChannelID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'LoginFeedChannelID': LoginFeedChannelID, 'EntityFeedChannelID': EntityFeedChannelID, 'AssociateFeedChannelID': AssociateFeedChannelID,
                 'LeadTagValue': LeadTagValue, 'LeadStatusID': LeadStatusID, 'date': date, 'date1': date1, 'LeadFeedChannelID': LeadFeedChannelID,
                 'DealStatusID': DealStatusID, 'Buildingid': Buildingid, 'Unitid': Unitid, 'ConfigurationID': ConfigurationID,
                 'city_id': city_id, 'LocalityID': LocalityID, 'QuoteID': QuoteID, 'AgencyFeedChannelID': AgencyFeedChannelID, 'AgencyContactFeedChannelID': AgencyContactFeedChannelID
             });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_get_lead_quotes', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         showInteraction: function (LeadThreadID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'LeadThreadID': LeadThreadID });
             $http({ method: 'POST', url: '/OxyzenCRM/showInteraction', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_insert_activity_schedule: function (ActionType, ActivityThreadID, scheduledStart, scheduledEnd, ReSchedule_ReasonID,
             Reason_Description, SerialNumber, ActualStart, ActualEnd, AssociateFeedChannelID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'ActionType': ActionType, 'ActivityThreadID': ActivityThreadID,
                 'scheduledStart': scheduledStart, 'scheduledEnd': scheduledEnd, 
                 'ReSchedule_ReasonID': ReSchedule_ReasonID, 'Reason_Description': Reason_Description,
                 'SerialNumber':SerialNumber,'ActualStart':ActualStart ,
                 'ActualEnd': ActualEnd, 'AssociateFeedChannelID': AssociateFeedChannelID
             });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_activity_schedule', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_insert_activity_thread_scheduling_confirmation: function (ActionType, ActivityThreadID, SerialNumber,
             AssociateFeedChannelID, Confirmation_Report, Confirmed) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'ActionType': ActionType, 'ActivityThreadID': ActivityThreadID,
                 'SerialNumber': SerialNumber, 'AssociateFeedChannelID': AssociateFeedChannelID,
                 'Confirmation_Report': Confirmation_Report, 'Confirmed': Confirmed
             });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_activity_thread_scheduling_confirmation', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_update_activity: function (ActionType, ActivityThreadID, Purpose, Outcome) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'ActionType': ActionType, 'ActivityThreadID': ActivityThreadID, 'Purpose': Purpose, 'Outcome': Outcome });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_update_activity', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_insert_activity_thread_reviews: function (ActionType, ActivityThreadID, ActivityReviewedByFeedChannelID, ReviewRecommendations) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'ActionType': ActionType, 'ActivityThreadID': ActivityThreadID,
                 'ActivityReviewedByFeedChannelID': ActivityReviewedByFeedChannelID, 'ReviewRecommendations': ReviewRecommendations
             });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_activity_thread_reviews', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_insert_Activity_ThreadData: function (ActionType, ActivityThreadID, ActivityThreadTagTypeID,  ActivityThreadTagValue) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'ActionType': ActionType, 'ActivityThreadID': ActivityThreadID,
                 'ActivityThreadTagTypeID': ActivityThreadTagTypeID, 'ActivityThreadTagValue': ActivityThreadTagValue
             });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_Activity_ThreadData', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_get_ActivityThreadTagType: function (EntityFeedChannelID, ApplicationID, ActivitySubTypeID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'EntityFeedChannelID': EntityFeedChannelID, 'ApplicationID': ApplicationID, 'ActivitySubTypeID': ActivitySubTypeID
             });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_get_ActivityThreadTagType', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_get_ActivityThreadTag_optionList: function (EntityFeedChannelID, ApplicationID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'EntityFeedChannelID': EntityFeedChannelID, 'ApplicationID': ApplicationID
             });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_get_ActivityThreadTag_optionList', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_get_lead_activity_project: function (Level, Fromdate, Todate, EntityFeedChannelID, loginFeedChannelID, AssociateFeedChannelID,
             LeadFeedChannelID, LeadTagValue, ActivityTypeID, ActivitySubTypeID, ActivityStatusID, ActivityThreadSchedulingStatusID,
             Leadstage, LeadStatus, CityID, LocalityID, PageID, PageSize, AgencyFeedChannelID, AgencyContactFeedChannelID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'Level': Level, 'Fromdate': Fromdate, 'Todate': Todate, 'EntityFeedChannelID': EntityFeedChannelID, 'loginFeedChannelID': loginFeedChannelID,
                 'AssociateFeedChannelID': AssociateFeedChannelID, 'LeadFeedChannelID': LeadFeedChannelID, 'LeadTagValue': LeadTagValue, 'ActivityTypeID': ActivityTypeID,
                 'ActivitySubTypeID': ActivitySubTypeID, 'ActivityStatusID': ActivityStatusID, 'ActivityThreadSchedulingStatusID': ActivityThreadSchedulingStatusID,
                 'Leadstage': Leadstage, 'LeadStatus': LeadStatus, 'CityID': CityID, 'LocalityID': LocalityID, 'PageID': PageID, 'PageSize': PageSize,
                 'AgencyFeedChannelID': AgencyFeedChannelID, 'AgencyContactFeedChannelID': AgencyContactFeedChannelID
             });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_get_lead_activity_project', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         OH_get_project_config_applicable_areas: function (ProjectConfigID, InventoryID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'ProjectConfigID': ProjectConfigID, 'InventoryID': InventoryID
             });
             $http({ method: 'POST', url: '/OxyzenCRM/OH_get_project_config_applicable_areas', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_Dealstatus: function () {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({});
             $http({ method: 'POST', url: '/OxyzenCRM/crm_Dealstatus', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         ConfigurationFiltername: function (projectid) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'projectid': projectid });
             $http({ method: 'POST', url: '/OxyzenCRM/ConfigurationFiltername', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         UnitFiltername: function (projectid) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'projectid': projectid });
             $http({ method: 'POST', url: '/OxyzenCRM/UnitFiltername', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         buildingFiltername: function (projectid) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'projectid': projectid });
             $http({ method: 'POST', url: '/OxyzenCRM/buildingFiltername', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_get_activity_status: function (AutoID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'AutoID': AutoID });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_get_activity_status', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_get_ActivityThreadSchedulingStatus: function (AutoID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'AutoID': AutoID });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_get_ActivityThreadSchedulingStatus', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_get_activity_type: function (AutoID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'AutoID': AutoID });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_get_activity_type', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_get_activity_Sub_Type: function (AutoID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'AutoID': AutoID });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_get_activity_Sub_Type', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         bind_workflowTypeID: function () {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ });
             $http({ method: 'POST', url: '/OxyzenCRM/bind_workflowTypeID', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         Re_insert_salesbooking: function (BookingID,  QuoteID,  Building,  Wing,  WingID,  Floorno,
             UnitCode, GeneratedUnitNO, Entrydirection, Directiontext, Viewtext, ShiftedBookedID, Status,
             BuildingID, BookingDateTime, AddtoLoanMagaementTaskBoard, AddtoAccount) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'BookingID': BookingID, 'QuoteID': QuoteID, 'Building': Building, 'Wing': Wing,
                 'Floorno': Floorno, 'UnitCode': UnitCode, 'GeneratedUnitNO': GeneratedUnitNO, 'Entrydirection': Entrydirection,
                 'Directiontext': Directiontext, 'Viewtext': Viewtext, 'ShiftedBookedID': ShiftedBookedID, 'Status': Status, 'WingID': WingID,'BuildingID': BuildingID,
                 'BookingDateTime': BookingDateTime, 'AddtoLoanMagaementTaskBoard': AddtoLoanMagaementTaskBoard, 'AddtoAccount': AddtoAccount
                 
                 //'ProjectID': ProjectID, 'EntityFeedChannelID': EntityFeedChannelID, 'BuyerFeedChannelID': BuyerFeedChannelID, 'LeadThreadID': LeadThreadID,
                 // 'Pre_sales_associate_FeedChannelID': Pre_sales_associate_FeedChannelID, 'Sales_associate_FeedChannelID': Sales_associate_FeedChannelID,
                 //'Post_Sales_Associate_FeedChannelID': Post_Sales_Associate_FeedChannelID, 'AgencyFeedChannelID': AgencyFeedChannelID,
                 //'SalesChannelID': SalesChannelID,  'InventoryID': InventoryID, 'ProjectConfigID': ProjectConfigID, 'HousingUnitConfigID': HousingUnitConfigID,
                 //  'CommissiontypeID': CommissiontypeID,
                 //'Sourcetype': Sourcetype, 'SourceText': SourceText, 'Mediaid': Mediaid
                
             });
             $http({ method: 'POST', url: '/OxyzenCRM/Re_insert_salesbooking', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         //Re_insert_salesbooking: function ( ProjectID, EntityFeedChannelID, BuyerFeedChannelID, LeadThreadID, BookingDateTime,
         //    Pre_sales_associate_FeedChannelID, Sales_associate_FeedChannelID, Post_Sales_Associate_FeedChannelID, AgencyFeedChannelID,
         //    SalesChannelID, QuoteID, InventoryID, ProjectConfigID, HousingUnitConfigID, Building, Wing, Floorno,
         //    UnitCode, GeneratedUnitNO, Entrydirection, Directiontext, Viewtext, ShiftedBookedID, CommissiontypeID,
         //    Sourcetype, SourceText, Mediaid, Status, BuildingID, WingID, BookingID) {
         //    var deferred = $q.defer();
         //    var dataValue = JSON.stringify({
         //        'ProjectID': ProjectID, 'EntityFeedChannelID': EntityFeedChannelID, 'BuyerFeedChannelID': BuyerFeedChannelID, 'LeadThreadID': LeadThreadID,
         //        'BookingDateTime': BookingDateTime, 'Pre_sales_associate_FeedChannelID': Pre_sales_associate_FeedChannelID, 'Sales_associate_FeedChannelID': Sales_associate_FeedChannelID,
         //        'Post_Sales_Associate_FeedChannelID': Post_Sales_Associate_FeedChannelID, 'AgencyFeedChannelID': AgencyFeedChannelID,
         //        'SalesChannelID': SalesChannelID, 'QuoteID': QuoteID, 'InventoryID': InventoryID, 'ProjectConfigID': ProjectConfigID, 'HousingUnitConfigID': HousingUnitConfigID,
         //        'Building': Building, 'Wing': Wing, 'Floorno': Floorno, 'UnitCode': UnitCode, 'GeneratedUnitNO': GeneratedUnitNO, 'Entrydirection': Entrydirection,
         //        'Directiontext': Directiontext, 'Viewtext': Viewtext, 'ShiftedBookedID': ShiftedBookedID, 'CommissiontypeID': CommissiontypeID,
         //        'Sourcetype': Sourcetype, 'SourceText': SourceText, 'Mediaid': Mediaid, 'Status': Status, 'BuildingID': BuildingID, 'WingID': WingID,
         //        'BookingID': BookingID
         //    });
         //    $http({ method: 'POST', url: '/OxyzenCRM/Re_insert_salesbooking', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
         //    return deferred.promise;
         //},
         re_get_Sales_bookings: function (LoginFeedChannelID, EntityFeedChannelID, AssociateFeedChannelID, LeadTagValue,
             LeadFeedChannelID, LeadThreadID, LeadStatusID, date, date1, BookingStatusID, GeneratedUnitNumber,
             BuildingID, Wing, Floor, UnitCode, ProjectConfigID, HousingUnitConfigID, City_ID, LocalityID,
             PageID, PageSize, AgencyFeedChannelID, AgencyContactFeedChannelID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'LoginFeedChannelID': LoginFeedChannelID, 'EntityFeedChannelID': EntityFeedChannelID, 'AssociateFeedChannelID': AssociateFeedChannelID, 'LeadTagValue': LeadTagValue,
                 'LeadFeedChannelID': LeadFeedChannelID, 'LeadThreadID': LeadThreadID, 'LeadStatusID': LeadStatusID, 'date': date, 'date1': date1, 'BookingStatusID': BookingStatusID,
                 'GeneratedUnitNumber': GeneratedUnitNumber, 'BuildingID': BuildingID, 'Wing': Wing, 'Floor': Floor, 'UnitCode': UnitCode, 'ProjectConfigID': ProjectConfigID,
                 'HousingUnitConfigID': HousingUnitConfigID, 'City_ID': City_ID, 'LocalityID': LocalityID, 'PageID': PageID, 'PageSize': PageSize,
                 'AgencyFeedChannelID': AgencyFeedChannelID, 'AgencyContactFeedChannelID': AgencyContactFeedChannelID
             });
             $http({ method: 'POST', url: '/OxyzenCRM/re_get_Sales_bookings', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         //AddNewCompanyContactPartial: function () {
         //    var deferred = $q.defer();
         //    var dataValue = JSON.stringify({});
         //    $http({ method: 'POST', url: '/Home/AddNewCompanyContactPartial', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
         //    return deferred.promise;
             
         //},
         re_insert_demand_details: function (ActionType, BookingID, PaymentStageID, ScheduleStageIDs, DemandIssuedate,
                 txtCurrency, PreviousBalacne, Interest, DemandID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'ActionType': ActionType, 'BookingID': BookingID, 'PaymentStageID': PaymentStageID, 'ScheduleStageIDs': ScheduleStageIDs, 'DemandIssuedate': DemandIssuedate,
                 'txtCurrency': txtCurrency, 'PreviousBalacne': PreviousBalacne, 'Interest': Interest, 'DemandID': DemandID
             });
             $http({ method: 'POST', url: '/OxyzenCRM/re_insert_demand_details', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;

         },
         crm_delete_quote: function (LeadThreadID, CRM_InventoryID, QuotationRevisionNumber) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'LeadThreadID': LeadThreadID, 'CRM_InventoryID': CRM_InventoryID, 'QuotationRevisionNumber': QuotationRevisionNumber });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_delete_quote', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         re_insert_Booking_Paymentrecipt: function (ActionType, BookingID, InstrumentTypeID, InstrumentIFSC, InstrumentNumber,
             InstrumentDate, CurrencyType, Amount, PaymentStatusID, Declinereason, PaymentByID, LoanFIID, LoanSchemeID,
             DemandID, SettleAmount, PaymentID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'ActionType': ActionType, 'BookingID': BookingID, 'InstrumentTypeID': InstrumentTypeID, 'InstrumentIFSC': InstrumentIFSC,
                 'InstrumentNumber': InstrumentNumber, 'InstrumentDate': InstrumentDate, 'CurrencyType': CurrencyType, 'Amount': Amount,
                 'PaymentStatusID': PaymentStatusID, 'Declinereason': Declinereason, 'PaymentByID': PaymentByID, 'LoanFIID': LoanFIID,
                 'LoanSchemeID': LoanSchemeID, 'DemandID': DemandID, 'SettleAmount': SettleAmount, 'PaymentID': PaymentID
             });
             $http({ method: 'POST', url: '/OxyzenCRM/re_insert_Booking_Paymentrecipt', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         bind_Payment_instrumentType: function () {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({  });
             $http({ method: 'POST', url: '/OxyzenCRM/bind_Payment_instrumentType', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         ode_get_bank_details: function (SearchString,PageID, PageSize) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'SearchString': SearchString, 'PageID': PageID, 'PageSize': PageSize });
             $http({ method: 'POST', url: '/OxyzenCRM/ode_get_bank_details', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         bind_Currency: function () {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({});
             $http({ method: 'POST', url: '/OxyzenCRM/bind_Currency', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         re_get_BookingStatus: function (BookingStatusID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'BookingStatusID': BookingStatusID });
             $http({ method: 'POST', url: '/OxyzenCRM/re_get_BookingStatus', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         re_get_LoanStatus: function (LoanStatusID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'LoanStatusID': LoanStatusID });
             $http({ method: 'POST', url: '/OxyzenCRM/re_get_LoanStatus', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         re_update_sales_booking: function ( Bookingid, BookingStatusID, RegistrationStatusFlag, RegistrationStatusID, LoanStatusID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'Bookingid': Bookingid, 'BookingStatusID': BookingStatusID,
                 'RegistrationStatusFlag': RegistrationStatusFlag, 'RegistrationStatusID': RegistrationStatusID, 'LoanStatusID': LoanStatusID
             });
             $http({ method: 'POST', url: '/OxyzenCRM/re_update_sales_booking', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         Re_insert_buyers: function (ActionType, BuyersetID, BuyerFeedChannelID, AuthorizedSignatoryFeedChannelID, Authorizeletter,
             Boardresolution, OperateThroughPOA, POAHolderFeedChannelID, POA, POATypeID, SigningOrder, RelationshipID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'ActionType': ActionType, 'BuyersetID': BuyersetID, 'BuyerFeedChannelID': BuyerFeedChannelID,
                 'AuthorizedSignatoryFeedChannelID': AuthorizedSignatoryFeedChannelID, 'Authorizeletter': Authorizeletter,
                 'Boardresolution': Boardresolution, 'OperateThroughPOA': OperateThroughPOA, 'POAHolderFeedChannelID': POAHolderFeedChannelID,
                 'POA': POA, 'POATypeID': POATypeID, 'SigningOrder': SigningOrder, 'RelationshipID': RelationshipID
             });
             $http({ method: 'POST', url: '/OxyzenCRM/Re_insert_buyers', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         show_Relationships: function () {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({});
             $http({ method: 'POST', url: '/OxyzenCRM/show_Relationships', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         re_insert_payment_schedule: function (ActionType, BookingID, PaymentStageID, ScheduleStageID, DueDate) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'ActionType': ActionType, 'BookingID': BookingID,
                 'PaymentStageID': PaymentStageID, 'ScheduleStageID': ScheduleStageID, 'DueDate': DueDate
             });
             $http({ method: 'POST', url: '/OxyzenCRM/re_insert_payment_schedule', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         ode_get_date_periods: function () {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({});
             $http({ method: 'POST', url: '/OxyzenCRM/ode_get_date_periods', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         UDF_DateRange: function (SearchType, MinDate, MaxDate, Count) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'SearchType': SearchType, 'MinDate': MinDate, 'MaxDate': MaxDate, 'Count': Count });
             $http({ method: 'POST', url: '/OxyzenCRM/UDF_DateRange', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
        crm_get_dashboard: function (LoginFeedChannelID, EntityFeedChannelID, Date, Date1, AgencyFeedChannelID, AgencyContactFeedChannelID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'LoginFeedChannelID': LoginFeedChannelID, 'EntityFeedChannelID': EntityFeedChannelID, 'Date': Date, 'Date1': Date1,
                 'AgencyFeedChannelID': AgencyFeedChannelID, 'AgencyContactFeedChannelID': AgencyContactFeedChannelID

             });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_get_dashboard', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_get_dashboard_team_performance: function (ActionType, LoginFeedChannelID, EntityFeedChannelID, Date,
             Date1, LeadtagValue, AssociateFeedChannelID, AgencyFeedChannelID, AgencyContactFeedChannelID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'ActionType': ActionType, 'LoginFeedChannelID': LoginFeedChannelID,
                 'EntityFeedChannelID': EntityFeedChannelID, 'Date': Date, 'Date1': Date1,
                 'LeadtagValue': LeadtagValue, 'AssociateFeedChannelID': AssociateFeedChannelID,
                 'AgencyFeedChannelID': AgencyFeedChannelID, 'AgencyContactFeedChannelID': AgencyContactFeedChannelID
             });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_get_dashboard_team_performance', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         Re_Print_receipt: function (Bookingid, PaymentID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'Bookingid': Bookingid, 'PaymentID': PaymentID });
             $http({ method: 'POST', url: '/OxyzenCRM/Re_Print_receipt', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         GeneratePaymentReceipt: function (HTMLText, paymentid) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'Htmltext': HTMLText, 'paymentid': paymentid });
             $http({ method: 'POST', url: '/OxyzenCRM/GeneratePaymentReceipt', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_get_activity_location_type: function () {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_get_activity_location_type', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_insert_lead_activity_shortlisted_assets:function( ActionType, LeadThreadID, ActivityThreadID, AssetID,
             InventoryUnitID, ConfigID1, ConfigID2, UnitDescription, Spec1, Spec2, Spec3,
             Quantity, QuantityUnit, CurrencySymbol, Amount, Priority, ShortListID, QuoteID,
             EntityFeedChannelID, LeadTagValue, AssociateFeedChannelID, Date1, Date2)
            {
                var deferred = $q.defer();
                var dataValue = JSON.stringify({
                    'ActionType': ActionType, 'LeadThreadID': LeadThreadID, 'ActivityThreadID': ActivityThreadID, 'AssetID': AssetID,
                    'InventoryUnitID': InventoryUnitID, 'ConfigID1': ConfigID1, 'ConfigID2': ConfigID2, 'UnitDescription': UnitDescription,
                    'Spec1': Spec1, 'Spec2': Spec2, 'Spec3': Spec3, 'Quantity': Quantity, 'QuantityUnit': QuantityUnit, 'CurrencySymbol': CurrencySymbol,
                    'Amount': Amount, 'Priority': Priority, 'ShortListID': ShortListID, 'QuoteID': QuoteID,
                    'EntityFeedChannelID': EntityFeedChannelID, 'LeadTagValue': LeadTagValue, 'AssociateFeedChannelID': AssociateFeedChannelID,
                    'Date1': Date1, 'Date2': Date2
                });
                $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_lead_activity_shortlisted_assets', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
                return deferred.promise;
         },
         OH_get_Buildings_Details: function (project_id, Building_Id) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'project_id': project_id, 'Building_Id': Building_Id });
             $http({ method: 'POST', url: '/OxyzenCRM/Oh_get_buildings_details', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         OH_Get_wingdetail: function (project_id, Building_Id) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'project_id': project_id, 'Building_Id': Building_Id });
             $http({ method: 'POST', url: '/OxyzenCRM/OH_Get_wingdetail', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         OH_get_bhknames: function (project_id, Project_Type) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'project_id': project_id, 'Project_Type': Project_Type });
             $http({ method: 'POST', url: '/OxyzenCRM/OH_get_bhknames', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         bind_CountryCode: function () {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({  });
             $http({ method: 'POST', url: '/OxyzenCRM/bind_CountryCode', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_get_ReScheduleReason: function (AutoID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({ 'AutoID': AutoID});
             $http({ method: 'POST', url: '/OxyzenCRM/crm_get_ReScheduleReason', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
         crm_insert_Delete_listshare: function (ListNameID, ShareToFeedChannelID,  ShareToEntityFeedChannelID, ActionType) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'ListNameID': ListNameID,
                 'ShareToFeedChannelID': ShareToFeedChannelID,
                 'ShareToEntityFeedChannelID': ShareToEntityFeedChannelID,
                 'ActionType': ActionType
             });
             $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_Delete_listshare', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
        crm_get_Lead_Project_summary: function (LoginFeedChannelID, EntityFeedChannelID, AssociateFeedChannelID, Leadtagvalue,
            status, LeadThreadID, search_text, date, date1, stage, CampaignID, MediaID, Source, PipelineThreshold1, PipelineThreshold2, Index,
            AgencyFeedChannelID, AgencyContactFeedChannelID, PageID, PageSize
        ) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'LoginFeedChannelID': LoginFeedChannelID,'EntityFeedChannelID': EntityFeedChannelID,'AssociateFeedChannelID': AssociateFeedChannelID,
                 'Leadtagvalue': Leadtagvalue, 'status': status, 'LeadThreadID': LeadThreadID,
                 'search_text': search_text, 'date': date, 'date1': date1, 'stage': stage, 'CampaignID': CampaignID, 'MediaID': MediaID, 'Source': Source,
                 'PipelineThreshold1': PipelineThreshold1, 'PipelineThreshold2': PipelineThreshold2, 'Index': Index,
                 'AgencyFeedChannelID': AgencyFeedChannelID, 'AgencyContactFeedChannelID': AgencyContactFeedChannelID, 'PageID': PageID, 'PageSize': PageSize
             });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_get_Lead_Project_summary', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
        insert_lead_CP_tagging: function (ActionType, EntityFeedChannelID, TagExpiryPeriod, TagSiteVisitExpiryPeriod, CustomerDetailShareProgress) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'ActionType': ActionType, 'EntityFeedChannelID': EntityFeedChannelID, 'TagExpiryPeriod': TagExpiryPeriod,
                 'TagSiteVisitExpiryPeriod': TagSiteVisitExpiryPeriod, 'CustomerDetailShareProgress': CustomerDetailShareProgress
             });
            $http({ method: 'POST', url: '/OxyzenCRM/insert_lead_CP_tagging', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
        GET_CP_tagging_parameters: function (EntityFeedChannelID) {
             var deferred = $q.defer();
             var dataValue = JSON.stringify({
                 'EntityFeedChannelID': EntityFeedChannelID
             });
            $http({ method: 'POST', url: '/OxyzenCRM/GET_CP_tagging_parameters', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
         },
        crm_get_feed_search_pages: function (LoginFeedChannelID, PageTypeID, PageCategoryID, PageID, PageSize, FeedChannelID, SearchString, MyPagesOnly) {
             var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'LoginFeedChannelID': LoginFeedChannelID, 'PageTypeID': PageTypeID, 'PageCategoryID': PageCategoryID, 'PageID': PageID,
                'PageSize': PageSize, 'FeedChannelID': FeedChannelID, 'SearchString': SearchString, 'MyPagesOnly': MyPagesOnly
             });
            $http({ method: 'POST', url: '/workplace/crm_get_feed_search_pages', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
             return deferred.promise;
        },
        OH_show_availability: function (project_id, BuildingID, WingID, FloorNo, UnitCode, Project_Config_Id
            , RERAID, UnitStatusID, ViewText, Generated_Unit_Name, InventoryID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'project_id': project_id, 'BuildingID': BuildingID, 'WingID': WingID, 'FloorNo': FloorNo, 'UnitCode': UnitCode, 'Project_Config_Id':Project_Config_Id
            , 'RERAID': RERAID, 'UnitStatusID': UnitStatusID, 'ViewText': ViewText, 'Generated_Unit_Name': Generated_Unit_Name, 'InventoryID': InventoryID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/OH_show_availability', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        re_Delete_SalesBooking: function (BookingID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'BookingID': BookingID });
            $http({ method: 'POST', url: '/OxyzenCRM/re_Delete_SalesBooking', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_insert_knowledge_base_initial_share: function (ActionType, EntityFeedChannelID, ProjectID, AssociateFeedChannelID, ArticleID, FeedID, SortOrder, ShareWhat, SearchString) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'EntityFeedChannelID': EntityFeedChannelID, 'ProjectID': ProjectID, 'AssociateFeedChannelID': AssociateFeedChannelID,
                'ArticleID': ArticleID, 'FeedID': FeedID, 'SortOrder': SortOrder, 'ShareWhat': ShareWhat, 'SearchString': SearchString
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_knowledge_base_initial_share', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        re_insert_salesbooking_loan_management: function (BookingID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'BookingID': BookingID });
            $http({ method: 'POST', url: '/OxyzenCRM/re_insert_salesbooking_loan_management', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        re_insert_salesbooking_accounting: function (BookingID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'BookingID': BookingID });
            $http({ method: 'POST', url: '/OxyzenCRM/re_insert_salesbooking_accounting', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        ode_get_PaymentStatus: function (PaymentStatusID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'BookingID': PaymentStatusID });
            $http({ method: 'POST', url: '/OxyzenCRM/ode_get_PaymentStatus', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_get_lead_channelpartners_principals: function (LoginMode, EntityAgencyFeedChannelID, LoginFeedChannelID, ProjectID, ApplicationID, SearchString, PageID, PageSize) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'LoginMode': LoginMode, 'EntityAgencyFeedChannelID': EntityAgencyFeedChannelID, 'LoginFeedChannelID': LoginFeedChannelID, 'ProjectID': ProjectID,
                'ApplicationID': ApplicationID, 'SearchString': SearchString, 'PageID': PageID, 'PageSize': PageSize
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_get_lead_channelpartners_principals', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_insert_channel_partner_assignments: function (ActionType, EntityFeedChannelID, EntityContactFeedChannelID, CPFeedChannelID, CPContactFeedChannelID, ProjectID, InviteStatus, InvitedDate, JoiningDate, CommissionStructureID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'EntityFeedChannelID': EntityFeedChannelID, 'EntityContactFeedChannelID': EntityContactFeedChannelID, 'CPFeedChannelID': CPFeedChannelID,
                'CPContactFeedChannelID': CPContactFeedChannelID, 'ProjectID': ProjectID, 'InviteStatus': InviteStatus, 'InvitedDate': InvitedDate, 'JoiningDate': JoiningDate,
                'CommissionStructureID': CommissionStructureID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_channel_partner_assignments', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_insert_sales_commission: function (ActionType, EntityFeedChannelID, SalesCommissionID, SalesCommissionName, CommissionBasis, SlabPeriodMonths, StartMonth, Active, SlabID,
            SortOrder, CalculationMethodID, Currency, FromBasisValue, ToBasisValue, CommissionValue, WorkteamID, workteamConfigID, CommissionDirection, ChannelPartnerFeedChannelID, FromDate, CalculateOnID
        ) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'EntityFeedChannelID': EntityFeedChannelID, 'SalesCommissionID': SalesCommissionID, 'SalesCommissionName': SalesCommissionName,
                'CommissionBasis': CommissionBasis, 'SlabPeriodMonths': SlabPeriodMonths, 'StartMonth': StartMonth, 'Active': Active, 'SlabID': SlabID,
                'SortOrder': SortOrder, 'CalculationMethodID': CalculationMethodID, 'Currency': Currency, 'FromBasisValue': FromBasisValue, 'ToBasisValue': ToBasisValue,
                'CommissionValue': CommissionValue, 'WorkteamID': WorkteamID, 'workteamConfigID': workteamConfigID, 'CommissionDirection': CommissionDirection, 'ChannelPartnerFeedChannelID': ChannelPartnerFeedChannelID,
                'FromDate': FromDate, 'CalculateOnID': CalculateOnID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_sales_commission', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        InsertLeadThreadTagdata: function (ActionType, LeadThreadID, LoginFeedChannelID, LeadThreadTagTypeID, LeadThreadTagValue, SystemDate) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'LeadThreadID': LeadThreadID, 'LoginFeedChannelID': LoginFeedChannelID, 'LeadThreadTagTypeID': LeadThreadTagTypeID,
                'LeadThreadTagValue': LeadThreadTagValue, 'SystemDate': SystemDate
            });
            $http({ method: 'POST', url: '/OxyzenCRM/InsertLeadThreadTagdata', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_insert_SalesTeamRevenue_Distribution: function (ActionType, EntityFeedChannelID, ApplicationID, CommissionRoleID, PercentageShare) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'EntityFeedChannelID': EntityFeedChannelID, 'ApplicationID': ApplicationID, 'CommissionRoleID': CommissionRoleID,
                'PercentageShare': PercentageShare
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_SalesTeamRevenue_Distribution', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_insert_SalesTeamRevenue_Share: function (ActionType, EntityFeedChannelID, WorkteamID, WorkteamConfigID, SalesTeamRevenueShare, IncludeCPCommission, CalculationCycle) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'EntityFeedChannelID': EntityFeedChannelID, 'WorkteamID': WorkteamID, 'WorkteamConfigID': WorkteamConfigID,
                'SalesTeamRevenueShare': SalesTeamRevenueShare, 'IncludeCPCommission': IncludeCPCommission, 'CalculationCycle': CalculationCycle
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_SalesTeamRevenue_Share', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_get_feed_groups: function (FeedChannelParticipantTypeID, grouptab, CommunityGroupTypeID, AdminRoleOnly, SearchString) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'FeedChannelParticipantTypeID': FeedChannelParticipantTypeID, 'grouptab': grouptab, 'CommunityGroupTypeID': CommunityGroupTypeID, 'AdminRoleOnly': AdminRoleOnly,
                'SearchString': SearchString
            });
            $http({ method: 'POST', url: '/workplace/crm_get_feed_groups', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_insert_lead_cp_tag_log: function (ActionType, LoginFeedChannelID, AgencyFeedChannelID, ProjectID, EntityFeedChannelID, AssociateFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'LoginFeedChannelID': LoginFeedChannelID, 'AgencyFeedChannelID': AgencyFeedChannelID, 'ProjectID': ProjectID,
                'EntityFeedChannelID': EntityFeedChannelID, 'AssociateFeedChannelID': AssociateFeedChannelID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_lead_cp_tag_log', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_insert_Commission_ledger: function (ActionType, EntityFeedChannelID, SalesBillID, commissionTypeID, Due, CommissionFeedChannelID, LoginFeedChannelID, ProjectID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'EntityFeedChannelID': EntityFeedChannelID, 'SalesBillID': SalesBillID, 'commissionTypeID': commissionTypeID, 'Due': Due,
                'CommissionFeedChannelID': CommissionFeedChannelID, 'LoginFeedChannelID': LoginFeedChannelID, 'ProjectID': ProjectID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_Commission_ledger', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        re_insert_salesbooking_commissions: function (EntityFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'EntityFeedChannelID': EntityFeedChannelID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/re_insert_salesbooking_commissions', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_insert_Sales_bill_commission_role_assignment: function (ActionType, EntityFeedChannelID, ApplicationID, CommissionRoleID, FeedChannelID, PercentageShare) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'EntityFeedChannelID': EntityFeedChannelID, 'ApplicationID': ApplicationID, 'CommissionRoleID': CommissionRoleID,
                'FeedChannelID': FeedChannelID, 'PercentageShare': PercentageShare
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_Sales_bill_commission_role_assignment', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
    }
});