$(document).on("click", ".ConnectSocialMedia", function () {
    var social_media_name = $(this).attr("social_media_name");
    if (social_media_name == "Linkedin") {
        //const clientId = '77i1krixywydt5'; // Replace with your LinkedIn app Client ID
        const clientId = GetLinkedInAppID("Get", "9");
        //const redirectUri = 'https://www.linkedin.com/developers/tools/oauth/redirect'; // Replace with your Redirect URI
        const redirectUri = 'https://www.grapevine.work/Grapevine/Index.html?LoginFrom=LinkedIn';

        //function loginWithLinkedIn() {
        const linkedInAuthUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=profile%20email%20openid%20w_member_social`;
        window.location.href = linkedInAuthUrl;
    }

});

function GetLinkedInAppID(ActionType, WebsiteID) {
    var appId = "";
    $.ajax({
        type: "GET",
        url: "/workplace/ode_Insert_website_social_media",
        data: { ActionType: ActionType, WebsiteID: WebsiteID },
        async: false,
        success: function (response) {

            var obj = $.parseJSON(response.ActionResult.result);
            if (obj.length > 0) {
                $.each(obj, function (i) {
                    if (obj[i].social_media_id == 8) {
                        appId = obj[i].appid;
                    }
                });

            }
        }
    });
    return appId;
}


$(document).on("click", ".DeleteSocialMedia", function () {
    var social_media_name = $(this).attr("social_media_name");
    if (social_media_name == "Linkedin") {
        var FeedChannelID = $(this).attr("feedchannelid");
        var Social_Media_Id = $(this).attr("Social_Media_Id");
        var SocialMediaSystemID = $(this).attr("socialmediasystemid");
        Insert_SocialMediaContact("Delete", "", FeedChannelID, Social_Media_Id,
            "", "", SocialMediaSystemID, "0");

        window.location.reload();

    }

});

function Insert_SocialMediaContact(ActionType, Contact_ID, FeedChannelID, Social_Media_Id,
    Contact_Social_Media_ID, Contact_Social_Media_Name, SocialMediaSystemID, IsConnect) {
    var result = [];
    $.ajax({
        type: "GET",
        url: "/workplace/Insert_SocialMediaContact",
        data: {
            ActionType: ActionType, Contact_ID: Contact_ID, FeedChannelID: FeedChannelID, Social_Media_Id: Social_Media_Id,
            Contact_Social_Media_ID: Contact_Social_Media_ID, Contact_Social_Media_Name: Contact_Social_Media_Name, SocialMediaSystemID: SocialMediaSystemID, IsConnect: IsConnect
        },
        async: false,
        success: function (response) {
            var obj = $.parseJSON(response.ActionResult.result);
            if (obj.length > 0) {
                result = obj;
            }
        }
    });
    return result;
}