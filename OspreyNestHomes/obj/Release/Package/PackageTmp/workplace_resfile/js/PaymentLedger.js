var ChatMessageChannel = "";
var pubnub_FeedChannelID = "";
var today = new Date();
var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

//var formres;
//var formErr;
//var LoadForm = function (obj) {

//    //obj = (obj == undefined) ? {}:obj;
//    return
//    new promise(function (res, rej) {

//        $(obj.iframeClass).attr("src", apiurl);
//        formres = res;
//        formErr = rej;
//    });
//}
//LoadForm.then(function (value) {
//    alert(value);
//})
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
    var ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    var strTime = hours + ':' + minutes + ' ' + ampm;
    return strTime;
}

var app = angular.module("PaymentLedger", ['angular.filter']).config([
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
app.controller("PaymentLedgerChannel", function ($scope, $http, $timeout, $filter, PaymentLedgerFactory, $compile, $rootScope) {
    $scope.LogUserDetail = { ContactID: "", AgencyID: "", DevelperID: "", EntityFeedChannelID: "", LoginFeedChannelID: "" };

    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    $scope.Pay = {};
    $scope.Currency_Symbol = "₹";
    $scope.PaymentMode = "Add";
    $scope.Pay.fbillamount = "";
    $scope.Pay.commissionledgerid = "0";
    $scope.ForAgency = 0;
    $scope.Pay.fbilldirection = "Select";
    $(".PayrollTeamName").html("Select");
    $scope.Pay.PaymentDate = today.toShortFormat();

    var EntityFeedChannelID = urlParam("entityfeedchannelid");
    if (EntityFeedChannelID && !EntityFeedChannelID=="0") {
        $scope.LogUserDetail.EntityFeedChannelID = EntityFeedChannelID;
    }
    else {
        M.toast({ html: "Select Business" });
        $(".DisSave").addClass("disabled-content");
    }
    var IsBrowser = false;
    getMobileOperatingSystem();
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
    var count = 0;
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
                        //LoginUserDetails();
                        $.ajax({
                            type: "GET",
                            url: "/workplace/GetLoginInfo",
                            async: false,
                            success: function (response) {
                                var loginInfo = response.loginInfo;
                                if (loginInfo.length > 0) {
                                    if (loginInfo[0].name != "") {
                                        LoggedIn = 1;
                                        window.location.reload();
                                    }
                                }
                                else {
                                    count++;
                                    if (count == 2) {
                                        $("#UserLoginPopup").modal("open");
                                        count = 0;
                                        return false;
                                    }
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
        if (!$scope.LogUserDetail.ContactID) {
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
    $scope.TDSChange = function () {
        var Amount = $scope.Pay.Amount;
        var TDS = $scope.Pay.TDS;
        var Shortage = $scope.Pay.Shortage;
        if (!Shortage) {
            Shortage = 0;
        }
        if (!TDS) {
            TDS = 0;
        }
        var NetAmount = 0;
        if (parseFloat(TDS) < 0 || parseFloat(Shortage) < 0) {
            if (parseFloat(TDS) < 0 && parseFloat(Shortage) < 0) {
                NetAmount = parseFloat(Amount) + parseFloat(TDS) + parseFloat(Shortage);
            }
            else if (parseFloat(TDS) < 0) {
                NetAmount = parseFloat(Amount) + parseFloat(TDS) - parseFloat(Shortage);
            }
            else {
                NetAmount = parseFloat(Amount) - parseFloat(TDS) + parseFloat(Shortage);
            }
        }
        else {
            NetAmount = parseFloat(Amount) - parseFloat(TDS) - parseFloat(Shortage);
        }
        $scope.Pay.NetAmount = (NetAmount).toFixed(2);

    }

    //Fields
    
   
    
    //Fields end
    $scope.Crm_Insert_payment_ledger = function (ActionType, PaymentLedgerID, EntityFeedChannelID, PaymentDateTime, PaymentByFeedChannelID, PaymentChannelID, PaymentInstrumentTypeID,
        InstrumentID, NegotiatingBankFeedChannelID, PayrollTeamID, PaymentToFeedChannelID, PaymentToContactFeedChannelID, PaymentTypeID, Currency, Amount, PaymentDescription,
        PaymentStatusID, UniversalTransactionID, SCommissionLedgerID, SPaymentLedgerID, AutoSettle, TDS, InstrumentImage, sDocumentTypeID, sDocumentID,
        Shortage, DocumentTypeID, PendingPayment, PageID, SearchString, FromYearMonth, ToYearMonth, ByBankFeedChannelID, ToBankFeedChannelID, BankCharges) {
        if (!PendingPayment) {
            PendingPayment = "0";
        }
        if (!PageID) {
            PageID = "1";
        }
        if (!SearchString) {
            SearchString = "";
        }
        if (!FromYearMonth) {
            FromYearMonth = "";
        }
        if (!ToYearMonth) {
            ToYearMonth = "";
        }
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        PaymentLedgerFactory.Crm_Insert_payment_ledger(ActionType, PaymentLedgerID, EntityFeedChannelID, PaymentDateTime, PaymentByFeedChannelID, PaymentChannelID, PaymentInstrumentTypeID,
            InstrumentID, NegotiatingBankFeedChannelID, PayrollTeamID, PaymentToFeedChannelID, PaymentToContactFeedChannelID, PaymentTypeID, Currency, Amount, PaymentDescription,
            PaymentStatusID, UniversalTransactionID, SCommissionLedgerID, SPaymentLedgerID, AutoSettle, TDS, InstrumentImage, sDocumentTypeID, sDocumentID,
            Shortage, DocumentTypeID, PendingPayment, PageID, SearchString, FromYearMonth, ToYearMonth, ByBankFeedChannelID, ToBankFeedChannelID, BankCharges).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Get") {
                    $scope.PaymentsPageID = PageID;
                    refreshsuggested = 0;
                    if (PendingPayment == "1") {
                        $scope.PendingPayList = obj.table;
                    }
                    else {
                        if (PageID == "1") {
                            $scope.BookPayments = obj.table;
                            $scope.SetEditForm($scope.BookPayments[0]);
                        }
                        else {
                            $scope.BookPayments = $scope.BookPayments.concat(obj.table);
                        }
                    }
                }
                else if (ActionType == "Insert") {
                    if (obj.length > 0) {
                        $scope.PaymentLedgerID = obj[0].paymentledgerid;
                        if ($scope.PaymentLedgerID) {
                            M.toast({ html: "Succesfully Done" });
                        }
                        if ($(".CommPayBalance:checked").length > 0) {
                            $(".CommPayBalance:checked").each(function () {
                                var value = $(this).attr("billnumber");
                                $scope.Pay.billnumber = value;
                                if ($scope.PaymentMode != "EditPay") {
                                    //$scope.SavePayment("Settlement");
                                    $scope.SaveSettlement();
                                }
                            })
                        }
                        else {
                            if ($scope.PaymentMode != "EditPay") {
                                //$scope.SavePayment("Settlement");
                                //$scope.SaveSettlement();
                            }
                            //else {
                            //    $scope.SearchPayments();
                            //}
                        }
                        $("#backtohomefromiframe").attr("PaymentLedgerID", $scope.PaymentLedgerID);
                        //formres($scope.PaymentLedgerID);
                    }
                    else {
                        M.toast({ html: "Please try again" });
                    }
                }
                else if (ActionType == "Get Settled Commission Bills") {
                    $scope.SettleComm = obj.table;
                }
                else if (ActionType == "Delete") {
                    $scope.Get_All_Payments($scope.DocumentTypeID, $scope.PaymentType_ID, "1")
                }
                else if (ActionType == "GET LEDGER DOCUMENT TYPES") {
                    $scope.PayDocumentType = obj.table;
                    var doctypeid = urlParam("documenttypeid");

                    if ($scope.DocMode == "Load" && !doctypeid) {
                        setTimeout(function () {
                            $scope.Pay.PayDocTypeID = "2";
                            $("#DD_PayDocType").find("option").removeAttr("selected");
                            $("#DD_PayDocType").find("option[value='2']").attr("selected", "selected");
                            var name = $("#DD_PayDocType").find("option[value='2']").html();
                            $(".PayDocTypeName").html(name);

                        }, 300);
                    }
                }
                else if (ActionType == "Add Settlement") {
                    if ($scope.SettleMode = "Btn") {
                        if (obj.length > 0) {
                            var Return = obj[0].returnvalue;
                            if (Return == "-1" || Return == -1) {
                                M.toast({ html: "Payment and Bill Directions are Same." });
                            }
                            else {
                                M.toast({ html: "Settlement Saved." });
                            }
                        }
                    }
                    else {
                        M.toast({ html: "Succesfully Saved." });
                        $scope.SearchPayments();
                    }
                }
            });
    }
    $scope.SaveSettlement = function () {
        var FeedChannelID = "";
        var sDocumentTypeID1 = $scope.Pay.PayDocTypeID;
        var sDocumentTypeID2 = sDocumentTypeID1;
        var SDocumentID1 = $scope.PaymentLedgerID;
        var SDocumentID2 = $scope.Pay.billnumber;
        var s1Amount = $scope.Pay.NetAmount;
        var s2Amount = s1Amount;
        var PayrollTeamID = "0";
        var PayDirec = $scope.Pay.commissiontypeid;
        if (PayDirec == "1") {
            FeedChannelID = $scope.Pay.entityfeedchannelid;
        }
        else {
            FeedChannelID = $scope.Pay.commissionfeedchannelid;
        }
        $scope.crm_Insert_payment_settlement("Insert", FeedChannelID, sDocumentTypeID1, SDocumentID1, s1Amount, sDocumentTypeID2, SDocumentID2, s2Amount, PayrollTeamID);

    }
    $scope.crm_get_sales_commission_Bills = function (LoginFeedChannelID, EntityFeedChannelID, AssociateFeedChannelID, LeadTagValue, LeadFeedChannelID, SalesBillID,
        BillNumber, BillToFeedChannelID, BillByFeedChannelID, FromYearMonth, ToYearMonth, AgencyFeedChannelID, AgencyContactFeedChannelID, PaymentSettlementStatusID,
        SearchString, Mode, BillList, Billage, Balances, PageID, PageSize) {
        PaymentLedgerFactory.crm_get_sales_commission_Bills(LoginFeedChannelID, EntityFeedChannelID, AssociateFeedChannelID, LeadTagValue, LeadFeedChannelID, SalesBillID,
            BillNumber, BillToFeedChannelID, BillByFeedChannelID, FromYearMonth, ToYearMonth, AgencyFeedChannelID, AgencyContactFeedChannelID, PaymentSettlementStatusID,
            SearchString, BillList, Billage, Balances, PageID, PageSize).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if ((LeadTagValue && LeadTagValue != "0") || BillNumber != "" || SalesBillID != "") {
                    if (SalesBillID) {
                        $scope.Bill_Ob = obj.table;
                        $scope.Bill_Ob1 = obj.table1;
                        $scope.Bill_Ob2 = obj.table2;
                        var bill_number = urlParam("sdocumentid");
                        var da = $filter('filter')($scope.Bill_Ob, { billnumber: bill_number });
                        if (da.length > 0) {
                            $scope.SetBillForm(da[0]);
                        }
                    }
                }
            });
    }
    $(document).on("click", ".ContinueByTrueCaller", function () {
        var val = TrueCallerCheck();
    })
    function LoginUserDetails() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetLoginUserDetail",
            data: {},
            async: false,
            success: function (response) {
                if (response.ContactID == "" || response.ContactID == undefined || response.ContactID == null) {
                    setTimeout(function () {
                        $("#Model_Welcome").modal("open");
                        $(".toast").remove();
                    }, 100);
                    $(".LoginClose").addClass("hide");
                }
                else {
                    $scope.LogUserDetail.ContactID = response.ContactID;
                    //$scope.LogUserDetail.EntityFeedChannelID = response.EntityFeedChannelID;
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
                    var Mode = urlParam("mode");
                    if (Mode) {
                        $scope.PaymentMode = Mode;
                        LoadUrlParam();
                    }
                    if (Mode == "" || Mode == null) {
                        $scope.PaymentMode = "";
                        LoadUrlParam();
                    }
                    else if (Mode == "EditPay") {
                        var paymentledgerid = urlParam("paymentledgerid");
                        if (paymentledgerid) {
                            $scope.Pay.paymentledgerid = paymentledgerid;
                        }
                        $scope.Crm_Insert_payment_ledger("Get", paymentledgerid, $scope.LogUserDetail.EntityFeedChannelID, "", "", "", "",
                            "", "", "", "0", "", "", "INR", "0", "",
                            "", "", "", "", "0", "0", "", "", "",
                            "0", "0", "", "1", "");
                    }
                    else if (Mode == "Bill") {
                        var LeadTagValue = urlParam("leadtagvalue");
                        var SalesBillID = urlParam("salesbillid");
                        $scope.crm_get_sales_commission_Bills($scope.LogUserDetail.LoginFeedChannelID, $scope.LogUserDetail.EntityFeedChannelID, "0", LeadTagValue, "0", SalesBillID,
                            "", "0", "0", "", "", "0", "0", "0",
                            "", "", "", "0", "0", "1", "20");
                    }
                }
                
            }
        })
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
                    basicModal($("#ProfileCompany").find(".modal"));
                }, 1000);
            }
        })
    };
    ProfileCompanyAdd(0);
    $scope.bind_PayDocTypes = function (Mode) {
        $scope.DocMode = Mode;
        $scope.Crm_Insert_payment_ledger("GET LEDGER DOCUMENT TYPES", "0", "0", "", "", "", "",
            "", "", "", "", "", "0", "INR", "0", "",
            "", "", "", "", "0", "0", "", "", "",
            "0", "");
    }
    $scope.ode_insert_company_Executive_workteam = function (ActionType, CompanyFeedChannelID) {
        PaymentLedgerFactory.ode_insert_company_Executive_workteam(ActionType, CompanyFeedChannelID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            if (ActionType == "Get Payroll Team") {
                $scope.PayrollTeams = obj.table;
            }
        });
    }
    var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
    $scope.ode_insert_company_Executive_workteam("Get Payroll Team", EntityFeedChannelID);
    $scope.bind_PaymentChannel = function () {
        PaymentLedgerFactory.bind_PaymentChannel().then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.PayChannel = obj;
        });
    }
    $scope.bind_Payment_instrumentType = function (PaymentChannelID) {
        PaymentLedgerFactory.bind_Payment_instrumentType(PaymentChannelID).then(function mySuccess(response) {
            var obj = $.parseJSON(response.ActionResult.result[0]);
            $scope.Instrument_Type = obj;
        });
    }
    $scope.bind_Payment_instrumentType(0);
    $scope.bind_PaymentChannel();
    $scope.FI_search_page = function (SearchString) {
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        $http.get("/workplace/crm_get_feed_search_pages?SearchString=" + SearchString + "&LoginFeedChannelID=" + LoginFeedChannelID + "&PageTypeID=3&PageCategoryID=87,117&PageID=1&PageSize=20&FeedChannelID=0").then(function mySuccess(response) {
            $scope.FI_Details = response.data._ListingAgencyDev;

            if (SearchString != "") {
                setTimeout(function () {
                    SelectInWrap($("#DD_PayBank"))
                }, 1000)
            }
        });
    }
    $scope.FI_search_page("");
    $scope.contactCompany = function (tabtype) {
        var Data = $("#ProfileCompany").html();
        if (Data.trim() == "") {
            ProfileCompanyAdd(0);
        }
        var From = "Leads";//Only when From Edit Page else do it blank
        contactcompanyModal("open", tabtype, From)
        $rootScope.ChannelPageType();
        var SetPageTypeName = $(".SetPageType[feedchannelpagetypeid='3']").attr("feedchannelpagetype");
        $("#CompanyPageType").val(SetPageTypeName);
        $("#CompanyPageType").attr("feedchannelpagetypeid", "3");
        $rootScope.crm_get_Feed_PageCategory("3");
        var SetPageCategoryName = $(".SetPageCategory[FeedChannelPageCategoryID='99']").attr("feedchannelpagecategory");
        $("#CompanyPageCategory").val(SetPageCategoryName);
        $("#CompanyPageCategory").attr("feedchannelpagecategoryid", "99");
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
    $rootScope.SelectCompany = function (Mode) {
        var tt = this.x;
        var Canedit = tt.Canedit;
        var FormType = $rootScope.Contact_FormType;

         if (FormType == "PayBy") {
            if (Mode == "Company") {
                $scope.Pay.entitytitle = tt.pagetitle;
                $scope.Pay.entitylogo = tt.pagelogo;
                $scope.Pay.entityfeedchannelid = tt.pagefeedchannelid;
                $scope.ode_insert_FeedChannel_Bank_Accounts(tt.pagefeedchannelid, "BankPayBy");
            }
            else {
                $scope.Pay.entitytitle = tt.FeedChannelTitle;
                $scope.Pay.entitylogo = tt.FeedChannelLogo;
                $scope.Pay.entityfeedchannelid = tt.FeedChannel_ID;
                $scope.ode_insert_FeedChannel_Bank_Accounts(tt.FeedChannel_ID, "BankPayBy");
             }
            $scope.GetBalance();
        }
        else if (FormType == "PayTo") {
            if (Mode == "Company") {
                $scope.Pay.commissionlogo = tt.pagelogo;
                $scope.Pay.commissiontitle = tt.pagetitle;
                $scope.Pay.commissionfeedchannelid = tt.pagefeedchannelid;
                $scope.ForAgency = 1;
                $scope.GetExecutives("BookPayment", $scope.Pay.commissionfeedchannelid);
                $scope.ode_insert_FeedChannel_Bank_Accounts(tt.pagefeedchannelid, "BankPayTo");
            }
            else {
                $scope.ForAgency = 0;
                $scope.Pay.commissionlogo = tt.FeedChannelLogo;
                $scope.Pay.commissiontitle = tt.FeedChannelTitle;
                $scope.Pay.commissionfeedchannelid = tt.FeedChannel_ID;
                $scope.ode_insert_FeedChannel_Bank_Accounts(tt.FeedChannel_ID, "BankPayTo");
            }
            $scope.GetBalance();
        }
    }
    $scope.GetBalance = function (Mode) {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var BillByFeedChannelID = "0";
        var BillToFeedChannelID = "0";
        var LedgerFeedChannelID = "0";
        var OnlyDebits = "0";
        var OnlyCredits = "0";
        //var PayDirec = $("#PayDirec").val();
        var PayDirec = $scope.Pay.commissiontypeid;
        if (!PayDirec || PayDirec == "0") {
            M.toast({ html: "Select Payment Direction" });
        }
        else if (PayDirec == "1") {
            BillToFeedChannelID = $scope.Pay.entityfeedchannelid;//Select Payment BY
            LedgerFeedChannelID = BillToFeedChannelID;
            OnlyDebits = "1";
        }
        else if (PayDirec == "-1") {
            BillByFeedChannelID = $scope.Pay.commissionfeedchannelid;//Select Payment To
            LedgerFeedChannelID = BillByFeedChannelID;
            OnlyCredits = "1";
        }
        $scope.crm_insert_general_ledger("Get Ledger", EntityFeedChannelID, "2", "0", LedgerFeedChannelID, OnlyDebits, OnlyCredits, "1");
        //$scope.crm_insert_Sales_Commission_bills("get Balances", "", EntityFeedChannelID, BillByFeedChannelID, BillToFeedChannelID, "", "", "0",
        //    "0", "", "0");
    }
    $scope.crm_insert_general_ledger = function (ActionType, EntityFeedChannelID, DocumentTypeID, PayrollTeamID, LedgerFeedChannelID, OnlyDebits, OnlyCredits, Pending) {
        PaymentLedgerFactory.crm_insert_general_ledger(ActionType, EntityFeedChannelID, DocumentTypeID, "", "", "", PayrollTeamID, "",
            "", "", "", "", "", "0", "0",
            "INR", "0", LedgerFeedChannelID, OnlyDebits, OnlyCredits, Pending).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Get Ledger") {
                    $scope.CommBalances = obj.table1;
                    setTimeout(function () {
                        var billnumber = $scope.Pay.billnumber;
                        $(".CommPayBalance").removeAttr("checked");
                        $(".CommPayBalance[billnumber='" + billnumber + "']").attr("checked", "checked");
                        $(".CommPayBalance[billnumber='" + billnumber + "']").prop("checked", true);
                        $scope.CalBalance();
                    }, 1000);

                }
            });
    }
    $scope.crm_insert_Sales_Commission_bills = function (ActionType, BillNumber, EntityFeedChannelID, BillByFeedChannelID, BillToFeedChannelID, BillDateTime, BillDocumentPath, FromCommissionLedgerID,
        ToCommissionLedgerID, Currency, Amount, getCommissionLedgerID, Mode, LedgerFeedChannelID, PayrollTeamID) {
        if (!getCommissionLedgerID) {
            getCommissionLedgerID = "0";
        }
        if (!LedgerFeedChannelID) {
            LedgerFeedChannelID = "0";
        }
        if (!PayrollTeamID) {
            PayrollTeamID = "0";
        }
        var BillDirection = "-1";
        if (ActionType == "Insert") {
            if (EntityFeedChannelID == BillToFeedChannelID) {
                BillDirection = "1";
            }
        }
        PaymentLedgerFactory.crm_insert_Sales_Commission_bills(ActionType, BillNumber, EntityFeedChannelID, BillByFeedChannelID, BillToFeedChannelID, BillDateTime, BillDocumentPath, FromCommissionLedgerID,
            ToCommissionLedgerID, Currency, Amount, getCommissionLedgerID, LedgerFeedChannelID, PayrollTeamID, BillDirection).then(function mySuccess(response) {
                if (!getCommissionLedgerID) {
                    getCommissionLedgerID = "0";
                }
                var obj = $.parseJSON(response.ActionResult.result[0]);
                if (ActionType == "Get") {

                    $scope.BillCommRecords = obj.table;
                    $scope.BillCommTaxAdd = obj.table1;
                    $scope.BillCommTaxLess = obj.table2;
                    $scope.BillCommTotal = obj.table3;
                    if (Mode == "Edit") {
                        var ob = obj.table[0];
                        $scope.BillByOb.commissionledgerid = ob.fromcommissionledgerid;
                        $scope.BillToOb.commissionledgerid = ob.tocommissionledgerid;
                        var commissionLedgerID = "0";
                        var Edit = "";
                        if (ob.fromcommissionledgerid && ob.fromcommissionledgerid != "0") {
                            $scope.GetCommBillLedger("", ob.billbyfeedchannelid, "BillBy", "-1");
                            commissionLedgerID = ob.fromcommissionledgerid;
                            Edit = "EditBy";
                        }
                        if (ob.tocommissionledgerid && ob.tocommissionledgerid != "0") {
                            $scope.GetCommBillLedger("", ob.billtofeedchannelid, "BillTo", "1");
                            commissionLedgerID = ob.tocommissionledgerid;
                            Edit = "EditTo";
                        }

                        $scope.BillModel.BillDateTime = ob.billdatetime;
                        $scope.BillModel.BillNumber = ob.billnumber;
                        $scope.BillUnbilled = ob.amount;
                        $scope.BillBy_Name = ob.billbytitle;
                        $scope.BillBy_Pic = ob.billbylogo;
                        $scope.BillBy_FeedChannelID = ob.billbyfeedchannelid;
                        $scope.BillTo_Name = ob.billtotitle;
                        $scope.BillTo_Pic = ob.billtologo;
                        $scope.BillTo_FeedChannelID = ob.billtofeedchannelid;
                        if (!EntityFeedChannelID || EntityFeedChannelID == "0") {
                            EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                        }
                        $scope.crm_insert_Commission_ledger("Get", EntityFeedChannelID, "", "0", "0", "0", "0", "0",
                            commissionLedgerID, "-1", "0", "0", "0", Edit);
                    }
                }
                else if (ActionType == "Insert") {
                    var obj = $.parseJSON(response.ActionResult.result[0]);
                    $scope.BillModel.BillNumber = obj[0].billnumber;
                    $scope.BillModel.ReturnValue = obj[0].returnvalue;
                    if ($scope.BillModel.ReturnValue < 0) {
                        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons red-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Billing Limits not available</div></div>' });
                        return false;
                    }
                    else {
                        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Line Saved & Updated</div></div>' });
                    }
                    if (!EntityFeedChannelID || EntityFeedChannelID == "0") {
                        EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                    }
                    $scope.crm_insert_Sales_Commission_bills("Get", $scope.BillModel.BillNumber, EntityFeedChannelID, "0", "0", "", "", "0",
                        "0", "INR", "0");
                }
                else if (ActionType == "Delete") {
                    var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
                    var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
                    $scope.crm_get_sales_commission_Bills(LoginFeedChannelID, EntityFeedChannelID, "0", $scope.BillModel.LeadTagValue, "0", "",
                        "", "0", "0", "", "", "0", "0", "0",
                        "", "", "0", "0", "0", "1", "20");
                }
                else if (ActionType == "Delete bill line") {
                    $scope.crm_insert_Sales_Commission_bills("Get", $scope.BillModel.BillNumber, EntityFeedChannelID, "0", "0", "", "", "0",
                        "0", "INR", "0");
                }
                else if (ActionType == "get Balances") {
                    $scope.CommBalances = obj.table;
                }
                else if (ActionType == "get Payment Details") {
                    $scope.CommPaid = obj.table;
                }
            });
    }

    
    
    $scope.CalBalance = function () {
        var value = "";
        var tds = "";
        $scope.Pay.TDS = 0;
        if ($(".CommPayBalance:checked").length == 0) {
            //$scope.Pay.Amount = 0;
            //$scope.Pay.TDS = 0;
            $scope.Pay.TotalPayBalance = $scope.Currency_Symbol + " " + 0;
            //$scope.Pay.TotalPayTDS = $scope.Currency_Symbol + " " + $scope.Pay.TDS;
            $scope.Pay.Amount = $scope.Pay.Balance;
            $scope.Pay.TDS = $scope.Pay.OnloadTDS;
        }
        $(".CommPayBalance:checked").each(function () {
            if (value == "") {
                value = $(this).val();
                //tds = $(this).attr("tds");
                value = parseFloat(value);
            }
            else {
                var NewValue = $(this).val();
                //var NewTDS = $(this).attr("tds");
                value = parseFloat(value) + parseFloat(NewValue);
                //tds = parseFloat(tds) + parseFloat(NewTDS);
            }
            if (value == "") {
                $scope.Pay.Amount = $scope.Pay.Balance;
                $scope.Pay.TDS = $scope.Pay.OnloadTDS;
                //$scope.Pay.TDS = "0";
            }
            else {
                $scope.Pay.Amount = value;
                //$scope.Pay.TDS = tds;
            }
            $scope.Pay.TotalPayBalance = $scope.Currency_Symbol + " " + $scope.Pay.Amount;
            //$scope.Pay.TotalPayTDS = $scope.Currency_Symbol + " " + $scope.Pay.TDS;
        });
        $scope.TDSChange();
    }
    $scope.SetEditForm = function (ob) {
        $(".PayDirDisab").removeClass("disabled-content");
        $(".PayDocDisab").removeClass("disabled-content");
        $scope.ForAgency = 0;
        $scope.Pay.paymentledgerid = ob.paymentledgerid;
        $scope.Pay.Balance = ob.amount;
        $scope.Pay.billnumber = ob.billnumber;
        $scope.Pay.TDS = ob.tds;
        $scope.Pay.OnloadTDS = ob.tds;
        $scope.Pay.Shortage = ob.shortage;
        $scope.Pay.NetAmount = ob.netamount;
        $scope.Pay.Amount = ob.amount;
        $scope.Pay.PaymentDate = ob.paymentdatetime;
        $scope.Pay.PaymentChannelID = ob.paymentchannelid;
        $scope.Pay.PayDocTypeID = ob.paymentfordocumenttypeid;
        var DocTypeID = $scope.Pay.PayDocTypeID;
        $("#DD_PayDocType").find("option").removeAttr("selected");
        $("#DD_PayDocType").find("option[value='" + DocTypeID + "']").attr("selected", "selected");
        var name = $("#DD_PayDocType").find("option[value='" + DocTypeID + "']").html();
        $(".PayDocTypeName").html(name);
        $(".PChannelName").html(ob.paymentchannel);;
        $scope.Pay.PaymentInstrumentID = ob.paymentinstrumenttypeid;
        $(".PInstruName").html(ob.paymentinstrument_description);
        $scope.Pay.InstrumentID = ob.instrumentid;
        $scope.Pay.BankFeedChannelID = ob.negotiatingbankfeedchannelid;
        $(".PayBankName").html(ob.banktitle);
        $("#PaymentDescription").val(ob.paymentdescription);
        $scope.TDSChange();
        $scope.Pay.entitytitle = ob.paymentbytitle;
        $scope.Pay.entitylogo = ob.paymentbylogo;
        $scope.Pay.entityfeedchannelid = ob.paymentbyfeedchannelid;
        $scope.Pay.PayrollTeamID = ob.payrollteamid;
        $(".PayrollTeamName").html(ob.payrollteamdescription);

        $scope.Pay.commissionlogo = ob.paymenttologo;
        $scope.Pay.commissiontitle = ob.paymenttotitle;
        $scope.Pay.commissionfeedchannelid = ob.paymenttofeedchannelid;
        $scope.Pay.PaymentToContactLogo = ob.paymenttocontactlogo;
        $scope.Pay.PaymentToContactTitle = ob.paymenttocontacttitle;
        $scope.Pay.PaymentToContactFeedChannelID = ob.paymenttocontactfeedchannelid;
        $scope.Pay.fbillamount = "";
        $scope.Pay.commissiontypeid = parseInt(ob.paymenttypeid);
        $scope.Pay.commissionledgerid = "0";
        $scope.Pay.fbilldirection = ob.paymentdirection;
        $(".PayDirDisab").addClass("disabled-content");
        if (ob.paymenttofeedchannelid && ob.paymenttofeedchannelid != "0") {
            GetTagAgency("", "0", ob.paymenttofeedchannelid, "CheckBookPayTo");
        }
        $scope.GetBalance();
    
    }
    $scope.SetBillForm = function (ob) {
        $scope.ForAgency = 0;
        $scope.Pay.Balance = ob.totalamount;
        $scope.Pay.billnumber = ob.billnumber;
        $scope.Pay.TDS = ob.tds;
        $scope.Pay.Shortage = 0;
        $scope.Pay.NetAmount = ob.netamount;
        $scope.Pay.Amount = ob.totalamount;
        $scope.TDSChange();
        $scope.Pay.entitytitle = ob.billtotitle;
        $scope.Pay.entitylogo = ob.billtologo;
        $scope.Pay.entityfeedchannelid = ob.billtofeedchannelid;
        $scope.Pay.payrollteamdescription = ob.payrollteamdescription;
        $scope.Pay.PayrollTeamID = 0;
        $(".PayrollTeamName").html("Select");
        var da = $filter('filter')($scope.Bill_Ob1, { billnumber: ob.billnumber });
        if (da.length > 0) {
            da = da[0];
            $(".PayrollTeamName").html(da.frompayrollteamname);
            $scope.Pay.PayrollTeamID = da.frompayrollteamid;
        }
        $scope.Pay.commissionlogo = ob.billbylogo;
        $scope.Pay.commissiontitle = ob.billbytitle;
        $scope.Pay.commissionfeedchannelid = ob.billbyfeedchannelid;
        $scope.Pay.PaymentToContactLogo = "";
        $scope.Pay.PaymentToContactTitle = "Select";
        $scope.Pay.PaymentToContactFeedChannelID = "0";
        $scope.Pay.fbillamount = "";
        $scope.Pay.commissiontypeid = parseInt(ob.billdirection) * -1;
        $scope.Pay.commissionledgerid = "0";
        $("#DD_PayDirec").find("option").removeAttr("selected");
        $("#DD_PayDirec").find("option[value='" + $scope.Pay.commissiontypeid + "']").attr("selected", "selected");
        var name = $("#DD_PayDirec").find("option[value='" + $scope.Pay.commissiontypeid + "']").html();
        $scope.Pay.fbilldirection = name;
        $(".PayDirDisab").addClass("disabled-content");
        $(".PayDocDisab").addClass("disabled-content");
        if (ob.billbyfeedchannelid && ob.billbyfeedchannelid != "0") {
            GetTagAgency("", "0", ob.billbyfeedchannelid, "CheckBookPayTo");
        }
        $scope.GetBalance();

    }

    $scope.SavePayment = function (Mode) {
        var ActionType = "Insert";
        var PaymentLedgerID = "";
        if ($scope.PaymentMode == "EditPay") {
            PaymentLedgerID = $scope.Pay.paymentledgerid;
        }
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        var PaymentDateTime = $scope.Pay.PaymentDate;
        var PaymentByFeedChannelID = $scope.Pay.entityfeedchannelid;
        var PaymentChannelID = $scope.Pay.PaymentChannelID;
        var PaymentInstrumentTypeID = $scope.Pay.PaymentInstrumentID;
        var InstrumentID = $scope.Pay.InstrumentID;
        var NegotiatingBankFeedChannelID = $scope.Pay.BankFeedChannelID;
        var PayrollTeamID = $scope.Pay.PayrollTeamID;
        var PaymentToFeedChannelID = $scope.Pay.commissionfeedchannelid;
        var PaymentToContactFeedChannelID = $scope.Pay.PaymentToContactFeedChannelID;
        var PaymentTypeID = $("#PayDirec").val();
        var DocumentTypeID = $scope.Pay.PayDocTypeID;
        var Currency = "INR";
        var Amount = $scope.Pay.Amount;
        var PaymentDescription = $("#PaymentDescription").val();
        var PaymentStatusID = "0";
        var UniversalTransactionID = "0";
        var SCommissionLedgerID = "0";
        var SPaymentLedgerID = "0";
        var sDocumentTypeID = "0";
        var sDocumentID = "0";
        var AutoSettle = "0";
        var TDS = $scope.Pay.TDS;
        var Shortage = $scope.Pay.Shortage;
        var ToBankFeedChannelID = $scope.Pay.ToBankID;
        var ByBankFeedChannelID = $scope.Pay.ByBankID;
        var BankCharges = $scope.Pay.BankCharges;
        //var DocumentTypeID = "2";
        var InstrumentImage = "";
        if (Mode == "Settlement" && $scope.PaymentMode != "EditPay") {
            ActionType = "Add Settlement";
            $scope.SettleMode = "";
            //SCommissionLedgerID = $scope.Pay.commissionledgerid;
            SPaymentLedgerID = $scope.PaymentLedgerID;
            sDocumentID = $scope.Pay.billnumber;
            //sDocumentTypeID = "2";
            sDocumentTypeID = $scope.Pay.PayDocTypeID;
            PaymentDateTime = "";
            PaymentByFeedChannelID = "";
            PaymentChannelID = "";
            PaymentInstrumentTypeID = "";
            InstrumentID = "";
            NegotiatingBankFeedChannelID = "";
            PayrollTeamID = "";
            PaymentToFeedChannelID = "";
            PaymentToContactFeedChannelID = "";
            PaymentTypeID = "";
            Amount = "0";
            PaymentDescription = "";
        }
        else {
            if (!PaymentTypeID || PaymentTypeID == "0") {
                M.toast({ html: "Select Payment Direction" }, 1000);
                return false;
            }
            else if (!PaymentByFeedChannelID || PaymentByFeedChannelID == "0") {
                M.toast({ html: "Select Payment By" }, 1000);
                return false;
            }
            else if (!PaymentToFeedChannelID || PaymentToFeedChannelID == "0") {
                M.toast({ html: "Select Payment To" }, 1000);
                return false;
            }
            else if (!PaymentDateTime) {
                M.toast({ html: "Select Date" }, 1000);
                return false;
            }
            else if (!PaymentChannelID || PaymentChannelID == "0") {
                M.toast({ html: "Select Payment Channel" }, 1000);
                return false;
            }
            else if (!DocumentTypeID || DocumentTypeID == "0") {
                M.toast({ html: "Select Document Type" }, 1000);
                return false;
            }
            else if (!PaymentInstrumentTypeID || PaymentInstrumentTypeID == "0") {
                M.toast({ html: "Select Payment Instrument Type" }, 1000);
                return false;
            }
            else if (!NegotiatingBankFeedChannelID || NegotiatingBankFeedChannelID == "0") {
                if (PaymentInstrumentTypeID != "5") {
                    M.toast({ html: "Select Bank" }, 1000);
                    return false;
                }
            }
            else if (!InstrumentID || InstrumentID == "0") {
                M.toast({ html: "Enter Instrument No" }, 1000);
                return false;
            }
            else if ((!Amount && Amount < 0) || Amount == "0") {
                M.toast({ html: "Enter Amount" }, 1000);
                return false;
            }
        }
        $(".DisSave").addClass("disabled-content");
        $scope.Crm_Insert_payment_ledger(ActionType, PaymentLedgerID, EntityFeedChannelID, PaymentDateTime, PaymentByFeedChannelID, PaymentChannelID, PaymentInstrumentTypeID,
            InstrumentID, NegotiatingBankFeedChannelID, PayrollTeamID, PaymentToFeedChannelID, PaymentToContactFeedChannelID, PaymentTypeID, Currency, Amount, PaymentDescription,
            PaymentStatusID, UniversalTransactionID, SCommissionLedgerID, SPaymentLedgerID, AutoSettle, TDS, InstrumentImage, sDocumentTypeID, sDocumentID,
            Shortage, DocumentTypeID, "0", "1", "", "", "", ByBankFeedChannelID, ToBankFeedChannelID, BankCharges);
    }
    $scope.bind_PayDocTypes("Load");
    $(document).on('click', '.SelectExecutive', function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        var FeedChannelLogo = $(this).attr("FeedChannelLogo");
            $scope.$apply(function () {
                $scope.Pay.PaymentToContactLogo = FeedChannelLogo;
                $scope.Pay.PaymentToContactTitle = FeedChannelTitle;
                $scope.Pay.PaymentToContactFeedChannelID = FeedChannelID;
            });
        
    });
    $scope.GetExecutives = function (type, EntityFeedChannelID) {
        $scope.ExecType = type;
        if (type == "AgencyAssoBooking") {
            EntityFeedChannelID = $scope.main_model.agencyfeedchannelid;
        }
        if (!EntityFeedChannelID || EntityFeedChannelID == "0") {
            EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        }
        $scope.GetProfileCompanyExecutives("0", EntityFeedChannelID, "");
    }
    $scope.GetProfileCompanyExecutives = function (companyId, CompanyFeedChannelID, SearchString) {
        $http.get("/Web/GetProfileCompanyExecutives?companyId=" + companyId + "&EmployeeID=0&AutoID=0&SearchString=" + SearchString + "&CompanyFeedChannelID=" + CompanyFeedChannelID).then(function mySuccess(response) {
            $scope.Executives = response.data;
        });
    }
    $scope.crm_Insert_payment_settlement = function (ActionType, FeedChannelID, sDocumentTypeID1, SDocumentID1, s1Amount, sDocumentTypeID2, SDocumentID2, s2Amount, PayrollTeamID) {
        var EntityFeedChannelID = $scope.LogUserDetail.EntityFeedChannelID;
        PaymentLedgerFactory.crm_Insert_payment_settlement(ActionType, EntityFeedChannelID, "INR", "0", FeedChannelID, sDocumentTypeID1, SDocumentID1,
            s1Amount, "", sDocumentTypeID2, SDocumentID2, s2Amount, "", "", "", PayrollTeamID).then(function mySuccess(response) {
                var obj = $.parseJSON(response.ActionResult.result[0]);
            });
    }
    $scope.ode_insert_FeedChannel_Bank_Accounts = function (FeedChannelID,Mode) {
        $http.get("/workplace/GetBankAccountList?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            var ob = $.parseJSON(response.data.ActionResult.result);
            if (Mode) {
                $scope[Mode] = ob;
                setTimeout(function () {
                    if (ob.length > 0) {
                    if (Mode == "BankPayTo") {
                        $scope.Pay.ToBankID = ob[0].bankfeedchannelid;
                        $(".ToBankName").html(ob[0].title);
                    }
                    else if (Mode == "BankPayBy") {
                        $scope.Pay.ByBankID = ob[0].bankfeedchannelid;
                        $(".ByBankName").html(ob[0].title);
                        }
                    }
                }, 1000);

            }
            else {
                $scope.CompanyBankLists = ob;
            }
        });
    }
    function GetTagAgency(SearchString, MyPagesOnly, FeedChannelID, Mode) {
        if (!FeedChannelID) {
            FeedChannelID = "0";
        }
        var LoginFeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
        PaymentLedgerFactory.crm_get_feed_search_pages(LoginFeedChannelID, "3", "99", "1", "20", FeedChannelID, SearchString, MyPagesOnly).then(function mySuccess(response) {
            $scope.AgencyList = response;
            if (Mode == "CheckBookPayTo") {
                if ($scope.AgencyList._ListingAgencyDev.length > 0) {
                    $scope.ForAgency = 1;
                    $scope.GetExecutives("BookPayment", FeedChannelID);
                }
                else {
                    $scope.ForAgency = 0;
                }
            }
        });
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
    function LoadUrlParam() {
        var paymenttypeid = urlParam("paymenttypeid");//billdirection
        if (paymenttypeid) {
            $(".PayDirDisab").addClass("disabled-content");
            if ($scope.PaymentMode == "EditPay") {
                $scope.Pay.commissiontypeid = parseInt(paymenttypeid) * -1;
                $scope.Pay.fbilldirection = $("#DD_PayDirec").find("option[value='" + paymenttypeid + "']").html();
            }
            else {
                $scope.Pay.commissiontypeid = parseInt(paymenttypeid);
                $scope.Pay.fbilldirection = $("#DD_PayDirec").find("option[value='" + $scope.Pay.commissiontypeid + "']").html();
            }

        }
        var doctypeid = urlParam("documenttypeid");
        if (doctypeid) {
            $scope.Pay.PayDocTypeID = doctypeid;
            setTimeout(function run() {
                if ($scope.PayDocumentType) {
                    var ob = $filter('filter')($scope.PayDocumentType, { documenttypeid: doctypeid });
                    $(".PayDocTypeName").html(ob[0].documenttype);
                    $(".PayDocDisab").addClass("disabled-content");
                }
                else {
                    setTimeout(run, 100);
                }
            }, 100)
            
        }
        var paymentbyfeedchannelid = urlParam("paymentbyfeedchannelid");
        if (paymentbyfeedchannelid) {
            $scope.Pay.entityfeedchannelid = paymentbyfeedchannelid;
            var ob = GetUserName(paymentbyfeedchannelid);
            $scope.Pay.entitytitle = ob.full_name;
            $scope.Pay.entitylogo = ob.Profile_Pic;
            $(".PayByDisab").addClass("disabled-content");
            $scope.GetBalance();
            $scope.ode_insert_FeedChannel_Bank_Accounts(paymentbyfeedchannelid, "BankPayBy");

        }
        var payrollteamid = urlParam("payrollteamid");
        if (payrollteamid) {
            $scope.Pay.PayrollTeamID = payrollteamid;
            setTimeout(function runp() {
                if ($scope.PayrollTeams) {
                    var ob = $filter('filter')($scope.PayrollTeams, { payrollteamid: payrollteamid });
                    $(".PayrollTeamName").html(ob[0].payrollteamdescription);
                    $(".PayTeamDisab").addClass("disabled-content");
                }
                else {
                    setTimeout(runp, 100);
                }
            }, 100)
        }
        var paymenttofeedchannelid = urlParam("paymenttofeedchannelid");
        if (paymenttofeedchannelid) {
            $scope.Pay.commissionfeedchannelid = paymenttofeedchannelid;
            var ob = GetUserName(paymenttofeedchannelid);
            $scope.Pay.commissiontitle = ob.full_name;
            $scope.Pay.commissionlogo = ob.Profile_Pic;

            $(".PayToDisab").addClass("disabled-content");
            GetTagAgency("", "0", paymenttofeedchannelid, "CheckBookPayTo");
            $scope.GetBalance();
            $scope.ode_insert_FeedChannel_Bank_Accounts(paymenttofeedchannelid, "BankPayTo");
        }
        var paymenttocontactfeedchannelid = urlParam("paymenttocontactfeedchannelid");
        if (paymenttocontactfeedchannelid) {
            $scope.Pay.PaymentToContactFeedChannelID = paymenttocontactfeedchannelid;
            var ob = GetUserName(paymenttocontactfeedchannelid);
            $scope.Pay.PaymentToContactTitle = ob.full_name;
            $scope.Pay.PaymentToContactLogo = ob.Profile_Pic;
        }

        var paymentledgerid = urlParam("paymentledgerid");
        if (paymentledgerid) {
            $scope.Pay.paymentledgerid = paymentledgerid;
        }
        var amount = urlParam("amount");
        if (amount) {
            $scope.Pay.Balance = amount;
            $scope.Pay.Amount = amount;
        }
        var billnumber = urlParam("sdocumentid");
        if (billnumber) {
            $scope.Pay.billnumber = billnumber;
        }
        var tds = urlParam("tds");
        if (tds) {
            $scope.Pay.TDS = tds;
        }
        var shortage = urlParam("shortage");
        if (shortage) {
            $scope.Pay.Shortage = shortage;
        }
        var NetAmount = urlParam("netamount");
        if (NetAmount) {
            $scope.Pay.NetAmount = NetAmount;
        }
        var PaymentDate = urlParam("paymentdate");
        if (PaymentDate) {
            $scope.Pay.PaymentDate = PaymentDate;
        }
        var channelid = urlParam("channelid");
        if (channelid) {
            $scope.Pay.PaymentChannelID = channelid;
            setTimeout(function run2() {
                if ($scope.PayChannel) {
                    var ob = $filter('filter')($scope.PayChannel, { paymentchannel_id: channelid });
                    $(".PChannelName").html(ob[0].paymentchannel);
                    $(".PayChannelDisab").addClass("disabled-content");
                }
                else {
                    setTimeout(run2, 100);
                }
            }, 100)
        }
        
        var instrumenttypeid = urlParam("instrumenttypeid");
        if (instrumenttypeid) {
            $scope.Pay.PaymentInstrumentID = instrumenttypeid;
            setTimeout(function run2() {
                if ($scope.Instrument_Type) {
                    var ob = $filter('filter')($scope.Instrument_Type, { paymentinstrument_typeid: instrumenttypeid });
                    $(".PInstruName").html(ob[0].paymentinstrument_description);
                    $(".PayInsDisab").addClass("disabled-content");
                }
                else {
                    setTimeout(run2, 100);
                }
            }, 100)
            //$(".PInstruName").html(paymentinstrument_description);
        }
        
        var bankfeedchannelid = urlParam("bankfeedchannelid");
        if (bankfeedchannelid) {
            $scope.Pay.BankFeedChannelID = bankfeedchannelid;
            $(".PayBankName").html(GetUserName(bankfeedchannelid).full_name);
            $(".PayBankDisab").addClass("disabled-content");
        }
        var instrumentid = urlParam("instrumentid");
        if (instrumentid) {
            $scope.Pay.InstrumentID = instrumentid;
        }
        var description = urlParam("description");
        if (description) {
            $("#PaymentDescription").val(description);
        }
        $scope.TDSChange();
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
                    M.toast({ html: "Otp verification successful." }, 1000);
                    $("#UserLoginPopup").modal("close");
                    if (msg == "No Name") {
                        Saveusersignin();
                    }
                    window.location.reload();
                    //else {
                    //    if (NewFrom == "") {
                    //        window.location.reload();
                    //    }
                    //    else {
                    //        var Url = window.location.href;
                    //        Url = Url + "&NewFrom=" + NewFrom;
                    //        window.location.href = Url;
                    //        window.location.reload();
                    //    }
                    //}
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
    LoginUserDetails();
    //End LoginSection
});

