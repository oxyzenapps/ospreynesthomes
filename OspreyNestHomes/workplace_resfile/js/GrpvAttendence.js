 

//var app = angular.module('attendenceApp', ["ngRoute", "angular.filter"]);
var UserMapLocationfn, FeedChannelID, AttendenceLog, AssignTOAgVar, GetCurrencyList, GetCompanyAddress, LoginID, loginfeedchannelid, feedchannelid, customer_applicantID, gblLat, gblLng, gblPlaceID, CompanyDetailsAction, aplId, compFeedChannelId;
let CompanyAttendenceAdmin, EmpCompanyAllDetails, CompanySelectionListfn, CompanySelectionListfnRet, AttendencActionUrl = '/workplace/AttendenceLogAction';
 app.filter('trustAsHtml', ['$sce', function ($sce) { 
    return function (text) {
        return $sce.trustAsHtml(text);
   };
 }]);
app.filter('string',function () {
    return function (text) {
        return "'" + text + "'";
    };
});
app.filter('MatchFilter', function () {
    return function (arr,obj) {
        return arr.filter(function (item) { return (item.attendancestatusid == obj.attendancestatusid) })
    };
});
app.filter('datefn', function () {
    return function (OgDate,obj) {
        let date = new Date(OgDate)
        if (obj.action == 'prevMonth') {
             date.setMonth(date.getMonth() - 1)
           } else if (obj.action == 'nextMonth') {
              date.setMonth(date.getMonth() + 1)
            }
        else {
             new Date(date);
        }
        let Datestring = date.toShortFormat().split("-")
        return  Datestring[1] + " " + Datestring[0] + " " + date.getFullYear()
           };
});



app.config(['$routeProvider',function ($routeProvider) {
    $routeProvider.when("/accountladger", {
        templateUrl: "/Attendance/accountLadger.html",
        controller: "attendenceAccountLadger"
    }).when("/GrpvPayment", {
        templateUrl: "/Attendance/grpvPayment.html",
        controller: "grpvPaymentCtrl"
    }).when("/PaymentDetail", {
        templateUrl: "/Attendance/paymentDetails.html",
        controller: "paymentDetailCtrl"
    }).when("/addSettlementPayment", {
        templateUrl: "/Attendance/addSettlementPayment.html",
        controller: "addSettlementPaymentCtrl"
    }).when("/ExpDocuments", {
        templateUrl: "/Attendance/ExpDocuments.html",
        controller: "ExpDocumentsCtrl"
    }).when("/AddExpDocuments", {
        templateUrl: "/Attendance/addExpDocuments.html",
        controller: "addExpDocumentsCtrl"
    }).when("/BankDetails", {
        templateUrl: "/Attendance/BankDetails.html",
        controller: "BankDetailsCtrl"
    }).when("/AddEditBankDetails", {
        templateUrl: "/Attendance/AddEditBankDetails.html",
        controller: "AddEditBankDetailsCtrl"
    }).when("/findBankIfsc", {
        templateUrl: "/Attendance/findBankIfsc.html",
        controller: "findBankIfscCtrl"
    }).when("/policyDocuments", {
        templateUrl: "/Attendance/CompanyPolicy/companyPolicyListing/company-policy-listing-component.html",
        controller: "companyPolicyController"
    }).when("/addPolicyDocuments", {
        templateUrl: "/Attendance/CompanyPolicy/addCompanyPolicy/add-company-policy-component.html",
        controller: "addCompanyPolicyController"
    }).when("/incomeTax", {
        templateUrl: "/Attendance/IncomeTax/incomeTaxListing/income-tax-listing-component.html",
        controller: "incomeTaxController"
    }).when("/addPayrollValues", {
        templateUrl: "/Attendance/IncomeTax/addEditIncomeTax/add-edit-income-tax-component.html",
        controller: "addEditIncomeTaxController"
    }).when("/editPayrollValues", {
        templateUrl: "/Attendance/IncomeTax/addEditIncomeTax/add-edit-income-tax-component.html",
        controller: "addEditIncomeTaxController"
    }).when("/addPoi", {
        templateUrl: "/Attendance/POI/AddPoi/add-poi-component.html",
        controller: "addPoiController"
    }).when("/poi", {
        templateUrl: "/Attendance/POI/poi-component.html",
        controller: "poiController"
    })
    //    .when("/!", {
    //    template: " ",
    //    controller: "GrpvActivityController"
       
    //})
    //.when("/manageteam", {
    //    templateUrl: "/Attendance/manageteam.html",
    //        controller: "attendenceMainCtrl"
    //    }).when("/teampresence", {
    //        templateUrl: "/Attendance/teampresence.html",
    //        controller: "attendenceMainCtrl"
    //    }).when("/Logdetails", {
    //        templateUrl: "/Attendance/logfulldetails.html",
    //        controller: "attendenceMainCtrl"
    //    }).otherwise({
    //        templateUrl: "/Attendance/index.html",
    //        controller:"attendenceMainCtrl"
    //    });
    // $locationProvider.html5Mode(true);
}]);

