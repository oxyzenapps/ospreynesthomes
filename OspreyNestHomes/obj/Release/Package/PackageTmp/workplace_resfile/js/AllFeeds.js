//window['__onGCastApiAvailable'] = function (isAvailable) {
//    if (isAvailable) {
//        initializeCastApi();
//    }
//};
//initializeCastApi = function () {
//    cast.framework.CastContext.getInstance().setOptions({
//        receiverApplicationId: chrome.cast.media.DEFAULT_MEDIA_RECEIVER_APP_ID,
//        autoJoinPolicy: chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED
//    });
   
//};
var desktop = "";
var isMobile = {
    Android: function () {
        return navigator.userAgent.match(/Android/i);
    },
    BlackBerry: function () {
        return navigator.userAgent.match(/BlackBerry/i);
    },
    iOS: function () {
        return navigator.userAgent.match(/iPhone|iPad|iPod/i);
    },
    Opera: function () {
        return navigator.userAgent.match(/Opera Mini/i);
    },
    Windows: function () {
        return navigator.userAgent.match(/IEMobile/i) || navigator.userAgent.match(/WPDesktop/i);
    },
    any: function () {
        return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
    }
};
if (!isMobile.any()) {
    desktop = "Desktop";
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
holdemoji();
function holdemoji() {
$(".like-feedback-btn").bind("taphold", tapholdHandler);

function tapholdHandler(event) {
$(this).addClass("showemoji");
$(".fixbackdrop").show();
}
}

function feedpostwithphoto(id) {
    $(id).modal({

        onOpenEnd: function (modal, trigger) {
            var FeedID = $(id).attr("FeedID");
              if (FeedID != undefined) {
                if ($(id).hasClass("hasvideo")) {
                    $(id).find(".headerfixer").addClass("hf_fixed");
                } else {
                    $(id).find(".headerfixer").removeClass("hf_fixed");
                }

            }

            openFullscreen($("body")[0]);



        },
        onCloseStart: function (modal, trigger) {


            if ($(id).hasClass("hasvideo")) {
                $(id).attr("playvideotime", $(id).find('#' + $(id).attr("playvideoid")).attr("videocurrenttime"));
            }
            var FeedID = $("#Comment_Post").attr("FeedID");
            if (FeedID == undefined) {
                FeedID = $(id).attr("FeedID");
            }
            var EntityID = $("#EntityID").val();
            var EntityTypeID = $("#EntityTypeID").val();
            var ContactID = $("#customer_applicant").val();
            getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, "Refresh");
            $("#FeedDetailForComment").html(""); $("#CommentDetailOfFeed").html("");
            $("#feedpostwithphoto #AllPhotos").html("");
            $(id).removeAttr("FeedID");

            closeFullscreen();

        },
        onCloseEnd: function (modal, trigger) {
            if ($(id).hasClass("hasvideo")) {
                var getplayprevtime = $(id).attr("playvideotime")
                var getplayprevid = $(id).attr("playvideoid")
                $("#" + getplayprevid).removeClass("waiting");
                videoSelfplay($("#" + getplayprevid), getplayprevtime)

            }
            if ($(".audio_self_player").length > 0) {
                var playtimeaudio = $(".audio_self_player").get(0).currentTime;
            }

        }
    });

}

$(document).ready(function () {
$(".FeedLocation").each(function () {
var Latitude = $(this).attr("Latitude");
var Longitude = $(this).attr("Longitude");
var address = $(this).attr("address");
SetmapToLocation(Latitude, Longitude, address, $(this));
});
$(document).on("click", ".MarkRead", function () {
var MyFeedChannelID = $("#user_FeedChannelID").val();
$(".MessageThroughNoti").find(".gotofeedsgroup").each(function () {
var FeedID = $(this).attr("FeedID");
MarkAsRead(MyFeedChannelID, FeedID)
});


if ($("#chat_notification").hasClass("open")) {
    $(this).parent().parent().prev().remove();
    $("#chat_notification").modal("close");
}
if ($("#common_notification").hasClass("open")) {
    var pubnubchannel = $(this).attr("pubnubchannel");
    var FeedID = $(this).attr("FeedID");
    $(".MarkRead[pubnubchannel='" + pubnubchannel + "'][FeedID='" + FeedID + "']").parent().parent().prev().remove();
    $(".MarkRead[pubnubchannel='" + pubnubchannel + "'][FeedID='" + FeedID + "']").parent().parent().remove();
    if ($("#common_notification").find(".CommonThroughNoti").length == 0) {
        $("#common_notification").modal("close");
    }
    
}

});
function MarkAsRead(MyFeedChannelID, FeedID) {
$.ajax({
type: "GET",
url: "/workplace/MarkAsRead",
data: { LoginFeedChannelID: MyFeedChannelID, FeedID: FeedID },
async: false,
success: function (response) {

}
})
}
feedpostwithphoto("#feedpostwithphoto")
$("#feedimgscreen").modal({

onOpenEnd: function (modal, trigger) {
var FeedID = $("#feedimgscreen").attr("FeedID");
var ObjectID = $("#feedimgscreen").attr("ObjectID");
if (FeedID != undefined) {
setTimeout(function () { GetAllSinglePhotos(FeedID, ObjectID) }, 1000);

if ($("#feedimgscreen").hasClass("hasvideo")) {
$("#feedimgscreen").find(".headerfixer").addClass("hf_fixed");

} else {
$("#feedimgscreen").find(".headerfixer").removeClass("hf_fixed");
}

}

},
onCloseStart: function (modal, trigger) {

var FeedID = $("#Comment_Post").attr("FeedID");
var EntityID = $("#EntityID").val();
var EntityTypeID = $("#EntityTypeID").val();
var ContactID = $("#customer_applicant").val();
$("#FeedDetailForComment").html(""); $("#CommentDetailOfFeed").html("");
$("#feedimgscreen #AllSinglePhotos").html("");
$("#feedimgscreen").removeAttr("FeedID")
}
});

});
function muiscwindow() {
 $("#musicplayscreen").modal({
onOpenStart: function (modal, trigger) {
 $("#musicplayerwidget").modal("close");
},
onCloseStart: function (modal, trigger) {
    if ($(".audio_self_player").get(0) != undefined) {
        if ($(".audio_self_player").get(0).paused == false) {
            if ($("#musicplayer").hasClass("open") == true) {
                if ($("#musicplayerwidget").hasClass("open") == false) {
                    $("#musicplayerwidget").modal("open");
                }
            }
        } else {
            $("body").removeClass("audioselfpaly_active")
        }
    }
}
});
fixedActionBTN()
}

var BindCount = 0;
$(document).on("click", ".SinglePhoto", function () {
    BindCount = 0;
    var From = $(this).attr("From");
    $("#AllSinglePhotos").attr("From", From);
var FeedID = $(this).attr("FeedID");
var ObjectID = $(this).attr("ObjectID");
    OpenSinglePhoto(FeedID, ObjectID, From);
});



function UserProfileSlide(FeedID, From) {
    var count = 0;
    $("#AllSinglePhotos").scroll(function () {
       var slideload = $("#AllSinglePhotos .waitfordata")[0].getBoundingClientRect();
       if (slideload.left == 0) {
           if (count == 1) {
               var From = $(this).attr("From");
               if (From == "SingleSliderLogo" || From == "SingleSliderBanner") {
                   var FeedID = $(this).attr("FeedID");
                   Profile_LogoBanner_FeedID(FeedID, From);
                   $("#AllSinglePhotos .waitfordata").prev()[0].scrollIntoView();
               }
           }
        }
    });
    count = 1;
    $("#AllSinglePhotos .waitfordata").prev()[0].scrollIntoView();
}
 
function OpenSinglePhoto(FeedID, ObjectID, From) {
$("#feedimgscreen").modal("open");
$("#feedimgscreen").attr("FeedID", FeedID);
    $("#feedimgscreen").attr("ObjectID", ObjectID);

    if (FeedID != undefined) {
        GetAllSinglePhotos(FeedID, ObjectID, From);
        UserProfileSlide(FeedID, From)
        
//setTimeout(function () { GetAllSinglePhotos(FeedID, ObjectID) }, 1000);

if ($("#feedimgscreen").hasClass("hasvideo")) {
$("#feedimgscreen").find(".headerfixer").addClass("hf_fixed");

} else {
$("#feedimgscreen").find(".headerfixer").removeClass("hf_fixed");
}

}
}
$(document).on("click", ".OpenWebshareLink", function () {
var Link = $(this).attr("Link");
if (Link.indexOf("https://www.grapevine.work/") != -1) {
DatingPage(Link);
}
else {
window.location.href = "intent://" + Link +"#Intent;scheme=https;open=sharedlink;end"
}
});
function DatingPage(Link) {
$('#gravine_browser').modal("open");
$("iframe[name=gravine_browser]").attr("src", Link);
$("body").css("overflow", "hidden");
document.getElementById('gravine_browser_iframe').onload = function () {
    $(".pageloader").removeClass("showloader");
    $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
    var backtohomefromiframe_id=$("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".CloseDatingIframe");
var backtohomefromiframeNews = $("iframe[name=gravine_browser]").contents().find(".CloseNewsIframe");
$(backtohomefromiframe).click(function () {
$("body").css("overflow", "scroll");
$("#gravine_browser_iframe").html("");
$(".pageloader").removeClass("showloader");
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").attr("src", "");
});
$(backtohomefromiframe_id).click(function () {
    $("body").css("overflow", "scroll");
    $("#gravine_browser_iframe").html("");
    $(".pageloader").removeClass("showloader");
    $('#gravine_browser').modal("close");
    $("iframe[name=gravine_browser]").attr("src", "");
});
$(backtohomefromiframeNews).click(function () {
$("body").css("overflow", "scroll");
$("#gravine_browser_iframe").html("");
$(".pageloader").removeClass("showloader");
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").attr("src", "");
});
};

}
function GetAllSinglePhotos(FeedID, ObjectID,From) {
$.ajax({
type: "GET",
url: "/workplace/GetAllSinglePhotosFeed",
data: { FeedID: FeedID, ObjectID: ObjectID, ObjectTypeID: "5", FeedTypeID: "0", Isposted: "1" },
async: false,
success: function (response) {
//$(".postwithgroup[ObjectID='" + ObjectID + "'][FeedID='" + FeedID + "'").attr("mode", "toremove");
//$(response).insertAfter($(".postwithgroup[ObjectID='" + ObjectID + "'][FeedID='" + FeedID + "']"));
//$(".postwithgroup[ObjectID='" + ObjectID + "'][FeedID='" + FeedID + "'][mode=toremove]").remove();
    if (response.trim() == "") {
        $("#feedimgscreen").modal("close");
    }
    if (From == "SingleSliderLogo" || From == "SingleSliderBanner") {
        if (BindCount != 0) {
            $("#AllSinglePhotos").attr("FeedID", FeedID);
            $("#AllSinglePhotos").find(".waitfordata").before('<div class="wh100 mw100per">'+response+'</div>');
        }
        else {
            $("#AllSinglePhotos").attr("FeedID", FeedID);
            $("#AllSinglePhotos").attr("ObjectID", ObjectID);
            $("#AllSinglePhotos").find(".waitfordata").before('<div class="wh100 mw100per">' + response + '</div>');

            BindCount = 1;
        }
    }
    else {
        $("#AllSinglePhotos").attr("FeedID", FeedID);
        $("#AllSinglePhotos").attr("ObjectID", ObjectID);
        $("#AllSinglePhotos").html(response);        
    }
    
    setTimeout(function () {        
seemoretext($(".singlePhotoSeeText"))
}, 10);

}
});

}

function Profile_LogoBanner_FeedID(FeedID, From) {
    var FeedChannelID = urlParam("FeedChannelID");
    $.ajax({
        type: "GET",
        url: "/workplace/Profile_LogoBanner_FeedID",
        data: { FeedChannelID: FeedChannelID },
        async: false,
        success: function (response) {
            var LogoFeed = response._ProfileLogoFeedID;
            var BannerFeed = response._ProfileBannerFeedID;

            var Length = 0;
           // var FeedID = $(this).attr("FeedID");
            var Data = "";
            if (From == "SingleSliderLogo") {
                Data = LogoFeed;
                if (Data != "") {
                    $.each(Data, function (i) {
                        if (Data[i].LogoFeedID == FeedID) {
                            Length = i;
                        }
                        return;
                    })
                    Length = Length + 1;
                    if (Data[Length]) {
                        FeedID = Data[Length].LogoFeedID;
                        if (FeedID) {
                            GetAllSinglePhotos(FeedID, "0", From);
                        }
                    }
                }
            }
            else if (From == "SingleSliderBanner") {
                Data = BannerFeed;
                if (Data != "") {
                    $.each(Data, function (i) {
                        if (Data[i].BannerFeedID == FeedID) {
                            Length = i;
                        }
                        return;
                    })
                    Length = Length + 1;
                    if (Data[Length]) {
                        FeedID = Data[Length].BannerFeedID;
                        if (FeedID) {
                            GetAllSinglePhotos(FeedID, "0", From);
                        }
                    }
                }
            }
            
            
        }
    });
    //$http.get("/workplace/crm_get_feed_logoBanner_feeds?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
    //    var Data = $.parseJSON(response.data.ActionResult.result);
    //    $scope.LogoFeedIDList = Data.table;
    //    $scope.BannerFeedIDList = Data.table1;
    //    //var Data = response.data;
    //    //Data = Data.split("~");
    //    var FeedIDLogo = $scope.LogoFeedIDList[0].logofeedid;
    //    var FeedIDBanner = $scope.BannerFeedIDList[0].bannerfeedid;
    //    $(".UserProfileLogoFeedID").attr("FeedID", FeedIDLogo);
    //    $(".FriendProfileLogo").attr("FeedID", FeedIDLogo);
    //    $(".UserProfileBannerFeedID").attr("FeedID", FeedIDBanner);
    //    $(".FriendProfileBanner").attr("FeedID", FeedIDBanner);
    //});
}
function GetAllReactions(FeedID, ObjectID,type) {
$.ajax({
type: "GET",
url: "/workplace/GetAllReactions",
data: { FeedID: FeedID, ObjectID: ObjectID },
async: false,
success: function (response) {
if (type == "spin") {
if ($(".spin_like_count[type='like'][FeedID='" + FeedID + "']").length > 0) {
$(".spin_like_count[type='like'][FeedID='" + FeedID + "']").text(response.ShortLikeCount);
}
else {
$(".like_post_img[FeedID='" + FeedID + "']").parent().append('<div class="spin_like_count" type="like" FeedID="' + FeedID + '">' + response.ShortLikeCount + '</div>');
}

if ($(".spin_like_count[type='comment'][FeedID='" + FeedID + "']").length > 0) {
$(".spin_like_count[type='comment'][FeedID='" + FeedID + "']").text(response.ShortCommentsCount);
}
else {
$(".GetCommentByFeedID[FeedID='" + FeedID + "'][spin='spin']").append('<div class="spin_like_count" type="comment" FeedID="' + FeedID + '">' + response.ShortCommentsCount + '</div>');
}

if ($(".spin_like_count[type='share'][FeedID='" + FeedID + "']").length > 0) {
$(".spin_like_count[type='share'][FeedID='" + FeedID + "']").text(response.ShortShareCount);
}
else {
$(".ShareFeed[FeedID='" + FeedID + "'][spin='spin']").append('<div class="spin_like_count" type="share" FeedID="' + FeedID + '">' + response.ShortShareCount + '</div>');
}
if ($(".spin_like_count[type='seen'][FeedID='" + FeedID + "']").length > 0) {
$(".spin_like_count[type='seen'][FeedID='" + FeedID + "']").text(response.Viewcount);
}
else {
$(".spinseen[FeedID='" + FeedID + "'][spin='spin']").append('<div class="spin_like_count" type="seen" FeedID="' + FeedID + '">' + response.Viewcount + '</div>');
}


}
}

});
}

$(document).on("click", ".GetAllReactions", function () {
var FeedID = $(this).attr("FeedID");
var FeedVisibilityID = $(this).attr("FeedVisibilityID");

$(".ShareGroupPrivacyType").removeAttr("checked");
$(".ShareGroupPrivacyType").prop("checked", false);
$(".ShareGroupPrivacyType[value='" + FeedVisibilityID + "']").prop("checked", true);
if (FeedVisibilityID == "5") {
var ExceptFriendList = $(this).attr("ExceptFriendList");
var MemberContactID = ExceptFriendList.split(",");
$.each(MemberContactID, function (i) {
$(".FriendsExcept[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
});
}
else if (FeedVisibilityID == "6") {
var SpecificFriendList = $(this).attr("SpecificFriendList");
var MemberContactID = SpecificFriendList.split(",");
$.each(MemberContactID, function (i) {
$(".SpecificFriends[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
});
}
$(".UpdateFeedPrivacy").removeClass("hide");
$("#post-dot-option").attr("FeedID", FeedID);
})
$(document).on("click", ".OpenWhatsapp", function () {
    var url = $(this).attr("url");
    if (!desktop) {
        window.location.href = "https://wa.me/?text=" + url;
    }
    else {
        url = url.replace("!", "=");
        window.open("https://api.whatsapp.com/send?text=" + url, "_blank");
    }
})
$(document).on("click", ".ShareFeed", function () {
var FeedID = $(this).attr("FeedID");
var spin = $(this).attr("spin");
if (spin == undefined) {
spin = "";
}
var LoginContactID = $("#customer_applicant").val();
var url = ("https://www.grapevine.work/workplace/SingleFeed?FeedID=" + FeedID + "&LoginContactID=" + LoginContactID).replace(/&/g, '%');
var Link = crm_insert_feed_Short_url("Insert", url, "");
$(".OpenWhatsapp").attr("url",Link.replace("=","!"));
$(".ShareFromOtherApp").attr("href", "intent://ShareToAnother&" + Link + "#Intent;scheme=https;");
$(".ShareFromOtherApp").attr("target", "noaction");
$("#SharePost").attr("FeedID", FeedID);
$("#SharePost").attr("spin", spin);
});

$(document).on("click", ".ShareFeedToSocial", function () {
    
    var user_FeedChannelID = $("#user_FeedChannelID").val();
    /*var token = FBaccessToken;*/
    //var obj = ode_insert_contact_social_media_pages("Get", user_FeedChannelID, "1", "", "");
    var obj = Insert_SocialMediaContact("Get", "", user_FeedChannelID, "",
        "", "", "", "")

    ShareToSocialMedia(obj);
    M.toast({ html: "Feed has been shared to your social pages." }, 1000);

});


function ShareToSocialMedia(SocialApps) {
    
    var FeedID = $("#post-dot-option").attr("FeedID");
    var user_FeedChannelID = $("#user_FeedChannelID").val();
    var ContactID = $("#customer_applicant").val();
    var feedObj = GetAllFeedsDetailsForJsonFeeds(ContactID, "", "", FeedID);
    var FeedObjectType = "";
    var MediaLink = "";
    var FeedText = "";
    var FBApi = "/me/feed";
    if (feedObj._AllFeeds.length > 0) {
        var obj = feedObj._AllFeeds[0];
        FeedText = obj.FeedText;
        FeedObjectType = obj.FeedObjectType;
        if (obj.MediaShow) {
            if (FeedObjectType == "Photo" || FeedObjectType == "Media") {
                if (obj._FeedObjectFilePath[0].FeedObjectType == "Photo"
                    || FeedObjectType == "Photo"
                    || obj._FeedObjectFilePath[0].FeedObjectType == "Video Clip"
                    || obj._FeedObjectFilePath[0].FeedObjectType == "Short Videos") {
                    MediaLink = obj._FeedObjectFilePath[0].FeedObjectFilePath;
                    FeedObjectType = obj._FeedObjectFilePath[0].FeedObjectType;
                    if (FeedObjectType == "Video Clip" || FeedObjectType == "Short Videos") {
                        MediaLink = obj._FeedObjectFilePath[0].OriginalFeedObjectFilePath;
                    }
                }

                FBApi = "/me/photos";
            }
            else if (FeedObjectType == "Doc") {
                FBApi = "/me/photos";
                MediaLink = obj._FeedObjectFilePath[0].FeedObjectFilePath;
            }
            else if (FeedObjectType == "Video Clip" || FeedObjectType == "Short Videos") {
                FBApi = "/me/photos";
                MediaLink = obj._FeedObjectFilePath[0].FeedObjectFilePath;
            }
        }

    }
    var obj = SocialApps;
    $.each(obj, function (i) {

        var access_token = obj[i].access_token;
        var social_media_name = obj[i].social_media_name;
        var page_id = obj[i].page_id;
        if (social_media_name == "Facebook") {
            //checkLoginState("Page Posting");
            //setTimeout(function run() {
            //if (!FBaccessToken) {
            //    setTimeout(run, 1000);
            //}
            //else {

            if (FeedObjectType == "Video Clip" || FeedObjectType == "Short Videos") {
                publishVideo(MediaLink, access_token, page_id, FeedText);
            }
            else if (FeedObjectType == "Doc" || FeedObjectType == "Photo") {
                PostImageOnFacebook(page_id, access_token, FeedText, MediaLink)
                //FB.api(
                //    FBApi,
                //    'POST',
                //    //{ message: 'Awesome!', access_token: obj[i].access_token },
                //    { message: FeedText, url: MediaLink, access_token: access_token },
                //    function (response) {
                //        // Insert your code here
                //        var abc = response;
                //    }
                //);
            }
            else {
                PostTextOnFacebook(page_id, access_token, FeedText)
            }
            //var FBApi = "/me/videos";
            //MediaLink = "https://cdn.grapevine.work/grapevine.work/12998563/140597/VID-10042024_00_23_49_295856.mp4";
            //    }
            //}, 1000)

        }
        else if (social_media_name == "Linkedin") {
            var accessToken = obj[i].contact_social_access_token;
            var Social_Media_ID = obj[i].socialmediasystemid;
            var author = "urn:li:person:" + Social_Media_ID;
            var PostID = "";
            if (FeedObjectType == "Text") {
                PostID = PostToLinkedIn(accessToken, FeedText, author);
            }
            else if (FeedObjectType == "Photo") {
                PostID = PostImageToLinkedIn(accessToken, MediaLink, author, FeedText);
            }
            else if (FeedObjectType == "Video Clip" || FeedObjectType == "Short Videos") {
                PostID = PostVideoToLinkedIn(accessToken, MediaLink, author, FeedText);
            }

            insert_update_crm_social_media_social_posts("Insert", "0", user_FeedChannelID, FeedID,
                Social_Media_ID, PostID)

            //var ImagePath = "https://www.grapevine.work/workplace_resfile/images/Avatar-Group-Home-Page_v2_1x.png";
            //ImagePath = "https://cdn.grapevine.work/grapevine.work/13074954/158163/20250102055018.mp4";
        }
        else if (social_media_name == "YouTube") {
            var accessToken = obj[i].contact_social_access_token;
            var Social_Media_ID = obj[i].socialmediasystemid;
            //var author = "urn:li:person:" + Social_Media_ID;
            var PostID = "";
            //if (FeedObjectType == "Text") {
            //    PostID = PostToLinkedIn(accessToken, FeedText, author);
            //}
            //else if (FeedObjectType == "Photo") {
            //    PostID = PostImageToLinkedIn(accessToken, MediaLink, author, FeedText);
            //}
            //else
            if (FeedObjectType == "Video Clip" || FeedObjectType == "Short Videos") {
                PostID = PostVideoToYouTube(accessToken, MediaLink, FeedText, FeedText);
            }

            insert_update_crm_social_media_social_posts("Insert", "0", user_FeedChannelID, FeedID,
                Social_Media_ID, PostID)

            //var ImagePath = "https://www.grapevine.work/workplace_resfile/images/Avatar-Group-Home-Page_v2_1x.png";
            //ImagePath = "https://cdn.grapevine.work/grapevine.work/13074954/158163/20250102055018.mp4";
        }
        else if (social_media_name == "X (Twitter)") {
            var accessToken = obj[i].contact_social_access_token;
            var Social_Media_ID = obj[i].socialmediasystemid;
            var author = "urn:li:person:" + Social_Media_ID;
            var PostID = "";
            if (FeedObjectType == "Text") {
                PostID = PostTextTweetWithOAuth2(FeedText,accessToken);
            }
            else if (FeedObjectType == "Photo") {
                PostID = PostImageToLinkedIn(accessToken, MediaLink, author, FeedText);
            }
            else if (FeedObjectType == "Video Clip" || FeedObjectType == "Short Videos") {
                PostID = PostVideoToLinkedIn(accessToken, MediaLink, author, FeedText);
            }

            insert_update_crm_social_media_social_posts("Insert", "0", user_FeedChannelID, FeedID,
                Social_Media_ID, PostID)
        }
    });
}
$(document).on("click", ".ShareFeedToSocialGroup", function () {
    var user_FeedChannelID = $("#user_FeedChannelID").val();
    var SocialGroups = Get_crm_social_media_groups("Get", 0, "", "",
        user_FeedChannelID);
    $("#SocialGroupsToFeed").html("");
    $("#ManageFeedSocialMedia_Groups").modal("open");
    $.each(SocialGroups, function (i) {
        var item = SocialGroups[i];

        $("#SocialGroupsToFeed").append("<div class='white padding5px15px z-depth-1 brds5px'>" +
            "<div class='crbox cr_toggle paddingno borderbottom1pxed bordernone_lastele'>" +
            "<input type='checkbox' class='cr_input chkSocialGroups' GroupID='" + item.groupid + "'>" +
            "<div class='cr_content'>" +
            "<div class='d-block'><div class='bold f15px black-text mb2px'>" + item.groupname + "</div><div class='bold f13px grey-text'>" + item.connections + " Accounts</div></div>" +
            "</div>" +
            "</div>" +

            "</div>");
    });
});

$(document).on("click", ".ShareToSocialGroups", function () {
    var user_FeedChannelID = $("#user_FeedChannelID").val();
    $(".chkSocialGroups:checked").each(function () {
        var GroupID = $(this).attr("GroupID");
        var SocialAccounts = insert_update_crm_social_media_group_connections("Get", "0", "0", GroupID,
            user_FeedChannelID);
        ShareToSocialMedia(SocialAccounts);
    });
    $("#ManageFeedSocialMedia_Groups").modal("close");
    M.toast({ html: "Feed has been shared to your social accounts." }, 1000);
});

function insert_update_crm_social_media_group_connections(ActionType, Social_Media_Connection_ID, Social_Media_ID, GroupID,
    FeedChannelID) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/insert_update_crm_social_media_group_connections",
        data: {
            ActionType: ActionType, Social_Media_Connection_ID: Social_Media_Connection_ID, Social_Media_ID: Social_Media_ID, GroupID: GroupID,
            FeedChannelID: FeedChannelID
        },
        async: false,
        success: function (response) {
            result = $.parseJSON(response.ActionResult.result[0]);
        }
    });
    return result;
}
function Get_crm_social_media_groups(ActionType, GroupID, GroupName, GroupDesc,
    FeedChannelID) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/insert_update_crm_social_media_groups",
        data: {
            ActionType: ActionType, GroupID: GroupID, GroupName: GroupName, GroupDesc: GroupDesc, FeedChannelID: FeedChannelID
        },
        async: false,
        success: function (response) {
            result = $.parseJSON(response.ActionResult.result[0]);
        }
    });
    return result;
}

