

var FeedChannelID = "";
var ActivityTypeID = "";
var ActivityDescription = "";
var ActivityDetails = "";
var PaidActivity = "";
var Currency = "";
var ParticipationAmount = "";
var ScheduleDateTime = "";
var ExpiryDateTime = "";
var AllowMultipleAnswers = "";
var AddOptionbyOthers = "";
var FeedVisibilityID = "";
var VisibilityExceptFriendList = "";
var VisibilitySpecificFriendList = "";
var CustomFriendListID = "";
var ObjectSourceID = "";
var MemberContactID = "";
var Place = "";
var Latitude = "";
var Longitude = "";
var ActivityQuestion = "";
var GuestCanInvite = "";
var CohostsFeedChannelID = "";
var Attendees = "";
var activityID = "";
var TicketLink = "";
var OnlyAdminCanPost = "";
var PostToBeApprovedByAdmin = "";
var ContactId = "";
$(document).on("click", "#Setlocations", function () {
var Place = $("#LocationAutoComplete").val();
$("#GetNearPlace").html('<i class="material-icons vam">room</i> Tag Location at' + ' ' + Place);
})


$(document).on("click", ".CreateEvent", function () {
    var activitytypeid = $(this).attr("activitytypeid");
    var activitycategoryid = $(this).attr("activitycategoryid");
    var FeedActivityCategory = $(this).attr("feedactivitycategory");
    var FeedActivityCategorySMALLIconPath = $(this).attr("FeedActivityCategorySMALLIconPath");
    
    $(".selectedCategoryImg").attr("src", FeedActivityCategorySMALLIconPath)
    $(".selectedCategoryImg").attr("ActivityTypeiD", activitytypeid);
    $(".selecteCategoryName").html(FeedActivityCategory);
    
    $.ajax({
        type: "GET",
        url: "/workplace/crm_get_feed_activitiy_options",
        data: { activitytypeid: activitytypeid, activitycategoryid: activitycategoryid },
        async: false,
        success: function (response) {
           
            $("#AllLinks").html(" ");
            $("#EventTitle").html(" ");
            $("#LifeEventImages").attr("src", response[0].FeedActivityCategorySMALLIconPath);
            var OptonTitleHint = response[0].OptonTitleHint;
            $(".ExampleHint").html(OptonTitleHint);


            $.each(response, function (i) {
                $("#EventTitle").html(FeedActivityCategory);
                
                
                $("#AllLinks").append('<a class="linkactive center-align paddingtb10px borderbottom1pxed d-block c_black f20px bold_ex roboto OpenCreateForm" OptonTitleHint="' + response[i].OptonTitleHint + '" ActivityOption="' + response[i].ActivityOption + '"  FeedActivityCategoryIconPath="' + response[i].FeedActivityCategoryIconPath + '" OptionTitle="' + response[i].OptionTitle + '" OptonTitleHint="' + response[i].OptonTitleHint + '" PageInfoRequired="' + response[i].PageInfoRequired + '" PageTypeID=' + response[i].PageTypeID + ' PageHint="' + response[i].PageHint + '" FeedActivityCategorySMALLIconPath="' + response[i].FeedActivityCategorySMALLIconPath + '" FeedActivityCategoryImage="' + response[i].FeedActivityCategoryImage + '" Performance="' + response[i].Performance + '" FeedActivityTypeID="' + response[i].FeedActivityTypeID + '" FeedActivityCategoryID="' + response[i].FeedActivityCategoryID + '" FeedChannelParticipantTypeID="' + response[i].FeedChannelParticipantTypeID + '" FeedChannels="' + response[i].FeedChannels + '" OptionList="' + response[i].OptionList + '" posts="0">' + response[i].ActivityOption + '</a>');
                //get_feed_activity_options(ActivityTypeID, ActivityCategoryID);
            })
        }
    });

    

    $("#work_cratelife_myevent_userprofile").modal("open");
    
});

$(document).on("click", ".SaveStartDT", function () {
    var startdate = $("#setdate").val();
    $(".selecteddate").html(startdate);
    $("#life_eventStartDate_page").modal("close");
});

//function get_feed_activity_options(ActivityTypeID, ActivityCategoryID) {
//    $.ajax({
//        type: "GET",
//        url: "/workplace/crm_get_feed_activitiy_options",
//        data: { activitytypeid: activitytypeid, activitycategoryid: activitycategoryid },
//        async: false,
//        success: function (response) {

//        }
//    })
//}


$(document).on("click", "#SelectEventDate", function () {
var EventDate = $('#selectEventDate option:selected').val();
var EventMonth = $('#EventMonth option:selected').val();
var EventYear = $('#EventYear option:selected').val();
$("#EventDate").html(EventDate + ' ' + EventMonth + ' ' + EventYear);
});

