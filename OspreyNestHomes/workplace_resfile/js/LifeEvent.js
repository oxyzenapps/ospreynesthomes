 
$(document).on("click", ".GetResponseJobs", function () {
var ListingByFeedChannelID = $("#user_FeedChannelID").val();

$.ajax({
url: "/home/crm_get_Feed_UserPreferences",
data: {},
async: false,
success: function (Response) {
$("#SelectResponsePageGroup").attr("feedchannel_id", Response.ListingFeedChannelID);
$("#SelectResponsePageGroup").html(Response.ListingFeedChannelTitle);
ListingByFeedChannelID = Response.ListingFeedChannelID;
}
});
var ListingCategory = $("#CommonJobsPages").attr("FeedListCategory");
$("#MagageTypeResponse").html("Manage" + " " + ListingCategory);
GetJobResponse(ListingByFeedChannelID);
});
$(document).on("click", ".postjobListing", function () {
var ListingID = $(this).attr("ListingID");
var ActionId = $(this).attr("ActionId");
$.ajax({

url: "/workplace/crm_update_feed_listing_for_job",
data: { ListingID: ListingID, ActionId: ActionId },
success: function (data)
{
$("#GetAllManagePost").modal("close");
}
});
var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
GetJobResponse(ListingByFeedChannelID);

});
$(document).on("click", ".removejobListing", function () {
var ListingID = $(this).attr("ListingID");
var ActionId = $(this).attr("ActionId");
$.ajax({

url: "/workplace/crm_update_feed_listing_for_job",
data: { ListingID: ListingID, ActionId: ActionId },
success: function (data) {

}
});
var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
GetJobResponse(ListingByFeedChannelID);

});

$(document).on("click", ".ExpirejobListing", function () {
var ListingID = $(this).attr("ListingID");
var ActionId = $(this).attr("ActionId");
$.ajax({
url: "/workplace/crm_update_feed_listing_for_job",
data: { ListingID: ListingID, ActionId: ActionId },
success: function (data) {

}
});
var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
GetJobResponse(ListingByFeedChannelID);
});

$(document).on("click", ".create_grapvinelisting", function ()
{
var PageType = $(this).attr("PageType");
if (PageType == "SinglePage") { }
else {
$("#create_grapvinelisting").modal("open");
}
});
function GetJobResponse(ListingByFeedChannelID) {
if (ListingByFeedChannelID == null || ListingByFeedChannelID == undefined || ListingByFeedChannelID == "")
{
$.ajax({
url: "/home/crm_get_Feed_UserPreferences",
data: {},
async:false,
success: function (Response)
{
$("#SelectResponsePageGroup").attr("feedchannel_id", Response.ListingFeedChannelID);
$("#SelectResponsePageGroup").html(Response.ListingFeedChannelTitle);
ListingByFeedChannelID = Response.ListingFeedChannelID;
}
});
 
}
var VendorFeedChanelID = "0";
var TopicIDList = "0";
var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
if (ListingCategoryID == null || ListingCategoryID == undefined || ListingCategoryID == "")
{
alert("Please select Listing Category");
return false;
}
else {
if (ListingCategoryID == 3)
{

$(".CheckCategoryType").removeClass("hide");

}
else
{
$(".CheckCategoryType").addClass("hide");
}
$.ajax({
url: "/workplace/GetJobResponse",
data: { ListingByFeedChannelID: ListingByFeedChannelID, ListingCategoryID: ListingCategoryID },
success: function (Response) {
$("#responses_grapevinelisting").html(" ")
$("#responses_grapevinelisting").html(Response);
}
});
$.ajax({
url: "/workplace/GetManagePostLstings",
data: { ListingByFeedChannelID: ListingByFeedChannelID, ListingCategoryID: ListingCategoryID },
success: function (Response) {
$("#ManagePostListings").html(" ")
$("#ManagePostListings").html(Response);
}
});
var CartID = "0";
$.ajax({
url: "/Home/GetVendorCartLsitings",
data: { VendorFeedChannelID: ListingByFeedChannelID, CartID: CartID },
success: function (Response) {
$("#VendorCarts").html(" ")
$("#VendorCarts").append(Response);
}
});
$.ajax({
url: "/Home/crm_get_feed_vendor_categories_brands_StockUnits",
data: { VendorFeedChanelID: ListingByFeedChannelID, FeedListCateogryID: ListingCategoryID, TopicIDList: TopicIDList },
success: function (Response) {
$("#Vendcategories").html(" ")
$("#Vendcategories").append(Response);
}
});

$("#manage_grapvinelisting").modal("open");
}
}
$(document).on("click", ".GetVendorSettings", function ()
{
var ListingByFeedChannelID=$("#SelectResponsePageGroup").attr("feedchannel_id");
if(ListingByFeedChannelID==null||ListingByFeedChannelID==undefined||ListingByFeedChannelID=="")
{
$.ajax({
url: "/home/crm_get_Feed_UserPreferences",
data: {},
async: false,
success: function (Response)
{
$("#SelectResponsePageGroup").attr("feedchannel_id", Response.ListingFeedChannelID);
$("#SelectResponsePageGroup").html(Response.ListingFeedChannelTitle);
ListingByFeedChannelID = Response.ListingFeedChannelID;
}
});

}
 
$.ajax({
url: "/Home/GetVendorSettings",
data: { VendorFeedChannelID: ListingByFeedChannelID },
success: function (Response) {
$(".VendorSettings").html(" ")
$(".VendorSettings").append(Response);
}
});
setTimeout(dom_pxvalue, 100);
$('.dropdown-trigger').dropdown();
 
});
$(document).on("click", ".GetAllVendorOrders", function ()
{
var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var RWASocietyIDList = "";
var OrderStatusIDlist = "";
var RWACHSGrouping = "0";
if (ListingByFeedChannelID == "" || ListingByFeedChannelID == null || ListingByFeedChannelID == undefined || ListingByFeedChannelID == "Oxyzen.WareHouseStreetAddressID")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Warehouse</div></div>' });
return false;
}
else
{
if (ListingByFeedChannelID == null || ListingByFeedChannelID == undefined || ListingByFeedChannelID == "")
{
$.ajax({
url: "/home/crm_get_Feed_UserPreferences",
data: {},
success: function (Response) {
$("#SelectResponsePageGroup").attr("feedchannel_id", Response.ListingFeedChannelID);
$("#SelectResponsePageGroup").html(Response.ListingFeedChannelTitle);
ListingByFeedChannelID = Response.ListingFeedChannelID;
GetAllVendorOrders(ListingByFeedChannelID, RWASocietyIDList, OrderStatusIDlist, RWACHSGrouping);
}
});

}
else
{
GetAllVendorOrders(ListingByFeedChannelID, RWASocietyIDList, OrderStatusIDlist, RWACHSGrouping);
}
}
});

function GetAllVendorOrders(ListingByFeedChannelID, RWASocietyIDList, OrderStatusIDlist, RWACHSGrouping)
{
var WareHouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid"); 
var WarehouseName = "";

$.ajax({
url: "/workplace/GetAllVendorOrder",
data: { LoginFeedChannelID: ListingByFeedChannelID,RWASocietyIDList:RWASocietyIDList,OrderStatusIDlist:OrderStatusIDlist,RWACHSGrouping:RWACHSGrouping, WareHouseStreetAddressID: WareHouseStreetAddressID},
success: function (Response) {
$(".AllOrders").html(" ")

$(".AllOrders").append(Response);
setTimeout(dom_pxvalue ,100);
$('.dropdown-trigger').dropdown();

}
});
$.ajax({
url: "/Home/GetSetWareHouseStreetAddressID",
data:{},
success: function (Response)
{
var arr = Response.split(',');
$(".Getallvendorwarehouse").attr("warehousestreetaddressid", arr[0]);
$(".Getallvendorwarehouse").html('<div class="fg1">WareHouse</div> <span class="ml5px bold">' + arr[1] + '</span><i class="material-icons ml5px">chevron_right</i>');
}
});
}
$(document).on("click", ".ClearAllChecked", function ()
{
$('.GetAllSocietyId').attr('checked', false);
$('.allselectedStatus').attr('checked', false);
});

$(document).on("click", ".ApplyVendorOrder", function ()
{
var LoginFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var RWACHSGrouping = 1;
var OrderStatusIDlist = "";
var OrderStatusID = "";
var RWASocietyIDList = "";
var RWASociety = "";
$('.AllCheckedstaus').each(function ()
{
if ($(this).prop('checked') == true)
{
OrderStatusID = $(this).attr("orderstatusid");
if (OrderStatusIDlist == null || OrderStatusIDlist == "" || OrderStatusIDlist == undefined || OrderStatusIDlist == 0) {

OrderStatusIDlist = OrderStatusID + ',';
}
else {
OrderStatusIDlist = OrderStatusIDlist + OrderStatusID + ',';

}
}
});

$('.GetAllSocietyId').each(function ()
{
if ($(this).prop('checked') == true)
{
RWASociety = $(this).attr("chsrwaid");
if (RWASocietyIDList == null || RWASocietyIDList == "" || RWASocietyIDList == undefined || RWASocietyIDList == 0)
{
RWASocietyIDList = RWASociety + ',';
}
else
{
RWASocietyIDList = RWASocietyIDList + RWASociety + ',';
}
}
});
FilterVendorOrder(LoginFeedChannelID, RWASocietyIDList, OrderStatusIDlist, RWACHSGrouping)
});
function FilterVendorOrder(LoginFeedChannelID, RWASocietyIDList, OrderStatusIDlist, RWACHSGrouping)
{
var WareHouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
$.ajax({
url: "/workplace/GetAllVendorOrder",
data: {WareHouseStreetAddressID:WareHouseStreetAddressID, LoginFeedChannelID: LoginFeedChannelID, RWASocietyIDList: RWASocietyIDList, OrderStatusIDlist: OrderStatusIDlist, RWACHSGrouping: RWACHSGrouping },
success: function (Response) {
$(".AllOrders").html(" ")
$(".AllOrders").append(Response);
setTimeout(dom_pxvalue, 100);
$('.dropdown-trigger').dropdown();

}
});

$("#manage_grapvinelisting").modal("open");
}
$(document).on("click", ".FindSocietyNames", function ()
{
var Srach = $("#GetSo_Name").val();
var district_id = "";
if (Srach == "" || Srach == null || Srach == undefined)
{

Srach = "";
}
else
{
GetVendorSociety(Srach, district_id)
}


});
function GetVendorSociety(Srach, district_id) {
$.ajax({
type: "GET",
url: "/workplace/show_SocietyRWA",
data: { Srach: Srach, district_id: district_id },
async: false,
success: function (response) {
$(".AllSocietyforVendorOrderFilter").html(" ");
$.each(response, function (i) 
{

$(".AllSocietyforVendorOrderFilter").append(' <a href="#!" class="cr_toggle d-flex alignv borderbottom1pxed c_black f17px bold padding10px">' +
'<input type="checkbox" class="cr_input GetAllSocietyId" CHSRWAID="' + response[i].CHSRWAID + '">' +
'<i class="mw30px cr_default"><span class="fa fa-square-o vam grey-text f25px"></span> </i>' +
'<i class="mw30px cr_active"><span class="fa fa-check-square-o vam blue-text f25px"></span> </i>' +
'<div class="fg1 ml10px">' + response[i].SocietyRWADescription + response[i].LocalityID + ',' + response[i].CityID + '</div></a>');


});


}
})
setTimeout(dom_pxvalue, 100);

}


$(document).on("click", ".GetVendorDetails", function () {
var ListingOrderID = $(this).attr("listingorderid");
var ListingOrderVID = $(this).attr("listingordervid");
$("#OrderPrintNumber").html("Your Order Details" + " " + ListingOrderVID);
var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
GetAllVedorOrderTab(ListingByFeedChannelID, ListingOrderID);

});

$(document).on("click", ".GetAllOrderStatus", function () {
$.ajax({
type: "GET",
url: "/workplace/Order_Status",
data: {},
async: false,
success: function (response) {
$(".AllOrderStatus").html(" ");
$.each(response, function (i) {

$(".AllOrderStatus").append('<a href="#!" class="cr_toggle d-flex alignv borderbottom1pxed c_black f17px bold padding10px">' +
'<input type="checkbox" class="cr_input allselectedStatus"OrderStatusID="' + response[i].OrderStatusID + '">' +
'<i class="mw30px cr_default"><span class="fa fa-square-o vam grey-text f25px"></span> </i>' +
'<i class="mw30px cr_active"><span class="fa fa-check-square-o vam blue-text f25px"></span> </i>' +
'<div class="fg1 ml10px">' + response[i].OrderStatus + '</div></a>');
});

}
})


});

$(document).on("click", ".CreateVenorPacket", function () {
var LoginFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var ListingOrderID = "0";
var DoPack = 1;
var OrderLineIDList = 0;
var DoBill = 0;
var PakcingIDList = 0;
var DoShip = 0;
var BillIDList = 0;

var OrderListID = 0;

$('.GetVendorCreatePacket').each(function ()
{

if ($(this).prop('checked') == true)
{
ListingOrderID = $(this).attr("listingorderid");
OrderListID = $(this).attr("orderlineid");
if (OrderListID > 0)
{
if (OrderLineIDList == null || OrderLineIDList == "" || OrderLineIDList == undefined || OrderLineIDList == 0)
{

OrderLineIDList = OrderListID;
}
else
{
OrderLineIDList = OrderLineIDList + "," + OrderListID;
}
} 
}
});
if (ListingOrderID == null || ListingOrderID == "" || ListingOrderID == undefined || ListingOrderID == 0)
{

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select One Rows</div></div>' });

return false;

}
else {
UpdateVendorOrder(LoginFeedChannelID, ListingOrderID, DoPack, OrderLineIDList, DoBill, PakcingIDList, DoShip, BillIDList)
}


});
$(document).on("click", ".CreateBill", function () {
var LoginFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var ListingOrderID = "0";
var DoPack = 0;
var OrderLineIDList="";
var DoBill= 1;
var PakcingIDList = 0;
var DoShip=0;
var BillIDList="";
var OrderListID="";
var packingslipid=0;
$('.GetVendorBill').each(function ()
{
if ($(this).prop('checked') == true) {
ListingOrderID = $(this).attr("listingorderid");
packingslipid = $(this).attr("packingslipid");
if (packingslipid==null||packingslipid == undefined || packingslipid == "")
{

}
else
{

if(PakcingIDList==null|| PakcingIDList==""||PakcingIDList==undefined ||PakcingIDList == 0)
{
PakcingIDList = packingslipid;
}
else
{
if (PakcingIDList.contains(packingslipid))
{
 
} else
{
PakcingIDList = PakcingIDList + "," + packingslipid;
}


}
}

} 
})
if (ListingOrderID == null || ListingOrderID == "" || ListingOrderID == undefined || ListingOrderID == 0)
{

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select One Rows</div></div>' });
return false;
 
}
else {
UpdateVendorOrder(LoginFeedChannelID, ListingOrderID, DoPack, OrderLineIDList, DoBill, PakcingIDList, DoShip, BillIDList)
}
});
$(document).on("click", ".SelectShippingVendor", function ()
{
var VendorFeedChannelID=$("#SelectResponsePageGroup").attr("feedchannel_id");
var WarehouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
var ListingOrderID = "";
if ($('.GetVendorShips:checked').length > 0)
{
$('.GetVendorShips').each(function () 
{
if ($(this).prop('checked')==true)
 {
ListingOrderID=$(this).attr("listingorderid");
}
});


$.ajax({
type:"GET",
url:"/Home/_GetShippingDetails",
data:{VendorFeedChannelID:VendorFeedChannelID,WarehouseStreetAddressID:WarehouseStreetAddressID},
async: false,
success: function (response)
{
$(".GetShippingDetails").html(" ");
$(".GetShippingDetails").append(response);

$.ajax({
url:"/Home/Get_Customer_Order_Details",
data:{ListingOrderID:ListingOrderID},
success: function (Response)
{
$("#ShipDeliveryTo").html(Response.ShippingToName);
$("#ShipDeliveryTo").attr("FeedChannelID", Response.FeedChannelID);
$("#ShipDestinationAddress").html(Response.DeliveryAddress);
$("#ShipDestinationAddress").attr("FeedChannelID", Response.DeliveryAddressID);
$("#ShipWarehouseName").html(Response.WarehouseName);
$("#ShipWarehouseName").attr("WareHouseStreetAddressID", Response.WareHouseStreetAddressID);
$(".CreateShipOrder").attr("ListingOrderID",ListingOrderID);
}
});
}
});

 $("#createshipping_ordership").modal("open");
}
else
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Atlease One Row</div></div>' });
return false;
 
}
});
$(document).on("click", ".CreateShipping", function () {
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var WareHouseStreetAddressID = $("#ShipWarehouseName").attr("warehousestreetaddressid");
var ListingOrderID = $("#CreateShipOrder").attr("listingorderid");
var ShippingID = $(".GetAwbNumber").attr("shipment_id");
var ShippingVendorFeedChannelID = $("#ShipmentShippingPartnerFeedChannelID").attr("shippingpartnerfeedchannelid");
var CourierServiceFeedChannelID = $("#ShipmentCourierPartnerFeedChannelID").attr("courierpartnerfeedchannelid");
var ShippingVendorTrackingID = $("#ShipAwbNumber").val();
var ShippingDateTime = $("#ShipPickDatetime").val();
var PickupDateTime = $("#PickUpDeliveryDatetime").val();
var EstimatedDeliveryDateTime = "";
var ActualDeliveryDateTime = "";
var Currency = "INR";
var ConsignmentValue = $("#ShipConsignmentValue").val();
var DeliveryCharges = $("#ShipDeliveryCharges").val();
var Insurance = "";
var CustomClearanceCharges = "";
var CustomDuty = "";
var DeliverToFeedChannelID = $("#ShipDeliveryTo").attr("feedchannelid");
var ToCollect=$("#ShipToCollect").val();
var Weight = $("#ShipItemWeight").val();
var WeightUnitID = "6";
var L = $("#ShipLength").val();
var W = $("#ShipWidth").val();
var H = $("#ShipHeight").val();
var LengthUnitID = "";
var BillIDList = "";
var DoShip = "1";
if(VendorFeedChannelID == null || VendorFeedChannelID == undefined || VendorFeedChannelID == "")
{ 
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">selectVendor</div></div>' });
return false;
}

else if(WareHouseStreetAddressID == null || WareHouseStreetAddressID == undefined || WareHouseStreetAddressID == "")
{ 
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select WareHouse</div></div>' });
return false;
}

else if(ShippingVendorFeedChannelID == null || ShippingVendorFeedChannelID == undefined || ShippingVendorFeedChannelID == "")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Shipping Vendor </div></div>' });
return false;

}
else if(CourierServiceFeedChannelID == null || CourierServiceFeedChannelID == undefined || CourierServiceFeedChannelID == "")
{

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Courier Service</div></div>' });
return false;
}
else if(ConsignmentValue == null || ConsignmentValue == undefined || ConsignmentValue == "") {

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Consignment Value</div></div>' });
return false;
}

else if(ConsignmentValue == null || ConsignmentValue == undefined || ConsignmentValue == "")
{

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Consignment Value</div></div>' });
return false;
}

else if(DeliveryCharges == null || DeliveryCharges == undefined || DeliveryCharges == "")
{

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Delivery Charges</div></div>' });
return false;
}

else if(ToCollect == null || ToCollect == undefined || ToCollect == "")
{

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter ToCollect</div></div>' });
return false;
}

else if(Weight == null || Weight == undefined || Weight == "")
{

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Weight</div></div>' });
return false;
}
else if(L == null || L == undefined || L == "")
{

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter value of L</div></div>' });
return false;
}
else if(W == null || W == undefined || W == "")
{

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter value of W</div></div>' });
return false;
}
else if (H == null || H == undefined || H == "")
{

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter value of H</div></div>' });
return false;
}
else if (ShippingID == null || ShippingID == undefined || ShippingID == "")
{

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Create Your Ship</div></div>' });
return false;
}
else if(ShippingVendorTrackingID==null||ShippingVendorTrackingID==undefined||ShippingVendorTrackingID=="")
{

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Create Your AWB</div></div>' });
return false;
}
else
{
$('.GetVendorShips').each(function ()
{
if ($(this).prop('checked') == true)
{
ListingOrderID = $(this).attr("listingorderid");
billid = $(this).attr("billingid");
if (billid == null || billid == undefined || billid == "")
{

}
else
{
if (BillIDList == null || BillIDList == "" || BillIDList == undefined || BillIDList == 0)
{

BillIDList = billid;
}
else
{
if(BillIDList.contains(billid)) {

}
else
{
BillIDList = BillIDList + "," + billid;
}

}
}
}
});

CreateShipping(VendorFeedChannelID, WareHouseStreetAddressID, ListingOrderID, ShippingID, ShippingVendorFeedChannelID, CourierServiceFeedChannelID, ShippingVendorTrackingID, ShippingDateTime, PickupDateTime, EstimatedDeliveryDateTime, ActualDeliveryDateTime, Currency, ConsignmentValue, DeliveryCharges, Insurance, CustomClearanceCharges, CustomDuty, DeliverToFeedChannelID, ToCollect, Weight, WeightUnitID, L, W, H, LengthUnitID, BillIDList, DoShip)

}
});

function CreateShipping(VendorFeedChannelID, WareHouseStreetAddressID, ListingOrderID, ShippingID, ShippingVendorFeedChannelID, CourierServiceFeedChannelID, ShippingVendorTrackingID, ShippingDateTime, PickupDateTime, EstimatedDeliveryDateTime, ActualDeliveryDateTime, Currency, ConsignmentValue, DeliveryCharges, Insurance, CustomClearanceCharges, CustomDuty, DeliverToFeedChannelID, ToCollect, Weight, WeightUnitID, L, W, H, LengthUnitID, BillIDList, DoShip)
{
WareHouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");

$.ajax({
url: "/workplace/CreateShipping",
data: {
VendorFeedChannelID:VendorFeedChannelID,WareHouseStreetAddressID:WareHouseStreetAddressID,
ListingOrderID: ListingOrderID, ShippingID: ShippingID, ShippingVendorFeedChannelID: ShippingVendorFeedChannelID, CourierServiceFeedChannelID: CourierServiceFeedChannelID,
ShippingVendorTrackingID: ShippingVendorTrackingID, ShippingDateTime: ShippingDateTime, PickupDateTime: PickupDateTime, EstimatedDeliveryDateTime: EstimatedDeliveryDateTime,
ActualDeliveryDateTime: ActualDeliveryDateTime, Currency: Currency, ConsignmentValue: ConsignmentValue,
DeliveryCharges: DeliveryCharges, Insurance: Insurance, CustomClearanceCharges: CustomClearanceCharges, CustomDuty: CustomDuty,
DeliverToFeedChannelID: DeliverToFeedChannelID, ToCollect: ToCollect, Weight: Weight, WeightUnitID: WeightUnitID,
L:L,W:W,H:H,LengthUnitID:LengthUnitID,BillIDList:BillIDList,DoShip:DoShip
},
success: function (Response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Shipping Creation Done</div></div>' });
GetAllVedorOrderTab(VendorFeedChannelID,ListingOrderID);
}
});

}

function UpdateVendorOrder(LoginFeedChannelID, ListingOrderID, DoPack, OrderLineIDList, DoBill, PakcingIDList, DoShip, BillIDList)
{
var WareHouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
$.ajax({
url: "/workplace/UpdateVendorOrder",
data: { LoginFeedChannelID: LoginFeedChannelID,WareHouseStreetAddressID:WareHouseStreetAddressID, ListingOrderID: ListingOrderID, DoPack: DoPack, OrderLineIDList: OrderLineIDList, DoBill: DoBill, PakcingIDList: PakcingIDList, DoShip: DoShip, BillIDList: BillIDList },
success: function (Response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Creation SuccessFully</div></div>' });
GetAllVedorOrderTab(LoginFeedChannelID, ListingOrderID);
}
});

}
function GetAllVedorOrderTab(ListingByFeedChannelID, ListingOrderID)
{
var Result = 0;
var WareHouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
$.ajax({
url:"/workplace/_ShopVendorTabDetails",
data: {LoginFeedChannelID:ListingByFeedChannelID,ListingOrderID:ListingOrderID,WareHouseStreetAddressID:WareHouseStreetAddressID},
success: function (Response)
{
Result = 1
$(".AllShopOrdersTabs").html(" ")
$(".AllShopOrdersTabs").append(Response);
$('.tabs').tabs();
}
});
}
$(document).on("click", ".SeeMorePostListings", function () {
var type = $(this).attr("type");
var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
GetAllManagePostListing(ListingByFeedChannelID, type);

});
$(document).on("click", ".PrintLabel", function () {
var shippingcustomer = $(this).attr("shippingcustomer");
var deliveryaddress = $(this).attr("deliveryaddress");
var shippingmobile = $(this).attr("shippingmobile");
var shippingid = $(this).attr("shippingid");
$(".ShippingLabelPrint").attr("shippingid", shippingid);
$("#ShippingNumber").html($(this).attr("shippingid"));
$("#shipAddressType").html("Home");
$("#ShipName").html(shippingcustomer);
$("#shipFlatNumber").html("");
$("#shipAddressLine1").html($(this).attr("addressline1"));
$("#shipAddressLine2").html($(this).attr("addressline2"));
$("#shipLocality").html($(this).attr("locality_name"));
$("#pincodeCity").html($(this).attr("district_name") + "-" + $(this).attr("PinCode"));
$("#shipmobile").html("Mobile " + " " + shippingmobile);
$("#print").modal("open");
});


function GetAllManagePostListing(ListingByFeedChannelID, type) {
var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
if (ListingCategoryID == null || ListingCategoryID == undefined || ListingCategoryID == "") {
alert("Please select Listing Category");
return false;
}
else {
$.ajax({
url: "/workplace/GetAllManagePostList",
data: { ListingByFeedChannelID: ListingByFeedChannelID, ListingCategoryID: ListingCategoryID, Type: type },
success: function (Response) {
$(".GetAllManagePost").html(" ")
$(".GetAllManagePost").append(Response);
}
});
$("#GetAllManagePost").modal("open");
}
}


$(document).on("click", ".ShowSingle", function () {
var ListingID = $(this).attr("ListingID");
var ListingByFeedChannelID = $(this).attr("ResponseByFeedChannelID");
GetSingleResponsePage(ListingID, ListingByFeedChannelID);

});

function GetSingleResponsePage(ListingID, ListingByFeedChannelID) {
var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");

if (ListingCategoryID == null || ListingCategoryID == "" || ListingCategoryID == undefined) {

alert("Please Select Listings Types");

return false;
}
else {

$.ajax({

url: "/workplace/GetSingleResponsePage",
data: { ListingID: ListingID, ListingByFeedChannelID: ListingByFeedChannelID, ListingCategoryID: ListingCategoryID },
success: function (Response) {
$("#singlemanage_grapevinejobpage").html(" ")
$("#singlemanage_grapevinejobpage").html(Response);

}
});
$("#singlemanage_grapevinejobpage").modal("open");
}


}



$(document).on("click", ".downloadResumes", function () {

var Path = $(this).attr("Path");

if (Path == "" || Path == null || Path == undefined) {
alert("Sorry No Resumes Found");
return;
}
else {
$("#DownloadResumeLinks").attr("href", Path);
$("#downloadresume_managejob").modal("open");
}

});
var ListingID = "";
$(document).on("click", ".ShowResponseStatus_Pop", function () {
var ListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
ListingID = $(this).attr("listingid");
$.ajax({
type: "GET",
url: "/workplace/crm_get_feed_listing_Response_Status",
data: { ListCategoryID: ListCategoryID },
async: false,
success: function (response) {
$("#StausButtons").html(" ");
$("#StausButtons").append('<a href="#!" class="material-icons f20px padding10px bold modal-close c_light_black">close</a>');
$.each(response, function (i) {

$("#StausButtons").append('<a href="#!" class="c_black d-block padding10px mtb10pxf17px bold linkactive modal-close UpdateResponsetatus"ListingCategoryID="' + response[i].ListingCategoryID + '" ListingCategoryID="' + response[i].ListingCategoryID + '" ResponseStatusID="' + response[i].ResponseStatusID + '">' + response[i].ResponseStatus + '</a>');
});

}
})
$("#editstatus_managejob").modal("open");
});


$(document).on("click", ".UpdateStar", function () {
var Starred = $(this).attr("Starred");
ListingID = $(this).attr("ListingID");
var ResponseStatusID = $(this).attr("ResponseStatusID");
$(".SingleResponseStarred").attr("responsestatusid", ResponseStatusID);
$(".SingleResponseStarred").attr("ListingID", ListingID);
if (Starred != "0" && Starred != undefined) {
$(".SingleResponseStarred[value='" + Starred + "']").prop("checked", true);
}

});
$(document).on("change", ".SingleResponseStarred", function () {
var ListingID = $(this).attr("ListingID");
var ResponseButtonID = "16";
var ResponseStatusID = $(this).attr("responsestatusid");
var Starred = $(".SingleResponseStarred:checked").attr("value");
if (Starred == undefined || Starred == "undefined") {
Starred = "0";
}
var LabelID = "1";
var ResponseText = $("#UpdateSingleResponseName").attr("ResponseText");
var ResponseName = $("#UpdateSingleResponseName").attr("Name");
var ResponseEmail = $("#UpdateSingleResponseEmail").attr("Email");
var ResponseMobile = $("#UpdateSingleResponseMobile").attr("Mobile");
var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
var ResponsebyListingID = "0";
if (ListingID == "" || ListingID == null || ListingID == undefined) {
alert("Some Thing Wrong");
return;
}
else {
$.ajax({

url: "/workplace/SaveUserResponse",
data: { ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: ResponsebyListingID, ResponseButtonID: ResponseButtonID, ResponseStatusID: ResponseStatusID, Starred: Starred, LabelID: LabelID, ResponseText: ResponseText, ResponseName: ResponseName, ResponseEmail: ResponseEmail, ResponseMobile: ResponseMobile },
success: function (Response) {
alert("Status Update");
var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
var ListingByFeedChannelID = $("#UpdateSingleResponseName").attr("ResponseByFeedChannelID");
$.ajax({
url: "/workplace/GetSingleResponsePage",
data: { ListingID: ListingID, ListingByFeedChannelID: ListingByFeedChannelID, ListingCategoryID: ListingCategoryID },
success: function (Response) {
$("#singlemanage_grapevinejobpage").html(" ")
$("#singlemanage_grapevinejobpage").html(Response);
M.toast({ html: "Star Updated" }, 1000);

}
});
}
});
}
});

$(document).on("click", ".UpdateResponsetatus", function () {
var ListingID = $(this).attr("ListingID");
var ResponseButtonID = "16";
var ResponseStatusID = $(this).attr("responsestatusid");
var Starred = $(".SingleResponseStarred:checked").attr("value");
if (Starred == undefined || Starred == "undefined") {
Starred = "0";
}
var LabelID = "1";
var ResponseText = $("#UpdateSingleResponseName").attr("ResponseText");
var ResponseName = $("#UpdateSingleResponseName").attr("Name");
var ResponseEmail = $("#UpdateSingleResponseEmail").attr("Email");
var ResponseMobile = $("#UpdateSingleResponseMobile").attr("Mobile");
var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
var ResponsebyListingID = "0";
if (ListingID == "" || ListingID == null || ListingID == undefined) {
alert("Some Thing Wrong");
return;
}
else {
$.ajax({

url: "/workplace/SaveUserResponse",
data: { ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: ResponsebyListingID, ResponseButtonID: ResponseButtonID, ResponseStatusID: ResponseStatusID, Starred: Starred, LabelID: LabelID, ResponseText: ResponseText, ResponseName: ResponseName, ResponseEmail: ResponseEmail, ResponseMobile: ResponseMobile},
success: function (Response) {
var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
var ListingByFeedChannelID = $("#UpdateSingleResponseName").attr("ResponseByFeedChannelID");
$.ajax({
url: "/workplace/GetSingleResponsePage",
data: { ListingID: ListingID, ListingByFeedChannelID: ListingByFeedChannelID, ListingCategoryID: ListingCategoryID },
success: function (Response) {
$("#singlemanage_grapevinejobpage").html(" ")
$("#singlemanage_grapevinejobpage").html(Response);
M.toast({ html: "Status Updated" }, 1000);

}
});
}
});
}

});

$(document).on("click", ".JobscPop", function () {
BindListing();
});
function BindListing() {
var res = 0;
$.ajax({
url: "/workplace/GetCommonJobListingPage",
data: {},
async: false,
success: function (Response) {
$("#OptionListingCategory").html("");
$.each(Response, function (i) {
$("#OptionListingCategory").append("<div class='padding10px d-flex-im black-text waves-effect cr_toggle waves-effect alignv alignv modal-close'>" +
"<input type='radio' class='cr_input ListingCategoryOption' name='listingoption' ListingOnlyOnTimeLine='" + Response[i].ListingOnlyOnTimeLine +"' value='" + Response[i].FeedListCategoryID + "' FeedListCategory='" + Response[i].FeedListCategory + "' FeedObjectTypeID='" + Response[i].FeedObjectTypeID + "' UnitType='" + Response[i].UnitType + "' IconPath='" + Response[i].IconPath + "'>" +
"<div class='fg1 ListingCategoryOptionText'>" + Response[i].FeedListCategory + " </div>" +
"<div class='cr_active'><i class='material-icons blue-text vam'>check</i></div>" +
"</div>");
});
$("#CommonJobsPages").html(Response[0].FeedListCategory);
$("#CommonJobsPages").attr("FeedListCategoryID", Response[0].FeedListCategoryID);
$("#CommonJobsPages").attr("FeedListCategory", Response[0].FeedListCategory);
$("#OptionListingCategory").find(".ListingCategoryOption[value='" + Response[0].FeedListCategoryID + "']").prop("checked", true);
}
});
}
$(document).on("click", ".Categorys", function () {
var FeedListCategoryID=$("#CommonJobsPages").attr("FeedListCategoryID");
$.ajax({
type: "GET",
url: "/workplace/Getcrm_feed_ListTopic",
data: { FeedListCategoryID: FeedListCategoryID },
async: false,
success: function (response) {
$(".CommonCategoryList").html(" ");
$.each(response, function (i) {

$(".CommonCategoryList").append('<a href="#!" class="crbox border_nonepaddding5px12px linkactive"><input type="checkbox" class="getCategorylist selectCategoryForStock " value="' + response[i].FeedListTopicID + '" FeedListCategoryID="' + response[i].FeedListCategoryID + '"FeedListTopic="' + response[i].FeedListTopic + '" name="a">' +
'<div class="cr_content"><div class="flexgrow1 c_black f17px">' + response[i].FeedListTopic + '</div></div></a>'); ''
});

}
})
$("#CommonCategoryList").modal("open");
});


$(document).on("click", ".GetAllSpefications", function ()
{
var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
var stockunitid = $(this).attr("stockunitid");
var stockunitvariantid = $(this).attr("stockunitvariantid");
var feedlisttopicid = $(this).attr("stockunittopicid");
 
if (FeedListCategoryID == null || FeedListCategoryID == "" || FeedListCategoryID == undefined)
{
FeedListCategoryID = 3;

}
 
if (feedlisttopicid == null || feedlisttopicid == "" || feedlisttopicid == undefined) {

alert("Please select Category First");
return false;
}
else {
$.ajax({
type: "GET",
url: "/workplace/GetAllSpecificationFilter",
data: { FeedListCategoryID: FeedListCategoryID, FeedListTopicID: feedlisttopicid },
async: false,
success: function (response) {
$(".StockItemsSpecifcations").html(" ");
$(".StockItemsSpecifcations").append(response);
$("#StockItemsSpecifcations").modal("open");
$('.tabs').tabs();
$(".ApplForFilter").attr("stockunitid", stockunitid);
$(".ApplForFilter").attr("stockunitvariantid", stockunitvariantid);
setTimeout(dom_pxvalue, 100);
}
})
}
});

$(document).on("click", ".GetAllSpeficationsfilterforshop", function ()
{
var FeedListCategoryID = $("#CommonJobsPages").attr("feedlistcategoryid");
var feedlisttopicid = $("#SelectCategory").attr("feedlisttopicid");

if (feedlisttopicid == null || feedlisttopicid == "" || feedlisttopicid == undefined || feedlisttopicid == 0)
{
feedlisttopicid = $("#AddStockUnitVarriant").attr("stockunittopicid");

}
if(FeedListCategoryID==null||FeedListCategoryID==""||FeedListCategoryID==undefined)
{
FeedListCategoryID = 3;

}

if(feedlisttopicid==null||feedlisttopicid==""||feedlisttopicid==undefined) 
{
alert("Please select Category First");
return false;
}
else {
$.ajax({
type: "GET",
url: "/Home/GetAllSpecificationFilter",
data: { FeedListCategoryID: FeedListCategoryID, FeedListTopicID: feedlisttopicid },
async: false,
success: function (response) {
$(".StockItemsSpecifcations").html(" ");

$(".StockItemsSpecifcations").append(response);
$("#StockItemsSpecifcations").modal("open");
 
$('.tabs').tabs();
}
})
}
});
function Getcrm_feed_ListingContractType() {
var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
$.ajax({
type: "GET",
url: "/workplace/Getcrm_feed_ListingContractType",
data: { FeedListCategoryID: FeedListCategoryID },
async: false,
success: function (response) {
$(".CommonTypelist").html(" ");
$.each(response, function (i) {

$(".CommonTypelist").append('<a href="#!" class="crbox border_nonepaddding5px12px linkactive"><input type="radio" class="gettypelist selectforoffertype" value="' + response[i].ListingContractTypeID + '" FeedListCategoryID="' + response[i].ListingCategoryID + '" ListingContractType="' + response[i].ListingContractType + '" name="a">' +
'<div class="cr_content"><div class="flexgrow1 c_black f17px">' + response[i].ListingContractType + '</div></div></a>'); ''
});
}
})
}
$(document).on("click", ".Types", function () {
Getcrm_feed_ListingContractType();
 
});

$(document).on("click", ".SelectedSpecifications", function () {
var FeedListTagValueID = "";
var FeedListTagTypeName = "";
var FeedListTagValue = "";
var FeedListTagValueIDall = "";
$(".RemoveClassSpecfications").html(" ");
$(".RemoveClassSpecfications").removeClass("hide");
$('.selectSpeficationForUser').each(function () {

if ($(this).prop('checked') == true) {
FeedListTagValueID = $(this).val();
FeedListTagTypeName = $(this).attr("feedlisttagtypename");
FeedListTagValue = $(this).attr("feedlisttagvalue");

if (FeedListTagValueIDall == null || FeedListTagValueIDall == "" || FeedListTagValueIDall == undefined) {

FeedListTagValueIDall = FeedListTagValueID + ',';
}
else {
FeedListTagValueIDall = FeedListTagValueIDall + FeedListTagValueID + ',';

}
$(".RemoveClassSpecfications").append('<div class="d-flex alignv f15px c_light_black"><span class="c_light_black mw25px fa fa-dot-circle-o"></span><div class="fg1">' + FeedListTagTypeName + ' ' + FeedListTagValue + '</div> </div>');

}
});
$(".GetAllSpefications").attr("FeedListTagValueID", FeedListTagValueIDall);

});


