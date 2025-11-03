var GlobalClass = "";
$(document).on("click", ".ManageGetTimeLines[SelectUserForLive!='SelectUserForLive']", function () {
    var grouptab = $(this).attr("grouptab");
    var feedchannelparticipanttypeid = $(this).attr("feedchannelparticipanttypeid");
    var type = "ManageResponse";
    var SearchString = ""
    $(".SearchGroupPage").attr("grouptab", grouptab);
    $(".SearchGroupPage").attr("feedchannelparticipanttypeid", feedchannelparticipanttypeid);
    $(".SearchGroupPage").attr("type", type);
    var IncludeEmployees = "1";
    GetAllGroupandPages(grouptab, feedchannelparticipanttypeid, type, SearchString, IncludeEmployees);
});
$(document).on("click", ".GetTimeLineType[SelectUserForLive!='SelectUserForLive']", function () {
    var grouptab = $(this).attr("grouptab");
    var SpinVideos=$(".GetTimeLineType").attr("SpinVideos");
    var feedchannelparticipanttypeid = $(this).attr("feedchannelparticipanttypeid");
    $(".SearchGroupPage").attr("grouptab", grouptab);
    $(".bindFriendEmail").attr("grouptab", grouptab);
    $(".SearchGroupPage").attr("feedchannelparticipanttypeid", feedchannelparticipanttypeid);
    var type = "CreateJobs";
    $(".SearchGroupPage").attr("type", type);
    var SearchString = ""
    var IncludeEmployees = $(".SearchGroupPage").attr("IncludeEmployees");
    if (IncludeEmployees == undefined) {
        IncludeEmployees = "0";
    }
    var SelectUserForLive = "";

    GetAllGroupandPages(grouptab, feedchannelparticipanttypeid, type, SearchString, IncludeEmployees, SelectUserForLive);
    if (SpinVideos) {
        
        $(".grouppagelisting").attr(SpinVideos, SpinVideos);
        
    }
});
$(document).on("keyup", "#GetSearchStr", function () {
    if ($(this).val().length > 2) {
        var SearchString = $(this).val();
        var grouptab = $(".SearchGroupPage").attr("grouptab");
        var type = $(".SearchGroupPage").attr("type");
        var feedchannelparticipanttypeid = $(".SearchGroupPage").attr("feedchannelparticipanttypeid");
        var IncludeEmployees = $(".SearchGroupPage").attr("IncludeEmployees");
        if (IncludeEmployees == undefined) {
            IncludeEmployees = "0";
        }
        GetAllGroupandPages(grouptab, feedchannelparticipanttypeid, type, SearchString, IncludeEmployees);
    }

});

