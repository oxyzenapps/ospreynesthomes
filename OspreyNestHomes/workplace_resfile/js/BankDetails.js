function dom_pxvalue() {
    var window_width = $(window).width();
    if (window_width > 425) {
        window_width = 425
    }
    else if (window_width > 1024) {
        window_width = 1024
    }
    $("[dompx_prop]").each(function () {
        var domcssprop = $(this).attr("dompx_prop")
        var domindexprop = domcssprop.split(",");
        var domcssvalue = $(this).attr("dompx_value")
        var domindexvalue = domcssvalue.split(",");
        var dompxcssstring = "";
        for (var i = 0; i < domindexprop.length; i++) {
            dompxcssstring = dompxcssstring + domindexprop[i] + ":" + window_width / domindexvalue[i] + "px;";
        }
        $(this).attr("style", dompxcssstring)
    });
}

$(document).on("click", ".GetContactCards", function ()
{
    GetContactCartDetails();
});

function GetContactCartDetails()
{
    $.ajax({
        url:"/Home/_GetCustomerCartDetails",
        data:{},
        success: function (Response)
        {
            $(".CustomerCardDetails").html(" ");
            $(".CustomerCardDetails").append(Response);
        }
    });

    $("#PaymentByUser_MyCards").modal("open");
   
}

$(document).on("click", ".delete_card", function ()
{
    var ContactCardsID = $(this).attr("contactcardsid");
    $.ajax({
        url:"/Home/Delelte_Card",
        data:{ContactCardsID:ContactCardsID},
        success: function (Response)
        {
            GetContactCartDetails();
        }
    });
  
});


$(document).on("click", ".Save_Card", function ()
{
 
    var ContactCardsID = "0";
    var cardnumber = $("#CustomerCardNumber").val();
    var nickname = $("#CardHolderName").val();
    var card_month = $('#CardSelectedMonth option:selected').val();
    var select_year = $('#CardSelectedYear option:selected').val();
    var customerissuingBank = "";
    var customercnMin = "";
    var customercnMax = "";
    var customercvvR = "";
    var customercvvL = "";
    var customerexpR = "";
    var customerisActive = "";
    var customerisIndian = "";
    var customerauthModes = "";
    var customerissuingBankCode = "";
    var customerpaymentMode = "";
    var customerchannelName = "";
    var customerchannelCode = "";

    if(cardnumber == null || cardnumber == undefined || cardnumber == "")
    {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Card Number</div></div>' });
        return false;
    }
    else if (nickname == null || nickname == undefined || nickname == "")
    {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Name</div></div>' });
        return false;
    }
    else if (card_month == null || card_month == undefined || card_month == "")
    {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Card Months</div></div>' });
        return false;
    }
    else if (select_year == null || select_year == undefined || select_year == "")
    {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Card Year</div></div>' });
        return false;
    }
    else
    {
        $.ajax({
            url: "/Home/InsertContactCards_Novagolds",
            data: {
                ContactCardsID:ContactCardsID,cardnumber:cardnumber,nickname:nickname,card_month:card_month, select_year: select_year, customerissuingBank: customerissuingBank,
                customercnMin:customercnMin, customercnMax: customercnMax, customercvvR: customercvvR, customercvvL: customercvvL, customerexpR: customerexpR, customerisActive: customerisActive,
                customerisIndian: customerisIndian, customerauthModes: customerauthModes, customerissuingBankCode: customerissuingBankCode, customerpaymentMode: customerpaymentMode,
                customerchannelName:customerchannelName,customerchannelCode:customerchannelCode
            },
            success: function (Response) {

                M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Card Save Done</div></div>' });
                GetContactCartDetails();
            }
        });
    }

});


$(document).on("click", ".Save_Card", function () {

    var ContactCardsID = "0";
    var cardnumber = $("#CustomerCardNumber").val();
    var nickname = $("#CardHolderName").val();
    var card_month = $('#CardSelectedMonth option:selected').val();
    var select_year = $('#CardSelectedYear option:selected').val();
    var customerissuingBank = "";
    var customercnMin = "";
    var customercnMax = "";
    var customercvvR = "";
    var customercvvL = "";
    var customerexpR = "";
    var customerisActive = "";
    var customerisIndian = "";
    var customerauthModes = "";
    var customerissuingBankCode = "";
    var customerpaymentMode = "";
    var customerchannelName = "";
    var customerchannelCode = "";

    if (cardnumber == null || cardnumber == undefined || cardnumber == "") {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Card Number</div></div>' });
        return false;
    }
    else if (nickname == null || nickname == undefined || nickname == "") {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Name</div></div>' });
        return false;
    }
    else if (card_month == null || card_month == undefined || card_month == "") {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Card Months</div></div>' });
        return false;
    }
    else if (select_year == null || select_year == undefined || select_year == "") {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Select Card Year</div></div>' });
        return false;
    }
    else {
        $.ajax({
            url: "/Home/InsertContactCards_Novagolds",
            data: {
                ContactCardsID: ContactCardsID, cardnumber: cardnumber, nickname: nickname, card_month: card_month, select_year: select_year, customerissuingBank: customerissuingBank,
                customercnMin: customercnMin, customercnMax: customercnMax, customercvvR: customercvvR, customercvvL: customercvvL, customerexpR: customerexpR, customerisActive: customerisActive,
                customerisIndian: customerisIndian, customerauthModes: customerauthModes, customerissuingBankCode: customerissuingBankCode, customerpaymentMode: customerpaymentMode,
                customerchannelName: customerchannelName, customerchannelCode: customerchannelCode
            },
            success: function (Response)
            {
                M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Card Save Done</div></div>' });
                GetContactCartDetails();
            }
        });
    }
});


