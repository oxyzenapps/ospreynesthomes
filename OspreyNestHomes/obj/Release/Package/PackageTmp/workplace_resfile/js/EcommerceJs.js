


var today = new Date();
var pubnub_FeedChannelID = "";
var pubnub = "";
var input = "";
var box = "";
var globalChannel = "";
var ftpChannel = "";
var SpinChannel = "";
var app = angular.module("Hisab", ['angular.filter']).config([
    '$compileProvider',
    function ($compileProvider) {
        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent):/);
    }
]);
app.filter("trust", ['$sce', function ($sce) {
    return function (htmlCode) {
        return $sce.trustAsHtml(htmlCode);
    }
}]);
app.filter('unsafe', function ($sce) {
    return function (val) {
        return $sce.trustAsHtml(val);
    };
});
app.directive('compileHtml', function ($compile) {
    return {
        restrict: 'AE',
        link: function (scope, element, attr) {
            attr.$observe('ngBindHtml', function () {
                if (attr.ngBindHtml) {
                    $compile(element[0].children)(scope);
                }
            })
        }
    };
});


app.controller("HisabKitab", function ($scope, $http, $timeout, $filter, $compile)
{
    CreateGrapevinePage();
    function CreateGrapevinePage() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/CreateGrapevinePage",
            data: {},
            async: true,
            success: function (response) {
                response = $compile(response)($scope);
                $("#CreateGrapevinePage").html(response);
                setTimeout(function () {
                    basicModal($("#CreateGrapevinePage").find(".modal"));
                    //basicModal();
                }, 1000);
            }
        });
    }
    loadGoogleChartsAPI();
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        var GoogleApiKey = $("#GoogleApiKey").val();

        script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000";
        script.type = "text/javascript";
        document.getElementsByTagName("head")[0].appendChild(script);
        setTimeout(function () {
            //infowindow = new google.maps.InfoWindow();

        }, 3000)

    }
$(document).on('click', '.ShopProducts', function ()
{
var FeedListCategoryID = $(this).attr("feedlistcategoryid");
var SearchString = "";
var FeedListTopicID = $(this).attr("feedlisttopicid");
$("#homepageinputs").attr("feedlisttopicid", FeedListTopicID);
$("#homepageinputs").attr("feedlistcategoryid", FeedListCategoryID);
var TopicIDList = "";
var TagValueIDList = "";
var StockUnitIDList = "";
var ListingByFeedChannelID = "";
if (FeedListCategoryID == null || FeedListCategoryID == undefined || FeedListCategoryID == "")

	{
FeedListCategoryID = "";
}
	if (FeedListTopicID == null || FeedListTopicID == undefined || FeedListTopicID == "")
	{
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







$(document).on("click", ".GoForReviewPage", function ()
{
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

})
});