function insert_update_crm_social_media_social_posts(ActionType, social_post_id, FeedChannelID, GrapevineFeedID,
    Social_Media_ID, PostID) {
    $.ajax({
        type: "GET",
        url: "/workplace/insert_update_crm_social_media_social_posts",
        data: {
            ActionType: ActionType, social_post_id: social_post_id, FeedChannelID: FeedChannelID, GrapevineFeedID: GrapevineFeedID,
            Social_Media_ID: Social_Media_ID, PostID: PostID
        },
        async: false,
        success: function (response) {

        }
    })
}
function PostImageToLinkedIn(accessToken, ImagePath, authorUrn, postText) {
    var PostID = "";
    $.ajax({
        type: "GET",
        url: "/workplace/PostImageToLinkedIn",
        data: { accessToken: accessToken, ImagePath: ImagePath, authorUrn: authorUrn, postText: postText },
        async: true,
        success: function (response) {
            PostID = $.parseJSON(response).id;
        }
    });
    return PostID;
}

function PostVideoToYouTube(refreshToken, videoFilePath, title, description) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/YouTube/UploadYouTubeVideoAsync",
        data: { refreshToken: refreshToken, videoFilePath: videoFilePath, title: title, description: description },
        async: false,
        success: function (response) {
            result = $.parseJSON(response).id;
        }
    });
    return result;
}
function PostVideoToLinkedIn(accessToken, VideoPath, authorUrn, postText) {
    var PostID = "";
    $.ajax({
        type: "GET",
        url: "/workplace/PostVideoToLinkedIn",
        data: { accessToken: accessToken, VideoPath: VideoPath, authorUrn: authorUrn, postText: postText },
        async: true,
        success: function (response) {
            PostID = $.parseJSON(response).id;
        }
    });
    return PostID;
}
function PostToLinkedIn(accessToken, content, authorUrn) {
    var PostID = "";
    $.ajax({
        type: "GET",
        url: "/workplace/TextPostLinkedIn",
        data: { accessToken: accessToken, Text: content, authorUrn: authorUrn },
        async: true,
        success: function (response) {
            PostID = $.parseJSON(response).id;
        }
    });
    return PostID;
}

async function publishVideo(MediaLink, access_token, page_id, FeedText) {
    var FileName = MediaLink.split("/");
    FileName = FileName[FileName.length - 1];
    let blob = await fetch(MediaLink).then(r => r.blob());

    var file = new File([blob], FileName, { type: "video/mp4", lastModified: Date.now() });

    var form = new FormData();
    form.append("source", file);
    form.append("title", FileName);
    form.append("description", FeedText);
    form.append("no_story", "false");
    form.append("access_token", access_token);
    var settings = {
        "async": true,
        "crossDomain": true,
        "url": "https://graph-video.facebook.com/v21.0/" + page_id + "/videos",
        "method": "POST",
        "headers": {
            "cache-control": "no-cache"
        },
        "processData": false,
        "contentType": false,
        "mimeType": "multipart/form-data",
        "data": form
    }
    $.ajax(settings).done(function (response) {
        var obj = response;
    });
}

function PostTextTweetWithOAuth2(tweetText, accessToken) {
    $.ajax({
        type: "POST",
        url: "/web/PostTextTweetWithOAuth2",
        data: { tweetText: tweetText, accessToken: accessToken },
        async: true,
        success: function (response) {

        }
    })
}
function PostTextOnFacebook(PageID, AccessToken, FeedText) {
    $.ajax({
        type: "POST",
        url: "/Quantum/PostToPage",
        data: { PageID: PageID, AccessToken: AccessToken, FeedText: FeedText },
        async: true,
        success: function (response) {

        }
    });
}
function PostImageOnFacebook(PageID, AccessToken, FeedText, FileUrl) {
    $.ajax({
        type: "POST",
        url: "/Quantum/PostPhotoToPage",
        data: { PageID: PageID, AccessToken: AccessToken, FeedText: FeedText, FileUrl: FileUrl },
        async: true,
        success: function (response) {

        }
    });
}
function PostVideoOnFacebook(PageID, AccessToken, FeedText) {
    $.ajax({
        type: "POST",
        url: "/Quantum/PostVideoOnFacebook",
        data: { PageID: PageID, AccessToken: AccessToken, FeedText: FeedText },
        async: true,
        success: function (response) {

        }
    });
}
function createObjectURL(object) {
    return (window.URL) ? window.URL.createObjectURL(object) : window.webkitURL.createObjectURL(object);
}
$(document).on("click", ".SetFeedIDToAddInCollection", function (e) {
var FeedID = $(this).attr("FeedID");
var AlbumID = $(this).attr("AlbumID");
var FeedObjectTypeID = $(this).attr("FeedObjectTypeID");
var ObjectID = $(this).attr("ObjectID");
$("#selected_item_move").attr("AlbumID", "0");
$(".ShareFeed[ShareFeedFromCollection='Share']").attr("FeedID", FeedID);
$(".GetCommentByFeedID[ShareFeedFromCollection='Share']").attr("FeedID", FeedID);
$("#saveditem_recnet_more_option").attr("FeedID", FeedID);
$("#saveditem_recnet_more_option").attr("AlbumID", AlbumID);
$("#saveditem_recnet_more_option").attr("FeedObjectTypeID", FeedObjectTypeID);
$("#post-dot-option").attr("FeedID", FeedID);
$(".DeletePost").attr("FeedID", FeedID);
$(".DeletePost").attr("ObjectID", ObjectID);
$(".DeletePost").attr("AlbumID", AlbumID);
$("#post-dot-option_asviewer").attr("FeedID", FeedID);
var url = ("https://www.grapevine.work/workplace/SingleFeed?FeedID=" + FeedID).replace(/&/g, '%');
var Link = crm_insert_feed_Short_url("Insert", url, "");

$(".ShareFeedLink").attr("href", "intent://ShareToAnother&" + Link + "#Intent;scheme=https;")
e.stopImmediatePropagation();
});
$(document).on("click", ".CopyFeedLink", function (e) {

var FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
var LoginContactID = $("#customer_applicant").val();
var copyText = "https://www.grapevine.work/workplace/SingleFeed?FeedID=" + FeedID + "&LoginContactID=" + LoginContactID;
var textArea = document.createElement("textarea");
textArea.value = copyText.trim();
document.body.appendChild(textArea);
textArea.select();
document.execCommand("Copy");
textArea.remove();
M.toast({ html: "Link copied." }, 1000);
e.stopImmediatePropagation();
})

$(document).on("click", ".sharepost_popup", function () {
    var FeedID = $("#SharePost").attr("FeedID");
    var User_FeedChannelID = $("#user_FeedChannelID").val();
    var ShareText = $("#Share_Text_popup").val();
    var VisibilityID = $(".GroupPrivacyType:checked").val();
    if (VisibilityID == undefined) {
        VisibilityID = $(".ShareGroupPrivacyType:checked").val();
    }

    var btnType = $(this).attr("btnType");
    var FeedChannelID = $(this).attr("FeedChannelID");
    var VisibilityExceptFriendList = "";
    var VisibilitySpecificFriendList = "";
    var CustomFriendListID = "";
    var IsMessagePost = $("#ShareToEntity").attr("FeedTypeID");
    if (VisibilityID == "6") {
        $(".SpecificFriends:checked").each(function () {
            if (VisibilitySpecificFriendList == "") {
                VisibilitySpecificFriendList = $(this).attr("contactid");
            }
            else {
                VisibilitySpecificFriendList = VisibilitySpecificFriendList + "," + $(this).attr("contactid");
            }
        });
    }
    else if (VisibilityID == "5") {
        $(".FriendsExcept:checked").each(function () {
            if (VisibilityExceptFriendList == "") {
                VisibilityExceptFriendList = $(this).attr("contactid");
            }
            else {
                VisibilityExceptFriendList = VisibilityExceptFriendList + "," + $(this).attr("contactid");
            }
        });
    }
    else if (VisibilityID == "8") {
        $(".CustomList:checked").each(function () {
            if (VisibilityExceptFriendList == "") {
                VisibilityExceptFriendList = $(this).attr("contactid");
            }
            else {
                VisibilityExceptFriendList = VisibilityExceptFriendList + "," + $(this).attr("contactid");
            }
        });
    }
    if (VisibilityID == undefined) {
        VisibilityID = "4";
    }
    var Button = $(this);
    var spin = $("#SharePost").attr("spin");
    if (spin == undefined) {
        spin = "";
    }
    var ShareTo = $("#sharepostwithother").attr("ShareTo");
    $.ajax({
        type: "GET",
        url: "/workplace/Insert_Crm_Feed_ShareJson",
        data: { FeedID: FeedID, ShareText: ShareText, FeedChannelID: FeedChannelID, VisibilityID: VisibilityID, VisibilityExceptFriendList: VisibilityExceptFriendList, VisibilitySpecificFriendList: VisibilitySpecificFriendList, CustomFriendListID: CustomFriendListID, IsMessageFeed: IsMessagePost },
        async: false,
        success: function (response) {
            var NewFeedID = response;
            if (ShareTo == "Story") {
                crm_insert_feed_stories("Insert", FeedChannelID, NewFeedID, "72", "0");
            }
            if (btnType != "People") {
                $(Button).html("Posted");
            }
            
            $(Button).addClass("disabled");
            if (window.location.href.indexOf("VideoCall") != -1 || window.location.href.indexOf("VideoCallWithServer") != -1) {
                var ServerType = urlParam("media_server");

                var Response = GetSharedFeedDetail(FeedID);
                var files = Get_Feed_FileObjectPathJson(FeedID, "0");
                var fileurl = files[0].FeedObjectFilePath;
                var FeedTagString = $(Response.FeedTagString).text();
                var description = urlParam("LiveSessionDescription");
                var Signal = urlParam("Signal");
                if (User_FeedChannelID == undefined && urlParam("Signal") != "") {
                    User_FeedChannelID = urlParam("MyFeedChannelID");
                }
                if (urlParam("Signal").indexOf("LCA") != -1 || urlParam("Signal").indexOf("LCV") != -1) {
                    if (IsMessagePost == "1") {
                        SendShareMessageNotification(User_FeedChannelID, FeedChannelID, FeedTagString, "Message", FeedID, "0");
                    }
                    else {
                        SendShareMessageNotification(User_FeedChannelID, FeedChannelID, description + "!" + fileurl + "!" + FeedTagString + "!" + ServerType, Signal, FeedID, "0");
                    }

                }
            }
            else {
                if (IsMessagePost == "1") {
                    var Response = GetSharedFeedDetail(FeedID);
                    var FeedTagString = $(Response.FeedTagString).text();


                    SendShareMessageNotification(User_FeedChannelID, FeedChannelID, FeedTagString, "Message", FeedID, "0");
                }
            }
            if (spin == "spin") {
                GetAllReactions(FeedID, "0", "spin");
            }
        }
    });
});
function GetSharedFeedDetail(FeedID) {
var Result = "";

var ContactID = $("#customer_applicant").val();
$.ajax({
type: "GET",
url: "/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=" + ContactID + "&EntityTypeID=&EntityID=&FeedChannelID=0&ContactID=&FeedBy=&PageNo=1&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=0&ObjectTypeID=0&Isposted=1&ExcludeContactID=&DateUpto=0",
async: false,
success: function (response) {
if (response._AllFeeds.length > 0) {
Result = response._AllFeeds[0];
}

}
})
return Result;

}

function SendShareMessageNotification(User_FeedChannelID, FeedChannelID, Message, type, FeedID, CustomListID) {
return new Promise((resolve) => {
if (type == null || type == undefined || type == "") {
type = "Message";
}
var FeedChannel_Detail = GetUserNameFeed(FeedChannelID);
var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
var FeedChannel_Name = FeedChannel_Detail.full_name;
$.ajax({
type: "GET",
url: "/workplace/SendMessageNotification",
data: { User_FeedChannelID: User_FeedChannelID, FeedChannelID: FeedChannelID, Message: Message, Type: type, FeedID: FeedID, ParticipantTypeID: ParticipantTypeID, FeedChannel_Name: FeedChannel_Name, CustomListID: CustomListID },

success: function (response) {

}
});
resolve(true);
})


}


function GetUserNameFeed(FeedChannelID) {
var result = "";

$.ajax({
type: "GET",
url: "/workplace/GetUserDetailOverFeedChannelID",
data: { FeedChannelID: FeedChannelID },
async: false,
success: function (response) {
result = response;
}
});
return result;
}
$(document).on("click", "#SharePost[ShareFor!='Live']", function () {
SharePost($(this));

});


function SharePost(btn) {
var FeedID = btn.attr("FeedID");
var ShareText = $("#Share_Text").val();
var FeedVisibilityID = $(".GroupPrivacy:checked").val();
if (FeedVisibilityID == undefined) {
FeedVisibilityID = $(".ShareGroupPrivacyType:checked, .ShareGroupPrivacyType[checked]").val();
}
var FeedChannelID = btn.attr("FeedChannelID");
var IsMessagePost = $("#ShareToPostHeader").attr("FeedTypeID");
if ($(".ShareToEntity:checked").length > 0) {
$(".ShareToEntity:checked").each(function () {
if (FeedChannelID == "") {
FeedChannelID = $(this).attr("FeedChannelID");
}
else {
FeedChannelID = FeedChannelID + "," + $(this).attr("FeedChannelID");
}
});
}

var VisibilityExceptFriendList = "";
var VisibilitySpecificFriendList = "";
var CustomFriendListID = "";
if (FeedVisibilityID == "6") {
$(".SpecificFriends:checked").each(function () {
if (VisibilitySpecificFriendList == "") {
VisibilitySpecificFriendList = $(this).attr("contactid");
}
else {
VisibilitySpecificFriendList = VisibilitySpecificFriendList + "," + $(this).attr("contactid");
}
});
}
else if (FeedVisibilityID == "5") {
$(".FriendsExcept:checked").each(function () {
if (VisibilityExceptFriendList == "") {
VisibilityExceptFriendList = $(this).attr("contactid");
}
else {
VisibilityExceptFriendList = VisibilityExceptFriendList + "," + $(this).attr("contactid");
}
});
}
else if (FeedVisibilityID == "8") {
$(".CustomList:checked").each(function () {
if (VisibilityExceptFriendList == "") {
VisibilityExceptFriendList = $(this).attr("contactid");
}
else {
VisibilityExceptFriendList = VisibilityExceptFriendList + "," + $(this).attr("contactid");
}
});
}
var spin = btn.attr("spin");
if ((IsMessagePost == undefined || IsMessagePost=="") && spin!=undefined && spin!="" && spin!=null) {
IsMessagePost = "0";
}
if (IsMessagePost == undefined) {
IsMessagePost = "0";
}
var ShareFor = btn.attr("ShareFor");
if (FeedVisibilityID == undefined) {
FeedVisibilityID = "4";
}
$.ajax({
type: "GET",
url: "/workplace/Insert_Crm_Feed_Share",
data: { FeedID: FeedID, ShareText: ShareText, FeedChannelID: FeedChannelID, VisibilityID: FeedVisibilityID, VisibilityExceptFriendList: VisibilityExceptFriendList, VisibilitySpecificFriendList: VisibilitySpecificFriendList, CustomFriendListID: CustomFriendListID, IsMessageFeed: IsMessagePost },
async: false,
success: function (response) {

if (spin == "spin") {
GetAllReactions(FeedID, "0", "spin");
}
else {
GetAllFeeds();
}
if (window.location.href.indexOf("Grapevine/VideoCall.html") != -1 && ShareFor != "ShareFor") {
FeedChannelID = FeedChannelID.split(",");
$.each(FeedChannelID, function (i) {
var ShareToFeedChannelID = (FeedChannelID[i]).trim();
var description = "";
var fileurl = "";
var FeedTagString = "";
var ms_nonms = "";
var Signal = "";

var object_result = GetFeedDetail(FeedID);

FeedTagString = $(object_result.FeedTagString).text();
var index = object_result._FeedObjectFilePath.findIndex(x=>x.FeedObjectTypeID == 5);
fileurl = object_result._FeedObjectFilePath[index].FeedObjectFilePath;
ms_nonms = urlParam("media_server");
Signal = urlParam("Signal");
description = object_result.FeedText;

SendMessageNotification("0", ShareToFeedChannelID, description + "!" + fileurl + "!" + FeedTagString + "!" + ms_nonms, Signal, FeedID, "0");
})
}


$("#sharepost").modal("close");
}
});
}

function SendMessageNotificationFeed(User_FeedChannelID, FeedChannelID, Message, type, FeedID, CustomListID, NotificationImage, Title) {
 
if (type == null || type == undefined || type == "") {
type = "Message";
}
var FeedChannel_Detail = GetUserName(FeedChannelID);
var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
var FeedChannel_Name = FeedChannel_Detail.full_name;
$.ajax({
type: "GET",
url: "/workplace/SendMessageNotification",
data: { User_FeedChannelID: User_FeedChannelID, FeedChannelID: FeedChannelID, Message: Message, Type: type, FeedID: FeedID, ParticipantTypeID: ParticipantTypeID, FeedChannel_Name: FeedChannel_Name, CustomListID: CustomListID, NotificationImage: NotificationImage, Title: Title },

success: function (response) {

}
});



}

function Insert_Crm_Feed_SharePost(FeedID, FeedChannelID, ShareText, VisibilityID, VisibilitySpecificFriendList, IsMessageFeed) {

    var result = "";
    var VisibilityExceptFriendList = "";
    var CustomFriendListID = "";


    $.ajax({
        type: "GET",
        url: "/workplace/Insert_Crm_Feed_ShareJson",
        data: {
            FeedID: FeedID, ShareText: ShareText, FeedChannelID: FeedChannelID,
            VisibilityID: VisibilityID, VisibilityExceptFriendList: VisibilityExceptFriendList,
            VisibilitySpecificFriendList: VisibilitySpecificFriendList, CustomFriendListID: CustomFriendListID, IsMessageFeed: IsMessageFeed
        },
        async: false,
        success: function (response) {
            result = response;
        }
    });
    return result;
}
function GetAllFeeds() {
var PageName = "";
//var FeedBy = $(".FeedBy_Feeds.active").attr("value");
    var FeedBy = $(".FeedBy_Feeds[checked]").attr("value");
if (FeedBy == "All") {
FeedBy = "";
$("#feedby").html("All");
}
else {
    if (FeedBy != undefined) {
        $("#feedby").html(FeedBy);
    }
    else {
        FeedBy = "";
        $("#feedby").html("All");
    }
}
var ObjectTypeID = urlParam("ObjectTypeID");
var ParticipantTypeID = urlParam("ParticipantTypeID");
if (ParticipantTypeID == "7") {
PageName = "Group";
}
else if (ParticipantTypeID == "9") {
PageName = "Workteam";
}
var FeedTypeID = urlParam("FeedTypeID");
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { PageName:PageName,FeedChannelID: "0", FeedBy: FeedBy, ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: ParticipantTypeID, ObjectTypeID: ObjectTypeID, FeedTypeID: FeedTypeID, Isposted: "1", DateUpto: "0", ExcludeContactID: "0" },
async: true,
success: function (response) {

$("#allfeeds").html(response);
$(".FeedLocation").each(function () {
var Latitude = $(this).attr("Latitude");
var Longitude = $(this).attr("Longitude");
var address = $(this).attr("address");
SetmapToLocation(Latitude, Longitude, address, $(this));
});

}
});
}
$(document).on("click", ".like_post", function () {
    var customer_applicant = $("#customer_applicant").val();
    if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
        $("#UserLoginPopup").modal("open");
        return false;
    }
if (!$(this).hasClass("emoji_on")) {
var FeedID = $(this).attr("FeedID");
var CommentID = $(this).attr("CommentID");
if (CommentID == undefined) {
CommentID = "0";
}
var FeedLikeTypeID = $(this).attr("LikeTypeID");
var liketype = $(this).attr("liketype");
var Button = $(this);
var EntityID = $("#EntityID").val();
var EntityTypeID = $("#EntityTypeID").val();
var ContactID = $("#customer_applicant").val();
var ObjectID = $(this).attr("ObjectID");
if (ObjectID == undefined) {
ObjectID = "0";
}
var PostFrom = $(this).attr("PostFrom");
var Button = $(this);
var FeedObjectType = $("#commentwithpost").find(".opensinglefeed[FeedID='" + FeedID + "']").attr("FeedObjectType");
var ObjectCount = $("#commentwithpost").find(".opensinglefeed[FeedID='" + FeedID + "']").attr("ObjectCount");
ObjectCount = parseInt(ObjectCount);
 
$.ajax({
type: "GET",
url: "/workplace/crm_Insert_Feed_Likes",
data: { FeedID: FeedID, CommentID: CommentID, FeedLikeTypeID: FeedLikeTypeID, ObjectID: ObjectID },
async: false,
success: function (response) {
var FeedChannelID = urlParam("FeedChannelID");
if (FeedChannelID == "" || FeedChannelID == null || FeedChannelID == "null" || FeedChannelID == undefined) {
FeedChannelID = "0";
}
if (CommentID == "0") {
var LikeDescription = $(Button).attr("reaction_name");

$(".like_post.useemojirection[feedid='" + FeedID + "']").attr("reaction", LikeDescription);
$(".like_post.useemojirection[feedid='" + FeedID + "']").find("input[type='checkbox']").prop("checked", true);
}
if (liketype == "Music") {
GetLikeCountMusic(FeedID, ObjectID);
}
else{
GetLikesCount(FeedID, ObjectID);
}
if (CommentID != "0" && CommentID != undefined) {
getAllComments(FeedID,"All",ObjectID);
}
holdemoji();

}
});

}



});

