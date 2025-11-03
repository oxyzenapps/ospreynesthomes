var tabsSelction = null;
var FromType = "";
function contactcompanyModal(modalPara, tabtype, From) {
    var contactCompany = $("#hisab-kitab-AddNew-Contact")
    contactCompany.modal({
        onOpenStart: function (modal, trigger) {
            $("#ContactCompanytabs").addClass("hide");
            FromType = From;
            if (tabtype == "CompanyOnly") {
                $("#a_contact").hide();
                $("#a_company").show();
                CompanyDetailListAG()

            } else if (tabtype == "ContactOnly") {
                $("#a_contact").show();
                $("#a_company").hide();

            }
            else {
                $("#ContactCompanytabs").removeClass("hide");
                contactCompany.find(".tabs").tabs();
                setTimeout(function () {
                    tabsindicators(contactCompany);
                }, 100)
            }

        },
        onCloseStart: function (modal, trigger) {
            tabtype = null
        }

    });
    if (modalPara == "open") {
        contactCompany.modal(modalPara)
    }
    else if (modalPara == "close") {
        contactCompany.modal(modalPara)
    }

}
function CompanyDetailListAG() {
angular.element(document.getElementById('CompanyContactContainer')).scope().CompanyDetailList();
}

 
app.controller("AddCompanyContact", function ($scope, $http, $timeout, $filter, $compile, $rootScope)
{
    GetAllChatParticipantsHisabKitab("", "0", 1, "20");
$(document).on("click", ".UpdateEntityDetails", function ()
{

var Applicant_id = $(this).attr("FeedChannelParticipantGroupID");
var FilterName = "";
var Pageid = "1";
var FeedChannelID = $(this).attr("entityfeedchannelid");
var CompanyID = "0";
var PageSizees = "20";
$(".GetAllCompany").attr("Applicant_id", Applicant_id);
$(".GetAllCompany").attr("FeedChannelID", FeedChannelID);
$(".HideClassContactSearch").addClass("hide");
$(".SearchCompanyName").addClass("hide");
People_Profile_Details(Applicant_id, FeedChannelID); 
Company_Profile_Details(Applicant_id, FilterName, CompanyID, Pageid, FeedChannelID, PageSizees);

});

function People_Profile_Details(ContactID, FeedChannelID)
{
$http.get("/Home/People_Profile_Details?ContactID=" + ContactID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
$scope.ProfileDetails = response.data;
setTimeout(dom_pxvalue, 100);
var feedchannellogo = $scope.ProfileDetails.Logo;
var feedchanneltitle = $scope.ProfileDetails.Title;
var feedchannelid = $scope.ProfileDetails.FeedChannelID;
SetCRMFormDetails(feedchanneltitle, feedchannellogo, feedchannelid);
$('.dropdown-trigger').dropdown();
});
}
$(document).on("click", ".AddNewGovId", function () {
Government_IDs();

});
$(document).on("keyup", ".SearchCompanyName", function (e) {
var Applicant_id = "";
var FilterName = $(this).val();
var Pageid = "1";
var FeedChannelID = "";
var CompanyID = "";
var PageSizees = "30";
if (FilterName.length > 3) {
Company_Profile_Details(Applicant_id, FilterName, CompanyID, Pageid, FeedChannelID, PageSizees);
}
});
$(document).on("click", ".GetAllCompany", function (e)
{ 
var types = $(this).attr("types");
if (types == "Hisabkitab")
{

 
CompanyProfileComp();
}
else
{
ProfileCompanyAdd(0);
$scope.CompanyDetailList() 
}


});


function ProfileCompanyAdd(CompanyID)
{
$.ajax({
type: "GET",
url: "/web/ProfileCompanyAdd",
data: {
CompanyID: CompanyID,

},
async: false,
success: function (response) {
var result = $compile(response)($scope);
$("#ProfileCompany").html(result);
//setTimeout(function () {
//$("#txtCompanytypeId").formSelect();
//$("#txtTaxStatusID").formSelect();

//}, 500);
    //fselect($("#txtTaxStatusID"));
}
})
}
$(document).on("click", ".Hk_New_Add", function () {
var ssn = $(this).attr("applicant_id");
var FeedChannelID = 0;
City_ContactType()
Get_Current_Locations(ssn, FeedChannelID);
});
function City_ContactType()
{
$http.get("/Home/City_ContactType").then(function mySuccess(response) {
$scope.CityContact = response.data;

});
}
function Get_Current_Locations(ssn, FeedChannelID)
{
window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
$.ajax({
type: "GET",
url: "/workplace/GetCurrentLocationProgram",
data: { ssn: ssn, FeedChannelID: FeedChannelID},
async: false,
success: function (response) {
$(".OpenNewAdd_Pop").attr("latitude", response[0].latitude);
$(".OpenNewAdd_Pop").attr("longitude", response[0].longitude); 
var arr = response[0].Address.split(',');
$("#address1").val(arr[0]);
$("#address2").val(arr[1] + arr[2]);
var length = parseInt(arr.length) - 2;
var pincode = arr[length];
var pincode = pincode.replace(/[^0-9]/g, '');
$("#pincode").val(pincode);
$("#RWA_Society").attr("latitude", response[0].latitude);
$("#RWA_Society").attr("longitude", response[0].longitude);
$("#City").attr("localityid", response[0].LocalityID);
$("#City").attr("district_id", response[0].CityID);
if (response[0].locality_name == null || response[0].locality_name == "" || response[0].locality_name == 0) {
$("#City").val(response[0].district_name);
}
else {
$("#City").val(response[0].locality_name + "," + response[0].district_name);
}


$("#RWA_Society").attr("latitude", response[0].latitude);
$("#RWA_Society").attr("longitude", response[0].longitude);
M.textareaAutoResize($('#address1'));
M.updateTextFields();
initializeMap(parseFloat(response[0].latitude), parseFloat(response[0].longitude))
}
});
}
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


function CompanyProfileComp() {
$.ajax({
type: "GET",
url: "/web/PartialProfileCompany",
data: {},
async: false,
success: function (response) {
var result = $compile(response)($scope);
$("#partial_CompanyProfileCompany").html(result);
}
})
}

$scope.CompanyDetailList = function ()
{

var Applicant_id = $(".GetAllCompany").attr("Applicant_id");
var FilterName = "";
var Pageid = "1";
var FeedChannelID = $(".GetAllCompany").attr("FeedChannelID");
var CompanyID = "";
var PageSizees = "20";
if (Applicant_id == undefined || Applicant_id == "", Applicant_id = "") {
Applicant_id = "";
}
if (FeedChannelID == undefined || FeedChannelID == "", FeedChannelID = "") {
FeedChannelID = "0";
}
Company_Profile_Details(Applicant_id, FilterName, CompanyID, Pageid, FeedChannelID, PageSizees);
}
function Company_Profile_Details(Applicant_id, FilterName, CompanyID, Pageid, FeedChannelID, PageSizees) {
$http.get("/Home/Company_Profile_Details?Applicant_id=" + Applicant_id + "&FilterName=" + FilterName + "&CompanyID=" + CompanyID + "&Pageid=" + Pageid + "&FeedChannelID=" + FeedChannelID + "&PageSizees=" + PageSizees).then(function mySuccess(response) {
$scope.CompanyProfiledetails = response.data;
setTimeout(function () {
if (FromType == "Pages") {
$(".Link_buttoncode").removeClass("hide");
}
else {
$(".Link_buttoncode").addClass("hide");
}
},500)

});
}
$(document).on("change", "#AddnewContactImages", function () {
    resizePhotos(this).then((response) => {
        for (var i = 0; i < $("#AddnewContactImages").get(0).files.length; ++i) {
            $("#AddImagesFiles").attr("src", URL.createObjectURL($("#AddnewContactImages").get(0).files[i]));
        }
    });
});


$(document).on("click", ".AddNewContact", function ()
{
var From = $(this).attr("From");
if (From == "LeadUser") {
$(".filterChatclearHishavKitab").addClass("disabled")
$(".GetAllCompany").addClass("disabled");
}
else {
$(".filterChatclearHishavKitab").removeClass("disabled")
$(".GetAllCompany").removeClass("disabled");
}
var name = $("#AddNewContactName").val();
var password = "";
var email = $("#AddNewContactemail").val();
var mobile = $("#AddContactMobileNumber").val();
var DateofBirth = $("#AddContactDateofBirth").val();
var AnnivDate = $("#AddContactAnnivDate").val();
var ContactID = $(this).attr("Applicant_ID");
var FeedChannelID = $(this).attr("FeedChannelID");

if (name == undefined || name == "") {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Contact Name</div></div>' });
return false;
}
else if (email == undefined || email == "") {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Contact Email</div></div>' });
return false;
}
else if (mobile == undefined || mobile == "") {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Contact Mobile Number</div></div>' });
return false;
}
else {
if (ContactID != "" && ContactID != undefined) {
ode_update_contact_birthDetails(ContactID, DateofBirth);
Update_Contact(ContactID, FeedChannelID, Gender, salutation, Email, mobile_no, Name);
}
else {
Add_New_Contact(name, password, email, mobile, DateofBirth);
}

}

})
function ode_update_contact_birthDetails(ContactID,DOBTime) {
$http.get("/workplace/ode_update_contact_birthDetails?ApplcantID=" + ContactID + "&DOBTime=" + DOBTime).then(function mySuccess(response) {
});
}
function Add_New_Contact(name, password, email, mobile, DateofBirth) {
var FeedChannelID = "";
var ContactID = "";
var ResValue = [];
var From = "CreateNewEntry";
$.ajax({
url: "/Home/CheckRegistration",
type: 'GET',
data: { name: name, password: password, email: email, mobile: mobile },
async: false,
success: function (response) {

if (response.length > 0) {
ResValue = response.split(",");
FeedChannelID = ResValue[0];
ContactID = ResValue[1];
Get_Page_Details(FeedChannelID, From);
ode_update_contact_birthDetails(ContactID, DateofBirth);
uploadprofilepic(ContactID, FeedChannelID);
if (window.location.href.indexOf("/OxyzenCRM/LeadIndex") != -1) {
var BuyerSetID = $rootScope.BuyerSetID;
var Contact_FormType = $rootScope.Contact_FormType;
$rootScope.Re_insert_buyers("Insert", BuyerSetID, FeedChannelID, "0", "", "", "0", "0", "", "0", "0", "0", Contact_FormType);
}

}
}
});
}

function Update_Contact(ContactID, FeedChannelID, Gender, salutation, Email, mobile_no, Name)
{
var From = "CreateNewEntry";
$.ajax({
url: "/workplace/UpdateUserEmail",
type: 'GET',
data: { ContactID: ContactID, Gender: Gender, salutation: salutation, Email: Email, mobile_no: mobile_no, Name: Name},
async: false,
success: function (response)
{
Get_Page_Details(FeedChannelID, From);
uploadprofilepic(ContactID, FeedChannelID);
if (window.location.href.indexOf("/OxyzenCRM/LeadIndex") != -1)
{
var BuyerSetID = $rootScope.BuyerSetID;
var Contact_FormType = $rootScope.Contact_FormType;
$rootScope.Re_insert_buyers("Insert", BuyerSetID, FeedChannelID, "0", "","", "0", "0", "", "0", "0", "0", Contact_FormType);

}
}
});
}
function uploadprofilepic(ContactID, FeedChannelID) {
var FeedID = "";
var ObjectId = "";
var FullPath = "";
var applicant_id = ContactID;
var fileUpload = $("#AddnewContactImages").get(0);
var files = fileUpload.files;
var fileData = new FormData();
if (files != undefined) {
if (files.length > 0) {
for (var i = 0; i < files.length; i++) {
fileData.append(files[i].name, files[i]);
}
$.ajax({
url: "/workplace/UpdateProfileImage?ContactID=" + applicant_id + "&DateOfBirth=" + $("#DateofBirth").val() + "&type=0",
type: "POST",
contentType: false, // Not to set any content header
processData: false, // Not to process data
data: fileData,

success: function (response) {
FeedID = response.FeedID;
ObjectId = response.ObjectId;
FullPath = response.FullPath;
$.ajax({
url: "/workplace/UpdateProfileImage?ContactID=" + applicant_id + "&DateOfBirth=" + $("#DateofBirth").val() + "&type=1",
type: "POST",
contentType: false, // Not to set any content header
processData: false, // Not to process data
data: fileData,

success: function (response1) {
$.ajax({
type: "GET",
url: "/workplace/AddFeaturedImages",
data: { ImageNo: 1, ObjectID: ObjectId },
async: false,
success: function (response2) {
People_Profile_Details(ContactID, FeedChannelID);
}
})
}
})

}
})

}
else {
People_Profile_Details(ContactID, FeedChannelID);
}
}
else {
People_Profile_Details(ContactID, FeedChannelID);
}
 

}
$(document).on("click", "#SaveGovermentDocument", function () {
var ContactID = $(".AddNewContact").attr("applicant_id");
var FeedChannelID = $(".AddNewContact").attr("feedchannelid");
var WebsiteID = 9;
var PrevPage = "";
var ID_Number = $("#ID_Number").val();
var ID_Validity_Date = $("#ID_Validity_Date").val();
var ID_Issue_Date = $("#ID_Issue_Date").val();
var description = $("#description").val();
var Government_ID = $("#Government_ID option:selected").val();
var file_bill = document.getElementById("DocumentFrentside").files[0];
if (Government_ID == 2 && $("#ID_Number").val().length == 12) {
if ($("#ID_Number").val().length == 12) {

}
else {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Valid Number</div></div>' });
return false;

}


}
if (ID_Number == "" || ID_Number == null || ID_Number == undefined) {

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Document Nuumber</div></div>' });
return false;
}

else if (Government_ID == "" || Government_ID == null || Government_ID == undefined) {


M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Document Type</div></div>' });
return false;

}

else if (description == "" || description == null || description == undefined) {

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Document description</div></div>' });
return false;



}
else if (file_bill == "" || file_bill == null || file_bill == undefined) {

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Document Document Image</div></div>' });
return false;

}
else {

var data = new FormData();
data.append("ID_Number", ID_Number);
data.append("ID_Validity_Date", ID_Validity_Date);
data.append("ID_Issue_Date", ID_Issue_Date);
data.append("Government_ID", Government_ID);
data.append("file_bill", file_bill);
data.append("ContactID", ContactID);
$.ajax({
cache: false,
type: "POST",
url: '/Home/UploadPanCard',
data: data,
processData: false,
contentType: false,
complete: function (data) {
if (data == 1) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Save Goverment ID</div></div>' });
}
else {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons red-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Not Saved</div></div>' });
}

People_Profile_Details(ContactID, FeedChannelID);
},
error: function (xhr, ajaxOptions, thrownError) {
},
traditional: true
})
}
});
$(document).on("click", ".DeleteGovermentId", function () {
var ContactID = $(".AddNewContact").attr("applicant_id");
var FeedChannelID = $(".AddNewContact").attr("feedchannelid");
var WebsiteID = 9;
var Government_ID = $(this).attr("government_id");
$.ajax({
url: "/Home/DeleteGovermentID",
type: 'Get',
data: {
ContactID: ContactID,
Government_ID: Government_ID,
},
async: false,
success: function (response) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons red-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Goverment Id Deleted</div></div>' });
People_Profile_Details(ContactID, FeedChannelID);

}
});

});
$(document).on("click", ".EditGovermentId", function () {
var ContactID = $(".AddNewContact").attr("applicant_id");
var Government_ID = $(this).attr("government_id");
$.ajax({
type: "Get",
url: "/Home/GetCustomerDocumentID",
data: { ContactID: ContactID, Government_ID: Government_ID },
success: function (response) {

$("#description").val(response[0].description);
$("#ID_Issue_Date").val(response[0].ID_Issue_Date);
$("#ID_Validity_Date").val(response[0].ID_Validity_Date);
$("#ID_Number").val(response[0].ID_Number);
$.ajax({
type: "Get",
url: "/Home/GetGovernment_ID",
data: {},
success: function (response) {
$("#Government_ID").html(" ");
$("#UpdateGovernment_ID").html(" ");
$.each(response, function (i) {
$("#Government_ID").append("<option distid='" + response[i].Government_ID + "' value='" + response[i].Government_ID + "'>" + response[i].Government_ID_Description + "</option>");
$("#UpdateGovernment_ID").append("<option distid='" + response[i].Government_ID + "' value='" + response[i].Government_ID + "'>" + response[i].Government_ID_Description + "</option>");
})

$(".Government_IDs").find("option[value='" + Government_ID + "']").attr("selected", "selected");
}
});
}
});
$("#addgovermentid").modal("open");
});
function Government_IDs()
{
$.ajax({
type: "Get",
url: "/Home/GetGovernment_ID",
data: {},
success: function (response) {
$("#Government_ID").html(" ");
$("#UpdateGovernment_ID").html(" ");
$.each(response, function (i) {
$("#Government_ID").append("<option distid='" + response[i].Government_ID + "' value='" + response[i].Government_ID + "'>" + response[i].Government_ID_Description + "</option>");
$("#UpdateGovernment_ID").append("<option distid='" + response[i].Government_ID + "' value='" + response[i].Government_ID + "'>" + response[i].Government_ID_Description + "</option>");
})
}
});
}