$(document).on("click", ".selectedTypelist", function () {
var listingcontracttype = "";
var ListingContractTypeID = "";
var typeid = "";
var typelist = "";
$('.gettypelist').each(function () {
if ($(this).prop('checked') == true) {
typelist = $(this).attr("listingcontracttype");
typeid = $(this).val();

listingcontracttype = listingcontracttype + typelist + ",";
ListingContractTypeID = ListingContractTypeID + typeid + ",";
}
});

});
$(document).on("click", ".selectforoffertype", function () {
var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");

var typelist = $(this).attr("listingcontracttype");
var ListingContractTypeID = $(this).val();
if (ListingCategoryID == "9") {
$("#DatingContractType").html(typelist);
$("#DatingContractType").attr("ListingContractTypeID", ListingContractTypeID);
$(".DatingContractTypeValueShowHide").removeClass("hide");
$(".DatingContractTypeShowHide").addClass("hide");
}
else {

$("#OfferTyp2").html(typelist);
$("#OfferTyp2").attr("ListingContractTypeID", ListingContractTypeID);

if (typelist == "Free Item or Service" || typelist == "Free Shipping" || typelist == "Custom") {
$(".OfferValueShowHide").addClass("hide");
$(".OfferValueTextShowhide").removeClass("hide");
if (typelist == "Custom") {
$(".OfferValueTextShowhide").addClass("hide");
}
}
else {
$(".OfferValueShowHide").removeClass("hide");
$(".OfferValueTextShowhide").addClass("hide");
}
}

});


$(document).on("click", ".SelectedCategotylist", function () {
var feedlistcategoryid = "";
var feedlisttopic = "";
var typelist = "";
var typeid = "";
$('.getCategorylist').each(function () {

if ($(this).prop('checked') == true) {
typelist = $(this).attr("feedlisttopic");
typeid = $(this).attr("feedlistcategoryid");

feedlisttopic = feedlisttopic + typelist + ",";
feedlistcategoryid = feedlistcategoryid + typeid + ",";

}

});
$(".Categorys").html(" ");
$(".Categorys").html(feedlisttopic);
$(".Categorys").attr("feedlistcategoryid", feedlistcategoryid);


});

$(document).on("click", ".selectCategoryForStock", function () {
var feedlistcategoryid = "";
var feedlisttopic = "";
var typelist = "";
var typeid = "";

typelist = $(this).attr("feedlisttopic");
var feedlisttopicid = $(this).val();
$(".RemoveCategoryClass").removeClass("hide");
$("#SelectCategory").html(" ");
$(".SelectedCategory").html(typelist);
$(".SelectedCategory").attr("feedlisttopicid", feedlisttopicid);
$("#CommonCategoryList").modal("close");

});


$(document).on("click", ".GellAllGroupsPageManage", function () {
var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");

if (FeedListCategoryID == "0" || FeedListCategoryID == null || FeedListCategoryID == undefined) {

alert("Please Select Category");

return false;
}
else {
$("#ManageResPonsecreate_grapvinelisting").modal("open");
}
});

$(document).on("click", ".CreateNew", function () {
var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
var FeedChannelParticiapntTypeID = $("#SelectResponsePageGroup").attr("feedchannelparticiapnttypeid");
var FeedChannelContactID = $("#SelectResponsePageGroup").attr("feedchannelcontactid");
var FeedChannel_ID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var FeedChannelTitle = $("SelectResponsePageGroup").attr("feedchanneltitle");
if (FeedListCategoryID == "0" || FeedListCategoryID == null || FeedListCategoryID == undefined) {

alert("Please Select Category");

return false;
}
else
{
var ModeCreateNew = $(this).attr("ModeCreateNew");
if (ModeCreateNew == "EditSinglePage") {
if (FeedChannel_ID == null || FeedChannel_ID == "" || FeedChannel_ID == undefined)
{
$("#create_grapvinelisting").modal("open");
}
else
{
$("#selectedGroupPagesandWorkTeams").val(FeedChannelTitle);
$("#selectedGroupPagesandWorkTeams").attr("FeedChannelParticiapntTypeID", FeedChannelParticiapntTypeID);
$("#selectedGroupPagesandWorkTeams").attr("FeedChannelContactID", FeedChannelContactID);
$("#selectedGroupPagesandWorkTeams").attr("FeedChannel_ID", FeedChannel_ID);
$("#selectedGroupPagesandWorkTeams").attr("FeedChannelTitle", FeedChannelTitle);
if (FeedListCategoryID == 1) {
$("#SetTeamTitles").html(" ");
$("#SetTeamTitles").html(FeedChannelTitle);
$("#SetTeamTitles").attr("FeedChannel_ID", FeedChannel_ID);
$.ajax({
type: "GET",
url: "/workplace/Getcrm_feed_ListTopic",
data: { FeedListCategoryID: FeedListCategoryID },
async: false,
success: function (response) {
$("#SelectJobCategory").html(" ");
$("#SelectJobCategory").html("<option value='0'>Job Category</option>");
$.each(response, function (i) {
$("#SelectJobCategory").append('<option value="' + response[i].FeedListTopicID + '">' + response[i].FeedListTopic + '</option>');
});

}
})

$("#craetejob_grapevine").modal("open");
}
else if (FeedListCategoryID == 2) {
$("#create_offer_info").modal("open");

}
else {
$("#stockshoping").modal("open");
var Unit_type = "Period";
GetUnitTypes(Unit_type);

}
}
}
else {
$("#create_grapvinelisting").modal("open");
}


}
});

$(document).on("click", ".SelectGroupPageForManage", function () {

var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");

var FeedChannelParticiapntTypeID = $(this).attr("feedchannelparticiapnttypeid");
var FeedChannelContactID = $(this).attr("feedchannelcontactid");
var FeedChannel_ID = $(this).attr("feedchannel_id");
var FeedChannelTitle = $(this).attr("feedchanneltitle");
$("#SelectResponsePageGroup").html(FeedChannelTitle);
$("#SelectResponsePageGroup").attr("FeedChannel_ID", FeedChannel_ID);
$("#SelectResponsePageGroup").attr("FeedChannelParticiapntTypeID", FeedChannelParticiapntTypeID);
$("#SelectResponsePageGroup").attr("FeedChannelContactID", FeedChannelContactID);
$("#SelectResponsePageGroup").attr("FeedChannelTitle", FeedChannelTitle);

var FeedByID = "";
var LastUsedMediaButtonID = "";
var LastUsedActivityButtonID = "";
var LastUsedListingButtonID = "";
var LastUsedListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
var LastUsedListingTopicID = "";
var LastUsedVisibilityID = "";
var UpdateAudio = "";
var AudioStatus = "";
var ListingFeedChannelID = FeedChannel_ID;
Update_Customer_Prefernec(FeedByID, LastUsedMediaButtonID, LastUsedActivityButtonID, LastUsedListingButtonID, LastUsedListingCategoryID, LastUsedListingTopicID, LastUsedVisibilityID, UpdateAudio, AudioStatus,ListingFeedChannelID)
GetJobResponse(FeedChannel_ID);
$("#ShowAllGroupandPages").modal("close");
});

$(document).on("click", ".selectPagesworkteamgroup", function () {

var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");

var FeedChannelParticiapntTypeID = $(this).attr("feedchannelparticiapnttypeid");
var FeedChannelContactID = $(this).attr("feedchannelcontactid");
var FeedChannel_ID = $(this).attr("feedchannel_id");
var FeedChannelTitle = $(this).attr("feedchanneltitle");
$("#selectedGroupPagesandWorkTeams").val(FeedChannelTitle);
$("#selectedGroupPagesandWorkTeams").attr("FeedChannelParticiapntTypeID", FeedChannelParticiapntTypeID);
$("#selectedGroupPagesandWorkTeams").attr("FeedChannelContactID", FeedChannelContactID);
$("#selectedGroupPagesandWorkTeams").attr("FeedChannel_ID", FeedChannel_ID);
$("#selectedGroupPagesandWorkTeams").attr("FeedChannelTitle", FeedChannelTitle);
$("#SelectResponsePageGroup").attr("feedchannel_id", FeedChannel_ID);
$("#SelectResponsePageGroup").html(FeedChannelTitle);
if (FeedListCategoryID == 1) {
$("#SetTeamTitles").html(" ");
$("#SetTeamTitles").html(FeedChannelTitle);
$("#SetTeamTitles").attr("FeedChannel_ID", FeedChannel_ID);
GetAllJobQuestions(FeedChannel_ID);
$.ajax({
type: "GET",
url: "/workplace/Getcrm_feed_ListTopic",
data: { FeedListCategoryID: FeedListCategoryID },
async: false,
success: function (response) {
$("#SelectJobCategory").html(" ");
$("#SelectJobCategory").html("<option value='0'>Job Category</option>");
$.each(response, function (i) {
$("#SelectJobCategory").append('<option value="' + response[i].FeedListTopicID + '">' + response[i].FeedListTopic + '</option>'); ''
});

}
})

$("#craetejob_grapevine").modal("open");
}
else if (FeedListCategoryID == 2) {
$("#create_offer_info").modal("open");

}
else if (FeedListCategoryID == 9) {
$("#createdating_grapevine").modal("open");

}
else if (FeedListCategoryID == 10) {
$("#createdating_grapevine").modal("open");

}
else {
$("#stockshoping").modal("open");
var Unit_type = "Period";
GetUnitTypes(Unit_type);
}
});


$(document).on("click", ".SearchGroupPage", function () {
var grouptab = $(this).attr("grouptab");
var feedchannelparticipanttypeid = $(this).attr("feedchannelparticipanttypeid");
var type = $(this).attr("type");
if (type == null || type == undefined || type == "")
{
type = "CreateJobs";;

}
else
{
type = $(this).attr("type");
}
var SearchString = $("#GetSearchStr").val();
GetAllGroupandPages(grouptab, feedchannelparticipanttypeid, type, SearchString);

})

$(document).on("click", ".ChangeOfferSaleTypes", function () {
var ChangeOfferSaleType = $(this).attr("changeoffersaletype");
var value = $(this).attr("value");
$(".selectedoffertypevalue").html(ChangeOfferSaleType);
$(".selectedoffertypevalue").attr("value", value);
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


});
$(document).on("click", ".DiscountType", function () {

var DiscountType = $(this).attr("discounttype");
$("#OfferTyp1cat").html(DiscountType);


});

$(document).on("click", ".buttons", function () {

var toolbarbuttonid = $(this).attr("toolbarbuttonid");
var toolbarbutton = $(this).html();
$("#selectedButtonID").html(toolbarbutton);

$("#selectedButtonID").attr("toolbarbuttonid", toolbarbuttonid);


});

$(document).on("change", "#OfferImages", function () {
var tmppath = URL.createObjectURL(event.target.files[0]);
$("#SelectedOfferImages").attr('src', tmppath);
});

$(document).on("click", ".GetUnitType", function () {
var Unit_type = " ";
GetUnitTypes(Unit_type);
});
function GetUnitTypes(Unit_type) {
$.ajax({
type: "GET",
url: "/workplace/GetUnit",
data: { Unit_type: Unit_type },
async: false,
success: function (response) {
$(".UnitTypes").html(" ");
$.each(response, function (i) {

$(".UnitTypes").append('<optionvalue="' + response[i].rowid + '">' + response[i].Unit_name + '</option>');
});

}
})

$("#qunit_type").modal("open");
}
$(document).on("click", ".GetUnitType", function () {
var Unit_type = " ";
GetUnitTypes(Unit_type);
$("#qunit_type").modal("open");
});
$(document).on("click", ".stockweight", function () {
var Unit_type = "Weight";
GetUnitTypes(Unit_type);
$("#stockweight").modal("open");
});
$(document).on("click", ".openDimensionpop", function () {
var Unit_type = "Area";
GetUnitTypes(Unit_type);
$("#stockdimension").modal("open");
});

function GetUnitTypes(Unit_type) {
$.ajax({
type: "GET",
url: "/workplace/GetUnit",
data: { Unit_type: Unit_type },
async: false,
success: function (response) {
$(".UnitTypes").html(" ");
$(".WightUnits").html(" ");
$(".SelectLength").html(" ");
$(".GetPeriodUnit").html(" ");
$.each(response, function (i) {

$(".UnitTypes").append('<optionvalue="' + response[i].rowid + '">' + response[i].Unit_name + '</option>');
$(".WightUnits").append('<optionvalue="' + response[i].rowid + '">' + response[i].Unit_name + '</option>');
$(".SelectLength").append('<optionvalue="' + response[i].rowid + '">' + response[i].Unit_name + '</option>');
$(".GetPeriodUnit").append('<optionvalue="' + response[i].rowid + '">' + response[i].Unit_name + '</option>');
});

}
})


}

$(document).on("click", ".StockUnitDis", function () {
var StockUnitDescription = $("#StockUnitDescription").val();
var StockUnitServiceDescription = $("#StockUnitServiceDescription").val();
var StockUnitWarrantyDescription = $("#StockUnitWarrantyDescription").val();

$("#UnitDescription").html(StockUnitDescription);
$("#UnitServiceDescription").html(StockUnitServiceDescription);
$("#UnitWarrantyDescription").html(StockUnitWarrantyDescription);

})
$(document).on("click", ".CreateShop", function () {
var count = 0;
$(".allSelectedVarriant").each(function () {
if ($(this).prop("checked") == true) {
count = 1;

}
});

if (count == 1) {

$("#stockshoping").modal("open");
}
else {

alert("Please Select Atleast One Stock Unit Variant");
return false;
}


});



$(document).on("click", ".EditStockUnitVariant", function ()
{
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
$("#AddStockUnitVarriant").attr("StockUnitVariantID",StockUnitVariantID);
$("#AddStockUnitVarriant").attr("StockUnitID",StockUnitID);
$.ajax({
type:'GET',
url:'/workplace/GetSingleStockUnitVarriantValues',
data:{StockUnitID:StockUnitID,StockUnitVariantID:StockUnitVariantID},
async: false,
success: function (response)
{
$(".AppendStockUnitVarriant").html(" ");
$(".AppendStockUnitVarriant").append(response);
$("#addstockitemvarient").modal("open");
}
})
})

$(document).on("click", ".AddStockUnitVariant", function ()
{
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
$("#AddStockUnitVarriant").attr("StockUnitVariantID", StockUnitVariantID);
$("#AddStockUnitVarriant").attr("StockUnitID", StockUnitID);
$("#AddStockUnitVarriant").attr("stockunittopicid", $(this).attr("stockunittopicid"));
$.ajax({
type:'GET',
url:'/workplace/GetSingleStockUnitVarriantValues',
data:{ StockUnitID:"0",StockUnitVariantID:"0"},
async: false,
success: function (response) {
$(".AppendStockUnitVarriant").html(" ");
$(".AppendStockUnitVarriant").append(response);
$("#addstockitemvarient").modal("open");
}
})
})


$(document).on("click", ".DeleteStockUnitVariant", function () {
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var StocUnitActionType = "Delete";
$.ajax({
type: 'GET',
url: '/workplace/DeleteStockUnitVarriant',
data: {
StocUnitActionType: StocUnitActionType, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID,
},
async: false,
success: function (response) {
alert("Stock Unit Varriant Delete");
}
})

})


$(document).on("click", "#saveShopLines", function ()
{
var ListingId = 0;
var FeedID = 0;
var StockUnitVariantID = 0
var StockUnitID = 0
var ListingDescription = "";
var StockUnitVariantIDList ="";
var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
var FeedVisibilityID = 4;
var FeedChannelID = $("#selectedGroupPagesandWorkTeams").attr("feedchannel_id");
var LoginID = $("#selectedGroupPagesandWorkTeams").attr("feedchannelcontactid");
var StockUnitTopicID = $("#SelectCategory").attr("feedlisttopicid");
var FeedChannelParticiapntTypeID = $("#selectedGroupPagesandWorkTeams").attr("feedchannelparticiapnttypeid");
var ListingTitle = $("#OfferLines").val();
var ListingHeadline = $("#HeadLines").val();
var ResponseContactFeedChannelID = "";
var ResponseContactFeedChannelID = "";
var listingcontracttypeid = "0";
var ActionButtonID = 20;
var QuestionText = "";
var ExpiryDateTime = $("#SelectShopDateExpiry").val();
var DeliveryPeriod = $("#EnterDaysandMonths").val();
var DelieryPeriodTypeID = $('.GetPeriodUnit option:selected').val();
var CancellationPolicy = $("#ShoppingCancellations").val();
var RefundPolicy = $("#shoppingRefundPol").val();
var insertmode = 0;
var AddDes = $("#AddDesShop").val();
var ScheduleDate = $("#SelectShopDateSchedule").val();
var AvailableUnits = $("#AvailableShopUnit").val();
var ListingTopicsIDList = $("#Select_Sp_S").attr("feedlisttopicid");
var Expires = "";
var Actiontype = "Insert";
var WareHouseStreetAddressID = $("#ShopWareHouseAddress").attr("addressid");
var FeedListDeliveryTypeID = $("#ListingDeliveyType").attr("feedlistdeliverytypeid");
var SchedulerBasedDelivery = "";
var FeedListDeliveryLimitID = $("#ListingDeliveryLimits").attr("feedlistdeliverylimitid");
var DeliveryRangeInKm = $("#ListingDeliveryRange").val();
if ($("#ListingSchedulerBasedDelivery").prop("checked") == true)
{
SchedulerBasedDelivery = 1;
}
else
{
SchedulerBasedDelivery = 0;
}
ListingDescription = $(".allStockUnitVarriant").attr("stockunitdescription");
StockUnitID = $(".allStockUnitVarriant").attr("stockunitid");
if(ListingTitle == null || ListingTitle == "" || ListingTitle == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Offer Title</div></div>' });
return false;
}
else if(ListingHeadline == null || ListingHeadline == "" || ListingHeadline == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter HeadLine</div></div>' });
return false;
}
else if(AvailableUnits == null || AvailableUnits == "" || AvailableUnits == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Available Units</div></div>' });
return false;
}
else
{
$.ajax({
type: 'POST',
url: '/workplace/SaveShopListingDetails',
data:
 {
 FeedID: FeedID, ListingId: ListingId, LoginID: LoginID, FeedChannelID: FeedChannelID, ListingCategoryID: ListingCategoryID,
 ListingTitle: ListingTitle, ListingHeadline: ListingHeadline, ListingDescription: ListingDescription,
 ResponseContactFeedChannelID: ResponseContactFeedChannelID, insertmode: insertmode, listingcontracttypeid: listingcontracttypeid,
 ActionButtonID: ActionButtonID, QuestionText: QuestionText,
 ExpiryDateTime: ExpiryDateTime,DeliveryPeriod: DeliveryPeriod, DelieryPeriodTypeID: DelieryPeriodTypeID,
 CancellationPolicy: CancellationPolicy, RefundPolicy: RefundPolicy,
 AddDes: AddDes, ScheduleDate: ScheduleDate, AvailableUnits: AvailableUnits,
 ListingTopicsIDList: ListingTopicsIDList, Expires: Expires, Actiontype: Actiontype,
 WareHouseStreetAddressID: WareHouseStreetAddressID, FeedListDeliveryTypeID: FeedListDeliveryTypeID,
 SchedulerBasedDelivery: SchedulerBasedDelivery, FeedListDeliveryLimitID: FeedListDeliveryLimitID,
 DeliveryRangeInKm: DeliveryRangeInKm, StockUnitID: StockUnitID
 },
async: false,
success: function (response)
{
var ResponseData = [];
ResponseData = response.split(",");
FeedID = ResponseData[0];
ListingId = ResponseData[1];
$("#saveShopLines").attr("listingid", ListingId);
$("#saveShopLines").attr("feedid", FeedID);
FeedID = parseInt(FeedID);
if (FeedID > 0)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Shop List Created</div></div>' });

ActionType = "Insert";

$(".SelectedVarriantValues").each(function () {
if ($(this).find(".allSelectedVarriant").prop("checked") == true)
{
var Price = $(this).find(".EnterUserPrice").val();
var Discount = $(this).find(".EnterUserDiscount").val();
var NetPrice = $(this).find(".EnterUserNetPrice").val();
var Taxes = $(this).find(".EnterUserTaxes").val();
var TotalPrice = $(this).find(".EnterTotalAmount").val();
var CountryID = $(this).find(".EnterTotalAmount").attr("countryid");
var StateID = $(this).find(".EnterTotalAmount").attr("stateid");
var CityID = $(this).find(".EnterTotalAmount").attr("cityid");
var currency = $(this).find(".EnterTotalAmount").attr("currency");
StockUnitVariantID = $(this).find(".EnterTotalAmount").attr("stockunitvariantid");
StockUnitID = $(this).find(".EnterTotalAmount").attr("stockunitid");
if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined || StockUnitID == 0)
{

}
else
{
crm_insert_feed_ListStockUnitPrices(ActionType, FeedID, ListingId, WareHouseStreetAddressID, StockUnitID, StockUnitVariantID, AvailableUnits, currency, Price, Discount, NetPrice, Taxes, TotalPrice, CountryID, StateID, CityID, FeedListDeliveryTypeID, SchedulerBasedDelivery, FeedListDeliveryLimitID, DeliveryRangeInKm)
 CrmFeedUpdatePlace(FeedID, ListingId);
}


}
});

}
else
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
}
}
})

 
} 
})

function crm_insert_feed_ListStockUnitPrices(ActionType, FeedID, ListingID, WareHouseStreetAddressID, StockUnitID, StockUnitVariantID, AvailableUnits, currency, Price, Discount, NetPrice, Taxes, TotalPrice, CountryID, StateID, CityID, FeedListDeliveryTypeID, SchedulerBasedDelivery, FeedListDeliveryLimitID, DeliveryRangeInKm)
{

$.ajax({
type: 'GET',
url: '/workplace/crm_insert_feed_ListStockUnitPrices',
data: {
ActionType: ActionType, FeedID: FeedID, ListingID: ListingID, WareHouseStreetAddressID: WareHouseStreetAddressID, StockUnitID: StockUnitID,
StockUnitVariantID: StockUnitVariantID, AvailableUnits: AvailableUnits, currency: currency, Price: Price, Discount: Discount, NetPrice: NetPrice, Taxes: Taxes,
TotalPrice: TotalPrice, CountryID: CountryID, StateID: StateID, CityID: CityID, FeedListDeliveryTypeID: FeedListDeliveryTypeID, SchedulerBasedDelivery: SchedulerBasedDelivery,
FeedListDeliveryLimitID: FeedListDeliveryLimitID, DeliveryRangeInKm: DeliveryRangeInKm
},
async: false,
success: function (response) {

}
})


}


function CrmFeedUpdatePlace(FeedID, ListingId) {

var Longitude = $("#LocationAutoComplete").attr("longitude")
var Latitude = $("#LocationAutoComplete").attr("longitude");
var LocalityID = "";
var Place = $("#LocationAutoComplete").attr("address")
var place_id = GetPlaceID(Latitude, Longitude);
var CheckInFlag = "";
var PlaceName = "";

$.ajax({
type: 'GET',
url: '/workplace/UpdateCrmFeedPlace',
data: {
FeedID: FeedID, Longitude: Longitude, LocalityID: LocalityID, Place: Place, place_id: place_id, CheckInFlag: CheckInFlag, PlaceName: PlaceName
},
async: false,
success: function (response) {

updateShopHmtl(FeedID,ListingId);
}
})

}
function updateShopHmtl(FeedID, ListingId) {
$.ajax({
type: 'GET',
url: '/workplace/UpdateTheJobActivityDetails',
data: {
FeedID: FeedID, ListingID: ListingId
},
async: false,
success: function (response) {


}
});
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
function UploadStockItemImages(StocUnitID, ActivityID, StockUnitVariantID, ActionTypes, StockUnitImageID) {
var fileUpload = $("#SelectShopImages").get(0);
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
FileUploader("", "9", "StockItemsImages/" + StocUnitID, FileName)




}
});
}
}
$(document).on("change", ".UnitTypes", function () {
$(".RemoveClassUnit").removeClass("hide");
var UnitTypes = $('.UnitTypes option:selected').text();
var rowid = $('.UnitTypes option:selected').val();
$(".SelectUnit").html(UnitTypes);
$(".SelectUnit").attr("rowid", rowid);
var StockQuotity = $("#StockQuotity").val();
$("#EnterQuontity").html(StockQuotity);

});
$(document).on("click", "#SaveQuotityandtype", function () {
$(".RemoveClassUnit").removeClass("hide");
var UnitTypes = $('.UnitTypes option:selected').text();
var rowid = $('.UnitTypes option:selected').val();
$(".SelectUnit").html(UnitTypes);
$(".SelectUnit").attr("rowid", rowid);
var StockQuotity = $("#StockQuotity").val();
$("#EnterQuontity").html(StockQuotity);

});




$(document).on("click", "#SetWightUnit", function () {
$(".WeightClassRemove").removeClass("hide");
var UnitTypes = $('.WightUnits option:selected').text();
var rowid = $('.WightUnits option:selected').val();
var InputWeight = $("#InputWeight").val();
$("#WightGram").html(InputWeight);
$("#WightUnit").attr("rowid", rowid);
$("#WightUnit").html(UnitTypes);
$("#stockweight").modal("close");

});
$(document).on("click", "#StockSaveLenght", function () {
$(".RemoveDimensionClass").removeClass("hide");
var UnitTypes = $('.SelectLength option:selected').text();
var rowid = $('.SelectLength option:selected').val();
var StockLength = $("#StockLength").val();
var StockWidth = $("#StockWidth").val();
var StockHeight = $("#StockHeight").val();

$("#selectStockLength").html(StockLength);
$("#selectStocWidth").html(StockWidth);
$("#selectStockHeight").html(StockHeight);
$("#selectStockUnit").html(UnitTypes);
$("#selectStockUnit").attr("rowid", rowid);

$("#stockdimension").modal("close");

});
$(document).on("click", ".GetPageDetails", function () {
$(".RemoveClassBrandBy").removeClass("hide");
var Brandfeedchannelid = $(this).attr("feedchannelid");
var Brandfeedchanneltitle = $(this).attr("feedchanneltitle");
$(".SelectedBrandName").html(Brandfeedchanneltitle);
$(".SelectedBrandName").attr("Brandfeedchannelid", Brandfeedchannelid);
$("#SearchPageShops").modal("close");
});
$(document).on("click", ".ShareGroupPrivacyType", function () {

var FeedVisibilityID = $(this).val();
var feedvisibility = $(this).attr("feedvisibility");

$("#SelectedVisiblityID").html(feedvisibility);
$("#SelectedVisiblityID").attr("FeedVisibilityID", FeedVisibilityID);
$("#groupprivacy").modal("close");
});

$(document).on("change", "#SelectShopImages", function () {
$(".AllselectedImages").html(" ");
var fileUpload = $("#SelectShopImages").get(0);
var files = fileUpload.files;
for (var i = 0; i < files.length; i++) {

var tmppath = URL.createObjectURL(event.target.files[i]);
$(".AllselectedImages").append('<img src="' + tmppath + '" width="100" height="100" class="coversize vam brds5px">');
}




});


$(document).on("change", "#ShopSelectCategoryList", function () {
var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");

var FeedListTopicID = $(this).val();
$.ajax({
type: "GET",
url: "/workplace/crm_get_feed_tags",
data: { FeedListCategoryID: FeedListCategoryID, FeedListTopicID: FeedListTopicID },
async: false,
success: function (response) {
$(".shopSpecificatins").html(" ");

$.each(response, function (i) {

$(".shopSpecificatins").append('<a href="#!" class="crbox border_nonepaddding5px12px linkactive"><input type="checkbox" class="SelectedSpecificationsForShop" value="' + response[i].FeedListTagValueID + '" FeedListTagTypeName="' + response[i].FeedListTagTypeName + '" FeedListTagValue="' + response[i].FeedListTagValue + '"name="a">' +
'<div class="cr_content"><div class="flexgrow1 c_black f17px">' + response[i].FeedListTagTypeName + ' ' + response[i].FeedListTagValue + '</div></div></a>'); ''
});

}
})



});

$(document).on("click", ".SelectTopicIdforShops", function () {

var SearchString = "";
var FeedListTopicID = "";
var mode = $("#PrefrencesListingSettingSave").attr("mode");
if (mode == "Topic") {
$(".SelectTopicIdforShops").each(function () {
if ($(this).prop("checked") == true) {
$("#TopicAppend").append("<div class='chip feel PrefrenceList' Text='" + $(this).val() + "'>" + $(this).attr("feedlisttopic") + "<i class='close material-icons mr5px'>close</i> </div>");

if (FeedListTopicID == "") {
FeedListTopicID = $(this).val();
}
else {
FeedListTopicID = FeedListTopicID + "," + $(this).val();
}

if (SearchString == "") {
SearchString = $(this).attr("feedlisttopic");
}
else {
SearchString = SearchString + "," + $(this).attr("feedlisttopic");
}
}
});
$("#PrefrencesListingSettingTopic").text(SearchString);
$("#PrefrencesListingSettingTopic").attr("FeedListTopicID", FeedListTopicID);
}
else {
$(".SelectTopicIdforShops").each(function () {
if ($(this).prop("checked") == true) {
if (FeedListTopicID == "") {
FeedListTopicID = $(this).val();
}
else {
FeedListTopicID = FeedListTopicID + "," + $(this).val();
}

if (SearchString == "") {
SearchString = $(this).attr("feedlisttopic");
}
else {
SearchString = SearchString + "," + $(this).attr("feedlisttopic");
}

}
});
var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");

if (FeedListCategoryID == 3) {
$("#Select_Sp_S").html(SearchString);
$("#Select_Sp_S").attr("FeedListTopicID", FeedListTopicID);
$(".RemoveClassSp").removeClass("hide");
}
else if (FeedListCategoryID == 1) {
$("#TopicListForJobs").html(SearchString);
$("#TopicListForJobs").attr("FeedListTopicID", FeedListTopicID);
$(".JobCategoryShowHide").addClass("hide");
$(".JobCategoryShowHideValue").removeClass("hide");
}
else if (FeedListCategoryID == 2) {
$("#TopicListForoffer").html(SearchString);
$("#TopicListForoffer").attr("FeedListTopicID", FeedListTopicID);

}
}


});
$(document).on("click", ".GetUnitSearchListings", function ()
{
var SearchString = $("#ShopSelectCategoryList option:selected").text();
var TopicID = $("#Select_Sp_S").attr("feedlisttopicid");
var VendorFeedChannelID = $("#selectedGroupPagesandWorkTeams").attr("feedchannel_id");
if (TopicID == null || TopicID == "" || TopicID == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Specification and category</div></div>' });
 

return false;
}
else

{
GetAllSearchUnits(VendorFeedChannelID, SearchString, TopicID)
}
});



function GetAllSearchUnits(VendorFeedChannelID, SearchString, TopicID) {

var StockUnitID = "0";
var StockUnitVariantID = "0";
$.ajax({
type: "GET",
url: "/workplace/Getcrm_get_feed_stockunits",
data: { VendorFeedChannelID: VendorFeedChannelID, SearchString: SearchString, TopicID: TopicID },
async: false,
success: function (response)
{
$(".AllSerachListingPages").html(" ");
$.each(response, function (i)
{ 
$(".AllSerachListingPages").append('<a href="#!" class="d-block paddding5px12px borderbottom1pxed waves-effect lighten-5 BindStockUnitVariantSlider" StockUnitID="' + response[i].StockUnitID + '"StockUnitVariantID="' + response[i].StockUnitVariantID + '">' +
'<div class="d-flex c_black f15px mb8px bold"> <div class="fg1">' + response[i].StockUnitName + '</div> <span class="badge grey lighten-4 bold brds20px">' + response[i].StockUnitModel + '</span></div>' +
'<div class="d-flex c_light_black"> <div class="fg1"></div> </div> </a>');
 
})
}
})
$(".StockUnitVariantSlider").html(" ");
$("#GetUnitSearchListings").modal("open");
}

$(document).on("click", ".BindStockUnitVariantSlider", function () {
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
GetStockUnitVariantSlider(StockUnitID, StockUnitVariantID);
});
function GetStockUnitVariantSlider(StockUnitID, StockUnitVariantID) {
$.ajax({
type: "GET",
url: "/workplace/StockUnitVariantSlider",
data: { StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID },
async: false,
success: function (response) {
$(".StockUnitVariantSlider").html(" ");
$(".StockUnitVariantSlider").append(response);


$('.carousel_fullwidth.carousel.carousel-slider').carousel({
fullWidth: true,
indicators: true,

});

}
})


}

$(document).on("click", ".CallToShopPop", function () {
var StockUnitID = $(this).attr("stockunitid");
var StockUnitDescription = $(this).attr("StockUnitDescription");
var StockUnitVariantID = $(this).attr("StockUnitVariantID");
var feedlisttagvalueid = $(this).attr("feedlisttagvalueid");
var brands = $(this).attr("brands");

$("#SaveStockItems").attr("brands",brands);
$("#SaveStockItems").attr("feedlisttagvalueid", feedlisttagvalueid);

if (StockUnitID == "" || StockUnitID == null || StockUnitID == undefined)
{
$("#SaveStockItems").attr("StockUnitID", "0");
}
if (StockUnitVariantID == "" || StockUnitVariantID == null || StockUnitVariantID == undefined)
{
$("#SaveStockItems").attr("StockUnitVariantID", "0");
}
if (StockUnitDescription == "" || StockUnitDescription == null || StockUnitDescription == undefined)
{
$("#SaveStockItems").attr("StockUnitDescription", "0");
}
$.ajax({
type: "GET",
url: "/workplace/StockUnitVarriant",
data: { StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID },
async: false,
success: function (response) {
$(".SelectedStockUnits2").html(" ");
$(".SelectedStockUnits2").append(response);
}
})
$("#stockcreate").modal("open");
});





$(document).on("change", "#JobExpiryStatus", function () {
var JobExpiryStatus = $("#JobExpiryStatus").prop('checked')
if (JobExpiryStatus == true) {
$("#JobExpiryDate").removeClass("hide");
return false;
}
else {
$("#JobExpiryDate").addClass("hide");
return false;
}



});

$(document).on("change", "#OfferExpiryStatus", function () {
var OfferExpiryStatus = $("#OfferExpiryStatus").prop('checked')
if (OfferExpiryStatus == true) {
$("#OfferExpiryDate").removeClass("hide");
return false;
}
else {
$("#OfferExpiryDate").addClass("hide");
return false;
}



});

$(document).on("change", "#ShopExpiryStatus", function () {
var ShopExpiryStatus = $("#ShopExpiryStatus").prop('checked')
if (ShopExpiryStatus == true) {
$("#SelectShopDateExpiry").removeClass("hide");
return false;
}
else {
$("#SelectShopDateExpiry").addClass("hide");
return false;
}



});


$(document).on("click", ".jobtypes", function () {

var JobType = $(".jobtypes:checked").attr("jobtypeattr");
$("#jobtypespan").val(JobType);
$('#jobtypespan').attr('value', JobType);
$('#jobtypespan').text(JobType);
var ListingContractTypeID = $(".jobtypes:checked").attr("listingcontracttypeid");
$("#jobtypespan").attr("listingcontracttypeid", ListingContractTypeID)
$(".JobtypeShowHide").addClass("hide");
$(".JobtypeShowHideValue").removeClass("hide");


});

$(document).on("click", ".GetAllUnits", function () {

var sallaryType = $(".sallrytype:checked").attr("sallrytypeattr");

var unitid = $(".sallrytype:checked").attr("unitid");
$('#sallrytypespan').val(sallaryType);


$('#sallrytypespan').attr('value', unitid);
$('#sallrytypespan').text(sallaryType);
$("#sallrytypespan").attr("unitid", unitid);
$(".salarytypeShowHide").addClass("hide");
$(".salarytypeShowHideValue").removeClass("hide");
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
});

$("#jonem").attr("value", FeedChannelID);
$("#jonem").text(FriendName);
$("#jonem").html(FriendName)
});
$(document).on("click", ".JobLocation", function () {
$('#checkin').modal("open");
});


$(document).on("click", ".addquestion", function () {
$("#jobtextarea").val('');
$("#jobdone").attr("question", "add");
});
$(document).on("click", ".avilablestartclass", function () {
$("#jobtextarea").val('');
$("#jobdone").attr("question", "write");

});

$(document).on("click", "#jobdone", function () {
var valueattr = $(this).attr("question");
var QuestionID = $(this).attr("questionid");

if (QuestionID == null || QuestionID == "" || QuestionID == undefined) {
QuestionID = 0;
}
if (valueattr == "add") {
var AddQuestion = $('#jobtextarea').val();
$("#addquestion").val(AddQuestion);
$('#addquestion').attr('value', AddQuestion);
$('#addquestion').text(AddQuestion);

$("#jobdone").removeAttr("question", "add");

}
else if (valueattr == "write") {
var avilabletostart = $("#jobtextarea").val();
$("#avilablestart").val(avilabletostart);
$("#avilablestart").attr('value', avilabletostart);
$("#avilablestart").text(avilabletostart);

$("#jobdone").removeAttr("question", "write");

}

else if (valueattr == "addjobque") {

var addjobquestion = $("#jobtextarea").val();
var FeedChannelId = $("#SetTeamTitles").attr("feedchannel_id");
$("#addqqqqqqq").val(addjobquestion);
$('#addqqqqqqq').attr('value', addjobquestion);
var QuesType = $(this).attr("QuesType");
var length=$(".questionjobedit").find(".OpenQuesModal").length;
$(".questionjobedit").append('<a href="#addquestiontype_createjob_grapevine"class="modal-trigger d-flex alignv paddingtb10px borderbottom1pxed avilablestartclass OpenQuesModal" QuesType="Edit" QuesTypeEdit=' + QuesType + ' length=' + length+' addjobquestion='+addjobquestion+'> <div class="c_light_black fg1 avilablestartclass "><span>' + addjobquestion+'</span></div><i class="material-icons c_black ">edit</i></a>');
 


}
else if (valueattr == "addDatingques") {

var addjobquestion = $("#jobtextarea").val();
var QuesType = $(this).attr("QuesType");
var length = $("#questionDatingedit").find(".OpenQuesModal").length;
$("#questionDatingedit").append('<a href="#addquestiontype_createjob_grapevine"class="modal-trigger d-flex alignv paddingtb10px borderbottom1pxed avilablestartclass OpenQuesModal" QuesType="Edit" QuesTypeEdit=' + QuesType + ' length=' + length + ' addjobquestion=' + addjobquestion + '> <div class="c_light_black fg1 avilablestartclass "><span>' + addjobquestion + '</span></div><i class="material-icons c_black ">edit</i></a>');

}
});
$(document).on("click", ".deletejobquestion", function () {
var Question = $(this).attr("question");
var QuestionID = $(this).attr("questionid");
var CommunityGroupID = $(this).attr("communitygroupid");

$.ajax({
type: "POST",
url: "/workplace/DeleteJobQuestion",
data: { Question: Question, QuestionID: QuestionID, CommunityGroupID: CommunityGroupID },
success: function (data) {
$("#addquestiontype_createjob_grapevine").modal("close");
var FeedChannelId = $("#SetTeamTitles").attr("feedchannel_id");
GetAllJobQuestions(FeedChannelId)
$(this).attr("replaytype", "0");
}
});
});
function GetAllJobQuestions(FeedChannelId) {
if (FeedChannelId == undefined) {
FeedChannelId = $("#SetTeamTitles").attr("feedchannel_id");
}
 
$.ajax({
type: "GET",
url: "/workplace/BindQuestionsjob",
data: { FeedChannelId: FeedChannelId },
async: false,
success: function (response) {
$(".questionjobedit").html(" ");
$.each(response, function (i) {
$(".questionjobedit").append('<a href="#addquestiontype_createjob_grapevine"class="modal-trigger d-flex alignv paddingtb10px borderbottom1pxed avilablestartclass addquestionedit" CommunityGroupID="' + response[i].CommunityGroupID + '" Question="' + response[i].Question + '" QuestionID="' + response[i].QuestionID + '"> <div class="c_light_black fg1 avilablestartclass "><span>' + response[i].Question + '</span></div><i class="material-icons c_black ">edit</i></a>');


});

}
})
}