function GetLikesCount(FeedID, ObjectID) {
$.ajax({
type: "GET",
url: "/workplace/GetAllReactionsOfFeed",
data: { FeedID: FeedID, ObjectID: ObjectID },
success: function (response) {
$(".reactions[FeedID='" + FeedID + "'][ObjectID='" + ObjectID + "']").html(response);
var FeedObjectType = $("#commentwithpost").find(".opensinglefeed[FeedID='" + FeedID + "']").attr("FeedObjectType");
if (FeedObjectType == "Photo") {
$("#commentwithpost").find(".likecounts[FeedID='" + FeedID + "']").removeClass("white-text");
$("#commentwithpost").find(".likecounts[FeedID='" + FeedID + "']").addClass("c_black");
$("#commentwithpost").find(".comment_count[FeedID='" + FeedID + "']").removeClass("white-text");
$("#commentwithpost").find(".comment_count[FeedID='" + FeedID + "']").addClass("c_black");
}
else if (FeedObjectType == "Video Clip") {
$("#commentwithpost").find(".likecounts[FeedID='" + FeedID + "']").addClass("white-text");
$("#commentwithpost").find(".likecounts[FeedID='" + FeedID + "']").removeClass("c_black");
$("#commentwithpost").find(".comment_count[FeedID='" + FeedID + "']").addClass("white-text");
$("#commentwithpost").find(".comment_count[FeedID='" + FeedID + "']").removeClass("c_black");
}
}
});
}
function GetLikeCountMusic(FeedID, ObjectID) {
$.ajax({
type: "GET",
url: "/workplace/GetLikeCountOfFeed",
data: { FeedID: FeedID, ObjectID: ObjectID },
success: function (response) {
$(".CommentCountMusic").html(response._Feed_Like_Reactions.CommentsCount);
$(".LikeCountMusic").html(response._Feed_Like_Reactions.LikeCount);
}
});
}
function GetLikeCountMusic(FeedID, ObjectID) {
$.ajax({
type: "GET",
url: "/workplace/GetLikeCountOfFeed",
data: { FeedID: FeedID, ObjectID: ObjectID },
success: function (response) {
$(".CommentCountMusic").html(response._Feed_Like_Reactions.CommentsCount);
$(".LikeCountMusic").html(response._Feed_Like_Reactions.LikeCount);
}
});
}
function GetAllLikes(FeedID, Button) {
$.ajax({
type: "GET",
url: "/workplace/GetLikesOfPost",
data: { FeedID: FeedID },
success: function (response) {
$(".allfeedlikes[feedid='" + FeedID + "']").html("");
$(".allfeedlikes[feedid='" + FeedID + "']").append("<span><span class='imgellupse sm'></span><span class='likecounts c_13px c_black'></span></span>");
$.each(response, function (i) {
if (i <= 3) {
$(".allfeedlikes[feedid='" + FeedID + "']").find(".imgellupse.sm").append("<img src='" + response[i].FeedLikeIcon + "'>");
}

});
if (response.length == 0) {
$(".allfeedlikes[feedid='" + FeedID + "']").find(".likecounts").html(" ");
if (Button != "") {
$(Button).attr("LikeTypeID", "1");
}

}
else {

$(".allfeedlikes[feedid='" + FeedID + "']").find(".likecounts").html(" " + response.length);
}

}
})
}
$(document).on("touchend", ".like_post_img[reactfrom!='Messages']", function () {
    var customer_applicant = $("#customer_applicant").val();
    if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
        $("#UserLoginPopup").modal("open");
        return false;
    }
var FeedID = $(this).parent().attr("FeedID");
var CommentID = $(this).parent().attr("CommentID");
if (CommentID == undefined || CommentID=="undefined") {
CommentID = "0";
}
var FeedLikeTypeID = $(this).parent().attr("LikeTypeID");
var liketype = $(this).parent().attr("reaction_name");
$(this).parent().parent().parent().attr("LikeTypeID", FeedLikeTypeID);
var EntityID = $("#EntityID").val();
var EntityTypeID = $("#EntityTypeID").val();
var ContactID = $("#customer_applicant").val();
var Button = $(this).parent();
var ObjectID = $(this).parent().attr("ObjectID");
var CommentFrom = $(this).parent().attr("CommentFrom");
if (ObjectID == undefined) {
ObjectID = "0";
}
var spin = $(this).attr("spin");
$.ajax({
type: "GET",
url: "/workplace/crm_Insert_Feed_Likes",
data: { FeedID: FeedID, CommentID: CommentID, FeedLikeTypeID: FeedLikeTypeID, ObjectID: ObjectID },
async: false,
success: function (response) {

var FeedChannelID = urlParam("FeedChannelID");
if (FeedChannelID == "" || FeedChannelID == null || FeedChannelID == "null" || FeedChannelID == undefined) {
FeedChannelID = "0";
}
GetLikesCount(FeedID, ObjectID);
if (CommentID != "0" && CommentID != undefined) {
var CommentCount = "All";
if (CommentFrom == "MainFeed")
{
CommentCount = "2";
}
getAllComments(FeedID, CommentCount, ObjectID);
}
if (CommentID == "0") {
var LikeDescription = $(Button).attr("reaction_name");

$(".like_post.useemojirection[feedid='" + FeedID + "']").attr("reaction", LikeDescription);
$(".like_post.useemojirection[feedid='" + FeedID + "']").find("input[type='checkbox']").prop("checked",true);
}
if (spin == "spin") {
GetAllReactions(FeedID, ObjectID, "spin");
}
holdemoji();
}
});


});

$(document).on("click", ".DownloadDocFile", function () {
    var fileUrl = $(this).attr("fileUrl");
    var FeedObjectAccessTypeiD = $(this).attr("FeedObjectAccessTypeiD");
    var url = "";
    if (FeedObjectAccessTypeiD == "2") {
        url = "intent://" + fileUrl + "#Intent;scheme=https;open=sharedlink;end";
    }
    else {
        url = "intent://downloadfile&" + fileUrl + "#Intent;scheme=http;";

    }

    var agent = window.navigator.userAgent.toLowerCase();
    const isWebView = agent.includes('wv');

    //Useragent detection from http://stackoverflow.com/questions/21741841/detecting-ios-android-operating-system
  
        var userAgent = navigator.userAgent || navigator.vendor || window.opera;
        if (/windows/i.test(userAgent) || /safari/i.test(userAgent)) {
            url = fileUrl;
            //window.open(url, '_blank');
        }
        if (/linux/i.test(userAgent)) {
            url = fileUrl;
           
        }
        //if (/android webview/i.test(agent)) {
        //    window.open(url, '_blank');
        //}
        //if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
        //    window.open(url, '_blank');
        //}
        window.open(url, '_blank');

})

$(document).on("click", "#Comment_Post", function () {
var FeedID = $(this).attr("FeedID");
var Comment = $("#Comment_Text").val();
var ObjectID = $(this).attr("ObjectID");
var ReplyToCommentID = $(this).attr("ReplyToCommentID");
var EntityID = $("#EntityID").val();
var EntityTypeID = $("#EntityTypeID").val();
var ContactID = $("#customer_applicant").val();
var FeedObjectType = $("#commentwithpost").find(".opensinglefeed[FeedID='" + FeedID + "']").attr("FeedObjectType");
var ObjectCount = $("#commentwithpost").find(".opensinglefeed[FeedID='" + FeedID + "']").attr("ObjectCount");
ObjectCount = parseInt(ObjectCount);
if ((FeedObjectType == "Photo" || FeedObjectType == "Video Clip") && ObjectCount == 1) {
ObjectID = "0";
}
if (ReplyToCommentID == undefined) {
ReplyToCommentID = "0";
}
$.ajax({
type: "Get",
url: "/workplace/crm_Insert_Feed_Comment",
data: { FeedID: FeedID, ReplyToCommentID: ReplyToCommentID, Comment: Comment, ObjectID: ObjectID },
async: false,
success: function (response) {
getAllComments(FeedID, "All",ObjectID);
$("#Comment_Text").val("");
GetLikesCount(FeedID, "0");
GetLikeCountMusic(FeedID, "0");
    if (window.location.href.indexOf("RealState") != -1) {
        var ProjectID = $("#ProjectIDForComment").attr("ProjectID");
        SaveProjectLead(ProjectID, "41");
    }
}
});

$(".ReplyToDiv").addClass("hide");
});

$(document).on("click", "#Comment_SinglePost", function () {
var FeedID = $(this).attr("FeedID");
var Comment = $("#Comment_SingleText").val();
var ObjectID = $(this).attr("ObjectID");
var ReplyToCommentID = $(this).attr("ReplyToCommentID");
var EntityID = $("#EntityID").val();
var EntityTypeID = $("#EntityTypeID").val();
var ContactID = $("#customer_applicant").val();
ObjectID = "0";
if (ReplyToCommentID == undefined) {
ReplyToCommentID = "0";
}
$.ajax({
type: "Get",
url: "/workplace/crm_Insert_Feed_Comment",
data: { FeedID: FeedID, ReplyToCommentID: ReplyToCommentID, Comment: Comment, ObjectID: ObjectID },
async: false,
success: function (response) {
$.ajax({
type: "GET",
url: "/workplace/AllComments",
data: { FeedID: FeedID, CommentID: "0", ObjectID: ObjectID,CommentCount:"All" },
async: false,
success: function (response) {
$("#CommentDetailOfSingleFeed").html(response);
$("#Comment_SinglePost").attr("FeedID", FeedID);
GetLikesCount(FeedID, ObjectID);
}
})

}
})
});


$(document).on("click", ".openapplinks", function (d) {
d.preventDefault();
})

function GetUserName(FeedChannelID) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/GetUserDetailOverFeedChannelID",
        data: { FeedChannelID: FeedChannelID },
        async: false,
        success: function (response) {
            result = response;
        }
    });
    return result;
}

