var clientId = "";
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
                    if (obj[i].social_media_id == 3) {
                        clientId = obj[i].appid;
                    }
                })

            }
        }
    });
}
GetAppID("Get", "9");
$(document).on("click", ".ConnectSocialMedia", function () {
    var social_media_name = $(this).attr("social_media_name");
    if (social_media_name == "X (Twitter)") {
        checkXLoginState();
        //return false;
        //$.ajax({
        //    type: "GET",
        //    url: "/web/TwitterLogin",
        //    async:false,
        //    data: { },            
        //    success: function (response) {
        //        window.location.href = response;
        //    }
        //});
        
    }

});

//function generateCodeVerifier() {
//    const array = new Uint8Array(32);
//    window.crypto.getRandomValues(array);
//    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
//}

function generateCodeVerifier() {
    const array = new Uint8Array(64);
    window.crypto.getRandomValues(array);
    return btoa(String.fromCharCode(...array))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");
}

async function generateCodeChallenge(verifier) {
    const encoder = new TextEncoder();
    const data = encoder.encode(verifier);
    const digest = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(digest));
    const base64 = btoa(String.fromCharCode.apply(null, hashArray))
        .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return base64;
}
async function checkXLoginState() {
    //const clientId = "YTZzQW9BNy1Fbk8zd2k0cXFLNWI6MTpjaQ";
    //const redirectUri = "http://localhost:58981/Grapevine/Index.html?LoginFrom=X";
    const redirectUri = "https://www.grapevine.work/Grapevine/Index.html?LoginFrom=X";
    const codeVerifier = generateCodeVerifier();
    const codeChallenge = await generateCodeChallenge(codeVerifier); // ✅ AWAIT here

    sessionStorage.setItem('code_verifier', codeVerifier);

    const scopes = "tweet.read tweet.write users.read offline.access";
    const state = generateRandomState();

    const authUrl = `https://twitter.com/i/oauth2/authorize?` +
        `response_type=code&` +
        `client_id=${clientId}&` +
        `redirect_uri=${encodeURIComponent(redirectUri)}&` +
        `scope=${encodeURIComponent(scopes)}&` +
        `state=${state}&` +
        `code_challenge=${codeChallenge}&` +
        `code_challenge_method=S256&` +
        `force_login=true`;

    window.location.href = authUrl;
}

$(document).on("click", ".DeleteSocialMedia", function () {
    var social_media_name = $(this).attr("social_media_name");
    var accessToken = $(this).attr("contact_social_access_token");
    if (social_media_name == "X (Twitter)") {
        var FeedChannelID = $(this).attr("feedchannelid");
        var Social_Media_Id = $(this).attr("Social_Media_Id");
        var SocialMediaSystemID = $(this).attr("socialmediasystemid");
        Insert_SocialMediaContact("Delete", "", FeedChannelID, Social_Media_Id,
            "", "", SocialMediaSystemID, "0");

        window.location.href = 'https://twitter.com/logout';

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

function generateRandomState(length = 32) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let state = '';
    for (let i = 0; i < length; i++) {
        state += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return state;
}