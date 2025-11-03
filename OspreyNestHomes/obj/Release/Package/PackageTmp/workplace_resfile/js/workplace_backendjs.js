var grpvcdnpath = "https://cdn.grapevine.work/grapevine.work", ServerFolderpath;
ServerFolderpath = function (url) {
    var x = url.replace(grpvcdnpath, "");
    return x;
}
function fieldsValidation(fieldsValidation_parele, returnfn) {
    var stopvalidation = false;
   
    var reobjs = []
    for (var i = 0; i < fieldsValidation_parele.length; i++) {
     if (stopvalidation == false) {
         var report = validation(fieldsValidation_parele[i]);
        
         if (report == true) {
             var funreturnobj = {
                 id: fieldsValidation_parele[i].id ,
                 sts: true
                  }; 
           
            reobjs.push(funreturnobj)
          
           
        }
        else if (report == false) {
             var funreturnobj = {
                 id: fieldsValidation_parele[i].id,
                 sts: false

             }; 
            reobjs.push(funreturnobj)
        
            }
        }
    }
    var x = returnfn + "(" + JSON.stringify(reobjs) + ")";
    
        setTimeout(x, 100)
  
 
}
function validationRet(ele, nomsg) {
    if (nomsg == undefined) {
        nomsg = true
    }
    ele.addClass("validationcheckele");
    if (validation(ele[0]) == false) {
        if (nomsg == true) {
            setTimeout(function () {
                if (ele.attr("invalidmsg") == undefined) {
                    warningtoast(ele.get(0).validationMessage)
                } else {
                    warningtoast(ele.attr("invalidmsg"))
                }
               }, 10);
        }
        ele.removeClass("validationcheckele");
        return false
    } else {
        ele.removeClass("validationcheckele");
        return true
    }
}
function validation(validEle) {
    var refunc;
    var checkele;
    if (validEle.id == "") {
        checkele = $(".validationcheckele");

    } else {
        checkele = $("#" + validEle.id)

    }
    if (validEle.localName == "input") {
       
        if (checkele.attr("type") == "text" || checkele.attr("type") == "file") {
            refunc = notblank(checkele.val())
            return refunc
        }
        else if (checkele.attr("type") == "number") {
            refunc = validNumber(checkele.val())
            return refunc
        }
        else if (checkele.attr("type") == "email") {
            refunc = validmail(checkele.val())
            return refunc
        } else if (checkele.attr("type") == "url") {
            refunc = validUrl(checkele.val())
            return refunc
        }
        else if (checkele.attr("type") == "checkbox") {
            if (checkele.hasClass("leastCrEle")) {
                refunc = leastCrEleFn(checkele);
            }

            return refunc
        }
    }
    else if (validEle.localName == "select") {
        refunc = notblank(checkele.val())
        return refunc
    }


   }
function notblank(ele) {
    
    if (ele != null && ele != undefined && String(ele).trim().length != 0 && String(ele) != "NaN") {
        return true;
    } else {
        return false;
    }
}
function notblankArr(arr) {
    for (var i = 0; i < arr.length; i++) {
        if (notblank(arr[i]) == false) {
            return false;
            break;
        }
        if (arr.length - 1 == i) {
            return true;
            
        }
    }
}
function leastCrEleFn(ele) {
    if (ele.closest(".leastCrbox").find(".leastCrEle:checked").length > 0) {
        return true;
    }
    else {
        return false;
    }
}
function validNumber(ele) {
    var onlyNumbers = /[0-9]/g
    if (notblank(ele) == true && ele.match(onlyNumbers)) {
        return true;
    } else {
        return false;
    }
}
function validmail(ele) {
    var mailformat = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
    if (notblank(ele) == true && ele.match(mailformat) ) {
        return true;
    } else {
         return false;
           }
}
function validUrl(ele) {
    var urlformat = /^(?:(?:https?|ftp):\/\/)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)(?:\.(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)*(?:\.(?:[a-z\u00a1-\uffff]{2,})))(?::\d{2,5})?(?:\/\S*)?$/;
    if (notblank(ele) == true && ele.match(urlformat)) {
        return true;
    } else {
        return false;
    }
}
var invalidmsgalert = function (ele) {
    for (var i = 0; i < ele.length; i++) {
        if (notblank(ele.eq(i).val()) == false) {
            warningtoast(ele.eq(i).attr("invalidmsgalert"));
            break;
        }
    }
}