app.service('GrpvPayment', ['$q','$rootScope',function ($q, $rootScope,$scope) {
    this.GateWayScreenOpen = function (obj) {
        obj = (obj == undefined) ? {} : obj
        $rootScope.GrpvPaymentObj = obj;
            return $q(function (resolve, reject) {
                $("#PaymentSelectionMode").modal("open")
                
                  $rootScope.GrpvPaymentResolvePromise = resolve;
                $rootScope.GrpvPaymentRejectPromise = reject;
                $rootScope.GrpvPaymentObj.title = (obj.title == undefined)? 'Payment':obj.title;
                });
      }
    
  
    this.GateWayScreenClose = function (obj) {
       $rootScope.PaymentSelectionModeObj = {}
       $("#PaymentSelectionMode").modal("close");
       
    }
}]);
app.service("PaymentDetailService", ['$rootScope','reqaction', function ($rootScope, reqaction) {
    this.get = function (obj = {}) {
        //for single Record send {PaymentLedgerID:}
        $rootScope.paymentDetailList = {}
        $rootScope.paymentDetailList.Loading = true
        let req = reqaction.httpsreq(AttendenceLogObj({ ...obj, ActionType: 'Get', url: '/OxyzenCRM/Crm_Insert_payment_ledger', PaymentDescription: 'null', DocumentTypeID: 3, stringify: false }));
        req.then((res) => {
            if (obj.spcount > 0) {
                if (res.table.length > 0) {
                    $rootScope.paymentDetailList.data = $scope.paymentDetailList.data.concat(res.table);
                    ScrollPagination($(".PaymentDetailsPaginationBox"), { action: 'release' })
                } else {
                    warningtoast("No more Record")
                }



            } else {

                $rootScope.paymentDetailList.data = res.table;
            }

            $rootScope.paymentDetailList.Loading = false;

            if (obj.spcount == undefined) {
                ScrollPaginationfn($(".PaymentDetailsPaginationBox"));
            }

        },
            (error) => {
                unexpectedError(error + "--->" + 342342342)
            })
    },
   this.getTeamPayroll = function (obj = {}) {
         
        $rootScope.GetPaymentDetailsPayrollSts = { Loading: true }
        obj.documentdate = (obj.documentdate == undefined) ? serverTime() : obj.documentdate;
        if (obj.actionFor != undefined && obj.actionFor == 'team') {
            obj.ActionId = 'PostSaleTeamExp'
            obj.Action = 'Get Payment Details';

        } else {
            obj.ActionId = 'PayScale'
            obj.Action = 'Get Payment Details';
        }

        let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { documentdate: obj.documentdate, async: false, ActionMode: 'ng' })), "retRes").ActionResult;
        if (res != undefined && res.success == true) {
            let x = JSON.parse(res.result[0]).table
            $rootScope.GetPaymentDetailsPayrollData = (x == undefined) ? null : x[0];
            $rootScope.GetPaymentDetailsPayrollSts.Loading = false;
            //  console.log($scope.GetPaymentDetailsPayrollData)
        } else {
            $rootScope.GetPaymentDetailsPayrollSts.Loading = false;

            unexpectedError(5242372)
        }


    }
   

}])
app.directive('fileInput', function () {
    return {
        restrict: 'A',
        scope: {
            fileInput: '&'
        },
        link: function (scope, element, attrs) {
            element.bind('change', function (event) {
                var files = event.target.files;
                scope.$apply(function () {
                    scope.fileInput({ $file: files[0] });
                });
            });
        }
    }
})
app.directive("modalHeaderB", [function () {
    return {
        compile: function (element, attr) {

            element.html('<div class="d-flex alignv   mw30px padding10px">' +
                ' <a class="box30px shadow_softele  mw35px brds5px waves-effect white point-flex modal-close-is mr5px">' +
                '<i class="material-icons">close</i></a>' +
                '<div class= "fg1 ml10px f20px text_ellipse1lines bold_ex ">'+attr.title+' </div> ' +
                ' </div>')
        }
    }
}])
app.directive('paymentDetailsInfo', [function () {
      return {
          templateUrl: '/Attendance/my-payment-details.html'
      };
}]);
app.directive('paymentDetailsInfoListDirective', [function () {
    return {
        templateUrl: '/Attendance/my-payment-details-list-directive.html'
    };
}]);
app.directive('paymentDetailsListDirective', [function () {
    return {
        templateUrl: '/Attendance/payment-details-list-directive.html'
    };
}]);
app.directive('paySlipDirective', [function () {
    return {
        templateUrl: '/Attendance/pay-slip-directive.html'
    };
}]);
app.directive('executiveExpDirective', [function () {
    return {
        templateUrl: '/Attendance/executive-expense-directive.html'
    };
}]);
app.directive('appCompanyPolicy', [function () {
    return { 
        templateUrl: '/Attendance/CompanyPolicy/company-Policy-component.html',
          };
}]);
app.directive('settlementBills', [function () {
    return {
        restrict: "M",
        replace: true,
        templateUrl: '/Attendance/settlement-bills.html'
    };
}]);
app.directive("selectPayrollteamDirective",()=>{
    let event = "'change'";
    return {
        compile: function (element, attr) {
            let inpid = "'" + attr.inpid + "'"
            let title = (attr.title == undefined) ? 'Choose Team' : attr.title
            let value = (attr.objstring != undefined && attr.objstring == 'true') ? '' : '{{x.payrollteamid}}'
             element.html('<select title="' + title + '" class= "browser-default d-none" onchange = "$(' + inpid + ')[0].value = $(this).val();$(' + inpid + ')[0].dispatchEvent(new Event(' + event + '))" > ' +
                 '<option  value="' + value + '" ng-if="x.yearmonth == '+String("''")+' && x.feedchannelid == 0" ng-repeat="x in PostSaleTeamExpGroupList" >{{x.payrollteamdescription}}</option >' +
                '</select>')
        }
    }


})
app.controller('attendenceMainCtrl', ['$scope', '$http', '$compile', '$location', '$rootScope', 'GrpvPayment', '$timeout', 'reqaction', 'PaymentDetailService', function ($scope, $http, $compile, $location, $rootScope, GrpvPayment, $timeout, reqaction, PaymentDetailService) {
    $(document).ready(function () {
        basicModal($(".attendanceview .modal"));
        if ($(".attendanceview .modal.on").length > 0) {
            $(".attendanceview .modal.on").modal("open")
        }


    });
    $scope.updateAdmin = function (val) {
         
        $scope.Admin = val


    }
    $scope.POstSaleActionDropDownModel = 0;

    $scope.POstSaleActionDropDownModelfn = (val) => {
        $scope.POstSaleActionDropDownModel = val;

        if (val == 1) {
            $scope.POstSaleStatusFilterFn(2)
        }

    }
    $scope.GetInpVal = function (inpId) {
        return $(inpId).val();
    }
    $rootScope.PaymentSelectionModeObj = {}
    
    $rootScope.GrpvPaymentGateWayAction = function (obj) {
        if (obj.action == "resolve") {
            $rootScope.GrpvPaymentResolvePromise(obj);
        }
        else if (obj.action == "reject") {
            $rootScope.GrpvPaymentRejectPromise(obj);

        }
        else if (obj.action == "mannual") {

            if ($rootScope.PaymentSelectionModeObj.PaymentByFeedChannelID > 0) {
                let PayAmount, paymenttofeedchannelid;
                if ($scope.GrpvPaymentObj.PayAmountAction == 'payroll') {
                    PayAmount = $scope.GetPayrollPaymentAmount($scope.GrpvPaymentObj).payamount;
                    paymenttofeedchannelid = $scope.GrpvPaymentObj.FeedChannelIDList
                } else {
                    PayAmount = $scope.GetTeamPaymentAmount($scope.GrpvPaymentObj).sumexpenses;
                    paymenttofeedchannelid = $scope.GrpvPaymentObj.ClaimedByFeedChannelID;
                }
               
                if (PayAmount == undefined ||  PayAmount.length == 0) {
                    $timeout(() => { warningtoast("Payamount Not Found"); }, 1000)
                    $scope.PaymentModeSelection = false;
                    $scope.$digest();
                    return null
                }
                
                let frameSrc = "/OxyzenCRM/PaymentLedger?documenttypeid=3&amount=" + PayAmount + "&entityfeedchannelid=" + compFeedChannelId + "&paymentbyfeedchannelid=" + $rootScope.PaymentSelectionModeObj.PaymentByFeedChannelID + "&paymenttofeedchannelid=" + paymenttofeedchannelid  + "&payrollteamid=" + $scope.GrpvPaymentObj.PayrollTeamID + "&paymenttypeid=-1";

                let GetpaymentLadgerId = $scope.IframePreview({ type: 'src', src: frameSrc, header: false, OuterIframeModel: true }, event);
                GetpaymentLadgerId.then((obj) => {
                   // obj.paymentledgerid = 'PMT-94096-2023-000276';
                    if (obj.paymentledgerid != undefined && obj.paymentledgerid.length > 0) {
                        $rootScope.PaymentSelectionModeObj.PaymentLedgerID = obj.paymentledgerid; //PMT-94096-2023-000276
                        $rootScope.PaymentSelectionModeObj.PaymentThroughFeedChannelID = null;
                        $scope.GrpvPaymentGateWayAction({ action: 'resolve', ...$scope.PaymentSelectionModeObj })
                        $scope.$digest();
                    } else {

                        warningtoast("Ledger not selected. Please try again");
                        $scope.PaymentModeSelection = false;
                        $scope.$digest();
                    }
                })
            } else {
                warningtoast("Please Select Payment Company. It is required.");
            }
        }
        else if (obj.action == "cashfree") {
            $rootScope.PaymentSelectionModeObj.PaymentThroughFeedChannelID = 156859;
            $rootScope.PaymentSelectionModeObj.PaymentLedgerID = null;
            $scope.$digest();
        }
    }
    $scope.$on('$includeContentLoaded', function () {
        basicModal($(".modal"));

    });
    $scope.$on('$locationChangeStart', function (event, currenturl, oldurl) {
        $scope.backurl = oldurl
    });
    $scope.locationObj = $location;
    let holdValuer;
  
    $scope.documentsVar = [
        { dis: 'Company Logo', var: '$$CompanyLogo$$' },
        { dis: 'Company Address', var: '$$CompanyAddress$$' },
        { dis: 'Title', var: '$$Title$$' },
        { dis: 'FullName', var: '$$FullName$$' },
        { dis: 'Email', var: '$$Email$$' },
        { dis: 'Mobile', var: '$$Mobile$$' },
        { dis: 'Designation', var: '$$Designation$$' },
        { dis: 'Role', var: '$$Role$$' },
        { dis: 'DateofJoining', var: '$$DateofJoining$$' },
        { dis: 'Address', var: '$$Address$$' },
        { dis: 'Currency', var: '$$Currency$$' },
        { dis: 'Pay', var: '$$Pay$$' },
        { dis: 'PayinWords', var: '$$PayinWords$$' },
        { dis: 'ReportingtoName', var: '$$ReportingtoName$$' },
        { dis: 'ReportingToDesignation', var: '$$ReportingToDesignation$$' },
        { dis: 'WorkLocality', var: '$$WorkLocality$$' },
        { dis: 'WorkCity', var: '$$WorkCity$$' },
        { dis: 'DateOfLeaving', var: '$$DateOfLeaving$$' },

    ]
    $scope.LogFullDetailsContentID = 0;
    $scope.LeaveContentID = 0;
    $scope.LeaveTypeidSelector = '0,All Leaves'
    $scope.LeaveStsType = [{ icon: '<i class="material-icons fc_inherit fz_inherit">rule</i>', value: '-1', typename: 'All' }, { icon: ' <i class="material-icons fc_inherit fz_inherit">pending_actions</i>', value: '0', typename: 'Pending' }, { icon: '<i class="material-icons fc_inherit fz_inherit">check_circle_outline</i>', value: '1', typename: 'Approved' }, { icon: '<i class="material-icons fc_inherit fz_inherit">event_busy</i>', value: '2', typename: 'Denied' }]

    $scope.Downloadfileformatslist = [{ iconurl: "../workplace_resfile/images/icons/picture.png", formatname: "Image", value: "png" }, { iconurl: "../workplace_resfile/images/icons/pdficonx.png", formatname: "Pdf", value: "pdf" }, { iconurl: "../workplace_resfile/images/icons/xlsxiconx.png", formatname: "Excel", value: "xls" }]
    $scope.splitArr = function (text, by) {

        return text.split("")
    }
  

    UserMapLocationfn = function (obj, retfn) {
        $scope.UserMapLocation = Object.assign(obj, { sts: "loading" })
        setTimeout(function () {
            $scope.$apply(function () {
                $(".TestingMsg").show().append("--->>>>" + $scope.UserMapLocation.sts)
                $scope.UserMapLocation = Object.assign($scope.UserMapLocation, GoogleMap(obj));
                $(".TestingMsg").show().append("--->>>>" + $scope.UserMapLocation.sts)
                $(".TestingMsg").show().append("--->>>>isAndroid?" + isAndroid)
                if ($scope.UserMapLocation.sts == 'error') {
                    actionreturnFns(retfn, "false");
                }
                else if ($scope.UserMapLocation.sts == 'nodata') {

                    warningtoast("Your Location is not updated 90563");
                }
                else if ($scope.UserMapLocation.sts == "success") {
                    $scope.UserMapLocation.type = undefined
                    GoogleMap($scope.UserMapLocation)
                    gblLat = $scope.UserMapLocation.latitude;
                    gblLng = $scope.UserMapLocation.longitude;
                    gblPlaceID = $scope.UserMapLocation.PlaceID;
                    actionreturnFns(retfn, "true");
                }
            });
        }, 500)

        //$("#user_address").val();


    }
    $scope.currentdatetime = serverTime();
    AssignTOAgVar = function (obj, con) {
        $scope.$apply(function () {
            if (con == "InitialiseLeaveEmp") {
                $scope.InitialiseLeaveEmp = obj
            }
        });
    }
    LoginID = function (obj) {
        obj = (obj == undefined) ? { AC: undefined } : obj
        if (obj.AC == "ObjRet") {
            if (notblank(loginfeedchannelid) == true && notblank(feedchannelid) == true) {
                $loginidsts = true
            } else {
                $loginidsts = false
            }
            var x = {
                sts: $loginidsts,
                feedchannelid: feedchannelid,
                loginfeedchannelid: feedchannelid,
            }
            return x
        } else {
            loginfeedchannelid = $("#user_FeedChannelID").val();
            customer_applicantID = $("#customer_applicant").val();
            feedchannelid = $(".SelectResponsePageGroup").attr("FeedChannel_ID");
            aplId = $("#customer_applicant").val();
            gblLat = $("#Latitude").val();
            gblLng = $("#Longitude").val();
            if (notblank(feedchannelid) == false) {
                feedchannelid = loginfeedchannelid; //loginfeedchannelid //'41798' '2144'
            }
            $rootScope.LoginIDInScope = {
                loginuser: { loginfeedchannelid: loginfeedchannelid, src: $("#user_image").val(), name: $("#user_name").val(), aplId: aplId, UserMobile: $("#user_mobile").val() },
                feeduser: { feedchannelid: feedchannelid }
            }
        }
    }


    AttendenceLog = function (obj, retfn) {
        obj.async = (notblank(obj.async) == false) ? true : obj.async
        if (obj.ActionMode == "ng") {

            $scope.AttendenceLogDetailSts = 1

        } else if (obj.ActionMode != "RDLCFile") {

            $scope.$apply(function () { $scope.AttendenceLogDetailSts = 1 });
        }
        var refnSelf;
        //$http({
        //    url: actionpath,
        //    method: "POST",
        //    params: dataobj
        //}).then(function mySuccess(response) { })
        if (obj.ActionMode == "RDLCFile") {
            obj.url = (notblank(obj.url) == true) ? obj.url : "/workplace/RDLCAttendance";
            let LoadMsg = (obj.LoadMsg == undefined) ? "Your file is process..." : obj.LoadMsg;
            statustoast(LoadMsg)
        }
        else if (notblank(obj.url) == false) {
            obj.url = AttendencActionUrl;
        }

        let ajaxdata = (notblank(obj.dataStringify) == false && obj.dataStringify != false) ? { obj: JSON.stringify(obj) } : obj;


        $.ajax({
            type: "POST",
            url: obj.url,
            data: ajaxdata,
            async: obj.async,
            success: function (response) {
                if (obj.ActionMode == "RDLCFile") {
                    let url = response.Data;
                  // url = url.replace("https://www.grapevine.work/","http://localhost:58980/")
                    if (url == undefined) {
                        warningtoast("File not found (082712)")
                        return null;
                    }
                    if (obj.ngActionMode == true) {
                        if (response.Data != undefined) {
                            response.success = true
                        }
                        refnSelf = response;

                    }
                    else {
                        if (obj.filelink == true) {
                            $scope.$apply(function () {
                                $scope.RdlcFileLink = url;
                                donetoast("done");
                            });


                        } else {

                            let obj = "{url:'" + url + "',  title: 'My File'}"
                            statustoast('<div class="fg1 f17px bold4"> Your file successfully downloaded. Do  you want to see preview ? </b> </div> <div class="right-align mt10px"><a href="#!" class="btn-flat waves-effect statustoastClose">Decline</a> <a href="#!" class="btn blue waves-effec statustoastCloset" onclick="ObjectPriview(' + obj + ')">Preview</a> </div></div>', '<i class="material-icons mt2 green-text">download_done</i>')

                            window.open(url);
                        }
                    }
                }
                else if (retfn == "retRes") {
                    if (response.ActionResult != undefined) { response.ActionResult.success = true }
                    refnSelf = response;
                    if (obj.ActionMode == "ng") {

                        $scope.AttendenceLogDetailSts = 0


                    } else {

                        $scope.$apply(function () { $scope.AttendenceLogDetailSts = 0 });

                    }

                }
                else {

                    var t = $.parseJSON(response.ActionResult.result[0])
                    $scope.$apply(function () {

                        var x = t.table;
                        var ty = t.table1;
                        var tz = t.table2;

                        if (obj.Action == "get log") {
                            x = (x.length != 0) ? x : null;
                            if (obj.oncon == '0') {
                                $scope.AttendenceAllLogDetail = x;
                                $scope.AttendencePLogDetail = ty
                                $scope.AttendenceUserlogDetail = tz
                                //  console.log($scope.AttendenceUserlogDetail)

                            } else {
                                $scope.AttendenceLogDetail = x;
                                $scope.AttendenceMainUserStatusInfo = ty;
                                $scope.AttendenceMainUserlogDetail = tz;


                            }
                            //  console.log(tz)

                        } else if (obj.Action == "Get Today time left") {
                            $scope.Todaytimeleftinfo = x;

                        }
                        else if (obj.Action == "Get Leave Type") {
                            if (x.length != 0) {
                                $scope.LeaveTypeInfo = [{ leavetype: "All Leaves", leavetypeid: 0 }];
                                x = $scope.LeaveTypeInfo.concat(x);
                            }
                            $scope.LeaveTypeInfo = x

                        } else if (obj.Action == "Get Leave") {
                            $scope.AllUserLeaveInfo = x;
                            if (obj.ExecutiveFeedChannelID == feedchannelid) {
                                $scope.Admin = 0;
                            } else {
                                $scope.Admin = 1;
                            }

                        } else if (obj.Action == 'Get EveryOne On A Day') {
                            if ($scope.ManagePresenceData == undefined || obj.spaction == 'reset') {
                                $scope.ManagePresenceData = []

                            }

                            //holdValuer
                            if (x.length != 0) {
                                $scope.ManagePresenceData = $scope.ManagePresenceData.concat(x);
                                let spaction = (obj.spaction == undefined) ? 'release' : obj.spaction;
                                ScrollPagination($("#ManagePresPagination"), { action: spaction })
                            }
                           // console.log(x)

                        }
                        else if (obj.Action == 'Birthdays') {
                            $scope.BirthdaysDetails = x;

                            refnSelf = (x.length == 0) ? false : true;
                        }
                        else if (obj.Action == 'Get All Leaves') {
                            if ($scope.AllUserLeaveInfo == undefined || obj.spaction == 'reset') {
                                $scope.AllUserLeaveInfo = []

                            }

                            //holdValuer
                            if (x.length != 0) {
                                $scope.AllUserLeaveInfo = $scope.AllUserLeaveInfo.concat(x);
                                let spaction = (obj.spaction == undefined) ? 'release' : obj.spaction;
                                ScrollPagination($("#LeavePagination"), { action: spaction })
                            }
                            $scope.Admin = 1;
                        } else if (obj.Action == 'Get holiday') {

                            if (notblank(obj.HolidayDate) == true) {
                                $scope.ParticularHolidaysInfo = x[0];
                            } else {
                                $scope.AllHolidays = x;
                                $scope.ParticularHolidaysInfo = {}
                            }

                            //$scope.Admin = 1;
                        } else if (obj.Action == 'Get Monthly Attendance') {
                            $scope.EmpMonthlyAttn = x;
                            $scope.AttendenceCalender = Calender($("#EmpCalender"), { rettypeof: 'calv', open: true, setDate: $scope.EmpMonthlyAttn[0].mdate });

                            //  console.log(x)
                            // $scope.EmpMonthlyAttn = x;
                            $scope.EmpInfoMonthlyAttn = ty[0];
                        } else if (obj.Action == 'get Leave Limits') {

                            if (notblank(obj.LeaveTypeID) == true) {
                                $scope.LeaveLimitsSingleDetails = x[0];
                            } else {
                                $scope.LeaveLimitsDetails = x;
                            }

                        }
                        else if (obj.Action == "Company Attendence Admin") {

                            $scope.CompanyAttendenceAdmin = x[0];
                            CompanyAttendenceAdmin = x[0];

                        } else if (obj.Action == 'CompanyAttendanceStatus') {
                            //$scope.presenceSts = [{ bgColor: "#dfffe0", color: "#4caf50", name: "Present", stsid: 0 }, { bgColor: "#ffe0b2", color: "#ff9800", name: "Absent", stsid: 1 }, { bgColor: "#f0f4c3", color: "#827717", name: "Week off", stsid: 2 }, { bgColor: "#b2dfdb", color: "#d81b60", name: "Holiday", stsid: 3 }, { bgColor: "#fff9c4", color: "#ffeb3b", name: "Leave", stsid: 4 }, { bgColor: "#eeeeee ", color: "#424242 ", name: "Na", stsid: 5 }]
                            $scope.presenceSts = [{ attendancestatus: "All", attendancestatusid: -1, bgcolor: "#c2f8ff", textcolor: "#00bcd4 " }]
                            $scope.presenceSts = $scope.presenceSts.concat(x)

                        } else if (obj.Action == 'get_Company_employees') {
                           
                            $scope.CompanyEmployeesDetails = x;
                            // console.log(x);


                        } else if (obj.Action == 'Get company executive leave') {
                            if ($scope.CompanyExecutiveLeaveDetails == undefined || obj.spaction == 'reset') {
                                $scope.CompanyExecutiveLeaveDetails = []
                                //ScrollPagination($("#ComExecPagination"), { action: spaction })

                            }
                            
                            if (x.length != 0) {
                                $scope.CompanyExecutiveLeaveDetails = $scope.CompanyExecutiveLeaveDetails.concat(x);
                                let spaction = (obj.spaction == undefined) ? 'release' : obj.spaction;
                                ScrollPagination($("#ComExecPagination"), { action: spaction })
                            }

                        } else if (obj.Action == 'Get company executive pending leaves') {
                            $scope.CompanyExecutivePendingLeaveDetails = x;

                        }
                        else if (obj.Action == "Get Pay Components") {

                            $scope.PayScaleComponentsList = x;
                            // console.table(x)
                        } else if (obj.Action == "Insert company Pay Scale") {
                            Object.assign(retfn.res, { PayScaleID: x[0].payscaleid })

                        }
                        else if (obj.Action == "Get company Pay Scale") {
                             
                            if (obj.PayScaleID == 0) {
                                $scope.CompanyPayScaleList = x;
                            } else {
                                $scope.CompanyPayScaleInfo = x;
                                // $scope.CompanyPayScaleInfoComponents = ty;
                                if ([1, 2].includes($scope.AddEditPayScaleMode) == true) {
                                    $scope.payRolldataEnhence({ payscaleinfo: x[0], payscaleComponents: ty });
                                }
                            }


                        } else if (obj.Action == "Get company Pay Scale Component") {
                            $scope.CompanyPayScaleInfoComponents = x;
                            if ([1, 2].includes($scope.AddEditPayScaleMode) == true) {
                                 
                                $scope.AdditionAndDeductionInPayScaleDetails = x;
                                $scope.TotalAddAndDeductionAmountfn()
                            }
                        } else if (obj.Action == "Get Executive Pay Scale") {

                            $scope.ExecutivePayScaleDetails = x;

                          //  console.log(x);

                        } else if (obj.Action == "Get Executive Pay roll") {

                            if (obj.ExecutiveFeedChannelID == 0) {
                                $scope.AllExecutivePayRollInfo = tz;
                                $scope.PayrollSelectionForAction = null

                            } else {
                                $scope.ExecutivePayRollComponents = x;
                                //  console.log(x)
                                $scope.ExecutivePayRollComponentstotal = ty;
                                // console.log(ty)
                                 
                                $scope.ExecutivePayRollInfo = tz[0];


                            }
                             console.log(tz)




                        }
                        else if (obj.Action == "Get Payroll Posting") {


                            $scope.PayRollPostingList = x;
                            //      console.log(x);
                        }
                        else if (obj.Action == "Get Executive Summary") {
                            if (obj.ExecutiveFeedChannelID == 0) {
                                $scope.AdvanceAllExecutiveSummary = x;
                            } else {
                                $scope.AdvanceExecutiveSummary = x;
                            }

                        }
                        else if (obj.Action == "Get Executive Advance Details") {
                            if (obj.AdvanceID == 0) {
                                $scope.ExecutiveAllAdvanceDetails = x;
                            } else {
                                $scope.ExecutiveAdvanceDetails = x;
                            }


                        }
                        else if (obj.Action == "Get Advance Providing Company") {
                            if (obj.AdvancebyCompanyFeedChannelID == 0) {
                                $scope.AdvanceProvidingAllCompany = x;
                            } else {
                                $scope.AdvanceProvidingCompany = x;
                            }

                        }
                        else if (obj.Action == "Get Statutory Payroll") {
                            if (obj.StatuoryPayrollTypeID == 0) {

                                $scope.AllStatuoryPayroll = x;
                            }
                            else {
                                $scope.StatuoryPayroll = x;

                            }
                            //console.log(x)
                        }
                        else if (obj.Action == "Get Statutory Payroll Types") {
                            $scope.StatuoryPayrollType = x;
                        } else if (obj.Action == "GetWorkteamMembers") {

                            $scope.WorkteamMemberslist = x;


                        }
                        else if (obj.ActionId == "CrmAccountHead") {
                            $scope.CrmAccountHeadList = x;

                        }
                        else if (obj.ActionId == "PostSaleTeamExp") {
                            if (obj.Action == "get groupings") {
                                $scope.PostSaleTeamExpGroupList = x;
                                // console.table(x);

                            } else if (obj.Action == "get") {
                                //  $scope.PostSaleTeamUserExp = x;

                                if (obj.SalesTeamExpenseTransactionID != undefined && obj.SalesTeamExpenseTransactionID > 0) {

                                    $scope.PostSaleTeamExpansesFormObj = $scope.GetSaleTeamExpFormObj(x[0]);



                                    // $scope.SinglePostSaleTeamUserExp = x[0];

                                } else {
                                    if ($scope.PostSaleTeamUserExp == undefined || obj.spaction == 'reset') {
                                        $scope.PostSaleTeamUserExp = []
                                        $scope.SalesTeamExpTransIdCollection = []
                                        $scope.RecentTabDistributionRecIdArr = []
                                    }

                                    //holdValuer
                                    if (x.length != 0) {
                                        $scope.PostSaleTeamUserExp = $scope.PostSaleTeamUserExp.concat(x);
                                        let spaction = (obj.spaction == undefined) ? 'release' : obj.spaction;
                                        ScrollPagination($("#PostSaleTeamExpansesScrollEvent"), { action: spaction })
                                    }
                                }
                              //  console.log(x);
                            }
                            else if (obj.Action == "Expense Summary") {
                                $scope.SaleTeamExpExpenseSummary = x;
                                // console.table(x);
                            }

                        } else if (obj.ActionType == "get spaces") {
                            $scope.SalesChannelsList = t;
                        }
                        else if (obj.ActionId == "CrmGetMedia") {
                            $scope.CrmMediaList = x;
                            //  console.log(x)

                        }
                        else if (obj.ActionId == 'EmployeeToWorkteam') {
                            if (obj.Action == 'get Executive Workteam') {
                                if (obj.WorkteamID == 0) {
                                    $scope.AllEmployeeToWorkteamlist = x;

                                } else {
                                    $scope.EmployeeToWorkteamInfo = x[0];
                                }
                                //console.log(x)
                            }
                            else if (obj.Action == 'Get Payroll Team') {
                                if (obj.CompanyPayrollTeamID == 0) {
                                    $scope.PayrollTeamList = x;
                                    $scope.PayrollTeamdata = undefined;
                                } else {
                                    $scope.PayrollTeamdata = x[0];
                                }
                                // console.log(x)
                            }



                        } else if (obj.ActionId == "DocTemp") {
                            if (obj.Action == "Get") {
                                if (obj.templateid > 0) {
                                    $scope.SelectedDocTempData = x[0];
                                    //console.log(x[0]);
                                  
                                    $("#DocumentTemplatesHtml").html($scope.SelectedDocTempData.documenttemplate)
                                  } else {
                                    $scope.DocumentTempList = x;
                                   }
                                 
                            }
                            else if (obj.Action == "Get Employee Document Types") {

                                $scope.EmployeeDocumentTypeslist = x;
                                // console.log(x);
                            }

                        }
                        else if (obj.ActionId == "CompanyDesignation") {

                            if (obj.Action == "Get") {
                                $scope.CompanyDesignationList = x;
                                //console.log(x);
                            }

                        }
                        else if (obj.ActionId == "RolesInCompany") {

                            if (obj.Action == "GET") {
                                $scope.RolesInCompanyList = x;
                                //     console.log(x);
                            }

                        }
                        else if (obj.ActionId == "CrmFeedWorkteam") {
                            if (obj.Action == 'Get') {
                                if ($scope.CrmFeedWorkteamList == undefined) {
                                    $scope.CrmFeedWorkteamList = []

                                }

                                if (x.length == 0) {
                                    retfn.res.pagination = false

                                } else {
                                    if (retfn.res.SearchString != undefined && retfn.res.SearchString.length > 0) {
                                        holdValuer = 'refresh'
                                        retfn.res.pagecount = 0;
                                        $scope.CrmFeedWorkteamList = x
                                    } else {

                                        if (holdValuer == "refresh") {
                                            holdValuer = []
                                        } else {
                                            holdValuer = $scope.CrmFeedWorkteamList
                                        }

                                        retfn.res.pagination = true;

                                        $scope.CrmFeedWorkteamList = holdValuer.concat(x);
                                    }

                                }


                                // $scope.CrmFeedWorkteamList.concat();
                                // console.table(x)
                            }

                        }

                        $scope.AttendenceLogDetailSts = 0
                    });
                    if (typeof retfn == 'object') {
                        if (retfn.result == true) {
                            retfn.res = (retfn.res == undefined) ? {} : retfn.res
                            Object.assign(retfn, Object.assign(retfn.res, { tdata: t }))
                        }
                    }

                    actionreturnFns(retfn, "true");


                }
            },
            error: function (data) {
                if (retfn == "retRes") {
                    refnSelf = data;
                } else {
                    actionreturnFns(retfn, "false");
                }


            }

        });
        if (obj.Action == "Visiting Card") {
            visitingcardfn($scope.AttendenceMainUserlogDetail[0])
        }
        if (refnSelf != undefined) {
            return refnSelf
        }
    }

    $scope.payRolldataEnhence = function (obj) {

        $scope.payScalename = obj.payscaleinfo.payscale;
        $scope.payscaleid = obj.payscaleinfo.payscaleid;

        $scope.PayscaleBasisAmount = obj.payscaleinfo.basicpay;
        $scope.SelectionPayScaleCurrency = { currency: obj.payscaleinfo.currency_prefix, currencyid: obj.payscaleinfo.currency }
        $scope.TotalAddAndDeductionAmount = { addition: obj.payscaleinfo.additions, deduction: obj.payscaleinfo.deductions, finalinHand: obj.payscaleinfo.payinhand }
        $scope.AdditionAndDeductionInPayScaleDetails = obj.payscaleComponents;

    }

    GetCurrencyList = function () {
        $scope.currencylist = CurrencyList();

    }
    GetCompanyAddress = function (obj) {
        obj = (obj == undefined) ? {} : obj;

        $scope.CompanyAddresslistSts = 1
        setTimeout(function () {
            $scope.$apply(function () {
                $scope.CompanyAddresslist = CompanyAddress({ FeedChannelID: AttendenceLogObj(obj).CompanyFeedChannelID }).table;
                $scope.CompanyAddresslistSts = 0
            });
        }, 1000)

    }
    $scope.contactCompany = function (tabtype) {
        var result = $compile(UserContactCompany({ gear: 0 }))($scope);
        UserContactCompany({ tabtype: tabtype, gear: 1, result: result, aplId: aplId })

    }
    CompanySelectionListfn = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        if (obj.selectboxupdateid != undefined) {
            SelectInWrap(undefined, { SearchSts: true })
        }
        if (obj.async == true) {
            GetAllBusiness(obj, { fn: 'CompanySelectionListfnRet', res: obj });
        } else {
            $scope.$apply(function () {
                $scope.CompanySelectionList = GetAllBusiness(obj);
            });

        }
    }
    CompanySelectionListfnRet = function (sts, obj) {
        if (sts == true) {
            $scope.$apply(function () {
                $scope.CompanySelectionList = obj.result
            });
            if (obj.selectboxupdateid != undefined) {
                SelectInWrap($(obj.selectboxupdateid))
            }
        } else {
            unexpectedError(89074)
        }
    }


    $scope.SingleCompanyDetails = null
    CompanyDetailsAction = function (companyFeedChannelID, retfn) {
        $scope.$apply(function () {
            $scope.SingleCompanyDetailsLoadSatus = 1
        });
        var response = CompanyAllDetails({ FeedChannelID: companyFeedChannelID })[0]
        if (response != false) {
            $scope.$apply(function () {
                $scope.SingleCompanyDetails = response;


                $scope.SingleCompanyDetailsLoadSatus = 0

            });
            actionreturnFns(retfn, "true");
        } else {
            actionreturnFns(retfn, "false");
        }
        dom_pxvalue($(".companyElement [dompx_prop]"));
    }
    $scope.AdditionAndDeductionInPayScaleDetails = [];
    //new = 0 ,update= 1, view = 2,view payroll = 3
    $scope.AddEditPayScaleMode = 0;
    $scope.AddAndDeductionComponent = function (obj) {
        if (obj.type == "0") {
            $scope.AdditionAndDeductionInPayScaleDetails.push(obj);
        } else if (obj.type == "1") {
            if (notblankArr(Object.values(obj)) == true) {

                Object.assign($scope.AdditionAndDeductionInPayScaleDetails[obj.indexvalue], obj.updatekey)
            }

        } else if (obj.type == "-1") {
            $scope.AdditionAndDeductionInPayScaleDetails.splice(obj.indexvalue, 1)
        }
        else if (obj.type == "-2") {
            $scope.AdditionAndDeductionInPayScaleDetails = []
        }

        $scope.TotalAddAndDeductionAmountfn()
    }
    $scope.PayScaleCalcType = 1
    $scope.TotalAddAndDeductionAmountfn = function () {
        let addition = $scope.AdditionAndDeductionInPayScaleDetails.filter(function (item) { return (item.direction == 1) })
        let additionPercentage = addition.filter(function (item) { return (item.calculationtypeid == 1) })
        let additionAmount = addition.filter(function (item) { return (item.calculationtypeid == 2) })
        let deduction = $scope.AdditionAndDeductionInPayScaleDetails.filter(function (item) { return (item.direction == -1) })
        let deductionPercentage = deduction.filter(function (item) { return (item.calculationtypeid == 1) })
        let deductionAmount = deduction.filter(function (item) { return (item.calculationtypeid == 2) })

        addition = additionPercentage.reduce((acc, val) => acc = parseFloat(acc) + parseFloat($scope.PayscaleBasisAmount * val.percentage / 100), 0) + additionAmount.reduce((acc, val) => acc = parseFloat(acc) + parseFloat(val.amount), 0)
        deduction = deductionPercentage.reduce((acc, val) => acc = parseFloat(acc) + parseFloat($scope.PayscaleBasisAmount * val.percentage / 100), 0) + deductionAmount.reduce((acc, val) => acc = parseFloat(acc) + parseFloat(val.amount), 0)
        $scope.TotalAddAndDeductionAmount = { addition: addition, deduction: deduction, finalinHand: $scope.PayscaleBasisAmount + parseFloat(addition) - parseFloat(deduction) }
    }


    $(document).on("click", ".GetFromChannelPopup", function () {

        $this = $(this)
        $scope.$apply(function () {
            $scope.FromChannelPopup = {
                feedchannel_id: $this.attr("feedchannel_id"),
                feedchannelparticiapnttypeid: $this.attr("feedchannelparticiapnttypeid"),
                feedchannellogo: $this.attr("feedchannellogo"),
                feedchanneltitle: $this.attr("feedchanneltitle"),
                feedchannelparticiapnttypeid: $this.attr("feedchannelparticiapnttypeid"),
                particiapnt_id: $this.attr("particiapnt_id"), //workteamId
            }
        });
        $(this).closest(".modal").modal("close")

    });
    $scope.SaveEmployeeDocument = function (obj) {
        if (notblankArr(ArrEleVal($(".NewDocGenrateForEmpValidation"))) == true) {
            statustoast("Document is Saving...")
            obj.document = obj.document.replace(/'/g, "''");
            let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'DocTemp', Action: 'Insert Employee Document', async: false, ActionMode: 'ng' })), "retRes").ActionResult;
            if (res.success == true) {
                let returnSts = JSON.parse(res.result[0]).table[0].returnvalue;
                if (returnSts == -1) {
                    warningtoast("Document already exits on <b>" + obj.documentdate + "</b>");

                } else {
                    donetoast("Documnet Saved");

                    if ($("#NewDocGenrateForEmp").hasClass("open")) {
                        $("#NewDocGenrateForEmp").modal("close");

                    }
                    obj.companyemployeedocumenttypeid = 0
                    $scope.GetEmployeeDocument(obj)
                    obj = undefined;

                }

            } else { unexpectedError(10473) }
        }
        else { invalidmsgalert($(".NewDocGenrateForEmpValidation")) }
    }
    $scope.GetEmployeeDocument = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        obj.ExecutiveFeedChannelID = (obj.ExecutiveFeedChannelID == undefined)  ? 0: obj.ExecutiveFeedChannelID;
        obj.documentdate = (obj.documentdate == undefined) ? serverTime() : obj.documentdate;
        obj.Action = 'Get Employee Document';
        if (obj.print == true) {


        } else {
            let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'DocTemp', async: false, ActionMode: 'ng' })), "retRes").ActionResult;
            if (res.success == true) {
                 $scope.GetEmpDocumentData = JSON.parse(res.result[0]).table;
                 // console.log($scope.GetEmpDocumentData )
                //  $scope.$digest();

            } else { unexpectedError(47170) }

        }
        //let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'DocTemp', Action: 'Get Employee Document', async: false, ActionMode: 'ng' })), "retRes").ActionResult;
        //    if (res.success == true) {


        //        $scope.GetEmployeeDocumentData = JSON.parse(res.result[0]).table[0];
        //        console.log($scope.GetEmployeeDocumentData);
        //    } else { unexpectedError(93852) }

    }
    $scope.GetTemplateEmpDocument = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        obj.documentdate = (obj.documentdate == undefined) ? serverTime() : obj.documentdate;

        let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'DocTemp', Action: 'Get Template for Employee', documentdate: obj.documentdate, async: false, ActionMode: 'ng' })), "retRes");
        if (res != undefined && res.ActionResult.success == true) {
           
            $scope.GetTempEmpDocumentData = JSON.parse(res.ActionResult.result[0]).table[0];
            //  console.log($scope.GetTempEmpDocumentData)
        } else {
            unexpectedError(res.statusText + " - " + 4254654)
        }


    }
    $scope.ReleaseEmpDoc = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'DocTemp', Action: 'Release Employee Document', async: false, ActionMode: 'ng' })), "retRes").ActionResult;
        if (res.success == true) {
            donetoast("<b>" + obj.documentname + "</b> Document Release Successfully");
            obj.companyemployeedocumenttypeid = 0
            $scope.GetEmployeeDocument(obj)

        } else { unexpectedError(5664676) }
    }
    $scope.DelEmpDoc = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        confirmtoast("Do you want delete <b>" + obj.documentname + "</b> Document? </b>  ?", { icon: '<i class="material-icons red-text">delete</i>', truebtn: { class: 'red', text: 'Delete' }, falsebtn: { text: 'Decline' } }).then(function (value) {
            if (value == true) {

                statustoast("<b>" + obj.documentname + "</b> Document is deleting...")
                let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'DocTemp', Action: 'Delete Employee Document', async: false, ActionMode: 'ng' })), "retRes").ActionResult;
                if (res.success == true) {
                    donetoast("<b>" + obj.documentname + "</b> Document <span class='red-text'> deleted </span> successfully");
                    obj.companyemployeedocumenttypeid = 0
                    $scope.GetEmployeeDocument(obj)

                } else { unexpectedError(5664676) }
            }
        });
    }
    $scope.PostSaleTeamExpansesFormObj = {};
    $scope.GetTeamExpDis = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        if (obj.print == true) {
            obj.rdlcsource = 'TeamExpInfoDataSet,Companyds'
            obj.rdlcpath = '~/Reports/AttendenceReports/SaleTeamExpReport.rdlc'
            obj.extension = (obj.extension == undefined) ? 'pdf' : obj.extension;
            obj.filename = "TeamExpensesReport." + obj.extension;
            statustoast("Your File is process...");
        } else {
            $scope.TeamExpDisSts = { Loading: true, pageId: (obj.PageID == undefined) ? 0 : obj.PageID }
        }
        $timeout(()=> {
           
           let req = reqaction.httpsreq(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'get Team expenses', url: AttendencActionUrl})));
            req.then((res) => {
                if (obj.print == true) {
                      let url = res.Data;
                    
                    if (url == undefined) {
                        warningtoast("File not found (082712)")
                        return null;
                    }
                  //  url = url.replace("https://www.grapevine.work/", "http://localhost:58980/")
                     donetoast("done");
                    window.open(url);

                    let obj = "{url:'" + url + "',  title: 'My File'}"
                    statustoast('<div class="fg1 f17px bold4"> Your file successfully downloaded. Do  you want to see preview ? </b> </div> <div class="right-align mt10px"><a href="#!" class="btn-flat waves-effect statustoastClose">Decline</a> <a href="#!" class="btn blue waves-effec statustoastCloset" onclick="ObjectPriview(' + obj + ')">Preview</a> </div></div>', '<i class="material-icons mt2 green-text">download_done</i>')

                } else {
                    let x = res.table;
                    if (obj.DistributionRecID > 0) {
                        $scope.PostSaleTeamExpansesFormObj = $scope.GetSaleTeamExpFormObj(x[0]);
                    } else {
                        if (obj.spaction == 'reset') {
                            $scope.GetTeamExpDisData = []
                        }
                        //holdValuer
                        if (x != undefined && x.length != 0) {
                            $scope.GetTeamExpDisData = $scope.GetTeamExpDisData.concat(x);
                            let spaction = (obj.spaction == undefined) ? 'release' : obj.spaction;
                            ScrollPagination($("#PostSaleTeamExpansesScrollEvent"), { action: spaction })
                        } else {
                            $scope.TeamExpDisSts.NoRecord = true
                        }

                    }
                }  


                

            }, (err) => {
                unexpectedError(4254654)

            })
            
        $scope.TeamExpDisSts.Loading = false
        $scope.$digest()
        }, 1000)
    }

    $scope.feedChannelListArr = []
    $scope.ExecutivePayScaleApproved = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        statustoast("Aproval is processing...")
        let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'PayScale', Action: 'Approve Payroll', async: false, ActionMode: 'ng' })), "retRes").ActionResult;
        if (res.success == true) {
            $scope.feedChannelListArr = []
            donetoast("Approval Successfuly complete")
            setTimeout(function () {

                ExecutivePayScale({ oncon: 'PayRoll', ExecutiveFeedChannelID: 0, YearMonth: obj.YearMonth })

            }, 1000);



        } else { unexpectedError(12415) }

    }

   
    $scope.ExecutivePayScalePay = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        obj.title = 'Payroll Payment';
        obj.PayAmountAction = 'payroll';
        obj.PayrollTeamID = (obj.PayrollTeamID == undefined) ? 0 : obj.PayrollTeamID;
        let pay = GrpvPayment.GateWayScreenOpen(obj);

        pay.then(function (value) {

            obj = Object.assign(value, obj);
            obj.async = true;
            obj.Action = 'Pay Payroll'
            obj.ActionId = 'PayScale'
            /*if (obj.PaymentModeMethod == 'cashfree') {  } else*/
           if (obj.PaymentModeMethod == 'mannual') {
                            obj.PaymentLedgerID = obj.PaymentLedgerID;
                      }
               
            statustoast("payment is process...")
            obj.url = AttendencActionUrl
           //let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { async: false, ActionMode: 'ng' })), "retRes").ActionResult;
            let req = reqaction.httpsreq(AttendenceLogObj(obj));
            req.then((res) => {
                    $scope.feedChannelListArr = []
                    donetoast("All payment done successfully")
                    GrpvPayment.GateWayScreenClose();
                    setTimeout(function () {
                        ExecutivePayScale({ oncon: 'PayRoll', ExecutiveFeedChannelID: 0, YearMonth: obj.YearMonth })
                    }, 1000);
                 
            }, (error) => {
                unexpectederror(43532)
            })
           
            

        }, function (value) {

            GrpvPayment.GateWayScreenClose()

        })
    }
    $scope.GetPaymentDetailsPayroll = function (obj) {
            PaymentDetailService.getTeamPayroll(obj)
        

    }
    $scope.CompanyAttendenceManager = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Company Attendence Manager', async: false, ActionMode: 'ng' })), "retRes").ActionResult;
        if (res.success == true) {
            $scope.CompanyAttendenceIsManager = JSON.parse(res.result[0]).table[0].column1

        } else { unexpectedError(34829472) }

    }
    $scope.PayPostSaleTeamExpHead = function (obj) {

        obj = (obj == undefined) ? {} : obj;
        obj.ExecutiveFeedChannelID = 0;
        obj.title = 'Pay Team Expense';
        let pay = GrpvPayment.GateWayScreenOpen(obj);
        //888888888

        // PostedInFeedChannelID:, PaymentDate:, Paid:

        pay.then(function (val) { //90909

            obj = Object.assign({ ...val, PostedInFeedChannelID: val.PaymentByFeedChannelID, PaymentThroughFeedChannelID: val.PaymentThroughFeedChannelID }, obj)
            statustoast("We progress your Status ...")

            let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'Pay', async: false, ActionMode: 'ng' })), "retRes").ActionResult;
            if (res.success == true) {

                setTimeout(function () {
                    GetPostSaleTeamExp({ ExecutiveFeedChannelID: obj.ExecutiveFeedChannelID, WorkteamID: obj.WorkteamID, ExpenseDatetime: obj.ExpenseDatetime })
                    donetoast("Paid  Successfully")
                    GrpvPayment.GateWayScreenClose();
                }, 1000);
             }
            else { unexpectedError(12313285) }
          }, () => {
            GrpvPayment.GateWayScreenClose()

          });
    }

    $scope.GetHolidayCard = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        obj.filename = (obj.filename == undefined) ? 'HolidayCard.png' : obj.filename;

        let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionMode: "RDLCFile", filelink: true, Action: 'Get holiday', LoadMsg: 'Card is process', rdlcpath: '~/Reports/HolidayCard/holiday.rdlc', rdlcsource: 'HolidayDataSet', async: false, ngActionMode: true })), "retRes");
        if (res.success == true) {
            $scope.HolidayCardLink = res.Data
            donetoast("Done")

        } else { unexpectedError(828086) }
    }

    $scope.paymentDetailsInfoTabs = 1;
    $scope.paymentDetailsInfoTabsObj = { FeedChannelID: null, YearMonth:null};
    $scope.paymentDetailsInfoTabsfn = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        if (!$("#PaymentDetailsInfo").hasClass("open")) {
            $("#PaymentDetailsInfo").modal("open");
        }
        $scope.paymentDetailsInfoTabs = (obj.tab == undefined)?1:obj.tab;
        $scope.paymentDetailsInfoTabsObj = obj;
       
        if ($scope.paymentDetailsInfoTabs == 1) {
            $scope.GetBankAccountList($scope.paymentDetailsInfoTabsObj)
        } else if ($scope.paymentDetailsInfoTabs == 2) {
            delete obj.url;
            delete obj.dataStringify;
            $scope.paymentDetailsInfoTabsObj.ExecutiveFeedChannelID = $scope.paymentDetailsInfoTabsObj.FeedChannelID
            
            $scope.GetPaymentDetailsPayroll( $scope.paymentDetailsInfoTabsObj)
        }
       }

    $scope.GetBankAccountList = function (obj) {
        obj = (obj == undefined) ? {} : obj;
       
       
        $scope.GetBankAccountSts = { Loading: true }
        let res = AttendenceLog(Object.assign(obj, { url: '/workplace/GetBankAccountList', dataStringify: false, async: false, ActionMode: 'ng' }), "retRes").ActionResult;
        if (res.success == true) {
            $scope.BankAccountDetails = JSON.parse(res.result[0]);
             $scope.GetBankAccountSts.Loading = false;
            //console.log($scope.BankAccountDetails);
        } else { unexpectedError(7828258) }

    }
  
    $scope.GrapevineSearch = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        obj.PageID = (obj.PageID == undefined) ? 1 : obj.PageID;
        $scope.GrapevineSearchRecord = []
        $timeout(() => {
        SelectInWrap($(obj.SelectID), { title: obj.title });
        if (notblank(obj.SearchString)==true) {
            SelectInWrap($(obj.SelectID), { action: 'refresh' });
        
        let req = reqaction.httpsreq(Object.assign(obj, { url: '/workplace/Search_grapevine', PageNo: obj.PageID, PageSize: '10', stringify: false}));
                req.then((res) => {
                    if (obj.PageID > 1) {
                        $scope.GrapevineSearchRecord = $scope.GrapevineSearchRecord.concat(res.table)
                        SelectInWrap($(obj.SelectID), { action: 'pagination', pagination: true });
                  } else {
                            $scope.GrapevineSearchRecord = res.table
                         }
                  
                    $timeout(() => {
                        
                        SelectInWrap($(obj.SelectID), { selectedOption: obj.Selection, htmldataEle: $($(obj.SelectID).attr("htmldataEle")), title: obj.title });


                   }, 100)
              
            },(error) => { unexpectedError(2132505)});
        }
        }, 500)
        }

    /*Sales Team Exp Tab 909090*/
    $scope.AddPostSaleTeamExpanses = function () {
        $scope.PostSaleTeamExpansesFormObj = null
        $scope.PostSaleTeamExpansesFormObj = {
            DistributionMethodID: 0,
            WorkteamID: 0,
            ExpenseAccountHead: 0,
            WorkTeamConfigID: 0,
            CompanyPayrollTeamID: 0,
            MediaID: 0,
            Claims: false,
            ClaimedByFeedChannelID: 0,
            ExecutiveFeedChannelID: 0,
            ExpenseDistributionMethodID: 0,
            DistributionRecID: 0,
            SalesTeamExpenseTransactionID: 0,
            EditForm: false
        }
        $("#AddPostSaleTeamExpanses").modal("open");

    }
    $scope.GetSaleTeamExpFormObj = function (obj) {

        return {
            DistributionMethodID: obj.distributionmethodid,

            WorkteamID: obj.workteamid,
            WorkteamLogo: obj.workteamlogo,
            WorkteamTitle: obj.workteamtitle,

            ExpenseDateTime: obj.fexpensedatetime,

            ExpenseAccountHead: obj.accountheadnumber,
            ExpenseAccountHeadDiscription: obj.accountheaddescription,

            Currency: obj.currency,
            Expenses: obj.expenses,
            TeamExpenses: obj.expenses,
            WorkTeamConfigID: obj.workteamconfigid,

            CompanyPayrollTeamID: obj.payrollteamid,
            CompanyPayrollTeamName: obj.payrollteamdescription,

            MediaID: obj.mediaid,
            MediaLogo: obj.medialogo,
            MediaDiscription: obj.media_description,

            Prepaid: (obj.claims == false) ? true : false,
            Claims: obj.claims,
            ClaimedByFeedChannelID: (notblank(obj.claimedbyfeedchannelid) == true) ? obj.claimedbyfeedchannelid : null,
            ClaimedByLogo: obj.claimedbylogo,
            ClaimedByTitle: obj.claimedbytitle,

            ExecutiveFeedChannelID: obj.feedchannelid,
            ExecutiveTitle: obj.exectitle,
            ExecutiveLogo: obj.execlogo,

            ExpenseDistributionMethodID: obj.distributionmethodid,
            DistributionRecID: obj.distributionrecid,
            SalesTeamExpenseTransactionID: obj.salesteamexpensetransactionid,
            Description: obj.description,
            EditForm: (obj.distributionmethodid > 0 || obj.salesteamexpensetransactionid > 0) ? true : false
        }

    }
    $scope.InsPostSaleTeamExp = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        obj.Claims = (obj.Prepaid == true) ? 0 : 1;
        let vobj = [];
        $(obj.vclass).each(function () {
            vobj.push($(this).val())
        })
        if (notblankArr(Object.values(vobj)) == true) {

            
            if (obj.EditForm == true && obj.tabval == 2) { //team
                obj.Action = 'Update Team Expenses';

            } else if (obj.EditForm == true && obj.tabval == 3) { //Executive
                obj.Action = 'Update Executive Expenses';

            } else {
                obj.Action = 'insert';
                   }
            obj.msg = (obj.EditForm == true) ? 'updating' : 'saving'
            obj.YearMonth = obj.ExpenseDateTime;
            obj.PayrollTeamID = (obj.ExpenseDistributionMethodID == 3) ? 0 : obj.CompanyPayrollTeamID;
            obj.DistributionMethodID = obj.ExpenseDistributionMethodID
            obj.WorkteamID = obj.WorkTeamID;
            obj.TeamExpenses = obj.Expenses;
            statustoast('<div>Post sale expanse is ' + obj.msg + '...</div>');
            let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', async: false, ActionMode: 'ng' })), "retRes").ActionResult;
            if (obj.DistributionRecID == undefined) {
             let DistributionRecID = JSON.parse(res.result[0]).table[0].distributionrecid
            if (DistributionRecID == 0) {
                 warningtoast("Already Exist")
               }
            }
           InsPostSaleTeamExpRet(res.success, obj);

       } else {
                invalidmsgalert($(obj.vclass))
              }
    }
    function InsPostSaleTeamExpRet(sts, obj) {
        if (sts == true) {
            if ($("#AddPostSaleTeamExpanses").hasClass("open")) {
                $("#AddPostSaleTeamExpanses").modal("close")
            }

            donetoast("Post sale expense is " + obj.msg + " successfully");
            $scope.FilterPostSaleTeamUserExp() 

        } else {
            unexpectedError(3453563)
        }
    }

    

    $scope.PostSaleTeamExpGroupListSort = "2";
    
    $scope.POstSaleStatusFilter = 0;
    $scope.POstSaleStatusFilterFn = function (val) {
        $scope.POstSaleStatusFilter = val;
        $scope.FilterPostSaleTeamUserExp({ActionFilterVal:val});
       
    }
    $rootScope.FilterPostSaleTeamUserExpObj = {}
    $scope.FilterPostSaleTeamUserExp = function (obj = {}) {
        delete $scope.FilterPostSaleTeamUserExpObj.print
        delete $scope.FilterPostSaleTeamUserExpObj.ActionMode
        obj = { ...obj, ...$scope.FilterPostSaleTeamUserExpObj }
        $scope.FilterPostSaleTeamUserExpObj = obj
      
        $scope.FilterPostSaleTeamUserExpActive = (notblank(obj.ExecutiveFeedChannelID) == true || notblank(obj.FromDate) == true || notblank(obj.WorkteamID) == true || notblank(obj.ExpenseDatetime) == true || notblank(obj.CompanyPayrollTeamID) == true ) ? true : false
         
        $scope.SalesTeamExpTransIdCollection = []
        $scope.SalesTeamExpTransIdCollection = []
          
        if ($scope.PostSaleTeamExpGroupListSort == 0) {
           

            setTimeout(function () { GetGrpPostSaleTeamExp(Object.assign({ ExecutiveFeedChannelID: 0 }, obj)) },1000);

        }
        else if (['1','2','3'].includes($scope.PostSaleTeamExpGroupListSort)) {
             obj = {...obj, Approved: 0, NotApproved: 0, Paid: 0, NotPaid: 0 }

             
                switch (obj.ActionFilterVal) {
                    case 1: obj.Approved = 1; break;
                    case 2: obj.NotApproved = 1; break;
                    case 3: obj.Paid = 1; break;
                    case 4: obj.NotPaid = 1; break;
                }
                if (!obj.PageID > 0) {
                    obj.spaction = 'reset'
                }
          
           
        
            if (['1','3'].includes($scope.PostSaleTeamExpGroupListSort)) {

            obj.GetOnlyExecutiveExpenses = $scope.PostSaleTeamExpGroupListSort == 3?1:0
            setTimeout(function () {
              GetPostSaleTeamExp(Object.assign({ ExecutiveFeedChannelID: 0, WorkteamID: 0, CompanyPayrollTeamID: '' }, obj))
            }, 1000);

        } else if ($scope.PostSaleTeamExpGroupListSort == 2) {
              $scope.GetTeamExpDis(Object.assign({ ExecutiveFeedChannelID: 0, WorkteamID: 0, CompanyPayrollTeamID: '' }, obj))
            }
        }

        obj.ActionMode

    }

    $scope.ApproveTeamExp = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        obj.ExecutiveFeedChannelID = 0;
      
        statustoast("We progress your Status ...")
        let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action:'Approve Team Expenses', async: false, ActionMode: 'ng' })), "retRes").ActionResult;
        if (res.success == true) {
            donetoast("Team Expense Approved Successfully")
            $scope.FilterPostSaleTeamUserExp({ tabval: $scope.PostSaleTeamExpGroupListSort })
        } else {
            unexpectedError(43532)
        }
    }

    $scope.SalesTeamExpTransIdCollection = []
    $scope.DistributionRecIdCollection = []
   
    $scope.ApproveExecutiveExp  = function (obj) {
        //ApprovePostSaleTeamExpHead
        obj = (obj == undefined) ? {} : obj;
        obj.ExecutiveFeedChannelID = 0;
        
        statustoast("We progress your Status ...")
        let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action:'Approve', async: false, ActionMode: 'ng' })), "retRes").ActionResult;
        if (res.success == true) {
            donetoast("Approved Successfully")
            $scope.FilterPostSaleTeamUserExp({ tabval: $scope.PostSaleTeamExpGroupListSort })
         } else {
            unexpectedError(43532)
        }
    }
    $scope.DelExecutiveExp =  function (obj) {
        obj = (obj == undefined) ? {} : obj;
        
        confirmtoast("Do you want delete <b> " + obj.ExpHeadName + "(" + obj.ExpenseDatetime + ")   </b> Executive expanse  of <b>" + obj.ExecutiveName + "</b> ?", { icon: '<i class="material-icons red-text">delete</i>', truebtn: { class: 'red', text: 'Delete' }, falsebtn: { text: 'Decline' } }).then(function (value) {
            if (value == true) {
                let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'Delete' , async: false, ActionMode: 'ng' })), "retRes").ActionResult;
                if (res.success == true) {
                    for (let i of obj.vSalesTeamExpenseTransactionID.split(",")) {
                        let ArrIndex = $scope.PostSaleTeamUserExp.findIndex(x => x.salesteamexpensetransactionid == i);
                        if (ArrIndex > -1) {
                            $scope.PostSaleTeamUserExp.splice(ArrIndex, 1);
                            $scope.$digest();
                        }
                    }
                    donetoast("deleted Successfully");

                  //  $scope.FilterPostSaleTeamUserExp()
                } else {
                    unexpectedError(28272)
                }
               
            }
        });
    }
    $scope.DelTeamExp = function (obj) {
        obj = (obj == undefined) ? {} : obj;
    
        confirmtoast("Do you want   delete <b> " + obj.ExpHeadName + "(" + obj.ExpenseDatetime + ")   </b> Team expanse  of <b>" + obj.ExecutiveName + "</b> ?", { icon: '<i class="material-icons red-text">delete</i>', truebtn: { class: 'red', text: 'Delete' }, falsebtn: { text: 'Decline' } }).then(function (value) {
            if (value == true) {
                let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'Delete Distribution Expenses', async: false, ActionMode: 'ng' })), "retRes").ActionResult;
                if (res.success == true) {
                    for (let i of obj.vDistributionRecID.split(",")) {
                        let ArrIndex = $scope.GetTeamExpDisData.findIndex(x => x.distributionrecid == i);
                        if (ArrIndex > -1) {
                            $scope.GetTeamExpDisData.splice(ArrIndex, 1);
                            $scope.$digest();
                        }
                    }
                    donetoast("Team expense deleted Successfully");
                   // $scope.FilterPostSaleTeamUserExp( )
                } else {
                    unexpectedError(283251)
                }

            }
        });
    }

    $scope.GetTeamPaymentAmount =   function (obj) {
      //required parm {vDistributionRecID:,vSalesTeamExpenseTransactionID}
        obj = (obj == undefined) ? {} : obj;
        obj.url = AttendencActionUrl
        return reqaction.httpsreq(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'Get Pay amount', async: false }))).table[0];
    }
    $scope.GetPayrollPaymentAmount = function (obj) {
        //required parm {feedchannelList}
        obj = (obj == undefined) ? {} : obj;
        obj.url = AttendencActionUrl
        return reqaction.httpsreq(AttendenceLogObj(Object.assign(obj, { ActionId: 'PayScale', Action: 'Pay Payroll amount', async: false }))).table[0];
    }
    


    //+++++++++Sales Team Exp Tab ++++  END +++++++++

     
    // Edit Attendance
    $scope.Selectedattendancestatusid = null
    $scope.UpdateSelectedattendancestatusid = function (id) {
        $scope.Selectedattendancestatusid = id
     }
    $scope.UpdateAttendence =  (obj)=> {
        obj = (obj == undefined) ? {} : obj;
        statustoast("Attendence Status is Updating")
        let res = AttendenceLog(AttendenceLogObj(Object.assign(obj, {Action: 'Update Attendence', async: false, ActionMode: 'ng' })), "retRes").ActionResult;
        if (res.success == true) {
            donetoast("Attendence Status is updated");
            $scope.UpdateSelectedattendancestatusid(obj.AttendenceStatusID)
            setTimeout(() => {
                LogInfo(Object.assign(obj, { oncon: 0 }));
                GetCal({ ManagerFeedChannelID: obj.ExecutiveFeedChannelID, PresenceDate: obj.LogDateTime });
            }, 100)
           
        } else {
            unexpectedError(34534)
        }
    }
     
    //payScale 

    $scope.DelExecutivePayScale =  (obj)=>{

        confirmtoast("Do you want to  Delete <b>" + obj.YearMonth + "</b>(" + obj.PayScale + ") ?",{dailogType: "delete"}).then((res) => {
            if(res==true)
         statustoast("<b>" + obj.YearMonth + "</b>(" + obj.PayScale + ") deleting...");
        let req = reqaction.httpsreq(AttendenceLogObj(Object.assign(obj, { ActionId: 'PayScale', Action: 'Delete Executive Pay Scale', url: AttendencActionUrl })));
        req.then((res) => {
            
                donetoast("<b>" + obj.YearMonth + "</b>(" + obj.PayScale + ") deleted");
                setTimeout(function () { ExecutivePayScale({ oncon: 'get', ExecutiveFeedChannelID: obj.ExecutiveFeedChannelID })},100)
                 

        }, (error) => { unexpectedError(396106 +"-"+  error) });

        })

    }
 
}]) //end of app.controller
app.controller("attendenceAccountLadger", ['$scope', '$location', '$http', '$rootScope', 'LoginUserDetails', 'reqaction', 'PaymentDetailService', '$timeout', function ($scope, $location, $http, $rootScope, LoginUserDetails, reqaction, PaymentDetailService, $timeout) {
    $rootScope.Activityfn({ ActivityAction: "open", title: "Account Ladger" });
   
    let LedgerFeedChannelID = ($location.hash().length > 0) ? $location.hash() : LoginUserDetails.feedchannelid;

    $scope.GetAccountLedger = function (obj = {}) {
        let req = reqaction.httpsreq(AttendenceLogObj({...obj,ActionType: 'Get Ledger', url: '/OxyzenCRM/crm_insert_general_ledger',  DocumentTypeID: 3, stringify: false }));
        req.then((res) => {
            $scope.AccountLadgerInfo = res.table[0];
            $scope.AccountLadgerRecord = res.table1;

        }, (error) => {
            unexpectedError(250810)
        })
    }
    $scope.PaymentDetailSlipInfoPopUp = function (obj = {}) {
        basicModal($("#PaymentDetailSlipInfoPopUp"), 'open')
        $scope.PaymentDetailSlipInfoPopUpObj = {}
        $scope.PaymentDetailSlipInfoPopUpObj.content = obj.content;
        if (obj.content == 'paymentDetail') {
            $scope.PaymentDetailSlipInfoPopUpObj.title = "Payment Details";

            PaymentDetailService.get(obj);
        } else if (obj.content == "PaySlip") {
            $scope.PaymentDetailSlipInfoPopUpObj.title = "Pay Slip";
            setTimeout(() => { ExecutivePayScale({ ...obj, oncon: 'PayRoll' }) }, 10);
        } else if (obj.content == "ExeExp") {
            $scope.PaymentDetailSlipInfoPopUpObj.title = "Executive Expenses";
            setTimeout(function () {
                GetPostSaleTeamExp({ ...obj, WorkteamID: 0, CompanyPayrollTeamID: '',GetOnlyExecutiveExpenses:1})
            },10);
        }

       

    }
    $scope.DownloadAccountLedger = (obj = {}) => {
        $scope.OnprintOff = true;
   
        obj.element = document.getElementById('AccountLedgerPrintHtml');
        obj.filename = (obj.filename == undefined) ? 'Ledger.pdf' : obj.filename + '.pdf';
        $scope.html2pdfRender(obj)
        $timeout(() => { $scope.OnprintOff = false; },1000)
    }

    $scope.GetAccountLedger({ LedgerFeedChannelID: LedgerFeedChannelID})
   
      

}])
app.controller("grpvPaymentCtrl", ['$scope', '$location', '$http', '$rootScope', 'LoginUserDetails', 'reqaction', function ($scope, $location, $http, $rootScope, LoginUserDetails, reqaction) {

}])

