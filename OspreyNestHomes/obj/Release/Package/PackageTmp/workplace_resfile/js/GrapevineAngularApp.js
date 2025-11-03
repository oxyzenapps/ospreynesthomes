
let AppInfo = null
for (let apps of importService) {
     
    if ("/workplace/GrapevineApp"+apps.AppPath == window.location.pathname) {
        AppInfo = apps
    for (let serviceUrl of apps.serviceUrl) {
        let node = document.createElement('script');
        node.src = serviceUrl
         node.async  = 'text/javascript';
        node.type = 'text/javascript';
        document.getElementsByTagName('Body')[0].appendChild(node);
        //function pl() {
        //    return new Promise(async function (resolve, reject) {
        //        node.onload = resolve;
        //        node.onerror = reject;

        //    });
        //}
        //async function xs() {
        //    let ff = await pl()
        //}

        //xs()

         
        //console.log(serviceUrl)
        
        }

        setTimeout(function () {
            angular.element(document).ready(function () {
                angular.bootstrap(document, ['grapevineAngularApp']);
            });
        },1000)
       }
} 
var app  = angular.module('grapevineAngularApp', ["ngRoute", 'angular.filter']);
window.CompanySelectionListfn = function (obj) {

    debugger;
    obj = obj || {}; // Default to an empty object if undefined

    if (obj.selectboxupdateid !== undefined) {
        SelectInWrap(undefined, { SearchSts: true });
    }

    if (obj.async === true) {
        GetAllBusiness(obj, { fn: 'CompanySelectionListfnRet', res: obj });
    } else {
        var scope = angular.element(document.body).scope();
        scope.$apply(function () {
            scope.CompanySelectionList = GetAllBusiness(obj);

        });
    }
};
window.CompanySelectionListfnRet = function (sts, obj) {
    var scope = angular.element(document.body).scope();
    if (sts == true) {

        scope.$apply(function () {
            scope.CompanySelectionList = obj.result
        });
        if (obj.selectboxupdateid != undefined) {
            SelectInWrap($(obj.selectboxupdateid))
        }
    } else {
        unexpectedError(89074)
    }
}
window.EntryUpdateCompanyToUser = function (obj) {
    
    statustoast("Companu updating...")
    UpdatePreference({ LastUsedEntityFeedChannelID: $("#SelectCompany").val()}, "EntryUpdateCompanyToUserRet");
}
window.EntryUpdateCompanyToUserRet = function (sts) {
    if (sts === true) {
        var scope = angular.element(document.body).scope();
        var injector = angular.element(document.body).injector();
        var CompanyService = injector.get('CompanyService');
        var $route = injector.get('$route');
        scope.$apply(function () {
            scope.loginUserCompanyDetails = CompanyService.GetCompanyDetails({
                FeedChannelID: $("#SelectCompany").val()
            })[0];
        });

        $("#companySelection").modal("close");
        donetoast("Company Change Successfully");
        $route.reload();
       
    } else {
        unexpectedError(55480);
    }
}

app.constant("LoginUserDetails",
       { loginfeedchannelid: $("#user_FeedChannelID").val(),
         LoginFeedChannelID: $("#user_FeedChannelID").val(),
        feedchannelid: $("#user_FeedChannelID").val(),
        src: $("#user_image").val(),
        name: $("#user_name").val(),
        applicantid: $("#customer_applicant").val(),
        Latitude: $("#Latitude").val(),
        Longitude: $("#Longitude").val(),
       // EntityFeedChannelID:  GetUpdatePreference().LastUsedEntityFeedChannelID
      })
app.filter('trustAsHtml', ['$sce', function ($sce) {
    return function (text) {
        return $sce.trustAsHtml(text);
    };
}]);