$(document).on("click", ".SaveUpi", function () {
    var UPIID = $(this).attr("upiid");
    var UPIVirtualAddress = $(".UPIVirtualAddress").val();
    if (UPIID==null||UPIID==""||UPIID==undefined)
    {
        UPIID = 0;
    }
    if (UPIVirtualAddress == null || UPIVirtualAddress == "" || UPIVirtualAddress == undefined)
    {
        M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Enter Upi Address</div></div>' });
    }
    else
    {

        $.ajax({
            url: "/Home/ContactUPIaddressesProcedure",
            data: { UPIID: UPIID, UPIVirtualAddress: UPIVirtualAddress },
            success: function (Response) {
                M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Save done</div></div>' });
               
            }
        });
    }
   
    GetUpiAccounts();
    
 });


$(document).on("click", ".delete_card", function () {
    var ContactCardsID = $(this).attr("contactcardsid");
    $.ajax({
        url: "/Home/Delelte_Card",
        data: { ContactCardsID: ContactCardsID },
        success: function (Response) {
            GetContactCartDetails();
        }
    });

});

$(document).on("click", ".DeleteUpiCard", function ()
{
    var upivirtualaddress = $(this).attr("upivirtualaddress");
    $.ajax({
        url: "/Home/DeleteUPIAccount",
        data:{UPIVirtualAddress:upivirtualaddress},
        success: function (Response)
        {
            
        }
    });
    GetUpiAccounts();
});
$(document).on("click", ".EditUPIVirtualAddress", function () {
    var upivirtualaddress = $(this).attr("upivirtualaddress");
    var upiid = $(this).attr("upiid");
    var upirefno = $(this).attr("upirefno");
    $(".SaveUpi").attr("upiid", upiid);
    $(".SaveUpi").attr("upirefno", upirefno);
    $(".UPIVirtualAddress").val(upivirtualaddress);
    $("#PaymentByUser_MyNewUpi").modal("open");
});



$(document).on("click", ".GetAllUpiAccounts", function ()
{

    GetUpiAccounts();
});

function GetUpiAccounts()
{
    $.ajax({
        url:"/Home/_GetUpiAccounts",
        data:{},
        success: function (response)
        {
            $(".allUpiaccount").html(" ");
            $.each(response, function (i)
            {              
                $(".allUpiaccount").append('<div class="d-flex alignv grey-text text-darken-2 borderbottom1pxed padding5pxtb f15px SetDefaultUpi" UPIID="' + response[i].UPIID + '">' +
                        '<a class="d-flex fg1 alignv  white brds5px waves-effect black-text" href="#!">'+
                            '<img src="../workplace_resfile/images/icons/upiicon.png" class="box40px mw40px mr10px">'+
                            '<div class="bold_ex">' + response[i].UPIVirtualAddress + '</div>' +
                        '</a>'+
                        '<a href="#!" class="box35px mw35px point-flex circle waves-effect material-icons mrlpx EditUPIVirtualAddress"  UPIVirtualAddress="' + response[i].UPIVirtualAddress + '"  UPIID="' + response[i].UPIID + '"  UPIRefNo="' + response[i].UPIRefNo + '" >edit</a><a href="#!" class="box35px mw35px point-flex waves-effect red-text circle material-icons mrlpx DeleteUpiCard"  UPIVirtualAddress="' + response[i].UPIVirtualAddress + '">delete</a>' +
                    '</div>'); 
            });
        }
    });

    $("#PaymentByUser_MyUpiId").modal("open");
}

