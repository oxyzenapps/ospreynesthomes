
$(document).ready(function ()
{
    var res = 0;
    var FeedID = 0;
    var FeedChannelID = 0;
    var ListingByFeedChannelID = 0;
    var ListingTopicID = 0;
    var ListingCategoryID = 0;
    $.ajax({
        url: "/workplace/GetCommonJobListingPage",
        data: {},
        async: false,
        success: function (Response) {
            $("#OptionListingCategory").html("");
            $.each(Response, function (i) {
                $("#OptionListingCategory").append("<div class='padding10px d-flex-im black-text waves-effect cr_toggle waves-effect alignv alignv modal-close'>" +
                    "<input type='radio' class='cr_input ListingCategoryOption' name='listingoption' ListingOnlyOnTimeLine='" + Response[i].ListingOnlyOnTimeLine + "' value='" + Response[i].FeedListCategoryID + "' FeedListCategory='" + Response[i].FeedListCategory + "' FeedObjectTypeID='" + Response[i].FeedObjectTypeID + "' UnitType='" + Response[i].UnitType + "' IconPath='" + Response[i].IconPath + "'>" +
                    "<div class='fg1 ListingCategoryOptionText'>" + Response[i].FeedListCategory + " </div>" +
                    "<div class='cr_active'><i class='material-icons blue-text vam'>check</i></div>" +
                    "</div>");
            });
            $("#CommonJobsPages").html(Response[0].FeedListCategory);
            $("#CommonJobsPages").attr("FeedListCategoryID", Response[0].FeedListCategoryID);
            $("#CommonJobsPages").attr("FeedListCategory", Response[0].FeedListCategory);
            $("#CommonJobsPages").attr("ListingOnlyOnTimeLine", Response[0].ListingOnlyOnTimeLine);
            $("#OptionListingCategory").find(".ListingCategoryOption[value='" + Response[0].FeedListCategoryID + "']").prop("checked", true);
            $.ajax({
                url: "/Home/crm_get_Feed_UserPreferences",
                data: {},
                success: function (Response) {
                    if (Response.LastUsedListingCategoryID == null || Response.LastUsedListingCategoryID == "" || Response.LastUsedListingCategoryID == undefined) {
                        $("#CommonJobsPages").attr("FeedListCategoryID", "1");
                        $("#CommonJobsPages").attr("FeedListCategory", "Jobs");
                        $("#CommonJobsPages").html("Jobs");
                        $("#OptionListingCategory").find(".ListingCategoryOption[value='1']").prop("checked", true);
                        GetAllFeedsListing("21");
                    }
                    else {
                        $("#CommonJobsPages").attr("FeedListCategoryID", Response.LastUsedListingCategoryID);
                        $("#CommonJobsPages").attr("FeedListCategory", Response.LastUsedListingCategory);
                        $("#CommonJobsPages").html(Response.LastUsedListingCategory);
                        $("#OptionListingCategory").find(".ListingCategoryOption[value='" + Response.LastUsedListingCategoryID + "']").prop("checked", true);
                        var ListingOnlyOnTimeLine = $("#OptionListingCategory").find(".ListingCategoryOption:checked").attr("ListingOnlyOnTimeLine");
                        if (ListingOnlyOnTimeLine == "True") {
                            $(".DisableSelection").addClass("hide");
                        }
                        else {
                            $(".DisableSelection").removeClass("hide");
                        }
                        var ObjectTypeID = "21";
                        if (Response.LastUsedListingCategoryID == "1") {
                            ObjectTypeID = "21";
                        }
                        else if (Response.LastUsedListingCategoryID == "2") {
                            ObjectTypeID = "22";
                        }
                        else if (Response.LastUsedListingCategoryID == "3") {
                            ObjectTypeID = "23";
                        }
                        else if (Response.LastUsedListingCategoryID == "9") {
                            ObjectTypeID = "29";
                        }
                        else if (Response.LastUsedListingCategoryID == "7") {
                            ObjectTypeID = "27";
                        }
                        GetAllFeedsListing(ObjectTypeID);
                    }
                }
            });
        }
    });
    Getcrm_feed_ListingContractType();
});




