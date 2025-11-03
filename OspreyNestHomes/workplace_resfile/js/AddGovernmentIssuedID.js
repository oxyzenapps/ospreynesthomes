app.controller("AddGovernmentIssuedID", function ($scope, $http, $timeout, $filter, $compile) {

    //Government_ID("1")
    
    $(document).on("click", ".GetGovernmentIssuedID", function () {
        //$("#govermentids").modal("open");
        $("#govermentids").addClass("bottomloader")
        var ContactID = $(this).attr("Applicant_ID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        $scope.FeedChannelID = FeedChannelID;
        $scope.ContactID = ContactID;
        govermentids();

        setTimeout(
            $("#govermentids").removeClass("bottomloader")
            , 500);
        
    });

    function govermentids(Mode="", DocumentTypeID="") {
        var ContactID = $scope.ContactID;
        var FeedChannelID = $scope.FeedChannelID;
        $http.get("/workplace/govermentids?FeedChannel_ID=" + FeedChannelID + "&DocumentTypeID=" + DocumentTypeID).then(function mySuccess(response) {
            if (Mode == "Edit") {
                var Data = response.data[0];

                var country_id = "1";
                $(".SaveGovermentDocument").attr("Mode", "Edit");
                //$scope.Government_ID = Data.Government_ID;
                $(".Government_IDsHtml").parent().addClass("disabled");
                $(".SaveGovermentDocument").attr("feedid", Data.FeedID);
                $("#GovId_CountryList").find("option[value='" + country_id + "']").attr("selected", "selected");
                $(".GovId_CountryListHtml").html("India");
                Government_ID(country_id);

                setTimeout(function () {
                    $("#DocumentType_ID").find("option[value='" + Data.DocumentTypeID + "']").attr("selected", "selected");
                    $(".Government_IDsHtml").html(Data.DocumentType_Name);

                }, 1000);


                //$("#DocumentType_ID").formSelect();
                $("#ID_Number").val(Data.ID_Number);
                $("#ID_Issue_Date").val(Data.ID_Issue_Date);
                $("#ID_Validity_Date").val(Data.ID_Validity_Date);

                $("#GovDocImagePath").attr("src", Data._GovnIDImageList[0].ImagePaths);
                $("#GovDocImage").attr("feedid", Data._GovnIDImageList[0].FeedID);
                $("#GovDocImage").attr("objectid", Data._GovnIDImageList[0].ObjectID);

                $("#GovDocBacksideImagePath").attr("src", Data._GovnIDImageList[1].ImagePaths);
                $("#GovDocBacksideImage").attr("feedid", Data.FeedID)
                $("#GovDocBacksideImage").attr("objectid", Data.ObjectID);
                $("#addgovermentissuedid").modal("open");
            }
            else {
                $scope.GovnIDList = response.data;
            }
            
            //$scope.GovnIDFileList = $.parseJSON(response.data.ActionResult.result).table1;
        });
        
    }

    CountryList();
    function CountryList() {
        $http.get("/Home/config_country").then(function mySuccess(response) {
            $scope.CountryList = response.data;

            setTimeout(function () {
                var country_id = "1";
                $("#GovId_CountryList").find("option[value='" + country_id+"']").attr("selected", "selected");
                $(".GovId_CountryListHtml").html("India");
                $scope.GetGovernment_IDs(country_id);
            }, 1000);
        });

    }

    $scope.GetGovernment_IDs = function (country_id)
    {
        $("#addgovermentissuedid").addClass("bottomloader")
        Government_ID(country_id)

        setTimeout(function () {
            $("#addgovermentissuedid").removeClass("bottomloader")
        }, 1000);
    }

    function Government_ID(CountryID) {
        $http.get("/workplace/GetGovernment_ID?CountryID=" + CountryID).then(function mySuccess(response) {
            $scope.GovnTypeList = $.parseJSON(response.data.ActionResult.result);
        });
        
    }

    $scope.AddGovn = function () {
        $("#govermentids").removeClass("bottomloader")
        $(".SaveGovermentDocument").attr("Mode", "Add");
        $(".SaveGovermentDocument").attr("feedid", "");

        $(".Government_IDsHtml").parent().removeClass("disabled");
        $("#ID_Number").val("");
        //$("#description").val("");
        $("#ID_Issue_Date").val("");
        $("#ID_Validity_Date").val("");
        $("#GovDocImagePath").attr("src", "/workplace_resfile/images/icons/picture.png");
        $("#GovDocBacksideImagePath").attr("src", "/workplace_resfile/images/icons/picture.png");
    }
    $scope.EditGovermentId = function (DocumentTypeID) {
        var Data = this.x;
        govermentids("Edit", DocumentTypeID)
        //$("#description").val(Data._GovnIDImage.doc_description);
        
    }

    //$scope.SaveGovernmentDocFile = function (FileUploadId, ImagePathId)
    //{
    //    var obj = x.this;
    //    var ActionType = "";
    //    var FeedID = obj.feedid;
    //    var ObjectID = obj.objectid;
    //    var FeedObjectFilePath = obj.imagepaths;

       
    //    resizePhotos(this).then((response) => {
    //        var fileUpload = $("#" + FileUploadId).get(0);
    //        var files = fileUpload.files;
    //        var name = files[0].name;
    //        $("#" + ImagePathId).attr("src", URL.createObjectURL(files[0]));
    //        SaveGovernmentDocFile(ActionType, FeedID, ObjectID, FeedObjectFilePath);
    //    });
        

    //}

    function SaveGovernmentDocFile(ActionType, FeedID, ObjectID, FeedObjectFilePath) {
        $http.get("/workplace/SaveGovernmentDocFile?ActionType=" + ActionType + "&FeedID=" + FeedID + "&ObjectID=" + ObjectID + "&FeedObjectFilePath=" + FeedObjectFilePath).then(function mySuccess(response) {
            M.toast({ html: "Saved Succesfully" });
        });
    }

    $(document).on("change", ".UploadGovernmentDocFile", function () {
        var FileUploadId = $(this).attr("id");
        var ImagePathId = $(this).attr("ImagePathId");
        var ObjectId = $(this).attr("objectid");
        var FeedID = $(this).attr("FeedID");
        var ViewType = $(this).attr("ViewType");
        var FeedChannelID = $scope.FeedChannelID;
        var Mode = $(".SaveGovermentDocument").attr("Mode");
        
        
            resizePhotos(this).then((response) => {
                var fileUpload = $("#" + FileUploadId).get(0);
                var files = fileUpload.files;
                var name = files[0].name;
                $("#" + ImagePathId).attr("src", URL.createObjectURL(files[0]));

                if (ObjectId != "0") {
                    if (ViewType == "Edit") {
                        $("#addgovermentissuedid").addClass("bottomloader");
                        
                    }
                    else {
                        $("#govermentids").addClass("bottomloader");
                    }

                    var fileData = new FormData();

                    //--------------------front or back image of document------------
                    for (var i = 0; i < files.length; i++) {
                        fileData.append(files[i].name, files[i]);
                    }
                    //--------------------front or back image of document------------
                    var FolderPath = "GovnDoc/" + FeedChannelID;

                    $.ajax({
                        cache: false,
                        type: "POST",
                        url: '/workplace/SendFileToFTP?FolderPath=' + FolderPath,
                        data: fileData,
                        processData: false,
                        contentType: false,
                        complete: function (response) {
                            response = JSON.parse(response.responseText);
                            $.each(response, function (i) {
                                var url = response[i].FileUrl;
                                var ActionType = "Update Image";
                                SaveGovernmentDocFile(ActionType, FeedID, ObjectId, url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                            })

                            setTimeout(function () {

                                //M.toast({ html: "Update Succesfully" });
                                if (ViewType == "Edit") {
                                    govermentids();
                                    $("#addgovermentissuedid").removeClass("bottomloader");
                                }
                                else {
                                    $("#govermentids").removeClass("bottomloader");
                                }
                            }, 2000);


                        }

                    });


                }
            });
        
        
    });


    $scope.SaveGovermentDocument= function () {
        var Government_ID = "0";
        var Mode = $(".SaveGovermentDocument").attr("Mode");
        //if (Mode == "Edit") {
            //Government_ID = $scope.Government_ID;
        //}
        var ContactID = $scope.ContactID;
        var FeedChannelID = $scope.FeedChannelID;
        var ID_Number = $("#ID_Number").val().replace("'", "`");
        var ID_Validity_Date = $("#ID_Validity_Date").val().replace("'", "`");
        var ID_Issue_Date = $("#ID_Issue_Date").val().replace("'", "`");
        var description = $("#description").val();
        var DocumentType_ID = $("#DocumentType_ID option:selected").val();
        var CountryID = $("#GovId_CountryList option:selected").val();

        if (DocumentType_ID == "41" && $("#ID_Number").val().length != 12) {
            M.toast({ html: "Please Enter Valid Number" }, 1000);
            return false;
        }

        if (ID_Number == "" || ID_Number == null || ID_Number == undefined) {
            M.toast({ html: "Please Enter Document Number" }, 1000);
            return false;
        }
        else if (DocumentType_ID == "0" || DocumentType_ID == "" || DocumentType_ID == null || DocumentType_ID == undefined) {
            M.toast({ html: "Please Select Document Type" }, 1000);
            return false;
        }


        if (Mode == "Add") {
            //--------------------front image of document------------
            var GovDocImage = document.getElementById("GovDocImage").files[0];
            var fileUpload = $("#GovDocImage").get(0);
            var files = fileUpload.files;
            if (files.length > 0) {
                $("#GovDocImage").attr("src", URL.createObjectURL(files[0]));
            }
            //--------------------front image of document------------


            //--------------------back image of document------------
            var fileUpload_DocBackside = $("#GovDocBacksideImage").get(0);
            var files_DocBackside = fileUpload_DocBackside.files;
            if (files_DocBackside.length > 0) {
                $("#GovDocBacksideImage").attr("src", URL.createObjectURL(files_DocBackside[0]));
            }
            //--------------------back image of document------------

            var fileData = new FormData();

            //--------------------front image of document------------
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }
            //--------------------front image of document------------


            //--------------------back image of document------------
            for (var i = 0; i < files_DocBackside.length; i++) {
                fileData.append(files_DocBackside[i].name, files_DocBackside[i]);
            }
            //--------------------back image of document------------


            if (GovDocImage == "" || GovDocImage == null || GovDocImage == undefined) {
                if (Mode == "Add") {
                    M.toast({ html: "Please Upload Document Image" }, 1000);
                    return false;
                }
            }


            if (files.length == 1 && files_DocBackside.length == 1) {
                $("#addgovermentissuedid").addClass("bottomloader");
                $(".SaveGovermentDocument").attr("disabled", "disabled");

                var FolderPath = "GovnDoc/" + FeedChannelID;
                var FeedID = get_sequence_FeedID(1);
                $.ajax({
                    cache: false,
                    type: "POST",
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


                            //------send feedObjecttypeid = 31 in insert_feed
                            FeedObjectTypeID = "31";
                            crm_Insert_Feed_Post(FeedChannelID, "0", "", FeedObjectTypeID, "1", "7", "1", "1",
                                "0", "", "", "", "", "", "0", "Text", "0", "0", "", FeedID, "0", "");

                            //--------------send feedObjecttypeid = 5 in insertfeedobjects
                            FeedObjectTypeID = "5";
                            crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, FeedObjectTypeID, "0.0");


                        })

                        setTimeout(function () {
                            $("#addgovermentissuedid").removeClass("bottomloader");
                            M.toast({ html: "Saved Succesfully" });
                            $("#addgovermentissuedid").modal("close");
                            $(".SaveGovermentDocument").removeAttr("disabled");
                            $(".SaveGovermentDocument").attr("feedid", "");
                            $(".SaveGovermentDocument").attr("Mode","");
                            govermentids();
                        }, 2000);


                    }

                });
                SavePic_docurl("Insert", Government_ID, FeedChannelID, DocumentType_ID, ID_Number, ID_Issue_Date, ID_Validity_Date, description, FeedID, CountryID);
            }
            else {
                //SavePic_docurl("Insert", Government_ID, FeedChannelID, DocumentType_ID, ID_Number, ID_Issue_Date, ID_Validity_Date, description, "0","1");
                M.toast({ html: "Please Upload Document Image" });
            }
        }
        else if (Mode == "Edit") {
            {
                $("#addgovermentissuedid").addClass("bottomloader");
                var FeedID = $(".SaveGovermentDocument").attr("feedid");
                SavePic_docurl("Insert", Government_ID, FeedChannelID, DocumentType_ID, ID_Number, ID_Issue_Date, ID_Validity_Date, description, FeedID, CountryID);

                setTimeout(function () {
                    $("#addgovermentissuedid").removeClass("bottomloader");
                    M.toast({ html: "Update Succesfully" });
                    $("#addgovermentissuedid").modal("close");
                    $(".SaveGovermentDocument").removeAttr("disabled");
                    $(".SaveGovermentDocument").attr("feedid", "");
                    $(".SaveGovermentDocument").attr("Mode", "");
                    govermentids();
                }, 2000);

            }
        }
        
    };

    

    function SavePic_docurl(ActionType, Government_ID, FeedChannelID, DocumentTypeID, IDNumber, IssueDate, ValidityDate, DocumentDescription, FeedID, CountryID) {
        $http.get("/workplace/SavePic_docurl?ActionType=" + ActionType + "&Government_ID=" + Government_ID + "&FeedChannelID=" + FeedChannelID + "&DocumentTypeID=" + DocumentTypeID + "&IDNumber=" + IDNumber + "&IssueDate=" + IssueDate + "&ValidityDate=" + ValidityDate + "&FeedID=" + FeedID + "&CountryID=" + CountryID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result[0]);
            //$scope.Government_ID = Data[0].government_id;
            /*if (Data[0].government_id != "0") {*/
                //ode_Insert_contact_Documents("Insert", FeedChannelID, $scope.Government_ID, DocumentTypeID, DocumentDescription, FeedID, "9");
                //M.toast({ html: "Saved Succesfully" });

                
             
                //$("#ID_Number").val("");
                //$("#description").val("");
                //$("#DocumentType_ID").val("0");
                //    $("#GovDocImage").attr("src", "");
                
                
            /*}*/
        });
        //$.ajax({
        //    type: "Get",
        //    url: "/workplace/SavePic_docurl",
        //    data: {
        //        ContactID: ContactID, Government_ID: Government_ID, DocuemtnTypeID: Government_ID, description: description, url: activeDir,
        //        IdNumber: ID_Number, DucumentFromdate: ID_Issue_Date, docuemtnToDate: ID_Validity_Date
        //    },
        //    success: function (response) {
        //    }
        //});

    }

    function ode_Insert_contact_Documents(ActionType, FeedChannelID, ReferenceID, DocumentTypeID, DocumentDescription, FeedID, DocumentCatID) {
        $http.get("/workplace/ode_Insert_contact_Documents?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&ReferenceID=" + ReferenceID + "&DocumentTypeID=" + DocumentTypeID + "&DocumentDescription=" + DocumentDescription + "&FeedID=" + FeedID).then(function mySuccess(response) {
            $scope.Get_WorkDoc(DocumentCatID);
        });
    }

    $scope.Get_WorkDoc = function (DocumentCatID) {
        var ContactID = $scope.ContactID;
        var FeedChannelID = $scope.FeedChannelID;
        var ReferenceID = $scope.WorkID;
        if (DocumentCatID == "9") {
            ReferenceID = $scope.EducationID;
        }
        $scope.DocumentCatID = DocumentCatID;
        //var DocumentCatID = "10";
        Get_Contact_Documents(ReferenceID, FeedChannelID, "0", DocumentCatID);
    }

    function Get_Contact_Documents(ReferenceID, FeedChannelID, DocumentTypeID, DocumentCatID) {
        $http.get("/workplace/Get_Contact_Documents?ReferenceID=" + ReferenceID + "&FeedChannelID=" + FeedChannelID + "&DocumentTypeID=" + DocumentTypeID + "&DocumentCatID=" + DocumentCatID).then(function mySuccess(response) {
            $scope.DocumentList = $.parseJSON(response.data.ActionResult.result);
        });
    }

    function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID, IsPosted) {
        return new Promise((resolve) => {
            var Link = FormatText;
            if (FeedObjectTypeID == "15") {
                FormatText = "";
            }
            $.ajax({
                type: "POST",
                url: "/workplace/crm_Insert_Feed_Post",
                data: {
                    FeedChannelID: FeedChannelID, WorkTeamID: WorkTeamID, FormatText: FormatText, FeedObjectTypeID: FeedObjectTypeID, FeedByID: FeedByID,
                    FeedVisibilityID: FeedVisibilityID, ApplicationFeedEventType_ID: ApplicationFeedEventType_ID,
                    Target_ID: Target_ID, BOTID: BOTID, FeedByContactid: FeedByContactid, MemberContactID: MemberContactID,
                    Type: Type, VisibilityExceptFriendList: VisibilityExceptFriendList,
                    VisibilitySpecificFriendList: VisibilitySpecificFriendList, IsMessageFeed: IsMessageFeed
                    , IsPosted: IsPosted, ActivityID: ActivityID, ListingID: ListingID, CustomFriendListID: CustomFriendListID, FeedID: FeedID
                },
                async: false,
                success: function (response) {
                    FeedID = response;
                }
            })
            resolve(FeedID);
        })
    }
    function crm_insert_feed_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, VideoType, ObjectID, AudioReference) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_objects",
            data: { WebsiteID: "9", FeedID: FeedID, FeedObjectFilePath: FeedObjectFilePath, FeedChannelID: FeedChannelID, FileSize: FileSize, ObjectSourceID: ObjectSourceID, PlayDuration: PlayDuration, VideoType: VideoType, ObjectID: ObjectID, AudioReference: AudioReference },
            async: false,
            success: function (response) {
            },
            error: function (response) {
            }
        });
    };

    $scope.Delete_GovnID = function (documenttypeid) {
        var FeedChannelID = $scope.FeedChannelID;
        $http.get("/workplace/DeleteGovnID?FeedChannelID=" + FeedChannelID + "&DocumentTypeID=" + documenttypeid).then(function mySuccess(response) {
            M.toast({ html: "Deleted Succesfully" });
            govermentids();
        });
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

    //$(document).on("click", "#UpdateGovernment_ID", function () {
    //    var ContactID = $scope.ContactID;
    //    //var WebsiteID = GetParameterValues("WebsiteID");
    //    //var PrevPage = GetParameterValues("PrevPage");
    //    var ID_Number = $("#UpdateID_Number").val();
    //    var ID_Validity_Date = $("#UpdateID_Validity_Date").val();
    //    var ID_Issue_Date = $("#UpdateID_Issue_Date").val();
    //    var description = $("#updatedescription").val();
    //    var Government_ID = $("#Government_IDs option:selected").val();
    //    var file_bill = document.getElementById("updateDocumentFrentside").files[0];
    //    if (file_bill == "" || file_bill == null || file_bill == undefined) {

    //        $.ajax({
    //            url: "/workplace/SavePic_docurl",
    //            type: 'Get',
    //            data: {
    //                ContactID: ContactID,
    //                Government_ID: Government_ID,
    //                DocuemtnTypeID: Government_ID,
    //                description: description,
    //                url: '',
    //                IdNumber: ID_Number,
    //                DucumentFromdate: ID_Issue_Date,
    //                docuemtnToDate: ID_Validity_Date
    //            },
    //            async: false,
    //            success: function (response) {

    //                //window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&EditProfilePopGoverment=yes";
    //            }
    //        });

    //    }
    //    else {

    //        var data = new FormData();
    //        data.append("ID_Number", ID_Number);
    //        data.append("ID_Validity_Date", ID_Validity_Date);
    //        data.append("ID_Issue_Date", ID_Issue_Date);
    //        data.append("Government_ID", Government_ID);
    //        data.append("file_bill", file_bill);
    //        data.append("ContactID", ContactID);
    //        $.ajax({
    //            cache: false,
    //            type: "POST",
    //            // url: 'web/SendFileToFTP?FolderPath=test&website_id=7',
    //            url: '/workplace/SendFileToFTP?FolderPath=my-account/uploads/GovernmentID&website_id=7',
    //            //url: '/workplace/UploadWorkTeamLog?WorkTeamID=' + FeedChannelID+'&PhotoType=Logo',
    //            data: data,
    //            processData: false,
    //            contentType: false,
    //            complete: function (response) {
    //                response = JSON.parse(response.responseText);
    //                $.each(response, function (i) {
    //                    var url = response[i].FileUrl;
    //                    var ImageFileLength = response[i].ImageFileLength;
    //                    var FeedObjectTypeID = response[i].FeedObjectTypeID;
    //                    //crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), url.replace("https://cdn.grapevine.work/grapevine.work", ""));
    //                    var activeDir = url.replace("https://cdn.oxyzenhomes.com/ode.oxyzen", "");
    //                    SavePic_docurl(ContactID, Government_ID, Government_ID, description, activeDir, ID_Number, ID_Issue_Date, ID_Validity_Date);
    //                })
    //            }

    //        });
    //        //$.ajax({
    //        //    cache: false,
    //        //    type: "POST",
    //        //    url: '/Web/UploadPanCard',
    //        //    data: data,
    //        //    processData: false,
    //        //    contentType: false,
    //        //    complete: function (data) {

    //        //        window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&EditProfilePopGoverment=yes";
    //        //    },
    //        //    error: function (xhr, ajaxOptions, thrownError) {
    //        //    },
    //        //    traditional: true
    //        //})
    //    }
    //});
    //$(document).on("click", ".DeleteGovermentId", function () {
    //    var ContactID = $scope.ContactID;
    //    //var WebsiteID = GetParameterValues("WebsiteID");
    //    //var PrevPage = GetParameterValues("PrevPage");
    //    var Government_ID = $(this).attr("government_id");
    //    $.ajax({
    //        url: "/workplace/DeleteGovermentID",
    //        type: 'Get',
    //        data: {
    //            ContactID: ContactID,
    //            Government_ID: Government_ID,
    //        },
    //        async: false,
    //        success: function (response) {

    //            // window.location.href = "/web/Edit_User_Profile?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&PrevPage=" + PrevPage + "&EditProfilePopGoverment=yes";
    //        }
    //    });

    //    govermentids();

    //});
    
})