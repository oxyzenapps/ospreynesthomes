var FBaccessToken = "";
var userID = "";
var appId = "";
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
window.fbAsyncInit = function () {
    FB.init({
        appId: appId,
        cookie: true,
        xfbml: true,
        version: 'v23.0'
    });
    FB.AppEvents.logPageView();

};

(function (d, s, id) {
    var js, fjs = d.getElementsByTagName(s)[0];
    if (d.getElementById(id)) { return; }
    js = d.createElement(s); js.id = id;
    js.src = "https://connect.facebook.net/en_US/sdk.js";
    fjs.parentNode.insertBefore(js, fjs);
}(document, 'script', 'facebook-jssdk'));

$(document).on("click", ".ConnectSocialMedia", function () {
    var social_media_name = $(this).attr("social_media_name");
    if (social_media_name == "Facebook") {
        var fbLoginUrl = "https://www.facebook.com/v18.0/dialog/oauth?client_id=860265559611233&redirect_uri=https://www.grapevine.work&scope=email,public_profile&response_type=code";
        //window.open(fbLoginUrl, "_blank");

        checkLoginState('Get Pages');
    }

});
function checkLoginState(type) {
    FB.getLoginStatus(function (response) {
        statusChangeCallback(response, type);
    });
    return FB;
}

function statusChangeCallback(response, type) {  // Called with the results from FB.getLoginStatus().
    console.log('statusChangeCallback');
    console.log(response);                   // The current login status of the person.
    if (response.status === 'connected') {   // Logged into your webpage and Facebook.
        FBaccessToken = response.authResponse.accessToken;
        userID = response.authResponse.userID;
        if (type == "Get Pages") {
            var fields = [
                'id',
                'name',
                'first_name',
                'middle_name',
                'last_name',
                'gender',
                'email']
            FB.api(
                "/" + userID + "/", { fields: fields },
                function (response) {
                    if (response && !response.error) {
                        /* handle the result */
                        var FeedChannelID = $("#user_FeedChannelID").val();
                        var Social_Media_Id = 1;
                        var Contact_Social_Media_ID = response.email;
                        var Contact_Social_Media_Name = response.first_name + " " + response.last_name;
                        var SocialMediaSystemID = userID;
                        var IsConnect = 1;
                        Insert_SocialMediaContact("Insert", "", FeedChannelID, Social_Media_Id,
                            Contact_Social_Media_ID, Contact_Social_Media_Name, SocialMediaSystemID, IsConnect);
                        GetPages(userID);
                    }
                }
            );
        }
        
        //testAPI();
    } else if (response.status === 'unknown') {
        FB.login(function (response) {
            statusChangeCallback(response, type);
        }, {
            scope: 'email,public_profile,pages_show_list,pages_manage_posts,pages_read_engagement',
            config_id: '1088976742685207'
        });
        //FB.login(function (response) {
        //    statusChangeCallback(response)
        //}, {
        //    scope: 'email,public_profile', config_id: '1088976742685207' });
    }
    else {                                 // Not logged into your webpage or we are unable to tell.
        //document.getElementById('status').innerHTML = 'Please log ' +
        //    'into this webpage.';
    }
}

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
function GetPages() {

    //let vid = "https://cdn.grapevine.work/grapevine.work/12998563/140597/VID-10042024_00_23_49_295856.mp4";
    //const fs = require('node:fs');
    //let videoData = require('fs').createReadStream(vid);
    //FB.api(
    //    "/me/videos ",
    //    "POST",
    //    {
    //        "source": videoData,
    //    },
    //    function (response) {
    //        console.log(JSON.stringify(response, null, 4));
    //    }
    //);


    //FB.api(
    //    "/" + userID + "/video_stories", { "upload_phase": "start" },
    //    function (response) {
    //        if (response && !response.error) {
    //            var obj = response.data;
    //        }
    //    }
    //);
    //return false;
    //FB.api(
    //    "/" + userID +"/instagram_accounts",
    //    function (response) {
    //        if (response && !response.error) {
    //            /* handle the result */
    //            var obj = response.data;
    //        }
    //    }
    //);
    //return false;
    FB.api(
        "/me/accounts",
        function (response) {
            if (response && !response.error) {
                /* handle the result */
                var obj = response.data;
                $("#divPages").html("");
                if (obj.length > 0) {
                    $("#FacebookPages").modal("open");
                }
                else {
                    alert("No pages");
                }
                for (let i = 0; i < obj.length; i++) {
                    $("#divPages").append("<div class='crbox'>" +
                        "<input type='checkbox' class='chkFacebookPages' page_id='" + obj[i].id + "' access_token='" + obj[i].access_token +"'>" +
                        "<div class='cr_content'>" +
                        "<span class='flexgrow1 black-text'>" + obj[i].name +"</span>" +
                        "</div>" +
                        "</div>");
                    
                    //FB.api(
                    //    '/me/feed',
                    //    'POST',
                    //    //{ message: 'Awesome!', access_token: obj[i].access_token },
                    //    { message: 'Awesome!', access_token: "EAAMOaC8X12EBOZBSbO5NgDDzZCf9dAOuNC7CK4c5h9GNoVUZA7njBNTFXRczm4jR7KLOnYaCKHbAtFNkY5aptowsJRBZALGUClKMQyjY12nghk6vfZBta29SMRYpz9TfXnCj9Q2DAhDjyEsinL3rnCyxpYfCn6d9OC7TfAG1vjem6ulM1nOnG3f1SyD5BbpTo9Yy9iSodZBcelevJR" },
                    //    function (response) {
                    //        // Insert your code here
                    //    }
                    //);
                }

            }
        }
    );
}

$(document).on("click", ".saveFacebookPages", function () {
    var FeedChannel_ID = $("#user_FeedChannelID").val();
    ode_insert_contact_social_media_pages("Delete", FeedChannel_ID, "1", "", "");
    $(".chkFacebookPages:checked").each(function () {
        var access_token = $(this).attr("access_token");
        var Page_ID = $(this).attr("page_id");
        ode_insert_contact_social_media_pages("Insert", FeedChannel_ID, "1", Page_ID, access_token);
    });
    
    FB.logout(function (response) {
        // User is now logged out of your app
        console.log('User logged out', response);
    });
    
});

$(document).on("click", ".DeleteSocialMedia", function () {
    var social_media_name = $(this).attr("social_media_name");
    if (social_media_name == "Facebook") {
        var FeedChannelID = $(this).attr("feedchannelid");
        var Social_Media_Id = $(this).attr("Social_Media_Id");
        var SocialMediaSystemID = $(this).attr("socialmediasystemid");
        Insert_SocialMediaContact("Delete", "", FeedChannelID, Social_Media_Id,
            "", "", SocialMediaSystemID, "0");

        FB.logout(function (response) {
            // User is now logged out of your app
            console.log('User logged out', response);
            window.location.reload();
        });
    }

});

function ode_insert_contact_social_media_pages(ActionType, FeedChannel_ID, Social_Media_ID, Page_ID, Access_Token) {
    var result = [];
    $.ajax({
        type: "GET",
        url: "/workplace/ode_insert_contact_social_media_pages",
        data: { ActionType: ActionType, FeedChannel_ID: FeedChannel_ID, Social_Media_ID: Social_Media_ID, Page_ID: Page_ID, Access_Token: Access_Token },
        async: false,
        success: function (response) {
            debugger;
            var obj = $.parseJSON(response.ActionResult.result);
            if (obj.length > 0) {
                result = obj;
            }
        }
    });
    return result;
}
