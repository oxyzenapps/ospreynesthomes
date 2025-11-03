
$(document).on('click', '.EditAddress', function ()
{
var latitude = $(this).attr("latitude");
var Longitude = $(this).attr("Longitude");
initializeMap(latitude, Longitude)
});


$(document).on('click', '.GetAllSettingsPopData', function () {
    var ListingCategoryID = $("#CommonJobsPages").attr("feedlistcategoryid")
    if (ListingCategoryID == "3") {
        $.ajax({
            type: "GET",
            url: "/Home/Crm_Get_Sttings_Pops",
            data: {},
            async: false,
            success: function (response) {

                $(".VendorCountry").html(" ");
                $.each(response._Country, function (i) {
                    $(".VendorCountry").append(' <div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv modal-close SaveSettingCountry" Country="' + response._Country[i].Country + '" country_id="' + response._Country[i].country_id + '">' +
                        '<input type="radio" class="cr_input" name="dss">' +
                        '<div class="fg1">' + response._Country[i].Country + '</div>' +
                        '<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');

                });

                $(".selectVendorState").html(" ");
                $.each(response.State, function (i) {
                    $(".selectVendorState").append('<option value="' + response.State[i].State_Id + '">' + response.State[i].State_Name + '</option>');
                });


                $(".SelectVendorCity").html(" ");
                $.each(response._City, function (i) {
                    $(".SelectVendorCity").append('<option value="' + response._City[i].district_id + '">' + response._City[i].district_name + '</option>');
                });


                $(".selectVendorCurrency").html(" ");
                $(".selectVendorwarehouseCurrency").html(" ");
                $.each(response._Currencys, function (i) {

                    $(".selectVendorCurrency").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv modal-close">' +
                        '<input type="radio" class="cr_input SaveVendorCurrency" name="dss"currency="' + response._Currencys[i].currency + '" currencyid="' + response._Currencys[i].currencyid + '">' +
                        '<div class="fg1">' + response._Currencys[i].currency + '</div>' +
                        '<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');


                    $(".selectVendorwarehouseCurrency").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv modal-close">' +
                        '<input type="radio" class="cr_input AddVendorWarehouse" name="dss"currency="' + response._Currencys[i].currency + '" currencyid="' + response._Currencys[i].currencyid + '">' +
                        '<div class="fg1">' + response._Currencys[i].currency + '</div>' +
                        '<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');
                });


                $(".VendorFeedListDeliveryLimitID").html(" ");

                $(".WarehouseFeedListDeliveryLimitID").html(" ");
                $.each(response.DeliveryLimits, function (i) {
                    $(".VendorFeedListDeliveryLimitID").append('<option value="' + response.DeliveryLimits[i].FeedListDeliveryLimitID + '">' + response.DeliveryLimits[i].FeedListDeliveryLimit + '</option>');

                    $(".WarehouseFeedListDeliveryLimitID").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv modal-close">' +
                        '<input type="radio" class="cr_input WareHouseFeedListDeliveryLimitID" name="dss"FeedListDeliveryLimit="' + response.DeliveryLimits[i].FeedListDeliveryLimit + '" FeedListDeliveryLimitID="' + response.DeliveryLimits[i].FeedListDeliveryLimitID + '">' +
                        '<div class="fg1">' + response.DeliveryLimits[i].FeedListDeliveryLimit + '</div>' +
                        '<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');


                    $(".WarehouseFeedListDeliveryLimitID").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv modal-close">' +
                        '<input type="radio" class="cr_input WareHouseFeedListDeliveryLimitID" name="dss"FeedListDeliveryLimit="' + response.DeliveryLimits[i].FeedListDeliveryLimit + '" FeedListDeliveryLimitID="' + response.DeliveryLimits[i].FeedListDeliveryLimitID + '">' +
                        '<div class="fg1">' + response.DeliveryLimits[i].FeedListDeliveryLimit + '</div>' +
                        '<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');
                });

                $(".SelectDeliveryType").html(" ");
                $(".SelectwarehouseDeliveryType").html(" ");
                $(".SelectedDeliveryTypes").html(" ");
                $(".DeliveryResourceDeliveryType").html(" ");
                $(".RoutesDeliveryResourceDeliveryType").html(" ");
                $.each(response.DeliveryType, function (i) {
                    $(".SelectDeliveryType").append('<option value="' + response.DeliveryType[i].FeedListDeliveryTypeID + '">' + response.DeliveryType[i].FeedListDeliveryType + '</option>');

                    $(".SelectwarehouseDeliveryType").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv modal-close">' +
                        '<input type="radio" class="cr_input SavewarehouseDeliveryType" name="dss"FeedListDeliveryType="' + response.DeliveryType[i].FeedListDeliveryType + '" FeedListDeliveryTypeID="' + response.DeliveryType[i].FeedListDeliveryTypeID + '">' +
                        '<div class="fg1">' + response.DeliveryType[i].FeedListDeliveryType + '</div>' +
                        '<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');

                    $(".SelectedDeliveryTypes").append('<option value="' + response.DeliveryType[i].FeedListDeliveryTypeID + '">' + response.DeliveryType[i].FeedListDeliveryType + '</option>');
                    $(".DeliveryResourceDeliveryType").append('<option value="' + response.DeliveryType[i].FeedListDeliveryTypeID + '">' + response.DeliveryType[i].FeedListDeliveryType + '</option>');
                    $(".RoutesDeliveryResourceDeliveryType").append('<option value="' + response.DeliveryType[i].FeedListDeliveryTypeID + '">' + response.DeliveryType[i].FeedListDeliveryType + '</option>');


                });

                $(".SelectwarehouseUnits").html(" ");
                $(".SelectwarehouseUnitsAverage").html(" ");
                $(".SelectwarehouseUnitsPerroute").html(" ");
                $.each(response.unittype, function (i) {
                    $(".SelectwarehouseUnits").append('<option value="' + response.unittype[i].rowid + '">' + response.unittype[i].Unit_id + '</option>');

                    $(".SelectwarehouseUnitsAverage").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv ">' +
                        '<input type="radio" class="cr_input SelectwarehouseUnitsAverage" name="dss"rowid="' + response.unittype[i].rowid + '" Unit_id="' + response.unittype[i].Unit_id + '">' +
                        '<div class="fg1">' + response.unittype[i].Unit_id + '</div>' +
                        '<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');
                    $(".SelectwarehouseUnitsPerroute").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv ">' +
                        '<input type="radio" class="cr_input SelectwarehouseUnitsPerroute" name="dss"rowid="' + response.unittype[i].rowid + '" Unit_id="' + response.unittype[i].Unit_id + '">' +
                        '<div class="fg1">' + response.unittype[i].Unit_id + '</div>' +
                        '<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');

                });
            }
        });

    }
});
$(document).on("click", ".addjobquestion", function () {
$("#jobtextarea").val('');
$("#jobdone").attr("question", "addjobque");
var QuesFrom = $(this).attr("QuesFrom");
if (QuesFrom == "Dating") {
$("#jobdone").attr("question", "addDatingques");
}
});
$(document).on("click", ".editjobList", function (e) {
var ListingCategoryID = $(this).attr("ListingCategoryID")
var ListingByFeedChannelID = $(this).attr("listingbyfeedchannelid")
var FeedID = $(this).attr("FeedID");
var ListingID = $(this).attr("ListingID");
$.ajax({
url: "/workplace/GetSingleFeedData",
data: { ListingByFeedChannelID: ListingByFeedChannelID, ListingCategoryID: ListingCategoryID, ListingID: ListingID },
async: false,
success: function (Response) {
var feedchannelprofileimage = Response._BindJobListingValueUnit[0].FeedChannelID;
var feedchannelid = Response._BindJobListingValueUnit[0].FeedChannelID;
var feedchanneltitle = Response._BindJobListingValueUnit[0].FeedChannelTitle;
var listingtitle = Response._BindJobListingValueUnit[0].ListingTitle;
var listingdescription = Response._BindJobListingValueUnit[0].ListingDescription;
var place = Response._BindJobFeedIDTable2[0].Place;
var listingvaluefrom = Response._BindJobListingValueUnit[0].ListingValueFrom;
var listingvalueto = Response._BindJobListingValueUnit[0].ListingValueTo;
var listingcontracttype = Response._BindJobListingValueUnit[0].ListingContractType;
var listingvalueunit = Response._BindJobListingValueUnit[0].ListingValueUnit; 
var listingvalueunitid = Response._BindJobListingValueUnit[0].ListingValueUnitID;
var listingcategoryid = Response._BindJobListingValueUnit[0].ListingCategory;
var listingcategory = Response._BindJobListingValueUnit[0].ListingCategory;
var Latitude = Response._BindJobFeedIDTable2[0].Latitude;
var Longitude = Response._BindJobFeedIDTable2[0].Longitude;
var FeedId = Response._BindJobListingValueUnit[0].FeedID;
var listingid = Response._BindJobListingValueUnit[0].ListingID;
var FeedChannelDigitalContactID = "";
var ListingContractTypeId = Response._BindJobListingValueUnit[0].ListingContractTypeId;
var ListingTopicID = Response._TopicsList[0].ListingTopicID;
var FeedListTopic = Response._TopicsList[0].FeedListTopic;
var ScheduleDate = Response._BindJobListingValueUnit[0].ScheduleDateNormal;
var ExpiryDate = Response._BindJobListingValueUnit[0].ExpiryDateNormal;
var FeedObjectFilePath = Response._lOCATIONS[0].FeedObjectFilePath;
var SellerNote = Response._BindJobListingValueUnit[0].SellerNote;
var SellorNoteText = Response._BindJobListingValueUnit[0].CustomNvarchar1;
var SellorNoteValue = Response._BindJobListingValueUnit[0].CustomInt1;
var CancellationPolicy = Response._BindJobListingValueUnit[0].CancellationPolicy;
var Websitelink = Response._BindJobListingValueUnit[0].Websitelink;
var PromoCode = Response._BindJobListingValueUnit[0].PromoCode;


if (ListingCategoryID == "1") {
$("#craetejob_grapevine").modal("open");
$("#post").attr("FeedId", FeedId);
$("#post").attr("listingid", listingid);

$("#jobtit").text(listingtitle);
$("#jobtit").attr("value", listingtitle);
$("#jobtit").val(listingtitle);
$(".JobtitleShowHide").addClass("hide");
$(".JobtitleShowHideValue").removeClass("hide");

$("#TopicListForJobs").attr("feedlisttopicid", ListingTopicID);
$("#TopicListForJobs").html(FeedListTopic);
$(".JobCategoryShowHide").addClass("hide");
$(".JobCategoryShowHideValue").removeClass("hide");

$("#sallrytypespan").attr("unitid", listingvalueunitid);
$("#sallrytypespan").text(listingvalueunit);
$("#sallrytypespan").val(listingvalueunitid);
$(".salarytypeShowHide").addClass("hide");
$(".salarytypeShowHideValue").removeClass("hide");

$("#jonem").attr("FeedChannelDigitalContactID", FeedChannelDigitalContactID);

$("#jobtypespan").attr("ListingContractTypeId", ListingContractTypeId);
$("#jobtypespan").attr("value", listingcontracttype);
$("#jobtypespan").val(listingcontracttype);
$("#jobtypespan").text(listingcontracttype);
$(".JobtypeShowHide").addClass("hide");
$(".JobtypeShowHideValue").removeClass("hide");


$("#LocationAutoComplete").val(place);
$("#post").attr("name", listingcategoryid);
$("#bindmodelortimeline").attr("imageforjob", feedchannelprofileimage);
$("#bindmodelortimeline").attr("feedchannelid", feedchannelid);
$("#bindmodelortimeline").attr("feedchanneltitle", feedchanneltitle);
$("#bindmodelortimeline").text(feedchanneltitle);

$("#JobDescription").val(listingdescription);
$("#jobloc").text(place);
$("#jobloc").val(place);
$("#jobloc").attr("value", place);
$("#jobloc").attr("Latitude", Latitude);
$("#jobloc").attr("Longitude", Longitude);
$("#LocationAutoComplete").attr("Latitude", Latitude);
$("#LocationAutoComplete").attr("Longitude", Longitude);
$(".JobLocShowHide").addClass("hide");
$(".JobLocShowHideValue").removeClass("hide");

$("#post").attr("feedchannelid", feedchannelid);
$("#sallfrom").attr("value", listingvaluefrom);
$("#sallfrom").text(listingvaluefrom);
$("#sallto").attr("value", listingvalueto);
$("#sallto").text(listingvalueto);
$("#listingcontracttype").text(listingcontracttype);

$("#JobBanner").attr("src", FeedObjectFilePath);

$("#LocationAutoComplete").attr("latitude", Latitude);
$("#LocationAutoComplete").attr("longitude", Longitude);
$("#LocationAutoComplete").attr("address", place);
$('#post').attr('id', 'postjobedit');
$("#postjobedit").attr("ListingID", listingid);
$("#postjobedit").attr("FeedID", FeedID);
$("#SetTeamTitles").html($(this).attr("feedchanneltitle"))
$("#SetTeamTitles").attr("listingbyfeedchannelid", $(this).attr("listingbyfeedchannelid"))

$("#JobScheduleDate").val(ScheduleDate);
$("#JobScheduleDate").attr("value", ScheduleDate);
$("#JobExpiryStatus").prop("checked", true);
$("#JobExpiryDate").val(ExpiryDate);
$("#JobExpiryDate").attr("value", ExpiryDate);
$("#JobExpiryDate").removeClass("hide");
$("#confirmemail").attr("ModeType", "Edit");

if ($(Response._BindJobFeedIDTable4).length > 0) {
var count = 0;
$.each(Response._BindJobFeedIDTable4, function (i) {
var FeedChannelDigitalContactID = this.FeedChannelDigitalContactID;
var name = this.name;
if (count == 0) {
FeedChannelID = FeedChannelDigitalContactID;
}
else {
FeedChannelID = FeedChannelID + "," + FeedChannelDigitalContactID;
}
if (count == 0) {
FriendName = name;
}
else {
FriendName = FriendName + "," + name;
}
count = count + 1;
});

$("#jonem").attr("value", FeedChannelID);
$("#jonem").text(FriendName);
$("#jonem").html(FriendName)
$(".AddEmailShowhide").addClass("hide");
$(".AddEmailShoeHideValue").removeClass("hide");
}
$(".questionjobedit").html("");
if ($(Response._BindJobFeedIDTable1).length > 0) {
var count = 0;
$.each(Response._BindJobFeedIDTable1, function (i) {

var addjobquestion = this.QuestionText;
var FeedChannelId = this.FeedChannelID;
var QuesType = this.QuestionReplyTypeID;
if (QuesType == "0") {
QuesType = "FreeText";
}
else if (QuesType == "1") {
QuesType = "YesorNo";
}
else if (QuesType == "2") {
QuesType = "MultipleChoice";
}
var length = this.QuestionID;
$(".questionjobedit").append('<a href="#addquestiontype_createjob_grapevine"class="modal-trigger d-flex alignv paddingtb10px borderbottom1pxed avilablestartclass OpenQuesModal" QuesType="Edit" QuesTypeEdit=' + QuesType + ' length=' + length + ' addjobquestion=' + addjobquestion + '> <div class="c_light_black fg1 avilablestartclass "><span>' + addjobquestion + '</span></div><i class="material-icons c_black ">edit</i></a>');

});
}
}
else if (ListingCategoryID == "2") {

$("#SaveOffers").attr("ListingID", listingid);
$("#SaveOffers").attr("FeedId", FeedID);
$("#SaveOffers").attr("Mode", "Edit");
$("#SaveOffers").attr("feedchannelid", feedchannelid);

$("#createofferfield").modal("open");
$(".offerTitle").val(listingtitle);
$("#OfferTyp2").attr("listingcontracttypeid", ListingContractTypeId);
$("#OfferTyp2").html(listingcontracttype);
if (ListingContractTypeId == "15" || ListingContractTypeId == "14") {
$(".OfferValueShowHide").removeClass("hide");
}
else {
$(".OfferValueShowHide").addClass("hide");
}
if (SellerNote != "" && SellerNote != undefined) {
var SellerNotevalue = "";
SellerNote = SellerNote.split(":");
SellerNotevalue = SellerNote[0];
if (SellerNotevalue == "1") {
$(".ReqWebsiteShowHide").addClass("hide");
$(".OptionalWebsiteShowHide").removeClass("hide");
}
else if (SellerNotevalue == "2" || SellerNotevalue == "3") {
$(".ReqWebsiteShowHide").removeClass("hide");
$(".OptionalWebsiteShowHide").addClass("hide");
}

}
$("#OfferValueText").val(SellorNoteText);
$(".OfferUseType[value='" + SellorNoteValue + "']").prop("checked", true);
$("#SelectedOfferImages").attr("src", FeedObjectFilePath);
$("#OfferPlace").html(place);
$("#LocationAutoComplete").val(place);
$("#LocationAutoComplete").attr("Latitude", Latitude);
$("#LocationAutoComplete").attr("Longitude", Longitude);
$("#AddionalOfferInfo").val(listingdescription);
$(".questionjobedit").html("");
if ($(Response._BindJobFeedIDTable1).length > 0) {
var count = 0;
$.each(Response._BindJobFeedIDTable1, function (i) {

var addjobquestion = this.QuestionText;
var FeedChannelId = this.FeedChannelID;
var QuesType = this.QuestionReplyTypeID;
if (QuesType == "0") {
QuesType = "FreeText";
}
else if (QuesType == "1") {
QuesType = "YesorNo";
}
else if (QuesType == "2") {
QuesType = "MultipleChoice";
}
var length = this.QuestionID;
$(".questionjobedit").append('<a href="#addquestiontype_createjob_grapevine"class="modal-trigger d-flex alignv paddingtb10px borderbottom1pxed avilablestartclass OpenQuesModal" QuesType="Edit" QuesTypeEdit=' + QuesType + ' length=' + length + ' addjobquestion=' + addjobquestion + '> <div class="c_light_black fg1 avilablestartclass "><span>' + addjobquestion + '</span></div><i class="material-icons c_black ">edit</i></a>');

});
}
$("#TermsandConditons").val(CancellationPolicy);
$("#AddwebsiteOptional").val(Websitelink);
$("#Addwebsite").val(Websitelink);
$("#Promocode").val(PromoCode);
$("#OfferScheduleDate").val(ScheduleDate);
$("#OfferExpiryDate").val(ExpiryDate);
$("#OfferExpiryStatus").prop("checked", true);
$("#OfferExpiryDate").removeClass("hide");
$("#OfferValueFrom").val(listingvaluefrom);
$("#OfferValueTo").val(listingvalueto);
}
else if (ListingCategoryID == "9") {
$("#SaveDating").attr("ListingID", listingid);
$("#SaveDating").attr("FeedId", FeedID);
$("#SaveDating").attr("Mode", "Edit");
$("#SaveDating").attr("feedchannelid", feedchannelid);
$("#createdating_grapevine").modal("open");

$("#DatingTitle").val(listingtitle);
$("#DatingDescription").val(listingdescription);


$(".DatingContractTypeShowHide").addClass("hide")
$(".DatingContractTypeValueShowHide").removeClass("hide")
$("#DatingContractType").attr("ListingContractTypeID", ListingContractTypeId);
$("#DatingContractType").html(listingcontracttype);

$(".DatingPlaceShowHide").addClass("hide")
$(".DatingPlaceValueShowHide").removeClass("hide")
$("#DatingPlace").html(place);
$("#LocationAutoComplete").val(place);
$("#LocationAutoComplete").attr("Latitude", Latitude);
$("#LocationAutoComplete").attr("Longitude", Longitude);

$("#SelectedDatingImages").attr("src", FeedObjectFilePath);

$("#questionDatingedit").html("");
if ($(Response._BindJobFeedIDTable1).length > 0) {
var count = 0;
$.each(Response._BindJobFeedIDTable1, function (i) {

var addjobquestion = this.QuestionText;
var FeedChannelId = this.FeedChannelID;
var QuesType = this.QuestionReplyTypeID;
if (QuesType == "0") {
QuesType = "FreeText";
}
else if (QuesType == "1") {
QuesType = "YesorNo";
}
else if (QuesType == "2") {
QuesType = "MultipleChoice";
}
var length = this.QuestionID;
$("#questionDatingedit").append('<a href="#addquestiontype_createjob_grapevine"class="modal-trigger d-flex alignv paddingtb10px borderbottom1pxed avilablestartclass OpenQuesModal" QuesType="Edit" QuesTypeEdit=' + QuesType + ' length=' + length + ' addjobquestion=' + addjobquestion + '> <div class="c_light_black fg1 avilablestartclass "><span>' + addjobquestion + '</span></div><i class="material-icons c_black ">edit</i></a>');

});
}
var MyGenderID = Response._Dating[0].MyGenderID;
var MyOrientationIDList = Response._Dating[0].MyOrientationIDList;
var MyRelationshipPreferenceIDList = Response._Dating[0].MyRelationshipPreferenceIDList;
var OtherCanSeeMyAge = Response._Dating[0].OtherCanSeeMyAge;
var OtherCanSeeMyDistance = Response._Dating[0].OtherCanSeeMyDistance;
var HideMyProfile = Response._Dating[0].HideMyProfile;
var MyAnthemFeedID = Response._Dating[0].MyAnthemFeedID;
var LookingForGenderID = Response._Dating[0].LookingForGenderID;
var LooingForDistanceInKm = Response._Dating[0].LooingForDistanceInKm;
var LookingforAgeFrom = Response._Dating[0].LookingforAgeFrom;
var LookingForAgeTo = Response._Dating[0].LookingForAgeTo;
var GenderDescription = Response._Dating[0].GenderDescription;
var ShowGenderOnProfile = Response._Dating[0].ShowGenderOnProfile;
var OrientationDescription = Response._Dating[0].OrientationDescription;
var ShowOrientationOnProfile = Response._Dating[0].ShowOrientationOnProfile;
var RelationshipPreferenceDescription = Response._Dating[0].RelationshipPreferenceDescription;
var ShowRelationshipPreferenceOnProfile = Response._Dating[0].ShowRelationshipPreferenceOnProfile;
var ListingTopicsID = Response._Dating[0].ListingTopicsID;
$(".genderAboutMeShowHide").addClass("hide");
$(".genderAboutMeValueShowHide").removeClass("hide");
$(".genderAboutMeValue").html(MyGenderID);
$(".genderAboutMe[GenderID='" + MyGenderID + "']").prop("checked", true);


if (ShowGenderOnProfile == "True") {
$("#ShowGenderOnProfile").prop("checked", true);
}
else {
$("#ShowGenderOnProfile").prop("checked", false);
}
if (ShowOrientationOnProfile == "True") {
$("#ShowOrientationOnProfile").prop("checked", true);
}
else {
$("#ShowOrientationOnProfile").prop("checked", false);
}
if (ShowRelationshipPreferenceOnProfile == "True") {
$("#ShowRelationshipPreferenceOnProfile").prop("checked", true);
}
else {
$("#ShowRelationshipPreferenceOnProfile").prop("checked", false);
}
$("#GenderDescription").val(GenderDescription);
$("#OrientationDescription").val(OrientationDescription);
$("#RelationshipPreferenceDescription").val(RelationshipPreferenceDescription);

if (OtherCanSeeMyAge == "True") {
$("#OtherCanSeeMyAge").prop("checked", true);
}
else {
$("#OtherCanSeeMyAge").prop("checked", false);
}
if (OtherCanSeeMyDistance == "True") {
$("#OtherCanSeeMyDistance").prop("checked", true);
}
else {
$("#OtherCanSeeMyDistance").prop("checked", false);
}
if (HideMyProfile == "True") {
$("#HideMyProfile").prop("checked", true);
}
else {
$("#HideMyProfile").prop("checked", false);
}
$(".GenderlookingForShowHide").addClass("hide");
$(".GenderlookingForValueShowHide").removeClass("hide");
$(".GenderlookingForValue").html(MyGenderID);
$(".lookingForGender[GenderID='" + LookingForGenderID + "']").prop("checked", true);
$("#DistanceLeverShowhide").prop("checked", true);
$(".DistanceLeverShowhide").removeClass("hide");
$("#AgeLeverShowhide").prop("checked", true);
$(".AgeLeverShowhide").removeClass("hide");
$("#LooingForDistanceInKm").val(LooingForDistanceInKm);
$("#LooingForDistanceInKm").attr("value",LooingForDistanceInKm);
$("#LookingforAgeFrom").val(LookingforAgeFrom);
$("#LookingforAgeFrom").attr("value", LookingforAgeFrom);
$("#LookingForAgeTo").val(LookingForAgeTo);
$("#LookingForAgeTo").attr("value", LookingForAgeTo);
MyRelationshipPreferenceIDList = MyRelationshipPreferenceIDList.split(",");
for (var i = 0; i <= MyRelationshipPreferenceIDList.length; i++) {
$(".RelationPrefAboutMe[GenderID='" + MyRelationshipPreferenceIDList[i] + "']").prop("checked", true);

}
$(".RelationshipAboutMeValueShowHide").removeClass("hide");
$(".RelationshipAboutMeShowHide").addClass("hide");
$(".RelationshipAboutMeValue").html(MyRelationshipPreferenceIDList);

MyOrientationIDList = MyOrientationIDList.split(",");
for (var i = 0; i <= MyOrientationIDList.length; i++) {
$(".genderOrientationAboutMe[OrientatonID='" + MyOrientationIDList[i] + "']").prop("checked", true);

}
$(".orientationAboutMeValueShowHide").removeClass("hide");
$(".orientationAboutMeShowHide").addClass("hide");
$(".orientationAboutMeValue").html(MyOrientationIDList);

ScheduleDate = ScheduleDate.split(" ");
$("#DatingScheduleDate").val(ScheduleDate[0]);
ExpiryDate = ExpiryDate.split(" ");
$("#DatingExpireDate").val(ExpiryDate[0]);
$("#DatingsExpiryStatus").prop("checked", true);
$("#DatingExpireDate").removeClass("hide");
}
e.stopImmediatePropagation();

}
});
});
$(document).on("click", ".lookingForGender", function () {
var GenderID = $(".lookingForGender:checked").attr("GenderID");
var Gender = $(".lookingForGender:checked").attr("Gender");
$(".GenderlookingForShowHide").addClass("hide");
$(".GenderlookingForValueShowHide").removeClass("hide");

$(".GenderlookingForValue").attr("GenderID", GenderID);
$(".GenderlookingForValue").text(Gender);
$(".GenderlookingForValue").html(Gender);
});