app.controller("paymentDetailCtrl", ['$scope', '$location', '$http', '$rootScope', 'LoginUserDetails', 'reqaction', 'UserProfileDetails', function ($scope, $location, $http, $rootScope, LoginUserDetails, reqaction,UserProfileDetails) {
    $rootScope.Activityfn({ ActivityAction: "open", title: "Payment Detail", bodyBgColorClass: 'grey lighten-4' });
    //$rootScope.paymentDetailListSearchFilter = $rootScope.paymentDetailListSearchFilter
   
    $scope.paymentDetailList = {}
    $scope.paymentSettlementList = {}
    $scope.SettlementBillsList = {}
    $scope.getOutStanddingList = {}
   
     
    $scope.getPaymentDetails = (obj = {}) => {
      
        $scope.paymentDetailList.Loading = true
        let req = reqaction.httpsreq(AttendenceLogObj({ ...obj, ActionType: 'Get', url: '/OxyzenCRM/Crm_Insert_payment_ledger', PaymentDescription: 'null', DocumentTypeID: 3, stringify: false }));
        req.then((res) => {
            if (obj.spcount > 0) {
                if (res.table.length > 0) {
                    $scope.paymentDetailList.data = $scope.paymentDetailList.data.concat(res.table);
                    ScrollPagination($(".PaymentDetailsPaginationBox"), { action: 'release' })
                } else {
                    warningtoast("No more Record")
                }
               
                

            } else {

                 $scope.paymentDetailList.data = res.table;
            }
           
            $scope.paymentDetailList.Loading = false;
           
            if (obj.spcount == undefined) {
                ScrollPaginationfn($(".PaymentDetailsPaginationBox"));
            }
           
        },
            (error) => {
                unexpectedError(error + "--->" + 342342342)
            })
    }
    $scope.AddEditPaymentDetails = (obj = {}) => {

        let frameSrc = "/OxyzenCRM/PaymentLedger?documenttypeid=3&entityfeedchannelid=" + compFeedChannelId;
        if (obj.paymentledgerid != undefined && obj.paymentledgerid.length > 0) {
            frameSrc = frameSrc + "&mode=EditPay&&paymentledgerid=" + obj.paymentledgerid ;
           }
       $scope.IframePreview({ type: 'src', src: frameSrc, header: false, OuterIframeModel: true }, event);
         


    };
    $scope.DelPaymentDetails = (obj = {}) => {

        confirmtoast("Do you want delete <b><mark>" + obj.PaymentLedgerID +"</mark></b>  ?", { icon: '<i class="material-icons red-text">delete</i>', truebtn: { class: 'red', text: 'Delete' }, falsebtn: { text: 'Decline' } }).then(function (value) {
            if (value == true) {
               

                let req = reqaction.httpsreq(AttendenceLogObj({ ...obj, ActionType: 'Delete', url: '/OxyzenCRM/Crm_Insert_payment_ledger', PaymentDescription: 'null', DocumentTypeID: 3, stringify: false }));
                req.then((res) => {
                    let ArrIndex = $scope.paymentDetailList.data.findIndex(x => x.paymentledgerid == obj.PaymentLedgerID);
                    if (ArrIndex > -1) {
                        $scope.paymentDetailList.data.splice(ArrIndex, 1);
                        $scope.$digest();
                    }
                  //  $scope.getPaymentDetails()
                }, (error) => {
                        unexpectedError(error + "--->" + 969845780)
                    })
            }
        });
    }
   

    $scope.getPaymentSettlement = (obj = {}) => {
        //required obj - {FeedChannelID:id }
      
       // $location.hash(obj.FeedChannelID)
        $scope.paymentSettlementList.Loading = true

        let req = reqaction.httpsreq(AttendenceLogObj({ ...obj, ActionType: 'Get settlement For FeedChannel', url: '/OxyzenCRM/crm_Insert_payment_settlement', PaymentDescription: 'null', DocumentTypeID: 3, sDocumentTypeID : 3, stringify: false }));
        req.then((res) => {
            $scope.UserDetailsInfo = (obj.FeedChannelID != undefined && obj.FeedChannelID > 0) ? UserProfileDetails.get(obj.FeedChannelID):null
            $scope.paymentSettlementList.data = res;
            $scope.paymentSettlementList.Loading = false
        }, (error) => {
            unexpectedError(error + "--->" + 2342322)
        })
    }
    $scope.DelPaymentSettlement = (obj = {}) => {
        //SDocumentID  is required
        confirmtoast("Do you want delete <b><mark>" + obj.SDocumentID + "</mark></b>  ?", { icon: '<i class="material-icons red-text">delete</i>', truebtn: { class: 'red', text: 'Delete' }, falsebtn: { text: 'Decline' } }).then(function (value) {
            if (value == true) {
                
                 

                let req = reqaction.httpsreq(AttendenceLogObj({ ...obj, ActionType: 'Delete', url: '/OxyzenCRM/Crm_Insert_payment_ledger', PaymentDescription: 'null', DocumentTypeID: 3, sDocumentTypeID:3, stringify: false }));
                req.then((res) => {
                    $scope.getPaymentSettlement({ FeedChannelID: $location.hash() });
                },
                    (error) => {
                        unexpectedError(error + "--->" + 2782044012)
                    })
            }
        });
    }
    $scope.getSettleBills = (obj = {}) => {
        //req. {SDocumentID: }
        $scope.SettlementBillsList.Loading = true;
        basicModal($("#SettlementsBills"), 'open')
        let req = reqaction.httpsreq(AttendenceLogObj({ ...obj, ActionType: 'Get Settled Bills', url: '/OxyzenCRM/crm_Insert_payment_settlement', DocumentTypeID: 3, sDocumentTypeID: 3, stringify: false }));
        req.then((res) => {
            //99907
            $scope.SettlementBillsList.data = res

            $scope.SettlementBillsList.Loading = false;

        }, (error) => {
            unexpectedError(error + "--->" + 282742008)
        });

   }
   $scope.getOutStandding = (obj = {}) => {
        $scope.getOutStanddingList.Loading = true
        let req = reqaction.httpsreq(AttendenceLogObj({ ...obj, ActionType: 'Get outstanding', url: '/OxyzenCRM/crm_insert_general_ledger', DocumentTypeID: 3, stringify: false }));
        req.then((res) => {
            $scope.getOutStanddingList.data = res.table;
            $scope.getOutStanddingList.Loading = false
        }, (error) => {
            unexpectedError(error + "--->" + 8535282)
        })
    }

   
    $scope.PaymentDetailsTabs = (tabid) => {
        $scope.pmntStmtTabs = tabid
        if ($scope.pmntStmtTabs == 1) {
            $scope.getPaymentDetails()
        } else if ($scope.pmntStmtTabs == 2) {
             
          }
             else if ($scope.pmntStmtTabs == 3) {
            $scope.getOutStandding();
        }

    }
    $scope.PaymentDetailsTabs(1)

}]);
app.controller("addSettlementPaymentCtrl", ['$scope', '$location', '$http', '$rootScope', 'LoginUserDetails', 'reqaction', function ($scope, $location, $http, $rootScope, LoginUserDetails, reqaction) {
    $rootScope.Activityfn({ ActivityAction: "open", title: "New Settlement" });
    $scope.CreditsSettlementList = {}
    $scope.DebitsSettlementList = {}
    $scope.CrDrSwtich = 1;
    let LedgerFeedChannelID = ($location.hash().length > 0) ? $location.hash() : null;

    $scope.GetCreditsSettlement = function (obj = {}) {
        // required obj field -> LedgerFeedChannelID, Pending
        $scope.CreditsSettlementList.Loading = true
        let req = reqaction.httpsreq(AttendenceLogObj({ ...obj, ActionType: 'Get Ledger', url: '/OxyzenCRM/crm_insert_general_ledger', OnlyCredits: 1, DocumentTypeID: 3,Pending:1, stringify: false }));
        req.then((res) => {
            $scope.CreditsSettlementList.userData = res.table[0];
            $scope.CreditsSettlementList.data = res.table1;
            $scope.CreditsSettlementList.Loading = false
        }, (error) => {
            unexpectedError(error + "--->" + 320850)
        })
    }
    $scope.GetDebitsSettlement = function (obj = {}) {
        // required obj field -> LedgerFeedChannelID, Pending
        $scope.DebitsSettlementList.Loading = true
        let req = reqaction.httpsreq(AttendenceLogObj({ ...obj, ActionType: 'Get Ledger', url: '/OxyzenCRM/crm_insert_general_ledger', OnlyDebits: 1, DocumentTypeID: 3, Pending: 1, stringify: false }));
        req.then((res) => {
            $scope.DebitsSettlementList.data = res.table1;
            $scope.DebitsSettlementList.Loading = false
        }, (error) => {
            unexpectedError(error + "--->" + 85850)
        })
    }
   
    $scope.AddPaymentSettlement = function (obj = {}) {
         statustoast("Payment is settling...")
          let ActionObj = {
           FeedChannelID: LedgerFeedChannelID,
            sDocumentTypeID1:3,
            sDocumentTypeID2: 3,
            SDocumentID1: obj.Credit.documentid,
            SDocumentID2: obj.Debit.documentid,
            s1Amount: obj.Credit.amount,
            s2Amount: obj.Debit.amount,
           }
         let req = reqaction.httpsreq(AttendenceLogObj({...ActionObj, ActionType: 'insert', url: '/OxyzenCRM/crm_Insert_payment_settlement',      stringify: false }));
        req.then((res) => {
            donetoast("Payment   Settled Successfully");
            $scope.GetCreditsSettlement({ LedgerFeedChannelID: LedgerFeedChannelID })
            $scope.GetDebitsSettlement({ LedgerFeedChannelID: LedgerFeedChannelID })
           
        }, (error) => {
            unexpectedError(error + "--->" + 85850)
        })


    }
   
    if (LedgerFeedChannelID != null) {
        $scope.GetCreditsSettlement({ LedgerFeedChannelID: LedgerFeedChannelID})
        $scope.GetDebitsSettlement({ LedgerFeedChannelID: LedgerFeedChannelID})

    } else {
        unexpectedError("Settlement user not found");
    }



}])
app.controller("ExpDocumentsCtrl", ['$scope', '$rootScope', '$location', 'reqaction', function ($scope, $rootScope, $location, reqaction) {
    $rootScope.Activityfn({ ActivityAction: "open", title: "Expenses Documents", bodyBgColorClass:'grey lighten-4' });
    $scope.ExpDocDistributionRecID = ($location.hash().length > 0) ? $location.hash():null
    $scope.getExpDoc = function (obj = {}) {
       // required Parm { DistributionRecID:, SalesTeamExpenseTransactionID: '' }
        $scope.ExpDocumentsListObj = {}
        $scope.ExpDocumentsListObj.Loading = true
        let req = reqaction.httpsreq(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'get documents', url: AttendencActionUrl })));
        req.then((res) => {
            $scope.ExpDocumentsListObj.Data = res.table;
            $scope.ExpDocumentsListObj.Loading = false;
        }, (err) => {
            unexpectedError(890343)
            $scope.ExpDocumentsListObj.Loading = false;
        })
    }
    $scope.delExpDoc = function (obj = {}) {
        // required Parm { DistributionRecID:'', SalesTeamExpenseTransactionID: '' ,DocumentPath:''}
        confirmtoast("<img src='" + obj.DocumentPath+"' class='box60px'/> <br> Do you want delete  </b>  ?", { icon: '<i class="material-icons red-text">delete</i>', truebtn: { class: 'red', text: 'Delete' }, falsebtn: { text: 'Decline' } }).then(function (value) {

            if (value == true && notblank(obj.DistributionRecID) && notblank(obj.DocumentPath)) {
                statustoast("Deleting...")
                obj.DocumentPath = ServerFolderpath(obj.DocumentPath);
                let req = reqaction.httpsreq(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'Delete documents', url: AttendencActionUrl })));
                req.then((res) => {
                    donetoast("Delete Successfully")
                    $scope.getExpDoc({ DistributionRecID: obj.DistributionRecID });

                }, (err) => {
                    unexpectedError(23423425)

                })
            }
        });
    }
    $scope.getExpDoc({DistributionRecID: $scope.ExpDocDistributionRecID})


}])
app.controller("addExpDocumentsCtrl", ['$scope', '$rootScope', '$location', 'reqaction', function ($scope, $rootScope, $location, reqaction) {
    $rootScope.Activityfn({ ActivityAction: "open", title: "New Expenses Documents" });
    $scope.AddExpDocDistributionRecID = ($location.hash().length > 0) ? $location.hash() : null
    $scope.insertExpDoc = function (doclistArr, obj = {}) {
        // required Parm { DistributionRecID:,SalesTeamExpenseTransactionID:'' }
        statustoast("Submitting you documents...")
        if (notblank(obj.DistributionRecID)) {
            for (var i = 0; i < doclistArr.length; i++) {
                let path = ServerFolderpath(ServerReqforUploadfile({ fileData: doclistArr[i].fileData, folderpath: "Attendence" }).img)
                //let path = '/Attendence/IMG-27062023_11_51_11_464019.png' //testing
                let req = reqaction.httpsreq(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'insert documents', url: AttendencActionUrl, DocumentPath: path })));
                req.then((res) => {
                    donetoast("Submit Successfully")
                    $location.path('/ExpDocuments')
                });


            }
        } else {
            unexpectedError(234826)
        }
       
    }
    $scope.expDocFileArr = [];
    $scope.expDocFileHandle = function ($event, obj = {}) {
        for (var i = 0; i < $event.files.length; i++) {
            let url = URL.createObjectURL($event.files[i])
            let fileData = new FormData();
            fileData.append($event.files[i].name, $event.files[i]);
            let x = {fileData: fileData,docurl:url,docdiscription: 'my discription' }
            $scope.expDocFileArr.push(x);
          }
        $scope.$digest();
    }
}]);


