function crm_feed_remove_searchResults(SearchID) {
    $.ajax({
        type: "GET",
        url: "/workplace/crm_feed_remove_searchResults",
        data: { SearchID: SearchID },
        async: false,
        success: function (response) {

        }
    })
}
$(document).on("click", ".SelectSharePostToEntities", function () {
    var ParticipantTypeID = $(this).attr("ParticipantTypeID");
    var ParticipantName = $(this).attr("ParticipantName");
    var From = $(this).attr("From");
    var FeedID = $("#SharePost").attr("FeedID");
    if (From == "Privacy") {
        $("a[href='#Destination']").html(ParticipantName);
    }
    else {
        var FeedObjectType = $(".ShareFeed[FeedID='" + FeedID + "']").attr("FeedObjectType");
        if (FeedObjectType == "Video Clip") {
            $("#SharePostImg").addClass("hide-im");
            $("#SharePostvideo").removeClass("hide-im");
            $("#SharePostvideo").attr("src", $(".ShareFeed[FeedID='" + FeedID + "']").attr("ObjectTypeSrc"));
            $(".SharePostTitle").html($(".ShareFeed[FeedID='" + FeedID + "']").attr("FeedText"));
        }
        else if (FeedObjectType == "Picture") {
            $("#SharePostImg").removeClass("hide-im");
            $("#SharePostvideo").addClass("hide-im");
            $("#SharePostImg").attr("src", $(".ShareFeed[FeedID='" + FeedID + "']").attr("ObjectTypeSrc"));
            $(".SharePostTitle").html($(".ShareFeed[FeedID='" + FeedID + "']").attr("FeedText"));
        }
        else if (FeedObjectType == "Text") {
            $("#SharePostImg").addClass("hide-im");
            $("#SharePostvideo").addClass("hide-im");
            $(".SharePostTitle").html($(".ShareFeed[FeedID='" + FeedID + "']").attr("FeedText"));
        }
        else if (FeedObjectType == "JSON") {
            $("#SharePostImg").removeClass("hide-im");
            $("#SharePostvideo").addClass("hide-im");
            $("#SharePostImg").attr("src", $(".ShareFeed[FeedID='" + FeedID + "']").attr("ApplicationLogo"));
            $(".SharePostTitle").html("");
        }
    }
    GetAllSharePostToEntities(ParticipantTypeID, ParticipantName, From);
});
function GetAllSharePostToEntities(ParticipantTypeID, ShareToPostHeader, From) {
    $.ajax({
        type: "GET",
        url: "/workplace/GetSharePostToEntities",
        data: { ParticipantTypeID: ParticipantTypeID, Type: From },
        async: false,
        success: function (response) {
            if (From == "Share") {
                $("#ShareToEntity").html(response);
            }
            else {
                $("#SharePostToEntities").html(response);
                $("#ShareToPostHeader").html(ShareToPostHeader);
            }



        }
    })
}
$(document).on("change", ".FriendsExcept", function () {
    if ($(".FriendsExcept:checked").length > 0) {
        $(".tooltipped").html("<i class='material-icons  rectbadge-icon'>people</i> Friends; except:" + $($(".FriendsExcept:checked")[0]).attr("fname"));
        $(".SpecificFriends").prop("checked", false);
        $(".ShareGroupPrivacyType").prop("checked", false);
        $(".ShareGroupPrivacyType[value='5']").prop("checked", true);
    }
    else {
        $(".ShareGroupPrivacyType").prop("checked", false);
        $(".ShareGroupPrivacyType[value='4']").prop("checked", true);
    }

});
$(document).on("change", ".SpecificFriends", function () {
    if ($(".SpecificFriends:checked").length > 0) {
        if ($(".SpecificFriends:checked").length == 1) {
            $(".tooltipped").html("<i class='material-icons  rectbadge-icon'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname"));
        }
        else if ($(".SpecificFriends:checked").length == 2) {
            $(".tooltipped").html("<i class='material-icons  rectbadge-icon'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname") + " and " + $($(".SpecificFriends:checked")[1]).attr("fname"));
        }
        else if ($(".SpecificFriends:checked").length > 2) {
            $(".tooltipped").html("<i class='material-icons  rectbadge-icon'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname") + " and " + $($(".SpecificFriends:checked")[1]).attr("fname"));
        }

        $(".FriendsExcept").prop("checked", false);
        $(".ShareGroupPrivacyType").prop("checked", false);
        $(".ShareGroupPrivacyType[value='6']").prop("checked", true);
    }
    else {
        $(".ShareGroupPrivacyType").prop("checked", false);
        $(".ShareGroupPrivacyType[value='4']").prop("checked", true);
    }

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
    //$(".pageloader").addClass("showloader");
    setTimeout(function () {
        $(".pageloader").removeClass("showloader");
        $("#allfeeds").attr("style", "display:block!important");
        $("body").attr("style", "overflow:scroll");
    }, 3000)
});
$(document).on("click", "#backtohome", function () {
    var backurl = urlParam("backpage");
    //$(".pageloader").addClass("showloader");
    var inputlength = $(".SearchID").length;
    var SearchID = $(".SearchID")[inputlength - 1];

    SearchID = $(SearchID).val();
    crm_feed_remove_searchResults(SearchID);
    if (backurl != '' && backurl != null) {
        window.location.href = backurl.replace(/~/g, "&").replace(/!/g, "&");
    }
    else {
        window.location.href = "/workplace/Index.html";
    }

});
$(document).on("click", ".gotoEdituser", function () {
    var inputlength = $(".SearchID").length;
    var SearchID = $(".SearchID")[inputlength - 1];

    SearchID = $(SearchID).val();
    crm_feed_remove_searchResults(SearchID);
    window.location.href = "https://m.oxyzenhomes.com/Web/Edit_User_Profile?ContactID=" + urlParam("Contact_ID") + "&WebsiteID=9&PrevPage=" + window.location.href.replace(/&/g, "!").replace(/!/g, "~");
    //window.location.href = "/workplace/User_Edit_Profile?ContactID=" + urlParam("Contact_ID") + "&backpage=" + window.location.href.replace(/&/g, "!").replace(/!/g, "~");
})
//$(document).on("click", ".gotofeedsgroup", function () {
//    var FeedChannelID = $(this).attr("FeedChannelID");
//    $(".pageloader").addClass("showloader");
//    var inputlength = $(".SearchID").length;
//    var SearchID = $(".SearchID")[inputlength - 1];

//    SearchID = $(SearchID).val();
//    crm_feed_remove_searchResults(SearchID);
//    //window.location.href = "/workplace/Feeds_Groups?FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href;
//    window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&Page=Profile&ContactID=" + urlParam("Contact_ID") + "&backpage=" + window.location.href.replace(/&/g, "!").replace(/!/g, "~");
//});