$(document).on("click", "#Save_genderAboutMe", function () {
var GenderID = $(".genderAboutMe:checked").attr("GenderID");
var Gender = $(".genderAboutMe:checked").attr("Gender");
$(".genderAboutMeShowHide").addClass("hide");
$(".genderAboutMeValueShowHide").removeClass("hide");

$(".genderAboutMeValue").attr("GenderID", GenderID);
$(".genderAboutMeValue").text(Gender);
$(".genderAboutMeValue").html(Gender);
});
$(document).on("click", "#Save_RelationPrefAboutMe", function () {
var GenderID = "";
var Gender = "";
$(".RelationPrefAboutMe").each(function () {
if ($(this).prop("checked") == true) {
if (GenderID == "") {
GenderID = $(this).attr("GenderID");
}
else {
GenderID = GenderID + "," + $(this).attr("GenderID");
}
if (Gender == "") {
Gender = $(this).attr("Gender");
}
else {
Gender = Gender + "," + $(this).attr("Gender");
}
$(".RelationshipAboutMeShowHide").addClass("hide");
$(".RelationshipAboutMeValueShowHide").removeClass("hide");
}
});

$(".RelationshipAboutMeValue").attr("GenderID", GenderID);
$(".RelationshipAboutMeValue").text(Gender);
$(".RelationshipAboutMeValue").html(Gender);
});