$(document).on("click", ".gotoprofile", function () {
var ContactID = $(this).attr("contactid");
    var ChannelID = $(this).attr("ChannelID");

    if (ContactID == "") {
        result = GetUserName(ChannelID);
        ContactID=  result.ContactID;
    }


var FeedChannelTitle = $(this).attr("FeedChannelTitle");
var ParticipantTypeID = $(this).attr("FeedChannelParticiapntTypeID");
$('#gravine_browser').modal("open");
if (ParticipantTypeID == undefined) {
ParticipantTypeID = "1";
}
if (ParticipantTypeID == "1") {
$("iframe[name=gravine_browser]").attr("src", "/workplace/User_Profile?Contact_ID=" + ContactID + "&FeedChannelID=" + ChannelID + "&backpage=" + window.location.href.replace(/&/g, "!"));
$("body").css("overflow", "hidden");

document.getElementById('gravine_browser_iframe').onload = function () {
$("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");

$(backtohomefromiframe).click(function () {
$('#gravine_browser').modal("close");
$("body").css("overflow", "scroll");
$("#gravine_browser_iframe").html("");
$(".pageloader").removeClass("showloader");
})
};
}
else if (ParticipantTypeID == "9") {

$('#gravine_browser').modal("open");
$(".gravine_browser .load_address").text(FeedChannelTitle);
$("iframe[name=gravine_browser]").attr("src", "/workplace/Feeds_Groups?FeedChannelID=" + ChannelID + "&ObjectTypeID=0&ParticipantTypeID=" + ParticipantTypeID + "&FeedTypeID=0&SinglePage=SinglePage&backpage=" + window.location.href);
$("body").css("overflow", "hidden");
$(".pageloader").removeClass("showloader");
document.getElementById('gravine_browser_iframe').onload = function () {
$("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");
$(backtohomefromiframe).click(function () {
$('#gravine_browser').modal("close");
$("#gravine_browser_iframe").html("");
$("body").css("overflow", "scroll");
$(".pageloader").removeClass("showloader");
$("iframe[name=gravine_browser]").attr("src", "");
})
};

}
else if (ParticipantTypeID == "7") {
$("#gravine_browser").modal("open");
$(".gravine_browser .load_address").text(FeedChannelTitle);
$("iframe[name=gravine_browser]").attr("src", "/workplace/Feeds_UserGroup?FeedChannelID=" + ChannelID + "&ObjectTypeID=0&ParticipantTypeID=" + ParticipantTypeID + "&FeedTypeID=0&SinglePage=SinglePage&backpage=" + window.location.href);
$("body").css("overflow", "hidden");
$(".pageloader").removeClass("showloader");

document.getElementById('gravine_browser_iframe').onload = function () {
$("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");
$(backtohomefromiframe).click(function () {
$("#gravine_browser").modal("close");
$("#gravine_browser_iframe").html("");
$("body").css("overflow", "scroll");
$(".pageloader").removeClass("showloader");
 
$("iframe[name=gravine_browser]").attr("src", "");

})
};

}
else if (ParticipantTypeID == "15") {
var LoginFeedChannelID = $("#user_FeedChannelID").val();
$('#gravine_browser').modal("open");
$("iframe[name=gravine_browser]").attr("src", "/workplace/SinglePageUser?FeedChannelID=" + ChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&UrlType=SinglePageUser&UploadImage=True&backpage=" + window.location.href);
$("body").css("overflow", "hidden");
document.getElementById('gravine_browser_iframe').onload = function () {
$(".pageloader").removeClass("showloader");
$("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
$("iframe[name=gravine_browser]").contents().find("#backtohome").show();
$("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".gobackPageIframe");

$(backtohomefromiframe).click(function () {
$("body").css("overflow", "scroll");
$("#gravine_browser_iframe").html("");
$(".pageloader").removeClass("showloader");
$('#gravine_browser').modal("close");

$("iframe[name=gravine_browser]").attr("src", "");
});
};
}

});
$(document).on("click", ".getComments", function () {
var FeedID = $(this).attr("FeedID");
GetAllComments(FeedID,"All","0");
});
$(document).on("click", ".getalltargetmembers", function () {
var FeedID = $(this).attr("FeedID");
$.ajax({
type: "GET",
url: "/workplace/GetTagMembersartial",
data: { FeedID: FeedID, WebsiteID: "9" },
async: false,
success: function (response) {
$("#targetmembers").html(response);
}
});
});


function crm_get_feed_taggedPeoplelistJson(FeedID, WebsiteID) {
var result = "";
$.ajax({
type: "GET",
url: "/workplace/crm_get_feed_taggedPeoplelistJson",
data: { FeedID: FeedID, WebsiteID: WebsiteID },
async: false,
success: function (response) {
result = response;


}
});
return result;
}

function SearchAllFriendsPartial(SearchString, Requested, FeedChannelID, PageID, PageSize, Contact_ID,SortOption) {
$.ajax({
type: "GET",
url: "/workplace/SearchAllFriendsPartial",
data: {
SearchString: SearchString, Requested: Requested,
FeedChannelID: FeedChannelID, PageID: PageID,
PageSize: PageSize, Contact_ID: Contact_ID, SortOption: SortOption
},
async: false,
success: function (response) {

}
});
}
function CRM_Insert_FeedTagsSingle(WebsiteID, FeedID, FeedTagTypeID, FeedTagvalueID, FeedTagValue, Xcord, YCoord) {
$.ajax({
type:"GET",
url: "/workplace/CRM_Insert_FeedTagsSingle",
data: {
WebsiteID: WebsiteID, FeedID: FeedID, FeedTagTypeID: FeedTagTypeID,
FeedTagvalueID: FeedTagvalueID, FeedTagValue: FeedTagValue, 
 Xcord: Xcord, YCoord: YCoord
},
async:false,
success: function (response) {

}
})
}
$(document).on("click", ".addfriend", function () {
var contactid = $(this).attr("contactid");
$.ajax({
type: "GET",
url: "/workplace/InsertInvitations",
data: { ToApplicantID: contactid, FeedChannelID: "0" },
async: false,
success: function (response) {

}
})
});



var pageno = 1;
var refreshsuggested = 0;
var CountHomeTabFeed,scrollposition = 0,Feeds_Count=0;
//$(window).scroll(function (e) {
document.addEventListener(
    'scroll',
    (event) => {
        if ($(".feedscroll_event").hasClass("active")) {
            if ($(".PageHeader").hasClass("after-group-scroll-header")) {
                var color = $("#ColorTheme").attr("style");
                $(".PageHeaderColor").attr("style", color);
            }
            var ele = $(".mypost,.feedpagination").last();
            if (ele.length > 0) {


                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $(window).height() && Feeds_Count == 0) {
                    Feeds_Count = 1;
                    var proleng = $(".productcard>.productcarditem").length;
                    var inputlength = $("#allfeeds").find(".SearchID").length;
                    var SearchID = $("#allfeeds").find(".SearchID")[inputlength - 1];
                    var PageName = "";
                    SearchID = $(SearchID).val();
                    if (SearchID == undefined) {
                        SearchID = "0";
                    }
                    pageno = $("#allfeeds").find(".PageNo")[inputlength - 1];
                    pageno = $(pageno).val();
                    if (pageno == undefined) {
                        pageno = "0";
                    }
                    pageno = parseInt(pageno) + 1;
                    var FeedChannelID = urlParam("FeedChannelID");
                    if (FeedChannelID == "" || FeedChannelID == null || FeedChannelID == "null" || FeedChannelID == undefined) {
                        FeedChannelID = "0";
                    }
                    var FeedBy = $("#feedby").html();
                    var ContactID = urlParam("Contact_ID");

                    if (ContactID == "" || ContactID == null || ContactID == "null" || ContactID == undefined) {
                        ContactID = "";
                    }
                    if (FeedBy == "" || FeedBy == null || FeedBy == "null" || FeedBy == undefined) {
                        FeedBy = "";
                    }
                    var ObjectTypeID = urlParam("ObjectTypeID");
                    var ParticipantTypeID = urlParam("ParticipantTypeID");
                    var FeedTypeID = urlParam("FeedTypeID");

                    var url = window.location.href;
                    if (url.indexOf("Index") != -1) {
                        ParticipantTypeID = $(".GetAllGroups.selected").attr("ParticipantTypeID");


                        FeedTypeID = $(".GetAllGroups.selected").attr("FeedTypeID");
                        ObjectTypeID = $(".GetAllGroups.selected").attr("ObjectTypeID");
                        var ButtonName = $(".GetAllGroups.selected").attr("ButtonName");
                        if (ButtonName == "Activities" || ButtonName == "Media" || ButtonName == "Lists") {
                            var ButtonID = $(".MediaChild[Parent='" + ButtonName + "']").val();
                            FeedTypeID = $(".MediaChild[Parent='" + ButtonName + "']>option[value='" + ButtonID + "']").attr("FeedTypeID");
                            ObjectTypeID = $(".MediaChild[Parent='" + ButtonName + "']>option[value='" + ButtonID + "']").attr("ObjectTypeID");
                            ParticipantTypeID = $(".MediaChild[Parent='" + ButtonName + "']>option[value='" + ButtonID + "']").attr("ParticipantTypeID");
                        }
                        if ($(".GetAllFeeds.active").length > 0) {
                            var Type = $(".GetAllFeeds.active").attr("type");
                            //FeedBy = $(".FeedBy_Feeds.active").attr("value");
                            FeedBy = $(".FeedBy_Feeds[checked]").attr("value");
                            if (FeedBy == "All") {
                                FeedBy = "";
                                $("#feedby").html("All");
                            }
                            else {
                                if (FeedBy != undefined) {
                                    $("#feedby").html(FeedBy);
                                }
                                else {
                                    FeedBy = "";
                                    $("#feedby").html("All");
                                }
                            }
                            FeedChannelID = "0";
                            ObjectTypeID = "0";
                            ParticipantTypeID = "";

                            if (Type == "HomePage") {
                                PageName = "Index";
                                ParticipantTypeID = "0";
                            }
                            if (Type == "WatchTab") {
                                PageName = "WatchTab";
                                ParticipantTypeID = "0";
                                var subTypeTabsWatch = $(".subTypeTabsWatch").find("input[name='vidowatchcategory']:checked").attr("subtype");
                                ObjectTypeID = "6";
                                if (subTypeTabsWatch == "Live") {
                                    ObjectTypeID = "109";
                                }

                            }
                            else if (Type == "Group") {
                                ParticipantTypeID = "7";
                                PageName = "Group";
                            }
                            else if (Type == "Workteam") {
                                ParticipantTypeID = "9";
                                PageName = "Workteam";
                            }
                            else if (Type == "Page") {
                                ParticipantTypeID = "15";
                                PageName = "Page";
                            }

                            else {

                                ParticipantTypeID = "0";
                            }

                            FeedTypeID = "0";
                        }
                    }


                    if (FeedTypeID == null) {
                        FeedTypeID = "0";
                    }
                    if (ParticipantTypeID == null || ParticipantTypeID == undefined) {
                        ParticipantTypeID = urlParam("ParticipantTypeID");
                        if (ParticipantTypeID == "7") {
                            PageName = "Group";
                        }
                        else if (ParticipantTypeID == "9") {
                            PageName = "Workteam";
                        }
                        else if (ParticipantTypeID == null || ParticipantTypeID == undefined) {

                            ParticipantTypeID = "0";
                        }
                    }
                    if (ObjectTypeID == null) {
                        ObjectTypeID = "0";
                    }
                    if (ParticipantTypeID == "15") {
                        inputlength = $("#pagepost").find(".SearchID").length;
                        SearchID = $($("#pagepost").find(".SearchID")[inputlength - 1]).val();

                        SearchID = $(SearchID).val();
                        pageno = $("#pagepost").find(".PageNo")[inputlength - 1];
                        pageno = $(pageno).val();
                        pageno = parseInt(pageno) + 1;
                    }
                    var subType = $(".subTypeTabs").find(".GetAllFeeds.active").attr("subtype");
                    var Favourite = "0";
                    if (subType == "Favourites") {
                        Favourite = "1";
                    }
                    if (PageName == "WatchTab") {
                        inputlength = $("#videoWatchTabFeeds").find(".SearchID").length;
                        SearchID = $($("#videoWatchTabFeeds").find(".SearchID")[inputlength - 1]).val();
                        pageno = $("#videoWatchTabFeeds").find(".PageNo")[inputlength - 1];
                        pageno = $(pageno).val();
                        pageno = parseInt(pageno) + 1;
                    }
                    $.ajax({
                        type: "GET",
                        url: "/workplace/GetAllFeeds",
                        data: {
                            PageName: PageName, FeedChannelID: FeedChannelID, FeedBy: FeedBy, ContactID: ContactID,
                            PageNo: pageno, SearchID: SearchID, FeedID: "0", SearchString: "", ParticipantTypeID: ParticipantTypeID,
                            ObjectTypeID: ObjectTypeID, FeedTypeID: FeedTypeID, Isposted: "1", DateUpto: "0", ExcludeContactID: "0",
                            Favourite: Favourite
                        },
                        async: true,
                        success: function (response) {
                            Feeds_Count = 0;
                            $("body").removeClass("bottomloader feedloading");
                            $(".pageloader").removeClass("showloader");
                            if (ParticipantTypeID == "15") {
                                $("#pagepost").append(response);
                                $('#pagepost .carousel.carousel-slider').carousel({
                                    fullWidth: true,
                                    indicators: true,
                                });
                            }
                            else if (Type == "WatchTab") {
                                $("#videoWatchTabFeeds").append(response);

                            }
                            else {
                                $("#allfeeds").append(response);
                                $('#allfeeds .carousel.carousel-slider').carousel({
                                    fullWidth: true,
                                    indicators: true,
                                });
                            }
                            if (response.trim() == "") {
                                $(".ProfileFinalLine").removeClass("hide")
                            }
                            $(".FeedLocation").each(function () {
                                var Latitude = $(this).attr("Latitude");
                                var Longitude = $(this).attr("Longitude");
                                var address = $(this).attr("address");
                                SetmapToLocation(Latitude, Longitude, address, $(this));
                            });
                            setTimeout(function () {
                                seemoretext();
                                dom_pxvalue();
                            }, 500);
                            //Right_Pagination = $("#allfeeds").find(".right_pagination").attr("onscroll", "right_pagination(this)");
                            //e.preventDefault();
                        }
                    })

                }
            }
            scrollposition = scrolltop
        }

        if (x >= documentheight) {
        }
        if ($("#single_page_asuser-posts,#single_page_asuser-feeds").hasClass("active")) {
            var windowheight = $(window).height();
            var documentheight = $(document).height();
            var scrolltop = $(window).scrollTop();

            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {

                var proleng = $(".productcard>.productcarditem").length;
                var inputlength = $("#single_page_asuser-posts").find(".SearchID").length;
                var SearchID = $("#single_page_asuser-posts").find(".SearchID")[inputlength - 1];

                SearchID = $(SearchID).val();
                var pageno = $("#single_page_asuser-posts").find(".PageNo")[inputlength - 1];
                pageno = $(pageno).val();
                pageno = parseInt(pageno) + 1;
                var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                var PageName = "Page";
                setTimeout(function () {
                    $.ajax({
                        type: "GET",
                        url: "/workplace/GetAllFeeds",
                        data: { PageName: PageName, FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: pageno, SearchID: SearchID, FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "0" },
                        async: false,
                        success: function (response) {
                            $(".pageloader").removeClass("showloader");
                            $(".PageAllFeeds ").append(response);
                            $(".FeedLocation").each(function () {
                                var Latitude = $(this).attr("Latitude");
                                var Longitude = $(this).attr("Longitude");
                                var address = $(this).attr("address");
                                SetmapToLocation(Latitude, Longitude, address, $(this));
                            });
                            $(".post-content").each(function () {
                                if ($(this).find(".post-text")) {
                                    if ($(this).find(".post_text_seemore").length == 0) {
                                        if ($(this).find(".post-text").innerHeight() == 80) {
                                            $(this).find(".post-text").after('<a href="#!" class="post_text_seemore padding9pxlr c_blue">See more</a>')
                                        }
                                    }
                                }

                            })
                            $("body").removeClass("bottomloader");
                        }
                    })

                }, 10);

            }
            else {
                $("body").removeClass("bottomloader");
            }
        }
        if ($("#single_page_asuser-community").hasClass("active")) {
            var windowheight = $(window).height();
            var documentheight = $(document).height();
            var scrolltop = $(window).scrollTop();

            var x = windowheight + scrolltop + 30;

            if (x == documentheight || x > documentheight) {
                var proleng = $(".productcard>.productcarditem").length;
                var inputlength = $("#single_page_asuser-community").find(".SearchID").length;
                var SearchID = $("#single_page_asuser-community").find(".SearchID")[inputlength - 1];

                SearchID = $(SearchID).val();
                var pageno = $("#single_page_asuser-community").find(".PageNo")[inputlength - 1];
                if (pageno == "undefined" || pageno == undefined) {
                    pageno = "0";
                }
                else {
                    pageno = $(pageno).val();
                }
                pageno = parseInt(pageno) + 1;
                var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                var PageName = "Page";
                var SearchString = $("#PageNameSingle").attr("PageName");
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    $.ajax({
                        type: "GET",
                        url: "/workplace/GetAllFeeds",
                        data: { FeedChannelID: "0", ObjectTypeID: "0", SearchString: SearchString, ContactID: "", FeedBy: "", PageNo: pageno, SearchID: SearchID, FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },

                        async: false,
                        success: function (response) {
                            refreshsuggested = 0;
                            $(".pageloader").removeClass("showloader");
                            $(".PageAllFeedsCommunity").append(response);
                            $(".FeedLocation").each(function () {
                                var Latitude = $(this).attr("Latitude");
                                var Longitude = $(this).attr("Longitude");
                                var address = $(this).attr("address");
                                SetmapToLocation(Latitude, Longitude, address, $(this));
                            });
                            $(".post-content").each(function () {
                                if ($(this).find(".post-text")) {
                                    if ($(this).find(".post_text_seemore").length == 0) {
                                        if ($(this).find(".post-text").innerHeight() == 80) {
                                            $(this).find(".post-text").after('<a href="#!" class="post_text_seemore padding9pxlr c_blue">See more</a>')
                                        }
                                    }
                                }

                            })
                            $("body").removeClass("bottomloader");
                        }
                    })
                }
            }
            else {
                $("body").removeClass("bottomloader");
            }
        }

        if ($("#single_page_asuser-announcements").hasClass("active")) {
            var windowheight = $(window).height();
            var documentheight = $(document).height();
            var scrolltop = $(window).scrollTop();

            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {

                var proleng = $(".productcard>.productcarditem").length;
                var inputlength = $("#single_page_asuser-announcements").find(".SearchID").length;
                var SearchID = $("#single_page_asuser-announcements").find(".SearchID")[inputlength - 1];

                SearchID = $(SearchID).val();
                var pageno = $("#single_page_asuser-announcements").find(".PageNo")[inputlength - 1];
                pageno = $(pageno).val();
                pageno = parseInt(pageno) + 1;
                var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                var PageName = "Page";
                setTimeout(function () {
                    $.ajax({
                        type: "GET",
                        url: "/workplace/GetAllFeeds",
                        data: { PageName: PageName, FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: pageno, SearchID: SearchID, FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "1" },
                        async: false,
                        success: function (response) {
                            $(".pageloader").removeClass("showloader");
                            $(".PageAllFeedsAnnouncements ").append(response);
                            if ($(".FeedLocation").length > 0) {
                                $(".FeedLocation").each(function () {
                                    var Latitude = $(this).attr("Latitude");
                                    var Longitude = $(this).attr("Longitude");
                                    var address = $(this).attr("address");
                                    SetmapToLocation(Latitude, Longitude, address, $(this));
                                });
                            }

                            $(".post-content").each(function () {
                                if ($(this).find(".post-text")) {
                                    if ($(this).find(".post_text_seemore").length == 0) {
                                        if ($(this).find(".post-text").innerHeight() == 80) {
                                            $(this).find(".post-text").after('<a href="#!" class="post_text_seemore padding9pxlr c_blue">See more</a>')
                                        }
                                    }
                                }

                            })
                            $("body").removeClass("bottomloader");
                        }
                    })

                }, 10);

            }
            else {
                $("body").removeClass("bottomloader");
            }
        }
    }, { passive: false });
$("#vieweditpost_tabs").scroll(function (e) {


if ($("#vieweditpost_tabs").hasClass("open")) {

var windowheight = $(this).height();
var documentheight = $(this).find(".PageAllFeeds").height();
var scrolltop = $(this).scrollTop();

var x = scrolltop + windowheight + 5;
if (x == documentheight || x > documentheight) {

var proleng = $(".productcard>.productcarditem").length;
var inputlength = $(this).find(".SearchID").length;
var SearchID = $(this).find(".SearchID")[inputlength - 1];

SearchID = $(SearchID).val();
var pageno = $(this).find(".PageNo")[inputlength - 1];
pageno = $(pageno).val();
pageno = parseInt(pageno) + 1;
var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
var FeedBy = $("#feedby").html();
var ContactID = urlParam("Contact_ID");

if (ContactID == "" || ContactID == null || ContactID == "null" || ContactID == undefined) {
ContactID = "";
}
if (FeedBy == "" || FeedBy == null || FeedBy == "null" || FeedBy == undefined) {
FeedBy = "0";
}
var ObjectTypeID = urlParam("ObjectTypeID");
var ParticipantTypeID = urlParam("ParticipantTypeID");
var FeedTypeID = urlParam("FeedTypeID");
var PageName = "Page";
setTimeout(function () {
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { PageName: PageName, FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: pageno, SearchID: SearchID, FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "0" },
async: false,
success: function (response) {
$(".pageloader").removeClass("showloader");
$(".PageAllFeeds ").append(response);
$(".FeedLocation").each(function () {
var Latitude = $(this).attr("Latitude");
var Longitude = $(this).attr("Longitude");
var address = $(this).attr("address");
SetmapToLocation(Latitude, Longitude, address, $(this));
});
setTimeout(function () { seemoretext() }, 500);
$("#vieweditpost_tabs").removeClass("bottomloader");


}
})

}, 10);

}

}
});
$("#vieweditAnnouncements_tabs").scroll(function (e) {


if ($("#vieweditAnnouncements_tabs").hasClass("open")) {

var windowheight = $(this).height();
var documentheight = $(this).find(".PageAllFeedsAnnouncements").height();
var scrolltop = $(this).scrollTop();

var x = scrolltop + windowheight + 5;
if (x == documentheight || x > documentheight) {

var proleng = $(".productcard>.productcarditem").length;
var inputlength = $(this).find(".SearchID").length;
var SearchID = $(this).find(".SearchID")[inputlength - 1];

SearchID = $(SearchID).val();
var pageno = $(this).find(".PageNo")[inputlength - 1];
pageno = $(pageno).val();
pageno = parseInt(pageno) + 1;
var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
var FeedBy = $("#feedby").html();
var ContactID = urlParam("Contact_ID");

if (ContactID == "" || ContactID == null || ContactID == "null" || ContactID == undefined) {
ContactID = "";
}
if (FeedBy == "" || FeedBy == null || FeedBy == "null" || FeedBy == undefined) {
FeedBy = "0";
}
var ObjectTypeID = urlParam("ObjectTypeID");
var ParticipantTypeID = urlParam("ParticipantTypeID");
var FeedTypeID = urlParam("FeedTypeID");
var PageName = "Page";
setTimeout(function () {
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { PageName: PageName, FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: pageno, SearchID: SearchID, FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "1" },
async: false,
success: function (response) {
$(".PageAllFeedsAnnouncements").removeClass("showloader");
$(".PageAllFeedsAnnouncements ").append(response);
$(".FeedLocation").each(function () {
var Latitude = $(this).attr("Latitude");
var Longitude = $(this).attr("Longitude");
var address = $(this).attr("address");
SetmapToLocation(Latitude, Longitude, address, $(this));
});
setTimeout(function () { seemoretext() }, 500);
$("#vieweditAnnouncements_tabs").removeClass("bottomloader");

}
})

}, 10);

}


}
});
$("#Announcements_tab").scroll(function (e) {


if ($("#Announcements_tab").hasClass("open")) {
var windowheight = $(this).height();
var documentheight = $(this).find("#allfeedsAnnouncements").height();
var scrolltop = $(this).scrollTop();

var x = scrolltop + windowheight + 5;
if (x == documentheight || x > documentheight) {

var proleng = $(".productcard>.productcarditem").length;
var inputlength = $(this).find(".SearchID").length;
var SearchID = $(this).find(".SearchID")[inputlength - 1];

SearchID = $(SearchID).val();
var pageno = $(this).find(".PageNo")[inputlength - 1];
pageno = $(pageno).val();
pageno = parseInt(pageno) + 1;
var FeedChannelID = urlParam("FeedChannelID");
var FeedBy = $("#feedby").html();
var ContactID = urlParam("Contact_ID");

if (ContactID == "" || ContactID == null || ContactID == "null" || ContactID == undefined) {
ContactID = "";
}
if (FeedBy == "" || FeedBy == null || FeedBy == "null" || FeedBy == undefined) {
FeedBy = "0";
}
var ObjectTypeID = urlParam("ObjectTypeID");
var ParticipantTypeID = urlParam("ParticipantTypeID");
var FeedTypeID = urlParam("FeedTypeID");
var PageName = "s";
ParticipantTypeID = urlParam("ParticipantTypeID");
if (ParticipantTypeID == "7") {
PageName = "Group";
}
else if (ParticipantTypeID == "9") {
PageName = "Workteam";
}
else if (ParticipantTypeID == null || ParticipantTypeID == undefined) {

ParticipantTypeID = "0";
}
setTimeout(function () {
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { PageName: PageName, FeedChannelID: FeedChannelID, ContactID: "", FeedBy: "", PageNo: pageno, SearchID: SearchID, FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "1" },
async: false,
success: function (response) {
$("#allfeedsAnnouncements").removeClass("showloader");
$("#allfeedsAnnouncements ").append(response);
$(".FeedLocation").each(function () {
var Latitude = $(this).attr("Latitude");
var Longitude = $(this).attr("Longitude");
var address = $(this).attr("address");
SetmapToLocation(Latitude, Longitude, address, $(this));
});
setTimeout(function () { seemoretext() }, 500);
$("#Announcements_tab").removeClass("bottomloader");


}
})

}, 10);

}


}
});
$("#single_grapevinepage_newsfeed").scroll(function (e) {


if ($("#single_grapevinepage_newsfeed").hasClass("open")) {

var windowheight = $(this).height();
var documentheight = $(this).find("#AllpagesFeeds").height();
var scrolltop = $(this).scrollTop();

var x = scrolltop + windowheight + 5;
if (x == documentheight || x > documentheight) {
var inputlength = $(this).find(".SearchID").length;
var SearchID = $(this).find(".SearchID")[inputlength - 1];

SearchID = $(SearchID).val();
var pageno = $(this).find(".PageNo")[inputlength - 1];
pageno = $(pageno).val();
pageno = parseInt(pageno) + 1;
var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");

var PageName = "Page";
setTimeout(function () {
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { PageName: PageName, FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: pageno, SearchID: SearchID, SearchString: "", ParticipantTypeID: "15", ObjectTypeID: "0", FeedTypeID: "0", FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "0" },
async: false,
success: function (response) {
$(".pageloader").removeClass("showloader");
$("#AllpagesFeeds").append(response);
$(".FeedLocation").each(function () {
var Latitude = $(this).attr("Latitude");
var Longitude = $(this).attr("Longitude");
var address = $(this).attr("address");
SetmapToLocation(Latitude, Longitude, address, $(this));
});
setTimeout(function () { seemoretext() }, 500);
$("body").removeClass("bottomloader");
}
})

}, 10);

}


}
});
$("#single_grapevinepage_VisitorsPost").scroll(function (e) {


if ($("#single_grapevinepage_VisitorsPost").hasClass("open")) {
var windowheight = $(this).height();
var documentheight = $(this).find("#AllVisitorsPostFeeds").height();
var scrolltop = $(this).scrollTop();

var x = scrolltop + windowheight + 5;
if (x == documentheight || x > documentheight) {
var inputlength = $(this).find(".SearchID").length;
var SearchID = $(this).find(".SearchID")[inputlength - 1];

SearchID = $(SearchID).val();
var pageno = $(this).find(".PageNo")[inputlength - 1];
pageno = $(pageno).val();
pageno = parseInt(pageno) + 1;
var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
var PageName = "Page";
var SearchString = $("#PageNameSingle").attr("PageName");
setTimeout(function () {
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { PageName: PageName, FeedChannelID: "0", FeedBy: "", ContactID: "", FeedID: "0", PageNo: pageno, SearchID: SearchID, SearchString: SearchString, ParticipantTypeID: "15", ObjectTypeID: "0", FeedTypeID: "0", FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "0" },
async: false,
success: function (response) {
$(".pageloader").removeClass("showloader");
$("#AllVisitorsPostFeeds").append(response);
$(".FeedLocation").each(function () {
var Latitude = $(this).attr("Latitude");
var Longitude = $(this).attr("Longitude");
var address = $(this).attr("address");
SetmapToLocation(Latitude, Longitude, address, $(this));
});
setTimeout(function () { seemoretext() }, 500);
$("body").removeClass("bottomloader");
}
})

}, 10);

}


}
});
$("#single_grapevinepage_newsfeed").scroll(function (e) {


if ($("#searchAllAllFeeds").hasClass("open")) {

var windowheight = $(this).height();
var documentheight = $(this).find(".DivHeightFeeds").height();
var scrolltop = $(this).scrollTop();

var x = scrolltop + windowheight + 5;
if (x == documentheight || x > documentheight) {
var inputlength = $(this).find(".SearchID").length;
var SearchID = $(this).find(".SearchID")[inputlength - 1];

SearchID = $(SearchID).val();
var pageno = $(this).find(".PageNo")[inputlength - 1];
pageno = $(pageno).val();
pageno = parseInt(pageno) + 1;
var PageName = "";
var FeedObjectTypeID = $("#saveditem_recnet_more_option").attr("FeedObjectTypeID");
setTimeout(function () {
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { PageName: PageName, FeedChannelID: "0", FeedBy: "", ContactID: "", FeedID: "0", PageNo: pageno, SearchID: SearchID, SearchString: "", ParticipantTypeID: "0", ObjectTypeID: FeedObjectTypeID, FeedTypeID: "0", FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0", Announcement: "0" },
async: false,
success: function (response) {
$(".pageloader").removeClass("showloader");
$("#searchedAllFeedsOverObjectTypeID").append(response);
$("body").removeClass("bottomloader");
$(".FeedLocation").each(function () {
var Latitude = $(this).attr("Latitude");
var Longitude = $(this).attr("Longitude");
var address = $(this).attr("address");
SetmapToLocation(Latitude, Longitude, address, $(this));
});
setTimeout(function () { seemoretext() }, 500);
}
})

}, 10);

}


}
});

$(document).on("click", ".GetCommentByFeedID", function () {
    var customer_applicant = $("#customer_applicant").val();
    if (customer_applicant == "" || customer_applicant == undefined || customer_applicant == null) {
        $("#commentwithpost").modal("close");
        $("#UserLoginPopup").modal("open");
        return false;
    }
var FeedID = $(this).attr("FeedID");
    var Project_id = $(this).attr("Project_id");
    if (Project_id != undefined) {
        $("#ProjectIDForComment").attr("ProjectID", Project_id);
    }
var EntityID = $("#EntityID").val();
var EntityTypeID = $("#EntityTypeID").val();
var ContactID = $("#customer_applicant").val();
var ObjectID = $(this).attr("ObjectID");
var spin = $(this).attr("spin");
if (spin == undefined) {
spin = "";
}
$("#commentwithpost").attr("spin", spin);
$(".pageloader").addClass("showloader");
if ($("[video_reciever_self][feedid='" + FeedID + "']").length != 0) {
$("[video_reciever_self][feedid='" + FeedID + "']").addClass("waiting");
if ($("[video_reciever_self][feedid='" + FeedID + "']").find("video").length != 0) {
$("[video_reciever_self][feedid='" + FeedID + "']").find("video").get(0).pause();
} else if ($("[video_reciever_self][feedid='" + FeedID + "']").find("iframe").length != 0) {
$("[video_reciever_self][feedid='" + FeedID + "']").find("iframe").remove();
}
}
getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, "Comment", ObjectID);

$("#commentwithpost").find(".priviewcomments").addClass("hide-im");
 
});
$(document).on("click", ".collection_create_new", function () {
var Type = $(this).attr("Type");
if (Type == "Music") {
$("#create_music_playlist").modal("open");
}
else {
$("#collection_create_new").modal("open");
    }
    var AlbumTypeID = $(this).attr("AlbumTypeID");
    if (AlbumTypeID) {
        Set_feed_album_types(AlbumTypeID);
    }
});
function Set_feed_album_types(AlbumTypeID) {
    $.ajax({
        type: "GET",
        url: "/workplace/crm_get_feed_album_types",
        data: { AlbumTypeID: AlbumTypeID },
        async: false,
        success: function (response) {
            if (response.length > 0) {
                Line1 = "Add to new " + response[response.length - 1].AlbumTypes + " Collection";
                $(".TypeofMovedItem").html(Line1);
                Line2 = "Create  a new private " + response[response.length - 1].AlbumTypes + " Collection";
                $(".TypeofMovedItemDes").html(Line2);
                Line3 = "New " + response[response.length - 1].AlbumTypes;
                Line4 = "Who can see this " + response[response.length - 1].AlbumTypes;
                Line5 = "Who can add to this " + response[response.length - 1].AlbumTypes;
                Line6 = response[response.length - 1].AlbumTypes + " Name";
                $("#CollectionSavedName").attr("placeholder", Line6);
                $(".CollectionHeaderLine").html(Line3);
                $(".PrivacyLine").html(Line4);
                $(".ContributorLine").html(Line5);

            }
        }
    });
}
$(document).on("click", ".GetSingleCommentByFeedID", function () {
var FeedID = $(this).attr("FeedID");
var EntityID = $("#EntityID").val();
var EntityTypeID = $("#EntityTypeID").val();
var ContactID = $("#customer_applicant").val();
var ObjectID = $(this).attr("ObjectID");
ObjectID = "0";
var response=Get_Feed_FileObjectPathJson(FeedID, ObjectID);
 
$("#ReactionsSinglePost").html("");
$.each(response, function (i) {

$("#ReactionsSinglePost").append(" <a href='#peoplereacted' class='d-flex alignv fg1 c_black bold f18px modal-trigger postpopuphome' ObjectID='" + response[i].ObjectID + "' FeedID='" + FeedID + "' style='display:flex'>");

if (response[i].LikeCount > 0) {
 
$.each(response[i]._PhotosLikes, function (j) {
if (j <= 2) {
$("#ReactionsSinglePost").append("<img src='" + response[i]._PhotosLikes[j].FeedLikeIcon + "' height=15' width='15' class='vam mr5px'>");

}


});

$("#ReactionsSinglePost").append("<div class='bold'>" + response[i].vLikeCount + "</div><i class='material-icons vam'>chevron_right</i>");
}

$("#ReactionsSinglePost").append("</a>");
})

$.ajax({
type: "GET",
url: "/workplace/AllComments",
data: { FeedID: FeedID, CommentID: "0",CommentCount:"All",ObjectID:ObjectID },
async: false,
success: function (response) {
$("#CommentDetailOfSingleFeed").html(response);
$("#Comment_SinglePost").attr("FeedID", FeedID);
$("#Comment_SinglePost").attr("ObjectID", ObjectID);

}
})
holdemoji();
});


function Get_Feed_FileObjectPathJson(FeedID,ObjectID) {
var result = "";
$.ajax({
type: "GET",
url: "/workplace/Get_Feed_FileObjectPathJson",
data: { FeedID: FeedID, ObjectID: ObjectID },
async: false,
success: function (response) {
result = response;
}
});
return result;
}
$(document).on("click", ".AddPollActivity", function () {
var ActivityID = $(this).attr("ActivityID");
var FeedID = $(this).attr("FeedID");
var SharedFeedID = $(this).attr("SharedFeedID");
var OptionID = $($(".PollOptionCheck[FeedID='" + FeedID + "']")[$(".PollOptionCheck[FeedID='" + FeedID + "']").length - 1]).attr("OptionID");
OptionID = parseInt(OptionID) + 1;
var FeedChannelID = $(this).attr("FeedChannelID");
var OptionText = "";
if (SharedFeedID != undefined) {
OptionText = $(".InputTextOption[FeedID='" + SharedFeedID + "']").val();
}
else {
OptionText = $(".InputTextOption[FeedID='" + FeedID + "']").val();
}

crm_insert_Feed_Activity_Option(FeedChannelID, ActivityID, OptionID, OptionText, "Add", FeedID);
});