//app.controller("GrpvActivityController", ['$scope', '$rootScope', function ($scope, $rootScope) {
//    $rootScope.Activityfn({ ActivityAction: "close" });
//}]);
 //object
var AttendenceLogObj = function (obj) {
   // var c = GetUpdatePreference()
    if (LoginID({ AC:'ObjRet' }).sts == true) {
      
        var ServerTime = serverTime()
         
        
         
 
       
        var i = {
            ...obj,
             Action: obj.Action,
            ActionMode:obj.ActionMode,
            ActionId: (obj.ActionId == undefined) ? 'PayScale' : obj.ActionId  ,
            CompanyID: (notblank(obj.CompanyID) == false) ? EmpCompanyAllDetails[0].company_id : obj.CompanyID ,
            CompanyFeedChannelID: (notblank(obj.CompanyFeedChannelID) == false) ? compFeedChannelId : obj.CompanyFeedChannelID,
            EntityFeedChannelID: (notblank(obj.EntityFeedChannelID) == false) ? compFeedChannelId : obj.EntityFeedChannelID,
            AdminFeedChannelID: (notblank(obj.AdminFeedChannelID) == false) ? feedchannelid : obj.AdminFeedChannelID ,
            ManagerFeedChannelID: (notblank(obj.ManagerFeedChannelID) == false) ? feedchannelid : obj.ManagerFeedChannelID ,
             loginID: feedchannelid,
            FeedID: obj.FeedID,
            TimeLogTypeID: obj.TimeLogTypeID,
            TimeLogTypeID: obj.TimeLogTypeID,
            LogDateTime: (obj.LogDateTime == undefined) ? ServerTime : obj.LogDateTime,
            LogText: obj.LogText,
            lat: obj.lat,
            lng: obj.lng,
            async: obj.async,
            LeaveTypeID: obj.LeaveTypeID,
            FromDate: obj.FromDate,
            ToDate: obj.ToDate,
            LeaveReason: obj.LeaveReason,
            PresenceDate: (notblank(obj.PresenceDate) == false) ? ServerTime: obj.PresenceDate,
            CurDate: (obj.CurDate == undefined) ? ServerTime : obj.CurDate,
            LeaveStatusID: obj.LeaveStatusID,
            HolidayDescription: obj.HolidayDescription,
            AddressID: (obj.AddressID == undefined) ? 0 : obj.AddressID ,
            HolidayDate: obj.HolidayDate,
            GreetingImage: obj.GreetingImage,
            GreetingHtml: obj.GreetingHtml,
            MaxLimitDays: obj.MaxLimitDays,
            LimitMonths: obj.LimitMonths,
            Calculated: obj.Calculated,
            CarryForward: obj.CarryForward,
            MaxCarryForwardLeaveDays: obj.MaxCarryForwardLeaveDays,
            MaxCarryForwardMonhts: obj.MaxCarryForwardMonhts,
            PageID: (obj.PageID == undefined) ? 1 : obj.PageID,
            PlaceID: obj.PlaceID,
            YearMonth: (notblank(obj.YearMonth) == false) ? ServerTime : obj.YearMonth,
            
            BroughtForward: obj.BroughtForward,
            PageSize: (notblank(obj.Pagesize) == false) ? 20 : obj.Pagesize,
            PayScale: obj.PayScale,
            PayScaleID: (obj.PayScaleID == undefined) ? 0 : obj.PayScaleID,
            Currency: obj.Currency,
            BasicPay: obj.BasicPay,
            Percentage:obj.percentage,
            Amount: obj.amount,
            PayComponent: obj.PayComponent,
            PayComponentID: obj.paycomponentid,
            CalculationTypeID: (notblank(obj.calculationtypeid) == false) ? 1 : obj.calculationtypeid,
            AttendenceStatusID: obj.AttendenceStatusID,
            CompOffDate: obj.CompOffDate,
            AdvanceID: (obj.AdvanceID == undefined) ? 0 : obj.AdvanceID,
            AdvancebyCompanyFeedChannelID: (obj.AdvancebyCompanyFeedChannelID == undefined) ? 0 : obj.AdvancebyCompanyFeedChannelID,
            AdvanceDate: obj.AdvanceDate,
            ApprovedbyContactFeedChannelID: (obj.ApprovedbyContactFeedChannelID == undefined) ? feedchannelid : obj.ApprovedbyContactFeedChannelID  ,
            Approved: obj.Approved,
            ProcessingFee: obj.ProcessingFee,
            InterestRatePA: obj.InterestRatePA,
            Active: obj.Active,
            EMI: obj.EMI,
            EMIs: obj.EMIs,
            PresenceStatusID: (obj.PresenceStatusID == undefined) ? -1 : obj.PresenceStatusID,
            StatuoryPayrollTypeID: (obj.StatuoryPayrollTypeID == undefined) ? 0 : obj.StatuoryPayrollTypeID,
            FromYearMonth: obj.FromYearMonth,
            RegistrationNo: obj.RegistrationNo,
            RegistrationDate: obj.RegistrationDate,
            ParentAccountGroupNumber: (obj.ParentAccountGroupNumber == undefined) ? "04" : obj.ParentAccountGroupNumber,
            WorkteamID: (obj.WorkteamID == undefined) ? 0 : obj.WorkteamID,
          //  PendingEMIs: obj.PendingEMIs,
            DeductionStartYearMonth: obj.DeductionStartYearMonth,
            oncon: obj.oncon,
            getin: obj.getin,
          
        }
      //  Object.assign(obj,i);
        i.ExecutiveFeedChannelID = (notblank(obj.ExecutiveFeedChannelID) == false) ? feedchannelid : obj.ExecutiveFeedChannelID;
        if (obj.ActionMode == 'RDLCFile') {
            i = Object.assign(i, { filename: obj.filename, rdlcsource:obj.rdlcsource + ',Companyds', rdlcpath: obj.rdlcpath })
                  }
        return i
    } else {
        unexpectedError("2439")
    }
 }