$(document).on("click", "#Save_genderOrientationAboutMe", function () {
var OrientatonID = "";
var Orientation = "";
$(".genderOrientationAboutMe").each(function () {
if ($(this).prop("checked") == true) {
if (OrientatonID == "") {
OrientatonID = $(this).attr("OrientatonID");
}
else {
OrientatonID = OrientatonID + "," + $(this).attr("OrientatonID");
}
if (Orientation == "") {
Orientation = $(this).attr("Orientation");
}
else {
Orientation = Orientation + "," + $(this).attr("Orientation");
}
$(".orientationAboutMeShowHide").addClass("hide");
$(".orientationAboutMeValueShowHide").removeClass("hide");
}
});

$(".orientationAboutMeValue").attr("OrientatonID", OrientatonID);
$(".orientationAboutMeValue").text(Orientation);
$(".orientationAboutMeValue").html(Orientation);
});
function GetTodayDate() {
var tdate = new Date();
var dd = tdate.getDate(); 
var MM = tdate.getMonth(); 
var yyyy = tdate.getFullYear(); 
var currentDate = yyyy + "-" + (MM + 1) + "-" + dd;

return currentDate;
}
$(document).on("click", ".dateprofile_aboutme", function () {
var Path = $("#SelectedDatingImages").attr("src");
if (Path == "/workplace_resfile/images/jobbanner.jpg") {
M.toast({ html: "Select Profile Picture." }, 1000);
}
else {
$("#dateprofile_aboutme").modal("open");
}
});
$(document).on("click", "#SaveDating", function () {
var Mode = $(this).attr("Mode");
var ListingId = "0";
var FeedID = "0";
var FeedChannelID = $("#selectedGroupPagesandWorkTeams").attr("feedchannel_id");

if (Mode == "Edit") {
ListingId = $(this).attr("ListingID");
FeedID = $(this).attr("FeedID");
FeedChannelID = $(this).attr("feedchannelid");
}

var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
var ListingTitle = $("#DatingTitle").val();
var ListingHeadline = "";
var ListingDescription = $("#DatingDescription").val();
var ResponseContactFeedChannelID = $("#selectedGroupPagesandWorkTeams").attr("feedchannel_id");
var insertmode = "0";
var ListingTopicsIDList = "1003";
var ActionButtonID = "0";
var listingcontracttypeid = $("#DatingContractType").attr("ListingContractTypeID");
var ListingValueFrom = "0";
var ListingValueTo = "0";

var SellerNote = "";
var CustomInt1 = "";
var CustomNvarchar1 = "";
var Addwebsite = "";
var QuestionText = "";
if (Mode == "Edit") {
var ScheduleDate = $("#DatingScheduleDate").val();
ScheduleDate = ScheduleDate.replace("/", " ");
ScheduleDate = ScheduleDate.replace("/", " ");
ScheduleDate = ScheduleDate.split(" ");
ScheduleDate = ScheduleDate[2] + "-" + ScheduleDate[0] + "-" + ScheduleDate[1];

var ExpiryDate = $("#DatingExpireDate").val();
ExpiryDate = ExpiryDate.replace("/", " ");
ExpiryDate = ExpiryDate.replace("/", " ");
ExpiryDate = ExpiryDate.split(" ");
ExpiryDate = ExpiryDate[2] + "-" + ExpiryDate[0] + "-" + ExpiryDate[1];
}
else {
var ScheduleDate = $("#DatingScheduleDate").val();
if (ScheduleDate == "") {
ScheduleDate = GetTodayDate();
}
else {
ScheduleDate = ScheduleDate.replace(",", "");
ScheduleDate = ScheduleDate.split(" ");
var index = jQuery.inArray(ScheduleDate[0].trim(), month);
index = index + 1;
if (index < 10) {
index = "0" + (index);
}
ScheduleDate = ScheduleDate[2] + "-" + index + "-" + ScheduleDate[1];
}
 

var ExpiryDate = $("#DatingExpireDate").val();
ExpiryDate = ExpiryDate.replace(",", "");
ExpiryDate = ExpiryDate.split(" ");
var index = jQuery.inArray(ExpiryDate[0].trim(), month);
index = index + 1;
if (index < 10) {
index = "0" + (index);
}
ExpiryDate = ExpiryDate[2] + "-" + index + "-" + ExpiryDate[1];
}
var Expires = 0;

var Latitude = $("#LocationAutoComplete").attr("Latitude");
if (Latitude == undefined) {
Latitude = $("#Latitude").val();
}
var Longitude = $("#LocationAutoComplete").attr("Longitude");
if (Longitude == undefined) {
Longitude = $("#Longitude").val();
}
var Place = $("#LocationAutoComplete").val();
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
var IsPosted = "0";
if ($("#DatingsExpiryStatus").prop("checked") == true) {
Expires = 1;
}
else {
Expires = 0;

}
if (Expires == 0) {
ExpiryDate = "";
}
Place = $("#LocationAutoComplete").val();

var MyGenderID = $(".genderAboutMeValue").attr("GenderID");
var MyOrientationIDList = $(".orientationAboutMeValue").attr("OrientatonID");
var MyRelationshipPreferenceIDList = $(".RelationshipAboutMeValue").attr("GenderID");
var OtherCanSeeMyAge = "0";
var OtherCanSeeMyDistance = "0";
var HideMyProfile = "0";

if ($("#OtherCanSeeMyAge").prop("checked") == true) {
OtherCanSeeMyAge = "1";
}
else {
OtherCanSeeMyAge = "0";

}
if ($("#OtherCanSeeMyDistance").prop("checked") == true) {
OtherCanSeeMyDistance = "1";
}
else {
OtherCanSeeMyDistance = "0";

}
if ($("#HideMyProfile").prop("checked") == true) {
HideMyProfile = "1";
}
else {
HideMyProfile = "0";
}
var GenderDescription = $("#GenderDescription").val();
var OrientationDescription = $("#OrientationDescription").val();
var RelationshipPreferenceDescription = $("#RelationshipPreferenceDescription").val();
var ShowGenderOnProfile = "0";
var ShowOrientationOnProfile = "0";
var ShowRelationshipPreferenceOnProfile = "0";
if ($("#ShowGenderOnProfile").prop("checked") == true) {
ShowGenderOnProfile = "1";
}
else {
ShowGenderOnProfile = "0";
}
if ($("#ShowOrientationOnProfile").prop("checked") == true) {
ShowOrientationOnProfile = "1";
}
else {
ShowOrientationOnProfile = "0";
}
if ($("#ShowRelationshipPreferenceOnProfile").prop("checked") == true) {
ShowRelationshipPreferenceOnProfile = "1";
}
else {
ShowRelationshipPreferenceOnProfile = "0";
}

var LookingForGenderID = $(".GenderlookingForValue").attr("GenderID");
var LooingForDistanceInKm = $("#LooingForDistanceInKm").attr("value");
if (LooingForDistanceInKm == "0" || LooingForDistanceInKm == undefined) {
LooingForDistanceInKm = "0";
}
var LookingforAgeFrom = $("#LookingforAgeFrom").attr("value");
var LookingForAgeTo = $("#LookingForAgeTo").attr("value");
var LookingForRelationshipPreferenceIDList = $(".RelationPrelookingForValue").attr("GenderID");
var LookingForGlobalSearch = $("#globaldatingShowme").prop("checked");
if (LookingForGlobalSearch == true) {
LookingForGlobalSearch = "1";
LooingForDistanceInKm = "0";
}
else {
LookingForGlobalSearch = "0";
}
if (LooingForDistanceInKm == "0" || LooingForDistanceInKm == undefined) {
LooingForDistanceInKm = "0";
LookingForGlobalSearch = "1";
}
var DiscoveryDistanceInKm = $("#DatingDistanceKmDiscovery").val();
var DiscoveryAgeFrom = $("#DatingAgeFromDiscovery").val();
var DiscoveryAgeTo = $("#DatingAgeToDiscovery").val();
var DiscoveryGlobalSearch = $("#globaldatingDiscovery").prop("checked");
if (DiscoveryGlobalSearch == true) {
DiscoveryGlobalSearch = "1";
DiscoveryDistanceInKm = "0";
}
else {
DiscoveryGlobalSearch = "0";
}
if (DiscoveryDistanceInKm == "0" || DiscoveryDistanceInKm == undefined) {
DiscoveryDistanceInKm = "0";
DiscoveryGlobalSearch = "1";
}
if (FeedChannelID == "" || FeedChannelID == null || FeedChannelID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (ListingCategoryID == "" || ListingCategoryID == null || ListingCategoryID == undefined) {
alert("Please Select Category");
return false;
}
else if (ListingDescription == "" || ListingDescription == null || ListingDescription == undefined) {
alert("Please Aditional Informations");
return false;
}
else if (listingcontracttypeid == "" || listingcontracttypeid == null || listingcontracttypeid == undefined) {
alert("Please Offer Type");
return false;
}
else {
$.ajax({
type: "POST",
url: "/workplace/SaveDating",
data: {
ListingId: ListingId, ProfileForFeedChannelID:"0", FeedID: FeedID, FeedChannelID: FeedChannelID, ListingCategoryID: ListingCategoryID, ListingTitle: ListingTitle, ListingDescription: ListingDescription,
ResponseContactFeedChannelID: ResponseContactFeedChannelID, insertmode: insertmode, listingcontracttypeid: listingcontracttypeid, ActionButtonID: ActionButtonID,
QuestionText: QuestionText, ExpiryDate: ExpiryDate, Expires: Expires, ScheduleDate: ScheduleDate, ListingTopicsIDList: ListingTopicsIDList, Longitude: Longitude,
Latitude: Latitude, LocalityID: LocalityID, Place: Place, place_id: place_id, CheckInFlag: CheckInFlag, PlaceName: PlaceName, IsPosted: IsPosted,
MyGenderID: MyGenderID, MyOrientationIDList: MyOrientationIDList, MyRelationshipPreferenceIDList: MyRelationshipPreferenceIDList, OtherCanSeeMyAge: OtherCanSeeMyAge,
OtherCanSeeMyDistance: OtherCanSeeMyDistance, HideMyProfile: HideMyProfile, LookingForGenderID: LookingForGenderID, LooingForDistanceInKm: LooingForDistanceInKm,
LookingforAgeFrom: LookingforAgeFrom, LookingForAgeTo: LookingForAgeTo, GenderDescription: GenderDescription, ShowGenderOnProfile: ShowGenderOnProfile,
OrientationDescription: OrientationDescription, ShowOrientationOnProfile: ShowOrientationOnProfile, RelationshipPreferenceDescription: RelationshipPreferenceDescription,
ShowRelationshipPreferenceOnProfile: ShowRelationshipPreferenceOnProfile, LookingForGlobalSearch: LookingForGlobalSearch, DiscoveryDistanceInKm: DiscoveryDistanceInKm,
DiscoveryAgeFrom: DiscoveryAgeFrom, DiscoveryAgeTo: DiscoveryAgeTo, DiscoveryGlobalSearch: DiscoveryGlobalSearch
},
async: false,
beforeSend: function () {
},
success: function (response) {
if (response.ListingId != null && response.FeedID != null) {
var ListingId = response.ListingId;
if ($("#questionDatingedit").find(".OpenQuesModal").length > 0) {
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
M.toast({ html: "Dating Saved." }, 1000);
$("#createdating_grapevine").modal("close");
$("#dateprofile_aboutme").modal("close");
$("#dateprofile_lookingfor").modal("close");
UpdateDatingPic(response.FeedID, ListingId);
}
else {
M.toast({ html: "Something Went Wrong." }, 1000);
}


},
error: function (data) {
alert("Something Went Wrong...");

}
});
}
});

function getplaceId(Latitude, Longitude, Place, FeedID, LocalityID, CheckInFlag, PlaceName) {
var Place_ID = "";
$.ajax({
type: "POST",
url: "/workplace/GetPlaceID",
data: { Latitude: Latitude, Longitude: Longitude, Place: Place, FeedID: FeedID, LocalityID: LocalityID, CheckInFlag: CheckInFlag, PlaceName: PlaceName },
async: false,
beforeSend: function () {
},
success: function (response) {
Place_ID = response;
},
error: function (data) {
alert("Something Went Wrong...");
}
});
return Place_ID;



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

function UpdateDatingPic(FeedID, ListingId) {
var fileUpload = $("#DatingImages").get(0);
var FeedObjectFilePath = $(this).prev().attr("src");
var FileName = "";
var files = fileUpload.files;
if (window.FormData !== undefined) {

var fileUpload = $("#DatingImages").get(0);
var files = fileUpload.files;
var fileData = new FormData();

for (var i = 0; i < files.length; i++) {
fileData.append(files[i].name, files[i]);

FileName = files[i].name;
}
$.ajax({
url: "/workplace/SendFileToFTPByUser?FolderPath=" + FeedID + "&website_id=9&FileName=" + FileName,
type: "POST",
contentType: false, 
processData: false,
data: fileData,
success: function (result) {
$.ajax({
cache: false,
type: "POST",
url: '/workplace/UploadJobImages?FeedID=' + FeedID + '&type=1&ObjectSourceID=2&ListingId=' + ListingId,
data: fileData,
processData: false,
contentType: false,
complete: function (data) {
}
});
},
error: function (err) {
}
});
}

}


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
},
error: function (data) {
alert("Something Went Wrong...");
}
});

}
$(document).on("change", "#DatingImages", function () {
    resizePhotos(this).then((response) => {
        var tmppath = URL.createObjectURL($("#DatingImages").get(0).files[0]);
        $("#SelectedDatingImages").attr('src', tmppath);
    });
});

function GetDateAndTime(Value, WeekName, Type) {

Value = Value.replace(WeekName, "").replace(/,/g, "").trim();

Value = Value.split(" ");
//22-08-2020 09:00:00
//0: "8/15/2020"
//1: "8:30:00"
//2: "AM"
if (Type == "Date") {
var index = full_month.findIndex(x => x == Value[0]);
var monthname = month[index];
Value = monthname + " " + Value[1] + ", " + Value[2];
}
else {
Value = Value[3] + " " + Value[4];

}
return Value;

}


$(document).on('click', '.OpenNewAdd_Pop', function ()
{
window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
$.ajax({
type: "GET",
url: "/workplace/GetCurrentLocationProgram",
data: {},
async: false,
success: function (response) {
$(".OpenNewAdd_Pop").attr("latitude", response[0].latitude);
$(".OpenNewAdd_Pop").attr("longitude", response[0].longitude);
$("#AddressNickName").val(response[0].LocationMode)
var arr = response[0].Address.split(',');
$("#address1").val(arr[0]);
$("#address2").val(arr[1] + arr[2]);
var length = parseInt(arr.length) - 2;
var pincode = arr[length];
var pincode = pincode.replace(/[^0-9]/g, '');
$("#pincode").val(pincode);
$("#RWA_Society").attr("latitude", Latitude);
$("#RWA_Society").attr("longitude", Longitude);
$("#City").attr("localityid", response[0].LocalityID);
$("#City").attr("district_id", response[0].CityID);
if (response[0].locality_name == null || response[0].locality_name == "" || response[0].locality_name == 0) {
$("#City").val(response[0].district_name);
}
else
{
$("#City").val(response[0].locality_name + "," + response[0].district_name);
}
 

$("#RWA_Society").attr("latitude", response[0].latitude);
$("#RWA_Society").attr("longitude", response[0].longitude);
M.textareaAutoResize($('#address1'));
M.updateTextFields();
initializeMap(parseFloat(response[0].latitude), parseFloat(response[0].longitude))
 
}
});
});
$(document).on('click', '.EditAddress', function ()
{
var latitude = $(this).attr("latitude");
var Longitude = $(this).attr("Longitude");

initializeMap(latitude, Longitude)
});



function initializeMap(lat, long)
{

var mapOptions = {
zoom: 14,
center: new google.maps.LatLng(lat, long),
mapTypeId: google.maps.MapTypeId.ROADMAP,
radius: 1500,

};
setTimeout(function () {

map = new google.maps.Map(document.getElementById('LocationShowMap'),
mapOptions);

$('<div/>').addClass('centerMarker').appendTo(map.getDiv())
.click(function () {
var that = $(this);
if (!that.data('win')) {
that.data('win', new google.maps.InfoWindow({
content: 'this is the center'
}));
that.data('win').bindTo('position', map, 'center');
}
that.data('win').open(map);
});
map = new google.maps.Map(document.getElementById('mapPagePartialMap'),
mapOptions);

$('<div/>').addClass('centerMarker').appendTo(map.getDiv())
.click(function () {
var that = $(this);
if (!that.data('win')) {
that.data('win', new google.maps.InfoWindow({
content: 'this is the center'
}));
that.data('win').bindTo('position', map, 'center');
}
that.data('win').open(map);
});
}, 3000)

}


