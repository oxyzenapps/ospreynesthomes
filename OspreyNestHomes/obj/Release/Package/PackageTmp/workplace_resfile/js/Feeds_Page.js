
$(document).on("click", ".OpenSinglePage", function (e) {
    var FeedChannelID = $(this).attr("FeedChannelID");
    OpenSinglePage(FeedChannelID);
    e.stopImmediatePropagation();
});
function GetPageDetails(FeedChannelID, LoginFeedChannelID, InsightDays, type) {
    $http.get("/workplace/GetPageDetails?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&InsightDays=" + InsightDays).then(function mySuccess(response) {
        $scope.SinglePageData = response.data;
        if (type == "SinglePage") {
            crm_get_feed_groups("7", "Suggested", "0", "0");
            //GetService("GET", FeedChannelID);
            //setTimeout(function () {
            //    $(".PagetabButtons").addClass("tabs");

            //    $(".tabs").tabs();

            //}, 3000)
            PhysicalLocation = response.data.PhysicalLocation;
            AppointmentInvitation = response.data.AppointmentInvitation;
            TravelToCustomers = response.data.TravelToCustomers;
            OnlineGoodsServices = response.data.OnlineGoodsServices;
            Favourite = response.data._Feed_EditPage_Setting.Favourite;
            Message = response.data._Feed_EditPage_Setting.Message;
            Publish = response.data._Feed_EditPage_Setting.Publish;
            AllowPostStorySharingtoStories = response.data._Feed_EditPage_Setting.AllowPostStorySharingtoStories;
            SimilarPageSuggestion = response.data._Feed_EditPage_Setting.SimilarPageSuggestion;
            ProfanityFilter = response.data._Feed_EditPage_Setting.ProfanityFilter;
            ProfnityFilterwordList = response.data._Feed_EditPage_Setting.ProfnityFilterwordList;
            AwayMessage = response.data._Feed_EditPage_Setting.AwayMessage;
            AwayMessageText = response.data._Feed_EditPage_Setting.AwayMessageText;
            ReplyInstant = response.data._Feed_EditPage_Setting.ReplyInstant;
            InstantReplyMessage = response.data._Feed_EditPage_Setting.InstantaReply;
            CommunityTabShowTaggedPost = response.data._Feed_EditPage_Setting.CommunityTabShowTaggedPost;

            if (Favourite == "True") {
                Favourite = 1;
                //$("#EditPageSettingFav").prop("checked", true);
            }
            else {
                Favourite = 0;
                // $("#EditPageSettingFav").prop("checked",false);
            }
            if (Message == "True") {
                Message = 1;
                $(".EditPageSettingMessage[value=1]").prop("checked", true);
            }
            else {
                Message = 0;
                $(".EditPageSettingMessage[value=0]").prop("checked", true);
            }
            if (Publish == "True") {
                Publish = 1;
                $(".EditPageSettingPublish[value=1]").prop("checked", true);
            }
            else {
                Publish = 0;
                $(".EditPageSettingPublish[value=0]").prop("checked", true);
            }
            if (AllowPostStorySharingtoStories == "True") {
                AllowPostStorySharingtoStories = 1;
                $(".EditPageSettingPostShare[value=1]").prop("checked", true);
            }
            else {
                AllowPostStorySharingtoStories = 0;
                $(".EditPageSettingPostShare[value=0]").prop("checked", true);
            }
            if (SimilarPageSuggestion == "True") {
                SimilarPageSuggestion = 1;
                $(".EditPageSettingSimilarPageSugg[value=1]").prop("checked", true);
            }
            else {
                SimilarPageSuggestion = 0;
                $(".EditPageSettingSimilarPageSugg[value=0]").prop("checked", true);
            }
            if (ProfanityFilter == "True") {
                ProfanityFilter = 1;
                $(".ProfanityFilter[value=1]").prop("checked", true);
            }
            else {
                ProfanityFilter = 0;
                $(".ProfanityFilter[value=0]").prop("checked", true);
            }
            if (ProfnityFilterwordList != undefined && ProfnityFilterwordList != null) {
                $("#ProfnityFilterwordList").val(ProfnityFilterwordList);
            }
            if (AwayMessage == "True") {
                AwayMessage = 1;
                $("#AwayMessage").prop("checked", true);
            }
            else {
                AwayMessage = 0;
                $("#AwayMessage").prop("checked", false);
            }
            if (AwayMessageText != undefined && AwayMessageText != null) {
                $("#AwayMessageText").val(AwayMessageText);
            }
            if (ReplyInstant == "True") {
                ReplyInstant = 1;
                $("#InstantReply").prop("checked", true);
            }
            else {
                ReplyInstant = 0;
                $("#InstantReply").prop("checked", false);
            }
            if (InstantReplyMessage != undefined && InstantReplyMessage != null) {
                $("#InstantReplyMessage").val(InstantReplyMessage);
            }
            if (CommunityTabShowTaggedPost == "True") {
                CommunityTabShowTaggedPost = 1;
                $(".CommunityTagPost[value=1]").prop("checked", true);
            }
            else {
                CommunityTabShowTaggedPost = 0;
                $(".CommunityTagPost[value=0]").prop("checked", true);
            }
        }
        else {
            $("#GroupDescription").val(response.data.PageName);
            var MembersName = "";
            $("#GroupMembers").html("");
            var j = 0;

        }

    });
}
function crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID) {
    $http.get("/workplace/crm_get_feed_Page_Addresses?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
        $scope.Page_Addresses = response.data;
        setTimeout(function () {
            showhidedelete();
        }, 2000)

    });
}
function OpenSinglePage(FeedChannelID) {
    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    GetPageDetails(FeedChannelID, LoginFeedChannelID, "28", "SinglePage");
    crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID);
    //GetAllFeedsDetailsForJson("0", FeedChannelID, "15", "31", "0", "0");
    var PageName = "Page";

    $.ajax({
        type: "GET",
        url: "/workplace/GetAllFeeds",
        data: { PageName: PageName, FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: "1", SearchID: "0", FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "0" },
        async: false,
        success: function (response) {
            $(".PageAllFeeds").html(response);
        }
    });
}
$(document).on("click", ".OpenSinglePageUser", function (e) {
    var FeedChannelID = $(this).attr("FeedChannelID");
    OpenSinglePageUser(FeedChannelID);
    e.stopImmediatePropagation();
});
function OpenSinglePageUser(FeedChannelID) {
    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    // GetPageDetails(FeedChannelID, LoginFeedChannelID, "28", "SinglePage");
    //GetAllFeedsDetailsForJson("0", FeedChannelID, "15", "31", "0", "0");
    $('#gravine_browser').modal("open");
    $("iframe[name=gravine_browser]").attr("src", "/workplace/SinglePageUser?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&UrlType=SinglePageUser&UploadImage=True&backpage=" + window.location.href);
    $("body").css("overflow", "hidden");
    document.getElementById('gravine_browser_iframe').onload = function () {
        $(".pageloader").removeClass("showloader");
        $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
        $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
        $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
        var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#gobackPageIframe");

        $(backtohomefromiframe).click(function () {
            $("body").css("overflow", "scroll");
            $("#gravine_browser_iframe").html("");
            $(".pageloader").removeClass("showloader");
            $('#gravine_browser').modal("close");
            var frame = document.getElementById("gravine_browser_iframe"),
                frameDoc = frame.contentDocument || frame.contentWindow.document;
            frameDoc.documentElement.innerHTML = "";
        });
    };

}

