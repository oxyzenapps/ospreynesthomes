
function GetAppID(ActionType, WebsiteID) {
    $.ajax({
        type: "GET",
        url: "/workplace/ode_Insert_website_social_media",
        data: { ActionType: ActionType, WebsiteID: WebsiteID },
        async: false,
        success: function (response) {

            var obj = $.parseJSON(response.ActionResult.result);
            if (obj.length > 0) {
                $.each(obj, function (i) {
                    if (obj[i].social_media_id == 1) {
                        appId = obj[i].appid;
                    }
                })

            }
        }
    });
}
GetAppID("Get", "9");

$(document).on("click", ".ConnectSocialMedia", function () {
    var social_media_name = $(this).attr("social_media_name");
    if (social_media_name == "YouTube") {
        $.ajax({
            type: "GET",
            url: "/YouTube/GoogleLogin",
            async: false,
            data: {},
            success: function (response) {
                window.location.href = response;
            }
        });
        //const clientId = "261542935799-02kjuardha31jag5rmjdvhotfluv7i70.apps.googleusercontent.com";
        //const redirectUri = "http://localhost:58980/Grapevine/Index.html?LoginFrom=YouTube";
        //const scope = "https://www.googleapis.com/auth/youtube.upload";
        //const responseType = "code";
        //const accessType = "offline";
        //const prompt = "consent";

        //const authUrl = "https://accounts.google.com/o/oauth2/v2/auth?" +
        //    "client_id=" + encodeURIComponent(clientId) +
        //    "&redirect_uri=" + encodeURIComponent(redirectUri) +
        //    "&response_type=" + responseType +
        //    "&scope=" + encodeURIComponent(scope) +
        //    "&access_type=" + accessType +
        //    "&prompt=" + prompt;

        //// Trigger redirect
        //window.location.href = authUrl;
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

$(document).on("click", ".DeleteSocialMedia", function () {
    var social_media_name = $(this).attr("social_media_name");
    var accessToken = $(this).attr("contact_social_access_token");
    if (social_media_name == "YouTube") {
        var FeedChannelID = $(this).attr("feedchannelid");
        var Social_Media_Id = $(this).attr("Social_Media_Id");
        var SocialMediaSystemID = $(this).attr("socialmediasystemid");
        Insert_SocialMediaContact("Delete", "", FeedChannelID, Social_Media_Id,
            "", "", SocialMediaSystemID, "0");

        $.ajax({
            type: "GET",
            url: "/YouTube/LogoutFromYouTubeAsync",
            async: false,
            data: { accessToken: accessToken },
            success: function (response) {
                window.location.reload();
            }
        });
    }

});