$(document).on('click', '.GetAllSettingsPopData', function ()
{
$.ajax({
type: "GET",
url: "/Home/Crm_Get_Sttings_Pops",
data: {},
async: false,
success: function (response)
{

$(".VendorCountry").html(" ");
$.each(response._Country, function (i)
{
$(".VendorCountry").append(' <div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv modal-close SaveSettingCountry" Country="' + response._Country[i].Country + '" country_id="' + response._Country[i].country_id + '">' +
'<input type="radio" class="cr_input" name="dss">'+
'<div class="fg1">' + response._Country[i].Country + '</div>' +
 '<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');

});

$(".selectVendorState").html(" ");
$.each(response.State, function (i)
{
$(".selectVendorState").append('<option value="' + response.State[i].State_Id + '">' + response.State[i].State_Name + '</option>');
});


$(".SelectVendorCity").html(" ");
$.each(response._City, function (i) {
$(".SelectVendorCity").append('<option value="' + response._City[i].district_id + '">' + response._City[i].district_name + '</option>');
});


$(".selectVendorCurrency").html(" ");
$(".selectVendorwarehouseCurrency").html(" ");
$.each(response._Currencys, function (i)
{
$(".selectVendorCurrency").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv modal-close">' +
'<input type="radio" class="cr_input SaveVendorCurrency" name="dss"currency="' + response._Currencys[i].currency + '" currencyid="' + response._Currencys[i].currencyid + '">' +
'<div class="fg1">' + response._Currencys[i].currency + '</div>' +
'<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');


$(".selectVendorwarehouseCurrency").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv modal-close">' +
 '<input type="radio" class="cr_input AddVendorWarehouse" name="dss"currency="' + response._Currencys[i].currency + '" currencyid="' + response._Currencys[i].currencyid + '">' +
 '<div class="fg1">' + response._Currencys[i].currency + '</div>' +
 '<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');
 });


$(".VendorFeedListDeliveryLimitID").html(" ");

$(".WarehouseFeedListDeliveryLimitID").html(" "); 
$.each(response.DeliveryLimits, function (i)
{
$(".VendorFeedListDeliveryLimitID").append('<option value="' + response.DeliveryLimits[i].FeedListDeliveryLimitID + '">' + response.DeliveryLimits[i].FeedListDeliveryLimit + '</option>');

$(".WarehouseFeedListDeliveryLimitID").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv modal-close">'+
'<input type="radio" class="cr_input WareHouseFeedListDeliveryLimitID" name="dss"FeedListDeliveryLimit="' + response.DeliveryLimits[i].FeedListDeliveryLimit + '" FeedListDeliveryLimitID="' + response.DeliveryLimits[i].FeedListDeliveryLimitID + '">' +
'<div class="fg1">'+ response.DeliveryLimits[i].FeedListDeliveryLimit + '</div>'+
'<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>'); 


$(".WarehouseFeedListDeliveryLimitID").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv modal-close">'+
'<input type="radio" class="cr_input WareHouseFeedListDeliveryLimitID" name="dss"FeedListDeliveryLimit="' + response.DeliveryLimits[i].FeedListDeliveryLimit + '" FeedListDeliveryLimitID="' + response.DeliveryLimits[i].FeedListDeliveryLimitID + '">' +
'<div class="fg1">'+ response.DeliveryLimits[i].FeedListDeliveryLimit + '</div>'+
'<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>'); 
 });

$(".SelectDeliveryType").html(" ");
$(".SelectwarehouseDeliveryType").html(" ");
$(".SelectedDeliveryTypes").html(" ");
$(".DeliveryResourceDeliveryType").html(" ");
$.each(response.DeliveryType, function (i)
{
$(".SelectDeliveryType").append('<option value="' + response.DeliveryType[i].FeedListDeliveryTypeID + '">' + response.DeliveryType[i].FeedListDeliveryType + '</option>');

$(".SelectwarehouseDeliveryType").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv modal-close">' +
'<input type="radio" class="cr_input SavewarehouseDeliveryType" name="dss"FeedListDeliveryType="' + response.DeliveryType[i].FeedListDeliveryType + '" FeedListDeliveryTypeID="' + response.DeliveryType[i].FeedListDeliveryTypeID + '">' +
'<div class="fg1">' + response.DeliveryType[i].FeedListDeliveryType + '</div>' +
'<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');

$(".SelectedDeliveryTypes").append('<option value="' + response.DeliveryType[i].FeedListDeliveryTypeID + '">' + response.DeliveryType[i].FeedListDeliveryType + '</option>');
$(".DeliveryResourceDeliveryType").append('<option value="' + response.DeliveryType[i].FeedListDeliveryTypeID + '">' + response.DeliveryType[i].FeedListDeliveryType + '</option>');
});

$(".SelectwarehouseUnits").html(" ");
$(".SelectwarehouseUnitsAverage").html(" ");
$(".SelectwarehouseUnitsPerroute").html(" ");
$.each(response.unittype, function (i)
{
$(".SelectwarehouseUnits").append('<option value="' + response.unittype[i].rowid + '">' + response.unittype[i].Unit_id + '</option>');

$(".SelectwarehouseUnitsAverage").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv ">' +
'<input type="radio" class="cr_input SelectwarehouseUnitsAverage" name="dss"rowid="' + response.unittype[i].rowid + '" Unit_id="' + response.unittype[i].Unit_id + '">' +
'<div class="fg1">' + response.unittype[i].Unit_id + '</div>' +
'<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');
$(".SelectwarehouseUnitsPerroute").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv ">' +
'<input type="radio" class="cr_input SelectwarehouseUnitsPerroute" name="dss"rowid="' + response.unittype[i].rowid + '" Unit_id="' + response.unittype[i].Unit_id + '">' +
'<div class="fg1">' + response.unittype[i].Unit_id + '</div>' +
'<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');

});





}
});
});

$(document).on('click', '.WareHouseFeedListDeliveryLimitID', function ()
{
$("#VendorWarehouseDeliveryLimits").attr("feedlistdeliverylimitid",$(this).attr("feedlistdeliverylimitid"));
$("#VendorWarehouseDeliveryLimits").html($(this).attr("feedlistdeliverylimit"));


$("#ListingDeliveryLimits").attr("feedlistdeliverylimitid", $(this).attr("feedlistdeliverylimitid"));
$("#ListingDeliveryLimits").html($(this).attr("feedlistdeliverylimit"));

$("#DeliveryLimitsTopics").attr("feedlistdeliverylimitid", $(this).attr("feedlistdeliverylimitid"));
$("#DeliveryLimitsTopics").html($(this).attr("feedlistdeliverylimit"))



});

$(document).on('click', '.SavewarehouseDeliveryType', function () {

var FeedListDeliveryTypeID = $(this).attr("feedlistdeliverytypeid");
var FeedListDeliveryType = $(this).attr("feedlistdeliverytype");
$("#VendorWareHouseDeliveyType").attr("FeedListDeliveryTypeID", $(this).attr("feedlistdeliverytypeid"));
$("#VendorWareHouseDeliveyType").html($(this).attr("feedlistdeliverytype"));
$("#ListingDeliveyType").attr("FeedListDeliveryTypeID", $(this).attr("feedlistdeliverytypeid"));
$("#ListingDeliveyType").html($(this).attr("feedlistdeliverytype"));
$("#DeliveryTypeTopics").attr("FeedListDeliveryTypeID", FeedListDeliveryTypeID);
$("#DeliveryTypeTopics").html(FeedListDeliveryType);
});

$(document).on('click', '.AddVendorWarehouse', function () {

var selectVendorCurrency = $(this).attr("currencyid");
var selectVendorCurrencytext = $(this).attr("currency");

$("#VendorWareHouseCurrency").attr("Currency", selectVendorCurrency);
$("#VendorWareHouseCurrency").html(selectVendorCurrencytext);

});


$(document).on('click', '.SaveAverageDeliveryWeight', function () {
var SaveAverageDeliveryWeight = $("#SaveAverageDeliveryWeightPop").val();
var SelectwarehouseUnitsId = $(".SelectwarehouseUnitsAverage:checked").attr("rowid"); 
var SelectwarehouseUnitsName = $(".SelectwarehouseUnitsAverage:checked").attr("unit_id");

$("#VendorWareHouseDeliveryWeight").attr("AverageDeliveryWeight", SaveAverageDeliveryWeight);
$("#VendorWareHouseDeliveryWeight").attr("AverageDeliveryWeightID", SelectwarehouseUnitsId);

$(".GetAverageDeliveryWeight").attr("averagedeliveryweight", SaveAverageDeliveryWeight);
$(".GetAverageDeliveryWeight").attr("averagedeliveryweightid", SelectwarehouseUnitsId);


$("#VendorWareHouseDeliveryWeight").html(SaveAverageDeliveryWeight + " " + SelectwarehouseUnitsName);




});

$(document).on('click', '.SaveMaximumWeightPerroute', function () {
var MaximumWeightPerroute = $("#SaveMaximumWeightPerroutePop").val();
var MaximumWeightPerrouteUnitID = $(".SelectwarehouseUnitsPerroute:checked").attr("rowid");
var MaximumWeightPerrouteName = $(".SelectwarehouseUnitsPerroute:checked").attr("unit_id");

$("#VendorWarehouseDeliveryWeightPerRoute").attr("MaximumWeightPerroute", MaximumWeightPerroute);
$("#VendorWarehouseDeliveryWeightPerRoute").attr("MaximumWeightPerrouteUnitID", MaximumWeightPerrouteUnitID);

$(".GetMaximumWeightPerroute").attr("maximumweightperroute", MaximumWeightPerroute);
$(".GetMaximumWeightPerroute").attr("maximumweightperrouteunitid", MaximumWeightPerrouteUnitID);

$("#VendorWarehouseDeliveryWeightPerRoute").html(MaximumWeightPerroute + " " + MaximumWeightPerrouteName);
});



$(document).on('click', '#VendorCountryID', function ()
{
var countryid = $(this).attr("countryid");
$('.SaveSettingCountry[country_id="' + countryid + '"]').find("input").prop("checked", true);
 
});


$(document).on('click', '.GetAllStateName', function ()
{
var state_id = $(this).attr("stateid");
var country_id = $("#VendorCountryID").attr("countryid");
$.ajax({
type: "GET",
url: "/Home/Get_State",
data: { country_id: country_id },
async: false,
success: function (response) {
$(".selectVendorState").html(" ");
$.each(response, function (i) {
$(".selectVendorState").append('<div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv modal-close SaveVendorState" State_Id="' + response[i].State_Id + '">' +
 '<input type="radio" class="cr_input" name="dss" State_Name="' + response[i].State_Name + '" State_Id="' + response[i].State_Id + '">' +
 '<div class="fg1">' + response[i].State_Name + '</div>' +
 '<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');


});
$('.SaveVendorState[state_id="' + state_id + '"]').find("input").prop("checked", true);
}
})
});



$(document).on('click', '.GetAllCity', function ()
{
var cityid = $(this).attr("cityid");
var country_id = $("#VendorCountryID").attr("countryid");
var state_id = $("#VendorPriceStateID").attr("stateid");
$.ajax({
type: "GET",
url: "/Home/GetCityName",
data: { country_id: country_id, state_id: state_id },
async: false,
success: function (response) {
$(".SelectVendorCity").html(" ");
$.each(response, function (i)
{
$(".SelectVendorCity").append(' <div class="padding10px borderbottom1pxed d-flex-im black-text bold4 waves-effect cr_toggle alignv alignv modal-close SaveVendorCity" district_id="' + response[i].district_id + '" district_name="' + response[i].district_name + '">' +
 '<input type="radio" class="cr_input" name="dss">' +
 '<div class="fg1">' + response[i].district_name + '</div>' +
'<div class="cr_active"><i class="material-icons blue-text vam">check</i></div></div>');
});
$('.SaveVendorCity[district_id="' + cityid + '"]').find("input").prop("checked", true);
}
})
});

$(document).on('click', '.GetCurrencyPop', function ()
{
var currencyid = $(this).attr("currency");
$('.SaveVendorCurrency[currency="' + currencyid + '"]').prop("checked", true);

$('.AddVendorWarehouse[currencyid="' + currencyid + '"]').prop("checked", true);



});


$(document).on('click', '.GetDeliveryLimits', function ()
{
var feedlistdeliverylimitid = $(this).attr("feedlistdeliverylimitid");
$('.VendorFeedListDeliveryLimitID[feedlistdeliverylimitid="' + feedlistdeliverylimitid + '"]').prop("checked", true);
$('.WareHouseFeedListDeliveryLimitID[feedlistdeliverylimitid="' + feedlistdeliverylimitid + '"]').prop("checked", true);

});

$(document).on('click', '.GetDeliveryType', function ()
{
var feedlistdeliverytypeid = $(this).attr("feedlistdeliverytypeid");
$('.SaveDeliveryType[feedlistdeliverytypeid="' + feedlistdeliverytypeid + '"]').prop("checked", true);

});

$(document).on('click', '.GEtPrimaryDeliveryType', function ()
{
var feedlistdeliverytypeid = $(this).attr("feedlistdeliverytypeid");
$('.SavewarehouseDeliveryType[feedlistdeliverytypeid="' + feedlistdeliverytypeid + '"]').prop("checked", true);

});


$(document).on('click', '.GetAverageDeliveryWeight', function () {
var averagedeliveryweight = $(this).attr("averagedeliveryweight");
var averagedeliveryweightid = $(this).attr("averagedeliveryweightid");
$("#SaveAverageDeliveryWeightPop").val(averagedeliveryweight);

$('.SelectwarehouseUnitsAverage[rowid="' + averagedeliveryweightid + '"]').prop("checked", true);

});


$(document).on('click', '.GetMaximumWeightPerroute', function () {
var maximumweightperroute = $(this).attr("maximumweightperroute");
var maximumweightperrouteunitid = $(this).attr("maximumweightperrouteunitid");
$("#SaveMaximumWeightPerroutePop").val(maximumweightperroute);

$('.SelectwarehouseUnitsPerroute[rowid="' + maximumweightperrouteunitid + '"]').prop("checked", true);

});

$(document).on('click', '.GetopticsTopicsPop', function ()
{
var feedlistdeliverylimitid=$(this).attr("feedlistdeliverylimitid");

var feedlistdeliverytypeid=$(this).attr("feedlistdeliverytypeid");

var deliveryrangeinkm=$(this).attr("deliveryrangeinkm");
var schedulerbaseddelivery=$(this).attr("schedulerbaseddelivery");
var deliverylimit=$(this).attr("deliverylimit");
var deliverytype=$(this).attr("deliverytype");

$("#DeliveryLimitsTopics").attr("feedlistdeliverylimitid",feedlistdeliverylimitid);


$("#DeliveryLimitsTopics").html(deliverylimit);

$("#DeliveryRangeTopics").val(deliveryrangeinkm);

$("#DeliveryTypeTopics").attr("feedlistdeliverytypeid", feedlistdeliverytypeid);
$("#DeliveryTypeTopics").html(deliverytype);



if (schedulerbaseddelivery == "False")
{

} else
{
$("#SchedulerBasedDeliveryTopics").attr("checked", "checked");
}



});

$(document).on('click', '#DeliveryLimitsTopics', function () {
var feedlistdeliverylimitid = $(this).attr("feedlistdeliverylimitid");


$('.WareHouseFeedListDeliveryLimitID[feedlistdeliverylimitid="' + feedlistdeliverylimitid + '"]').prop("checked", true);

});
$(document).on('click', '#DeliveryLimitsTopics', function () {
var feedlistdeliverylimitid = $(this).attr("feedlistdeliverylimitid");


$('.WareHouseFeedListDeliveryLimitID[feedlistdeliverylimitid="' + feedlistdeliverylimitid + '"]').prop("checked", true);

});

$(document).on('click', '#DeliveryTypeTopics', function () {
var feedlistdeliverytypeid = $(this).attr("feedlistdeliverytypeid");
$('.SavewarehouseDeliveryType[feedlistdeliverytypeid="' + feedlistdeliverytypeid + '"]').prop("checked", true);

});

$(document).on('click', '.discountpop', function () {
var discount = $(this).attr("discount");
var discounttype = $(this).attr("discounttype");
$("#VendorDiscount").val(discount);
$('.DiscountTypes option[value="' + discounttype + '"]').attr("selected", "selected");


});




$(document).on('click', '.SelectedWarehousename', function ()
{
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
var WarehouseName = $(this).attr("warehousename");
$(".Getallvendorwarehouse").attr("warehousestreetaddressid",WarehouseStreetAddressID);
$(".Getallvendorwarehouse").html('<div class="fg1">WareHouse</div> <span class="ml5px bold">' + WarehouseName + '</span><i class="material-icons ml5px">chevron_right</i>');

$.ajax({
type: "GET",
url:"/Home/SetWareHouseStreetAddressID",
data: { WareHouseStreetAddressID: WarehouseStreetAddressID,WarehouseName:WarehouseName },
async: false,
success: function (response) 
{
 
}
})

});