app.service('DataService', function () {
    
    let data = null;

    this.setData = function (value) {
        data = value;
    };

    this.getData = function () {
        return data;
    };
    this.resetData = function () {
        data = null;
    };
});
app.run(['$window', '$rootScope', '$location', '$compile', '$http', function ($window, $rootScope, $location, $compile, $http) {
  $rootScope.GrpvAppObj = AppInfo
    
  
 //   $rootScope.GrpvAppObj = { appname: 'SalesDotNet', title: 'Sales.Net' };
    var Routehistory = [];
    $rootScope.$on('$routeChangeStart', function (event, next, prev) {
     });
    $rootScope.$on('$routeChangeSuccess', function () {
      if ($location.$$url != "/")
        Routehistory.push($location.$$url);
    });
  
    $rootScope.GoBackActivity = function () {
      //  console.log(Routehistory)
        if (Routehistory.length > 1) {
            let url = Routehistory.splice(-2)[0]
            $location.url(url);
        } else {
            $rootScope.Activityfn({ ActivityAction: "close" });
            $location.path('').hash('')
            Routehistory = []
            
        }
      }
    $rootScope.ActivityObj = null;
    $rootScope.Activityfn = function (obj) {
        //bodyBgColorClass ,headerBgColorClass
        if (obj.ActivityAction == "open") {
            $("#RightSideActivity").modal("open")
            $rootScope.ActivityObj = obj;

        } else if (obj.ActivityAction == "close") {
            if ($("#RightSideActivity").hasClass('open')) {
               
                $("#RightSideActivity").modal("close")
                $rootScope.ActivityObj = null;
              
            }


        }

    }
    $rootScope.countLoop = function (countvalue, start) {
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
    $rootScope.setLocation = function () { return $location; }
    $rootScope.StringToObject = (ObjString) => {
        //string format "fieldname2:value1,fieldname2:value2"
        ObjString = (ObjString == undefined) ? [] : ObjString.split(",")
        let obj = {}
        for (let i of ObjString) {
            obj[i.split(":")[0]] = i.split(":")[1]
                }
         
        return obj
    }
    $rootScope.MergeObject = function (objArr) {
        let obj = {};
        for (var i = 0; i < objArr.length; i++) {
            Object.assign(obj, objArr[i])
        }
        return obj;
    };
    $rootScope.WindowWidth = $(window).width();
    if ($rootScope.WindowWidth > 769) {
        $rootScope.dsk = true
        $rootScope.mob = false

    } else {
        $rootScope.dsk = false
        $rootScope.mob = true
    }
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
    $rootScope.downloadFile = function (fileUrl, { fileName = 'GrapevineFile' }) {
        if (fileUrl && fileUrl.length > 0) {
            statustoast("Your download is in progress. Please wait...");
            const link = document.createElement('a');
            link.href = fileUrl;
            link.download = fileName;
            link.click();
            donetoast("Your file has been downloaded successfully.");
        } else {
            warningtoast("Oops! We couldn't find the file. Please check the link and try again.");
        }
    };


   $rootScope.IframePreview = function (obj, e) {
        if ($("#IframePreviewAttendence").length == 0 && obj.iframeBoxId == undefined) {
            let printobj = "{elementid:'#previewIframe',filename:'"+obj.filename+"'}"
             let html = '<div class="modal right-sheet " id="IframePreviewAttendence">' +
            '   <div class="d-flex flex_col wh100" >' +
            '   <div class="grdtoprighttranswhite GrpvAttendanceHeaderBgStyle blue" ng-if="IframePreviewHeader">' +
            '       <div class="d-flex alignv mb5px white-text f15px padding10px relative z1">' +
            '           <a href="#!" class="box30px waves-hover circle f20px fc_inherit mw30px point-flex material-icons mr10px waves-effect modal-close">arrow_back</a>' +
            '           <div class="fc_inherit d-flex alignv fg1 bold f20px">  {{IframePreviewTitle}} </div>' +
           
            '       </div>' +
            '       <div class="brds20px brdsbr_none brdsbl_none grey lighten-5 padding10px z15 relative"></div>' +
            '   </div>' +
            '   <div class="fg1  relative overflow_auto">' +
            '       <iframe class="border_none previewIframe wh100 vam" id="previewIframe"></iframe>' +
            '   </div>' +
            '<div class="padding10px z-depth-1"><button class="btn-large brds30px waves-effect w100 blue" ng-if="iframePreviewPrint" ng-click="html2pdfRender(' + printobj + ')" title="Download Now">Download </button> </div>' +
            '</div>'+
            '</div>'

            $("body").append($compile(html)($rootScope))
            basicModal($("#IframePreviewAttendence"))
           }
        $rootScope.iframePreviewPrint = (obj.print == undefined)? false:obj.print
        let iframepopup = (obj.iframeBoxId == undefined) ? $("#IframePreviewAttendence") : $(obj.iframeBoxId) ;
        $rootScope.IframePreviewTitle = obj.title
        $rootScope.IframePreviewHeader = (obj.header == undefined) ? true : obj.header
        if (obj.htmlid != undefined) {
            obj.html = $(obj.htmlid).html();
            }
        if (obj.html != undefined ) {

            let parser = new DOMParser();
            iframepopup.find(".previewIframe")[0].srcdoc =   parser.parseFromString(obj.html, "text/html").children[0].innerText;
           //  iframepopup.find(".previewIframe").contents().find('html').html(xsw)
         }
        else if (obj.src != undefined) {
            iframepopup.find(".previewIframe").attr("src", obj.src);
              }
        if (iframepopup.hasClass("modal")) {
            iframepopup.modal("open")
            }
        
        if (obj.OuterIframeModel == true) {

            return new Promise((resolve, rej) => {

                iframepopup.find(".previewIframe").on("load", function () {
                    var backtohomefromiframe = iframepopup.find(".previewIframe").contents().find("#backtohomefromiframe"); //OuterIframeModelClose
                    $(backtohomefromiframe).click(function () {

                        let attrObj = {};
                        for (i = 0; i < $(backtohomefromiframe)[0].attributes.length; i++) {
                            attrObj[$(backtohomefromiframe)[0].attributes[i].name] = $(backtohomefromiframe)[0].attributes[i].nodeValue;

                        }
                         resolve(attrObj)
                          iframepopup.modal("close");
                        iframepopup.find(".previewIframe").attr("src", "");
                    });
                });
            });
        }

    }
    $rootScope.html2pdfRender = (obj = {}) => {
        statustoast("processing...")
        obj.filename = (obj.filename == undefined) ? 'myfile.pdf' : obj.filename+".pdf";
        if (obj.elementid != undefined) {
            obj.element = $(obj.elementid).contents().find('html')[0]
        }
        var opt = {
            margin: 0.3,
            filename: obj.filename,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'in', format: 'A4', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(obj.element).save();
        donetoast("done")
         }
    $rootScope.ObjetKeys = (obj = {}) => {

       return Object.keys(obj)
    }
}]);
app.factory('EntityFeedChannelID', function () {
    let factoryObj = {};
    factoryObj.GetLastUsedEntityFeedChannelID = function () {
        return GetUpdatePreference().LastUsedEntityFeedChannelID
    } 
    return factoryObj;
});
 


app.service('reqaction', ['LoginUserDetails', '$q', function (LoginUserDetails, $q) {
    this.httpsreq = function (obj = {}) {
        
        obj.async = (obj.async == undefined) ? true : obj.async
        obj.FeedChannelID = (obj.FeedChannelID == undefined) ? LoginUserDetails.feedchannelid : obj.FeedChannelID
        obj.loginID = LoginUserDetails.loginfeedchannelid
        obj.LoginFeedChannelID = (obj.LoginFeedChannelID == undefined) ? LoginUserDetails.loginfeedchannelid : obj.LoginFeedChannelID
      //  obj.EntityFeedChannelID = (obj.EntityFeedChannelID == undefined) ? LoginUserDetails.EntityFeedChannelID : obj.EntityFeedChannelID
       // if (obj.async == true) {
        let qResolvefn, qRejectfn, retdata;

            if (obj.url != undefined) {
                $.ajax({
                    type: "POST",
                    url: obj.url,
                    data: (obj.stringify == false) ? obj : { obj: JSON.stringify(obj) },
                    async: obj.async,
                    success: function (response) {
                        try {
                            response = $.parseJSON(response.ActionResult.result[0])
                        } catch {
                            response = response;
                        }
                      // console.log(">>>>>>>>>>>>>>>>>>>>||:" + JSON.stringify(obj))
                     //  console.log(response)

                        if (obj.async) { qResolvefn(response) } else { retdata = response }
                        
                         
                       
                    },
                    error: function (error) {
                        if (obj.async) { qRejectfn(error) } else { retdata = error }
                      
                    }
                })

            } else {
                let errmsg = "Url Not Defined in reqaction Service"
                if (obj.async) { qRejectfn(errmsg) } else { retdata = errmsg }
                
                    }
          
        if (obj.async == false) {
            return retdata

        }
        else {

            return $q((qResolve, qReject) => { qRejectfn = qReject; qResolvefn = qResolve; });
        }
    
    }

}]);
app.service("UserProfileDetails", ["reqaction", function (reqaction) {
    this.get = function (EntityFeedChannelID) {
        return reqaction.httpsreq({ url: '/workplace/crm_feed_Get_FeedChannel_Details', EntityFeedChannelID: EntityFeedChannelID, stringify: false,async:false})[0]
      }

}])
app.service("GrapevineSearchService", ["$rootScope", "$timeout", "reqaction", function ($rootScope,$timeout,reqaction) {
    this.SearchByString = (obj = {}) => {
    obj = (obj == undefined) ? {} : obj;
    obj.PageID = (obj.PageID == undefined) ? 1 : obj.PageID;
        $rootScope.GrapevineSearchRecord = []
    $timeout(() => {
        SelectInWrap($(obj.SelectID), { title: obj.title });
        if (obj.SearchString.trim(" ").length > 0) {
            obj.SelectID =  '#GrpvSearch' 
            obj.async= true  
            SelectInWrap($(obj.SelectID), { action: 'refresh' });

            let req = reqaction.httpsreq(Object.assign(obj, { url: '/workplace/Search_grapevine', PageNo: obj.PageID, PageSize: '10', stringify: false }));
            req.then((res) => {
                if (obj.PageID > 1) {
                    $rootScope.GrapevineSearchRecord = $scope.GrapevineSearchRecord.concat(res.table)
                    SelectInWrap($(obj.SelectID), { action: 'pagination', pagination: true });
                } else {
                    $rootScope.GrapevineSearchRecord = res.table
                }

                $timeout(() => {
                     SelectInWrap($(obj.SelectID), { selectedOption: obj.Selection, htmldataEle: $($(obj.SelectID).attr("htmldataEle")), title: obj.title });
               }, 100)
            }, (error) => { unexpectedError(2132505) });
        }
    }, 500)
    }

}])
app.directive('addInvalidClass', function () {
    return {
        restrict: 'A',
        require: 'ngModel',
        link: function (scope, element, attrs, ngModelCtrl) {
            var parent = element.parent();

            scope.$watch(function () {
                return ngModelCtrl.$touched && ngModelCtrl.$invalid;
            }, function (isError) {
                if (isError) {
                    parent.addClass('ng-invalid ng-invalid-required ng-touched');
                   
                } else {
                    parent.removeClass('ng-invalid ng-invalid-required ng-touched');
                    
                    
                }
            });
        }
    };
});
app.directive('selectInBox', function () {
    return {
        restrict: 'A',
        require: 'ngModel',
        link: function (scope, element, attrs, ngModelCtrl) {
            var parent = element.parent();

            scope.$watch(function () {
                return ngModelCtrl.$touched && ngModelCtrl.$invalid;
            }, function (isError) {
                if (isError) {
                    parent.addClass('ng-invalid ng-invalid-required ng-touched');

                } else {
                    parent.removeClass('ng-invalid ng-invalid-required ng-touched');


                }
            });
        }
    };
});

app.directive("grapevineSearchDirective", () => {
  return {
        compile: function (element, attr) {
            let inpid = "'" + attr.inpid + "'"
            let fninpid = "'" + attr.fninpid + "'"
          let searchOnclickContent = "$(" + fninpid + ").val($('#SelectInBoxSearchInp').val()); $(" + fninpid + ")[0].dispatchEvent(new Event('change'))"

          let paginationContent = "$('#GrapevineSearchByPaginationCount').val($('#GrpvSearch').attr('pagecount')); $('#GrapevineSearchByPaginationCount')[0].dispatchEvent(new Event('change'))"
            let title = (attr.title == undefined) ? "Grapevine Search" :  attr.title
            let htmlData = "<div class='d-flex alignv'><img  src='{{x.logo}}' alt_firstleter='{{x.feedchanneltitle.slice(0,1)}}' class='box40px mw40px  circle  coversize mr10px'><div class='fg1'>{{x.feedchanneltitle}}</div></div>"
            let event = "'change'";
            
            element.html('<select htmldataEle="' + attr.htmldataele +'" pagecount="1" pagination="' + paginationContent + '" searchonclick="' + searchOnclickContent + '" title="' + title + '" class="wrap-in-element" id="GrpvSearch"   onchange = "$(' + inpid + ')[0].value = $(this).val();$(' + inpid + ')[0].dispatchEvent(new Event(' + event + '))" >' +
                '<option html-data="' + htmlData + '"  ng-repeat="x in GrapevineSearchRecord" value="{{x.feedchannel_id}}"></option>' +
                '</select>')
        }
    }

})


//------------------------Company Selection----------------------------------
 
app.service('CompanyService', ['$q', '$rootScope', 'reqaction', '$timeout', function ($q, $rootScope, reqaction, $timeout) {
    this.Add = (obj = {}) => {
        statustoast("Submitting Company Details...")
        obj.ActionType = (obj.ActionType == undefined) ? 'Insert' : obj.ActionType
        let req = reqaction.httpsreq({ ...obj, url: '/workplace/InsertUpdateCompany', stringify: false, async: false })
        donetoast("Company  Details Submitted Successfully")
        return req
    },
        this.Update = (obj = {}) => {
            obj.ActionType = 'Update'
            this.Add(obj)
        },
        this.UpdateAgenciesSalesPrice = (obj = {}) => {
            statustoast("Updating Agency Sales Price...")
            //{updateMode:0/1}
            obj.updateMode = (obj.updateMode == undefined) ? 1 : obj.updateMode
            let req = reqaction.httpsreq({ ...obj, url: '/workplace/bindprojectsubtype', stringify: false })
            req.then((res) => {
                donetoast("Update Successfully.")
            }, (err) => { warningtoast("Unexpected Error 32456540" + err) });
        },
        this.UpdateAgencyDealsIn = (obj = {}) => {
            statustoast("Updating Agency Deals In...")
            //{updateMode:0/1}
            obj.updateMode = (obj.updateMode == undefined) ? "Insert" : obj.updateMode
            let req = reqaction.httpsreq({ ...obj, url: '/workplace/UpdateAgencyDealsIn', stringify: false })
            req.then((res) => {
                donetoast("Update Successfully.")
            }, (err) => { warningtoast("Unexpected Error 32456540" + err) });
        },
        this.AddAcencyWorkspace = (obj = {}) => {
          statustoast("Submitting workplace...")
          let req = reqaction.httpsreq({ ...obj, ActionType:'Insert',url: '/workplace/OH_Insert_AgencyWotkSpace', stringify: false })
          req.then((res) => {
            donetoast("Submitted Successfully.")
          }, (err) => { warningtoast("Unexpected Error 48526825" + err) });

        }
    this.AddAcencyRecognitions = (obj = {}) => {
        statustoast("Submitting Locality/Region &  Bages...")
        let req = reqaction.httpsreq({ ...obj, ActionType: 'Insert', url: '/workplace/Insert_Agency_Recognitions', stringify: false })
        req.then((res) => {
            donetoast("Submitted Successfully.")
        }, (err) => { warningtoast("Unexpected Error 3546732020" + err) });

    },
        this.AddContact = (obj = {}) => {
            statustoast("Adding  ...")
            let req = reqaction.httpsreq({ ...obj, ActionType: 'Insert', url: '/Home/Appregistration_final', stringify: false })
        req.then((res) => {
            if (["-1", "-2", "-3"].includes(res.ReturnValue)) {
               
                    warningtoast(res.Message)
                 
               
            } else if (res.ReturnValue == "0")
            {
                if (res.FeedChannelID == "0") {
                        warningtoast("Error Occured.")
                    }
                 else {

                    let req = reqaction.httpsreq({ ...obj, ActionType: 'Insert', url: ' /web/ode_Insert_Company_Executives', stringify: false })
                    req.then((res) => {
                        donetoast("Added Successfully.")
                    }, (err) => { warningtoast("Unexpected Error 56296859" + err) });
                }
            }
            }
            , (err) => { warningtoast("Unexpected Error 7828052" + err) });

        },
        
        this.GetAgencySubType = (obj = {}) => {

            $rootScope.AgencySubTypeList = {}
            $rootScope.AgencySubTypeList.Loading = true
            let req = reqaction.httpsreq({ ...obj, url: '/workplace/bindprojectsubtype', stringify: false })
            req.then((res) => {
                $rootScope.AgencySubTypeList.Data = res;
                $rootScope.AgencySubTypeList.Loading = false
            }, (err) => { warningtoast("Unexpected Error 96285055" + err) });
        },
            this.GetAgencyBadgeType = (obj = {}) => {
                 $rootScope.AgencyBadgeTypeList = {}
                  $rootScope.AgencyBadgeTypeList.Loading = true
            let req = reqaction.httpsreq({ ...obj, url: '/workplace/crm_show_AgenciesBadgeType', stringify: false })
                req.then((res) => {
                    $rootScope.AgencyBadgeTypeList.Data = res;
                    $rootScope.AgencyBadgeTypeList.Loading = false
                }, (err) => { warningtoast("Unexpected Error 582850272" + err) });
            },
    this.GetExeCompany = (obj = {}) => {
        $rootScope.Companies = {}
        $rootScope.Companies.Loading = true
        if ($("#SelectInBox").hasClass("open")) {
            obj.SelectID = "#SelectCompany";
            SelectInWrap($(obj.SelectID), { action: 'refresh' });

        }
        let qRejectfn, qResolvefn;
        let req = reqaction.httpsreq({ ...obj, url: '/workplace/GetAllBusiness', stringify: false })
        req.then((res) => {
            $rootScope.Companies.Data = res._List_EntityList;
            $rootScope.Companies.Loading = false
            if ($("#SelectInBox").hasClass("open")) {
                $timeout(() => {
                    SelectInWrap($(obj.SelectID))
                }, 1000)

            }

            qResolvefn({ sts: true, data: res })

        }, (err) => { warningtoast("Unexpected Error 32165482" + err); qRejectfn = err });

        return $q((qResolve, qReject) => { qRejectfn = qReject; qResolvefn = qResolve; });
    },
    this.ExeCompanySearch = (obj = {}) => {
            obj.SelectDropDownId = '#SelectCompany'
            SelectInWrap($(obj.SelectDropDownId), { action: 'refresh' })
        this.GetExeCompany(obj).then((value) => {
                if (value.sts == true) {
                    $timeout(() => { SelectInWrap($(obj.SelectDropDownId)) }, 100)
                }
            });


        }
    this.GetCompanyExeProfile = (obj = {}) => {
        $rootScope.CompanyExeProfileList = {}
        $rootScope.CompanyExeProfileList.Loading = true
        //{companyId:, Active:}
        obj.Active = (obj.Actice == undefined) ? 1 : obj.Active
        let req = reqaction.httpsreq({ ...obj, url: '/web/GetProfileCompanyExecutives', stringify: false })
        req.then((res) => {
            $rootScope.CompanyExeProfileList.Data = res;
            $rootScope.CompanyExeProfileList.Loading = false
        }, (err) => { warningtoast("Unexpected Error 2853047" + err) });
    }
    this.GetCompanyDegination = (obj = {}) => {
        $rootScope.CompanyDeginationList = {}
        $rootScope.CompanyDeginationList.Loading = true
        //{CompanyFeedChannelID:195012}
        let req = reqaction.httpsreq({ ...obj, url: '/web/CompanyDesignation', stringify: false })
        req.then((res) => {
            $rootScope.CompanyDeginationList.Data = res;
            $rootScope.CompanyDeginationList.Loading = false
        }, (err) => { warningtoast("Unexpected Error 32460125285" + err) });

    },
    this.GetCompanyRoles = (obj = {}) => {
        $rootScope.GetCompanyRolesList = {}
        $rootScope.GetCompanyRolesList.Loading = true
        //{CompanyFeedChannelID:195012}
        let req = reqaction.httpsreq({ ...obj, url: '/web/CompanyRoles', stringify: false })
        req.then((res) => {
            $rootScope.GetCompanyRolesList.Data = res;
            $rootScope.GetCompanyRolesList.Loading = false
        }, (err) => { warningtoast("Unexpected Error 6927067" + err) });

    }
    this.GetCompanyDetails = (obj = {}) => {
        $rootScope.CompanyDetailsList = {}
        $rootScope.CompanyDetailsList.Loading = true
        // {FeedChannelID:}
        obj.async = false;
        let req = reqaction.httpsreq({ ...obj, url: '/workplace/Company_List', stringify: false });
        if (obj.async == false) {

            return req;

        } else {
            req.then((res) => {
                $rootScope.CompanyDetailsList.Data = res;
                $rootScope.CompanyDetailsList.Loading = false
            }, (err) => { warningtoast("Unexpected Error 315672" + err) });
        }
        
    }
}]);

function SearchExeCompany(String) {
 angular.element(document.body).injector().get("CompanyService").ExeCompanySearch({ SearchString: String })
}
app.directive('loader', () => {

    return {
        compile: function (element, attr) { //big
            element.html(
                '<div class="point-flex wh100">' +
                '<div class="preloader-wrapper  active">' +
                '<div class="spinner-layer spinner-blue">' +
                '<div class="circle-clipper left">' +
                '<div class="circle"></div>' +
                '</div>' +
                '<div class="gap-patch">' +
                '<div class="circle"></div>' +
                '</div>' +
                '<div class="circle-clipper right">' +
                '<div class="circle"></div>' +
                '</div>' +
                '</div>' +

                '<div class="spinner-layer spinner-red">' +
                '<div class="circle-clipper left">' +
                '<div class="circle"></div>' +
                '</div>' +
                '<div class="gap-patch">' +
                '<div class="circle"></div>' +
                '</div>' +
                '<div class="circle-clipper right">' +
                '<div class="circle"></div>' +
                '</div>' +
                '</div>' +

                '<div class="spinner-layer spinner-yellow">' +
                '<div class="circle-clipper left">' +
                '<div class="circle"></div>' +
                '</div>' +
                '<div class="gap-patch">' +
                '<div class="circle"></div>' +
                '</div>' +
                '<div class="circle-clipper right">' +
                '<div class="circle"></div>' +
                '</div>' +
                '</div>' +

                '<div class="spinner-layer spinner-green">' +
                '<div class="circle-clipper left">' +
                '<div class="circle"></div>' +
                '</div>' +
                '<div class="gap-patch">' +
                '<div class="circle"></div>' +
                '</div>' +
                '<div class="circle-clipper right">' +
                '<div class="circle"></div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>'
            );

        }
    }
})
app.directive('noData', () => {

    return {
        compile: function (element, attr) {
            element.html('<div class="red-text relative point-flex wh100">'+
                '<img src = "../../workplace_resfile/images/human_tree.png" class= "centerlize opacity_p1  filter_grysc" >'+
                'No Data</div>')
        }
    }
})
app.directive('companiesDirective', () => {

    return {
        compile: function (element, attr) {
            let inpid = "'" + attr.inpid + "'"
            let event = "'change'";
            let htmlData = "<div class='d-flex alignv'><img src='{{x.EntityLogo}}' alt_firstleter='{{x.EntityName.slice(0,1)}}' class='box40px mw40px circle coversize mr10px'><div class='fg1'>{{x.EntityName}} </div></div>"
            element.html('<select   title="Choose Company" searchonkeyup="SearchExeCompany($(this).val())"  class="wrap-in-element " id="SelectCompany"    onchange = "$(' + inpid + ')[0].value = $(this).val();$(' + inpid + ')[0].dispatchEvent(new Event(' + event + '))" >' +
                '<option  html-data="' + htmlData + '" ng-repeat="x in Companies.Data" value = "{{x.EntityFeedChannelID}}" ></option>' +
                '</select>')
        }
    }
})
app.directive("selectCompanyExeProfileDirective", () => {
    let event = "'change'";
    return {
        compile: function (element, attr) {
            let inpid = "'" + attr.inpid + "'"
            let title = (attr.title == undefined) ? 'Choose Executive' : attr.title
            let value = (attr.objstring != undefined && attr.objstring == 'true') ?'':'{{x.FeedChannelID}}'
           
            let htmlData = "<div class='d-flex alignv'><img src='{{x.FeedChannelLogo}}' alt_firstleter='{{x.FeedChannelTitle.slice(0,1)}}' class='box40px mw40px circle coversize mr10px'><div class='fg1 '>{{x.FeedChannelTitle}}</div></div>"
            element.html('<select title="'+title+'" class= "browser-default d-none" onchange = "$(' + inpid + ')[0].value = $(this).val();$(' + inpid + ')[0].dispatchEvent(new Event(' + event + '))" > ' +
                '<option html-data="' + htmlData + '" value="'+value+'" ng-repeat="x in CompanyExeProfileList.Data" ></option >' +
                '</select>')
        }
    }

})
app.directive("selectAgencySubTypeDirective", () => {
    let event = "'change'";
    return {
        compile: function (element, attr) {
            let inpid = "'" + attr.inpid + "'"
            let title = (attr.title == undefined) ? 'Choose Agency Sub Type' : attr.title
             
            element.html('<select multiple title="' + title + '" class= "browser-default d-none" onchange = "$(' + inpid + ')[0].value = $(this).val();$(' + inpid + ')[0].dispatchEvent(new Event(' + event + '))" > ' +
                 '<option  value="{{x.Project_subtypeid}}" ng-repeat="x in AgencySubTypeList.Data" >{{x.Sub_Type_Name}}</option >' +
                '</select>')
        }
    }

})
app.directive("selectAgencyBadgeTypeDirective", () => {
    let event = "'change'";
    return {
        compile: function (element, attr) {
            let inpid = "'" + attr.inpid + "'"
            let title = (attr.title == undefined) ? 'Choose  Badge Type' : attr.title
            let htmlData = "<div class='d-flex alignv'><img  src='{{x.BadgeImage}}' alt_firstleter='{{x.AgencyBadgeType.slice(0,1)}}' class='box40px mw40px  circle  coversize mr10px'><div class='fg1'>{{x.AgencyBadgeType}}</div></div>"

            element.html('<select   title="' + title + '" class= "browser-default d-none" onchange = "$(' + inpid + ')[0].value = $(this).val();$(' + inpid + ')[0].dispatchEvent(new Event(' + event + '))" > ' +
                '<option html-data="' + htmlData+'"  value="{{x.AgencyBadgeTypeID}}" ng-repeat="x in AgencyBadgeTypeList.Data" ></option >' +
                '</select>')
        }
    }

})
app.directive("selectCompanyDeginationDirective", () => {
    let event = "'change'";
    return {
        compile: function (element, attr) {
            let inpid = "'" + attr.inpid + "'"
            let title = (attr.title == undefined) ? 'Choose Degination' : attr.title
            
            element.html('<select   title="' + title + '" class= "browser-default d-none" onchange = "$(' + inpid + ')[0].value = $(this).val();$(' + inpid + ')[0].dispatchEvent(new Event(' + event + '))" > ' +
                '<option   value="{{x.CompanyDesignationID}}" ng-repeat="x in CompanyDeginationList.Data" >{{x.Designations}}</option >' +
                '</select>')
        }
    }

});
app.directive("selectCompanyRoleDirective", () => {
    let event = "'change'";
    return {
        compile: function (element, attr) {
            let inpid = "'" + attr.inpid + "'"
            let title = (attr.title == undefined) ? 'Choose Role' : attr.title
           element.html('<select   title="' + title + '" class= "browser-default d-none" onchange = "$(' + inpid + ')[0].value = $(this).val();$(' + inpid + ')[0].dispatchEvent(new Event(' + event + '))" > ' +
                '<option   value="{{x.RoleID}}" ng-repeat="x in GetCompanyRolesList.Data" >{{x.RoleName}}</option >' +
                '</select>')
        }
    }

});
app.service("Preference", ["reqaction", function (reqaction) {
    this.Update = function (obj = {}) {
        // {LastUsedEntityFeedChannelID} req
        return reqaction.httpsreq({ ...obj, url: '/Home/Update_user_preferences', stringify: false, async: false })[0]
    }
    this.GetAndSet =  (obj = {})=> {
      let req1 =  reqaction.httpsreq({ url: '/home/crm_get_Feed_UserPreferences', stringify: false, async: false })
        reqaction.httpsreq({ EntityFeedChannelID: req1.LastUsedEntityFeedChannelID, url: '/workplace/SetEntityType', stringify: false, async: false })
        return req1;
    }

}])