//dom 

$(document).ready(function () {
    //alert($(".modal.right-sheet").length)
  
    OncompanyContinue()

});
function OncompanyContinue() {
    compFeedChannelId = GetUpdatePreference().LastUsedEntityFeedChannelID;
    EmpCompanyAllDetails = CompanyAllDetails({ FeedChannelID: compFeedChannelId })
    
    if (notblank(compFeedChannelId) == true && compFeedChannelId != 0 && EmpCompanyAllDetails.length > 0) {
        
        LoginID();
        LogInfo({ async: false });
        setTimeout(() => {
            if ($("#AttendenceCheckInLocation").length > 0) {
                if (notblank(customer_applicantID) == true) {

                   // UserMapLocationfn({ mapId: '#AttendenceCheckInLocation', type: 'CurrentLocation', ContactID: customer_applicantID })
                }
            }
            UserMapLocationfn({ mapId: '#AttendenceCheckInLocation', type: 'CurrentLocation', ContactID: customer_applicantID })
        }, 1000);
        AttendenceUrlHandle();
    
    } else {
        $("#companySelection").modal("open");
    }
   
}
function getLocation() {

    UserMapLocationfn({ mapId: '#AttendenceCheckInLocation', type: 'CurrentLocation', ContactID: customer_applicantID, alert:true })
}
function AttendenceUrlHandle() {
    let URLHandling = new URL(window.location.href)
    let uhp = URLHandling.searchParams
    if (uhp.get("target") == "LeaveApply") {
        $("#LeaveStsInfo").modal("open");
        GetLeave({ CompanyFeedChannelID: uhp.get("CompanyFeedChannelID"), ExecutiveFeedChannelID: uhp.get("ExecutiveFeedChannelID"), FromDate: uhp.get("FromDate"), LeaveTypeID: '0' });
    }
 }
$(window).on("load", function () {
  
  

    
   // BirthDayWish({ Birthdate: ''})
    CompanyAttendanceStatus();
  
});
//Global function

function OnModalLoadFn(ele) {
    if (ele != undefined && ele.length > 0) {
        if (ele.hasClass("open")) {
    if (ele.hasClass("LoadLeaveType")) {
        LeaveType()        
    }                      
    if (ele.hasClass("LoadGetHoliday")) {
        GetHoliday()       
    }                      
    if (ele.hasClass("LoadLeaveLimits")) {
        GetLeaveLimits()   
    }                      
    if (ele.hasClass("LoadPayScaleComponent")) {
        GetPayScaleComponent()
    }
    if (ele.hasClass("LoadCurrencyList")) {
         GetCurrencyList() 
    }                      
    if (ele.hasClass("LoadCompanyPayScale")) {
        GetCompanyPayScale()
    }
    if (ele.hasClass("LoadManageTeam")) {
        ManageTeamfn()     
    }                      
    if (ele.hasClass("LoadGetCompanyEmployees")) {
        GetCompanyEmployees();
    }
    if (ele.hasClass("LoadCompanyAddress")) {
        GetCompanyAddress();
            }
    if (ele.hasClass("LoadExecutiveAdvanceSummary")) {
          GetExecutiveAdvanceSummary();
            }
            if (ele.hasClass("LoadCompanySelectionListfn")) {
                CompanySelectionListfn();
            }
            if (ele.hasClass("LoadAdvanceProvidingCompany")) {
                GetAdvanceProvidingCompany();
            }
            if (ele.hasClass("LoadPayRollPosting")) {
                GetPayRollPosting({ YearMonth: 'null' });

            }
                if (ele.hasClass("LoadStatutoryPayroll")) {
                    GetStatutoryPayroll();
            }
            if (ele.hasClass("LoadStatutoryPayrollTypes")) {
                GetStatutoryPayrollTypes();
            }
            if (ele.hasClass("LoadCrmAccountHead")) {
                GetCrmAccountHead();
            }
            if (ele.hasClass("LoadGrpPostSaleTeamExp")) {
                GetGrpPostSaleTeamExp({ExecutiveFeedChannelID:0});
            }
            if (ele.hasClass("LoadEmployeeToWorkteam")) {
                EmployeeToWorkteamGet();
            } if (ele.hasClass("LoadPayrollTeam")) {
                GetPayrollTeam();
            } if (ele.hasClass("LoadCrmMedia")) {
                CrmGetMedia();
            } if (ele.hasClass("LoadCrmFeedWorkteam")) {

                CrmFeedWorkteam();
            }
            if (ele.hasClass("LoadGetDocType")){

                GetDocType()
            }
            if (ele.hasClass("LoadDocTempList")) {
                GetDocTempList();
            }
            if (ele.hasClass("LoadExcPayroll")) {
                ExecutivePayScale({ oncon: 'PayRoll', ExecutiveFeedChannelID: 0, YearMonth: serverTime() })

            }
        }
    }
}
function loadOnStartopen(ele) {
    OnModalLoadFn(ele)
}
function loadOnEndopen(ele) {
    OnModalLoadFn(ele)
}
function RefreshOnModal(obj) {
    if ($(".refreshOnMakeAdvance").hasClass("open")) {
        GetExecutiveAdvanceSummary({ ExecutiveFeedChannelID: 0 })
    }
    if ($(".refreshOnAdvanceDetails").hasClass("open")) {
        GetExecutiveAdvanceDetails(Obj);
    }
    if ($(".refreshOnAdvanceDetailsAndSummary").hasClass("open")) {
        GetExecutiveAdvanceSummary(obj)
        GetExecutiveAdvanceDetails(obj)
    }
    if ($(".refreshOnGetAdvanceProvidingCompany").hasClass("open")) {
        GetAdvanceProvidingCompany();
    }
}
function unexpectedError(errorname) {
    errortoast("Unexpected error" + errorname)
}
function MainViewSlides(obj) {
 
    if (obj.TimeLogTypeID == 1) {
        if ($(".UserWorkTimeSlide").length != 0) {
            $(".UserWorkTimeSlide")[0].scrollIntoView({ block: "center", behavior: "smooth" })
        }
       
    }
}
function AttendenceMapFullViewfn(latitude, longitude) {
    $("#AttendenceMapFullView").modal("open");
    GoogleMap({ mapId: '#AttendenceMapFullViewLoaction', latitude: latitude, longitude: longitude,mapZoom:17})
}
 