var ArrEleVal =  function (ele) {
    var arr = [];
    ele.each(function () {
        arr.push($(this).val())

    });
    return arr;
}
var CurrencyList = function () {
    var ret;
    $.ajax({
        url: "/Home/Get_Crm_Currency",
        type: 'POST',
        data: null,
        async: false,
        success: function (response) {
           ret = response;
          },
        error: function (data) {
            unexpectedError("3453UIO")
        }
 
      
    });
    return ret;
    //return ret;  Applicant_ID: null Banner: null  ConnectedSince: null  Details: null  Email: null  FeedChannelID: null  FeedChannelParticipantGroupID: null
    //FeedChannelParticipantTypeID: null  FeedChannelStatusID: null  Followers: null  Following: null  LLoginFeedChannelID: null
    //Logo: null  Mobile: null  TaxStatusID: null  Title: null currency: "Dirham" currencyid: "AED"
}
var GetNewFeedID = function (obj) {
    let ret;
    $.ajax({
        url: "/workplace/get_sequence_FeedID",
        type: 'POST',
        data:obj,
        async:false,
        success: function (response) {
            ret = response
          },
        error: function (data) {
            ret = null
           }
    });
    return ret
}
var InsertFeedObjects = function (obj) {
    let ret;
    $.ajax({
        url: "/workplace/crm_insert_feed_objects",
        type: 'POST',
        data: Object.assign({WebsiteID:9},obj),
        async: false,
        success: function (response) {
            ret = true
        },
        error: function (data) {
            ret = false
        }
    });
    return ret
}
function serveruploadfile(fileuploader, folderpath, returnfunc) {
    var fileuploaderreturnfunc = []

    if (fileuploader.fileData != undefined) {
        let dataURLimgPath = fileuploader.fileData
        var bytes = atob(dataURLimgPath.split(',')[1])
        var arr = new Uint8Array(bytes.length);
        for (var i = 0; i < bytes.length; i++) {
            arr[i] = bytes.charCodeAt(i);
        }
        var FileName = "";
        var File = new Blob([arr], { type: 'image/png' });
        var formdata = new FormData();
        formdata.append(FileName, File);
         fileuploaderreturnfunc.push(ServerReqforUploadfile({ folderpath: folderpath,fileData: formdata }))
        return fileuploaderreturnfunc;
    } else {
        for (var q = 0; q < fileuploader.length; q++) {
            var fileuploaderid = fileuploader[q].id
            if (fileuploaderid == undefined) { fileuploaderid = null; }
            if (fileuploader[q].files.length != 0) {
                var fileUpload = $("#" + fileuploader[q].id).get(0);
                var FileName = "";
                var files = fileUpload.files;
                if (files.length > 0) {
                    if (window.FormData !== undefined) {
                        var fileData = new FormData();
                        for (var i = 0; i < files.length; i++) {
                            fileData.append(files[i].name, files[i]);
                            FileName = files[i].name;
                        }
                        fileuploaderreturnfunc.push(ServerReqforUploadfile({ folderpath: folderpath, fileData: fileData, fileuploaderid: fileuploaderid}))
                    }
                }
            } else {
                var imgobj = {
                    id: fileuploaderid,
                    img: null
                }
                fileuploaderreturnfunc.push(imgobj)

            }
            if (q == fileuploader.length - 1) {
                if (returnfunc != "self") {
                    var w = returnfunc + "(" + JSON.stringify(fileuploaderreturnfunc) + ")"
                    setTimeout(w, 100)
                } else {
                    return fileuploaderreturnfunc
                }
            }
        }

    }
}
function ServerReqforUploadfile(obj) {
    var  ret;
    $.ajax({
        cache: false,
        type: "POST",
        url: '/workplace/SendFileToFTP?FolderPath=' + obj.folderpath + '&website_id=9',
        data:obj.fileData,
        processData: false,
        contentType: false,
        async: false,
        complete: function (response) {
           // url = response;
            response = JSON.parse(response.responseText);
            $.each(response, function (i) { 
                var FileUrl = response[i].FileUrl
                    if(obj.fileuploaderid == undefined){
                        obj.fileuploaderid = null
                    }
                ret = {
                    id: obj.fileuploaderid,
                    img: FileUrl,
                    fileUrl: FileUrl,
                }
               
                // fileuploaderreturnfunc = returnfunc + "('" + response[i].FileUrl + "')"

                // CreatestaskfolderData(url)
                //var duration = files_duration[i];
                //var ImageFileLength = response[i].ImageFileLength;
                //var FeedObjectTypeID = response[i].FeedObjectTypeID;
            });
            // setTimeout(fileuploaderreturnfunc, 100)
        }
    });
    return ret;
}
function UpdatePreference(UpdatePreference_obj, retfn) {
 

    $.ajax({
        url: "/Home/Update_user_preferences",
        type: 'POST',
        data: UpdatePreference_obj,
        async: false,
        success: function (response) {
            actionreturnFns(retfn, "true");
        
        },
        error: function (data) {
            actionreturnFns(retfn, "false");
        }

    });
}
function GetUpdatePreference(refn) {
    var res;
    $.ajax({
        url: "/home/crm_get_Feed_UserPreferences",
        data: {},
        async: false,
        success: function (Response) {
            res = Response

            $.ajax({
                url: "/workplace/SetEntityType",
                data: { EntityFeedChannelID: res.LastUsedEntityFeedChannelID},
                async: false,
                success: function (Response) {   },
                error: function (data) {
                    res = null
                }
            });
       },
        error: function (data) {
            res = null
        }
    });
    if (notblank(refn) == true) {
        x = refn + "(" + JSON.stringify(res) + ")"
        setTimeout(x, 10)
    }
    return res;
}
var UserContactCompany = function (obj) {
    if (typeof obj == 'object') {
        if (obj.gear == 0) {
        var ret;
        $.ajax({
            type: "GET",
            url: "/web/ProfileCompanyAdd",
            data:{ CompanyID: '' },
            async: false,
            success: function (response) {
                ret = response;
            }
        });
            return ret;
    }
     else if (obj.gear == 1) {
        if ($("#ProfileCompany").length == 0) {
            $("body").append('<div id="ProfileCompany"></div>');
            }
        $("#ProfileCompany").html(obj.result);
        $("#txtCompanytypeId").formSelect();
        $("#txtTaxStatusID").formSelect();
        $("#ExecutiveCompanyAddressID").formSelect();
            basicModal($("#ProfileCompany").find(".modal"));
            contactcompanyModal("open", obj.tabtype, undefined,obj.aplId)
    }
    }
}
var CompanyAllDetails = function (obj) {
    obj = (obj == undefined) ? {} : obj;
    var ret;
    $.ajax({
        url: "/workplace/Company_List",
        type: 'Get',
        data: obj,
        async: (obj.async == undefined) ? false: obj.async,
        success: function (response) {
            ret = $.parseJSON(response.ActionResult.result[0])
           
           
          },
        error: function (data) {
           ret = false
        }

    });
    return ret
}
var GetAllBusiness = function (obj,retfn) {
    obj = (obj == undefined) ? {} : obj;
    var ret;
    $.ajax({
        url: "/workplace/GetAllBusiness",
        type: 'Get',
        data: obj,
        async: (obj.async == undefined) ? false : obj.async,//obj.async,,
        success: function (response) {
            ret = response;
            if (retfn != undefined) {
                 Object.assign(retfn.res,{ result: response })
                actionreturnFns(retfn, "true");
            }
        },
        error: function (data) {
            ret = false
        }

    });
    return ret
}
$(document).on("click", ".CompanyDetailsBtn ", function () {
    var companyFeedChannelID = $(this).attr("feedchannelid");
    if (notblank(companyFeedChannelID) == true) {
        contactcompanyModal("close");
       
        var f = "CompanyDetailsAction(" + companyFeedChannelID + ")";
        setTimeout(f, 10);
    } else {
        warningtoast("Company Detais missing. Please Choose another comnpany")
    }
   

});
function StringReturn(ele, attr, retfn) {
    if ($(ele).length != 0) {
        var count = 0, string;
        $(ele).each(function () {
            count++
            if (string == undefined) {
                string = $(this).attr(attr)
            } else {
                string = $(this).attr(attr) + "," + string
            }
            if ($(ele).length == count) {
                if (string != undefined) {
                    var p = retfn + "('" + string + "')";

                    setTimeout(p, 10);
                } else {
                    setTimeout(function () {errortoast("Unexpected Issue   (9789)")  }, 10)
                }
               
            }
        });
    }

}
var actionreturnFns = function(fnnamecollector, sts, res) {
    var z;
    if (fnnamecollector != undefined) {
        if (typeof fnnamecollector == "object") {
            fnname = fnnamecollector.fn
            res = fnnamecollector.res
        } else {
            fnname = fnnamecollector;
        }
        if (res != undefined) {
            if (typeof res == 'object') {
                res = JSON.stringify(res)
            }
            z = fnname + "(" + sts + "," + res + ")";
        } else {
            z = fnname + "(" + sts + ")";
        }

        setTimeout(z, 10);
    }
}
var serverTime = function (obj) {
    //formatValue
    var ret;
    if (obj == undefined) {
        obj = { formatValue: 0 }
    }
     if (typeof obj == 'object') {
        $.ajax({
            url: "/workplace/ServerTime",
            type: 'POST',
            data: { obj: JSON.stringify(obj) },
            async: false,
            success: function (response) {
                ret = $.parseJSON(response).table[0].column1
            },
            error: function (data) {
                ret = 'error';
            }
        });
    } else {
        console.log("Send arg as obj Like - {formatValue:0}");
        ret = "Send arg as obj Like - {formatValue:0}"
    }
    return ret
}
var GrapvAndroidNotification = function (obj) {
    if (notblankArr([obj.ToFeedChannelID, obj.link]) == true) {
        let url = "https://www.grapevine.work/workplace/SendAlertsToChannel?FromFeedChannelID=0%ToFeedChannelID=" + obj.ToFeedChannelID + "&type=SinglePageNotification%AlertMessage=" + obj.msg + "!" + obj.link;
       // let url = "https://www.grapevine.work/workplace/SendAlertsToChannel?FromFeedChannelID=0&ToFeedChannelID=2144&type=SinglePageNotification&AlertMessage=Leave Apply!https://grapevine.work/workplace/Attendence&FeedID=0&AlertMessageID=0";
        $.ajax({
            type: "GET",
            url: url,
            data: null,
            success: function (response) {

            }
        });
    } else {
        console.warn("FeedChannelD , link  are  required");
    }
}
var CompanyAddress = function (obj) {
    var ret;
    if (notblank(obj.FeedChannelID) == true) {
        $.ajax({
            type: "GET",
            url:"/workplace/crm_feed_Get_FeedChannel_Addresses",
            data: obj,
            async: false,
             success: function (response) {
               ret  = $.parseJSON(response.ActionResult.result[0])
            }
        });

        return ret
    } else {
        console.warn("FeedChannelID is requried for company address")
    }
}
var AppLoginDetails = function () {

    return {
        loginfeedchannelid: $("#user_FeedChannelID").val(),
        feedchannelid: $("#user_FeedChannelID").val(),
        src: $("#user_image").val(),
        name: $("#user_name").val(),
        applicantid: $("#customer_applicant").val(),
        Latitude: $("#Latitude").val(),
        Longitude: $("#Longitude").val(),
            }
}
var ChatMessages = function (obj) {
    var ret;
    if (notblank(obj.FeedChannelID) == true) {
        obj = Object.assign(obj, { IsMessageFeed: 1, FeedObjectTypeID: 1, FeedByID: 1, isposted :1})
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Insert_Feed_Post",
            data: obj,
            async: false,
            success: function (response) {
                ret = $.parseJSON(response.ActionResult.result[0])
            }
        });
          return ret
    } else {
        console.warn("FeedChannelID is requried for company address")
    }
}
var VisibilityList = function (obj) {
    var ret;
     $.ajax({
            type: "GET",
            url: "/workplace/Get_Crm_FeedVisibilityList",
            data: obj,
            async: false,
            success: function (response) {
                ret = response
            }
        });
        return ret
    
}