function crm_insert_Feed_Activity_Option(FeedChannelID, ActivityID, OptionID, OptionText, ActionType, FeedID) {
$.ajax({
type: "GET",
url: "/workplace/crm_insert_Feed_Activity_Option",
data: { FeedChannelID: FeedChannelID, ActivityID: ActivityID, OptionID: OptionID, OptionText: OptionText, ActionType: ActionType },
async: false,
success: function (response) {
getFeedByID("", "", "", FeedID, "Feed");
}
})
}

$(document).on("click", ".RefreshFeed", function () {
var spin = $("#commentwithpost").attr("spin");
var FeedID = $("#Comment_Post").attr("FeedID");
var btnType = $(this).attr("btnType");
if (btnType == "SinglePhotoPop") {
FeedID = $("#feedimgscreen").attr("feedid");
$(".GetAllFriendsToTag").prop("checked", false);
}
if (!FeedID) {
    FeedID = $(this).attr("FeedID");
}
var EntityID = $("#EntityID").val();
var EntityTypeID = $("#EntityTypeID").val();
var ContactID = $("#customer_applicant").val();
var ObjectID = "0";
var type = "Refresh";
if (spin == "spin") {
    ObjectID = $("#Comment_Post").attr("ObjectID");
GetAllReactions(FeedID, ObjectID, "spin");

}
else {
    if ($("#feedpostwithphoto").hasClass("open") || $("#feedpostwithphoto_pics").hasClass("open")) {
        var FeedObjectType = "";
        if ($("#feedpostwithphoto_pics").hasClass("open")) {
            FeedObjectType = "Photo";
        }
        GetAllPhotos(FeedID, ObjectID, FeedObjectType, type);
    }
    else {
        if (window.location.href.indexOf("/workplace/User_Profile") != -1) {
        }
        else {
            getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, type, ObjectID);
        }
    }

    }
    WaitingForcomebackplay({loop:true})
    setTimeout(function () {$("#FeedDetailForComment").html(""); $("#CommentDetailOfFeed").html("")},500)

});

$(document).on("click", ".commentphotocamera[From='FeedComment']", function () {
var FeedID = $("#Comment_Post").attr("FeedID");
var Comment = $("#Comment_Text").val();

var fileData = "";
if ($(this).attr("FileType") == "Video") {
var CommentID = InsertComment(FeedID, Comment, "0","0");
var FileData = VideoRecordingBlobFile;
fileData = feed_video_from_recording(FileData, FeedID + "_" + CommentID);
UploadCommentImageFile(FeedID, fileData, CommentID);
}
else if (!$(this).hasClass("cameraMode_video") && $(this).attr("FileType") == "Image") {
var CommentID = InsertComment(FeedID, Comment, "0", "0");

fileData = image_from_canvas_feed(FeedID + "_" + CommentID);
UploadCommentImageFile(FeedID, fileData, CommentID);
}

 
});
function InsertComment(FeedID, Comment, ReplyToCommentID, ObjectID) {
var result = "";
$.ajax({
type: "Get",
url: "/workplace/crm_Insert_Feed_Comment",
data: { FeedID: FeedID, ReplyToCommentID: ReplyToCommentID, Comment: Comment, ObjectID: ObjectID },
async: false,
success: function (response) {
result = response;

}
});
return result;
}
function feed_video_from_recording(File, FeedID) {
var fname = FeedID + "_" + Get_RandomNumber() + ".mp4";
FileSize = File.size;
FileName = fname;
var formdata = new FormData();
formdata.append(fname, File);
return formdata;
}
var FileSize;
var FileName;
function image_from_canvas_feed(FeedID) {
var dataURL = $("#grapevine_camera").attr("capture_data");
$("img[FeedID='" + FeedID + "']").attr("src", dataURL);
var bytes = atob(dataURL.split(',')[1])
var arr = new Uint8Array(bytes.length);
for (var i = 0; i < bytes.length; i++) {
arr[i] = bytes.charCodeAt(i);
}
var fname = FeedID + "_" + Get_RandomNumber() + ".jpg";
var File = new Blob([arr], { type: 'image/png' });
FileSize = File.size;
FileName = fname;
var formdata = new FormData();
formdata.append(fname, File);
return formdata;
}
function Get_RandomNumber() {
return Math.floor(100000 + Math.random() * 900000);
}

function UploadCommentImageFile(FeedID, fileData, CommentID, duration) {
var FileLink = "";
if (FileSize > 100000) {
$("#filedownload_progress").modal("open");
}
FileSize = formatFeedBytes(FileSize, 2);
$(".FileProgressFileName").html(FileName);
$(".FileProgressSize").html(FileSize);
$(".FileProgress[progresstype='Loading']").removeClass("d-none");
$(".FileProgress[progresstype='Complete']").addClass("d-none");
$(".FileProgress[progresstype='Error']").addClass("d-none");
$.ajax({
cache: false,
type: "POST",
url: '/workplace/SendFileToFTP?FolderPath='+CommentID+'&website_id=9',
data: fileData,
async:false,
processData: false,
contentType: false,
complete: function (response) {
url = response;
response = JSON.parse(response.responseText);
$.each(response, function (i) {
url = response[i].FileUrl;
 
var ImageFileLength = response[i].ImageFileLength;
var FeedObjectTypeID = response[i].FeedObjectTypeID;
FileLink = url;

crm_insert_feed_comment_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", duration, CommentID, FeedObjectTypeID, "1", "0", "Comment");

});
}
});
return FileLink;
}
function formatFeedBytes(bytes, decimals) {
if (bytes === 0) return '0 Bytes';

const k = 1024;
const dm = decimals < 0 ? 0 : decimals;
const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

const i = Math.floor(Math.log(bytes) / Math.log(k));

return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}
function crm_insert_feed_comment_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, CommentID, FeedObjectTypeID, FeedObjectAccessTypeID, CloudApplicationID,type) {
$.ajax({
type: "GET",
url: "/workplace/crm_insert_feed_object",
data: {
WebsiteID: "9", FeedID: FeedID, FeedObjectFilePath: FeedObjectFilePath, FeedChannelID: FeedChannelID,
FileSize: FileSize, ObjectSourceID: ObjectSourceID, PlayDuration: PlayDuration,
CommentID: CommentID, FeedObjectTypeID: FeedObjectTypeID,
FeedObjectAccessTypeID: FeedObjectAccessTypeID, CloudApplicationID: CloudApplicationID
},
async: false,
success: function (response) {
if (type == "Comment") {
getAllComments(FeedID, "All", "0");
}

},
error: function (response) {

}
});
}

$(document).on("click", ".GetCodedUrl", function () {
    var url = $(this).attr("Url").replace(/&/g,'%');
    var Link = crm_insert_feed_Short_url("Insert", url, "");
    $(".CodedUrlLink").attr("href", "intent://ShareToAnother&" + Link + "#Intent;scheme=https;");
    $("#myInput").val(Link);
    $(".CodedUrl").html(Link);
    var btnType = $(this).attr("btnType");
    if (btnType == "Message") {
        $(".GroupInviteLink").attr("codedUrl", Link);
    }
});

function crm_insert_feed_Short_url(ActionType, Url, CodeUrl) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/crm_insert_feed_Short_url",
        data: { ActionType: ActionType, Url: Url, CodeUrl: CodeUrl },
        async:false,
        success: function (response) {
            result = response;
        }
    });
    return result;
}

function getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, type, ObjectID, PageName) {
var ObjectTypeID = urlParam("ObjectTypeID");
var ParticipantTypeID = urlParam("ParticipantTypeID");
var FeedTypeID = urlParam("FeedTypeID");
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { PageName: PageName, FeedChannelID: "", FeedBy: "", ContactID: "", PageNo: "1", SearchID: "0", FeedID: FeedID, ParticipantTypeID: ParticipantTypeID, ObjectTypeID: ObjectTypeID, FeedTypeID: FeedTypeID, Isposted: "1", DateUpto: "0", ExcludeContactID: "0" },
async: true,
success: function (response) {
if (type == "Comment") {
$("#FeedDetailForComment").html(response);

if ($("#commentwithpost").attr("spin").length != 0 && $("#commentwithpost").attr("spin").length != undefined) {
if ($("#commentwithpost").find("[video_reciever_self]").length != 0) {
var spinvideotimeforcom = $("#shortvideos .shortvideo_active").find("video").get(0).currentTime;
videoSelfplay($("#commentwithpost").find("[video_reciever_self]"), spinvideotimeforcom)
}
 
 }
var reactbutton = $("#FeedDetailForComment").find("a.GetCommentByFeedID[FeedID='" + FeedID + "']")
$(reactbutton).attr("href", "#peoplereacted");
$(reactbutton).removeClass("GetCommentByFeedID");
$(reactbutton).addClass("postpopuphome");
//$("#commentwithpost").modal();
$("#commentwithpost").modal("open");
}
else if (type == "Feed" || type == "Refresh") {
if (ObjectID != "0" && ObjectID != undefined && ObjectID != "") {
$(".postwithgroup[ObjectID='" + ObjectID + "'][FeedID='" + FeedID + "'").attr("mode", "toremove");
$(response).insertAfter($(".postwithgroup[ObjectID='" + ObjectID + "'][FeedID='" + FeedID + "']"));
$(".postwithgroup[ObjectID='" + ObjectID + "'][FeedID='" + FeedID + "'][mode=toremove]").remove();
}
else {
$(".postwithgroup[FeedID='" + FeedID + "'").attr("mode", "toremove");
$(response).insertAfter($(".postwithgroup[FeedID='" + FeedID + "']"));
$(".postwithgroup[FeedID='" + FeedID + "'][mode=toremove]").remove();
}
}

if (type == "Feed" || type == "Comment") {
$(".pageloader").removeClass("showloader");
getAllComments(FeedID, "All",ObjectID);
 
setTimeout(view_videoSelfplay, 1000)
 
}

$(".FeedLocation[FeedID='" + FeedID + "']").each(function () {
    var Latitude = $(this).attr("Latitude");
    var Longitude = $(this).attr("Longitude");
    var address = $(this).attr("address");
    SetmapToLocation(Latitude, Longitude, address, $(this));
});
}
});
}
function GetAllFeedsDetailsForJsonFeeds(ContactID, EntityTypeID, EntityID, FeedID) {
var result = "";
$.ajax({
type: "GET",
url: "/workplace/GetAllFeedsDetailsForJson",
data: { SearchID: "0", WebsiteID: "9", LoginContactID: ContactID, EntityTypeID: EntityTypeID, EntityID: EntityID, FeedChannelID: "", ContactID: "", FeedBy: "", PageNo: "1", FeedID: FeedID, Isposted: "1" },
async: false,
success: function (response) {
result = response;

}

});
return result;
}

$(document).on("click", ".postpopup", function () {
var FeedID = $(this).attr("FeedID");
$.ajax({
type: "GET",
url: "/workplace/GetWhoReactedPartial",
data: { FeedID: FeedID },
async: false,
success: function (response) {
$("#WhoReacted").html(response);
}
})
});
$(document).on("click", ".postpopuphome", function (e) {
var FeedID = $(this).attr("FeedID");
var ObjectID = $(this).attr("ObjectID");
var CommentID = $(this).attr("CommentID");
if (ObjectID == undefined) {
ObjectID = "0";
}
$.ajax({
type: "GET",
url: "/workplace/GetWhoReactedPartial",
data: { FeedID: FeedID, ObjectID: ObjectID, CommentID: CommentID },
async: false,
success: function (response) {
$("#WhoReacted").html(response);
$('.tabs').tabs();
}
})
e.stopImmediatePropagation();
});
function getAllComments(FeedID, CommentCount, ObjectID) {

$.ajax({
type: "GET",
url: "/workplace/AllComments",
data: { FeedID: FeedID, CommentID: "0", CommentCount: CommentCount, ObjectID: ObjectID },
async: true,
success: function (response) {
if (CommentCount != "All") {
$(".MainFeed_Comments[FeedID='" + FeedID + "']").html(response);
}
else {
$("#CommentDetailOfFeed").html(response);
$("#Comment_Post").attr("FeedID", FeedID);
$("#Comment_Post").attr("ObjectID", ObjectID);
}

setTimeout(function () {
$("#commentwithpost.open").scrollTop($("#commentwithpost .modal-content").height())

}, 1000)
}
})
}



$(document).on("click", ".ReplyToComment", function () {
var ContactName = $(this).attr("ContactName");
var val = $(this).closest(".MainFeed_Comments");
if (val.length > 0) {
$("#commentwithpost").modal("open");
var FeedID = $(this).attr("FeedID");
var EntityID = $("#EntityID").val();
var EntityTypeID = $("#EntityTypeID").val();
var ContactID = $("#customer_applicant").val();
var ObjectID = "0";
var spin = $(this).attr("spin");

spin = "";

$("#commentwithpost").attr("spin", spin);
$(".pageloader").addClass("showloader");
getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, "Comment", ObjectID);
$("#commentwithpost").find(".priviewcomments").addClass("hide-im");
holdemoji();
}
var CommentID = $(this).attr("CommentID");
$(".ReplyToDiv").removeClass("hide");
$(".ReplyToName").html(ContactName);
$("#Comment_Post").attr("ReplyToCommentID", CommentID);
$("#Comment_SinglePost").attr("ReplyToCommentID", CommentID);
});

$(document).on("click", ".RemoveReplyToTag", function () {
$("#Comment_Post").attr("ReplyToCommentID", "0");
$("#Comment_SinglePost").attr("ReplyToCommentID", "0");
});

function GetFeedDetail(FeedID) {
var Result = "";

var ContactID = $("#customer_applicant").val();
$.ajax({
type: "GET",
url: "/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=" + ContactID + "&EntityTypeID=&EntityID=&FeedChannelID=0&ContactID=&FeedBy=&PageNo=1&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=0&ObjectTypeID=0&Isposted=1&ExcludeContactID=&DateUpto=0",
async: false,
success: function (response) {
if (response._AllFeeds.length > 0) {
Result = response._AllFeeds[0];
}

}
})
return Result;

}
function crm_insert_feed_video_process_jobs(FeedID, ObjectID, BacthFileName, BatchFileParametres) {
    $.ajax({
        type: "GET",
        url: "/workplace/crm_insert_feed_video_process_jobs",
        data: { FeedID: FeedID, ObjectID: ObjectID, BacthFileName: BacthFileName, BatchFileParametres: BatchFileParametres, ActionType: "Insert", BatchStatus: 0 },
        async: false,
        success: function (response) {
        }
    })
}
$(document).on("click", ".ReportPost", function () {
    var ActionType = "Insert";
    var FeedID = $(this).attr("FeedID");
    var FeedChannelID = "0";
    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    var FeedReportReasonID = $(".SubReasonsPost:checked").attr("FeedReportReasonID");
    var FeedReportSubReasonID = $(".SubReasonsPost:checked").attr("FeedReportSubReasonID");
    var FeedReportReasonText = $(".SubReasonsPost:checked").attr("FeedReportReasonText");
    var FeedReportSubReasonText = $(".SubReasonsPost:checked").attr("FeedReportSubReasonText");
    Insert_feed_report(ActionType, FeedID, FeedChannelID, LoginFeedChannelID, FeedReportReasonID, FeedReportSubReasonID, "");
    $(".ThanksReasonText").html(FeedReportReasonText);
    $(".ThanksSubReasonText").html(FeedReportSubReasonText);
    $("#ReportThanks").modal("open");

});
function Insert_feed_report(ActionType, FeedID, FeedChannelID, LoginFeedChannelID, FeedReportReasonID, FeedReportSubReasonID, ReportReasonText) {
    $.ajax({
        type: "GET",
        url: "/workplace/crm_insert_feed_reportFeed",
        data: {
            ActionType: ActionType, FeedID: FeedID, FeedChannelID: FeedChannelID, LoginFeedChannelID: LoginFeedChannelID, FeedReportReasonID: FeedReportReasonID,
            FeedReportSubReasonID: FeedReportSubReasonID, ReportReasonText: ReportReasonText
        },
        async: false,
        success: function (response) {
            M.toast({ html: "Report Submitted." }, 1000);
            $("#ReportFeedNext").modal("close");
            $("#ReportFeed").modal("close");
        }
    })
}

