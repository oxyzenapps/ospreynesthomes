
//Jobs

$(document).on("click", ".BindJobFields", function () {
    get_Units();
    crm_feed_ListingContractType();
});

$(document).on("keyup", "#SearchTitle", function () {
    var Title = $(this).val();
    if (Title.length > 1) {
        JobTitleFilter(Title);
    }
});
function JobTitleFilter(SearchText) {
    $http.get("/workplace/JobTitleFilter?SearchText=" + SearchText).then(function mySuccess(response) {
        $scope.JobTitleFilter_data = response.data;
    });
}
function crm_Feed_Listing_TitleOptionsProcedure(SearchText) {
    $http.get("/workplace/crm_Feed_Listing_TitleOptionsProcedure?FeedListCategoryID=1&ListingTitleOptions=" + SearchText).then(function mySuccess(response) {
    });
}
$(document).on("click", ".CreateSelectTitle", function () {
    var Title = $(this).attr("Title");
    $("#SearchTitle").val(Title);
});
$(document).on("click", ".ConfirmSelectTitle", function () {
    var Title = $("#SearchTitle").val();
    Title = Title.trim();
    $("#JobTitle").val(Title);
    $("#JobTitle").html(Title);
    M.updateTextFields();
    setTimeout(function () { M.textareaAutoResize($('#JobTitle')); }, 500);
    crm_Feed_Listing_TitleOptionsProcedure(Title);
});
$(document).on("click", ".JobCategory", function () {
    var FeedListCategoryID = "1";
    var SearchString = "";
    var LeafLevelOnly = 1;
    var TopLevelOnly = 0;
    Getcrm_feed_ListTopic(FeedListCategoryID, LeafLevelOnly, TopLevelOnly, SearchString);
});
function get_Units() {
    $http.get("/workplace/get_Units").then(function mySuccess(response) {
        $scope.get_Units_data = response.data;
        setTimeout(function () {
            $("#Jobsallarytype").formSelect();
            $("#Resumesallarytype").formSelect();
            $("#JobsallarytypePrefrences").formSelect();
        }, 500);
    });
}
function crm_feed_ListingContractType() {
    $http.get("/workplace/Getcrm_feed_ListingContractType?FeedListCategoryID=1").then(function mySuccess(response) {
        $scope.crm_feed_ListingContractType_data = response.data;
        setTimeout(function () {
            $("#jobtype").formSelect();
            $("#FilterContractType").formSelect();
            $("#ResumeFilterContractType").formSelect();
            $("#OfferContractType").formSelect();
            $("#FilterContractType").formSelect();
        }, 500);
    });
}
$(document).on("click", ".SearchBtnJobCategory", function () {
    var FeedListCategoryID = "1";
    var SearchString = $("#SearchTextJobCategory").val();
    var LeafLevelOnly = 1;
    var TopLevelOnly = 0;
    Getcrm_feed_ListTopic(FeedListCategoryID, LeafLevelOnly, TopLevelOnly, SearchString);
});
function Getcrm_feed_ListTopic(FeedListCategoryID, LeafLevelOnly, TopLevelOnly, SearchString) {
    $http.get("/workplace/Getcrm_feed_ListTopic?FeedListCategoryID=" + FeedListCategoryID + "&LeafLevelOnly=" + LeafLevelOnly + "&TopLevelOnly=" + TopLevelOnly + "&SearchString=" + SearchString).then(function mySuccess(response) {
        $scope.Feed_ListTopic = response.data;
        $scope.Getcrm_feed_ListTopic = response.data;

    });
}
$(document).on("change", "#JobExpiryStatus", function () {
    if ($(this).prop("checked")) {
        $(".ExpireDateShowHide").removeClass("hide");
    }
    else {
        $(".ExpireDateShowHide").addClass("hide");
    }
});
$(document).on("change", "#JobCoverPhoto", function () {
    var fileUpload = $(this).get(0);
    var files = fileUpload.files;
    //$(this).parent().addClass("Image");
    $("#JobCoverPhotosrc").attr("src", URL.createObjectURL(files[0]));
    var ListingId = $("#JobCoverPhoto").attr("ListingID");
    var FeedID = $("#JobCoverPhoto").attr("FeedID");
    //UpdatePageCoverPic(FeedID, ListingId);
});
$(document).on("change", ".SelectJobCategory", function () {
    var FeedListTopic = $(this).attr("FeedListTopic");
    $("#DescriptionJob").html(FeedListTopic);
    $("#DescriptionJob").val(FeedListTopic);
    M.updateTextFields();
    setTimeout(function () { M.textareaAutoResize($('#DescriptionJob')); }, 500);
});
$(document).on("change", ".SelectBrandFeedchannelID", function () {
    var FeedChannel_ID = $(this).attr("FeedChannel_ID");
    var FeedChannelTitle = $(this).attr("FeedChannelTitle");
    $("#jobForBrand").attr("FeedChannel_ID", FeedChannel_ID);
    $("#jobForBrand").text(FeedChannelTitle);
    $("#jobForBrand").val(FeedChannelTitle);
    M.updateTextFields();
});
$(document).on("click", "#confirmemail", function () {
    var friendemailContactID = "";
    var FeedChannelID = "";
    var FriendName = "";
    $(".friendemail").each(function () {
        if ($(this).prop("checked") == true) {
            if (FeedChannelID == "") {
                FeedChannelID = $(this).attr("friendsfeedchannelid");
            }
            else {
                FeedChannelID = FeedChannelID + "," + $(this).attr("friendsfeedchannelid");
            }
            friendemailContactID += ($(this).attr("friendsfeedchannelid"));
            if (FriendName == "") {
                FriendName = $(this).attr("friendname").split(" ")[0];
            }
            else {
                FriendName = FriendName + "," + $(this).attr("friendname").split(" ")[0];
            }
            $(".AddEmailShowhide").addClass("hide");
            $(".AddEmailShoeHideValue").removeClass("hide");
        }
        //else {
        //    $(".AddEmailShowhide").removeClass("hide");
        //    $(".AddEmailShoeHideValue").addClass("hide");
        //}
    });

    $("#jobemail").attr("FeedChannelID", FeedChannelID);
    $("#jobemail").text(FriendName);
    $("#jobemail").val(FriendName);
    M.updateTextFields();
});
$(document).on("click", "#post", function () {
    var insertmode = 0;
    var JobTitle = $("#JobTitle").val();
    var JobCategory = $(".SelectJobCategory:checked").attr("FeedListTopicID");
    var JobDescription = $("#JobDescription").val();
    var JobScheduleDate = $("#JobScheduleDate").val();
    if (JobScheduleDate == "") {
        JobScheduleDate = GetTodayDate();
    }
    else {
        JobScheduleDate = JobScheduleDate.replace(",", "");
        JobScheduleDate = JobScheduleDate.split(" ");
        var index = jQuery.inArray(JobScheduleDate[0].trim(), month);
        index = index + 1;
        if (index < 10) {
            index = "0" + (index);
        }
        JobScheduleDate = JobScheduleDate[2] + "-" + index + "-" + JobScheduleDate[1];
    }


    var JobExpiryDate = $("#JobExpiryDate").val();
    JobExpiryDate = JobExpiryDate.replace(",", "");
    JobExpiryDate = JobExpiryDate.split(" ");
    var index = jQuery.inArray(JobExpiryDate[0].trim(), month);
    index = index + 1;
    if (index < 10) {
        index = "0" + (index);
    }
    JobExpiryDate = JobExpiryDate[2] + "-" + index + "-" + JobExpiryDate[1];
    var JobExpiryStatus = $("#JobExpiryStatus").prop("checked")
    if (JobExpiryStatus == true) {
        JobExpiryStatus = 1

    }
    else {

        JobExpiryStatus = 0;
        JobExpiryDate = "";
    }

    //var ListingTopicsIDList = $("#TopicListForJobs").attr("feedlisttopicid");
    var ListingTopicsIDList = $(".SelectJobCategory:checked").attr("FeedListTopicID");
    if (JobTitle == "") {
        M.toast({ html: 'Job posts require a job title to be published!', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
        $("#post").addClass("disabled");
        return false;
    }
    var joblocation = $("#jobPagelocation").html();
    //if (joblocation == '') {
    //    M.toast({ html: 'Please include a location for the job you hiring for', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
    //    $("#post").addClass("disabled");
    //    return false;
    //}
    var sallfrom = $("#sallaryfrom").val();
    if (sallfrom == undefined) {

        M.toast({ html: 'Please Fill Salary for job published', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
        $("#post").addClass("disabled");
        return false;
    }
    var sallto = $("#sallaryto").val();

    var sallrytypespan = $("#Jobsallarytype option:selected").attr("unitid");
    if (sallrytypespan == "" || sallrytypespan == undefined) {
        M.toast({ html: 'please fill salary Type', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
        $("#post").addClass("disabled");
        return false;

    }
    var jobtypespan = $("#jobtype option:selected").attr("jobtypeattr");
    if (jobtypespan == undefined) {
        M.toast({ html: 'please fill job type Type', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
        $("#post").addClass("disabled");
        return false;
    }
    var jobemail = $("#jobemail").attr("FeedChannelID");

    var friendsNameJob = $("#jobemail").val();
    var addquestion = "";
    var avilablestart = "";
    var addqqqqqqq = "";
    var jobId = "1";//ListingCategoryID
    var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
    if (FeedChannelID == undefined || FeedChannelID == "" || FeedChannelID == "null") {
        FeedChannelID = urlParam("FeedChannelID");
    }
    var listingcontracttypeid = $("#jobtype option:selected").attr("listingcontracttypeid");
    var ResponseContactFeedChannelID = $("#jobemail").attr("FeedChannelID");
    var Latitude = $("#LocationAutoComplete").attr("Latitude");
    if (Latitude == undefined) {
        Latitude = $("#Latitude").val();
    }
    var Longitude = $("#LocationAutoComplete").attr("Longitude");
    if (Longitude == undefined) {
        Longitude = $("#Longitude").val();
    }
    var Place = $("#LocationAutoComplete").val();
    //$('#joblocation').val(Place);
    //$('#joblocation').attr('value', Place);
    //$('#joblocation').text(Place);

    var split = [];
    split = Place.split(",");
    var PlaceName = split[0];
    if (PlaceName == undefined) {
        PlaceName = '';
    }
    var CheckInFlag = $("#LocationAutoComplete").attr("CheckInFlag");
    if (CheckInFlag == undefined) {
        CheckInFlag = 0;
    }

    var place_id = getplaceId(Latitude, Longitude, '', '', '', '', '');
    if (place_id == undefined) {
        place_id = 0;
    }

    var LocalityID = GetLocalityID(Place);
    if (LocalityID == undefined) {
        LocalityID = 0;
    }

    var unitid = $("#Jobsallarytype option:selected").attr("unitid");
    var AllowReponseDocument = "";
    if ($("#ResumeYesNo").prop("checked") == true) {
        AllowReponseDocument = 1;
    } else {
        AllowReponseDocument = 0;
    }
    var IsPosted = "0";
    var BrandByFeedChannelID = $("#jobForBrand").attr("FeedChannel_ID");
    if (BrandByFeedChannelID == undefined || BrandByFeedChannelID == "null" || BrandByFeedChannelID == "") {
        BrandByFeedChannelID = FeedChannelID;
    }
    var AgeFrom = $("#JobAgeFrom").val();
    var AgeTo = $("#JobAgeTo").val();
    var PreferredGenderID = $(".selectgenderoption:checked").attr("value");
    $.ajax({
        type: "POST",
        url: "/workplace/insertjobs",
        data: {
            insertmode: insertmode, JobTitle: JobTitle, JobDescription: JobDescription, joblocation: joblocation, sallrytypespan: unitid, jobtypespan: jobtypespan, jonem: jobemail,
            addquestion: addquestion, avilablestart: avilablestart, addqqqqqqq: addqqqqqqq, jobId: jobId, FeedChannelID: FeedChannelID, sallfrom: sallfrom, sallto: sallto,
            listingcontracttypeid: listingcontracttypeid, ResponseContactFeedChannelID: ResponseContactFeedChannelID, Latitude: Latitude, Longitude: Longitude,
            LocalityID: LocalityID, Place: Place, place_id: place_id, CheckInFlag: CheckInFlag, PlaceName: PlaceName, friendsNameJob: friendsNameJob,
            unitid: unitid, AllowReponseDocument: AllowReponseDocument, JobScheduleDate: JobScheduleDate, JobExpiryDate: JobExpiryDate, JobExpiryStatus: JobExpiryStatus,
            ListingTopicsIDList: ListingTopicsIDList, IsPosted: IsPosted, BrandByFeedChannelID: BrandByFeedChannelID, AgeFrom: AgeFrom, AgeTo: AgeTo, PreferredGenderID: PreferredGenderID
        },
        async: false,
        beforeSend: function () {
        },
        success: function (response) {
            if (response.ListingId != null && response.FeedID != null) {
                var ListingId = response.ListingId;
                if ($(".questionjobedit").find(".OpenQuesModal").length > 0) {
                    $(".OpenQuesModal").each(function () {
                        if ($(this).attr("questype") == "Edit") {
                            var QuestionID = $(this).attr("length");
                            var QuestionText = $(this).attr("addjobquestion");
                            var questypeedit = $(this).attr("questypeedit");
                            var QuestionReplyTypeID = "0";
                            if (questypeedit == "FreeText") {
                                QuestionReplyTypeID = "0";
                            }
                            else if (questypeedit == "YesorNo") {
                                QuestionReplyTypeID = "1";
                            }
                            else if (questypeedit == "MultipleChoice") {
                                QuestionReplyTypeID = "2";
                            }
                            UpdateQuestionForJobs(ListingId, QuestionID, QuestionText, QuestionReplyTypeID)
                        }
                    });

                }
                UpdatePageCoverPic(response.FeedID, ListingId);

                $("#JobTitle").val(""); $("#JobDescription").val(""); $("#joblocation").val(""); $("#sallrytypespan").val(""); $("#jobtypespan").val(""); $("#jonem").attr("value", "");
                $("#jobemail").text(''); $("#joblocation").val(); $("#addquestion").val(""); $("#addquestion").text(""); $("#avilablestart").val(""); $("#addqqqqqqq").val(""); $("#addqqqqqqq").text("");
                $("#jobtextarea").val(""); $("#jobtit").text(""); $("#sallfrom").attr("value", ""); $("#sallfrom").val(""); $("#sallto").text(""); $("#sallto").attr("value", "");
                $("#craetejob_grapevine_next").modal("close");
                $("#craetejob_grapevine").modal("close");
                var PostFeedChannelID = $("#user_FeedChannelID").val();
                var PageType = $(this).attr("PageType");
                if (PageType == "SinglePage") {
                    PostFeedChannelID = $("#SetTeamTitles").attr("feedchannel_id");
                }
                else {
                    PostFeedChannelID = $("#user_FeedChannelID").val();
                }
                //BindPostedJobs(PostFeedChannelID, 0, 0, 0, 0);
                //PostJobShowonProfile(PostFeedChannelID);
                M.toast({ html: "Job Saved in Drafts." }, 1000);
            }
            else {
                M.toast({ html: "Something went wrong." }, 1000);
            }
        },
        error: function (data) {
            alert("Something Went Wrong...");

        }
    });

});
function UpdateQuestionForJobs(ListingId, QuestionID, QuestionText, QuestionReplyTypeID) {
    var Place_ID = "";
    $.ajax({
        type: "POST",
        url: "/workplace/UpdateQuestionForJobs",
        data: { ListingId: ListingId, QuestionID: QuestionID, QuestionText: QuestionText, QuestionReplyTypeID: QuestionReplyTypeID },
        async: false,
        beforeSend: function () {
        },
        success: function (response) {
            //Place_ID = response;
        },
        error: function (data) {
            alert("Something Went Wrong...");
            //        //location.reload()
        }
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
    var currentDate = yyyy + "-" + (MM) + "-" + dd;

    return currentDate;
}
function UpdatePageCoverPic(FeedID, ListingId) {
    var FeedchannelId = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
    var fileUpload = $("#JobCoverPhoto").get(0);
    var FeedObjectFilePath = $(this).prev().attr("src");
    var files = fileUpload.files;
    if (window.FormData !== undefined) {
        var fileUpload = $("#JobCoverPhoto").get(0);
        var files = fileUpload.files;
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
        }
        $.ajax({
            cache: false,
            type: "POST",
            url: '/workplace/UploadJobImages?FeedID=' + FeedID + '&type=1&ObjectSourceID=2&ListingId=' + ListingId,
            data: fileData,
            processData: false,
            contentType: false,
            complete: function (data) {

                var Response = data.responseJSON;
                var Result = Response.split(",");
                var FilePath = Result[0];
                var FileName = Result[1];
                UploadListingImages("", "9", FilePath, FileName)

            }
        });
    }
}
function UploadListingImages(ContactID, WebsiteID, FilePath, FileName) {

    var type1 = 0;
    var type2 = 0;
    var fileUpload = $("#JobCoverPhoto").get(0);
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
    $.ajax({
        url: "/workplace/SendFileToFTPByUser?FolderPath=" + FilePath + "&website_id=" + WebsiteID + "&FileName=" + FileName,
        type: "POST",
        contentType: false, // Not to set any content header
        processData: false, // Not to process data
        data: fileData,
        success: function (result) {
            $("#createdjobs_settings").modal("close");
            $("#createdjobs").modal("close");
            var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
            if (ListingByFeedChannelID == undefined) {
                ListingByFeedChannelID = $("#user_FeedChannelID").val();
            }
            //GetJobs(ListingByFeedChannelID, "0", "0", "0", "0", "1", "");
        },
        error: function (err) {
        }
    });
}

$(document).on("click", ".OpenQuesModal", function () {
    var QuesType = $(this).attr("QuesType");
    if (QuesType == "FreeText") {
        $("#jobdone").attr("QuesType", QuesType);
        $(".YesOrNoDiv").addClass("hide");
        $("#AddQuesTitle").html("");
        $("#AddQuesTitle").html("Free Text");
    }
    else if (QuesType == "YesorNo") {
        $("#jobdone").attr("QuesType", QuesType);
        $(".YesOrNoDiv").removeClass("hide");
        $("#AddQuesTitle").html("");
        $("#AddQuesTitle").html("Yes or No");
    }
    else if (QuesType == "Edit") {
        var QuesTypeEdit = $(this).attr("QuesTypeEdit");
        var addQuestionText = $(this).attr("addjobquestion");
        $(".jobtextarea").text(addQuestionText);
        $(".jobtextarea").html(addQuestionText);
        $(".jobtextarea").val(addQuestionText);
        $(".jobtextarea").attr("value", addQuestionText);
        $(".jobtextarea").attr("placeholder", addQuestionText);
        var length = $(this).attr("length");

        $(".deletetempQues").attr("length", length);
        if (QuesTypeEdit == "FreeText") {
            $("#jobdone").attr("QuesType", QuesType);
            $(".YesOrNoDiv").addClass("hide");
            $("#AddQuesTitle").html("");
            $("#AddQuesTitle").html("Free Text");
        }
        else if (QuesTypeEdit == "YesorNo") {
            $("#jobdone").attr("QuesType", QuesType);
            $(".YesOrNoDiv").removeClass("hide");
            $("#AddQuesTitle").html("");
            $("#AddQuesTitle").html("Yes or No");
        }
        else {
            $("#jobdone").attr("QuesType", QuesType);
            $(".YesOrNoDiv").removeClass("hide");
            $("#AddQuesTitle").html("");
            $("#AddQuesTitle").html("Multiple Choice");
        }
    }
    else {
        $("#jobdone").attr("QuesType", QuesType);
        $(".YesOrNoDiv").removeClass("hide");
        $("#AddQuesTitle").html("");
        $("#AddQuesTitle").html("Multiple Choice");
    }
});
$(document).on("click", ".addjobquestion", function () {
    $("#jobtextarea").val('');
    $("#jobdone").attr("question", "addjobque");
});
$(document).on("click", "#jobdone", function () {
    var valueattr = $(this).attr("question");
    var QuestionID = $(this).attr("questionid");

    if (QuestionID == null || QuestionID == "" || QuestionID == undefined) {
        QuestionID = 0;
    }
    if (valueattr == "addjobque") {
        var addjobquestion = $("#jobtextarea").val();
        var QuesType = $(this).attr("QuesType");
        var length = $(".questionjobedit").find(".OpenQuesModal").length;
        $(".questionjobedit").append('<a href="#freetext_forquestion"  class="modal-trigger d-flex alignv paddingtb10px borderbottom1pxed avilablestartclass OpenQuesModal" QuesType="Edit" QuesTypeEdit=' + QuesType + ' length=' + length + ' addjobquestion=' + addjobquestion + '> <div class=" fg1 avilablestartclass "><span>' + addjobquestion + '</span></div><i class="material-icons c_black ">edit</i></a>');
    }
});
$(document).on("click", ".deletetempQues", function () {
    var Length = $(this).attr("length");
    $(".questionjobedit").find(".OpenQuesModal[length='" + Length + "']").remove();
});
$(document).on("click", ".BindBrandPages", function (e) {
    var Posts = "0";
    var FeedChannels = "1";
    var ParticipantTypeID = "15";
    get_SearchGrapevine("", Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
});
$(document).on("keyup", "#SearchBrandPages", function (e) {
    var Posts = "0";
    var FeedChannels = "1";
    var ParticipantTypeID = "15";
    var SearchString = $(this).val();
    if (SearchString.length > 2) {
        get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
    }
    e.stopImmediatePropagation();
});
$("#SearchBrandPage").scroll(function (e) {
    var windowheight = $("#SearchBrandPage").height();
    var documentheight = $("#SearchBrandPage").find(".modal-content").height();
    var scrolltop = $("#SearchBrandPage").scrollTop();
    var x = windowheight + scrolltop + 5;

    if (x == documentheight || x > documentheight) {
        $("body").addClass("bottomloader");
        var PageNo = $("#SearchBrandPage").find(".PageNo").last().attr("PageNo");
        PageNo = parseInt(PageNo) + 1;
        if (refreshsuggested == 0) {
            refreshsuggested = 1;
            var ParticipantTypeID = "15";
            get_SearchGrapevine($("#SearchBrandPages").val(), "0", "1", ParticipantTypeID, "0", "1", PageNo, "20");
        }
    }
});
function get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, ExFeedChannelParticipantTypeID, WhereOneCanPostOnly, PageNo, PageSize) {
    if (PageNo == undefined) {
        PageNo = "1";
    }
    if (PageSize == undefined) {
        PageSize = "20";
    }
    $http.get("/workplace/Getcrm_feed_search_grapevine?SearchString=" + SearchString + "&Posts=" + Posts + "&FeedChannels=" + FeedChannels + "&ParticipantTypeID=" + ParticipantTypeID + "&ExFeedChannelParticipantTypeID=" + ExFeedChannelParticipantTypeID + "&WhereOneCanPostOnly=" + WhereOneCanPostOnly + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {

        setTimeout(function () {
            SearchGrapevineResult = 1;
        }, 1000);
        if (ParticipantTypeID == "1") {
            if (PageNo == "1") {
                $scope.SearchFriends = response.data;
                CountLoad = 0;
            }
            else {
                if (response.data._Feed_Channel_List.length > 0) {
                    $scope.SearchFriends._Feed_Channel_List = $scope.SearchFriends._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                }
            }
            $scope.SearchGrapevine = "";
            $(".pageloader").removeClass("showloader");
        }
        else {
            if (PageNo == "1") {
                $scope.SearchGrapevine = response.data;

                CountLoad = 0;
            }
            else {

                if (response.data._Feed_Channel_List.length > 0) {
                    $scope.SearchGrapevine._Feed_Channel_List = $scope.SearchGrapevine._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                }

            }
            $scope.SearchFriends = "";
            refreshsuggested = 0;
            setTimeout(function () {
                if ($("#shortvideos").hasClass("open") || $("#UploadSpinVideo").attr("UploadTo") == "Story") {
                    $(".SelectFeedChannelForActivity").attr("spin", "spin");
                    $(".Cancel").attr("spin", "spin");
                }
            }, 1000);

            $(".pageloader").removeClass("showloader");
        }

    });

}

//End create Jobs

//Create Offer
$(document).on("click", ".BindOfferFields", function () {
    Getcrm_feed_ListTopic("3", "1", "0", "");
    crm_feed_ListingContractType();
    var Latitude = $("#Latitude").val();
    var Longitude = $("#Longitude").val();
    initializeMap(Latitude, Longitude);
});
$(document).on("change", "#OfferContractType", function () {
    //var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");

    var typelist = $("#OfferContractType option:selected").attr("jobtypeattr");
    var ListingContractTypeID = $("#OfferContractType option:selected").attr("listingcontracttypeid");
    if (typelist == "Free Item or Service" || typelist == "Free Shipping" || typelist == "Custom") {
        $(".OfferValueShowHide").addClass("hide");
        $(".OfferValueTextShowhide").removeClass("hide");
        if (typelist == "Custom") {
            $(".OfferValueTextShowhide").addClass("hide");
        }
    }
    else {
        if (typelist == "Percentage Off") {
            $(".RupeesShowHide").addClass("hide");
        }
        else {
            $(".RupeesShowHide").removeClass("hide");
            $(".OfferValueShowHide").removeClass("hide");
            $(".OfferValueTextShowhide").addClass("hide");
        }

    }


});

$(document).on("click", ".ChangeOfferSaleTypes", function () {
    var ChangeOfferSaleType = $(this).attr("changeoffersaletype");
    var value = $(this).attr("value");
    $("#RedeemOffer").val(ChangeOfferSaleType);
    $("#RedeemOffer").attr("Redeem", value);
    if (ChangeOfferSaleType == "In-Store Only") {
        $(".ReqWebsiteShowHide").addClass("hide");
        $(".OptionalWebsiteShowHide").removeClass("hide");
    }
    else if (ChangeOfferSaleType == "Online Only") {
        $(".ReqWebsiteShowHide").removeClass("hide");
        $(".OptionalWebsiteShowHide").addClass("hide");
    }
    else if (ChangeOfferSaleType == "In-Store and Online") {
        $(".ReqWebsiteShowHide").removeClass("hide");
        $(".OptionalWebsiteShowHide").addClass("hide");
    }
    M.updateTextFields();

});
$(document).on("change", ".SelectTopicCreate", function () {
    var FeedListTopicID = $(this).attr("FeedListTopicID");
    var FeedListTopic = $(this).attr("FeedListTopic");

    $("#OfferCategory").val(FeedListTopic);
    $("#OfferCategory").attr("FeedListTopicID", FeedListTopicID);
});
$(document).on("change", "#OfferPhoto", function () {
    var fileUpload = $(this).get(0);
    var files = fileUpload.files;
    $("#OfferPhotosrc").attr("src", URL.createObjectURL(files[0]));
});
$(document).on("click", "#Getcurrentlocation", function (e) {
    window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
    ode_get_current_location();
});
function ode_get_current_location() {
    var ContactID = $("#customer_applicant").val();
    $.ajax({
        type: "Post",
        url: "/workplace/ode_get_current_location",
        data: { WebsiteID: "9", ContactID: ContactID, FeedChannelID: "0" },
        async: false,
        success: function (response) {
            var Data = response[0];
            var Locality = Data.Locality;
            var LocalityID = Data.LocalityID;
            var CityID = Data.CityID;
            var City = Data.City;
            var Address = Data.Address;
            var latitude = Data.latitude;
            var longitude = Data.longitude;
            $("#LocationAutoComplete").attr("Latitude", latitude);
            $("#LocationAutoComplete").attr("Longitude", longitude);
            $("#LocationAutoComplete").val(Address);
            $("#CreateOfferMap").html(Address);
            initializeMap(latitude, longitude);
        },
        error: function (response) {
        }
    })
}
