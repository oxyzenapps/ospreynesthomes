function statustoast(msg, msgicon, toasttime) {
    if (msg == "close") {
        $("#loadingtoast").modal('close');
    }
    else {
        if ($("#loadingtoast").hasClass("open")) {
            $("#loadingtoast").modal('close');
            }
            $("#loadingtoast").modal('open');
            $("#loadingtoast .loadingmsg").html(msg)
            if (msgicon != undefined) {
                $("#loadingtoast .preloader-wrapper").hide();
                $("#loadingtoast .loadingstatusicon").html(msgicon);
                
             } else {
                $("#loadingtoast .preloader-wrapper").show();
                $("#loadingtoast .loadingstatusicon").html(" ");
        }
        if (toasttime != undefined) {
            setTimeout(function () { statustoast("close") }, toasttime)
        }
         
    }
}
$(document).on("click",".statustoastClose",function () {
    statustoast("close")
})
function warningtoast(wrnmsg) { statustoast(wrnmsg, '<i class="material-icons scalezero_ani red-text">warning</i>', 1000) }
function donetoast(donemsg) { statustoast(donemsg, '<i class="material-icons scalezero_ani green-text">check_circle</i>', 1000) }
function errortoast(errormsg) { statustoast(errormsg, '<i class="material-icons scalezero_ani red-text">error</i>', 1000) }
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
function validation(validEle) {
    var refunc;
    if (validEle.localName == "input") {
        if ($("#" + validEle.id).attr("type") == "text")
            refunc = notblank($("#" + validEle.id).val())
            return refunc
          }
   }
function notblank(ele) {
    if (ele != null && ele != undefined && ele.length != 0) {
        return true;
    } else {
        return false;
    }
}
function serveruploadfile(fileuploader, folderpath, returnfunc) {
    var fileuploaderreturnfunc;
    if (fileuploader.get(0).files.length != 0) {
          var fileUpload = fileuploader.get(0);
        var FileName = "";
       var files = fileUpload.files;
    if (files.length > 0) {
        if (window.FormData !== undefined) {
            // Create FormData object
            var fileData = new FormData();

            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
                FileName = files[i].name;
            }
             $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/SendFileToFTP?FolderPath=' + folderpath + '&website_id=9',
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    url = response;
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        
                        fileuploaderreturnfunc = returnfunc + "('" + response[i].FileUrl + "')"
                      
                       // CreatestaskfolderData(url)
                        //var duration = files_duration[i];
                        //var ImageFileLength = response[i].ImageFileLength;
                        //var FeedObjectTypeID = response[i].FeedObjectTypeID;
                    });
                    setTimeout(fileuploaderreturnfunc, 100) 
                }
            });
        }
        }
        
    } else {
        fileuploaderreturnfunc = returnfunc + "(null)"
        setTimeout(fileuploaderreturnfunc, 100) 
    }
}

var loadingtoastmodal = '<div class="d-flex alignv right-sheet">' +
    '<header class="d-flex alignv><></header>' +
    '</div > '