$(document).on('click', '.PrintPickList', function ()
{
var WareHouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
var LoginFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var ListingOrderID = $(this).attr("listingorderid");
var OptionID = $(this).attr("optionid");
var DeliveryID = $(this).attr("deliveryid");

var ListingOrderID = $(this).attr("listingorderid");
$.ajax({
type:"GET",
url:"/Home/GetPackList",
data: { LoginFeedChannelID: LoginFeedChannelID,WareHouseStreetAddressID:WareHouseStreetAddressID,ListingOrderID:ListingOrderID,OptionID:OptionID,DeliveryID:DeliveryID},
async: false,
success: function (response)
{
$(".PickingList").html(" ");
$(".PickingList").append(response);
}
})
$("#PickingList").modal("open");
});

$(document).on("click", ".GetShippingPartnervalues", function () {
var grouptab = $(this).attr("grouptab");
var feedchannelparticipanttypeid = $(this).attr("feedchannelparticipanttypeid");
var from = $(this).attr("from");
var SearchString = $("#GetVendorSearchStr").val();
if (SearchString == "" || SearchString == null || SearchString == undefined) {
SearchString = "";
}
$(".GetShippingPartner").attr("grouptab", grouptab);
$(".feedchannelparticipanttypeid").attr("feedchannelparticipanttypeid", grouptab);
$(".GetShippingPartnervalues").attr("from", grouptab);
var type = "Page";
GetResponseListingPages(grouptab, feedchannelparticipanttypeid, type, SearchString, from);
})
$(document).on("click", ".GetShippingPartner", function ()
{
var grouptab = $(this).attr("grouptab");
var feedchannelparticipanttypeid = $(this).attr("feedchannelparticipanttypeid");
var from = $(this).attr("from");
var SearchString = $("#GetVendorSearchStr").val();
if (SearchString == "" || SearchString == null || SearchString == undefined)
{
SearchString = "";
}
$(".GetShippingPartner").attr("grouptab", grouptab);
$(".feedchannelparticipanttypeid").attr("feedchannelparticipanttypeid", grouptab);
$(".GetShippingPartnervalues").attr("from", grouptab);
var type = "Page";
GetResponseListingPages(grouptab, feedchannelparticipanttypeid, type, SearchString, from);
})

function GetResponseListingPages(grouptab, feedchannelparticipanttypeid, type, SearchString, from)
{
type = "Page";
if (from == "CourierPartner")
{

$.ajax({
type: "GET",
url: "/workplace/ShowAllGroupandPages",
data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
async: false,
success: function (response) {
$(".ShowallVendorPages").html(" ");
$.each(response, function (i) {
$(".ShowallVendorPages").append(' <div class="col s12 paddingno">' +
'<div class="mt5 alignv relative padding12px">' +
'<ahref="#!" feedchannellogo="' + response[i].Logo + '"FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" class="c_black d-flex alignv padding12px modal-close selectCorierPartner">' +
'<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
'<div class="fg1 ml10px">' +
'<div class="f15pxc_black bold">' + response[i].FeedChannelTitle + '</div>' +
'</div>' +
 '<div class="mlr4px">' + type + '</div> </a> </div></div>');
});
}
});
}
else if (from=="ShippingPartner")
{
$.ajax({
type: "GET",
url: "/workplace/ShowAllGroupandPages",
data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
async: false,
success: function (response) {
$(".ShowallVendorPages").html(" ");
$.each(response, function (i) {
$(".ShowallVendorPages").append(' <div class="col s12 paddingno">' +
'<div class="mt5 alignv relative padding12px">' +
'<ahref="#!" feedchannellogo="' + response[i].Logo + '"FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" class="c_black d-flex alignv padding12px modal-close selectShippingPartner">' +
'<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
'<div class="fg1 ml10px">' +
'<div class="f15pxc_black bold">' + response[i].FeedChannelTitle + '</div>' +
'</div>' +
 '<div class="mlr4px">' + type + '</div> </a> </div></div>');
});
}
});

}
else if (from == "warehouseShippingPartner") {
$.ajax({
type: "GET",
url: "/workplace/ShowAllGroupandPages",
data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
async: false,
success: function (response) {
$(".ShowallVendorPages").html(" ");
$.each(response, function (i) {
$(".ShowallVendorPages").append(' <div class="col s12 paddingno">' +
'<div class="mt5 alignv relative padding12px">' +
'<ahref="#!" feedchannellogo="' + response[i].Logo + '"FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" class="c_black d-flex alignv padding12px modal-close selectwarehouseShippingPartner">' +
'<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
'<div class="fg1 ml10px">' +
'<div class="f15pxc_black bold">' + response[i].FeedChannelTitle + '</div>' +
'</div>' +
 '<div class="mlr4px">' + type + '</div> </a> </div></div>');
});
}
});

}
else if (from == "topicsShippingPartner")
{
$.ajax({
type: "GET",
url: "/workplace/ShowAllGroupandPages",
data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
async: false,
success: function (response) {
$(".ShowallVendorPages").html(" ");
$.each(response, function (i) {
$(".ShowallVendorPages").append(' <div class="col s12 paddingno">' +
'<div class="mt5 alignv relative padding12px">' +
'<ahref="#!" feedchannellogo="' + response[i].Logo + '"FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" class="c_black d-flex alignv padding12px modal-close selecttopicsCourierPartner">' +
'<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
'<div class="fg1 ml10px">' +
'<div class="f15pxc_black bold">' + response[i].FeedChannelTitle + '</div>' +
'</div>' +
 '<div class="mlr4px">' + type + '</div> </a> </div></div>');
});
}
});

}

else if (from == "topicsShippingPartner")
{
$.ajax({
type: "GET",
url: "/workplace/ShowAllGroupandPages",
data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
async: false,
success: function (response) {
$(".ShowallVendorPages").html(" ");
$.each(response, function (i) {
$(".ShowallVendorPages").append(' <div class="col s12 paddingno">' +
'<div class="mt5 alignv relative padding12px">' +
'<ahref="#!" feedchannellogo="' + response[i].Logo + '"FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" class="c_black d-flex alignv padding12px modal-close selecttopicsShippingPartner">' +
'<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
'<div class="fg1 ml10px">' +
'<div class="f15pxc_black bold">' + response[i].FeedChannelTitle + '</div>' +
'</div>' +
 '<div class="mlr4px">' + type + '</div> </a> </div></div>');
});
}
});

}
else if (from == "topicsCourierPartner")
{
$.ajax({
type: "GET",
url: "/workplace/ShowAllGroupandPages",
data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
async: false,
success: function (response) {
$(".ShowallVendorPages").html(" ");
$.each(response, function (i) {
$(".ShowallVendorPages").append(' <div class="col s12 paddingno">' +
'<div class="mt5 alignv relative padding12px">' +
'<ahref="#!" feedchannellogo="' + response[i].Logo + '"FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" class="c_black d-flex alignv padding12px modal-close selecttopicsCourierPartner">' +
'<img src="' + response[i].Logo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
'<div class="fg1 ml10px">' +
'<div class="f15pxc_black bold">' + response[i].FeedChannelTitle + '</div>' +
'</div>' +
 '<div class="mlr4px">' + type + '</div> </a> </div></div>');
});
}
});

}
 
$("#GetVendorPages").modal("open");
}

$(document).on('click', '.selectwarehouseShippingPartner', function ()
{
$(".warehouseShippingPartnerFeedChannelID").attr("shippingpartnerfeedchannelid", $(this).attr("feedchannel_id"));
$(".warehouseShippingPartnerFeedChannelID").html($(this).attr("feedchanneltitle"));
});

$(document).on('click', '.selectwarehouseCourierPartner', function ()
{
$(".warehouseCourierPartnerFeedChannelID").attr("courierpartnerfeedchannelid", $(this).attr("feedchannel_id"));
$(".warehouseCourierPartnerFeedChannelID").html($(this).attr("feedchanneltitle"));


});

$(document).on('click', '.selecttopicsShippingPartner', function () {
$(".topicsShippingPartnerFeedChannelID").attr("shippingpartnerfeedchannelid", $(this).attr("feedchannel_id"));
$(".topicsShippingPartnerFeedChannelID").html($(this).attr("feedchanneltitle"));
});

$(document).on('click', '.selecttopicsCourierPartner', function ()
{
$(".topicsCourierPartnerFeedChannelID").attr("courierpartnerfeedchannelid", $(this).attr("feedchannel_id"));
$(".topicsCourierPartnerFeedChannelID").html($(this).attr("feedchanneltitle"));


});

$(document).on('click', '.GetMyLifeTransactions', function ()
{
 $.ajax({
url: "/workplace/GetLedgerBalance",
type: 'GET',
data: {},
async: false,
success: function (response) {
$(".TotalAmountInLife").html("");
$(".TotalAmountInLife").html(response[0].Currency + '' + response[0].Amount);

}
});
});


$(document).on('click', '.GetShippingVendors', function ()
{
var type=$(this).attr("type");
if(type=="ShippingVendor")
{
$.ajax({
type: "GET",
url: "/Home/GetShippingVendors",
data: {},
async: false,
success: function (response)
{
$(".AllShippingVendors").html(" ");
$.each(response, function (i) {
$(".AllShippingVendors").append('<a href="#!" class="crboxmodal-close GetVendorShips"FeedChannelTitle="' + response[i].FeedChannelTitle + '"FeedChannel_ID="' + response[i].FeedChannel_ID + '">' +
'<input type="radio" name="selectvendor">' +
'<div class="cr_content">' +
'<img src="' + response[i].logo + '" class="mw40px mr10px circle coversize" width="40" height="40">' +
'<div class="fg1 f16px">' +
 response[i].FeedChannelTitle
+ '</div></div></a>');
});
}
});
}
else
{

$.ajax({
type:"GET",
url:"/Home/GetShippingVendors",
data:{},
async: false,
success: function (response) {
$(".AllShippingVendors").html(" ");
$.each(response, function (i) {
$(".AllShippingVendors").append('<a href="#!" class="crboxmodal-close SelectCorier"FeedChannelTitle="' + response[i].FeedChannelTitle + '"FeedChannel_ID="' + response[i].FeedChannel_ID + '">' +
'<input type="radio" name="selectvendor">' +
'<div class="cr_content">' +
'<img src="' + response[i].logo + '" class="mw40px mr10px circle coversize" width="40" height="40">' +
'<div class="fg1 f16px">' +
 response[i].FeedChannelTitle
+ '</div></div></a>');
});
}
});
}
 

});

$(document).on('click', '.GetVendorShips', function ()
{
var feedchanneltitle=$(this).attr("feedchanneltitle");
var feedchannel_id=$(this).attr("feedchannel_id");
$("#ShipmentShippingPartnerFeedChannelID").attr("shippingpartnerfeedchannelid", feedchannel_id);
$("#ShipmentShippingPartnerFeedChannelID").html(feedchanneltitle);
});
$(document).on('click', '.SelectCorier', function ()
{
var feedchanneltitle = $(this).attr("feedchanneltitle");
var feedchannel_id = $(this).attr("feedchannel_id");
$("#ShipmentCourierPartnerFeedChannelID").attr("courierpartnerfeedchannelid",feedchannel_id);
$("#ShipmentCourierPartnerFeedChannelID").html(feedchanneltitle);
});
$(document).on('click', '.Cancel_V_Orders', function () {
var ListingOrderID = $(this).attr("listingorderid");
$(".CencelVendorOrder").attr("listingorderid", ListingOrderID);

});


$(document).on('click', '.CencelVendorOrder', function ()
{
var ListingOrderID = $(this).attr("listingorderid");
var WebsiteID = "9";
var ShippingID = "0";
var OrderLineID = "0";
if (ListingOrderID == null || ListingOrderID == "" || ListingOrderID == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
return false;
}
else
{
$.ajax({
type: "GET",
url: "/Home/UpdateShopOrder",
data: { WebsiteID:WebsiteID,ListingOrderID:ListingOrderID,ShippingID:ShippingID,OrderLineID:OrderLineID},
async: false,
success: function (response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Order Cancelled</div></div>' });
GetAllVendorOrders();
}
})

}
});


function GetAllVendorOrders()
{
var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var RWASocietyIDList = "";
var OrderStatusIDlist = "";
var RWACHSGrouping = "0";
var WareHouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
var WarehouseName = "";

$.ajax({
url: "/workplace/GetAllVendorOrder",
data: { LoginFeedChannelID: ListingByFeedChannelID, RWASocietyIDList: RWASocietyIDList, OrderStatusIDlist: OrderStatusIDlist, RWACHSGrouping: RWACHSGrouping, WareHouseStreetAddressID: WareHouseStreetAddressID },
success: function (Response)
{
$(".AllOrders").html(" ")
$(".AllOrders").append(Response);

setTimeout(dom_pxvalue,100);
$('.dropdown-trigger').dropdown();
}
});
}



$(document).on('click', '.GetAllStockBrandItems',function()
{
GetAllStockBrandItems();

});



function GetAllStockBrandItems()
{
var BrandByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
$.ajax({
url:"/Home/_Add_StockItem_Varriant_Price",
data:{BrandByFeedChannelID:BrandByFeedChannelID},
success: function (Response)
{
$("#mystockitems_grapevinelisting").html(" ");
$("#mystockitems_grapevinelisting").append(Response);
$(".mystockitems_grapevinelisting").html(" ");
$(".mystockitems_grapevinelisting").append(Response); 
$('.tabs').tabs();
$('.collapsible').collapsible();
}
});
}

$(document).on('click', '.SaveStockBrandName', function ()
{

var FeedListTagValueID=$(this).attr("feedlisttagvalueid");
var FeedListTagTypeID = 16;
var FeedListTagValue = $("#StockItemBrandNameBrandName").val();
var FeedListTagValueFeedChannelID = $(".GetBrandByFeedChannelIDForBrand").attr("brandbyfeedchannelid");
var flag = $(".SaveStockBrandName").attr("flag");
if (flag == null || flag == undefined || flag == 0 || flag == "")
{
flag = "INSERT";
}
else
{
flag = "UPDATE";
}
if (FeedListTagValueID == null || FeedListTagValueID == undefined || FeedListTagValueID == 0 || FeedListTagValueID == "")
{
FeedListTagValueID = 0;
}

if (FeedListTagValue == null || FeedListTagValue == undefined || FeedListTagValue == "")
{

}
else
{
Create_NEw_Brand(FeedListTagValueID, FeedListTagTypeID, FeedListTagValue, FeedListTagValueFeedChannelID, flag)
}
});

$(document).on('click', '.EditBrand', function () {
var FeedListTagValueID = $(this).attr("feedlisttagvalueid");
var FeedListTagTypeID = 16;
var FeedListTagValue = $(this).attr("brands");
var FeedListTagValueFeedChannelID = $(".GetBrandByFeedChannelIDForBrand").attr("brandbyfeedchannelid");
var flag = "UPDATE";
$(".SaveStockBrandName").attr("feedlisttagvalueid", FeedListTagValueID);
$(".SaveStockBrandName").attr("flag", flag);
$("#StockItemBrandNameBrandName").val(FeedListTagValue);
$("#brandnamestoksitems").modal("open");
});

$(document).on('click', '.DelBrand', function ()
{
var FeedListTagValueID = $(this).attr("feedlisttagvalueid");
var FeedListTagTypeID = 16;
var FeedListTagValue = $(this).attr("brands");
var FeedListTagValueFeedChannelID = $(".GetBrandByFeedChannelIDForBrand").attr("brandbyfeedchannelid");
var flag="DELETE";
if (FeedListTagValue == null || FeedListTagValue == undefined || FeedListTagValue == "")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Brand Name</div></div>' });
}
else
{
Create_NEw_Brand(FeedListTagValueID, FeedListTagTypeID, FeedListTagValue, FeedListTagValueFeedChannelID, flag)
}

});