function grouppagelistingfunc(thispos, logo, type, FeedChannelTitle, FeedChannelParticiapntTypeID, FeedChannelContactID, FeedChannel_ID,Particiapnt_ID) {
    var grouppagelisting = $(".grouppagelisting:first-child")[0].outerHTML;
    if (thispos == "0") {
        $(".ShowAllGroupandPages").html(" ");
    }
    $(".ShowAllGroupandPages").append(grouppagelisting);
    $(".grouppagelisting").eq(thispos).find(".grouppagelisting_logo").attr({ "src": logo, "alt_firstleter": FeedChannelTitle.slice(0, 1) });
    $(".grouppagelisting").eq(thispos).find(".grouppagelisting_title").text(FeedChannelTitle);
    $(".grouppagelisting").eq(thispos).find(".grouppagelisting_type").text(type);
    $(".grouppagelisting").eq(thispos).attr({ "feedchannellogo": logo, "Particiapnt_ID": Particiapnt_ID, "FeedChannelParticiapntTypeID": FeedChannelParticiapntTypeID, "FeedChannelContactID": FeedChannelContactID, "FeedChannel_ID": FeedChannel_ID, "FeedChannelTitle": FeedChannelTitle });
    $(".grouppagelisting").eq(thispos).removeClass("selectPagesworkteamgroup");
    $(".grouppagelisting").eq(thispos).removeClass("SelectGroupPageForManage");
    $(".grouppagelisting").eq(thispos).addClass(GlobalClass);
}
function GetAllGroupandPages(grouptab, feedchannelparticipanttypeid, type, SearchString, IncludeEmployees, SelectUserForLive) {
    if (type == "ManageResponse") {
        if (feedchannelparticipanttypeid == "7") {
            $(".pageheadertitleSelect").html("");
            $(".pageheadertitleSelect").html("Select Your Group");
            type = "Group";
            $.ajax({
                type: "GET",
                url: "/workplace/ShowAllGroupandPages",
                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
                async: false,
                success: function (response) {
                    if (response.length < 1) {
                        $(".ShowAllGroupandPages").addClass("hide");
                    }
                    else {
                        $(".ShowAllGroupandPages").removeClass("hide");
                    }
                    $.each(response, function (i) {
                        grouppagelistingfunc(i, response[i].FeedChannelLogo, type, response[i].FeedChannelTitle, response[i].FeedChannelParticiapntTypeID, response[i].FeedChannelContactID, response[i].FeedChannel_ID, response[i].FeedChannelParticipantGroupID)

                    });
                }
            })
            $("#ShowAllGroupandPages").modal("open");
        }
        else if (feedchannelparticipanttypeid == "9") {
            $(".pageheadertitleSelect").html("");
            $(".pageheadertitleSelect").html("Select Your Work Team");
            type = "Work Team";
            $.ajax({
                type: "GET",
                url: "/workplace/ShowAllGroupandPages",
                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
                async: false,
                success: function (response) {
                    if (response.length < 1) {
                        $(".ShowAllGroupandPages").addClass("hide");
                    }
                    else {
                        $(".ShowAllGroupandPages").removeClass("hide");
                    }
                    $.each(response, function (i) {
                        grouppagelistingfunc(i, response[i].FeedChannelLogo, type, response[i].FeedChannelTitle, response[i].FeedChannelParticiapntTypeID, response[i].FeedChannelContactID, response[i].FeedChannel_ID, response[i].FeedChannelParticipantGroupID)


                    });

                }
            })
            $("#ShowAllGroupandPages").modal("open");
        }
        else if (feedchannelparticipanttypeid == "15") {
            $(".pageheadertitleSelect").html("");
            $(".pageheadertitleSelect").html("Select Your Page");
            type = "Page";
            $.ajax({
                type: "GET",
                url: "/workplace/ShowAllGroupandPages",
                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString },
                async: false,
                success: function (response) {
                    if (response.length < 1) {
                        $(".ShowAllGroupandPages").addClass("hide");
                    }
                    else {
                        $(".ShowAllGroupandPages").removeClass("hide");
                    }
                    $.each(response, function (i) {
                        grouppagelistingfunc(i, response[i].FeedChannelLogo, type, response[i].FeedChannelTitle, response[i].FeedChannelParticiapntTypeID, response[i].FeedChannelContactID, response[i].FeedChannel_ID, response[i].FeedChannelParticipantGroupID)

                    });

                }
            })
            $("#ShowAllGroupandPages").modal("open");
        }
        else if (feedchannelparticipanttypeid == "1") {
            type = "MyTimeLine";
            $(".pageheadertitleSelect").html("");
            $(".pageheadertitleSelect").html("Select My Timeline");
            $.ajax({
                type: "GET",
                url: "/workplace/crm_Get_feed_Profile_PageDataforJobBind",
                data: {},
                async: false,
                success: function (response) {
                    grouppagelistingfunc(0, response.Logo, type, response.FeedChannelTitle, "1", response.ContactID, response.FeedChannel_ID, response.FeedChannelParticipantGroupID)
                }
            })
            $("#ShowAllGroupandPages").modal("open");

        }
        if (SelectUserForLive == "SelectUserForLive") {
            $(".grouppagelisting").attr("SelectUserForLive", "SelectUserForLive");
        }
    }


    else {
        if (feedchannelparticipanttypeid == "7") {

            type = "Group";
            $(".pageheadertitleSelect").html("");
            $(".pageheadertitleSelect").html("Select Your Group");
            $.ajax({
                type: "GET",
                url: "/workplace/ShowAllGroupandPages",
                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString, IncludeEmployees: IncludeEmployees },
                async: false,
                success: function (response) {
                    if (response.length < 1) {
                        $(".ShowAllGroupandPages").addClass("hide");
                    }
                    else {
                        $(".ShowAllGroupandPages").removeClass("hide");
                    }
                    $.each(response, function (i) {
                        grouppagelistingfunc(i, response[i].FeedChannelLogo, type, response[i].FeedChannelTitle, response[i].FeedChannelParticiapntTypeID, response[i].FeedChannelContactID, response[i].FeedChannel_ID, response[i].FeedChannelParticipantGroupID)
                    });

                }
            })
            $("#ShowAllGroupandPages").modal("open");

        }
        else if (feedchannelparticipanttypeid == "9") {
            type = "Work Team";
            $(".pageheadertitleSelect").html("");
            $(".pageheadertitleSelect").html("Select Your Work Team");
            $.ajax({
                type: "GET",
                url: "/workplace/ShowAllGroupandPages",
                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString, IncludeEmployees: IncludeEmployees },
                async: false,
                success: function (response) {
                    if (response.length < 1) {
                        $(".ShowAllGroupandPages").addClass("hide");
                    }
                    else {
                        $(".ShowAllGroupandPages").removeClass("hide");
                    }
                    $.each(response, function (i) {
                        grouppagelistingfunc(i, response[i].FeedChannelLogo, type, response[i].FeedChannelTitle, response[i].FeedChannelParticiapntTypeID, response[i].FeedChannelContactID, response[i].FeedChannel_ID, response[i].FeedChannelParticipantGroupID)
                    });

                }
            })
            $("#ShowAllGroupandPages").modal("open");
        }
        else if (feedchannelparticipanttypeid == "15") {

            type = "Page";
            $(".pageheadertitleSelect").html("");
            $(".pageheadertitleSelect").html("Select Your Page");
            $.ajax({
                type: "GET",
                url: "/workplace/ShowAllGroupandPages",
                data: { FeedChannelParticipantTypeID: feedchannelparticipanttypeid, grouptab: grouptab, CommunityGroupTypeID: "0", SearchString: SearchString, IncludeEmployees: IncludeEmployees },
                async: false,
                success: function (response) {
                    if (response.length < 1) {
                        $(".ShowAllGroupandPages").addClass("hide");
                    }
                    else {
                        $(".ShowAllGroupandPages").removeClass("hide");
                    }
                    $.each(response, function (i) {
                        grouppagelistingfunc(i, response[i].FeedChannelLogo, type, response[i].FeedChannelTitle, response[i].FeedChannelParticiapntTypeID, response[i].FeedChannelContactID, response[i].FeedChannel_ID, response[i].FeedChannelParticipantGroupID)
                    });

                }
            })
            $("#ShowAllGroupandPages").modal("open");
        }
        else if (feedchannelparticipanttypeid == "1") {
            type = "MyTimeLine";
            $(".pageheadertitleSelect").html("");
            $(".pageheadertitleSelect").html("Select My Timeline");
            $.ajax({
                type: "GET",
                url: "/workplace/crm_Get_feed_Profile_PageDataforJobBind",
                data: {},
                async: false,
                success: function (response) {
                    if (response.length < 1) {
                        $(".ShowAllGroupandPages").addClass("hide");
                    }
                    else {
                        $(".ShowAllGroupandPages").removeClass("hide");
                    }
                    grouppagelistingfunc(0, response.Logo, type, response.FeedChannelTitle, "1", response.ContactID, response.FeedChannel_ID, response.FeedChannelParticipantGroupID)

                }
            })
            $("#ShowAllGroupandPages").modal("open");

        }
        if (SelectUserForLive == "SelectUserForLive") {
            $(".grouppagelisting").attr("SelectUserForLive", "SelectUserForLive");
        }
    }
}

function GetFeedChannelDetail(idClassAction, Type) {
    if (idClassAction != undefined && idClassAction != "") {
        GlobalClass = idClassAction;
        if (Type == "ManageResponse") {
            $(".SearchGroupPage").attr("IncludeEmployees", "1");
            $(".ChannelClass").removeClass("GetTimeLineType");
            $(".ChannelClass").addClass("ManageGetTimeLines");
        }
        else {
            if (Type == "ForList") {
                $(".SearchGroupPage").attr("IncludeEmployees", "1");
                $(".ChannelClass").addClass("GetTimeLineType");
                $(".ChannelClass").removeClass("ManageGetTimeLines");
            }
            else {
                $(".SearchGroupPage").attr("IncludeEmployees", "0");
                $(".ChannelClass").addClass("GetTimeLineType");
                $(".ChannelClass").removeClass("ManageGetTimeLines");
            }
        }
        $("#ManageResPonsecreate_grapvinelisting").modal("open");
    }
    else {
        alert("Unexpected error. !98908");
    }
}