$(document).on("click", ".OpenCreateForm", function () {
    $("#OptionCoverImag").hide()
    $("#relationshipcoverimag").hide();
    $("#XYZSlider").show();
    var currentdate = new window.Date();

    var Month = currentdate.getMonth();
    Month = month[Month];
    var Date = currentdate.getDate();
    if (Date < 10) {
        Date = "0" + Date;
    }
    var year = currentdate.getFullYear();
    var StartDate = Month + " " + Date + ", " + year;
var feedactivitycategoryimage = $(this).attr("feedactivitycategoryimage");
var feedactivitycategoryicon = $(this).attr("feedactivitycategoryicon");
var optiontitle = $(this).attr("optiontitle");
var pagehint = $(this).attr("pagehint");
var FeedChannelParticipantTypeID = $(this).attr("feedchannelparticipanttypeid");
var OptionList = $(this).attr("optionlist");
var FeedChannels = $(this).attr("feedchannels");
var posts = $(this).attr("posts");
    var FeedActivityCategorySMALLIconPath = $(this).attr("FeedActivityCategorySMALLIconPath");
    var feedactivitycategoryid = $(this).attr("FeedActivityCategoryID");
var ActivityOption = $(this).attr("ActivityOption");
    $("#SchoolType").html(" ");
    $(".selecteddate").html(StartDate);
if (feedactivitycategoryid == 26) {
var schools = OptionList.split(',');
var SchoolType1 = schools[0];
var SchoolType2 = schools[1];
    $("#SchoolType").append('<div class="d-flex alignv"> ' +
        '<div class= "mauto"> ' +
        '<div class="center-align black-text grey lighten-2 d-flex alignv brds10px padding5px10px"> ' +
        '<div class="select-in-box"> ' +
        '<a href="#!" class="select-in-trigger waves-effect waves-light black-text point-flex  f13px left-align mr5px"> ' +
        '<span class="black-text mr5px text-uppercase">Type of School/University</span> ' +
        '<div class="select-in-data fg1 bold6">University</div> ' +
        '<i class="material-icons-outlined f15px ml5px">expand_more</i> ' +
        '</a> ' +
        '<select class="wrap-in-element" title=""> ' +
                   '<option value="0">SELECT TYPE OF SCHOOL</option>' +
'<option value="' + SchoolType2 + '">' + SchoolType1 + '</option>' +
'<option value="' + SchoolType2 + '">' + SchoolType2 + '</option>' +
        '</select> ' +
        '</div> ' +
        '</div> ' +
        '</div> ' +
                                            '</div>');



        


//        $("#SchoolType").append('<select class= "browser-default wfc brds20px bged d-inline padding5px" id = "SelectCollegeTypes" > ' +
//'<option value="0">SELECT TYPE OF SCHOOL</option>' +
//'<option value="' + SchoolType2 + '">' + SchoolType1 + '</option>' +
//'<option value="' + SchoolType2 + '">' + SchoolType2 + '</option>' +
//'</select>');
}

    $("#ActivityOption").val("");
    $("#ActivityOption").val(ActivityOption);
    $("#OptionTitle").val(" ");
    $("#OptionTitle").val(optiontitle);
$("#Joboption").val(optiontitle);
$("#PageHint").html(" ");
if (pagehint == null || pagehint == " " || pagehint == undefined || pagehint == "") {

}
else if (feedactivitycategoryid == "30" || feedactivitycategoryid == "28" ) {
    $("#PageHint").html('<a href="#!" class="c_black modal-trigger TravelAddress OpenMap"><i class="material-icons f10px">add</i>' + pagehint + '(required) </a>');
}
else {
    $("#PageHint").html('<a href="#searchAllgroupsfriends" PageName="_SearchFriends" class="c_black modal-trigger GetPages AddButtonHide"FeedChannelParticipantTypeID="' + FeedChannelParticipantTypeID + '" OptionList="' + OptionList + '" FeedChannels="' + FeedChannels + '" posts="' + posts + '"><i class="material-icons f10px">add</i>' + pagehint + '(required) </a>');
}

$("#OptionCoverImag").attr("src", feedactivitycategoryimage);
$("#OptionIcons").attr("src", FeedActivityCategorySMALLIconPath);
/*$("#OptionIcons").attr("src", response[0].FeedActivityCategorySMALLIconPath);*/
    $("#single_life_event_page").modal("open");
    $(".JobLocation").removeClass("hide");
    $(".ListFriends").removeClass("hide");

    if (feedactivitycategoryid == "28" || feedactivitycategoryid == "30") {
        $(".JobLocation").addClass("hide");
        
  }
    if (ActivityOption == "New Job" || ActivityOption == "Left Job" || feedactivitycategoryid == "26" || feedactivitycategoryid == "27") {
        $(".ListFriends").addClass("hide");
       
    }
});


$(document).on("click", ".privacyback", function () {
    var selectedprivacy = $(".ShareGroupPrivacyType:checked").val();
    var name = $(".ShareGroupPrivacyType[value=" + selectedprivacy + "]").attr("PName");
    $("#SelectedPrivacyType").html(name);
});