$(document).on("click", ".AddaTab", function () {
    var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    var PageTemplateID = $(this).attr("PageTemplateID");
    var FeedChannelPageID = $(this).attr("FeedChannelPageID");
    var TabIDList = $(this).attr("TabID");
    var TabSortOrderList = $("#TabLength").attr("Tablength");
    TabSortOrderList = parseInt(TabSortOrderList);
    TabSortOrderList = TabSortOrderList * 5;
    $.ajax({
        type: "GET",
        url: "/workplace/crm_update_feed_PageTemplateTabsButtons",
        data: { PageID: FeedChannelPageID, TemplateFlag: "0", PageTemplateID: "", TabSortOrderFlag: "1", TabIDList: TabIDList, TabSortOrderList: TabSortOrderList, ButtonSortOrderFlag: "0", ButtonIDList: "", ButtonSortOrderList: "", ButtonActionDataList: "", DefaultTabsFlag: "0", DefaultButtonsFlag: "0" },
        async: false,
        success: function (response) {
            //crm_get_Feed_pageTemplates(PageTemplateID, '0');
            GetPageDetails(FeedChannelID, LoginFeedChannelID, "28", "SinglePage");
        }
    });
});

$(document).on("touchend", ".DragEditTabOrderSeq", function () {
    var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    var SortOrtder = "";
    var SetSortOrtder = [];
    var SetTabID = [];
    $(".DragEditTabOrderSeq").each(function (i) {
        var order_sq = $(this).attr("order_sq");
        order_sq = parseInt(order_sq);
        var TabID = $(this).attr("TabID");
        SortOrtder = (order_sq + 1) * 5;

        SetTabID.push(TabID);
        SetSortOrtder.push(SortOrtder);

    });
    var SetTabIDList = SetTabID.join(",");
    var SetTabSortOrderList = SetSortOrtder.join(",");
    var FeedChannelPageID = $("#FeedChannelPageID").attr("FeedChannelPageID");
    $.ajax({
        type: "GET",
        url: "/workplace/crm_update_feed_PageTemplateTabsButtons",
        data: { PageID: FeedChannelPageID, TemplateFlag: "0", PageTemplateID: "", TabSortOrderFlag: "1", TabIDList: SetTabIDList, TabSortOrderList: SetTabSortOrderList, ButtonSortOrderFlag: "0", ButtonIDList: "", ButtonSortOrderList: "", ButtonActionDataList: "", DefaultTabsFlag: "0", DefaultButtonsFlag: "0" },
        async: false,
        success: function (response) {
            GetPageDetails(FeedChannelID, LoginFeedChannelID, "28", "SinglePage");
            //crm_get_Feed_pageTemplates(PageTemplateID, '0');
        }
    });
});

