var today = new Date();
var pubnub_FeedChannelID = "";
var pubnub = "";
var input = "";
var box = "";
var globalChannel = "";
var ftpChannel = "";
var SpinChannel = "";
var app = angular.module("HisabN", ['angular.filter']).config([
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


app.controller("HisabKitabN", function ($scope, $http, $timeout, $filter, $compile)
{


    var EntityFeedChannelID = getUrlParameter('EntityFeedChannelID');
    var TransactionTypeID = getUrlParameter('TransactionTypeID');
    var InterCompanyUniversalTransactionID = "0";
    var TransactionDateTime = "";
    var LineID = "0";
    var AccountHeadNumber = "";
    var FeedChannelID = "0";
    var Currency = "INR";
    var UniversalTransactionID = getUrlParameter('UniversalTransactionID');
    var PostingTypeID = 1;
    var AddressID = getUrlParameter('AddressID');
    var PopType = getUrlParameter('PopType');

    //var EntityFeedChannelID ="100316";
    //var TransactionTypeID = "1";
    //var InterCompanyUniversalTransactionID = "0";
    //var TransactionDateTime = "";
    //var LineID = "0";
    //var AccountHeadNumber = "";
    //var FeedChannelID = "0";
    //var Currency = "INR";
    //var UniversalTransactionID = "2414";
    //var PostingTypeID = 1;
    //var AddressID = "34";
    //var PopType = getUrlParameter('PopType');

    get_crm_insert_feed_hk_transaction_Print(EntityFeedChannelID, TransactionTypeID, InterCompanyUniversalTransactionID, TransactionDateTime, LineID, AccountHeadNumber, FeedChannelID, Currency, UniversalTransactionID, PostingTypeID, AddressID);

    //Sale_Purchase_Vauchers_Mobile_View(EntityFeedChannelID, TransactionTypeID, InterCompanyUniversalTransactionID, TransactionDateTime, LineID, AccountHeadNumber, FeedChannelID, Currency, UniversalTransactionID, PostingTypeID, AddressID);

    function get_crm_insert_feed_hk_transaction_Print(EntityFeedChannelID, TransactionTypeID, InterCompanyUniversalTransactionID, TransactionDateTime, LineID, AccountHeadNumber, FeedChannelID, Currency, UniversalTransactionID, PostingTypeID, AddressID)
    {
        $http.get("/Home/get_crm_insert_feed_hk_transaction?EntityFeedChannelID=" + EntityFeedChannelID + "&TransactionTypeID=" + TransactionTypeID + "&InterCompanyUniversalTransactionID=" + InterCompanyUniversalTransactionID + "&TransactionDateTime=" + TransactionDateTime + "&LineID=" + LineID + "&AccountHeadNumber=" + AccountHeadNumber + "&FeedChannelID=" + FeedChannelID + "&Currency=" + Currency + "&UniversalTransactionID=" + UniversalTransactionID + "&PostingTypeID=" + PostingTypeID + "&AddressID=" + AddressID).then(function mySuccess(response)
        {
            $scope.hk_edit_tran_Print = response.data;
        });
    }


   

    $(document).on("click", ".PrintVaucherMobileView", function () {

        var EntityFeedChannelID = $(this).attr("entityfeedchannelid");
        var TransactionTypeID = $(this).attr("transactiontypeid");
        var InterCompanyUniversalTransactionID = 0;
        var TransactionDateTime = "";
        var AccountHeadNumber = "";
        var FeedChannelID = 0;
        var LineID = 0;
        var Currency = "INR";
        var UniversalTransactionID = $(this).attr("universaltransactionid");
        var PostingTypeID = 1;
        var AddressID = $(this).attr("addressid");
        var Showstatus = $(this).attr("Showstatus");
        if (Showstatus == "" || Showstatus == undefined) {
            Showstatus = 1;
        }
        var transactiontype = $(this).attr("transactiontype");
        var id = $(this).attr("id");
        if (TransactionTypeID == 1 || TransactionTypeID == 2 || TransactionTypeID == 8 || TransactionTypeID == 9) {
            $(".RePortTiles").html(transactiontype);
            /*  $("#NewChecklist").modal("open");*/
            $(".ReportFrames").attr("src", "/Home/Sale_Purchase_Vauchers_Mobile_View?EntityFeedChannelID=" + EntityFeedChannelID + "&TransactionTypeID=" + TransactionTypeID + "&InterCompanyUniversalTransactionID=" + InterCompanyUniversalTransactionID + "&TransactionDateTime=" + TransactionDateTime + "&AccountHeadNumber=" + AccountHeadNumber + "&FeedChannelID=" + FeedChannelID + "&LineID=" + LineID + "&Currency=" + Currency + "&UniversalTransactionID=" + UniversalTransactionID + "&PostingTypeID=" + PostingTypeID + "&AddressID=" + AddressID + "&Showstatus=" + Showstatus + "&id=" + id);

        }
        else if (TransactionTypeID == 5 || TransactionTypeID == 6 || TransactionTypeID == 7 || TransactionTypeID == 10) {
            $(".RePortTiles").html(transactiontype);
            /*  $("#NewChecklist").modal("open");*/
            $(".ReportFrames").attr("src", "/Home/InCome_Expense_Vauchers?EntityFeedChannelID=" + EntityFeedChannelID + "&TransactionTypeID=" + TransactionTypeID + "&InterCompanyUniversalTransactionID=" + InterCompanyUniversalTransactionID + "&TransactionDateTime=" + TransactionDateTime + "&AccountHeadNumber=" + AccountHeadNumber + "&FeedChannelID=" + FeedChannelID + "&LineID=" + LineID + "&Currency=" + Currency + "&UniversalTransactionID=" + UniversalTransactionID + "&PostingTypeID=" + PostingTypeID + "&AddressID=" + AddressID + "&Showstatus=" + Showstatus + "&id=" + id);

        }
        else if (TransactionTypeID == 3 || TransactionTypeID == 4) {
            $(".RePortTiles").html(transactiontype);
            /*  $("#NewChecklist").modal("open");*/
            $(".ReportFrames").attr("src", "/Home/PaymentIn_Out_Vauchers?EntityFeedChannelID=" + EntityFeedChannelID + "&TransactionTypeID=" + TransactionTypeID + "&InterCompanyUniversalTransactionID=" + InterCompanyUniversalTransactionID + "&TransactionDateTime=" + TransactionDateTime + "&AccountHeadNumber=" + AccountHeadNumber + "&FeedChannelID=" + FeedChannelID + "&LineID=" + LineID + "&Currency=" + Currency + "&UniversalTransactionID=" + UniversalTransactionID + "&PostingTypeID=" + PostingTypeID + "&AddressID=" + AddressID + "&Showstatus=" + Showstatus + "&id=" + id);

        }
        else if (TransactionTypeID == 12 || TransactionTypeID == 13) {
            $(".RePortTiles").html(transactiontype);
            /*  $("#NewChecklist").modal("open");*/
            $(".ReportFrames").attr("src", "/Home/Goods_Rec_Transfer?EntityFeedChannelID=" + EntityFeedChannelID + "&TransactionTypeID=" + TransactionTypeID + "&InterCompanyUniversalTransactionID=" + InterCompanyUniversalTransactionID + "&TransactionDateTime=" + TransactionDateTime + "&AccountHeadNumber=" + AccountHeadNumber + "&FeedChannelID=" + FeedChannelID + "&LineID=" + LineID + "&Currency=" + Currency + "&UniversalTransactionID=" + UniversalTransactionID + "&PostingTypeID=" + PostingTypeID + "&AddressID=" + AddressID + "&Showstatus=" + Showstatus + "&id=" + id);

        }

        else if (TransactionTypeID == 14 || TransactionTypeID == 15) {
            $(".RePortTiles").html(transactiontype);
            /*  $("#NewChecklist").modal("open");*/
            $(".ReportFrames").attr("src", "/Home/Goods_Trans_Productions?EntityFeedChannelID=" + EntityFeedChannelID + "&TransactionTypeID=" + TransactionTypeID + "&InterCompanyUniversalTransactionID=" + InterCompanyUniversalTransactionID + "&TransactionDateTime=" + TransactionDateTime + "&AccountHeadNumber=" + AccountHeadNumber + "&FeedChannelID=" + FeedChannelID + "&LineID=" + LineID + "&Currency=" + Currency + "&UniversalTransactionID=" + UniversalTransactionID + "&PostingTypeID=" + PostingTypeID + "&AddressID=" + AddressID + "&Showstatus=" + Showstatus + "&id=" + id);

        }
    });

    $(document).on("click", ".PrintVaucher", function ()
    {

        var EntityFeedChannelID = $(this).attr("entityfeedchannelid");
        var TransactionTypeID = $(this).attr("transactiontypeid");
        var InterCompanyUniversalTransactionID = 0;
        var TransactionDateTime = "";
        var AccountHeadNumber = "";
        var FeedChannelID = 0;
        var LineID = 0;
        var Currency = "INR";
        var UniversalTransactionID = $(this).attr("universaltransactionid");
        var PostingTypeID = 1;
        var AddressID = $(this).attr("addressid");
        var Showstatus = $(this).attr("Showstatus");
        if (Showstatus == "" || Showstatus == undefined) {
            Showstatus = 1;
        }
        var transactiontype = $(this).attr("transactiontype");
        var id = $(this).attr("id");
        if (TransactionTypeID == 1 || TransactionTypeID == 2 || TransactionTypeID == 8 || TransactionTypeID == 9) {
            $(".RePortTiles").html(transactiontype);
            /*  $("#NewChecklist").modal("open");*/
            $(".ReportFrames").attr("src", "/Home/Sale_Purchase_Vauchers?EntityFeedChannelID=" + EntityFeedChannelID + "&TransactionTypeID=" + TransactionTypeID + "&InterCompanyUniversalTransactionID=" + InterCompanyUniversalTransactionID + "&TransactionDateTime=" + TransactionDateTime + "&AccountHeadNumber=" + AccountHeadNumber + "&FeedChannelID=" + FeedChannelID + "&LineID=" + LineID + "&Currency=" + Currency + "&UniversalTransactionID=" + UniversalTransactionID + "&PostingTypeID=" + PostingTypeID + "&AddressID=" + AddressID + "&Showstatus=" + Showstatus + "&id=" + id);

        }
        else if (TransactionTypeID == 5 || TransactionTypeID == 6 || TransactionTypeID == 7 || TransactionTypeID == 10) {
            $(".RePortTiles").html(transactiontype);
            /*  $("#NewChecklist").modal("open");*/
            $(".ReportFrames").attr("src", "/Home/InCome_Expense_Vauchers?EntityFeedChannelID=" + EntityFeedChannelID + "&TransactionTypeID=" + TransactionTypeID + "&InterCompanyUniversalTransactionID=" + InterCompanyUniversalTransactionID + "&TransactionDateTime=" + TransactionDateTime + "&AccountHeadNumber=" + AccountHeadNumber + "&FeedChannelID=" + FeedChannelID + "&LineID=" + LineID + "&Currency=" + Currency + "&UniversalTransactionID=" + UniversalTransactionID + "&PostingTypeID=" + PostingTypeID + "&AddressID=" + AddressID + "&Showstatus=" + Showstatus + "&id=" + id);

        }
        else if (TransactionTypeID == 3 || TransactionTypeID == 4) {
            $(".RePortTiles").html(transactiontype);
            /*  $("#NewChecklist").modal("open");*/
            $(".ReportFrames").attr("src", "/Home/PaymentIn_Out_Vauchers?EntityFeedChannelID=" + EntityFeedChannelID + "&TransactionTypeID=" + TransactionTypeID + "&InterCompanyUniversalTransactionID=" + InterCompanyUniversalTransactionID + "&TransactionDateTime=" + TransactionDateTime + "&AccountHeadNumber=" + AccountHeadNumber + "&FeedChannelID=" + FeedChannelID + "&LineID=" + LineID + "&Currency=" + Currency + "&UniversalTransactionID=" + UniversalTransactionID + "&PostingTypeID=" + PostingTypeID + "&AddressID=" + AddressID + "&Showstatus=" + Showstatus + "&id=" + id);

        }
        else if (TransactionTypeID == 12 || TransactionTypeID == 13) {
            $(".RePortTiles").html(transactiontype);
            /*  $("#NewChecklist").modal("open");*/
            $(".ReportFrames").attr("src", "/Home/Goods_Rec_Transfer?EntityFeedChannelID=" + EntityFeedChannelID + "&TransactionTypeID=" + TransactionTypeID + "&InterCompanyUniversalTransactionID=" + InterCompanyUniversalTransactionID + "&TransactionDateTime=" + TransactionDateTime + "&AccountHeadNumber=" + AccountHeadNumber + "&FeedChannelID=" + FeedChannelID + "&LineID=" + LineID + "&Currency=" + Currency + "&UniversalTransactionID=" + UniversalTransactionID + "&PostingTypeID=" + PostingTypeID + "&AddressID=" + AddressID + "&Showstatus=" + Showstatus + "&id=" + id);

        }

        else if (TransactionTypeID == 14 || TransactionTypeID == 15) {
            $(".RePortTiles").html(transactiontype);
            /*  $("#NewChecklist").modal("open");*/
            $(".ReportFrames").attr("src", "/Home/Goods_Trans_Productions?EntityFeedChannelID=" + EntityFeedChannelID + "&TransactionTypeID=" + TransactionTypeID + "&InterCompanyUniversalTransactionID=" + InterCompanyUniversalTransactionID + "&TransactionDateTime=" + TransactionDateTime + "&AccountHeadNumber=" + AccountHeadNumber + "&FeedChannelID=" + FeedChannelID + "&LineID=" + LineID + "&Currency=" + Currency + "&UniversalTransactionID=" + UniversalTransactionID + "&PostingTypeID=" + PostingTypeID + "&AddressID=" + AddressID + "&Showstatus=" + Showstatus + "&id=" + id);

        }
    });
});

var getUrlParameter = function getUrlParameter(sParam)
{
    var sPageURL = window.location.search.substring(1),
        sURLVariables = sPageURL.split('&'),
        sParameterName,
        i;

    for (i = 0; i < sURLVariables.length; i++) {
        sParameterName = sURLVariables[i].split('=');

        if (sParameterName[0] === sParam) {
            return typeof sParameterName[1] === undefined ? true : decodeURIComponent(sParameterName[1]);
        }
    }
    return false;
};