$(document).on("click", ".GetPartial", function () {
    var PageName = $(this).attr("PageName");
    $.ajax({
        type: "GET",
        url: "/workplace/ReturnPartial",
        data: { PageName: PageName },
        async: true,
        success: function (response) {
            
            $(".AppendPartial[PageName='" + PageName + "']").html(response);
            $("#ads-type_img").modal();
        }
    });
});


//$(document).on("click", ".searchAllgroups", function () {
//    var Posts = $(this).attr("posts");
//    var FeedChannels = $(this).attr("FeedChannels");
//    var ParticipantTypeID = $(this).attr("ParticipantTypeID");
//    $scope.ParticipantTypeID = ParticipantTypeID;
//    var Participant = $(this).attr("Participant");
//    $("#FilterGroupFriendByName").attr("posts", Posts);
//    $("#FilterGroupFriendByName").attr("FeedChannels", FeedChannels);

//    $("#FilterGroupFriendByName").val("");
//    $("#FilterGroupFriendByName").attr("ParticipantTypeID", ParticipantTypeID);
//    get_SearchGrapevine("", Posts, FeedChannels, ParticipantTypeID, "0", 1, "1", "20");
//});






$(document).on("click", ".SelectContributorsGroupType", function () {
FeedVisibilityID = $(this).attr("grouptypeid");
$("#SelectedPrivacyType").html($(this).attr("SelectContributorsGroupType"));
if (FeedVisibilityID == null || FeedVisibilityID == "" || FeedVisibilityID == undefined) {
FeedVisibilityID = 4;
}
});
var TagPeoples = "";
var Referencefeedchannelid = "";
var TagPeop = [];
$(document).on("click", ".WorkTeamMembers", function () {
FeedVisibilityID = $(this).attr("grouptypeid");
TagPeoples = $(this).attr("profile_name");
TagPeop = TagPeop
});
$(document).on("click", ".GetPageDetails", function () {
var feedchannellogo = $(this).attr("feedchannellogo");
var feedchannelid = $(this).attr("feedchannelid");
var feedchanneltitle = $(this).attr("feedchanneltitle");
var participanttypeid = $(this).attr("participanttypeid");
var Joboption = $("#Joboption").val();
var OptionTile = $("#OptionTile").html();
Referencefeedchannelid = feedchannelid;
if (participanttypeid == 1) {
$("#Joboption").val(" ");
$("#Joboption").val(OptionTile + " " + "With" + " " + feedchanneltitle);
}
else {
$("#Joboption").val(" ");
$("#Joboption").val(OptionTile + " " + "At" + " " + feedchanneltitle);
}

if ("https://cdn.grapevine.work/grapevine.work" == feedchannellogo) { }
else {
$("#OptionCoverImag").attr("src", feedchannellogo);
}

var ButtonTitle = $(".GetPages").html();
ButtonTitle = ButtonTitle.replace("Add", "Change")
$(".GetPages").html(ButtonTitle);


$("#searchAllgroupsfriends").modal("close");
});
$(document).on("click", "#locationconfirm", function () {
var Place = $("#joblocation").val();

$("#selectedLocation").html(Place);

})
$(document).on("click", "#CreateEventFinally", function () {
FeedChannelID = $("#user_FeedChannelID").val();
ContactId = $("#customer_applicant").val();
Latitude = $("#Latitude").val();
Longitude = $("#Longitude").val();
Place = $("#user_address").val();
Currency = "`";
    var EventDate = $(".selecteddate").html();
    
    EventDate = EventDate.replace(",", "").split(" ");
    var endMonth = month.findIndex(x => x == EventDate[0]);
    endMonth = endMonth + 1;
    var endDate = EventDate[1];
    var endYear = EventDate[2];
    EventDate = endMonth + "-" + endDate + "-" + endYear;
ScheduleDateTime = EventDate;
ExpiryDateTime = EventDate;
ActivityTypeID = 3;
ActivityDescription = $("#Joboption").val();
ActivityDetails = $("#ActivityDetails").val();
insert_Feed_Event(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidActivity, Currency, ParticipationAmount, ScheduleDateTime, ExpiryDateTime, AllowMultipleAnswers, AddOptionbyOthers, FeedVisibilityID, VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, ObjectSourceID, MemberContactID, Place, Latitude, Longitude, ActivityQuestion, GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost, PostToBeApprovedByAdmin, Place, TagPeoples);
});

$(document).on("click", ".selecttitle", function () {
    var FeedChannelID = $(this).attr("feedchannelid");
    var feedchanneltitle = $(this).attr("FeedChannelTitle");
    var FeedchannelLogo = $(this).attr("FeedChannelLogo");
    var optiontitle = $("#OptionTitle").val();
    var ActivityOption = $("#ActivityOption").val();
    $(".GetPages").html(feedchanneltitle);
    $("#searchAllgroupsfriends").modal("close");
    $("#OptionCoverImag").attr("src", FeedchannelLogo);
    $("#OptionCoverImag").show();
    $("#XYZSlider").hide();

    if (ActivityOption == "New Job" || ActivityOption == "Left Job" || ActivityOption == " Start New") {
        $("#Joboption").val(optiontitle + " " + "at" +  " " + feedchanneltitle);
    }
    else if (ActivityOption == "Graduated") {
        $("#Joboption").val(optiontitle + " " + "from" + " " + feedchanneltitle);
    }
    else {
        $("#Joboption").val(optiontitle +" "+ feedchanneltitle);
    }
});

