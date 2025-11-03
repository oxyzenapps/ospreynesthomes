
var app = angular.module("Friends", ['angular.filter', 'd-FileUpload']).config([
'$compileProvider',
function ($compileProvider) {
    $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent):/);
}
]);

app.filter("trust", ['$sce', function ($sce) {
    return function (htmlCode) {
        return $sce.trustAsHtml(htmlCode);
    }
}]);
app.filter('unsafe', function ($sce) {
    return function (val) {
        return $sce.trustAsHtml(val);
    };
});

app.directive('compileHtml', function ($compile) {
    return {
        restrict: 'AE',
        link: function (scope, element, attr) {
            attr.$observe('ngBindHtml', function () {
                if (attr.ngBindHtml) {
                    $compile(element[0].children)(scope);
                }
            })
        }
    };
});

app.controller("GrapevineFriends", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    $(document).on("click", ".gobackHome", function () {
        var backurl = urlParam("backpage");
        window.location.href = backurl.replace(/!/g, "&");
    });
    $scope.main_model = {};
    function LoadChat_Message_Partial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetMessagePartial",
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Chat_Message_Partial").html(result);
            }
        })
    }
    LoadChat_Message_Partial();
    

    $(document).on("click", ".GetPartial", function () {
        var PageName = $(this).attr("PageName");
        //ReturnPartial(PageName);
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            //async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                $("#ads-type_img").modal();
            }
        });
    });

    $(document).on("click", ".searchfriends", function (e) {
        var SearchType = $(this).attr("SearchType");
        if (SearchType == "AllFriends") {
            $scope.main_model.NewestFirst = "Newest Friends First";
            $scope.main_model.OldestFirst = "Oldest Friend First";
            $scope.main_model.FriendsSorting = "All Friends";
            SearchFriendsPartial("", "0", "1", "1", "50");
            $("#searchfriends").attr("SearchType", SearchType);
            $("#allfriends").attr("SearchType", SearchType);
        }
        else if (SearchType == "CoWorkers") {
            SearchOtherFriendList("", "1", "1", "20", "0", "", "1", "");
            $("#searchfriends").attr("SearchType", SearchType);
            $("#allfriends").attr("SearchType", SearchType);
            $("#GrapevineCoWorkersstabs_Friends").attr("PageNo", "1");
        }
        else if (SearchType == "Collegemates") {
            SearchOtherFriendList("", "1", "1", "20", "0", "", "", "1");
            $("#searchfriends").attr("SearchType", SearchType);
            $("#allfriends").attr("SearchType", SearchType);
            $("#GrapevineCollegematestabs_Friends").attr("PageNo", "1");
        }
        else if (SearchType == "Nearby") {
            SearchOtherFriendList("", "1", "1", "20", "0", "1", "", "");
            $("#searchfriends").attr("SearchType", SearchType);
            $("#allfriends").attr("SearchType", SearchType);
            $("#GrapevineNearbytabs_Friends").attr("PageNo", "1");
        }
        else {
            $scope.main_model.FriendsSorting = "Requested Friends";
            $scope.main_model.NewestFirst = "Newest Requests First";
            $scope.main_model.OldestFirst = "Oldest Requests First";
            SearchFriendsPartial("", "1", "1", "1", "20");
            $("#searchfriends").attr("SearchType", SearchType);
            $("#allfriends").attr("SearchType", SearchType);
        }
        
    });

    function SearchOtherFriendList(SearchString, Requested, PageID, PageSize, SortOption, Nearby, CoWorkers, CollegeMates) {
        $("body").addClass("bottomloader");
        if (PageID == undefined || PageID == "" || PageID == null) {
            PageID = "1";
        }
        if (PageSize == undefined || PageSize == "" || PageSize == null) {
            PageSize = "20";
        }
        var FeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchAllOtherFriendList?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=" + FeedChannelID + "&PageID=" + PageID +
                "&PageSize=" + PageSize + "&SortOption=" + SortOption + "&IsFriendOnly=0&Nearby=" + Nearby + "&CoWorkers=" + CoWorkers + "&CollegeMates=" + CollegeMates).then(function mySuccess(response) {

                    if (CoWorkers == "1") {
                        refreshsuggested = 0;
                        if (PageID == "1") {
                            $scope.SearchCoWorkersList = $.parseJSON(response.data.ActionResult.result).table;
                        }
                        else {
                            refreshsuggested = 0;

                            $scope.SearchCoWorkersList = $scope.SearchCoWorkersList.concat($.parseJSON(response.data.ActionResult.result).table);
                        }
                    }

                    else if (CollegeMates == "1") {
                        refreshsuggested = 0;
                        if (PageID == "1") {
                            $scope.SearchCollegeMatesList = $.parseJSON(response.data.ActionResult.result).table;
                        }
                        else {
                            refreshsuggested = 0;

                            $scope.SearchCollegeMatesList = $scope.SearchCollegeMatesList.concat($.parseJSON(response.data.ActionResult.result).table);
                        }
                    }

                    else if (Nearby == "1") {
                        refreshsuggested = 0;
                        if (PageID == "1") {
                            $scope.SearchNearbyList = $.parseJSON(response.data.ActionResult.result).table;
                        }
                        else {
                            refreshsuggested = 0;

                            $scope.SearchNearbyList = $scope.SearchNearbyList.concat($.parseJSON(response.data.ActionResult.result).table);
                        }
                    }


                    setTimeout(function () {
                        $("body").removeClass("bottomloader");
                    })
                });
    }

    function crm_get_feed_getcommongroups(FeedChannelID1, FeedChannelID2) {
        $http.get("/workplace/crm_get_feed_getcommongroups?FeedChannelID1=" + FeedChannelID1 + "&FeedChannelID2=" + FeedChannelID2).then(function mySuccess(response) {
            $scope.GroupsInCommon = response.data;
        })
    }

    function GetChatBackground(FeedChannelID) {
        $http.get("/workplace/crm_get_Feed_Wallpaper?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.WallpaperLiberary = response.data;
            if (response.data.length > 0) {
                if (response.data[0].WallpaperType == "Image") {
                    $("#teammessages").css("background", "url('" + response.data[0].ImageFilePath + "')");
                }
                else if (response.data[0].WallpaperType == "Solid") {
                    $("#teammessages").css("background", response.data[0].ColorCode);
                }
                else if (response.data[0].WallpaperType == "Transparent") {
                    $("#teammessages").css("background", "none");
                }
                else if (response.data[0].WallpaperType == "No Wallpaper") {
                }
            }
        });
    }
    function GetAllFeedLabels(LabelGroupID, FeedChannelID, FeedTypeiD, LoginFeedChannelID) {
        $http.get("/workplace/GetAllFeedLabels?LabelGroupID=" + LabelGroupID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&FeedTypeiD=" + FeedTypeiD).then(function mySuccess(response) {
            $scope.AllFeedLabel = response.data;
        })
    }
    var SelectedCohosts = [];
    var RecipientsMembers = [];
    function SearchFriendsPartial(SearchString, Requested, FeedChannelParticipantTypeID, PageID, PageSize, SortOption) {
        if (PageID == undefined || PageID == "" || PageID == null) {
            PageID = "1";
        }
        if (PageSize == undefined || PageSize == "" || PageSize == null) {
            PageSize = "20";
        }
        if (SortOption == undefined || SortOption == "" || SortOption == null) {
            SortOption = "0";
        }
        if (Requested == "1") {
            $http.get("/workplace/SearchRequestsFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested +
                "&FeedChannelID=0&PageID=" + PageID + "&PageSize=" + PageSize + "&SortOption=" + SortOption).then(function mySuccess(response) {
                    refreshsuggested = 0;
                    if (PageID == "1") {
                        $scope.SearchedFriends = response.data;
                    }
                    else {
                        refreshsuggested = 0;
                        $("body").removeClass("bottomloader");
                        $scope.SearchedFriends = $scope.SearchedFriends.concat(response.data);
                    }
                });
            $("#SearchedFriends").find(".AddFriends").parent().addClass("hide");
            $("#SearchedFriends").find(".AddFriends").parent().next().removeClass("hide");
        }
        else {
            $http.get("/workplace/SearchAllFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=0&PageID=" + PageID +
                "&PageSize=" + PageSize + "&SortOption=" + SortOption).then(function mySuccess(response) {
                    refreshsuggested = 0;
                    if (FeedChannelParticipantTypeID == "15") {
                        $scope.AllLikedPages = response.data;
                    }
                    else {
                        if (PageID == "1") {
                            $scope.usersallfriends = response.data;
                            setTimeout(function () {
                                $.each(SelectedCohosts, function (i) {
                                    $(".Forwardtofriends[FeedChannelID='" + SelectedCohosts[i].FeedChannelID + "']").addClass("select_img_link");
                                });
                                $("#broadcastselected").html("");
                                $("#TaggedRecipientsMembers").html("");
                                $.each(RecipientsMembers, function (i) {
                                    $(".RecipientsMembers[ContactID='" + RecipientsMembers[i].contactid + "']").prop("checked", true);
                                    $(".BroadCastFriends[ContactID='" + RecipientsMembers[i].contactid + "']").addClass("select_img_link");
                                    $("#TaggedRecipientsMembers").append(" <a href='#!' class='c_black center-align mlr8px-im'>" +
                                        "<img src='" + RecipientsMembers[i].Profile_Pic + "' alt_firstleter='" + RecipientsMembers[i].Full_Name.substring(0, 1) + "' height='35' width='35' class='vamcircle'>" +
                                        "<div class=''>" + RecipientsMembers[i].Full_Name + "</div>" +
                                        "</a>");
                                    $("#broadcastselected").append("<a href='#!' class='c_black center-align mlr8px-im padding5pxtb' removeself>" +
                                        " <span class='img_cross d-inline DeselectList' FeedChannelID='" + RecipientsMembers[i].FeedChannelID + "'>" +
                                        "<img src='" + RecipientsMembers[i].Profile_Pic + "' alt_firstleter='" + RecipientsMembers[i].Full_Name.substring(0, 1) + "' height='50' width='50' class='vamcircle coversize'>" +
                                        " </span>" +
                                        "<div class='text_ellipse2lines'>" + RecipientsMembers[i].Full_Name + "</div>" +
                                        "</a>");
                                });
                            }, 1000);

                        }
                        else {
                            refreshsuggested = 0;
                            $("body").removeClass("bottomloader");
                            $scope.usersallfriends = $scope.usersallfriends.concat(response.data);
                        }
                    }
                });
        }
    }

    $("#allfriends").scroll(function (e) {
        var windowheight = $("#allfriends").height();
        var searchfriends = $("#allfriends").attr("SearchType");
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $("#allfriends").scrollTop();
        var SearchString = $("#SearchYourFriends").val();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var Contact_ID = $("#customer_applicant").val();
            var PageNo = $("#allfriends").find(".gotoprofile").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                M.toast({ html: "Loading" }, 1000);
                var SortType = $scope.Selected_SortType;
                SearchFriendsPartial("", "0", "1", PageNo, "50", SortType);
            }
        }
    });
    $("#searchfriends").scroll(function (e) {
        var windowheight = $("#searchfriends").height();
        var documentheight = $("#SearchedFriends").height();
        var scrolltop = $("#searchfriends").scrollTop();
        var SearchString = $("#SearchInvitedFriends").val();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $("#searchfriends").find(".RemoveFriendDiv").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                var SortType = $scope.Selected_SortType;
                SearchFriendsPartial(SearchString, "1", "1", PageNo, "20", SortType);
            }
        }
    });

    $(document).on("click", ".AddFriends", function (e) {
        var ContactID = $(this).attr("ParticipantID");
        var FeedChannelID = $(this).attr("ChannelID");
        var Button = $(this);
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/InsertInvitations",
            data: { ToApplicantID: ContactID, FeedChannelID: "0", UserFeedChannelID: "0" },
            async: false,
            success: function (response) {
                if ($(Button).attr("page") == "Index") {
                    $(Button).parent().addClass("hide");
                    $(Button).parent().next().removeClass("hide");
                }
                else if ($(Button).attr("page") == "Profile") {
                    $(Button).html("<i class='material-icons circular-fonticon xs'>how_to_reg</i>"
                        + "<div class='circular_title'>Cancel</div>");
                    $(Button).removeClass("AddFriends");
                    $(Button).addClass("CancelFriends");
                }
                else if ($(Button).attr("Page") == "ProfileFriend" || $(Button).attr("Page") == undefined) {
                    $(Button).addClass("silver");
                    $(Button).addClass("CancelFriends");
                    $(Button).removeClass("blue");
                    $(Button).removeClass("AddFriends");
                    $(Button).html("Cancel");
                }
                else if ($(Button).attr("page") == "FrindProfile") {
                    $(Button).html("<i class='material-icons circular-fonticon xs'>how_to_reg</i>");
                    $(Button).removeClass("AddFriends");
                    $(Button).addClass("CancelFriends");
                }
            }
        });
    });

    $(document).on("click", ".RemoveFriend", function (e) {
        var ContactID = $(this).attr("ParticipantID");
        var ChannelID = $(this).attr("ChannelID");
        $("div[ChannelID='" + ChannelID + "'][contactid='" + ContactID + "']").remove();
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".CancelFriends", function (e) {
        var ContactID = $(this).attr("ParticipantID");
        var FeedChannelID = $(this).attr("ChannelID");
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        var Button = $(this);
        if ($(this).attr("page") == "Index" || $(this).attr("page") == "Profile" || $(Button).attr("Page") == "ProfileFriend") {
            FeedChannelID = "0";
            UserFeedChannelID = "0";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Cancel_invite",
            data: { ContactID: ContactID, FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID },
            async: false,
            success: function (response) {
                if ($(Button).attr("page") == "Index") {
                    $(Button).parent().addClass("hide");
                    $(Button).parent().prev().removeClass("hide");
                }
                else if ($(Button).attr("page") == "Profile") {
                    $(Button).html("<i class='fa fa-user-plus circular-fonticon xs'></i>"
                    + "<div class='circular_title'>Add Friend</div>");
                    $(Button).removeClass("CancelFriends");
                    $(Button).addClass("AddFriends");
                }
                else if ($(Button).attr("Page") == "ProfileFriend") {
                    $(Button).removeClass("silver");
                    $(Button).removeClass("CancelFriends");
                    $(Button).addClass("blue");
                    $(Button).addClass("AddFriends");
                    $(Button).html("Add Friend");
                }
            }
        });
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".OpenConfirmFriendPopup", function (e) {
        var ChannelID = $(this).attr("ChannelID");
        var ParticipantID = $(this).attr("ParticipantID");
        $(".ActionOnInvitation").attr("contactid", ParticipantID);
        $(".ActionOnInvitation").attr("FeedChannelID", ChannelID);
    });
    $(document).on("click", ".ActionOnInvitation", function (e) {
        var Action = $(this).attr("Action");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var contactid = $(this).attr("contactid");
        var Button = $(this);
        var LoginID = $("#customer_applicant").val();
        var NotificationID = $(this).attr("NotificationID");
        if (NotificationID != undefined) {
            UpdateNotification(NotificationID, "2");
        }
        $.ajax({
            type: "GET",
            url: "/workplace/Crm_Feed_AcceptInvitation",
            data: { LoginID: LoginID, ActionName: Action, FeedChannelID: FeedChannelID, ContactID: contactid },
            async: false,
            success: function (response) {
                if ($("#see_all_userfriends_allfriendssuggestions").hasClass("active") == true) {
                    GetAllFriendsList(urlParam("Contact_ID"), "0", "0", "1", "1", "20", "", "0");
                }
                else {
                    $(".friendnotification[contactid='" + contactid + "'][FeedChannelID='" + FeedChannelID + "']").removeClass("hide-im");
                    if (Action == "Delete") {
                        $(".friendnotification[contactid='" + contactid + "'][FeedChannelID='" + FeedChannelID + "']").html("Request Removed");
                        $(Button).parent().addClass("hide");
                    }
                    else {
                        $(Button).parent().addClass("hide");
                        $(".friendnotification[contactid='" + contactid + "'][FeedChannelID='" + FeedChannelID + "']").html("You are now Friends");
                    }
                }
            }
        });
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".searchAllgroups", function () {
        var Posts = $(this).attr("posts");
        var FeedChannels = $(this).attr("FeedChannels");
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        $scope.ParticipantTypeID = ParticipantTypeID;
        var Participant = $(this).attr("Participant");
        if (Participant == "Activities") {
            $("#eventlist_ondate").modal("open");
            $("#EventsByDateHeader").html("Activities");
            $("#EventsByCalendar").html("");
            $(".SearchEventsByText").attr("EventByLoginID", "0");
            $(".SearchEventsByText").attr("isCoHost", "0");
            $(".SearchEventsByText").attr("IsResponded", "0");
            $(".SearchEventsByText").attr("Past", "0");
        }
        else {
            $("#FilterGroupFriendByName").attr("posts", Posts);
            $("#FilterGroupFriendByName").attr("FeedChannels", FeedChannels);

            $("#FilterGroupFriendByName").val("");
            $("#FilterGroupFriendByName").attr("ParticipantTypeID", ParticipantTypeID);
            get_SearchGrapevine("", Posts, FeedChannels, ParticipantTypeID, "0", 1, "1", "20");
            $("#searchedAllgroupsfriends").removeClass("hide");
            $(".RecentSearchMain").addClass("hide");
        }
        CountLoad = 0;
    });
    $scope.GetLoginInfo = function () {
        $.ajax({
            type: "GET",
            url: "/workplace/GetLoginInfo",
            data: {},
            async: false,
            success: function (response) {
                LoginInfo = 1;
                $scope.LoginInfo = response;
                $("#user_FeedChannelID").val($scope.LoginInfo.loginInfo[0].FeedChannelID);
                $("#customer_applicant").val($scope.LoginInfo.loginInfo[0].ContactID);
            }
        })
    }
    function ReturnPartial(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            //async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                $(".AppendPartial[PageName='" + PageName + "']").find(".modal").each(function () {
                    //$(this).modal();
                    basicModal($(this));
                });
            }
        });
    }
    $(document).ready(function () {
        $scope.GetLoginInfo();
        GetSuggestedFriends("_SuggestedFriends");
        GetAllPendingInvitations("1", "5");
        GetAllPendingInvitations("1", "ALL");
        GetAllSuggested("", "1");
        GetAllAcceptedInvitations();
        ReturnPartial("_CustomList");
    });

    function GetSuggestedFriends(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                $("#ads-type_img").modal();
            }
        });
    }

    var SearchGrapevineResult = 0;

    function get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, ExFeedChannelParticipantTypeID, WhereOneCanPostOnly, PageNo, PageSize) {
        if (PageNo == undefined) {
            PageNo = "1";
        }
        if (PageSize == undefined) {
            PageSize = "20";
        }
        $http.get("/workplace/Getcrm_feed_search_grapevine?SearchString=" + SearchString + "&Posts=" + Posts + "&FeedChannels=" + FeedChannels + "&ParticipantTypeID=" + ParticipantTypeID + "&ExFeedChannelParticipantTypeID=" + ExFeedChannelParticipantTypeID + "&WhereOneCanPostOnly=" + WhereOneCanPostOnly + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {

            setTimeout(function () {
                SearchGrapevineResult = 1;
            }, 1000);
            if (ParticipantTypeID == "1") {
                if (PageNo == "1") {
                    $scope.SearchFriends = response.data;
                    CountLoad = 0;
                }
                else {
                    if (response.data._Feed_Channel_List.length > 0) {
                        $scope.SearchFriends._Feed_Channel_List = $scope.SearchFriends._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                    }
                }
                $scope.SearchGrapevine = "";
                $(".pageloader").removeClass("showloader");
            }
            else {
                if (PageNo == "1") {
                    $scope.SearchGrapevine = response.data;
                    CountLoad = 0;
                }
                else {
                    if (response.data._Feed_Channel_List.length > 0) {
                        $scope.SearchGrapevine._Feed_Channel_List = $scope.SearchGrapevine._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                    }
                }
                $scope.SearchFriends = "";
                refreshsuggested = 0;
                setTimeout(function () {
                    if ($("#shortvideos").hasClass("open") || $("#UploadSpinVideo").attr("UploadTo") == "Story") {
                        $(".SelectFeedChannelForActivity").attr("spin", "spin");
                        $(".Cancel").attr("spin", "spin");
                    }
                    else if ($("#golive").hasClass("open")) {
                        $(".SelectFeedChannelForActivity").attr("LiveVideo", "LiveVideo");
                        $(".Cancel").attr("LiveVideo", "LiveVideo");
                    }
                }, 1000);
                $(".pageloader").removeClass("showloader");
            }
        });
    }
    function GetAllPendingInvitations(FeedChannelParticiapantTypeID, PageNo) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllPendingInvitations",
            data: { FeedChannelParticiapantTypeID: FeedChannelParticiapantTypeID, PageNo: PageNo },
            success: function (response) {
                if (PageNo != "ALL") {
                    $("#PendingRequests").html(response);
                }
                else {
                    $("#AllPendingRequests").html(response);
                }
            }
        });
    }
    function GetAllSuggestedFriends(PageNo) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllSuggestedFriendsSlider",
            data: { PageNo: PageNo },
            success: function (response) {
                slidercount = 0;
                $(".addfriendloader").addClass("d-none");
                $(response).insertBefore(".addfriendloader");
            }
        });
    }

    var refreshsuggested = 0;
    $(window).scroll(function (e) {
        
            var windowheight = $(window).height();
            var documentheight = $(document).height();
            var scrolltop = $(window).scrollTop();
            var x = windowheight + scrolltop + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");

                if ($("input[name=GrapevineFriendstab][tabfor=CoWorkers]:checked").length > 0) {
                    var PageNo = $("#GrapevineCoWorkersstabs_Friends").attr("PageNo");


                    if (refreshsuggested == 0) {
                        PageNo = parseInt(PageNo) + 1;
                        $("#GrapevineCoWorkersstabs_Friends").attr("PageNo", PageNo);

                        refreshsuggested = 1;
                        SearchOtherFriendList("", "1", PageNo, "20", "0", "", "1", "");
                    }
                }
                else if ($("input[name=GrapevineFriendstab][tabfor=Collegemates]:checked").length > 0) {
                    var PageNo = $("#GrapevineCollegematestabs_Friends").attr("PageNo");


                    if (refreshsuggested == 0) {
                        PageNo = parseInt(PageNo) + 1;
                        $("#GrapevineCollegematestabs_Friends").attr("PageNo", PageNo);

                        refreshsuggested = 1;
                        SearchOtherFriendList("", "1", PageNo, "20", "0", "", "", "1");
                    }
                }
                else if ($("input[name=GrapevineFriendstab][tabfor=Nearby]:checked").length > 0) {
                    var PageNo = $("#GrapevineNearbytabs_Friends").attr("PageNo");


                    if (refreshsuggested == 0) {
                        PageNo = parseInt(PageNo) + 1;
                        $("#GrapevineNearbytabs_Friends").attr("PageNo", PageNo);

                        refreshsuggested = 1;
                        SearchOtherFriendList("", "1", PageNo, "20", "0", "1", "", "");
                    }
                }
                else {
                    var PageNo = $("#friends").find(".RemoveFriendDiv").last().attr("PageNo");
                    if (!PageNo) {
                        PageNo = "0";
                    }
                    PageNo = parseInt(PageNo) + 1;
                    if (refreshsuggested == 0) {
                        refreshsuggested = 1;
                        GetAllSuggested("", PageNo);
                    }
                }
            }
        
    });

    function GetAllSuggested(from, PageNo) {
        if (PageNo == NaN) {
            return;
        }
        $http.get("/workplace/GetAllSuggestedFriends?PageNo=" + PageNo).then(function mySuccess(response) {
            if (from == "HomePage") {
                if (PageNo == "1") {
                    $scope.GetAllSuggestedFriendsHomePage = response.data;
                }
                else {
                    refreshsuggested = 0;
                    $("body").removeClass("bottomloader");
                    $scope.GetAllSuggestedFriendsHomePage._SuggestedFriends = $scope.GetAllSuggestedFriendsHomePage._SuggestedFriends.concat(response.data._SuggestedFriends);
                }
                setTimeout(function () {
                    dom_pxvalue();
                }, 1000)
            }
            else {

                if (PageNo == "1") {
                    $scope.GetAllSuggestedFriends = response.data;
                }
                else {
                    refreshsuggested = 0;
                    $("body").removeClass("bottomloader");
                    $scope.GetAllSuggestedFriends._SuggestedFriends = $scope.GetAllSuggestedFriends._SuggestedFriends.concat(response.data._SuggestedFriends);
                }
            }
        });
    }

    function GetAllAcceptedInvitations() {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAcceptedFriendsPartial",
            data: {},
            success: function (response) {
                $("#AcceptedFriends").html(response);
            }
        });
    }




    $(document).on("click", ".userdetails_on_dot", function (e) {
        var contactid = $(this).attr("contactid");
        var logo = $(this).attr("logo");
        var alt_firstleter = $(this).attr("firstleter");
        var full_name = $(this).attr("full_name");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var FriendSince = $(this).attr("FriendSince");
        var ParticipantStatusID = $(this).attr("ParticipantStatusID");
        var Follwoing = $(this).attr("isFollowing");
        var IsFriend = $(this).attr("IsFriend");
        var IsBlocked = $(this).attr("IsBlocked");
        var usercontact = $("#Applicant_IDoffreinds").val();
        var username = $("#Applicant_IDoffreinds").attr("full_name");
        $("#Applicant_IDoffreinds").val(usercontact + "," + contactid);
        $("#Applicant_IDoffreinds").attr("full_name", username + "," + full_name);
        if (parseInt(Follwoing) > 0) {
            $(".user_friend_action[type='Follow']").addClass("hide");
            $(".user_friend_action[type='Unfollow']").removeClass("hide");
        }
        else {
            $(".user_friend_action[type='Follow']").removeClass("hide");
            $(".user_friend_action[type='Unfollow']").addClass("hide");
        }
        if (parseInt(IsFriend) > 0) {
            $(".user_friend_action[type='Unfriend']").removeClass("hide");
            $(".user_friend_action[type='Friend']").addClass("hide");
        }
        else {
            $(".user_friend_action[type='Unfriend']").addClass("hide");
            $(".user_friend_action[type='Friend']").removeClass("hide");

        }
        if (parseInt(IsBlocked) > 0) {
            $(".user_friend_action[type='Block']").addClass("hide");
            $(".user_friend_action[type='Unblock']").removeClass("hide");
        }
        else {
            $(".user_friend_action[type='Block']").removeClass("hide");
            $(".user_friend_action[type='Unblock']").addClass("hide");
        }
        if (parseInt(ParticipantStatusID) == 9) {
            $(".user_friend_action[type='Snooze']").addClass("hide");
            $(".user_friend_action[type='WakeUp']").removeClass("hide");
        }
        else {
            $(".user_friend_action[type='Snooze']").removeClass("hide");
            $(".user_friend_action[type='WakeUp']").addClass("hide");
        }
        $(".user_friend_since").html(FriendSince);
        $(".user_friend_name").html(full_name);
        $(".user_friend_namefr").html(full_name + "'s");
        $(".user_friend_action").attr("contactid", contactid);
        $(".user_friend_action").attr("feedchannelgroupid", contactid);
        $(".user_friend_action").attr("participantid", contactid);
        $(".user_friend_action").attr("FeedChannelID", FeedChannelID);
        $(".user_friend_action").attr("FeedChannelLogo", logo);
        $(".user_friend_action").attr("FeedChannelGroupID", contactid);
        $(".user_friend_action").attr("FeedChannelTitle", full_name);
        $(".user_friend_img").attr("src", logo);
        $(".user_friend_img").attr("alt_firstleter", alt_firstleter);
        e.stopImmediatePropagation();
    });


    $scope.main_model = {};
    $scope.Selected_SortType = 0;
    $scope.SortFriends = function (SortType) {
        var Contact_ID = $("#customer_applicant").val();
        var SortingType = $scope.main_model.FriendsSorting;
        $scope.Selected_SortType = SortType;
        if (SortingType == "All Friends") {
            SearchFriendsPartial("", "0", "1", "1", "50", SortType);
        }
        else {
            SearchFriendsPartial("", "1", "1", "1", "20", SortType);
        }
    }

    $(document).on("click", ".BlockFriend", function (e) {
        var FeedChannelGroupID = $(this).attr("FeedChannelGroupID");
        var FriendName = $(".userdetails_on_dot[contactid='" + FeedChannelGroupID + "']").attr("full_name");
        BlockMember(FeedChannelGroupID, "0", "Blocked");
        M.toast({ html: FriendName + ' Blocked' }, 1000);
        var Contact_ID = urlParam("Contact_ID");
        if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
            Contact_ID = $("#customer_applicant").val();
        }
        GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".UnFriend", function (e) {
        var FeedChannelGroupID = $(this).attr("FeedChannelGroupID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FriendName = $(".userdetails_on_dot[contactid='" + FeedChannelGroupID + "']").attr("full_name");
        RemoveMember(FeedChannelGroupID, FeedChannelID, "0");
        M.toast({ html: FriendName + ' Unfriended' }, 1000);
        var Contact_ID = urlParam("Contact_ID");
        if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
            Contact_ID = $("#customer_applicant").val();
        }
        GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".user_friend_action", function (e) {
        var FeedChannelGroupID = $(this).attr("contactid");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var type = $(this).attr("type");
        var LoggedInFeedChannelID = $("#user_FeedChannelID").val();
        var FriendName = $(".user_friend_name").html();
    
        if (type == "Block") {
            $(".FriendNameToBeBlocked").html("Block " + FeedChannelTitle);
            $(".BlockFriend").attr("FeedChannelGroupID", FeedChannelGroupID);
        }
        else if (type == "Unblock") {
            BlockMember(FeedChannelGroupID, "0", "Active");
            M.toast({ html: FriendName + ' Unblocked' }, 1000);
            var Contact_ID = urlParam("Contact_ID");
            if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
                Contact_ID = $("#customer_applicant").val();
            }
            GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        }
        else if (type == "Unfriend") {
            $(".FriendNameToBeBlocked").html("Unfriend " + FriendName);
            $(".friendnametobeunfriend").html(FriendName);
            $(".UnFriend").attr("FeedChannelGroupID", FeedChannelGroupID);
            $(".UnFriend").attr("FeedChannelID", FeedChannelID);
        }
        else if (type == "Unfollow") {
            Follow_Friend(FeedChannelID, "0");
            M.toast({ html: FriendName + ' Unfollowed' }, 1000);
            var Contact_ID = urlParam("Contact_ID");
            if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
                Contact_ID = $("#customer_applicant").val();
            }
            GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        }
        else if (type == "Follow") {
            Follow_Friend(FeedChannelID, "1");
            M.toast({ html: FriendName + ' Followed' }, 1000);
            var Contact_ID = urlParam("Contact_ID");
            if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
                Contact_ID = $("#customer_applicant").val();
            }
            GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        }
        else if (type == "Snooze") {
            SnoozeFriend(LoggedInFeedChannelID, FeedChannelID);
            var Contact_ID = urlParam("Contact_ID");
            if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
                Contact_ID = $("#customer_applicant").val();
            }
            GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        }
        else if (type == "WakeUp") {
            SnoozeFriend(LoggedInFeedChannelID, FeedChannelID, $(".FeedByFeedChannelTitle").html().trim());
            var Contact_ID = urlParam("Contact_ID");
            if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
                Contact_ID = $("#customer_applicant").val();
            }
            GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        }
        e.stopImmediatePropagation();
    });

    function GetAllFriendsList(contactid, Mutual, Recent, Suggestion, PageID, PageSize, SearchString, SortOption) {
        var ssn = $("#customer_applicant").val();
        if (SearchString == undefined) {
            SearchString = "";
        }
        $http.get("/workplace/GetAllFriendsList?LoginID=" + ssn + "&FriendID=" + contactid + "&FriendFeedChannelID=0&Mutual=" + Mutual + "&Recent=" + Recent
            + "&Suggestion=" + Suggestion + "&SearchString=" + SearchString + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SortOption=" + SortOption).then(function mySuccess(response) {
                if (PageID == "1") {
                    $scope.GetAllFriendsList = response.data;
                    CountLoad = 0;
                }
                else {
                    refreshsuggested = 0;
                    $scope.GetAllFriendsList.PageID = response.data.PageID
                    $scope.GetAllFriendsList._User_Friends_List = $scope.GetAllFriendsList._User_Friends_List.concat(response.data._User_Friends_List);
                }
                $scope.Mode = "";
                if (contactid == ssn) {
                    $scope.Mode = "Edit";
                }
                else {
                    $scope.Mode = "Display";
                }
                setTimeout(function () {
                    $(".tabs").tabs();
                }, 3000);

            });
    }
    function SnoozeFriend(FeedChannelID, FriendFeedChannelID, FeedChannelTitle) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Snooze_friend",
            data: { FeedChannelID: FeedChannelID, FriendFeedChannelID: FriendFeedChannelID },
            async: false,
            success: function (response) {
                M.toast({ html: "You snoozed " + FeedChannelTitle + " for 30 days." }, 1000);
            }
        });
    }
    $(document).on("click", ".TakeABreak", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FriendFeedChannelID = $(this).attr("feedChannelID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        SnoozeFriend(FeedChannelID, FriendFeedChannelID, FeedChannelTitle);
    });
    function Follow_Friend(FriendFeedChannelID, FollowFlag) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Follow_Friend",
            data: { FriendFeedChannelID: FriendFeedChannelID, FollowFlag: FollowFlag },
            async: false,
            success: function (response) {
            }
        })
    }
    function RemoveMember(ContactID, FeedChannelID, FeedTypeID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Remove_friend",
            data: { FeedChannelID: FeedChannelID, ContactID: ContactID, FeedTypeID: FeedTypeID },
            async: false,
            success: function (response) {
                SearchFriendsPartial("", "0", FeedChannelID, "1", "50");
            }
        });
    }
    $(document).on("click", ".Unfrienduser", function () {
        var FeedChannelID = $(this).attr("feedchannelid");
        var feedchannelgroupid = $(this).attr("feedchannelgroupid");
        UnfriendMember(feedchannelgroupid, FeedChannelID);
        $(this).remove();
        $("#userproption").modal("close");
    })
    function UnfriendMember(ContactID, FeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_unfriend",
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                GetUser_Profile_Detail(ContactID, FeedChannelID);
            }
        });
    }

    function GetUser_Profile_Detail(ContactID, FeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetUser_Profile_Detail",
            data: { Contact_ID: ContactID, FeedChannelID: FeedChannelID },
            success: function (response) {
                var result = $compile(response)($scope);
                $("#ProfileSection").html(result);
                User_Profile_Friends(ContactID);
                setTimeout(function () {
                    columnergrid()
                }, 1000)
            }
        })
    }
    function BlockMember(ContactID, FeedChannelID, Status_Type) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Block_friend",
            data: { FeedChannelID: FeedChannelID, ContactID: ContactID, Status_Type: Status_Type },
            async: false,
            success: function (response) {
                SearchFriendsPartial("", "0", FeedChannelID, "1", "50");
            }
        });
    }
    $(document).on("click", ".BlockChatUser", function () {
        var LoginAdminRole = $scope.GroupAdminMembers.LoginAdminRole;
        var loginid = $("#customer_applicant").val();
        var ContactID = $(".msgselected").parent().parent().attr("feedbycontactid");
        var FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
        var participanttypeid = $("#SendMessage").attr("participanttypeid");
        if ((participanttypeid == "1" || LoginAdminRole == "1") && ContactID != loginid) {
            BlockMember(ContactID, FeedChannelID, "Blocked");
            M.toast({ html: "Member Blocked" }, 1000);
            $(".userchatheader").css("display", "flex");
            $(".msgeditheader").css("display", "none");
            $(".chatmessage .msg").removeClass("msgselected");
            $(".chatmessage .msg").find(".msgselectshadow").remove();
        }
        else {
            M.toast({ html: "You can't block the user" }, 1000);
        }
    });

    $scope.GetBirthdayList = function (tabfor) {
        if (tabfor == "Birthdays") {
            var PageID = "1";
            GetBirthdaysList("", PageID);
            setTimeout(function () {
                $("body").addClass("bottomloader");
            }, 1000)
        }


    }

    $scope.GetAllBirthdayList = function () {

        var PageID = "1";
        GetBirthdaysList("AllBirthdays", PageID);
        setTimeout(function () {
            $("#AllBirthdayslist_page").addClass("bottomloader");
        }, 1000)


    }
    $("#AllBirthdayslist_page").scroll(function (e) {
        if ($("#AllBirthdayslist_page").hasClass("open")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find("#AllBirthdayslistpagescroll").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("#AllBirthdayslist_page").addClass("bottomloader");
                var PageNo = $("#AllBirthdayslist_page").attr("pageno");
                PageNo = parseInt(PageNo) + 1;
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    GetBirthdaysList("AllBirthdays", PageNo);
                }
            }
        }
    });

    $scope.PostOnTimeLineForBirthday = function (FeedChannelID, Title) {

        var Trigger = "birthday";

        //var Title = $(this).attr("Title");
        //var FeedChannelID = $(this).attr("ByFeedChnnelID");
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


    };


    function GetBirthdaysList(Type, PageID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_Birthdays?LoginFeedChannelID=" + LoginFeedChannelID + "&PageID=" + PageID).then(function mySuccess(response) {
            if (Type == "AllBirthdays") {
                $("#AllBirthdayslist_page").attr("pageno", PageID);
                if (PageID == "1") {
                    $scope.AllBirthdaysList = JSON.parse(response.data.ActionResult.result);
                }
                else {
                    refreshsuggested = 0;
                    $scope.AllBirthdaysList = $scope.AllBirthdaysList.concat(JSON.parse(response.data.ActionResult.result));
                    //$scope.AllBirthdaysList = JSON.parse(response.data.ActionResult.result);
                }

                setTimeout(function () {
                    $("#AllBirthdayslist_page").removeClass("bottomloader");
                }, 1000)
            }
            else {
                $scope.BirthdaysList = JSON.parse(response.data.ActionResult.result);

                setTimeout(function () {
                    $("body").removeClass("bottomloader");
                }, 1000)
            }



        });
    }
});