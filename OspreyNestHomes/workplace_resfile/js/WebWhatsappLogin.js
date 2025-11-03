$(document).on("click", ".ConnectSocialMedia", function () {
    var social_media_name = $(this).attr("social_media_name");
    if (social_media_name == "Web Whats App") {
        $("#whatsapp_contact_channel").modal("open");

    }

});

$(document).on("click", "#btnAddWhatsApp", function () {
    var whatsAppContactNo = $("#whatsAppContactNo").val();
    var whatsAppChannelName = $("#whatsAppChannelName").val();
    if (!whatsAppContactNo) {
        alert("Please enter WhatsApp Contact No.");
        return false;
    }
    if (!whatsAppChannelName) {
        alert("Please enter WhatsApp Channel Name.");
        return false;
    }
    var FeedChannelID = crm_feed_get_feedchannel_from_phone(whatsAppContactNo);
    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    var Social_Media_Id = 17;
    var Contact_Social_Media_ID = whatsAppContactNo;
    var Contact_Social_Media_Name = whatsAppChannelName;
    var SocialMediaSystemID = FeedChannelID;
    var IsConnect = 1;
    
    var result = Insert_SocialMediaContact("Get", "", FeedChannelID, Social_Media_Id,
        Contact_Social_Media_ID, Contact_Social_Media_Name, SocialMediaSystemID, IsConnect);

    if (result.length > 0 && result[0].isconnect) {
        //Insert_SocialMediaContact("Insert", "", LoginFeedChannelID, Social_Media_Id,
        //    Contact_Social_Media_ID, Contact_Social_Media_Name, SocialMediaSystemID, IsConnect);

        ode_insert_contact_social_media_pages("Insert", LoginFeedChannelID, "17", whatsAppChannelName, result[0].socialmediasystemid);
        $("#whatsAppContactNo").val("");
        $("#whatsAppChannelName").val("");
        M.toast({ html: "Channel has been connected successfully." }, 1000);
        $("#whatsapp_contact_channel").modal("close");
        $("#ManageSocialMediaConnectAccount_page").modal("close");

        var scope = angular.element(document.getElementById('feedrefresh')).scope();
        scope.$apply(function () {
            
            scope.SaveSocialMedia('Get');
        });
    }

});

function crm_feed_get_feedchannel_from_phone(mobile_no) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/crm_feed_get_feedchannel_from_phone",
        data: { MobileNo: mobile_no },
        async: false,
        success: function (response) {
            result = response;
        }
    });
    return result;
}

function ode_insert_get_application_user_keys(ApplicationID, FeedChannelID, AuthKey, Token, Status, EntityFeedChannelID, IsValid) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/ode_insert_get_application_user_keys",
        data: { ApplicationID: ApplicationID, FeedChannelID: FeedChannelID, AuthKey: AuthKey, Token: Token, Status: Status, EntityFeedChannelID: EntityFeedChannelID, IsValid: IsValid },
        async: false,
        success: function (response) {
            result = $.parseJSON(response.ActionResult.result);
            if (result.length > 0) {
                var isValid = result[0].isvalid;
                $(".GetWhatsAppQRCode").text("Scan QR Code");
                if (isValid == 0) {
                    $(".GetWhatsAppQRCode").text("Re-Scan QR Code");
                }
            }
        }

    });
    return result;
}