function EntryUpdateCompanyToUser(obj) {
    statustoast("Please wait, we are setup your profile")
    UpdatePreference({LastUsedEntityFeedChannelID: obj.updateEid}, "EntryUpdateCompanyToUserRet");
}
function EntryUpdateCompanyToUserRet(sts) {
    if (sts == true) {
        
        OncompanyContinue()
        $("#companySelection").modal("close");
        donetoast("Your Profile  is ready");
        
    } else {
        unexpectedError(55480)
    }
}

 
//Action Function
function AttendenceLogChecker(obj, retfn) {
    statustoast("Please wait , We are fetching your Current Location.");
    if (notblank(retfn) == true) {
        Object.assign(obj, { retfn: String(retfn.fn) });
    }
   
    UserMapLocationfn({ mapId: '#AttendenceCheckInLocation', type: 'CurrentLocation', ContactID: customer_applicantID }, { fn: 'WaitForCurrentLocation', res: obj})
   }
function WaitForCurrentLocation(sts, obj) {
    if (sts == true) {
        
         if (notblankArr([gblLat, gblLng]) == true) {

             AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'log',lat: gblLat, lng: gblLng, PlaceID: gblPlaceID })), { fn: obj.retfn, res: obj })
             
             } else {
            warningtoast("wait , your location is loading for checking ")
        }
    } else {
        unexpectedError("89767")
    }
}
function LogInfo(obj, retfn) {
   
    retfn = (retfn == undefined) ? 'LogInfoRet' : retfn;
      if (notblank(obj.LogDateTime) == false) {
            Object.assign(obj, {LogDateTime: serverTime()});
        } else if(obj.LogDateTime == 0 ) {
            Object.assign(obj, {LogDateTime: '' });
        }
      AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'get log'})), retfn)
   
 }
 
function LogInfoRet(sts){
    if (sts == true) {
        timedetailsleft();
    }
        else {
       unexpectedError("3542");
       }
}

function checkQrScanAttendance(EntityFeedChannelID, ExecutiveFeedChannelID) {
 let ret;
    $.ajax({
        url: "/attendance/checkQrScanAttendance",
        type: 'POST',
        data: { EntityFeedChannelID: EntityFeedChannelID, ExecutiveFeedChannelID: ExecutiveFeedChannelID},
        async: false,
        success: function (response) {
            ret = response?.dataset1[0].column1
        },
        error: function (data) {
            ret = null
        }
    });
    return ret


}
function LogCheckInOut(obj) {
    let msg,  dailogmsg;
    if (obj.TimeLogTypeID == -1) {
        msg = "Processing your check-out, please wait...";
        dailogmsg = '<i class="material-icons mr10px pink-text">logout</i> Check-out'
     } else {
        msg = "Processing your check-in, please wait...";
        dailogmsg = '<i class="material-icons mr10px blue-text">login </i> Check-in'
    }
    let checkQR = checkQrScanAttendance(compFeedChannelId, loginfeedchannelid)
    debugger
    if (checkQR == 0) {

        confirmtoast("Scan the WhatsApp QR code to mark your attendance.", { dailogType:'alert'})
    } 
    else if (checkQR == 1 )  {
  var selfi = GrpvWebCamera({ cameratype: 'user' });
    selfi.then(function (value) {
        if (value.sts == true) {
           GrpvWebCamera({ caction: "close" })
            var imgPath = value.url;
           // alert("Start-1343")
           // alert("imgPath" + imgPath)
           // statustoast("Your photo is process...");
            try {
                GrpvfaceApi({ imgurl: imgPath }).then((Grpvobj) => {
                   // alert("FaceAPI Level Done- Grpvobj.ishuman--" + Grpvobj.ishuman)
                    let IsHumanmsg = (Grpvobj.ishuman == false) ? '<div class="bold_ex    mb10px padding10px red-text red lighten-5">Oops! Your face wasn’t detected. Please try again</div>' : '';
                   // alert("IsHuman Level - " + IsHumanmsg)
                    let btnhtml = (Grpvobj.ishuman == true)  ? '<a href="#!" class="btn blue waves-effect brds30px" id="confirmYes">Done</a></div></div>' : '<a href="#!" class="btn orange waves-effect brds30px" id="confirmNo"  onclick="LogCheckInOut(' + JSON.stringify(obj).replace(/"/g, ' ') + ')" >Retake</a></div></div>'
                    //let btnhtml =  '<a href="#!" class="btn blue waves-effect brds30px" id="confirmYes">Done</a></div></div>'
                   // alert(btnhtml)
                    confirmtoast('<div class="center-align"> <div class="f20px mb10px left-align d-flex alignv">' + dailogmsg + '</div> <img src="' + imgPath + '" class="brds10px mb10px actualsize w100"> ' + IsHumanmsg + '<div class=""><a href="#!" class="btn red brds30px waves-effect mr10px" id="confirmNo">Cancel</a> ' + btnhtml + '</div></div>', { icon: 'none', button: false }).then(function (value) {
                        if (value == true) {
                            statustoast(msg);
                            setTimeout(function () {
                                let path = ServerFolderpath(serveruploadfile({ fileData: imgPath }, "Attendence", "self")[0].img);
                                let FeedId = GetNewFeedID()
                                obj["FeedID"] = FeedId
                                let InsertFeedObject = InsertFeedObjects({ FeedID: FeedId, ObjectID: GetNewFeedID({ SequenceID: 3 }), FeedObjectFilePath: path, FeedChannelID: feedchannelid })
                                if (loginfeedchannelid == 228658) {
                                    alert("FeedID" + FeedId)
                                    alert("FeedIDObj" + obj["FeedID"] )
                                    alert(InsertFeedObjects({ FeedID: FeedId, ObjectID: GetNewFeedID({ SequenceID: 3 }), FeedObjectFilePath: path, FeedChannelID: feedchannelid }))
                                }
                               
                                if (InsertFeedObjects({ FeedID: FeedId, ObjectID: GetNewFeedID({ SequenceID: 3 }), FeedObjectFilePath: path, FeedChannelID: feedchannelid }) == true) {
                                  //  obj = Object.assign(obj, { FeedID: FeedId })
                                    AttendenceLogChecker(obj, { fn: 'LogCheckInOutRet', res: obj });
                                } else {
                                    confirmtoast("Your photo failed to upload due to a some technical issue. Please take a screenshot and share it with the developer.\n #86957687")
                                }
                            }, 1000)
                        }

                    })

                }).catch((err) => {
                    confirmtoast("Please take a screenshot and share it with the developer. \nError: " + err)
                })
            } catch (error) {
                console.error(error);
                alert(error)
                confirmtoast("Please take a screenshot and share it with the developer. \nError: " + error)
                 
            }
            } else if (value.sts == "failed") {
            confirmtoast('<div class="center-align"> <div class="f20px mb10px left-align d-flex alignv"><a href="#!" id="confirmNo" class="box35px circle  point-flex  waves-effect material-icons blue-text">close</a></div> <div class="mb"> <i class="material-icons large mb10px grey-text text-darken-1">no_photography</i> <br> <b> Camera not found. Check camera permission </b>  </div> ' +
                '<ol class="browser-default left-align   paddinglr20px mb20px">' +
                '<li>Go to mobile setting</li>' +
                '<li>Find App permission option</li>' +
                '<li>Select Grapevine App</li>' +
                '<li>Allow  the camera permission</li>' +
                '</ol > <div class="grey-text lighten-5">' + value.error + '</div', { icon: 'none', button: false }).then(function (value) {
/*                    <div class=""><a href="#!" class="btn red brds30px waves-effect mr10px" id="confirmNo">Cancel</a> <a href="#!" class="btn blue waves-effect brds30px" id="confirmYes">Check-in</a></div></div >*/
                    if (value == true) {
                           statustoast(msg);
                           AttendenceLogChecker(obj, { fn: 'LogCheckInOutRet', res: obj });
                    }
                 })
        }
       })
    }
    else {
        warningtoast("Technical issue — please contact the system administrator.\n Issue: checkQrScanAttendance did not return a valid value")
    }
}

function UpdatePresentTimeMonth(obj) {
    obj = (obj == undefined) ? {} : obj;
    statustoast("Refershing leave...")
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Update Present Time Month' })), { fn: 'UpdatePresentTimeMonthRet', res: obj })
}
function UpdatePresentTimeMonthRet(sts,obj) {
    if (sts == true) {
        donetoast("Refershing all leave successfully")
        GetCal({ ManagerFeedChannelID: obj.ExecutiveFeedChannelID, PresenceDate: obj.YearMonth })
    } else {
          unexpectedError(92395)
    }
}
function  timedetailsleft(obj) {
    let timerefinterval;
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get Today time left' })), "timedetailsleftRet");
    if (timerefinterval != undefined) {
        clearInterval(timerefinterval);
      }
  timerefinterval =  setInterval(function () {
       // AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get Today time left' })), "timedetailsleftRet")
    },60*1000)
   
   
}
function timedetailsleftRet(sts){
    if (sts == false) {
        unexpectedError("545643")
     }

}
function LogCheckInOutRet(sts,obj) {
    if (sts == true) {
        var msg = (obj.TimeLogTypeID == -1) ? "Good Bye,see you soon you are now Check-Out" : "Congrulation you are Check-in";
        MainViewSlides(obj)
        donetoast(msg)
        LogInfo({ type: 'CurrentInfo' });
        if (obj.TimeLogTypeID == 1) {
            BirthDayWish({ Birthdate: serverTime() })
        }
       
       
    } else {
        unexpectedError("3445");
    }
}
function LogBreak(obj) {
    if (notblank(obj.LogText) == true) {
          statustoast("Please wait your Break in Proccessing ...");
          AttendenceLogChecker(obj, { fn: 'LogBreakRet', res: obj });
        if ($("#BreakReason").hasClass("open")) {
            $("#BreakReason").modal("close")
        }
    } else {
        warningtoast("Pleas Enter Break Reason")
    }
}
function LogBreakRet(sts,obj) {
    if (sts == true && notblank(obj.TimeLogTypeID) == true) {
        var msg = (obj.TimeLogTypeID = 2) ?"Your Break is Start. Now Enjoy your Break" :"Your Break is over Now  focus on work Thanks."
        donetoast(msg)
        LogInfo({ type: 'CurrentInfo' });
    } else {
        unexpectedError("4634");
    }
}

function LeaveType() {
    AttendenceLog(AttendenceLogObj({ Action: 'Get Leave Type' }), 'LeaveTypeRet');
}
function LeaveTypeRet(sts) {
    if (sts == false) {
        unexpectedError("2324")
      } 
}
function ApplyForLeave(obj, retfn) {
    retfn = (retfn == undefined) ? "ApplyForLeaveRet" :retfn
    if (typeof obj == "object"  == true) {
        if (notblankArr([obj.LeaveTypeID, obj.FromDate, obj.FromTime, obj.ToDate, obj.ToTime, obj.LeaveReason]) == true) {
            obj.FromDate = obj.FromDate +" "+ obj.FromTime
            obj.ToDate = obj.ToDate + " " + obj.ToTime
            

       //     if (new Date(obj.FromDate) <= new Date(obj.ToDate)) {
               statustoast("Your Leave is process...")
                AttendenceLog(AttendenceLogObj({ Action: 'Apply Leave', LeaveTypeID: obj.LeaveTypeID, FromDate: obj.FromDate, ToDate: obj.ToDate, LeaveReason: obj.LeaveReason, }), {fn:retfn,result:true})
        //}
        //else {
          //      warningtoast("Please Choose Forward Date  and Time for To Date and To Time ")
          //  }
        } else if (notblank(obj.vclass) == true) {
          for (var i = 0; i < $("." + obj.vclass).length; i++) {
            if (notblank($("#"+$("." + obj.vclass)[i].id).val()) == false) {
                warningtoast($("#" + $("." + obj.vclass)[i].id).attr("invalidmsgAlert"));
                break;
            }
        }
       } else {
        unexpectedError("3489JU")
    }
    } else {
        unexpectedError("8679UJ")
    }
}
function ApplyForLeaveRet(sts,obj) {
    if (sts == true) {
     
        if (obj.tdata.table != undefined && obj.tdata.table[0].returnvalue == -1) {
            warningtoast(" Leave already Applied between these dates.");
        } else if (obj.tdata.table != undefined && obj.tdata.table[0].returnvalue == -2) {
            warningtoast("Leave Balance running low, Can't apply as of now.")
        } else {
            if ($("#ApplyLeave").hasClass("open")) {
                $("#ApplyLeave").modal("close")
            }
            GetLeave({ LeaveTypeID: 0 })
            donetoast("Your Leave Apply Successfully");
        }
   } else {
        unexpectedError("8878")
    }

}
function GetLeave(obj) {
    obj = (obj == undefined) ? {} : obj
    if (notblank(obj.LeaveTypeID) == true) {
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get Leave'})), "GetLeaveRet")
        }
    else {
        unexpectedError("34242");
    }
}
function GetLeaveRet(sts) {
    if (sts == false) {
        unexpectedError("89868")
    }
}
function DeleteLeave(obj) {
    if (notblank(obj.LeaveTypeID) == true) {
        statustoast("<b>" + obj.fdate + "</b> <br> Your Leave is deleting ...")
        AttendenceLog(AttendenceLogObj({ Action: 'Delete Leave', LeaveTypeID: obj.LeaveTypeID,FromDate:obj.fdate }), { fn: 'DeleteLeaveRet', res: obj })
    } else {
        unexpectedError("99403")
    }
}
function DeleteLeaveRet(sts,obj) {
    if (sts == true) {
        donetoast("<b>" + obj.fdate + "</b> <br> Your Leave is successfully deleted");
        GetLeave({ LeaveTypeID: obj.LeaveTypeID })
    }
    else {
        unexpectedError("99403")
    }
}
function UpdateLeave(obj) {
    if (notblank(obj.LeaveTypeID) == true) {
        statustoast("<b>" + obj.FromDate + "</b> <br>   Leave Status is updating ...");

        AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Update Leave' })), { fn: 'UpdateLeaveRet',res:obj,result: true })
    } else {
        unexpectedError("99403")
    }
}
function UpdateLeaveRet(sts, obj) {
    if (sts == true) {

        if (obj.tdata.table[0].returnvalue == -2) {
            warningtoast("Leave not Approved, low Balance.")
        } else {
        donetoast("<b>" + obj.FromDate + "</b> <br>   Leave is successfully updated");
            GetLeaveEmployee({ spaction: 'reset', LeaveStatus: obj.LeaveStatus})
        }
    }
    else {
        unexpectedError("34536")
    }
}
function ManageTeamfn(obj) {
    obj = (obj == undefined) ? {} : obj
    
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get EveryOne On A Day', ManagerFeedChannelID: (CompanyAttendenceAdmin.column1 == 1) ? 0 : obj.ManagerFeedChannelID })))
    
}
function UpdateTeamPresenceAttendance(obj) {
    if ($(".TeamPresenceContent")[0].scrollTop == 0) {
          eventoncall($('#FilterteamPresenceByTriggers'))
        }
 }
function GetLeaveEmployee(obj) {
    obj = (obj == undefined) ? {} : obj
    obj.LeaveStatus = (notblank(obj.LeaveStatus) == false)? - 1 : obj.LeaveStatus;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get All Leaves' })), { fn: 'GetLeaveEmployeeRet', res: obj })
}
function GetLeaveEmployeeRet(sts) {
    if (sts == false) {
        unexpectedError(" 90809")
    }
}
function InsertHoliday(obj) {
   
    obj = (obj == undefined) ? {} : obj;
    var goin = true;
    if (obj.oncon == 0) {
        $ArrUpCk = [obj.HolidayDescription, obj.HolidayDate, obj.GreetingImage.val()]
    } else {
         $ArrUpCk = [obj.HolidayDescription, obj.HolidayDate]
    }
    if (notblankArr($ArrUpCk) == true) {

        obj.GreetingHtml = obj.GreetingHtml;
        statustoast("<b>" + obj.HolidayDescription + "</b> holiday is  proccessing");
        if (notblank(obj.GreetingImage.val()) == true) {
            obj.GreetingImage = /*'/Attendence/IMG-29092021_15_44_28.png'//*/ServerFolderpath(serveruploadfile(obj.GreetingImage, "Attendence", "self")[0].img);
            if (notblank(obj.GreetingImage) == false) {
                errortoast(" holiday icon Uploading failed, please try again");
                goin = false
            }
        } else {
            
            obj.GreetingImage = obj.UpdatedGreetingImage
        }
        if (goin == true) {
            AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'insert holiday' })), { fn: 'InsertHolidayRet', res: obj })
        }
      


     }
    else {
        var vele = $("." + obj.vclass);
        for (var i = 0; i < vele.length; i++) {
            if (notblank(vele.eq(i).val()) == false){
                warningtoast(vele.eq(i).attr("invalidmsgalert"));
                break;
            }
            }
         }
      }
 
function InsertHolidayRet(sts,obj) {
    if (sts == true) {
        donetoast("<b>" + obj.HolidayDescription + "</b> holiday is upload Successfully");
        if ($("#AddEditholiday").hasClass("open")) {
            $("#AddEditholiday").modal("close");
        }

        GetHoliday()
     } else {
        unexpectedError("98734")
      }
}
function GetHoliday(obj) {
    obj = (obj == undefined) ? {} : obj
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action:'Get holiday'})), "GetHolidayRet");
}
function GetHolidayRet(sts) {
    if (sts == false) {
         unexpectedError("9484J")
    }
}
function DelHoliday(obj) {
    obj = (obj == undefined) ? {} : obj;
    statustoast("<b>" + obj.HolidayDescription+" </b> holiday is Deleting...");
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Delete holiday' })), { fn:'DelHolidayRet' ,res:obj});
}
function DelHolidayRet(sts,obj) {
    if (sts == true) {
        donetoast("<b>" + obj.HolidayDescription + " </b> holiday is Deleted...");
        GetHoliday()
    } else {
        unexpectedError("3498")
    }
}
function GetCal(obj) {
    //ManagerFeedChannelID
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get Monthly Attendance' })),"GetCalRet");
               }