$(document).on("click", ".SaveLocation", function () {
    var optiontitle = $("#OptionTitle").val();
    var ActivityOption = $("#ActivityOption").val();
    var Latitude = $("#LocationAutoComplete").attr("Latitude");
    if (Latitude == undefined) {
        Latitude = $("#Latitude").val();
    }
    var Longitude = $("#LocationAutoComplete").attr("Longitude");
    if (Longitude == undefined) {
        Longitude = $("#Longitude").val();
    }
    var Place = $("#LocationAutoComplete").val();
    if (ActivityOption == "Moved" || ActivityOption == "Places I've Lived") {

        $("#Joboption").val(optiontitle + " " + "to" + " " + Place);
    }
  
    else if (ActivityOption == "Hometown") {

        $("#Joboption").val("Grew up in" + " " + Place);
    }
});

$(document).on("click", ".selectfriendtitle", function () {
    $(".gotoprofile").hide();
    var optiontitle = $("#OptionTitle").val();
    var ActivityOption = $("#ActivityOption").val();
    var ChannelID = $(this).attr("ChannelID");
    var feedchanneltitle = $(this).attr("FeedChannelTitle");
    var FeedchannelLogo = $(this).attr("FeedChannelLogo");
    
    
    var image = $("#user_imagee").val();
    $("#userimag").attr("src", image);
    $(".GetPages").html(feedchanneltitle);
    $("#searchAllgroupsfriends").modal("close");
    $("#partnerimag").attr("src", FeedchannelLogo);
    $("#relationshipcoverimag").show();
    $("#XYZSlider").hide();
    if (ActivityOption == "Marriage" || ActivityOption == "Engaged" || ActivityOption == " Start New") {
        $("#Joboption").val(optiontitle + " " + "to" + " " + feedchanneltitle);
    }
    else if (ActivityOption == "New Relationship") {
        $("#Joboption").val(optiontitle + " " + "with" + " " + feedchanneltitle);
    }
    
});

$(document).on("click", ".confirm_back", function () {
    $("#Close_life_eventStartDate_page").modal("open");
});

$(document).on("click", ".discard_post", function () {
    $("#single_life_event_page").modal("close");
    $("#Close_life_eventStartDate_page").modal("close");
});

$(document).on("click", ".continue_editing", function () {
    $("#Close_life_eventStartDate_page").modal("close");
});



function insert_Feed_Event(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidActivity, Currency, ParticipationAmount, ScheduleDateTime, ExpiryDateTime, AllowMultipleAnswers, AddOptionbyOthers, FeedVisibilityID, VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, ObjectSourceID, MemberContactID, Place, Latitude, Longitude, ActivityQuestion, GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost, PostToBeApprovedByAdmin, Place, TagPeoples) {
var ImagePath = "";
FeedID = "";
ActivityID = "";
var MemberContactID = "";
var members = "";
$('.WorkTeamMembers').each(function () {
if ($(this).prop('checked') == true) {
members = $(this).attr("contactid");

MemberContactID = MemberContactID + members + ",";
}
});


var fileUpload = $("#EventImages").get(0);
var files = fileUpload.files;
var fileData = new FormData();
var FileName = "";
if (files.length > 0) {
for (var i = 0; i < files.length; i++) {
FileName = files[i].name;
}

ImagePath = "UpdatePath";
}
else {

ImagePath = $("#OptionCoverImag").attr("src");


}

var joblocation = $("#selectedLocation").html();
if (joblocation == null || joblocation == "" || joblocation == undefined) {
joblocation = " ";
}
var SelectCollegeTypes = $('#SelectCollegeTypes :selected').val();
if (FeedVisibilityID == null || FeedVisibilityID == "" || FeedVisibilityID == undefined) {
FeedVisibilityID = 4;
}

var Experience = $("#ActivityDetails").val();
var school = SelectCollegeTypes;
$.ajax({
type: "GET",
url: "/workplace/crm_insert_feed_Activities_Event",
data: {
ActivityID: ActivityID,
FeedID: FeedID,
FeedChannelID: FeedChannelID,
ActivityTypeID: ActivityTypeID,
ActivityDescription: ActivityDescription,
ActivityDetails: ActivityDetails,
PaidActivity: PaidActivity,
Currency: Currency,
ParticipationAmount: ParticipationAmount,
ScheduleDateTime: ScheduleDateTime,
ExpiryDateTime: ExpiryDateTime,
AllowMultipleAnswers: AllowMultipleAnswers,
AddOptionbyOthers: AddOptionbyOthers,
FeedVisibilityID: FeedVisibilityID,
VisibilityExceptFriendList: VisibilityExceptFriendList,
VisibilitySpecificFriendList: VisibilitySpecificFriendList,
CustomFriendListID: CustomFriendListID, ActivityQuestion: ActivityQuestion,
CoHostsFeedChannelID: CohostsFeedChannelID,
GuestCanInviteFriends: GuestCanInvite, Attendees: Attendees, activityID: activityID,
TicketLink: TicketLink, OnlyAdminCanPost: OnlyAdminCanPost,
PostToBeApprovedByAdmin: PostToBeApprovedByAdmin,
IsPosted: 1,
Place: joblocation,
TagPeoples: TagPeoples,
ImagePath: ImagePath,
ReferenceFeedChannelID: Referencefeedchannelid,
OtherInformation: SelectCollegeTypes,
ImageName: FileName,
Experience: Experience,
school: SelectCollegeTypes,
MemberContactID: MemberContactID
},
async: false,
    success: function (response) {
        alert("Life Event Save");
        var FeedID = "";
        var ActivityID = "";
        response = response.split("-");
        FeedID = response[0];
        ActivityID = response[1];
        if (FeedID != "" && FeedID != undefined) {
            var LocalityID = GetLocalityID(Place);
            var PlaceID = GetPlaceID(Latitude, Longitude);
            var PlaceName = Place.split(",")[0] + Place.split(",")[1];
            Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, PlaceID, "0", PlaceName);
            uploadLiveEventFile(FeedID, ActivityID);
        }
    }
});