function Create_NEw_Brand(FeedListTagValueID,FeedListTagTypeID, FeedListTagValue, FeedListTagValueFeedChannelID, flag)
{
$.ajax({
url:"/Home/crm_feed_list_TagValuesProcedure",
data:{FeedListTagValueID:FeedListTagValueID,FeedListTagTypeID:FeedListTagTypeID,FeedListTagValue:FeedListTagValue,FeedListTagValueFeedChannelID:FeedListTagValueFeedChannelID,flag:flag },
success: function (Response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Successfully Done</div></div>'});
GetAllStockBrandItems();
}
});
}


$(document).on('click', '.GetStockUnits', function ()
{
var SearchString = $(this).attr("brands");
SearchString = SearchString.trim();
GetStockUnits(SearchString);
});
function GetStockUnits(SearchString)
{
var BrandByFeedChannelID = $(".GetBrandByFeedChannelIDForBrand").attr("brandbyfeedchannelid");
$.ajax({
url:"/Home/_Get_Stock_Units_Partial",
data:{BrandByFeedChannelID:BrandByFeedChannelID,SearchString:SearchString},
success: function (Response) {

$("." + SearchString).html(" ");
$("." + SearchString).append(Response);
$('.tabs').tabs();
$('.collapsible').collapsible();
}
});
}


$(document).on('click', '.GetStockUnitsVarriants', function () {
var SearchString = $(this).attr("stockunitname");
var StockUnitID = $(this).attr("stockunitid");
SearchString = SearchString.trim();
StockUnitVarriant(SearchString,StockUnitID);
});
function StockUnitVarriant(SearchString,StockUnitID)
{
var BrandByFeedChannelID = $(".GetBrandByFeedChannelIDForBrand").attr("brandbyfeedchannelid");
$.ajax({
url: "/Home/StockUnitVarriant",
data: {StockUnitID:StockUnitID},
success: function (Response)
{
$("." + StockUnitID).html(" ");
$("." + StockUnitID).append(Response);
$('.tabs').tabs();
$('.collapsible').collapsible();
}
});
}

$(document).on("click", "#SaveStockItems", function () {
var StockUnitID = $("#SaveStockItems").attr("stockunitid");
var StocUnitActionType = "";
var StockUnitVariantActionType = "";
var ActionTypes = "Insert";
var StockUnitImageID = "0";
var SearchString = $(this).attr("brands");
if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined || StockUnitID == "0") 
{
StocUnitActionType = "Insert";
ActionTypes = "Insert";
StockUnitImageID = "0";
}
else 
{
StocUnitActionType = "Update";
}
var FeedVisibilityID = $("#SelectedVisiblityID").attr("feedvisibilityid");
var StockUnitTagValueIDList = $(this).attr("feedlisttagvalueid");
var ByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var BrandByFeedChannelID = "0";
var StockUnitModel = $("#StockUnitModelNo").val();
var StockUnitTopicID = $(".SelectedCategory").attr("feedlisttopicid");

if (StockUnitTopicID == null || StockUnitTopicID == "" || StockUnitTopicID == undefined || StockUnitTopicID == "0")
{
StockUnitTopicID=1043;
}
var StockUnitName = $("#EnterUnitName").val();
var StockUnitDescription = CKEDITOR.instances['StockUnitDescription'].getData();
var StockUnitServiceDescription = CKEDITOR.instances['StockUnitServiceDescription'].getData();
var StockUnitWarrantyDescription = CKEDITOR.instances['StockUnitWarrantyDescription'].getData();
var StockUnitSpecifications = $(".GetAllSpefications").attr("feedlisttagvalueid");
if (FeedVisibilityID == null || FeedVisibilityID == "" || FeedVisibilityID == undefined || FeedVisibilityID == "0")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Visibility Type</div></div>' });
return false;
}

else if (StockUnitModel == null || StockUnitModel == "" || StockUnitModel == undefined || StockUnitModel == "0")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter StockUnitModel</div></div>' });
return false;
}
else if (StockUnitTopicID == null || StockUnitTopicID == "" || StockUnitTopicID == undefined || StockUnitTopicID == "0")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Category</div></div>' });
return false;
}
else if (StockUnitName == null || StockUnitName == "" || StockUnitName == undefined || StockUnitName == "0") {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Stock UnitName</div></div>' });
return false;
}
else {
$.ajax({
type: 'GET',
url: '/Home/SaveStockItems',
data:
 {
 ActionType: StocUnitActionType,
 StockUnitID: StockUnitID,
 FeedVisibilityID: FeedVisibilityID,
 ByFeedChannelID: ByFeedChannelID,
 BrandByFeedChannelID: BrandByFeedChannelID,
 StockUnitModel: StockUnitModel,
 StockUnitTopicID: StockUnitTopicID,
 StockUnitName: StockUnitName,
 StockUnitDescription: StockUnitDescription,
 StockUnitServiceDescription: StockUnitDescription,
 StockUnitWarrantyDescription: StockUnitWarrantyDescription,
 StockUnitSpecifications: StockUnitSpecifications,
 StockUnitTagValueIDList: StockUnitTagValueIDList
 },
async: false,
success: function (response)
{

SearchString = SearchString.trim();
GetStockUnits(SearchString);
$("#saveShopLines").attr("StocUnitID", response);
$("#AddStockUnitVarriant").attr("StockUnitID", response);
}
})
}
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Stock Item Save Done</div></div>' });
});



$(document).on("click", ".DeleteStockUnits", function () {
var StockUnitID = $(this).attr("stockunitid");
var StocUnitActionType = "Delete";
var StockUnitVariantActionType = "";
var ActionTypes = "Delete";
var StockUnitImageID = "0";
var SearchString = "";
var FeedVisibilityID = ""
var StockUnitTagValueIDList = "";
var ByFeedChannelID = "";
var BrandByFeedChannelID = "0";
var StockUnitModel = "";
var StockUnitTopicID = "";
var StockUnitName = "";
var StockUnitDescription = "";
var StockUnitServiceDescription = "";
var StockUnitWarrantyDescription = "";
var StockUnitSpecifications = "";


if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined || StockUnitID == "0")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter StockUnitModel</div></div>' });
return false;
}
else
{
$.ajax({
type: 'GET',
url: '/Home/SaveStockItems',
data:
 {
 ActionType: StocUnitActionType,
 StockUnitID: StockUnitID,
 FeedVisibilityID: FeedVisibilityID,
 ByFeedChannelID: ByFeedChannelID,
 BrandByFeedChannelID: BrandByFeedChannelID,
 StockUnitModel: StockUnitModel,
 StockUnitTopicID: StockUnitTopicID,
 StockUnitName: StockUnitName,
 StockUnitDescription: StockUnitDescription,
 StockUnitServiceDescription: StockUnitDescription,
 StockUnitWarrantyDescription: StockUnitWarrantyDescription,
 StockUnitSpecifications: StockUnitSpecifications,
 StockUnitTagValueIDList: StockUnitTagValueIDList
 },
async: false,
success: function (response)
{
SearchString = SearchString.trim();
GetStockUnits(SearchString);
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Stock Item Delete Done</div></div>' });

}
})
}
});


$(document).on("click", ".ApplForFilter", function () {
var StockUnitTagValueIDList = "";
var feedlisttagvalueid = "";
var feedlistcategoryid = "";
var feedlisttopicid = "";
var StockUnitID=$(this).attr("stockunitid");
var StockUnitVariantID=$(this).attr("stockunitvariantid");
var ActionType="Insert";
$('.checkedbox').each(function ()
{

if ($(this).prop('checked') == true) {
feedlisttagvalueid = $(this).attr("feedlisttagvalueid");
feedlistcategoryid = $(this).attr("feedlistcategoryid");
feedlisttopicid = $(this).attr("feedlisttopicid");
if (StockUnitTagValueIDList == null || StockUnitTagValueIDList == "" || StockUnitTagValueIDList == undefined) {

StockUnitTagValueIDList = feedlisttagvalueid + ',';
}
else {
StockUnitTagValueIDList = StockUnitTagValueIDList + feedlisttagvalueid + ',';

}
}
});
if (feedlisttagvalueid == null || feedlisttagvalueid == undefined || feedlisttagvalueid == "")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Stock UnitName</div></div>' });
return false;
}
else if (StockUnitID == null || StockUnitID == undefined || StockUnitID == "") {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
return false;
}
else if (StockUnitVariantID == null || StockUnitVariantID == undefined || StockUnitVariantID == "")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
return false;
}
else
{
$.ajax({
type: "GET",
url: "/Home/crm_insert_feed_stockunit_tags_Values",
data:{ActionType:ActionType,StockUnitID:StockUnitID,StockUnitVariantID:StockUnitVariantID,StockUnitTagValueIDList:StockUnitTagValueIDList },
async: false,
success: function (response)
{
var SearchString = "";
StockUnitVarriant(SearchString, StockUnitID);
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Tag Value Save Done</div></div>' });
return false;
}
})

}

});



$(document).on("click", ".DelTagValues", function ()
{
var StockUnitTagValueIDList = $(this).attr("feedlisttagvalueid");
var feedlisttagvalueid = "";
var feedlistcategoryid = "";
var feedlisttopicid = "";
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var ActionType = "delete";
if (StockUnitTagValueIDList==null||StockUnitTagValueIDList==undefined||StockUnitTagValueIDList=="")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
return false;
}
else if(StockUnitID == null || StockUnitID == undefined || StockUnitID == "")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
return false;
}
else if (StockUnitVariantID == null || StockUnitVariantID == undefined || StockUnitVariantID == "")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
return false;
}
else {
$.ajax({
type: "GET",
url: "/Home/crm_insert_feed_stockunit_tags_Values",
data: { ActionType: ActionType, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID, StockUnitTagValueIDList: StockUnitTagValueIDList },
async: false,
success: function (response) {
var SearchString = "";
StockUnitVarriant(SearchString, StockUnitID);
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Tag Value Delete Done</div></div>' });
return false;
}
})
}
});


$(document).on("click", "#AddStockUnitVarriant", function () {

var StockUnitID = $("#AddStockUnitVarriant").attr("stockunitid");
var StocUnitActionType = "";
var StockUnitVariantID = "";
var StockUnitVariantActionType = "";
var ActionTypes = "Insert";
var StockUnitImageID = "0";
if (StockUnitVariantID == null || StockUnitVariantID == "" || StockUnitVariantID == undefined || StockUnitVariantID == "0") {
ActionTypes = "Insert";
StockUnitVariantID = 0;

} else {
ActionTypes = "Update";
}

var QuantityUnitID = $(".SelectUnit").attr("rowid");
var StockUnitWeight = $("#WightGram").html();
var StockUnitWeightUnitID = $("#WightUnit").attr("rowid");
var StockUnitLength = $("#selectStockLength").html();
var StockUnitWidth = $("#selectStocWidth").html();
var StockUnitHeight = $("#selectStockHeight").html();
var StockUnitDimensionUnitID = $("#selectStockUnit").attr("rowid");
var StockUnitImages = "";
var StockUnitSpecifications = $(".SelectedTagValues").attr("topicidlist");
var splitvalue = "";
var Quantity = $("#StockQuotity").val();
var StockUnitVariantModel = $("#StockUnitVariantModel").val();

if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined || StockUnitID == "0") {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
return false;

}
else if (StockUnitWeight == null || StockUnitWeight == "" || StockUnitWeight == undefined || StockUnitWeight == "0") {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter StockUnitWeight</div></div>' });
return false;
}
else if (StockUnitVariantModel == null || StockUnitVariantModel == "" || StockUnitVariantModel == undefined || StockUnitVariantModel == "0") {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Done</div></div>' });
alert("Please Enter StockUnitModel");
return false;
}
else {
$.ajax({
type: 'GET',
url: '/Home/SaveStockItemVarriants',
data: {
ActionType: ActionTypes,
StockUnitID: StockUnitID,
StockUnitVariantModel: StockUnitVariantModel,
StockUnitVariantID: StockUnitVariantID,
Quantity: Quantity,
QuantityUnitID: QuantityUnitID,
StockUnitWeight: StockUnitWeight,
StockUnitWeightUnitID: StockUnitWeightUnitID,
StockUnitLength: StockUnitLength,
StockUnitWidth: StockUnitWidth,
StockUnitHeight: StockUnitHeight,
StockUnitDimensionUnitID: StockUnitDimensionUnitID,
StockUnitSpecifications: StockUnitSpecifications,
},
async: false,
success: function (response) {
var SearchString = "";
StockUnitVarriant(SearchString, StockUnitID);
$("#saveShopLines").attr("StockUnitID", StockUnitID);
$("#saveShopLines").attr("StockUnitVariantID", response);


$(".AddStandarPrice").attr("StockUnitID", StockUnitID);
$(".AddStandarPrice").attr("StockUnitVariantID", response);


StockUnitVariantID = response;
UpdateStockVarriantTags(StockUnitID, StockUnitVariantID, StockUnitSpecifications);

if (StockUnitVariantID > 0) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Add Stock Varriant Item</div></div>' });

UploadStockItemImages(StockUnitID, "0", StockUnitVariantID, ActionTypes, StockUnitImageID)
}
else {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wents Wrong</div></div>' });
}
}
})
}
});

$(document).on("change", ".Addimages", function () {
    var $this = $(this);
    resizePhotos(this).then((response) => {
        var StocUnitID = $($this).attr("stockunitid");
        var ActivityID = "0";
        var StockUnitVariantID = $($this).attr("stockunitvariantid");
        var ActionTypes = "Insert";
        var StockUnitImageID = "0";
        var fileUpload = $($this).get(0);
        var files = fileUpload.files;
        var ObjectSourceID = 0;
        var Images = "";
        var FileName = "";
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
            FileName = files[i].name;
        }
        if (files.length > 0) {

            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/UploadStockItemImages?StocUnitID=' + StocUnitID + '&StockUnitVariantID=' + StockUnitVariantID + '&ObjectSourceID=' + ObjectSourceID + '&ActionTypes=' + ActionTypes + '&StockUnitImageID=' + StockUnitImageID,
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {

                    Images = response;
                    var WebsiteID = 9;
                    var FilePath = "StockItemsImages/" + StocUnitID;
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
            });
        }
        var SearchString = "";
        StockUnitVarriant(SearchString, StocUnitID);
    });
});



function UploadStockItemImages(StocUnitID, ActivityID, StockUnitVariantID, ActionTypes, StockUnitImageID)
{
    var fileUpload = $("#SelectShopImages").get(0);
    var files = fileUpload.files;
    if (files.length > 0) {
        resizePhotos($("#SelectShopImages")).then((response) => {

            fileUpload = $("#SelectShopImages").get(0);
            files = fileUpload.files;
            var ObjectSourceID = 0;
            var Images = "";
            var FileName = "";
            var fileData = new FormData();
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
                FileName = files[i].name;
            }

            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/UploadStockItemImages?StocUnitID=' + StocUnitID + '&StockUnitVariantID=' + StockUnitVariantID + '&ObjectSourceID=' + ObjectSourceID + '&ActionTypes=' + ActionTypes + '&StockUnitImageID=' + StockUnitImageID,
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    Images = response;
                    var FilePath = "StockItemsImages/" + StocUnitID;
                    FileUploader("", "9", FilePath, FileName)
                }
            });

        });
    }
}

function FileUploader(ContactID, WebsiteID, FilePath, FileName) 
{

var type1 = 0;
var type2 = 0;
resizePhotos($("#SelectShopImages")).then((response) => {
    var fileUpload = $("#SelectShopImages").get(0);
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
        success: function (result) 
        {

        },
        error: function (err) 
        {
 
        }
    });

});
}