function GetCalRet(sts) {
    if (sts == false) {
        unexpectedError("3498")
    }  
}
//function htmlescape(str) {
//    return str
//        .replace(/&quot;/g, '"')
//        .replace(/&#39;/g, "'")
//        .replace(/&lt;/g, '<')
//        .replace(/&gt;/g, '>')
//        .replace(/&amp;/g, '&');
//}
 
function InsertLimits(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblankArr(ArrEleVal($("." + obj.vclass))) == true) {
        var msg = obj.oncon == 0 ? "Leave limit is submitting" :"Leave limit is updating"

         
        statustoast(msg);
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Insert Leave Limits' })), { fn:'InsertLimitsRet', res: obj })
        }
    else {
        invalidmsgalert($("." + obj.vclass))
         }
}
function InsertLimitsRet(sts,obj) {
    if (sts == true) {
        if ($("#InsertEditLeaveLimits").hasClass("open")) {
            $("#InsertEditLeaveLimits").modal("close");
        }
        GetLeaveLimits()
        var msg = obj.oncon == 0 ? "Leave limit is Submitted" : "Leave limit is updated"
        donetoast(msg);
    } else {
        unexpectedError(97897)
    }
}
function GetLeaveLimits(obj) {
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'get Leave Limits' })), "GetLeaveLimitsRet")
}
function GetLeaveLimitsRet(sts) {
    if (sts == false) {
        unexpectedError(54643)
    }
}
function DelLeaveLimits(obj) {
    obj = (obj == undefined) ? {} : obj;
    confirmtoast("Do you want delete ? </b>   ", { icon: '<i class="material-icons red-text">delete</i>', truebtn: { class: 'red', text: 'Delete' }, falsebtn: { text: 'Decline' } }).then(function (value) {
        if (value == true) {


            statustoast("<b>" + obj.LeaveType + "</b>  Leave Limit is Deleting");
            AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Delete Leave Limits' })), { fn: 'DelLeaveLimitsRet', res: obj })
        }
    });
}
function DelLeaveLimitsRet(sts,obj) {
    if (sts == true) {
        donetoast("<b>" + obj.LeaveType + "</b>  Leave Limit is Deleted");
        GetLeaveLimits()
    }
}
function AttendenceAdmin(obj) {
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Company Attendence Admin' })),"AttendenceAdminRet")
}
function AttendenceAdminRet(sts){
    if (sts == false) {
        unexpectedError(2343)
    }
}
function GetEmpBirthdays(obj) {
    obj = (obj == undefined) ? {} : obj;
    obj.async = (obj.async == undefined ? false : obj.async);
    return AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Birthdays' })), "GetEmpBirthdaysRet")
}
function BirthDayWish(obj) {
    var sdsd = GetEmpBirthdays(obj)
    if (sdsd == true) {
        $("#BirthDayWish").modal("open");
         }
}
function GetEmpBirthdaysRet(sts) {
    if (sts == false) {
        unexpectedError(2343)
    }
}
function SendTOChatMessage(obj) {
    statustoast("Your Message is sending ...")
    obj = Object.assign(obj, {FeedByContactid:customer_applicantID})
    var res = ChatMessages(obj)
    $("#BirthDayWish").modal("close")
    donetoast("Your Message Send Successfully")
}
function CompanyAttendanceStatus() {
    AttendenceLog({ Action: 'CompanyAttendanceStatus' }, "CompanyAttendanceStatusRet")
}
function CompanyAttendanceStatusRet(sts) {
    if (sts == false) {
        unexpectedError(3542);
    }
}
function GetCompanyEmployees(obj) {
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'get_Company_employees', ManagerFeedChannelID: (CompanyAttendenceAdmin.column1 == 1) ? 0 : obj.ManagerFeedChannelID })), { fn: 'GetCompanyEmployeesRet',res:obj })
}
function GetCompanyEmployeesRet(sts,obj) {
    if (sts == true) {
        if (notblank(obj.SelectID) == true) {
            SelectInWrap($(obj.SelectID), { selectedOption: obj.Selection, htmldataEle: $(obj.htmldataEleId) })
        }
    } else {
        unexpectedError(45782);
    }
}
function InitialiseLeaveEmp(obj) {
    AssignTOAgVar(obj, "InitialiseLeaveEmp")
    Object.assign(obj, { ExecutiveFeedChannelID: obj.feedchannelid });
    GetCompanyExecutiveLeave(obj);
}

function searchCompanyExecutiveLeave(searchString) {
    let date = $("#InitialiseLeaveDateConfig").val()
    GetCompanyExecutiveLeave({ spaction: 'reset', ExecutiveFeedChannelID: 0, YearMonth: date, SearchString: searchString})
}
function paginationCompanyExecutiveLeave(pageID) {
    let date = $("#InitialiseLeaveDateConfig").val()

    GetCompanyExecutiveLeave({ ExecutiveFeedChannelID: 0, YearMonth: date, PageID: pageID })
}
function GetCompanyExecutiveLeave(obj) {
    obj = (obj == undefined) ? {} : obj;
   
    if (obj.ActionMode == "RDLCFile") {
        let rdlcpath, rdlcsource;
        rdlcsource = 'AllocateLeaveDs';
        if (obj.ExecutiveFeedChannelID > 0) {
            rdlcpath = "";
        } else if (obj.ExecutiveFeedChannelID == 0) {
            rdlcpath = "~/Reports/AttendenceReports/AllExecAllocateLeave.rdlc";
        }
        Object.assign(obj, { rdlcpath: rdlcpath, rdlcsource: rdlcsource})
    }
     
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get company executive leave'})), "GetCompanyExecutiveLeaveREt")
}
function GetCompanyExecutiveLeaveREt(sts) {
    if (sts == false) {
       unexpectedError(45782);
    }
}
function GetCompanyExecutivePendingLeave(obj) {
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get company executive pending leaves' })), "GetCompanyExecutivePendingLeaveRet")
}
function GetCompanyExecutivePendingLeaveRet(sts) {
    if (sts == false) {
        unexpectedError(45782);
    }
}

function InsertInitialiseLeaveEmp(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblankArr(Object.values(obj)) == true) {
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Insert company executive leave' })), { fn: 'InsertInitialiseLeaveEmpRet', res: obj })
        var msg = (obj.oncon == 0) ? "we are adding your leave..." :"we are updating your leave..."
        statustoast(msg)
    } else {
        invalidmsgalert($("." + obj.vclass))
    }
}
 
function InsertInitialiseLeaveEmpRet(sts,obj) {
    if (sts == true) {
         var msg = (obj.oncon == 0) ? "Your leave is added" : "Your leave is Updated"
        donetoast(msg);
        if ($("#addLeaveBalenceTOEmp").hasClass("open")) {
            $("#addLeaveBalenceTOEmp").modal("close")
        }
        obj.LeaveTypeID = null;
        GetCompanyExecutiveLeave(obj)
    } else {
        unexpectedError(242363);
    }
}
function DelCompanyExecutiveLeave(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblankArr(Object.values(obj)) == true) {
        statustoast("Leave is deleting")
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Delete company executive leave' })), { fn: 'DelCompanyExecutiveLeaveRet', res: obj })
    } else {
        unexpectedError(2343);
    }
    }
function DelCompanyExecutiveLeaveRet(sts, obj) {
    if (sts == true) {
        donetoast("Leave is   deleted");
        obj.LeaveTypeID = null;
         GetCompanyExecutiveLeave(obj)
    } else {
        unexpectedError(1935);
    }
}
  
function GetPayScaleComponent(obj) {
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, {Action: 'Get Pay Components' })),'GetPayScaleComponentRet')

}
function GetPayScaleComponentRet(sts) {
    if (sts == false) {
        unexpectedError(5684);
    }
}
function InsertCompanyPayScale(obj) {
     
    obj = (obj == undefined) ? {} : obj;
    if (notblankArr(Object.values(obj)) == true) {
      
        statustoast("<b>" + obj.PayScale + "</b> Pay Scale is submitting ...")
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Insert company Pay Scale' })),{fn:'InsertCompanyPayScaleRets',res:obj})
    } else {
        invalidmsgalert($("." + obj.vclass))
    }
  
}
function InsertCompanyPayScaleRets(sts,obj) {
    if (sts == true) {
        if (obj.PayScaleID != 0){
            if (obj.getin != 0) {
                statustoast('<div class="d-flex alignv"><div class="fg1">Pay Scale   is Submitting...</div><span class="ml5px grey-text text-darken-2 bold payScaleCount"></span></div><progress class="payScalePBar"  max="' + obj.getin.length + '">', undefined, "infinite");
                for (var i = 0; i < obj.getin.length; i++) {
                    InsertCompanyPayScaleComponent(Object.assign(obj.getin[i], { PayScaleID: obj.PayScaleID, async: false,Currency:obj.Currency}));
                    $(".payScaleCount").text(i + "/" + obj.getin.length);
                    $(".payScalePBar").attr("value", i);

                }
            }  
            donetoast("<b>" + obj.PayScale + "</b> Pay Scale is Submitted");
            GetCompanyPayScale();

        } else {
            warningtoast("This Pay Scale already  save, please  change the name of  Pay Scale");
        }
       

    
    } else {
        unexpectedError(34578);
    }
}

function GetCompanyPayScale(PayScaleID) {
    obj = (PayScaleID == undefined) ? { PayScaleID: 0 } : { PayScaleID: PayScaleID };
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get company Pay Scale' })), "GetCompanyPayScaleRet");
 
}
function GetCompanyPayScaleRet(sts) {
    if (sts == false) {
        unexpectedError(30457);
    }
}
function DelCompanyPayScale(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblankArr(Object.values(obj)) == true) {
        statustoast("<b>" + obj.PayScale+"</b> pay scale is deleting ...")
        AttendenceLog(AttendenceLogObj(Object.assign(obj, {Action:'Delete company Pay Scale' })), { fn: 'DelCompanyPayScaleRet', res: obj });
    } else {
        unexpectedError(9797882)
    }
}
function DelCompanyPayScaleRet(sts,obj) {
    if (sts == true) {
        donetoast("<b>" + obj.PayScale + "</b> pay scale is deleted");
        if ($("#AddEditNewPayScale").hasClass("open")) {
            $("#AddEditNewPayScale").modal("close");
        }
        GetCompanyPayScale()
    } else {
        unexpectedError(30457);
    }
}
function InsertCompanyPayScaleComponent(obj,retfn) {
    obj = (obj == undefined) ? {} : obj;
    retfn = (retfn == undefined) ? "InsertCompanyPayScaleComponentRet" : retfn;
    
    if (notblankArr(Object.values(obj)) == true) {
        if (obj.calculationtypeid == 2) {
             obj.percentage = null;
         }
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Insert company Pay Scale Component' })),retfn)
       }
    else {
        unexpectedError(87687)
     }
 }
function InsertCompanyPayScaleComponentRet(sts) {
    if (sts == false) {  unexpectedError(354345);  }
}
function InsertCompanyPayScaleComponentSelf(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblankArr(Object.values(obj)) == true) {
        statustoast("<b>" + obj.PayComponent + "</b> pay scale component is Submiting ...")
        InsertCompanyPayScaleComponent(obj, { fn: 'InsertCompanyPayScaleComponentSelfRet', res: obj })
    } else {
        unexpectedError(9876)
    }
}
function InsertCompanyPayScaleComponentSelfRet(sts, obj) {
    if (sts == true) {
        donetoast("<b>" + obj.PayComponent + "</b> pay scale component is Submitted");
        GetCompanyPayScaleComponent({ PayScaleID: obj.PayScaleID, paycomponentid: 0 });
    }
    else {
        unexpectedError(7979);
    }
}
function GetCompanyPayScaleComponent(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblankArr(Object.values(obj)) == true) {
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get company Pay Scale Component' })), "GetCompanyPayScaleComponentRet")
      }
    }
function GetCompanyPayScaleComponentRet(sts) {
    if (sts == false) {
        unexpectedError(30457);
    }
}
 
function DelCompanyPayScaleComponent(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblankArr(Object.values(obj)) == true) {
        statustoast("<b>" + obj.PayComponent + "</b> pay scale component is deleting ...")
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action:'Delete company Pay Scale Component' })), { fn: 'DelCompanyPayScaleComponentRet', res: obj })
    }
}
function DelCompanyPayScaleComponentRet(sts,obj) {
    if (sts == true) {
        donetoast("<b>" + obj.PayComponent + "</b> pay scale component is deleted");
        GetCompanyPayScaleComponent({ PayScaleID: obj.PayScaleID,paycomponentid:0});
      }
    else {
         unexpectedError(1331);
        }
}
function AssignExecutivePayScale(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblankArr(Object.values(obj)) == true) {
        $("#AssignPayScale").modal("close");
        statustoast(obj.PayScale + " pay scale is applying to " + obj.getin + " ...");
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Assign Executive Pay Scale' })), { fn: 'AssignExecutivePayScaleRet', res: obj })
    } else {

        invalidmsgalert($("." + obj.vclass))
    }
}
function AssignExecutivePayScaleRet(sts, obj) {
    if (sts == true) {
        donetoast(obj.PayScale + " pay scale is applied to " + obj.getin + " ...");
        ExecutivePayScale({ oncon: 'get', ExecutiveFeedChannelID: obj.ExecutiveFeedChannelID });
    }
    else {
        unexpectedError(8567654);
    }
}
function ExecutivePayScale(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblankArr(Object.values(obj)) == true || obj.oncon == 'PayRoll') {
        var Actionvalue;
         if (obj.oncon == "PayRoll") {
            Actionvalue = "Get Executive Pay roll"
        } else  if (obj.oncon == "get"){
            Actionvalue ="Get Executive Pay Scale"
        }
       
        if (obj.ActionMode == "RDLCFile") {
            let rdlcsource, rdlcpath;
            rdlcsource = 'ExecPayRollData,AddDeductionTotalInPayroll,ExecPayScale';
            if (obj.ExecutiveFeedChannelID > 0) {
                rdlcpath = "~/Reports/AttendenceReports/ExecPayRollReport.rdlc";
            } else if (obj.ExecutiveFeedChannelID == 0) {
                rdlcpath = "~/Reports/AttendenceReports/AllExecPayrollReport.rdlc";
            }
            Object.assign(obj, { rdlcpath: rdlcpath, rdlcsource: rdlcsource })
         }
        AttendenceLog(AttendenceLogObj(Object.assign(obj, {Action:Actionvalue})), { fn: 'ExecutivePayScaleRet', res: obj })
    } else {
        unexpectedError(3938)
    }
}
function ExecutivePayScaleRet(sts, obj) {
    if (sts == false) {
        unexpectedError(349578) }
}


function AllocateExecLeave(obj) {
    obj = (obj == undefined) ? {} : obj;
    statustoast("Allocation Process is continue ....")
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Allocate Executive Leave' })),'AllocateExecLeaveRET')
}
function AllocateExecLeaveRET(sts) {
    if (sts == true) {
        donetoast("Allocation Process is complete")
      
    } else {
        unexpectedError(3455)
    }

}
function InsertCompanyPayroll(obj) {
    obj = (obj == undefined) ? {} : obj;
    statustoast("Payroll is Processing ....")
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Insert Company Payroll' })), 'InsertCompanyPayrollRet')
}
function InsertCompanyPayrollRet(sts) {
    if (sts == true) {
        donetoast("Payroll Process is complete")

    } else {
        unexpectedError(3455)
    }

}
function invalidmsgArr(ele) {
    let arr = []
    ele.each(function () {
       arr.push($(this).val())
    })
    return arr;
}
function InsertEmpAdvance(obj) {
    obj = (obj == undefined) ? {} : obj;
    
    if (notblankArr(invalidmsgArr($("." + obj.vclass))) == true) {
        statustoast("Data Submittion  is processing...")
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Insert Emp Advance' })), { fn: 'InsertEmpAdvanceRet',res:obj});
        
    } else {
        invalidmsgalert($("." + obj.vclass))
    }
}

function InsertEmpAdvanceRet(sts,obj) {
    if (sts == true) {
        donetoast("Data Submitted Successfully");
        RefreshOnModal(obj)
        $("#makeAdvance").modal("close");
    } else {
        unexpectedError(467234)
    }
}
function GetExecutiveAdvanceSummary(obj) {
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get Executive Summary'})), 'GetExecutiveAdvanceSummaryRet')
}
function GetExecutiveAdvanceSummaryRet(sts) {
    if (sts == false) {
         unexpectedError(3542)
     }
}
function GetExecutiveAdvanceDetails(obj) {
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get Executive Advance Details' })), 'GetExecutiveAdvanceDetailsRet')
}
function GetExecutiveAdvanceDetailsRet(sts) {
    if (sts == false) {
        unexpectedError(3542)
    }
}
function DeleteEmpAdvance(obj) {
    obj = (obj == undefined) ? {} : obj;
    statustoast("<b>" + obj.AdvanceDate+"</b> advance deleting..")
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Delete Emp Advance' })), { fn: 'DeleteEmpAdvanceRet', res: obj })
}
function DeleteEmpAdvanceRet(sts,obj) {
    if (sts == true) {
        RefreshOnModal(obj);
        donetoast("<b>" + obj.AdvanceDate + "</b> advance deleted..")
        
    } else {
        unexpectedError(85594)
    }
}
function ApproveAdvance(obj) {
     obj = (obj == undefined) ? {} : obj;
     statustoast("Advance Satatus is updating");
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Approve Emp Advance' })), { fn: 'ApproveAdvanceRet', res: obj })
}
function ApproveAdvanceRet(sts,obj) {
    if (sts == true) {
        RefreshOnModal(obj);
         donetoast("Adavance Status Updated")

    } else {
        unexpectedError(85594)
    }
}
function InsertAdvanceProvidingCompany(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblankArr(Object.values(obj)) == true) {
        let alertmsg = (obj.oncon == 0) ? 'Comapny is adding ...' :'Company is Updateing ...'
        
        statustoast(alertmsg)
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Insert Advance Providing Company' })), { fn: 'InsertAdvanceProvidingCompanyRet', res: obj });

    } else {
        invalidmsgalert($("." + obj.vclass))
    }
}