$(document).on("click", ".EventsOnFeeds", function () {
    var Visibility = $(this).attr("visible");
    if (Visibility == "True") {
        $(".HideUnHIdePostText").html("Hide from timeline");
        $(".HideUnHIdePost").attr("visiblemode","0");
    }
    else {
        $(".HideUnHIdePostText").html("Show on timeline");
        $(".HideUnHIdePost").attr("visiblemode", "1");
    }

    var TaggedOnly = "0";
    if ($(".TaggedPost").prop("checked") == true) {
        $(".RemoveFeedTags").removeClass("hide");
    }
    else {
        $(".RemoveFeedTags").addClass("hide");
    }
    

var FeedID = $(this).attr("FeedID");
var FileObjecttype = $(this).attr("ObjectType");
var FeedObjectType = $(this).attr("FeedObjectType");
var AlbumTypeID = "0";
 
if (FileObjecttype == "Video Clip") {
AlbumTypeID = "6";
}
else if (FileObjecttype == "Audio Clip") {
AlbumTypeID = "4";
}
var Feeds_FeedChannelID = $(this).attr("FeedChannelID");
var FeedByFeedChannelID = $(this).attr("FeedByFeedChannelID");
var FeedByFeedChannelTitle = $(this).attr("FeedByFeedChannelTitle");
var FeedChannelID = $("#user_FeedChannelID").val();
var SavedPost = $(this).attr("SavePost");
var FeedChannelParticiapntTypeID = $(this).attr("FeedChannelParticiapntTypeID");
var NotificationsAllowed = $(this).attr("NotificationsAllowed");
var PageName = $(this).attr("PageName");
var Pinned = $(this).attr("Pinned");
var Announcement = $(this).attr("Announcement");
if (Announcement == "True") {
Announcement = "1";
}
if (Announcement == "False") {
Announcement = "0";
}
if (Pinned == "True") {
Pinned = "1";
}
if (Pinned == "False") {
Pinned = "0";
}
if (FeedChannelID != FeedByFeedChannelID) {
    $(".EditPost").hide();
    if (urlParam("ParticipantTypeID") == "7" || urlParam("ParticipantTypeID") == "9"){
        $(".AdminReportShowHide").removeClass("hide");
        $(".AdminReportText").html("Report to group admins");
        if (urlParam("ParticipantTypeID") == "9") {
            $(".AdminReportText").html("Report to Workteam admins");
        }
        $(".ReportPost").attr("FeedID", FeedID);
        $(".ReportPost").attr("From", "Feeds");

    }
$(".Announcement").hide();
$(".PinAnnouncement").hide();
$("#post-dot-option_asviewer").modal();
$("#post-dot-option_asviewer").modal("open");
$("#post-dot-option_asviewer").attr("FeedID", FeedID);

$(".FeedByFeedChannelTitle").html(FeedByFeedChannelTitle);
$(".SnoozeFriend").attr("FriendFeedChannelID", FeedByFeedChannelID);
var Following = crm_Feed_FollowingByFeedChannel(FeedChannelID, FeedByFeedChannelID);
if (Following == "1") {
$(".FollowText").html("Unfollow");
$(".FollowFriend").attr("isFollow", "0");
$(".FollowFriend").attr("FeedByFeedChannelID", FeedByFeedChannelID);
}
else {
$(".FollowText").html("Follow");
$(".FollowFriend").attr("isFollow", "1");
$(".FollowFriend").attr("FeedByFeedChannelID", FeedByFeedChannelID);
}
 
}
else {
var feed_details = GetFeedDetail(FeedID);
var _FeedObjectFilePath = feed_details._FeedObjectFilePath;
$.each(_FeedObjectFilePath, function (i) {
var ObjectType = _FeedObjectFilePath[i].FeedObjectType;
$("#post-dot-option").attr("FeedObjectType", ObjectType);
})

$(".EditPost").show();
if (FileObjecttype == "Video Clip") {
$(".EditPost[btnType='EditPostDetails']").show();
if (_FeedObjectFilePath.length > 0) {
$(".Video_Feed_Link").html(_FeedObjectFilePath[0].FeedObjectFilePath);
$(".Video_Feed_File").attr("videoselfposter", _FeedObjectFilePath[0].VideoImagePath);
$(".Video_Feed_File").attr("video_reciever_self", _FeedObjectFilePath[0].FeedObjectFilePath);
$(".video_file_thumbnail").attr("src", _FeedObjectFilePath[0].VideoImagePath);
$(".Video_Feed_Link").attr("ObjectID", _FeedObjectFilePath[0].ObjectID);
}

}
else {
$(".EditPost[btnType='EditPostDetails']").hide();
}
var FeedVisibilityID = $(this).attr("FeedVisibilityID");

if (FeedObjectType == "Event" || FeedObjectType == "Poll") {
var ActivityID = $(".postwithgroup[FeedID='" + FeedID + "']").find(".SelectEventFeed").attr("ActivityID");
$("#post-dot-option").attr("ActivityID", ActivityID);
}
$(".ShareGroupPrivacyType").removeAttr("checked");
$(".ShareGroupPrivacyType").prop("checked", false);
$(".ShareGroupPrivacyType[value='" + FeedVisibilityID + "']").prop("checked", true);
if (FeedVisibilityID == "5") {
var ExceptFriendList = $(this).attr("ExceptFriendList");
var MemberContactID = ExceptFriendList.split(",");
$.each(MemberContactID, function (i) {
$(".FriendsExcept[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
});
}
else if (FeedVisibilityID == "6") {
var SpecificFriendList = $(this).attr("SpecificFriendList");
var MemberContactID = SpecificFriendList.split(",");
$.each(MemberContactID, function (i) {
$(".SpecificFriends[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
});
}

$("#post-dot-option").modal();
$("#post-dot-option").modal("open");
 

}
if (SavedPost == "0") {
$(".SavePost[posttype='SavePost']").html('<i class="material-icons grouplistitem-fonticons">book</i>' +
'<div>' +
'Save Post' +
'<div class="helptext"> Add this to your saved items</div>' +
'</div>');
}
else {
$(".SavePost[posttype='SavePost']").html('<i class="material-icons grouplistitem-fonticons">book</i>' +
'<div>' +
'Unsave Post' +
'<div class="helptext"> Remove this to your saved items</div>' +
'</div>');
}
if (AlbumTypeID == "0") {
$(".SavePost[posttype='SavePostToPlayList']").hide();
}
else {
$(".SavePost[posttype='SavePostToPlayList']").show();
$(".SavePost[posttype='SavePostToPlayList']").attr("AlbumTypeID", AlbumTypeID);
}

var LoginAdminRole = "";
var ParticipantTypeID = urlParam("ParticipantTypeID");
if (ParticipantTypeID == "7") {
LoginAdminRole = $("#LoginAdminRole").attr("LoginAdminRole");
}
else if (ParticipantTypeID == "9") {
LoginAdminRole = $("#LoginAdminRole").attr("LoginAdminRole");
}
else if (PageName == "Page") {
LoginAdminRole = $("#LoginAdminRole").attr("LoginAdminRole");
}
if (LoginAdminRole == "1") {
if (PageName == "Page" || PageName == "Group" || PageName == "Workteam") {
if (FeedChannelParticiapntTypeID == "15" || FeedChannelParticiapntTypeID == "7" || FeedChannelParticiapntTypeID == "9") {
$(".Announcement").show();
$(".PinAnnouncement").show();
}
if (Announcement == "1") {
$(".MakeAnnouncememt").addClass("hide");
$(".RemoveAnnouncememt").removeClass("hide");
if (Pinned == "1") {
$(".AddPin").addClass("hide");
$(".RemovePin").removeClass("hide");
}
else {
$(".AddPin").removeClass("hide");
$(".RemovePin").addClass("hide");
}
}
else {
$(".MakeAnnouncememt").removeClass("hide");
$(".RemoveAnnouncememt").addClass("hide");
$(".AddPin").removeClass("hide");
$(".RemovePin").addClass("hide");
}
}
}
else {
$(".Announcement").hide();
$(".PinAnnouncement").hide();
}
    $(".FeedInsights").attr("FeedID", FeedID);
$("#post-dot-option").attr("FeedID", FeedID);
$("#post-dot-option").attr("FeedChannelID", FeedChannelID);
$("#post-dot-option").attr("Feeds_FeedChannelID", Feeds_FeedChannelID);
$("#post-dot-option_asviewer").attr("FeedID", FeedID);
$("#post-dot-option").attr("Announcement", Announcement);
$("#post-dot-option").attr("Pinned", Pinned);
$("#FeedsFeedID").html("#" + FeedID);
$("#FeedsFeedIDasviewer").html("#" + FeedID);
var url = "https://www.grapevine.work/workplace/SingleFeed?FeedID=" + FeedID;
var Link = crm_insert_feed_Short_url("Insert", url, "");

$(".ShareFeedLink").attr("href", "intent://ShareToAnother&" + Link + "#Intent;scheme=https;")
$(".UpdateFeedPrivacy").removeClass("hide");
});

$(document).on("click", ".EditPost[btnType='EditPostDetails']", function () {
var FeedID = $("#post-dot-option").attr("FeedID");
$("#Submit_Feed_Details").attr("FeedID", FeedID);
Get_crm_feed_details(FeedID, "", "", "", "", "", "", "", "", ""
, "", "", "", "", "", "", "", "", "", "Get","","","","0");
videoSelfplay($("#videodetails").find(".Video_Feed_File"), 0, 0);
});
$(document).on("click", ".remove_tag", function () {
var btnType = $(this).attr("btnType");
if (btnType == "All") {
$(".feed_details_searchtag").html("");
}
else {
$(this).parent().remove();
}

})

$(document).on("keydown", "#txt_SearchTags", function (e) {
if (e.code === "Enter" || e.code==="NumpadEnter") { 
var val = $("#txt_SearchTags").val();
$(this).val("");
var length = $(".feed_details_searchtag").find(".searchtags[tag_low='" + val.trim().toLowerCase() + "']").length > 0;
if (!length) {
AppendSearcgTags(val)
}

}
})

function AppendSearcgTags(val) {
$(".feed_details_searchtag").append("<div class='d-flex-inline alignv wfc chip searchtags' tag_low='" + val.toLowerCase() + "' tag='" + val + "'>" + val + " <i class='material-icons remove_tag'>close</i></div>");
}

$(document).on("click", "#Submit_Feed_Details", function () {
var FeedID = $(this).attr("FeedID");
var Ttitle = $("#Feed_Details_Title").val();
var Description = $("#Feed_Details_Description").val();
var SearchTags = "";
var ThumbnailImage = $(".video_file_thumbnail").attr("src");
var Kids = 0;
if ($(".feeds_kids_restrictions").prop("checked")) {
Kids = 1;
}
var AudienceRating = 0;
if ($(".feeds_age_restrictions").prop("checked")) {
AudienceRating = 1;
}
var PaidPromotion = 0;
if ($(".feed_details_paid_promotion").prop("checked")) {
PaidPromotion = 1;
}
var AutomaticChapter = 0;
if ($(".feed_details_automatic_chapter").prop("checked")) {
AutomaticChapter = 1;
}
var AllowEmbedding = 0;
if ($(".feed_details_Embedding").prop("checked")) {
AllowEmbedding = 1;
}
var NotifySubscribers = 0;
if ($(".feed_details_Notify_Subscriber").prop("checked")) {
NotifySubscribers = 1;
}
var ShortSampling = 0;
if ($(".feed_details_ShortSampling").prop("checked")) {
ShortSampling = 1;
}
var CommentVisibilityID = $("#feed_details_comment_visibility").val();
var SortCommentBy = $("#feed_details_SortCommentBy").val();
var ReactionVisibility = 0;
if ($(".feed_details_reaction_visibility").prop("checked")) {
ReactionVisibility = 1;
}
var LanguageIDs = $("#feed_details_Language").val();
var LocalityID = "0";
var License = $("#feed_details_License").val();
var DistributionID = $("#feed_details_Distribution").val();
var ActionType = "Insert";
var EndScreen = ""
var Subtitles = "";
var Card = "";
var len = $(".searchtags").length > 0;
if (len) {
$(".searchtags").each(function () {
var tag = $(this).attr("tag");
if (SearchTags == "") {
SearchTags = tag;
}
else {
SearchTags = SearchTags + "," + tag;
}
});
}
var ObjectID=$(".Video_Feed_Link").attr("ObjectID");
Get_crm_feed_details(FeedID, Ttitle, Description, SearchTags, ThumbnailImage, Kids, AudienceRating, PaidPromotion, AutomaticChapter, AllowEmbedding
, NotifySubscribers, ShortSampling, CommentVisibilityID, SortCommentBy, ReactionVisibility, LanguageIDs, LocalityID, License, DistributionID, ActionType, EndScreen, Subtitles, Card,ObjectID);
})

function Get_crm_feed_details(FeedID, Ttitle, Description, SearchTags, ThumbnailImage, Kids, AudienceRating, PaidPromotion, AutomaticChapter, AllowEmbedding
, NotifySubscribers, ShortSampling, CommentVisibilityID, SortCommentBy, ReactionVisibility, LanguageIDs, LocalityID, License, DistributionID, ActionType
, EndScreen, Subtitles, Card, ObjectID) {
$.ajax({
type: "GET",
url: "/workplace/Get_crm_feed_details",
data: {
FeedID: FeedID, Ttitle: Ttitle, Description: Description, SearchTags: SearchTags, ThumbnailImage: ThumbnailImage, Kids: Kids,
AudienceRating: AudienceRating, PaidPromotion: PaidPromotion, AutomaticChapter: AutomaticChapter, AllowEmbedding: AllowEmbedding,
NotifySubscribers: NotifySubscribers, ShortSampling: ShortSampling, CommentVisibilityID: CommentVisibilityID, SortCommentBy: SortCommentBy,
ReactionVisibility: ReactionVisibility, LanguageIDs: LanguageIDs, LocalityID: LocalityID, License: License, DistributionID: DistributionID,
ActionType: ActionType, EndScreen: EndScreen, Subtitles: Subtitles, Card: Card, ObjectID: ObjectID
},
async:false,
success: function (response) {
if (ActionType == "Get") {
var result = $.parseJSON(response.ActionResult.result);
if (result.length > 0) {
result = result[0];
$("#Feed_Details_Title").val(result.ttitle);
$("#Feed_Details_Description").val(result.description);
$(".feeds_kids_restrictions").prop("checked", false);
if (result.kids) {
$(".feeds_kids_restrictions[value='1']").prop("checked", true);
}
$(".feeds_age_restrictions").prop("checked", false);
if (result.audiencerating == 1) {
$(".feeds_age_restrictions[value='1']").prop("checked", true);
}
$(".feed_details_paid_promotion").prop("checked", false);
if (result.paidpromotion) {
$(".feed_details_paid_promotion").prop("checked", true);
}
$(".feed_details_automatic_chapter").prop("checked", false);
if (result.automaticchapter) {
$(".feed_details_automatic_chapter").prop("checked", true);
}
var searchtags = result.searchtags.split(",");
$.each(searchtags, function (i) {
var val = searchtags[i];
AppendSearcgTags(val)
})
$(".feed_details_Embedding").prop("checked", false);
if (result.allowembedding) {
$(".feed_details_Embedding").prop("checked", true);
}
$(".feed_details_Notify_Subscriber").prop("checked", false);
if (result.notifysubscribers) {
$(".feed_details_Notify_Subscriber").prop("checked", true);
}

$(".feed_details_ShortSampling").prop("checked", false);
if (result.shortsampling) {
$(".feed_details_ShortSampling").prop("checked", true);
}
$("#feed_details_comment_visibility").val(result.commentvisibilityid);
$("#feed_details_SortCommentBy").val(result.sortcommentby);

$(".feed_details_reaction_visibility").prop("checked", false);
if (result.reactionvisibility) {
$(".feed_details_reaction_visibility").prop("checked", true);
}
$("#feed_details_Language").val(result.languageids);
$("#feed_details_License").val(result.license);
$("#feed_details_Distribution").val(result.distributionid);
M.updateTextFields();
}
}
}
})
}
$(document).on("click", ".CopyVideoLink", function () {
var copyText = $(".Video_Feed_Link")[0];
copyTextToClipboard(copyText.textContent.trim(), "Video link");
})
function fallbackCopyTextToClipboard(text) {
var textArea = document.createElement("textarea");
textArea.value = text;
textArea.style.top = "0";
textArea.style.left = "0";
textArea.style.position = "fixed";

document.body.appendChild(textArea);
textArea.focus();
textArea.select();

try {
var successful = document.execCommand('copy');
var msg = successful ? 'successful' : 'unsuccessful';
console.log('Fallback: Copying text command was ' + msg);
} catch (err) {
console.error('Fallback: Oops, unable to copy', err);
}

document.body.removeChild(textArea);
}
function copyTextToClipboard(text, msgType) {
if (!navigator.clipboard) {
fallbackCopyTextToClipboard(text);
return;
}

navigator.clipboard.writeText(text).then(function () {
if (msgType == undefined || msgType == "" || msgType == null) {
msgType = "Message";
}


M.toast({ html: msgType + ' copied', classes: 'rounded' })
console.log('Async: Copying to clipboard was successful!');
}, function (err) {
console.error('Async: Could not copy text: ', err);
});
}

$(document).on("click", ".AddFeedToStory", function () {
var FeedID = $("#post-dot-option").attr("FeedID");
var btnType = $(this).attr("btnType");
var parent = $(this).closest("#post-dot-option");
var FeedChannelID = $("#user_FeedChannelID").val();
if (parent.length > 0) {
FeedID = $("#post-dot-option").attr("FeedID");
}
parent = $(this).closest("#post-dot-option_asviewer");
if (parent.length > 0) {
FeedID = $("#post-dot-option_asviewer").attr("FeedID");
var NewFeedID = Insert_Crm_Feed_SharePost(FeedID, FeedChannelID, "", "4", "", "0");
crm_insert_feed_stories("Insert", FeedChannelID, NewFeedID, "72", "0");
M.toast({ html: "Story created..!!" }, 1000);

setTimeout(function () {
$("#toast-container").hide();
}, 1000)
return false;
}

if (btnType == "SinglePhotoPop") {
 FeedID = $("#feedimgscreen").attr("FeedID");
var FormatText = $(".post-text[FeedID='" + FeedID + "']").html();
var FeedByID = "1";
var FeedVisibilityID = "4";
var ApplicationFeedEventType_ID = "1";
var Target_ID = "1";
var BOTID = "0";
var FeedByContactid = $("#customer_applicant").val();
var MemberContactID = "";
var Type = "Text";
var VisibilityExceptFriendList = "";
var VisibilitySpecificFriendList = "";
var IsMessageFeed = "0";
var ActivityID = "0";
var ListingID = "";
var CustomFriendListID = "0";
var NewFeedID = get_sequence_FeedID(1);
crm_Insert_Feed_Post(FeedChannelID, "0", FormatText, "31", FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID,
FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID,
CustomFriendListID, NewFeedID, "1", "0");

 
var FeedObjectFilePath = $("#AllSinglePhotos").find("img[FeedID='" + FeedID + "']").attr("src");
CopyImageFromOneFolderToSecond(FeedObjectFilePath.replace("https://cdn.grapevine.work/grapevine.work", ""), NewFeedID, FeedID, "31", "0");
FeedID = NewFeedID;
}
 


crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
M.toast({ html: "Feed is added to story.!!" }, 1000);
setTimeout(function () {
$("#toast-container").remove();
}, 1000)
});
function get_sequence_FeedID(SequenceID) {
var result = "";
$.ajax({
type: "GET",
url: "/workplace/get_sequence_FeedID",
async: false,
data: { SequenceID: SequenceID },
success: function (response) {

result = response;
}
});
return result;
}
function CopyImageFromOneFolderToSecond(FeedObjectFilePath, NewFeedID, FeedID, FeedObjectTypeID, ActivityID) {
$.ajax({
type: "GET",
url: "/workplace/CopyImageFromOneFolderToSecond",
data: { FeedObjectFilePath: FeedObjectFilePath, NewFeedID: NewFeedID, FeedID: FeedID },
async: false,
success: function (response) {
$.ajax({
type: "GET",
url: "/workplace/UpdatePollImageActivityTypeID",
data: { FeedObjectTypeID: FeedObjectTypeID, ActivityImagePath: response.replace("https://cdn.grapevine.work/grapevine.work", ""), ActivityID: ActivityID, FeedID: NewFeedID },
async: false,
success: function () {

}

});
}
})
}
function crm_insert_feed_stories(ActionType, FeedChannelID, FeedID, HourstokeepLive, Muted) {
$.ajax({
type: "GET",
url: "/workplace/crm_insert_feed_stories",
data: { ActionType: ActionType, FeedChannelID: FeedChannelID, FeedID: FeedID, HourstokeepLive: HourstokeepLive, Muted: Muted },
async: false,
success: function () {

}
});
}

$(document).on("click", ".AddHashtagInFeed", function () {
var FeedID = $("#post-dot-option").attr("FeedID");
var FeedChannelID = $("#post-dot-option").attr("Feeds_FeedChannelID");
var ActionType = "Insert";
var HashTag = $("#hashtagName").val();
crm_insert_feed_featured_hashtags(ActionType, FeedID, FeedChannelID, "0", HashTag);
M.toast({ html: "Feed is added to featured hash tag.!!" }, 1000);
setTimeout(function () {
$("#toast-container").remove();
}, 1000);

$("#saved_post_new_hashtags").modal("close");
$("#hashtagName").val("");
});
function crm_insert_feed_featured_hashtags(ActionType, FeedID, FeedChannelID, HashTagClassID, HashTag) {
$.ajax({
type: "GET",
url: "/workplace/crm_insert_feed_featured_hashtags",
data: { ActionType: ActionType, FeedID: FeedID, FeedChannelID: FeedChannelID, HashTagClassID: HashTagClassID, HashTag: HashTag },
async:false,
success: function (response) {

}
})
}

$(document).on("click", ".UpdateFeedPrivacy", function () {
var FeedID = $("#post-dot-option").attr("FeedID");
var FeedVisibilityID = $(".ShareGroupPrivacyType:checked").attr("value");
var AddExceptFriendList = "";
var AddSpecificFriendList = "";
var ActivityID = $("#post-dot-option").attr("ActivityID");
if (ActivityID == undefined) {
ActivityID = "0";
}
if (FeedVisibilityID == "5") {
$(".FriendsExcept:checked").each(function () {
if (AddExceptFriendList == "") {
AddExceptFriendList = $(this).attr("feedchannelid");
}
else {
    AddExceptFriendList = AddExceptFriendList + "," + $(this).attr("feedchannelid");
}
});
}
else if (FeedVisibilityID == "6") {
$(".SpecificFriends:checked").each(function () {
if (AddSpecificFriendList == "") {
    AddSpecificFriendList = $(this).attr("feedchannelid");
}
else {
    AddSpecificFriendList = AddSpecificFriendList + "," + $(this).attr("feedchannelid");
}
});
}
$.ajax({
type: "GET",
url: "/workplace/crm_update_feed_visibility",
data: {
FeedID: FeedID, FeedVisibilityID: FeedVisibilityID,
AddSpecificFriendList: AddSpecificFriendList, RemoveSpecificFriendList: "",
AddExceptFriendList: AddExceptFriendList, RemoveExceptFriendList: "",
CustomFriendListID: "0", ActivityID: ActivityID, ListingID: "0"
},
async: false,
success: function (response) {
M.toast({ html: "Privacy Updated" }, 1000);
var EntityID = $("#EntityID").val();
var EntityTypeID = $("#EntityTypeID").val();
var ContactID = $("#customer_applicant").val();
getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, "Feed", "0");
}


});

})

$(document).on("click", ".FollowFriend", function () {
var isFollow = $(this).attr("isFollow");
var FeedByFeedChannelID = $(this).attr("FeedByFeedChannelID");
var page = $(this).attr("page");
if (page == "Profile") {
FeedByFeedChannelID = $(this).attr("feedchannelid");
}
if (isFollow == "0") {
isFollow = "1";
}
else {
isFollow = "0";
}
Follow_Friend(FeedByFeedChannelID, isFollow);
if (isFollow == "0") {
if (page == "Profile") {
$(this).html(' <div class="box40px point-flex mr5px mw40px">'+
'<i class="fa fa-rss relative overflow_hidden vam box20px point-flex mr5px"> </i>'+
'</div>'+
'<span>follow</span>');
}
}
else {
if (page == "Profile") {
$(this).html(' <div class="box40px point-flex mr5px mw40px">' +
'<i class="fa fa-rss cross_icon relative overflow_hidden vam box20px point-flex mr5px"> </i>' +
'</div>' +
'<span>Unfollow</span>');
}
}

});
function Follow_Friend(FriendFeedChannelID, FollowFlag) {
$.ajax({
type: "GET",
url: "/workplace/crm_feed_Follow_Friend",
data: { FriendFeedChannelID: FriendFeedChannelID, FollowFlag: FollowFlag },
async: false,
success: function (response) {
if (FollowFlag == "0") {
$(".FollowText").html("Follow");
$(".FollowFriend").attr("isFollow", "1");
}
else {
$(".FollowText").html("Unfollow");
$(".FollowFriend").attr("isFollow", "0");
}
}
})
}
function crm_Feed_FollowingByFeedChannel(FeedChannelID, FriendFeedChannelID) {
var result = "";
$.ajax({
type: "GET",
url: "/workplace/crm_Feed_FollowingByFeedChannel",
data: { FeedChannelID: FeedChannelID, FriendFeedChannelID: FriendFeedChannelID },
async: false,
success: function (response) {
result = response;
}

});
return result;
}

$(document).on("click", ".SnoozeFriend", function () {
var FriendFeedChannelID = $(this).attr("FriendFeedChannelID");
var FeedChannelID = $("#user_FeedChannelID").val();
SnoozeFriend(FeedChannelID, FriendFeedChannelID);
});
function SnoozeFriend(FeedChannelID, FriendFeedChannelID) {
$.ajax({
type: "GET",
url: "/workplace/crm_feed_Snooze_friend",
data: { FeedChannelID: FeedChannelID, FriendFeedChannelID: FriendFeedChannelID },
async: false,
success: function (response) {
M.toast({ html: "You snoozed " + $(".FeedByFeedChannelTitle").html().trim() + " for 30 days." }, 1000);
}
});
}

$(document).on("click", ".OnNotification", function () {
var FeedID = $("#post-dot-option_asviewer").attr("FeedID");
$.ajax({
type: "GET",
url: "/workplace/crm_update_feed",
data: { FeedID: FeedID, CommentsAllowed: "1", NotificationsAllowed: "1" },
async: false,
success: function (response) {
M.toast({ html: "Notification is on for this post." }, 1000);
$("#ProfilePhotoAlbum_more_option").find(".NotificationsAllowedAsAdmin").html("Turn off notification for this post");
}
});
});

$(document).on("click", ".Announcement", function () {
var FeedID = $("#post-dot-option").attr("FeedID");
var Announcement = $("#post-dot-option").attr("Announcement");
var Pinned = $("#post-dot-option").attr("Pinned");
if (Announcement == "True") {
Announcement = "1";
}
if (Announcement == "False") {
Announcement = "0";
}
if (Pinned == "True") {
Pinned = "1";
}
if (Pinned == "False") {
Pinned = "0";
}
if (Announcement == "1") {
Announcement = "0";
$(".MakeAnnouncememt").removeClass("hide");
$(".RemoveAnnouncememt").addClass("hide");
}
else if (Announcement == "0") {
Announcement = "1";
$(".MakeAnnouncememt").addClass("hide");
$(".RemoveAnnouncememt").removeClass("hide");
}
if (Announcement == "0") {
crm_update_feedSingle(FeedID, "1", Announcement, "1", "0");
}
else {
crm_update_feedSingle(FeedID, "1", Announcement, "0", "0");
}
var EntityID = $("#EntityID").val();
var EntityTypeID = $("#EntityTypeID").val();
var ContactID = $("#customer_applicant").val();
var ObjectID = "0";
var type = "Refresh";
var PageName = "Page";
var ParticipantTypeID = urlParam("ParticipantTypeID");
if (ParticipantTypeID == "7") {
PageName = "Group";
}
else if (ParticipantTypeID == "9") {
PageName = "Workteam";
}
getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, type, ObjectID, PageName);

});
$(document).on("click", ".PinAnnouncement", function () {
var FeedID = $("#post-dot-option").attr("FeedID");
var Announcement = $("#post-dot-option").attr("Announcement");
var Pinned = $("#post-dot-option").attr("Pinned");
if (Announcement == "True") {
Announcement = "1";
}
if (Announcement == "False") {
Announcement = "0";
}
if (Pinned == "True") {
Pinned = "1";
}
if (Pinned == "False") {
Pinned = "0";
}
if (Announcement == "0" || Announcement == undefined || Announcement == "undefined" || Announcement == null || Announcement == "null") {
M.toast({ html: "Make Announcement First to Pin this post." }, 1000);
return false;
}
if (Pinned == "1") {
Pinned = "0";
$(".AddPin").removeClass("hide");
$(".RemovePin").addClass("hide");
}
else if (Pinned == "0") {
Pinned = "1";
$(".AddPin").addClass("hide");
$(".RemovePin").removeClass("hide");
}
crm_update_feedSingle(FeedID, "0", "0", "1", Pinned);
var EntityID = $("#EntityID").val();
var EntityTypeID = $("#EntityTypeID").val();
var ContactID = $("#customer_applicant").val();
var ObjectID = "0";
var type = "Refresh";
var PageName = "Page";
var ParticipantTypeID = urlParam("ParticipantTypeID");
if (ParticipantTypeID == "7") {
PageName = "Group";
}
else if (ParticipantTypeID == "9") {
PageName = "Workteam";
}
getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, type, ObjectID, PageName);
});
function crm_update_feedSingle(FeedID, AnnouncementFlag, Announcement, PinnedFlag, Pinned) {
if (Announcement == undefined || Announcement == "undefined" || Announcement == null || Announcement == "null") {
Announcement = "1";
}
$.ajax({
type: "GET",
url: "/workplace/crm_update_feedSingle",
data: { FeedID: FeedID, AnnouncementFlag: AnnouncementFlag, Announcement: Announcement, PinnedFlag: PinnedFlag, Pinned: Pinned },
async: false,
success: function (response) {
if (AnnouncementFlag == "1") {
M.toast({ html: "Announcement done for this post." }, 1000);
}
}
});
}

$(document).on("click", ".SavePostOnAlbum", function () {
var PageName = $(this).attr("PageName");
var AlbumID = $(this).attr("AlbumID");
var AlbumTypeID = $("#post_saved_to").attr("AlbumTypeID");
var FeedChannelID = $("#user_FeedChannelID").val();
var FeedID = "";
var PrevAlbumID = "";
if (PageName == "Feeds") {
FeedID = $("#post-dot-option").attr("FeedID");
}
else if (PageName == "SinglePage") {
FeedID = $("#FeedIDPage").attr("FeedID");
}
else if (PageName == "EventSinglePage") {
FeedID = $("#EventFeedID").attr("FeedID");
$(".SavePost[PageName='EventSinglePage']").html(' <i class="material-icons">bookmark</i>' +
'<div class="bold f13px">Saved</div>');
$(".SavePost[PageName='EventSinglePage']").attr("PostType", "UnsavePost");
 
} 
else if (PageName == "ProfileAlbum") {
FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
$(".SavePost[PageName='ProfileAlbum']").html(' <i class="material-icons">bookmark</i>' +
'<div class="bold f13px">Saved</div>');
$(".SavePost[PageName='ProfileAlbum']").attr("PostType", "UnsavePost");
}
InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", PageName, AlbumTypeID);

});

function InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, ActionType, PageName, AlbumTypeID) {
$.ajax({
type: "GET",
url: "/workplace/crm_insert_Album_Objects",
data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, FeedID: FeedID, ObjectID: "0", ActionType: ActionType, AlbumTypeiD: AlbumTypeID, OldAlbumID :"0"},
success: function (response) {
if (PageName == "Feeds") {
$(".EventsOnFeeds[FeedID='" + FeedID + "']").attr("SavePost", "1");
$(".SavePost").attr("posttype", "UnsavePost");
$(".SavePost").html('<i class="material-icons grouplistitem-fonticons">book</i>' +
'<div>' +
'Unsave Post' +
'<div class="helptext"> Remove this to your saved items</div>' +
'</div>');
M.toast({ html: "Saved" }, 1000);
}
}
});
}


$(document).on("click", ".SavePost", function () {
    var posttype = $(this).attr("posttype");
    if (posttype == "UnsavePost") {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var PageName = $(this).attr("PageName");

        var FeedID = $("#post-dot-option").attr("FeedID");
        if (PageName == "EventSinglePage") {
            FeedID = $("#EventFeedID").attr("FeedID");
        }
        if (PageName == "ProfileAlbum") {
            FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
        }
        var Button = $(this);

        var Actiontype = "Delete";

        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Album_Objects",
            data: { FeedChannelID: FeedChannelID, AlbumID: "0", FeedID: FeedID, ObjectID: "0", ActionType: Actiontype, AlbumTypeiD: "2" },
            success: function (response) {
                if (PageName == "EventSinglePage") {
                    $(".SavePost[PageName='EventSinglePage']").html(' <i class="material-icons">bookmark_border</i>' +
                        '<div class="bold f13px">Save</div>');
                    $(".SavePost[PageName='EventSinglePage']").attr("PostType", "SaveEvent");

                }
                else if (PageName == "ProfileAlbum") {
                    $(".SavePost[PageName='ProfileAlbum']").html(' <i class="material-icons">bookmark_border</i>' +
                        '<div class="bold f13px">Save</div>');
                    $(".SavePost[PageName='ProfileAlbum']").attr("PostType", "SavePostProfileAlbum");

                }
                else {
                    $(".EventsOnFeeds[FeedID='" + FeedID + "']").attr("SavePost", "0");
                    $(Button).attr("posttype", "SavePost");
                    $(Button).html('<i class="material-icons grouplistitem-fonticons">book</i>' +
                        '<div>' +
                        'Save Post' +
                        '<div class="helptext"> Add this to your saved items</div>' +
                        '</div>');
                }
                M.toast({ html: "Unsaved." }, 1000);
            }
        });
    }
});
$(document).on("click", ".EditPost[btnType!='EditPostDetails']", function () {
var feedobjecttype = $("#post-dot-option").attr("feedobjecttype");
var FeedID = $("#post-dot-option").attr("FeedID");
 
 
$('#gravine_browser').modal("open");
var Applicant_ID = $("#customer_applicant").val();
if (feedobjecttype == "Short Videos") {
window.location.href = "/workplace/SpinVideos?Mode=Edit&FeedID=" + FeedID;
return false;
}
$("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + $("#user_FeedChannelID").val() + "&FeedID=" + FeedID + "&friendname=&Page=Edit&ContactID=" + Applicant_ID + "&backpage=" + window.location.href.replace("?ParticipantTypeID=0", "").replace(/&/g, "!") + "&ParticipantTypeID=0");
$("body").css("overflow", "hidden");

document.getElementById('gravine_browser_iframe').onload = function () {
$("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
$("iframe[name=gravine_browser]").contents().find("#backtohome").show();
$("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohome");
var Post_Feed = $("iframe[name=gravine_browser]").contents().find("#Post_Feed");
var SaveAsDraft = $("iframe[name=gravine_browser]").contents().find("#SaveAsDraft");
 
var discardpostingpostfromback = $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback");

$(SaveAsDraft).click(function () {

$('#gravine_browser').modal("close");
$("body").css("overflow", "scroll");
$("#gravine_browser_iframe").html("");
$(".pageloader").removeClass("showloader");

})
$(discardpostingpostfromback).click(function () {
if (!$(Post_Feed).hasClass("enable-valid-enable")) {
$('#gravine_browser').modal("close");
$("body").css("overflow", "scroll");
$("#gravine_browser_iframe").html("");
$(".pageloader").removeClass("showloader");
}
})
$(backtohomefromiframe).click(function () {
var SavePost = $(backtohomefromiframe).attr("SavePost");
if (!SavePost) {
$('#gravine_browser').modal("close");
$("body").css("overflow", "scroll");
$("#gravine_browser_iframe").html("");
$(".pageloader").removeClass("showloader");
}
});
$(Post_Feed).click(function () {
$('#gravine_browser').modal("close");
$("#gravine_browser_iframe").html("");
$("body").css("overflow", "scroll");

$("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");
setTimeout(function () {
GetAllFeedsSearch("", "");
$(".pageloader").removeClass("showloader");
}, 5000);

});
};
});

//----------------------------DeletePost---------------------------
$(document).on("click", ".DeletePost", function () {
    var FeedID = $(this).attr("FeedID");
    if (FeedID == undefined) {
        FeedID = $("#post-dot-option").attr("FeedID");
    }
    var AlbumID = $(this).attr("AlbumID");
    var ObjectID = $(this).attr("ObjectID");
    var DeleteFrom = $(this).attr("DeleterFrom");
    var DeleteMode = "0";
    var PostAction = $(this).attr("PostAction");
    if (PostAction == "Delete") {
        DeleteMode = "1";
    }
    var ContactID = "";
    if (DeleteFrom == "EventPage") {
        ContactID = $(this).attr("FeedByContactID");
        DeleteMode = "0";
    }
    ContinueWithDeletePostFeed().then((response) => {
        if (response) {
            $.ajax({
                type: "GET",
                url: "/workplace/DeletePost",
                data: { FeedID: FeedID, DeleteMode: DeleteMode, ContactID: ContactID },
                async: false,
                success: function (response) {
                    if (DeleteFrom == "ActivityItem") {
                        $(".EventFiles[ObjectID=" + ObjectID + "][AlbumID='" + AlbumID + "'][FeedID=" + FeedID + "]").remove();
                    }
                    else if (DeleteFrom = "ProfileAlbum") {
                        $(".ProfileAlbumDiv[ObjectID=" + ObjectID + "][AlbumID='" + AlbumID + "'][FeedID=" + FeedID + "]").remove();
                        
                    }
                    
                    else {
                        $("#allfeeds").find(".postwithgroup[FeedID='" + FeedID + "']").remove();
                        $(".FeedLocation").each(function () {
                            var Latitude = $(this).attr("Latitude");
                            var Longitude = $(this).attr("Longitude");
                            var address = $(this).attr("address");
                            SetmapToLocation(Latitude, Longitude, address, $(this));
                        });
                    }

                }
            });
        }
    });
});

function ContinueWithDeletePostFeed() {
    return new Promise((resolve) => {
        $(document).on("click", ".btnDeletePostFeed", function () {
            var btnType = $(this).attr("btnType");
            if (btnType == "Yes") {
                resolve(true);
            }
            else {
                $("#DeletePostFeed").modal("close");
                resolve(false);
            }

        });
        $("#DeletePostFeed").modal("open");
    });
}
//----------------------------DeletePost---------------------------


//----------------------------HideUnHIdePost------------------------------
$(document).on("click", ".HideUnHIdePost", function () {
    var FeedID = $(this).attr("FeedID");
    if (FeedID == undefined) {
        FeedID = $("#post-dot-option").attr("FeedID");
    }
    var VisibleMode = $(this).attr("VisibleMode");
    if (VisibleMode == 1) {
        $(".HideUnhidePostFeedAlertMsg").html("Do you  want to show on timeline?");
    }
    else {
        $(".HideUnhidePostFeedAlertMsg").html("Do you  want to hide from timeline?");
    }
    
    ContinueWithHidePostFeed().then((response) => {
        if (response) {
            $.ajax({
                type: "GET",
                url: "/workplace/HidePostFeed",
                data: { FeedID: FeedID, VisibleMode: VisibleMode },
                async: false,
                success: function (response) {

                    $("#AllManagePosts .mypost[feedid=" + FeedID + "]").remove();
                    $("#post-dot-option").modal("close");
                }
            });
        }
    });
});


function ContinueWithHidePostFeed() {
    return new Promise((resolve) => {
        $(document).on("click", ".btnHideUnhidePostFeed", function () {
            var btnType = $(this).attr("btnType");
            if (btnType == "Yes") {
                resolve(true);
            }
            else {
                $("#HideUnhidePostFeed").modal("close");
                resolve(false);
            }

        });
        $("#HideUnhidePostFeed").modal("open");
    });
}
//----------------------------HideUnHIdePost------------------------------


//----------------------------RemoveFeedTags------------------------------
$(document).on("click", ".RemoveFeedTags", function () {
    var FeedID = $(this).attr("FeedID");
    if (FeedID == undefined) {
        FeedID = $("#post-dot-option").attr("FeedID");
    }
    var FeedTagTypeID = "0";

    ContinueWithRemoveFeedTags().then((response) => {
        if (response) {
            $.ajax({
                type: "GET",
                url: "/workplace/RemoveFeedTags",
                data: { FeedID: FeedID, FeedTagTypeID: FeedTagTypeID},
                async: false,
                success: function (response) {

                    $("#AllManagePosts .mypost[feedid=" + FeedID + "]").remove();
                    $("#post-dot-option").modal("close");
                }
            });

            $("#AllManagePosts .mypost[feedid=" + FeedID + "]").remove();
        }
    });
});

function ContinueWithRemoveFeedTags() {
    return new Promise((resolve) => {
        $(document).on("click", ".btnRemoveFeedTags", function () {
            var btnType = $(this).attr("btnType");
            if (btnType == "Yes") {
                resolve(true);
            }
            else {
                $("#RemoveFeedTagsPopup").modal("close");
                resolve(false);
            }

        });
        $("#RemoveFeedTagsPopup").modal("open");
    });
}
//----------------------------RemoveFeedTags------------------------------


$(document).on("click", ".PostByOption", function (e) {
    var PostBy = $(this).attr("PostsBy");
    $(".PostSelectedOption").html(PostBy);
    $(".PostSelectedOption").attr("PostsBy", PostBy);
    e.stopImmediatePropagation();
});



$(document).on("click", ".DeleteOption", function () {
var OptionID = $(this).attr("OptionID");
var Button = $(this);
$.ajax({
type: "GET",
url: "/workplace/DeletePollOption",
data: { OptionID: OptionID },
async: false,
success: function (response) {
$(Button).parent().remove();
}
})
});


$(document).on("click", ".CopyPageLink", function (e) {
var copyText = $(this).attr("PageLink");
var textArea = document.createElement("textarea");
textArea.value = copyText.trim();
document.body.appendChild(textArea);
textArea.select();
document.execCommand("Copy");
textArea.remove();
M.toast({ html: "Link copied." }, 1000);
e.stopImmediatePropagation();
});

$(".post-content .uploadimages").each(function () {
$(this).find(".postdoc").removeAttr("tgclass")
$(this).find(".postdoc").css("display", "none")
$(this).find(".postdoc:nth-child(-n+6)").css("display", "block")
$(this).find(".postdoc:nth-child(6)").attr("uploadimgcount", "")
var linkimglength = $(this).find("[uploadimgcount] ~ .postdoc").length;
$(this).find("[uploadimgcount]").attr("uploadimgcount", linkimglength)

});



function RefreshFeedByID(FeedID) {
var EntityID = $("#EntityID").val();
var EntityTypeID = $("#EntityTypeID").val();
var ContactID = $("#customer_applicant").val();
var ObjectID = "0";
var type = "Refresh";


getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, type, ObjectID);

$("[video_reciever_self][feedid='" + FeedID + "']").addClass("waiting");
if ($("#FeedDetailForComment").find("[video_reciever_self]").length != 0) {
videoSelfplay($(".waiting[video_reciever_self][feedid='" + FeedID + "']"), 0, 0);
$(".waiting[video_reciever_self][feedid='" + FeedID + "']").removeClass("waiting");

}
}

function OpenLiveStreaming(user_FeedChannelID, FeedChannelID, FeedID, Signal, StartDate, MyRole, LiveStreamLink) {
$(".SendMessageToLive").attr("Fromuuid", FeedChannelID);
$(".SendMessageToLive").attr("VideoType", Signal);
$('#gravine_browser').addClass("thermal_window");
$('#gravine_browser').attr("thermal_window_name", "audiocall");
$('#gravine_browser').modal("open");
 
$("iframe[name=gravine_browser]").attr("src", "/workplace/VideoCall?MyFeedChannelID=" + user_FeedChannelID + "&UserFeedChannelID=" + FeedChannelID + "&MyRole=" + MyRole + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate + "&LiveStreamLink=" + LiveStreamLink);
$("body").css("overflow", "hidden");
$('.gravine_browser').click(function () {
if ($(this).hasClass("floatmodal")) {
$('.gravine_browser').removeClass("floatmodal");
}

})
document.getElementById('gravine_browser_iframe').onload = function () {

var close_video1 = $("iframe[name=gravine_browser]").contents().find("#close-video1");
var reject_call = $("iframe[name=gravine_browser]").contents().find("#reject-call");
var close_video = $("iframe[name=gravine_browser]").contents().find("#close-video");
var remote_video = $("iframe[name=gravine_browser]").contents().find("#Slidervideos");
var MinimizeScreen = $("iframe[name=gravine_browser]").contents().find("#MinimizeScreen");
var reject_audio_call = $("iframe[name=gravine_browser]").contents().find("#reject-audio-call");
var close_audio_video = $("iframe[name=gravine_browser]").contents().find("#close-audio");
var CloseByNotify = $("iframe[name=gravine_browser]").contents().find("#CloseByNotify");
$(CloseByNotify).click(function () {
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").html("")
$("iframe[name=gravine_browser]").removeAttr("src");
$("body").css("overflow", "scroll");
RefreshFeedByID(FeedID);
});
$(MinimizeScreen).click(function () {
$('#gravine_browser').addClass("floatmodal");
});
$(remote_video).click(function () {
$('.gravine_browser').removeClass("floatmodal");
});

$(close_video1).click(function () {
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").html("")
$("iframe[name=gravine_browser]").removeAttr("src");
$("body").css("overflow", "scroll");
RefreshFeedByID(FeedID);

});
$(close_video).click(function () {
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").html("")
$("iframe[name=gravine_browser]").removeAttr("src");
$("body").css("overflow", "scroll");
RefreshFeedByID(FeedID);
});

$(reject_call).click(function () {
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").html("")
$("iframe[name=gravine_browser]").removeAttr("src");
$("body").css("overflow", "scroll");
RefreshFeedByID(FeedID);
});
$(close_audio_video).click(function () {
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").html("")
$("iframe[name=gravine_browser]").removeAttr("src");
$("body").css("overflow", "scroll");
RefreshFeedByID(FeedID);
});
$(reject_audio_call).click(function () {
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").html("")
$("iframe[name=gravine_browser]").removeAttr("src");
$("body").css("overflow", "scroll");
RefreshFeedByID(FeedID);
})

};
}

function crm_insert_feed_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, VideoType, ObjectID, AudioReference) {
    $.ajax({
        type: "GET",
        url: "/workplace/crm_insert_feed_objects",
        data: { WebsiteID: "9", FeedID: FeedID, FeedObjectFilePath: FeedObjectFilePath, FeedChannelID: FeedChannelID, FileSize: FileSize, ObjectSourceID: ObjectSourceID, PlayDuration: PlayDuration, VideoType: VideoType, ObjectID: ObjectID, AudioReference: AudioReference },
        async: false,
        success: function (response) {
        },
        error: function (response) {
        }
    });
};

function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID, IsPosted, LanguageID) {
    return new Promise((resolve) => {
        var Link = FormatText;
        if (FeedObjectTypeID == "15") {
            FormatText = "";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Insert_Feed_Post",
            data: {
                FeedChannelID: FeedChannelID, WorkTeamID: WorkTeamID, FormatText: FormatText, FeedObjectTypeID: FeedObjectTypeID, FeedByID: FeedByID,
                FeedVisibilityID: FeedVisibilityID, ApplicationFeedEventType_ID: ApplicationFeedEventType_ID,
                Target_ID: Target_ID, BOTID: BOTID, FeedByContactid: FeedByContactid, MemberContactID: MemberContactID,
                Type: Type, VisibilityExceptFriendList: VisibilityExceptFriendList,
                VisibilitySpecificFriendList: VisibilitySpecificFriendList, IsMessageFeed: IsMessageFeed
            , IsPosted: IsPosted, ActivityID: ActivityID, ListingID: ListingID, CustomFriendListID: CustomFriendListID, FeedID: FeedID, LanguageID: LanguageID
            },
            async: false,
            success: function (response) {
                FeedID = response;
                if (FeedObjectTypeID == "15") {
                    var website = "";
                    if (Link != null) {
                        var LinkURL = Link.split('/');
                        $.each(LinkURL, function (i) {
                            if (i <= 2) {
                                if (website == "") {
                                    website = LinkURL[i] + "//";
                                }
                                else {
                                    website = website + LinkURL[i];
                                }
                            }
                            else {
                                return;
                            }
                        });
                        $.ajax({
                            type: "GET",
                            url: "/workplace/crm_feed_insert_LinkShare",
                            data: { LinkURL: Link, Blocked: "0", FeedID: FeedID, WebsiteName: website },
                            async: false,
                            success: function (response) {

                            }

                        })
                    }
                }

            }

        })
        resolve(FeedID);
    })


};

$(document).on("click", ".FeedLinkClick", function () {
    var FeedID = $(this).closest(".mypost").attr("FeedID");
    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    var ClickTypeID = "52";
    FeedClicks("0", LoginFeedChannelID, ClickTypeID, FeedID);
});

$(document).on("click", ".FeedClick", function () {
    var FeedID = $(this).closest(".mypost").attr("FeedID");
    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    var ClickTypeID = "53";//OtherClick
    FeedClicks("0", LoginFeedChannelID, ClickTypeID, FeedID);
});
function FeedClicks(FeedChanneliD, ClickbyFeedChannelID, ClickTypeID, FeedID) {
    $.ajax({
        type: "GET",
        url: "/workplace/crm_insert_feed_page_clicks",
        data: { FeedChanneliD: FeedChanneliD, ClickbyFeedChannelID: ClickbyFeedChannelID, ClickTypeID: ClickTypeID, FeedID: FeedID, ButtonID:"0"},
        async: true,
        success: function (response) {
        }

    //$http.get("/workplace/crm_insert_feed_page_clicks?FeedChanneliD=" + FeedChanneliD + "&ClickbyFeedChannelID=" + ClickbyFeedChannelID + "&ClickTypeID=" + ClickTypeID + "&FeedID=" + FeedID).then(function mySuccess(response) {

    });
}
$(document).on("click", ".uploadimages:not(.uploadimagesviewer) .opensinglefeed,.opensinglefeedOwn", function () {
    var VideoLink = $(this).parent().attr("video_reciever_self");
    FeedObjectType = $(this).parent().attr("FeedObjectType");
    var user_FeedChannelID = $("#user_FeedChannelID").val();
    var FeedID = $(this).attr("FeedID");
    var ObjectID = $(this).attr("ObjectID");
    var ObjectCount = $(this).attr("ObjectCount");
    var FeedObjectType = $(this).attr("FeedObjectType");
    var FeedByFeedChannelID = $(this).attr("FeedByFeedChannelID");
    var PopUpID = "#feedpostwithphoto";
    if (FeedObjectType == "Photo") {
        PopUpID = "#feedpostwithphoto_pics";
    }
    var ClickTypeID = "51";//PhotoClick
    FeedClicks("0", user_FeedChannelID, ClickTypeID, FeedID);
    $(".RefreshFeed").attr("FeedID", FeedID);
    if ((ObjectCount == 1 || ObjectID) && FeedObjectType == "Photo") {
        var path = $(this).find("img").attr("src");
        if (FeedByFeedChannelID != user_FeedChannelID) {
            $(".GetAllFriendsToTag").parent().addClass("hide");
            $("#feedphotoreport").find(".FileDownload").attr("href", "intent://downloadfile&" + path + "#Intent;scheme=http;");
            $("#feedphotoreport").find(".ShareFileToOtherApp").attr("href", "intent://ShareFileToOtherApp&" + path + "#Intent;scheme=http;");
        }
        else {
            $(".GetAllFriendsToTag").parent().removeClass("hide");
            $("#feedphotoreport").find(".FileDownload").attr("href", "intent://downloadfile&" + path + "#Intent;scheme=http;");
            $("#feedphotoreport").find(".ShareFileToOtherApp").attr("href", "intent://ShareFileToOtherApp&" + path + "#Intent;scheme=http;");
        }
        if (!ObjectID) {
            ObjectID = "0";
        }
        OpenSinglePhoto(FeedID, ObjectID);

        return false;
    }


    var Signal = "LiveStreaming";
    if (FeedObjectType == "Live Stream") {
        OpenLiveStreaming(user_FeedChannelID, "0", FeedID, Signal, "", "Subscriber", VideoLink);
        return false;
    }
    if (FeedObjectType == "Short Videos") {
        OpenSpinVideosByFeedID(FeedID);
        return false;
    }

    $(PopUpID).attr("FeedID", FeedID);
    $(PopUpID).attr("FeedObjectType", FeedObjectType);
    feedpostwithphoto()



    if (ObjectID == undefined) {
        ObjectID = "0";
    }
    if (FeedObjectType != "Video Clip" && ObjectCount!=1) {
        ObjectID = "0";
    }

    $(PopUpID).attr("ObjectID", ObjectID);
    

    GetAllPhotos(FeedID, ObjectID, FeedObjectType,"Pop");

    $(PopUpID).modal("open");
    if ($(this).closest(".uploadimages").find("[video_reciever_self]").length > 0 && FeedObjectType=="Video Clip") {
        $(PopUpID).addClass("darktheme hasvideo");
        $(this).closest("[video_reciever_self]").addClass("waiting");
        $(PopUpID).attr("playvideoid", $(this).closest("[video_reciever_self]").attr("id"));
        $(PopUpID).attr("playvideotime", $(this).closest("[video_reciever_self]").attr("videocurrenttime"));
        $(this).closest(".uploadimages").find("video").get(0).pause();


    } else {
        $(PopUpID).removeClass("darktheme");
    }
    if ($(this).attr("From")=="Page" && FeedObjectType == "Video Clip") {
        $(PopUpID).addClass("darktheme hasvideo");
        //$(this).closest("[video_reciever_self]").addClass("waiting");
        $(PopUpID).attr("playvideoid", $(this).attr("id"));
        $(PopUpID).attr("playvideotime", $(this).attr("videocurrenttime"));
        //$(this).closest(".uploadimages").find("video").get(0).pause();


    }
});

function OpenSpinVideosByFeedID(FeedID) {
    $('#gravine_browser').modal("open");
    $("iframe[name=gravine_browser]").attr("src", "/workplace/SpinVideos?OpenFeed=Feed&FeedID=" + FeedID);
    $("body").css("overflow", "hidden");
    $('.gravine_browser').click(function () {
        if ($(this).hasClass("floatmodal")) {
            $('.gravine_browser').removeClass("floatmodal");
        }


    })

    document.getElementById('gravine_browser_iframe').onload = function () {

        var CloseShortVideos = $("iframe[name=gravine_browser]").contents().find("#CloseShortVideos");
        $(CloseShortVideos).click(function () {
            
            $("#gravine_browser_iframe").html("");
            $("#gravine_browser_iframe").removeAttr("src");
            $("body").css("overflow", "scroll");
            $('#gravine_browser').modal("close");
            

        });
    };
}