$(".modal").modal("close");
$("#work_cratelife_myevent_userprofile").modal("open");
}


//$(document).on("change", "#EventImages", function () {
//var tmppath = URL.createObjectURL(event.target.files[0]);
//$("#OptionCoverImag").attr('src', tmppath);
//});

//$(document).on("change", "#EventImages", function () {

//    var path = [];
//    var id = $(this).attr("id");
//    var file = input.files[0];
//    var mixedfile = file['type'].split("/");
//    var filetype = mixedfile[0];
//    if(filetype == "image"){
//        resizePhotos(this).then((response) => {
//            var fileUpload = $("#" + id).get(0);
//            var files = fileUpload.files;
//            $("#OptionCoverImag").attr("src", URL.createObjectURL(files[0]));
//        });
//        $("#OptionCoverImag").show();
//            $("#OptionCoverVedio").hide();
//        }
    
//});
$(document).on("change", "#EventImages", function () {
    ImgPreview(this);
});

function ImgPreview(input) {
    var path = [];
    var id = $("#EventImages").attr("id");
    var file = input.files[0];
    var mixedfile = file['type'].split("/");
    var filetype = mixedfile[0];
    if (filetype == "image") {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#" + id).get(0);
            var files = fileUpload.files;
            $("#OptionCoverImag").attr("src", URL.createObjectURL(files[0]));
        });
        $("#OptionCoverImag").show();
        $("#XYZSlider").hide();
    }
    else if (filetype == "vedio") {
        $("#vediohere").attr("src", URL.createObjectURL(files[0]));
       /* $("#vediohere")[0].load();*/
    }

}

function uploadLiveEventFile(FeedID, ActivityID) {
var CoverImages = $("#OptionCoverImag").attr('src');

var fileUpload = $("#EventImages").get(0);
var files = fileUpload.files;
var fileData = new FormData();
for (var i = 0; i < files.length; i++) {
fileData.append(files[i].name, files[i]);
}
if (files.length > 0) {

$.ajax({
cache: false,
type: "POST",
url: '/workplace/UploadFiles?FeedID=' + FeedID + '&type=0&ObjectSourceID=' + ObjectSourceID,
data: fileData,
processData: false,
contentType: false,
complete: function (response) {
var Res = response.responseJSON;

var Result = Res.split(",");
var FilePath = Result[0];
var FileName = Result[1];
UpdateEventImages("", "9", FilePath, FileName);
$.ajax({
type: "GET",
url: "/workplace/UpdatePollImageActivityTypeID",
data: { FeedObjectTypeID: "19", ActivityImagePath: "/" + FilePath + "/" + FileName, ActivityID: ActivityID, FeedID: FeedID },
async: false,
success: function () {
}

})

}
});
}
else {
$.ajax({
type: "GET",
url: "/workplace/UpdatePollImageActivityTypeID",
data: { FeedObjectTypeID: "19", ActivityImagePath: CoverImages, ActivityID: ActivityID, FeedID: FeedID },
async: false,
success: function () {}
})
}
}

function UpdateEventImages(ContactID, WebsiteID, FilePath, FileName) {
{
var type1 = 0;
var type2 = 0;
var fileUpload = $("#EventImages").get(0);
var files = fileUpload.files;
var fileData = new FormData();
for (var i = 0; i < files.length; i++) {
fileData.append(files[i].name, files[i]);
}
$.ajax({
url: "/workplace/SendFileToFTPByUser?FolderPath=" + FilePath + "&website_id=" + WebsiteID + "&FileName=" + FileName,
type: "POST",
contentType: false, 
processData: false, 
data: fileData,
success: function (result) {

},
error: function (err) {
}
});

}
}
function Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, PlaceID, CheckInFlag, PlaceName) {
$.ajax({
type: "GET",
url: "/workplace/crm_insert_feed_location",
data: { FeedID: FeedID, Longitude: Longitude, Latitude: Latitude, LocalityID: LocalityID, Place: Place, PlaceID: PlaceID, CheckInFlag: CheckInFlag, PlaceName: PlaceName },
async: false,
success: function (response) {
}
})
}