$(document).on("click", ".GetAllwallets", function () {

    GetWallteAccounts();
});
$(document).on("click", ".EditWallet", function () {

    var WalletID = $(this).attr("walletid");
    var WalletNetworkID = $(this).attr("walletnetworkid");
    var WalletAccountNo = $(this).attr("walletaccountno");
    var LinkedMobileNo = $(this).attr("linkedmobileno");
    var Status = "Active";
    var Primary = "";
    var type = "Delete";
    $("#LinkMobileNumber").val(LinkedMobileNo);
    $(".SaveWalletAccounts").attr("WalletID", WalletID);
    $(".SaveWalletAccounts").attr("WalletNetworkID", WalletNetworkID);
    $(".SaveWalletAccounts").attr("WalletAccountNo", WalletAccountNo);
    $(".SaveWalletAccounts").attr("LinkedMobileNo", LinkedMobileNo);
    $(".SaveWalletAccounts").attr("Primary", Primary);


    $("#PaymentByUser_MyNewWallet").modal("open");
});


$(document).on("click", ".DelWallet", function ()
{
    var WalletID = $(this).attr("walletid");
    var WalletNetworkID = $(this).attr("walletnetworkid");
    var WalletAccountNo = $(this).attr("walletaccountno");
    var LinkedMobileNo = $(this).attr("linkedmobileno");
    var Status = "Active";
    var Primary= "";
    var type ="Delete";
    $.ajax({
        url: "/Home/DeleteWalletAccount",
        data: { WalletID: WalletID, WalletNetworkID: WalletNetworkID, WalletAccountNo:WalletAccountNo,LinkedMobileNo:LinkedMobileNo,Status:Status,Primary:Primary,type:type},
        success: function (Response)
        {
            
        }
    });
    GetUpiAccounts();
});

$(document).on("click", ".SaveWalletAccounts", function ()
{
   
    var WalletID = 0;
    var WalletNetworkID = $(".Wallets[checked]").val();  
    var WalletAccountNo = $("#LinkMobileNumber").val();
    var LinkedMobileNo = $("#LinkMobileNumber").val();
    var Status = "Active";
    var Primary = "";
    var type = "Save";
    $.ajax({
        url: "/Home/InsertContactWalletAC",
        data: { WalletID: WalletID, WalletNetworkID: WalletNetworkID, WalletAccountNo: WalletAccountNo, LinkedMobileNo: LinkedMobileNo, Status: Status, Primary: Primary, type: type },
        success: function (Response)
        {
            M.toast({ html: '<div class="d-flex w100 alignv"><i class="material-icons green-text text-lighten-2 mr5px scalezero_ani">check_circle</i><div class="fg1">Save done</div></div>' });
        }
    });
    GetWallteAccounts();
});

function GetWallteAccounts()
{
    var WalletID = 0;
    $.ajax({
        url:"/Home/GetApplicantWallitACcount",
        type:'Get',
        data:{WalletID:WalletID},
        async: false,
        success: function (response)
        {
            $(".GetAllWallets").html("");
            $.each(response, function (i)
            {
                $(".GetAllWallets").append('<div class="d-flex alignv grey-text text-darken-2 borderbottom1pxed padding5pxtb f15px selectdeafultwallet" WalletAccountNo="' + response[i].WalletAccountNo + '" WalletID="' + response[i].WalletID + '" LinkedMobileNo="' + response[i].LinkedMobileNo + '" WalletNetworkID="' + response[i].WalletNetworkID + '">' +
                        '<a class="d-flex black-text fg1 alignv  white brds5px waves-effect" href="#!">'+
                            '<img src="' + response[i].ImagePath + '" class="box40px mw40px mr10px">' +
                            '<div class="bold_ex">' + response[i].Wallet_Network_Description + '</div>' +
                        '</a>'+
                        '<a href="#!" class="box35px mw35px point-flex circle waves-effect material-icons mrlpx EditWallet" WalletAccountNo="' + response[i].WalletAccountNo + '" WalletID="' + response[i].WalletID + '" LinkedMobileNo="' + response[i].LinkedMobileNo + '" WalletNetworkID="' + response[i].WalletNetworkID + '">edit</a>' +
                        '<a href="#!" class="box35px mw35px point-flex waves-effect red-text circle material-icons mrlpx DelWallet" WalletAccountNo="' + response[i].WalletAccountNo + '" WalletID="' + response[i].WalletID + '" LinkedMobileNo="' + response[i].LinkedMobileNo + '" WalletNetworkID="' + response[i].WalletNetworkID + '">delete</a>' +
                    '</div>');
            });
        }
    });
    $("#PaymentByUser_MyWallet").modal("open");

}

$(document).on("click", ".GetAllNetBanks", function () {

    GetAllNetBankingBanks();
});