$(document).on("click", ".addquestionedit", function () {
var addQuestionText = $(this).attr("question");
var questionid = $(this).attr("questionid");
var communitygroupid = $(this).attr("communitygroupid");

$("#jobdone").attr("questionid", questionid);
$("#jobdone").attr("communitygroupid", communitygroupid);

$(".jobtextarea").attr("question", addQuestionText);
$(".jobtextarea").attr("questionid", questionid);
$(".jobtextarea").attr("communitygroupid", communitygroupid);
$(".jobtextarea").text(addQuestionText);
$(".jobtextarea").html(addQuestionText);
$(".jobtextarea").val(addQuestionText);
$(".jobtextarea").attr("value", addQuestionText);
$(".jobtextarea").attr("placeholder", addQuestionText);
$("#jobdone").attr("addquestion", "addquestion");

$(".jobtextarea").attr("value", addQuestionText);
$(".deletejobquestion").attr("question", addQuestionText);
$(".deletejobquestion").attr("questionid", questionid);
$(".deletejobquestion").attr("communitygroupid", communitygroupid);
});
$(document).on("click", "#gobackjobcancle", function () {
$(".deletejobquestion").removeAttr("question", addQuestionText);
$(".deletejobquestion").removeAttr("questionid", questionid);
$(".deletejobquestion").removeAttr("question", communitygroupid);
})

$(document).on("click", "#SaveOffers", function () {
var Mode = $(this).attr("Mode");
var ListingId = "0";
var FeedID = "0";
var FeedChannelID = $("#selectedGroupPagesandWorkTeams").attr("feedchannel_id");

if (Mode == "Edit") {
ListingId = $(this).attr("ListingID");
FeedID = $(this).attr("FeedID");
FeedChannelID = $(this).attr("feedchannelid");
}

var LoginID = $("#selectedGroupPagesandWorkTeams").attr("feedchannelcontactid");
var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");

var ListingTitle = $(".offerTitle").val();
var ListingHeadline = "";
var ListingDescription = $("#AddionalOfferInfo").val();
var ResponseContactFeedChannelID = $("#selectedGroupPagesandWorkTeams").attr("feedchannelcontactid");
var insertmode = "0";
var listingcontracttypeid = $("#OfferTyp2").attr("listingcontracttypeid");
var ListingTopicsIDList = "0";
var ActionButtonID = $("#selectedButtonID").attr("toolbarbuttonid");
if (ActionButtonID == null || ActionButtonID == "" || ActionButtonID == undefined) {
ActionButtonID = 22;
}
var ListingValueFrom = $("#OfferValueFrom").val();
var ListingValueTo = $("#OfferValueTo").val();

var CustomNvarchar2 = $(".selectedoffertypevalue").attr("value")
var CustomInt1 = $(".OfferUseType:checked").attr("value");
var CustomNvarchar1 = $("#OfferValueText").val();
var Addwebsite = "";
if ($(".ReqWebsiteShowHide").hasClass("hide")) {
Addwebsite = $("#AddwebsiteOptional").val();
}
else {
Addwebsite = $("#Addwebsite").val();
}
var TermsandConditons = $("#TermsandConditons").val();
var PromoCode = $("#Promocode").val();
var QuestionText = "";
if (Mode == "Edit") {
var ScheduleDate = $("#OfferScheduleDate").val();
ScheduleDate = ScheduleDate.replace("/", " ");
ScheduleDate = ScheduleDate.replace("/", " ");
ScheduleDate = ScheduleDate.split(" ");
ScheduleDate = ScheduleDate[2] + "-" + ScheduleDate[0] + "-" + ScheduleDate[1];

var ExpiryDate = $("#OfferExpiryDate").val();
ExpiryDate = ExpiryDate.replace("/", " ");
ExpiryDate = ExpiryDate.replace("/", " ");
ExpiryDate = ExpiryDate.split(" ");
ExpiryDate = ExpiryDate[2] + "-" + ExpiryDate[0] + "-" + ExpiryDate[1];
}
else {
var ScheduleDate = $("#OfferScheduleDate").val();
if (ScheduleDate == "") {
M.toast({ html: "select Schedule Date." }, 1000);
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
 

var ExpiryDate = $("#OfferExpiryDate").val();
if (ExpiryDate != "") {
ExpiryDate = ExpiryDate.replace(",", "");
ExpiryDate = ExpiryDate.split(" ");
var index = jQuery.inArray(ExpiryDate[0].trim(), month);
index = index + 1;
if (index< 10) {
index = "0" + (index);
}
ExpiryDate = ExpiryDate[2] + "-" + index + "-" + ExpiryDate[1];
}

}
var Expires = 0;

var Latitude = $("#LocationAutoComplete").attr("Latitude");
if (Latitude == undefined) {
Latitude = 0;
}
var Longitude = $("#LocationAutoComplete").attr("Longitude");
if (Longitude == undefined) {
Longitude = 0;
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
if ($("#OfferExpiryStatus").prop("checked") == true) {
Expires = 1;
}
else {
Expires = 0;

}
Place = $("#LocationAutoComplete").val();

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
url: "/workplace/SaveOffer",
data: {
ListingId: ListingId, FeedID:FeedID,FeedChannelID: FeedChannelID,ListingCategoryID: ListingCategoryID, ListingTitle: ListingTitle,ListingHeadline: ListingHeadline,ListingDescription: ListingDescription,
ResponseContactFeedChannelID: ResponseContactFeedChannelID,insertmode: insertmode,listingcontracttypeid: listingcontracttypeid,ActionButtonID: ActionButtonID,
QuestionText: QuestionText,ExpiryDate: ExpiryDate, Expires: Expires,ScheduleDate: ScheduleDate,ListingTopicsIDList: ListingTopicsIDList,Longitude: Longitude,
Latitude: Latitude, LocalityID: LocalityID, Place: Place, place_id: place_id, CheckInFlag: CheckInFlag, PlaceName: PlaceName, TermsandConditons: TermsandConditons,IsPosted: IsPosted,
ListingValueFrom: ListingValueFrom, ListingValueTo: ListingValueTo, WebsiteLink: Addwebsite, PromoCode: PromoCode, CustomInt1: CustomInt1, CustomNvarchar1: CustomNvarchar1,
CustomNvarchar2: CustomNvarchar2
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
M.toast({ html: "Offer Saved." }, 1000);
$("#createofferfield").modal("close");
$("#createofferfield_secondpage").modal("close");
UpdateOfferPic(response.FeedID, ListingId);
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
function UpdateOfferPic(FeedID, ListingId) {
var fileUpload = $("#OfferImages").get(0);
var FeedObjectFilePath = $(this).prev().attr("src");
var FileName = "";
var files = fileUpload.files;
if (window.FormData !== undefined) {

var fileUpload = $("#OfferImages").get(0);
var files = fileUpload.files;
var fileData = new FormData();

for (var i = 0; i < files.length; i++) {
fileData.append(files[i].name, files[i]);

FileName = files[i].name;
}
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
}
FileUploaderOffer("", "9", FeedID, FileName);
 

}

function FileUploaderOffer(ContactID, WebsiteID, FilePath, FileName) {
{
var type1 = 0;
var type2 = 0;
var fileUpload = $("#OfferImages").get(0);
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
function FileUploader(ContactID, WebsiteID, FilePath, FileName)
{
{
var type1 = 0;
var type2 = 0;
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
success: function (result) {

},
error: function (err) {
}
});
}
}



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

$(document).on("click", ".GoForSpotifyMusic", function () {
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
var CountLoad = 0;

$(window).scroll(function (e) {
if ($("#grapvinelisting_pages").hasClass("active")) {

var windowheight = $(window).height();
var documentheight = $("#GetAllListingsPages").height();
var scrolltop = $(window).scrollTop();

var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var inputlength = $("#GetAllListingsPages").find(".SearchID").length;
var SearchID = $("#GetAllListingsPages").find(".SearchID")[inputlength - 1];

SearchID = $(SearchID).val();
var pageno = $("#GetAllListingsPages").find(".PageNo")[inputlength - 1];
pageno = $(pageno).val();
pageno = parseInt(pageno) + 1;
var PageName = "Listing";
var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
var ObjectTypeID = "21";
if (FeedListCategoryID == "1") {
ObjectTypeID = "21";
}
else if (FeedListCategoryID == "2") {
ObjectTypeID = "22";
}
else if (FeedListCategoryID == "3") {
ObjectTypeID = "23";
}
else if (FeedListCategoryID == "9") {
ObjectTypeID = "29";
}
else if (FeedListCategoryID == "10") {
ObjectTypeID = "55";
}
else if (FeedListCategoryID == "7") {
ObjectTypeID = "27";
}
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { PageName: PageName, FeedChannelID: "0", FeedBy: "", ContactID: "", FeedID: "0", PageNo: pageno, SearchID: SearchID, SearchString: "", ParticipantTypeID: "", ObjectTypeID: ObjectTypeID, FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Query: "1"},
async: false,
success: function (response) {
$("body").removeClass("bottomloader");
$("#GetAllListingsPages ").append(response);
$('#GetAllListingsPages .carousel.carousel-slider').carousel({
fullWidth: true,
indicators: true,
});
setTimeout(function () { seemoretext() }, 500);
}
})
}
}

});
$("#MyLifeListing").scroll(function (e) {

if ($("#MyLifeListing").hasClass("open")) {

var windowheight = $(this).height();
var documentheight = $(this).find("#MyLifeListingContent").height();
var scrolltop = $(this).scrollTop();

var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("#MyLifeListing").addClass("bottomloader");
var inputlength = $("#MyLifeListingContent").find(".SearchID").length;
var SearchID = $("#MyLifeListingContent").find(".SearchID")[inputlength - 1];

SearchID = $(SearchID).val();
var pageno = $("#MyLifeListingContent").find(".PageNo")[inputlength - 1];
pageno = $(pageno).val();
pageno = parseInt(pageno) + 1;
var PageName = "MyLife";
var ObjectTypeID = "52";

$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { PageName: PageName, FeedChannelID: "0", FeedBy: "", ContactID: "", FeedID: "0", PageNo: pageno, SearchID: SearchID, SearchString: "", ParticipantTypeID: "", ObjectTypeID: ObjectTypeID, FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Query:"0" },
async: false,
success: function (response) {
$("#MyLifeListing").removeClass("bottomloader");
$("#MyLifeListingContent").append(response);
$('#MyLifeListingContent .carousel.carousel-slider').carousel({
fullWidth: true,
indicators: true,
});
 
setTimeout(function () { seemoretext() }, 500);
}
})
}
}
});

$(document).on("click", ".MyLifeListing", function () {
$.ajax({
type: "GET",
url: "/workplace/GetSingleFeedData",
data: { ListingByFeedChannelID: "0", ListingCategoryID: "0", ListingID: "0", SearchID: "0", Option: "1" },
async: false,
success: function (response) {
var SearchID = response.SearchID;
GetAllFeedsListing("52", "MyLife", SearchID);
}
});
});
function GetAllFeedsListing(ObjectTypeID, PageName, SearchID) {
if (PageName == undefined || PageName == "undefined" || PageName == "") {
PageName = "Listing";
}
var Query = "1";
if (ObjectTypeID == "52") {
Query = "0";
}
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { PageName: PageName, FeedChannelID: "0", FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: SearchID, SearchString: "", ParticipantTypeID: "", ObjectTypeID: ObjectTypeID, FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Query: Query },
async: true,
success: function (response) {
if (PageName == "MyLife") {
$("#MyLifeListingContent").html(response);
$('#MyLifeListingContent .carousel.carousel-slider').carousel({
fullWidth: true,
indicators: true,
});
}
else {
$("#GetAllListingsPages").html(response);
$('#GetAllListingsPages .carousel.carousel-slider').carousel({
fullWidth: true,
indicators: true,
});
}
$(".pageloader").removeClass("showloader");
$("body").removeClass("showloader");
$('#MyLifeListingContent .carousel.carousel-slider').carousel({
fullWidth: true,
indicators: true,
});
}
});

}
$(document).on("change", ".bindpostedjob", function () {
GetAllListings("0", "0", "0", "0", "0");

});

$(document).on("click", ".getCategorylist", function () {
var FeedByID = "";
var LastUsedMediaButtonID = "";
var LastUsedActivityButtonID = "";
var LastUsedListingButtonID = "";
var LastUsedListingCategoryID = "";
var LastUsedListingTopicID = $(this).val();
var LastUsedVisibilityID = "";
var UpdateAudio = "";
var AudioStatus = "";
var ListingFeedChannelID = "";
Update_Customer_Prefernec(FeedByID, LastUsedMediaButtonID, LastUsedActivityButtonID, LastUsedListingButtonID, LastUsedListingCategoryID, LastUsedListingTopicID, LastUsedVisibilityID, UpdateAudio, AudioStatus,ListingFeedChannelID)

});

$(document).on("click", ".selectforoffertype", function () {
GetAllListings("0", "0", "0", "0", "0");
$("#CommonTypelist").modal("close");

});
$(document).on("click", ".selectCategoryForStock ", function () {
GetAllListings("0", "0", "0", "0", "0");
$("#CommonCategoryList").modal("close");

});
$(document).on("click", ".bindpostedjob", function () {
var FeedChannelID = $("#user_FeedChannelID").val();

$("#CommonJobsPages").attr("FeedListCategoryID", "1");
$("#CommonJobsPages").attr("FeedListCategory", "Jobs");
$("#CommonJobsPages").html("Jobs");

GetAllListings(FeedChannelID, 0, 0, 0, 0);
});
$(document).on("click", ".editjobListing", function (e) {

var feedchannelprofileimage = $(this).attr("feedchannelprofileimage");
var feedchannelid = $(this).attr("feedchannelid");
var feedchanneltitle = $(this).attr("feedchanneltitle");
var listingtitle = $(this).attr("listingtitle");
var listingdescription = $(this).attr("listingdescription");
var place = $(this).attr("Place");
var listingvaluefrom = $(this).attr("listingvaluefrom");
var listingvalueto = $(this).attr("listingvalueto");
var listingcontracttype = $(this).attr("listingcontracttype");// full time or part time
var listingvalueunit = $(this).attr("listingvalueunit"); // hour min etc
var listingvalueunitid = $(this).attr("listingvalueunitid");// hour min unit id etc
var listingcategoryid = $(this).attr("listingcategoryid");
var listingcategory = $(this).attr("listingcategory")// jobs
var Latitude = $(this).attr("Latitude");
var Longitude = $(this).attr("Longitude");
var FeedId = $(this).attr("feedid");
var listingid = $(this).attr("listingid");
var FeedChannelDigitalContactID = $(this).attr("FeedChannelDigitalContactID");
var ListingContractTypeId = $(this).attr("ListingContractTypeId");
var ListingTopicID = $(this).attr("ListingTopicID");
var FeedListTopic = $(this).attr("FeedListTopic");
var ScheduleDate = $(this).attr("ScheduleDate")
var ExpiryDate = $(this).attr("ExpiryDate")

if (listingcategoryid == 1) {
$("#craetejob_grapevine").modal("open");
$("#post").attr("FeedId", FeedId);
$("#post").attr("listingid", listingid);

$("#jobtit").text(listingtitle);
$("#jobtit").attr("value", listingtitle);
$(".JobtitleShowHide").addClass("hide");
$(".JobtitleShowHideValue").removeClass("hide");

$("#TopicListForJobs").attr("feedlisttopicid", ListingTopicID);
$("#TopicListForJobs").html(FeedListTopic);
$(".JobCategoryShowHide").addClass("hide");
$(".JobCategoryShowHideValue").removeClass("hide");

$("#sallrytypespan").attr("unitid", listingvalueunitid);
$("#sallrytypespan").text(listingvalueunit);
$(".salarytypeShowHide").addClass("hide");
$(".salarytypeShowHideValue").removeClass("hide");

$("#jonem").attr("FeedChannelDigitalContactID", FeedChannelDigitalContactID);

$("#jobtypespan").attr("ListingContractTypeId", ListingContractTypeId);
$("#jobtypespan").attr("value", listingcontracttype);
$("#jobtypespan").text(listingcontracttype);
$(".JobtypeShowHide").addClass("hide");
$(".JobtypeShowHideValue").removeClass("hide");

$("#JobScheduleDate").val(ScheduleDate);
$("#JobExpiryDate").val(ExpiryDate);

$("#LocationAutoComplete").val(place);
$("#post").attr("name", listingcategoryid);
$("#bindmodelortimeline").attr("imageforjob", feedchannelprofileimage);
$("#bindmodelortimeline").attr("feedchannelid", feedchannelid);
$("#bindmodelortimeline").attr("feedchanneltitle", feedchanneltitle);
$("#bindmodelortimeline").text(feedchanneltitle);
 
$("#JobDescription").val(listingdescription);
$("#jobloc").text(place);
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

$("#LocationAutoComplete").attr("latitude", Latitude);
$("#LocationAutoComplete").attr("longitude", Longitude);
$("#LocationAutoComplete").attr("address", place);
$('#post').attr('id', 'postjobedit');
$("#SetTeamTitles").html($(this).attr("feedchanneltitle"))
$("#SetTeamTitles").attr("listingbyfeedchannelid", $(this).attr("listingbyfeedchannelid"))
e.stopImmediatePropagation();

}
else if (listingcategoryid == 2) {



$("#create_offer_info").modal("open");

}
else if (listingcategoryid == 3) {
var OfferLines = $(this).attr("listingtitle");
var scheduledate = $(this).attr("scheduledate");
var expirydate = $(this).attr("expirydate");

$.ajax({
url: "/workplace/GetSingleFeedData",
data: { ListingByFeedChannelID: $(this).attr("listingbyfeedchannelid"), ListingCategoryID: listingcategoryid, ListingID: listingid },
success: function (Response) {
$("#OfferLines").val(OfferLines);
$("#HeadLines").val();
$("#AvailableShopUnit").val(Response[0].AvailableUnit);
$("#SelectShopDateSchedule").val(scheduledate);
$("#SelectShopDateExpiry").val(expirydate);
$("#EnterDaysandMonths").val(Response[0].DeliveryPeriod);
$("#EnterUserPrice").val(Response[0].Price);
$("#EnterUserDiscount").val(Response[0].Discount);
$("#EnterUserNetPrice").val(Response[0].NetPrice);
$("#EnterTotalAmount").val(Response[0].TotalPrice);
$("#EnterUserTaxes").val(Response[0].Taxes);


}
});
$("#stockshoping").modal("open");
var Unit_type = "Period";
GetUnitTypes(Unit_type);
}


});
$(document).on('click', '.setNearByPlace', function ()
{
var address = $(this).attr("address");
$("#joblocation").val(address);
$("#LocationAutoComplete").val(address);
$("#OfferPlace").html(address);
$("#DatingPlace").html(address);
$(".DatingPlaceShowHide").addClass("hide")
$(".DatingPlaceValueShowHide").removeClass("hide")
$("#ShopLocation").html(address);
$("#address1").val($(this).attr("address"));

$("#RWA_Society").attr("latitude", $(this).attr("latitude"));
$("#RWA_Society").attr("longitude", $(this).attr("longitude"));





});

$(document).on('click', '.ShopProducts', function () {

var FeedListCategoryID = $(this).attr("feedlistcategoryid");
var SearchString = "";
var FeedListTopicID = $(this).attr("feedlisttopicid");
$("#homepageinputs").attr("feedlisttopicid", FeedListTopicID);
$("#homepageinputs").attr("feedlistcategoryid", FeedListCategoryID);
var TopicIDList = "";
var TagValueIDList = "";
var StockUnitIDList = "";
var ListingByFeedChannelID = "";
if (FeedListCategoryID == null || FeedListCategoryID == undefined || FeedListCategoryID == "") {
FeedListCategoryID = "";
}
if (FeedListTopicID == null || FeedListTopicID == undefined || FeedListTopicID == "") {
FeedListTopicID = "";
}
GetShopListingStockItems(FeedListCategoryID, SearchString, FeedListTopicID, TopicIDList, TagValueIDList, StockUnitIDList, ListingByFeedChannelID);
});
$(document).on('click', '.ApplyTagValues', function ()
{

var FeedListCategoryID = $("#homepageinputs").attr("feedlistcategoryid");
var SearchString = "";
var FeedListTopicID = $("#homepageinputs").attr("feedlisttopicid");
var TopicIDList = "";
var TagValueIDList = "";
var StockUnitIDList = "";
var ListingByFeedChannelID = "";
var feedlisttagvalueid = "";
if (FeedListCategoryID == null || FeedListCategoryID == undefined || FeedListCategoryID == "") {
FeedListCategoryID = "";
}
if (FeedListTopicID == null || FeedListTopicID == undefined || FeedListTopicID == "") {
FeedListTopicID = "";
}
$('.GetAllcheckedtagvalues').each(function ()
{
if ($(this).prop('checked') == true)
{
feedlisttagvalueid = $(this).attr("feedlisttagvalueid");


if (TagValueIDList == null || TagValueIDList == "" || TagValueIDList == undefined || TagValueIDList == 0)
{

TagValueIDList = feedlisttagvalueid;
}
else
{
TagValueIDList = TagValueIDList + ',' + feedlisttagvalueid;

}
}
});
$("#homepageinputs").attr("feedlisttagvalueid", TagValueIDList);

GetShopListingStockItems(FeedListCategoryID, SearchString, FeedListTopicID, TopicIDList, TagValueIDList, StockUnitIDList, ListingByFeedChannelID);
});
function GetShopListingStockItems(FeedListCategoryID, SearchString, FeedListTopicID, TopicIDList, TagValueIDList, StockUnitIDList, ListingByFeedChannelID)
{

var AddressID = $(".DefaultAddress").attr("contactaddressid");

$.ajax({
type: "POST",
url: "/Home/ShopProducts",
data: { FeedListCategoryID: FeedListCategoryID, SearchString: SearchString, FeedListTopicID: FeedListTopicID, TopicIDList: TopicIDList, TagValueIDList: TagValueIDList, StockUnitIDList: StockUnitIDList, ListingByFeedChannelID: ListingByFeedChannelID, AddressID: AddressID },
async: false,
success: function (response) {
$(".ShopListingItems").html(" ");
$(".ShopListingItems").append(response);
GetotalCartItemCounts();
}
});
$("#ShopListingItems").modal("close");
$("#ShopListingItems").modal("open");
}



$(document).on('click', '.ShopingCart', function ()
{
$.ajax({
type: "GET",
url: "/Home/PaymentCheckOutPage",
data: {},
async: false,
success: function (response)
{
$(".CheckOutPage").html(" ");
$(".CheckOutPage").append(response);
GetotalCartItemCounts();
}
});
if ($("#ShopListingItems").length > 0)
{
$("#ShopListingItems").modal("close");
}
$("#CheckOutPage").modal("open");
});