function GetLocalityID(Place) {
var LocalityID = "";
$.ajax({
type: "GET",
url: "https://www.oxyzenhomes.com/RentalApp/Property/FindLocalityCity",
data: { country: "", state: "", City: "", Locality: "", Pincode: "", address: Place },
async: false,
success: function (response) {
LocalityID = response.LocalityID;
}
});
return LocalityID;
}
function GetPlaceID(Latitude, Longitude) {
var PlaceID = "";
$.ajax({
type: "GET",
url: "/workplace/GetPlaceID",
data: { Latitude: Latitude, Longitude: Longitude, Place: "", FeedID: "", LocalityID: "", CheckInFlag: "1", PlaceName: "" },
async: false,
success: function (response) {
PlaceID = response;
}
});
return PlaceID;
}
var PeoplesInPos = 0;
function GetTagPeoplesInPost(SearchString, PageID, PageSize) {
$.ajax({
type: "GET",
url: "/workplace/GetTagPeoplesInPost",
data: { FeedChannelID: "0", PageID: PageID, PageSize: PageSize, SearchString: SearchString },
async: false,
success: function (response) {
$(".tagpeopleforpost").append(response);
}
});
$(".pageloader").removeClass("showloader");
}
$(document).on("keyup", "#FindFriendByNames", function () {
var SearchString = $("#FindFriendByNames").val();
PeoplesInPos = 1;
var PageID = 1;
var PageSize = 300;
if ($("#FindFriendByNames").val().length > 3) {
GetTagPeoplesInPost(SearchString, PageID, PageSize);
}


});
$(document).on("click", ".SearchFriendNames", function () {
var SearchString = $("#FindFriendByNames").val();
PeoplesInPos = 1;
var PageID = 1;
var PageSize = 20;
GetTagPeoplesInPost(SearchString, PageID, PageSize);

});
$(document).on("click", ".GetAllFriends", function () {
var SearchString = "";
var PageID = 1;
var PageSize = 20;
if (PeoplesInPos == 0) {
PeoplesInPos = 1;
GetTagPeoplesInPost(SearchString, PageID, PageSize);
}
});
$(document).on("click", ".userprofilepicture", function () {
FeedChannelID = $("#user_FeedChannelID").val();
//ContactId = $("#customer_applicant").val();
    var ContactId = urlParam("Contact_ID");
$.ajax({
type: "GET",
url: "/workplace/CheckLogInUser",
data: { ContactId: ContactId },
async: false,
success: function (response) {
if (response == 1) {
$("#profilepicture").modal("open");

}
}
});
});
$(document).on("click", ".userprofilecover", function () {
FeedChannelID = $("#user_FeedChannelID").val();
//ContactId = $("#customer_applicant").val();
    var ContactId = urlParam("Contact_ID");
$.ajax({
type: "GET",
url: "/workplace/CheckLogInUser",
data: { ContactId: ContactId },
async: false,
success: function (response) {
if (response == 1) {
    $("#coverpicture").modal("open");
}
}
});
});
$(document).on("click", ".sendLocation", function () {
var address = $(this).attr("address");
$("#selectedLocation").html(" ");
$("#selectedLocation").html(address);
});

$(document).on("change", "#UploadNewCoverPhoto", function () {

FeedChannelID = $("#user_FeedChannelID").val();
ContactId = $("#customer_applicant").val();

var ContactID = ContactId;
var WebsiteID = "9";
var checkstr = confirm('Are you sure to Update Cover Photo !');
if (checkstr == true) {

var fileUpload = $("#UploadNewCoverPhoto").get(0);
var files = fileUpload.files;
$(".newCoverPhoto").attr("src", URL.createObjectURL(files[0]));

UpdateCoverImage(ContactID, WebsiteID, "0");
}
else {
return false;
}


});

function UpdateCoverImage(ContactID, WebsiteID, type) {
{
var type1 = 0;
var type2 = 0;
var fileUpload = $("#UploadNewCoverPhoto").get(0);
var files = fileUpload.files;
$(".newCoverPhoto").attr("src", URL.createObjectURL(files[0]));
var fileData = new FormData();
for (var i = 0; i < files.length; i++) {
fileData.append(files[i].name, files[i]);
}
$.ajax({
url: "/workplace/UpdateCoverImagesss?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&type=" + type,
type: "POST",
contentType: false, 
processData: false, 
data: fileData,
success: function (result) {

var Response = result.split(",");
var FilePath = Response[0];
var FileName = Response[1];

FileUploader(ContactID, "7", FilePath, FileName);
FileUploader(ContactID, "9", FilePath, FileName);
},
error: function (err) {
}
});

}
}