function GetAllFeedsListing(ObjectTypeID)
{
    var PageName = "Listing";
    $.ajax({
        type: "GET",
        url: "/workplace/GetAllFeeds",
        data: { PageName: PageName, FeedChannelID: "0", FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: "", ObjectTypeID: ObjectTypeID, FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
        async: true,
        success: function (response) {
            $("#GetAllListingsPages").html(response);
            $(".pageloader").removeClass("showloader");
            $("body").removeClass("bottomloader");
            $('#GetAllListingsPages .carousel.carousel-slider').carousel({
                fullWidth: true,
                indicators: true,
            });
        }
    });
}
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
$(document).on("click", ".Categorys", function ()
{
    var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
    $.ajax({
        type: "GET",
        url: "/workplace/Getcrm_feed_ListTopic",
        data: { FeedListCategoryID: FeedListCategoryID },
        async: false,
        success: function (response) {
            $(".CommonCategoryList").html(" ");
            $.each(response, function (i)
            {
                $(".CommonCategoryList").append('<a href="#!" class="crbox border_nonepaddding5px12px linkactive"><input type="checkbox" class="getCategorylist selectCategoryForStock " value="' + response[i].FeedListTopicID + '" FeedListCategoryID="' + response[i].FeedListCategoryID + '"FeedListTopic="' + response[i].FeedListTopic + '" name="a">' +
                    '<div class="cr_content"><div class="flexgrow1 c_black f17px">' + response[i].FeedListTopic + '</div></div></a>'); ''
            });
        }
    })
    $("#CommonCategoryList").modal("open");
});
$(document).on("click", ".Types", function ()
{
    Getcrm_feed_ListingContractType();

});

$(document).on("click", ".CreateNew", function ()
{
    var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
    var FeedChannelParticiapntTypeID = $("#SelectResponsePageGroup").attr("feedchannelparticiapnttypeid");
    var FeedChannelContactID = $("#SelectResponsePageGroup").attr("feedchannelcontactid");
    var FeedChannel_ID = $("#SelectResponsePageGroup").attr("feedchannel_id");
    var FeedChannelTitle = $("SelectResponsePageGroup").attr("feedchanneltitle");
    if (FeedListCategoryID == "0" || FeedListCategoryID == null || FeedListCategoryID == undefined) {

        alert("Please Select Category");

        return false;
    }
    else {
        var ModeCreateNew = $(this).attr("ModeCreateNew");
        if (ModeCreateNew == "EditSinglePage") {
            if (FeedChannel_ID == null || FeedChannel_ID == "" || FeedChannel_ID == undefined)
            {
                GetFeedChannelDetail("selectPagesworkteamgroup", "ForList");
                //$("#create_grapvinelisting").modal("open");Dont Remove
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
                else if (FeedListCategoryID == 2)
                {
                    $("#create_offer_info").modal("open");
                }
                else
                {
                    $("#stockshoping").modal("open");
                    var Unit_type = "Period";
                    GetUnitTypes(Unit_type);
                }
            }
        }
        else {
            GetFeedChannelDetail("selectPagesworkteamgroup", "ForList");
            /*$("#create_grapvinelisting").modal("open");*/
        }


    }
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
//function GetUnitTypes(Unit_type)
//{
//    $.ajax({
//        type: "GET",
//        url: "/workplace/GetUnit",
//        data: { Unit_type: Unit_type },
//        async: false,
//        success: function (response) {
//            $(".UnitTypes").html(" ");
//            $.each(response, function (i) {

//                $(".UnitTypes").append('<optionvalue="' + response[i].rowid + '">' + response[i].Unit_name + '</option>');
//            });

//        }
//    })
//    $("#qunit_type").modal("open");
//}

$(document).on("click", ".SearchGroupPage", function () {
    var grouptab = $(this).attr("grouptab");
    var feedchannelparticipanttypeid = $(this).attr("feedchannelparticipanttypeid");
    var type = $(this).attr("type");
    if (type == null || type == undefined || type == "") {
        type = "CreateJobs";;

    }
    else {
        type = $(this).attr("type");
    }
    var SearchString = $("#GetSearchStr").val();
    GetAllGroupandPages(grouptab, feedchannelparticipanttypeid, type, SearchString);

})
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

$(document).on("click", "#saveShopLines", function () {
    var ListingId = 0;
    var FeedID = 0;
    var StockUnitVariantID = 0
    var StockUnitID = 0
    var ListingDescription = "";
    var StockUnitVariantIDList = "";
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
    if ($("#ListingSchedulerBasedDelivery").prop("checked") == true) {
        SchedulerBasedDelivery = 1;
    }
    else {
        SchedulerBasedDelivery = 0;
    }
    ListingDescription = $(".allStockUnitVarriant").attr("stockunitdescription");
    StockUnitID = $(".allStockUnitVarriant").attr("stockunitid");
    if (ListingTitle == null || ListingTitle == "" || ListingTitle == undefined) {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Offer Title</div></div>' });
        return false;
    }
    else if (ListingHeadline == null || ListingHeadline == "" || ListingHeadline == undefined) {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter HeadLine</div></div>' });
        return false;
    }
    else if (AvailableUnits == null || AvailableUnits == "" || AvailableUnits == undefined) {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Available Units</div></div>' });
        return false;
    }
    else {
        $.ajax({
            type: 'POST',
            url: '/workplace/SaveShopListingDetails',
            data:
            {
                FeedID: FeedID, ListingId: ListingId, LoginID: LoginID, FeedChannelID: FeedChannelID, ListingCategoryID: ListingCategoryID,
                ListingTitle: ListingTitle, ListingHeadline: ListingHeadline, ListingDescription: ListingDescription,
                ResponseContactFeedChannelID: ResponseContactFeedChannelID, insertmode: insertmode, listingcontracttypeid: listingcontracttypeid,
                ActionButtonID: ActionButtonID, QuestionText: QuestionText,
                ExpiryDateTime: ExpiryDateTime, DeliveryPeriod: DeliveryPeriod, DelieryPeriodTypeID: DelieryPeriodTypeID,
                CancellationPolicy: CancellationPolicy, RefundPolicy: RefundPolicy,
                AddDes: AddDes, ScheduleDate: ScheduleDate, AvailableUnits: AvailableUnits,
                ListingTopicsIDList: ListingTopicsIDList, Expires: Expires, Actiontype: Actiontype,
                WareHouseStreetAddressID: WareHouseStreetAddressID, FeedListDeliveryTypeID: FeedListDeliveryTypeID,
                SchedulerBasedDelivery: SchedulerBasedDelivery, FeedListDeliveryLimitID: FeedListDeliveryLimitID,
                DeliveryRangeInKm: DeliveryRangeInKm, StockUnitID: StockUnitID
            },
            async: false,
            success: function (response) {
                var ResponseData = [];
                ResponseData = response.split(",");
                FeedID = ResponseData[0];
                ListingId = ResponseData[1];
                $("#saveShopLines").attr("listingid", ListingId);
                $("#saveShopLines").attr("feedid", FeedID);
                FeedID = parseInt(FeedID);
                if (FeedID > 0) {
                    M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Shop List Created</div></div>' });

                    ActionType = "Insert";

                    $(".SelectedVarriantValues").each(function () {
                        if ($(this).find(".allSelectedVarriant").prop("checked") == true) {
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
                            if (StockUnitID == null || StockUnitID == "" || StockUnitID == undefined || StockUnitID == 0) {

                            }
                            else {
                                crm_insert_feed_ListStockUnitPrices(ActionType, FeedID, ListingId, WareHouseStreetAddressID, StockUnitID, StockUnitVariantID, AvailableUnits, currency, Price, Discount, NetPrice, Taxes, TotalPrice, CountryID, StateID, CityID, FeedListDeliveryTypeID, SchedulerBasedDelivery, FeedListDeliveryLimitID, DeliveryRangeInKm)
                                CrmFeedUpdatePlace(FeedID, ListingId);
                            }


                        }
                    });

                }
                else {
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

            updateShopHmtl(FeedID, ListingId);
        }
    })

}
function updateShopHmtl(FeedID, ListingId)
{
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
function GetPlaceID(Latitude, Longitude)
{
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



$(document).on("click", ".GetUnitSearchListings", function () {
    var SearchString = $("#ShopSelectCategoryList option:selected").text();
    var TopicID = $("#Select_Sp_S").attr("feedlisttopicid");
    var VendorFeedChannelID = $("#selectedGroupPagesandWorkTeams").attr("feedchannel_id");
    if (TopicID == null || TopicID == "" || TopicID == undefined)
    {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Specification and category</div></div>' });


        return false;
    }
    else {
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
        success: function (response) {
            $(".AllSerachListingPages").html(" ");
            $.each(response, function (i) {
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
$(document).on("click", ".allSelectedVarriant", function () {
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
$(document).on("click", ".GetResponseJobs", function ()
{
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
function GetJobResponse(ListingByFeedChannelID)
{
    if (ListingByFeedChannelID == null || ListingByFeedChannelID == undefined || ListingByFeedChannelID == "") {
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

    }
    var VendorFeedChanelID = "0";
    var TopicIDList = "0";
    var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
    if (ListingCategoryID == null || ListingCategoryID == undefined || ListingCategoryID == "") {
        alert("Please select Listing Category");
        return false;
    }
    else {
        if (ListingCategoryID == 3) {

            $(".CheckCategoryType").removeClass("hide");

        }
        else {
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


$(document).on("click", ".postjobListing", function ()
{
    var ListingID = $(this).attr("ListingID");
    var ActionId = $(this).attr("ActionId");
    $.ajax({

        url: "/workplace/crm_update_feed_listing_for_job",
        data: { ListingID: ListingID, ActionId: ActionId },
        success: function (data) {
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

$(document).on("click", ".create_grapvinelisting", function () {
    var PageType = $(this).attr("PageType");
    if (PageType == "SinglePage") { }
    else {
        $("#create_grapvinelisting").modal("open");
    }
});


$(document).on("click", ".GetVendorSettings", function () {
    var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
    if (ListingByFeedChannelID == null || ListingByFeedChannelID == undefined || ListingByFeedChannelID == "") {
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
$(document).on("click", ".GetAllVendorOrders", function () {
    var ListingByFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
    var RWASocietyIDList = "";
    var OrderStatusIDlist = "";
    var RWACHSGrouping = "0";
    if (ListingByFeedChannelID == "" || ListingByFeedChannelID == null || ListingByFeedChannelID == undefined || ListingByFeedChannelID == "Oxyzen.WareHouseStreetAddressID") {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Warehouse</div></div>' });
        return false;
    }
    else {
        if (ListingByFeedChannelID == null || ListingByFeedChannelID == undefined || ListingByFeedChannelID == "") {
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
        else {
            GetAllVendorOrders(ListingByFeedChannelID, RWASocietyIDList, OrderStatusIDlist, RWACHSGrouping);
        }
    }
});

function GetAllVendorOrders(ListingByFeedChannelID, RWASocietyIDList, OrderStatusIDlist, RWACHSGrouping) {
    var WareHouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
    var WarehouseName = "";

    $.ajax({
        url: "/workplace/GetAllVendorOrder",
        data: { LoginFeedChannelID: ListingByFeedChannelID, RWASocietyIDList: RWASocietyIDList, OrderStatusIDlist: OrderStatusIDlist, RWACHSGrouping: RWACHSGrouping, WareHouseStreetAddressID: WareHouseStreetAddressID },
        success: function (Response) {
            $(".AllOrders").html(" ")

            $(".AllOrders").append(Response);
            setTimeout(dom_pxvalue, 100);
            $('.dropdown-trigger').dropdown();

        }
    });
    $.ajax({
        url: "/Home/GetSetWareHouseStreetAddressID",
        data: {},
        success: function (Response) {
            var arr = Response.split(',');
            $(".Getallvendorwarehouse").attr("warehousestreetaddressid", arr[0]);
            $(".Getallvendorwarehouse").html('<div class="fg1">WareHouse</div> <span class="ml5px bold">' + arr[1] + '</span><i class="material-icons ml5px">chevron_right</i>');
        }
    });
}
$(document).on("click", ".ClearAllChecked", function () {
    $('.GetAllSocietyId').attr('checked', false);
    $('.allselectedStatus').attr('checked', false);
});


$(document).on("click", ".ApplyVendorOrder", function () {
    var LoginFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
    var RWACHSGrouping = 1;
    var OrderStatusIDlist = "";
    var OrderStatusID = "";
    var RWASocietyIDList = "";
    var RWASociety = "";
    $('.AllCheckedstaus').each(function () {
        if ($(this).prop('checked') == true) {
            OrderStatusID = $(this).attr("orderstatusid");
            if (OrderStatusIDlist == null || OrderStatusIDlist == "" || OrderStatusIDlist == undefined || OrderStatusIDlist == 0) {

                OrderStatusIDlist = OrderStatusID + ',';
            }
            else {
                OrderStatusIDlist = OrderStatusIDlist + OrderStatusID + ',';

            }
        }
    });

    $('.GetAllSocietyId').each(function () {
        if ($(this).prop('checked') == true) {
            RWASociety = $(this).attr("chsrwaid");
            if (RWASocietyIDList == null || RWASocietyIDList == "" || RWASocietyIDList == undefined || RWASocietyIDList == 0) {
                RWASocietyIDList = RWASociety + ',';
            }
            else {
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
        data: { WareHouseStreetAddressID: WareHouseStreetAddressID, LoginFeedChannelID: LoginFeedChannelID, RWASocietyIDList: RWASocietyIDList, OrderStatusIDlist: OrderStatusIDlist, RWACHSGrouping: RWACHSGrouping },
        success: function (Response) {
            $(".AllOrders").html(" ")
            $(".AllOrders").append(Response);
            setTimeout(dom_pxvalue, 100);
            $('.dropdown-trigger').dropdown();

        }
    });
    $("#manage_grapvinelisting").modal("open");
}

$(document).on("click", ".FindSocietyNames", function () {
    var Srach = $("#GetSo_Name").val();
    var district_id = "";
    if (Srach == "" || Srach == null || Srach == undefined) {

        Srach = "";
    }
    else {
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
            $.each(response, function (i) {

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

function GetAllVedorOrderTab(ListingByFeedChannelID, ListingOrderID) {
    var Result = 0;
    var WareHouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
    $.ajax({
        url: "/workplace/_ShopVendorTabDetails",
        data: { LoginFeedChannelID: ListingByFeedChannelID, ListingOrderID: ListingOrderID, WareHouseStreetAddressID: WareHouseStreetAddressID },
        success: function (Response) {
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
function GetAllManagePostListing(ListingByFeedChannelID, type)
{
    var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
    if (ListingCategoryID == null || ListingCategoryID == undefined || ListingCategoryID == "")
    {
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

    $('.GetVendorCreatePacket').each(function () {

        if ($(this).prop('checked') == true) {
            ListingOrderID = $(this).attr("listingorderid");
            OrderListID = $(this).attr("orderlineid");
            if (OrderListID > 0) {
                if (OrderLineIDList == null || OrderLineIDList == "" || OrderLineIDList == undefined || OrderLineIDList == 0) {

                    OrderLineIDList = OrderListID;
                }
                else {
                    OrderLineIDList = OrderLineIDList + "," + OrderListID;
                }
            }
        }
    });
    if (ListingOrderID == null || ListingOrderID == "" || ListingOrderID == undefined || ListingOrderID == 0) {

        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select One Rows</div></div>' });

        return false;

    }
    else {
        UpdateVendorOrder(LoginFeedChannelID, ListingOrderID, DoPack, OrderLineIDList, DoBill, PakcingIDList, DoShip, BillIDList)
    }


});

function UpdateVendorOrder(LoginFeedChannelID, ListingOrderID, DoPack, OrderLineIDList, DoBill, PakcingIDList, DoShip, BillIDList) {
    var WareHouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
    $.ajax({
        url: "/workplace/UpdateVendorOrder",
        data: { LoginFeedChannelID: LoginFeedChannelID, WareHouseStreetAddressID: WareHouseStreetAddressID, ListingOrderID: ListingOrderID, DoPack: DoPack, OrderLineIDList: OrderLineIDList, DoBill: DoBill, PakcingIDList: PakcingIDList, DoShip: DoShip, BillIDList: BillIDList },
        success: function (Response) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Creation SuccessFully</div></div>' });
            GetAllVedorOrderTab(LoginFeedChannelID, ListingOrderID);
        }
    });

}
$(document).on("click", ".CreateBill", function () {
    var LoginFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
    var ListingOrderID = "0";
    var DoPack = 0;
    var OrderLineIDList = "";
    var DoBill = 1;
    var PakcingIDList = 0;
    var DoShip = 0;
    var BillIDList = "";
    var OrderListID = "";
    var packingslipid = 0;
    $('.GetVendorBill').each(function () {
        if ($(this).prop('checked') == true) {
            ListingOrderID = $(this).attr("listingorderid");
            packingslipid = $(this).attr("packingslipid");
            if (packingslipid == null || packingslipid == undefined || packingslipid == "") {

            }
            else {

                if (PakcingIDList == null || PakcingIDList == "" || PakcingIDList == undefined || PakcingIDList == 0) {
                    PakcingIDList = packingslipid;
                }
                else {
                    if (PakcingIDList.contains(packingslipid)) {

                    } else {
                        PakcingIDList = PakcingIDList + "," + packingslipid;
                    }


                }
            }

        }
    })
    if (ListingOrderID == null || ListingOrderID == "" || ListingOrderID == undefined || ListingOrderID == 0) {

        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select One Rows</div></div>' });
        return false;

    }
    else {
        UpdateVendorOrder(LoginFeedChannelID, ListingOrderID, DoPack, OrderLineIDList, DoBill, PakcingIDList, DoShip, BillIDList)
    }
});


$(document).on("click", ".SelectShippingVendor", function () {
    var VendorFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
    var WarehouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");
    var ListingOrderID = "";
    if ($('.GetVendorShips:checked').length > 0) {
        $('.GetVendorShips').each(function () {
            if ($(this).prop('checked') == true) {
                ListingOrderID = $(this).attr("listingorderid");
            }
        });


        $.ajax({
            type: "GET",
            url: "/Home/_GetShippingDetails",
            data: { VendorFeedChannelID: VendorFeedChannelID, WarehouseStreetAddressID: WarehouseStreetAddressID },
            async: false,
            success: function (response) {
                $(".GetShippingDetails").html(" ");
                $(".GetShippingDetails").append(response);

                $.ajax({
                    url: "/Home/Get_Customer_Order_Details",
                    data: { ListingOrderID: ListingOrderID },
                    success: function (Response) {
                        $("#ShipDeliveryTo").html(Response.ShippingToName);
                        $("#ShipDeliveryTo").attr("FeedChannelID", Response.FeedChannelID);
                        $("#ShipDestinationAddress").html(Response.DeliveryAddress);
                        $("#ShipDestinationAddress").attr("FeedChannelID", Response.DeliveryAddressID);
                        $("#ShipWarehouseName").html(Response.WarehouseName);
                        $("#ShipWarehouseName").attr("WareHouseStreetAddressID", Response.WareHouseStreetAddressID);
                        $(".CreateShipOrder").attr("ListingOrderID", ListingOrderID);
                    }
                });
            }
        });

        $("#createshipping_ordership").modal("open");
    }
    else {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Select Atlease One Row</div></div>' });
        return false;

    }
});


$(document).on("click", ".CreateShipping", function ()
{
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
    var ToCollect = $("#ShipToCollect").val();
    var Weight = $("#ShipItemWeight").val();
    var WeightUnitID = "6";
    var L = $("#ShipLength").val();
    var W = $("#ShipWidth").val();
    var H = $("#ShipHeight").val();
    var LengthUnitID = "";
    var BillIDList = "";
    var DoShip = "1";
    if (VendorFeedChannelID == null || VendorFeedChannelID == undefined || VendorFeedChannelID == "") {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">selectVendor</div></div>' });
        return false;
    }

    else if (WareHouseStreetAddressID == null || WareHouseStreetAddressID == undefined || WareHouseStreetAddressID == "") {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select WareHouse</div></div>' });
        return false;
    }

    else if (ShippingVendorFeedChannelID == null || ShippingVendorFeedChannelID == undefined || ShippingVendorFeedChannelID == "") {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Shipping Vendor </div></div>' });
        return false;

    }
    else if (CourierServiceFeedChannelID == null || CourierServiceFeedChannelID == undefined || CourierServiceFeedChannelID == "") {

        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Courier Service</div></div>' });
        return false;
    }
    else if (ConsignmentValue == null || ConsignmentValue == undefined || ConsignmentValue == "") {

        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Consignment Value</div></div>' });
        return false;
    }

    else if (ConsignmentValue == null || ConsignmentValue == undefined || ConsignmentValue == "") {

        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Consignment Value</div></div>' });
        return false;
    }

    else if (DeliveryCharges == null || DeliveryCharges == undefined || DeliveryCharges == "") {

        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Delivery Charges</div></div>' });
        return false;
    }

    else if (ToCollect == null || ToCollect == undefined || ToCollect == "") {

        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter ToCollect</div></div>' });
        return false;
    }

    else if (Weight == null || Weight == undefined || Weight == "") {

        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter Weight</div></div>' });
        return false;
    }
    else if (L == null || L == undefined || L == "") {

        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter value of L</div></div>' });
        return false;
    }
    else if (W == null || W == undefined || W == "") {

        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter value of W</div></div>' });
        return false;
    }
    else if (H == null || H == undefined || H == "") {

        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Enter value of H</div></div>' });
        return false;
    }
    else if (ShippingID == null || ShippingID == undefined || ShippingID == "") {

        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Create Your Ship</div></div>' });
        return false;
    }
    else if (ShippingVendorTrackingID == null || ShippingVendorTrackingID == undefined || ShippingVendorTrackingID == "") {

        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Please Create Your AWB</div></div>' });
        return false;
    }
    else {
        $('.GetVendorShips').each(function () {
            if ($(this).prop('checked') == true) {
                ListingOrderID = $(this).attr("listingorderid");
                billid = $(this).attr("billingid");
                if (billid == null || billid == undefined || billid == "") {

                }
                else {
                    if (BillIDList == null || BillIDList == "" || BillIDList == undefined || BillIDList == 0) {

                        BillIDList = billid;
                    }
                    else {
                        if (BillIDList.contains(billid)) {

                        }
                        else {
                            BillIDList = BillIDList + "," + billid;
                        }

                    }
                }
            }
        });

        CreateShipping(VendorFeedChannelID, WareHouseStreetAddressID, ListingOrderID, ShippingID, ShippingVendorFeedChannelID, CourierServiceFeedChannelID, ShippingVendorTrackingID, ShippingDateTime, PickupDateTime, EstimatedDeliveryDateTime, ActualDeliveryDateTime, Currency, ConsignmentValue, DeliveryCharges, Insurance, CustomClearanceCharges, CustomDuty, DeliverToFeedChannelID, ToCollect, Weight, WeightUnitID, L, W, H, LengthUnitID, BillIDList, DoShip);
    }
});

function CreateShipping(VendorFeedChannelID, WareHouseStreetAddressID, ListingOrderID, ShippingID, ShippingVendorFeedChannelID, CourierServiceFeedChannelID, ShippingVendorTrackingID, ShippingDateTime, PickupDateTime, EstimatedDeliveryDateTime, ActualDeliveryDateTime, Currency, ConsignmentValue, DeliveryCharges, Insurance, CustomClearanceCharges, CustomDuty, DeliverToFeedChannelID, ToCollect, Weight, WeightUnitID, L, W, H, LengthUnitID, BillIDList, DoShip)
{
    WareHouseStreetAddressID = $(".Getallvendorwarehouse").attr("warehousestreetaddressid");

    $.ajax({
        url: "/workplace/CreateShipping",
        data: {
            VendorFeedChannelID: VendorFeedChannelID, WareHouseStreetAddressID: WareHouseStreetAddressID,
            ListingOrderID: ListingOrderID, ShippingID: ShippingID, ShippingVendorFeedChannelID: ShippingVendorFeedChannelID, CourierServiceFeedChannelID: CourierServiceFeedChannelID,
            ShippingVendorTrackingID: ShippingVendorTrackingID, ShippingDateTime: ShippingDateTime, PickupDateTime: PickupDateTime, EstimatedDeliveryDateTime: EstimatedDeliveryDateTime,
            ActualDeliveryDateTime: ActualDeliveryDateTime, Currency: Currency, ConsignmentValue: ConsignmentValue,
            DeliveryCharges: DeliveryCharges, Insurance: Insurance, CustomClearanceCharges: CustomClearanceCharges, CustomDuty: CustomDuty,
            DeliverToFeedChannelID: DeliverToFeedChannelID, ToCollect: ToCollect, Weight: Weight, WeightUnitID: WeightUnitID,
            L: L, W: W, H: H, LengthUnitID: LengthUnitID, BillIDList: BillIDList, DoShip: DoShip
        },
        success: function (Response) {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Shipping Creation Done</div></div>' });
            GetAllVedorOrderTab(VendorFeedChannelID, ListingOrderID);
        }
    });

}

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
            data: { ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: ResponsebyListingID, ResponseButtonID: ResponseButtonID, ResponseStatusID: ResponseStatusID, Starred: Starred, LabelID: LabelID, ResponseText: ResponseText, ResponseName: ResponseName, ResponseEmail: ResponseEmail, ResponseMobile: ResponseMobile },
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
                    "<input type='radio' class='cr_input ListingCategoryOption' name='listingoption' ListingOnlyOnTimeLine='" + Response[i].ListingOnlyOnTimeLine + "' value='" + Response[i].FeedListCategoryID + "' FeedListCategory='" + Response[i].FeedListCategory + "' FeedObjectTypeID='" + Response[i].FeedObjectTypeID + "' UnitType='" + Response[i].UnitType + "' IconPath='" + Response[i].IconPath + "'>" +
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

$(document).on("click", ".GetAllSpefications", function () {
    var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
    var stockunitid = $(this).attr("stockunitid");
    var stockunitvariantid = $(this).attr("stockunitvariantid");
    var feedlisttopicid = $(this).attr("stockunittopicid");

    if (FeedListCategoryID == null || FeedListCategoryID == "" || FeedListCategoryID == undefined) {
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



function Update_Customer_Prefernec(FeedByID, LastUsedMediaButtonID, LastUsedActivityButtonID, LastUsedListingButtonID, LastUsedListingCategoryID, LastUsedListingTopicID, LastUsedVisibilityID, UpdateAudio, AudioStatus, ListingFeedChannelID) {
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
        success: function (response) {

        }
    });
}

$(document).on("click", ".GetAllSpeficationsfilterforshop", function () {
    var FeedListCategoryID = $("#CommonJobsPages").attr("feedlistcategoryid");
    var feedlisttopicid = $("#SelectCategory").attr("feedlisttopicid");

    if (feedlisttopicid == null || feedlisttopicid == "" || feedlisttopicid == undefined || feedlisttopicid == 0) {
        feedlisttopicid = $("#AddStockUnitVarriant").attr("stockunittopicid");

    }
    if (FeedListCategoryID == null || FeedListCategoryID == "" || FeedListCategoryID == undefined) {
        FeedListCategoryID = 3;

    }
    if (feedlisttopicid == null || feedlisttopicid == "" || feedlisttopicid == undefined) {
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
    Update_Customer_Prefernec(FeedByID, LastUsedMediaButtonID, LastUsedActivityButtonID, LastUsedListingButtonID, LastUsedListingCategoryID, LastUsedListingTopicID, LastUsedVisibilityID, UpdateAudio, AudioStatus, ListingFeedChannelID)
    GetJobResponse(FeedChannel_ID);
    $("#ShowAllGroupandPages").modal("close");
});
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
    resizePhotos(this).then((response) => {
    var tmppath = URL.createObjectURL($("#OfferImages").get(0).files[0]);
    $("#SelectedOfferImages").attr('src', tmppath);
    });
});

$(document).on("click", ".GetUnitType", function () {
    var Unit_type = " ";
    GetUnitTypes(Unit_type);
});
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
$(document).on("click", ".EditStockUnitVariant", function () {
    var StockUnitID = $(this).attr("stockunitid");
    var StockUnitVariantID = $(this).attr("stockunitvariantid");
    $("#AddStockUnitVarriant").attr("StockUnitVariantID", StockUnitVariantID);
    $("#AddStockUnitVarriant").attr("StockUnitID", StockUnitID);
    $.ajax({
        type: 'GET',
        url: '/workplace/GetSingleStockUnitVarriantValues',
        data: { StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID },
        async: false,
        success: function (response) {
            $(".AppendStockUnitVarriant").html(" ");
            $(".AppendStockUnitVarriant").append(response);
            $("#addstockitemvarient").modal("open");
        }
    })
})

$(document).on("click", ".AddStockUnitVariant", function () {
    var StockUnitID = $(this).attr("stockunitid");
    var StockUnitVariantID = $(this).attr("stockunitvariantid");
    $("#AddStockUnitVarriant").attr("StockUnitVariantID", StockUnitVariantID);
    $("#AddStockUnitVarriant").attr("StockUnitID", StockUnitID);
    $("#AddStockUnitVarriant").attr("stockunittopicid", $(this).attr("stockunittopicid"));
    $.ajax({
        type: 'GET',
        url: '/workplace/GetSingleStockUnitVarriantValues',
        data: { StockUnitID: "0", StockUnitVariantID: "0" },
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
                FileUploader("", "9", "StockItemsImages/" + StocUnitID, FileName);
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
    resizePhotos(this).then((response) => {
        var fileUpload = $("#SelectShopImages").get(0);
        var files = fileUpload.files;
        for (var i = 0; i < files.length; i++) {

            var tmppath = URL.createObjectURL(files[i]);
            $(".AllselectedImages").append('<img src="' + tmppath + '" width="100" height="100" class="coversize vam brds5px">');
        }
    });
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
$(document).on("click", ".CallToShopPop", function () {
    var StockUnitID = $(this).attr("stockunitid");
    var StockUnitDescription = $(this).attr("StockUnitDescription");
    var StockUnitVariantID = $(this).attr("StockUnitVariantID");
    var feedlisttagvalueid = $(this).attr("feedlisttagvalueid");
    var brands = $(this).attr("brands");

    $("#SaveStockItems").attr("brands", brands);
    $("#SaveStockItems").attr("feedlisttagvalueid", feedlisttagvalueid);

    if (StockUnitID == "" || StockUnitID == null || StockUnitID == undefined) {
        $("#SaveStockItems").attr("StockUnitID", "0");
    }
    if (StockUnitVariantID == "" || StockUnitVariantID == null || StockUnitVariantID == undefined) {
        $("#SaveStockItems").attr("StockUnitVariantID", "0");
    }
    if (StockUnitDescription == "" || StockUnitDescription == null || StockUnitDescription == undefined) {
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
        var length = $(".questionjobedit").find(".OpenQuesModal").length;
        $(".questionjobedit").append('<a href="#addquestiontype_createjob_grapevine"class="modal-trigger d-flex alignv paddingtb10px borderbottom1pxed avilablestartclass OpenQuesModal" QuesType="Edit" QuesTypeEdit=' + QuesType + ' length=' + length + ' addjobquestion=' + addjobquestion + '> <div class="c_light_black fg1 avilablestartclass "><span>' + addjobquestion + '</span></div><i class="material-icons c_black ">edit</i></a>');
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
            if (index < 10) {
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
                ListingId: ListingId, FeedID: FeedID, FeedChannelID: FeedChannelID, ListingCategoryID: ListingCategoryID, ListingTitle: ListingTitle, ListingHeadline: ListingHeadline, ListingDescription: ListingDescription,
                ResponseContactFeedChannelID: ResponseContactFeedChannelID, insertmode: insertmode, listingcontracttypeid: listingcontracttypeid, ActionButtonID: ActionButtonID,
                QuestionText: QuestionText, ExpiryDate: ExpiryDate, Expires: Expires, ScheduleDate: ScheduleDate, ListingTopicsIDList: ListingTopicsIDList, Longitude: Longitude,
                Latitude: Latitude, LocalityID: LocalityID, Place: Place, place_id: place_id, CheckInFlag: CheckInFlag, PlaceName: PlaceName, TermsandConditons: TermsandConditons, IsPosted: IsPosted,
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
function FileUploader(ContactID, WebsiteID, FilePath, FileName) {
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
$(document).on("click", ".GoForSpotifyMusic", function ()
{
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
                data: { PageName: PageName, FeedChannelID: "0", FeedBy: "", ContactID: "", FeedID: "0", PageNo: pageno, SearchID: SearchID, SearchString: "", ParticipantTypeID: "", ObjectTypeID: ObjectTypeID, FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Query: "1" },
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
                data: { PageName: PageName, FeedChannelID: "0", FeedBy: "", ContactID: "", FeedID: "0", PageNo: pageno, SearchID: SearchID, SearchString: "", ParticipantTypeID: "", ObjectTypeID: ObjectTypeID, FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Query: "0" },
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
    Update_Customer_Prefernec(FeedByID, LastUsedMediaButtonID, LastUsedActivityButtonID, LastUsedListingButtonID, LastUsedListingCategoryID, LastUsedListingTopicID, LastUsedVisibilityID, UpdateAudio, AudioStatus, ListingFeedChannelID)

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
$(document).on('click', '.setNearByPlace', function () {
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

function GetFeedChannelDetail(idClassAction, Type)
{
    if (idClassAction != undefined && idClassAction != "") {
        GlobalClass = idClassAction;
        if (Type == "ManageResponse") {
            $(".SearchGroupPage").attr("IncludeEmployees", "1");
            $(".ChannelClass").removeClass("GetTimeLineType");
            $(".ChannelClass").addClass("ManageGetTimeLines");
        }
        else {
            if (Type == "ForList") {
                $(".SearchGroupPage").attr("IncludeEmployees", "1");
                $(".ChannelClass").addClass("GetTimeLineType");
                $(".ChannelClass").removeClass("ManageGetTimeLines");
            }
            else {
                $(".SearchGroupPage").attr("IncludeEmployees", "0");
                $(".ChannelClass").addClass("GetTimeLineType");
                $(".ChannelClass").removeClass("ManageGetTimeLines");
            }
        }
        $("#ManageResPonsecreate_grapvinelisting").modal("open");
    }
    else {
        alert("Unexpected error. !98908");
    }
}