$(document).on('click', '.SaveCartItems', function () {
var ListingID = $(this).attr("listingid")
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var Quantity = 1;
var Price = $(this).attr("price");
var Discount = $(this).attr("discount");
var NetPrice = $(this).attr("netprice");
var Amount = $(this).attr("totalprice");
var Taxes = $(this).attr("taxes");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
if (ListingID == null || ListingID == "" || ListingID == undefined) {
alert("Some Thing Wrong");

return false;

}
else if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (StockUnitVariantID == null || StockUnitVariantID == "" || StockUnitVariantID == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Quantity == null || Quantity == "" || Quantity == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Price == null || Price == "" || Price == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Discount == null || Discount == "" || Discount == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (NetPrice == null || NetPrice == "" || NetPrice == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Amount == null || Amount == "" || Amount == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Taxes == null || Taxes == "" || Taxes == undefined) {
alert("Some Thing Wrong");

return false;
}
else {
$.ajax({
type: "POST",
url: "/workplace/InsertCartItems",
data: { ListingID: ListingID, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID, Quantity: Quantity, Price: Price, Discount: Discount, NetPrice: NetPrice, Amount: Amount, Taxes: Taxes,WarehouseStreetAddressID:WarehouseStreetAddressID },
async: false,
success: function (response)
{
GetotalCartItemCounts();

}
})

}



});
$(document).on('click', '.AddItemCarts', function () {
var ListingID = $(this).attr("listingid")
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var Quantity = 1;
var Price = $(this).attr("price");
var Discount = $(this).attr("discount");
var NetPrice = $(this).attr("netprice");
var Amount = $(this).attr("totalprice");
var Taxes = $(this).attr("taxes");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
if (ListingID == null || ListingID == "" || ListingID == undefined) {
alert("Some Thing Wrong");

return false;

}
else if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (StockUnitVariantID == null || StockUnitVariantID == "" || StockUnitVariantID == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Quantity == null || Quantity == "" || Quantity == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Price == null || Price == "" || Price == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Discount == null || Discount == "" || Discount == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (NetPrice == null || NetPrice == "" || NetPrice == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Amount == null || Amount == "" || Amount == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Taxes == null || Taxes == "" || Taxes == undefined) {
alert("Some Thing Wrong");

return false;
}
else {
$.ajax({
type: "POST",
url: "/workplace/InsertCartItems",
data: { ListingID: ListingID, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID, Quantity: Quantity, Price: Price, Discount: Discount, NetPrice: NetPrice, Amount: Amount, Taxes: Taxes, WarehouseStreetAddressID: WarehouseStreetAddressID },
async: false,
success: function (response)
{
GetotalCartItemCounts();
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Item Added to Cart</div></div>' });
return false;
}
})
}
});

$(document).on('click', '.DeleteCartLine', function () {
var ListingID = $(this).attr("listingid")
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var Quantity = 0;
var Price = $(this).attr("price");
var Discount = $(this).attr("discount");
var NetPrice = $(this).attr("netprice");
var Amount = $(this).attr("price");
var Taxes = $(this).attr("taxes");
var ListingOrderID = $(this).attr("listingorderid");
if (ListingID == null || ListingID == "" || ListingID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (StockUnitVariantID == null || StockUnitVariantID == "" || StockUnitVariantID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (Price == null || Price == "" || Price == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Discount == null || Discount == "" || Discount == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (NetPrice == null || NetPrice == "" || NetPrice == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Amount == null || Amount == "" || Amount == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Taxes == null || Taxes == "" || Taxes == undefined) {
alert("Some Thing Wrong");

return false;
}
else {
$.ajax({
type: "POST",
url: "/workplace/UpdateOrder",
data: { ListingOrderID: ListingOrderID, ListingID: ListingID, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID, Quantity: Quantity, Price: Price, Discount: Discount, NetPrice: NetPrice, Amount: Amount, Taxes: Taxes },
async: false,
success: function (response) {
GetCartItemsLines();

}
})

}



});
$(document).on('click', '.AddNewCartItems', function () {
var ListingID = $(this).attr("listingid")
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var type = $(this).attr("type");
var Quantity = 1;
if (Quantity == null || Quantity == undefined || Quantity == "") {
Quantity = 1;
}
var Price = $(this).attr("price");
var Discount = $(this).attr("discount");
var NetPrice = $(this).attr("netprice");
var Amount = $(this).attr("price");
var Taxes = $(this).attr("taxes");
var ListingOrderID = $(this).attr("listingorderid");
if (ListingID == null || ListingID == "" || ListingID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (StockUnitVariantID == null || StockUnitVariantID == "" || StockUnitVariantID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (Price == null || Price == "" || Price == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Discount == null || Discount == "" || Discount == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (NetPrice == null || NetPrice == "" || NetPrice == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Amount == null || Amount == "" || Amount == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Taxes == null || Taxes == "" || Taxes == undefined) {
alert("Some Thing Wrong");

return false;
}
else {
$.ajax({
type: "POST",
url: "/workplace/UpdateOrder",
data: { ListingOrderID: ListingOrderID, ListingID: ListingID, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID, Quantity: Quantity, Price: Price, Discount: Discount, NetPrice: NetPrice, Amount: Amount, Taxes: Taxes },
async: false,
success: function (response) {
GetCartItemsLines();

}
})

}



});

$(document).on('click', '.UpdateCheckoutPages', function ()
{
var ListingID = $(this).attr("listingid")
var StockUnitID = $(this).attr("stockunitid");
var ListingOrderID = $(this).attr("listingorderid");
var OrderLineID = $(this).attr("orderlineid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var type = $(this).attr("type");
var Quantity = $("#CartItemQuotity-"+OrderLineID).html();
if (Quantity==null||Quantity==undefined||Quantity=="")
{
Quantity = 1;
}
var Price = $(this).attr("price");
var Discount = $(this).attr("discount");
var NetPrice = $(this).attr("netprice");
var Amount = $(this).attr("price");
var Taxes = $(this).attr("taxes");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
if (ListingID == null || ListingID == "" || ListingID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (StockUnitVariantID == null || StockUnitVariantID == "" || StockUnitVariantID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (Price == null || Price == "" || Price == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Discount == null || Discount == "" || Discount == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (NetPrice == null || NetPrice == "" || NetPrice == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Amount == null || Amount == "" || Amount == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Taxes == null || Taxes == "" || Taxes == undefined) {
alert("Some Thing Wrong");

return false;
}
else {
$.ajax({
type: "POST",
url: "/workplace/UpdateOrder",
data: { ListingOrderID: ListingOrderID, ListingID: ListingID, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID, Quantity: Quantity, Price: Price, Discount: Discount, NetPrice: NetPrice, Amount: Amount, Taxes:Taxes,WarehouseStreetAddressID:WarehouseStreetAddressID},
async: false,
success: function (response) {
_CheckPageCartItems();

}
})

}



});


function _CheckPageCartItems()
{
$.ajax({
type: "GET",
url: "/Home/_CheckPageCartItems",
data: {},
async: false,
success: function (response)
{
$(".CustomerCartItems").html(" ");
$(".CustomerCartItems").append(response);
GetotalCartItemCounts();
setTimeout(dom_pxvalue, 100);
}
});
$.ajax({
type: "GET",
url: "/Home/GetCartHeder",
data: {},
async: false,
success: function (response)
{
$(".CartHeaderTotal").html(" ");
$(".CartHeaderTotal").append(response[0].Total);
$(".CartHeaderDiscount").html(" ");
$(".CartHeaderDiscount").append(response[0].Discount);
$(".ConfirmOrder").attr("total",response[0].Total);
}
});
}


function GetCartItemsLines()
{
$.ajax({
type: "GET",
url: "/Home/PaymentCheckOutPage",
data: {},
async: false,
success: function (response) {
$(".CheckOutPage").html(" ");
$(".CheckOutPage").append(response);
GetotalCartItemCounts();
}
});
$("#CheckOutPage").modal("close");
 $("#CheckOutPage").modal("open");
}

$(document).on('click', '.UpdateorderQuantity', function ()
{
var ListingID = $(this).attr("listingid")
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var Quantity = $("#ItemQuotityorder-" + ListingID).html();
var Price = $(this).attr("price");
var Discount = $(this).attr("discount");
var NetPrice = $(this).attr("netprice");
var Amount = $(this).attr("price");
var Taxes = $(this).attr("taxes");
var ListingOrderID = $(this).attr("listingorderid");
var MainOrderQuontity = $(this).attr("quantity");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
if (MainOrderQuontity < Quantity) {
alert("Sorry Not Allowed");
$("#ItemQuotityorder-" + ListingID).html(MainOrderQuontity);
return false;
}
else {
if (ListingID == null || ListingID == "" || ListingID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (StockUnitVariantID == null || StockUnitVariantID == "" || StockUnitVariantID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (Quantity == null || Quantity == "" || Quantity == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (Price == null || Price == "" || Price == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Discount == null || Discount == "" || Discount == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (NetPrice == null || NetPrice == "" || NetPrice == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (Amount == null || Amount == "" || Amount == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (Taxes == null || Taxes == "" || Taxes == undefined) {
alert("Some Thing Wrong");

return false;
}
else {
$.ajax({
type: "POST",
url: "/workplace/UpdateOrder",
data: { ListingOrderID: ListingOrderID, ListingID: ListingID, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID, Quantity: Quantity, Price: Price, Discount: Discount, NetPrice: NetPrice, Amount: Amount, Taxes: Taxes, WarehouseStreetAddressID:WarehouseStreetAddressID },
async: false,
success: function (response)
{
 GetCustomerOrderDetailsLines(ListingOrderID)	

}
})

}

}

});

$(document).on('click', '.UpdateQuantity', function () {
var ListingID = $(this).attr("listingid")
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var Quantity = $("#ItemQuotity-" + ListingID).html();
if (Quantity==null||Quantity==undefined||Quantity == "")
{
Quantity = 1;
}
var Price = $(this).attr("price");
var Discount = $(this).attr("discount");
var NetPrice = $(this).attr("netprice");
var Amount = $(this).attr("price");
var Taxes = $(this).attr("taxes");
var ListingOrderID = $(this).attr("listingorderid");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
if (ListingID == null || ListingID == "" || ListingID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (StockUnitVariantID == null || StockUnitVariantID == "" || StockUnitVariantID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (Quantity == null || Quantity == "" || Quantity == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Price == null || Price == "" || Price == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Discount == null || Discount == "" || Discount == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (NetPrice == null || NetPrice == "" || NetPrice == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Amount == null || Amount == "" || Amount == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Taxes == null || Taxes == "" || Taxes == undefined) {
alert("Some Thing Wrong");

return false;
}
else {
$.ajax({
type: "POST",
url: "/workplace/UpdateOrder",
data: { ListingOrderID: ListingOrderID, ListingID: ListingID, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID, Quantity: Quantity, Price: Price, Discount: Discount, NetPrice: NetPrice, Amount: Amount, Taxes: Taxes, WarehouseStreetAddressID:WarehouseStreetAddressID },
async: false,
success: function (response)
{
GetotalCartItemCounts();

}
})



}



});

$(document).on('click', '.DeleteStockUnitItems', function () {
var ListingID = $(this).attr("listingid")
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var Quantity = 0;
var Price = $(this).attr("price");
var Discount = $(this).attr("discount");
var NetPrice = $(this).attr("netprice");
var Amount = $(this).attr("amount");
var Taxes = $(this).attr("taxes");
var ListingOrderID = $(this).attr("listingorderid");

if (ListingID == null || ListingID == "" || ListingID == undefined) {
alert("Some Thing Wrong");

return false;

}
else if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (StockUnitVariantID == null || StockUnitVariantID == "" || StockUnitVariantID == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Quantity == null || Quantity == "" || Quantity == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Price == null || Price == "" || Price == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Discount == null || Discount == "" || Discount == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (NetPrice == null || NetPrice == "" || NetPrice == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Amount == null || Amount == "" || Amount == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Taxes == null || Taxes == "" || Taxes == undefined) {
alert("Some Thing Wrong");

return false;
}
else {
$.ajax({
type: "POST",
url: "/workplace/UpdateOrder",
data: { ListingOrderID: ListingOrderID, ListingID: ListingID, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID, Quantity: Quantity, Price: Price, Discount: Discount, NetPrice: NetPrice, Amount: Amount, Taxes: Taxes },
async: false,
success: function (response) {
if (response > 0) {
alert("Stock Item Delete");
}
else {
alert("SomeThing Wrongs");

return false;

}

}
})

}



});


$(document).on('click', '.UpdateCart', function () {

var ListingOrderID = $(this).attr("listingorderid");
var OrderLineID = $(this).attr("orderlineid");
var WebsiteID = 9;
var ShippingID = 0;
var PackedQuantity = 0;
if (ListingOrderID == null || ListingOrderID == "" || ListingOrderID == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (OrderLineID == null || OrderLineID == "" || OrderLineID == undefined) {
alert("Some Thing Wrong");

return false;
}
else {
$.ajax({
type: "POST",
url: "/Home/UpdateShopOrder",
data: { WebsiteID: WebsiteID, ListingOrderID: ListingOrderID, PackedQuantity: PackedQuantity, OrderLineID: OrderLineID },
async: false,
success: function (response) {
GetCustomerOrderDetailsLines(ListingOrderID)
}
});

}
});
function GetCustomerOrderDetailsLines(ListingOrderID) {
$.ajax({
type: "POST",
url: "/home/OrderDetails",
data: { ListingOrderID: ListingOrderID },
async: false,
success: function (response) {
$(".OrderDetails").html(" ");
$(".OrderDetails").append(response);
}
});
$("#OrderDetails").modal("close");
$("#OrderDetails").modal("open");
}

$(document).on('click', '.CancelCustomerOrder', function () {
var ListingOrderID = $(this).attr("listingorderid");
$(".CanCelOrder").attr("listingorderid", ListingOrderID);

});
$(document).on('click', '.callordedetail', function () {
var ListingOrderID = $(this).attr("listingorderid");
$.ajax({
type: "POST",
url: "/home/OrderDetails",
data: { ListingOrderID: ListingOrderID },
async: false,
success: function (response) {
$(".OrderDetails").html(" ");
$(".OrderDetails").append(response);
}
});
$("#OrderDetails").modal("open");

});
$(document).on('click', '.OrderPrint', function () {
var ListingOrderID = $(this).attr("listingorderid");
$.ajax({
type: "POST",
url: "/home/CustomerOrderPrint",
data: { ListingOrderID: ListingOrderID },
async: false,
success: function (response) {
$(".CustomerOrderPrint").html(" ");
$(".CustomerOrderPrint").html(response);
}
})
$("#CustomerOrderPrint").modal("open");
});

$(document).on('click', '.PaymentPrintSlip', function () {
var PaymentID = $(this).attr("PaymentID");
$.ajax({
type: "POST",
url: "/home/PaymentPrint",
data: { PaymentID: PaymentID },
async: false,
success: function (response) {
$(".PaymentPrintSlips").html(" ");
$(".PaymentPrintSlips").html(response);
}
})
var WebsiteID = 9;
$.ajax({
type: "GET",
url: "/Home/GetCompany",
data: { WebsiteID: WebsiteID },
async: false,
success: function (response) {
$("#CompanyDocuments").html(" ");
$.each(response, function (i) {
$("#CompanyName").html(" ");
$("#CompanyAddress").html(" ");
$("#CompanyName").html(response[i].Companyname);
$("#CompanyAddress").html(response[i].address1 + ", " + response[i].address2 + "," + response[i].PinCode);
$("#CompanyDocuments").append('<span style="display:inline-block">' + response[i].RegistrationTypeShortName + ':</span>&nbsp<b>' + response[i].RegistrationNumber + '</b>&nbsp;');

});

}
});
$("#PaymentPrintSlips").modal("open");
});

$(document).on('click', '#AddGiftInformations', function () {
var GiftMessage = $("#GiftMessages").val();
var DelieveryIns = $("#DelieveryIns").val();

if (GiftMessage == null || GiftMessage == undefined || GiftMessage == "") {
alert("Enter Gift Message");
return false;

} else if (DelieveryIns == null || DelieveryIns == undefined || DelieveryIns == "") {

} else {
$(".GiftMessage").html(GiftMessage);
$(".DeliveryInstructions").html(DelieveryIns);

}


});


$(document).on("click", ".GetSpecificationforShop", function () {


$("#productfilter").modal("open");
});



$(document).on("click", ".FindSelectedTags", function () {

var FeedListCategoryID = urlParam("FeedListCategoryID");
var TopicIDList = "";
var FeedListTagValueID = "";
$('.selectSpeficationForUser').each(function () {

if ($(this).prop('checked') == true) {
FeedListTagValueID = $(this).val();


if (TopicIDList == null || TopicIDList == "" || TopicIDList == undefined) {

TopicIDList = FeedListTagValueID + ',';
}
else {
TopicIDList = FeedListTagValueID + FeedListTagValueID + ',';

}


}
});
GetAllSeacrhItem(FeedListCategoryID, TopicIDList, FeedListTagValueID)

});
$(document).on('click', '#Process_cash', function ()
{
$(".pageloader").addClass("showloader");
var PaymentType = "";
var ListingOrderID = $("#Process_Payment").attr("listingorderid");
$('.GetPayment').each(function ()
{
if($(this).prop('checked')==true)
{
PaymentType = $(this).attr("paymentmode");
}
});
$.ajax({
url: "/Home/PaymentDoneCashOnDelivery",
type: 'GET',
data: {},
async: false,
success: function (response) {
GetPaymentDonePages(response);

}
});
 
});

function GetPaymentDonePages(ListingOrderID)
{
$.ajax({
url: "/Home/PaymentDone",
type: 'GET',
data: { ListingOrderID: ListingOrderID },
async: false,
success: function (response) {
$(".PaymentDonePartialPage").html("");
$(".PaymentDonePartialPage").append(response);

}
});

GetotalCartItemCounts();
$("#PaymentDonePartialPage").modal("open");
$("#PaymentPage").modal("close");
$(".pageloader").removeClass("showloader");
}


$(document).on('click', '.OpenProLoadedCart', function () {
GetPreloadedCarts();
});
function GetPreloadedCarts() {
$.ajax({
url: "/Home/PreLoadCarts",
type: 'GET',
data: {},
async: false,
success: function (response) {
$(".PreLoadedcartPages").html("");
$(".PreLoadedcartPages").append(response);

}
});
$("#PreLoadedcartPages").modal("open");
}


$(document).on('click', '.CustomerOrders', function ()
{
GetCustomerOrders();
});
function GetCustomerOrders() {
$.ajax({
url: "/Home/CustomerOrder",
type: 'GET',
data: {},
async: false,
success: function (response) {
$(".ResponseCustomerOrder").html("");
$(".ResponseCustomerOrder").append(response);
}
});
$("#CustomerOrderList").modal("open");
}

$(document).on('click', '.CustomerBills', function () {
GetCustomerBills();
});
function GetCustomerBills()
{
$.ajax({
url: "/Home/CustomerBill",
type: 'GET',
data: {},
async: false,
success: function (response)
{
$(".CustomerBillList").html("");
$(".CustomerBillList").append(response);
}
});
$("#CustomerBillList").modal("open");
}
$(document).on('click', '.PrintCustomerBills', function ()
{
var BillID=$(this).attr("billid");
var ShippingID=$(this).attr("shippingid");
$.ajax({
url: "/Home/CutomerOrderBillShipPrint",
type: 'GET',
data: { BillID: BillID, ShippingID:ShippingID },
async: false,
success: function (response)
{
$(".CustomerOrderBillShipPrint").html("");
$(".CustomerOrderBillShipPrint").append(response);
}
});
$("#CustomerOrderBillShipPrint").modal("open");
});

$(document).on('click', '.MyPayments', function () {
GetCustomerPayments();
});
function GetCustomerPayments() {
$.ajax({
url: "/Home/PaymentTransactionsPartial",
type: 'GET',
data: {},
async: false,
success: function (response) {
$(".PaymentTransactionsPartial").html("");
$(".PaymentTransactionsPartial").append(response);
}
});
$("#PaymentTransactionsPartial").modal("open");
}

$(document).on('click', '.MyAccount', function () {
MyPaymentTransaction();
});
function MyPaymentTransaction() {
$.ajax({
url: "/Home/_MyAccountTransactions",
type: 'GET',
data: {},
async: false,
success: function (response) {
$("._MyAccountTransactions").html("");
$("._MyAccountTransactions").append(response);
}
});
$("#_MyAccountTransactions").modal("open");
}
$(document).on('click', '.myRewards', function () {
myRewards();
});
function myRewards() 
{
$.ajax({
url: "/Home/_MyRewardsPoints",
type: 'GET',
data: {},
async: false,
success: function (response) {
$(".CustomerRewards").html("");
$(".CustomerRewards").append(response);
}
});
$("#CustomerRewards").modal("open");
}


$(document).on('click', '.ConfirmOrder', function ()
{

var ListingOrderID = $(this).attr("listingorderid");
$.ajax({
url: "/Home/ShopConfirmPage",
type: 'GET',
data:{ListingOrderID: ListingOrderID },
async: false,
success: function (response)
{
$(".ConfirmationPages").html(" ");
$(".ConfirmationPages").append(response); 
}
});
GetotalCartItemCounts();
$("#CheckOutPage").modal("close");
$("#ConfirmationPages").modal("open");
});

$(document).on('click', '.OpenNewAdd_Pop', function () {

$("#addnewaddress").modal("open");
});
$(document).on('click', '.CloseAllModel', function () {
$(".modal").modal("close");
});
$(document).on('click', '.SaveShortnotes', function () {
var ShortNotMessage = $("#ShortNotMessage").val();
$("#EnterShortNotes").html(ShortNotMessage);
});



$(document).on('click', '.MakePayment', function () {
var ListingOrderID = $(this).attr("listingorderid");
var CityID = $("#SelectedAddress").attr("cityid");
 
var RequestedDeliveryDate = $("#SelectedDate").val();
var TimeSlotID = $("#selectedtimes").attr("timeslotid");
var DoUpdate = 1;
var DoCancel = 0;
var DoBill = 0;
var DoPost = 0;
var GiftMessage = $(".GiftMessage").html();
var DeliveryInstructions = $(".DeliveryInstructions").html();
var GiftPackagingID = 0;
var DeliveryToFeedChannelID = $("#DeliveryPerson").attr("friendsfeedchannelid");

var DeliveryAddressID = $("#SelectedDeliveryAddress").attr("contactaddressid");
var AddressID = $("#SelectedAddress").attr("contactaddressid");

var Shortnotes = $("#EnterShortNotes").html();

var VendorFeedChannelID = "";
var WareHouseStreetAddressID = "";
var OptionID = "";
var DeliveryID = "";
var DeliveryDate = "";
var TimeSlotID = "";
var UpdateOrder = "1";
if (ListingOrderID == null || ListingOrderID == "" || ListingOrderID == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });

return false;

}
else if (CityID == null || CityID == "" || CityID == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
return false;
}
else if (AddressID == null || AddressID == "" || AddressID == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1"> Select Billing Addresss</div></div>' });
return false;

}
else if (DeliveryAddressID == null || DeliveryAddressID == "" || DeliveryAddressID == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Delvery Address</div></div>' });
return false;
}
else
{

$.ajax({
type: "GET",
url: "/workplace/UpdateShopOrder",
data: { DoPost: DoPost, ListingOrderID: ListingOrderID, DoUpdate: DoUpdate, DoCancel: DoCancel, DoBill: DoBill, CityID: CityID, AddressID: AddressID, RequestedDeliveryDate: RequestedDeliveryDate, TimeSlotID: TimeSlotID, GiftMessage: GiftMessage, DeliveryInstructions: DeliveryInstructions, GiftPackagingID: GiftPackagingID, DeliveryToFeedChannelID: DeliveryToFeedChannelID, DeliveryAddressID: DeliveryAddressID, Shortnotes: Shortnotes },
async: false,
success: function (response)
{

}
});

$('.GetAllDeliveryOptionValues').each(function ()
{
VendorFeedChannelID = $(this).attr("listingbyfeedchannelid");
WareHouseStreetAddressID = $(this).attr("warehousestreetaddressid");
OptionID = $(this).attr("optionid");
DeliveryDate = $(".SelectedDateTimeSlots").attr("deliverydate");
TimeSlotID = $(".SelectedDateTimeSlots").attr("timeslotid");
$.ajax({
type: "GET",
url: "/Home/crm_get_feed_list_order_delivery_options",
data: { ListingOrderID: ListingOrderID, VendorFeedChannelID: VendorFeedChannelID, WareHouseStreetAddressID: WareHouseStreetAddressID, OptionID: OptionID, DeliveryID: DeliveryID, DeliveryDate: DeliveryDate, TimeSlotID: TimeSlotID, UpdateOrder: UpdateOrder },
async: false,
success: function (response) {

}
});
});

$.ajax({
url: "/Home/ShopPaymentPage",
type: 'GET',
data: { ListingOrderID: ListingOrderID },
async: false,
success: function (response) {
$(".PaymentPage").html(" ");
$(".PaymentPage").append(response);
GetotalCartItemCounts();
_CustomPaymentPage();
}
})
$("#ConfirmationPages").modal("close");
$("#PaymentPage").modal("open");
}
});
function _CustomPaymentPage()
{
$.ajax({
url: "/Home/_CustomPaymentPage",
type: 'GET',
data:{},
async: false,
success: function (response)
{
$(".CustomPaymentsPage").html(" ");
$(".CustomPaymentsPage").append(response);

}
})
}


$(document).on('click', '.SelectAddress', function () {
$(".SelectAddress").removeClass("yellow");
$(".SelectAddress").removeClass("lighten-4");
var addressstring = $(this).attr("addressstring");
var cityid = $(this).attr("cityid");
var contactaddressid = $(this).attr("contactaddressid");

$("#SelectedAddress").html(addressstring);
$("#SelectedAddress").attr("cityid", cityid);
$("#SelectedAddress").attr("contactaddressid",contactaddressid);
$("#SelectedDeliveryAddress").html(addressstring);
$("#SelectedDeliveryAddress").attr("cityid", cityid);
$("#SelectedDeliveryAddress").attr("contactaddressid", contactaddressid);
$(".ShipAddress").removeClass("disabled-content");
$(".DefaultAddress").html(addressstring);
$(this).addClass("yellow");
$(this).addClass("lighten-4");
var FeedByID = "";
var LastUsedMediaButtonID = "";
var LastUsedActivityButtonID = "";
var LastUsedListingButtonID = "";
var LastUsedListingCategoryID = "";
var LastUsedListingTopicID = "";
var LastUsedVisibilityID = "";

var UpdateAudio = "";
var AudioStatus = "";
var ListingFeedChannelID = "";
var DefaultAddressId=contactaddressid;


$.ajax({
url: "/Home/Update_user_preferences",
type: 'GET',
data: {
FeedByID: FeedByID,
LastUsedMediaButtonID: LastUsedMediaButtonID,
LastUsedActivityButtonID: LastUsedActivityButtonID,
LastUsedListingButtonID: LastUsedListingButtonID,
LastUsedListingCategoryID: LastUsedListingCategoryID,
LastUsedListingTopicID: LastUsedListingTopicID,
LastUsedVisibilityID: LastUsedVisibilityID,
UpdateAudio: UpdateAudio,
AudioStatus: AudioStatus,
ListingFeedChannelID: ListingFeedChannelID,
DefaultAddressId:DefaultAddressId
},
async: false,
success: function (response) {

}
});




});



$(document).on('click', '.DeliveryAddres', function () {

GetAllCustomerAddress();
});


function GetAllCustomerAddress() {

$.ajax({
type: "GET",
url: "/workplace/GetApplicantAdress",
data: {},
async: false,
success: function (response) {
$("#AllAddress").html(" ");
$.each(response, function (i)
{
$("#AllAddress").append('<div class="col s12 white shadow_card upwardeffect_viewport" dompx_prop="margin-bottom,font-size" dompx_value="40,25.78" >' +
'<a href="#addresschangeoption' + response[i].ContactAddressId + '" class="row dropdown-trigger c_light_black pull-right waves-effect waves-circle waves-light-white"><i class="material-icons vam fz_inherit">more_vert</i></a>' +
'<ul id="addresschangeoption' + response[i].ContactAddressId + '" class="dropdown-content wfc">' +
'<li><a href="#!" class="d-flex alignv c_light_black EditAddress" dompx_prop="font-size" dompx_value="25" latitude="' + response[i].latitude + '" Longitude="' + response[i].Longitude + '" ContactAddressId="' + response[i].ContactAddressId + '"><i class="material-icons mzero fz_inherit">edit</i> Edit</a></li>' +
'<li><a href="#!" class="d-flex alignv c_light_black DeletAddress" dompx_prop="font-size" dompx_value="25" ContactAddressId="' + response[i].ContactAddressId + '"><i class="material-icons mzero fz_inherit">delete</i> Delete</a></li>' +
'</ul>' +
'<div class="black-text SelectAddress modal-close" dompx_prop="padding-top,padding-bottom" dompx_value="72,72" AddressString="' + response[i].AddressString + '" CityId="' + response[i].CityId + '" ContactAddressId="' + response[i].ContactAddressId + '">' +
'<div class="f1p2em bold">' + response[i].AddressNickName + '<small class="mlr4px grey padding5px brds5px grey-text text-darken-1 lighten-4">' + response[i].addresstype + '</small></div>' +
'<div class="fz_inherit">' + response[i].AddressString + '</div></div></div>');
});

}

})

setTimeout(dom_pxvalue, 100);
$('.dropdown-trigger').dropdown();
}


$(document).on('click', '.ShipAddress', function () {

GetAllCustomerBillingAddres();
});
function GetAllCustomerBillingAddres() {

$.ajax({
type: "GET",
url: "/workplace/GetApplicantAdress",
data: {},
async: false,
success: function (response)
{
$("#AllAddress").html(" ");
$.each(response, function (i)
{
$("#AllAddress").append('<div class="col s12 white shadow_card upwardeffect_viewport " dompx_prop="margin-bottom,font-size" dompx_value="40,20" >' +
'<a href="#addresschangeoption' + response[i].ContactAddressId + '" class="row dropdown-trigger c_light_black pull-right waves-effect waves-circle waves-light-white"><i class="material-icons vam fz_inherit">more_vert</i></a>' +
'<ul id="addresschangeoption' + response[i].ContactAddressId + '" class="dropdown-content wfc">' +
'<li><a href="#!" class="d-flex alignv c_light_black EditAddress" dompx_prop="font-size" dompx_value="25" latitude="' + response[i].latitude + '" Longitude="' + response[i].Longitude + '" ContactAddressId="' + response[i].ContactAddressId + '"><i class="material-icons mzero fz_inherit">edit</i> Edit</a></li>' +
'<li><a href="#!" class="d-flex alignv c_light_black DeletAddress" dompx_prop="font-size" dompx_value="25" ContactAddressId="' + response[i].ContactAddressId + '"><i class="material-icons mzero fz_inherit">delete</i> Delete</a></li>' +
'</ul>' +
'<div class="c_nat_black modal-close SelectShipAddress" dompx_prop="padding-top,padding-bottom,font-size" dompx_value="20,20,22" AddressString="' + response[i].AddressString + '" CityId="' + response[i].CityId + '" ContactAddressId="' + response[i].ContactAddressId + '">' +
'<div class="f1p2em bold" dompx_prop="margin-bottom" dompx_value="40">' + response[i].AddressNickName + '<small class="mlr4px grey padding5px brds5px grey-text lighten-4">' + response[i].addresstype + '</small></div>' +
'<div class="fz_inherit" dompx_prop="margin-bottom" dompx_value="40">' + response[i].AddressString + '</div></div></div>');
});
}
})
setTimeout(dom_pxvalue, 100);
$('.dropdown-trigger').dropdown();
}
$(document).on('click', '.SelectShipAddress', function () {
$(".SelectShipAddress").removeClass("yellow");
$(".SelectShipAddress").removeClass("lighten-4");
var addressstring = $(this).attr("addressstring");
var cityid = $(this).attr("cityid");
var contactaddressid = $(this).attr("contactaddressid");

$("#SelectedDeliveryAddress").html(addressstring);
$("#SelectedDeliveryAddress").attr("cityid", cityid);
$("#SelectedDeliveryAddress").attr("contactaddressid", contactaddressid);

$(this).addClass("yellow");
$(this).addClass("lighten-4");


});
$(document).on('click', '.GetAllSociety', function () {
var Srach = '';
var district_id = $("#City").attr("district_id");
if (district_id == null || district_id == "" || district_id == undefined || district_id == 0)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select City</div></div>' });
}
else {
$("#GetAllSociety").modal("open");
}
});

$(document).on('keyup', '.GetSocietyName', function ()
{
var Srach = $(".GetSocietyName ").val();
var district_id = $("#City").attr("district_id");
if (district_id == null || district_id == "" || district_id==undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select City</div></div>' });
}
else if($(".GetSocietyName ").val().length >3)
 {
 GetAllSociety(Srach, district_id);
 }
 });
function GetAllSociety(Srach, district_id)
{
var CHSRWAID = 0;
$.ajax({
type: "GET",
url: "/workplace/show_SocietyRWA",
data: { Srach: Srach, district_id: district_id, CHSRWAID: CHSRWAID },
async: false,
success: function (response)
{
$(".AllSociety").html(" ");
$.each(response, function (i)
{
$(".AllSociety").append('<a href="#!" class="data-list-item collection-item black-text text-darken-5 GetAllSocietyId selectedSociety" CHSRWAID="' + response[i].CHSRWAID + '" AddressLine1="' + response[i].AddressLine1 + '" AddressLine2="' + response[i].AddressLine2 + '"Pincode="' + response[i].Pincode + '" LocalityID="' + response[i].LocalityID + '" latitude="' + response[i].latitude + '" longitude="' + response[i].longitude + '" LocalityIDs="' + response[i].LocalityIDs + '">' + response[i].SocietyRWADescription +" , "+ response[i].LocalityID + " , " + response[i].CityID + '</a>');

});
}
});
}

$(document).on('click', '.selectedSociety',function ()
{
var chsrwaid = $(this).attr("chsrwaid"); 
$(".GetSocietyName ").attr("chsrwaid",chsrwaid);
$("#address1").val($(this).attr("addressline1"));
$("#address2").val($(this).attr("addressline2"));
$("#pincode").val($(this).attr("pincode"));
$(".GetSocietyName ").attr("latitude", $(this).attr("latitude"));
$(".GetSocietyName ").attr("longitude", $(this).attr("longitude")); 
var lat=$(this).attr("latitude");
var long = $(this).attr("longitude");
initializeMap(parseFloat(lat), parseFloat(long));
M.updateTextFields();
});


function initializeMap(lat, long) {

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

$(document).on("click", ".setCityId", function () {

var district_id = $(this).attr("district_id");
var localityid = $(this).attr("localityid");
$("#City").attr("localityid", localityid);
$("#City").attr("district_id", district_id);

});
var sct_string1 = "";
var chsrwaid1 = 0;
var longitude1 = "0";
var latitude1 = "0";
var localityids1 = "0";
var cityids1 = "0";

$(document).on("click", ".Timeslotss", function () {
var TimeslotID = $(this).val();
var timeduration = $(this).attr("timeduration");
$("#selectedtimes").html(timeduration);
$("#selectedtimes").attr("TimeslotID", TimeslotID);
});
$(document).on("click", ".DeletAddress", function () {
var ContactAddressId = $(this).attr("contactaddressid");

$(".DelCurrentAddress").attr("contactaddressid", ContactAddressId);
 
$("#Del_Current_Address").modal("open");

});
$(document).on("click", ".DelCurrentAddress", function () {
var ContactAddressId = $(this).attr("contactaddressid");

DeleteAddress(ContactAddressId)
});

function DeleteAddress(ContactAddressId)
{
if(ContactAddressId==null||ContactAddressId==undefined||ContactAddressId=="")
{

}
else
{
$.ajax({
type: "GET",
url:"/workplace/DeleteAddress",
data:{ ContactAddressId:ContactAddressId},
async: false,
success: function (response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Address Deleted </div></div>' });
GetAllCustomerAddress();

}
})
}
}

$(document).on("click", ".EditAddress", function ()
{
var AddressID = $(this).attr("contactaddressid");
var district_id = 0;
$.ajax({
type: "GET",
url: "/workplace/GetSingleApplicantAddress",
data: {AddressID:AddressID },
async: false,
success: function (response) {
$('#SelectAddressType option[value="' + response[0].ContactAddressTypeID + '"]').attr("selected", "selected")
$("#AddressNickName").val(response[0].AddressNickName);
$("#City").val(response[0].City + ',' + response[0].Country);
$("#FlatUnitNoBuildingName").val(response[0].FlatUnitNoBuildingName);
$("#BuildingName").val(response[0].BuildingName);
$("#address1").val(response[0].AddressLine1);
$("#address2").val(response[0].AddressLine2);
$("#pincode").val(response[0].StreetName);
$("#landmark1").val(response[0].Landmark1);
$("#landmark2").val(response[0].Landmark2);
$("#City").attr("localityid", response[0].Locality);
$("#City").attr("district_id", response[0].CityId);
$("#RWA_Society").val(response[0].BuildingName);
$("#RWA_Society").attr("chsrwaid", response[0].RWA_CHS_ID);
$("#RWA_Society").attr("longitude", response[0].Longitude);
$("#RWA_Society").attr("latitude", response[0].latitude);
district_id = response[0].CityId;
}
})


$("#addnewaddress").modal("open");
$("#AddNewAddress").attr("AddressID", AddressID)
M.updateTextFields();
M.textareaAutoResize($('.materialize-textarea'));

});

$(document).on('click', '.SelectAddress', function ()
{

var FlatNo = $("#FlatNo").val();
if(FlatNo==null||FlatNo==""||FlatNo== undefined)
{

}
else {
$("#FlatUnitNoBuildingName").val(FlatNo)
sct_string1 = $(this).attr("sct_string");
chsrwaid1 = $(this).attr("chsrwaid");
longitude1 = $(this).attr("longitude");
latitude1 = $(this).attr("latitude");
localityids1 = $(this).attr("localityids");
cityids1 = $(this).attr("cityids");

$(".GetAllSociety").attr("chsrwaid1",chsrwaid1);
$("#address1").val($(this).attr("addressline1"));
$("#address2").val($(this).attr("addressline2"));
$("#pincode").val($(this).attr("pincode"));
$("#SelectedSociety").html(sct_string1);
$('#CityLocality option[value=' + localityids1 + ']').attr("selected", "selected")
M.updateTextFields();
M.textareaAutoResize($('.materialize-textarea'));

}


});

$(document).on('click', '.SaveAddress', function () {
var ContactAddressId = '0';
var type = 'InertAdd';

var AddNewAddress = $(this).attr("addressid");
if (AddNewAddress == null || AddNewAddress == "" || AddNewAddress == undefined)
{
type = 'InertAdd';

}
else
{
ContactAddressId = AddNewAddress;
type = 'update';

}
var ContactaddressRecordID = '0';
var ContactAddressTypeID = $('#SelectAddressType option:selected').val();
var AddressNickName = $("#AddressNickName").val();
var RWA_CHS_ID = '0';
var AddressLine1 = $("#address1").val();
var AddressLine2 = $("#address2").val();
var ProjectId = '0';
var StreetName = $("#pincode").val();
var Locality = $("#City").attr("localityid");
var City = $("#City").attr("district_id");
var latitude = $("#RWA_Society").attr("latitude");
var Longitude = $("#RWA_Society").attr("longitude");
var Landmark1 = $("#landmark1").val();
var Landmark2 = $("#landmark2").val();
var FlatUnitNoBuildingName = $("#FlatUnitNoBuildingName").val();
var BuildingName = $("#RWA_Society").val();
if (chsrwaid1 == null || chsrwaid1 == undefined || chsrwaid1 == 0)
{

}
else
{
RWA_CHS_ID = chsrwaid1;
latitude = latitude1;
Longitude = longitude1;
Locality = localityids1;
City = cityids1;
}
if (ContactAddressTypeID == null || ContactAddressTypeID == "" || ContactAddressTypeID == undefined)
{
M.toast({ html: '<div class="d-flex alignv"><i class="material-icons red-text text-lighten-2mr5px">error</i><div class="fg1">Please Select Address Type</div> </div>' });
return false;
}
else if (AddressLine1 == null || AddressLine1 == "" || AddressLine1 == undefined)
{
M.toast({ html: '<div class="d-flex alignv"><i class="material-icons red-text text-lighten-2mr5px">error</i><div class="fg1">Please Enter Address Line 1</div> </div>' });
return false;
}
else if (StreetName == null || StreetName == "" || StreetName == undefined)
{
M.toast({ html: '<div class="d-flex alignv"><i class="material-icons red-text text-lighten-2mr5px">error</i><div class="fg1">Please Enter Pincode</div> </div>' });
return false;
}
else if (latitude == null || latitude == "" || latitude == undefined)
{ 
M.toast({ html: '<div class="d-flex alignv"><i class="material-icons red-text text-lighten-2mr5px">error</i><div class="fg1">Select Your on Map</div></div>'});
return false;
}
else if (Longitude == null || Longitude == "" || Longitude == undefined) {
M.toast({ html: '<div class="d-flex alignv"><i class="material-icons red-text text-lighten-2mr5px">error</i><div class="fg1">Select Your on Map</div></div>' });
return false;
}
else if (City == null || City == "" || City == undefined)
{

M.toast({ html: '<div class="d-flex alignv"><i class="material-icons red-text text-lighten-2mr5px">error</i><div class="fg1">Please select City</div></div>' });
return false;
}

else if(FlatUnitNoBuildingName == null || FlatUnitNoBuildingName == "" || FlatUnitNoBuildingName == undefined)
{
M.toast({ html: '<div class="d-flex alignv"><i class="material-icons red-text text-lighten-2mr5px">error</i><div class="fg1">Please Enter Flat/Unit/Building No.</div></div>' });
return false;

}
else {
$.ajax({
type: "GET",
url: "/workplace/Insert_Udpdate_Applicant_Address",
data: {
ContactAddressId: ContactAddressId, type: type, ContactaddressRecordID: ContactaddressRecordID, AddressNickName: AddressNickName, RWA_CHS_ID: RWA_CHS_ID,
AddressLine1: AddressLine1, AddressLine2: AddressLine2, ProjectId: ProjectId, StreetName: StreetName, Locality: Locality, City: City, latitude: latitude, Longitude: Longitude, Landmark1: Landmark1, Landmark2: Landmark2, FlatUnitNoBuildingName: FlatUnitNoBuildingName, BuildingName: BuildingName
},
async: false,
success: function (response) {

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Address Saved</div></div>' });
 
GetAllCustomerAddress();
}
})
}

GetAllCustomerAddress();
});


$(document).on("click", ".ClickValues", function () {
var SearchString = "";

$('.GetFeedListTopicID').each(function () {
if ($(this).val().length > 0) {
SearchString = $(this).val();
}
});

$.ajax({
type: "GET",
url: "/workplace/GetSearchResult",
data: { SearchString: SearchString },
async: false,
success: function (response) {
$(".AllSearchResult").html(" ");
$(".AllSearchResult").append(response);
setTimeout(function () { dom_pxvalue(); }, 500)
}
});

});
$(document).on("keyup", ".SearchString", function () {
var SearchString = $(this).val();
if ($(this).val().length < 4) {
return false
}
else {
$.ajax({
type: "GET",
url: "/workplace/GetSearchResult",
data: { SearchString: SearchString },
async: false,
success: function (response) {
$(".AllSearchResult").html(" ");
$(".AllSearchResult").append(response);
setTimeout(function () { dom_pxvalue(); }, 500)
}
});
}
});

$(document).on('click', '.FindAllProducts', function () {
var resulttype = $(this).attr("resulttype");
var resulttypeid = $(this).attr("resulttypeid");
var FeedListTopicID = "";
var FeedListCategoryID = 3;
var SearchString = "";
var StockUnitIDList = "";
var TopicIDList = "";
var TagValueIDList = "";
var ListingByFeedChannelID = "";
if (resulttype == "StockUnitID") {
StockUnitIDList = resulttypeid;
GetShopListingStockItems(FeedListCategoryID, SearchString, FeedListTopicID, TopicIDList, TagValueIDList, StockUnitIDList, ListingByFeedChannelID);

}
else if (resulttype == "TopicID") {
FeedListTopicID = resulttypeid;
TopicIDList = resulttypeid;
GetShopListingStockItems(FeedListCategoryID, SearchString, FeedListTopicID, TopicIDList, TagValueIDList, StockUnitIDList, ListingByFeedChannelID);
}
});



$(document).on('click', '.GoForSinglePage', function () {
var ListingID = $(this).attr("listingid");
var ListingByFeedChannelID = $(this).attr("listingbyfeedchannelid");
var FeedID = $(this).attr("feedid");
var ListingCategoryID = $(this).attr("listingcategoryid");
var FeedListTopicID = urlParam("FeedListTopicID");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var StockUnitID = $(this).attr("stockunitid");
var latitude = "28.3908642";
var longitude = "79.4505833";
$("#ProductSiglePages").modal("open");

$.ajax({
type: "GET",
url: "/workplace/GetSingleJobPartialPage",
data: { StockUnitID: StockUnitID, StockUnitVariantID: "0", FeedChannelID: ListingByFeedChannelID,FeedID:FeedID,ListingCategoryID:ListingCategoryID },
async: false,
success: function (response) {
$("#jobs_single_page").html(" ");
$("#jobs_single_page").append(response);
$(".pageheader").addClass("hide");
setTimeout(function () { dom_pxvalue() }, 500);
initialize(latitude, longitude);
var stockunitvariantmodel = $(".click_c_active").attr("stockunitvariantmodel");
$("#varriantModel").html(", " + stockunitvariantmodel);
}
});
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { FeedChannelID: "0", ContactID: "", FeedBy: "", PageNo: "1", SearchID: "0", FeedID: FeedID, ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
async: false,
success: function (response) {
$("#LikeCommintShare").append(" ");
$("#LikeCommintShare").append(response);
}
});
$(".CheckBoxHideClass").addClass("hide");
$('#LikeCommintShare .carousel.carousel-slider').carousel({
fullWidth: true,
indicators: true,
});
});


$(document).on("change", ".crm_activitytype", function () {
var TopicIDList = "";
var feedlisttagvalueid = "";
var feedlistcategoryid = "";
var feedlisttopicid = "";

$('.checkedbox').each(function () {

if ($(this).prop('checked') == true) {
feedlisttagvalueid = $(this).attr("feedlisttagvalueid");
feedlistcategoryid = $(this).attr("feedlistcategoryid");
feedlisttopicid = $(this).attr("feedlisttopicid");

if (TopicIDList == null || TopicIDList == "" || TopicIDList == undefined) {

TopicIDList = feedlisttagvalueid + ',';
}
else {
TopicIDList = TopicIDList + feedlisttagvalueid + ',';

}


}
});
});





function GetAllSeacrhItem(FeedListCategoryID, FeedListTopicID, TagValueIDList) {

$.ajax({
type: "GET",
url: "/workplace/SearchShopItems",
data: { FeedListCategoryID: FeedListCategoryID, FeedListTopicID: FeedListTopicID, TagValueIDList: TagValueIDList, StockUnitIDList: "" },
async: false,
success: function (response) {
$("#Search_Products").html(" ");
$("#Search_Products").append(response);
}
})

}

$(document).on("change", ".checkedbox", function () {
var TopicIDList = "";
var feedlisttagvalue = "";
$('.checkedbox').each(function () {

if ($(this).prop('checked') == true) {
feedlisttagvalue = $(this).attr("feedlisttagvalue");


if (TopicIDList == null || TopicIDList == "" || TopicIDList == undefined) {

TopicIDList = feedlisttagvalue + ',';
}
else {
TopicIDList = TopicIDList + feedlisttagvalue + ',';

}


}
});
$("#allcheckedtopics").html("");
$("#allcheckedtopics").html(TopicIDList);
});


$(document).on('click', '.CanCelOrder', function () {
var ListingOrderID = $(this).attr("listingorderid");
var WebsiteID = "9";
var ShippingID = "0";
var OrderLineID = "0";
if (ListingOrderID == null || ListingOrderID == "" || ListingOrderID == undefined)
{
alert("Some Thing Wrong");
}
else {
$.ajax({
type: "GET",
url: "/Home/UpdateShopOrder",
data: { WebsiteID: WebsiteID, ListingOrderID: ListingOrderID, ShippingID: ShippingID, OrderLineID: OrderLineID },
async: false,
success: function (response) {
$("#OrderDetails").modal("close");
GetCustomerOrders();
}
})

}
});

$(document).on('click', '.CancelRequest', function () {
var ListingOrderID = $(this).attr("listingorderid");
var OrderLineID = $(this).attr("listingorderid");
var WebsiteID = "9";
var ShippingID = "0";



if (ListingOrderID == null || ListingOrderID == "" || ListingOrderID == undefined) {

alert("Some Thing Wrong");

}
else if (OrderLineID == null || OrderLineID == "" || OrderLineID == undefined) {

alert("Some Thing Wrong");

}

else {
$.ajax({
type: "GET",
url: "/workplace/crm_delete_feed_List_order",
data: { WebsiteID: WebsiteID, ListingOrderID: ListingOrderID, DoUpdate: DoUpdate, DoCancel: DoCancel, DoBill: DoBill, CityID: CityID, AddressID: AddressID, RequestedDeliveryDate: RequestedDeliveryDate, TimeSlotID: TimeSlotID },
async: false,
success: function (response) {

alert("order Cancel Done")

}
})

}
});

var ListingOrderID = 0;
var OrderLineID = 0;
var ListingID = 0;
var StockUnitID = 0;
var StockUnitVariantID = 0;
var Quantity = 0;
var PackedQuantity = 0;
var Currency = 0;
var Price = 0;
var Discount = 0;
var NetPrice = 0;
var Amount = 0;
var Taxes = 0;
var LineTotal = 0;
var PackedAmount = 0;
var PackedTaxes = 0;
var PackedLineTotal = 0;
var OrderLineStatusID = 0;
var OrderLineDeliveryStatusID = 0;
var ShippingVID = 0;

$(document).on('click', '.UpdateOrderStatus', function ()
{
ShippingVID = $(this).attr("shippingid");
$.ajax({
type: "POST",
url: "/workplace/GetDeliveryOrderStatus",
data: {},
async: false,
success: function (response) {
$(".ShippingStatus").html(" ");
$(".selectOrderstatus").html(" ");
$.each(response, function (i) {
$(".selectOrderstatus").append("<option value='" + response[i].DeliveryStatusID + "'>" + response[i].CustomerDeliveryStatus + "</option>");
$(".ShippingStatus").append('<a href="#!" class="crbox borderbottom1pxed modal-close ">' +
'<input type="radio" name="selectvendor" class="selectedShippingID"DeliveryStatusID="' + response[i].DeliveryStatusID + '" CustomerDeliveryStatus="' + response[i].CustomerDeliveryStatus + '">' +
'<div class="cr_content">' +
'<div class="fg1 f16px">' +
response[i].CustomerDeliveryStatus
+ '</div>' +
'</div>' +
'</a>');
});

}
})
$("#SelectDeliverStatus").modal("open");
});
$(document).on('click', '.UpdatestatusLogpop', function () {
ShippingVID = $(this).attr("shippingid");
$.ajax({
type: "POST",
url: "/workplace/GetShippingInformations",
data: { ShippingVID: ShippingVID },
async: false,
success: function (response) {
$(".ShippingLogInfo").html(" ");
$(".ShippingLogInfo").append(response);
}
})
$("#shippinglogstatus").modal("open");
$(".SaveShippingLogStatus").attr("ShippingVID", ShippingVID);
});

$(document).on('click', '.SaveShippingLogStatus', function () {
var DeliveryStatusText = $("#ShippingDeliveryStatusText").val();
var DeliveryReceivedBy = $("#ShippingDeliveryReceivedBy").val();
var DeliveryStatusID = $('.selectOrderstatus option:selected').val();
var ShippingVID = $(this).attr("shippingvid");

var TypeAction = "Insert";
if (DeliveryStatusText == null || DeliveryStatusText == "" || DeliveryStatusText == undefined) {
alert("Delivery Status Text");
return false;
}
else if (DeliveryReceivedBy == null || DeliveryReceivedBy == "" || DeliveryReceivedBy == undefined) {
alert("Delivery Received By");
return false;
}
else if (DeliveryStatusID == null || DeliveryStatusID == "" || DeliveryStatusID == undefined) {
alert("Select Delivery Status");
return false;
}
else {
$.ajax({
type: "POST",
url: "/workplace/crm_insert_feed_List_Shipping_log",
data: { TypeAction: TypeAction, ShippingVID: ShippingVID, DeliveryStatusID: DeliveryStatusID, DeliveryStatusText: DeliveryStatusText, DeliveryReceivedBy: DeliveryReceivedBy },
async: false,
success: function (response) {

alert("Status Update");
GetAllShippingLog(ShippingVID)
}
})
}
});

$(document).on('click', '.DeleteShipSatus', function ()
{
var DeliveryStatusText = " ";
var DeliveryReceivedBy = "";
var DeliveryStatusID = " ";
var DeliveryLogID = $(this).attr("deliverylogid");
var ShippingVID = $(this).attr("shippingid");
var TypeAction = "Delete";
if (DeliveryLogID == null || DeliveryLogID == "" || DeliveryLogID == undefined)
{
alert("Some Thing Wrong");
return false;
}
else
{
$.ajax({
type: "POST",
url: "/workplace/crm_insert_feed_List_Shipping_log",
data: { TypeAction: TypeAction, ShippingVID: ShippingVID, DeliveryStatusID: DeliveryStatusID, DeliveryStatusText: DeliveryStatusText, DeliveryReceivedBy: DeliveryReceivedBy, DeliveryLogID: DeliveryLogID },
async: false,
success: function (response) {

alert("Status Update");
GetAllShippingLog(ShippingVID)
}
})
}
});

function GetAllShippingLog(ShippingVID) {
$.ajax({
type: "POST",
url: "/workplace/GetShippingInformations",
data: { ShippingVID: ShippingVID },
async: false,
success: function (response) {
$(".ShippingLogInfo").html(" ");
$(".ShippingLogInfo").append(response);
}
})
}
$(document).on('click', '.UpdatePacketQuontity', function () {
ListingOrderID = $(this).attr("listingorderid");
OrderLineID = $(this).attr("orderlineid");
ListingID = $(this).attr("listingid");
StockUnitID = $(this).attr("stockunitid");
StockUnitVariantID = $(this).attr("stockunitvariantid");
Quantity = $(this).attr("quantity");
PackedQuantity = $(this).attr("packedquantity");
Price = $(this).attr("price");
Discount = $(this).attr("discount");
NetPrice = $(this).attr("netprice");
Amount = $(this).attr("amount");
Taxes = $(this).attr("taxes");
LineTotal = $(this).attr("linetotal");
$("#OrderQuontity").val(Quantity);
$("#PackedQuontity").val(PackedQuantity);
$("#UpdatePacketQuotity").modal("open");
});
$(document).on('click', '#UpdateQuontity', function () {
Quantity = $("#OrderQuontity").val();
PackedQuantity = $("#PackedQuontity").val();
Quantity = PackedQuantity;
if (ListingID == null || ListingID == "" || ListingID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (ListingOrderID == null || ListingOrderID == "" || ListingOrderID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (StockUnitVariantID == null || StockUnitVariantID == "" || StockUnitVariantID == undefined) {
alert("Some Thing Wrong");

return false;
}
else if (Quantity == null || Quantity == "" || Quantity == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (PackedQuantity == null || PackedQuantity == "" || PackedQuantity == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (Price == null || Price == "" || Price == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (Discount == null || Discount == "" || Discount == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (NetPrice == null || NetPrice == "" || NetPrice == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (Amount == null || Amount == "" || Amount == undefined) {
alert("Some Thing Wrong");
return false;
}
else if (Taxes == null || Taxes == "" || Taxes == undefined) {
alert("Some Thing Wrong");
return false;
}
else {
$.ajax({
type: "POST",
url: "/workplace/UpdatePacketQuontity",
data: { ListingID: ListingID, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID, Quantity: Quantity, Price: Price, Discount: Discount, NetPrice: NetPrice, Amount: Amount, Taxes: Taxes, PackedQuantity: PackedQuantity, ListingOrderID: ListingOrderID },
async: false,
success: function (response) {
if (response > 0) {
alert("Update Pack Quontity");


LoginFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
GetAllVedorOrderTab(LoginFeedChannelID, ListingOrderID);
}
else {
alert("SomeThing Wrongs");

return false;

}

}
})

}



});
$(document).on("click", ".AllPages", function (e) {
var SearchString = $("#FilterGroupFriendByName").val();
var Posts = "";
var FeedChannels = "1";
var ParticipantTypeID = 15;
if (SearchString.length >= 3) {
get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, "0", "1");
}
else if (SearchString.length == 0) {
get_SearchGrapevine("", Posts, FeedChannels, ParticipantTypeID, "0", "1");
}

});
function get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, ExFeedChannelParticipantTypeID, WhereOneCanPostOnly) {
var WebsiteID = 9;
$.ajax({
type: "GET",
url: "/workplace/GetallGroupPages",
data: { WebsiteID: WebsiteID, SearchString: SearchString, Posts: Posts, FeedChannels: FeedChannels, FeedChannelParticipantTypeID: ParticipantTypeID, ExFeedChannelParticipantTypeID: ExFeedChannelParticipantTypeID },
async: false,
success: function (response) {
$(".AllShippingVendors").html(" ");
$.each(response, function (i) {
$(".AllShippingVendors").append(' <div class="col s12 paddingno">' +
'<div class="mt5 alignv relative padding12px">' +
'<ahref="#!" feedchannellogo="' + response[i].FeedChannelLogo + '"FeedChannelParticiapntTypeID="' + response[i].FeedChannelParticiapntTypeID + '" FeedChannelContactID="' + response[i].FeedChannelContactID + '" FeedChannel_ID="' + response[i].FeedChannel_ID + '" FeedChannelTitle="' + response[i].FeedChannelTitle + '" class="c_black d-flex alignv padding12px modal-close SelectshppingVendors">' +
'<img src="' + response[i].FeedChannelLogo + '" alt_firstleter="' + response[i].FeedChannelTitle.slice(0, 1) + '" height="60" width="60" class="circle actualsize border1pxf1">' +
'<div class="fg1 ml10px">' +
'<div class="f15pxc_black bold">' + response[i].FeedChannelTitle + '</div>' +
'</div>' +
 '<div class="mlr4px">Pages</div> </a> </div></div>');
});

}
});

$("#SelectShippingVendors").modal("open");

}
$(document).on("click", ".SelectshppingVendors", function (e) {
var feedchanneltitle = $(this).attr("feedchanneltitle");
var feedchannel_id = $(this).attr("feedchannel_id");
$("#ShippingVendorName").html(feedchanneltitle);
$("#ShippingVendorName").attr("feedchannel_id", feedchannel_id);
});
$(document).on("click", ".selectedShippingID", function (e) {
var deliverystatusid = $(this).attr("deliverystatusid");
var customerdeliverystatus = $(this).attr("customerdeliverystatus");
$("#ShippingDeliveryID").html(customerdeliverystatus);
$("#ShippingDeliveryID").attr("deliverystatusid", deliverystatusid);
});

$(document).ready(function () {
$.ajax({
type: "GET",
url: "/workplace/EcommerceSide",
data: {},
async: true,
success: function (response) {
$(".EcommerceSidebar").html(" ");
$(".EcommerceSidebar").append(response);
}
})
$('.sidenav.edge_left').sidenav({ edge: 'left' });
});


function GetCuruselclass() {
$('.carousel_fullwidth.carousel.carousel-slider:not(.modal-carousel)').carousel({

fullWidth: true,
indicators: true,

});

}

$(document).on('change', '.CalculateTax', function () {
CalculateListingTheTax();

});

function CalculateListingTheTax() {
var ListingID = 0;
var CityID = 328;
var StockUnitID = 0;
var Amount = $("#EnterUserPrice").val();
var EnterUserDiscount = $("#EnterUserDiscount").val();
var EnterUserTaxes = $("#EnterUserTaxes").val();
var EnterUserNetPrice = 0;
var TaxDirection = 1;
var EnterTotalAmount = 0;
var Tax = 0;
if (Amount == null || Amount == "" || Amount == undefined) {
Amount = 0;
}
if (EnterUserDiscount == 0 || EnterUserDiscount == "" || EnterUserDiscount == undefined) {
EnterUserDiscount = 0;
}
if (EnterUserTaxes == 0 || EnterUserTaxes == "" || EnterUserTaxes == undefined) {
EnterUserTaxes = 0;
}
$("#EnterUserTaxes").val(EnterUserTaxes);
EnterUserNetPrice = parseFloat(Amount) - parseFloat(EnterUserDiscount);
$("#EnterUserNetPrice").val(EnterUserNetPrice);
EnterTotalAmount = parseFloat(EnterUserNetPrice) + parseFloat(EnterUserTaxes);
$("#EnterTotalAmount").val(EnterTotalAmount);

$(".allSelectedVarriant").each(function () {
if ($(this).prop("checked") == true) {
StockUnitID = $(this).attr("stockunitid");
if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined) {

}
else {
StockUnitID = $(this).attr("stockunitid");
}

}
});
$.ajax({
type: "POST",
url: "/Home/crm_feed_taxes",
data: { ListingID: ListingID, CityID: CityID, StockUnitID: StockUnitID, EnterUserNetPrice: EnterUserNetPrice, TaxDirection: TaxDirection },
async: false,
success: function (response) {
$("#EnterUserNetPrice").val(response);
Tax = parseFloat(response) - parseFloat(EnterUserNetPrice);
Tax = parseFloat(Tax);

if (Tax > 0) {
$("#EnterUserTaxes").val(Tax);
$("#EnterTotalAmount").html(parseFloat(EnterUserNetPrice) + parseFloat(Tax));

} else {
$("#EnterUserTaxes").val("0");
$("#EnterTotalAmount").html(parseFloat(EnterUserNetPrice) + parseFloat(Tax));
}
}
})


}



$(document).on("click", ".friendemail", function (e) {
var friendsfeedchannelid = $(this).attr("friendsfeedchannelid");
var friendname = $(this).attr("friendname");
$("#DeliveryPerson").attr("friendsfeedchannelid", friendsfeedchannelid);
$("#DeliveryPerson").html(friendname);
});

$(document).on("click", ".GetSearchFrind", function (e) {
var SearchString = $("#DeliveryPersonName").val();
if (SearchString == null || SearchString == undefined || SearchString == "") {
SearchString = "";
}

GetAllFriends(SearchString);
});
function GetAllFriends(SearchString) {
$.ajax({
type: "GET",
url: "/home/SearchFriends",
data: { SearchString: SearchString },
async: false,
success: function (response) {
$(".allFriendList").html(" ");
$.each(response, function (i) {
$(".allFriendList").append('<a href="#!" class="crbox iconfillcheck paddding5px12px linkactive">' +
'<input type="radio" class="friendemail selectDeliveryRouteCustomers" friendsfeedchannelId="' + response[i].FriendFeedChannelID + '" feedchannelid="' + response[i].FeedChannel_ID + '" friendname="' + response[i].FeedChannelTitle + '" name="a">' +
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
function urlParam(name) {
var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
if (results == null) {
return null;
}
else {
return decodeURI(results[1]) || 0;
}
}

$(document).on("click", ".Deletcart", function (e)
{
var ActionType = $(this).attr("actiontype");
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var CartID = $(this).attr("cartid");
var r = confirm("Are you sure to delete ?");
if (r == true)
{
$.ajax({
url: "/Home/UpdateCart",
type: 'GET',
data: { ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, CartID: CartID },
async: false,
success: function (response) {
GetAllVendorcarts(VendorFeedChannelID);


}
})

}
});
var CartID = 0;

$(document).on("click", ".UpdateVendorCart", function (e) {
CartID = $(this).attr("cartid");
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");

$.ajax({
url: "/Home/GetCartsDetails",
data: { VendorFeedChannelID: VendorFeedChannelID, CartID: CartID },
success: function (Response) {
$("#CartName").val(Response[0].CartName);
$("#CartDescription").val(Response[0].CartDescription);
$("#MiniMumCurrentValues").val(Response[0].MinimumCartValue);
$("#SetImagePath").val(Response[0].CartImage);
if (Response[0].ShowCart == "True") {
$("#ShowCartStatus").prop("checked", true);
}
if (Response[0].FixedCart == "True") {
$("#FixedCartstatus").prop("checked", true);
}

$("#AddNewCart").modal("open");
}
});

});
$(document).on("click", ".AddNewCart", function (e) {
var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var CartName = $("#CartName").val();
var CartDescription = $("#CartDescription").val();
var Currency = "INR";
var MinimumCartValue = $("#MiniMumCurrentValues").val();
var CartImages = "";
var CartCategoryIDList = "";
var ListingID = 0;
var StockUnitID = 0;
var StockUnitVariantID = 0;
var Quantity = 0;
var Topics = "";
var CartImage = "";
var ShowCartStatus = 1;
var FixedCartstatus = 1;

if ($("#ShowCartStatus").prop('checked') == true) {
ShowCartStatus = 1;

}
else {
ShowCartStatus = 0;

}
if ($("#FixedCartstatus").prop('checked') == true) {
FixedCartstatus = 1;

}
else {
FixedCartstatus = 0;

}

$('.selectCategoryForStock').each(function () {
if ($(this).prop('checked') == true) {
Topics = $(this).val();
if (CartCategoryIDList == null || CartCategoryIDList == "" || CartCategoryIDList == undefined) {
CartCategoryIDList = Topics;
}
else {
CartCategoryIDList = CartCategoryIDList + ',' + Topics;
}
}
});
if (VendorFeedChannelID == null || VendorFeedChannelID == "" || VendorFeedChannelID == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some thing Wrong</div></div>' });
}
else if (CartName == null || CartName == "" || CartName == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Cart Name</div></div>' });
}
else if (CartDescription == null || CartDescription == "" || CartDescription == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Cart Description</div></div>' });
}
else if (MinimumCartValue == null || MinimumCartValue == "" || MinimumCartValue == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Minimum Cart Value</div></div>' });

}
else if (CartCategoryIDList == null || CartCategoryIDList == "" || CartCategoryIDList == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">select Cart Category </div></div>' });

}
else {
$.ajax({
url: "/Home/AddNewCart",
type: 'GET',
data: {
ActionType: ActionType,
VendorFeedChannelID: VendorFeedChannelID,
CartID: CartID,
CartName: CartName,
CartDescription: CartDescription,
CartImage: CartImage,
Currency: Currency,
MinimumCartValue: MinimumCartValue,
CartCategoryIDList: CartCategoryIDList,
ListingID: ListingID,
StockUnitID: StockUnitID,
StockUnitVariantID: StockUnitVariantID,
Quantity: Quantity,
ShowCartStatus: ShowCartStatus,
FixedCartstatus: FixedCartstatus,

},
async: false,
success: function (response) {
alert("Cart Created");
GetImagePath(response);
GetAllVendorcarts(VendorFeedChannelID);
}
})

}

});

function GetImagePath(CartID) {
var fileUpload = $("#CartImages").get(0);
var files = fileUpload.files;
var fileData = new FormData();
for (var i = 0; i < files.length; i++) {
fileData.append(files[i].name, files[i]);

$.ajax({
url: "/Home/UploadCartImages?CartID=" + CartID,
type: "POST",
contentType: false, // Not to set any content header
processData: false, // Not to process data
data: fileData,
success: function (Response) {
var Result = Response.split(",");
var FilePath = Result[0];
var FileName = Result[1];
UpdateCartImages("9", FilePath, FileName)
},
error: function (err) {
}
});
}
}
function UpdateCartImages(WebsiteID, FilePath, FileName) {
{

var fileUpload = $("#CartImages").get(0);
var files = fileUpload.files;
var fileData = new FormData();
for (var i = 0; i < files.length; i++) {
fileData.append(files[i].name, files[i]);
}
$.ajax({
url: "/workplace/SendFileToFTPByUser?FolderPath=" + FilePath + "&website_id=" + WebsiteID + "&FileName=" + FileName,
type: "POST",
contentType: false, // Not to set any content header
processData: false, // Not to process data
data: fileData,
success: function (result) 
			{
},
error: function (err) {
}
});
}
}




$(document).on("click", ".GetCartTabs", function (e) {
var CartID = $(this).attr("cartid");
var TopicIDList = $(this).attr("TopicIDList");
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var minimumcartvalue = $(this).attr("minimumcartvalue");
var cartname = $(this).attr("cartname");
$("#MinimumcartValues").html('<i class="fa fa-inr vam"></i>' + " " + minimumcartvalue);
$("#Cartname").html(cartname);
GetAllStockItems(TopicIDList, CartID, VendorFeedChannelID);
GetCartItems(CartID, VendorFeedChannelID);

});

$(document).on("click", ".UpdateVendorCart", function (e) {
var ActionType = $(this).attr("actiontype");
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var CartID = $(this).attr("cartid");
var ListingID = $(this).attr("listingid");
var Quantity = $("#ItemQuotity").html();
var CartName = $(this).attr("cartname");
var CartDescription = $(this).attr("cartdescription");
var CartImage = $(this).attr("cartimage");
var Currency = $(this).attr("currency");
var MinimumCartValue = $(this).attr("minimumcartvalue");
var CartCategoryIDList = $(this).attr("cartcategoryidlist");
var CountryID = $(this).attr("countryid");
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var type = $(this).attr("type");
if (Quantity == null || Quantity == undefined || Quantity == 0) {
Quantity = 1;
}
else {
Quantity = parseInt(Quantity);
if (type == "plus") {
Quantity = Quantity + 1;
}
else if (type == "minus") {
Quantity = Quantity - 1;
}

if (ActionType == "Insert") {
$("#ItemQuotity").html(Quantity);

}
}
$.ajax({
url: "/Home/UpdateCartDetails",
type: 'GET',
data: { ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, CartID: CartID, ListingID: ListingID, Quantity: Quantity, CartName: CartName, CartDescription: CartDescription, CartImage: CartImage, Currency: Currency, MinimumCartValue: MinimumCartValue, CartCategoryIDList: CartCategoryIDList, CountryID: CountryID, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID },
async: false,
success: function (response) {
GetCartItems(CartID, VendorFeedChannelID);

}
})

});

$(document).on("click", ".AddVendorCart", function (e) {
var ActionType = $(this).attr("actiontype");
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var CartID = $(this).attr("cartid");
var ListingID = $(this).attr("listingid");
var Quantity = $("#AddItemQuotity").html();
var CartName = $(this).attr("cartname");
var CartDescription = $(this).attr("cartdescription");
var CartImage = $(this).attr("cartimage");
var Currency = $(this).attr("currency");
var MinimumCartValue = $(this).attr("minimumcartvalue");
var CartCategoryIDList = $(this).attr("cartcategoryidlist");
var CountryID = $(this).attr("countryid");
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var WareHouseStreetAddressID = $(this).attr("warehousestreetaddressid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var type = $(this).attr("type");


if (Quantity == null || Quantity == undefined || Quantity == 0) {
Quantity = 1;
}
else {
Quantity = parseInt(Quantity);
if (type == "plus") {
Quantity = Quantity + 1;
}
else if (type == "minus") {
Quantity = Quantity - 1;
}

if (ActionType == "Insert") {
$("#ItemQuotity").html(Quantity);

}

}

$.ajax({
url: "/Home/UpdateCartDetails",
type: 'GET',
data: { ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, CartID: CartID, ListingID: ListingID, Quantity: Quantity, CartName: CartName, CartDescription: CartDescription, CartImage: CartImage, Currency: Currency, MinimumCartValue: MinimumCartValue, CartCategoryIDList: CartCategoryIDList, CountryID: CountryID, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID, WareHouseStreetAddressID:WareHouseStreetAddressID },
async: false,
success: function (response) {
GetCartItems(CartID, VendorFeedChannelID);

}
})

});


$(document).on("click", ".GetCustomerCarts", function (e) {
var CartID = $(this).attr("cartid");
var TopicIDList = $(this).attr("TopicIDList");
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var minimumcartvalue = $(this).attr("minimumcartvalue");
var cartname = $(this).attr("cartname");
$("#MinimumcartValues").html('<i class="fa fa-inr vam"></i>' + " " + minimumcartvalue);
$("#Cartname").html(cartname);
$.ajax({
url: "/Home/GetCustomerStockItems",
type: 'GET',
data: { TopicIDList: TopicIDList, CartID: CartID, VendorFeedChannelID: VendorFeedChannelID },
async: false,
success: function (response) {
$("#AllStocksItems").html(" ");
$("#AllStocksItems").append(response);

}
})
$.ajax({
url: "/Home/GetCustomerCartItems",
type: 'GET',
data: { CartID: CartID },
async: false,
success: function (response) {
$("#CartListings").html(" ");
$("#CartListings").append(response);

}
})
$.ajax({
url: "/Home/GetCartTotal",
type: 'GET',
data: { VendorFeedChannelID: VendorFeedChannelID, CartID: CartID },
async: false,
success: function (response) {
$("#NowCartValues").html('<i class="fa fa-inr vam"></i>' + " " + response);

}
})

});

function GetAllStockItems(TopicIDList, CartID, VendorFeedChannelID) {
$.ajax({
url: "/Home/GetAllLstingItems",
type: 'GET',
data: { TopicIDList: TopicIDList, CartID: CartID, VendorFeedChannelID: VendorFeedChannelID },
async: false,
success: function (response) {
$("#AllStocksItems").html(" ");
$("#AllStocksItems").append(response);

}
})
}
function GetCartItems(CartID, VendorFeedChannelID) {
$.ajax({
url: "/Home/_GetCartItemsDetails",
type: 'GET',
data: { VendorFeedChannelID: VendorFeedChannelID, CartID: CartID },
async: false,
success: function (response) {
$("#CartListings").html(" ");
$("#CartListings").append(response);

}
})
$.ajax({
url: "/Home/GetCartTotal",
type: 'GET',
data: { VendorFeedChannelID: VendorFeedChannelID, CartID: CartID },
async: false,
success: function (response) {
$("#NowCartValues").html('<i class="fa fa-inr vam"></i>' + " " + response);

}
})
}

$(document).on("click", ".GetUserCarts", function (e) {
var CartID = $(this).attr("cartid");
var TopicIDList = $(this).attr("TopicIDList");
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var minimumcartvalue = $(this).attr("minimumcartvalue");
var cartname = $(this).attr("cartname");
$("#MinimumcartValues").html('<i class="fa fa-inr vam"></i>' + " " + minimumcartvalue);
$("#Cartname").html(cartname);
_UserCartDetails(CartID)

});
function _UserCartDetails(CartID) {
$.ajax({
url: "/Home/_UserCartDetails",
type: 'GET',
data: { CartID: CartID },
async: false,
success: function (response) {
$("#CartListings").html(" ");
$("#CartListings").append(response);

}
})
}

$(document).on("click", ".ConfirmcartOrder", function (e) {
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var CartID = $(this).attr("cartid");
$.ajax({
url: "/Home/UpdateCustomerCart",
type: 'GET',
data: { VendorFeedChannelID: VendorFeedChannelID, CartID: CartID },
async: false,
success: function (response) {
if (response > 0) {
window.location.href = "/workplace/ShopConfirmPage?ListingOrderID=" + response + "";
}
else {
alert("Something wents wrong");

}


}
})

});

$(document).ready(function () {
$.ajax({
url: "/workplace/GetLedgerBalance",
type: 'GET',
data: {},
async: false,
success: function (response) {
$("#BalanceAmount").html("");
$("#BalanceAmount").html(response[0].Currency + '' + response[0].Amount);

}
});

});
function GetAllVendorcarts(VendorFeedChannelID) {

var CartID = "0";
$.ajax({
url: "/Home/GetVendorCartLsitings",
data: { VendorFeedChannelID: VendorFeedChannelID, CartID: CartID },
success: function (Response) {
$("#VendorCarts").html(" ")
$("#VendorCarts").append(Response);
}
});

setTimeout(dom_pxvalue, 100);
$('.dropdown-trigger').dropdown();

}


$(document).on("click", ".SelectVarriantpop", function () {
var listingid = $(this).attr("listingid");
var varianttext = $(this).attr("varianttext");
var discounttext = $(this).attr("discounttext");
var vweight = $(this).attr("vweight");
var stockunitvariantid = $(this).attr("stockunitvariantid");
var stockunitid = $(this).attr("stockunitid");
var price = $(this).attr("price");
var discount = $(this).attr("discount");
var netprice = $(this).attr("netprice");
var taxes = $(this).attr("taxes");
var totalprice = $(this).attr("totalprice");
var currency = $(this).attr("currency");
var stockunitname = $(this).attr("stockunitname");
var varianttext = $(this).attr("varianttext");
var stockunitvariantmodel = $(this).attr("stockunitvariantmodel");

var WareHouseStreetAddressID = $(this).attr("warehousestreetaddressid");
$("#DropDownText-" + listingid).html(stockunitvariantmodel);
$("#DiscountText-" + listingid).html(discounttext);
$("#VarriantText-" + listingid).html(varianttext);
if (price == netprice)
{
$("#OfferPrice-" + listingid).html(currency + " " + price);
}
else
{
$("#TotalPrice-" + listingid).html(currency + " " + netprice);
$("#DiscountPrice-" + listingid).html(currency + " " + discount);
$("#cutprice-" + listingid).html('<div class="strikethrough" dompx_prop="height" dompx_value="320"></div>');
}
$("#StockUnitName-" + listingid).html(stockunitname + "," + varianttext);
$("#AddItem-" + listingid).attr("listingid", listingid);
$("#AddItem-" + listingid).attr("stockunitvariantid", stockunitvariantid);
$("#AddItem-" + listingid).attr("stockunitid", stockunitid);
$("#AddItem-" + listingid).attr("price", price);
$("#AddItem-" + listingid).attr("discount", discount);
$("#AddItem-" + listingid).attr("netprice", netprice);
$("#AddItem-" + listingid).attr("taxes", taxes);
$("#AddItem-" + listingid).attr("netprice", totalprice);
$("#AddItem-" + listingid).attr("currency", currency);
$("#AddItem-" + listingid).attr("warehousestreetaddressid", warehousestreetaddressid);



$("#MinusItem-" + listingid).attr("listingid", listingid);
$("#MinusItem-" + listingid).attr("stockunitvariantid", stockunitvariantid);
$("#MinusItem-" + listingid).attr("stockunitid", stockunitid);
$("#MinusItem-" + listingid).attr("price", price);
$("#MinusItem-" + listingid).attr("discount", discount);
$("#MinusItem-" + listingid).attr("netprice", netprice);
$("#MinusItem-" + listingid).attr("taxes", taxes);
$("#MinusItem-" + listingid).attr("netprice", totalprice);
$("#MinusItem-" + listingid).attr("currency", currency);
$("#PlusItem-" + listingid).attr("listingid", listingid);
$("#PlusItem-" + listingid).attr("stockunitvariantid", stockunitvariantid);
$("#PlusItem-" + listingid).attr("stockunitid", stockunitid);
$("#PlusItem-" + listingid).attr("price", price);
$("#PlusItem-" + listingid).attr("discount", discount);
$("#PlusItem-" + listingid).attr("netprice", netprice);
$("#PlusItem-" + listingid).attr("taxes", taxes);
$("#PlusItem-" + listingid).attr("netprice", totalprice);
$("#PlusItem-" + listingid).attr("currency", currency);
$("#PlusItem-" + listingid).attr("warehousestreetaddressid",warehousestreetaddressid);
});

$(document).on("change", ".StockList", function () {
var listingid = $(this).find('option:selected').attr("listingid");
var varianttext = $(this).find('option:selected').attr("varianttext");
var discounttext = $(this).find('option:selected').attr("discounttext");
var vweight = $(this).find('option:selected').attr("vweight");
var stockunitvariantid = $(this).find('option:selected').attr("stockunitvariantid");
var stockunitid = $(this).find('option:selected').attr("stockunitid");
var price = $(this).find('option:selected').attr("price");
var discount = $(this).find('option:selected').attr("discount");
var netprice = $(this).find('option:selected').attr("netprice");
var taxes = $(this).find('option:selected').attr("taxes");
var totalprice = $(this).find('option:selected').attr("totalprice");
var currency = $(this).find('option:selected').attr("currency");
var vendorfeedchannelid = $(this).find('option:selected').attr("vendorfeedchannelid");
var cartid = $(this).find('option:selected').attr("cartid");
var cartname = $(this).find('option:selected').attr("cartname");
var cartdescription = $(this).find('option:selected').attr("cartdescription");
var cartimage = $(this).find('option:selected').attr("cartimage");
var minimumcartvalue = $(this).find('option:selected').attr("minimumcartvalue");
var cartcategoryidlist = $(this).find('option:selected').attr("cartcategoryidlist");
var countryid = $(this).find('option:selected').attr("countryid");
$("#DiscountText-" + listingid).html(discounttext);
$("#VarriantText-" + listingid).html(varianttext);
$("#TotalPrice-" + listingid).html(totalprice + " " + currency);
$("#OfferPrice-" + listingid).html(netprice + " " + currency);
$("#DiscountPrice-" + listingid).html(discount + " " + currency);


$("#AddItem-" + listingid).attr("listingid", listingid);
$("#AddItem-" + listingid).attr("stockunitvariantid", stockunitvariantid);
$("#AddItem-" + listingid).attr("stockunitid", stockunitid);
$("#AddItem-" + listingid).attr("price", price);
$("#AddItem-" + listingid).attr("discount", discount);
$("#AddItem-" + listingid).attr("netprice", netprice);
$("#AddItem-" + listingid).attr("taxes", taxes);
$("#AddItem-" + listingid).attr("netprice", totalprice);
$("#AddItem-" + listingid).attr("currency", currency);
$("#AddItem-" + listingid).attr("vendorfeedchannelid", vendorfeedchannelid);
$("#AddItem-" + listingid).attr("cartid", cartid);
$("#AddItem-" + listingid).attr("cartname", cartname);
$("#AddItem-" + listingid).attr("cartdescription", cartdescription);
$("#AddItem-" + listingid).attr("cartimage", cartimage);
$("#AddItem-" + listingid).attr("minimumcartvalue", minimumcartvalue);
$("#AddItem-" + listingid).attr("cartcategoryidlist", cartcategoryidlist);
$("#AddItem-" + listingid).attr("countryid", countryid);



$("#MinusItem-" + listingid).attr("listingid", listingid);
$("#MinusItem-" + listingid).attr("stockunitvariantid", stockunitvariantid);
$("#MinusItem-" + listingid).attr("stockunitid", stockunitid);
$("#MinusItem-" + listingid).attr("price", price);
$("#MinusItem-" + listingid).attr("discount", discount);
$("#MinusItem-" + listingid).attr("netprice", netprice);
$("#MinusItem-" + listingid).attr("taxes", taxes);
$("#MinusItem-" + listingid).attr("netprice", totalprice);
$("#MinusItem-" + listingid).attr("currency", currency);
$("#MinusItem-" + listingid).attr("vendorfeedchannelid", vendorfeedchannelid);
$("#MinusItem-" + listingid).attr("cartid", cartid);
$("#MinusItem-" + listingid).attr("cartname", cartname);
$("#MinusItem-" + listingid).attr("cartdescription", cartdescription);
$("#MinusItem-" + listingid).attr("cartimage", cartimage);
$("#MinusItem-" + listingid).attr("minimumcartvalue", minimumcartvalue);
$("#MinusItem-" + listingid).attr("cartcategoryidlist", cartcategoryidlist);
$("#MinusItem-" + listingid).attr("countryid", countryid);
$("#PlusItem-" + listingid).attr("listingid", listingid);
$("#PlusItem-" + listingid).attr("stockunitvariantid", stockunitvariantid);
$("#PlusItem-" + listingid).attr("stockunitid", stockunitid);
$("#PlusItem-" + listingid).attr("price", price);
$("#PlusItem-" + listingid).attr("discount", discount);
$("#PlusItem-" + listingid).attr("netprice", netprice);
$("#PlusItem-" + listingid).attr("taxes", taxes);
$("#PlusItem-" + listingid).attr("netprice", totalprice);
$("#PlusItem-" + listingid).attr("currency", currency);
$("#PlusItem-" + listingid).attr("vendorfeedchannelid", vendorfeedchannelid);
$("#PlusItem-" + listingid).attr("cartid", cartid);
$("#PlusItem-" + listingid).attr("cartname", cartname);
$("#PlusItem-" + listingid).attr("cartdescription", cartdescription);
$("#PlusItem-" + listingid).attr("cartimage", cartimage);
$("#PlusItem-" + listingid).attr("minimumcartvalue", minimumcartvalue);
$("#PlusItem-" + listingid).attr("cartcategoryidlist", cartcategoryidlist);
$("#PlusItem-" + listingid).attr("countryid", countryid);
});
$(document).on("click", ".wishlist", function () {
var StockUnitID = $(this).attr("stockunitid");
$("#" + StockUnitID).addClass("checked");
Tagtypedata = "ProductID-" + StockUnitID + "-grapevine.work";
$.ajax({
url: "/Home/Insert_wishlist",
type: 'GET',
data: { Tagtypedata: Tagtypedata },
async: false,
success: function (response)
{
var values = response;
}
});
});

function Update_Customer_Prefernec(FeedByID, LastUsedMediaButtonID, LastUsedActivityButtonID, LastUsedListingButtonID, LastUsedListingCategoryID, LastUsedListingTopicID, LastUsedVisibilityID, UpdateAudio, AudioStatus, ListingFeedChannelID)
{
$.ajax({
url: "/Home/Update_user_preferences",
type: 'GET',
data: {
FeedByID: FeedByID,
LastUsedMediaButtonID: LastUsedMediaButtonID,
LastUsedActivityButtonID: LastUsedActivityButtonID,
LastUsedListingButtonID: LastUsedListingButtonID,
LastUsedListingCategoryID: LastUsedListingCategoryID,
LastUsedListingTopicID: LastUsedListingTopicID,
LastUsedVisibilityID: LastUsedVisibilityID,
UpdateAudio: UpdateAudio,
AudioStatus: AudioStatus,
AudioStatus: AudioStatus,
ListingFeedChannelID: ListingFeedChannelID
},
async: false,
success: function (response)
{

}
});
}


$(document).on("click", ".BillPrint", function ()
{
var billids = $(this).attr("billids");
var FeedChannelID = $(this).attr("orderbyfeedchannelid");
$.ajax({
url:"/Home/CustomerBillPrint",
type:'GET',
data: { BillID:billids,FeedChannelID:FeedChannelID },
async: false,
success: function (response)
{
$(".BillPrintResponse").html("");
$(".BillPrintResponse").append(response);
}
});
$("#Customer_Bill_Prints").modal("open");
});
$(document).on("click", ".ShippingPrint", function () {
var ShippingID = $(this).attr("shippingids");
var BillID = $(this).attr("billids");
var PackingSlipID = $(this).attr("packingslipid");
var FeedChannelID = $(this).attr("orderbyfeedchannelid");
$.ajax({
url: "/Home/CustomerShippingPrint",
type: 'GET',
data: { BillID: BillID,ShippingID:ShippingID ,FeedChannelID: FeedChannelID },
async: false,
success: function (response) {
$(".ShippingNotePrint").html("");
$(".ShippingNotePrint").append(response);
}
});
$("#Customer_Shipping_Print").modal("open");
});

$(document).on("click", ".showNerByStore", function () {
var BannerView = $('.selectviewtype option:selected').val();
var ListCatgeoryID = "3";
var MinRating = ""
var MinLikes = ""
var FeedChannelPageTypeID = "";
var Longitude = "";
var Latitude = "";
var RadiusinKm = "2";
var SortOption = "1";
GetNearByStore(ListCatgeoryID, MinRating, MinLikes, FeedChannelPageTypeID, Longitude, Latitude, RadiusinKm, SortOption, BannerView);
});
$(document).on("change", "#selectviewtype", function () {
var BannerView = $('#selectviewtype option:selected').val();
var ListCatgeoryID = "3";
var MinRating = ""
var MinLikes = ""
var FeedChannelPageTypeID = "";
var Longitude = "";
var Latitude = "";
var RadiusinKm = "2";
var SortOption = "1";
if (BannerView == "0") {
GetNearByStore(ListCatgeoryID, MinRating, MinLikes, FeedChannelPageTypeID, Longitude, Latitude, RadiusinKm, SortOption, BannerView);
}
else if (BannerView == "1") {
GetNearByStore(ListCatgeoryID, MinRating, MinLikes, FeedChannelPageTypeID, Longitude, Latitude, RadiusinKm, SortOption, BannerView);
}
else if (BannerView == "2") {
GetMapViewData(ListCatgeoryID, MinRating, MinLikes, FeedChannelPageTypeID, Longitude, Latitude, RadiusinKm, SortOption, BannerView)
}
});
$(document).on("click", ".setNearByPlace", function ()
{
var TypeFromAttr=$(this).attr("TypeFromAttr");
if (TypeFromAttr == "GooglePage" || TypeFromAttr == "MapPartial")
{

}
else {
var BannerView = $('#selectviewtype option:selected').val();
var ListCatgeoryID = "3";
var MinRating = ""
var MinLikes = ""
var FeedChannelPageTypeID = "";
var Longitude = $("#longitude").val();
var Latitude = $("#latitude").val();
var RadiusinKm = "10";
var SortOption = "1";
if (BannerView == "0") {
GetNearByStore(ListCatgeoryID, MinRating, MinLikes, FeedChannelPageTypeID, Longitude, Latitude, RadiusinKm, SortOption, BannerView);
}
else if (BannerView == "1") {
GetNearByStore(ListCatgeoryID, MinRating, MinLikes, FeedChannelPageTypeID, Longitude, Latitude, RadiusinKm, SortOption, BannerView);
}
else if (BannerView == "2") {
GetMapViewData(ListCatgeoryID, MinRating, MinLikes, FeedChannelPageTypeID, Longitude, Latitude, RadiusinKm, SortOption, BannerView)
}

}

});
function GetMapViewData(ListCatgeoryID, MinRating, MinLikes, FeedChannelPageTypeID, Longitude, Latitude, RadiusinKm, SortOption, BannerView) {
var myLocations = [];
$.ajax({
type: "POST",
url: "/Home/Crm_get_feed_nearby",
data: { ListCatgeoryID: ListCatgeoryID, MinRating: MinRating, MinLikes: MinLikes, FeedChannelPageTypeID: FeedChannelPageTypeID, Longitude: Longitude, Latitude: Latitude, RadiusinKm: RadiusinKm, SortOption: SortOption, BannerView: BannerView },
success: function (Response) {
$.each(Response, function (i) {
myLocations.push(Response[i].PageName, parseFloat(Response[i].Latitude), parseFloat(Response[i].Longitude), Response[i].Place);

});
}
});
}



function GetNearByStore(ListCatgeoryID, MinRating, MinLikes, FeedChannelPageTypeID, Longitude, Latitude, RadiusinKm, SortOption, BannerView)
{


$.ajax({
url: "/Home/crm_get_feed_list_nearby",
data: { ListCatgeoryID: ListCatgeoryID, MinRating: MinRating, MinLikes: MinLikes, FeedChannelPageTypeID: FeedChannelPageTypeID, Longitude: Longitude, Latitude: Latitude, RadiusinKm: RadiusinKm, SortOption: SortOption, BannerView: BannerView },
success: function (Response) {
$(".NearByStore").html(" ")
$(".NearByStore").append(Response);
}
});
$("#storebanner").modal("open");
}

$(document).on("click", ".Notifyme", function () {
var ListingID = $(this).attr("listingid")
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
UpdateNotifyMe(ListingID, StockUnitID, StockUnitVariantID);
});

function UpdateNotifyMe(ListingID, StockUnitID, StockUnitVariantID) {

$.ajax({
url: "/Home/crm_insert_feed_list_stock_notify",
data: { ListingID: ListingID, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID },
success: function (Response) {

}
});


}
$(document).on("change", ".cal", function () {

CalculateAmount();
});

function CalculateAmount() {
var Price = $("#Price").val();
var Tax = $("#Taxes").val();
if (Price == "" || Price == null || Price == undefined) {
Price = 0;

}
if (Tax == "" || Tax == null || Tax == undefined) {
Tax = 0;

}
Price = parseFloat(Price);
Tax = parseFloat(Tax);
$("#Total").val(Price + Tax);
}


$(document).on("click", ".SelectStae", function () {
var ActionType = "state";
GetPopCommoncity(ActionType);
});
$(document).on("click", ".SelectCity", function () {
var ActionType = "city";
GetPopCommoncity(ActionType);
});
$(document).on("click", ".SelectedCurrency", function () {
var ActionType = "Currency";
GetPopCommoncity(ActionType);
});
$(document).on("click", ".selectCounty", function () {
var ActionType = "country";
GetPopCommoncity(ActionType);
});
function GetPopCommoncity(ActionType) {
var country_id = 1;
$.ajax({
url: "/Home/GetCity",
data: { ActionType: ActionType, country_id: country_id },
success: function (Response) {
$(".GetCommonPop").html(" ");
$(".GetCommonPop").append(Response)

}
});

$("#StateCountryCommonPop").modal("open");
}

$(document).on("click", ".selectedCountry", function () {
var country_id = $(this).attr("country_id");
var countryname = $(this).attr("countryname");

$("#Country").attr("country_id", country_id);
$("#Country").attr("countryname", countryname);
$("#Country").html(countryname);
});


$(document).on("click", ".SelectedSate", function () {
var state_name = $(this).attr("state_name");
var state_id = $(this).attr("state_id");

$("#State").attr("state_id", state_id);
$("#State").attr("state_name", state_name);
$("#State").html(state_name);
});
$(document).on("click", ".Selectedcity", function () {
var district_name = $(this).attr("district_name");
var district_id = $(this).attr("district_id");

$("#City").attr("district_name", district_name);
$("#City").attr("district_id", district_id);
$("#City").html(district_name);
});
$(document).on("click", ".selectedCurrency", function () {
var currency_symbol = $(this).attr("currency_symbol");
$("#Currency").attr("currency_symbol", currency_symbol);
$("#Currency").html(currency_symbol);
});

$(document).on("click", ".SelectedRow", function () {
var ActionType = "Get";
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var Currency = $(this).attr("currency");
var CountryID = $(this).attr("countryid");
var StateID = $(this).attr("stateid");
var CityID = $(this).attr("cityid");
var Price = $(this).attr("price");
var Tax = $(this).attr("tax");
var Total = $(this).attr("total");

$("#EnterUserPrice").val(Price);
$("#EnterUserDiscount").val("0");
$("#EnterUserNetPrice").val(Price);
$("#EnterUserTaxes").val(Tax);
$("#EnterTotalAmount").val(Total);
});
$(document).on("click", ".allSelectedVarriant", function ()
{
var ActionType = "Get";
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var Currency = "INR";
var CountryID = "1";
var StateID = '';
var CityID = "";
var Mode = "Display";
GetStandardPrice(Mode, ActionType, StockUnitID, StockUnitVariantID, Currency, CountryID, StateID, StateID, CityID);
});
$(document).on("click", ".GetPriceList", function () {
var ActionType = "Get";
var StockUnitID = $(this).attr("stockunitid");;
var StockUnitVariantID = $(this).attr("stockunitvariantid");
$(".AddStandarPrice").attr("StockUnitID", StockUnitID);
$(".AddStandarPrice").attr("StockUnitVariantID", StockUnitVariantID);
var Currency = "INR";
var CountryID = "1";
var StateID = '';
var CityID = "";
var Mode = "Edit";

GetStandardPrice(Mode, ActionType, StockUnitID, StockUnitVariantID, Currency, CountryID, StateID, StateID, CityID);
});

function GetStandardPrice(Mode, ActionType, StockUnitID, StockUnitVariantID, Currency, CountryID, StateID, StateID, CityID) {
$.ajax({
url: "/Home/Get_crm_insert_feed_StockUnit_StandardPrices",
data: { Mode: Mode, ActionType: ActionType, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID, Currency: Currency, CountryID: CountryID, StateID: StateID, CityID: CityID },
success: function (response) {
$(".StockUnitPriceList").html(" ");
$(".StockUnitPriceList").append(response);
}
});

$("#pricelist").modal("open");
}




$(document).on("click", ".GoForReviewPage", function () {
var stockunitid = $(this).attr("stockunitid");
var listingcategoryid = $(this).attr("listingcategoryid");
var stockunittopicid = $(this).attr("stockunittopicid");
window.location.href = "/Home/Review?TagTypeData=ProductID&ProductID=" + stockunitid + "&ListingCategoryID=" + listingcategoryid + "&StockUnitTopicID=" + stockunittopicid;

});


$(document).on("click", ".BackToHome", function () {
var FeedListCategoryID = urlParam('ListingCategoryID');
var FeedListTopicID = urlParam('StockUnitTopicID');
if (FeedListCategoryID == null || FeedListCategoryID == "" || FeedListCategoryID == undefined) {
window.location.href = "/Home/PreLoadCarts";
}
else if (FeedListTopicID == null || FeedListTopicID == "" || FeedListTopicID == undefined) {
window.location.href = "/Home/PreLoadCarts";
}
else {
window.location.href = "/workplace/ShopProducts?FeedListCategoryID=3&FeedListTopicID=1043";
}
});

$(document).on("click", ".setselectedfreinds", function () {
var profile_name = "";
$('.WorkTeamMembers').each(function () {
if ($(this).prop('checked') == true) {
var members = $(this).attr("profile_name");
profile_name = profile_name + members + ",";
}

});

$(".GetAllFriends").html(" ");
$(".GetAllFriends").html(profile_name);
});
$(document).on("click", ".GetVarriantModel", function () {
var stockunitvariantmodel = $(".click_c_active").attr("stockunitvariantmodel");
var stockunitvariantid = $(".click_c_active").attr("stockunitvariantid");
$("#varriantModel").html(" ");
$("#varriantModel").html(", " + stockunitvariantmodel);
$(".SaveCartItems").attr("stockunitvariantid", $("#ItemPrice-" + stockunitvariantid).attr("stockunitvariantid"))
$(".SaveCartItems").attr("currency", $("#ItemPrice-" + stockunitvariantid).attr("currency"));
$(".SaveCartItems").attr("price", $("#ItemPrice-" + stockunitvariantid).attr("price"));
$(".SaveCartItems").attr("discount", $("#ItemPrice-" + stockunitvariantid).attr("discount"));
$(".SaveCartItems").attr("netprice", $("#ItemPrice-" + stockunitvariantid).attr("netprice"));
$(".SaveCartItems").attr("taxes", $("#ItemPrice-" + stockunitvariantid).attr("taxes"));
$(".SaveCartItems").attr("totalprice", $("#ItemPrice-" + stockunitvariantid).attr("totalprice"));
});

$(document).on("click", ".ApplForFilterforStocks", function () {
var TopicIDList = "";
var feedlisttagvalueid = "";
var feedlistcategoryid = "";
var feedlisttopicid = "";

$('.checkedbox').each(function () {

if ($(this).prop('checked') == true) {
feedlisttagvalueid = $(this).attr("feedlisttagvalueid");
feedlistcategoryid = $(this).attr("feedlistcategoryid");
feedlisttopicid = $(this).attr("feedlisttopicid");
if (TopicIDList == null || TopicIDList == "" || TopicIDList == undefined) {
TopicIDList = feedlisttagvalueid + ',';
}
else {
TopicIDList = TopicIDList + feedlisttagvalueid + ',';
}
}
});

$(".SelectedTagValues").attr("TopicIDList", TopicIDList);
$(".SelectedTagValues").html(TopicIDList);

});


$.urlParam = function (name) {
var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
if (results == null) {
return null;
}
else {
return decodeURI(results[1]) || 0;
}
}



$(document).on("click", ".ShippingLabelPrint", function () {
var shippingid = $(this).attr("shippingid");
var pdf = new jsPDF('p', 'pt', 'letter');
source = $('#PrintDiv')[0];
specialElementHandlers = {
'#bypassme': function (element, renderer) {
return true
}
};
margins = {
top: 80,
bottom: 60,
left: 10,
width: 700
};
pdf.fromHTML(
source, 
margins.left, 
margins.top, { 
'width': margins.width, 
'elementHandlers': specialElementHandlers
},

function (dispose) {
pdf.save('Test.pdf');
}, margins);
});


$(document).on("click", ".GetPrivacyPop", function () {
$.ajax({
type: 'GET',
url: '/Home/Get_Crm_FeedVisiblity',
data: {
},
async: false,
success: function (response) {
$(".GetPrivacyConditions").html(" ");
$.each(response, function (i) {
if (response[i].FeedVisibility == 'Select') {

}
else if (response[i].FeedVisibility == 'Public') {
$(".GetPrivacyConditions").append('<a class="d-flex alignv padding12pxtb borderbottom1pxed SelectContributorsGroupType" grouptypeid="' + response[i].FeedVisibilityID + '" SelectContributorsGroupType="' + response[i].FeedVisibility + '" tgclass="fwcheck">' +
 '<img src="' + response[i].FeedVisibilityIcon + '" height="30" width="30" class="circle actualsize mr8px">' +
 '<div class="flexgrow1">' +
 '<div class="c_black">' + response[i].FeedVisibility + '</div>' +
 '<div class="c_light_black f15px">Anyone on or off Facebook</div>' +
 '</div>' +
 '<span class="fa fa-chevron-unused f18px mlr8px-im c_blue"></span></a>');
}
else if (response[i].FeedVisibility == 'Friends of Contributors') {
$(".GetPrivacyConditions").append('<a class="d-flex alignv padding12pxtb borderbottom1pxed SelectContributorsGroupType" grouptypeid="' + response[i].FeedVisibilityID + '" SelectContributorsGroupType="' + response[i].FeedVisibility + '" tgclass="fwcheck">' +
'<img src="' + response[i].FeedVisibilityIcon + '" height="30" width="30" class="circle actualsize mr8px">' +
'<div class="flexgrow1">' +
'<div class="c_black">' + response[i].FeedVisibility + '</div>' +
'<div class="c_light_black f15px">Contributors and their friends</div>' +
'</div>' +
'<span class="fa fa-chevron-unused f18px mlr8px-im c_blue"></span></a>');
}
else if (response[i].FeedVisibility == 'Contributors Only') {
$(".GetPrivacyConditions").append('<a class="d-flex alignv padding12pxtb borderbottom1pxed SelectContributorsGroupType" grouptypeid="' + response[i].FeedVisibilityID + '" SelectContributorsGroupType="' + response[i].FeedVisibility + '" tgclass="fwcheck">' +
'<img src="' + response[i].FeedVisibilityIcon + '" height="30" width="30" class="circle actualsize mr8px">' +
'<div class="flexgrow1">' +
'<div class="c_black">' + response[i].FeedVisibility + '</div>' +
'<div class="c_light_black f15px">Contributors Only</div>' +
'</div>' +
'<span class="fa fa-chevron-unused f18px mlr8px-im c_blue"></span></a>');
}
else {
$(".GetPrivacyConditions").append('<a class="d-flex alignv padding12pxtb borderbottom1pxed SelectContributorsGroupType" grouptypeid="' + response[i].FeedVisibilityID + '" SelectContributorsGroupType="' + response[i].FeedVisibility + '" tgclass="fwcheck">' +
'<img src="' + response[i].FeedVisibilityIcon + '" height="30" width="30" class="circle actualsize mr8px">' +
'<div class="flexgrow1">' +
'<div class="c_black">' + response[i].FeedVisibility + '</div>' +
'<div class="c_light_black f15px">' + response[i].FeedVisibility + '</div>' +
'</div>' +
'<span class="fa fa-chevron-unused f18px mlr8px-im c_blue"></span></a>');
}
});
}
})

});


$(document).on("click", ".CopyLinks", function () {
var copyText = document.getElementById("myInput");
copyText.select();
copyText.setSelectionRange(0, 99999); /*For mobile devices*/

/* Copy the text inside the text field */
document.execCommand("copy");

/* Alert the copied text */
alert("Copied the text: " + copyText.value);
});

$(document).on("click", ".ShowAllShopCategories", function (e)
{
var FeedListCategoryID = "3";
var TopLevelOnly = "1";
var LeafLevelOnly = "1";
var ParentTopicID = "0";
var searchString = "";
var Count = 20;
Get_All_Category(FeedListCategoryID, TopLevelOnly, LeafLevelOnly, ParentTopicID, searchString, Count);
});

$(document).on("keyup", ".Get_Specific_cat_input", function ()
{
var FeedListCategoryID = "3";
var TopLevelOnly = "1";
var LeafLevelOnly = "0";
var ParentTopicID = "0";
var searchString = $(".Get_Specific_cat_input").val();
if (searchString == "" || searchString == undefined) {
searchString = "";
}
var Count = 0;
if (searchString.length >= 3)
{
Get_All_Category(FeedListCategoryID, TopLevelOnly, LeafLevelOnly, ParentTopicID, searchString, Count);
}

})

$(document).on("click", ".Get_Specific_cat", function (e)
{
var FeedListCategoryID = "3";
var TopLevelOnly = "1";
var LeafLevelOnly = "0";
var ParentTopicID = "0";
var searchString = $(".Get_Specific_cat_input").val();
if (searchString == "" || searchString == undefined)
{
searchString = "";
}
var Count = 0;
if (searchString.length < 2) 
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons yellow-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter At least Three Character</div></div>' });
}
else
{
Get_All_Category(FeedListCategoryID, TopLevelOnly, LeafLevelOnly, ParentTopicID, searchString, Count);
}

});


function Get_All_Category(FeedListCategoryID, TopLevelOnly, LeafLevelOnly, ParentTopicID, searchString, Count)
{

$.ajax({
url: "/Home/GetAllShopCategory",
type: 'GET',
data: { FeedListCategoryID: FeedListCategoryID, TopLevelOnly: TopLevelOnly, LeafLevelOnly: LeafLevelOnly, ParentTopicID: ParentTopicID, searchString: searchString, Count: Count },
async: false,
success: function (response) {
$(".AllshopCategories").html(" ");
$.each(response, function (i) {
$(".AllshopCategories").append('<div class="col s4 mzero padding5px">' +
'<a href="#!" class="w100 shadow_3d h100per border1pxccc brds5px waves-effect ShopProducts" dompx_prop="padding" dompx_value="55" FeedListTopicID="' + response[i].FeedListTopicID + '" FeedListCategoryID="' + response[i].FeedListCategoryID + '" FeedListParentTopicID="' + response[i].FeedListParentTopicID + '" FeedListTopic="' + response[i].FeedListTopic + '" Icon="' + response[i].Icon + '" Description="' + response[i].Description + '" IconPath="' + response[i].IconPath + '">' +
'<div class="relative" dompx_prop="height" dompx_value="3.5">' +
'<img src="' + response[i].IconPath + '" class="centerlize">' +
'</div>' +
'<div class="black-text center-align boldd" dompx_prop="font-size" dompx_value="30">' + response[i].FeedListTopic + '</div>' +
'</a>' +
'</div>');

});

}
})
}

$(document).on('click', '.SelectVarriantPop', function () {

var FeedListCategoryID = "";
var SearchString = "";
var FeedListTopicID = ""
var TopicIDList = "";
var TagValueIDList = "";
var StockUnitIDList = $(this).attr("stockunitid");
var stockunitvariantid = $(this).attr("stockunitvariantid");
var ListingByFeedChannelID = "";


GetVarriantPop(FeedListCategoryID, SearchString, FeedListTopicID, TopicIDList, TagValueIDList, StockUnitIDList, ListingByFeedChannelID, stockunitvariantid);
});
function GetVarriantPop(FeedListCategoryID, SearchString, FeedListTopicID, TopicIDList, TagValueIDList, StockUnitIDList, ListingByFeedChannelID, stockunitvariantid) {
$.ajax({
type: "POST",
url: "/Home/ShopVarriantPop",
data: { FeedListCategoryID: FeedListCategoryID, SearchString: SearchString, FeedListTopicID: FeedListTopicID, TopicIDList: TopicIDList, TagValueIDList: TagValueIDList, StockUnitIDList: StockUnitIDList, ListingByFeedChannelID: ListingByFeedChannelID, stockunitvariantid: stockunitvariantid },
async: false,
success: function (response) {
$(".VarrientPopClass").html(" ");
$(".VarrientPopClass").append(response);
}
});

}


$(document).on('click', '.SelectVarriantCartpage', function () {

var FeedListCategoryID = "";
var SearchString = "";
var FeedListTopicID = ""
var TopicIDList = "";
var TagValueIDList = "";
var StockUnitIDList = $(this).attr("stockunitid");
var stockunitvariantid = $(this).attr("stockunitvariantid");
var ListingByFeedChannelID = "";


GetVarriantcartPop(FeedListCategoryID, SearchString, FeedListTopicID, TopicIDList, TagValueIDList, StockUnitIDList, ListingByFeedChannelID, stockunitvariantid);
});
function GetVarriantcartPop(FeedListCategoryID, SearchString, FeedListTopicID, TopicIDList, TagValueIDList, StockUnitIDList, ListingByFeedChannelID, stockunitvariantid) {
$.ajax({
type: "POST",
url: "/Home/GetVarriantcartPop",
data: { FeedListCategoryID: FeedListCategoryID, SearchString: SearchString, FeedListTopicID: FeedListTopicID, TopicIDList: TopicIDList, TagValueIDList: TagValueIDList, StockUnitIDList: StockUnitIDList, ListingByFeedChannelID: ListingByFeedChannelID, stockunitvariantid: stockunitvariantid },
async: false,
success: function (response) {
$(".VarrientPopClass").html(" ");
$(".VarrientPopClass").append(response);
}
});

}

$(document).on('click', '.GetAllTagValues', function () {

var FeedListCategoryID = $("#homepageinputs").attr("feedlistcategoryid");
var SearchString = "";
var FeedListTopicID = $("#homepageinputs").attr("feedlisttopicid");
var TopicIDList = $("#homepageinputs").attr("feedlisttopicid");
var TagValueIDList = "";
var StockUnitIDList = "";
var ListingByFeedChannelID = "";
$.ajax({
type: "POST",
url: "/Home/GetAllTagvalues",
data: { FeedListTopicID: FeedListTopicID },
async: false,
success: function (response) {
$(".alltagvalues").html(" ");
$(".alltagvalues").append(response);
}
});


});

$(document).on('click', '.OpenBrandPop', function ()
{
var VendorFeedChanelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var ListingCategory = $("#CommonJobsPages").attr("FeedListCategory");
var FeedListCateogryID = 3;
var TopicIDList = $(this).attr("feedlisttopicid");
var BrandTagValueID = "";
var StockUnitID = "";
var WarehouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
var SearchString = "";
$.ajax({
url: "/Home/crm_get_feed_vendor__brands",
data: { VendorFeedChanelID: VendorFeedChanelID, FeedListCateogryID: FeedListCateogryID, TopicIDList: TopicIDList, BrandTagValueID: BrandTagValueID, StockUnitID: StockUnitID, WarehouseStreetAddressID: WarehouseStreetAddressID, SearchString:SearchString },
success: function (Response) {
$(".allcatbrands").html(" ")
$(".allcatbrands").append(Response);
}
});
$(".CategoryName").html($(".GetSelectedVendorTopic").prop('checked', true).attr("feedlisttopic"));

});
$(document).on('click', '.FindCatBrands', function ()
{
var VendorFeedChanelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var ListingCategory = $("#CommonJobsPages").attr("FeedListCategory");
var FeedListCateogryID = 3;
var TopicIDList=$(".GetSelectedVendorTopic").prop('checked', true).attr("feedlisttopicid");
var BrandTagValueID = "";
var StockUnitID = "";
var WarehouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
var SearchString=$("#GetCatBrandSearchString").val();
$.ajax({
url: "/Home/crm_get_feed_vendor__brands",
data: { VendorFeedChanelID: VendorFeedChanelID, FeedListCateogryID: FeedListCateogryID, TopicIDList: TopicIDList, BrandTagValueID: BrandTagValueID, StockUnitID: StockUnitID, WarehouseStreetAddressID: WarehouseStreetAddressID, SearchString: SearchString },
success: function (Response) {
$(".allcatbrands").html(" ")
$(".allcatbrands").append(Response);
}
});
$(".CategoryName").html($(".GetSelectedVendorTopic").prop('checked', true).attr("feedlisttopic"));
});
$(document).on('click', '.UpdateDiscountDelivery', function ()
{

var ActionType = "Insert";
var FeedChannelD = $("#SelectResponsePageGroup").attr("feedchannel_id");
var ListingTopicID = $(".GetSelectedVendorTopic").prop('checked', true).attr("feedlisttopicid");
var DiscountType = $(".vendorcatdiscount").attr("discounttype");
var Currency = $('.CatVenCurrency option:selected').val();
if (Currency == null || Currency == "" || Currency == undefined) {
Currency = "INR";
}
var Discount = $(".vendorcatdiscount").attr("discount");
var DeliveryPeriodID = $('.vendorUnitTypes option:selected').val();
var DelivryPeriod = $("#VendorQuontiyt").val();
var FeedListDeliveryLimitID = $("#DeliveryLimitsTopics").attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $("#DeliveryTypeTopics").attr("feedlistdeliverytypeid");
var DeliveryRange = $("#DeliveryRangeTopics").val();
var SchedulerBasedDelivery = "0";
if ($("#SchedulerBasedDeliveryTopics").prop('checked') == true)
{
SchedulerBasedDelivery = 1;
}
else
{
SchedulerBasedDelivery =0;

}
$(".GetsVendorUnitType").attr("feedlistdeliverylimitid", FeedListDeliveryLimitID);
$(".GetsVendorUnitType").attr("feedlistdeliverytypeid", FeedListDeliveryTypeID);
$(".GetsVendorUnitType").attr("deliveryrange", DeliveryRange);
$(".GetsVendorUnitType").attr("schedulerbaseddelivery", SchedulerBasedDelivery);
$(".VendorDeliveryPeriodTypes").html($("#DeliveryTypeTopics").html() + " , " + $("#DeliveryLimitsTopics").html() + $("#DeliveryRangeTopics").val() + "KM");
 
crm_insert_feed_ListingingOptedTopics(ActionType, FeedChannelD, ListingTopicID, DiscountType, Currency, Discount, DeliveryPeriodID, DelivryPeriod, FeedListDeliveryLimitID, FeedListDeliveryTypeID, DeliveryRange, SchedulerBasedDelivery);

});
$(document).on('click', '.GEtBrandsStocks', function () {
var VendorFeedChanelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var ListingCategory = $("#CommonJobsPages").attr("FeedListCategory");
var FeedListCateogryID = 3;
var TopicIDList = $(".GetSelectedVendorTopic").prop('checked', true).attr("feedlisttopicid");
var BrandTagValueID = $(this).attr("feedlisttagvalueid");
var StockUnitID = "0";
$.ajax({
url: "/Home/crm_get_feed_vendor__StockUnits",
data: { VendorFeedChanelID: VendorFeedChanelID, FeedListCateogryID: FeedListCateogryID, TopicIDList: TopicIDList, BrandTagValueID: BrandTagValueID, StockUnitID: StockUnitID },
success: function (Response) {
$("#brand-" + BrandTagValueID).html(" ")
$("#brand-" + BrandTagValueID).append(Response);
}
});


});
$(document).on('click', '.GetBrandStkVarriants', function () {
var VendorFeedChanelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var ListingCategory = $("#CommonJobsPages").attr("FeedListCategory");
var FeedListCateogryID = 3;
var TopicIDList = $(".GetSelectedVendorTopic").prop('checked', true).attr("feedlisttopicid");
var BrandTagValueID = $(this).attr("feedlisttagvalueid");
var StockUnitID = $(this).attr("stockunitid");
$.ajax({
url: "/Home/crm_get_feed_vendor__StockUnitsVarriant",
data: { VendorFeedChanelID: VendorFeedChanelID, FeedListCateogryID: FeedListCateogryID, TopicIDList: TopicIDList, BrandTagValueID: BrandTagValueID, StockUnitID: StockUnitID },
success: function (Response) {
$("#AllBrandStockVarriant-" + StockUnitID).html(" ")
$("#AllBrandStockVarriant-" + StockUnitID).append(Response);
}
});


});
$(document).on('click', '.UpdateCatDiscount', function ()
{

var ActionType = "Insert";
var FeedChannelD = $("#SelectResponsePageGroup").attr("feedchannel_id");
var ListingTopicID = $(".GetSelectedVendorTopic").prop('checked', true).attr("feedlisttopicid");
var DiscountType = $('.DiscountTypes option:selected').val();
var Currency = $('.CatVenCurrency option:selected').val();
if (Currency == null || Currency == "" || Currency == undefined)
{
Currency = "INR";
}
var Discount = $("#VendorDiscount").val();
var DeliveryPeriodID = "";
var DelivryPeriod = "";
var FeedListDeliveryLimitID = $(".GetsVendorUnitType").attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $(".GetsVendorUnitType").attr("feedlistdeliverytypeid");
var DeliveryRange = $(".GetsVendorUnitType").attr("deliveryrange");
var SchedulerBasedDelivery = $(".GetsVendorUnitType").attr("schedulerbaseddelivery");
var ShippingPartnerFeedChannelID = "";
var CourierPartnerFeedChannelID = "";


$(".vendorcatdiscount").html($('.DiscountTypes option:selected').text() + " " + Discount);
$(".vendorcatdiscount").attr("Discount", Discount);
$(".vendorcatdiscount").attr("DiscountType", $('.DiscountTypes option:selected').val());


if (FeedChannelD == null || FeedChannelD == "" || FeedChannelD == undefined)
{
alert("Please Select Group Pages");
return false;
}
else if (ListingTopicID == null || ListingTopicID == "" || ListingTopicID == undefined)
{
alert("Some thing Wrong");
return false;
}
else if (DiscountType == null || DiscountType == "" || DiscountType == undefined)
{
alert("Please SelectDelivery DiscountType");
}
else if (Discount == null || Discount == "" || Discount == undefined)
{
alert("Please Enter Discount");
}
else
{
crm_insert_feed_ListingingOptedTopics(ActionType, FeedChannelD, ListingTopicID, DiscountType, Currency, Discount, DeliveryPeriodID, DelivryPeriod, FeedListDeliveryLimitID, FeedListDeliveryTypeID, DeliveryRange, SchedulerBasedDelivery, ShippingPartnerFeedChannelID, CourierPartnerFeedChannelID);
}
});






function crm_insert_feed_ListingingOptedTopics(ActionType, FeedChannelD, ListingTopicID, DiscountType, Currency, Discount, DeliveryPeriodID, DelivryPeriod, FeedListDeliveryLimitID, FeedListDeliveryTypeID, DeliveryRange, SchedulerBasedDelivery, ShippingPartnerFeedChannelID, CourierPartnerFeedChannelID)
{
var WareHouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
$.ajax({
type: "POST",
url: "/Home/crm_insert_feed_ListingingOptedTopics",
data: { ActionType: ActionType, FeedChannelD: FeedChannelD, WareHouseStreetAddressID: WareHouseStreetAddressID, ListingTopicID: ListingTopicID, DiscountType: DiscountType, Currency: Currency, Discount: Discount, DeliveryPeriodID: DeliveryPeriodID, DelivryPeriod: DelivryPeriod, FeedListDeliveryLimitID: FeedListDeliveryLimitID, FeedListDeliveryTypeID: FeedListDeliveryTypeID, DeliveryRange: DeliveryRange, SchedulerBasedDelivery: SchedulerBasedDelivery, ShippingPartnerFeedChannelID: ShippingPartnerFeedChannelID, CourierPartnerFeedChannelID: CourierPartnerFeedChannelID },
async: false,
success: function (response)
{
M.toast({html:'<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Done</div></div>' });
}
});

}
$(document).on('click', '.GetsVendorUnitType', function () {
var Unit_type = "Period";
GetUnitTypeVendor(Unit_type);
var ListingCategory = $("#CommonJobsPages").attr("FeedListCategory");
$(".CategoryName").html(ListingCategory);
});
function GetUnitTypeVendor(Unit_type) {
$.ajax({
type: "GET",
url: "/workplace/GetUnit",
data: { Unit_type: Unit_type },
async: false,
success: function (response) {
$(".vendorUnitTypes").html(" ");
$.each(response, function (i) {

$(".vendorUnitTypes").append('<optionvalue="' + response[i].rowid + '">' + response[i].Unit_name + '</option>');
});

}
});
}

$(document).on('click', '.openVarriantModels', function () {
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
$(".VendorInputPriceHeader").html($(this).attr("stockunitvariantmodel"));
$(".SaveStockVarriantPrice").attr("stockunitid", StockUnitID);
$(".SaveStockVarriantPrice").attr("stockunitvariantid", StockUnitVariantID);
$("#stockvarientspceification").modal("open");
});

$(document).on('click', '.SaveStockVarriantPrice', function () {
var ActionType = "Insert";
var ListingID = 0;
var StockUnitID = $(this).attr("stockunitid");
var StockUnitVariantID = $(this).attr("stockunitvariantid");
var AvailableUnits = $("#AvailableItems").val();
var currency = "INR";
var Price = $("#CatVendorPrice").val();
var Discount = $("#CatVenDiscount").val();
var NetPrice = parseFloat(Price) - parseFloat(Discount);
var Taxes = $("#CatVenTax").val();
var TotalPrice = parseFloat(NetPrice) + parseFloat(Taxes);
var CountryID = 1;
var StateID = "0";
var CityID = "328";
var DeliveryPeriod = "10";
var DelieryPeriodTypeID = "20";
if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined) {
alert("Some thing wrong");
return false;
}
else if (StockUnitVariantID == null || StockUnitVariantID == "" || StockUnitVariantID == undefined) {
alert("Some thing wrong");
return false;
}
else if (AvailableUnits == null || AvailableUnits == "" || AvailableUnits == undefined) {
alert("Enter Available Units");
return false;
}
else if (currency == null || currency == "" || currency == undefined) {
alert("select Currency");
return false;
}
else if (Price == null || Price == "" || Price == undefined) {
alert("Please Enter Price");
return false;
}

else if (Discount == null || Discount == "" || Discount == undefined) {
alert("Please Enter Price");
return false;
}
else if (Taxes == null || Taxes == "" || Taxes == undefined) {
alert("Please Enter Taxes");
return false;
}
else if (NetPrice == null || NetPrice == "" || NetPrice == undefined) {
alert("Some thing Wrong");
return false;
}
else if (CountryID == null || CountryID == "" || CountryID == undefined) {
alert("Some thing Wrong");
return false;
}
else {
$.ajax({
type: "GET",
url: "/Home/crm_insert_feed_listStockUnitPrices",
data: {
ActionType: ActionType,
ListingID: ListingID,
StockUnitID: StockUnitID,
StockUnitVariantID: StockUnitVariantID,
AvailableUnits: AvailableUnits,
currency: currency,
Price: Price,
Discount: Discount,
NetPrice: NetPrice,
Taxes: Taxes,
TotalPrice: TotalPrice,
CountryID: CountryID,
StateID: StateID,
CityID: CityID,
DeliveryPeriod: DeliveryPeriod,
DelieryPeriodTypeID: DelieryPeriodTypeID,
},
async: false,
success: function (response) {
alert("Stock Varrient Save");

}
});
}

});

$(document).on('click', '.SaveAllBrandValues', function () {
var StockUnitID1 = "0";
var StockUnitID2 = "0";
var StockUnitVariantIDInput = "0";
var Brandname = $(this).attr("feedlisttagvalue");
var CreatedByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var currency = "INR";
var Price = 0;
var Discount = 0;
var InputTaxes = 0;
var AvailableUnits = "1";
var WareHouseStreetAddressID = 0;
var Messages = ""
var Actiontype = "";
if ($(this).prop('checked') == true)
{
Actiontype="Insert";
AvailableUnits = 1;
Messages = "Do you want to create listing for the Brand";
}
else
{
Actiontype = "Inactive";
AvailableUnits = 1;
Messages = "Do you want to DisContinue listing for the Brand";
}
var CountryID = 1;
var StateID = 0;
var CityID = 328;
var DeliveryPeriod = "0";
var DeliveryPeriodTypeID = "0";
var FeedChannelD = $("#SelectResponsePageGroup").attr("feedchannel_id");
var ListingTopicID = $(".GetSelectedVendorTopic").prop('checked', true).attr("feedlisttopicid");
$.ajax({
url: "/Home/crm_Get_feed_ListingingOptedTopics",
data: { FeedChannelD: FeedChannelD, ListingTopicID: ListingTopicID },
success: function (Response) {
if (Response.length > 0) {
DeliveryPeriod = Response[0].DeliveryPeriod;
DeliveryPeriodTypeID = Response[0].DeliveryPeriodID;
Discount = Response[0].Discount;
currency = Response[0].currency;
var r = confirm(Messages + " " + Brandname);
if (r == true)
{
CreateCategoryVendorListing(Actiontype, StockUnitID1, StockUnitID2, StockUnitVariantIDInput, Brandname, CreatedByFeedChannelID, WareHouseStreetAddressID, Discount, InputTaxes, AvailableUnits);
}
} else {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrongs</div></div>' });
}


}
});





});





$(document).on('click', '.SaveSockunitVarriantValues', function () {
var StockUnitID1 = $(this).attr("stockunitid");
var StockUnitID2 = $(this).attr("stockunitid");
var StockUnitVariantIDInput = $(this).attr("stockunitvariantid");
var Brandname = $(this).attr("feedlisttagvalue");
var stockunitname = $(this).attr("stockunitname");
var CreatedByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var currency = "INR";
var Price = 0;
var Discount = 0;
var InputTaxes = 0;
var AvailableUnits = "1";
var Actiontype = "";
if ($(this).prop('checked') == true) {
Actiontype = "Insert";
Messages = "Do you want to create listing for the Stock Variant";
}
else {
Actiontype = "Inactive";
 
Messages = "Do you want to create listing for the Stock Variant";
}
var CountryID = 1;
var StateID = 0;
var CityID = 328

var DeliveryPeriod = "0";
var DeliveryPeriodTypeID = "0";
var FeedChannelD = $("#SelectResponsePageGroup").attr("feedchannel_id");
var ListingTopicID = $(".GetSelectedVendorTopic").prop('checked', true).attr("feedlisttopicid");
$.ajax({
url: "/Home/crm_Get_feed_ListingingOptedTopics",
data: { FeedChannelD: FeedChannelD, ListingTopicID: ListingTopicID },
success: function (Response) {
if (Response.length > 0) {
DeliveryPeriod = Response[0].DeliveryPeriod;
DeliveryPeriodTypeID = Response[0].DeliveryPeriodID;
Discount = Response[0].Discount;
currency = Response[0].currency;
var r = confirm(Messages + " " + stockunitname);
if (r == true) {
CreateCategoryVendorListing(StockUnitID1, StockUnitID2, StockUnitVariantIDInput, Brandname, CreatedByFeedChannelID, currency, Price, Discount, InputTaxes, AvailableUnits, CountryID, StateID, CityID, DeliveryPeriod, DeliveryPeriodTypeID);
}
}
else {


M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Add Dicount and Delivery</div></div>' });
}

}
});



});

$(document).on('click', '.SaveStockUnitValues', function ()
{
var StockUnitID1 = $(this).attr("stockunitid");
var StockUnitID2 = $(this).attr("stockunitid");
var StockUnitVariantIDInput = "0";
var Brandname = $(this).attr("feedlisttagvalue");
var CreatedByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var currency = "INR";
var WareHouseStreetAddressID = 0;
var Price = 0;
var Discount = 0;
var InputTaxes = 0;
var AvailableUnits = "1";
var stockunitname = $(this).attr("stockunitname");
var Actiontype = "";
if ($(this).prop('checked') == true) {
Actiontype="Insert";
Messages = "Do you want to create listing for the Stock ";
}
else {
Actiontype = "Inactive";
Messages = "Do you want to Discontinue listing for the Stock ";
}
var CountryID = 1;
var StateID = 0;
var CityID = 328
var DeliveryPeriod = "0";
var DeliveryPeriodTypeID = "0";
var FeedChannelD = $("#SelectResponsePageGroup").attr("feedchannel_id");
var ListingTopicID = $(".GetSelectedVendorTopic").prop('checked', true).attr("feedlisttopicid");

$.ajax({
url: "/Home/crm_Get_feed_ListingingOptedTopics",
data: { FeedChannelD: FeedChannelD, ListingTopicID: ListingTopicID },
success: function (Response) {
if (Response.length > 0)
{
DeliveryPeriod = Response[0].DeliveryPeriod;
DeliveryPeriodTypeID = Response[0].DeliveryPeriodID;
Discount = Response[0].Discount;
currency = Response[0].currency;
var r = confirm(Messages + " " + stockunitname);
if (r == true)
{
CreateCategoryVendorListing(Actiontype,StockUnitID1, StockUnitID2, StockUnitVariantIDInput, Brandname, CreatedByFeedChannelID, WareHouseStreetAddressID, Discount, InputTaxes, AvailableUnits);
}
}
else
{

M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Add Dicount and Delivery</div></div>' });
return false;
}

}
});
});
function CreateCategoryVendorListing(Actiontype,StockUnitID1, StockUnitID2, StockUnitVariantIDInput, Brandname, CreatedByFeedChannelID, WareHouseStreetAddressID, Discount, InputTaxes, AvailableUnits)
{

$.ajax({
type: "GET",
url: "/Home/crm_insert_feed_store_listings",
data: {
Actiontype:Actiontype,
StockUnitID1: StockUnitID1,
StockUnitID2: StockUnitID2,
StockUnitVariantIDInput: StockUnitVariantIDInput,
Brandname: Brandname,
CreatedByFeedChannelID: CreatedByFeedChannelID,
WareHouseStreetAddressID: WareHouseStreetAddressID,
Discount: Discount,
InputTaxes: InputTaxes,
AvailableUnits: AvailableUnits
},
async: false,
success: function (response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Done Listings</div></div>' });

}
});

}


$(document).on('click', '.SaveSettingCountry', function ()
{
var ActionType="Insert";
var VendorFeedChannelID =$("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = $(this).attr("country_id");
var PriceStateID = $("#VendorPriceStateID").attr("stateid");
var PriceCityID = $("#VendorCityID").attr("cityid"); "";
var currency = $("#VendorCurrency").attr("currency")
var DeliveryCharges = "";
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = $("#VendorFeedListDeliveryLimitID").attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $("#VendorFeedListDeliveryTypeID").attr("feedlistdeliverytypeid");
var DeliveryRangeInKm = $("#VendorDeliveryRangeInKm").attr("deliveryrangeinkm");
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";

var SchedulerBasedDelivery = "0";

if($("#SchedulerBasedDelivery").prop("checked")==true)
{
SchedulerBasedDelivery = 1;
}
else
{
SchedulerBasedDelivery = 0;
}

if($("#OnlinePayment").prop("checked")==true)
{
OnlinePayment = 1;
}
else
{
OnlinePayment = 0;

}
if($("#ParticipateInRewardPoints").prop("checked")==true)
{
ParticipateInRewardPoints = 1;
}
else
{
ParticipateInRewardPoints = 0;

}
if ($("#DirectDelivery").prop("checked") == true)
{
DirectDelivery = 1;
}
else
{
DirectDelivery = 0;

}

if ($("#UserSelectsDateTimeSlot").prop("checked") == true)
{
UserSelectsDateTimeSlot = 1;
}
else
{
UserSelectsDateTimeSlot = 0;

}


Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm,SchedulerBasedDelivery);
});
$(document).on('click', '.SaveVendorState', function ()
{
var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = $("#VendorCountryID").attr("countryid");
var PriceStateID = $(this).attr("state_id");

var PriceCityID = $("#VendorCityID").attr("cityid"); "";
var currency = $("#VendorCurrency").attr("currency")
var DeliveryCharges = "";
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = $("#VendorFeedListDeliveryLimitID").attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $("#VendorFeedListDeliveryTypeID").attr("feedlistdeliverytypeid");
var DeliveryRangeInKm = $("#VendorDeliveryRangeInKm").attr("deliveryrangeinkm");
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";

var SchedulerBasedDelivery = "0";
if ($("#SchedulerBasedDelivery").prop("checked") == true) {
SchedulerBasedDelivery = 1;
}
else {
SchedulerBasedDelivery = 0;

}

if ($("#OnlinePayment").prop("checked") == true)
{
OnlinePayment = 1;
}
else
{
OnlinePayment = 0;

}
if ($("#ParticipateInRewardPoints").prop("checked") == true)
{
ParticipateInRewardPoints = 1;
}
else
{
ParticipateInRewardPoints = 0;

}
if ($("#DirectDelivery").prop("checked") == true)
{
DirectDelivery = 1;
}
else
{
DirectDelivery = 0;

}

if ($("#UserSelectsDateTimeSlot").prop("checked") == true)
{
UserSelectsDateTimeSlot = 1;
}
else
{
UserSelectsDateTimeSlot = 0;

}
 
Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm, SchedulerBasedDelivery);
 

});
$(document).on('click', '.SaveVendorCity', function ()
{
var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = $("#VendorCountryID").attr("countryid");
var PriceStateID = $("#VendorPriceStateID").attr("stateid");
var PriceCityID = $(this).attr("district_id");
var currency = $("#VendorCurrency").attr("currency")
var DeliveryCharges = "";
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = $("#VendorFeedListDeliveryLimitID").attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $("#VendorFeedListDeliveryTypeID").attr("feedlistdeliverytypeid");
var DeliveryRangeInKm = $("#VendorDeliveryRangeInKm").attr("deliveryrangeinkm");
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";


var SchedulerBasedDelivery = "0";

if ($("#SchedulerBasedDelivery").prop("checked") == true) {
SchedulerBasedDelivery = 1;
}
else {
SchedulerBasedDelivery = 0;
}

if ($("#OnlinePayment").prop("checked") == true) {
OnlinePayment = 1;
}
else {
OnlinePayment = 0;

}
if ($("#ParticipateInRewardPoints").prop("checked") == true) {
ParticipateInRewardPoints = 1;
}
else {
ParticipateInRewardPoints = 0;

}
if ($("#DirectDelivery").prop("checked") == true) {
DirectDelivery = 1;
}
else {
DirectDelivery = 0;

}

if ($("#UserSelectsDateTimeSlot").prop("checked") == true) {
UserSelectsDateTimeSlot = 1;
}
else {
UserSelectsDateTimeSlot = 0;

}


Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm, SchedulerBasedDelivery);

});

$(document).on('click', '.SaveVendorCurrency', function ()
{
 
var ActionType = "Insert";
var VendorFeedChannelID=$("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID=$('.VendorCountry option:selected').val();
var PriceStateID=$("#VendorPriceStateID").attr("stateid");
var PriceCityID=$("#VendorCityID").attr("cityid"); "";
var currency=$(this).attr("currencyid");
var DeliveryCharges = "";
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = $("#VendorFeedListDeliveryLimitID").attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $("#VendorFeedListDeliveryTypeID").attr("feedlistdeliverytypeid");
var DeliveryRangeInKm = $("#VendorDeliveryRangeInKm").attr("deliveryrangeinkm");
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";
var SchedulerBasedDelivery = "0";

if ($("#SchedulerBasedDelivery").prop("checked") == true) {
SchedulerBasedDelivery = 1;
}
else {
SchedulerBasedDelivery = 0;
}

if ($("#OnlinePayment").prop("checked") == true) {
OnlinePayment = 1;
}
else {
OnlinePayment = 0;

}
if ($("#ParticipateInRewardPoints").prop("checked") == true) {
ParticipateInRewardPoints = 1;
}
else {
ParticipateInRewardPoints = 0;

}
if ($("#DirectDelivery").prop("checked") == true) {
DirectDelivery = 1;
}
else {
DirectDelivery = 0;

}

if ($("#UserSelectsDateTimeSlot").prop("checked") == true) {
UserSelectsDateTimeSlot = 1;
}
else {
UserSelectsDateTimeSlot = 0;

}
Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm, SchedulerBasedDelivery);

});


$(document).on('click', '.SaveDefaultSettings', function ()
{
var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = "";
var PriceStateID = "";
var PriceCityID = "";
var currency = "INR";
var DeliveryCharges = $("#VendorDeliveryCharges").val();;
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = "";
var FeedListDeliveryTypeID = "";
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";
var DeliveryRangeInKm = "";
var SchedulerBasedDelivery ="";

$.ajax({
type: "GET",
url: "/Home/GetVendorSettingsForJson",
data: { VendorFeedChannelID: VendorFeedChannelID },
async: false,
success: function (response)
{
if (response.Currency == null ||response.Currency==""||response.Currency==undefined)
{
$.ajax({
type: "Get",
url: "/Home/crm_insert_feed_listing_vendor_SaveDefault_setttings",
data: { ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, PriceCountryID: PriceCountryID, PriceStateID: PriceStateID, PriceCityID: PriceCityID, currency: currency, DeliveryCharges: DeliveryCharges, ZeroDeliveryChargesOrderAmount: ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID: FeedListDeliveryLimitID, FeedListDeliveryTypeID: FeedListDeliveryTypeID, ParticipateInRewardPoints: ParticipateInRewardPoints, OnlinePayment: OnlinePayment, DirectDelivery: DirectDelivery, UserSelectsDateTimeSlot: UserSelectsDateTimeSlot, DeliveryRangeInKm: DeliveryRangeInKm, SchedulerBasedDelivery: SchedulerBasedDelivery },
success: function (response) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Update Vendor Settings</div></div>' });

GetVendorSettings(VendorFeedChannelID);
}
});

}

}
});

});
$(document).on('click', '.ZeroDeliveryChargesOrderAmount', function () {
var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = "";
var PriceStateID = "";
var PriceCityID = "";
var currency = "";
var DeliveryCharges = "";
var ZeroDeliveryChargesOrderAmount =$("#VendorZeroDeliveryChargesOrderAmount").val();
var FeedListDeliveryLimitID = "";
var FeedListDeliveryTypeID = "";
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";
var DeliveryRangeInKm = "";
$.ajax({
type: "GET",
url: "/Home/GetVendorSettingsForJson",
data: { VendorFeedChannelID: VendorFeedChannelID },
async: false,
success: function (response) {
PriceCountryID = response.CountryID;
PriceStateID = response.StateID;
PriceCityID = response.CityID;
currency = response.currency;
DeliveryCharges = response.DeliveryCharges;
FeedListDeliveryLimitID = response.FeedListDeliveryLimitID;
FeedListDeliveryTypeID = response.FeedListDeliveryTypeID;
ParticipateInRewardPoints = response.ParticipateInRewardPoints;
OnlinePayment = response.OnlinePayment;
DirectDelivery = response.DirectDelivery;
UserSelectsDateTimeSlot = response.UserSelectsDateTimeSlot;
DeliveryRangeInKm = response.DeliveryRangeInKm;
Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm);

}
});
});
$(document).on('click', '.FeedListDeliveryLimitID', function ()
{ 
var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = $("#VendorCountryID").attr("countryid");
var PriceStateID = $("#VendorPriceStateID").attr("stateid");
var PriceCityID = $("#VendorCityID").attr("cityid"); "";
var currency = $("#VendorCurrency").attr("currency")
var DeliveryCharges="";
var ZeroDeliveryChargesOrderAmount="";
var FeedListDeliveryLimitID = $(this).attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $("#VendorFeedListDeliveryTypeID").attr("feedlistdeliverytypeid");
var DeliveryRangeInKm = $("#VendorDeliveryRangeInKm").attr("deliveryrangeinkm");
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";


var SchedulerBasedDelivery = "0";

if ($("#SchedulerBasedDelivery").prop("checked") == true) {
SchedulerBasedDelivery = 1;
}
else {
SchedulerBasedDelivery = 0;
}

if ($("#OnlinePayment").prop("checked") == true) {
OnlinePayment = 1;
}
else {
OnlinePayment = 0;

}
if ($("#ParticipateInRewardPoints").prop("checked") == true) {
ParticipateInRewardPoints = 1;
}
else {
ParticipateInRewardPoints = 0;

}
if ($("#DirectDelivery").prop("checked") == true) {
DirectDelivery = 1;
}
else {
DirectDelivery = 0;

}

if ($("#UserSelectsDateTimeSlot").prop("checked") == true) {
UserSelectsDateTimeSlot = 1;
}
else {
UserSelectsDateTimeSlot = 0;

}


Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm, SchedulerBasedDelivery);

});
$(document).on('click', '.SaveDeliveryType', function ()
{

var ActionType="Insert";
var VendorFeedChannelID =$("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID= $("#VendorCountryID").attr("countryid");
var PriceStateID = $("#VendorPriceStateID").attr("stateid");
var PriceCityID = $("#VendorCityID").attr("cityid"); "";
var currency = $("#VendorCurrency").attr("currency")
var DeliveryCharges = "";
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = $("#VendorFeedListDeliveryLimitID").attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $(this).attr("feedlistdeliverytypeid");
var DeliveryRangeInKm = $("#VendorDeliveryRangeInKm").attr("deliveryrangeinkm");
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";
var SchedulerBasedDelivery = "0";

if ($("#SchedulerBasedDelivery").prop("checked") == true) {
SchedulerBasedDelivery = 1;
}
else {
SchedulerBasedDelivery = 0;
}

if ($("#OnlinePayment").prop("checked") == true) {
OnlinePayment = 1;
}
else {
OnlinePayment = 0;

}
if ($("#ParticipateInRewardPoints").prop("checked") == true) {
ParticipateInRewardPoints = 1;
}
else {
ParticipateInRewardPoints = 0;

}
if ($("#DirectDelivery").prop("checked") == true) {
DirectDelivery = 1;
}
else {
DirectDelivery = 0;

}

if ($("#UserSelectsDateTimeSlot").prop("checked") == true) {
UserSelectsDateTimeSlot = 1;
}
else {
UserSelectsDateTimeSlot = 0;

}


Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm, SchedulerBasedDelivery);
});
$(document).on('change', '#ParticipateInRewardPoints', function () {


var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = $("#VendorCountryID").attr("countryid");
var PriceStateID = $("#VendorPriceStateID").attr("stateid");
var PriceCityID = $("#VendorCityID").attr("cityid"); "";
var currency = $("#VendorCurrency").attr("currency")
var DeliveryCharges = "";
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = $("#VendorFeedListDeliveryLimitID").attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $("#VendorFeedListDeliveryTypeID").attr("feedlistdeliverytypeid");
var DeliveryRangeInKm = $("#VendorDeliveryRangeInKm").attr("deliveryrangeinkm");
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";

var SchedulerBasedDelivery = "0";

if ($("#SchedulerBasedDelivery").prop("checked") == true) {
SchedulerBasedDelivery = 1;
}
else {
SchedulerBasedDelivery = 0;
}

if ($("#OnlinePayment").prop("checked") == true) {
OnlinePayment = 1;
}
else {
OnlinePayment = 0;

}
if ($("#ParticipateInRewardPoints").prop("checked") == true) {
ParticipateInRewardPoints = 1;
}
else {
ParticipateInRewardPoints = 0;

}
if ($("#DirectDelivery").prop("checked") == true) {
DirectDelivery = 1;
}
else {
DirectDelivery = 0;

}

if ($("#UserSelectsDateTimeSlot").prop("checked") == true) {
UserSelectsDateTimeSlot = 1;
}
else {
UserSelectsDateTimeSlot = 0;

}


Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm, SchedulerBasedDelivery);
});
$(document).on('change', '#OnlinePayment', function () {

var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = $("#VendorCountryID").attr("countryid");
var PriceStateID = $("#VendorPriceStateID").attr("stateid");
var PriceCityID = $("#VendorCityID").attr("cityid"); "";
var currency = $("#VendorCurrency").attr("currency")
var DeliveryCharges = "";
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = $("#VendorFeedListDeliveryLimitID").attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $("#VendorFeedListDeliveryTypeID").attr("feedlistdeliverytypeid");
var DeliveryRangeInKm = $("#VendorDeliveryRangeInKm").attr("deliveryrangeinkm");
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";
var SchedulerBasedDelivery = "0";

if ($("#SchedulerBasedDelivery").prop("checked") == true) {
SchedulerBasedDelivery = 1;
}
else {
SchedulerBasedDelivery = 0;
}

if ($("#OnlinePayment").prop("checked") == true) {
OnlinePayment = 1;
}
else {
OnlinePayment = 0;

}
if ($("#ParticipateInRewardPoints").prop("checked") == true) {
ParticipateInRewardPoints = 1;
}
else {
ParticipateInRewardPoints = 0;

}
if ($("#DirectDelivery").prop("checked") == true) {
DirectDelivery = 1;
}
else {
DirectDelivery = 0;

}

if ($("#UserSelectsDateTimeSlot").prop("checked") == true) {
UserSelectsDateTimeSlot = 1;
}
else {
UserSelectsDateTimeSlot = 0;

}


Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm, SchedulerBasedDelivery);
});
$(document).on('change', '#DirectDelivery', function () {

var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = $("#VendorCountryID").attr("countryid");
var PriceStateID = $("#VendorPriceStateID").attr("stateid");
var PriceCityID = $("#VendorCityID").attr("cityid"); "";
var currency = $("#VendorCurrency").attr("currency")
var DeliveryCharges = "";
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = $("#VendorFeedListDeliveryLimitID").attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $("#VendorFeedListDeliveryTypeID").attr("feedlistdeliverytypeid");
var DeliveryRangeInKm = $("#VendorDeliveryRangeInKm").attr("deliveryrangeinkm");
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";
var SchedulerBasedDelivery = "0";

if ($("#SchedulerBasedDelivery").prop("checked") == true) {
SchedulerBasedDelivery = 1;
}
else {
SchedulerBasedDelivery = 0;
}

if ($("#OnlinePayment").prop("checked") == true) {
OnlinePayment = 1;
}
else {
OnlinePayment = 0;

}
if ($("#ParticipateInRewardPoints").prop("checked") == true) {
ParticipateInRewardPoints = 1;
}
else {
ParticipateInRewardPoints = 0;

}
if ($("#DirectDelivery").prop("checked") == true) {
DirectDelivery = 1;
}
else {
DirectDelivery = 0;

}

if ($("#UserSelectsDateTimeSlot").prop("checked") == true) {
UserSelectsDateTimeSlot = 1;
}
else {
UserSelectsDateTimeSlot = 0;

}
Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm, SchedulerBasedDelivery);
});

$(document).on('change', '#UserSelectsDateTimeSlot', function () {

var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = $("#VendorCountryID").attr("countryid");
var PriceStateID = $("#VendorPriceStateID").attr("stateid");
var PriceCityID = $("#VendorCityID").attr("cityid"); "";
var currency = $("#VendorCurrency").attr("currency")
var DeliveryCharges = "";
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = $("#VendorFeedListDeliveryLimitID").attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $("#VendorFeedListDeliveryTypeID").attr("feedlistdeliverytypeid");
var DeliveryRangeInKm = $("#VendorDeliveryRangeInKm").attr("deliveryrangeinkm");
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";
var SchedulerBasedDelivery = "0";
if ($("#SchedulerBasedDelivery").prop("checked") == true) {
SchedulerBasedDelivery = 1;
}
else {
SchedulerBasedDelivery = 0;
}

if ($("#OnlinePayment").prop("checked") == true) {
OnlinePayment = 1;
}
else {
OnlinePayment = 0;

}
if ($("#ParticipateInRewardPoints").prop("checked") == true) {
ParticipateInRewardPoints = 1;
}
else {
ParticipateInRewardPoints = 0;

}
if ($("#DirectDelivery").prop("checked") == true) {
DirectDelivery = 1;
}
else {
DirectDelivery = 0;

}

if ($("#UserSelectsDateTimeSlot").prop("checked") == true) {
UserSelectsDateTimeSlot = 1;
}
else {
UserSelectsDateTimeSlot = 0;

}


Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm, SchedulerBasedDelivery);
});


$(document).on('click', '.SaveDeliveryRangeInKm', function ()
{
var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = $("#VendorCountryID").attr("countryid");
var PriceStateID = $("#VendorPriceStateID").attr("stateid");
var PriceCityID = $("#VendorCityID").attr("cityid"); "";
var currency = $("#VendorCurrency").attr("currency")
var DeliveryCharges = "";
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = $("#VendorFeedListDeliveryLimitID").attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $("#VendorFeedListDeliveryTypeID").attr("feedlistdeliverytypeid");
var DeliveryRangeInKm = $("#DeliveryRangeInKmvaluse").val();
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";
var SchedulerBasedDelivery = "0";

if ($("#SchedulerBasedDelivery").prop("checked") == true) {
SchedulerBasedDelivery = 1;
}
else {
SchedulerBasedDelivery = 0;
}

if ($("#OnlinePayment").prop("checked") == true) {
OnlinePayment = 1;
}
else {
OnlinePayment = 0;

}
if ($("#ParticipateInRewardPoints").prop("checked") == true) {
ParticipateInRewardPoints = 1;
}
else {
ParticipateInRewardPoints = 0;

}
if ($("#DirectDelivery").prop("checked") == true) {
DirectDelivery = 1;
}
else {
DirectDelivery = 0;

}

if ($("#UserSelectsDateTimeSlot").prop("checked") == true) {
UserSelectsDateTimeSlot = 1;
}
else {
UserSelectsDateTimeSlot = 0;

}


Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm, SchedulerBasedDelivery);
});

$(document).on('click', '.VendorFeedListDeliveryLimitID', function () {
var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = $("#VendorCountryID").attr("countryid");
var PriceStateID = $("#VendorPriceStateID").attr("stateid");
var PriceCityID = $("#VendorCityID").attr("cityid"); "";
var currency = $("#VendorCurrency").attr("currency")
var DeliveryCharges = "";
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = $(this).attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $("#VendorFeedListDeliveryTypeID").attr("feedlistdeliverytypeid");
var DeliveryRangeInKm = $("#DeliveryRangeInKmvaluse").val();
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";
var SchedulerBasedDelivery = "0";

if ($("#SchedulerBasedDelivery").prop("checked") == true) {
SchedulerBasedDelivery = 1;
}
else {
SchedulerBasedDelivery = 0;
}

if ($("#OnlinePayment").prop("checked") == true) {
OnlinePayment = 1;
}
else {
OnlinePayment = 0;

}
if ($("#ParticipateInRewardPoints").prop("checked") == true) {
ParticipateInRewardPoints = 1;
}
else {
ParticipateInRewardPoints = 0;

}
if ($("#DirectDelivery").prop("checked") == true) {
DirectDelivery = 1;
}
else {
DirectDelivery = 0;

}

if ($("#UserSelectsDateTimeSlot").prop("checked") == true) {
UserSelectsDateTimeSlot = 1;
}
else {
UserSelectsDateTimeSlot = 0;

}


Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm, SchedulerBasedDelivery);
});
function Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm, SchedulerBasedDelivery)
{
var ShippingPartnerFeedChannelID = $(".VendorShippingPartnerFeedChannelID").attr("shippingpartnerfeedchannelid");
var CourierPartnerFeedChannelID = $(".VendorCourierPartnerFeedChannelID").attr("courierpartnerfeedchannelid");

$.ajax({
type: "Get",
url:"/Home/crm_insert_feed_listing_vendor_setttings",
data: { ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, PriceCountryID: PriceCountryID, PriceStateID: PriceStateID, PriceCityID: PriceCityID, currency: currency, DeliveryCharges: DeliveryCharges, ZeroDeliveryChargesOrderAmount: ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID: FeedListDeliveryLimitID, FeedListDeliveryTypeID: FeedListDeliveryTypeID, ParticipateInRewardPoints: ParticipateInRewardPoints, OnlinePayment: OnlinePayment, DirectDelivery: DirectDelivery, UserSelectsDateTimeSlot: UserSelectsDateTimeSlot, DeliveryRangeInKm: DeliveryRangeInKm, SchedulerBasedDelivery: SchedulerBasedDelivery, ShippingPartnerFeedChannelID: ShippingPartnerFeedChannelID, CourierPartnerFeedChannelID: CourierPartnerFeedChannelID },
success: function (response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Update Vendor Settings</div></div>'});

GetVendorSettings(VendorFeedChannelID);
}
});
}

function GetVendorSettings(VendorFeedChannelID )
{

$.ajax({
type: "Get",
url: "/Home/GetVendorSettings",
data: { VendorFeedChannelID: VendorFeedChannelID },
success: function (Response)
{
$(".VendorSettings").html(" ")
$(".VendorSettings").append(Response);
}
});
}

$(document).on("click", ".CheckOrderStatus", function ()
{
alert("Order Status Canceled");
});
$(document).on("click",".GetDeliverySlots",function ()
{
GetPickUpSlots();

});
$(document).on("click", ".Cartwishlist", function ()
{
var StockUnitID = $(this).attr("stockunitid");
$("#" + StockUnitID).addClass("checked");
Tagtypedata = "ProductID-" + StockUnitID + "-grapevine.work";
$.ajax({
url: "/Home/Insert_wishlist",
type: 'GET',
data: { Tagtypedata: Tagtypedata },
async: false,
success: function (response) {
var values = response;
 
}
});
GetCartItemsLines();
});
function GetPickUpSlots()
{
var SelectedDate = $("#SelectedDate").val();
if (SelectedDate == null || SelectedDate == undefined || SelectedDate == "")
{
alert("Please Select Delivery Date");
return false;
}
else
{
$.ajax({
type: "GET",
url: "/Home/GetTimeSlots",
data: { SelectedDate: SelectedDate },
async: false,
success: function (response) {
$(".TimeSlots").html(" ");
$.each(response, function (i)
{
$(".TimeSlots").append('<a href="#!" class="crbox fg1 left-align modal-close cr_iconleft">' +
'<input type="radio" name="a" value="' + response[i].TimeSlotID + '" class="Timeslotss" TimeDuration="' + response[i].FromPickup+"-"+response[i].ToPickup + '">' +
'<div class="cr_content paddingl35px">' + response[i].FromPickup+"-"+response[i].ToPickup + '</div></a>');

});
}
});

$("#picktime_order").modal("open");
}

}

$(document).on("click", ".SelectVariantforSaveForLater", function () {
var listingid = $(this).attr("listingid");
var varianttext = $(this).attr("varianttext");
var discounttext = $(this).attr("discounttext");
var vweight = $(this).attr("vweight");
var stockunitvariantid = $(this).attr("stockunitvariantid");
var stockunitid = $(this).attr("stockunitid");
var price = $(this).attr("price");
var discount = $(this).attr("discount");
var netprice = $(this).attr("netprice");
var taxes = $(this).attr("taxes");
var totalprice = $(this).attr("totalprice");
var currency = $(this).attr("currency");
var stockunitname = $(this).attr("stockunitname");
var varianttext = $(this).attr("varianttext");
var stockunitvariantmodel = $(this).attr("stockunitvariantmodel");
$("#DropDownTextsaveForLater-" + listingid).html(stockunitvariantmodel);
$("#DiscountText-" + listingid).html(discounttext);
$("#VarriantText-" + listingid).html(varianttext);
if (price == netprice) {
$("#saveforlaterOfferPrice-" + listingid).html(currency + " " + price);
}
else {
$("#TotalPriceSaveForLater-" + listingid).html(currency + " " + netprice);
$("#DiscountPrice-" + listingid).html(currency + " " + discount);
$("#cutpriceSaveforLater-" + listingid).html('<div class="strikethrough" dompx_prop="height" dompx_value="320"></div>');
}
$("#StockUnitNamesaveforlaters-" + listingid).html(stockunitname + "," + varianttext);
$("#AddItem-" + listingid).attr("listingid", listingid);
$("#AddItem-" + listingid).attr("stockunitvariantid", stockunitvariantid);
$("#AddItem-" + listingid).attr("stockunitid", stockunitid);
$("#AddItem-" + listingid).attr("price", price);
$("#AddItem-" + listingid).attr("discount", discount);
$("#AddItem-" + listingid).attr("netprice", netprice);
$("#AddItem-" + listingid).attr("taxes", taxes);
$("#AddItem-" + listingid).attr("netprice", totalprice);
$("#AddItem-" + listingid).attr("currency", currency);

$("#MinusItem-" + listingid).attr("listingid", listingid);
$("#MinusItem-" + listingid).attr("stockunitvariantid", stockunitvariantid);
$("#MinusItem-" + listingid).attr("stockunitid", stockunitid);
$("#MinusItem-" + listingid).attr("price", price);
$("#MinusItem-" + listingid).attr("discount", discount);
$("#MinusItem-" + listingid).attr("netprice", netprice);
$("#MinusItem-" + listingid).attr("taxes", taxes);
$("#MinusItem-" + listingid).attr("netprice", totalprice);
$("#MinusItem-" + listingid).attr("currency", currency);

$("#PlusItem-" + listingid).attr("listingid", listingid);
$("#PlusItem-" + listingid).attr("stockunitvariantid", stockunitvariantid);
$("#PlusItem-" + listingid).attr("stockunitid", stockunitid);
$("#PlusItem-" + listingid).attr("price", price);
$("#PlusItem-" + listingid).attr("discount", discount);
$("#PlusItem-" + listingid).attr("netprice", netprice);
$("#PlusItem-" + listingid).attr("taxes", taxes);
$("#PlusItem-" + listingid).attr("netprice", totalprice);
$("#PlusItem-" + listingid).attr("currency", currency);
});

$('document').ready(function ()
{
GetotalCartItemCounts();
});

function GetotalCartItemCounts()
{
$.ajax({
url: "/Home/GetCartItemcount",
type: 'GET',
data: {},
async: false,
success: function (response)
{
$(".ShopingCart_count").text(response);
$(".ShopingCart").attr("notification_count",response);


 
}
});
}

var pageID = 1;
$(document).on('click', '.ShopProducts', function ()
{
pageID = 1;
});

$(document).ready(function ()
{
$("#ShopListingItems").scroll(function (e) {
var windowheight = $("#ShopListingItems").height();
var documentheight = $(".GetShopItemHeight").height();
var scrolltop = $("#ShopListingItems").scrollTop();
var x = windowheight + scrolltop + 5;
var FeedListCategoryID = $("#homepageinputs").attr("feedlistcategoryid");
var SearchString = "";
var FeedListTopicID = $("#homepageinputs").attr("feedlisttopicid");
var TopicIDList = $("#homepageinputs").attr("feedlisttopicid");
var TagValueIDList = "";
var StockUnitIDList = "";
var ListingByFeedChannelID = "";
var feedlisttagvalueid = "";
$('.GetAllcheckedtagvalues').each(function ()
{
if ($(this).prop('checked') == true)
{
feedlisttagvalueid = $(this).attr("feedlisttagvalueid");
if (TagValueIDList == null || TagValueIDList == "" || TagValueIDList == undefined || TagValueIDList == 0)
{

TagValueIDList = feedlisttagvalueid;
}
else
{
TagValueIDList = TagValueIDList + ',' + feedlisttagvalueid;

}
}
});
if (TagValueIDList == null || TagValueIDList == undefined || TagValueIDList == "")
{
TagValueIDList=$("#homepageinputs").attr("feedlisttagvalueid");
}
var PageSize = "4";
if (x == documentheight || x > documentheight)
{
pageID = pageID + 1;
GetProdcts(FeedListCategoryID, SearchString, FeedListTopicID, TopicIDList, TagValueIDList, StockUnitIDList, ListingByFeedChannelID, pageID, PageSize);
}
})
});
function GetProdcts(FeedListCategoryID, SearchString, FeedListTopicID, TopicIDList, TagValueIDList, StockUnitIDList, ListingByFeedChannelID, pageID, PageSize)
{
var AddressID = $(".DefaultAddress").attr("contactaddressid");
if (AddressID == null || AddressID == undefined || AddressID =="")
{
AddressID = 0;
}
$.ajax({
type: "GET",
url: "/Home/GetShopProducts",
data: { FeedListCategoryID: FeedListCategoryID, SearchString: SearchString, FeedListTopicID: FeedListTopicID, TopicIDList: TopicIDList, TagValueIDList: TagValueIDList, StockUnitIDList: StockUnitIDList, ListingByFeedChannelID: ListingByFeedChannelID, pageID: pageID, PageSize: PageSize, AddressID: AddressID },
async: false,
success: function (response) {
if (response == "" || response == " ")
{

}
else {
$("#Search_Products").append(response);
}

}
})
}


$(document).on('click', '.selectedCategory',function()
{
var feedlisttopicid = $(this).attr("feedlisttopicid");
var feedlisttopic = $(this).attr("feedlisttopic");
$(".AddPrefereStoreCategory").html(feedlisttopic)
$(".AddPrefereStoreCategory").attr("feedlisttopicid",feedlisttopicid);
});
$(document).on('click', '.GetNearByStoreID', function () {
var pagename = $(this).attr("pagename");
var feedchannelid = $(this).attr("feedchannelid");
$(".SelectedNearByStore").html(pagename)
$(".SelectedNearByStore").attr("feedchannelid", feedchannelid);
});

$(document).on('click', '.SetDelStoredata', function ()
{ 
var ListFeedTopicID = $(this).attr("listfeedtopicid");
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var ListFeedCategoryID = $(this).attr("listfeedcategoryid");
$(".DeleteStore").attr("feedlisttopicid", ListFeedTopicID);
$(".DeleteStore").attr("feedchannelid", VendorFeedChannelID);
});

$(document).on('click', '.DeleteStore', function () {
var ActionType = "Delete";
var ListFeedCategoryID = "3";
var ListFeedTopicID = $(".DeleteStore").attr("feedlisttopicid");
var VendorFeedChannelID = $(".DeleteStore").attr("feedchannelid");
if (ListFeedTopicID == null || ListFeedTopicID == "" || ListFeedTopicID == undefined) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Category</div></div>' });
return false;
}
else if (VendorFeedChannelID == null || VendorFeedChannelID == "" || VendorFeedChannelID == undefined) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Store</div></div>' });
return false;
}
else {
insertUpdateCustomerStorePre(ActionType, ListFeedCategoryID, ListFeedTopicID, VendorFeedChannelID);
}
});

$(document).on('click', '.SaveStockPrefer', function ()
{
var ActionType = "Insert";
var ListFeedCategoryID = "3";
var ListFeedTopicID = $(".AddPrefereStoreCategory").attr("feedlisttopicid");
var VendorFeedChannelID = $(".SelectedNearByStore").attr("feedchannelid");
if (ListFeedTopicID == null || ListFeedTopicID == "" || ListFeedTopicID == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Category</div></div>' });
return false;
}
else if (VendorFeedChannelID == null || VendorFeedChannelID == "" || VendorFeedChannelID == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Store</div></div>' });
return false;
}
else
{
insertUpdateCustomerStorePre(ActionType, ListFeedCategoryID, ListFeedTopicID, VendorFeedChannelID);
}
});

function insertUpdateCustomerStorePre(ActionType, ListFeedCategoryID, ListFeedTopicID, VendorFeedChannelID)
{
$.ajax({
type: "GET",
url: "/Home/crm_insert_feed_listing_customer_store_preferences",
data: { ActionType: ActionType , ListFeedCategoryID: ListFeedCategoryID,ListFeedTopicID:ListFeedTopicID,VendorFeedChannelID:VendorFeedChannelID},
async: false,
success: function (response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Done</div></div>' });
GetCustomerPrefeStore();
}
})
}


$(document).on('click', '.GetAllPreferStored', function ()
{
GetCustomerPrefeStore();
});
function GetCustomerPrefeStore()
{
$.ajax({
type:"GET",
url:"/Home/GetPrefStore",
data:{},
async: false,
success: function (response)
{
$(".GetAllPreferedStore").html(" ");
$(".GetAllPreferedStore").append(response);
setTimeout(function () { dom_pxvalue(); },500)
}
})
}

$(document).on('click', '.EditStore', function ()
{
var listfeedcategoryid = $(this).attr("listfeedcategoryid");
var listfeedtopicid = $(this).attr("listfeedtopicid");
var name = $(this).attr("name");
var feedlisttopic = $(this).attr("feedlisttopic");
var vendorfeedchannelid = $(this).attr("vendorfeedchannelid");

$(".AddPrefereStoreCategory").html(feedlisttopic)
$(".AddPrefereStoreCategory").attr("feedlisttopicid", listfeedtopicid);

$(".SelectedNearByStore").html(name)
$(".SelectedNearByStore").attr("feedchannelid", vendorfeedchannelid);
$("#add_preferredstore").modal("open");

});





$(document).on('click', '.Savewarehouseweightunittype', function () {

var rowid = $('.SelectwarehouseUnits option:selected').val();
var Unit_id = $('.SelectwarehouseUnits option:selected').text();
$("#VendorWareHouseweighttype").attr("rowid", rowid);
$("#VendorWareHouseweighttype").html(Unit_id);

});

$(document).on('click', '.SelectAddresswarehouse', function () {

var rowid = $('.SelectwarehouseUnits option:selected').val();
var Unit_id = $('.SelectwarehouseUnits option:selected').text();
var addressstring = $(this).attr("addressstring");
var addressid = $(this).attr("addressid");
var contactaddresstype = $(this).attr("contactaddresstype");
$("#VendorWareHouseAddress").attr("addressid", addressid);
$("#VendorWareHoyseAddressType").html(contactaddresstype);
$("#ShopWareHouseAddress").html(contactaddresstype);
$("#ShopWareHouseAddress").attr("addressid", addressid);
});

$(document).on('click', '.GetAllVendorWareHouseAddress', function ()
{
crm_get_feed_Page_Addresses_For_WareHouse();

});
function crm_get_feed_Page_Addresses_For_WareHouse()
{
var PageFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
if (PageFeedChannelID == null || PageFeedChannelID == undefined || PageFeedChannelID=="")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Vendor</div></div>' });
return false;
}
else
{
$.ajax({
type: "GET",
url: "/Home/crm_get_feed_Page_Addresses",
data: { PageFeedChannelID: PageFeedChannelID },
async: false,
success: function (response)
{
$("#GetAllVendorAddress").html(" ");
$.each(response, function (i) {
$("#GetAllVendorAddress").append('<div class="col s12 white shadow_card upwardeffect_viewport" dompx_prop="margin-bottom,font-size" dompx_value="40,25.78" >' +
'<a href="#addresschangeoption' + response[i].ContactAddressId + '" class="row dropdown-trigger c_light_black pull-right waves-effect waves-circle waves-light-white"><i class="material-icons vam fz_inherit">more_vert</i></a>' +
'<ul id="addresschangeoption' + response[i].ContactAddressId + '" class="dropdown-content wfc">' +
'<li><a href="#!" class="d-flex alignv c_light_black " dompx_prop="font-size" dompx_value="25" AddressID="' + response[i].AddressID + '"><i class="material-icons mzero fz_inherit">edit</i> Edit</a></li>' +
'<li><a href="#!" class="d-flex alignv c_light_black " dompx_prop="font-size" dompx_value="25" AddressID="' + response[i].AddressID + '"><i class="material-icons mzero fz_inherit">delete</i> Delete</a></li>' +
'</ul>' +
'<div class="black-text SelectAddresswarehouse modal-close" dompx_prop="padding-top,padding-bottom" dompx_value="72,72" AddressString="' + response[i].AddressString + '" ContactAddressType="' + response[i].AddressName + '" AddressID="' + response[i].AddressID + '">' +
'<div class="f1p2em bold">' + response[i].AddressName + '<small class="mlr4px grey padding5px brds5px grey-text text-darken-1 lighten-4"></small></div>' +
'<div class="fz_inherit">' + response[i].AddressString + '</div></div></div>');
});
}
});
setTimeout(dom_pxvalue, 100);
$('.dropdown-trigger').dropdown();
}

 
}
$(document).on('click', '.SaveWarehouse', function ()
{
var ActionType = "Insert";
var FeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var AddressID = $("#VendorWareHouseAddress").attr("addressid");
var WarehouseName = $("#VendorWareHouseName").val();
var Currency = $("#VendorWareHouseCurrency").attr("currency");
var FeedListDeliveryLimitID = $("#VendorWarehouseDeliveryLimits").attr("feedlistdeliverylimitid");
var DeliveryRangeinKM = $("#VendorWareHouseDeliveryRange").val();
var PrimaryDelvieryTypeID = $("#VendorWareHouseDeliveyType").attr("feedlistdeliverytypeid");

var AverrageDeliveryWeight = $("#VendorWareHouseDeliveryWeight").attr("averagedeliveryweight");
var MaximumWieghtPerRoute = $("#VendorWarehouseDeliveryWeightPerRoute").attr("maximumweightperroute");
var WeightUnitID = $("#VendorWareHouseDeliveryWeight").attr("averagedeliveryweightid");
var SchedulerBasedDelivery=0;
var ShippingPartnerFeedChannelID = $(".warehouseShippingPartnerFeedChannelID").attr("shippingpartnerfeedchannelid");
var CourierPartnerFeedChannelID = $(".warehouseCourierPartnerFeedChannelID").attr("courierpartnerfeedchannelid");


if ($("#WareHouseSchedulerBasedDelivery").prop('checked',true))
{

SchedulerBasedDelivery=1;
}
if (FeedChannelID == null || FeedChannelID == undefined || FeedChannelID == "")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Vendor</div></div>' });
return false;
}
else if (AddressID == null || AddressID == undefined || AddressID == "")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Address</div></div>' });
return false;
}
else if (WarehouseName == null || WarehouseName == undefined || WarehouseName == "")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Ware House name</div></div>' });
return false;
}
else if (Currency == null || Currency == undefined || Currency == "")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Currency</div></div>' });
return false;
}
 
else
{
crm_insert_feed_listing_vendor_warehouse(ActionType, FeedChannelID, AddressID, WarehouseName, Currency, FeedListDeliveryLimitID, DeliveryRangeinKM, PrimaryDelvieryTypeID, AverrageDeliveryWeight, MaximumWieghtPerRoute, WeightUnitID, SchedulerBasedDelivery, ShippingPartnerFeedChannelID, CourierPartnerFeedChannelID);
}


 

});
$(document).on('click', '.DeleteWarhouse', function () {
var ActionType = "Delete";
var FeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var AddressID = "";
var WarehouseName = "";
var Currency = "";
var FeedListDeliveryLimitID = "";
var DeliveryRangeinKM = "";
var PrimaryDelvieryTypeID = "";
var AverrageDeliveryWeight = "";
var MaximumWieghtPerRoute = "";
var WeightUnitID = "";
var SchedulerBasedDelivery = "";
var ShippingPartnerFeedChannelID = "";
var CourierPartnerFeedChannelID = "";

crm_insert_feed_listing_vendor_warehouse(ActionType, FeedChannelID, AddressID, WarehouseName, Currency, FeedListDeliveryLimitID, DeliveryRangeinKM, PrimaryDelvieryTypeID, AverrageDeliveryWeight, MaximumWieghtPerRoute, WeightUnitID, SchedulerBasedDelivery, ShippingPartnerFeedChannelID, CourierPartnerFeedChannelID)
});
function crm_insert_feed_listing_vendor_warehouse(ActionType, FeedChannelID, AddressID, WarehouseName, Currency, FeedListDeliveryLimitID, DeliveryRangeinKM, PrimaryDelvieryTypeID, AverrageDeliveryWeight, MaximumWieghtPerRoute, WeightUnitID, SchedulerBasedDelivery, ShippingPartnerFeedChannelID, CourierPartnerFeedChannelID)
{
$.ajax({
type: "GET",
url: "/Home/crm_insert_feed_listing_vendor_warehouse",
data: { ActionType: ActionType, FeedChannelID: FeedChannelID, AddressID: AddressID, WarehouseName: WarehouseName, Currency: Currency, FeedListDeliveryLimitID: FeedListDeliveryLimitID, DeliveryRangeinKM: DeliveryRangeinKM, PrimaryDelvieryTypeID: PrimaryDelvieryTypeID, AverrageDeliveryWeight: AverrageDeliveryWeight, MaximumWieghtPerRoute: MaximumWieghtPerRoute, WeightUnitID: WeightUnitID, SchedulerBasedDelivery: SchedulerBasedDelivery,ShippingPartnerFeedChannelID:ShippingPartnerFeedChannelID,CourierPartnerFeedChannelID:CourierPartnerFeedChannelID },
async: false,
success: function (response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Done</div></div>' });
crm_Get_feed_listing_vendor_warehouse("Get",FeedChannelID);
}
})
}


$(document).on('click', '.Getallvendorwarehouse', function ()
{
var ActionType="Get";
var FeedChannelID=$("#SelectResponsePageGroup").attr("feedchannel_id");
var AddressID = $(this).attr("warehousestreetaddressid");
if (AddressID == "Oxyzen.WareHouseStreetAddressID"||AddressID==null||AddressID=="")
{
AddressID = "";
}

var WarehouseName="";
var Currency="";
var FeedListDeliveryLimitID="";
var DeliveryRangeinKM="";
var PrimaryDelvieryTypeID="";
var AverrageDeliveryWeight="";
var MaximumWieghtPerRoute = "";
var WeightUnitID = "";
crm_Get_feed_listing_vendor_warehouse(ActionType, FeedChannelID, AddressID, WarehouseName, Currency, FeedListDeliveryLimitID, DeliveryRangeinKM, PrimaryDelvieryTypeID, AverrageDeliveryWeight, MaximumWieghtPerRoute, WeightUnitID)
});

function crm_Get_feed_listing_vendor_warehouse(ActionType, FeedChannelID, AddressID, WarehouseName, Currency, FeedListDeliveryLimitID, DeliveryRangeinKM, PrimaryDelvieryTypeID, AverrageDeliveryWeight, MaximumWieghtPerRoute, WeightUnitID)
{
$.ajax({
type: "GET",
url: "/Home/crm_Get_feed_listing_vendor_warehouse",
data: { ActionType: ActionType, FeedChannelID: FeedChannelID, AddressID: AddressID, WarehouseName: WarehouseName, Currency: Currency, FeedListDeliveryLimitID: FeedListDeliveryLimitID, DeliveryRangeinKM: DeliveryRangeinKM, PrimaryDelvieryTypeID: PrimaryDelvieryTypeID, AverrageDeliveryWeight: AverrageDeliveryWeight, MaximumWieghtPerRoute: MaximumWieghtPerRoute, WeightUnitID: WeightUnitID },
async: false,
success: function (response)
{
$("#AllWareHouseAddress").html(" ");
$.each(response, function (i)
{
$("#AllWareHouseAddress").append('<div class="mb5px padding5px white">'+
'<div class="d-flex f15px alignv">'+
'<div class="fg1 bold SelectedWarehousename modal-close" WarehouseStreetAddressID="' + response[i].WarehouseStreetAddressID + '" WarehouseName="' + response[i].WarehouseName + '">' + response[i].WarehouseName + '</div>' +
'<a href="#!" class="box30px mw30px f17px circle point-flex waves-effect material-icons EditVendorVarehose"VendorFeedChannelID="' + response[i].VendorFeedChannelID + '" WarehouseStreetAddressID="' + response[i].WarehouseStreetAddressID + '">edit</a>' +
'<a href="#!" class="box30px mw30px f17px circle red-text point-flex waves-effect material-icons DeleteWarhouse"VendorFeedChannelID="' + response[i].VendorFeedChannelID + '" WarehouseStreetAddressID="' + response[i].WarehouseStreetAddressID + '">delete</a>' +
'</div>'+
'<div class="d-flex f14px alignv">'+
'<div class="fg1 text_ellipse2lines">' + response[i].AddressName + '</div>' +
'<div class="grey-text text-darken-1 ml5px"></div>'+
'</div></div>');
});

}
})
}
$(document).on('click', '.EditVendorVarehose', function ()
{
var ActionType = "Get";
var FeedChannelID = $(this).attr("vendorfeedchannelid");
var AddressID = $(this).attr("warehousestreetaddressid");
var WarehouseName = "";
var Currency = "";
var FeedListDeliveryLimitID = "";
var DeliveryRangeinKM = "";
var PrimaryDelvieryTypeID = "";
var AverrageDeliveryWeight = "";
var MaximumWieghtPerRoute = "";
var WeightUnitID = "";

$.ajax({
type: "GET",
url: "/Home/crm_Get_feed_listing_vendor_warehousePartial",
data: { ActionType: ActionType, FeedChannelID: FeedChannelID, AddressID: AddressID, WarehouseName: WarehouseName, Currency: Currency, FeedListDeliveryLimitID: FeedListDeliveryLimitID, DeliveryRangeinKM: DeliveryRangeinKM, PrimaryDelvieryTypeID: PrimaryDelvieryTypeID, AverrageDeliveryWeight: AverrageDeliveryWeight, MaximumWieghtPerRoute: MaximumWieghtPerRoute, WeightUnitID: WeightUnitID },
async: false,
success: function (response)
{
$(".EditWarehousePartialPages").html(" ");
$(".EditWarehousePartialPages").append(response);
}
});
$("#mywarehouse_details").modal("open");
});

$(document).on('click', '.EditVendorVarehose', function () {
var ActionType = "Get";
var FeedChannelID = $(this).attr("vendorfeedchannelid");
var AddressID = $(this).attr("warehousestreetaddressid");
var WarehouseName = "";
var Currency = "";
var FeedListDeliveryLimitID = "";
var DeliveryRangeinKM = "";
var PrimaryDelvieryTypeID = "";
var AverrageDeliveryWeight = "";
var MaximumWieghtPerRoute = "";
var WeightUnitID = "";

$.ajax({
type: "GET",
url: "/Home/crm_Get_feed_listing_vendor_warehousePartial",
data: { ActionType: ActionType, FeedChannelID: FeedChannelID, AddressID: AddressID, WarehouseName: WarehouseName, Currency: Currency, FeedListDeliveryLimitID: FeedListDeliveryLimitID, DeliveryRangeinKM: DeliveryRangeinKM, PrimaryDelvieryTypeID: PrimaryDelvieryTypeID, AverrageDeliveryWeight: AverrageDeliveryWeight, MaximumWieghtPerRoute: MaximumWieghtPerRoute, WeightUnitID: WeightUnitID },
async: false,
success: function (response) {
$(".EditWarehousePartialPages").html(" ");
$(".EditWarehousePartialPages").append(response);
}
});
$("#mywarehouse_details").modal("open");
});
$(document).on('click', '.AddWareHouse', function ()
{
var ActionType = "Get";
var FeedChannelID = ""
var AddressID = "";
var WarehouseName = "";
var Currency = "";
var FeedListDeliveryLimitID = "";
var DeliveryRangeinKM = "";
var PrimaryDelvieryTypeID = "";
var AverrageDeliveryWeight = "";
var MaximumWieghtPerRoute = "";
var WeightUnitID = "";
$.ajax({
type: "GET",
url: "/Home/crm_Get_feed_listing_vendor_warehousePartial",
data: { ActionType: ActionType, FeedChannelID: FeedChannelID, AddressID: AddressID, WarehouseName: WarehouseName, Currency: Currency, FeedListDeliveryLimitID: FeedListDeliveryLimitID, DeliveryRangeinKM: DeliveryRangeinKM, PrimaryDelvieryTypeID: PrimaryDelvieryTypeID, AverrageDeliveryWeight: AverrageDeliveryWeight, MaximumWieghtPerRoute: MaximumWieghtPerRoute, WeightUnitID: WeightUnitID },
async: false,
success: function (response) {
$(".EditWarehousePartialPages").html(" ");
$(".EditWarehousePartialPages").append(response);
}
});
$("#mywarehouse_details").modal("open");
});



$(document).on('click', '.GetAllTagValuesforVarriant', function ()
{
var listingid = $(this).attr("listingid");
var stockunitid = $("#AddItem-"+listingid).attr("stockunitid");
var stockunitvariantid = $("#AddItem-"+listingid).attr("stockunitvariantid");
$.ajax({
type: "GET",
url: "/Home/crm_get_feed_stockunit_Variant",
data: { StockUnitID: stockunitid, StockUnitVariantID: stockunitvariantid },
async: false,
success: function (response) {
$(".allTagValues").html(" ");
$.each(response, function (i) {
$(".allTagValues").append('<div class="chip">' + response[i].FeedListTagValue + '</div>');
});

}
});
$("#ProductTagValuese").modal("open");
});

$(document).on('click', '.GetAllTagValuesforVarriant', function ()
{
var listingid = $(this).attr("listingid");
var stockunitid = $("#PlusItem-" + listingid).attr("stockunitid");
var stockunitvariantid = $("#PlusItem-" + listingid).attr("stockunitvariantid");

$.ajax({
type: "GET",
url: "/Home/crm_get_feed_stockunit_Variant",
data: { StockUnitID: stockunitid, StockUnitVariantID: stockunitvariantid },
async: false,
success: function (response) {
$(".allTagValues").html(" ");
$.each(response, function (i) {
$(".allTagValues").append('<div class="chip">' + response[i].FeedListTagValue + '</div>');
});
}
})
$("#ProductTagValuese").modal("open");
});
$(document).on('click', '.SaveVendorDeliveryChargesWithDeliveryType', function ()
{
var FromType = $(this).attr("fromwarehouse");
var ActionType = $(this).attr("actiontype");
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var DeliveryTypeID = $('.SelectedDeliveryTypes option:selected').val();
var Currency = "INR";
var OrderAmountPlus = $("#DeliveryAmountsPlus").val();
var DeliveryCharges = $("#DeliveryChargesPlus").val();
var WarehouseStreetAddressID = 0;

if(FromType == null || FromType == undefined || FromType == "")
{

WarehouseStreetAddressID = 0;
}
else
{
WarehouseStreetAddressID = $("#VendorWareHouseAddress").attr("addressid");

if (WarehouseStreetAddressID == null || WarehouseStreetAddressID == "" || WarehouseStreetAddressID == undefined)
{
WarehouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");

}

 
}



if (WarehouseStreetAddressID == null || WarehouseStreetAddressID == undefined || WarehouseStreetAddressID=="")
{
WarehouseStreetAddressID = 0;
}

if (VendorFeedChannelID == null || VendorFeedChannelID == "" || VendorFeedChannelID == "")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Vendor</div></div>' });
}
else if (DeliveryTypeID == null || DeliveryTypeID == "" || DeliveryTypeID == "")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Delivery Type </div></div>' });
}
else if (OrderAmountPlus == null || OrderAmountPlus == "" || OrderAmountPlus == "")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Amount</div></div>' });
}
else if (DeliveryCharges == null || DeliveryCharges == "" || DeliveryCharges == "")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please EnterCharges</div></div>' });
}
else
{
crm_insert_feed_Listing_vendor_warehouse_Deliverycharges(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, Currency, OrderAmountPlus, DeliveryCharges);
}
});

$(document).on('click', '.DeleteVendorDeliveryChargesWithDeliveryType', function ()
{
var ActionType = $(this).attr("actiontype");
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var DeliveryTypeID = $(this).attr("deliverytypeid");
var Currency = $(this).attr("currency");
var OrderAmountPlus = $(this).attr("orderamountplus");
var DeliveryCharges = $(this).attr("deliverycharges");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
crm_insert_feed_Listing_vendor_warehouse_Deliverycharges(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, Currency, OrderAmountPlus, DeliveryCharges);
});
function crm_insert_feed_Listing_vendor_warehouse_Deliverycharges(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, Currency, OrderAmountPlus, DeliveryCharges)
{
$.ajax({
type: "GET",
url:"/Home/crm_insert_feed_Listing_vendor_warehouse_Deliverycharges",
data: { ActionType:ActionType,VendorFeedChannelID:VendorFeedChannelID,WarehouseStreetAddressID:WarehouseStreetAddressID,DeliveryTypeID:DeliveryTypeID,Currency:Currency,OrderAmountPlus:OrderAmountPlus,DeliveryCharges:DeliveryCharges},
async: false,
success: function (response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Done</div></div>' });
Get_crm_insert_feed_Listing_vendor_warehouse_Deliverycharges("Get", VendorFeedChannelID, WarehouseStreetAddressID, "0", Currency, "0", "0");
}
})
}

$(document).on('click', '.VendorSettingsAddButton', function ()
{
$(".VendorSettingDeliveryChargesinput").removeClass("disabled-content");
$(".RemoveClassVendorSettings").removeClass("hide");
$(".VendorSettingsAddButton").addClass("hide");
});

$(document).on('click','.GetDeliveryChargesDetails', function ()
{
var ActionType = "Get";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var WarehouseStreetAddressID = "0";
var DeliveryTypeID = "0";
var Currency="INR";
var OrderAmountPlus="";
var DeliveryCharges = "";
if (VendorFeedChannelID == null || VendorFeedChannelID == "" || VendorFeedChannelID == undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Vendor</div></div>' });
return false;
}
else
{
Get_crm_insert_feed_Listing_vendor_warehouse_Deliverycharges(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, Currency, OrderAmountPlus, DeliveryCharges);
}
});
$(document).on('click', '.GetDeliveryChargesForWarehouse', function ()
{
var ActionType = "Get";
var VendorFeedChannelID=$("#SelectResponsePageGroup").attr("feedchannel_id");
var DeliveryTypeID = "0";
var Currency = "INR";
var OrderAmountPlus = 0;
var DeliveryCharges = 0;
 
var WarehouseStreetAddressID = $("#VendorWareHouseAddress").attr("addressid");
if (WarehouseStreetAddressID == null || WarehouseStreetAddressID == undefined || WarehouseStreetAddressID == "")
{
 WarehouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
}



$(".SaveVendorDeliveryChargesWithDeliveryType").attr("fromwarehouse","1");
Get_crm_insert_feed_Listing_vendor_warehouse_Deliverycharges(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, Currency, OrderAmountPlus, DeliveryCharges);
});



function Get_crm_insert_feed_Listing_vendor_warehouse_Deliverycharges(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, Currency, OrderAmountPlus, DeliveryCharges)
{
$.ajax({
type: "GET",
url: "/Home/Get_crm_insert_feed_Listing_vendor_warehouse_Deliverycharges",
data: { ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, WarehouseStreetAddressID: WarehouseStreetAddressID, DeliveryTypeID: DeliveryTypeID, Currency: Currency, OrderAmountPlus: OrderAmountPlus, DeliveryCharges: DeliveryCharges },
async: false,
success: function (response) {
$(".DeliveryChargesList").html(" ");
$.each(response, function (i) {
$(".DeliveryChargesList").append('<div class="d-flex alignv">' +
'<div class="fg1">' + response[i].Currency_Prefix + response[i].OrderAmountPlus + '</div>' +
'<div class="">' + response[i].Currency_Prefix + response[i].DeliveryCharges + '</div><a href="#!" class="box30px mw30px ml5px f17px circle red-text point-flex waves-effect material-icons DeleteVendorDeliveryChargesWithDeliveryType" ActionType="delete" VendorFeedChannelID="' + response[i].VendorFeedChannelID + '" WarehouseStreetAddressID="' + response[i].WarehouseStreetAddressID + '" DeliveryTypeID="' + response[i].DeliveryTypeID + '" Currency="' + response[i].Currency + '" OrderAmountPlus="' + response[i].OrderAmountPlus + '" DeliveryCharges="' + response[i].DeliveryCharges + '" >delete</a>' +
'</div>');
});

}
})
}

$(document).on('click', '.OpenBrandPop', function ()
{
var WarehouseStreetAddressID=$(".Getallvendorwarehouse").attr("warehousestreetaddressid");
var ListingTopicID=$(this).attr("feedlistparenttopicid");
var VendorFeedChanelID=$("#SelectResponsePageGroup").attr("feedchannel_id");

var DiscountType = 0;
var Discount = 0;
var DeliveryPeriodID = 0;
var DelivryPeriod = 0;
var ActionType = "Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = "";
var PriceStateID = "";
var PriceCityID = "";
var currency = "INR";
var DeliveryCharges = $("#VendorDeliveryCharges").val();;
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = "";
var FeedListDeliveryTypeID = "";
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";
var DeliveryRangeInKm = "";
var SchedulerBasedDelivery = "";
$.ajax({
type: "GET",
url:"/Home/crm_Get_feed_ListingingOptedTopics",
data:{FeedChannelD: VendorFeedChanelID, ListingTopicID: ListingTopicID, WareHouseStreetAddressID:WarehouseStreetAddressID},
async: false,
success: function (response)
{
if (response.length > 0)
{

}
else
{
if (WarehouseStreetAddressID==""||WarehouseStreetAddressID==null||WarehouseStreetAddressID==undefined)
{
WarehouseStreetAddressID = 0;
}
if (WarehouseStreetAddressID > 0)
{
$.ajax({
type: "GET",
url: "/Home/crm_Get_feed_listing_vendor_warehouse",
data: { ActionType: "Get", FeedChannelID: VendorFeedChannelID, AddressID: WarehouseStreetAddressID, WarehouseName: "", Currency: "INR", FeedListDeliveryLimitID: "", DeliveryRangeinKM: "", PrimaryDelvieryTypeID: "", AverrageDeliveryWeight: "", MaximumWieghtPerRoute: "", WeightUnitID: "" },
async: false,
success: function (response)
{
MaximumWeightPerRoute = response[0].MaximumWeightPerRoute;
DeliveryRangeinKM = response[0].DeliveryRangeinKM;
FeedListDeliveryLimitID = response[0].FeedListDeliveryLimitID;
SchedulerBasedDelivery = response[0].SchedulerBasedDelivery;
crm_insert_feed_ListingingOptedTopics(ActionType, VendorFeedChannelID, ListingTopicID, DiscountType, currency, Discount, DeliveryPeriodID, DelivryPeriod, FeedListDeliveryLimitID, FeedListDeliveryTypeID, DeliveryRangeInKm, SchedulerBasedDelivery)
}
})
}
else {
$.ajax({
type: "GET",
url: "/Home/GetVendorSettingsForJson",
data: { VendorFeedChannelID: VendorFeedChannelID },
async: false,
success: function (response) {
PriceCountryID = response.CountryID;
PriceStateID = response.StateID;
PriceCityID = response.CityID;
currency = response.currency;
ZeroDeliveryChargesOrderAmount = response.ZeroDeliveryChargesOrderAmount;
FeedListDeliveryLimitID = response.FeedListDeliveryLimitID;
FeedListDeliveryTypeID = response.FeedListDeliveryTypeID;
ParticipateInRewardPoints = response.ParticipateInRewardPoints;
OnlinePayment = response.OnlinePayment;
DirectDelivery = response.DirectDelivery;
UserSelectsDateTimeSlot = response.UserSelectsDateTimeSlot;
DeliveryRangeInKm = response.DeliveryRangeInKm;
SchedulerBasedDelivery = response.SchedulerBasedDelivery;
if (response.length > 0) {
crm_insert_feed_ListingingOptedTopics(ActionType, VendorFeedChannelID, ListingTopicID, DiscountType, currency, Discount, DeliveryPeriodID, DelivryPeriod, FeedListDeliveryLimitID, FeedListDeliveryTypeID, DeliveryRangeInKm, SchedulerBasedDelivery)
}
else {
crm_insert_feed_ListingingOptedTopics(ActionType, VendorFeedChannelID, ListingTopicID, DiscountType, currency, Discount, DeliveryPeriodID, DelivryPeriod, FeedListDeliveryLimitID, FeedListDeliveryTypeID, DeliveryRangeInKm, SchedulerBasedDelivery)
}
}
});
}


}
}
}) 
});

$(document).on('click', '.GetAllDeliveryResource', function ()
{
var dateString = " ";
var ActionType = "Get";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var WarehouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
var DeliveryTypeID = $('.DeliveryResourceDeliveryType option:selected').val();
var DeliveryRouteID = "0";
var DeliveriesPerRoute = $("#DeliveryResourceDeliveries").val();
$.ajax({
type: "GET",
url: "/Home/GetTimeSlots",
data: { SelectedDate: dateString },
async: false,
success: function (response)
{
$(".DeliveryResourceTimeSlots").html(" ");
$.each(response, function (i)
{
$(".DeliveryResourceTimeSlots").append('<option value="' + response[i].TimeSlotID + '">' + response[i].FromPickup + "-" + response[i].ToPickup + '</option>');


});
}
});

Getcrm_insert_feed_Listing_vendor_warehouse_Delivery_Resources(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID, DeliveriesPerRoute)
});


$(document).on('click', '.AddButtonDeliveryResource', function ()
{
$(".SaveDeliveryResource").removeClass("hide");
$(".DiscardDeliveryResource").removeClass("hide");
$(".AddButtonDeliveryResource").addClass("hide");
});

$(document).on('click', '.SaveDeliveryResource', function ()
{
var ActionType="Insert";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var WarehouseStreetAddressID=$(".Getallvendorwarehouse").attr("warehousestreetaddressid");
var DeliveryTypeID = $('.DeliveryResourceDeliveryType option:selected').val(); 
var DeliveryRouteID = "0";
var DeliveriesPerRoute = $("#DeliveryResourceDeliveries").val();
var DeliveryTimeSlotID = $('.DeliveryResourceTimeSlots option:selected').val();
crm_insert_feed_Listing_vendor_warehouse_Delivery_Resources(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID, DeliveriesPerRoute, DeliveryTimeSlotID)

});

$(document).on('click', '.DeleteDeliveryResource', function () {
var ActionType = "delete";
var VendorFeedChannelID = $(this).attr("vendorfeedchannelid");
var WarehouseStreetAddressID = $(this).attr("warehousestreetaddressid");
var DeliveryTypeID = $(this).attr("feedlistdeliverytypeid");
var DeliveryRouteID = $(this).attr("deliveryrouteid");
var DeliveriesPerRoute = $(this).attr("deliveriesperroute");
var DeliveryTimeSlotID = $(this).attr("deliverytimeslotid");
crm_insert_feed_Listing_vendor_warehouse_Delivery_Resources(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID, DeliveriesPerRoute, DeliveryTimeSlotID)
});

function crm_insert_feed_Listing_vendor_warehouse_Delivery_Resources(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID, DeliveriesPerRoute, DeliveryTimeSlotID)
{
$.ajax({
type: "GET",
url: "/Home/crm_insert_feed_Listing_vendor_warehouse_Delivery_Resources",
data: { ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, WarehouseStreetAddressID: WarehouseStreetAddressID, DeliveryTypeID: DeliveryTypeID, DeliveryRouteID: DeliveryRouteID, DeliveriesPerRoute: DeliveriesPerRoute, DeliveryTimeSlotID: DeliveryTimeSlotID },
async: false,
success: function (response) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Done</div></div>' });
Getcrm_insert_feed_Listing_vendor_warehouse_Delivery_Resources("Get", VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, "", "","")

}
})

}




$(document).on('change', '.DeliveryResourceDeliveryType', function ()
{
var ActionType = "Get";
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var WarehouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
var DeliveryTypeID = $('.DeliveryResourceDeliveryType option:selected').val();
var DeliveryRouteID = "0";
var DeliveriesPerRoute = $("#DeliveryResourceDeliveries").val();
var DeliveryTimeSlotID = $('.DeliveryResourceTimeSlots option:selected').val();
Getcrm_insert_feed_Listing_vendor_warehouse_Delivery_Resources(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID, DeliveriesPerRoute, DeliveryTimeSlotID)
});

function Getcrm_insert_feed_Listing_vendor_warehouse_Delivery_Resources(ActionType, VendorFeedChannelID, WarehouseStreetAddressID, DeliveryTypeID, DeliveryRouteID, DeliveriesPerRoute, DeliveryTimeSlotID)
{
$.ajax({
type: "GET",
url: "/Home/Getcrm_insert_feed_Listing_vendor_warehouse_Delivery_Resources",
data: { ActionType: ActionType, VendorFeedChannelID: VendorFeedChannelID, WarehouseStreetAddressID: WarehouseStreetAddressID, DeliveryTypeID: DeliveryTypeID, DeliveryRouteID: DeliveryRouteID, DeliveriesPerRoute: DeliveriesPerRoute, DeliveryTimeSlotID: DeliveryTimeSlotID },
async: false,
success: function (response)
{
$(".AllDeliveryResourceSlots").html(" ");
$.each(response, function (i)
{
$(".AllDeliveryResourceSlots").append('<div class="d-flex alignv">' +
'<div class="fg1">' + response[i].FromTime + "-" + response[i].ToTime + '</div>' +
'<div class="">' + response[i].DeliveriesPerRoute + '</div><a href="#!" class="box30px mw30px ml5px f17px circle red-text point-flex waves-effect material-icons DeleteDeliveryResource"VendorFeedChannelID="' + response[i].VendorFeedChannelID + '" WarehouseStreetAddressID="' + response[i].WarehouseStreetAddressID + '" FeedListDeliveryTypeID="' + response[i].FeedListDeliveryTypeID + '" DeliveryRouteID="' + response[i].DeliveryRouteID + '" DeliveryTimeSlotID="' + response[i].DeliveryTimeSlotID + '" DeliveriesPerRoute="' + response[i].DeliveriesPerRoute + '">delete</a>' +
'</div>');
});
}
})
}
$(document).on('click', '.DeliveryOptionDetails', function ()
{
$("#Delivery_Options_details").modal("open");
});


$(document).on('click', '.GetDeliveryOptionItems', function ()
{
 
var ListingOrderID=$(this).attr("listingorderid");
var OptionID = $(this).attr("optionid");
var DeliveryID = $(this).attr("deliveryid");

$.ajax({
type: "GET",
url: "/Home/Get_Delivery_Option_Items",
data: { ListingOrderID: ListingOrderID, OptionID: OptionID, DeliveryID: DeliveryID },
async: false,
success: function (response)
{
$(".GetDeliveryOptionItemsDetails").html(" ");
$(".GetDeliveryOptionItemsDetails").append(response);
 
}
});
});
$(document).on('click', '.GetVendorItems', function ()
{
var ListingOrderID = $(this).attr("listingorderid");
var OptionID = $(this).attr("optionid");
var DeliveryID = $(this).attr("deliveryid");
var count = $(this).attr("count");
$.ajax({
type: "GET",
url: "/Home/Get_Delivery_Option_Items",
data: { ListingOrderID: ListingOrderID, OptionID: OptionID, DeliveryID: DeliveryID },
async: false,
success: function (response) {
$(".GetDeliveryOptionItemsDetails").html(" ");
$(".GetDeliveryOptionItemsDetails").append(response);
}
});
$("#shipmenttitle").html(" ");
$("#PrintPickList").removeClass("hide"); 
$("#shipmenttitle").html("Shipment"+" "+ count +"-"+ "Items");
$("#GetDeliveryOptionItems").modal("open");
});




$(document).on('click', '.GetDeliveryOptionTimeSlots', function ()
{

var ListingOrderID = $(this).attr("listingorderid");
var OptionID = $(this).attr("optionid");
var DeliveryID = $(this).attr("deliveryid");

$.ajax({
type: "GET",
url: "/Home/Get_TimeSlots_delivery_options",
data: { ListingOrderID: ListingOrderID, OptionID: OptionID, DeliveryID: DeliveryID },
async: false,
success: function (response) {
$(".TimeSlots").html(" ");
$(".TimeSlots").append(response);

}
});

});


$(document).on('click', '.selectedTimeSlotsValues', function () {

var timeslotid = $(this).attr("timeslotid");
var formatdeliverydate = $(this).attr("formatdeliverydate");
var deliverydate = $(this).attr("deliverydate");
var timeslotstring = $(this).attr("timeslotstring");
$(".SelectedDateTimeSlots").html(formatdeliverydate + "," + timeslotstring);

$(".SelectedDateTimeSlots").attr("timeslotid", timeslotid);
$(".SelectedDateTimeSlots").attr("deliverydate", deliverydate);
});

$(document).on('click', '.GetAllDeliveryOptionValues', function ()
{

var total = $(this).attr("total");

var deliverycharges = 0;

$('.GetAllDeliveryOptionValues').each(function ()
{
deliverycharges = parseFloat(deliverycharges) + parseFloat($(this).attr("deliverycharges"));

});
total = parseFloat(deliverycharges) + parseFloat(total);

$(".FinalTotalValues").html(total);
});


$(document).on('click', '.GetOrderStatus', function () {


$.ajax({
type: "GET",
url: "/Home/Get_Order_Status",
data: {},
async: false,
success: function (response)
{
$(".AllOrderStatus").html(" ");
$.each(response, function (i) {
$(".AllOrderStatus").append('<a href="#!" class="cr_toggle d-flex alignv borderbottom1pxed c_black f17px bold padding10px">'+
'<input type="checkbox" class="cr_input AllCheckedstaus" OrderStatus="' + response[i].OrderStatus + '" OrderStatusID="' + response[i].OrderStatusID + '">' +
'<i class="mw30px cr_default"><span class="fa fa-square-o vam grey-text f25px"></span> </i>'+
'<i class="mw30px cr_active"><span class="fa fa-check-square-o vam blue-text f25px"></span> </i>'+
'<div class="fg1 ml10px">' + response[i].OrderStatus + '</div></a>');
 
});

}
});

});

$(document).on("click",".OrderStatusFilter", function ()
{
var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var RWACHSGrouping = "0";
var OrderStatusIDlist = "";
var OrderStatusID = "";
var RWASocietyIDList = "";
var RWASociety="";

$('.AllCheckedstaus').each(function ()
{
if ($(this).prop('checked') == true)
{
OrderStatusID = $(this).attr("orderstatusid");
if (OrderStatusIDlist == null || OrderStatusIDlist == "" || OrderStatusIDlist == undefined || OrderStatusIDlist == 0)
{

OrderStatusIDlist = OrderStatusID + ',';
}
else
{
OrderStatusIDlist = OrderStatusIDlist + OrderStatusID + ',';

}
}
});
$('.GetAllSocietyId').each(function ()
{
if ($(this).prop('checked') == true)
{
RWASociety=$(this).attr("chsrwaid");
if (RWASocietyIDList == null || RWASocietyIDList == "" || RWASocietyIDList == undefined || RWASocietyIDList == 0)
{
RWASocietyIDList = RWASociety + ',';
}
else
{
RWASocietyIDList = RWASocietyIDList + RWASociety + ',';
}
}
});


GetAllVendorOrders(ListingByFeedChannelID, RWASocietyIDList, OrderStatusIDlist, RWACHSGrouping);
});

$(document).on('click', '.GetVendorTransactions', function ()
{
var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var WareHosueAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");

if (WareHosueAddressID==null||WareHosueAddressID==undefined||WareHosueAddressID=="")
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Warehouse</div></div>' });
return false;
}
else if (ListingByFeedChannelID == null || ListingByFeedChannelID == undefined || ListingByFeedChannelID == "")
{
 M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Vendor</div></div>' });
return false;
}
else
{
$.ajax({
url: "/Home/GetVendorTransactions",
data:{ListingByFeedChannelID:ListingByFeedChannelID,WareHosueAddressID:WareHosueAddressID },
success: function (Response) {
$(".ShopVendorTransactions").html(" ")
$(".ShopVendorTransactions").append(Response);
}
});
}
});


$(document).on('click', '.selectShippingPartner', function () {
var ActionType = "Insert"; 
$(".VendorShippingPartnerFeedChannelID").attr("shippingpartnerfeedchannelid", $(this).attr("feedchannel_id"))
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = $("#VendorCountryID").attr("countryid");
var PriceStateID = $("#VendorPriceStateID").attr("stateid");
var PriceCityID = $("#VendorCityID").attr("cityid"); "";
var currency = $("#VendorCurrency").attr("currency")
var DeliveryCharges = "";
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = $("#VendorFeedListDeliveryLimitID").attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $("#VendorFeedListDeliveryTypeID").attr("feedlistdeliverytypeid");
var DeliveryRangeInKm = $("#VendorDeliveryRangeInKm").attr("deliveryrangeinkm");
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";

var SchedulerBasedDelivery = "0";

if ($("#SchedulerBasedDelivery").prop("checked") == true) {
SchedulerBasedDelivery = 1;
}
else {
SchedulerBasedDelivery = 0;
}

if ($("#OnlinePayment").prop("checked") == true) {
OnlinePayment = 1;
}
else {
OnlinePayment = 0;

}
if ($("#ParticipateInRewardPoints").prop("checked") == true) {
ParticipateInRewardPoints = 1;
}
else {
ParticipateInRewardPoints = 0;

}
if ($("#DirectDelivery").prop("checked") == true) {
DirectDelivery = 1;
}
else {
DirectDelivery = 0;

}

if ($("#UserSelectsDateTimeSlot").prop("checked") == true) {
UserSelectsDateTimeSlot = 1;
}
else
{
UserSelectsDateTimeSlot = 0;

}
Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm, SchedulerBasedDelivery);
});

$(document).on('click', '.selectCorierPartner', function () {
var ActionType = "Insert";
$(".VendorCourierPartnerFeedChannelID").attr("courierpartnerfeedchannelid", $(this).attr("feedchannel_id"))
var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
var PriceCountryID = $("#VendorCountryID").attr("countryid");
var PriceStateID = $("#VendorPriceStateID").attr("stateid");
var PriceCityID = $("#VendorCityID").attr("cityid"); "";
var currency = $("#VendorCurrency").attr("currency")
var DeliveryCharges = "";
var ZeroDeliveryChargesOrderAmount = "";
var FeedListDeliveryLimitID = $("#VendorFeedListDeliveryLimitID").attr("feedlistdeliverylimitid");
var FeedListDeliveryTypeID = $("#VendorFeedListDeliveryTypeID").attr("feedlistdeliverytypeid");
var DeliveryRangeInKm = $("#VendorDeliveryRangeInKm").attr("deliveryrangeinkm");
var ParticipateInRewardPoints = "";
var OnlinePayment = "";
var DirectDelivery = "";
var UserSelectsDateTimeSlot = "";

var SchedulerBasedDelivery = "0";

if ($("#SchedulerBasedDelivery").prop("checked") == true) {
SchedulerBasedDelivery = 1;
}
else {
SchedulerBasedDelivery = 0;
}

if ($("#OnlinePayment").prop("checked") == true) {
OnlinePayment = 1;
}
else {
OnlinePayment = 0;

}
if ($("#ParticipateInRewardPoints").prop("checked") == true) {
ParticipateInRewardPoints = 1;
}
else {
ParticipateInRewardPoints = 0;

}
if ($("#DirectDelivery").prop("checked") == true) {
DirectDelivery = 1;
}
else {
DirectDelivery = 0;

}

if ($("#UserSelectsDateTimeSlot").prop("checked") == true) {
UserSelectsDateTimeSlot = 1;
}
else {
UserSelectsDateTimeSlot = 0;

}


Update_listing_vendor_setttings(ActionType, VendorFeedChannelID, PriceCountryID, PriceStateID, PriceCityID, currency, DeliveryCharges, ZeroDeliveryChargesOrderAmount, FeedListDeliveryLimitID, FeedListDeliveryTypeID, ParticipateInRewardPoints, OnlinePayment, DirectDelivery, UserSelectsDateTimeSlot, DeliveryRangeInKm, SchedulerBasedDelivery);
});

$(document).on('click', '.SharewithFriends', function ()
{
var ListingOrderID=$(this).attr("listingorderid");
$.ajax({
url:"/workplace/ShareWithFriends",
type:'GET',
data:{ListingOrderID:ListingOrderID},
async:false,
success:function (response)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Share Done</div></div>' });
return false;
}
});
});



$(document).on('click', '.GetAwbNumber', function ()
{
var shipment_id = $(this).attr("shipment_id");
$.ajax({
type: "GET",
url: "/Home/GenerateAWBforShipment",
data: { shipment_id:shipment_id},
async: false,
success: function (response)
{
if(response==null||response==""||response==undefined)
{
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Due To Some Reason AWB Number Not Generate</div></div>' });
}
else
{
$("#ShipAwbNumber").val(response);
}
 
return false;
}
});
});

$(document).on('click', '.CreateShipOrder', function () {
var ListingOrderID = $(this).attr("listingorderid");
var length = $("#ShipLength").val();
var breadth = $("#ShipWidth").val();
var height = $("#ShipHeight").val();
var weight = $("#ShipWidth").val();
if (ListingOrderID == null || ListingOrderID == "" || ListingOrderID == undefined || ListingOrderID == 0) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Some Thing Wrong</div></div>' });
return false;
}
else if (length == null || length == "" || length == undefined || length == 0) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Length</div></div>' });
return false;
}
else if (breadth == null || breadth == "" || breadth == undefined || length == 0) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter breadth</div></div>' });
return false;
}
else if (height == null || height == "" || height == undefined || length == 0) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter height</div></div>' });
return false;
}
else if (weight == null || weight == "" || weight == undefined || weight == 0) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter weight</div></div>' });
return false;
}
else {
$.ajax({
type: "GET",
url: "/Home/CreateCustomerOrder",
data: { ListingOrderID: ListingOrderID, length: length, breadth: breadth, height: height, weight: weight },
async: false,
success: function (response) {
$(".GetAwbNumber").attr("shipment_id", response);
if (response == null || response == "" || response == undefined || response == 0) {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Shipping NotCreate Due To Some Reason</div></div>' });
return false;
}
else {
M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Shipping Create Done</div></div>' });
return false;
}

}
});

}

});
