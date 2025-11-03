$(document).on("click", ".gobackHome", function () {
    var backurl = urlParam("backpage");
    window.location.href = backurl.replace(/!/g, "&");
});
function urlParam(name) {
    var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
    if (results == null) {
        return null;
    }
    else {
        return decodeURI(results[1]) || 0;
    }
}
$(document).ready(function () {
    GetLoginInfo();
    GetAllNotification("0", "0", "0", "0", "0", "0", "Main");
    $("#notification").modal("open");
})

function GetLoginInfo() {
    $.ajax({
        type: "GET",
        url: "/workplace/GetLoginInfo",
        data: {},
        async: false,
        success: function (response) {
            $("#user_FeedChannelID").val(response.loginInfo[0].FeedChannelID);
        }
    });
}
$(document).on("click", ".GetAllNotifications", function (e) {
    var FeedChannelID = $("#user_FeedChannelID").val();
    var PageFeedChannelID = $(this).attr("PageFeedChannelID");
    var PageType = $(this).attr("PageType");
    if (PageFeedChannelID == "undefined" || PageFeedChannelID == undefined || PageFeedChannelID == null || PageFeedChannelID == "null") {
        PageFeedChannelID = "0";
    }
    $.ajax({
        type: "GET",
        url: "/workplace/crm_get_feed_notifications",
        data: { FeedChannelID: FeedChannelID, NotificationID: "0", IsRecent: "0", IsFriendRequest: "0", PageFeedChannelID: PageFeedChannelID, PageType: PageType },
        async: false,
        success: function (response) {
            $(".AllNotifications").html(response);
            $(".notificationdiv").each(function () {
                if ($(this).html().trim() == "") {
                    $(this).remove();
                }
            });

        }
    });
    e.stopImmediatePropagation();
});

$(document).on("click", ".GetAllFriendRequestFromNotification", function (e) {
    var isEarlier = $(this).attr("isEarlier");
    var IsBirthday = $(this).attr("IsBirthday");
    var IsFriendRequest = $(this).attr("IsFriendRequest");
    var IsRecent = $(this).attr("IsRecent");
    
    var PageType = $(this).attr("PageType");
    var PageFeedChannelID = "0";
    if (PageType == "PageSinglePage") {
        PageFeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
    }
    else {
        PageType = "";
    }
    GetAllNotification("0", IsRecent, IsFriendRequest, isEarlier, IsBirthday, PageFeedChannelID, PageType);
    e.stopImmediatePropagation();
});

$(document).on("click", ".Updatenotification", function (e) {
    var NotificationID = $(this).attr("NotificationID");
    $(this).removeClass("lightblue");
    var Trigger = $(this).attr("Triggers");
    if (Trigger == "birthday") {
        var Title = $(this).attr("Title");
        var FeedChannelID = $(this).attr("ByFeedChnnelID");
        $("#AllFriendRequestsNotification").modal("close");
        $('#gravine_browser').modal("open");
        var Applicant_ID = $("#customer_applicant").val();
        $("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&friendname=" + Title + "&Page=" + Trigger + "&ContactID=" + Applicant_ID + "&backpage=" + window.location.href.replace(/&/g, "!"));
        $("body").css("overflow", "hidden");
        $(".pageloader").removeClass("showloader");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohome");
            var Post_Feed = $("iframe[name=gravine_browser]").contents().find("#Post_Feed");
            var SaveAsDraft = $("iframe[name=gravine_browser]").contents().find("#SaveAsDraft");
            var discardpostingpostfromback = $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback");
            $(SaveAsDraft).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
            })
            $(discardpostingpostfromback).click(function () {
                if (!$(Post_Feed).hasClass("enable-valid-enable")) {
                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                }
            })
            $(backtohomefromiframe).click(function () {
                var SavePost = $(backtohomefromiframe).attr("SavePost");
                if (!SavePost) {
                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                }
            });
            $(Post_Feed).click(function () {
                $(".pageloader").addClass("showloader")
                setTimeout(function () {
                    $("body").css("overflow", "scroll");
                    $("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");
                    GetAllFeedsSearch("", "");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                }, 5000);
            });
        };
    }
    UpdateNotification(NotificationID, "1");
    e.stopImmediatePropagation();
});
$(document).on("click", ".RemoveNotification", function (e) {
    var NotificationID = $(this).attr("NotificationID");
    $(".Updatenotification").removeClass("lightblue");
    UpdateNotification(NotificationID, "2");
    M.toast({ html: "Notification Removed." }, 1000);
    $("#notification_dot_option").modal("close");
    $(".notificationdiv[NotificationID='" + NotificationID + "']").remove();
    e.stopImmediatePropagation();
});
function UpdateNotification(NotificationID, ActionID) {
    $.ajax({
        type: "GET",
        url: "/workplace/crm_update_feed_notifcations",
        data: { NotificationID: NotificationID, ActionID: ActionID },
        async: false,
        success: function (response) {
        }
    });
}
$(document).on("click", ".NotificationMore", function (e) {
    var profile_pic = $(this).attr("profile_pic");
    var alt_firstleter = $(this).attr("firstleter");
    var NotificationID = $(this).attr("NotificationID");
    var NotificationText = $(this).attr("NotificationText");
    var FeedChannelTitle = $(this).attr("FeedChannelTitle");
    $("#NotificationImage").attr("src", profile_pic);
    $("#NotificationImage").attr("alt_firstleter", alt_firstleter);
    $(".NotificationString").html(NotificationText);
    $(".FeedChannelTitle").html(" " + FeedChannelTitle);
    $(".RemoveNotification").attr("NotificationID", NotificationID);
    e.stopImmediatePropagation();
});

function GetAllNotification(NotificationID, IsRecent, IsFriendRequest, isEarlier, IsBirthday, PageFeedChannelID, PageType) {
    if (PageFeedChannelID == "undefined" || PageFeedChannelID == undefined || PageFeedChannelID == null || PageFeedChannelID == "null") {
        PageFeedChannelID = "0";
    }
    if (PageType == "undefined" || PageType == undefined || PageType == null || PageType == "null") {
        PageType = "";
    }
    var FeedChannelID = $("#user_FeedChannelID").val();
    $.ajax({
        type: "GET",
        url: "/workplace/crm_get_feed_notifications",
        data: { FeedChannelID: FeedChannelID, NotificationID: NotificationID, IsRecent: IsRecent, IsFriendRequest: IsFriendRequest, isEarlier: isEarlier, IsBirthday: IsBirthday, PageFeedChannelID: PageFeedChannelID, PageType: PageType },
        async: false,
        success: function (response) {
            if (PageType == "Main") {
                $(".AllNotifications").html(response);
                $(".notificationdiv").each(function () {
                    if ($(this).html().trim() == "") {
                        $(this).remove();
                    }
                });
            }
            else {
                $("#AllRequestNotification").html(response);
                $(".notificationdiv").each(function () {
                    if ($(this).html().trim() == "") {
                        $(this).remove();
                    }
                });
                //}
                $("#AllFriendRequestsNotification").find(".GetAllFriendRequestFromNotification").hide();
                $("#AllFriendRequestsNotification").find(".GetAllFriendRequestFromNotification").removeClass("d-block");
            }
            
        }
    })
}