function FileUploader(ContactID, WebsiteID, FilePath, FileName) {
{
var type1 = 0;
var type2 = 0;
var fileUpload = $("#UploadNewCoverPhoto").get(0);
var files = fileUpload.files;
var fileData = new FormData();
for (var i = 0; i < files.length; i++) {
fileData.append(files[i].name, files[i]);
}
$.ajax({
url: "/workplace/SendFileToFTPByUser?FolderPath=" + FilePath + "&website_id=" + WebsiteID + "&FileName=" + FileName,
type: "POST",
contentType: false, 
processData: false, 
data: fileData,
success: function (result) {

},
error: function (err) {
}
});

}
}

$(document).on("change", "#UpdateLoginProfile", function () {
FeedChannelID = $("#user_FeedChannelID").val();
ContactId = $("#customer_applicant").val();
var ContactID = ContactId;
var WebsiteID = "9";
var checkstr = confirm('Are you sure to Update Profile Picture !');
if (checkstr == true) {
var fileUpload = $("#UpdateLoginProfile").get(0);
var files = fileUpload.files;
$(".newProfilePic").attr("src", URL.createObjectURL(files[0]));
UpadteProfile(ContactID, WebsiteID, "0");
}
else {
return false;
}

});

function UpadteProfile(ContactID, WebsiteID, type) {
{
var type1 = 0;
var type2 = 0;
var fileUpload = $("#UpdateLoginProfile").get(0);
var files = fileUpload.files;
$(".newProfilePic").attr("src", URL.createObjectURL(files[0]));
var fileData = new FormData();
for (var i = 0; i < files.length; i++) {
fileData.append(files[i].name, files[i]);
}
$.ajax({
url: "/workplace/UpdateProfileImagess?ContactID=" + ContactID + "&WebsiteID=" + WebsiteID + "&type=" + type,
type: "POST",
contentType: false, 
processData: false, 
data: fileData,
success: function (result) {
var Response = result.split(",");
var FilePath = Response[0];
var FileName = Response[1];
FileUploader2(ContactID, "7", FilePath, FileName);
FileUploader2(ContactID, "9", FilePath, FileName);
},
error: function (err) {
}
});
}
}

function FileUploader2(ContactID, WebsiteID, FilePath, FileName) {
{
var type1 = 0;
var type2 = 0;
var fileUpload = $("#UpdateLoginProfile").get(0);
var files = fileUpload.files;
var fileData = new FormData();
for (var i = 0; i < files.length; i++) {
fileData.append(files[i].name, files[i]);
}
$.ajax({
url: "/workplace/SendFileToFTPByUser?FolderPath=" + FilePath + "&website_id=" + WebsiteID + "&FileName=" + FileName,
type: "POST",
contentType: false, 
processData: false, 
data: fileData,
success: function (result) {

},
error: function (err) {
}
});

}
}



$(document).on("click", ".goformusicpage", function () {
var client_id = '456db45781e14390847f9fc4dae378d7';
var redirect_uri = 'https://www.grapevine.work/workplace/Music';
if (location.host == 'https://www.grapevine.work') {
client_id = '456db45781e14390847f9fc4dae378d7';
redirect_uri = 'https://www.grapevine.work/workplace/Music';
}
else {
client_id = '456db45781e14390847f9fc4dae378d7';
redirect_uri = 'https://www.grapevine.work/workplace/Music';
}

window.location.href = 'https://accounts.spotify.com/authorize?client_id=456db45781e14390847f9fc4dae378d7' + '&response_type=token' + '&scope=user-library-read' + '&redirect_uri=' + encodeURIComponent(redirect_uri);
});


$(window).scroll(function (e) {

var windowheight = $(window).height();
var documentheight = $(document).height();
var scrolltop = $(window).scrollTop();
var x = windowheight + scrolltop + 5;
var PageSize = "5";
if (x == documentheight || x > documentheight) {
var FeedChannelParticipantTypeID = "7";
var grouptab = "Suggested";
var CommunityGroupTypeID = "0";
var AdminRoleOnly = "0";
var PageID = "1";

var SearchString = "";

GetUserSuggestedGroups(FeedChannelParticipantTypeID, grouptab, CommunityGroupTypeID, AdminRoleOnly, PageID, PageSize, SearchString);

}



});
var totalwidthele;

function rightscrollaction_end() {
$(".right_pagination").scroll(function () {
var right_pagination = $(this).attr("id")
scroll_rightload(right_pagination);
})
}