function scroll_feedpost(id) {
    $(id).scroll(function (e) {
        if ($(id).hasClass("open")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".modal-content").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            var DivID = "#AllPhotos";
            if (id == "#feedpostwithphoto_pics") {
                DivID = "#AllFeedPhotos";
            }
            if (x == documentheight || x > documentheight) {
                
                $("body").addClass("bottomloader");
                var PageNo = $(DivID).find(".video_list").last().attr("PageNo");
                var FeedID = $(id).attr("FeedID");
                var ObjectID = $(id).attr("ObjectID");
                PageNo = parseInt(PageNo) + 1;
                var SearchString = "";
                var LatestFlag = $(id).attr("LatestFlag");
                var PopularFlag = $(id).attr("PopularFlag");
                var SuggestedFlag = $(id).attr("SuggestedFlag");
                var Following = $(id).attr("Following");
                var SearchID = $(id).find(".video_list").last().attr("searchid");
                var TrendTypeID = "2";
                var TrendingParameterID = "50";
                var FeedObjectTypeID = "6";
                if (LatestFlag == undefined) {
                    LatestFlag = "1";
                }
                if (PopularFlag == undefined) {
                    PopularFlag = "0";
                }
                if (SuggestedFlag == undefined) {
                    SuggestedFlag = "0";
                }
                if (Following == undefined) {
                    Following = "0";
                }
                var FeedChannelID = $("#user_FeedChannelID").val();
                var FeedbyFeedChannelFlag = "1";
                var FeedType = "Main";
                if (PageNo == 1) {
                    SearchID = "0";
                }
                if (CountLoad == 0) {
                    CountLoad = 1;
                    LoadVideoWatch(PageNo, SearchID)
                }
                
            }
            view_videoSelfplay();
            $(id).find(DivID).find(".postwithgroup>.post-content").each(function () {
                fnInsertFeedView($(this), $(id));
            })
        };
    });
}

scroll_feedpost("#feedpostwithphoto_pics");
$(document).on("click", ".btnCastVideo", function () {
    var path = $(this).attr("path");
    var castSession = cast.framework.CastContext.getInstance().getCurrentSession();
    //var currentMediaURL = "http://techslides.com/demos/sample-videos/small.mp4";
    var mime_type = "application/x-mpegurl";
    if (path.indexOf("mp4") > -1) {
        mime_type = "videos/mp4";
    }
    var mediaInfo = new chrome.cast.media.MediaInfo(path, mime_type);
    var request = new chrome.cast.media.LoadRequest(mediaInfo);
    castSession.loadMedia(request).then(
      function () { console.log('Load succeed'); },
      function (errorCode) { console.log('Error code: ' + errorCode); });
})
function GetAllPhotos(FeedID, ObjectID, FeedObjectType, type) {
    $.ajax({
        type: "GET",
        url: "/workplace/GetAllPhotosFeed",
        data: { FeedID: FeedID, ObjectID: ObjectID, ObjectTypeID: "0", FeedTypeID: "0", Isposted: "1" },
        async: true,
        success: function (response) {
            CountLoad = 0;
            if (ObjectID != undefined && ObjectID != "0" && !type) {
                $(".postwithgroup[ObjectID='" + ObjectID + "'][FeedID='" + FeedID + "'").attr("mode", "toremove");
                $(response).insertAfter($(".postwithgroup[ObjectID='" + ObjectID + "'][FeedID='" + FeedID + "']"));
                $(".postwithgroup[ObjectID='" + ObjectID + "'][FeedID='" + FeedID + "'][mode=toremove]").remove();
            }
            else {
                if (type == "Refresh") {
                    if (ObjectID != "0" && ObjectID != undefined && ObjectID != "") {
                        $(".postwithgroup[ObjectID='" + ObjectID + "'][FeedID='" + FeedID + "'").attr("mode", "toremove");
                        $(response).insertAfter($(".postwithgroup[ObjectID='" + ObjectID + "'][FeedID='" + FeedID + "']"));
                        $(".postwithgroup[ObjectID='" + ObjectID + "'][FeedID='" + FeedID + "'][mode=toremove]").remove();
                    }
                    //else {
                    //    $(".postwithgroup[FeedID='" + FeedID + "'").attr("mode", "toremove");
                    //    $(response).insertAfter($(".postwithgroup[FeedID='" + FeedID + "']"));
                    //    $(".postwithgroup[FeedID='" + FeedID + "'][mode=toremove]").remove();
                    //}
                    if (FeedObjectType == "Photo") {
                        if ($("#feedpostwithphoto_pics").hasClass("open")) {
                            $("#AllFeedPhotos").html(response);

                            $("#AllFeedPhotos").find(".divider").removeClass("darktheme");
                            $("#AllFeedPhotos").find(".photo_feed_back").remove();
                        }
                        else {
                                $(".postwithgroup[FeedID='" + FeedID + "'").attr("mode", "toremove");
                                $(response).insertAfter($(".postwithgroup[FeedID='" + FeedID + "']"));
                                $(".postwithgroup[FeedID='" + FeedID + "'][mode=toremove]").remove();
                        }
                        $(".post-content[feedobjecttype='Video Clip']").parent().remove();

                    }
                    else if (FeedObjectType == "Video Clip") {
                         $("#AllPhotos").html(response);


                    }
                    else {
                        $(".postwithgroup[FeedID='" + FeedID + "'").attr("mode", "toremove");
                        $(response).insertAfter($(".postwithgroup[FeedID='" + FeedID + "']"));
                        $(".postwithgroup[FeedID='" + FeedID + "'][mode=toremove]").remove();
                    }
                }
                else {
                    if (FeedObjectType == "Photo") {
                        $("#AllFeedPhotos").html(response);
                        $("#AllFeedPhotos").find(".divider").removeClass("darktheme");
                        $("#AllFeedPhotos").find(".photo_feed_back").remove();
                        $(".post-content[feedobjecttype='Video Clip']").parent().remove();
                    }
                    else {
                        $("#AllPhotos").html(response);
                    }

                }

                if (FeedObjectType == "Video Clip") {
                    $(".watch_video_back").removeClass("hide");
                    $(".photo_feed_back").addClass("hide");

                    LoadVideoWatch("1", "0");
                    setTimeout(function () {
                        $("google-cast-launcher").show();
                    },2000)
                }
                else {
                    $(".watch_video_back").addClass("hide");
                    $(".photo_feed_back").removeClass("hide");
                }
                if ($("#feedpostwithphoto").hasClass("hasvideo")) {

                    var getplayvideo = "#AllPhotos #" + $("#feedpostwithphoto").attr("playvideoid")
                    var getplaytime = $("#feedpostwithphoto").attr("playvideotime")
                    videoSelfplay($(getplayvideo), getplaytime)

                }
                if ($(".audio_self_player").length > 0 && $(".audio_self_player").get(0).currentTime > 0) {

                    if ($("#AllPhotos [audio_reciever_self]").length > 0) {
                        var playtimeaudio = $(".audio_self_player").get(0).currentTime;
                        playAudiosself($("#AllPhotos [audio_reciever_self]"), playtimeaudio);
                    }

                }

            }

        }
    })

}
$(document).on("click", ".ExitWatch", function () {
    window.location.href = "intent://OpenFullScreenMode&do=false#Intent;scheme=http;";
})
$(document).on("click", ".btnWatchSearch", function () {
    window.location.href = "intent://OpenFullScreenMode&do=true#Intent;scheme=http;";
var btnType = $(this).attr("btnType");
if (btnType == "Clear") {
$("#txtWatchSearch").val("");
}
$("#feedpostwithphoto").addClass("darktheme hasvideo");
$("#AllPhotos").html("");
LoadVideoWatch("1", "0");
});

function LoadVideoWatch(PageNo, SearchID) {
var SearchString = $("#txtWatchSearch").val();
var LatestFlag = $("#feedpostwithphoto").attr("LatestFlag");
var PopularFlag = $("#feedpostwithphoto").attr("PopularFlag");
var SuggestedFlag = $("#feedpostwithphoto").attr("SuggestedFlag");
var Following = $("#feedpostwithphoto").attr("Following");
var FeedID = $("#feedpostwithphoto").attr("FeedID");
var TrendTypeID = "2";
var TrendingParameterID = "50";
var FeedObjectTypeID = "6";
if (LatestFlag == undefined) {
LatestFlag = "1";
}
if (PopularFlag == undefined) {
PopularFlag = "0";
}
if (SuggestedFlag == undefined) {
SuggestedFlag = "0";
}
if (Following == undefined) {
Following = "0";
}
var FeedChannelID = "0";
var FeedbyFeedChannelFlag = "0";
var FeedType = "Main";

crm_get_Feed_media("6", LatestFlag, PopularFlag, SuggestedFlag, "0", PageNo, SearchID, Following, FeedChannelID, FeedbyFeedChannelFlag, "Append", FeedType, "0", SearchString, FeedID);
}

$(document).on("change", ".PollOptionCheck", function () {
    var Type = $(this).attr("type");
    var FeedID = $(this).attr("FeedID");
    var FeedChannelID = "";
    var ActivityID = "";
    var ResponsebyFeedChannelID = $("#user_FeedChannelID").val();
    var OptionID = "";
    var PaymentID = "0";
    var EntityID = $("#EntityID").val();
    var EntityTypeID = $("#EntityTypeID").val();
    var ContactID = $("#customer_applicant").val();
    var type = "Add";
    var ActivityTypeID = $(this).attr("ActivityTypeID");
    if (Type == "radio") {
        
        FeedChannelID = $(this).attr("FeedChannelID");
        ActivityID = $(this).attr("ActivityID");
        OptionID = $(this).attr("OptionID");
        type = "Add";
    }
    else {
        if ($(this).prop("checked") == true) {
            type = "Add";
            $(".PollOptionCheck[FeedID='" + FeedID + "']:checked").each(function () {
                if (FeedChannelID == "") {
                    FeedChannelID = $(this).attr("FeedChannelID");
                }
                else {
                    FeedChannelID = $(this).attr("FeedChannelID");
                }
                if (ActivityID == "") {
                    ActivityID = $(this).attr("ActivityID");
                }
                else {
                    ActivityID = $(this).attr("ActivityID");
                }
                if (OptionID == "") {
                    OptionID = $(this).attr("OptionID");
                }
                else {
                    OptionID = OptionID + "," + $(this).attr("OptionID");
                }


            })
        }
        else {
            type = "Delete";
            if (FeedChannelID == "") {
                FeedChannelID = $(this).attr("FeedChannelID");
            }
            else {
                FeedChannelID = $(this).attr("FeedChannelID");
            }
            if (ActivityID == "") {
                ActivityID = $(this).attr("ActivityID");
            }
            else {
                ActivityID = $(this).attr("ActivityID");
            }
            if (OptionID == "") {
                OptionID = $(this).attr("OptionID");
            }

        }

    }
    $.ajax({
        type: "GET",
        url: "/workplace/crm_insert_Feed_Activity_Response",
        data: { FeedChannelID: FeedChannelID, ActivityID: ActivityID, ResponsebyFeedChannelID: ResponsebyFeedChannelID, OptionID: OptionID, PaymentID: PaymentID, type: type },
        async: false,
        success: function (response) {
            GetActivitySettings(FeedChannelID, "Get",FeedID,ActivityID,ActivityTypeID);
            getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, "Feed", "0")
        }
    });

});

function GetActivitySettings(FeedChannelID, ActionType,FeedID,ActivityID,ActivityTypeID) {
    $.ajax({
        type:"GET",
        url: "/workplace/crm_insert_feed_activity_settings",
        data: {
            FeedChannelID: FeedChannelID, CityID: 0, LocalityID: 0, AddEventsToCalendar: 0,
            GetRelevantActivitiesNotification: 0, GetRelevantResponsesNotification: 0,
            ActionType: ActionType
        },
        async: false,
        success: function (response) {
            var Activity_Setting = JSON.parse(response.ActionResult.result[0])[0];

            window.location.href = "intent://AddToCalender&FeedChannelID=" + FeedChannelID + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID
                               + "&ActivityID=" + ActivityID + "#Intent;scheme=https;";
        }
    })
}


var geocoder = "";
var map = "";
function SetmapToLocation(Latitude, Longitude, address, element) {
    if (address != "") {
        //geocoder = new google.maps.Geocoder();
        var latlng = new google.maps.LatLng(Latitude, Longitude);
        //geocoder.geocode({ 'address': address }, function (results, status) {
        //    if (status === 'OK') {
                Latitude = parseFloat(Latitude);
                Longitude = parseFloat(Longitude);

                map = new google.maps.Map($(element)[0], {
                    center: { lat: Latitude, lng: Longitude },
                    zoom: 13
                });
                //var marker = new google.maps.Marker({
                //    map: "",
                //    //position: results[0].geometry.location
                //});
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
        //    }
        //});
    }
    else {
        if (Latitude != undefined) {
            Latitude = parseFloat(Latitude);
            Longitude = parseFloat(Longitude);

            map = new google.maps.Map($(element)[0], {
                center: { lat: Latitude, lng: Longitude },
                zoom: 13
            });
            //var marker = new google.maps.Marker({
            //    map: "",
            //    //position: results[0].geometry.location
            //});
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

        }
    }

}

//function SetmapToLocation(Latitude, Longitude, address, element) {

//geocoder = new google.maps.Geocoder();
////geocoder.geocode({ 'address': address }, function (results, status) {
////if (status === 'OK') {
//Latitude = parseFloat(Latitude);
//Longitude = parseFloat(Longitude);

//map = new google.maps.Map($(element)[0], {
//center: { lat: Latitude, lng: Longitude },
//zoom: 13
//});
//var marker = new google.maps.Marker({
//map: "",
////position: results[0].geometry.location
//});
//$('<div/>').addClass('centerMarker').appendTo(map.getDiv())
//.click(function () {
//var that = $(this);
//if (!that.data('win')) {
//that.data('win', new google.maps.InfoWindow({
//content: 'this is the center'
//}));
//that.data('win').bindTo('position', map, 'center');
//}
//that.data('win').open(map);
//});
////}
////});

//}

$(document).on("click", ".GetGifsByTopic", function () {
var type = $(this).attr("type");
var from = $(this).attr("From");
if (type == "Gifs") {

grab_data("Haha",from);
grab_data("Sad", from);
grab_data("Trending", from);
}
else if (type == "Stickers") {
grab_data("Stickers", from);
}
else if (type == "Reactions") {
grab_data("Like", from);
grab_data("Angry", from);
}
else if (type == "SearchByText") {
var SearchType = $("#txtSearchGiphy").val();
grab_data(SearchType, from);
}
})

function httpGetAsync(theUrl, callback, type, from) {
var xmlHttp = new XMLHttpRequest();

xmlHttp.onreadystatechange = function () {
if (xmlHttp.readyState == 4 && xmlHttp.status == 200) {
callback(xmlHttp.responseText, type, from);
}
}
xmlHttp.open("GET", theUrl, true);

xmlHttp.send(null);

return;
}
//$(document).on("click", ".GetAllEmojis", function () {
//    GetEmoji();
//});
//function GetEmoji() {
//    var result = "";
//    $.ajax({
//        type: "GET",
//        url: "/workplace/GetEmoji",
//        data: {},
//        async: false,
//        success: function (response) {
//            result = JSON.parse(response.ActionResult.result[0]);
//            $.each(result, function (i) {
//                $(".ChatEmojis").append("<a href='#!' class='waves-effect box35px mw35px point-flex f25px circle link-hover' loop='y'>" + result[i].char + "</a>");
//            })
//        }
//    });
//}


function tenorCallback_search(responsetext,type,from) {
var response_objects = JSON.parse(responsetext);

top_10_gifs = response_objects["results"];


$("#SearchPop_gify").html("");

$(".AllGifs[type='" + type + "']").html("");
$.each(top_10_gifs, function (i) {
$(".AllGifs[type='" + type + "']").append('<a class="d-block borderbottom2px_inherit white-text modal-trigger SelectCommentGif" from="' + from + '" Link="' + top_10_gifs[i]["media"][0]["tinygif"]["url"] + '" href="#!">' +
' <img class="vam coversize w100" src="' + top_10_gifs[i]["media"][0]["tinygif"]["url"] + '"> </a>');

$("#SearchPop_gify").append('<a class="d-block borderbottom2px_inherit white-text modal-trigger SelectCommentGif" from="' + from + '" Link="' + top_10_gifs[i]["media"][0]["tinygif"]["url"] + '" href="#!">' +
 ' <img class="vam coversize w100" src="' + top_10_gifs[i]["media"][0]["tinygif"]["url"] + '"> </a>');

})
$(".tabs").tabs();

return;

}

function grab_data(search_term,from) {
var apikey = "7SKWU3GI6T3J";
var lmt = 20;

var search_url = "https://api.tenor.com/v1/search?q=" + search_term + "&key=" +
apikey + "&limit=" + lmt;

httpGetAsync(search_url, tenorCallback_search, search_term,from);

return;
}

$(document).on("click", ".SelectCommentGif[from='Comments']", function () {
var GifLink = $(this).attr("Link");
var FeedID = $("#Comment_Post").attr("FeedID");
var Comment = $("#Comment_Text").val();

var fileData = "";

var CommentID = InsertComment(FeedID, Comment, "0", "0");

crm_insert_feed_comment_objects(FeedID, GifLink, "", "0.0", "2", "0.0", CommentID, "5", "2", "10", "Comment");
$("#searchgify").modal("close");
$("#gifstore").modal("close");
});

$(document).on("click", ".JoinLiveStreaming", function (e) {
    var ChannelName = $(this).attr("ChannelName");
    var FeedID = $(this).attr("FeedID");
    var FeedChannelID = $("#user_FeedChannelID").val();
    var FeedByContactid = $("#customer_applicant").val();
    var VideoType = "JoinLiveCall";
    var StartDate = today.toShortFormat();
    var media_server = $(this).attr("media_server");
    var signal = "LCV";
    var FormatAmPm = formatAMPM(new Date());
    StartDate = StartDate + " " + FormatAmPm;
    var result = GetFeedDetail(FeedID);
    var FeedObjectTypeID = result.FeedObjectTypeID;
    if (FeedObjectTypeID == "7") {
        signal = "LCA";
    }
    else if (FeedObjectTypeID == "32") {
        signal = "!500.MEET." + FeedChannelID + ".ms." + FeedID;
    }
    var Role = "Subscriber";
    var FeedByFeedChannelID=$(this).closest(".postwithgroup").attr("feedbyfeedchannelid");
    VideoCalluserCommon(FeedChannelID, FeedByFeedChannelID, FeedID, signal, StartDate, "Subscriber", media_server);
    $("#golive").modal("close");
    e.stopImmediatePropagation();
});

function VideoCalluserCommon(user_FeedChannelID, FeedChannelID, FeedID, Signal, StartDate, MyRole, media_server) {
    $(".SendMessageToLive").attr("Fromuuid", FeedChannelID);
    $(".SendMessageToLive").attr("VideoType", Signal);
    $('#gravine_browser').addClass("thermal_window");
    $('#gravine_browser').attr("thermal_window_name", "audiocall");
    $('#gravine_browser').modal("open");
    if (Signal.indexOf("!101.VCS") != -1) {
        window.location.href = "intent://SpeakerOn#Intent;scheme=http;";
    }
    else {
        window.location.href = "intent://SpeakerOff#Intent;scheme=http;";
    }
    var Description = $("#LiveSessionDescription").val();
  
    $("iframe[name=gravine_browser]").attr("src", "/Grapevine/VideoCall.html?MyFeedChannelID=" + user_FeedChannelID + "&UserFeedChannelID=" + FeedChannelID + "&MyRole=" + MyRole + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate + "&LiveSessionDescription=" + Description + "&media_server=" + media_server);
    $("body").css("overflow", "hidden");
    $('.gravine_browser').click(function () {
        if ($(this).hasClass("floatmodal")) {
            $('.gravine_browser').removeClass("floatmodal");
        }


    })
    document.getElementById('gravine_browser_iframe').onload = function () {

        var close_video1 = $("iframe[name=gravine_browser]").contents().find("#close-video1");
        var reject_call = $("iframe[name=gravine_browser]").contents().find("#reject-call");
        var close_video = $("iframe[name=gravine_browser]").contents().find("#close-video");
        var remote_video = $("iframe[name=gravine_browser]").contents().find("#Slidervideos");
        var MinimizeScreen = $("iframe[name=gravine_browser]").contents().find("#MinimizeScreen");
        var reject_audio_call = $("iframe[name=gravine_browser]").contents().find("#reject-audio-call");
        var close_audio_video = $("iframe[name=gravine_browser]").contents().find("#close-audio");
        var CloseByNotify = $("iframe[name=gravine_browser]").contents().find("#CloseByNotify");
        $(CloseByNotify).click(function () {
            $('#gravine_browser').modal("close");
            $("iframe[name=gravine_browser]").html("")
            $("iframe[name=gravine_browser]").removeAttr("src");
            $("body").css("overflow", "scroll");
            window.location.href = "intent://StopMediaRingTone#Intent;scheme=http;";
        });
        $(MinimizeScreen).click(function () {
            $('#gravine_browser').addClass("floatmodal");
        });
        $(remote_video).click(function () {
            $('.gravine_browser').removeClass("floatmodal");
        });

        $(close_video1).click(function () {
            $('#gravine_browser').modal("close");
            $("iframe[name=gravine_browser]").html("")
            $("iframe[name=gravine_browser]").removeAttr("src");
            $("body").css("overflow", "scroll");
            if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1) {
                if (Signal.indexOf("!101.VCS") != -1) {
                    Signal = "#103.VCR." + FeedChannelID;
                }
                else {
                    Signal = "#203.ACR." + FeedChannelID;
                }
                SendMessageNotificationFeed(user_FeedChannelID, FeedChannelID, "", Signal, FeedID, "0");
            }

        });
        $(close_video).click(function () {
            $('#gravine_browser').modal("close");
            $("iframe[name=gravine_browser]").html("")
            $("iframe[name=gravine_browser]").removeAttr("src");
            $("body").css("overflow", "scroll");
        });
        $(reject_call).click(function () {
            $('#gravine_browser').modal("close");
            $("iframe[name=gravine_browser]").html("")
            $("iframe[name=gravine_browser]").removeAttr("src");
            $("body").css("overflow", "scroll");
        })
        $(close_audio_video).click(function () {
            $('#gravine_browser').modal("close");
            $("iframe[name=gravine_browser]").html("")
            $("iframe[name=gravine_browser]").removeAttr("src");
            $("body").css("overflow", "scroll");
        });
        $(reject_audio_call).click(function () {
            $('#gravine_browser').modal("close");
            $("iframe[name=gravine_browser]").html("")
            $("iframe[name=gravine_browser]").removeAttr("src");
            $("body").css("overflow", "scroll");
        })

    };

    var Message = $("#user_name").val();


    if (Signal.indexOf("!101.VCS") != -1 || Signal.indexOf("!201.ACS") != -1) {
        if (Signal.indexOf("!101.VCS") != -1) {
            Message = "Incoming video call from " + Message;
        }
        else {
            Message = "Incoming audio call from " + Message;
        }
        SendMessageNotificationFeed(user_FeedChannelID, FeedChannelID, Message, Signal.replace("!", "#"), FeedID, "0");
    }


}

function SaveProjectLead(ProjectID, ResponseStatusID) {
    var AssociateFeedChannelID = "0";
    var Associate = LeadProject_Associate(ProjectID);
    if (Associate.length > 0) {
        AssociateFeedChannelID = Associate[0].AssociateFeedChannelID;
    }
    $.ajax({
        url: "/workplace/SaveProjectLoginResponse",
        data: {
            ProjectID: ProjectID, AssociateFeedChannelID: AssociateFeedChannelID, ResponseStatusID: ResponseStatusID
        },
        async: true,
        success: function (Response) {

        }
    });
}
function LeadProject_Associate(ProjectID) {
    var Associate = [];
    $.ajax({
        type: "GET",
        url: "/workplace/OH_Get_Next_Lead_Associate",
        data: { ProjectID: ProjectID },
        async: false,
        success: function (response) {
            Associate = response;
        }
    });
    return Associate;
}