app.factory('PaymentLedgerFactory', function ($http, $timeout, $q) {
    return {
        Crm_Insert_payment_ledger: function (ActionType, PaymentLedgerID, EntityFeedChannelID, PaymentDateTime, PaymentByFeedChannelID, PaymentChannelID, PaymentInstrumentTypeID,
            InstrumentID, NegotiatingBankFeedChannelID, PayrollTeamID, PaymentToFeedChannelID, PaymentToContactFeedChannelID, PaymentTypeID, Currency, Amount, PaymentDescription,
            PaymentStatusID, UniversalTransactionID, SCommissionLedgerID, SPaymentLedgerID, AutoSettle, TDS, InstrumentImage, sDocumentTypeID, sDocumentID,
            Shortage, DocumentTypeID, PendingPayment, PageID, SearchString, FromYearMonth, ToYearMonth, ByBankFeedChannelID, ToBankFeedChannelID, BankCharges
        ) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'PaymentLedgerID': PaymentLedgerID, 'EntityFeedChannelID': EntityFeedChannelID, 'PaymentDateTime': PaymentDateTime,
                'PaymentByFeedChannelID': PaymentByFeedChannelID, 'PaymentChannelID': PaymentChannelID, 'PaymentInstrumentTypeID': PaymentInstrumentTypeID,
                'InstrumentID': InstrumentID, 'NegotiatingBankFeedChannelID': NegotiatingBankFeedChannelID, 'PayrollTeamID': PayrollTeamID,
                'PaymentToFeedChannelID': PaymentToFeedChannelID, 'PaymentToContactFeedChannelID': PaymentToContactFeedChannelID, 'PaymentTypeID': PaymentTypeID,
                'Currency': Currency, 'Amount': Amount, 'PaymentDescription': PaymentDescription, 'PaymentStatusID': PaymentStatusID,
                'UniversalTransactionID': UniversalTransactionID, 'SCommissionLedgerID': SCommissionLedgerID, 'SPaymentLedgerID': SPaymentLedgerID, 'AutoSettle': AutoSettle,
                'TDS': TDS, 'InstrumentImage': InstrumentImage, 'sDocumentTypeID': sDocumentTypeID, 'sDocumentID': sDocumentID,
                'Shortage': Shortage, 'DocumentTypeID': DocumentTypeID, 'PendingPayment': PendingPayment, 'PageID': PageID, 'SearchString': SearchString,
                'FromYearMonth': FromYearMonth, 'ToYearMonth': ToYearMonth
            });
            $http({ method: 'POST', url: '/OxyzenCRM/Crm_Insert_payment_ledger', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_insert_Sales_Commission_bills: function (ActionType, BillNumber, EntityFeedChannelID, BillByFeedChannelID, BillToFeedChannelID, BillDateTime, BillDocumentPath, FromCommissionLedgerID,
            ToCommissionLedgerID, Currency, Amount, getCommissionLedgerID, LedgerFeedChannelID, PayrollTeamID, BillDirection) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'BillNumber': BillNumber, 'EntityFeedChannelID': EntityFeedChannelID, 'BillByFeedChannelID': BillByFeedChannelID,
                'BillToFeedChannelID': BillToFeedChannelID, 'BillDateTime': BillDateTime, 'BillDocumentPath': BillDocumentPath, 'FromCommissionLedgerID': FromCommissionLedgerID,
                'ToCommissionLedgerID': ToCommissionLedgerID, 'Currency': Currency, 'Amount': Amount, 'getCommissionLedgerID': getCommissionLedgerID,
                'LedgerFeedChannelID': LedgerFeedChannelID, 'PayrollTeamID': PayrollTeamID, 'BillDirection': BillDirection
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_Sales_Commission_bills', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        ode_insert_company_Executive_workteam: function (ActionType, CompanyFeedChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'ActionType': ActionType, 'CompanyFeedChannelID': CompanyFeedChannelID });
            $http({ method: 'POST', url: '/OxyzenCRM/ode_insert_company_Executive_workteam', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        bind_PaymentChannel: function () {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({});
            $http({ method: 'POST', url: '/OxyzenCRM/bind_PaymentChannel', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        bind_Payment_instrumentType: function (PaymentChannelID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({ 'PaymentChannelID': PaymentChannelID });
            $http({ method: 'POST', url: '/OxyzenCRM/bind_Payment_instrumentType', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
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
        crm_get_sales_commission_Bills: function (LoginFeedChannelID, EntityFeedChannelID, AssociateFeedChannelID, LeadTagValue, LeadFeedChannelID, SalesBillID,
            BillNumber, BillToFeedChannelID, BillByFeedChannelID, FromYearMonth, ToYearMonth, AgencyFeedChannelID, AgencyContactFeedChannelID, PaymentSettlementStatusID,
            SearchString, BillList, Billage, Balances, PageID, PageSize) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'LoginFeedChannelID': LoginFeedChannelID, 'EntityFeedChannelID': EntityFeedChannelID, 'AssociateFeedChannelID': AssociateFeedChannelID, 'LeadTagValue': LeadTagValue,
                'LeadFeedChannelID': LeadFeedChannelID, 'SalesBillID': SalesBillID, 'BillNumber': BillNumber, 'BillToFeedChannelID': BillToFeedChannelID, 'BillByFeedChannelID': BillByFeedChannelID,
                'FromYearMonth': FromYearMonth, 'ToYearMonth': ToYearMonth, 'AgencyFeedChannelID': AgencyFeedChannelID, 'AgencyContactFeedChannelID': AgencyContactFeedChannelID,
                'PaymentSettlementStatusID': PaymentSettlementStatusID, 'SearchString': SearchString, 'BillList': BillList, 'Billage': Billage,
                'Balances': Balances, 'PageID': PageID, 'PageSize': PageSize
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_get_sales_commission_Bills', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_insert_general_ledger: function (ActionType, EntityFeedChannelID, DocumentTypeID, DocumentID, DocumentDateTime, Description, PayrollTeamID, PayYearMonth,
            ExpenseDistributionRecID, SalesExpensesTransactionID, Approved, PaymentSettlementStatusID, DocumentDirection, ByFeedChannelID, ToFeedChannelID,
            Currency, Amount, LedgerFeedChannelID, OnlyDebits, OnlyCredits, Pending) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'EntityFeedChannelID': EntityFeedChannelID, 'DocumentTypeID': DocumentTypeID, 'DocumentID': DocumentID, 'DocumentDateTime': DocumentDateTime,
                'Description': Description, 'PayrollTeamID': PayrollTeamID, 'PayYearMonth': PayYearMonth, 'ExpenseDistributionRecID': ExpenseDistributionRecID,
                'SalesExpensesTransactionID': SalesExpensesTransactionID, 'Approved': Approved, 'PaymentSettlementStatusID': PaymentSettlementStatusID, 'DocumentDirection': DocumentDirection,
                'ByFeedChannelID': ByFeedChannelID, 'ToFeedChannelID': ToFeedChannelID, 'Currency': Currency, 'Amount': Amount, 'LedgerFeedChannelID': LedgerFeedChannelID,
                'OnlyDebits': OnlyDebits, 'OnlyCredits': OnlyCredits, 'Pending': Pending
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_insert_general_ledger', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
        crm_Insert_payment_settlement: function (ActionType, EntityFeedChannelID, currency, AutoSettle, FeedChannelID, sDocumentTypeID1, SDocumentID1,
            s1Amount, s1Direction, sDocumentTypeID2, SDocumentID2, s2Amount, s2Direction, sDocumentTypeID, SDocumentID, PayrollTeamID) {
            var deferred = $q.defer();
            var dataValue = JSON.stringify({
                'ActionType': ActionType, 'EntityFeedChannelID': EntityFeedChannelID, 'currency': currency, 'AutoSettle': AutoSettle,
                'FeedChannelID': FeedChannelID, 'sDocumentTypeID1': sDocumentTypeID1, 'SDocumentID1': SDocumentID1,
                's1Amount': s1Amount, 's1Direction': s1Direction, 'sDocumentTypeID2': sDocumentTypeID2, 'SDocumentID2': SDocumentID2,
                's2Amount': s2Amount, 's2Direction': s2Direction, 'sDocumentTypeID': sDocumentTypeID, 'SDocumentID': SDocumentID, 'PayrollTeamID': PayrollTeamID
            });
            $http({ method: 'POST', url: '/OxyzenCRM/crm_Insert_payment_settlement', data: dataValue, async: true }).success(deferred.resolve).error(deferred.reject);
            return deferred.promise;
        },
    }
});