$(document).on("click", ".DeleteStockImages", function ()
{

var StockUnitID = $(this).attr("stockunitid");
var StockUnitImageID = $(this).attr("imageid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var StockUnitImages = $(this).attr("imagepath");
var ActionType = "Delete";
if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined || StockUnitID == "0")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
return false;
}
else if (StockUnitImageID == null || StockUnitImageID == "" || StockUnitImageID == undefined || StockUnitImageID == "0")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
return false;
}
else {
$.ajax({
type: 'GET',
url: '/Home/crm_insert_feed_stockitem_images',
data:
 {
ActionType: ActionType,
StockUnitID: StockUnitID,
StockUnitVariantID: StockUnitVariantID,
StockUnitImageID: StockUnitImageID,
StockUnitImages: StockUnitImages
},
async: false,
success: function (response)
{
var SearchString = "";
StockUnitVarriant(SearchString, StockUnitID);
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Image Delete Done</div></div>' });
return false;
}
})
}
});


$(document).on("click", ".DelStockUnitVariant", function ()
{
var StockUnitID = $(this).attr("stockunitid");
var StocUnitActionType = "";
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var StockUnitVariantActionType = "";
var ActionTypes = "Delete";
var StockUnitImageID = "0";
var QuantityUnitID = "";
var StockUnitWeight = "";
var StockUnitWeightUnitID = "";
var StockUnitLength = "";
var StockUnitWidth = "";
var StockUnitHeight = "";
var StockUnitDimensionUnitID = "";
var StockUnitImages = "";
var StockUnitSpecifications = "";
var splitvalue = "";
var Quantity = "";
var StockUnitVariantModel = "";
if(StockUnitID == null || StockUnitID == "" || StockUnitID == undefined || StockUnitID == "0")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
return false;
}
else if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined || StockUnitID == "0")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
return false;
}
else
{
$.ajax({
type: 'GET',
url: '/Home/SaveStockItemVarriants',
data: {
ActionType: ActionTypes,
StockUnitID: StockUnitID,
StockUnitVariantModel: StockUnitVariantModel,
StockUnitVariantID: StockUnitVariantID,
Quantity: Quantity,
QuantityUnitID: QuantityUnitID,
StockUnitWeight: StockUnitWeight,
StockUnitWeightUnitID: StockUnitWeightUnitID,
StockUnitLength: StockUnitLength,
StockUnitWidth: StockUnitWidth,
StockUnitHeight: StockUnitHeight,
StockUnitDimensionUnitID: StockUnitDimensionUnitID,
StockUnitSpecifications: StockUnitSpecifications,
},
async: false,
success: function (response)
{
var SearchString = "";
StockUnitVarriant(SearchString, StockUnitID);
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Stock Variant Delete</div></div>' });
return false; 
}
})
}
});


$(document).on("click", ".AddStandarPrice", function () {
var ActionType = "Insert";
var StockUnitID = $(".AddStandarPrice").attr("stockunitid");
var StockUnitVariantID = $(".AddStandarPrice").attr("stockunitvariantid");
var Currency = $("#Currency").attr("currency_symbol");
var CountryID = "1";
var StateID = $("#State").attr("state_id");
var CityID = $("#City").attr("district_id");
var Price = $("#Price").val();
var Tax = $("#Taxes").val();

if (StockUnitID == "" || StockUnitID == null || StockUnitID == undefined) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Something Wrong</div></div>' });

}
else if (StockUnitVariantID == "" || StockUnitVariantID == null || StockUnitVariantID == undefined) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Something Wrong</div></div>' });
}
else if (Currency == "" || Currency == null || Currency == undefined) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Currency</div></div>' });

}
else if (StateID == "" || StateID == null || StateID == undefined) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select State</div></div>' });

}
else if (Price == "" || Price == null || Price == undefined) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Price</div></div>' });


}
else if (Tax == "" || Tax == null || Tax == undefined) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Tax</div></div>' });

}
else {
AddStandardStockPrice(ActionType, StockUnitID, StockUnitVariantID, Currency, CountryID, StateID, CityID, Price, Tax);
}

});
function AddStandardStockPrice(ActionType, StockUnitID, StockUnitVariantID, Currency, CountryID, StateID, CityID, Price, Tax) {
$.ajax({
url: "/Home/crm_insert_feed_StockUnit_StandardPrices",
data: { ActionType: ActionType, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID, Currency: Currency, CountryID: CountryID, StateID: StateID, CityID: CityID, Price: Price, Tax: Tax },
success: function (Response) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Price Add</div></div>' });
var SearchString = "";
StockUnitVarriant(SearchString, StockUnitID);
}
});
}
function UpdateStockVarriantTags(StockUnitID, StockUnitVariantID, StockUnitSpecifications)
{
$.ajax({
type: 'GET',
url: '/Home/crm_insert_feed_stockunit_tags',
data:
{
StockUnitID: StockUnitID,
StockUnitVariantID: StockUnitVariantID,
StockUnitSpecifications: StockUnitSpecifications,
},
async: false,
success: function (response) {
}
})
}
$(document).on("click", ".SaveWareHouseRoutesName", function () {
var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var WarehouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
var DeliveryRouteID = $(".SaveWareHouseRoutesName").attr("deliveryrouteid");
if (DeliveryRouteID == null || DeliveryRouteID == undefined || DeliveryRouteID == "")
{
DeliveryRouteID = 0;
}
var DeliveryRouteName = $("#WarehouseRoutesName").val();
var DeliveryRouteDescription = $("#WarehouseRouteDiscriptions").val();
var RWACHSID =0;
var FeedChannelID =0;
var AddressID = 0;
if (DeliveryRouteName == "" || DeliveryRouteName == null || DeliveryRouteName == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Delivery RouteName</div></div>' });

}
else if (WarehouseRouteDiscriptions == "" || WarehouseRouteDiscriptions == null || WarehouseRouteDiscriptions == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Warehouse Route Discriptionss</div></div>' });
}
else if (VendorFeedChannelID == "" || VendorFeedChannelID == null || VendorFeedChannelID == undefined) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Vendor</div></div>' });
}
else if (DeliveryRouteDescription == "" || DeliveryRouteDescription == null || DeliveryRouteDescription == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Delivery Route Descriptions</div></div>' });
}
 
else {
CreateNewWarhouseRouteName(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID);
}
});
function CreateNewWarhouseRouteName(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID)
{
$.ajax({
type: 'GET',
url: '/Home/crm_insert_feed_Listing_vendor_warehouse_DeliveryRoutes',
data: {
ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, WarehouseStreetAddressID: WarehouseStreetAddressID, DeliveryRouteID: DeliveryRouteID,
DeliveryRouteName: DeliveryRouteName, DeliveryRouteDescription: DeliveryRouteDescription, RWACHSID: RWACHSID, FeedChannelID: FeedChannelID,
AddressID: AddressID
},
async: false,
success: function (response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Done</div></div>' });
GetWareHouseRoutesName("Get", VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID);
}
})
}
$(document).on('click', '.GetWareHouseroutesname', function ()
{
var ActionType="Get";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var WarehouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
var DeliveryRouteID= "";
var DeliveryRouteName= "";
var DeliveryRouteDescription= "";
var RWACHSID= "";
var FeedChannelID = "";
var AddressID = "";
GetWareHouseRoutesName(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID)
 });
function GetWareHouseRoutesName(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID)
{
$.ajax({
type: 'GET',
url: '/Home/Get_crm_insert_feed_Listing_vendor_warehouse_DeliveryRoutes',
data:
{
ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, WarehouseStreetAddressID: WarehouseStreetAddressID, DeliveryRouteID: DeliveryRouteID,
DeliveryRouteName: DeliveryRouteName, DeliveryRouteDescription: DeliveryRouteDescription, RWACHSID: RWACHSID, FeedChannelID: FeedChannelID,
AddressID: AddressID
},
async: false,
success: function (response)
{
 
$(".GetAllCustomerRoutes").html(" ");
$.each(response, function (i) {
$(".GetAllCustomerRoutes").append('<div class="col s12">'+
'<div class="white z-depth-1 mb10px">'+
'<div class="d-flex alignv grey lighten-4 padding5px">'+
'<div class="fg1 bold4SelectTheDeliveryRoutes"VendorFeedChannelID="' + response[i].VendorFeedChannelID + '" WarehouseStreetAddressID="' + response[i].WarehouseStreetAddressID + '" DeliveryRouteID="' + response[i].DeliveryRouteID + '" DeliveryRouteName="' + response[i].DeliveryRouteName + '" DeliveryRouteDescription="' + response[i].DeliveryRouteDescription + '">' + response[i].DeliveryRouteName + '</div>' +
'<a href="#AddManageRoutes" class="box25px mw25px modal-trigger f15px circle waves-effect point-flex material-icons EditWarehouseDeliveryRoute"VendorFeedChannelID="' + response[i].VendorFeedChannelID + '" WarehouseStreetAddressID="' + response[i].WarehouseStreetAddressID + '" DeliveryRouteID="' + response[i].DeliveryRouteID + '" DeliveryRouteName="' + response[i].DeliveryRouteName + '" DeliveryRouteDescription="' + response[i].DeliveryRouteDescription + '">edit</a>' +
'<a href="#!" class="box25px mw25px f15px circle waves-effect red-text point-flex material-icons RemoveWarehouseDeliveryRoute" VendorFeedChannelID="' + response[i].VendorFeedChannelID + '" WarehouseStreetAddressID="' + response[i].WarehouseStreetAddressID + '" DeliveryRouteID="' + response[i].DeliveryRouteID + '" DeliveryRouteName="' + response[i].DeliveryRouteName + '" DeliveryRouteDescription="' + response[i].DeliveryRouteDescription + '">delete</a>' +
'</div>'+
'<div class="padding5px">'+
'<div class="borderbottom1pxed padding5pxtb">'+
'<a href="#!" class="d-flex alignv fc_inherit"><div class="fg1 text_ellipse1lines">' + response[i].DeliveryRouteDescription + '</div> </a>' +
'<div class="f12px grey-text text-darken-1 text_ellipse3lines">' + response[i].DeliveryRouteDescription + '</div>' +
'</div>'+
'<a href="#managegrapevineRoutes_rwa_chs" class="borderbottom1pxed padding5pxtb d-flex alignv modal-trigger waves-effect waves-light-white fc_inheritGetRouteRWACHS"VendorFeedChannelID="' + response[i].VendorFeedChannelID + '" WarehouseStreetAddressID="' + response[i].WarehouseStreetAddressID + '" DeliveryRouteID="' + response[i].DeliveryRouteID + '" DeliveryRouteName="' + response[i].DeliveryRouteName + '" DeliveryRouteDescription="' + response[i].DeliveryRouteDescription + '"><div class="fg1 text_ellipse1lines">Route RWA/CHS</div> <i class="material-icons">chevron_right</i></a>' +
'<a href="#!" class="d-flex alignv waves-effect borderbottom1pxed padding5pxtb waves-light-whitefc_inherit GetDeliveryRouteCustomer" VendorFeedChannelID="' + response[i].VendorFeedChannelID + '" WarehouseStreetAddressID="' + response[i].WarehouseStreetAddressID + '" DeliveryRouteID="' + response[i].DeliveryRouteID + '" DeliveryRouteName="' + response[i].DeliveryRouteName + '" DeliveryRouteDescription="' + response[i].DeliveryRouteDescription + '"><div class="fg1 text_ellipse1lines ">Route Customers</div> <i class="material-icons">chevron_right</i></a>' +
'<a href="#managegrapevineRoutes_DeliveryResources" class="d-flex padding5pxtb modal-trigger alignv waves-effect waves-light-white fc_inherit"><div class="fg1 text_ellipse1linesGetDeliveryResourcesRouteTimeSlots" VendorFeedChannelID="' + response[i].VendorFeedChannelID + '" WarehouseStreetAddressID="' + response[i].WarehouseStreetAddressID + '" DeliveryRouteID="' + response[i].DeliveryRouteID + '" DeliveryRouteName="' + response[i].DeliveryRouteName + '" DeliveryRouteDescription="' + response[i].DeliveryRouteDescription + '">Delivery Resources</div> <i class="material-icons">chevron_right</i></a>' +
'</div>'+
'</div>'+
'</div>');

});

}
})
}

$(document).on("click", ".GetDeliveryRouteCustomer", function (e)
{
$("#cahoosemail_createjob_grapevine3").modal("open");
var SearchString = $("#DeliveryPersonName").val();
if (SearchString == null || SearchString == undefined || SearchString == "")
{
SearchString = "";
}
var vendorfeedchannelid = $(this).attr("vendorfeedchannelid");
var warehousestreetaddressid = $(this).attr("warehousestreetaddressid");
var deliveryrouteid = $(this).attr("deliveryrouteid");
GetAllFriends(SearchString, vendorfeedchannelid, warehousestreetaddressid, deliveryrouteid);
});
function GetAllFriends(SearchString, vendorfeedchannelid, warehousestreetaddressid, deliveryrouteid)
{
$.ajax({
type: "GET",
url: "/home/SearchFriends",
data: { SearchString: SearchString },
async: false,
success: function (response)
{
$(".allFriendList").html(" ");
$.each(response, function (i)
{
$(".allFriendList").append('<a href="#!" class="crbox iconfillcheck paddding5px12px linkactive">' +
'<input type="radio" class="friendemailSelectedDeliveryRouteCustomer" friendsfeedchannelId="' + response[i].FriendFeedChannelID + '" feedchannelid="' + response[i].FeedChannel_ID + '" friendname="' + response[i].FeedChannelTitle + '" FeedChannelParticipantGroupID="' + response[i].FeedChannelParticipantGroupID + '" vendorfeedchannelid="' + vendorfeedchannelid + '" warehousestreetaddressid="' + warehousestreetaddressid + '" deliveryrouteid="' + deliveryrouteid + '" name="a">' +
'<div class="cr_content">' +
'<img src="' + response[i].FeedChannelLogo + '" alt_firstleter="" height="50" width="50" class="circle mw50px mr8px coversize friendemail">' +
'<div class="flexgrow1">' +
'<div class="c_black ng-binding friendname">' + response[i].FeedChannelTitle + '</div>' +
'</div>' +
'</div> </a>');
});
}
});
}