function GetAllNetBankingBanks()
{
    $.ajax({
        url: "/Home/GetAllNetBankingBanks",
        data: {},
        success: function (response) {
            $(".AllNetBankingBanks").html(" ");
            $.each(response, function (i) {
                $(".AllNetBankingBanks").append('<div class="bankinformtion waves-effect select-dropdown DefualtBanks" bankid="' + response[i].BankID + '">' +
                    '<img src="' + response[i].BankLogo + '" class="bankimage vam">' +
                    '<div class="bankinformation_title d-flex aligntop"> <i class="fa fa-university banktite_icon" aria-hidden="true"></i><div class="alignv_s">' + response[i].BankLongName + '</div></div>' +
                '</div>');
            });
        }
    });
    $("#PaymentByUser_MyBanks").modal("open");
}

$(document).on("click", ".GetAllRtgsBanks", function () {

    GetAllRtgsBanks();
});

function GetAllRtgsBanks() {
    $.ajax({
        url: "/Home/GetAllRtgsBanks",
        data: {},
        success: function (response) {
            $(".AllNetBankingBanks").html(" ");
            $.each(response, function (i) {
                $(".AllNetBankingBanks").append('<div class="bankinformtion waves-effect select-dropdown DefualtBanks" bankid="' + response[i].BankID + '">' +
                    '<img src="' + response[i].BankSmallDisplayLogo + '" class="bankimage vam">' +
                    '<div class="bankinformation_title d-flex aligntop"> <i class="fa fa-university banktite_icon" aria-hidden="true"></i><div class="alignv_s">' + response[i].BankLongName + '</div></div>' +
                '</div>');
            });
        }
    });
    $("#PaymentByUser_MyBanks").modal("open");
}



$(document).on("click", ".cardselected", function ()
{
    var CardID= $(this).attr("contactcardsid");
    var WalletID = $(".DefaultWalletID").attr("defaultwalletid");
    var BankID = $(".DefaultBankID").attr("defaultbankid");
    var UPIIID = $(".DefaultUPIID").attr("defaultupiid");
    var DefaultRtgsBankID = $(".DefaultRtgsBankID").attr("defaultrtgsbankid");
    crm_insert_feed_FeedChannel_paymentpreferences(CardID, WalletID, BankID, UPIIID, DefaultRtgsBankID);
});
$(document).on("click", ".DefualtBanks", function () {
    var CardID = $(".DefaultCardID").attr("defaultcardid");
    var WalletID = $(".DefaultWalletID").attr("defaultwalletid");
    var BankID = $(this).attr("bankid");
    var UPIIID = $(".DefaultUPIID").attr("defaultupiid");
    var DefaultRtgsBankID = $(".DefaultRtgsBankID").attr("defaultrtgsbankid");
    crm_insert_feed_FeedChannel_paymentpreferences(CardID, WalletID, BankID, UPIIID, DefaultRtgsBankID);
});
$(document).on("click", ".SetDefaultUpi", function () {
    var CardID = $(".DefaultCardID").attr("defaultcardid");
    var WalletID = $(".DefaultWalletID").attr("defaultwalletid");
    var BankID = $(".DefaultBankID").attr("defaultbankid");
    var UPIIID = $(".DefaultUPIID").attr("defaultupiid");
    var DefaultRtgsBankID = $(".DefaultRtgsBankID").attr("defaultrtgsbankid");
    crm_insert_feed_FeedChannel_paymentpreferences(CardID, WalletID, BankID, UPIIID, DefaultRtgsBankID);
});
$(document).on("click", ".selectdeafultwallet", function () {
    var CardID = $(".DefaultCardID").attr("defaultcardid");
    var WalletID = $(this).attr("walletid");
    var BankID = $(".DefaultBankID").attr("defaultbankid");
    var UPIIID = $(".DefaultUPIID").attr("defaultupiid");
    var DefaultRtgsBankID = $(".DefaultRtgsBankID").attr("defaultrtgsbankid");
    crm_insert_feed_FeedChannel_paymentpreferences(CardID, WalletID, BankID, UPIIID, DefaultRtgsBankID);
});
$(document).on("click", ".DefualtBanks", function () {
    var CardID = $(".DefaultCardID").attr("defaultcardid");
    var WalletID = $(this).attr("walletid");
    var BankID = $(".DefaultBankID").attr("defaultbankid");
    var UPIIID = $(".DefaultUPIID").attr("defaultupiid");
    var DefaultRtgsBankID = $(this).attr("bankid");
    crm_insert_feed_FeedChannel_paymentpreferences(CardID, WalletID, BankID, UPIIID, DefaultRtgsBankID);
});

function crm_insert_feed_FeedChannel_paymentpreferences(CardID, WalletID, BankID, UPIIID, DefaultRtgsBankID)
{
       
    $.ajax({
        url:"/Home/crm_insert_feed_FeedChannel_paymentpreferences",
        data: { CardID: CardID, WalletID: WalletID, BankID: BankID, UPIIID: UPIIID, DefaultRtgsBankID:DefaultRtgsBankID},
        success: function (Response)
        {
        }
    });
}
