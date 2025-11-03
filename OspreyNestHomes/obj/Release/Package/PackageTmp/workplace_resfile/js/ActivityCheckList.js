app.controller("ActivityCheckList", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    $scope.GetAllCheckList = function () {
        var FeedChannelID = $("#ActivityChecklistDiv").attr("FeedChannelID");
        var ActivityID = $("#ActivityChecklistDiv").attr("ActivityID");
        $rootScope.InsertCheckList("Get", FeedChannelID, ActivityID, "0", "", "0", "0", "All");
    }
    $(document).on("click", ".GetDropBoxFile", function (e) {
        var FeedChannelID = $("#ActivityChecklistDiv").attr("FeedChannelID");
        var ActivityID = $("#ActivityChecklistDiv").attr("ActivityID");
        var ApplicationType = $(this).attr("ApplicationType");
        if (ApplicationType == "DropBox") {
            window.location.href = "intent://DropBoxFile&ActivityID=" + ActivityID + "&FeedChannelID=" + FeedChannelID + "#Intent;scheme=http;";
        }
        else if (ApplicationType == "GDrive") {
            window.location.href = "intent://GDRIVE&ActivityID=" + ActivityID + "&FeedChannelID=" + FeedChannelID + "#Intent;scheme=http;";
        }
        else if (ApplicationType == "OneDrive") {
            window.location.href = "intent://ONEDRIVE&ActivityID=" + ActivityID + "&FeedChannelID=" + FeedChannelID + "#Intent;scheme=http;";
        }
        
        e.stopImmediatePropagation();

    });
    $(document).on("click", "#SaveCheckList", function () {
        var CheckListName = $("#CheckListName").val();
        var CheckListRange = $("#CheckListRange").val();
        var FeedChannelID = $("#ActivityChecklistDiv").attr("FeedChannelID");
        var ActivityID = $("#ActivityChecklistDiv").attr("ActivityID");
        if ($scope.SelectedCohosts != undefined && $scope.SelectedCohosts.length > 0) {
            for (var i = 0; i < $scope.SelectedCohosts.length; i++) {
                $rootScope.InsertCheckList("Insert", FeedChannelID, ActivityID, "0", CheckListName, CheckListRange, $scope.SelectedCohosts[i].FeedChannelID, i);

            }
            $("#assignto_checklist_add").modal("close");
        }
        else {
            M.toast({ html: "Select user to save checklist.!!" }, 1000);
            setTimeout(function () {
                $("#toast-container").remove();
            }, 1000)
        }

    });
    $rootScope.InsertCheckList=function(ActionType, FeedChannelID, ActivityID, ChecklistID, CheckListItem, CheckListCompletionPercentage, CoHostFeedChannelID, index) {
        $http.get("/workplace/crm_insert_feed_Activity_Checklist?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&ActivityID=" + ActivityID + "&ChecklistID=" + ChecklistID + "&CheckListItem=" + CheckListItem + "&CheckListCompletionPercentage=" + CheckListCompletionPercentage + "&CoHostFeedChannelID=" + CoHostFeedChannelID).then(function mySuccess(response) {
            if (ActionType == "Get") {
                if (index != "All") {
                    $scope.EventCheckList = [];
                    var obj = $.parseJSON(response.data.ActionResult.result);
                    if (obj.table && index > obj.table.length) {
                        index = obj.table.length;
                    }
                    if (obj.table) {
                        for (var i = 0; i < index; i++) {
                            $scope.EventCheckList.push(obj.table[i])
                        }
                    }
                    

                }
                else {
                    $scope.EventCheckListAll = $.parseJSON(response.data.ActionResult.result);
                }

            }
            if (ActionType == "Insert" && index == $scope.SelectedCohosts.length - 1) {
                $rootScope.InsertCheckList("Get", FeedChannelID, ActivityID, "0", "", "0", "0", 4);
            }
        });
    }
    $scope.All_is_CoHost = 0;
    $scope.checkCoHost = function (e, action, modal) {
        $scope.All_is_CoHost = modal;
        for (var i = 0; i < $rootScope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts.length; i++) {
            if (action == 'check') {
                if ($scope.All_is_CoHost) {
                    $rootScope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts[i].status = 1;
                }
                else {
                    $rootScope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts[i].status = 0;
                }
            }
        }
    }


    $(document).on("click", ".DeleteSavedCohost", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        for (var i = 0; i < $rootScope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts.length; i++) {

            if (FeedChannelID == $rootScope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts[i].FeedChannelID) {
                $rootScope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts[i].status = 0;

            }
        }
        $(".cohost[FeedChannelID='" + FeedChannelID + "']").prop("checked", false);
        $scope.GetSelectedCohosts();

        $("a[href='#deltedchecklisted_user'][FeedChannelID='" + FeedChannelID + "']").parent().remove();
        
        
    });
    $scope.GetSelectedCohosts = function () {
        var FeedChannelID = $("#ActivityChecklistDiv").attr("FeedChannelID");
        var ActivityID = $("#ActivityChecklistDiv").attr("ActivityID");
        $scope.SelectedCohosts = $filter('filter')($scope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts, { status: 1 });
        $("#addchecklistuser").modal("close");

    }

    $(document).on("click", "#UploadEventDocFiles,#UploadEventDocFilesPopUp", function () {
        GetAllAlbums("0", "0", "1", "", "0", "3");
    })
    function ContinueWithEventFileName() {
        return new Promise((resolve) => {
            $(document).on("click", ".CreateEventDocFiles", function () {
                $("#EventDocFiles").modal("close");
                resolve(true);
            });


            $(document).on("click", ".CancelEventDocFiles", function () {
                $("#EventDocFilesInput").val("");
                $("#EventDocFiles").modal("close");
                resolve(false);
            });
            $("#EventDocFiles").modal();
            $("#EventDocFiles").modal("open");
        });
    }

    $(document).on("change", ".event_files_folders", function () {
        $("#EventDocFilesInput").val("");
    })


    $(document).on("change", "#UploadEventDocFiles", function () {
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {
                var FeedChannelID = $("#ActivityChecklistDiv").attr("FeedChannelID");
                var ActivityID = $("#ActivityChecklistDiv").attr("ActivityID");
                var UniversalTransactionID = $("#ActivityChecklistDiv").attr("UniversalTransactionID");
                var ActivityTypeName = $("#ActivityChecklistDiv").attr("ActivityTypeName");
                if (UniversalTransactionID == "" || UniversalTransactionID == undefined) {
                    UniversalTransactionID = "0";
                }
                if (ActivityID == "" || ActivityID == undefined) {
                    ActivityID = "0";
                }
                if (ActivityTypeName == "" || ActivityTypeName == undefined) {
                    ActivityTypeName = "";
                }
                fileUpload = $("#UploadEventDocFiles").get(0);
                var PageName = "";
                var PhotoType = "";
                if (window.location.href.indexOf("Feeds_Groups") != -1) {
                    PageName = "GroupSinglePage-" + ActivityTypeName;
                }
                if (window.location.href.indexOf("User_Profile") != -1) {
                    PageName = "Profile";
                    PhotoType = "FileUploading";
                }
                var FolderName = "";
                var file_uploader_id = $("#UploadEventDocFiles").attr("id");
                var DCR_ID = $("#ActivityChecklistDiv").attr("DCR_ID");

                var DCR_Abbr = $("#ActivityChecklistDiv").attr("DCR_Abbr");
                if (DCR_Abbr) {
                    $("#EventDocFilesInput").val(DCR_Abbr);
                }


                ContinueWithEventFileName().then((response) => {
                    if (response) {
                        FolderName = $("#EventDocFilesInput").val();
                        var AlbumID = "0";

                        if (FolderName == "") {
                            AlbumID = $(".event_files_folders:checked").attr("AlbumID");
                            FolderName = "AlbumID!" + AlbumID;
                        }
                        else {
                            FolderName = FolderName + "!" + AlbumID;
                        }
                    }
                    var files = fileUpload.files;
                    var fileData = new FormData();

                    var file_name = "";
                    var FileSize = "";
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
                    if (FileSize > 100000) {
                        $("#filedownload_progress").modal("open");
                    }
                    FileSize = formatBytes(FileSize, 2);
                    $(".FileProgressFileName").html(file_name);
                    $(".FileProgressSize").html(FileSize);
                    $(".FileProgress[progresstype='Loading']").removeClass("d-none");
                    $(".FileProgress[progresstype='Complete']").addClass("d-none");
                    $(".FileProgress[progresstype='Error']").addClass("d-none");
                    DeleteTempFiles(FeedChannelID, "");
                    $.ajax({
                        cache: false,
                        type: "POST",
                        url: '/workplace/SendFileToFTP?FolderPath=' + FeedChannelID,
                        data: fileData,
                        processData: false,
                        contentType: false,
                        complete: function (response) {
                            var backurl = urlParam("backpage");

                            var inputlength = $(".SearchID").length;
                            var SearchID = $(".SearchID")[inputlength - 1];

                            SearchID = $(SearchID).val();
                            crm_feed_remove_searchResults(SearchID);
                            response = JSON.parse(response.responseText);
                            $.each(response, function (i) {
                                var url = response[i].FileUrl;
                                var ImageFileLength = response[i].ImageFileLength;
                                var FeedObjectTypeID = response[i].FeedObjectTypeID;
                                UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, "0.0");
                            });



                            var customer_applicant = $("#customer_applicant").val();
                            if (!customer_applicant) {
                                customer_applicant = GetLoginInfo().ContactID;
                            }
                            $('#gravine_browser').modal("open");
                            $("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&ContactID=" + customer_applicant + "&ActivityID=" + ActivityID + "&FeedID=0&Page=" + PageName + "&PhotoType=" + PhotoType + "&FolderName=" + FolderName + "&UniversalTransactionID=" + UniversalTransactionID + "&backpage=" + window.location.href);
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

                                })

                                $(discardpostingpostfromback).click(function () {
                                    if (!$(Post_Feed).hasClass("enable-valid-enable")) {

                                        $("body").css("overflow", "scroll");
                                        $("#gravine_browser_iframe").html("");
                                        $(".pageloader").removeClass("showloader");
                                        $('#gravine_browser').modal("close");
                                    }
                                })
                                $(backtohomefromiframe).click(function () {
                                    var SavePost = $(backtohomefromiframe).attr("SavePost");
                                    if (SavePost == undefined) {

                                        $("body").css("overflow", "scroll");
                                        $("#gravine_browser_iframe").html("");
                                        $(".pageloader").removeClass("showloader");
                                        $('#gravine_browser').modal("close");
                                    }

                                });
                                $(Post_Feed).click(function () {
                                    $(".pageloader").addClass("showloader");
                                    setTimeout(function run() {
                                        $("body").css("overflow", "scroll");
                                        var FeedID = $(Post_Feed).attr("FeedID");
                                        var AlbumID = $(Post_Feed).attr("AlbumID");
                                        var Project_ID = $("#ActivityChecklistDiv").attr("Project_ID");

                                        var Approval_Category_ID = $("#ActivityChecklistDiv").attr("Approval_Category_ID");
                                        var Approval_Type_ID = $("#ActivityChecklistDiv").attr("Approval_Type_ID");

                                        
                                        if ((DCR_ID || Project_ID || Approval_Category_ID || Approval_Type_ID) && !AlbumID) {
                                            setTimeout(run, 1000);
                                            
                                        }
                                        else if (DCR_ID && AlbumID) {
                                            insert_update_DCR_Documents(FeedID, AlbumID);
                                        }
                                        else if (parseInt(Approval_Category_ID) && parseInt(Approval_Type_ID) && parseInt(Project_ID) && AlbumID) {
                                            insert_update_Project_Approvals_Documents(FeedID, AlbumID);
                                        }
                                        else if (parseInt(Approval_Category_ID) && parseInt(Approval_Type_ID) && !parseInt(Project_ID) && AlbumID) {
                                            insert_update_Approval_Documents(FeedID, AlbumID);
                                        }
                                        else if (Project_ID && AlbumID) {
                                            insert_update_Project_Land_Chronology_Documents(FeedID, AlbumID);
                                        }
                                        
                                        
                                        $("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");

                                        var ApplicationID = "0";
                                        var SeeMore = "0";
                                        if ($("#docattchlist").hasClass("open")) {
                                            ApplicationID = $("#docattchlist").attr("ApplicationID");
                                            SeeMore = "1";
                                        }
                                        if (DCR_ID) {
                                            var ActivitiesStorageFiles = crm_get_feed_storage_files(FeedChannelID, ActivityID, "3", AlbumID, ApplicationID, SeeMore, "1", "10");

                                            $scope.$apply(() => {

                                                // To update name on rootScope  
                                                // forcefully, use $apply function 
                                                $scope.ActivitiesStorageFiles = ActivitiesStorageFiles;
                                            });
                                            
                                        }
                                        else {
                                            crm_get_feed_storage_files(FeedChannelID, ActivityID, "3", "0", ApplicationID, SeeMore, "1", "10");
                                        }
                                        

                                        $(".pageloader").removeClass("showloader");

                                        $('#gravine_browser').modal("close");

                                    }, 5000);
                                });
                            };
                            $(".pageloader").removeClass("showloader");
                        }
                    });
                }
                )


            }
        });
    });
    function GetLoginInfo() {
        var result="";
        $.ajax({
            type: "GET",
            url: "/workplace/GetLoginInfo",
            data: {},
            async:false,
            success: function (response) {
                result = response.loginInfo[0];
            }
        });
        return result;
    }
    function GetSqlFormatDate(value) {
        value = value.replace(",", "").split(" ");
        date = value[1];
        mon = value[0];
        year = value[2];
        mon = month_list.findIndex(x => x == mon) + 1;

        if (mon < 10) {
            mon = "0" + mon;
        }
        value = year + "-" + mon + "-" + date;
        return value;
    }
    var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    function insert_update_DCR_Documents(Document_Feed_ID,AlbumID) {
        var DCR_ID = $("#ActivityChecklistDiv").attr("DCR_ID");
        var DCR_Rule_ID = $("#ActivityChecklistDiv").attr("DCR_Rule_ID");
        var Document_Category_ID = $("#DCR_Doc_Category_ID").val();
        var Document_Type_ID = $("#DCR_Doc_Type_ID").val();
        var today = new Date();

        var mon = month[today.getMonth()];
        var year = today.getFullYear();
        var date = String(today.getDate()).padStart(2, '0');
        //var Document_Date = year + "-" + mon + "-" + date;
        var Document_Date = GetSqlFormatDate($("#DCR_Document_Date").val());
        var Document_Description = $("#DCR_Document_Desc").val();
        
        var ActionType = "Insert";
        $.ajax({
            type: "Get",
            url: "/Quantum/insert_update_DCR_Documents",
            data: {
                DCR_ID: DCR_ID, DCR_Rule_ID: DCR_Rule_ID, Document_Category_ID: Document_Category_ID, Document_Type_ID: Document_Type_ID, Document_Feed_ID: Document_Feed_ID,
                Document_Date: Document_Date, Document_Description: Document_Description, ActionType: ActionType
            },
            async: false,
            success: function (response) {
                DCR_Rule_ID = parseInt(DCR_Rule_ID);
                if (DCR_Rule_ID) {
                    insert_update_DCR_Rules_Details(DCR_ID, DCR_Rule_ID, AlbumID);
                }
                else {
                    insert_update_Development_Control_Rules(DCR_ID, AlbumID);
                }
                
            }
        });
    }

    function insert_update_DCR_Rules_Details(DCR_ID, DCR_Rule_ID, Album_ID) {
        var ActionType = "Update AlbumID";
        $.ajax({
            type: "Get",
            url: "/Quantum/insert_update_DCR_Rules_Details",
            data: {
                DCR_ID: DCR_ID, DCR_Rule_ID: DCR_Rule_ID,
                Album_ID: Album_ID,  ActionType: ActionType
            },
            async: false,
            success: function (response) {

            }
        });
    }
    function insert_update_Development_Control_Rules(DCR_ID, Album_ID) {
        var ActionType = "Update AlbumID";
        var DCR_Abbreviation="";
        var DCR_Description="";
        var Country_ID=0;
        var State_ID=0;
        var ApplicableFrom ="";
        var DCR_FeedChannel_ID=0
        
        $.ajax({
            type: "Get",
            url: "/Quantum/insert_update_Development_Control_Rules",
            data: {
                DCR_ID: DCR_ID, DCR_Abbreviation: DCR_Abbreviation, DCR_Description: DCR_Description, Country_ID: Country_ID, State_ID: State_ID, ApplicableFrom: ApplicableFrom, DCR_FeedChannel_ID: DCR_FeedChannel_ID,
                Album_ID: Album_ID, ActionType: ActionType
            },
            async: false,
            success: function (response) {

            }
        });
    }
    
    function insert_update_Project_Land_Chronology_Documents(Document_Feed_ID, AlbumID) {
        var Company_FeedChannel_ID = $("#ActivityChecklistDiv").attr("FeedChannelID");
        var Project_ID = $("#ActivityChecklistDiv").attr("Project_ID");
        var Land_ID = $("#ActivityChecklistDiv").attr("Land_ID");
        
        var Project_Chronology_ID = $("#ActivityChecklistDiv").attr("Project_Chronology_ID");
        var Document_Category_ID = $("#DCR_Doc_Category_ID").val();
        if (!Document_Category_ID) {
            Document_Category_ID = 0;
        }
        var Document_Type_ID = $("#DCR_Doc_Type_ID").val();
        if (!Document_Type_ID) {
            Document_Type_ID = 0;
        }
        var Document_Date = "";
        if ($("#DCR_Document_Date").val()) {
            Document_Date = GetSqlFormatDate($("#DCR_Document_Date").val());
        }
        
        var Document_Description = $("#DCR_Document_Desc").val();
        if (!Document_Description) {
            Document_Description = "";
        }
        var ActionType = "Insert";
        $.ajax({
            type: "GET",
            url: "/Quantum/insert_update_Project_Land_Chronology_Documents",
            data: {
                Company_FeedChannel_ID: Company_FeedChannel_ID, Project_ID: Project_ID, Land_ID: Land_ID, Project_Chronology_ID: Project_Chronology_ID,
                Document_Category_ID: Document_Category_ID, Document_Type_ID: Document_Type_ID, Document_Feed_ID: Document_Feed_ID, Document_Date: Document_Date,
                Document_Description: Document_Description, ActionType: ActionType
            },
            async: false,
            success: function (response) {
                Land_ID = parseInt(Land_ID);
                Project_Chronology_ID = parseInt(Project_Chronology_ID);
                if (Land_ID && !Project_Chronology_ID) {
                    insert_update_project_land_details(AlbumID);
                }
                else if (Project_Chronology_ID) {
                    insert_update_Project_Chronology(AlbumID);
                }
                else {
                    insert_qtm_project(AlbumID);
                }
                
            }
        });
    }

    function insert_update_Project_Approvals_Documents(Document_Feed_ID, AlbumID) {
        var Company_FeedChannel_ID = $("#ActivityChecklistDiv").attr("FeedChannelID");
        var Project_ID = $("#ActivityChecklistDiv").attr("Project_ID");
        var Land_ID = $("#ActivityChecklistDiv").attr("Land_ID");

        var Project_Chronology_ID = $("#ActivityChecklistDiv").attr("Project_Chronology_ID");
        var Approval_Category_ID = $("#ActivityChecklistDiv").attr("Approval_Category_ID");
        var Approval_Type_ID = $("#ActivityChecklistDiv").attr("Approval_Type_ID");
        var Document_Category_ID = $("#DCR_Doc_Category_ID").val();
        if (!Document_Category_ID) {
            Document_Category_ID = 0;
        }
        var Document_Type_ID = $("#DCR_Doc_Type_ID").val();
        if (!Document_Type_ID) {
            Document_Type_ID = 0;
        }
        var Document_Date = "";
        if ($("#DCR_Document_Date").val()) {
            Document_Date = GetSqlFormatDate($("#DCR_Document_Date").val());
        }

        var Document_Description = $("#DCR_Document_Desc").val();
        if (!Document_Description) {
            Document_Description = "";
        }
        var ActionType = "Insert";
        $.ajax({
            type: "GET",
            url: "/Quantum/insert_update_Project_Approvals_Documents",
            data: {
                Company_FeedChannel_ID: Company_FeedChannel_ID, Project_ID: Project_ID, Land_ID: Land_ID, Project_Chronology_ID: Project_Chronology_ID,
                Document_Category_ID: Document_Category_ID, Approval_Category_ID: Approval_Category_ID, Approval_Type_ID: Approval_Type_ID,
                Document_Type_ID: Document_Type_ID,  Document_Date: Document_Date, Document_Description: Document_Description,
                Approval_Document_Feed_ID: Document_Feed_ID, ActionType: ActionType
            },
            async: false,
            success: function (response) {
                Land_ID = parseInt(Land_ID);
                Project_Chronology_ID = parseInt(Project_Chronology_ID);

                insert_update_Project_Approvals(AlbumID);
            }
        });
    }


    function insert_update_Approval_Documents(Document_Feed_ID, AlbumID) {
       
        var Approval_Category_ID = $("#ActivityChecklistDiv").attr("Approval_Category_ID");
        var Approval_Type_ID = $("#ActivityChecklistDiv").attr("Approval_Type_ID");
        var Document_Category_ID = $("#DCR_Doc_Category_ID").val();
        if (!Document_Category_ID) {
            Document_Category_ID = 0;
        }
        var Document_Type_ID = $("#DCR_Doc_Type_ID").val();
        if (!Document_Type_ID) {
            Document_Type_ID = 0;
        }
        var Document_Date = "";
        if ($("#DCR_Document_Date").val()) {
            Document_Date = GetSqlFormatDate($("#DCR_Document_Date").val());
        }

        var Document_Description = $("#DCR_Document_Desc").val();
        if (!Document_Description) {
            Document_Description = "";
        }
        var ActionType = "Insert";
        $.ajax({
            type: "GET",
            url: "/Quantum/insert_update_Approval_Documents",
            data: {
                Approval_Category_ID: Approval_Category_ID, Approval_Type_ID: Approval_Type_ID, Document_Category_ID: Document_Category_ID, Document_Type_ID: Document_Type_ID,
                Approval_Type_Circular_Date: Document_Date, Approval_Type_Circular_Desc: Document_Description, Document_Feed_ID: Document_Feed_ID, ActionType: ActionType
            },
            async: false,
            success: function (response) {
                insert_update_Approval_Types(AlbumID);
            }
        });
    }

    function insert_update_Approval_Types(AlbumID) {
        var Approval_Category_ID = $("#ActivityChecklistDiv").attr("Approval_Category_ID");
        var Approval_Type_ID = $("#ActivityChecklistDiv").attr("Approval_Type_ID");
        $.ajax({
            type: "GET",
            url: "/Quantum/insert_update_Approval_Types",
            data: {
                Approval_Category_ID: Approval_Category_ID, Approval_Type_ID: Approval_Type_ID, DCR_ID: 0, DCR_Rule_ID: 0,
                Approval_Type_Abbre: "", Approval_Type_Desc: "", Sort_Order: "0",
                ActionType:"Update AlbumID", DCR_Zone_ID: "0", Project_Type_ID: "0",
                Country_ID: "0", State_ID: "0", City_ID: "0", Working_Days_Required: "0",
                Validity_Period_Years: "0", Validity_Period_Months: "0", Validity_Period_Days: "0",
                After_Approval_Category_ID: "0", After_Approval_Type_ID: "0", Authority_FeedChannel_ID: "0", Album_ID: AlbumID
            },
            async: false,
            success: function (response) {

            }
        })
    }

    function insert_update_Project_Approvals(Album_ID) {
        var Company_FeedChannel_ID = $("#ActivityChecklistDiv").attr("FeedChannelID");
        var Project_ID = $("#ActivityChecklistDiv").attr("Project_ID");
        var Land_ID = $("#ActivityChecklistDiv").attr("Land_ID");

        var Project_Chronology_ID = $("#ActivityChecklistDiv").attr("Project_Chronology_ID");
        var Approval_Category_ID = $("#ActivityChecklistDiv").attr("Approval_Category_ID");
        var Approval_Type_ID = $("#ActivityChecklistDiv").attr("Approval_Type_ID");
        var ActionType = "Update AlbumID";
        $.ajax({
            type: "GET",
            url: "/Quantum/insert_update_Project_Approvals",
            data: {
                CompanyFeedChannelID: Company_FeedChannel_ID, Project_ID: Project_ID, Land_ID: Land_ID, Project_Chronology_ID: Project_Chronology_ID, DCR_ID:0,
                DCR_Rule_ID: 0, Approval_Category_ID: Approval_Category_ID, Approval_Type_ID: Approval_Type_ID,
                Applied_On: "", Status_Date: "", Expiry_Date: "", Expected_Date: "", Approval_Status_ID: "", Approval_Cost: "0.0",
                Approval_Cost_Paid: "0.0", Approval_Conditionality: "0", Conditionality_Text: "", Approval_Sufficiency: "0",
                Sufficiency_Text: "", Approval_Possibility: "0", Approval_Possibility_Text: "",
                Approval_Risk_ID: "", Approval_Letter_Preference: "", Remarks: "",
                Approval_Document: "", Sort_Order: "", ActionType: ActionType, Album_ID: Album_ID
            },
            async: false,
            success: function (response) {

            }

        })
    }
    
    function insert_qtm_project(Album_ID) {
        var CompanyFeedChannelID = $("#ActivityChecklistDiv").attr("FeedChannelID");
        var Project_ID = $("#ActivityChecklistDiv").attr("Project_ID");
        $.ajax({
            type: "GET",
            url: "/Quantum/insert_qtm_project",
            data: {
                LoginFeedChannelID: 0, Project_ID: Project_ID, Project_Name: "", Project_Description: "", Client_Feed_Channel_ID: 0,
                Client_Contact_Person_Feed_Channel_ID: 0, Developer_Feed_Channel_ID: 0, Developer_Contact_Person_Feed_Channel_ID: 0,
                Project_Type_ID: 0, Latitude: 0, Longitude: 0, Road_Width_adjacent_to_Project: 0, Total_Plot_Area: 0,
                PermissibleBUA: 0, ActionType: "Update AlbumID", CompanyFeedChannelID: CompanyFeedChannelID, City_ID: 0, Region_ID: 0, Album_ID: Album_ID
            },
            async: false,
            success: function (response) {

            }
        });
    }

    function insert_update_project_land_details(Album_ID) {
        var CompanyFeedChannelID = $("#ActivityChecklistDiv").attr("FeedChannelID");
        var Project_ID = $("#ActivityChecklistDiv").attr("Project_ID");
        var Land_ID = $("#ActivityChecklistDiv").attr("Land_ID");
        $.ajax({
            type: "GET",
            url: "/Quantum/insert_update_project_land_details",
            data: {
                Project_ID: Project_ID, Land_ID: Land_ID, Land_Description: "", Land_Area: "", Latitude: "",
                Longitude: "", CompanyFeedChannelID: CompanyFeedChannelID, ActionType: "Update AlbumID", Tenement_Density_PHA: "", Existing_Tenements: "",
                Incentive_Area_Per_Tenement: "", Album_ID: Album_ID
            },
            async: false,
            success: function (response) {

            }

        });
    }

    function insert_update_Project_Chronology(Album_ID) {
        var Project_Chronology_ID=$("#ActivityChecklistDiv").attr("Project_Chronology_ID");
        var CompanyFeedChannelID = $("#ActivityChecklistDiv").attr("FeedChannelID");
        var Project_ID = $("#ActivityChecklistDiv").attr("Project_ID");
        var Land_ID = $("#ActivityChecklistDiv").attr("Land_ID");
        $.ajax({
            type: "GET",
            url: "/Quantum/insert_update_Project_Chronology",
            data: {
                Project_Chronology_ID: Project_Chronology_ID, Project_ID: Project_ID, Land_ID: Land_ID, Approval_ID: "", Approval_Date: "",
                Value_Type_ID: "", Development_Authority_ID: "", Zone_ID: "", DCR_ID: "", DCR_Rule_ID: "",
                Cost_of_Land: "", Cost_of_Construction: "", Permissible_FSI: "", ActionType: "Update AlbumID",
                CompanyFeedChannelID: CompanyFeedChannelID, Album_ID: Album_ID
            },
            async: false,
            success: function (response) {

            }
        });
    }

    $(document).on("click", ".GetGroupTabRecord[tabname='files']", function (e) {
        var FeedChannelID = $("#ActivityChecklistDiv").attr("FeedChannelID");
        var ActivityID = $("#ActivityChecklistDiv").attr("ActivityID");
        var ApplicationID = "1";
        var SeeMore = "0";
        crm_get_feed_storage_files(FeedChannelID, ActivityID, "3", "0", ApplicationID, SeeMore, "1", "10");
    });

    $(document).on("click", ".GetDCRDocuemnts", function (e) {
        var album_id = $(this).attr("album_id");
        var FeedChannelID = $(this).attr("FeedChannel_ID");
        var ApplicationID = "1";
        var SeeMore = "0";
        var ActivitiesStorageFiles = crm_get_feed_storage_files(FeedChannelID, "0", "3", album_id, ApplicationID, SeeMore, "1", "10");
        GetAllAlbums("0", "0", "1", "", FeedChannelID, "3", "1", "10", "", "0");
        
        $scope.$apply(() => {

            // To update name on rootScope  
            // forcefully, use $apply function 
            $scope.ActivitiesStorageFiles = ActivitiesStorageFiles;
        });
    });

    $scope.SeeMoreStorageFiles = function () {
        if (this.value.length > 0) {
            var url = window.location.href;
            
            var CloudApplicationID = this.value[0].cloudapplicationid;
            var FeedChannelID = $("#ActivityChecklistDiv").attr("FeedChannelID");
            var ActivityID = $("#ActivityChecklistDiv").attr("ActivityID");

            crm_get_feed_storage_files(FeedChannelID, ActivityID, "3", "0", CloudApplicationID, "1", "1", "20");
        }

    }
    function formatBytes(bytes, decimals) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
  
    function UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, Time_Duration) {
        $.ajax({
            type: "GET",
            url: "/workplace/UpdateTempFile",
            data: { url: url, FeedChannelID: FeedChannelID, ImageFileLength: ImageFileLength, FeedObjectTypeID: FeedObjectTypeID, Time_Duration: Time_Duration },
            async: false,
            function(response) {

            }
        })
    }
    function DeleteTempFiles(FeedChannelID, FeedObjectFilePath) {
        $.ajax({
            type: "GET",
            url: "/workplace/DeleteFileFromFtp",
            data: { FeedChannelID: FeedChannelID, FeedObjectFilePath: FeedObjectFilePath },
            async: false,
            success: function (response) {
            }
        });
    }
    function crm_get_feed_storage_files(FeedChannelID, ActivityID, AlbumTypeID, AlbumID, CloudApplicationID, SeeMore, PageID, PageSize) {
        var result = "";
        if (AlbumID != "0") {
            $.ajax({
                type: "GET",
                url: "/workplace/crm_get_feed_storage_files?FeedChannelID=" + FeedChannelID + "&ActivityID=" + ActivityID + "&AlbumTypeID=" + AlbumTypeID + "&AlbumID=" + AlbumID,
                data: { FeedChannelID: FeedChannelID, ActivityID: ActivityID, AlbumTypeID: AlbumTypeID, AlbumID: AlbumID, CloudApplicationID: CloudApplicationID, SeeMore: SeeMore, PageID: PageID, PageSize: PageSize },
                async: false,
                success: function (response) {
                    result = $.parseJSON(response.ActionResult.result).table;
                }
            })
        }
        else {
            $http.get("/workplace/crm_get_feed_storage_files?FeedChannelID=" + FeedChannelID + "&ActivityID=" + ActivityID + "&AlbumTypeID=" + AlbumTypeID + "&AlbumID=" + AlbumID + "&CloudApplicationID=" + CloudApplicationID + "&SeeMore=" + SeeMore + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
                if (SeeMore == "0") {
                    $scope.ActivitiesStorageFiles = $.parseJSON(response.data.ActionResult.result).table;
                }
                else {
                    $scope.ActivitiesStorageFilesMore = $.parseJSON(response.data.ActionResult.result).table;
                    $("#docattchlist").modal("open");
                    $("#docattchlist").attr("ApplicationID", CloudApplicationID);
                }

                setTimeout(function () {
                    $('.dropdown-trigger').dropdown();
                }, 1000);
            });
        }
        return result;
    }

   

    function GetFilesForEventPage() {
        var url = window.location.href;
        if (url.indexOf("EventSinglePage") != -1) {
            var FeedChannelID = $("#ActivityChecklistDiv").attr("FeedChannelID");
            var ActivityID = $("#ActivityChecklistDiv").attr("ActivityID");
            var ApplicationID = "1";
            var SeeMore = "0";
            crm_get_feed_storage_files(FeedChannelID, ActivityID, "3", "0", ApplicationID, SeeMore, "1", "10");
            $rootScope.InsertCheckList("Get", FeedChannelID, ActivityID, "0", "", "0", "0", 4);
        }
    }
    var url = window.location.href;
    if (url.indexOf("EventSinglePage") != -1) {
        GetFilesForEventPage();
        
    }
    function crm_feed_remove_searchResults(SearchID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_remove_searchResults",
            data: { SearchID: SearchID },
            async: false,
            success: function (response) {

            }
        })
    }
    $(document).on("click", ".SendLinkToUser", function () {
        var FileName = $(this).attr("FileName");
        var FeedObjectFilePath = $(this).attr("FeedObjectFilePath");
        $("#ForwardMessage").attr("SendLink", "SendLink");
        $("#ForwardMessage").attr("FeedObjectFilePath", FeedObjectFilePath);
        $("#ForwardMessage").attr("FileName", FileName);
        
        GetMyFriends();
    });
    function GetMyFriends(FeedChannelID) {
        $http.get("/workplace/GetAllSuggestedFeedChannelFriends?LoginFeedChannelID=" + $("#user_FeedChannelID").val() + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.usersallfriendsPage = response.data;
            $scope.usersallfriends = response.data;
            $(".pageloader").removeClass("showloader");

        });
        $http.get("/workplace/SearchAllFriendsPartial?SearchString=&Requested=1&FeedChannelID=" + FeedChannelID + "&PageID=1&PageSize=20").then(function mySuccess(response) {
            $scope.pendinginvitations = response.data;

        });
        $(".pageloader").removeClass("showloader");

    }
    $(document).on("click", ".GetAllSavedItems", function (e) {
        var PageName = $(this).attr("PageName");
        var FeedID = $(this).attr("FeedID");
        var AlbumID = $(this).attr("AlbumID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var ActivityID = $(this).attr("ActivityID");
        var AlbumTypeID = $(this).attr("AlbumTypeID");
       
        if (AlbumTypeID == undefined || AlbumTypeID == "0") {
            AlbumTypeID = "2";
        }
        $scope.AlbumTypeID = AlbumTypeID;
        //if (PageName == "EventSinglePage") {
        //    AlbumTypeID = "3";
        //    setTimeout(function () {
        //        $(".SavePostOnCollection").attr("PageName", PageName);
        //        $(".SavePostOnCollection").attr("FeedID", FeedID);
        //        $(".SavePostOnCollection").attr("PrevAlbumID", AlbumID);
        //        $(".SavePostOnCollection").attr("FeedChannelID", FeedChannelID);
        //        $(".SavePostOnCollection").attr("ActivityID", ActivityID);
        //    }, 2000);
        //}

        $(".CreateCollectionSaved").attr("AlbumTypeID", AlbumTypeID);
        if (AlbumTypeID == "2" || AlbumTypeID == "3" || AlbumTypeID == "1") {
            $(".SavedItemTitle").html("Saved Items");
            GetAllAlbums("0", "0", "2", "", "0", AlbumTypeID, "1", "3", "", "0");
            GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "2", "", "0");
        }
        else if (AlbumTypeID == "4") {
            $(".SavedItemTitle").html("Audio Playlists");
            GetAllAlbums("0", "0", "2", "", "0", AlbumTypeID, "1", "3", "", "1");
            GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "2", "", "1");
        }
        else if (AlbumTypeID == "6") {
            $(".SavedItemTitle").html("Vedio Playlists");
            GetAllAlbums("0", "0", "2", "", "0", AlbumTypeID, "1", "3", "", "1");
            GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "2", "", "1");
        }
        e.stopImmediatePropagation();
    });
    function GetAllAlbums(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum) {
        if (FeedChannelID == "0") {
            FeedChannelID = urlParam("FeedChannelID");
            if (FeedChannelID == null || FeedChannelID == "null" || FeedChannelID == "") {
                FeedChannelID = $("#user_FeedChannelID").val();
            }
        }
        if (PageID == undefined || PageID == "") {
            PageID = "1";
        }
        if (PageSize == undefined || PageSize == "") {
            PageSize = "20";
        }
        if (SearchString == undefined) {
            SearchString = "";
        }
        if (IncludePublicAlbum == undefined) {
            IncludePublicAlbum = "0";
        }
        if (ExcludeMediaAlbum == undefined) {
            ExcludeMediaAlbum = "0";
        }
        $http.get("/workplace/GetAllAlbums?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum + "&ExcludeMediaAlbum=" + ExcludeMediaAlbum).then(function mySuccess(response) {
            if (AlbumMode == "1") {
                if (AlbumTypeID == "2") {
                    $scope.AlbumDetails = response.data._AlbumDetails;
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemDetails = response.data._AlbumDetails;
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 1000)
                        CountLoad = 0;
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
                if (AlbumTypeID == "2") {
                    $scope.PhotosOfYou = response.data._AllPhotosAndUploads;
                    columnergrid();
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemRecents = response.data._AllPhotosAndUploads;
                        columnergrid();
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 3000)
                    }
                    else {
                        $scope.SavedItemRecents = $scope.SavedItemRecents.concat(response.data._AllPhotosAndUploads);
                    }

                }

            }
            else if (AlbumMode == "3") {
                $scope.AllPhotosAndUploads = response.data._AllPhotosAndUploads;
                columnergrid();
            }
            else if (AlbumMode == "4") {
                if (AlbumTypeID == "2") {
                    $scope.GetAllAlbumsSingle = response.data;
                    columnergrid();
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
                else if (AlbumTypeID == "2" || AlbumTypeID == "4" || AlbumTypeID == "6") {
                    if (PageID == "1") {
                        $scope.GetAllCollectionSingle = response.data;
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 3000)
                        CountLoad = 0;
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

    $(document).on("click", ".UpdateEventAlbumName", function () {
        var AlbumID = $(this).attr("AlbumID");
        var FolderName = $(".foldername_" + AlbumID).text();
        var FeedChannelID = $(this).attr("FeedChannelID");
        var ActivityID = $(this).attr("ActivityID");
        crm_update_feed_album("Rename", AlbumID, FolderName, "3", FeedChannelID, ActivityID);
    });
    $(document).on("click", ".DeleteFolderFromEvent", function () {
        var AlbumID = $(this).attr("AlbumID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var ActivityID = $(this).attr("ActivityID");
        if (!ActivityID) {
            ActivityID = 0;
        }
        var ApplicationID = $(this).attr("ApplicationID");

        fnConfirmBoxPopup("Do you want to delete this Document", "Delete Document").then((response) => {
            if (response) {
                var FolderFiles = crm_get_feed_storage_files(FeedChannelID, ActivityID, "3", AlbumID, ApplicationID, "0", "1", "20");
                $.each(FolderFiles, function (i) {
                    var feedobjectfilepathfull = FolderFiles[i].feedobjectfilepathfull;
                    DeleteTempFiles("0", feedobjectfilepathfull);
                });
                crm_update_feed_album("Delete", AlbumID, "", "3", FeedChannelID, ActivityID, ApplicationID);
            }
        });

    });

    function fnConfirmBoxPopup(ConfirmText, ConfirmHeader) {
        return new Promise((resolve) => {
            $(document).on("click", ".btnDelete", function () {
                var btnType = $(this).attr("btnType");
                if (btnType == "Yes") {
                    resolve(true);
                }
                else {
                    resolve(false);
                }
            });
            //$scope.EventConfirmText = ConfirmText;
            //$scope.EventConfirmHeader = ConfirmHeader;

            $("#DeleteEventFolder").modal("open");

        });

    }

    function crm_update_feed_album(ActionType, AlbumID, NewAlbumName, AlbumTypeID, FeedChannelID, ActivityID, ApplicationID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_album",
            data: { ActionType: ActionType, AlbumID: AlbumID, NewAlbumName: NewAlbumName, AlbumTypeID: AlbumTypeID },
            async: false,
            success: function (response) {
                var SeeMore = "0";
                if ($("#docattchlist").hasClass("open")) {
                    SeeMore = "1";
                }
                crm_get_feed_storage_files(FeedChannelID, ActivityID, AlbumTypeID, "0", ApplicationID, SeeMore, "1", "10");
                crm_get_feed_storage_files(FeedChannelID, ActivityID, AlbumTypeID, "0", ApplicationID, "0", "1", "10");
            }
        });
    }

    function columnergrid() {
        var devicewidth = $(window).width();
        $("[mxeqlimgbox]").each(function () {
            var colval = $(this).attr("mxeqlimgbox")
            var gutterval = $(this).attr("gutter")
            var mxeql3_link_mr = $(this).attr("mxeql3_link_mr")
            var includeheight = $(this).attr("includeheight");
            var aftergutter = devicewidth - gutterval;
            var mxeql3img = aftergutter / colval;
            var linkwidth = mxeql3img - mxeql3_link_mr * 2;

            var linkheight = parseInt(includeheight) + mxeql3img;
            $(this).children().each(function () {

                if ($(this).hasClass("checkdiv")) {


                    $(this).find("div.wh_container").css({ "width": linkwidth + "px", "height": mxeql3img + "px" })
                    $(this).css({ "width": linkwidth + "px", "height": linkheight + "px", "margin": mxeql3_link_mr + "px" })

                }
                else {

                    $(this).find("img").css({ "width": linkwidth + "px", "height": mxeql3img + "px" })
                    $(this).css({ "width": linkwidth + "px", "height": linkheight + "px", "margin": mxeql3_link_mr + "px" })

                }
            })


        });
    }
})