function GetAllChatParticipantsHisabKitab(SearchString, FeedChannelParticipantTypeID, PageNo, PageSize) {
$http.get(
"/workplace/GetAllChatParticipants?SearchString=" + SearchString + "&FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&WhereOneCanPostOnly=1&PageNo=" + PageNo + "&PageSize=" + PageSize)
.then(function mySuccess(response) {

if (PageNo == "1") {
$scope.ChatParticipantListHisabKitab = response.data;
}
else {
$scope.ChatParticipantListHisabKitab._Feed_Channel_List = $scope.ChatParticipantListHisabKitab._Feed_Channel_List.concat(response.data._Feed_Channel_List);

}
refreshsuggested = 0;
$("#ShowUserHishavKitab").removeClass("bottomloader");
});
}

 $(document).on("click", ".SelectionpartmainToHishavKitab", function (e)
 {

 
var feedchanneltitle = $(this).attr("feedchanneltitle");
var feedchannelid = $(this).attr("feedchannelid");
var feedchannellogo = $(this).attr("feedchannellogo");
var Phone = $(this).attr("Phone");
var Email = $(this).attr("Email");
var pageno = $(this).attr("pageno");
var participanttypeid = $(this).attr("participanttypeid");
 var feedchannelgroupid = $(this).attr("feedchannelgroupid");
 var types = $(this).attr("types");
 People_Profile_Details(feedchannelgroupid, feedchannelid);
 if (types == "Hisabkitab") {

 if (feedchannelid == 0 || feedchannelid == undefined) {
 M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">change_history</i><div class="fg1">Please Create Page Feed Channel ID</div></div>' });
 return false;
 }
 else
 {
 $(".filterChatclearHishavKitab").val(" ");
 $(".filterChatclearHishavKitab").val(feedchanneltitle);
 $("#SaleToHishabMainMesg").attr("feedchannellogo", feedchannellogo);
 $("#SaleToHishabMainMesg").attr("pageno", pageno);
 $("#SaleToHishabMainMesg").attr("participanttypeid", participanttypeid);
 $("#SaleToHishabMainMesg").attr("feedchannelgroupid", feedchannelgroupid);
 $("#SaleToHishabMainMesg").attr("feedchannelid", feedchannelid);
 $("#SaleToHishabMainMesg").attr("feedchanneltitle", feedchanneltitle);
 var FirstCharacter = "";
 var lastPostedon = $(this).attr("lastPostedon");
 if (feedchanneltitle == null || feedchanneltitle == "" || feedchanneltitle == undefined) {

 }
 else
 {
 FirstCharacter = feedchanneltitle.charAt(0);
 }

 $("#SecondSlideQuestionHishabImageFile").attr("alt_firstleter", FirstCharacter);
 $("#SecondSlideQuestionHishab").html(feedchanneltitle);
 $("#SecondSlideQuestionHishab").attr("feedchannelid", feedchannelid);
 $("#SecondSlideQuestionHishab").attr("Phone", Phone);
 $("#SecondSlideQuestionHishab").attr("Email", Email);
 $("#SecondSlideQuestionHishab").attr("logo", feedchannellogo);
 $("#SecondSlideQuestionHishab").attr("lastPostedon", lastPostedon);
 $("#SaleCustomerNameRecord").attr("feedchannelid", feedchannelid);
 $("#SecondSlideQuestionHishab").attr("Phone", Phone);
 $("#SecondSlideQuestionHishab").attr("Email", Email);
 $("#SecondSlideQuestionHishab").attr("logo", feedchannellogo);
 $("#SecondSlideQuestionHishab").attr("lastPostedon", lastPostedon);
 $("#TansctionTypemainSecondSlide").attr("transactiontypeid", feedchannelid);
 $("#TansctionTypemainSecondSlide").attr("Phone", Phone);
 $("#TansctionTypemainSecondSlide").attr("Email", Email);
 $("#TansctionTypemainSecondSlide").attr("logo", feedchannellogo);
 $("#TansctionTypemainSecondSlide").attr("lastPostedon", lastPostedon);
 $("#SecondSlideQuestionHishabImageFile").attr("src", feedchannellogo);
 $("#SecondSlideQuestionHishabImageFile").css("display", "inline");
 $("#ShowUserHishavKitab").modal("close");
 $(".DynamicSlidingmainHishavKitab").each(function () {
 if ($(this).hasClass("screenbox-active")) {
 $(this).find(".gonext_screenHishab").removeClass("NotRun");
 }
 });
 $(".NewImages").attr("src", feedchannellogo);
 $(".NewImages").attr("alt_firstleter", FirstCharacter);

 var TransactiontypesName = $("#RecordSaleHishabMain").attr("slidequestion");
     if (TransactiontypesName == null || TransactiontypesName == "" || TransactiontypesName == undefined)
     {
         TransactiontypesName = "";

 }
 else {
 TransactiontypesName = TransactiontypesName.replace("?", "");
 }
 $(".NewEntityName").html(" ");
 $(".NewEntityName").html(TransactiontypesName + " " + feedchanneltitle);
 $(".NewEntityName").attr("customerid", feedchannelid);
 $(".NewEntityName").attr("phone", Phone);
 $(".NewEntityName").attr("email", Email);



 if (lastPostedon == null || lastPostedon == "" || lastPostedon == "undefined") {
 $(".NewConnected").html("");
 }
 else {
 $(".NewConnected").html("Connected since" + " " + lastPostedon);
 }

 $(".NewEntityAmount").attr("customerid", feedchannelid);
 $(".NewEntityAmount").attr("feedchannellogo", feedchannellogo);
 $(".NewEntityAmount").attr("feedchanneltitle", feedchanneltitle);

 $(".SelectedEntityEntitySet").attr("feedchannelid", feedchannelid);
 $(".SelectedEntityEntitySet").html(" ")
 $(".SelectedEntityEntitySet").html(feedchanneltitle);

 $(".SelectedShareEntity").attr("feedchannelid", feedchannelid);
 $(".SelectedShareEntity").html(" ")
 $(".SelectedShareEntity").html(feedchanneltitle);


 $(".ARAPEntity").attr("feedchannelid", feedchannelid);
 $(".ARAPEntity").html(" ")
 $(".ARAPEntity").html(feedchanneltitle);

 $(".ArapDocumentsEntity").attr("feedchannelid", feedchannelid);
 $(".ArapDocumentsEntity").html(" ")
 $(".ArapDocumentsEntity").html(feedchanneltitle);

 $("#hisab-kitab-select-customer").modal("close");
 $("#ShowAllGroupandPages").modal("close");
 var AccountGroupNumber = "";
 var AccountHeadNumber = $("#SaleCustomerSaleHeadRecord").attr("accountheadnumber");
 var FeedChannelID = feedchannelid;
 var FromDate = "";
 var ToDate = "";
 var EntityFeedChannelID = $(".openSelectEntity").attr("feedchannel_id");
 if (FeedChannelID == null || FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == "") {
 FeedChannelID = 0;
 Get_crm_get_feed_hk_balances2(EntityFeedChannelID, AccountGroupNumber, AccountHeadNumber, FeedChannelID, FromDate, ToDate);
 }
 else if (AccountHeadNumber == null || AccountHeadNumber == "" || AccountHeadNumber == undefined || AccountHeadNumber == "") {
 AccountHeadNumber = "";
 Get_crm_get_feed_hk_balances2(EntityFeedChannelID, AccountGroupNumber, AccountHeadNumber, FeedChannelID, FromDate, ToDate);
 }
 else {
 AccountHeadNumber = "";
 Get_crm_get_feed_hk_balances2(EntityFeedChannelID, AccountGroupNumber, AccountHeadNumber, FeedChannelID, FromDate, ToDate);
 }
 var From = "NewEntry";
 var ContactAddressID = 0; 
 Get_Page_Details(feedchannelid, From);
 Get_FeedChannel_Address(feedchannelid, ContactAddressID);
 }
 }
 else
 {
 
 SetCRMFormDetails(feedchanneltitle, feedchannellogo, feedchannelid);
 }

});
function SetCRMFormDetails(feedchanneltitle, feedchannellogo, feedchannelid)
{
var Contact_FormType = $rootScope.Contact_FormType;
if (Contact_FormType == "POA Attorney Holder") {
$rootScope.POA_UserName = feedchanneltitle;
$rootScope.POA_UserPic = feedchannellogo;
$rootScope.POA_UserFeedChannelID = feedchannelid;
}
else if (Contact_FormType == "Autorised Signatory") {
$rootScope.Autorised_UserName = feedchanneltitle;
$rootScope.Autorised_UserPic = feedchannellogo;
$rootScope.Autorised_UserFeedChannelID = feedchannelid;
}
else if (Contact_FormType == "Board Resolution") {
$rootScope.Board_UserName = feedchanneltitle;
$rootScope.Board_UserPic = feedchannellogo;
$rootScope.Board_UserFeedChannelID = feedchannelid;
}
}
function Get_FeedChannel_Address(EntityFeedChannelID, ContactAddressID) {
$.ajax({
url: "/Home/Crm_Get_All_Address",
data: { EntityFeedChannelID: EntityFeedChannelID, ContactAddressID: ContactAddressID },
async: false,
success: function (Response) {
if (Response.length > 2) {
Crm_Get_All_Address(EntityFeedChannelID, ContactAddressID);

$("#hisab-kitab-account-setting-Address-Billing").modal("open");
}
else {
$.each(Response, function (i) {
$("#SaleCustomerTypeAmountRecord").attr("ContactAddressID", Response[i].ContactAddressID);
$("#SaleCustomerTypeAmountRecord").attr("CityID", Response[i].CityID);
$("#SaleCustomerTypeAmountRecord").attr("LocalityID", Response[i].LocalityID);
$("#SaleCustomerTypeAmountRecord").attr("StateID", Response[i].StateID);
$("#SaleCustomerTypeAmountRecord").attr("CountryID", Response[i].CountryID);
});
}

}
});
}
function Get_crm_get_feed_hk_balances2(EntityFeedChannelID, AccountGroupNumber, AccountHeadNumber, FeedChannelID, FromDate, ToDate) {
var PostingTypeID = 1;
var AddressID = $(".SelectedAddress").attr("lastuserhisaabkitaabaddressid");
if (AddressID == undefined || AddressID == "") {
AddressID = 0;
}
if (FeedChannelID == null || FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == 0 || FeedChannelID == " ") {
FeedChannelID = 0;
}
else if (AccountHeadNumber == null || AccountHeadNumber == "" || AccountHeadNumber == undefined || AccountHeadNumber == 0 || AccountHeadNumber == " ") {
AccountHeadNumber = "";
}
else {
AccountHeadNumber = "";
}

$.ajax({
url: "/Home/crm_get_feed_hk_balances",
data: { EntityFeedChannelID: EntityFeedChannelID, AccountGroupNumber: AccountGroupNumber, AccountHeadNumber: AccountHeadNumber, FeedChannelID: FeedChannelID, FromDate, ToDate, PostingTypeID: PostingTypeID, AddressID: AddressID },
success: function (res) {
if (res.length > 0) {
var Amount = res[0].ClosingBalance;
var TotalBalanceAmout = 0;
var dir1 = $("#SaleCustomerTypeAmountRecord").attr("direction");
if (FeedChannelID > 0) {
if (dir1 == "db") {
$(".DEbitCustomerPreviusBalance").html('<i><span class="red-text" d="SaleCustomerPreviousBalanceRecord"> <span class="">' + " " + " " + Amount + '</span>&nbsp;</span></i>');
}
else {
$(".DEbitCustomerPreviusBalance").html('<i><span class="green-text" d="SaleCustomerPreviousBalanceRecord"> <span class="">' + " " + " " + Amount + '</span>&nbsp;</span></i>');
}

}
var dir2 = $("#SaleCustomerSaleHeadEntryAmountRecord").attr("direction");
if (AccountHeadNumber > 0) {
if (dir2 == "db") {
$(".CreditCustomerPreviusBalance").html('<i><span class="red-text" d="SaleCustomerPreviousBalanceRecord"> <span class="">' + " " + " " + Amount + '</span>&nbsp;</span></i>');
}
else {
$(".CreditCustomerPreviusBalance").html('<i><span class="green-text" d="SaleCustomerPreviousBalanceRecord"> <span class="">' + " " + " " + Amount + '</span>&nbsp;</span></i>');
}
}




}



}
});


}
function Get_Page_Details(LoginFeedChannelID, From)
{
$.ajax({
url: "/Home/crm_feed_Get_FeedChannel_Details",
type: 'GET',
data: { LoginFeedChannelID: LoginFeedChannelID },
async: false,
success: function (response) {

if (From == "NewEntry")
{
$("#SaleToHishabMainPhone").attr("href", " ");
$("#SaleToHishabMainPhone").attr("href", "tel:" + response[0].Mobile);
$("#SaleToHishabMainMesg").attr("feedchannellogo", response[0].Logo);
$("#SaleToHishabMainMesg").attr("feedchannelgroupid", response[0].FeedChannelParticipantGroupID);
$("#SaleToHishabMainMesg").attr("feedchannelid", response[0].FeedChannelID);
$("#SaleToHishabMainMesg").attr("feedchanneltitle", response[0].Title);
$("#SaleToHishabMainMesg").attr("participanttypeid", response[0].FeedChannelParticipantTypeID);
$("#SaleToHishabMainMesg").attr("feedchannelbanner", response[0].Banner);
$("#SaleToHishabMainMesg").attr("isblocked", "0");
$("#SaleToHishabMainMesg").attr("loginfeedchannelid", response[0].FeedChannelParticipantTypeID);

}
else if(From == "CreateNewEntry")
{
$(".ReplaceAccountHeads").val(response[0].Title);
$(".ReplaceGroups").html("Connected Since" + " " + response[0].ConnectedSince );
$(".ReplaceAccountHeads").attr("accountheadnumber", "");
$(".ReplaceAccountHeads").attr("defaultgroupnumber","");
$(".ReplaceAccountHeads").attr("customerid", response[0].FeedChannelID);
$(".AddNewLineValuesAccountHeadNumber").attr("accountheadnumber","");
$(".AddNewLineValuesAccountHeadNumber").attr("defaultgroupnumber", "");
$(".AddNewLineValuesAccountHeadNumber").attr("customerid",response[0].FeedChannelID);
$(".AddNewLineValuesAccountHeadNumber").attr("accountorentity","1");



$(".ReplaceImages").attr("alt_firstleter", response[0].Title.charAt(0));
}
else
{
$("#EntityFallower").html(response[0].Followers);
$("#EntityFallowings").html(response[0].Following);
$("#EntityFeedChannelTitles").html(response[0].Title);
$("#EntityLogo").attr("src", response[0].Logo);
$("#EntityFeedBanner").attr("src", response[0].Banner);

$(".openSelectEntity").attr("FeedChannelParticipantTypeID", response[0].FeedChannelParticipantTypeID);
$(".openSelectEntity").attr("FeedChannelStatusID", response[0].FeedChannelStatusID);
$(".openSelectEntity").attr("TaxStatusID", response[0].TaxStatusID);

$(".SelectedAddress").attr("FeedChannelParticipantTypeID", response[0].FeedChannelParticipantTypeID);

$("#EntityFeedBanner").attr("alt_firstleter", response[0].Title.slice(0, 1))
$("#SettingsEntityLogo").attr("src", response[0].Logo);
$("#SettingsEntityLogo").attr("alt_firstleter", response[0].Title.slice(0, 1))


}
}
});
}