function scroll_rightload(loadbyid_right_pagination) {
 
var FeedChannelParticipantTypeID = "7";
var grouptab = "Suggested";
var CommunityGroupTypeID = "0";
var AdminRoleOnly = "0";
var PageID = "1";
var SearchString = "";
var PageSize = 300;
GetUserSuggestedGroups(FeedChannelParticipantTypeID, grouptab, CommunityGroupTypeID, AdminRoleOnly, PageID, PageSize, SearchString);
}
function GetUserSuggestedGroups(FeedChannelParticipantTypeID, grouptab, CommunityGroupTypeID, AdminRoleOnly, PageID, PageSize, SearchString) {
 

$.ajax({
type: "GET",
url: "/Home/Getcrm_get_feed_groups",
data: { FeedChannelParticipantTypeID: FeedChannelParticipantTypeID, grouptab: grouptab, CommunityGroupTypeID: CommunityGroupTypeID, AdminRoleOnly: AdminRoleOnly, PageID: PageID, PageSize: PageSize, SearchString: SearchString },
async: false,
success: function (response) {
$(".UserGroups").html(" ");
$(".UserGroups").append(response);

rightscrollaction_end();
}
});
}
$(document).on("click", ".OpenFriendProfilePage", function () {
    var ContactID = $(this).attr("contactid");
    var ChannelID = $(this).attr("ChannelID");
    var ParticipantTypeID = $(this).attr("participanttypeid")
    $('#gravine_browser2').modal("open");
    $("#gravine_browser_iframe_UserProfile").attr("src", " ");
    if (ParticipantTypeID == "1") {
        $("#gravine_browser_iframe_UserProfile").attr("src", "/workplace/User_Profile?Contact_ID=" + ContactID + "&FeedChannelID=" + ChannelID);
        $("body").css("overflow", "hidden");

        document.getElementById('gravine_browser_iframe_UserProfile').onload = function () {
            $("iframe[name=gravine_browser_iframe_UserProfile]").contents().find("#backtohomefromiframe").show();
            var backtohomefromiframe = $("iframe[name=gravine_browser_iframe_UserProfile]").contents().find("#backtohomefromiframe");

            $(backtohomefromiframe).click(function () {
                $('#gravine_browser2').modal("close");
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe_UserProfile").html("");
                $(".pageloader").removeClass("showloader");
                $("#gravine_browser_iframe_UserProfile").attr("src", " ");
            })
        };
    }
    else if (ParticipantTypeID == "7") {
        $("#gravine_browser_iframe_UserProfile").attr("src", "/workplace/Feeds_UserGroup?FeedChannelID=" + ChannelID + "&ObjectTypeID=0&ParticipantTypeID=" + ParticipantTypeID + "&FeedTypeID=0&SinglePage=SinglePage&backpage=" + window.location.href.replace(/&/g, "!"));
        $("body").css("overflow", "hidden");

        document.getElementById('gravine_browser_iframe_UserProfile').onload = function () {
            $("iframe[name=gravine_browser_iframe_UserProfile]").contents().find("#backtohomefromiframe").show();
            var backtohomefromiframe = $("iframe[name=gravine_browser_iframe_UserProfile]").contents().find("#backtohomefromiframe");

            $(backtohomefromiframe).click(function () {
                $('#gravine_browser2').modal("close");
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe_UserProfile").html("");
                $(".pageloader").removeClass("showloader");
                $("#gravine_browser_iframe_UserProfile").attr("src", " ");
            })
        };

    }
    else if (ParticipantTypeID == "9") {
        $("#gravine_browser_iframe_UserProfile").attr("src", "/workplace/Feeds_Groups?FeedChannelID=" + ChannelID + "&ObjectTypeID=0&ParticipantTypeID=" + ParticipantTypeID + "&FeedTypeID=0&SinglePage=SinglePage&backpage=" + window.location.href.replace(/&/g, "!"));
        $("body").css("overflow", "hidden");

        document.getElementById('gravine_browser_iframe_UserProfile').onload = function () {

            $("iframe[name=gravine_browser_iframe_UserProfile]").contents().find("#backtohomefromiframe").show();
            var backtohomefromiframe = $("iframe[name=gravine_browser_iframe_UserProfile]").contents().find("#backtohomefromiframe");

            $(backtohomefromiframe).click(function () {
                $('#gravine_browser2').modal("close");
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe_UserProfile").html("");
                $(".pageloader").removeClass("showloader");
                $("#gravine_browser_iframe_UserProfile").attr("src", " ");
            })
        };

    }
    else if (ParticipantTypeID == "15") {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();


        $("#gravine_browser_iframe_UserProfile").attr("src", "/workplace/SinglePageUser?FeedChannelID=" + ChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&UrlType=SinglePageUser&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");

        document.getElementById('gravine_browser_iframe_UserProfile').onload = function () {
            $(".pageloader").removeClass("showloader");
            $("iframe[name=gravine_browser_iframe_UserProfile]").contents().find("#discardpostingpostfromback").show();
            $("iframe[name=gravine_browser_iframe_UserProfile]").contents().find("#backtohome").show();
            $("iframe[name=gravine_browser_iframe_UserProfile]").contents().find("#backtohome").attr("from", "iframe");
            var backtohomefromiframe = $("iframe[name=gravine_browser_iframe_UserProfile]").contents().find("#gobackPageIframe");

            $(backtohomefromiframe).click(function () {
                $('#gravine_browser2').modal("close");
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe_UserProfile").html("");
                $(".pageloader").removeClass("showloader");
                $("#gravine_browser_iframe_UserProfile").attr("src", " ");
            });

        };

    }

});