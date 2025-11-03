var app = angular.module('attendenceApp',[]), UserMapLocationfn, FeedChannelID, AttendenceLog, AssignTOAgVar, GetCurrencyList, GetCompanyAddress, LoginID, loginfeedchannelid, feedchannelid, customer_applicantID, gblLat, gblLng, gblPlaceID, CompanyDetailsAction, aplId, compFeedChannelId;
let CompanyAttendenceAdmin, EmpCompanyAllDetails, CompanySelectionListfn, CompanySelectionListfnRet;
 app.filter('trustAsHtml', ['$sce', function ($sce) { 
    return function (text) {
        return $sce.trustAsHtml(text);
   };
 }]);
 
app.run(['$window','$rootScope',function ($window, $rootScope) {
    $rootScope.online = navigator.onLine;
    $window.addEventListener("offline", function () {

        $rootScope.$apply(function () {
            $("body").addClass("filter_grysc");
            setTimeout(function () { statustoast('Your Lost Internet Connection', '<i class="material-icons mt2 blue-text">network_check</i>', "2000") }, 100)

        });
    }, false);
    $window.addEventListener("online", function () {
        $rootScope.$apply(function () {
            $("body").removeClass("filter_grysc")
            setTimeout(function () { statustoast('You back  to  online', '<i class="material-icons mt2 blue-text green-text">wifi</i>', "2000") }, 100)
        });
    }, false);
}]);