$(document).on('click', '.SelectedDeliveryRouteCustomer', function ()
{
var ActionType="Insert Customer";
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
var DeliveryRouteID = $(this).attr("deliveryrouteid");
var DeliveryRouteName = "";
var DeliveryRouteDescription = "";
var RWACHSID = "";
var FeedChannelID = $(this).attr("friendsfeedchannelid");
var AddressID = "";
var feedchannelid = $(this).attr("feedchannelid");
var feedchannelparticipantgroupid = $(this).attr("feedchannelparticipantgroupid");
$.ajax({
type: 'GET',
url: '/Home/GetAllApplicantAdress',
data: {ssn:feedchannelparticipantgroupid},
async: false,
success: function (response)
{
AddressID = response;
CreateNewWarhouseRouteName(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID);
}
})
});
$(document).on('click', '.EditWarehouseDeliveryRoute', function () {
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
var DeliveryRouteID = $(this).attr("deliveryrouteid");
var DeliveryRouteName = $(this).attr("deliveryroutename");
var DeliveryRouteDescription = $(this).attr("deliveryroutedescription");
var RWACHSID = "";
var FeedChannelID = "";
var AddressID = "";
$(".SaveWareHouseRoutesName").attr("DeliveryRouteID", DeliveryRouteID);
$("#WarehouseRoutesName").val(DeliveryRouteName);
$("#WarehouseRouteDiscriptions").val(DeliveryRouteDescription);
});
$(document).on('click', '.RemoveWarehouseDeliveryRoute', function () {
var ActionType="delete";
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
var DeliveryRouteID = $(this).attr("deliveryrouteid");
var DeliveryRouteName = $(this).attr("deliveryroutename");
var DeliveryRouteDescription = $(this).attr("deliveryroutedescription");
var RWACHSID = "";
var FeedChannelID = "";
var AddressID = "";
CreateNewWarhouseRouteName(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID);
});
function CreateNewWarhouseRouteName(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID)
{
$.ajax({
type: 'GET',
url: '/Home/crm_insert_feed_Listing_vendor_warehouse_DeliveryRoutes',
data: {
ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, WarehouseStreetAddressID: WarehouseStreetAddressID, DeliveryRouteID: DeliveryRouteID,
DeliveryRouteName: DeliveryRouteName, DeliveryRouteDescription: DeliveryRouteDescription, RWACHSID: RWACHSID, FeedChannelID: FeedChannelID,
AddressID: AddressID
},
async: false,
success: function (response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Done</div></div>' });
GetWareHouseRoutesName("Get", VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID);
}
})
}
$(document).on('click', '.AddDeliveryRouteResource', function ()
{
var ActionType = "delete";
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
var DeliveryTypeID = $(this).attr("deliveryrouteid");
var DeliveryRouteID = $(this).attr("deliveryroutename");
var DeliveryTimeSlotID = $(this).attr("deliveryroutedescription");
var DeliveriesPerRoute = "";
crm_insert_feed_Listing_vendor_warehouse_Delivery_Resources(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID, DeliveryTimeSlotID, DeliveriesPerRoute);
});
function crm_insert_feed_Listing_vendor_warehouse_Delivery_Resources(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID, DeliveryTimeSlotID, DeliveriesPerRoute)
{
$.ajax({
type: 'GET',
url: '/Home/crm_insert_feed_Listing_vendor_warehouse_Delivery_Resources',
data: {
ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, WarehouseStreetAddressID: WarehouseStreetAddressID, DeliveryTypeID: DeliveryTypeID,
DeliveryRouteID: DeliveryRouteID, DeliveryTimeSlotID: DeliveryTimeSlotID, DeliveriesPerRoute: DeliveriesPerRoute},
async: false,
success: function (response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Done</div></div>' });
}
})
}
$(document).on('click', '.AddDeliveryRouteResource', function () {
var ActionType = "delete";
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
var DeliveryTypeID = $(this).attr("deliveryrouteid");
var DeliveryRouteID = $(this).attr("deliveryroutename");
var DeliveryTimeSlotID = $(this).attr("deliveryroutedescription");
var DeliveriesPerRoute = "";
crm_insert_feed_Listing_vendor_warehouse_Delivery_Resources(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID, DeliveryTimeSlotID, DeliveriesPerRoute);
});
function crm_insert_feed_Listing_vendor_warehouse_Delivery_Resources_Routes(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID, DeliveriesPerRoute, DeliveryTimeSlotID) {
$.ajax({
type: "GET",
url: "/Home/crm_insert_feed_Listing_vendor_warehouse_Delivery_Resources",
data: { ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, WarehouseStreetAddressID: WarehouseStreetAddressID, DeliveryTypeID: DeliveryTypeID, DeliveryRouteID: DeliveryRouteID, DeliveriesPerRoute: DeliveriesPerRoute, DeliveryTimeSlotID: DeliveryTimeSlotID },
async: false,
success: function (response) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Done</div></div>' });
Getcrm_insert_feed_Listing_vendor_warehouse_Delivery_Resources("Get", VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, "", "", "")
}
})
}
$(document).on('click', '.GetTimeSlots', function ()
{
var dateString = " ";
$.ajax({
type: "GET",
url: "/Home/GetTimeSlots",
data: { SelectedDate: dateString },
async: false,
success: function (response) {
$(".DeliveryResourceRouteTimeSlots").html(" ");
$.each(response, function (i) {
$(".DeliveryResourceRouteTimeSlots").append('<option value="' + response[i].TimeSlotID + '">' + response[i].FromPickup + "-" + response[i].ToPickup + '</option>');
});
}
});
});

$(document).on('click', '.GetDeliveryResourcesRouteTimeSlots', function () {
 
var ActionType = "Get";
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
var DeliveryTypeID = "";
var DeliveryRouteID = $(this).attr("deliveryrouteid");
var deliveryroutename = $(this).attr("deliveryroutename");
var DeliveryTimeSlotID = 0;
var DeliveriesPerRoute = 0;
var dateString = "";
$(".DeliveryResouceRouteNames").attr("deliveryrouteid", DeliveryRouteID);
$(".DeliveryResouceRouteNames").html(" ");
$(".DeliveryResouceRouteNames").html(deliveryroutename + " - " + "Delivery Resources");
Getcrm_insert_feed_Listing_vendor_warehouse_Delivery_Resources(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID, DeliveryTimeSlotID)
});
$(document).on('click', '.SaveDeliveryResourceRouteTimeSlots', function () {
var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var WarehouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
var DeliveryTypeID = $('.RoutesDeliveryResourceDeliveryType option:selected').val();
var DeliveryRouteID = $(".DeliveryResouceRouteNames").attr("deliveryrouteid");
var DeliveriesPerRoute = $("#TotalNumberofDeliveryRoutes").val();
var DeliveryTimeSlotID = $('.DeliveryResourceRouteTimeSlots option:selected').val();
Save_crm_insert_feed_Listing_vendor_warehouse_Delivery_Resources(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID,DeliveriesPerRoute, DeliveryTimeSlotID)
});

$(document).on('click', '.RemoveDeliveryResourceRoutes', function () {
var ActionType = "delete";
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
var DeliveryTypeID = $(this).attr("feedlistdeliverytypeid");
var DeliveryRouteID = $(this).attr("deliveryrouteid");
var DeliveriesPerRoute = $(this).attr("deliveriesperroute");
var DeliveryTimeSlotID = $(this).attr("deliverytimeslotid");
Save_crm_insert_feed_Listing_vendor_warehouse_Delivery_Resources(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID,DeliveriesPerRoute,DeliveryTimeSlotID)
});

function Save_crm_insert_feed_Listing_vendor_warehouse_Delivery_Resources(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID,DeliveriesPerRoute, DeliveryTimeSlotID) {
$.ajax({
type: 'GET',
url: '/Home/crm_insert_feed_Listing_vendor_warehouse_Delivery_Resources',
data:
{
ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, WarehouseStreetAddressID: WarehouseStreetAddressID, DeliveryTypeID: DeliveryTypeID,
DeliveryRouteID: DeliveryRouteID,DeliveriesPerRoute:DeliveriesPerRoute, DeliveryTimeSlotID: DeliveryTimeSlotID
},
async: false,
success: function (response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Done</div></div>' });
Getcrm_insert_feed_Listing_vendor_warehouse_Delivery_Resources("Get", VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID, "", "")
    
}
})
}
function Getcrm_insert_feed_Listing_vendor_warehouse_Delivery_Resources(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID, DeliveryTimeSlotID)
{
$.ajax({
type: 'GET',
url: '/Home/Getcrm_insert_feed_Listing_vendor_warehouse_Delivery_Resources',
data:
{
ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, WarehouseStreetAddressID: WarehouseStreetAddressID, DeliveryTypeID: DeliveryTypeID,
DeliveryRouteID: DeliveryRouteID, DeliveryTimeSlotID: DeliveryTimeSlotID},
async: false,
success: function (response) {

$(".AllDeliveryRoutesResource").html(" ");
$.each(response, function (i) {
$(".AllDeliveryRoutesResource").append('<div class="d-flex alignvmb5px">' +
'<div class="fg1 text_ellipse1lines">' + response[i].FromTime + "-" + response[i].ToTime + '</div>' +
'<div class="ml5px d-flex alignv"><div class="fg1">' + response[i].DeliveriesPerRoute + '</div> <a href="#!" class="material-icons point-flex ml5px circle waves-effect red-text f17px box25px mw25px RemoveDeliveryResourceRoutes"VendorFeedChannelID="' + response[i].VendorFeedChannelID + '" WarehouseStreetAddressID="' + response[i].WarehouseStreetAddressID + '" FeedListDeliveryTypeID="' + response[i].FeedListDeliveryTypeID + '" DeliveryRouteID="' + response[i].DeliveryRouteID + '" DeliveryTimeSlotID="' + response[i].DeliveryTimeSlotID + '"DeliveriesPerRoute="' + response[i].DeliveriesPerRoute + '">delete</a></div>' +
'</div>');
});
}
})

}

$(document).on('click', '.selectedSocietyForRoutes', function () {
var ActionType = "Insert RWACHS";
var VendorFeedChannelID = $(".RoutesRWANames").attr("vendorfeedchannelid");
var WarehouseStreetAddressID = $(".RoutesRWANames").attr("warehousestreetaddressid");
var DeliveryRouteID = $(".RoutesRWANames").attr("deliveryrouteid");
var DeliveryRouteName = "";
var DeliveryRouteDescription = "";
var RWACHSID = $(this).attr("chsrwaid");
var FeedChannelID = "";
var AddressID = "";
Save_Routes_Society(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID);
});

function Save_Routes_Society(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID) {
$.ajax({
type: 'GET',
url: '/Home/crm_insert_feed_Listing_vendor_warehouse_DeliveryRoutes',
data:
{
ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, WarehouseStreetAddressID: WarehouseStreetAddressID, DeliveryRouteID: DeliveryRouteID,
DeliveryRouteName: DeliveryRouteName, DeliveryRouteDescription: DeliveryRouteDescription, RWACHSID: RWACHSID, FeedChannelID: FeedChannelID,
AddressID: AddressID
},
async: false,
success: function (response) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Done</div></div>' });
Get_Rwa_Routes("GET RWACHS", VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID);
    
}
})
}
$(document).on('click', '.RemoveRWASh', function () {
var ActionType = "Delete RWACHS";
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
var DeliveryRouteID = $(this).attr("deliveryrouteid");
var DeliveryRouteName = "";
var DeliveryRouteDescription = "";
var RWACHSID = $(this).attr("rwachsid");
var FeedChannelID = "";
var AddressID = "";
RemoveRoutesRWA(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID);
});
function RemoveRoutesRWA(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID) {
$.ajax({
type: 'GET',
url: '/Home/crm_insert_feed_Listing_vendor_warehouse_DeliveryRoutes',
data: {
ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, WarehouseStreetAddressID: WarehouseStreetAddressID, DeliveryRouteID: DeliveryRouteID,
DeliveryRouteName: DeliveryRouteName, DeliveryRouteDescription: DeliveryRouteDescription, RWACHSID: RWACHSID, FeedChannelID: FeedChannelID,
AddressID: AddressID
},
async: false,
success: function (response) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Done</div></div>' });
Get_Rwa_Routes("GET RWACHS", VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID);

}
})
}
$(document).on('click', '.GetRouteRWACHS', function ()
{
var vendorfeedchannelid = $(this).attr("vendorfeedchannelid");
var warehousestreetaddressid = $(this).attr("warehousestreetaddressid");
var deliveryrouteid = $(this).attr("deliveryrouteid");
var deliveryroutename = $(this).attr("deliveryroutename");
$(".RoutesRWANames").attr("vendorfeedchannelid", vendorfeedchannelid);
$(".RoutesRWANames").attr("warehousestreetaddressid", warehousestreetaddressid);
$(".RoutesRWANames").attr("deliveryrouteid", deliveryrouteid);
$(".RoutesRWANames").attr("deliveryroutename", deliveryroutename);
var ActionType = "GET RWACHS";
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
var DeliveryRouteID = $(this).attr("deliveryrouteid");
var DeliveryRouteName = "";
var DeliveryRouteDescription = "";
var RWACHSID = "";
var FeedChannelID = "";
var AddressID = "";
Get_Rwa_Routes(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID);
});

function Get_Rwa_Routes(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryRouteID, DeliveryRouteName, DeliveryRouteDescription, RWACHSID, FeedChannelID, AddressID)
{
$.ajax({
type: "GET",
url: '/Home/Get_crm_insert_feed_Listing_vendor_warehouse_DeliveryRoutes',
data: {
ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, WarehouseStreetAddressID: WarehouseStreetAddressID, DeliveryRouteID: DeliveryRouteID,
DeliveryRouteName: DeliveryRouteName, DeliveryRouteDescription: DeliveryRouteDescription, RWACHSID: RWACHSID, FeedChannelID: FeedChannelID,
AddressID: AddressID
},
async: false,
success: function (response) {
$(".GetAllRWAForDeliveryRoutes").html(" ");
$.each(response, function (i) {
$(".GetAllRWAForDeliveryRoutes").append('<div class="d-flex alignv white padding5px borderbottom1pxed">'+
'<div class="fg1 bold4 text_ellipse1lines">' + response[i].SocietyRWADescription + '</div>' +
'<a href="#!" class="box25px mw25px f15px circle waves-effect red-text point-flex material-iconsRemoveRWASh" VendorFeedChannelID="' + response[i].VendorFeedChannelID + '" WarehouseStreetAddressID="' + response[i].WarehouseStreetAddressID + '" DeliveryRouteID="' + response[i].DeliveryRouteID + '" RWACHSID="' + response[i].RWACHSID + '">delete</a>' +
'</div>');

});
}
});
}
$(document).on('click', '.GetAllSocietyPop', function () {
 
$("#GetAllSocetyForRoutes").modal("open");
});

$(document).on('click', '.SelectTheDeliveryRoutes', function () {

var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
var DeliveryRouteID = $(this).attr("deliveryrouteid");
var DeliveryRouteName = $(this).attr("deliveryroutename");
$(".GetAllRoutes").attr("deliveryrouteid", DeliveryRouteID);
$(".GetAllRoutes").attr("deliveryroutename", deliveryroutename);
});

$(document).on('keyup', '.Routes_RWA_Society', function () {
var Srach = $(".Routes_RWA_Society ").val();
var district_id = ""
if ($(".Routes_RWA_Society ").val().length > 3) {
GetAllSocietyForRoutes(Srach, district_id);
}
});
function GetAllSocietyForRoutes(Srach, district_id)
{
var CHSRWAID = 0;
$.ajax({
type: "GET",
url: "/workplace/show_SocietyRWA",
data: { Srach: Srach, district_id: district_id, CHSRWAID: CHSRWAID },
async: false,
success: function (response) {
$(".AllSocietyRoues").html(" ");
$.each(response, function (i) {
$(".AllSocietyRoues").append('<a href="#!" class="data-list-item collection-item black-text text-darken-5 GetAllSocietyId selectedSocietyForRoutes" CHSRWAID="' + response[i].CHSRWAID + '" AddressLine1="' + response[i].AddressLine1 + '" AddressLine2="' + response[i].AddressLine2 + '"Pincode="' + response[i].Pincode + '" LocalityID="' + response[i].LocalityID + '" latitude="' + response[i].latitude + '" longitude="' + response[i].longitude + '" LocalityIDs="' + response[i].LocalityIDs + '">' + response[i].SocietyRWADescription + " , " + response[i].LocalityID + " , " + response[i].CityID + '</a>');

});
}
});
}
$(document).on("keyup", ".filter_input", function ()
{
var value = $(this).val().toLowerCase();
$(".filter_input").closest(".filterbox").find(".filter_element").filter(function ()
{
$(this).toggle($(this).text().toLowerCase().indexOf(value) > -1)
});

});