$(document).on("keyup", ".filterChatclearHishavKitab", function (e) {
var participanttypeid = "0";
var SearchString = $(this).val();
if (SearchString.length > 3) {
GetAllChatParticipantsHisabKitab(SearchString, participanttypeid, "0", "20");
e.stopImmediatePropagation();
}
});
$(document).on("click", ".filterChatclearHishavKitab", function (e) {
var participanttypeid = "0";
var StringValues = $("#AddcompanyContacts").val();
GetAllChatParticipantsHisabKitab(StringValues, participanttypeid, "0", "20");
e.stopImmediatePropagation();
});
//function GetAllChatParticipantsHisabKitab(SearchString, FeedChannelParticipantTypeID, PageNo, PageSize) 
//{
//var pageid = 1;
//if (PageNo == "" || PageNo == undefined || PageNo == 0) {
//pageid = 1;
//}
//$http.get("/workplace/GetAllChatParticipants?SearchString=" + SearchString + "&FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&WhereOneCanPostOnly=1&PageNo=" + pageid + "&PageSize=" + PageSize)
//.then(function mySuccess(response) {

//if (PageNo == "1") {
//$scope.ChatParticipantListHisabKitab = response.data;
//}
//else {
//PageNo = 1;
//$scope.ChatParticipantListHisabKitab._Feed_Channel_List = $scope.ChatParticipantListHisabKitab._Feed_Channel_List.concat(response.data._Feed_Channel_List);

//}
//refreshsuggested = 0;
//$("#ShowUserHishavKitab").removeClass("bottomloader");
//});
//}

});