function InsertAdvanceProvidingCompanyRet(sts, obj) {
    if (sts == true) {
        let alertmsg = (obj.oncon == 0) ? 'Comapny is added suscessfully ...' : 'Company is updeted suscessfully ...'
        donetoast(alertmsg);
         RefreshOnModal(obj)
        $("#AddEditAdvanceProvidingCompanies").modal("close");
    } else {
        unexpectedError(467234)
    }
}
function GetAdvanceProvidingCompany(obj) {
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get Advance Providing Company' })), 'GetAdvanceProvidingCompanyRet');
}
function GetAdvanceProvidingCompanyRet(sts) {
    if (sts == false) {
        unexpectedError(3542)
    }
}
function DeleteAdvanceProvidingCompany(obj) {
    obj = (obj == undefined) ? {} : obj;
    statustoast("<b>" + obj.title + "</b> company is  deleting..")
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Delete Advance Providing Company' })), { fn: 'DeleteAdvanceProvidingCompanyRet', res: obj })
}
function DeleteAdvanceProvidingCompanyRet(sts, obj) {
    if (sts == true) {
        RefreshOnModal(obj);
        donetoast("<b>" + obj.title + "</b> company is deleted..")

    } else {
        unexpectedError(867349)
    }
}
function GetPayRollPosting(obj) {
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get Payroll Posting' })), 'GetPayRollPostingRet')
}
function GetPayRollPostingRet(sts) {
    if (sts == false) {
        unexpectedError(68355)
    }
}
function PostPayRollPosting(obj) {
    obj = (obj == undefined) ? {} : obj;
    statustoast("We are  Posting to Account your data ..")
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Post Payroll Posting' })), { fn: 'PostPayRollPostingRet', res:obj})
}
function PostPayRollPostingRet(sts,obj) {
    if (sts == true) {
        donetoast("Posting to Account Successfully")
        GetPayRollPosting({YearMonth:'null'})
    } else {
        unexpectedError(68355)
    }
}
function AddStatutoryPayroll(obj) {
    obj = (obj == undefined) ? {} : obj;
    let msg = (obj.oncon == 0) ? 'Statutory Payroll is submitting ...' : 'Statutory Payroll is updating ...';
    if (notblankArr(Object.values(obj)) == true) {
        statustoast(msg)
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'insert Statutory Payroll' })), { fn: 'AddStatutoryPayrollRet',res:obj})
    } else {
        invalidmsgalert($("." + obj.vclass))
    }

   
   
}
function AddStatutoryPayrollRet(sts,obj) {
    if (sts == true) {
        let msg = (obj.oncon == 0) ? 'Statutory Payroll Added Successfully' : 'Statutory Payroll Updated Successfully';
        donetoast(msg);
        $("#AddStatutoryPayrollTypes").modal("close");
        GetStatutoryPayroll();
    } else {
        unexpectedError(3409853)
    }
}
function GetStatutoryPayroll(obj) {
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get Statutory Payroll' })), 'GetStatutoryPayrollRet')
}

function GetStatutoryPayrollRet(sts) {
    if (sts == false) {
           unexpectedError(926981)
     }

}
function DelStatutoryPayroll(obj) {
    obj = (obj == undefined) ? {} : obj;
    confirmtoast("Do you want delete <b> Registration No. : "+obj.RegistrationNo +" </b> Statutory Payroll ?", {icon:'<i class="material-icons red-text">delete</i>', truebtn: { class: 'red', text: 'Delete' }, falsebtn: {text:'Decline'}}).then(function (value) {
        if (value == true) {
              statustoast("<b>Registration No. : "+obj.RegistrationNo +" <b> Statutory Payroll Deleting...")
             AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Delete Statutory Payroll' })), 'DelStatutoryPayrollREt')
        }
    })
   

}
function DelStatutoryPayrollREt(sts) {
    if (sts == true) {
        donetoast("Deleted successfully")
        GetStatutoryPayroll();
    } else {
        unexpectedError(8345232)
    }
}
function GetStatutoryPayrollTypes(obj) {
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get Statutory Payroll Types' })), 'GetStatutoryPayrollTypeRet')

}
function GetStatutoryPayrollTypeRet(sts) {
    if (sts == false) {
        unexpectedError(871202)
    }
}

function GetWorkteamMembers(obj) {
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'GetWorkteamMembers'})), { fn: 'GetWorkteamMembersRet',res:obj })
 }
function GetWorkteamMembersRet(sts,obj) {
    if (sts == true) {
        if (notblank(obj.SelectID)) {
            SelectInWrap($(obj.SelectID), { selectedOption: obj.Selection, htmldataEle: $(obj.htmldataEleId) }); 
        }
       
       
    } else {
        unexpectedError(3454543)

    }
}
function GetCrmAccountHead(obj) {
     obj = (obj == undefined) ? {} : obj;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'CrmAccountHead', Action: 'Get' })), "GetCrmAccountHeadRet")
}
function GetCrmAccountHeadRet(sts) {
    if (sts == false) {
        unexpectedError(456543)
    }
}


function GetGrpPostSaleTeamExp(obj) {
  
    obj = (obj == undefined) ? {} : obj;
    obj.ExecutiveFeedChannelID = (obj.ExecutiveFeedChannelID == undefined) ? 0 : obj.ExecutiveFeedChannelID;

    AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'get groupings' })), "GetGrpPostSaleTeamExpRet")
    
}
function GetGrpPostSaleTeamExpRet(sts) {
    if (sts == false) {
         unexpectedError(3453563)
     }
}
function GetPostSaleTeamExp(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (obj.ActionMode == "RDLCFile") {
          Object.assign(obj, { rdlcpath: "~/reports/attendencereports/PostSaleTeamExpDsesign.rdlc", rdlcsource: 'PostSaleTeamExpDataSet' })
         }
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'get' })), "GetPostSaleTeamExpRet")

}
function GetPostSaleTeamExpRet(sts) {
    if (sts == false) {
        unexpectedError(3453563)
    }
}

function GetWorkTeamSummary(obj) {

    obj = (obj == undefined) ? {} : obj;
    obj.ExecutiveFeedChannelID = (obj.ExecutiveFeedChannelID == undefined) ? 0 : obj.ExecutiveFeedChannelID;

    AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'Expense Summary' })), "GetWorkTeamSummaryRet")


}
function GetWorkTeamSummaryRet(sts) {
    if (sts == false) {
        unexpectedError(85847)
    }
}



function DelExpHead(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblankArr(Object.values(obj)) == true) {

        statustoast("deleteing your expanse head")
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'delete for account head' })), { fn: 'DelExpHeadRet', res: obj })
    } else {

        invalidmsgalert($(obj.vclass))
    }

  
        
    
}
function DelExpHeadRet(sts, obj) {
    if (sts == true) {
      //  GetPostSaleTeamExp({ ExecutiveFeedChannelID: obj.ExecutiveFeedChannelID, WorkteamID: obj.WorkteamID, ExpenseDatetime: obj.ExpenseDatetime })

        if($("#ExpansesAccountHeadFor").hasClass("open")) {
            $("#ExpansesAccountHeadFor").modal("close")


        }
        donetoast("deleted Successfully")

    } else {
        unexpectedError(43532)
    }
}
function UpdateDisExp(obj) {
    obj = (obj == undefined) ? {} : obj;
   statustoast("Updating ")
   AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'Update Distributed Expenses' })), "UpdateDisExpRet")
}
function UpdateDisExpRet(sts) {
    if (sts == true) {
       donetoast("Distribution Amount update  Successfully")
    } else {
        unexpectedError(324156432)
    }
}
 
function SalesTeamApportionedExpenses(obj) {
    obj = (obj == undefined) ? {} : obj;
    statustoast("updating apportioned expenses...")
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'SalesTeamApportionedExpenses' })), { fn: 'SalesTeamApportionedExpensesRet', res: obj })
}
function SalesTeamApportionedExpensesRet(sts,obj) {
    if (sts == true) {
        donetoast("Manager's expenses apportioned")
        if (obj != undefined && obj.callbackfn != undefined) {
            setTimeout(obj.callbackfn,10)

        }
    } else {
        unexpectedError(81272)


    }
}
function CrmExpensesAgainstCommissions(obj) {
    obj = (obj == undefined) ? {} : obj;
    statustoast("updating PNL...")
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'PostSaleTeamExp', Action: 'CrmExpensesAgainstCommissions' })), "CrmExpensesAgainstCommissionsRet")
}
function CrmExpensesAgainstCommissionsRet(sts,obj) {
    if (sts == true) {
        if ($("#UpdateMonthPNL").hasClass("open")) {
            $("#UpdateMonthPNL").modal("close")
            }
        donetoast("Update PNL Successfully");

    } else {
        unexpectedError(3489021)


    }
}
function UpdateMonthPNL(obj) {

    if (new Date(obj.FromYearMonth) <= new Date(obj.ToYearMonth)) {
        if (obj.ApportionExpenses ==  true) {
            if (obj.UpdatePnl ==  true) {
                var ondifn = 'CrmExpensesAgainstCommissions(' + JSON.stringify(obj) + ')';
                obj.callbackfn = ondifn

            }

            SalesTeamApportionedExpenses(obj)
        } else if (obj.UpdatePnl ==  true) {

            CrmExpensesAgainstCommissions(obj)
        } else {
            warningtoast("Please Choose  one")
        }
    } else {
        warningtoast("To date to be greater or same as from date")

    }
    
   
}
function GetWorkTeamConfigId(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblank(obj.WorkteamID)) {
        AttendenceLog({ url: '/workplace/Get_crm_insert_Feed_Workteam', ActionType: 'get spaces', WorkteamID: obj.WorkteamID, dataStringify: false }, { fn: 'GetWorkTeamConfigIdRet', res: obj })
    }
    
}
function GetWorkTeamConfigIdRet(sts, obj) {
    if (sts == true) {
        if (notblank(obj.SelectID)) {
            SelectInWrap($(obj.SelectID), { selectedOption: obj.Selection, htmldataEle: $(obj.htmldataEleId) });
        }
     } else {
        unexpectedError(234231)

    }
}


function EmployeeToWorkteamInsert(obj) {
    obj = (obj == undefined) ? {} : obj;
    let vobj = [];
    $(obj.vclass).each(function () {
        vobj.push($(this).val())
    })
    if (notblankArr(Object.values(vobj)) == true) {

        statustoast("Data  is saving..")
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'EmployeeToWorkteam', Action: 'Insert Executive Workteam' })), { fn: 'EmployeeToWorkteamInsertRet', res: obj })
    } else {

        invalidmsgalert($(obj.vclass))
    }

}
function EmployeeToWorkteamInsertRet(sts,obj) {
    if (sts == true) {
        donetoast("Save successfully")
        EmployeeToWorkteamGet()
     
        if ($("#AddEditemployeeWorkTeam").hasClass("open")) {
            $("#AddEditemployeeWorkTeam").modal('close')
        }
    } else {
        unexpectedError(234231)

    }
}
function EmployeeToWorkteamGet(obj) {
    obj = (obj == undefined) ? {} : obj;
    obj.ExecutiveFeedChannelID = (obj.ExecutiveFeedChannelID == undefined) ? 0 : obj.ExecutiveFeedChannelID
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'EmployeeToWorkteam', Action: 'get Executive Workteam' })), 'EmployeeToWorkteamGetRet')
}
function EmployeeToWorkteamGetRet(sts) {
    if (sts == false) {
        unexpectedError(2342114)

    }
}
function EmployeeToWorkteamDel(obj) {
    if (notblankArr(Object.values(obj)) == true) {
        confirmtoast("Do you want  delete " + obj.title + " workteam assignment ?", { icon: '<i class="material-icons red-text">delete</i>', truebtn: { class: 'red', text: 'Delete' }, falsebtn: { text: 'Decline' } }).then(function (value) {
            if (value == true) {
                statustoast(obj.title + " workteam assignment is deleting...")
                AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'EmployeeToWorkteam', Action: 'delete Executive Workteam' })), { fn: 'EmployeeToWorkteamDelRet', res: obj })
            }
        })
    } else {
        unexpectedError(87232)
    }
    
}
function EmployeeToWorkteamDelRet(sts, obj) {
    if (sts == true) {
        EmployeeToWorkteamGet();
        donetoast( obj.title+" workteam assignment is deleted");

    } else {

        unexpectedError(3456331)
    }

}
function AddPayrollTeam(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblankArr(Object.values(obj)) == true) {
         statustoast("Payroll team is creating")
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'EmployeeToWorkteam', Action: 'Insert Payroll Team' })), { fn: 'AddPayrollTeamRet', res: obj,result:true})
    } else {

        invalidmsgalert($(obj.vclass))
    }


}
function AddPayrollTeamRet(sts,obj) {
    if (sts == true) {
        let colvalue = obj.tdata.table[0].column1
        if (colvalue == 0) {
            GetPayrollTeam()
                 donetoast("Payroll team is created succesfully");
        } else if (colvalue == -1) {
              confirmtoast("<b><mark>" + obj.CompanyPayrollTeamDescription + "</mark></b> Payroll name already exist, please try another name", { falsebtn: { class: 'd-none' }, icon:'<i class="material-icons orange-text">warning</i>'}).then(function (v) { })
        }
    } else {
               unexpectedError(342414)
            }
}
function GetPayrollTeam(obj) {
    obj = (obj == undefined) ? {} : obj;
    obj.CompanyPayrollTeamID = (obj.CompanyPayrollTeamID == undefined) ? 0 : obj.CompanyPayrollTeamID
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'EmployeeToWorkteam', Action: 'Get Payroll Team' })), { fn: 'GetPayrollTeamRet', res: obj })
 }
function GetPayrollTeamRet(sts,obj) {
  
    if (sts == true) {
         if ($("#SelectInBox").hasClass("open")) {
            if (obj.CompanyPayrollTeamID == 0) {
                SelectInWrap($("#SelectPayrollTeam"));
            }
        }

    } else {
        unexpectedError(43532)
    }
          

}
function DelPayrollTeam(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblank(obj.CompanyPayrollTeamID) == true) {
        confirmtoast("Do you want delete <b><mark>  " + obj.CompanyPayrollTeamDescription + "<mark></b>  payroll team  ?", { icon: '<i class="material-icons red-text">delete</i>', truebtn: { class: 'red', text: 'Delete' }, falsebtn: { text: 'Decline' } }).then(function (value) {
            if (value == true) {
                AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'EmployeeToWorkteam', Action: 'Delete Payroll Team' })), 'DelPayrollTeamRet')
              }
         })
    } else {
        unexpectedError(23937)
    }
    
}
function DelPayrollTeamRet(sts) {
    if (sts == true) {
        GetPayrollTeam();
      
        donetoast("Deleted successfully")
       
    } else {
        unexpectedError(1233732)
    }

}
function CrmGetMedia(obj) {
    obj = (obj == undefined) ? {} : obj;
    obj.MediaID = (obj.MediaID == undefined) ? 0 : obj.MediaID
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'CrmGetMedia' })),"CrmGetMediaRet")
}
function CrmGetMediaRet(sts) {
    if (sts == false) {
          unexpectedError(81272)
                    }
}
function CrmFeedWorkteam(obj) {
    obj = (obj == undefined) ? {} : obj;
     
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'CrmFeedWorkteam', Action: 'Get' })), { fn: 'CrmFeedWorkteamRet', res: obj })
    
}
function CrmFeedWorkteamRet(sts,obj){
    if (sts == true) {
        let PaginationAction = (obj.SearchString != undefined && obj.SearchString.length > 0 || obj.pagination == false) ? false : true;
        SelectInWrap($(obj.selectboxupdateid), Object.assign(obj, { action: 'pagination', pagination: PaginationAction}));
        SelectInWrap($(obj.selectboxupdateid));
     
    } else {
        unexpectedError(234829)
    }
}
function GetVisitCard(obj) {
    obj = (obj == undefined) ? {} : obj;
    obj.filename = (obj.filename == undefined) ? 'VisitingCard.png' : obj.filename;
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { url: '/workplace/RDLCVisitingCard', ActionMode: "RDLCFile", filelink: true, Action: 'get log', LoadMsg:'Your visiting card is process' })));
}



function GetDocType() {
    AttendenceLog(AttendenceLogObj({ActionId: 'DocTemp', Action: 'Get Employee Document Types' }),"DocTempTypeRet");
}
function DocTempTypeRet(sts) {
    if (sts == "false") {

        unexpectedError(52243)
    }

}
function GetCompanyDesignation(){
 AttendenceLog(AttendenceLogObj({ ActionId: 'CompanyDesignation', Action: 'Get' }), "GetCompanyDesignationRet");
}
function GetCompanyDesignationRet(sts) {
    if (sts == "false") {

        unexpectedError(2435563)
    }

}
function GetRolesInCompany(){

    AttendenceLog(AttendenceLogObj({ ActionId: 'RolesInCompany', Action: 'GET' }), "GetRolesInCompanyRet");
}
function GetRolesInCompanyRet(sts) {
    if (sts == "false") {

        unexpectedError(435332)
    }

}
function GetDocTempList(obj) {
    obj = (obj == undefined) ? {} : obj
  
    AttendenceLog(AttendenceLogObj(Object.assign(obj,{ActionId: 'DocTemp', Action: 'Get' })), "GetDocTempListRet");
}
function GetDocTempListRet(sts) {
    if (sts == "false") {
         unexpectedError(89289)
    }

}
function DelDocTemp(obj) {
    confirmtoast("Do you want delete <b>" + obj.documenttemplatename + "</b> template   ?", { icon: '<i class="material-icons red-text">delete</i>', truebtn: { class: 'red', text: 'Delete' }, falsebtn: { text: 'Decline' } }).then(function (value) {
        if (value == true) {
            statustoast("<b>" + obj.documenttemplatename + "</b>  template is Deleting");
            AttendenceLog(AttendenceLogObj({ ActionId: 'DocTemp', Action: 'Delete', templateid: obj.templateid }), "DelDocTempRet");
        }
    });
   
}
function DelDocTempRet(sts) {
    if (sts == true) {
        GetDocTempList()
        donetoast("Document template deleted successfully")
    } else {
        unexpectedError(1465527)
    }

}
function SaveDocTemp(obj) {

    obj.templateid = (obj.templateid == undefined) ? 0 : obj.templateid
    obj.addressid = (obj.addressid == undefined) ? 0 : obj.addressid
    obj.roleid = (obj.roleid == undefined) ? 0 : obj.roleid
   // obj.documenttemplatepath = editor;
    obj.documenttemplatepath = $("#DocumentTemplatesHtml").html().replace(/'/g, "''");
   //obj.documenttemplatepath = $("#TestingDiv").html().replace(/'/g, "''");
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { ActionId: 'DocTemp', Action: 'Insert' })), { fn: 'SaveDocTemptRet', res: obj });
    }
function SaveDocTemptRet(sts,obj) {
    if (sts == true) {
      
        GetDocTempList({ templateid: obj.templateid})
        GetDocTempList()
        donetoast("Documnet template save successfully")
    } else {
        unexpectedError(90872)
    }

}
let editorIns;
function CKeditorLoad(id) {
    return new Promise(function (res, rej) {
        setTimeout(function () {
            if ($(id).length > 0) {
                // CKEDITOR.replace(id);
                if (editorIns != undefined) {
                    editorIns.destroy()
                }
               
       DecoupledEditor.create(document.querySelector(id))
                    .then(editor => {
                        let toolbarContainer = document.querySelector(("#DocumentTemplatesHtmlToolbarContainer"));
                        toolbarContainer.innerHTML = '';
                        toolbarContainer.appendChild(editor.ui.view.toolbar.element);
                        res({ sts: true, editor: editor});
                        editorIns = editor;
                    
                    })
           .catch(error => {
               res({ sts: false, error: error });
                         
                    });
               
               

                
            }
            }, 100)
          
    });
     
}


 
function Doctemp() {
   // CKeditorLoad("#DocumentTemplatesHtml")
   
 
    GetDocTempList()
    GetDocType();
    GetCompanyDesignation();
    GetRolesInCompany()
    GetCompanyAddress()

}