app.controller('attendenceMainCtrl', ['$scope', '$http', '$compile', function ($scope, $http, $compile) {
    $scope.$on('$includeContentLoaded', function () {
        basicModal($(".modal"));
        
    });

    $scope.WindowWidth = $(window).width();
    if ($scope.WindowWidth > 769) {
        $scope.dsk = true
        $scope.mob = false
        
    } else {
        $scope.dsk = false
        $scope.mob = true
    }
     
    $scope.LogFullDetailsContentID = 0;
    $scope.LeaveContentID = 0;
    $scope.LeaveTypeidSelector = '0,All Leaves'
    $scope.LeaveStsType = [{ icon: '<i class="material-icons fc_inherit fz_inherit">rule</i>', value: '', typename: 'All' }, { icon: ' <i class="material-icons fc_inherit fz_inherit">pending_actions</i>', value: '0', typename: 'Pending' }, { icon: '<i class="material-icons fc_inherit fz_inherit">check_circle_outline</i>', value: '1', typename: 'Approved' }, { icon: '<i class="material-icons fc_inherit fz_inherit">event_busy</i>', value: '2', typename: 'Denied' }]
    $scope.Downloadfileformatslist = [{ iconurl: "../workplace_resfile/images/icons/pdficonx.png", formatname: "Pdf", value: "pdf" }, { iconurl: "../workplace_resfile/images/icons/xlsxiconx.png", formatname: "Excel", value: "xls" }]
    $scope.countLoop = function (countvalue, start) {
        if (start == undefined) {
            start = 0
        }
        var x = []
        for (var i = 0; i <= parseInt(countvalue) + parseInt(start); i++) {
            if (i >= start) {
                x.push(i)
            }

        }
        return x
    }
   
    UserMapLocationfn = function (obj, retfn) {
        $scope.UserMapLocation = Object.assign(obj, { sts: "loading" })
        setTimeout(function () {
            $scope.$apply(function () {
               $scope.UserMapLocation = Object.assign($scope.UserMapLocation,GoogleMap(obj));
                if ($scope.UserMapLocation.sts == 'error') {
                    actionreturnFns(retfn, "false");
                }
                else if ($scope.UserMapLocation.sts == 'nodata') {
                   
                    warningtoast("Your Location is not updated 90563");
                }
                else if ($scope.UserMapLocation.sts  == "success") {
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
            $scope.LoginIDInScope = {
                loginuser: { loginfeedchannelid: loginfeedchannelid, src: $("#user_image").val(), name: $("#user_name").val(), aplId: aplId },
                feeduser: { feedchannelid: feedchannelid }
            }
        }
    }
   
   
    AttendenceLog = function (obj, retfn) {
        obj.async = (notblank(obj.async) == false) ? true : obj.async
        if (obj.ActionMode != "print") {
            $scope.$apply(function () { $scope.AttendenceLogDetailSts = 1 });
        }
            var refnSelf;
        //$http({
        //    url: actionpath,
        //    method: "POST",
        //    params: dataobj
        //}).then(function mySuccess(response) { })
        var url;
        if (obj.ActionMode == "print") {
            url = "/workplace/DocFilePrintDownload";
            statustoast("Your file is process...")
        }
         else {
            url = "/workplace/AttendenceLogAction"
              }
       
        $.ajax({
            type: "POST",
            url:url,
            data: { obj: JSON.stringify(obj) },
            async: obj.async,
            success: function (response) {
                if (obj.ActionMode == "print") {
                    let obj ="{url:'"+response+"',  title: 'My File'}"
                    statustoast('<div class="fg1 f17px bold4"> Your file successfully downloaded. Do  you want to see preview ? </b> </div> <div class="right-align mt10px"><a href="#!" class="btn-flat waves-effect statustoastClose">Decline</a> <a href="#!" class="btn blue waves-effec statustoastCloset" onclick="ObjectPriview('+obj+')">Preview</a> </div></div>', '<i class="material-icons mt2 green-text">download_done</i>')

                    window.open(response);
                    } else {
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
                            } else {
                                $scope.AttendenceLogDetail = x;
                                $scope.AttendenceMainUserStatusInfo = ty;
                                $scope.AttendenceMainUserlogDetail = tz;
                               // console.log(ty)
                               
                            }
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

                            $scope.PagenationPage = obj.PageID;
                            $scope.PagenationPage = ++$scope.PagenationPage;
                            if (obj.PageID == 1) {
                                $scope.ManagePresenceData = x;
                            } else {
                                if (x.length > 0) {
                                    $scope.ManagePresenceData = $scope.ManagePresenceData.concat(x);

                                } else {
                                    $scope.ManagePresenceDataTracker = false
                                }

                            }
                            if ($(".ManageTeamElepagination").hasClass("ScrollPaginationStop")) {
                                $(".ManageTeamElepagination").removeClass("ScrollPaginationStop");
                            }

                        }
                        else if (obj.Action == 'Birthdays') {
                            $scope.BirthdaysDetails = x;
                            refnSelf = ($scope.BirthdaysDetails.length == 0) ? false : true;
                        }
                        else if (obj.Action == 'Get All Leaves') {
                            $scope.AllUserLeaveInfo = x;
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

                            //console.table($scope.AttendenceCalender)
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
                            $scope.presenceSts = [{ attendancestatus: "All", attendancestatusid: null, bgcolor: "#c2f8ff", textcolor: "#00bcd4 " }]
                            $scope.presenceSts = $scope.presenceSts.concat(x)

                        } else if (obj.Action == 'get_Company_employees') {
                            $scope.CompanyEmployeesDetails = x;


                        } else if (obj.Action == 'Get company executive leave') {
                            $scope.CompanyExecutiveLeaveDetails = x;

                        } else if (obj.Action == 'Get company executive pending leaves') {
                            $scope.CompanyExecutivePendingLeaveDetails = x;

                        }
                        else if (obj.Action == "Get Pay Components") {
                            $scope.PayScaleComponentsList = x;
                        } else if (obj.Action == "Insert company Pay Scale") {
                            Object.assign(retfn.res, { PayScaleID: x[0].payscaleid })

                        } else if (obj.Action == "Get company Pay Scale") {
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


                        } else if (obj.Action == "Get Executive Pay roll") {


                            $scope.ExecutivePayRollComponents = x;
                            $scope.ExecutivePayRollComponentstotal = ty;
                            $scope.ExecutivePayRollInfo = tz;


                        }
                        else if (obj.Action == "Get Payroll Posting") {
                            //let newdata = [];
                            //for (var i = 0; i < x.length; i++) {

                            //   let c = newdata.filter(function (item) {
                            //            return item.companyfeedchannelid == x[i].companyfeedchannelid;
                            //         });

                            //    if (c.length == 0) {
                            //        newdata.push(Object.assign(x[i]))
                            //    } else {
                            //        let a = x.filter(function (item) {
                            //            return item.companyfeedchannelid == x[i].companyfeedchannelid;
                            //        });
                            //        let index = newdata.indexOf(x[i]);
                            //        if (index > -1) {
                            //        newdata.push(Object.assign(newdata[index], { postingdata: a }))
                            //          }
                            //    }
                                   
                                
                                
                            //}
                        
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
                        if (obj.AdvancebyCompanyFeedChannelID == 0) {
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
                            console.log(x)
                        }
                        else if (obj.Action == "Get Statutory Payroll Types") {
                                $scope.StatuoryPayrollType = x;
                              }
                   
                    $scope.AttendenceLogDetailSts = 0
                });
                if (typeof retfn == 'object') {
                    if (retfn.result == true) {
                        Object.assign(retfn, { res: t })
                    }
                }
               
                    actionreturnFns(retfn, "true");
                }
            },
            error: function (data) {
                actionreturnFns(retfn, "false");
                 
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
        UserContactCompany({ tabtype: tabtype, gear: 1, result: result, aplId: aplId})

    }
    CompanySelectionListfn = function (obj) {
        obj = (obj == undefined) ? {} : obj;
        if (obj.selectboxupdateid != undefined) {
            SelectInWrap(undefined, {SearchSts:true})
         }
        if (obj.async == true) {
            GetAllBusiness(obj, { fn: 'CompanySelectionListfnRet',res:obj});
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
    CompanyDetailsAction = function (companyFeedChannelID,retfn){
        $scope.$apply(function () {
            $scope.SingleCompanyDetailsLoadSatus = 1
        });
        var response = CompanyAllDetails({FeedChannelID: companyFeedChannelID })[0]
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
        $scope.TotalAddAndDeductionAmount = { addition: addition, deduction: deduction, finalinHand: $scope.PayscaleBasisAmount + parseFloat(addition) - parseFloat(deduction)  }
    }

}]) //end of app.controller

 //object
function AttendenceLogObj(obj) {
   // var c = GetUpdatePreference()
    if (LoginID({ AC: 'ObjRet' }).sts == true) {
      
        var ServerTime = serverTime()
   
        var i = {
            Action: obj.Action,
            ActionMode:obj.ActionMode,
            CompanyID: (notblank(obj.CompanyID) == false) ? EmpCompanyAllDetails[0].Company_ID : obj.CompanyID ,
            CompanyFeedChannelID: (notblank(obj.CompanyFeedChannelID) == false) ? compFeedChannelId : obj.CompanyFeedChannelID,
            AdminFeedChannelID: (notblank(obj.AdminFeedChannelID) == false) ? feedchannelid : obj.AdminFeedChannelID ,
            ManagerFeedChannelID: (notblank(obj.ManagerFeedChannelID) == false) ? feedchannelid : obj.ManagerFeedChannelID ,
            ExecutiveFeedChannelID: (notblank(obj.ExecutiveFeedChannelID) == false) ? feedchannelid : obj.ExecutiveFeedChannelID,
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
            PresenceDate: (obj.PresenceDate == undefined) ? ServerTime: obj.PresenceDate,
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
           // PageSize:PageSize,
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
            StatuoryPayrollTypeID: (obj.StatuoryPayrollTypeID == undefined) ? 0 : obj.StatuoryPayrollTypeID,
            FromYearMonth: obj.FromYearMonth,
            RegistrationNo: obj.RegistrationNo,
            RegistrationDate: obj.RegistrationDate,
          //  PendingEMIs: obj.PendingEMIs,
            DeductionStartYearMonth: obj.DeductionStartYearMonth,
          
            oncon: obj.oncon,
            getin: obj.getin
        }
        if (obj.ActionMode == 'print') {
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
        AttendenceUrlHandle();
    } else {
        $("#companySelection").modal("open");
    }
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
    if ($("#AttendenceCheckInLocation").length > 0) {
        UserMapLocationfn({ mapId: '#AttendenceCheckInLocation', type: 'CurrentLocation', ContactID: customer_applicantID })
    }
    
    // BirthDayWish()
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
function LogCheckInOut(obj) {
    var msg,  dailogmsg;
    if (obj.TimeLogTypeID == -1) {
        msg = "Please wait your Check-Out Proccess  ...";
        dailogmsg = '<i class="material-icons mr10px pink-text">logout</i> Check-in'
     } else {
        msg = "Please wait your Check-in Proccess  ....";
        dailogmsg = '<i class="material-icons mr10px blue-text">login </i> Check-in'
    }
    var selfi = GrpvWebCamera()
    selfi.then(function (value) {
        if (value.sts == true) {
            GrpvWebCamera({ caction: "close" })
            var imgPath = value.url
            confirmtoast('<div class="center-align"> <div class="f20px mb10px left-align d-flex alignv">' + dailogmsg + '</div> <img src="' + imgPath + '" class="brds10px mb10px actualsize w100"> <div class=""><a href="#!" class="btn red brds30px waves-effect mr10px" id="confirmNo">Cancel</a> <a href="#!" class="btn blue waves-effect brds30px" id="confirmYes">Done</a></div></div>', { icon: 'none', button:false}).then(function (value) {
                if (value == true) {
                    statustoast(msg);
                    setTimeout(function () {
                     let path = ServerFolderpath(serveruploadfile({ fileData: imgPath}, "Attendence", "self")[0].img);
                    let FeedId = GetNewFeedID()
                    if (InsertFeedObjects({ FeedID: FeedId, ObjectID: GetNewFeedID({ SequenceID: 3 }), FeedObjectFilePath: path, FeedChannelID: feedchannelid }) == true) {
                        obj =  Object.assign(obj, { FeedID: FeedId })
                        AttendenceLogChecker(obj, { fn: 'LogCheckInOutRet', res: obj });
                    } else {
                        unexpectedError("  - Please Try Again")
                     }
                    }, 1000)
                }

            })
        } else if (value.sts == "failed") {
            confirmtoast('<div class="center-align"> <div class="f20px mb10px left-align d-flex alignv"><a href="#!" id="confirmNo" class="box35px circle wsaves-effect material-icons blue-text">close</a></div> <div class="mb"> <i class="material-icons large mb10px grey-text text-darken-1">no_photography</i> <br> <b> Camera not found. Check camera permission </b>  </div> ' +
                '<ol class="browser-default left-align   paddinglr20px mb20px">' +
                '<li>Go to mobile setting</li>' +
                '<li>Find App permission option</li>' +
                '<li>Select Grapevine App</li>' +
                '<li>Allow  the camera permission</li>' +
                '</ol > ', { icon: 'none', button: false }).then(function (value) {
/*                    <div class=""><a href="#!" class="btn red brds30px waves-effect mr10px" id="confirmNo">Cancel</a> <a href="#!" class="btn blue waves-effect brds30px" id="confirmYes">Check-in</a></div></div >*/
                    if (value == true) {
                           statustoast(msg);
                           AttendenceLogChecker(obj, { fn: 'LogCheckInOutRet', res: obj });
                    }
                 })
        }
       })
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
            BirthDayWish();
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
function UpdateAttendence(obj) {
    obj = (obj == undefined) ? {} : obj;

    statustoast("Attendence Status is Updating")
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Update Attendence' })), { fn: 'UpdateAttendenceRet', res: obj })
}
function UpdateAttendenceRet(sts,obj) {
    if (sts == true) {
        LogInfo(Object.assign(obj, { oncon: 0 }));
        GetCal({ManagerFeedChannelID: obj.ExecutiveFeedChannelID,PresenceDate:obj.LogDateTime})
        donetoast("Attendence Status is updated")
    } else {
        unexpectedError(34534)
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
        if (obj.table[0].returnvalue == -1) {
            warningtoast(" Leave already Applied between these dates.");
        } else if (obj.table[0].returnvalue == -2) {
            warningtoast("Leave Balance running low, Can't apply as of now.")
        } else {
            if ($("#ApplyLeave").hasClass("open")) {
                $("#ApplyLeave").modal("close")
            }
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

        if (obj.table[0].returnvalue == -2) {
            warningtoast("Leave not Approved, low Balance.")
        } else {
        donetoast("<b>" + obj.FromDate + "</b> <br>   Leave is successfully updated");
            GetLeaveEmployee()
        }
    }
    else {
        unexpectedError("34536")
    }
}
function ManageTeamfn(obj,trackrecord) {
    obj = (obj == undefined) ? {} : obj
    if (trackrecord !== false){
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get EveryOne On A Day', ManagerFeedChannelID: (CompanyAttendenceAdmin.column1 == 1) ? 0 : obj.ManagerFeedChannelID })))
   }
 }
function GetLeaveEmployee(obj) {
    obj = (obj == undefined) ? {} : obj
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Get All Leaves' })),"GetLeaveEmployeeRet")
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
   var t =  confirm("Do you want to continue ?");
    if (t == true) {

   
    statustoast("<b>" + obj.LeaveType + "</b>  Leave Limit is Deleting");
        AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Delete Leave Limits' })), { fn: 'DelLeaveLimitsRet', res: obj })
    }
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
    obj = (obj == undefined) ? {async:false} : obj;
    return AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'Birthdays' })), "GetEmpBirthdaysRet")
}
function BirthDayWish() {
    if (GetEmpBirthdays() == true) {
        $("#BirthDayWish").modal("open");
         }
}
function GetEmpBirthdaysRet(sts) {
    if (sts == false) {
        unexpectedError(2343)
    }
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
    AttendenceLog(AttendenceLogObj(Object.assign(obj, { Action: 'get_Company_employees', ManagerFeedChannelID: (CompanyAttendenceAdmin.column1 == 1) ? 0 : obj.ManagerFeedChannelID  })), "GetCompanyEmployeesRet")
   
}
function GetCompanyEmployeesRet(sts) {
    if (sts == false) {
        unexpectedError(45782);
    }
}
function InitialiseLeaveEmp(obj) {
    AssignTOAgVar(obj, "InitialiseLeaveEmp")
    Object.assign(obj, { ExecutiveFeedChannelID: obj.feedchannelid });
    GetCompanyExecutiveLeave(obj);
    }
function GetCompanyExecutiveLeave(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (obj.ActionMode == "print") {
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
        if (obj.oncon == "del") {
            Actionvalue = "Delete Executive Pay Scale"
            statustoast("<b>" + obj.YearMonth + "</b>(" + obj.PayScale +") deleting...")

        } else if (obj.oncon == "PayRoll") {
            Actionvalue = "Get Executive Pay roll"
        } else  if (obj.oncon == "get"){
            Actionvalue ="Get Executive Pay Scale"
        }
       
        if (obj.ActionMode == "print") {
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
    if (sts == true) {
        if (obj.oncon == "del") {
            donetoast("<b>" + obj.YearMonth + "</b>(" + obj.PayScale + ") deleted");
            ExecutivePayScale({ oncon: 'get', ExecutiveFeedChannelID: obj.ExecutiveFeedChannelID });
           } else if (obj.oncon == "PayRoll") {
           
        } else if (obj.oncon == "get") {
            
        }
      
    } else { unexpectedError(349578) }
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
function InsertEmpAdvance(obj) {
    obj = (obj == undefined) ? {} : obj;
    if (notblankArr(Object.values(obj)) == true) {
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
function GetVisitCard(obj) {
    obj = (obj == undefined) ? {} : obj;
    AttendenceLog({ Action: 'Visiting Card' })
}
