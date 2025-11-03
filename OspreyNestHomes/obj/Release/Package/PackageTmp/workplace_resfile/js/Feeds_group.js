var Is_pageLoaded = false;
function pageLoaded() {
    Is_pageLoaded = true;
}

var chatMessageChannel = "";
var SelectedCohosts = [];
var RecipientsMembers = [];
var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var pubnub_FeedChannelID = "";
var pubnub = "";
var input = "";
var box = "";
var today = new Date();
var full_month = ["January", "Feburary", "March",
    "April", "May", "June",
    "July", "August", "September",
    "October", "November", "December"];
Date.prototype.toShortFormat = function () {



    var day = this.getDate();
    var month_index = this.getMonth();
    var year = this.getFullYear();

    return "" + day + "-" + month[month_index] + "-" + year;
}

function formatAMPM(date) {
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    minutes = minutes < 10 ? '0' + minutes : minutes;
    var strTime = hours + ':' + minutes + ' ' + ampm;
    return strTime;
}
//var app = angular.module("WorkTeams", []);
var app = angular.module("WorkTeams", ['angular.filter']).config([
    '$compileProvider',
    function ($compileProvider) {
        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|chrome-extension|intent):/);
        // Angular before v1.2 uses $compileProvider.urlSanitizationWhitelist(...)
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
app.controller("Feed_Group", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {

    var FeedLoad = 0;
    function LoadAllPartials() {
        GetColorcode();
        FeedPopUps();
        LoadChat_Message_Partial();
        //NearByPlacePopup();
        ////ActivityChecklist_Partial();
        ReturnPartial("_GroupMembersDetails");
        ReturnPartial("_GrapevineLive");
        ReturnPartial("_Channels");
        ReturnPartial("_EventNew");
        SavedItems();
        ActivityPagePopUps();
        var GroupLat = $($(".GroupLocationAnchor")[0]).attr("Latitude");
        var GroupLong = $($(".GroupLocationAnchor")[0]).attr("Longitude");
        if (GroupLat != "" && GroupLat != undefined) {
            initializeMap(GroupLat, GroupLong);
        }
        FileProgressBar();

    }
    function ActivityPagePopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/ActivityPagePopUps",
            data: {},
            async: false,
            success: function (response) {
                response = $compile(response)($scope);
                $("#ActivityPagePopUps").html(response);
                background_img();
                dom_pxvalue();
                screenlavel();
                $("#ActivityPagePopUps").find(".modal").each(function () {
                    //$(this).modal();
                    basicModal($(this));
                })
            }
        });
    }
    crm_get_feedchannel_tabs(urlParam("FeedChannelID"));

    function NearByPlacePopup() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/NearByPlacePopup",
            success: function (response) {
                response = $compile(response)($scope);
                $("#FeedGroupSection").append(response);
            }
        });
    }
    function FileProgressBar() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/FileProgressBar",
            success: function (response) {
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);
                $("#filedownload_progress").modal();
            }
        });
    }

    var IsFeedPopupLoaded = false;
    function FeedPopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/FeedPopUps",
            data: {},
            success: function (response) {
                response = $compile(response)($scope);
                $("#FeedPopup").append(response);
                var Length = $("#FeedPopup").find(".modal").length;
                $("#FeedPopup").find(".modal").each(function (i) {
                    //$(this).modal();
                    basicModal($(this));
                    if (i == Length - 1) {
                        IsFeedPopupLoaded = true;
                    }
                });
                ReturnPartial("_WatchVideos");
                ActivityChecklist_Partial();

                //scroll_feedpost();
            }
        });
    }
    function SavedItems() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/SavedItems",
            success: function (response) {
                response = $compile(response)($scope);
                $("#SavedItems").html(response);
                basicModal($("#SavedItems").find(".modal"));
            }
        });
    }


    function ReturnPartial(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                setTimeout(function () {
                    basicModal($(".AppendPartial[PageName='" + PageName + "']").find(".modal"));
                    $(".tabs").tabs();
                }, 1000);
            }
        });
    }
    function LoadChat_Message_Partial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetMessagePartial",
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Chat_Message_Partial").html(result);
                $("#Chat_Message_Partial").find(".modal").each(function () {
                    //$(this).modal();
                    basicModal($(this));
                })
            }
        })
    }
    function ActivityChecklist_Partial() {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: "_ActivityDocuments" },
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#ActivityChecklistDiv").html(result);
                $("#ActivityChecklistDiv").find(".modal").each(function () {
                    //$(this).modal();
                    basicModal($(this));
                })
                $("#CheckListDiv").addClass("hide");
            }
        })
    }
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        var GoogleApiKey = $("#GoogleApiKey").val();
        script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000";
        script.type = "text/javascript";
        document.getElementsByTagName("head")[0].appendChild(script);

    }

    $(document).ready(function () {
        setTimeout(function run() {
            if (Is_pageLoaded) {
                LoadAllPartials();
            }

            else {
                setTimeout(run, 100);
            }
        }, 100);
    });
    $(document).on("click", ".BindSettingAndMap", function () {
        var _GroupSettings = $scope.GroupAdminMembers._GroupSettings;
        var _GroupAdminMembers = $scope.GroupAdminMembers;

        if (_GroupSettings.length > 0) {
            FeedChannelcolor = _GroupSettings[0].feedchannelcolour;
            MemberApproval = _GroupSettings[0].memberapproval;
            if (MemberApproval == false) { MemberApproval = "0"; }
            if (MemberApproval == true) { MemberApproval = "1"; }
            MemberApprovedBy = _GroupSettings[0].memberapprovalby;
            if (MemberApprovedBy != null && MemberApprovedBy != "undefined") {

                $("input[name=memberapproval][value=" + MemberApprovedBy + "]").attr('checked', 'checked');
            }
            AutoJoinLocation = _GroupSettings[0].autojoinlocation;
            if (AutoJoinLocation == false) { AutoJoinLocation = "0"; }
            if (AutoJoinLocation == true) {
                AutoJoinLocation = "1";
                $(".AutoJoinLocationcheckbox:checkbox").prop("checked", true);
            }
            LocationPlaceID = _GroupSettings[0].locationplaceid;

            PlaceID = _GroupSettings[0].placeid;
            $("#GroupMemberAppLocation").attr("Place_ID", PlaceID);
            AutoJoinMemberFriends = _GroupSettings[0].autojoinmemberfriends;
            if (AutoJoinMemberFriends == false) { AutoJoinMemberFriends = "0"; }
            if (AutoJoinMemberFriends == true) {
                AutoJoinMemberFriends = "1";
                $(".AutoJoinMemberFriendscheckbox:checkbox").prop("checked", true);
            }
            AutoJoinExistingFacebookMembers = _GroupSettings[0].autojoinexistingfacebookmembers;
            if (AutoJoinExistingFacebookMembers == false) { AutoJoinExistingFacebookMembers = "0"; }
            if (AutoJoinExistingFacebookMembers == true) {
                AutoJoinExistingFacebookMembers = "1";
                $(".AutoJoinDatecheckbox:checkbox").prop("checked", true);
            }
            MembershipAge = _GroupSettings[0].membership_ages;
            if (MembershipAge != null && MembershipAge != "undefined") {
                $("input[name=MembershipAge][value=" + MembershipAge + "]").prop("checked", true);
            }



            CreateChatBy = _GroupSettings[0].createchatby;
            if (CreateChatBy != null && CreateChatBy != "undefined") {
                $("input[name=Discussion_Who_can_create_chats_radio][value=" + CreateChatBy + "]").prop("checked", true);
            }

            SortPost = _GroupSettings[0].sortpost;
            if (SortPost != null && SortPost != "undefined") {
                $("input[name=Discussion_Sort_posts][value=" + SortPost + "]").prop("checked", true);
                $scope.SortPostsText = $("input[name=Discussion_Sort_posts]:checked").attr("SortPosts");
            }

            SortComments = _GroupSettings[0].sortcomments;
            if (SortComments != null && SortComments != "undefined") {
                $("input[name=Discussion_Sort_comments][value=" + SortComments + "]").prop("checked", true);
                $scope.SortCommentsText = $("input[name=Discussion_Sort_comments]:checked").attr("SortComments");
            }

            // = _GroupAdminMembers.visible;
            Visible = _GroupAdminMembers.visible ? 1 : 0; 
            if (Visible != null && Visible != "undefined") {
                $("input[name=hide_group_radio][value=" + Visible +"]").prop("checked", true);
            }

            

            ApproveEdit = _GroupSettings[0].approveedit;
            if (ApproveEdit != null && ApproveEdit != "undefined") {
                $("input[name=Discussion_Approve_edits][value=" + ApproveEdit + "]").prop("checked", true);
                $scope.Approve_edits = $("input[name=Discussion_Approve_edits]:checked").attr("ApproveEdits");
            }



            SpamPosts = _GroupSettings[0].spamposts;
            if (SpamPosts == false) {
                $("input[name=SpamPosts]").prop("checked", SpamPosts);
                SpamPosts = "0";
            }
            if (SpamPosts == true) {
                $("input[name=SpamPosts]").prop("checked", SpamPosts);
                SpamPosts = "1";
            }

            SpamComments = _GroupSettings[0].spamcomments;
            if (SpamComments == false) {
                $("input[name=SpamComments]").prop("checked", SpamComments);
                SpamComments = "0";
            }
            if (SpamComments == true) {
                $("input[name=SpamComments]").prop("checked", SpamComments);
                SpamComments = "1";
            }






            PagesJoining = _GroupSettings[0].pagesjoining;
            if (PagesJoining == false) { PagesJoining = "0"; }
            if (PagesJoining == true) { PagesJoining = "1"; }
            if (PagesJoining != null && PagesJoining != "undefined") {
                $("input[name=PagesJoining][value=" + PagesJoining + "]").attr('checked', 'checked');
            }
            feedby = _GroupSettings[0].feedby;
            if (feedby != null && feedby != "undefined") {
                $("input[name=CanPost][value=" + feedby + "]").attr('checked', 'checked');
            }
            FeedApproval = _GroupSettings[0].feedapproval;
            if (FeedApproval == false) { FeedApproval = "0"; }
            if (FeedApproval == true) { FeedApproval = "1"; }
            if (FeedApproval != null && FeedApproval != "undefined") {
                $("input[name=post_approval][value=" + FeedApproval + "]").attr('checked', 'checked');
            }
            Edit_InfoSetting = _GroupSettings[0].editinfo;
            if (Edit_InfoSetting == false) { Edit_InfoSetting = "0"; }
            if (Edit_InfoSetting == true) { Edit_InfoSetting = "1"; }
            if (Edit_InfoSetting != null && Edit_InfoSetting != "undefined") {
                $("input[name=Edit_Info][value=" + Edit_InfoSetting + "]").attr('checked', 'checked');
            }
            PostTopics = _GroupSettings[0].posttopics;
            if (PostTopics != null && PostTopics != "undefined") {
                $("input[name=post_topics][value=" + PostTopics + "]").attr('checked', 'checked');
            }
            WatchParty = _GroupSettings[0].watchparty;
            if (WatchParty == false) { WatchParty = "0"; }
            if (WatchParty == true) { WatchParty = "1"; }
            if (WatchParty == "1") {
                $("input[name=WatchPartyRadioBtn]").prop("disabled", false);
                $("#WatchPartyLever:checkbox").prop("checked", true);
            }
            if (WatchParty == "0") {
                $("input[name=WatchPartyRadioBtn]").prop("disabled", true);
                $("#WatchPartyLever:checkbox").prop("checked", false);
            }
            WatchPartyBy = _GroupSettings[0].watchpartyby;
            if (WatchPartyBy != null && WatchPartyBy != "undefined") {
                $("input[name=WatchPartyRadioBtn][value=" + WatchPartyBy + "]").attr('checked', 'checked');
            }
            if (_GroupSettings[0].lng != "" && _GroupSettings[0].lng != "0") {
                initializeMap(_GroupSettings[0].lat, _GroupSettings[0].lng);
            }

            $scope.GetGroupBadges();

        }
    });
    $scope.urlParam = function (name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
    var FeedChannelcolor = "";
    var MemberApprovedBy = "";
    var MemberApproval = "0";
    if (MemberApprovedBy == "1" || MemberApprovedBy == "2") {
        MemberApproval = "1";
    }
    var EditInfo = "";
    var PagesJoining = "";
    var feedby = "";
    var FeedApproval = "";
    var ApproveEdit = "";
    var CreateChatBy = "";
    var SortPost = "";
    var SortComments = "";
    var SpamPosts = "0";
    var SpamComments = "0";
    var PlaceID = "";
    var PostTopics = "";
    var Edit_InfoSetting = "";
    var Visible = "";
    var WatchParty = "";
    var WatchPartyBy = "";
    var MembershipAge = "";
    var AutoJoinMemberFriends = "";
    var AutoJoinExistingFacebookMembers = "";
    var AutoJoinLocation = "";
    var CommunityGroupID = "";
    var LocationFeedID = "";
    var LocationPlaceID = "";
    var AutoJoinGrapevineMembers = "";
    var NotificationPurposeID = "";
    var FeedChannelNotificationScopeID = "";
    //GetFeedChannelUploadedPhotos(urlParam("FeedChannelID"));
    //crm_get_feed_groups("7", "Your Groups", "0");
    $scope.Get_crm_get_FeedGroupSettings = function (FeedChannelParticipantGroupID) {
        
        $http.get("/workplace/Get_crm_get_FeedGroupSettings?FeedChannelParticipantGroupID=" + FeedChannelParticipantGroupID).then(function mySuccess(response) {
            $scope.GroupAdminMembers._GroupLocation = $.parseJSON(response.data.ActionResult.result).table;
            $scope.GroupAdminMembers._GroupSettingsNotifications = $.parseJSON(response.data.ActionResult.result).table6;
            $("#CommunityGroupID").attr("CommunityGroupID", $scope.GroupAdminMembers._GroupLocation[0].communitygroupid);
            $("#CommunityGroupName").attr("CommunityGroupName", $scope.GroupAdminMembers._GroupLocation[0].communitygroupname);
            $("#CommunityGroupDescription").attr("CommunityGroupDescription", $scope.GroupAdminMembers._GroupLocation[0].communitygroupdescription);
            $("#CommunityGroupTypeID").attr("CommunityGroupTypeID", $scope.GroupAdminMembers._GroupLocation[0].communitygrouptypeid);

            CommunityGroupID = $("#CommunityGroupID").attr("CommunityGroupID");

            $.each($scope.GroupAdminMembers._GroupSettingsNotifications, function (i) {
                NotificationPurposeID = $scope.GroupAdminMembers._GroupSettingsNotifications[i].notificationpurposeid;
                FeedChannelNotificationScopeID = $scope.GroupAdminMembers._GroupSettingsNotifications[i].feedchannelnotificationscopeid;
                if (NotificationPurposeID == "1") {
                    if (FeedChannelNotificationScopeID != null || FeedChannelNotificationScopeID == "undefined") {
                        $("input[name=InAppNotification][value=" + FeedChannelNotificationScopeID + "]").attr('checked', 'checked');
                    }
                }
                if (NotificationPurposeID == "3") {
                    if (FeedChannelNotificationScopeID != null || FeedChannelNotificationScopeID == "undefined") {
                        $("input[name=Memberpush_notification][value=" + FeedChannelNotificationScopeID + "]").attr('checked', 'checked');
                    }
                }
                if (NotificationPurposeID == "2") {
                    if (FeedChannelNotificationScopeID != null || FeedChannelNotificationScopeID == "undefined") {
                        $("input[name=MemberReqNotification][value=" + FeedChannelNotificationScopeID + "]").attr('checked', 'checked');
                    }
                }

            })
        })
    }

    $scope.GetGroupAdminMembers = function () {
        $http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + $scope.urlParam('FeedChannelID') + "&PageNo=1&PageSize=10&OthersFlag=1").then(function mySuccess(response) {
            //$scope.GroupAdminMembers = response.data;
            $scope.GroupFeedChannelID = $scope.urlParam('FeedChannelID');
            $scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);
            $scope.GroupAdminMembers1 = response.data;
            $scope.GroupAdminMembers = $scope.GroupRecord.table[0];
            $scope.GroupAdminMembers._GroupAdminMembers = $scope.GroupRecord.table1;


            $scope.GroupAdminMembers._GroupMembers = $scope.GroupRecord.table2;
            $scope.GroupAdminMembers._crm_FeedLocation = $scope.GroupRecord.table3[0];
            $scope.GroupAdminMembers._GroupQuestions = $scope.GroupRecord.table4;
            $scope.GroupAdminMembers._GroupRules = $scope.GroupRecord.table5;

            $scope.GroupAdminMembers._GroupSettings = $scope.GroupRecord.table7;


            $scope.GroupAdminMembers1 = $scope.GroupRecord.table[0];
            $scope.GroupAdminMembers1._GroupAdminMembers = $scope.GroupRecord.table1;

            $scope.GroupAdminMembers1._GroupMembers = $scope.GroupRecord.table2;
            $scope.GroupAdminMembers1._crm_FeedLocation = $scope.GroupRecord.table3[0];
            $scope.GroupAdminMembers1._GroupQuestions = $scope.GroupRecord.table4;
            $scope.GroupAdminMembers1._GroupRules = $scope.GroupRecord.table5;

            $scope.GroupAdminMembers1._GroupSettings = $scope.GroupRecord.table7;
            //$scope.GroupAdminMembers._Privacy = $scope.GroupRecord.table5;
            //$scope.GroupAdminMembers._GroupLocation { get; set; }
            //$scope.GroupAdminMembers._GroupSettingsNotifications { get; set; }

            //for (var i = 0; i < $scope.GroupAdminMembers._GroupQuestions.length; i++) {
            //    var Questions = $scope.GroupAdminMembers._GroupQuestions[i].ReplyChoiceList.split("~");
            //}

            if ($scope.GroupAdminMembers.feedchannelprivacytype == "Public Group") {
                $("input[name=privacy][value=5]").attr("checked", "checked");
            }
            if ($scope.GroupAdminMembers.feedchannelprivacytype == "Private Group") {
                $("input[name=privacy][value=6]").attr("checked", "checked");
            }
            if ($scope.GroupAdminMembers.isfollow == "1") {
                $("#Following").addClass("active");
            }
            if ($scope.GroupAdminMembers.ispinned == "1") {
                $("#PinGroup").addClass("active");
            }
            EditInfo = $scope.GroupAdminMembers.editinfo;
            if (EditInfo == "true") {
                EditInfo = "1";
            }
            else {
                EditInfo = "0";
            }
            Visible = $scope.GroupAdminMembers.visible;
            if (Visible == false) { Visible = 0; }
            if (Visible == true) { Visible = 1; }
            if (Visible == 1) {
                $("input[name=hide_group][value=" + Visible + "]").attr("checked", "checked");
            }
            if (Visible == 0) {
                $("input[name=hide_group][value=" + Visible + "]").attr("checked", "checked");
            }

            //group setting database data start ...
            //$scope.Get_crm_get_FeedGroupSettings($scope.GroupAdminMembers.feedchannelparticipantgroupid);
            //if (response.data._GroupLocation.length > 0) {
            //    $("#CommunityGroupID").attr("CommunityGroupID", response.data._GroupLocation[0].CommunityGroupID);
            //    $("#CommunityGroupName").attr("CommunityGroupName", response.data._GroupLocation[0].CommunityGroupName);
            //    $("#CommunityGroupDescription").attr("CommunityGroupDescription", response.data._GroupLocation[0].CommunityGroupDescription);
            //    $("#CommunityGroupTypeID").attr("CommunityGroupTypeID", response.data._GroupLocation[0].CommunityGroupTypeID);

            //    CommunityGroupID = $("#CommunityGroupID").attr("CommunityGroupID");
            //}
            if (FeedLoad == 0) {
                FeedLoad = 1;
                GetAllFeedsSearch("");

            }
            //var _GroupSettings = $scope.GroupAdminMembers._GroupSettings;


            //if (response.data._GroupSettingsNotifications.length > 0) {
            //    $.each(response.data._GroupSettingsNotifications, function (i) {
            //        NotificationPurposeID = response.data._GroupSettingsNotifications[i].NotificationPurposeID;
            //        FeedChannelNotificationScopeID = response.data._GroupSettingsNotifications[i].FeedChannelNotificationScopeID;
            //        if (NotificationPurposeID == "1") {
            //            if (FeedChannelNotificationScopeID != null || FeedChannelNotificationScopeID == "undefined") {
            //                $("input[name=InAppNotification][value=" + FeedChannelNotificationScopeID + "]").attr('checked', 'checked');
            //            }
            //        }
            //        if (NotificationPurposeID == "3") {
            //            if (FeedChannelNotificationScopeID != null || FeedChannelNotificationScopeID == "undefined") {
            //                $("input[name=Memberpush_notification][value=" + FeedChannelNotificationScopeID + "]").attr('checked', 'checked');
            //            }
            //        }
            //        if (NotificationPurposeID == "2") {
            //            if (FeedChannelNotificationScopeID != null || FeedChannelNotificationScopeID == "undefined") {
            //                $("input[name=MemberReqNotification][value=" + FeedChannelNotificationScopeID + "]").attr('checked', 'checked');
            //            }
            //        }
            //    })
            //}


            //group setting database data end...
        });
    }
    // $scope.GetGroupMembersDetailsTab();
    $scope.GetGroupAdminMembers();
    crm_insert_feed_community_group_new_member_settings("get", urlParam("FeedChannelID"), "", "", "", "", "")
    loadGoogleChartsAPI();
    $scope.GetLoginInfo = function () {
        $.ajax({
            type: "GET",
            url: "/workplace/GetLoginInfo",
            data: {},
            async: false,
            success: function (response) {
                LoginInfo = 1;
                $scope.LoginInfo = response;

                $("#login_img").attr("src", $scope.LoginInfo.loginInfo[0].image);
                $("#login_img").attr("alt_firstleter", $scope.LoginInfo.loginInfo[0].name.trim().substring(0, 1))

                $rootScope.CDN_PATH = $scope.LoginInfo.loginInfo[0].CDN_ROOT_PATH;
                $rootScope.ffmpegpath = $scope.LoginInfo.loginInfo[0].ffmpegpath;

            }
        });

    }
    $scope.GetLoginInfo();

    function crm_get_feedchannel_tabs(FeedChannelID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feedchannel_tabs?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.Feedchannel_Tabs = response.data;
        });
    }

    function BindJsForHold() {
        $("[background-img]").each(function () {
            var address_img = $(this).attr("background-img");
            $(this).css("background", "url(" + address_img + ")");
        });
        $(function () {
            $(".chatmessage .msg").bind("taphold", tapholdHandler);

            function tapholdHandler(event) {
                $(this).removeClass("msgtouch");
                $(this).find(".msgtouchshadow").remove();

                $(this).addClass("msgselected")
                if ($(this).find(".msgselectshadow").length < 1) {
                    var Starmsg = $(this).attr("starmsg");
                    if (Starmsg == "1") {
                        $(".StarredMessage").attr("unstared");
                    }
                    else {
                        $(".StarredMessage").removeAttr("unstared");
                    }
                    $(this).append("<div class='msgselectshadow'></div>")
                }

                var lengthselectedmsg = $(this).parent().find(".msgselected").length;
                if (lengthselectedmsg > 0) {
                    $(".userchatheader").css("display", "none");
                    $(".msgeditheader").css("display", "flex");
                    $(".msgselectcount").text(lengthselectedmsg)
                }
                else if (lengthselectedmsg < 1) {


                    $(".userchatheader").css("display", "flex");
                    $(".msgeditheader").css("display", "none");
                }

                if (lengthselectedmsg > 1) {
                    $(".msgdotoptionbtn ,.msgreplybtn").hide()
                    $(".msgcopybtn").show();
                }
                else if (lengthselectedmsg < 2) {
                    $(".msgdotoptionbtn ,.msgreplybtn").show()
                    $(".msgcopybtn").hide();
                }

            }
        });
    }
    function GetFeedBy() {
        $http.get("/workplace/GetFeedBy").then(function mySuccess(response) {
            $scope.FeedByList = response.data;
        });
    }
    $(document).on("click", ".GetGroupTabRecord", function (e) {
        var TabName = $(this).attr("TabName");
        if (TabName == "posts") {
            var BindCount = 0;
            if (BindCount == 0) {
                GetFeedBy();
                BindCount = 1;
            }
            $("#feed").modal("open");
        }
        else if (TabName == "announcements") {
            $("#Announcements_tab").modal("open");
            GetAllFeedsAnnouncements();
        }
        else if (TabName == "photos") {
            $("#upload_photo_tab").modal("open");
            var FeedChannelID = urlParam("FeedChannelID");
            GetAllAlbums("0", "", "2", "", FeedChannelID, "1", "1", "20", "", "0");
            //GetAllDocumentsOfGroup();
        }
        else if (TabName == "album") {
            $("#upload_albums_tab").modal("open");
            var FeedChannelID = urlParam("FeedChannelID");
            GetAllAlbums("0", "", "1", "", FeedChannelID, "1", "1", "10", "", "0");
        }
        else if (TabName == "audio") {
            $("#SinglePageAudio").modal("open");
            var UserFeedChannelID = $("#user_FeedChannelID").val();
            var FeedChannelID = "100310";
            GetDetailVedio(UserFeedChannelID, FeedChannelID, "13", "1", "1", "1");
            GetDetailVedio(UserFeedChannelID, FeedChannelID, "13", "2", "1", "5");
            GetDetailVedio(UserFeedChannelID, FeedChannelID, "13", "3", "1", "5");
            GetAlbumsDetail("0", "0", "1", "", FeedChannelID, "4", "1", "5");
        }
        else if (TabName == "videos") {
            $("#SinglePageVideo").modal("open");
            var UserFeedChannelID = $("#user_FeedChannelID").val();
            var FeedChannelID = "100172";
            GetDetailVedio(UserFeedChannelID, FeedChannelID, "6", "1", "1", "1");

            GetDetailVedio(UserFeedChannelID, FeedChannelID, "6", "2", "1", "5");

            GetDetailVedio(UserFeedChannelID, FeedChannelID, "6", "3", "1", "5");
            GetAlbumsDetail("0", "0", "1", "", FeedChannelID, "6", "1", "2");
        }
        else if (TabName == "files") {
            $("#upload_file_tab").modal("open");
            //$rootScope.GetAllCheckList();
            //GetAllDocumentsOfGroup();
        }
        else if (TabName == "events") {
            $("#GroupEventList_page").modal("open");
            GetAllActivities("1", "3");
        }
        else if (TabName == "watch party") {

        }
        else if (TabName == "pre-sales") {

            var projectid = $scope.GroupAdminMembers.projectid;
            $('.gravine_browser').show();
            $("iframe[name=gravine_browser]").attr("src", "/OxyzenCRM/LeadIndex?From=WorkTeam&ProjectID=" + projectid);
            $("body").css("overflow", "hidden");

            document.getElementById('gravine_browser_iframe').onload = function () {
                $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");
                //alert("Url Loaded");

                $(backtohomefromiframe).click(function () {
                    $('.gravine_browser').hide();
                })
            };
            //$("#workteam_presales").modal("open");
        }
        else if (TabName == "chats") {
            $("#teammessages").modal("open");
            var FeedChannelLogo = $scope.GroupAdminMembers.logo;
            var FeedChannelGroupID = $scope.GroupAdminMembers.feedchannelparticipantgroupid;
            var FeedChannelTitle = $scope.GroupAdminMembers.title;
            MessageGrapevine(FeedChannelLogo, FeedChannelGroupID, "", FeedChannelTitle);
        }
        else if (TabName == "learning") {
            $("#upload_file_tab_info").modal("open");
            GetFeedInfoDocument();
        }
        //e.stopImmediatePropagation();
    });
    var MusicLoad = 0;
    function GetDetailVedio(LoginFeedChannelID, FeedChannelID, FeedObjectTypeID, SortOn, PageID, PageSize) {
        $http.get("/workplace/crm_feed_get_popular_objects?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&SortOn=" + SortOn + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            if (FeedObjectTypeID == "13") {
                if (SortOn == "1") {
                    $scope.MostPopularAudio = response.data;
                }
                else if (SortOn == "2") {
                    MusicLoad = 0;
                    $scope.AudioTabPageID = PageID;
                    $scope.LatestAudio = response.data;
                    $scope.AllAudio = response.data;
                }
                else if (SortOn == "3") {
                    $scope.MostViewedAudio = response.data;
                }
            }
            else {
                if (SortOn == "1") {
                    $scope.MostPopularVedio = response.data;
                }
                else if (SortOn == "2") {
                    $scope.VideoTabPageID = PageID;
                    $scope.LatestVedio = response.data;
                    $scope.AllVedio = response.data;
                }
                else if (SortOn == "3") {
                    $scope.MostViewedVedio = response.data;
                }
            }
            //if (SortOn == "4") {
            //    $scope.AlbumVedio = response.data;
            //}
            CountLoad = 0;
            setTimeout(function () { dom_pxvalue(); }, 500);
        });
    }
    function GetDetailVedioConcat(LoginFeedChannelID, FeedChannelID, FeedObjectTypeID, SortOn, PageID, PageSize, Type) {
        if (PageID == undefined || PageID == "NaN" || PageID == NaN || PageID == "") {
            PageID = "1";
        }
        $http.get("/workplace/crm_feed_get_popular_objects?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&SortOn=" + SortOn + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            if (FeedObjectTypeID == "13") {
                if (SortOn == "1") {
                    $scope.MostPopularAudio._VedioFeeds = $scope.MostPopularAudio._VedioFeeds.concat(response.data._VedioFeeds);
                }
                else if (SortOn == "2") {
                    MusicLoad = 0;
                    $scope.AudioTabPageID = PageID;
                    if (Type == "Scroll") {
                        $scope.AllAudio._VedioFeeds = $scope.AllAudio._VedioFeeds.concat(response.data._VedioFeeds);
                    }
                    else {
                        $scope.LatestAudio._VedioFeeds = $scope.LatestAudio._VedioFeeds.concat(response.data._VedioFeeds);
                    }
                }
                else if (SortOn == "3") {
                    $scope.MostViewedAudio._VedioFeeds = $scope.MostViewedAudio._VedioFeeds.concat(response.data._VedioFeeds);
                }
            }
            else {
                if (SortOn == "1") {
                    $scope.MostPopularVedio._VedioFeeds = $scope.MostPopularVedio._VedioFeeds.concat(response.data._VedioFeeds);
                }
                else if (SortOn == "2") {
                    $scope.VideoTabPageID = PageID;
                    if (Type == "Scroll") {
                        $scope.AllVedio._VedioFeeds = $scope.AllVedio._VedioFeeds.concat(response.data._VedioFeeds);
                    }
                    else {
                        $scope.LatestVedio._VedioFeeds = $scope.LatestVedio._VedioFeeds.concat(response.data._VedioFeeds);
                    }
                }
                else if (SortOn == "3") {
                    $scope.MostViewedVedio._VedioFeeds = $scope.MostViewedVedio._VedioFeeds.concat(response.data._VedioFeeds);
                }
            }
            //else if (SortOn == "4") {
            //    $scope.AlbumVedio._VedioFeeds = $scope.AlbumVedio._VedioFeeds.concat(response.data._VedioFeeds);
            //}
            setTimeout(function () { dom_pxvalue(); }, 500);
        });
    }
    function GetAlbumsDetail(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SaveType, SearchString) {
        if (FeedChannelID == "0") {
            FeedChannelID = urlParam("FeedChannelID");
            if (FeedChannelID == null || FeedChannelID == "null" || FeedChannelID == "") {
                FeedChannelID = $("#user_FeedChannelID").val();
            }
        }
        if (PageID == undefined || PageID == "") {
            PageID = "1";
        }
        if (PageSize == undefined || PageSize == "") {
            PageSize = "10";
        }
        if (SearchString == undefined) {
            SearchString = "";
        }
        $http.get("/workplace/GetAlbumsDetail?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString).then(function mySuccess(response) {
            if (AlbumMode == "1") {
                if (AlbumTypeID == "1") {
                    $scope.AlbumDetails = response.data;
                }
                else if (AlbumTypeID == "6") {
                    if (PageID == "1") {
                        $scope.AlbumVideoDetails = response.data;
                        setTimeout(function () {
                            if (SaveType == "SinglePage") {
                                $(".SavePostOnAlbum").attr("PageName", "SinglePage");
                            }
                        }, 1000)
                        CountLoad = 0;
                    }
                    else {
                        $scope.AlbumVideoDetails = $scope.AlbumVideoDetails.concat(response.data._AlbumDetails);
                    }
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemDetails = response.data;
                        setTimeout(function () {
                            if (SaveType == "SinglePage") {
                                $(".SavePostOnAlbum").attr("PageName", "SinglePage");
                            }
                        }, 1000)
                        CountLoad = 0;
                    }
                    else {
                        $scope.SavedItemDetails = $scope.SavedItemDetails.concat(response.data._AlbumDetails);
                    }
                }
            }
            else if (AlbumMode == "2") {
                if (AlbumTypeID == "1") {
                    $scope.PhotosOfYou = response.data._AllPhotosAndUploads;
                    columnergrid();
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemRecents = response.data._AllPhotosAndUploads;
                        CountLoad = 0;
                        columnergrid();
                    }
                    else {
                        $scope.SavedItemRecents = $scope.SavedItemRecents.concat(response.data._AllPhotosAndUploads);
                    }
                }
            }
            else if (AlbumMode == "3") {
                $scope.AllPhotosAndUploads = response.data._AllPhotosAndUploads;
                columnergrid();
            }
            else if (AlbumMode == "4") {
                if (AlbumTypeID == "1") {
                    $scope.GetAllAlbumsSingle = response.data;
                    if (response.data._AlbumDetails.length > 0) {

                        setTimeout(function () {
                            $(".tabs").tabs();
                            $("#upload_albums_tab_viewscreen").modal("open");
                            if (AlbumID == "0") {
                                $(".FeedBack_OfAlbum").addClass("hide-im");
                            }
                            else {
                                $(".FeedBack_OfAlbum").removeClass("hide-im");
                            }
                        }, 3000)
                    }
                    else {
                        $("#upload_albums_tab_viewscreen").modal("close");
                    }
                }
                else if (AlbumTypeID == "2" || AlbumTypeID == "4" || AlbumTypeID == "6") {
                    if (PageID == "1") {
                        $scope.GetAllCollectionSingleVedioAudio = response.data;
                        CountLoad = 0;
                        setTimeout(function () {
                            var IsAdmin = $scope.IsAdmin;
                            if (SaveType == "1" || IsAdmin == "1") {
                                $(".ShowHideAddDiv").removeClass("hide");
                            }
                        }, 1000)
                    }
                    else {
                        $scope.GetAllCollectionSingleVedioAudio._AllPhotosAndUploads = $scope.GetAllCollectionSingleVedioAudio._AllPhotosAndUploads.concat(response.data._AllPhotosAndUploads);
                        $scope.SavedItemDetails._AlbumDetails._AlbumDetail._AllPhotosAndUploads = $scope.SavedItemDetails._AlbumDetails._AlbumDetail._AllPhotosAndUploads.concat(response.data._AlbumDetails[0]._AlbumDetail[0]._AllPhotosAndUploads);
                    }
                }
            }
        })
    }

    



    var refreshPhoto = 0;
    $("#upload_photo_tab").scroll(function (e) {
        var windowheight = $(this).height();
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $(this).scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("#upload_photo_tab").addClass("bottomloader");
            var PageNo = $scope.PhotosOfYouPageNo;
            PageNo = parseInt(PageNo) + 1;
            if (!isNaN(PageNo)) {
                if (refreshPhoto == 0) {
                    refreshPhoto = 1;
                    var FeedChannelID = urlParam("FeedChannelID");
                    GetAllAlbums("0", "", "2", "", FeedChannelID, "1", PageNo, "20", "", "0");
                    $("#upload_photo_tab").removeClass("bottomloader");
                }
            }
        } else {
            $("#upload_photo_tab").removeClass("bottomloader");
        }
    });

    $("#SinglePageAudio").scroll(function (e) {
        var ele = $(".AllAudioChild").last();
        if (ele.length > 0) {
            var pos = $(ele)[0].getBoundingClientRect();

            if (parseFloat(pos.top) <= $(window).height()) {
                $("#SinglePageAudio").addClass("bottomloader");
                var PageNo = $scope.AudioTabPageID;
                PageNo = parseInt(PageNo) + 1;
                if (!isNaN(PageNo)) {
                    if (MusicLoad == 0) {
                        MusicLoad = 1;
                        var UserFeedChannelID = $("#user_FeedChannelID").val();
                        var FeedChannelID = "100310";
                        GetDetailVedioConcat(UserFeedChannelID, FeedChannelID, "13", "2", PageNo, "5", "Scroll");
                    }
                }
                $("#SinglePageAudio").removeClass("bottomloader");
            }
        }
    });
    $("#SinglePageVideo").scroll(function (e) {
        var ele = $(".AllVideoChild").last();
        if (ele.length > 0) {
            var pos = $(ele)[0].getBoundingClientRect();

            if (parseFloat(pos.top) <= $(window).height()) {
                $("#SinglePageVideo").addClass("bottomloader");
                var PageNo = $scope.VideoTabPageID;
                PageNo = parseInt(PageNo) + 1;
                if (!isNaN(PageNo)) {
                    if (MusicLoad == 0) {
                        MusicLoad = 1;
                        var UserFeedChannelID = $("#user_FeedChannelID").val();
                        var FeedChannelID = "100172";
                        GetDetailVedioConcat(UserFeedChannelID, FeedChannelID, "13", "2", PageNo, "5", "Scroll");
                    }
                }
                $("#SinglePageVideo").removeClass("bottomloader");
            }
        }
    });
    $(document).on("click", ".SeeMoreLatest", function () {
        var TabName = $(this).attr("TabName");
        var FeedObjectTypeID = "6";
        var FeedChannelID = "100310";
        if (TabName == "vedios") {
            FeedObjectTypeID = "6";
            FeedChannelID = "100172";
        }
        else if (TabName == "audio") {
            FeedObjectTypeID = "13";
        }
        var PageID = $(this).attr("PageID");
        PageID = parseInt(PageID);
        PageID = PageID + 1;
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        GetDetailVedioConcat(UserFeedChannelID, FeedChannelID, FeedObjectTypeID, "2", PageID, "5");
    });

    $(document).on("click", ".SeeMoreMostViewed", function () {
        var TabName = $(this).attr("TabName");
        var FeedObjectTypeID = "6";
        var FeedChannelID = "100310";
        if (TabName == "vedios") {
            FeedObjectTypeID = "6";
            FeedChannelID = "100172";
        }
        else if (TabName == "audio") {
            FeedObjectTypeID = "13";
        }
        var PageID = $(this).attr("PageID");
        PageID = parseInt(PageID);
        PageID = PageID + 1;
        var UserFeedChannelID = $("#user_FeedChannelID").val();

        GetDetailVedioConcat(UserFeedChannelID, FeedChannelID, FeedObjectTypeID, "3", PageID, "5");
    });
    $(document).on("click", ".SeeMoreAlbum", function () {
        var TabName = $(this).attr("TabName");
        var AlbumID = $(this).attr("AlbumID");
        var FeedChannelID = "100310";
        var AlbumTypeID = "4";
        if (TabName == "vedios") {
            AlbumTypeID = "6";
            FeedChannelID = "100172";
            $(".VideoAlbumAllShowHide").removeClass("hide");
            $(".AudioAlbumAllShowHide").addClass("hide");
        }
        else if (TabName == "audio") {
            AlbumTypeID = "4";
            $(".AudioAlbumAllShowHide").removeClass("hide");
            $(".VideoAlbumAllShowHide").addClass("hide");
        }
        GetAlbumsDetail(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, "1", "5");
        $("#AlbumSeeMore").modal("open");
    });
    $(document).on("change", ".AddtoPlaylist", function (e) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedID = $(this).attr("FeedID");
        var AlbumTypeID = $(this).attr("AlbumTypeID");
        $(".CreateCollectionSaved").attr("AlbumTypeID", AlbumTypeID);
        $(".SavePostOnCollection").attr("AlbumTypeID", AlbumTypeID);
        crm_get_feed_album_types(AlbumTypeID);
        $("#selected_item_move").modal("open");
        $("#selected_item_move").attr("SaveItem", "Add");
        $("#saveditem_recnet_more_option").attr("FeedID", FeedID);
        GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        e.stopImmediatePropagation();
    });
    function crm_get_feed_album_types(AlbumTypeID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_get_feed_album_types",
            data: { AlbumTypeID: AlbumTypeID },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    Line1 = "Add to new " + response[response.length - 1].AlbumTypes;
                    $(".TypeofMovedItem").html(Line1);
                    Line2 = "Create  a new private " + response[response.length - 1].AlbumTypes;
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
    $(document).on("click", ".CreateCollectionSaved", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var AlbumName = $("#CollectionSavedName").val();
        var AlbumTypeID = $(this).attr("AlbumTypeID");
        if (AlbumTypeID == undefined) {
            AlbumTypeID = "2";
        }
        var AlbumVisibilityID = $(".Collection:checked").attr("value");
        var CustomFriendListID = "";
        var ContributorFeedChannelID = "";
        if (AlbumVisibilityID == "11") {
            $(".ContributorsFriendsSaved:checked").each(function () {
                if (ContributorFeedChannelID == "") {
                    ContributorFeedChannelID = $(this).attr("FriendFeedChannelID");
                }
                else {
                    ContributorFeedChannelID = ContributorFeedChannelID + "," + $(this).attr("FriendFeedChannelID");
                }
            });
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_New_Album",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, AlbumName: AlbumName, AlbumDescription: "", AlbumObjectTypeID: "0", AlbumVisibilityID: AlbumVisibilityID, CustomFriendListID: CustomFriendListID, VisibilityExceptFriendList: "", VisibilitySpecificFriendList: "", AlbumTypeID: AlbumTypeID },
            async: false,
            success: function (response) {
                if (ContributorFeedChannelID != "") {
                    AddContributors(FeedChannelID, ContributorFeedChannelID, AlbumVisibilityID, response);
                }
                GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "20", "", "0");
                $("#collection_create_new").modal("close");
            }
        });
        e.stopImmediatePropagation();
    });
    function AddContributors(FeedChannelID, FriendFeedChannelID, FeedVisibilityID, AlbumID) {

        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Album_Contributors",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, ContributorFeedChannelID: FriendFeedChannelID, ActionType: "Add", VisibilityID: FeedVisibilityID },
            async: false,
            success: function () { }
        })
    }
    $(document).on("click", ".SavePostOnCollection", function (e) {
        var AlbumTypeID = $(this).attr("AlbumTypeID");
        var ContributorFeedChannelID = $("#user_FeedChannelID").val();
        var AlbumID = $(this).attr("AlbumID");
        var PrevAlbumID = $(this).attr("PrevAlbumID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
        var Mode = $("#selected_item_move").attr("SaveItem");
        if (Mode == "Move") {

            PrevAlbumID = $(".SingleAlbumDetail").attr("AlbumID");
            $(".SelectItemtoRemove:checked").each(function () {
                InsertFeedInCollection(FeedChannelID, AlbumID, $(this).attr("FeedID"), "Move", "", PrevAlbumID, ContributorFeedChannelID, AlbumTypeID);
            });
        }
        else {
            InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", "", PrevAlbumID, ContributorFeedChannelID, AlbumTypeID);
        }

        M.toast({ html: "Post added." }, 1000);

        //GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10");
        e.stopImmediatePropagation();
    });
    function InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, ActionType, PageName, OldAlbumID, ContributorFeedChannelID, AlbumTypeID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Album_Objects",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, FeedID: FeedID, ObjectID: "0", ActionType: ActionType, AlbumTypeiD: AlbumTypeID, OldAlbumID: OldAlbumID, ContributorFeedChannelID: ContributorFeedChannelID },
            success: function (response) {
                if (ActionType == "Delete") {
                    if (AlbumID == "0") {
                        GetAllAlbums("0", "0", "2", "", FeedChannelID, AlbumTypeID, "1", "20");
                        GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "20");
                    }
                    else {
                        GetAllAlbums(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, "1", "20");
                    }
                }
            }
        });
    }
    $(document).on("change", ".Addqueue", function (e) {
        var FeedID = $(this).attr("FeedID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var GetAlbumTypeID = $(this).attr("AlbumTypeID");
        InsertTo_queue("Insert", FeedChannelID, FeedID, "0", "0", GetAlbumTypeID);
    });
    function InsertTo_queue(ActionType, FeedChannelID, FeedID, FeedAlbumID, PlayNow, GetAlbumTypeID) {
        $http.get("/workplace/crm_update_feed_media_queue?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&FeedID=" + FeedID + "&FeedAlbumID=" + FeedAlbumID + "&PlayNow=" + PlayNow + "&GetAlbumTypeID=" + GetAlbumTypeID).then(function mySuccess(response) {
            M.toast({ html: "Added to Queue." }, 1000);
        });
    }
    function GetAllSuggested() {
        $http.get("/workplace/GetAllSuggestedFriends").then(function mySuccess(response) {
            $scope.GetAllSuggestedFriends = response.data;
        });
    }
    function GetMyFriends(type, PageID, PageSize) {
        if (type != "Forward") {
            $http.get("/workplace/GetAllSuggestedFeedChannelFriends?LoginFeedChannelID=" + $("#user_FeedChannelID").val() + "&FeedChannelID=" + urlParam("FeedChannelID")).then(function mySuccess(response) {
                $scope.usersallfriends = response.data;

            });
        }
        var FeedChannelID = urlParam("FeedChannelID");
        var Requested = "1";
        var FeedChannelParticipantTypeID = urlParam("ParticipantTypeID");
        if (!FeedChannelParticipantTypeID) {
            FeedChannelParticipantTypeID = "0";
        }
        if (type == "Forward") {
            Requested = "0";
        }
        var Contact_ID = "";
        var SortOption = "0";
        $http.get("/workplace/SearchAllFriendsPartial?SearchString=&Requested=" + Requested + "&FeedChannelID=" + FeedChannelID
            + "&FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize
            + "&Contact_ID=" + Contact_ID + "&SortOption=" + SortOption).then(function mySuccess(response) {
                if (Requested == "1") {
                    $scope.pendinginvitations = response.data;
                }
                else {
                    $scope.usersallfriends = response.data;
                }


            });
    }

    $(document).on("click", ".GetFriendsForInvite", function () {
        GetMyFriends("", "1", "20");
        GetAllCoworkers();
    })
    function GetAllCoworkers() {
        $http.get("/workplace/GetAllCoworkers?LoginFeedChannelID=" + $("#user_FeedChannelID").val() + "&FeedChannelID=" + urlParam("FeedChannelID")).then(function mySuccess(response) {
            $scope.GetAllCoworkers = response.data;
        })
    }



    function GetAllActivities(PageNo, PageSize) {
        $http.get("/workplace/GetAllActivities?FeedChannelID=" + urlParam("FeedChannelID") + "&FeedID=0&ActivityTypeID=2&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
            $scope.GetAllActivities = response.data;
        })
    }

    $(document).on("click", ".GetEventGroups", function () {
        GetAllActivities("1", "10");
    });

    function GetFeedInfoDocument() {

        $http.get("/workplace/GetFeedInfoDocument?FeedChannelParticipantTypeID=" + urlParam("ParticipantTypeID") + "&FeedChannelParticipantGroupID=" + urlParam("FeedChannelID")).then(function mySuccess(response) {
            $scope.GetFeedInfoDocument = response.data;
        });
    }

    $(document).on("click", ".GetGroupInfo", function () {
        GetFeedInfoDocument();
    });
    $(document).on("click", ".SavePost", function (e) {
        var posttype = $(this).attr("posttype");
        if (posttype == "SavePost") {
            $("#post_saved_to").modal("open");
            GetAllAlbums("0", "0", "1", "", "0", "2");
        }
        e.stopImmediatePropagation();
    });
    function Get_Feed_FileObjectPathJson(FeedID, ObjectID, ActivityID) {
        $http.get("/workplace/Get_Feed_FileObjectPathJson?FeedID=" + FeedID + "&ObjectID=" + ObjectID + "&ActivityID=" + ActivityID).then(function mySuccess(response) {
            $scope.GetAllActivitiesObject = response.data;
        });
    }
    function GetAllActivitiesOnActivityID(FeedID, feedchannelid, ActivityTypeID, ActivityID) {
        $http.get("/workplace/GetAllActivities?FeedChannelID=" + feedchannelid + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID).then(function mySuccess(response) {
            $scope.GetAllActivitiesOnActivityID = response.data;

            if (response.data.length > 0) {
                $.each(response.data, function (i) {
                    EventMap(response.data[i]._crm_FeedLocation.Latitude, response.data[i]._crm_FeedLocation.Longitude);
                });
            }
            setTimeout(function () {
                $.ajax({
                    type: "GET",
                    url: "/workplace/GetAllFeeds",
                    data: { FeedChannelID: feedchannelid, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ActivityID: ActivityID, ListingID: "0", Isposted: "1" },
                    async: false,
                    success: function (response) {
                        $("#EventFeeds").html(response);
                    }
                });
            }, 2000)

        })
    }

    function EventMap(lat, long) {

        var mapOptions = {
            zoom: 14,
            center: new google.maps.LatLng(lat, long),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,
            scrollwheel: false,
            navigationControl: false,
            mapTypeControl: false,
            scaleControl: false,
            draggable: false,

        };
        setTimeout(function () {
            map = new google.maps.Map(document.getElementById('eventmap'),
                mapOptions);
            //google.maps.event.addListener(map,'dragend', function() {
            //    document.getElementById('lattitude').value = map.getCenter().lat();
            //    document.getElementById('longitude').value = map.getCenter().lng();
            //});
            $('<div/>').addClass('centerMarker').appendTo(map.getDiv())
                //do something onclick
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
            var pyrmont = new google.maps.LatLng($("#Latitude").val(), $("#Longitude").val());

            google.maps.event.trigger(map, "resize");
            var placestype = ""
            var request = {
                location: pyrmont,
                radius: '1500',
                //type: ['accounting|airport|amusement_park|aquarium|art_gallery|atm|bakery|bank|bar|beauty_salon|bicycle_store|book_store|bowling_alley|bus_station|cafe|campground|car_dealer|car_rental|car_repair|car_wash|casino|cemetery|church|city_hall|clothing_store|convenience_store|courthouse|dentist|department_store|doctor|electrician|electronics_store|embassy|establishment|finance|fire_station|florist|food|funeral_home|furniture_store|gas_station|general_contractor|grocery_or_supermarket|gym|hair_care|hardware_store|health|hindu_temple|home_goods_store|hospital|insurance_agency|jewelry_store|laundry|lawyer|library|liquor_store|local_government_office|locksmith|lodging|meal_delivery|meal_takeaway|mosque|movie_rental|movie_theater|moving_company|museum|night_club|painter|park|parking|pet_store|pharmacy|physiotherapist|place_of_worship|plumber|police|post_office|real_estate_agency|restaurant|roofing_contractor|rv_park|school|shoe_store|shopping_mall|spa|stadium|storage|store|subway_station|synagogue|taxi_stand|train_station|travel_agency|university|veterinary_care|zoo']
            };

            //service = new google.maps.places.PlacesService(map);
            //service.nearbySearch(request, callback);
        }, 3000)



    }
    //$(document).on("click", ".SelectEvent", function () {
    //    var FeedID = $(this).attr("FeedID");
    //    var ActivityID = $(this).attr("ActivityID");
    //    GetAllActivitiesOnActivityID(FeedID, urlParam("FeedChannelID"), "2",ActivityID);
    //    Get_Feed_FileObjectPathJson("0", "0", ActivityID);
    //})
    //$(document).on("click", ".SelectEventFeed", function () {
    //    var FeedID = $(this).attr("FeedID");
    //    var feedchannelid = $(this).attr("feedchannelid");
    //    var ActivityTypeID = $(this).attr("ActivityTypeID");
    //    var ActivityID = $(this).attr("ActivityID");
    //    GetAllActivitiesOnActivityID(FeedID, feedchannelid, ActivityTypeID, ActivityID);
    //    Get_Feed_FileObjectPathJson("0", "0", ActivityID);
    //    $("#event_create_tab_event_singlepage").modal("open");
    //})

    $(document).on("click", ".SelectEventFeed", function (e) {
        var FeedID = $(this).attr("FeedID");
        var feedchannelid = $(this).attr("feedchannelid");
        var ActivityTypeID = $(this).attr("ActivityTypeID");
        var ActivityID = $(this).attr("ActivityID");
        $('#gravine_browser').modal("open");
        $(".pageloader").addClass("showloader");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/EventSinglePage?FeedChannelID=" + feedchannelid + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID + "&ActivityID=" + ActivityID + "&PageFrom=iframe&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            setTimeout(function () {
                $(".pageloader").removeClass("showloader");
                $("iframe[name=gravine_browser]").contents().find(".BackIFrameActivity").removeClass("d-none");
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".BackIFrameActivity");
                $(backtohomefromiframe).click(function () {
                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                });
            }, 5000);
        }
        e.stopImmediatePropagation();
    });
    //GetAllSuggested();
    $(document).on("click", ".ShareFeed", function () {
        GetAllSuggested();
    });

    $("#allfeeds").attr("style", "display:block!important");
    function GetFeedChannelUploadedPhotos(FeedChannelID) {
        $http.get("/workplace/GetFeedChannelUploadedPhotos?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.GetFeedChannelUploadedPhotos = response.data;
        });
    }

    //$(document).on("click", ".setNearByPlace", function () {
    //    var Param = $(this).attr("Param");
    //    if (Param == "General") {

    //    }
    //    else if (Param == "Auto") {
    //        var Address = $(this).attr("Address");
    //        var Longitude = $(this).attr("Longitude");
    //        var Latitude = $(this).attr("Latitude");
    //        var PlaceName = $(this).attr("PlaceName");
    //        var City = $(this).attr("cityname");
    //        var Place_ID = $(this).attr("place_id");
    //        var CommunityGroupID = $("#CommunityGroupID").attr("CommunityGroupID");
    //        var CommunityGroupName = $("#CommunityGroupName").attr("CommunityGroupName");
    //        var CommunityGroupDescription = $("#CommunityGroupDescription").attr("CommunityGroupDescription");
    //        var CommunityGroupTypeID = $("#CommunityGroupTypeID").attr("CommunityGroupTypeID");
    //        var LocalityID = GetLocalityID(Address);

    //        $.ajax({
    //            type: "GET",
    //            url: "/workplace/LocationFeedId",
    //            data: {
    //                CommunityGroupID: CommunityGroupID, CommunityGroupName: CommunityGroupName, communityGroupDescription: CommunityGroupDescription, CommunityGroupTypeID: CommunityGroupTypeID,
    //                Longitude: Longitude, latitude: Latitude, LocalityID: LocalityID, PlaceID: Place_ID, PlaceName: PlaceName, PlaceAddress: Address
    //            },
    //            async: false,
    //            success: function (response) {
    //                LocationFeedID = response.LocationFeedId;
    //                $(".AutoJoinLocationcheckbox").attr("LocationFeedId", LocationFeedId);
    //                $(".AutoJoinLocationcheckbox:checkbox").prop("checked", true);
    //                UpdateGroupSetting();
    //            }
    //        })
    //    }
    //    var Address = $(this).attr("Address");
    //    var Longitude = $(this).attr("Longitude");
    //    var Latitude = $(this).attr("Latitude");
    //    var PlaceName = $(this).attr("PlaceName");
    //    var City = $(this).attr("cityname");
    //    var Place_ID = $(this).attr("place_id");
    //    // Address = PlaceName + "," + Address;
    //    $("#LocationAutoCompleteGroup").attr("Latitude", Latitude);
    //    $("#LocationAutoCompleteGroup").attr("Longitude", Longitude);
    //    $("#LocationAutoCompleteGroup").attr("PlaceName", PlaceName);
    //    $("#LocationAutoCompleteGroup").attr("Place_ID", Place_ID);
    //    $("#LocationAutoCompleteGroup").attr("CheckInFlag", "0");
    //    $("#LocationAutoCompleteGroup").val(Address);
    //    $("#EventLocation").val(Address);
    //    Address = Address.split(",");
    //    Address = Address[Address.length - 1];
    //    $("#CityName").html(Address);
    //    $(".enable-valid-me").addClass("enable-valid-enable");
    //    // GetLocation();
    //})


    //GetFeedChannelUploadedPhotos(urlParam("FeedChannelID"));

    $scope.GetGroupMembersDetailsTab = function () {
        $http.get("/workplace/GetGroupMembersDetailsTab?FeedChannelID=" + $scope.urlParam('FeedChannelID')).then(function mySuccess(response) {
            $scope.GetGroupMembersDetails = response.data;
        });
    }



    function GetAllDocumentsOfGroup() {
        $http.get("/workplace/GetAllDocumentsOfGroup?FeedChannelID=" + urlParam("FeedChannelID")).then(function mySuccess(response) {
            $scope.GetAllDocumentsOfGroup = response.data;
            setTimeout(function () {
                columnergrid();
            }, 2000);

        });
    }
    $(document).on("click", ".GetWorkteamMembers", function () {
        var WorkTeamID = $(this).attr("WorkTeamID");
        Get_WorkteamMembers(WorkTeamID, "");
        $(".AddMemberWorkTeam").attr("WorkTeamID", WorkTeamID);
        $(".DeleteMemberWorkTeam").attr("WorkTeamID", WorkTeamID);
        Get_EntityListWorkteam();
    });
    function Get_WorkteamMembers(WorkTeamID, MemberID) {
        $http.get("/workplace/Get_WorkteamMembers?WorkTeamID=" + WorkTeamID + "&MemberID=" + MemberID).then(function mySuccess(response) {
            $scope.WorkteamMembers = response.data;
        });
    }
    function Get_EntityListWorkteam() {
        $http.get("/workplace/Get_EntityList").then(function mySuccess(response) {
            $scope.EntityList = response.data;
            var LastUsedEntityFeedChannelID = $("#LastUsedEntityFeedChannelID").val();
            var Data = $scope.EntityList;
            if (LastUsedEntityFeedChannelID != "" && LastUsedEntityFeedChannelID != undefined) {
                $.each(Data, function (i) {
                    if (LastUsedEntityFeedChannelID == Data[i].EntityFeedChannelID) {
                        var EntityFeedChannelID = Data[i].EntityFeedChannelID;
                        $(".BindWorkteamMember").attr("FeedChannel_ID", EntityFeedChannelID);
                        $.ajax({
                            url: "/workplace/crm_feed_Get_FeedChannel_Details",
                            type: 'GET',
                            data: { EntityFeedChannelID: EntityFeedChannelID },
                            async: true,
                            success: function (response) {
                                if (response.length > 0) {
                                    //var Logo = response[0].Logo;
                                    //var Title = response[0].Title;
                                    var FeedChannelID = response[0].FeedChannelID;
                                    //$(".WorkteamCompanyPageID").html(Title);
                                    //$(".WorkteamCompanyPageID").attr("FeedChannel_ID", FeedChannelID);
                                    $(".BindWorkteamMember").attr("FeedChannel_ID", FeedChannelID);
                                    //$(".WorkteamCompanyPageLogo").attr("src", Logo);
                                }
                            }
                        });
                    }
                });
            }

        });
    }
    function CompanyOnFeedChannelID(FeedChannelID, FilterName, PageID, PageSize) {
        $http.get("/workplace/CompanyOnFeedChannelID?FeedChannelID=" + FeedChannelID + "&FilterName=" + FilterName + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            //$scope.CompanyOnFeedChannelIDDetails = response.data;
            var ob = response.data;
            if (ob.length > 0) {
                var Company_ID = Data[0].Company_ID;
                $http.get("/web/GetProfileCompanyExecutives?companyId=" + Company_ID).then(function mySuccess(response) {
                    $scope.ProfileCompanyExecutives = response.data;
                });
                ode_Get_roles("0", Company_ID, "");
            }
        });
    }
    function ode_Get_roles(RoleID, CompanyID, RoleDescription) {
        $http.get("/web/ode_Get_roles?RoleID=" + RoleID + "&CompanyID=" + CompanyID + "&RoleDescription=" + RoleDescription).then(function mySuccess(response) {
            $scope.RolesWorkTeam = response.data;
            var CanEdit = $("#CanEdit").attr("CanEdit");
            if (CanEdit == "1") {
                $(".EditShowHide").removeClass("hide");
            }
            else {
                $(".EditShowHide").addClass("hide");
            }
            $("#CompanyRoledetail").modal("open");
        });
    }
    $(document).on("click", ".BindWorkteamMember", function (e) {
        var Mode = $(this).attr("Mode");
        var FeedChannel_ID = $(".BindWorkteamMember").attr("FeedChannel_ID");
        CompanyOnFeedChannelID(FeedChannel_ID, "", "1", "20");
        $scope.EntityID = $("#EntityID").val();
        //$("#TaggedWorkteamMembers").html("");
        //RolesOnWebsiteID();
        if (Mode == "Add") {
            $scope.MemberDetails = "";
            $(".DeleteShowHide").addClass("hide");
            $(".OpenShowHide").removeClass("hide");
            $(".AddMemberWorkTeam").html("ADD");
            $(".headerMember").html("Add Member");
            $(".OpenModalMember").attr("Mode", "Add");
            $("#SingleMemberTitle").html("Choose Member");
            $("#MemberRole").html("Choose Role To Member");
            $("#SingleReportToMemberTitle").html("Choose Reporting To Member");
            $("#SingleMemberLogo").attr("src", "/workplace_resfile/images/userphotoicon.jpg");
            $("#SingleReportToMemberLogo").attr("src", "/workplace_resfile/images/userphotoicon.jpg")

        }
        else {
            $(".DeleteShowHide").removeClass("hide");
            $(".OpenShowHide").addClass("hide");
            $(".AddMemberWorkTeam").html("UPDATE");
            $(".headerMember").html("Edit Member");
            $(".OpenModalMember").attr("Mode", "Edit");
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".GetWorkTeamType", function (e) {
        Get_Crm_FeedWorkTeamType();
        GetPrivacyType("9");
        //GetMyFriends("0");
        //GetAllCoworkers("0");
        Get_EntityListWorkteam();
        $("#WorkTeamLogoimg").attr("src");
        e.stopImmediatePropagation();
    });
    function Get_Crm_FeedWorkTeamType() {
        $http.get("/workplace/Get_Crm_FeedWorkTeamType").then(function mySuccess(response) {
            $scope.WorkTeamType = response.data;
        })
    }
    function GetPrivacyType(ParticipantTypeID) {
        $http.get("/workplace/Get_CRM_FeedChannelPrivacyType?ParticipantTypeID=" + ParticipantTypeID).then(function mySucess(response) {
            $scope.CRM_FeedChannelPrivacyType = response.data;
        });
    }
    $(document).on("click", ".SelectWorkTeamType", function (e) {
        var WorkteamType = $(this).attr("WorkTeamType");
        var WorkteamTypePurpose = $(this).attr("WorkTeamTypePurpose");
        var WorkTeamTypeID = $(this).attr("WorkTeamTypeID");
        $(".WorkteamType").html(WorkteamType);
        $(".WorkteamType").attr("WorkTeamTypeID", WorkTeamTypeID);
        $(".WorkteamTypePurpose").html(WorkteamTypePurpose);
        e.stopImmediatePropagation();

    });
    $(document).on("click", ".SelectPrivacyType", function (e) {
        var PrivacyType = $(this).attr("PrivacyType");
        var PrivacyText = $(this).attr("PrivacyText");
        $(".PrivacyType").html(PrivacyType);
        $(".PrivacyText").html(PrivacyText);
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".bindWorkteamPage", function (e) {
        crm_get_feed_groupsPages("15", "Your Pages", "0", "1", "1", "20", "");
        e.stopImmediatePropagation();
    });
    $(document).on("keyup", "#SearchWorkteamPage", function (e) {
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            crm_get_feed_groupsPages("15", "Your Pages", "0", "1", "1", "20", SearchString);
        }
        e.stopImmediatePropagation();
    });
    $("#workteamsearchpage").scroll(function (e) {
        var windowheight = $("#workteamsearchpage").height();
        var documentheight = $("#workteamsearchpage").find(".modal-content").height();
        var scrolltop = $("#workteamsearchpage").scrollTop();
        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $("#workteamsearchpage").find(".PageNo").last().attr("PageNo");
            var SearchString = $("#SearchWorkteamPage").val();
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                crm_get_feed_groupsPages("15", "Your Pages", "0", "1", PageNo, "20", SearchString);
                //get_SearchGrapevine($("#SearchWorkteamPage").val(), "0", "1", ParticipantTypeID, "0", "1", PageNo, "20");
            }
        }
    });
    function crm_get_feed_groupsPages(FeedChannelParticipantTypeID, grouptab, CommunityGroupTypeID, AdminRoleOnly, PageID, PageSize, SearchString, Sortby) {
        if (PageID == "undefined" || PageID == undefined || PageID == "null" || PageID == null) {
            PageID = "1";
        }
        if (PageSize == "undefined" || PageSize == undefined || PageSize == "null" || PageSize == null) {
            PageSize = "20";
        }
        if (Sortby == "undefined" || Sortby == undefined || Sortby == "null" || Sortby == null) {
            Sortby = "Most Visited";
        }
        $http.get("/workplace/crm_get_feed_groups?FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&CommunityGroupTypeID=" + CommunityGroupTypeID + "&grouptab=" + grouptab + "&AdminRoleOnly=" + AdminRoleOnly + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString).then(function mySuccess(response) {
            if (PageID == "1") {
                if (grouptab == "Your Groups" || grouptab == "Your Work Teams") {
                    $scope.crm_get_feed_groupsYourGroupsManage = response.data;
                }
                else {
                    $scope.crm_get_feed_groups = response.data;
                }
                CountLoad = 0;
            }
            else {
                refreshsuggested = 0;
                $("body").removeClass("bottomloader");
                $scope.crm_get_feed_groups.PageNo = response.data.PageNo;
                $scope.crm_get_feed_groups._Feed_Channel_List_Created = $scope.crm_get_feed_groups._Feed_Channel_List_Created.concat(response.data._Feed_Channel_List_Created);

            }

            setTimeout(function () {
                dom_pxvalue();
            }, 1000)
        });
    }
    $(document).on("change", ".PageWorkteam", function (e) {
        var Title = $(this).attr("FeedChannelTitle");
        var Logo = $(this).attr("FeedChannelLogo");
        var FeedChannel_ID = $(this).attr("FeedChannel_ID");
        $(".WorkteamCompanyPageID").html(Title);
        $(".WorkteamCompanyPageID").attr("FeedChannel_ID", FeedChannel_ID);
        $(".WorkteamCompanyPageLogo").attr("src", Logo);

    });
    $(document).on("click", ".CreateWorkTeam", function (e) {
        var WorkTeamDescription = $("#WorkTeamDescription").val();
        var WorkTeamName = $("#WorkTeamName").val();
        var WorkTeamTypeID = $(".WorkteamType").attr("WorkTeamTypeID");
        var WorkteamLogo = "";
        var WorkteamBanner = "";
        var MemberID = "";
        var ProjectID = $("#WorkteamProjectID").val();
        var CompanyPageID = $(".WorkteamCompanyPageID").attr("FeedChannel_ID");
        if (CompanyPageID == undefined) {
            CompanyPageID = "0";
        }
        var WorkteamID = $(this).attr("WorkteamID");
        var CityID = $("#WorkTeamLocation").attr("CityID") || 0;
        var LocalityID = $("#WorkTeamLocation").attr("LocalityID") || 0;
        crm_insert_Feed_Workteam(WorkteamID, WorkTeamName, WorkTeamDescription, WorkTeamTypeID, WorkteamLogo, WorkteamBanner, MemberID, ProjectID, CompanyPageID, CityID, LocalityID);
        e.stopImmediatePropagation();
    });
    function crm_insert_Feed_Workteam(WorkteamID, WorkTeamName, WorkTeamDescription, WorkTeamTypeID, WorkteamLogo, WorkteamBanner, MemberID, ProjectID, CompanyPageID, CityID, LocalityID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Workteam",
            data: {
                WorkTeamName: WorkTeamName, WorkTeamDescription: WorkTeamDescription, WorkTeamTypeID: WorkTeamTypeID, WorkteamLogo: WorkteamLogo, WorkteamBanner: WorkteamBanner,
                MemberID: MemberID, ProjectID: ProjectID, CompanyPageID: CompanyPageID, WorkteamID: WorkteamID, CityID: CityID, LocalityID: LocalityID
            },
            async: false,
            success: function (response) {
                if (response != "") {
                    EditWorkTeamLogo(response);

                }
            }
        });
    }
    $(document).on("keyup", ".SearchLocation_search", function () {
        var SearchString = $(this).val();
        if (SearchString.length >= 3) {
            $http.get("/workplace/ode_get_location_search?SearchString=" + SearchString).then(function mySuccess(response) {
                $scope.location_search = response.data;
            });
        }

    });
    $(document).on("click", ".SetLocationSearch", function () {
        var PlaceName = $(this).attr("PlaceName");
        var CityID = $(this).attr("CityID");
        var LocalityID = $(this).attr("LocalityID");
        $("#WorkTeamLocation").val(PlaceName);
        $("#WorkTeamLocation").attr("CityID", CityID);
        $("#WorkTeamLocation").attr("LocalityID", LocalityID);
    });
    $(document).on("click", ".SetReqFilterCity", function () {
        var PlaceName = $(this).attr("PlaceName");
        var CityID = $(this).attr("CityID");
        $(".RequestLocationDivText").html(PlaceName);
        $(".RequestLocationDivShowHide").removeClass("hide");
        $(".RequestLocationDivShowHide").find(".RequestLocation").attr("value", CityID);
        $(".RequestLocationDivShowHide").find(".RequestLocation").each(function () {
            $(this).prop("checked", false).removeAttr("checked");
        });
        $(".RequestLocationDivShowHide").find(".RequestLocation").prop("checked", true).attr("checked", "checked");
    });
    $(document).on("change", "#WorkTeamLogoFile", function (e) {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#WorkTeamLogoFile").get(0);
            var files = fileUpload.files;
            $("#WorkTeamLogoimg").attr("src", URL.createObjectURL(files[0]));
        });

    });
    function EditWorkTeamLogo(FeedChannelID) {
        if (window.FormData !== undefined) {

            var fileUpload = $("#WorkTeamLogoFile").get(0);
            var files = fileUpload.files;
            var fileData = new FormData();
            for (var i = 0; i < files.length; i++) {
                fileData.append(FeedChannelID + "_" + files[i].name, files[i]);
            }
            if (files.length > 0) {
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=workteam/Logo',
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                        })
                    }
                });

            }
        }
    }
    $(document).on("click", ".OpenModalMember", function () {
        var Mode = $(this).attr("Mode");
        if (Mode == "Add") {
            $("#searchMember").modal("open");
        }
    });
    $(document).on("click", ".SetMember", function () {
        var ContactID = $(this).attr("ContactID");
        var Profile_Name = $(this).attr("Profile_Name");
        var Profile_Pic = $(this).attr("Profile_Pic");
        $("#SingleMemberTitle").attr("ContactID", ContactID);
        $("#SingleMemberLogo").attr("src", Profile_Pic);
        $("#SingleMemberTitle").html(Profile_Name);
        $("#searchMember").modal("close");
    });
    $(document).on("click", ".SetRoleToMember", function () {
        var RoleID = $(this).attr("RoleID");
        var RoleDescription = $(this).attr("RoleDescription");
        $("#MemberRole").attr("RoleID", RoleID);
        $("#MemberRole").attr("Role", RoleDescription);
        $("#MemberRole").html(RoleDescription);
        $("#searchRoleToMember").modal("close");
    });
    $(document).on("click", ".SetReportedToMember", function () {
        var ContactID = $(this).attr("ContactID");
        var Profile_Name = $(this).attr("Profile_Name");
        var Profile_Pic = $(this).attr("Profile_Pic");
        $("#SingleReportToMemberTitle").attr("ContactID", ContactID);
        $("#SingleReportToMemberLogo").attr("src", Profile_Pic);
        $("#SingleReportToMemberTitle").html(Profile_Name);
        $("#searchReportedToMember").modal("close");
    });
    $(document).on("click", ".AddMemberWorkTeam", function () {
        var WorkTeamID = $(this).attr("WorkTeamID");
        var MemberID = $("#SingleMemberTitle").attr("ContactID");
        var MemberRoleID = $("#MemberRole").attr("RoleID");
        var MemberRole = $("#MemberRole").attr("Role");
        var ReportingToMemberID = $("#SingleReportToMemberTitle").attr("ContactID");

        Insert_WorkteamMembers(WorkTeamID, MemberID, MemberRoleID, MemberRole, ReportingToMemberID, "", "");
    });
    function Insert_WorkteamMembers(WorkTeamID, MemberID, MemberRoleID, MemberRole, ReportingToMemberID, ReportingToMemberRoleID, ReportingTOMemberRole) {
        $.ajax({
            type: "GET",
            url: "/workplace/Insert_WorkteamMembers",
            data: {
                WorkTeamID: WorkTeamID, MemberID: MemberID, MemberRoleID: MemberRoleID, MemberRole: MemberRole, ReportingToMemberID: ReportingToMemberID,
                ReportingToMemberRoleID: ReportingToMemberRoleID, ReportingTOMemberRole: ReportingTOMemberRole
            },
            async: false,
            success: function () {
                Get_WorkteamMembers(WorkTeamID, "");
            }
        })
    }
    $scope.EditMemberDetails = function () {
        $scope.MemberDetails = this.x;
        $("#SingleMemberTitle").html($scope.MemberDetails.MemberTItle);
        $("#MemberRole").html($scope.MemberDetails.MemberRole);
        $("#SingleReportToMemberTitle").html($scope.MemberDetails.ReportingToMemberTItle);
    }
    $(document).on("click", ".DeleteMemberWorkTeam", function () {
        var WorkTeamID = $(this).attr("WorkTeamID");
        var MemberID = $(this).attr("MemberID");
        $.ajax({
            type: "GET",
            url: "/workplace/Delete_WorkteamMembers",
            data: {
                WorkTeamID: WorkTeamID, MemberID: MemberID
            },
            async: false,
            success: function () {
            }
        })
    });


    $(document).on("click", ".getGroupFiles", function () {
        GetAllDocumentsOfGroup();
    });


    function columnergrid() {
        var devicewidth = $(window).width();
        $("[mxeqlimgbox]").each(function () {
            var colval = $(this).attr("mxeqlimgbox")
            var gutterval = $(this).attr("gutter")
            var mxeql3_link_mr = $(this).attr("mxeql3_link_mr")
            var includeheight = $(this).attr("includeheight");
            var aftergutter = devicewidth - gutterval;
            var mxeql3img = aftergutter / colval;
            var linkwidth = mxeql3img - mxeql3_link_mr * 2;

            var linkheight = parseInt(includeheight) + mxeql3img;
            $(this).children().each(function () {
                //var includeheight = $(this).find(".includeheight").innerHeight();
                if ($(this).hasClass("checkdiv")) {
                    $(this).find("div.wh_container").css({ "width": linkwidth + "px", "height": mxeql3img + "px" })
                    $(this).css({ "width": linkwidth + "px", "height": linkheight + "px", "margin": mxeql3_link_mr + "px" })
                }
                else {
                    $(this).find("img").css({ "width": linkwidth + "px", "height": mxeql3img + "px" })
                    $(this).css({ "width": linkwidth + "px", "height": linkheight + "px", "margin": mxeql3_link_mr + "px" })
                }
            })
        });
    }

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
    $(document).on("click", ".ResetRequestFilter", function () {
        $(".ReqFilterOptionClose").each(function () {
            $(this).addClass("hide");
        });
        $(".ClearHtmlAll").each(function () {
            $(this).html("All");
        });
        $(".OneClickAllRequest").each(function () {
            $(this).prop("checked", false).removeAttr("checked");
        });
        $(".OneClickAllRequest").each(function () {
            $(".OneClickAllRequest[value='0']").prop("checked", true).attr("checked", "checked");
        });
    });
    $(document).on("click", ".ReqFilterOptionClose", function () {
        var From = $(this).attr("From");
        if (From == "Date") {
            $(".DateHtml").html("All");
            $(".ReqFilterOptionClose[From='Date']").addClass("hide");
            $(".GrapevineDate").each(function () {
                $(this).prop("checked", false).removeAttr("checked");
            });
            $(".GrapevineDate[value='0']").prop("checked", true).attr("checked", "checked");
        }
        else if (From == "Age") {
            $(".AgeHtml").html("All");
            $(".ReqFilterOptionClose[From='Age']").addClass("hide");
            $(".RequestedAge").each(function () {
                $(this).prop("checked", false).removeAttr("checked");
            });
            $(".RequestedAge[value='0']").prop("checked", true).attr("checked", "checked");
        }
        else if (From == "Gender") {
            $(".GenderHtml").html("All");
            $(".ReqFilterOptionClose[From='Gender']").addClass("hide");
            $(".RequestGender").each(function () {
                $(this).prop("checked", false).removeAttr("checked");
            });
            $(".RequestGender[value='0']").prop("checked", true).attr("checked", "checked");
        }
        else if (From == "ProfilePic") {
            $(".ProfilePicHtml").html("All");
            $(".ReqFilterOptionClose[From='ProfilePic']").addClass("hide");
            $(".RequestProfilePic").each(function () {
                $(this).prop("checked", false).removeAttr("checked");
            });
            $(".RequestProfilePic[value='0']").prop("checked", true).attr("checked", "checked");
        }
        else if (From == "Invited") {
            $(".InvitedHtml").html("All");
            $(".ReqFilterOptionClose[From='Invited']").addClass("hide");
            $(".RequestFilterInvited").each(function () {
                $(this).prop("checked", false).removeAttr("checked");
            });
            $(".RequestFilterInvited[value='0']").prop("checked", true).attr("checked", "checked");
        }
        else if (From == "Friends") {
            $(".FriendsHtml").html("All");
            $(".ReqFilterOptionClose[From='Friends']").addClass("hide");
            $(".RequestFriends").each(function () {
                $(this).prop("checked", false).removeAttr("checked");
            });
            $(".RequestFriends[value='0']").prop("checked", true).attr("checked", "checked");
        }
        else if (From == "Location") {
            $(".LocationHtml").html("All");
            $(".ReqFilterOptionClose[From='Location']").addClass("hide");
            $(".RequestLocation").each(function () {
                $(this).prop("checked", false).removeAttr("checked");
            });
            //$(".RequestLocationDivShowHide").addClass("hide");
            $(".RequestLocation[value='0']").prop("checked", true).attr("checked", "checked");
        }
        else if (From == "Groups") {
            $(".GroupManageHtml").html("All");
            $(".ReqFilterOptionClose[From='Groups']").addClass("hide");
            $(".RequestGroupManage").each(function () {
                $(this).prop("checked", false).removeAttr("checked");
            });
            $(".RequestGroupManage[value='0']").prop("checked", true).attr("checked", "checked");
        }
    });
    $(document).on("change", ".GrapevineDate", function () {
        if ($(this).attr("value") == "0") {
            $(".ReqFilterOptionClose[From='Date']").addClass("hide");
        }
        else {
            $(".ReqFilterOptionClose[From='Date']").removeClass("hide");
        }
        if (!$("#RequestFilterAll").hasClass("open")) {
            GetMembersForApproval();
        }
    });
    $(document).on("change", ".RequestedAge", function () {
        if ($(this).attr("value") == "0") {
            $(".ReqFilterOptionClose[From='Age']").addClass("hide");
        }
        else {
            $(".ReqFilterOptionClose[From='Age']").removeClass("hide");
        }
        if (!$("#RequestFilterAll").hasClass("open")) {
            GetMembersForApproval();
        }
    });

    $(document).on("change", ".RequestGender", function () {
        if ($(this).attr("value") == "0") {
            $(".ReqFilterOptionClose[From='Gender']").addClass("hide");
        }
        else {
            $(".ReqFilterOptionClose[From='Gender']").removeClass("hide");
        }
        if (!$("#RequestFilterAll").hasClass("open")) {
            GetMembersForApproval();
        }
    });
    $(document).on("change", ".RequestProfilePic", function () {
        if ($(this).attr("value") == "0") {
            $(".ReqFilterOptionClose[From='ProfilePic']").addClass("hide");
        }
        else {
            $(".ReqFilterOptionClose[From='ProfilePic']").removeClass("hide");
        }
        if (!$("#RequestFilterAll").hasClass("open")) {
            GetMembersForApproval();
        }
    });
    $(document).on("change", ".RequestFilterInvited", function () {
        if ($(this).attr("value") == "0") {
            $(".ReqFilterOptionClose[From='Invited']").addClass("hide");
        }
        else {
            $(".ReqFilterOptionClose[From='Invited']").removeClass("hide");
        }
        if (!$("#RequestFilterAll").hasClass("open")) {
            GetMembersForApproval();
        }
    });
    $(document).on("change", ".RequestFriends", function () {
        if ($(this).attr("value") == "0") {
            $(".ReqFilterOptionClose[From='Friends']").addClass("hide");
        }
        else {
            $(".ReqFilterOptionClose[From='Friends']").removeClass("hide");
        }
        if (!$("#RequestFilterAll").hasClass("open")) {
            GetMembersForApproval();
        }
    });
    $(document).on("change", ".RequestLocation", function () {
        if ($(this).attr("value") == "0") {
            $(".ReqFilterOptionClose[From='Location']").addClass("hide");
        }
        else {
            $(".ReqFilterOptionClose[From='Location']").removeClass("hide");
        }
        if (!$("#RequestFilterAll").hasClass("open")) {
            GetMembersForApproval();
        }
    });
    $(document).on("change", ".RequestGroupManage", function () {
        if ($(this).attr("value") == "0") {
            $(".ReqFilterOptionClose[From='Groups']").addClass("hide");
        }
        else {
            $(".ReqFilterOptionClose[From='Groups']").removeClass("hide");
        }
        if (!$("#RequestFilterAll").hasClass("open")) {
            GetMembersForApproval();
        }
    });
    $(document).on("click", ".ShowAllRequests", function () {
        GetMembersForApproval();
    });
    $(document).on("click", ".SaveFilters", function () {
        SaveReqFilters();
    });
    function GetMembersForApproval() {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = urlParam("FeedChannelID");
        var JoinedDays = $(".GrapevineDate:checked").attr("value");
        var RequestAge = $(".RequestedAge:checked").attr("value");
        var GenderID = $(".RequestGender:checked").attr("value");
        var Invited = $(".RequestInvited:checked").attr("value");
        var IsFriend = "0";
        var IsMutual = "0";
        var FriendType = $(".RequestFriends:checked").attr("value");
        if (FriendType == "1") {
            IsFriend = "0";
            IsMutual = "1";
        }
        else if (FriendType == "2") {
            IsFriend = "1";
            IsMutual = "0";
        }
        var NoProfilePicture = "0";
        var HasProfilePicture = "0";
        var ProfilePicType = $(".RequestProfilePic:checked").attr("value");
        if (ProfilePicType == "1") {
            NoProfilePicture = "0";
            HasProfilePicture = "1";
        }
        else if (ProfilePicType == "2") {
            NoProfilePicture = "1";
            HasProfilePicture = "0";
        }

        var InGroupsYouManage = "0";
        var NotInGroupsYouManage = "0";
        var GroupType = $(".RequestGroupManage:checked").attr("value");
        if (GroupType == "1") {
            InGroupsYouManage = "0";
            NotInGroupsYouManage = "1";
        }
        else if (GroupType == "2") {
            InGroupsYouManage = "1";
            NotInGroupsYouManage = "0";
        }
        var CityID = $(".RequestLocation:checked").attr("value");

        $http.get("/workplace/GetMembersForApproval?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&JoinedDays=" + JoinedDays +
            "&RequestAge=" + RequestAge + "&GenderID=" + GenderID + "&Invited=" + Invited + "&IsFriend=" + IsFriend + "&IsMutual=" + IsMutual + "&HasProfilePicture=" + HasProfilePicture +
            "&NoProfilePicture=" + NoProfilePicture + "&InGroupsYouManage=" + InGroupsYouManage + "&NotInGroupsYouManage=" + NotInGroupsYouManage + "&CityID=" + CityID).then(function mySuccess(response) {
                $scope.MembersForApproval = response.data;
            })

        BlueHighlight();
    }


    function SaveReqFilters() {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = urlParam("FeedChannelID");
        var JoinedGrapevineDays = $(".GrapevineDate:checked").attr("value");
        var RequestAge = $(".RequestedAge:checked").attr("value");
        var Gender = $(".RequestGender:checked").attr("value");
        var Invited = $(".RequestInvited:checked").attr("value");
        var Friends = "0";
        var MutualFriends = "0";
        var FriendType = $(".RequestFriends:checked").attr("value");
        if (FriendType == "1") {
            Friends = "0";
            MutualFriends = "1";
        }
        else if (FriendType == "2") {
            Friends = "1";
            MutualFriends = "0";
        }
        var NoProfilePicture = "0";
        var ProfilePicture = "0";
        var ProfilePicType = $(".RequestProfilePic:checked").attr("value");
        if (ProfilePicType == "1") {
            NoProfilePicture = "0";
            ProfilePicture = "1";
        }
        else if (ProfilePicType == "2") {
            NoProfilePicture = "1";
            ProfilePicture = "0";
        }

        var InGroupsYouManage = "0";
        var NotInGroupsYouManage = "0";
        var GroupType = $(".RequestGroupManage:checked").attr("value");
        if (GroupType == "1") {
            InGroupsYouManage = "0";
            NotInGroupsYouManage = "1";
        }
        else if (GroupType == "2") {
            InGroupsYouManage = "1";
            NotInGroupsYouManage = "0";
        }
        var LocationCityID = $(".RequestLocation:checked").attr("value");
        var ActionType = "Insert";
        var FilterID = "0";
        var GroupPageFeedChannelID = urlParam("FeedChannelID");
        var FilterName = $("#FilterName").val();
        $http.get("/workplace/crm_insert_member_request_filters?ActionType=" + ActionType + "&FilterID=" + FilterID + "&GroupPageFeedChannelID=" + GroupPageFeedChannelID +
            "&FilterName=" + FilterName + "&JoinedGrapevineDays=" + JoinedGrapevineDays + "&RequestAge=" + RequestAge + "&Gender=" + Gender + "&ProfilePicture=" + ProfilePicture +
            "&NoProfilePicture=" + NoProfilePicture + "&Invited=" + Invited + "&Friends=" + Friends + "&MutualFriends=" + MutualFriends + "&LocationCityID=" + LocationCityID +
            "&InGroupsYouManage=" + InGroupsYouManage + "&NotInGroupsYouManage=" + NotInGroupsYouManage).then(function mySuccess(response) {
            })
    }

    function GetFilters(FilterID, GroupPageFeedChannelID) {
        $http.get("/workplace/crm_get_member_request_filters?FilterID=" + FilterID + "&GroupPageFeedChannelID=" + GroupPageFeedChannelID).then(function mySuccess(response) {
            var Lists = $.parseJSON(response.data.ActionResult.result);
            if (FilterID == "0") {
                $scope.ReqFilterList = Lists.table;
            }
            else {
                $scope.SingleReqFilter = Lists.table[0];
                $(".ReqFilterOptionClose").each(function () {
                    $(this).addClass("hide");
                });
                $(".ClearHtmlAll").each(function () {
                    $(this).html("All");
                });
                $(".OneClickAllRequest").each(function () {
                    $(this).prop("checked", false).removeAttr("checked");
                });
                $(".OneClickAllRequest").each(function () {
                    $(".OneClickAllRequest[value='0']").prop("checked", true).attr("checked", "checked");
                });
                var Data = $scope.SingleReqFilter;
                var joinedgrapevinedays = Data.joinedgrapevinedays;
                if (joinedgrapevinedays != 0) {
                    $(".GrapevineDate[value='" + joinedgrapevinedays + "']").prop("checked", true).attr("checked", "checked");
                    $(".ReqFilterOptionClose[From='Date']").removeClass("hide");
                    $(".DateHtml").html($(".GrapevineDate:checked").attr("ReqText"));
                }

                var gender = Data.gender;
                if (gender != 0) {
                    $(".RequestGender[value='" + gender + "']").prop("checked", true).attr("checked", "checked");
                    $(".ReqFilterOptionClose[From='Gender']").removeClass("hide");
                    $(".GenderHtml").html($(".RequestGender:checked").attr("ReqText"));
                }
                var requestage = Data.requestage;
                if (requestage != 0) {
                    $(".RequestedAge[value='" + requestage + "']").prop("checked", true).attr("checked", "checked");
                    $(".ReqFilterOptionClose[From='Age']").removeClass("hide");
                    $(".AgeHtml").html($(".RequestedAge:checked").attr("ReqText"));
                }
                var invited = Data.invited;
                if (invited != 0) {
                    $(".RequestInvited[value='" + invited + "']").prop("checked", true).attr("checked", "checked");
                    $(".ReqFilterOptionClose[From='Invited']").removeClass("hide");
                    $(".InvitedHtml").html($(".RequestInvited:checked").attr("ReqText"));
                }
                var profilepicture = Data.profilepicture;
                var noprofilepicture = Data.noprofilepicture;
                if (profilepicture == true) {
                    $(".RequestProfilePic[value='1']").prop("checked", true).attr("checked", "checked");
                    $(".ReqFilterOptionClose[From='ProfilePic']").removeClass("hide");
                    $(".ProfilePicHtml").html($(".RequestProfilePic:checked").attr("ReqText"));
                }
                else if (noprofilepicture == true) {
                    $(".RequestProfilePic[value='2']").prop("checked", true).attr("checked", "checked");
                    $(".ReqFilterOptionClose[From='ProfilePic']").removeClass("hide");
                    $(".ProfilePicHtml").html($(".RequestProfilePic:checked").attr("ReqText"));
                }
                else {
                    $(".RequestProfilePic[value='0']").prop("checked", true).attr("checked", "checked");
                }
                var friends = Data.friends;
                var mutualfriends = Data.mutualfriends;
                if (friends == true) {
                    $(".RequestFriends[value='1']").prop("checked", true).attr("checked", "checked");
                    $(".ReqFilterOptionClose[From='Friends']").removeClass("hide");
                    $(".ProfilePicHtml").html($(".RequestFriends:checked").attr("ReqText"));
                }
                else if (mutualfriends == true) {
                    $(".RequestFriends[value='2']").prop("checked", true).attr("checked", "checked");
                    $(".ReqFilterOptionClose[From='Friends']").removeClass("hide");
                    $(".FriendsHtml").html($(".RequestFriends:checked").attr("ReqText"));
                }
                else {
                    $(".RequestFriends[value='0']").prop("checked", true).attr("checked", "checked");
                }
                var locationcityid = Data.locationcityid;
                var city = Data.city;
                if (locationcityid == 0) {
                    $(".RequestLocation[value='0']").prop("checked", true).attr("checked", "checked");
                }
                else {
                    $(".RequestLocationDivShowHide").removeClass("hide");
                    $(".RequestLocationDivText").html(city);
                    $(".RequestLocationDivShowHide").find(".RequestLocation").attr("value", locationcityid);

                    $(".RequestLocationDivShowHide").find(".RequestLocation").prop("checked", true).attr("checked", "checked");
                    $(".ReqFilterOptionClose[From='Location']").removeClass("hide");
                    $(".LocationHtml").html(city);
                }
                var ingroupsyoumanage = Data.ingroupsyoumanage;
                var notingroupsyoumanage = Data.notingroupsyoumanage;
                if (ingroupsyoumanage == true) {
                    $(".RequestGroupManage[value='1']").prop("checked", true).attr("checked", "checked");
                    $(".ReqFilterOptionClose[From='Groups']").removeClass("hide");
                    $(".GroupManageHtml").html($(".RequestGroupManage:checked").attr("ReqText"));
                }
                else if (notingroupsyoumanage == true) {
                    $(".RequestGroupManage[value='2']").prop("checked", true).attr("checked", "checked");
                    $(".ReqFilterOptionClose[From='Groups']").removeClass("hide");
                    $(".GroupManageHtml").html($(".RequestGroupManage:checked").attr("ReqText"));
                }
                else {
                    $(".RequestGroupManage[value='0']").prop("checked", true).attr("checked", "checked");
                }
                BlueHighlight();
            }
        })
    }
    $scope.GetSingleFilterDetail = function () {
        $(".highlightSelf").each(function () {
            $(this).removeClass("blue");
            $(this).addClass("grey");
        });
        $(this).addClass("blue");
        var FilterID = this.x.filterid;
        GetFilters(FilterID, urlParam("FeedChannelID"));
    }
    function BlueHighlight() {
        $(".highlight").each(function () {
            $(this).addClass("grey");
        });
        var JoinedGrapevineDays = $(".GrapevineDate:checked").attr("value");
        if (JoinedGrapevineDays != "0") {
            $(".highlightDays").addClass("blue");
        }
        var RequestAge = $(".RequestedAge:checked").attr("value");
        if (RequestAge != "0") {
            $(".highlightAge").addClass("blue");
        }
        var Gender = $(".RequestGender:checked").attr("value");
        if (Gender != "0") {
            $(".highlightGender").addClass("blue");
        }
        var Invited = $(".RequestInvited:checked").attr("value");
        if (Invited != "0") {
            $(".highlightInvited").addClass("blue");
        }
        var FriendType = $(".RequestFriends:checked").attr("value");
        if (FriendType != "0") {
            $(".highlightFriends").addClass("blue");
        }
        var ProfilePicType = $(".RequestProfilePic:checked").attr("value");
        if (ProfilePicType != "0") {
            $(".highlightProfilePic").addClass("blue");
        }
        var GroupType = $(".RequestGroupManage:checked").attr("value");
        if (GroupType != "0") {
            $(".highlightGroup").addClass("blue");
        }
        var LocationCityID = $(".RequestLocation:checked").attr("value");
        if (LocationCityID != "0") {
            $(".highlightCity").addClass("blue");
        }
        $(".highlight").each(function () {
            if ($(this).hasClass("blue")) {
                $(".highlightAll").addClass("blue");
            }
        });
    }
    $(document).on("click", ".GetAllApprovalList", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        GetMembersForApproval(LoginFeedChannelID, urlParam("FeedChannelID"), "0", "0", "0", "0");
        GetFilters("0", urlParam("FeedChannelID"));
    });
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
        var FeedTypeID = "0";
        if (ParticipantTypeID == "0") {
            FeedTypeID = "1";
        }
        if (ParticipantName.trim() == "Share to Your Story") {
            var ShareText = $("#Share_Text").val();
            var NewFeedID = Insert_Crm_Feed_SharePost(FeedID, FeedChannelID, ShareText, "4", "", "0");
            crm_insert_feed_stories("Insert", FeedChannelID, NewFeedID, "72", "0");
            $("#sharepost").modal("close");
            //crm_get_Feed_Stories(SelfStories, PageNo, SearchID, IgnoreHoursToKeepLive, FeedChannelID, PageSize, ListingID, ActivityID)
            //crm_get_Feed_Stories("1", "1", "0", "1", "0", "40", 0, 0);
            M.toast({ html: "Story created..!!" }, 1000);
            setTimeout(function () {
                $("#toast-container").hide();
            }, 1000)
        }
        else {
            if (ParticipantName.trim() == "Share to a Page's Story") {
                $("#sharepostwithother").attr("ShareTo", "Story");
            }
            else {
                $("#sharepostwithother").attr("ShareTo", "Feed");
            }
            GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, "1", SearchString, "1", "20");
        }
        //GetAllSharePostToEntities(ParticipantTypeID, ParticipantName, From, FeedTypeID, "1");
    });
    function GetAllSharePostToEntities(ParticipantTypeID, ShareToPostHeader, From, FeedTypeID, WhereOneCanPostOnly) {
        $http.get("/workplace/GetSharePostToEntities?ParticipantTypeID=" + ParticipantTypeID + "&Type=" + From + "&FeedTypeID=" + FeedTypeID + "&WhereOneCanPostOnly=" + WhereOneCanPostOnly).then(function mySuccess(response) {
            if (From == "Share") {
                $scope.ShareToEntity = response.data;
                $(".sharepost_popup").attr("IsMessageFeed", FeedTypeID);
            }
            else {
                $scope.SharePostToEntities = response.data;
                $("#TaggedShareToEntity").html("");
                $("#onfriendstimeline").modal("open");
                $("#ShareToPostHeader").html(ShareToPostHeader);
            }
        });
    }

    function MessageGrapevine(FeedChannelLogo, FeedChannelGroupID, FeedChannelID, FeedChannelTitle) {
        if (FeedChannelID == "") {
            FeedChannelID = urlParam("FeedChannelID");
            $("#SingleHeader").addClass("d-none");
            $("#SingleHeader").addClass("hide");
            $("#GroupHeader").removeClass("d-none");
            $("#GroupHeader").removeClass("hide");
            $("#BroadcastHeader").addClass("d-none");
            $("#BroadcastHeader").addClass("hide");
            $("#PageHeader").addClass("d-none");
            $("#PageHeader").addClass("hide");
            var MembersName = "";
            $("#GroupMembers").html("");
            var j = 0;
            $.each($scope.GroupAdminMembers._GroupAdminMembers, function (i) {
                if ($scope.GroupAdminMembers._GroupAdminMembers[i].active == "1") {
                    if (MembersName == "") {
                        j = 1;
                        MembersName = $scope.GroupAdminMembers._GroupAdminMembers[i].full_name.split(" ")[0];
                    }
                    else {
                        if (j <= 2) {
                            j = j + 1;
                            MembersName = MembersName + ", " + $scope.GroupAdminMembers._GroupAdminMembers[i].full_name.split(" ")[0];
                        }
                        else {
                            return;
                        }

                    }
                }

            });
            $("#GroupMembers").html(MembersName + "...");
        }
        GetChatBackground(User_FeedChannelID);
        GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
        $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
        $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
        $(".MessageBoxUserProfileName").html(FeedChannelTitle);
        $("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
        $("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
        var ParticipantTypeID = urlParam("ParticipantTypeID");
        $("#SendMessage").attr("ParticipantTypeID", ParticipantTypeID);
        var User_FeedChannelID = $("#user_FeedChannelID").val();
        //var FeedChannelID = $(this).attr("sendToFeedChannelID");
        var pubnubchannel = "";
        if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
            pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
        }
        else {
            pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
        }
        pubnub_FeedChannelID = pubnubchannel;
        SearchFriendsPartial("", "0", "0", "1", "50");
        $("#typingstatus").addClass("d-none");
        pubnub.subscribe({ channels: [FeedChannelID], withPresence: true });
        GetAllMessages(FeedChannelID, "0", "1", "", "", "0");
    }

    function GetAllFeedLabels(LabelGroupID, FeedChannelID, FeedTypeiD, LoginFeedChannelID) {
        $http.get("/workplace/GetAllFeedLabels?LabelGroupID=" + LabelGroupID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&FeedTypeiD=" + FeedTypeiD).then(function mySuccess(response) {
            $scope.AllFeedLabel = response.data;
        })
    }
    function GetAllMessages(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, type) {

        $.ajax({
            type: "GET",
            url: "/workplace/GetAllMessages",
            data: { FeedChannelID: FeedChannelID, SearchID: SearchID, PageNo: PageNo, SearchString: SearchString, CustomFriendListID: CustomFriendListID, FeedID: FeedID },
            async: true,
            success: function (response) {
                if (PageNo != "1") {
                    if (response != "No Record") {
                        $("#AllMessages").prepend(response);
                        $(".w100_parent").parent().addClass("w100");
                    }

                }
                else {
                    if (FeedID != "0") {
                        if (type == "Reply") {
                            $("#AllMessages").prepend(response);
                        }
                        else {
                            $("#InfoMessage").html(response);
                            $(".w100_parent").parent().addClass("w100");
                        }

                    }
                    else {
                        $("#AllMessages").html(response);
                        $(".w100_parent").parent().addClass("w100");
                    }
                }
                BindJsForHold();
                MessageFeedLocation();
                dom_pxvalue();
                $('.materialboxed').materialbox();


            }
        })
    }
    function MessageFeedLocation() {
        $(".MessageFeedLocation").each(function () {
            var Latitude = $(this).attr("Latitude");
            var Longitude = $(this).attr("Longitude");
            var address = $(this).attr("address");
            SetMessagemapToLocation(Latitude, Longitude, address, $(this));
        });
    }
    var geocoder = "";
    var map = "";
    function SetMessagemapToLocation(Latitude, Longitude, address, element) {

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
        map.setOptions({ draggable: false });
        var marker = new google.maps.Marker({
            map: "",
            position: latlng
        });
        $('<div/>').addClass('centerMarker').appendTo(map.getDiv())
            //do something onclick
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
        //} else {
        //alert('Geocode was not successful for the following reason: ' + status);
        //    }
        //});
    }

    $(document).on("click", ".OpenActivityAction", function () {
        var ActivityID = $(this).attr("ActivityID");
        $(".CancelActivity").attr("ActivityID", ActivityID);
    })
    $(document).on("click", ".CancelActivity", function () {
        var ActivityID = $(this).attr("ActivityID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Feed_Cancel_activity",
            data: { ActivityID: ActivityID },
            async: false,
            success: function (response) {
                M.toast({ html: "Event Cancelled" }, 1000);
            }
        })
    })

    //$(document).on("click", ".SeeallMembers", function () {
    //    $http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + $scope.urlParam('FeedChannelID') + "&PageNo=1&PageSize=100").then(function mySuccess(response) {
    //        $scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);
    //        $scope.GroupAdminMembers1 = $scope.GroupRecord.table[0];
    //        $scope.GroupAdminMembers1._GroupAdminMembers = $scope.GroupRecord.table1;

    //        $scope.GroupAdminMembers1._GroupMembers = $scope.GroupRecord.table2;
    //        $scope.GroupAdminMembers1._crm_FeedLocation = $scope.GroupRecord.table3[0];
    //        $scope.GroupAdminMembers1._GroupQuestions = $scope.GroupRecord.table4;
    //        $scope.GroupAdminMembers1._GroupRules = $scope.GroupRecord.table5;

    //        $scope.GroupAdminMembers1._GroupSettings = $scope.GroupRecord.table7;
    //    })
    //})
    $(document).on("click", ".SeeallCommonMembers", function () {
        GetGroupMembersCommon("0", "0", "0", "0", "1", "1", "20");
    })
    $(document).on("click", ".SeeallRecentMembers", function () {
        GetGroupMembersCommon("1", "0", "0", "0", "0", "1", "20");
    })
    $(document).on("click", ".OpenGetGroupMembers", function () {
        GetGroupMembersCommon("0", "0", "0", "0", "1", "1", "5");
        GetGroupMembersCommon("1", "0", "0", "0", "0", "1", "5");
    })
    $(document).on("click", ".AdminGroupMembers", function () {
        GetGroupMembersCommon("0", "0", "1", "0", "0", "1", "50");
    });
    $(document).on("click", ".InvitedGroupMembers", function () {
        GetGroupMembersCommon("0", "1", "0", "0", "0", "1", "20");
    });
    $(document).on("click", ".BlockedGroupMembers", function () {
        GetGroupMembersCommon("0", "0", "0", "1", "0", "1", "20");
    });
    var Load = 0;
    function GetGroupMembersCommon(RecentFlag, InvitedFlag, AdminFlag, BlockedFlag, OthersFlag, PageNo, PageSize) {
        $http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + $scope.urlParam('FeedChannelID') + "&PageNo=" + PageNo + "&PageSize=" + PageSize + "&RecentFlag=" + RecentFlag + "&InvitedFlag=" + InvitedFlag + "&AdminFlag=" + AdminFlag + "&BlockedFlag=" + BlockedFlag + "&OthersFlag=" + OthersFlag).then(function mySuccess(response) {
            $scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);
            Load = 0;
            if (RecentFlag == "1") {
                if (PageNo == "1") {
                    $scope.RecentMembers = $scope.GroupRecord.table1;
                }
                else {
                    $scope.RecentMembers = $scope.RecentMembers.concat($scope.GroupRecord.table1);
                }
                $scope.RecentPageNo = PageNo;
            }
            else if (InvitedFlag == "1") {
                if (PageNo == "1") {
                    $scope.InvitedMember = $scope.GroupRecord.table1;
                }
                else {
                    $scope.InvitedMember = $scope.InvitedMember.concat($scope.GroupRecord.table1);
                }
                $scope.InvitedPageNo = PageNo;
            }
            else if (AdminFlag == "1") {
                if (PageNo == "1") {
                    $scope.AdminMembers = $scope.GroupRecord.table1;
                }
                else {
                    $scope.AdminMembers = $scope.AdminMembers.concat($scope.GroupRecord.table1);
                }
                $scope.AdminPageNo = PageNo;
            }
            else if (BlockedFlag == "1") {
                if (PageNo == "1") {
                    $scope.BlockedMembers = $scope.GroupRecord.table1;
                }
                else {
                    $scope.BlockedMembers = $scope.BlockedMembers.concat($scope.GroupRecord.table1);
                }
                $scope.BlockedPageNo = PageNo;
            }
            else if (OthersFlag == "1") {
                if (PageNo == "1") {
                    $scope.OthersMembers = $scope.GroupRecord.table1;
                }
                else {
                    $scope.OthersMembers = $scope.OthersMembers.concat($scope.GroupRecord.table1);
                }
                $scope.OthersPageNo = PageNo;
            }
        })
    }
    $("#detailgroup_memberiner_seeallthings,#detailgroup_memberiner_seeallfriends").scroll(function (e) {
        var ele = $(this).find(".FriendsDiv").last();
        if (ele.length > 0) {
            var pos = $(ele)[0].getBoundingClientRect();

            if (parseFloat(pos.top) <= $(window).height()) {
                $("#detailgroup_memberiner_seeallthings").addClass("bottomloader");
                $("#detailgroup_memberiner_seeallfriends").addClass("bottomloader");
                var PageNo = $scope.OthersPageNo;
                PageNo = parseInt(PageNo) + 1;
                if (!isNaN(PageNo)) {
                    if (Load == 0) {
                        Load = 1;
                        GetGroupMembersCommon("0", "0", "0", "0", "1", PageNo, "20");
                    }
                }
                $("#detailgroup_memberiner_seeallthings").removeClass("bottomloader");
                $("#detailgroup_memberiner_seeallfriends").removeClass("bottomloader");
            }
        }

    });
    $("#detailgroup_memberiner_seeall").scroll(function (e) {
        var ele = $(this).find(".FriendsDiv").last();

        if (ele.length > 0) {
            var pos = $(ele)[0].getBoundingClientRect();

            if (parseFloat(pos.top) <= $(window).height()) {
                $("#detailgroup_memberiner_seeall").addClass("bottomloader");
                var PageNo = $scope.OthersPageNo;
                PageNo = parseInt(PageNo) + 1;
                if (!isNaN(PageNo)) {
                    if (Load == 0) {
                        Load = 1;
                        GetGroupMembersCommon("1", "0", "0", "0", "0", PageNo, "20");
                    }
                }
                $("#detailgroup_memberiner_seeall").removeClass("bottomloader");
            }
        }

    });
    $("#membership").scroll(function (e) {
        if ($("#blocked").hasClass("active")) {
            var ele = $("#blocked").find(".SelectMember").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $(window).height()) {
                    $("#membership").addClass("bottomloader");
                    var PageNo = $scope.BlockedPageNo;
                    PageNo = parseInt(PageNo) + 1;
                    if (!isNaN(PageNo)) {
                        if (Load == 0) {
                            Load = 1;
                            GetGroupMembersCommon("0", "0", "0", "1", "0", PageNo, "20");
                        }
                    }
                    $("#membership").removeClass("bottomloader");
                }
            }
        }
        else if ($("#admins").hasClass("active")) {
            var ele = $("#admins").find(".SelectMember").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $(window).height()) {
                    $("#membership").addClass("bottomloader");
                    var PageNo = $scope.AdminPageNo;
                    PageNo = parseInt(PageNo) + 1;
                    if (!isNaN(PageNo)) {
                        if (Load == 0) {
                            Load = 1;
                            GetGroupMembersCommon("0", "0", "1", "0", "0", PageNo, "20");
                        }
                    }
                    $("#membership").removeClass("bottomloader");
                }
            }
        }
        else if ($("#invited").hasClass("active")) {
            var ele = $("#invited").find(".InvitedDiv").last();
            if (ele.length > 0) {
                var pos = $(ele)[0].getBoundingClientRect();

                if (parseFloat(pos.top) <= $(window).height()) {
                    $("#membership").addClass("bottomloader");
                    var PageNo = $scope.InvitedPageNo;
                    PageNo = parseInt(PageNo) + 1;
                    if (!isNaN(PageNo)) {
                        if (Load == 0) {
                            Load = 1;
                            GetGroupMembersCommon("0", "1", "0", "0", "0", PageNo, "20");
                        }
                    }
                    $("#membership").removeClass("bottomloader");
                }
            }
        }

    });
    //$(".memberscrollload").scroll(function () {

    //    var button = $(this);
    //    if ($(this).find(".feedonStart").hasClass("active")) {
    //        var From = $(this).attr("From");
    //        var windowheight = $(this).height();
    //        var documentheight = $(this).find(".myfeeddocument").height();
    //        var scrolltop = $(this).scrollTop();

    //        var x = scrolltop + windowheight;


    //        if (x == documentheight || x > documentheight) {

    //            //var PageNo = $("#detailgroup_memberiner_seeall").attr("PageNo");
    //            var PageNo = $scope.OthersPageNo;

    //            PageNo = parseInt(PageNo) + 1;
    //            var RecentFlag = "0";
    //            var OthersFlag = "1";
    //            if (From == "Recent") {
    //                RecentFlag = "1";
    //                OthersFlag = "0";
    //                PageNo = $scope.RecentPageNo;
    //                PageNo = parseInt(PageNo) + 1;
    //            }
    //            $http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + $scope.urlParam('FeedChannelID') + "&PageNo=" + PageNo + "&PageSize=20&RecentFlag=" + RecentFlag + "&InvitedFlag=0&AdminFlag=0&BlockedFlag=0&OthersFlag=" + OthersFlag).then(function mySuccess(response) {

    //                $scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);
    //                //$scope.GroupAdminMembers1 = $scope.GroupAdminMembers1.concat($scope.GroupRecord.table[0]);

    //                if (RecentFlag == "1") {
    //                    $scope.RecentMembers = $scope.RecentMembers.concat($scope.GroupRecord.table1);
    //                }
    //                else if (OthersFlag == "1") {
    //                    $scope.OthersMembers = $scope.OthersMembers.concat($scope.GroupRecord.table1);
    //                }
    //                //if ($scope.GroupRecord.table1.length > 0) {
    //                //    $("#detailgroup_memberiner_seeall").attr("PageNo", PageNo)
    //                //    $scope.GroupAdminMembers1._GroupAdminMembers = $scope.GroupAdminMembers1._GroupAdminMembers.concat($scope.GroupRecord.table1);
    //                //}

    //                //$scope.GroupAdminMembers1._GroupMembers = $scope.GroupRecord.table2;
    //                //$scope.GroupAdminMembers1._crm_FeedLocation = $scope.GroupRecord.table3[0];
    //                //$scope.GroupAdminMembers1._GroupQuestions = $scope.GroupRecord.table4;
    //                //$scope.GroupAdminMembers1._GroupRules = $scope.GroupRecord.table5;

    //                //$scope.GroupAdminMembers1._GroupSettings = $scope.GroupRecord.table7;

    //                angular.forEach($scope.GroupAdminMembers1._GroupAdminMembers._GroupAdminMembers, function (currentAlbum) {
    //                    var duplicates = $scope.GroupAdminMembers1._GroupAdminMembers.filter(function (el) {
    //                        return el.MemberID == currentAlbum.MemberID && el.email == currentAlbum.email;
    //                    }).length
    //                    if (!duplicates) {
    //                        console.log("PUSH ---->", duplicates);
    //                        currentAlbum.id = $scope.GroupAdminMembers1._GroupAdminMembers.length + 1
    //                        $scope.GroupAdminMembers1._GroupAdminMembers.push(currentAlbum);
    //                    } else {
    //                        console.log("DONT PUSH ---->", duplicates);
    //                    }
    //                });


    //                //$.each(response.data._GroupAdminMembers, function (i) {
    //                //    $scope.GroupAdminMembers._GroupAdminMembers.push(response.data._GroupAdminMembers[i]);
    //                //})

    //            });

    //        }



    //    }

    //});
    function GetLocalityID(Place) {
        var LocalityID = "";
        $.ajax({
            type: "GET",
            url: "https://www.oxyzenhomes.com/RentalApp/Property/FindLocalityCity",
            data: { country: "", state: "", City: "", Locality: "", Pincode: "", address: Place },
            async: false,
            success: function (response) {
                LocalityID = response.LocalityID;
            }
        });
        return LocalityID;
    }
    function Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, Place_ID, CheckInFlag, PlaceName) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_location",
            data: { FeedID: FeedID, Longitude: Longitude, Latitude: Latitude, LocalityID: LocalityID, Place: Place, PlaceID: PlaceID, CheckInFlag: CheckInFlag, PlaceName: PlaceName },
            async: false,
            success: function (response) {
                //window.location.href = "/workplace/Index";
            }
        })
    }

    function formatBytes(bytes, decimals) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
    function DeleteTempFiles(FeedChannelID, FeedObjectFilePath) {
        $.ajax({
            type: "GET",
            url: "/workplace/DeleteFileFromFtp",
            data: { FeedChannelID: FeedChannelID, FeedObjectFilePath: FeedObjectFilePath },
            async: false,
            success: function (response) {
            }
        });
    }

    var files_duration = [];
    var vid = document.createElement('video');
    $(document).on("change", "#SendToPost", function () {

        var FeedChannelID = urlParam("FeedChannelID");
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {
                fileUpload = $("#SendToPost").get(0);
                var file_name = "";
                var files = fileUpload.files;
                var fileData = new FormData();
                var FileSize = "";
                for (var i = 0; i < files.length; i++) {

                    if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {

                        if (files[i].type.indexOf("video") != -1) {
                            var file = files[i];
                            var reader = new FileReader();
                            var fileType = file.type;
                            console.log("type", fileType);
                            reader.addEventListener("load", function () {
                                var dataUrl = reader.result;
                                var videoId = "videoMain";
                                var $videoEl = $('<video id="' + videoId + '" class="hide"></video>');
                                $("body").append($videoEl);
                                $videoEl.attr('src', dataUrl);

                                var videoTagRef = $videoEl[0];
                                videoTagRef.addEventListener('loadedmetadata', function (e) {
                                    $scope.videoWidth = videoTagRef.videoWidth;
                                    $scope.videoHeight = videoTagRef.videoHeight;
                                    console.log(videoTagRef.videoWidth, videoTagRef.videoHeight);
                                });

                            }, false);

                            if (file) {
                                reader.readAsDataURL(file);
                            }
                        }


                        var fileURL = URL.createObjectURL(files[i]);

                        vid.src = fileURL;
                        // wait for duration to change from NaN to the actual duration
                        vid.ondurationchange = function () {

                            files_duration.push(this.duration);
                        };

                    }
                    else {
                        files_duration.push("0.0");
                    }
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                    sessionStorage.setItem("Name", files[i].name);
                    sessionStorage.setItem("File", files[i]);
                    fileData.append(files[i].name, files[i]);
                }
                if (FileSize > 100000) {
                    $("#filedownload_progress").modal("open");
                }
                FileSize = formatBytes(FileSize, 2);
                DeleteTempFiles(FeedChannelID, "");
                $(".FileProgressFileName").html(file_name);
                $(".FileProgressSize").html(FileSize);
                $(".FileProgress[progresstype='Loading']").removeClass("d-none");
                $(".FileProgress[progresstype='Complete']").addClass("d-none");
                $(".FileProgress[progresstype='Error']").addClass("d-none");

                $.ajax({
                    type: 'POST',
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedChannelID,
                    data: fileData,
                    contentType: false,
                    cache: false,
                    processData: false,
                    beforeSend: function () {
                    },
                    error: function () {
                        M.toast({ html: "Check your network, try again." }, 1000);
                    },
                    success: function (response) {
                        $.each(response, function (i) {
                            var duration = files_duration[i];
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            var videoWidth = "0";
                            var videoHeight = "0";
                            if (FeedObjectTypeID == "6") {
                                videoWidth = $scope.videoWidth;
                                videoHeight = $scope.videoHeight;
                            }
                            UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, duration, videoWidth, videoHeight);
                        })
                        var ContactID = $("#customer_applicant").val();
                        var inputlength = $(".SearchID").length;
                        var SearchID = $(".SearchID")[inputlength - 1];
                        SearchID = $(SearchID).val();
                        crm_feed_remove_searchResults(SearchID);
                        window.location.href = "/workplace/Post_Feed?FeedChannelID=" + urlParam("FeedChannelID") + "&Page=Group&backpage=" + window.location.href.replace(/&/g, "!");
                    }
                });
            }
        })
        //    if (window.FormData !== undefined) {
        //        fileUpload = $("#SendToPost").get(0);
        //        var files = fileUpload.files;
        //        //var Propertyid = fileUpload.attributes[3].nodeValue
        //        // Create FormData object
        //        var fileData = new FormData();
        //        // Looping over all files and add it to FormData object
        //        for (var i = 0; i < files.length; i++) {
        //            sessionStorage.setItem("Name", files[i].name);
        //            sessionStorage.setItem("File", files[i]);
        //            fileData.append(files[i].name, files[i]);
        //        }         
        //        $.ajax({
        //            cache: false,
        //            type: "POST",
        //            url: '/workplace/SendFileToFTP?FolderPath=' + urlParam("FeedChannelID")+'&website_id=9',
        //            //url: '/workplace/SendFileToPost?FeedChannelID=' + urlParam("FeedChannelID"),
        //            data: fileData,
        //            processData: false,
        //            contentType: false,
        //            complete: function (response) {
        //                var ContactID = $("#customer_applicant").val();
        //                var inputlength = $(".SearchID").length;
        //                var SearchID = $(".SearchID")[inputlength - 1];
        //                SearchID = $(SearchID).val();
        //                crm_feed_remove_searchResults(SearchID);
        //                response = JSON.parse(response.responseText);
        //                $.each(response, function (i) {
        //                    var url = response[i].FileUrl;
        //                    var ImageFileLength = response[i].ImageFileLength;
        //                    var FeedObjectTypeID = response[i].FeedObjectTypeID;
        //                    UpdateTempFile(urlParam("FeedChannelID"), url, ImageFileLength, FeedObjectTypeID,"0.0");
        //                });
        //                window.location.href = "/workplace/Post_Feed?FeedChannelID=" + urlParam("FeedChannelID") + "&Page=Group&backpage=" + window.location.href.replace(/&/g, "!");
        //            }
        //        });
        //    }
    })

    function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID) {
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
                    , IsPosted: "1", ActivityID: ActivityID, ListingID: ListingID, CustomFriendListID: CustomFriendListID, FeedID: FeedID
                },
                async: false,
                success: function (response) {
                    //alert('inserted');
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
                                    //if (BackToPage != "") {
                                    //    var backurl = urlParam("backpage");
                                    //    if (backurl.indexOf("~") != -1) {
                                    //        window.location.href = backurl.replace(/~/g, "&");
                                    //    }
                                    //    else {
                                    //        window.location.href = backurl.replace(/!/g, "&");
                                    //    }
                                    //}

                                }

                            })
                        }
                    }
                    if (Type == "Text") {
                        var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
                        if (CustomFriendListID != undefined) {
                            FeedChannelID = "0";
                        }
                        if (CustomFriendListID != undefined && CustomFriendListID != "0" && CustomFriendListID != "") {
                            GetAllMessages("0", "0", "1", "", CustomFriendListID, "0");

                        }
                        //
                    }



                }

            })
            //return FeedID;
            resolve(true);
        })


    }


    $(document).on("click", ".AddFriends", function () {
        var ContactID = $(this).attr("ParticipantID");
        var FeedChannelID = $(this).attr("ChannelID");
        var Button = $(this);
        $.ajax({
            type: "GET",
            url: "/workplace/InsertInvitations",
            data: { ToApplicantID: ContactID, FeedChannelID: "0" },
            async: false,
            success: function (response) {
                $(Button).addClass("disabled");
                $(Button).html("Request Sent");
            }
        });
    });

    $(document).on("change", ".ShareGroupPrivacyType", function () {
        $(".ShareGroupPrivacyType").removeAttr("checked");
        $(this).attr("checked", true);
    })

    $(document).on("change", ".CustomList", function () {
        if ($(".CustomList:checked").length > 0) {
            $(".tooltipped").html("<i class='material-icons  rectbadge-icon'>people</i> Custom List");
            $(".FriendsExcept").removeAttr("checked");
            $(".FriendsExcept").prop("checked", false);
            $(".SpecificFriends").removeAttr("checked");
            $(".SpecificFriends").prop("checked", false);
            $(".GroupPrivacyType").removeAttr("checked");
            $(".GroupPrivacyType").prop("checked", false);
            $(".GroupPrivacyType[value='8']").prop("checked", true);
        }
        else {
            $(".GroupPrivacyType").removeAttr("checked");
            $(".GroupPrivacyType").prop("checked", false);
            $(".GroupPrivacyType[value='4']").prop("checked", true);
        }
    });
    $(document).on("change", ".FriendsExcept", function () {
        if ($(".FriendsExcept:checked").length > 0) {
            $(".tooltipped").html("<i class='material-icons  rectbadge-icon'>people</i> Friends; except:" + $($(".FriendsExcept:checked")[0]).attr("fname"));
            $(".SpecificFriends").removeAttr("checked");
            $(".SpecificFriends").prop("checked", false);
            $(".CustomList").removeAttr("checked");
            $(".CustomList").prop("checked", false);
            $(".GroupPrivacyType").removeAttr("checked");
            $(".GroupPrivacyType").prop("checked", false);
            $(".GroupPrivacyType[value='5']").prop("checked", true);
        }
        else {
            $(".GroupPrivacyType").removeAttr("checked");
            $(".GroupPrivacyType").prop("checked", false);
            $(".GroupPrivacyType[value='4']").prop("checked", true);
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
            $(".CustomList").removeAttr("checked");
            $(".CustomList").prop("checked", false);
            $(".FriendsExcept").removeAttr("checked");
            $(".FriendsExcept").prop("checked", false);
            $(".GroupPrivacyType").removeAttr("checked");
            $(".GroupPrivacyType").prop("checked", false);
            $(".GroupPrivacyType[value='6']").prop("checked", true);
        }
        else {
            $(".GroupPrivacyType").removeAttr("checked");
            $(".GroupPrivacyType").prop("checked", false);
            $(".GroupPrivacyType[value='4']").prop("checked", true);
        }

    });

    $(document).ready(function () {
        if (urlParam("ShowAlbum") == "Yes") {
            $("#upload_albums_tab_viewscreen").modal("open");
            GetAllAlbums(urlParam("AlbumID"), "0", "4", "", urlParam("FeedChannelID"), "1");
        }
        else {
            //GetAllAlbums("0", "0", "1", "", urlParam("FeedChannelID"),"1");

        }
        if (urlParam("SinglePage") == "SinglePage") {
            $("#FeedsTabs").addClass("hide");
        }
        if (urlParam("PageType") == "MobileOxyzen") {
            $("#backtohome").addClass("d-none");
        }
        else {
            $("#backtohome").removeClass("d-none");
        }
        if (urlParam("From") == "Share" || urlParam("From") == "Notification") {
            $("#backtohomefromiframe").show();
            $(document).on("click", "#backtohomefromiframe", function () {
                window.location.href = "/Grapevine/Index.html";
            })
        }
        var FeedChannelID = urlParam("FeedChannelID");
        //$(".ShareInvitationLink").attr("href", "intent://ShareToAnother&amp;https://www.grapevine.work/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&ContactID=&From=Share#Intent;scheme=https;");
        if (window.location.href.indexOf("Feeds_UserGroup") != -1) {
            $(".ShareInvitationLink").attr("Url", "https://www.grapevine.work/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&ContactID=&ParticipantTypeID=7&From=Share");
        }
        else {
            $(".ShareInvitationLink").attr("Url", "https://www.grapevine.work/workplace/Feeds_Groups?FeedChannelID=" + FeedChannelID + "&ContactID=&ParticipantTypeID=9&From=Share");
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
    $(document).on("click", "#backtohome", function () {
        var backurl = urlParam("backpage");
        var inputlength = $(".SearchID").length;
        var SearchID = $(".SearchID")[inputlength - 1];

        SearchID = $(SearchID).val();
        crm_feed_remove_searchResults(SearchID);
        var ParticipantTypeID = urlParam("ParticipantTypeID");
        if (backurl.replace(/!/g, "&").replace(/~/g, "&").indexOf("?") != -1) {
            window.location.href = backurl.replace(/!/g, "&").replace(/~/g, "&") + "&ParticipantTypeID=" + ParticipantTypeID;
        }
        else {
            window.location.href = backurl.replace(/!/g, "&").replace(/~/g, "&") + "?ParticipantTypeID=" + ParticipantTypeID;
        }

    });
    $(document).on("click", "#gotopost", function () {
        var backurl = urlParam("backpage");
        var FeedChannelID = urlParam("FeedChannelID");
        var inputlength = $(".SearchID").length;
        var SearchID = $(".SearchID")[inputlength - 1];

        SearchID = $(SearchID).val();
        crm_feed_remove_searchResults(SearchID);
        var ActivityID = $(this).attr("ActivityID");
        var FeedID = $(this).attr("FeedID");
        if (ActivityID == undefined) {
            ActivityID = "0";
        }
        if (FeedID == undefined) {
            FeedID = "0";
        }
        window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&ActivityID=" + ActivityID + "&FeedID=" + FeedID + "&Page=Group&backpage=" + window.location.href.replace(/&/g, "~");
    });
    $(document).on("click", ".FeedBy_Feeds", function () {
        $(".FeedBy_Feeds").removeClass("active");
        $(this).addClass("active");
        var Name = $(this).attr("value");
        $("#feedby").html(Name);
        GetAllFeedsSearch("");
    });
    $(document).on("keyup", ".FilterFeed", function () {
        var SearchString = $(this).val();
        GetAllFeedsSearch(SearchString);
    })

    function GetAllFeedsSearch(SearchString) {

        //var FeedBy = $(".FeedBy_Feeds.active").attr("value");
        var FeedBy = $(".FeedBy_Feeds[checked]").attr("value");
        if (FeedBy == "All") {
            FeedBy = "";
            $("#feedby").html("All");
        }
        else {
            $("#feedby").html(FeedBy);
        }
        var FeedChannelID = urlParam("FeedChannelID");
        var PageName = $(".GetAllFeeds.active").attr("Type");
        ParticipantTypeID = urlParam("ParticipantTypeID");
        if (ParticipantTypeID == "7") {
            PageName = "Group";
        }
        else if (ParticipantTypeID == "9") {
            PageName = "Workteam";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { PageName: PageName, FeedChannelID: FeedChannelID, FeedBy: FeedBy, ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: SearchString, Isposted: "1" },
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
    $(document).on("click", ".PendingFeeds", function () {
        GetAllFeedsPending();
        var FeedChannelID = urlParam("FeedChannelID");
        $("#ReportedPost").html("");
        Get_feed_reportFeed("Get", "0", FeedChannelID, "0", "0", "0", "", "1");

    })
    $scope.GetUserSavedPreferencesJson = function () {
        $http.get("/workplace/GetUserSavedPreferencesJson").then(function (response) {
            $scope.UserSavedPreferences = response.data;
            GetAllFeedsSearch("", "HomePage", $scope.UserSavedPreferences.FeedByDescription);

        })
    }
    $scope.GetUserSavedPreferencesJson();
    function GetAllFeedsPending() {

        //var FeedBy = $(".FeedBy_Feeds.active").attr("value");
        var FeedBy = $(".FeedBy_Feeds[checked]").attr("value");
        if (FeedBy == "All") {
            FeedBy = "";
            $("#feedby").html("All");
        }
        else {
            $("#feedby").html(FeedBy);
        }
        var FeedChannelID = urlParam("FeedChannelID");
        var PageName = $(".GetAllFeeds.active").attr("Type");
        ParticipantTypeID = urlParam("ParticipantTypeID");
        if (ParticipantTypeID == "7") {
            PageName = "Group";
        }
        else if (ParticipantTypeID == "9") {
            PageName = "Workteam";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: {
                PageName: PageName, FeedChannelID: FeedChannelID, FeedBy: FeedBy, ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", Isposted: "1",
                Visible: "0"
            },
            async: true,
            success: function (response) {
                $("#AllPendingfeeds").html(response);
                if (response.trim() == "") {
                    $(".PendingPostShowHide").addClass("hide");
                }
                else {
                    $(".PendingPostShowHide").removeClass("hide");
                    var Length = 0;
                    $("#AllPendingfeeds").find(".mypost").each(function () {
                        Length = Length + 1;
                    })
                    if (Length != 0) {
                        $(".PendingPostLength").attr("notification_count", Length);
                    }
                }
            }
        });
    }
    $(document).on("click", ".GetDetailPendingPost", function () {
        var FeedID = $(this).attr("FeedID");
        var FeedByFeedChannelID = $(this).attr("FeedByFeedChannelID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        var FeedByContactid = $(this).attr("FeedByContactid");
        $(".ReportPost").attr("FeedID", FeedID);
        $(".ApprovePost_Preapprove").attr("FeedID", FeedID);
        $(".ApprovePost_Preapprove").attr("FeedByContactid", FeedByContactid);
        $(".ApprovePost_Preapprove").attr("FeedChannelTitle", FeedChannelTitle);
        $(".ApprovePost_Preapprove").attr("FeedByFeedChannelID", FeedByFeedChannelID);
        $(".FeedByTitle").html(FeedChannelTitle);

    });
    $(document).on("click", ".ApprovePost_Preapprove", function () {
        var FeedID = $(this).attr("FeedID");
        var Visible = $(this).attr("Visible");
        crm_update_Pendingfeed(FeedID, Visible, "0");
        var GroupPageFeedChannelID = urlParam("FeedChannelID");
        var PostByFeedChannelID = $(this).attr("FeedByFeedChannelID");
        crm_post_auto_approve("Insert", GroupPageFeedChannelID, PostByFeedChannelID);
        $("#AllPendingfeeds").find(".mypost[FeedID='" + FeedID + "']").remove();

    });
    $(document).on("click", ".ApprovePendingPost", function () {
        var FeedID = $(this).attr("FeedID");
        var Visible = $(this).attr("Visible");
        crm_update_Pendingfeed(FeedID, Visible, "0");
        $(this).closest(".mypost").remove();
    });
    $(document).on("click", ".DeclinePendingPost", function () {
        var FeedID = $(this).attr("FeedID");
        var IsFlagged = $(this).attr("IsFlagged");
        crm_update_Pendingfeed(FeedID, Visible, IsFlagged);
        $(this).closest(".mypost").remove();
    });
    $(document).on("click", ".DeleteBlockPost", function () {
        var FeedID = $(".ApprovePost_Preapprove").attr("FeedID");
        var ContactID = $(".ApprovePost_Preapprove").attr("FeedByContactid");
        var FeedChannelID = urlParam("FeedChannelID");
        BlockMember(ContactID, FeedChannelID, "Blocked");
        DeletePost(FeedID, "0");
        var LoginFeeedChannelID = $("#user_FeedChannelID").val();
        var PostedByFeedChannelID = $(".ApprovePost_Preapprove").attr("FeedByFeedChannelID");
        var DaysBack = "0";
        if ($("#DeleteDaysBack").prop("checked")) {
            DaysBack = "1";
        }
        else {
            DaysBack = "0";
        }
        var DeleteComments = "0";
        if ($("#DeleteComments").prop("checked")) {
            DeleteComments = "1";
        }
        else {
            DeleteComments = "0";
        }
        var DeletePolls = "0";
        if ($("#PedingPostFeedbackAdmin").prop("checked")) {
            DeletePolls = "1";
        }
        else {
            DeletePolls = "0";
        }
        var DeleteInvitedMembers = "0";
        if ($("#PedingPostFeedbackAdmin").prop("checked")) {
            DeleteInvitedMembers = "1";
        }
        else {
            DeleteInvitedMembers = "0";
        }
        var DeleteFromAllMyGroups = "0";
        if ($("#PedingPostFeedbackAdmin").prop("checked")) {
            DeleteFromAllMyGroups = "1";
        }
        else {
            DeleteFromAllMyGroups = "0";
        }
        crm_delete_group_feed(LoginFeeedChannelID, FeedChannelID, PostedByFeedChannelID, DaysBack, DeleteComments, DeletePolls, DeleteInvitedMembers, DeleteFromAllMyGroups);
        $("#AllPendingfeeds").find(".mypost[FeedID='" + FeedID + "']").remove();
    });
    $(document).on("click", ".DeclineFeedbackPost", function () {
        var FeedID = $(".ApprovePost_Preapprove").attr("FeedID");
        var ContactID = $(".ApprovePost_Preapprove").attr("FeedByContactid");
        var FeedChannelID = urlParam("FeedChannelID");
        var PedingPostFeedbackText = $("#PedingPostFeedbackText").val();
        var PedingPostFeedbackAdmin = "0";
        if ($("#PedingPostFeedbackAdmin").prop("checked")) {
            PedingPostFeedbackAdmin = "1";
        }
        else {
            PedingPostFeedbackAdmin = "0";
        }
        var RuleID = "";
        $(".PendingPostRuleID:checked").each(function () {
            if (RuleID == "") {
                RuleID = $(this).attr("RuleSortOrder");
            }
            else {
                RuleID = RuleID + "," + $(this).attr("RuleSortOrder");
            }
        })
        var IsFlagged = "1";//Decline Post
        crm_update_Pendingfeed(FeedID, "0", IsFlagged);
        crm_insert_feed_post_rejection_feedback("Insert", FeedChannelID, FeedID, PedingPostFeedbackText, RuleID, PedingPostFeedbackAdmin);
    });
    function DeletePost(FeedID, DeleteMode) {
        var ContactID = $("#customer_applicant").val();
        $.ajax({
            type: "GET",
            url: "/workplace/DeletePost",
            data: { FeedID: FeedID, DeleteMode: DeleteMode, ContactID: ContactID },
            async: true,
            success: function (response) {
            }
        })
    }
    function crm_insert_feed_post_rejection_feedback(ActionType, GroupPageFeedChannelID, FeedID, AdminNotes, RuleIDs, ShowAdminName) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_post_rejection_feedback",
            data: { ActionType: ActionType, GroupPageFeedChannelID: GroupPageFeedChannelID, FeedID: FeedID, AdminNotes: AdminNotes, RuleIDs: RuleIDs, ShowAdminName: ShowAdminName },
            async: false,
            success: function (response) {
                M.toast({ html: "Report Submitted." }, 1000);
                $("#DeclineFeedbackPendingPost").modal("close");
                $("#more_pendingPost_options").modal("close");
                $("#AllPendingfeeds").find(".mypost[FeedID='" + FeedID + "']").remove();
            }
        })
    }
    function crm_delete_group_feed(LoginFeeedChannelID, GroupFeedChannelID, PostedByFeedChannelID, DaysBack, DeleteComments, DeletePolls, DeleteInvitedMembers, DeleteFromAllMyGroups) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_delete_group_feed",
            data: {
                LoginFeeedChannelID: LoginFeeedChannelID, GroupFeedChannelID: GroupFeedChannelID, PostedByFeedChannelID: PostedByFeedChannelID, DaysBack: DaysBack,
                DeleteComments: DeleteComments, DeletePolls: DeletePolls, DeleteInvitedMembers: DeleteInvitedMembers, DeleteFromAllMyGroups: DeleteFromAllMyGroups
            },
            async: false,
            success: function (response) {
            }
        })
    }

    $(document).on("click", ".ReportGroupWorkteam", function () {
        var ActionType = "Insert";
        var FeedChannelID = urlParam("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedReportReasonID = $(".SubReasons:checked").attr("FeedReportReasonID");
        var FeedReportSubReasonID = $(".SubReasons:checked").attr("FeedReportSubReasonID");
        crm_insert_feed_reportFeed(ActionType, "0", FeedChannelID, LoginFeedChannelID, FeedReportReasonID, FeedReportSubReasonID, "");
    });
    $(document).on("click", ".ReportPost", function () {
        var ActionType = "Insert";
        var FeedID = $(this).attr("FeedID");
        var From = $(this).attr("From");
        var FeedChannelID = "0";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedReportReasonID = $(".SubReasonsPost:checked").attr("FeedReportReasonID");
        var FeedReportSubReasonID = $(".SubReasonsPost:checked").attr("FeedReportSubReasonID");
        var FeedReportReasonText = $(".SubReasonsPost:checked").attr("FeedReportReasonText");
        var FeedReportSubReasonText = $(".SubReasonsPost:checked").attr("FeedReportSubReasonText");
        if (From == "Feeds") {
            FeedChannelID = urlParam("FeedChannelID");
            crm_insert_feed_reportFeed(ActionType, FeedID, FeedChannelID, LoginFeedChannelID, FeedReportReasonID, FeedReportSubReasonID, "");
            $(".ThanksReasonText").html(FeedReportReasonText);
            $(".ThanksSubReasonText").html(FeedReportSubReasonText);
            $("#ReportThanks").modal("open");
        }
        else {
            crm_insert_feed_reportFeed(ActionType, FeedID, FeedChannelID, LoginFeedChannelID, FeedReportReasonID, FeedReportSubReasonID, "");
            var IsFlagged = "1";//Decline Post
            crm_update_Pendingfeed(FeedID, "0", IsFlagged);
        }

    });
    $(document).on("click", ".BindReportReason", function () {
        var From = $(this).attr("From");
        if (From == "Feeds") {
            $(".ReportHeader1").html("Report Post to Admins");
            $(".ReportHeader2").html("Let the admins know what's wrong with this post. No one else will see your name or the content of this report.");
        }
        else if (From == "PendingPost") {
            $(".ReportHeader1").html("Decline and Report post");
            $(".ReportHeader2").html("If someone  is in  immediate danger,get help before reporting to Grapevine. Don't wait");
        }
        var ActionType = "Get Reasons";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_insert_feed_reportFeed(ActionType, "0", "0", LoginFeedChannelID, "0", "0", "");
        $scope.ReportSubReason = [];
    });
    $(document).on("click", ".BindReportSubReason", function () {
        var FeedReportReasonID = $(this).attr("FeedReportReasonID");
        var FeedReportReasonText = $(this).attr("FeedReportReasonText");
        var ActionType = "Get SubReasons";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        //$(".ReportListText").html(" " + FeedReportReasonText);
        crm_insert_feed_reportFeed(ActionType, "0", "0", LoginFeedChannelID, FeedReportReasonID, "0", "");
    });

    function crm_insert_feed_reportFeed(ActionType, FeedID, FeedChannelID, LoginFeedChannelID, FeedReportReasonID, FeedReportSubReasonID, ReportReasonText) {
        $http.get("/workplace/crm_insert_feed_reportFeed?ActionType=" + ActionType + "&FeedID=" + FeedID + "&FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&FeedReportReasonID=" + FeedReportReasonID + "&FeedReportSubReasonID=" + FeedReportSubReasonID + "&ReportReasonText=" + ReportReasonText).then(function mySuccess(response) {
            if (ActionType == "Get Reasons") {
                $scope.ReportReason = response.data._ReportReasonList;
            }
            else if (ActionType == "Get SubReasons") {
                $scope.ReportSubReason = response.data._ReportReasonSubList;
            }
            else if (ActionType == "Get") {
                $scope.ReportList = response.data._ReportList;
            }
            else if (ActionType == "Insert") {
                M.toast({ html: "Report Submitted." }, 1000);
                $("#ReportGroupWorkteamNext").modal("close");
                $("#ReportGroupWorkteam").modal("close");
                $("#DeclineReportPendingPost").modal("close");
                $("#DeclineReportNextPendingPost").modal("close");
                $("#AllPendingfeeds").find(".mypost[FeedID='" + FeedID + "']").remove();
            }
        });
    }
    function Get_feed_reportFeed(ActionType, FeedID, FeedChannelID, LoginFeedChannelID, FeedReportReasonID, FeedReportSubReasonID, ReportReasonText, ReportStatusID) {
        $http.get("/workplace/crm_insert_feed_reportFeed?ActionType=" + ActionType + "&FeedID=" + FeedID + "&FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&FeedReportReasonID=" + FeedReportReasonID + "&FeedReportSubReasonID=" + FeedReportSubReasonID + "&ReportReasonText=" + ReportReasonText + "&ReportStatusID=" + ReportStatusID).then(function mySuccess(response) {
            $scope.ReportedFeedList = response.data._ReportList;
            $scope.ReportListString = response.data._ReportStringFields;
            var Data = $scope.ReportedFeedList;
            var outputArray = [];
            var Length = 0;
            $.each(Data, function (i) {
                if ((jQuery.inArray(Data[i].FeedID, outputArray)) == -1) {
                    outputArray.push(Data[i].FeedID);

                    var FeedID = Data[i].FeedID;
                    if (FeedID != "0") {
                        Length = Length + 1;
                        GetReportedPostFeed(FeedID);
                    }
                }
            })
            if (Length != 0) {
                $(".ReportedContentShowHide").removeClass("hide");
                $(".ReportedContentLength").attr("notification_count", Length);
            }
            var Final = outputArray;
        });
    }
    $(document).on("click", ".DeleteReportedPost", function () {
        var FeedID = $(this).attr("FeedID");
        var FeedByContact_Name = $("#ReportedPost[FeedID='" + FeedID + "']").find(".mypost").attr("FeedByContact_Name");
        var FeedByContactid = $("#ReportedPost[FeedID='" + FeedID + "']").find(".mypost").attr("FeedByContactid");
        var FeedbyFeedChannelID = $("#ReportedPost[FeedID='" + FeedID + "']").find(".mypost").attr("FeedbyFeedChannelID");
        $(".ReportPostRemoveTitle").html(FeedByContact_Name);
        $(".FeedByDetails").attr("FeedbyFeedChannelID", FeedbyFeedChannelID);
        $(".FeedByDetails").attr("FeedByContactid", FeedByContactid);
        var FeedChannelID = $(this).attr("FeedChannelID");
        var ReportedbyFeedChannelID = $(this).attr("ReportedbyFeedChannelID");
        DeletePost(FeedID, DeleteMode);
        crm_insert_feed_reportFeed("Update Status", FeedID, FeedChannelID, ReportedbyFeedChannelID, "0", "0", "");
        $("#ReportedContent").find(".ReportedContentDiv[FeedID='" + FeedID + "']").remove();
        $("#ReportedContentOnRemove").modal("open");
    });
    $(document).on("click", ".KeepReportedPost", function () {
        var FeedID = $(this).attr("FeedID");
        var FeedChannelID = $(this).attr("FeedChannelID");
        var ReportedbyFeedChannelID = $(this).attr("ReportedbyFeedChannelID");
        crm_insert_feed_reportFeed("Update Status", FeedID, FeedChannelID, ReportedbyFeedChannelID, "0", "0", "");
        $("#ReportedContent").find(".ReportedContentDiv[FeedID='" + FeedID + "']").remove();
    });
    //$(document).on("click", ".GetReport", function () {
    //    var FeedChannelID = urlParam("FeedChannelID");
    //    $("#ReportedPost").html("");
    //    Get_feed_reportFeed("Get", "0", FeedChannelID, "0", "0", "0", "","1");
    //});
    function GetReportedPostFeed(FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: {
                FeedChannelID: "0", ContactID: "", FeedBy: "", PageNo: "1", SearchID: "0", FeedID: FeedID, ActivityID: "0", ListingID: "0", Isposted: "1",
                ExcludeContactID: "0", DateUpto: "0"
            },
            async: true,
            success: function (response) {
                $("#ReportedPost[FeedID='" + FeedID + "']").append(response);
                $("#ReportedPost[FeedID='" + FeedID + "']").find(".EventsOnFeeds").addClass("hide");
                $("#ReportedPost[FeedID='" + FeedID + "']").find(".post_feedback").addClass("hide");
            }
        });
    }
    $(document).on("click", ".GetAnnouncements_tab", function () {
        GetAllFeedsAnnouncements();
    });
    function crm_update_Pendingfeed(FeedID, Visible, IsFlagged) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feedSingle",
            data: {
                FeedID: FeedID, Visible: Visible, IsFlagged: IsFlagged
            },
            async: false,
            success: function (response) {
                if (Visible == "0") {
                    M.toast({ html: "Post Declined." }, 1000);
                }
                else {
                    M.toast({ html: "Post Approved." }, 1000);
                }
            }
        });
    }
    function crm_post_auto_approve(ActionType, GroupPageFeedChannelID, PostByFeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_post_auto_approve",
            data: {
                ActionType: ActionType, GroupPageFeedChannelID: GroupPageFeedChannelID, PostByFeedChannelID: PostByFeedChannelID
            },
            async: false,
            success: function (response) {
            }
        });
    }
    function GetAllFeedsAnnouncements() {

        var FeedBy = $(".FeedBy_Feeds.active").attr("value");
        //var FeedBy = $(".FeedBy_Feeds[checked]").attr("value");
        if (FeedBy == "All") {
            FeedBy = "";
            $("#feedby").html("All");
        }
        else {
            $("#feedby").html(FeedBy);
        }
        var FeedChannelID = urlParam("FeedChannelID");
        var PageName = $(".GetAllFeeds.active").attr("Type");
        ParticipantTypeID = urlParam("ParticipantTypeID");
        if (ParticipantTypeID == "7") {
            PageName = "Group";
        }
        else if (ParticipantTypeID == "9") {
            PageName = "Workteam";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: { PageName: PageName, FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", Isposted: "1", Announcement: "1" },
            async: false,
            success: function (response) {
                $("#allfeedsAnnouncements").html(response);
            }
        });
    }
    $scope.SelectMember = function () {
        //$(document).on("click", ".SelectMember", function () {
        var Full_name = this.x.full_name;
        var ContactID = this.x.memberid;
        $(".AdminMembers").html(Full_name);
        $(".AdminMembers").attr("ContactID", ContactID);
        var FeedChannelID = this.x.feedchannel_id;
        $(".AdminMembers").attr("FeedChannelID", FeedChannelID);

        var FeedChannelTitle = this.x.full_name;
        var FeedChannelGroupID = this.x.memberid;
        var FeedChannelLogo = this.x.profilepic;
        $(".setUserMessageBoxpop").attr("FeedChannelID", FeedChannelID);
        $(".setUserMessageBoxpop").attr("FeedChannelTitle", FeedChannelTitle);
        $(".setUserMessageBoxpop").attr("FeedChannelGroupID", FeedChannelGroupID);
        $(".setUserMessageBoxpop").attr("FeedChannelLogo", FeedChannelLogo);
        //$(".setUserMessageBoxpop").addClass("setUserMessageBox");
        $(".setUserMessageBoxpop").addClass("gotofeedsgroup");

    }
    $(document).on("click", ".addmemberadin_mortr", function () {
        var type = $(this).attr("type");
        if (type == "AddAdmin") {
            $(".AddAdmins").attr("RoleID", "1");
            $(".Admin_Header").html("Add Admin");
            $(".admins_div").removeClass("hide");
            $(".moderator_div").addClass("hide");
            $(".moderator_div").find(".user_for_Admins").prop("checked", false);
        }
        else {
            $(".moderator_div").removeClass("hide");
            $(".Admin_Header").html("Add Moderators");
            $(".admins_div").find(".user_for_Admins").prop("checked", false);
            $(".admins_div").addClass("hide");
            $(".AddAdmins").attr("RoleID", "2");
        }
    });
    $(document).on("click", ".AddAdmins", function () {
        var RoleID = $(this).attr("RoleID");
        if ($(".user_for_Admins:checked").length > 0) {
            $(".user_for_Admins:checked").each(function () {
                var contactid = $(this).attr("contactid");
                var FeedChannelID = urlParam("FeedChannelID");
                MakeAdmin(contactid, FeedChannelID, RoleID);

                //$scope.GetGroupMembersDetailsTab();
            });
        }
        else {
            alert("Please select a member.");
        }

    });

    $(document).on("click", ".MemberActionReport", function () {
        var FeedbyFeedChannelID = $(this).attr("FeedbyFeedChannelID");
        var GroupPageFeedChannelID = urlParam("FeedChannelID");
        crm_post_auto_approve("Delete", GroupPageFeedChannelID, FeedbyFeedChannelID);
    });
    $(document).on("click", ".MemberActionReport", function () {
        var ContactID = $(this).attr("FeedByContactid");
        var FeedChannelID = urlParam("FeedChannelID");
        var From = $(this).attr("From");
        if (From == "Block") {
            BlockMember(ContactID, FeedChannelID, "Blocked");
        }
        else if (From == "Mute") {
            MuteMember(ContactID, FeedChannelID);
        }
        else if (From == "Remove") {
            RemoveMember(ContactID, FeedChannelID, "0");
        }
    });
    $(document).on("click", ".BlockPendingReqMember", function () {
        var ContactID = $(this).attr("ContactID");
        var FeedChannelID = urlParam("FeedChannelID");
        BlockMember(ContactID, FeedChannelID, "Blocked");
    });
    $(document).on("click", ".MembersAction", function () {
        var Action = $(this).attr("Action");
        var ContactID = $(".AdminMembers").attr("ContactID");
        var FeedChannelID = urlParam("FeedChannelID");
        if (Action == "Make Admin") {
            MakeAdmin(ContactID, FeedChannelID, "1");
        }
        else if (Action == "Remove Member") {
            RemoveMember(ContactID, FeedChannelID, "0");
        }
        else if (Action == "Block Member") {
            BlockMember(ContactID, FeedChannelID, "Blocked");
        }
        else if (Action == "UnBlock Member") {
            BlockMember(ContactID, FeedChannelID, "Active");
        }
        else if (Action == "Mute Member") {
            MuteMember(ContactID, FeedChannelID);
        }
        else if (Action == "Remove as Admin") {
            RemoveAdmin(ContactID, FeedChannelID, "1");
        }
        else if (Action == "Remove as Moderator") {
            RemoveAdmin(ContactID, FeedChannelID, "2");
        }
        else if (Action == "View Profile") {
            var inputlength = $(".SearchID").length;
            var SearchID = $(".SearchID")[inputlength - 1];

            SearchID = $(SearchID).val();
            crm_feed_remove_searchResults(SearchID);
            var MemberFeedChannelID = $(".AdminMembers").attr("FeedChannelID");
            $('#gravine_browser').modal("open");
            $("iframe[name=gravine_browser]").attr("src", "/workplace/User_Profile?Contact_ID=" + ContactID + "&FeedChannelID=" + MemberFeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!"));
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
            //    window.location.href = "/workplace/User_Profile?Contact_ID=" + ContactID + "&FeedChannelID=" + MemberFeedChannelID+"&backpage=" + window.location.href.replace(/&/g, "~");
        }
        CloseModals();
    });
    function RemoveAdmin(ContactID, FeedChannelID, AdminRoleID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_admin",
            data: { FeedChannelID: FeedChannelID, AdminRoleID: AdminRoleID, ContactID: ContactID, TypeAction: "Remove" },
            async: false,
            success: function (response) {
                //GetGroupMembersDetailsPartial(FeedChannelID);
                $scope.GetGroupAdminMembers();
                $scope.GetGroupMembersDetailsTab();


            }
        })
    }
    function CloseModals() {
        $("#RemoveModeratorsMembers").modal("close");
        $("#AddMembers").modal("close");
        $("#UnblockMembers").modal("close");
        $("#RemoveAdminMembers").modal("close");
    }
    function MakeAdmin(ContactID, FeedChannelID, AdminRoleID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_admin",
            data: { FeedChannelID: FeedChannelID, AdminRoleID: AdminRoleID, ContactID: ContactID, TypeAction: "Add" },
            async: false,
            success: function (response) {
                $scope.GetGroupAdminMembers();
                $scope.GetGroupMembersDetailsTab();

                //GetGroupMembersDetailsPartial(FeedChannelID);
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
                $scope.GetGroupAdminMembers();
                $scope.GetGroupMembersDetailsTab();

                //GetGroupMembersDetailsPartial(FeedChannelID);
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
                $scope.GetGroupAdminMembers();
                $scope.GetGroupMembersDetailsTab();

                //GetGroupMembersDetailsPartial(FeedChannelID);
            }
        })
    }
    function MuteMember(ContactID, FeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Mute_friend",
            data: { FeedChannelID: FeedChannelID, ContactID: ContactID },
            async: false,
            success: function (response) {
                $scope.GetGroupAdminMembers();
                $scope.GetGroupMembersDetailsTab();

                //GetGroupMembersDetailsPartial(FeedChannelID);
            }
        });
    }
    function GetGroupMembersDetailsPartial(FeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetGroupMembersDetailsPartial",
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                $("#MembersDetails").html(response);
                $('.tabs').tabs();
            }
        })
    }


    $(document).on("change", "#UpdateCoverPhotoWorkTeam", function () {
        resizePhotos(this).then((response) => {
            WorkTeamLogo(urlParam("FeedChannelID"), "Cover");
        });
    });

    $(document).on("change", "#UpdateCoverPhotoGroup", function () {
        resizePhotos(this).then((response) => {
            UploadGroupCoverPhoto(urlParam("FeedChannelID"), "Cover");
        });
    });
    $(document).on("change", "#UpdateLogoPhotoGroup", function () {
        resizePhotos(this).then((response) => {
            UploadGroupCoverPhoto(urlParam("FeedChannelID"), "Logo");
        });
    });

    function UploadGroupCoverPhoto(FeedChannelID, PhotoType) {
        if (window.FormData !== undefined) {
            var fileUpload = "";
            var files = "";
            if (PhotoType == "Cover") {
                fileUpload = $("#UpdateCoverPhotoGroup").get(0);
                files = fileUpload.files;
            }
            else if (PhotoType == "Logo") {
                fileUpload = $("#UpdateLogoPhotoGroup").get(0);
                files = fileUpload.files;
            }


            //var Propertyid = fileUpload.attributes[3].nodeValue
            // Create FormData object
            var fileData = new FormData();

            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(FeedChannelID + "_" + files[i].name, files[i]);
            }


            var path = "Groups/" + PhotoType;
            $.ajax({
                cache: false,
                type: "POST",

                url: '/workplace/SendFileToFTP?FolderPath=' + path,
                //url: '/workplace/UploadGroupLogo?FeedChannelID=' + FeedChannelID + '&PhotoType=' + PhotoType,
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        if (PhotoType == "Logo") {
                            crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                        }
                        else {
                            crm_update_feed_coverPhoto_profilePic(FeedChannelID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "");
                        }

                    })

                    if (FeedChannelID != "" && FeedChannelID != "0") {
                        $scope.GetGroupAdminMembers();
                        GetAllFeedsSearch("");
                        $("#editgroupphoto").modal("close");
                    }

                }
            });
        }
    }



    function WorkTeamLogo(FeedChannelID, PhotoType) {
        if (window.FormData !== undefined) {

            var fileUpload = $("#UpdateCoverPhotoWorkTeam").get(0);
            var files = fileUpload.files;
            //var Propertyid = fileUpload.attributes[3].nodeValue
            // Create FormData object
            var fileData = new FormData();

            // Looping over all files and add it to FormData object


            for (var i = 0; i < files.length; i++) {
                fileData.append(FeedChannelID + "_" + files[i].name, files[i]);
            }


            var path = "workteam/" + PhotoType;

            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/SendFileToFTP?FolderPath=' + path,
                //url: '/workplace/UploadWorkTeamLog?WorkTeamID=' + FeedChannelID + '&PhotoType=Cover',
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        if (PhotoType == "Logo") {
                            crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", url.replace("https://cdn.grapevine.work/grapevine.work", ""));
                        }
                        else {
                            crm_update_feed_coverPhoto_profilePic(FeedChannelID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "");
                        }

                    })

                    if (FeedChannelID != "" && FeedChannelID != "0") {
                        $scope.GetGroupAdminMembers();
                        GetAllFeedsSearch("");
                        $("#editgroupphoto").modal("close");
                    }

                }
            });
        }
    }

    function crm_update_feed_coverPhoto_profilePic(FeedChannelID, CoverPhoto, ProfilePic) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_coverPhoto_profilePic",
            data: { FeedChannelID: FeedChannelID, CoverPhoto: CoverPhoto, ProfilePic: ProfilePic },
            async: false,
            success: function (response) {

            }

        })
    }

    $(document).on("click", ".selectAlbum", function () {
        var AlbumID = $(this).attr("AlbumID");
        var AlbumName = $(this).attr("AlbumName");
        var FeedID = $(this).attr("FeedID");
        GetAllAlbums(AlbumID, "0", "4", AlbumName, urlParam("FeedChannelID"), "1");
        GetAllFeedsDetailsForJson(FeedID);

        //GetAllAlbums(AlbumID);
    })
    $(document).on("click", ".GetFeedDetailsOfEvent", function () {
        FeedID = $(this).attr("FeedID");
        GetAllFeedsDetailsForJson(FeedID);
    })

    function GetAllFeedsDetailsForJson(FeedID) {
        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() + "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=0&ContactID=&FeedBy=&PageNo=1&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=0&ActivityID=0&ListingID=0").then(function mySuccess(response) {
            $scope.AllFeeds = response.data;
        });
    }
    $(document).on("click", "#CreateAlbum", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var AlbumName = $("#AlbumName").val();
        var AlbumDescription = $("#AlbumDescription").val();
        var AlbumObjectTypeID = "5";

        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_New_Album",

            data: { FeedChannelID: FeedChannelID, AlbumID: "0", AlbumName: AlbumName, AlbumDescription: AlbumDescription, AlbumObjectTypeID: "5", AlbumVisibilityID: "4", AlbumTypeID: "1" },
            async: false,
            success: function (response) {
                $scope.AlbumName = AlbumName;
                GetAllAlbums(response, "0", "4", "", urlParam("FeedChannelID"), "1")
                ////GetAllAlbums(response);
                //$("#upload_albums_tab_viewscreen").modal("open");
                //$("#UploadAlbumPhotos").attr("AlbumID", response);
                GetAllActivities("1", "3");
                $(".selectAlbum").click();
            }

        });
    });



    $(document).on("change", "#UploadEventAlbumPhotos", function () {
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {
                var ActivityID = $("#UploadEventAlbumPhotos").attr("ActivityID");

                var TextMessage = "";

                fileUpload = $("#UploadEventAlbumPhotos").get(0);
                var files = fileUpload.files;
                var FeedChannelID = urlParam("FeedChannelID");
                // Create FormData object
                var fileData = new FormData();
                var FeedObjectTypeID = "5";
                var FeedByID = "1";
                var FeedVisibilityID = "4";
                var ApplicationFeedEventType_ID = "1";
                var Target_ID = "1";
                var BOTID = "0";
                var FeedByContactid = "";
                var Type = "Photos";
                var FeedID = crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "0", Type, i, ActivityID);


                for (var i = 0; i < files.length; i++) {

                    fileData.append(files[i].name, files[i]);
                }
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/UploadFiles?FeedID=' + FeedID + '&type=0&ObjectSourceID=2',
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (data) {
                        GetAllActivitiesOnActivityID(FeedID, FeedChannelID, "2", ActivityID);
                        Get_Feed_FileObjectPathJson("0", "0", ActivityID);
                    }
                });

            }
        });
    })
    $(document).on("change", "#UploadAlbumPhotos", function () {
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {
                var FeedChannelID = urlParam("FeedChannelID");

                fileUpload = $("#UploadAlbumPhotos").get(0);

                var AlbumID = $("#UploadAlbumPhotos").attr("AlbumID");
                var files = fileUpload.files;

                //var Propertyid = fileUpload.attributes[3].nodeValue
                // Create FormData object
                var fileData = new FormData();

                // Looping over all files and add it to FormData object
                for (var i = 0; i < files.length; i++) {

                    fileData.append(files[i].name, files[i]);
                }

                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedChannelID,
                    //url: '/workplace/SendFileToPost?FeedChannelID=' + FeedChannelID,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        var backurl = urlParam("backpage");
                        var FeedChannelID = urlParam("FeedChannelID");
                        var inputlength = $(".SearchID").length;
                        var SearchID = $(".SearchID")[inputlength - 1];

                        SearchID = $(SearchID).val();
                        crm_feed_remove_searchResults(SearchID);
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            UpdateTempFile(urlParam("FeedChannelID"), url, ImageFileLength, FeedObjectTypeID, "0.0");
                        });
                        var customer_applicant = $("#customer_applicant").val();

                        window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&ContactID=" + customer_applicant + "&PhotoType=" + AlbumID + "&Page=Group&backpage=" + window.location.href.replace(/&/g, "~");

                    }
                });
            }
        });
    })
    function GetAllAlbums(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum) {
        if (PageID == undefined || PageID == "") {
            PageID = "1";
        }
        if (PageSize == undefined || PageSize == "") {
            PageSize = "20";
        }
        if (SearchString == undefined) {
            SearchString = "";
        }
        if (IncludePublicAlbum == undefined) {
            IncludePublicAlbum = "0";
        }
        $http.get("/workplace/GetAllAlbums?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum).then(function mySuccess(response) {
            //if (AlbumID == "0") {
            //    $scope.GetAllAlbums = response.data;
            //}
            //else
            //{
            //    $scope.GetAllAlbumsSingle = response.data;
            //}
            //From Index
            if (AlbumMode == "1") {
                if (AlbumTypeID == "1") {
                    $scope.GetAllAlbums = response.data;
                    $scope.AlbumDetails = response.data._AlbumDetails;
                }
                else {
                    $scope.SavedItemDetails = response.data._AlbumDetails;
                }


                // columnergrid();


            }
            else if (AlbumMode == "2") {
                if (AlbumTypeID == "1") {
                    refreshPhoto = 0;
                    $scope.PhotosOfYouPageNo = PageID;
                    if (PageID == "1") {
                        $scope.PhotosOfYou = response.data._AllPhotosAndUploads;
                    }
                    else {
                        $scope.PhotosOfYou = $scope.PhotosOfYou.concat(response.data._AllPhotosAndUploads);
                    }
                    //$scope.PhotosOfYou = response.data._AllPhotosAndUploads;
                    setTimeout(function () { columnergrid(); }, 1000);

                }
                else {
                    $scope.SavedItemRecents = response.data._AllPhotosAndUploads;
                    columnergrid();
                }

            }
            else if (AlbumMode == "3") {
                $scope.AllPhotosAndUploads = response.data._AllPhotosAndUploads;
                columnergrid();
            }
            else if (AlbumMode == "4") {
                if (AlbumTypeID == "1") {
                    $scope.GetAllAlbumsSingle = response.data;
                    if (response.data._AlbumDetails.length > 0) {

                        setTimeout(function () {
                            $(".tabs").tabs();
                            $("#upload_albums_tab_viewscreen").modal("open");
                            if (AlbumID == "0") {
                                $(".FeedBack_OfAlbum").addClass("hide-im");
                            }
                            else {
                                $(".FeedBack_OfAlbum").removeClass("hide-im");
                            }
                        }, 3000)
                    }
                    else {
                        $("#upload_albums_tab_viewscreen").modal("close");
                    }
                }
                else if (AlbumTypeID == "2") {
                    $scope.GetAllCollectionSingle = response.data;

                }


            }
            //From Index End

        })
    }
    function UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, Time_Duration) {
        $.ajax({
            type: "GET",
            url: "/workplace/UpdateTempFile",
            data: { url: url, FeedChannelID: FeedChannelID, ImageFileLength: ImageFileLength, FeedObjectTypeID: FeedObjectTypeID, Time_Duration: Time_Duration },
            async: false,
            function(response) {

            }
        })
    }
    $(document).on("click", ".SendGroupInvitation", function () {
        var ContactID = $(this).attr("contactid");
        var FeedChannelID = urlParam("FeedChannelID");
        var UserFeedChannelID = $(this).attr("ChannelID");
        var Button = $(this);
        $.ajax({
            type: "GET",
            url: "/workplace/InsertInvitations",
            data: { ToApplicantID: ContactID, FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID },
            async: false,
            success: function (response) {
                $(Button).html("Invited");
                $(Button).attr("tgclass", "");
                GetMyFriends("", "1", "20");
            }
        });
    });


    $(document).on("change", "#fileuploadworkteam,#fileuploadworkteam2", function () {
        var uploader_id = $(this).attr("id");
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {
                var FeedChannelID = urlParam("FeedChannelID");

                fileUpload = $("#" + uploader_id).get(0);

                var AlbumID = $("#" + uploader_id).attr("AlbumID");
                var files = fileUpload.files;

                //var Propertyid = fileUpload.attributes[3].nodeValue
                // Create FormData object
                var fileData = new FormData();

                // Looping over all files and add it to FormData object
                for (var i = 0; i < files.length; i++) {

                    fileData.append(files[i].name, files[i]);
                }

                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedChannelID,
                    //url: '/workplace/SendFileToPost?FeedChannelID=' + FeedChannelID,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        var backurl = urlParam("backpage");
                        var FeedChannelID = urlParam("FeedChannelID");
                        var inputlength = $(".SearchID").length;
                        var SearchID = $(".SearchID")[inputlength - 1];

                        SearchID = $(SearchID).val();
                        crm_feed_remove_searchResults(SearchID);
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            UpdateTempFile(urlParam("FeedChannelID"), url, ImageFileLength, FeedObjectTypeID, "0.0");
                        });
                        var customer_applicant = $("#customer_applicant").val();
                        window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&ContactID=" + customer_applicant + "&PhotoType=FileUploading&Page=Group&backpage=" + window.location.href.replace(/&/g, "~");

                    }
                });
            }
        });
    })
    $(document).on("click", ".Forwardtofriends", function () {
        var Full_Name = "";
        $(".Forwardtofriends.select_img_link").each(function () {
            if (Full_Name == "") {
                Full_Name = $(this).attr("full_name").split(" ")[0];
            }
            else {
                Full_Name = Full_Name + "," + $(this).attr("full_name").split(" ")[0];
            }
        });
        $("#TaggedForwardFriend").html(Full_Name);
    });


    $(document).on("click", ".SetFeedIDOfFiles", function () {
        var FeedID = $(this).attr("FeedID");
        var FileName = $(this).attr("FileName");
        var FeedObjectFilePath = $(this).attr("FeedObjectFilePath");
        $(".SendLinkToUser").attr("FeedObjectFilePath", FeedObjectFilePath);
        $(".FileDownload").attr("href", "intent://downloadfile&" + FeedObjectFilePath + "#Intent;scheme=http;");
        $(".FileDownload").attr("target", "noaction");
        $(".SendLinkToUser").attr("FileName", FileName);
        $(".DeleteGroupFile").attr("FeedID", FeedID);
    });

    $(document).on("click", ".SendLinkToUser", function () {
        var FileName = $(this).attr("FileName");
        var FeedObjectFilePath = $(this).attr("FeedObjectFilePath");
        $("#ForwardMessage").attr("SendLink", "SendLink");
        $("#ForwardMessage").attr("FeedObjectFilePath", FeedObjectFilePath);
        $("#ForwardMessage").attr("FileName", FileName);


        GetMyFriends("Forward", "1", "20");
    })
    $(document).on("click", ".DeleteGroupFile", function () {
        var FeedID = $(this).attr("FeedID");
        $.ajax({
            type: "GET",
            url: "/workplace/DeletePost",
            data: { FeedID: FeedID, DeleteMode: "1" },
            async: false,
            success: function (response) {
                M.toast({ html: "File has been deleted." }, 1000);
                GetAllDocumentsOfGroup();
                $("#filemoreoption").modal("close");
            }
        })
    })

    //------Create Event Start----////

    $(document).on("change", "#EventFiles", function () {
        var path = [];
        resizePhotos(this).then((response) => {
            for (var i = 0; i < $("#EventFiles").get(0).files.length; ++i) {
                //name.push($(this).get(0).files[i].name);
                path.push(URL.createObjectURL($("#EventFiles").get(0).files[i]));
                $("#EventImage").attr("src", path[i]);
            }
        });
    });

    $(document).on("click", ".CreateEventPartial", function () {
        //CreateEventPartial();
        //$("#event_create_tab_create_now").modal("open");
        var FeedChannelTitle = $scope.GroupAdminMembers.title;
        var FeedChannel_ID = $scope.urlParam('FeedChannelID');
        var Logo = $scope.GroupAdminMembers.logo;
        $(".selectchannel").prop("disabled", true);
        $("#EventChannel").html(FeedChannelTitle);
        $("#EventChannel").attr("FeedChannel_ID", FeedChannel_ID);
        $("#EventChannel").attr("src", Logo);
        $("#Event_Create").attr("FeedChannelID", FeedChannel_ID);
        $("#CreateEvents_page").modal("open");

        //------------------set Privacy_Choose as disabled in case of pages/groups/workteams---------------

        if (window.location.href.indexOf("Feeds_UserGroup") > -1 || window.location.href.indexOf("Feeds_Groups") > -1) {

            $(".Privacy_Choose").html("Public");
            $(".Privacy_Choose").closest('.modal-trigger').addClass("disabled");
        }
        else {
            $(".Privacy_Choose").closest('.modal-trigger').removeClass("disabled");
        }
        //------------------set Privacy_Choose as disabled in case of pages/groups/workteams---------------

    })
    function ActivityPagePopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/ActivityPagePopUps",
            data: {},
            async: false,
            success: function (response) {
                response = $compile(response)($scope);
                $("#ActivityPagePopUps").html(response);
                background_img();
                dom_pxvalue();
                screenlavel();
                $("#ActivityPagePopUps").find(".modal").each(function () {
                    //$(this).modal();
                    basicModal($(this));
                })
            }
        });
    }
    ActivityPagePopUps();
    function CreateEventPartial() {
        $.ajax({
            type: "GET",
            url: "/workplace/CreateEventPartial",
            data: {},
            async: false,
            success: function (response) {
                $("#EventPartial").html(response);
                $('.datepicker').datepicker({
                    yearRange: [1980, 2020],
                    changeMonth: true,
                    changeYear: true,
                });
                $('.timepicker').timepicker();
            }
        })
    }

    function CreatePollPartial() {
        $.ajax({
            type: "GET",
            url: "/workplace/CreatePollPartial",
            data: {},
            async: false,
            success: function (response) {
                $("#PollPartial").html(response);
            }
        })
    }

    $(document).on("click", "#CreateEvent", function () {
        var ActivityTypeID = "2";
        var ActivityImagePath = "";
        var ActivityDescription = $("#EventDescription").val();
        var ActivityDetails = $("#EventName").val();
        var AllowMembers = "0";

        var AllowPeopleOption = "0";

        var PaidPoll = "0";

        var ActivityCurrency = "";
        var ActivityAmount = "0.00";
        //---2020-01-28 00:32:30.023--//
        //--Date Time format--//
        var ActivityStartDate = $("#EventStartDate").val();
        ActivityStartDate = ActivityStartDate.replace(",", "");
        ActivityStartDate = ActivityStartDate.split(" ");
        var index = jQuery.inArray(ActivityStartDate[0].trim(), month);
        if (index + 1 < 10) {
            index = "0" + (index + 1);
        }
        ActivityStartDate = ActivityStartDate[2] + "-" + index + "-" + ActivityStartDate[1]
        var ActivityStartTime = $("#EventStartTime").val();
        ActivityStartDate = ActivityStartDate + " " + ActivityStartTime.replace("AM", "").replace("PM", "");
        var ActivityEndDate = $("#EventEndDate").val();
        var ActivityEndTime = $("#EventEndTime").val();
        ActivityEndDate = ActivityEndDate.replace(",", "");
        ActivityEndDate = ActivityEndDate.split(" ");
        var index = jQuery.inArray(ActivityEndDate[0].trim(), month);
        if (index + 1 < 10) {
            index = "0" + (index + 1);
        }
        ActivityEndDate = ActivityEndDate[2] + "-" + index + "-" + ActivityEndDate[1]
        ActivityEndDate = ActivityEndDate + " " + ActivityEndTime.replace("AM", "").replace("PM", "");
        var FeedChannelID = urlParam("FeedChannelID");
        var Latitude = $("#LocationAutoComplete").attr("Latitude");
        if (Latitude == undefined) {
            Latitude = "0.00";
        }
        var Longitude = $("#LocationAutoComplete").attr("Longitude");
        if (Longitude == undefined) {
            Longitude = "0.00";
        }
        var Place = $("#LocationAutoComplete").val();
        var Place_ID = $("#LocationAutoComplete").attr("Place_ID");
        var PlaceName = $("#LocationAutoComplete").attr("PlaceName");
        if (Place_ID == undefined) {
            Place_ID = 0;
        }
        var CheckInFlag = $("#LocationAutoComplete").attr("CheckInFlag");
        if (CheckInFlag == undefined) {
            CheckInFlag = "0";
        }
        var GuestCanInvite = "";
        if ($("#GuestCanInvite").prop("checked") == true) {
            GuestCanInvite = 1;
        }
        else {
            GuestCanInvite = 0;
        }
        var CohostsFeedChannelID = $("#SelectedCoHosts").attr("FeedChannelID");
        if (CohostsFeedChannelID == undefined) {
            CohostsFeedChannelID = $("#user_FeedChannelID").val();
        }
        else {
            CohostsFeedChannelID = $("#user_FeedChannelID").val() + "," + CohostsFeedChannelID;
        }
        var Attendees = $("#Attendees").val();
        var activityID = $(this).attr("ActivityID");
        if (activityID == undefined) {
            activityID = "0";
        }
        var TicketLink = $("#TicketLink").val();
        var OnlyAdminCanPost = $("#AdminsCanPost").prop("checked");
        if (OnlyAdminCanPost == true) {
            OnlyAdminCanPost = "1";
        }
        else {
            OnlyAdminCanPost = "0";
        }
        var PostToBeApprovedByAdmin = $("#PostApprovedByAdmin").prop("checked");
        if (PostToBeApprovedByAdmin == true) {
            PostToBeApprovedByAdmin = "1";
        }
        else {
            PostToBeApprovedByAdmin = "0";
        }
        insert_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidPoll, ActivityCurrency, ActivityAmount, ActivityStartDate, ActivityEndDate, AllowPeopleOption, AllowMembers, "4", "", "", "", "", "", Place, Latitude, Longitude, "", GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost, PostToBeApprovedByAdmin, Place_ID, CheckInFlag, PlaceName);
    });


    function insert_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidActivity, Currency, ParticipationAmount, ScheduleDateTime, ExpiryDateTime, AllowMultipleAnswers, AddOptionbyOthers, FeedVisibilityID, VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, ObjectSourceID, MemberContactID, Place, Latitude, Longitude, ActivityQuestion, GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost, PostToBeApprovedByAdmin, Place_ID, CheckInFlag, PlaceName) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_Activities",
            data: {
                FeedChannelID: FeedChannelID,
                ActivityTypeID: ActivityTypeID,
                ActivityDescription: ActivityDescription,
                ActivityDetails: ActivityDetails,
                PaidActivity: PaidActivity,
                Currency: Currency,
                ParticipationAmount: ParticipationAmount,
                ScheduleDateTime: ScheduleDateTime,
                ExpiryDateTime: ExpiryDateTime,
                AllowMultipleAnswers: AllowMultipleAnswers,
                AddOptionbyOthers: AddOptionbyOthers,
                FeedVisibilityID: FeedVisibilityID,
                VisibilityExceptFriendList: VisibilityExceptFriendList,
                VisibilitySpecificFriendList: VisibilitySpecificFriendList,
                CustomFriendListID: CustomFriendListID, ActivityQuestion: ActivityQuestion,
                CoHostsFeedChannelID: CohostsFeedChannelID,
                GuestCanInviteFriends: GuestCanInvite, Attendees: Attendees, activityID: activityID,
                TicketLink: TicketLink, OnlyAdminCanPost: OnlyAdminCanPost,
                PostToBeApprovedByAdmin: PostToBeApprovedByAdmin,
                IsPosted: "1"
            },
            async: false,
            success: function (response) {
                var FeedID = "";
                var ActivityID = "";
                $("#CreateEvent").removeAttr("ActivityID");
                response = response.split("-");
                FeedID = response[0];
                ActivityID = response[1];
                var LocalityID = GetLocalityID(Place);
                Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, Place_ID, CheckInFlag, PlaceName);

                UploadActivityFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID);
            }
        });
    }


    function UploadActivityFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID) {
        if (window.FormData !== undefined) {

            var fileUpload = $("#EventFiles").get(0);
            var files = fileUpload.files;
            //var Propertyid = fileUpload.attributes[3].nodeValue
            // Create FormData object
            var fileData = new FormData();

            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }
            if (files.length > 0) {
                if ($("#EventImage").attr("FileName") != files[0].name) {
                    $.ajax({
                        cache: false,
                        type: "POST",
                        url: '/workplace/UploadFiles?FeedID=' + FeedID + '&type=0&ObjectSourceID=' + ObjectSourceID,
                        data: fileData,
                        processData: false,
                        contentType: false,
                        complete: function (response) {
                            response.responseText = response.responseText.replace("https://s3.ap-south-1.amazonaws.com", "").replace(/"/g, "");
                            $.ajax({
                                type: "GET",
                                url: "/workplace/UpdatePollImageActivityTypeID",
                                data: { FeedObjectTypeID: "18", ActivityImagePath: response.responseText.replace("https://s3.ap-south-1.amazonaws.com", ""), ActivityID: ActivityID, FeedID: FeedID },
                                async: false,
                                success: function () {

                                }

                            })
                            InsertFeelings(FeedID, "");
                            $("#event_create_tab_create_now").modal("close");
                            GetAllActivities();

                        }
                    });
                }
                else {
                    $("#event_create_tab_create_now").modal("close");
                    GetAllActivitiesOnActivityID(FeedID, FeedChannelID, "2", ActivityID);
                    Get_Feed_FileObjectPathJson("0", "0", ActivityID);
                }
            }
            else {


                $.ajax({
                    type: "GET",
                    url: "/workplace/UpdatePollImageActivityTypeID",
                    data: { FeedObjectTypeID: "18", ActivityImagePath: "", ActivityID: ActivityID, FeedID: FeedID },
                    async: false,
                    success: function () {

                    }

                })
                $("#event_create_tab_create_now").modal("close");
                GetAllActivitiesOnActivityID(FeedID, FeedChannelID, "2", ActivityID);
                Get_Feed_FileObjectPathJson("0", "0", ActivityID);
            }



        }
    }


    function InsertFeelings(FeedID, MemberContactID) {
        var TagValueID = "";
        var TagValue = "";
        var TagTypeID = "";
        $.ajax({
            type: "GET",
            url: "/workplace/Insert_CRM_FeedTags",
            data: { WebsiteID: "9", FeedID: FeedID, FeedTagTypeID: TagTypeID, FeedTagvalueID: TagValueID, FeedTagValue: TagValue, MemberContactID: MemberContactID },
            async: false,
            success: function (resposne) {

            }


        })
    }
    $(document).on("click", ".OpenLocation", function () {
        $(".setNearByPlace").attr("From", "Event");
        $("#checkin").modal("open");
    })
    //function Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_feed_location",
    //        data: { FeedID: FeedID, Longitude: Longitude, Latitude: Latitude, LocalityID: LocalityID, Place: Place },
    //        async: false,
    //        success: function (response) {
    //            //window.location.href = "/workplace/Index";
    //        }
    //    })
    //}
    function GetLocalityID(Place) {
        var LocalityID = "";
        $.ajax({
            type: "GET",
            url: "https://www.oxyzenhomes.com/RentalApp/Property/FindLocalityCity",
            data: { country: "", state: "", City: "", Locality: "", Pincode: "", address: Place },
            async: false,
            success: function (response) {
                LocalityID = response.LocalityID;
            }
        });
        return LocalityID;
    }
    //------Create Event End----////



    $(document).on("click", ".GetAllReactions", function () {
        var FeedID = $(this).attr("FeedID");
        var feedchannelid = $(this).attr("feedchannelid");
        var ActivityTypeID = $(this).attr("ActivityTypeID");
        var OptionID = $(this).attr("OptionID");
        GetAllPollOptionReactionJson(feedchannelid, FeedID, ActivityTypeID, OptionID);
    })


    function GetAllPollOptionReactionJson(FeedChannelID, FeedID, ActivityTypeID, OptionID) {

        $http.get("/workplace/GetAllPollOptionReactionJson?FeedChannelID=" + FeedChannelID + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID + "&OptionID=" + OptionID).then(function mySuccess(response) {
            $scope.GetAllPollOptionReaction = response.data;
        })
    }

    $(document).on("click", ".SetActionsOFDocument", function () {
        var DownloadLink = $(this).attr("DownloadLink");
        var KnowledgeBaseId = $(this).attr("KnowledgeBaseId");
        $(".DeleteGroupFile").attr("KnowledgeBaseId", KnowledgeBaseId);
        $(".FileDownload").attr("href", "intent://downloadfile&" + DownloadLink + "#Intent;scheme=http;");
        $(".FileDownload").attr("target", "noaction");
        //intent://@Model._AllFeeds[i]._SharedLinkRecord.LinkURL#Intent;scheme=https
        $(".FileView").attr("href", "intent://showfile&" + DownloadLink + "#Intent;scheme=http");

    })


    $(document).on("change", ".PollOptionCheckGroup", function () {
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
        var activitytypeid = $(this).attr("activitytypeid");
        if (Type == "radio") {
            FeedChannelID = $(this).attr("FeedChannelID");
            ActivityID = $(this).attr("ActivityID");
            OptionID = $(this).attr("OptionID");
            type = "Add";
        }
        else {
            if ($(this).prop("checked") == true) {
                type = "Add";
                $(".PollOptionCheckGroup:checked").each(function () {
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
                GetAllActivitiesOnActivityID(FeedID, FeedChannelID, activitytypeid)
                //getFeedByID(EntityID, EntityTypeID, ContactID, FeedID, "Feed", "0")
            }
        })
    });
    $(document).on("click", ".AddPollActivityGroup", function () {
        var ActivityID = $(this).attr("ActivityID");
        var FeedID = $(this).attr("FeedID");
        var SharedFeedID = $(this).attr("SharedFeedID");
        var OptionID = $($(".PollOptionCheckGroup[FeedID='" + FeedID + "']")[$(".PollOptionCheck[FeedID='" + FeedID + "']").length - 1]).attr("OptionID");
        OptionID = parseInt(OptionID) + 1;
        var FeedChannelID = $(this).attr("FeedChannelID");
        var OptionText = "";
        if (SharedFeedID != undefined) {
            OptionText = $(".InputTextOptionGroup[FeedID='" + SharedFeedID + "']").val();
        }
        else {
            OptionText = $(".InputTextOptionGroup[FeedID='" + FeedID + "']").val();
        }
        var activitytypeid = $(this).attr("activitytypeid");
        crm_insert_Feed_Activity_Option(FeedChannelID, ActivityID, OptionID, OptionText, "Add", FeedID, activitytypeid);
        //var OptionID = $(".PollOptionCheck[FeedID='" + FeedID + "']:last-child").attr("OptionID");
    });

    function crm_insert_Feed_Activity_Option(FeedChannelID, ActivityID, OptionID, OptionText, ActionType, FeedID, activitytypeid) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Activity_Option",
            data: { FeedChannelID: FeedChannelID, ActivityID: ActivityID, OptionID: OptionID, OptionText: OptionText, ActionType: ActionType },
            async: false,
            success: function (response) {
                GetAllActivitiesOnActivityID(FeedID, FeedChannelID, activitytypeid);
                //getFeedByID("", "", "", FeedID, "Feed");
            }
        })
    }
    $(document).on("click", "#SetCohosts", function () {
        var Full_Name = "";
        var FeedChannelID = "";
        var contactid = "";
        var FeedID = $(this).attr("FeedID");
        var ActivityID = $(this).attr("ActivityID");
        $(".Forwardtofriends.select_img_link").each(function () {
            if (Full_Name == "") {
                Full_Name = $(this).attr("full_name").split(" ")[0];
                FeedChannelID = $(this).attr("FeedChannelID");
                contactid = $(this).attr("contactid");
            }
            else {
                Full_Name = Full_Name + ", " + $(this).attr("full_name").split(" ")[0];
                FeedChannelID = FeedChannelID + "," + $(this).attr("FeedChannelID");
                contactid = contactid + "," + $(this).attr("contactid");
            }
        });
        if ($(this).attr("SelectAction") == "SelectCoHosts") {
            $("#SelectedCoHosts").val(Full_Name);
            $("#SelectedCoHosts").attr("FeedChannelID", FeedChannelID);
        }
        else {
            $.ajax({
                type: "GET",
                url: "/workplace/crm_update_feed_visibility",
                data: {
                    FeedID: FeedID, FeedVisibilityID: "6",
                    AddSpecificFriendList: contactid, RemoveSpecificFriendList: "",
                    AddExceptFriendList: "", RemoveExceptFriendList: "",
                    CustomFriendListID: "0", ActivityID: ActivityID, ListingID: "0"
                },
                async: false,
                success: function (response) {
                    M.toast({ html: "Invitation Sent." }, 1000);
                }
            })
        }

        $("#CoHostsFriends").modal("close");
    })
    $(document).on("click", ".SelectCoHosts", function () {
        $(".SendStatusCohost").html("Select Co-Hosts...");
        $("#SetCohosts").attr("SelectAction", "SelectCoHosts");
    })
    $(document).on("click", ".InviteSpecificFriends", function () {
        var ActivityID = $(this).attr("ActivityID");
        var FeedID = $(this).attr("FeedID");
        $(".SendStatusCohost").html("Friends to invite...");
        $("#SetCohosts").attr("SelectAction", "SelectInviteFriends");
        $("#SetCohosts").attr("ActivityID", ActivityID);
        $("#SetCohosts").attr("FeedID", FeedID);
    });
    $(document).on("click", ".EditEvent", function () {
        var FeedID = $(this).attr("FeedID");
        var ActivityID = $(this).attr("ActivityID");
        var FeedChannelID = urlParam("FeedChannelID");
        $("#CreateEvent").attr("ActivityID", ActivityID);
        $("#CreateEvent").html("Save");
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllActivities",
            data: { FeedChannelID: FeedChannelID, FeedID: FeedID, ActivityTypeID: "2" },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    $("#event_create_tab_create_now").modal("open");
                    CreateEventPartial();
                    $("#EventImage").attr("src", response[0].ActivityImagePath);
                    var FileName = response[0].ActivityImagePath.split("/");
                    FileName = FileName[FileName.length - 1];
                    $("#EventImage").attr("FileName", FileName);

                    $("#Attendees").val(response[0].Attendees);
                    $("#EventName").val(response[0].ActivityDetails);
                    $("#EventDescription").val(response[0].ActivityDescription);
                    var ScheduleDateTime = GetDateAndTime(response[0].ScheduleDateTime, response[0].EventWeekName, "Date");
                    $("#EventStartDate").val(ScheduleDateTime);
                    var EventStartTime = GetDateAndTime(response[0].ScheduleDateTime, response[0].EventWeekName, "Time");
                    $("#EventStartTime").val(EventStartTime);

                    var EventEndDate = GetDateAndTime(response[0].ExpiryDateTime, response[0].EventWeekName, "Date");
                    $("#EventEndDate").val(EventEndDate);
                    var EventEndTime = GetDateAndTime(response[0].ExpiryDateTime, response[0].EventWeekName, "Time");
                    $("#EventEndTime").val(EventEndTime);

                    $("#EventLocation").val(response[0]._crm_FeedLocation.Place);
                    $("#LocationAutoComplete").attr("Latitude", response[0]._crm_FeedLocation.Latitude);

                    $("#LocationAutoComplete").attr("Longitude", response[0]._crm_FeedLocation.Longitude);
                    $("#LocationAutoComplete").val(response[0]._crm_FeedLocation.Place);
                    if (response[0].GuestCanInviteFriends == 1) {
                        $("#GuestCanInvite").prop("checked", true);
                    }
                    var Cohosts = "";
                    $.each(response[0]._EventCo_Hosts, function (i) {
                        if (Cohosts == "") {
                            Cohosts = response[0]._EventCo_Hosts[i].FeedChannelTitle;
                        }
                        else {
                            Cohosts = Cohosts + "," + response[0]._EventCo_Hosts[i].FeedChannelTitle;
                        }
                    });
                    $("#SelectedCoHosts").val(Cohosts);
                }
            }
        })

    });

    function GetDateAndTime(Value, WeekName, Type) {

        Value = Value.replace(WeekName, "").replace(/,/g, "").trim();

        Value = Value.split(" ");
        if (Type == "Date") {
            Value = Value[1] + " " + Value[0] + ", " + Value[2];
        }
        else {
            Value = Value[3] + " " + Value[4];
        }
        return Value;

    }
    //GetColorcode();
    ////08Fab2020    by Sonu

    var Mentorship = "";
    var MentorshipTopicID = "";
    var LoginID = $("#customer_applicant").val();
    function UpdateGroupSetting() {
        if (MemberApproval == "0") {
            MemberApproval = "0";
            MemberApprovedBy = "0";
        }
        if (MemberApprovedBy == null || MemberApprovedBy == "undefined") {
            MemberApproval = "0";
            MemberApprovedBy = "0";
        }
        LocationPlaceID = $("#GroupMemberAppLocation").attr("Place_ID");
        if (LocationPlaceID == null || LocationPlaceID == "undefined") {
            LocationPlaceID = "";
        }
        if (LocationPlaceID != "") {
            AutoJoinLocation = "1";
        }
        else {
            AutoJoinLocation = "0";
        }
        if (AutoJoinMemberFriends == null || AutoJoinMemberFriends == "undefined") {
            AutoJoinMemberFriends = "";
        }
        if (AutoJoinGrapevineMembers == null || AutoJoinGrapevineMembers == "undefined") {
            AutoJoinGrapevineMembers = "";
        }
        if (MembershipAge == null || MembershipAge == "undefined") {
            MembershipAge = "";
        }
        if (PagesJoining == null || PagesJoining == "undefined") {
            PagesJoining = "";
        }
        if (feedby == null || feedby == "undefined") {
            feedby = "";
        }
        if (FeedApproval == null || FeedApproval == "undefined") {
            FeedApproval = "";
        }
        if (PostTopics == null || PostTopics == "undefined") {
            PostTopics = "";
        }
        if (Edit_InfoSetting == null || Edit_InfoSetting == "undefined") {
            Edit_InfoSetting = "0";
        }
        if (Mentorship == null || Mentorship == "undefined") {
            Mentorship = "";
        }
        if (MentorshipTopicID == null || MentorshipTopicID == "undefined") {
            MentorshipTopicID = "";
        }
        if (WatchParty == null || WatchParty == "undefined") {
            WatchParty = "";
        }
        if (WatchPartyBy == null || WatchPartyBy == "undefined") {
            WatchPartyBy = "";
        }
        if (Visible == null || Visible == "undefined") {
            Visible = "";
        }
        if (ApproveEdit == null || ApproveEdit == "undefined") {
            ApproveEdit = "1";
        }
        if (CreateChatBy == null || CreateChatBy == "undefined") {
            CreateChatBy = "1";
        }
        if (SortPost == null || SortPost == "undefined") {
            SortPost = "0";
        }
        if (SortComments == null || SortComments == "undefined") {
            SortComments = "0";
        }

        var LoginFeedChannelID = $("#user_FeedChannelID").attr("value");
        var FeedChannelID = "";
        CommunityGroupID = $(".BindSettingAndMap").attr("GroupID");

        var FeedChannelAccentColour = $scope.SetAccentColor;


        $.ajax({
            url: "/workplace/UpdateGroupSetting",
            type: "get",
            data: {
                LoginFeedChannelID: LoginFeedChannelID, FeedChannelID: FeedChannelID, CommunityGroupID: CommunityGroupID, FeedChannelcolor: FeedChannelcolor, MemberApproval: MemberApproval,
                MemberApprovedBy: MemberApprovedBy, AutoJoinLocation: AutoJoinLocation, PlaceID: LocationPlaceID, AutoJoinMemberFriends: AutoJoinMemberFriends,
                AutoJoinGrapevineMembers: AutoJoinGrapevineMembers, MembershipAge: MembershipAge, PagesJoining: PagesJoining, feedby: feedby, FeedApproval: FeedApproval,
                PostTopics: PostTopics, Mentorship: Mentorship, MentorshipTopicID: MentorshipTopicID, WatchParty: WatchParty, WatchPartyBy: WatchPartyBy, Visible: Visible
                , EditInfo: Edit_InfoSetting, ApproveEdit: ApproveEdit, CreateChatBy: CreateChatBy, SortPost: SortPost, SortComments: SortComments, SpamPosts: SpamPosts, SpamComments: SpamComments
                , FeedChannelAccentColour: FeedChannelAccentColour
            },
            async: false,
            success: function (response) {
                //workplace/Feeds_UserGroup ? FeedChannelID = 10682 & ObjectTypeID=0 & ParticipantTypeID=7 & FeedTypeID=0 & SinglePage=& backpage=
                //window.location.href = "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!");
                $scope.GetGroupAdminMembers();
                GetColorcode();
            }
        });
    }

    function GetColorcode() {
        var FeedChannelID = urlParam("FeedChannelID");
        $.ajax({
            type: "GET",
            url: "/workplace/GetColorcode",
            data: { FeedChannelID: FeedChannelID },
            async: true,
            success: function (response) {
                var result = response.split(",");
                var response1 = result[0].trim();
                var accentcolor = result[1].trim();


                $(".mythemecolor").attr("style", "background:" + response1 + "!important");
                $("#ColorTheme").attr("style", "background:" + response1 + "!important");
                if (response1 == "#fff") {
                    $(".mythemecolorInviteBtn").addClass("blue");
                    $(".mythemeAccentColour").addClass("blue");
                    $(".mythemecolorInviteBtn").removeAttr("style");
                }
                else {

                    $(".mythemecolorInviteBtn").removeClass("blue");
                    $(".mythemecolorInviteBtn").attr("style", "background:" + response1 + "!important");
                    $(".mythemeAccentColour").attr("style", "background:" + accentcolor + "!important");
                }
            }
        });
    }

    $(document).on("click", ".colorselect", function () {
        FeedChannelcolor = $(this).closest(".modal").find(".active_checksign").attr("getthemecolor")


        UpdateGroupSetting();
    });
    $(document).on("change", ".updatePrivacy", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var FeedChannelPrivacyTypeID = $(this).attr("value");

        $.ajax({
            url: "/workplace/InsertUpdateGroupPrivacy",
            type: 'get',
            data: { FeedChannelID: FeedChannelID, FeedChannelPrivacyTypeID: FeedChannelPrivacyTypeID },
            async: false,
            success: function (response) {
                //workplace/Feeds_UserGroup ? FeedChannelID = 10682 & ObjectTypeID=0 & ParticipantTypeID=7 & FeedTypeID=0 & SinglePage=& backpage=
                //window.location.href = "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!");
                $scope.GetGroupAdminMembers();

            }
        });

    });
    //$(document).on("change", ".hide_group", function () {
    //    Visible = $(this).attr("value");
    //    UpdateGroupSetting();
    //});

    $scope.Savehide_group = function () {
       Visible = $("input[name=hide_group_radio]:checked").val();
        UpdateGroupSetting();

        setTimeout(function () {
            $("#hide_group").modal("close");
        }, 1000);
    }

    $(document).on("change", ".updateApproveMemReq", function () {
        //var FeedChannelID = urlParam("FeedChannelID");
        MemberApprovedBy = $(this).attr("value");
        if (MemberApprovedBy == "1") {
            MemberApproval = "1";
        }
        else {
            MemberApproval = "0";
        }
        //$("input[name=memberapproval]").removeAttr("checked", "checked");
        //$(this).find("input[name=memberapproval][value=" + MemberApprovedBy + "]").attr('checked', 'checked');
        UpdateGroupSetting();

    });

    //$(document).on("change", ".PagesJoining", function () {
    //    PagesJoining = $(this).attr("value");
    //    UpdateGroupSetting();
    //});

    $scope.SavePagesJoining = function () {
        PagesJoining = $("input[name=PagesJoining]:checked").val();
        UpdateGroupSetting();
        setTimeout(function () {
            $("#w-c-join-group").modal("close");
        }, 1000);
    }

    //$(document).on("change", ".CanPost", function () {
    //    feedby = $(this).attr("value");
    //    UpdateGroupSetting();
    //});

    $scope.SaveCanPost = function () {
        feedby = $("input[name=CanPost]:checked").val();
        UpdateGroupSetting();
        setTimeout(function () {
            $("#who_c-post").modal("close");
        }, 1000);
    }


    //$(document).on("change", ".post_approval", function () {
    //    FeedApproval = $(this).attr("value");
    //    UpdateGroupSetting();
    //});

    $scope.Savaepost_approval = function () {
        FeedApproval = $("input[name=post_approval]:checked").val();
        UpdateGroupSetting();
        setTimeout(function () {
            $("#post_approval").modal("close");
        }, 1000);
    }

    

    $(document).on("change", "input[name=Discussion_Approve_edits]", function () {
        ApproveEdit = $(this).attr("value");
        $scope.Approve_edits = $("input[name=Discussion_Approve_edits]:checked").attr("ApproveEdits");
        UpdateGroupSetting();
    });

    $(document).on("change", "input[name=Discussion_Who_can_create_chats_radio]", function () {
        CreateChatBy = $(this).attr("value");
        UpdateGroupSetting();
        M.toast({ html: "Data Saved" }, 1000);
    });



    $scope.SaveSortPosts = function () {
        SortPost = $("input[name=Discussion_Sort_posts]:checked").attr("value");
        $scope.SortPostsText = $("input[name=Discussion_Sort_posts]:checked").attr("SortPosts");
        UpdateGroupSetting();
        M.toast({ html: "Data Saved" }, 1000);

        setTimeout(function () {
            $("#Discussion_Sort_posts").modal("close");
        }, 1000);
        
    }

    $scope.SaveSortComments = function () {
        SortComments = $("input[name=Discussion_Sort_comments]:checked").attr("value");
        $scope.SortCommentsText = $("input[name=Discussion_Sort_comments]:checked").attr("SortComments");
        UpdateGroupSetting();
        M.toast({ html: "Data Saved" }, 1000);

        setTimeout(function () {
            $("#Discussion_Sort_comments").modal("close");
        }, 1000);
    }

    var NotificationPurposeID = "";
    //in-app=1
    //member request = 2
    //push not=3
    var FeedChannelNotificationScopeID = "";
    var ActivityChannelID = "";
    $(document).on("click", ".updateInAppNotification", function () {
        var InAppNotification = $(this).attr("value");
        ActivityChannelID = $(this).attr("activitychannelid");
        NotificationPurposeID = "6";
        if (InAppNotification == "2") {
            FeedChannelNotificationScopeID = "2";
        }
        if (InAppNotification == "3") {
            FeedChannelNotificationScopeID = "3";
        }
        if (InAppNotification == "4") {
            FeedChannelNotificationScopeID = "4";
        }
        if (InAppNotification == "5") {
            FeedChannelNotificationScopeID = "5";
        }
        $("input[name=InAppNotification]").removeAttr("checked", "checked");
        $(this).find("input[name=InAppNotification][value=" + InAppNotification + "]").attr('checked', 'checked');
        UpdateGroupSettingNotifications();

    });
    $(document).on("click", ".updatePushNotification", function () {
        var Memberpush_notification = $(this).attr("value");
        ActivityChannelID = $(this).attr("activitychannelid");
        NotificationPurposeID = "6";
        if (Memberpush_notification == "3") {
            FeedChannelNotificationScopeID = "3";
        }
        if (Memberpush_notification == "5") {
            FeedChannelNotificationScopeID = "5";
        }
        $("input[name=Memberpush_notification]").removeAttr("checked", "checked");
        $(this).find("input[name=Memberpush_notification][value=" + Memberpush_notification + "]").attr('checked', 'checked');
        UpdateGroupSettingNotifications();

    });
    $(document).on("change", ".MemberReqNotification", function () {
        var MemberReqNotification = $(this).attr("value");
        ActivityChannelID = $(this).attr("activitychannelid");
        NotificationPurposeID = "6";
        if (MemberReqNotification == "2") {
            FeedChannelNotificationScopeID = "2";
        }
        if (MemberReqNotification == "5") {
            FeedChannelNotificationScopeID = "5";
        }
        UpdateGroupSettingNotifications();

    });
    var FeedChannelID = urlParam("FeedChannelID");
    var LoginFeedChanneLID = $("#user_FeedChannelID").attr("value");
    function UpdateGroupSettingNotifications() {
        var ActivityTypeID = "CAT-3";
        $.ajax({
            url: "/workplace/UpdateGroupSettingNotifications",
            type: "get",
            data: {
                LoginFeedChanneLID: LoginFeedChanneLID, NotificationPurposeID: NotificationPurposeID, FeedChannelID: FeedChannelID, 
                FeedChannelNotificationScopeID: FeedChannelNotificationScopeID, ActivityTypeID: ActivityTypeID, ActivityChannelID: ActivityChannelID
            },
            async: false,
            success: function (response) {
                $scope.GetGroupAdminMembers();
            }
        });
    }

    $scope.crm_insert_feed_notificaiton_settings = function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();

        $http.get("/workplace/Getcrm_insert_feed_notificaiton_settings?LoginFeedChanneLID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {

            $scope.insert_feed_notificaiton_settings = $.parseJSON(response.data.ActionResult.result);



            $.each($scope.insert_feed_notificaiton_settings, function (i) {
                //NotificationPurposeID = $scope.GroupAdminMembers._GroupSettingsNotifications[i].notificationpurposeid;
                FeedChannelNotificationScopeID = $scope.insert_feed_notificaiton_settings[i].feedchannelnotificationscopeid;
                var ActivityChannelID = $scope.insert_feed_notificaiton_settings[i].activitychannelid
                if (ActivityChannelID == "CHN-28") {
                    
                        if (FeedChannelNotificationScopeID != null || FeedChannelNotificationScopeID == "undefined") {
                            $("input[name=InAppNotification][value=" + FeedChannelNotificationScopeID + "]").attr('checked', 'checked');
                        }
                    
                    
                }

                if (ActivityChannelID == "CHN-29") {
                    
                        if (FeedChannelNotificationScopeID != null || FeedChannelNotificationScopeID == "undefined") {
                            $("input[name=Memberpush_notification][value=" + FeedChannelNotificationScopeID + "]").attr('checked', 'checked');
                            $("input[name=Communitychatsnotifications_btn][value=" + FeedChannelNotificationScopeID + "]").attr('checked', 'checked');
                        }
                    
                    
                }

            })
        });
    }

    $scope.SaveCommunityChatsNotifications = function (value, activitychannelid) {
        ActivityChannelID = activitychannelid;
        NotificationPurposeID = "6";
        FeedChannelNotificationScopeID = value;
        UpdateGroupSettingNotifications();
    }


    $(document).on("change", ".post_topics", function () {
        PostTopics = $(this).attr("value");
        UpdateGroupSetting();

    });
    $(document).on("change", ".Edit_Info", function () {
        Edit_InfoSetting = $(this).attr("value");
        UpdateGroupSetting();

    });

    $(document).on("change", ".SpamPosts", function () {
        SpamPosts = $('.SpamPosts:checkbox:checked').length;
        UpdateGroupSetting();

    });

    $(document).on("change", ".SpamComments", function () {
        SpamComments = $('.SpamComments:checkbox:checked').length;
        UpdateGroupSetting();

    });


    $(document).on("change", "#WatchPartyLever", function () {
        WatchParty = $('#WatchPartyLever:checkbox:checked').length;
        if (WatchParty == "1") {
            //$(".watchPartyRadioDiv").prop("disabled", false)
            $("input[name=WatchPartyRadioBtn]").prop("disabled", false);
        }
        if (WatchParty == "0") {
            //$(".watchPartyRadioDiv").prop("disabled", false)
            $("input[name=WatchPartyRadioBtn]").prop("disabled", true);
        }
        UpdateGroupSetting();
    });
    $(document).on("click", ".UpdatewatchPartyRadio", function () {
        WatchPartyBy = $(this).attr("value");
        $("input[name=WatchPartyRadioBtn]").removeAttr("checked", "checked");
        $(this).find("input[name=WatchPartyRadioBtn][value=" + WatchPartyBy + "]").attr('checked', 'checked');
        UpdateGroupSetting();

    });

    $(document).on("click", ".watchpartypage", function () {
        if ($("#WatchPartyLever").prop('checked') == true) {
            //if ($(".WatchPartyLever").find("input[type=checkbox]").prop("disabled", true) == "true") {
            //$(".watchPartyRadioDiv").attr("disabled", false)
            $("input[name=WatchPartyRadioBtn]").attr("disabled", false);
        }
        if ($("#WatchPartyLever").prop('checked') == false) {
            //if ($(".WatchPartyLever").find("input[type=checkbox]").prop("disabled", true) == "true") {
            //$(".watchPartyRadioDiv").prop("disabled", true)
            $("input[name=WatchPartyRadioBtn]").attr("disabled", true);
        }
    });

    $(document).on("change", ".MembershipAge", function () {
        MembershipAge = $(this).attr("value");
        $(".AutoJoinDatecheckbox:checkbox").prop("checked", true);
        AutoJoinGrapevineMembers = "1";
        UpdateGroupSetting();
    });
    $(document).on("click", ".AutoJoinMemberFriendscheckbox", function () {

        AutoJoinMemberFriends = $('.AutoJoinMemberFriendscheckbox:checkbox:checked').length;
        if (AutoJoinMemberFriends == 0) {
            AutoJoinMemberFriends = 1;
            $(".AutoJoinMemberFriendscheckbox:checkbox").prop("checked", true);
        }
        if (AutoJoinMemberFriends == 1) {
            AutoJoinMemberFriends = 0;
            $(".AutoJoinMemberFriendscheckbox:checkbox").prop("checked", false);
        }
        UpdateGroupSetting();
    });
    $(document).on("click", ".GetGroupsList", function () {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var GroupPageFeedChannelID = urlParam("FeedChannelID");
        Get_AutoJoinGroups(LoginFeedChannelID, GroupPageFeedChannelID);
    });
    $(document).on("click", ".UpdateAutoJoinLocation", function () {
        AutoJoinLocation = $('.AutoJoinLocationcheckbox:checkbox:checked').length;
    });
    $(document).on("click", ".AddDeleteGroupToPreApp", function () {
        var ActionType = $(this).attr("ActionType");
        var AllowedGroupPageFeedChannelID = $(this).attr("FeedChannel_ID");
        var GroupPageFeedChannelID = urlParam("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();

        crm_insert_feed_group_AutoJoinGroupsPages(ActionType, LoginFeedChannelID, GroupPageFeedChannelID, AllowedGroupPageFeedChannelID, "1")
    });
    function crm_insert_feed_group_AutoJoinGroupsPages(ActionType, LoginFeedChannelID, GroupPageFeedChannelID, AllowedGroupPageFeedChannelID, TwoWay) {
        $http.get("/workplace/crm_insert_feed_group_AutoJoinGroupsPages?ActionType=" + ActionType + "&LoginFeedChannelID=" + LoginFeedChannelID + "&GroupPageFeedChannelID=" + GroupPageFeedChannelID + "&AllowedGroupPageFeedChannelID=" + AllowedGroupPageFeedChannelID + "&TwoWay=1").then(function mySuccess(response) {
            Get_AutoJoinGroups(LoginFeedChannelID, GroupPageFeedChannelID);
        });
    }
    function Get_AutoJoinGroups(LoginFeedChannelID, GroupPageFeedChannelID) {
        $http.get("/workplace/Get_AutoJoinGroups?LoginFeedChannelID=" + LoginFeedChannelID + "&GroupPageFeedChannelID=" + GroupPageFeedChannelID).then(function mySuccess(response) {
            //$scope.GroupsApproved = response.data;
            $scope.GroupsApproved = $.parseJSON(response.data.ActionResult.result).table;
        });
    }

    //Map
    $(document).on("click", ".OpenMap", function (e) {
        var Longitude = $(this).attr("Longitude");
        var Latitude = $(this).attr("Latitude");
        var City = $(this).attr("City");
        var Locality = $(this).attr("Locality");
        if (Longitude != "" && Longitude != "0" && Longitude != undefined && Latitude != "" && Latitude != "0" && Latitude != undefined) {
            initializeMap(Latitude, Longitude);
        }
        else if (City != "" && City != "0" && City != undefined) {
            var Latitude = $("#Latitude").val();
            var Longitude = $("#Longitude").val();
            initializeMap(Latitude, Longitude);
        }
        else if (Locality != "" && Locality != "0" && Locality != undefined) {
            var Latitude = $("#Latitude").val();
            var Longitude = $("#Longitude").val();
            initializeMap(Latitude, Longitude);
        }
        else {

            $.ajax({
                type: "GET",
                url: "/workplace/GetCurrentLocationProgram",
                data: {},
                async: false,
                success: function (response) {

                }
            });
            var Latitude = $("#Latitude").val();
            var Longitude = $("#Longitude").val();
            initializeMap(Latitude, Longitude);
        }
        $("#MapPartial").modal("open");
    });
    function initializeMap(lat, long) {
        try {
            var mapOptions = {
                zoom: 14,
                center: new google.maps.LatLng(lat, long),
                mapTypeId: google.maps.MapTypeId.ROADMAP,
                radius: 1500,

            };
            var marker = new google.maps.Marker({
                map: map,
            });
            marker.Circle = new google.maps.Circle({
                center: new google.maps.LatLng(lat, long),
                radius: 100,
                map: map
            });
            setTimeout(function () {

                if (document.getElementById('mapPagePartialMap') != null) {
                    map2 = new google.maps.Map(document.getElementById('mapPagePartialMap'),
                        mapOptions);

                    $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                        .click(function () {
                            var that = $(this);
                            if (!that.data('win')) {
                                that.data('win', new google.maps.InfoWindow({
                                    content: 'this is the center'
                                }));
                                that.data('win').bindTo('position', map2, 'center');
                            }
                            that.data('win').open(map);
                        });
                    google.maps.event.addListener(map2, 'dragend', function () {
                        var Latitude = map2.getCenter().lat();
                        var Longitude = map2.getCenter().lng();
                        if (Longitude != undefined) {
                            $(".RealStateAddress").attr("Latitude", Latitude);
                            $(".RealStateAddress").attr("Longitude", Longitude);
                            DragLocation(Latitude, Longitude);
                        }
                    });
                }

                if (document.getElementById('GroupMemberAppLocation') != null) {
                    map2 = new google.maps.Map(document.getElementById('GroupMemberAppLocation'),
                        mapOptions);

                    $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                        .click(function () {
                            var that = $(this);
                            if (!that.data('win')) {
                                that.data('win', new google.maps.InfoWindow({
                                    content: 'this is the center'
                                }));
                                that.data('win').bindTo('position', map2, 'center');
                            }
                            that.data('win').open(map);
                        });
                }
                if ($(".GroupLocation").length > 0) {
                    $(".GroupLocation").each(function () {
                        map2 = new google.maps.Map(this, mapOptions);

                        $('<div/>').addClass('centerMarker').appendTo(map2.getDiv())
                            .click(function () {
                                var that = $(this);
                                if (!that.data('win')) {
                                    that.data('win', new google.maps.InfoWindow({
                                        content: 'this is the center'
                                    }));
                                    that.data('win').bindTo('position', map2, 'center');
                                }
                                that.data('win').open(map);
                            });
                    });
                }

            }, 3000)
        }
        catch (ex) {

        }
    }

    function DragLocation(Latitude, Longitude) {
        $.ajax({
            type: "GET",
            url: "/workplace/ode_Insert_Contact_CurrentLocation",
            data: {
                PlaceID: "", Formatted_address: "",
                Placename: "", CityID: "", LocalityID: "",
                ContactID: "", Latitude: Latitude, Longitude: Longitude,
                Distance: "", LocationMode: "FeedLocationMode",
                PlaceIDjson: "", FeedID: "", CheckINFlag: ""
            },
            async: false,
            success: function (response) {
                var result = $.parseJSON(response.ActionResult.result).table;
                var PlaceID = result[0].placeid;
                var Formatted_address = result[0].formatted_address;
                var Placename = result[0].placename;
                var CityID = result[0].cityid;
                var CityName = result[0].cityname;
                var LocalityID = result[0].localityid;
                var LocalityName = result[0].localityname;
                if (LocalityName != "" && LocalityName != undefined) {
                    CityName = LocalityName + " , " + CityName;
                }
                $(".RealStateAddress").attr("LocalityID", LocalityID);
                $(".RealStateAddress").attr("CityID", CityID);
                $(".RealStateAddress").html(Formatted_address);

            }
        })
    }
    //Map End
    $(document).on("click", ".UpdateSetting", function () {
        UpdateGroupSetting();
    });
    $(document).on("change", "#Group_cover_photo", function () {
        resizePhotos(this).then((response) => {
            UploadGroupCoverPhotos(urlParam("FeedChannelID"));
        });
    });
    function UploadGroupCoverPhotos(FeedChannelID) {

        if (window.FormData !== undefined) {

            var fileUpload = $("#Group_cover_photo").get(0);
            var files = fileUpload.files;
            //var Propertyid = fileUpload.attributes[3].nodeValue
            // Create FormData object
            var fileData = new FormData();

            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }
            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/UploadGroupLogo?FeedChannelID=' + FeedChannelID + '&PhotoType=Cover',
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (data) {
                    if (FeedChannelID != "" && FeedChannelID != "0") {
                        $scope.GetGroupAdminMembers();
                        GetAllFeedsSearch("");
                        window.location.href = "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!");
                    }

                }

            });
        }
    }
    $(document).on("click", ".SaveLocation", function () {
        var Latitude = $("#LocationAutoComplete").attr("Latitude");
        if (Latitude == undefined) {
            Latitude = $("#Latitude").val();
        }
        var Longitude = $("#LocationAutoComplete").attr("Longitude");
        if (Longitude == undefined) {
            Longitude = $("#Longitude").val();
        }
        var Place = $("#LocationAutoComplete").val();
        var split = [];
        split = Place.split(",");
        var PlaceName = split[0];
        if (PlaceName == undefined) {
            PlaceName = '';
        }
        var PlaceID = GetPlaceID(Latitude, Longitude);
        if (PlaceID == undefined) {
            PlaceID = 0;
        }

        //var LocalityID = GetLocalityID(Place);
        //if (LocalityID == undefined) {
        //    LocalityID = 0;
        //}
        UpdateLocationFeedId(Longitude, Latitude, PlaceID);
        //$.ajax({
        //    type: "GET",
        //    url: "/workplace/crm_insert_feed_location",
        //    async: false,
        //    data: {
        //        FeedID: FeedID, Longitude: Longitude, Latitude: Latitude, LocalityID: LocalityID, Place: Place, PlaceID: PlaceID, CheckInFlag: CheckInFlag, PlaceName: PlaceName,
        //        CityID: "", LocationMode: "FeedLocationMode"
        //    },
        //    success: function (response) {
        //    }
        //});
    });
    function GetPlaceID(Latitude, Longitude) {
        var PlaceID = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetPlaceID",
            data: { Latitude: Latitude, Longitude: Longitude, Place: "", FeedID: "", LocalityID: "", CheckInFlag: "1", PlaceName: "" },
            async: false,
            success: function (response) {
                PlaceID = response;
            }
        });
        return PlaceID;
    }
    function UpdateLocationFeedId(Longitude, latitude, PlaceID) {
        var Data = $scope.GroupAdminMembers;
        var CommunityGroupID = Data.feedchannelparticipantgroupid;
        var CommunityGroupName = Data.title;
        //var CommunityGroupName = Data.description;
        $.ajax({
            type: "GET",
            url: "/workplace/LocationFeedId",
            data: {
                CommunityGroupID: CommunityGroupID, CommunityGroupName: CommunityGroupName, communityGroupDescription: "", CommunityGroupTypeID: "0",
                Longitude: Longitude, latitude: latitude, LocalityID: "0", PlaceID: PlaceID, PlaceName: "", PlaceAddress: ""
            },
            async: false,
            success: function (response) {
            }
        })
    }
    $(document).on("click", ".savedetails", function () {
        var backurl = urlParam("backpage");
        var FeedChannelID = urlParam("FeedChannelID");
        var CommunityGroupID = $(this).attr("GroupID");
        var CommunityGroupName = $("#GroupNames").val().replace("'", "''");
        var CommunityGroupTypeID = $(this).attr("TypeID");
        var CommunityGroupDescription = $("#Description").val().replace("'", "''");
        //var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        var ParticipantTypeID = urlParam("ParticipantTypeID");
        if (ParticipantTypeID == "7") {
            
            $.ajax({
                type: "GET",
                url: "/workplace/LocationFeedId",
                data: {
                    CommunityGroupID: CommunityGroupID, CommunityGroupName: CommunityGroupName, communityGroupDescription: CommunityGroupDescription, CommunityGroupTypeID: CommunityGroupTypeID,
                    Longitude: "0.00", latitude: "0.00", LocalityID: "0", PlaceID: "", PlaceName: "", PlaceAddress: ""
                },
                async: false,
                success: function (response) {
                    LocationFeedId = response.LocationFeedId;
                    $scope.GetGroupAdminMembers();
                }
            })
        }
        else {
            crm_update_feed_WorkTeam(CommunityGroupID, CommunityGroupName, CommunityGroupDescription, CommunityGroupTypeID, "0.00", "0.00", "0", "", "", "");
        }
    });

    


    function crm_update_feed_WorkTeam(WorkteamID, WorkteamName, WorkteamDescription, WorkTeamTypeID, Longitude, latitude, LocalityID, PlaceID, PlaceName, PlaceAddress) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_WorkTeam",
            data: {
                WorkteamID: WorkteamID, WorkteamName: WorkteamName,
                WorkteamDescription: WorkteamDescription, WorkTeamTypeID: WorkTeamTypeID,
                Longitude: Longitude, latitude: latitude,
                LocalityID: LocalityID, PlaceID: PlaceID,
                PlaceName: PlaceName, PlaceAddress: PlaceAddress
            },
            async: false,
            success: function (response) {
                $scope.GetGroupAdminMembers();
            }
        });
    }
    $(document).on("click", ".GetAllDiscover", function (e) {
        var type = $(this).attr("type");
        $scope.DiscoverType = type;
        if (type == "Group") {

            //crm_get_feed_groups("7", "Friends", "0");
            //crm_get_feed_groups("7", "Suggested", "0");
            crm_get_feed_groups("7", "Your Groups", "0");
            //crm_get_feed_groups("7", "Popular Near You", "0");
            //GetGroupCategory();
        }
        else if (type == "Page") {
            crm_get_feed_groups("15", "Your Pages", "0");
        }
        //e.stopImmediatePropagation();
    });
    function crm_get_feed_groups(FeedChannelParticipantTypeID, grouptab, CommunityGroupTypeID) {
        $http.get("/workplace/crm_get_feed_groups?FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&CommunityGroupTypeID=" + CommunityGroupTypeID + "&grouptab=" + grouptab).then(function mySuccess(response) {
            if (grouptab == "Your Groups") {
                $scope.crm_get_feed_groups = response.data;
            }
            else if (grouptab == "Your Pages") {
                $scope.crm_get_feed_Pages = response.data;
            }
        });
    }
    $(document).on("click", ".LinkGroup", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var LinkFeedChannelID = $(this).attr("LinkFeedChannelID");
        var Linkparticipanttypeid = $(this).attr("Linkparticipanttypeid");
        $.ajax({
            url: "/workplace/InsertLinkedGroups",
            type: 'get',
            data: { Action: 'Insert', FeedChannel1: FeedChannelID, FeedChannel2: LinkFeedChannelID },
            async: false,
            success: function (response) {
                crm_get_feed_groups("7", "Your Groups", "0");
            }
        });
    });
    $(document).on("click", ".RemoveLinkedGroup", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var LinkFeedChannelID = $(this).attr("LinkFeedChannelID");
        var Linkparticipanttypeid = $(this).attr("Linkparticipanttypeid");
        $.ajax({
            url: "/workplace/InsertLinkedGroups",
            type: 'get',
            data: { Action: 'Delete', FeedChannel1: FeedChannelID, FeedChannel2: LinkFeedChannelID },
            async: false,
            success: function (response) {
                crm_get_feed_groups("7", "Your Groups", "0");
            }
        });
    });

    $(document).on("click", ".PinRemovePopup", function () {
        var LinkFeedChannelID = $(this).attr("LinkFeedChannelID");
        $(".RemoveLinkedGroup").attr("LinkFeedChannelID", LinkFeedChannelID);
    });
    $(document).on("click", ".LinkedPage", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var LinkFeedChannelID = $(this).attr("LinkFeedChannelID");
        $.ajax({
            url: "/workplace/InsertLinkedGroups",
            type: 'get',
            data: { Action: 'Insert', FeedChannel1: FeedChannelID, FeedChannel2: LinkFeedChannelID },
            async: false,
            success: function (response) {
                crm_get_feed_groups("15", "Your Groups", "0");
            }
        });
    });
    $(document).on("click", ".MakeGroupAdmin", function () {
        var AdminRoleID = $(this).attr("RoleID");
        var ContactID = $(this).attr("ContactID");
        var FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid")
        MakeAdmin(ContactID, FeedChannelID, "1");

    })
    $(document).on("change", "#UpdateWallpaper", function () {
        var path = [];
        var name = [];
        var FeedChannelID = $("#user_FeedChannelID").val();
        resizePhotos(this).then((response) => {
            for (var i = 0; i < $("#UpdateWallpaper").get(0).files.length; ++i) {
                name.push($("#UpdateWallpaper").get(0).files[i].name);
                path.push(URL.createObjectURL(event.target.files[i]));
                $("#teammessages").attr("background-img", path[i]);
                $("#teammessages").css("background", "url('" + path[i] + "')");
            }
            fileUpload = $("#UpdateWallpaper").get(0);


            var files = fileUpload.files;
            var fileData = new FormData();

            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }

            $.ajax({
                cache: false,
                type: "POST",
                url: "/workplace/UploadWallpaper?FeedChannelID=" + FeedChannelID,
                data: fileData,
                async: false,
                processData: false,
                contentType: false,
                complete: function (response) {
                    SetWallpaper(FeedChannelID, "1", response.responseText.replace(/"/g, ""), "", "0");

                }
            });
        });
    })
    $(document).on("click", ".SetSolidColor", function () {
        var ColorCode = $(".SolidColor:checked").attr("data-color");
        $("#teammessages").css("background", ColorCode);
        var FeedChannelID = $("#user_FeedChannelID").val();
        SetWallpaper(FeedChannelID, "3", "", ColorCode.trim(), "0");
        GetChatBackground(FeedChannelID);
    });

    $(document).on("click", ".NoWallpaper", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        SetWallpaper(FeedChannelID, "2", "", "", "0");
        GetChatBackground(FeedChannelID);
    });
    $(document).on("click", ".DefaultWallpaper", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        SetWallpaper(FeedChannelID, "0", "", "", "0");
        GetChatBackground(FeedChannelID);
    });
    $(document).on("click", ".SetWallpaperLib", function () {
        var FeedID = $(".WallpaperLiberary:checked").attr("FeedID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        SetWallpaper(FeedChannelID, "0", "", "", FeedID);
        GetChatBackground(FeedChannelID);
    })
    function SetWallpaper(FeedChannelID, WallpaperTypeID, ImageFilePath, ColorCode, FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_wallPaper",
            data: { FeedChannelID: FeedChannelID, WallPaperTypeID: WallpaperTypeID, ImageFilePath: ImageFilePath, colorCode: ColorCode.trim(), FeedID: FeedID },
            async: false,
            success: function (response) {

            }
        })
    }

    $(document).on("change", "#ChatReportReason", function () {
        if ($(this).val() == "0") {
            $("#ChatOtherReason").removeAttr("disabled");

        }
        else {
            $("#ChatOtherReason").attr("disabled", "disabled");

        }
    })
    function GetChatBackground(FeedChannelID) {
        $http.get("/workplace/crm_get_Feed_Wallpaper?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.WallpaperLiberary = response.data;
            if (response.data.length > 0) {
                if (response.data[0].WallpaperType == "Image") {

                    $("#teammessages").css("background", "url('" + response.data[0].ImageFilePath + "')");
                }
                else if (response.data[0].WallpaperType == "Solid") {
                    //$("#teammessages").removeAttr("background-img");
                    $("#teammessages").css("background", response.data[0].ColorCode);
                }
                else if (response.data[0].WallpaperType == "Transparent") {
                    $("#teammessages").css("background", "none");
                }
                else if (response.data[0].WallpaperType == "No Wallpaper") {
                    //$("#teammessages").css("background", "url(../images/msgbg.png)");
                }
            }

        });
    }
    $(document).on("click", ".GetAllMedia", function () {
        var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
        GetAllImages(FeedChannelID, "5", "0");
        GetAllImages(FeedChannelID, "30", "0");
        GetAllImages(FeedChannelID, "10", "0");
    })

    function GetAllImages(FeedChannelID, ObjectTypeID, CustomFriendListID) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllMedia",
            data: { FeedChannelID: FeedChannelID, ObjectTypeID: ObjectTypeID, CustomFriendListID: CustomFriendListID },
            async: false,
            success: function (response) {
                if (ObjectTypeID == "5") {
                    $("#ChatImages").html(response);
                    dom_pxvalue($("#ChatMeidaContainer").find("[dompx_prop]"));

                }
                else if (ObjectTypeID == "10") {
                    $("#ChatDocuments").html(response);
                    columnergrid();
                }
                else if (ObjectTypeID == "30") {
                    $("#ChatURL").html(response);
                    columnergrid();
                }
            }
        })

    }
    $(document).on("click", ".MessageInfo", function () {
        var FeedID = $(".msgselectshadow").prev().attr("FeedID");
        var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
        var CustomListID = $("#SendMessage").attr("sendToCustomListID");
        if (CustomListID != undefined) {
            FeedChannelID = "0";

        }
        else {
            CustomListID = "0";
        }
        GetAllMessages(FeedChannelID, "0", "1", "", "", FeedID);
        GetFeedStatus(FeedID);
    });
    function GetFeedStatus(FeedID) {
        $http.get("/workplace/GetFeedStatus?FeedID=" + FeedID).then(function mySuccess(response) {
            $scope.GetFeedStatus = response.data;
        })
    }

    function GetAllRule(FeedChannelID) {
        $http.get("/workplace/Get_GroupRules?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.AllGroupRules = response.data;
        })
    }

    $(document).on("click", ".Get_groupRules", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        GetAllRule(FeedChannelID);

    });

    $(document).on("click", ".Publicsectionrules", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        $.ajax({
            url: "/workplace/Get_GroupRules",
            type: 'get',
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                $(".BindGrouprulesSave").html(" ");
                $.each(response, function (i) {
                    $(".BindGrouprulesSave").append("<div class='d-flex alignv bgfff paddingtb10px' removeme>" +
                        '<div class="mlr5px">' +
                        '<a href="#!" class="c_light_black"><i class="fa fa-angle-up"></i></a><br>' +
                        '<a href="#!" class="c_light_black"><i class="fa fa-angle-down"></i></a>' +
                        '</div>' +
                        '<div class="fg1 mlr8px">' +
                        '<div class="d-flex aligntop">' +
                        '<span class="mr12px">' + response[i].RuleSortOrder + '</span>' +
                        '<div class="fg ml10px">' +
                        '<div class="c_black bold f17px">' + response[i].Rule + '</div>' +
                        '<div class="c_light_black  f17px">' + response[i].RuleDetails + '</div>' +
                        '</div>' +
                        '</div>' +
                        '</div>' +
                        '</div>');
                });
                //workplace/Feeds_UserGroup ? FeedChannelID = 10682 & ObjectTypeID=0 & ParticipantTypeID=7 & FeedTypeID=0 & SinglePage=& backpage=
                //window.location.href = "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!");

            }
        });

    });


    $(document).on("click", ".OpenRuleDetails", function () {
        if ($("#Rule").val().trim() == "") {
            M.toast({ html: "Please add rule." }, 1000);
        } else if ($("#RuleDetails").val().trim() == "") {
            M.toast({ html: "Please add rule detail." }, 1000);
        }
        else {
            InsertGroupRule(urlParam("FeedChannelID"), $("#Rule").val().trim(), $("#RuleDetails").val().trim());
            $("#create_rule-next").modal("open");
        }
    });

    function InsertGroupRule(FeedChannelID, Rule, RuleDetails) {
        $.ajax({
            type: "GET",
            url: "/workplace/InsertGroupRule",
            data: { FeedChannelID: FeedChannelID, Rule: Rule, RuleDetails: RuleDetails },
            async: false,
            success: function (response) {
                if (response == 3) {
                    alert("Sorry ! Only 10 Rule Allow ");
                    return false;
                }
                else if (response == 0) {
                    alert("Some Network Problem !!");
                    return false;
                }
                else {
                    GetAllRule(FeedChannelID);
                }
            }
        });
    }
    $scope.DeleteRule = function () {
        DeleteGroupRule(urlParam("FeedChannelID"), this.x.Rule, this.x.RuleDetails);
    }
    function DeleteGroupRule(FeedChannelID, Rule, RuleDetails) {
        $.ajax({
            type: "GET",
            url: "/workplace/DeleteGroupRules",
            data: { FeedChannelID: FeedChannelID, Rule: Rule, RuleDetails: RuleDetails },
            async: false,
            success: function () {
                GetAllRule(FeedChannelID);
            }
        })
    }
    $(document).on("click", ".publishbutton", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        window.location.href = "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!");
    });
    $(document).on("click", ".GetStaticRule", function () {

        var headerRule = $(this).attr("header");
        var text = $(this).html();

        $("#Rule").val("");
        $("#RuleDetails").val("");
        $("#Rule").val(headerRule);
        $("#RuleDetails").val(text);
        $("#get_started").modal("open");
    });

    $(document).on("click", ".clearpopup", function () {
        $("#Rule").val("");
        $("#RuleDetails").val("");
        $("#get_started").modal("open");
    });
    $(document).on("click", ".clearpopupInsert", function () {
        $("#Rule").val("");
        $("#RuleDetails").val("");
        $("#get_started").modal("open");
    });


    $(document).on("click", ".LeaveGroup", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var ContactID = $("#customer_applicant").val();
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Leave_FeedChannel",
            data: { FeedChannelID: FeedChannelID, ContactID: ContactID, FeedTypeID: "0" },
            async: false,
            success: function (response) {
                $scope.GetGroupAdminMembers();
                //GetGroupMembersDetailsPartial(FeedChannelID);
            }
        });
    });

    $(document).on("click", ".JoinGroup", function () {

        if ($(this).attr("btntype") == "Join") {
            var ContactID = $("#customer_applicant").val();
            var FeedChannelID = urlParam("FeedChannelID");
            var UserFeedChannelID = $("#user_FeedChannelID").val();
            var Button = $(this);
            var PendingQuestion = $(this).attr("PendingQuestion");
            var AreRules = $(this).attr("AreRules");
            $.ajax({
                type: "GET",
                url: "/workplace/InsertInvitations",
                data: { ToApplicantID: ContactID, FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID },
                async: false,
                success: function (response) {
                    $(Button).html("Cancel Request");
                    $(Button).attr("btntype", "Cancel");
                    $(Button).removeClass("blue");
                    $(Button).addClass("silver");
                    if (parseInt(PendingQuestion) > 0 || parseInt(AreRules) > 0) {
                        $("#join_answerquestion").modal("open");
                    }
                    $scope.GetGroupAdminMembers();

                    GetMyFriends("", "1", "20");
                }
            });
        }
        else {
            var ContactID = $("#customer_applicant").val();
            var FeedChannelID = urlParam("FeedChannelID");
            var UserFeedChannelID = $("#user_FeedChannelID").val();
            var Button = $(this);
            $.ajax({
                type: "GET",
                url: "/workplace/crm_feed_Cancel_invite",
                data: { ContactID: ContactID, FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID },
                async: false,
                success: function (response) {
                    $(Button).html("Join Group");
                    $(Button).attr("btntype", "Join");
                    $(Button).addClass("blue");
                    $(Button).removeClass("silver");
                    $scope.GetGroupAdminMembers();
                    //$(Button).parent().addClass("hide");
                    //$(Button).parent().prev().removeClass("hide");
                }
            });
        }

    });
    $(document).on("click", ".RefreshButton", function () {
        $scope.GetGroupAdminMembers();
    });
    //GetQuestionReplyType section
    function GetAllGroupQuestions(CommunityGroupIDs) {
        $http.get("/workplace/Get_GroupQuestions?CommunityGroupID=" + CommunityGroupIDs).then(function mySuccess(response) {
            $scope.AllGroupQuestions = response.data;
        })
    }
    $(document).on("click", ".Get_GroupQuestions", function () {
        CommunityGroupIDs = $(this).attr("GroupID");
        GetAllGroupQuestions(CommunityGroupIDs);


    });
    function GetQuestionReplyType() {
        $http.get("/workplace/GetQuestionReplyType").then(function mySuccess(response) {
            $scope.AllQuestionReplyType = response.data;
        })
    }
    var QuestionID = "";
    $(document).on("click", ".FillQuestionReplydetails", function () {
        var Question = $(this).attr("Question");
        var ReplyTypeID = $(this).attr("ReplyTypeID");
        QuestionID = $(this).attr("QuestionID");
        var text = $(this).html();
        QuestionReplyTypeIDs = $(this).attr("ReplyTypeID");
        var ReplyType = "";
        if (ReplyTypeID == 1) {
            ReplyType = "MultipleChoice";
            //$(".AllReply[value=1]").prop("checked", true);
            $("input[name=QuestionType][value=1]").attr('checked', 'checked');
        }
        else if (ReplyTypeID == 2) {
            ReplyType = "CheckBox";
            $("input[name=QuestionType][value=2]").attr('checked', 'checked');
        }
        else if (ReplyTypeID == 0) {
            ReplyType = "Written Answer";
            $('input[name="QuestionType"][value="0"]').attr('checked', 'checked');
        }
        $(".GetQuestionReplyType").html("");
        $(".GetQuestionReplyType").html(ReplyType);
        $("#ReplyChoiceList").val("");
        $("#QuestionID").val("");
        $("#ReplyTypeID").val("");
        $("#QuestionID").val(QuestionID);
        $("#ReplyChoiceList").val(text);
        $("#ReplyTypeID").val(ReplyTypeID);
        $("#Question").val(Question);
        if (ReplyTypeID == 1) {
            $.ajax({
                type: "GET",
                url: "/workplace/GetAllAnswer",
                data: { QuestionID: QuestionID },
                async: false,
                success: function (response) {
                    $(".qustionboxtype").html("");
                    $.each(response, function (i) {
                        $(".qustionboxtype").append("<div class='radio_type'>" +
                            '<div class="d-flex alignv borderbottom1pxed padding12px" removeme>' +
                            '<i class="inputtype_icon mr8px"></i>' +
                            '<textarea class="materialize-textarea shadow_none MyAnswer" placeholder="Add a option">' + response[i].ReplyChoiceList + '</textarea>' +
                            '<a href="#!" class="mlr5px c_black f25px"><i class="material-icons" remove>close</i></a>' +
                            '</div>' +
                            '</div>');
                    });

                }
            })
        }
        else if (ReplyTypeID == 2 || ReplyTypeID == 0) {
            $.ajax({
                type: "GET",
                url: "/workplace/GetAllAnswer",
                data: { QuestionID: QuestionID },
                async: false,
                success: function (response) {
                    $(".qustionboxtype").html("");
                    $.each(response, function (i) {
                        $(".qustionboxtype").append("<div class='check_type'>" +
                            '<div class="d-flex alignv borderbottom1pxed padding12px" removeme>' +
                            '<i class="inputtype_icon mr8px"></i>' +
                            '<textarea class="materialize-textarea shadow_none MyAnswer" placeholder="Add a option">' + response[i].ReplyChoiceList + '</textarea>' +
                            '<a href="#!" class="mlr5px c_black f25px"><i class="material-icons" remove>close</i></a>' +
                            '</div>' +
                            '</div>');
                    });

                }
            })
        }

        $("#add_question").modal("open");
    });
    $(document).on("click", ".clearQuestion", function () {
        $("#Question").val("");
        $(".GetQuestionReplyType").html("");
        $(".GetQuestionReplyType").html("Multiple Choice");
        $(".qustionboxtype").html("");
        $("#add_question").modal("open");
    });
    $(document).on("click", ".DeletQuestion", function () {

        var CommunityGroupID = CommunityGroupIDs;
        var LoginID = $("#customer_applicant").val();
        var ReplyTypeID = QuestionReplyTypeIDs;
        var Question = $("#Question").val();
        $.ajax({
            type: "GET",
            url: "/workplace/DeleteQuestion",
            data: { QuestionID: QuestionID, CommunityGroupID: CommunityGroupID, LoginID: LoginID, ReplyTypeID: ReplyTypeID, Question: Question },
            async: false,
            success: function (response) {
                window.location.href = "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!");
            }
        })
    });
    $(document).on("click", ".GetQuestionReplyType", function () {
        GetQuestionReplyType();
    });
    var QuestionReplyTypeIDs = "";
    $(document).on("change", ".crm_activitytype", function () {
        QuestionReplyTypeIDs = $(this).attr("value");
        $("input[name=QuestionType]").removeAttr("checked", "checked");
        $("input[name=QuestionType][value=" + QuestionReplyTypeIDs + "]").attr('checked', 'checked');
        if (QuestionReplyTypeIDs == "2") {
            $(".qustionboxtype").show();
            $(".radio_type").addClass("check_type");
            $(".check_type").removeClass("radio_type");
            $(".GetQuestionReplyType").html("");
            $(".GetQuestionReplyType").html("CheckBox");
        }
        else if (QuestionReplyTypeIDs == "1") {
            $(".qustionboxtype").show();
            $(".check_type").addClass("radio_type");
            $(".radio_type").removeClass("check_type");
            $(".GetQuestionReplyType").html("");
            $(".GetQuestionReplyType").html("Multiple Choice");
        } else if (QuestionReplyTypeIDs == "0") {
            $(".qustionboxtype").remove();
            var ReplyChoiceList = $("#ReplyChoiceList").val("");
            $(".GetQuestionReplyType").html("");
            $(".GetQuestionReplyType").html("Written Answer");
        }
    });
    var CommunityGroupIDs = "";
    $(document).on("click", "#saveMemberQuestions", function () {
        CommunityGroupIDs = $(this).attr("GroupID");
        var FeedChannelID = urlParam("FeedChannelID");
        if (CommunityGroupIDs == "") {
            alert("CommunityGroupID not Found");
            return false;
        }
        else if (QuestionReplyTypeIDs == "") {
            alert("Please select  Answer type!!");
            return false;
        }
        if (QuestionReplyTypeIDs == "0") {
            var CommunityGroupID = CommunityGroupIDs;
            var LoginID = $("#customer_applicant").val();
            var ReplyTypeID = QuestionReplyTypeIDs;
            var Question = $("#Question").val();
            $.ajax({
                type: "GET",
                url: "/workplace/insertgroupJoiningQuestions",
                data: { QuestionID: QuestionID, CommunityGroupID: CommunityGroupID, LoginID: LoginID, ReplyTypeID: ReplyTypeID, Question: Question },
                async: false,
                success: function (response) {

                    window.location.href = "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!");

                }
            })
        }
        else {
            var storeReplyChoiceList = "";
            $(".MyAnswer").each(function (i) {
                var ReplyChoiceList = $(this).val();
                storeReplyChoiceList = storeReplyChoiceList + '~' + ReplyChoiceList
            });

            var CommunityGroupID = CommunityGroupIDs;
            var LoginID = $("#customer_applicant").val();
            var ReplyTypeID = QuestionReplyTypeIDs;
            var Question = $("#Question").val();
            $.ajax({
                type: "GET",
                url: "/workplace/insertgroupJoiningQuestions",
                data: { QuestionID: QuestionID, CommunityGroupID: CommunityGroupID, LoginID: LoginID, ReplyChoiceList: storeReplyChoiceList, ReplyTypeID: ReplyTypeID, Question: Question },
                async: false,
                success: function (response) {
                    window.location.href = "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!");
                }
            })
        }
    });
    $(document).on("click", ".bindoptionTextbox", function () {
        if (QuestionReplyTypeIDs == "") {
            alert("Please select Answer type");
            return false;
        }

        if (QuestionReplyTypeIDs == 2 || QuestionReplyTypeIDs == 1) {
            $(".qustionboxtypeWritten").hide();
            $(".qustionboxtype").show();
            $(".qustionboxtype").append('<div class="check_type">' +
                '<div class="d-flex alignv borderbottom1pxed padding12px" removeme>' +
                '<i class="inputtype_icon mr8px"></i>' +
                '<textarea class="materialize-textarea shadow_none MyAnswer" placeholder="Add a option"></textarea>' +
                '<a href="#!" class="mlr5px c_black f25px"><i class="material-icons" remove>close</i></a>' +
                '</div>' +
                '</div>');
        }
        else if (QuestionReplyTypeIDs == 1) {
            $(".qustionboxtypeWritten").hide();
            $(".qustionboxtype").show();
            $(".qustionboxtype").append('<div class="radio_type">' +
                '<div class="d-flex alignv borderbottom1pxed padding12px" removeme>' +
                '<i class="inputtype_icon mr8px"></i>' +
                '<textarea class="materialize-textarea shadow_none MyAnswer" placeholder="Add a option"></textarea>' +
                '<a href="#!" class="mlr5px c_black f25px"><i class="material-icons" remove>close</i></a>' +
                '</div>' +
                '</div>');
        }
        else if (QuestionReplyTypeIDs == 0) {
            $(".qustionboxtypeWritten").append('<div class="d-flex alignv borderbottom1pxed padding12px" removeme>' +
                '<i class="inputtype_icon mr8px"></i>' +
                '<textarea class="materialize-textarea shadow_none" placeholder="Add a option"></textarea>' +
                '<a href="#!" class="mlr5px c_black f25px"><i class="material-icons" remove>close</i></a>' +
                '</div>');
            $(".qustionboxtype").hide();
            $(".qustionboxtypeWritten").show();
        }

    });
    //end GetQuestionReplyType section
    //Group setting section
    function GetCommunityGroupType() {
        $http.get("/workplace/GetCommunityGroupType").then(function mySuccess(response) {
            $scope.AllCommunityGroupType = response.data;
        })
    }
    $(document).on("click", ".getGrouptypes", function () {
        GetCommunityGroupType();
        $("#group_type").modal("open");
    });
    function GetGroupTypeFeatures(CommunitygrouptypeID) {
        $http.get("/workplace/GetGroupTypeFeatures?CommunitygrouptypeID=" + CommunitygrouptypeID).then(function mySuccess(response) {
            $scope.AllGetGroupTypeFeatures = response.data;
        })
    }
    $(document).on("click", ".GetGroupTypeFeatures", function () {
        CommunitygrouptypeID = $(this).attr("CommunityGroupTypeID");
        GetGroupTypeFeatures(CommunitygrouptypeID);
        $("#group_type_general").modal("open");
    });
    //end group setting section 

    $(document).on("change", ".acceptrules", function () {
        if ($(this).prop("checked") == true) {
            $("#SubmitGroupRules").removeClass("darkgray");
            $("#SubmitGroupRules").removeClass("enable-valid-me");
            $("#SubmitGroupRules").addClass("blue");
        }
        else {
            $("#SubmitGroupRules").addClass("darkgray");
            $("#SubmitGroupRules").addClass("enable-valid-me");
            $("#SubmitGroupRules").removeClass("blue");
        }
    })

    $(document).on("click", "#SubmitGroupRules", function () {
        var Action = "Insert";
        var CommunityGroupID = "";
        var QuestionID = "";
        var ReplyList = "";
        var ReplyTypeID = "";
        var i = 0;
        //if ($(".acceptrules").length > 0) {
        if ($(".acceptrules").prop("checked") == true) {
            $(".rulequestionans[ReplyTypeID='1']:checked").each(function () {
                CommunityGroupID = $(this).attr("CommunityGroupID");
                QuestionID = $(this).attr("QuestionID");
                ReplyList = $(this).attr("ReplyList");
                Group_JoiningAnswer(Action, CommunityGroupID, QuestionID, ReplyList);
                QuestionID = "";
                ReplyList = "";

            });
            $(".rulequestionans[ReplyTypeID='2']:checked").each(function () {

                CommunityGroupID = $(this).attr("CommunityGroupID");
                if (QuestionID == "") {
                    i = 1;
                    QuestionID = $(this).attr("QuestionID");
                    ReplyList = $(this).attr("ReplyList");
                }
                else {
                    if (QuestionID != $(this).attr("QuestionID")) {
                        // Group_JoiningAnswer(Action, CommunityGroupID, QuestionID, ReplyList);
                        QuestionID = $(this).attr("QuestionID");
                        ReplyList = $(this).attr("ReplyList");
                        i = 1;
                    }
                    else {
                        if (ReplyList == "") {
                            ReplyList = $(this).attr("ReplyList");
                        }
                        else {
                            i = i + 1;
                            ReplyList = ReplyList + "," + $(this).attr("ReplyList");
                        }
                    }
                    if (i == $(".rulequestionans[ReplyTypeID='2'][QuestionID='" + QuestionID + "']:checked").length) {
                        Group_JoiningAnswer(Action, CommunityGroupID, QuestionID, ReplyList);
                    }
                }

            });
            if ($("textarea.rulequestionans").length > 0) {
                QuestionID = $("textarea.rulequestionans").attr("QuestionID");
                CommunityGroupID = $("textarea.rulequestionans").attr("CommunityGroupID");

                ReplyList = $("textarea.rulequestionans").val();
                Group_JoiningAnswer(Action, CommunityGroupID, QuestionID, ReplyList);
            }
            $scope.GetGroupAdminMembers();
            $("#join_answerquestion").modal("close");
        }
        else {
            M.toast({ html: "Accept conditions first." }, 1000);
        }


    });
    var Following = "";
    var Favorited = "";
    $(document).on("click", "#Following", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var FollowFlag = $(this).attr("isFollow");
        if (FollowFlag == 0) {
            FollowFlag = 1;
        }
        else {
            FollowFlag = 0;
        }
        Follow_Friend(FeedChannelID, FollowFlag);
    });
    $(document).on("click", "#PinGroup", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        $http.get("/workplace/crm_feed_pin_FeedChannels?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.GetGroupAdminMembers();
        });
    });
    $(document).on("click", "#Favorited", function () {
        if ($(this).hasClass("active")) {
            Favorited = "1";
        }
        else {
            Favorited = "0";
        }
    });
    function Follow_Friend(FriendFeedChannelID, FollowFlag) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Follow_Friend",
            data: { FriendFeedChannelID: FriendFeedChannelID, FollowFlag: FollowFlag },
            async: false,
            success: function (response) {
                $scope.GetGroupAdminMembers();
            }
        })
    }
    function Group_JoiningAnswer(Action, CommunityGroupID, QuestionID, ReplyList) {

        $.ajax({
            type: "GET",
            url: "/workplace/Group_JoiningAnswer",
            data: { ActionName: Action, CommunityGroupID: CommunityGroupID, QuestionID: QuestionID, ReplyList: ReplyList },
            async: false,
            success: function (response) {

            }
        })
    }

    $(document).on("click", ".ApproveDeclineInvitation", function () {
        var btntype = $(this).attr("btntype");
        var Action = $(this).attr("btnaction");

        if (btntype == "All") {
            $(".ApproveDeclineInvitation[btntype='Single']").each(function () {
                var ParticipantsContactID = $(this).attr("ParticipantsContactID");
                var FeedChannelID = urlParam("FeedChannelID");
                var FeedChannelTitle = $(this).attr("FeedChannelTitle");
                Crm_Feed_AcceptInvitation(ParticipantsContactID, Action, FeedChannelID, btntype, FeedChannelTitle);
            });
            if (Action == "Confirm") {
                M.toast({ html: "All Memberships Approved." }, 1000);
            }
            else {
                M.toast({ html: "All Memberships Decline." }, 1000);
            }

        }
        else {
            var ParticipantsContactID = $(this).attr("ParticipantsContactID");
            var FeedChannelID = urlParam("FeedChannelID");
            var FeedChannelTitle = $(this).attr("FeedChannelTitle");
            Crm_Feed_AcceptInvitation(ParticipantsContactID, Action, FeedChannelID, btntype, FeedChannelTitle);

        }
    });
    function Crm_Feed_AcceptInvitation(LoginID, Action, FeedChannelID, btntype, FeedChannelTitle) {
        $.ajax({
            type: "GET",
            url: "/workplace/Crm_Feed_AcceptInvitation",
            data: { LoginID: LoginID, ActionName: Action, FeedChannelID: FeedChannelID, ContactID: "" },
            async: false,
            success: function (response) {
                if (btntype == "Single" && Action == "Confirm") {
                    M.toast({ html: FeedChannelTitle + " Memberships Approved" }, 1000);
                }
                else if (btntype == "Single" && Action == "Delete") {
                    M.toast({ html: FeedChannelTitle + " Memberships Declined" }, 1000);
                }
                var LoginFeedChannelID = $("#user_FeedChannelID").val();
                GetMembersForApproval(LoginFeedChannelID, urlParam("FeedChannelID"));
            }
        });
    }

    $(document).on("click", ".SetUserDetails", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        var ParticipantsContactID = $(this).attr("ParticipantsContactID");
        var FeedChannelLogo = $(this).attr("FeedChannelLogo");
        $(".gotofeedsgroup[btntype='Approval']").attr("FeedChannelID", FeedChannelID);
        $(".gotofeedsgroup[btntype='Approval']").attr("FeedChannelTitle", FeedChannelTitle);
        $(".gotofeedsgroup[btntype='Approval']").attr("FeedChannelLogo", FeedChannelLogo);
        $(".gotofeedsgroup[btntype='Approval']").attr("FeedChannelGroupID", ParticipantsContactID);
        $(".OpenProfilePage").attr("ParticipantsContactID", ParticipantsContactID);
        $(".BlockPendingReqMember").attr("ContactID", ParticipantsContactID);
    })
    $(document).on("click", ".OpenProfilePage", function () {
        var feedchannelgroupid = $(this).attr("ParticipantsContactID");
        if (feedchannelgroupid != "" && feedchannelgroupid != undefined) {
            $('#gravine_browser').modal("open");
            $("iframe[name=gravine_browser]").attr("src", "/workplace/User_Profile?Contact_ID=" + feedchannelgroupid + "&FeedChannelID=0&ObjectTypeID=0&FeedTypeID=0&ParticipantTypeID=1");
            $("body").css("overflow", "hidden");

            document.getElementById('gravine_browser_iframe').onload = function () {
                $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");
                //alert("Url Loaded");

                $(backtohomefromiframe).click(function () {
                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $('#gravine_browser').modal("close");
                })
            };
        }

    });

    $(document).on("click", ".FollowGroup", function () {
        var IsFollow = $(this).attr("IsFollow");
        var Button = $(this);
        var FriendFeedChannelID = urlParam("FeedChannelID");
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Follow_Friend",
            data: { FriendFeedChannelID: FriendFeedChannelID, FollowFlag: IsFollow },
            async: false,
            success: function (response) {
                if (IsFollow == "0") {
                    $(Button).attr("IsFollow", "1");
                    $(".FollowGroupName").html("Follow");
                    //$(Button).child().removeClass("feel");
                }
                else {
                    $(Button).attr("IsFollow", "0");
                    $(".FollowGroupName").html("Unfollow");
                    //$(Button).child().addClass("feel");

                }
            }
        })
    });
    $(document).on("click", ".ShareUrl", function (e) {
        var GrpvShareobj = "";
        var Url = $(this).attr("Url");
        if (window.location.href.indexOf("Feeds_UserGroup") != -1) {
            GrpvShareobj = { title: 'Group', text: "", url: Url }
        }
        else {
            GrpvShareobj = { title: 'WorkTeam', text: "", url: Url }
        }
        GrpvShare(GrpvShareobj);
    });
    $(document).on("click", ".SetRecordForGroup", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var ContactID = urlParam("ContactID");
        if (window.location.href.indexOf("Feeds_UserGroup") != -1) {
            $(".ShareGroupToHome").attr("href", "intent://ShareToAnother&amp;https://www.grapevine.work/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&ContactID=&From=AddOnHomeScreen#Intent;scheme=https;");

            $(".ShareGroupToHome").attr("target", "noaction");
            //$(".ShareGroupToOther").attr("href", "intent://ShareToAnother&amp;https://www.grapevine.work/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&ContactID=&From=Share#Intent;scheme=https;");
            $(".ShareGroupToOther").attr("target", "noaction");
            $(".ShareGroupToOther").attr("Url", "https://www.grapevine.work/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&ContactID=&From=Share");


            $(".HomeScreen").attr("href", "intent://AddToHomeScreen&https://www.grapevine.work/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&ContactID=&From=Share#Intent;scheme=https;");
            $(".HomeScreen").attr("target", "noaction");

        }
        else {
            $(".ShareGroupToOther").attr("Url", "https://www.grapevine.work/workplace/Feeds_Groups?FeedChannelID=" + FeedChannelID + "&ContactID=&ParticipantTypeID=9&From=Share");
        }

    })

    function get_sequence_FeedID() {
        var FeedID = "";
        $.ajax({
            type: "GET",
            url: "/workplace/get_sequence_FeedID",
            async: false,
            data: {},
            success: function (response) {
                FeedID = response;
            }
        });
        return FeedID;
    }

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

    function crm_insert_Feed_GroupMembers(CommunityGroupID, MemberID, FeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_GroupMembers",
            data: { CommunityGroupID: CommunityGroupID, MemberID: MemberID },
            async: false,
            success: function () {
                $scope.GetGroupAdminMembers();
            }
        });
    }
    $(document).on("click", "#UpdateRecipients", function (e) {
        var participanttypeid = $("#SendMessage").attr("participanttypeid");
        var sendtofeedchannelgroupid = $("#SendMessage").attr("sendtofeedchannelgroupid");
        var FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
        if (participanttypeid == "9") {
            $.each(RecipientsMembers, function (i) {
                Insert_WorkteamMembers(sendtofeedchannelgroupid, RecipientsMembers[i].contactid, FeedChannelID);


            });

        }
        else if (participanttypeid == "7") {
            $.each(RecipientsMembers, function (i) {
                crm_insert_Feed_GroupMembers(sendtofeedchannelgroupid, RecipientsMembers[i].contactid, FeedChannelID);
            });
        }
        RecipientsMembers = [];

        $("#RecipientsForBroadCastList").modal("close");
        e.stopImmediatePropagation();
    });
    $scope.SetParticipantPop = function () {
        var FullName = this.y.full_name;
        var FeedChannelID = this.y.feedchannel_id;
        var MemberRole = this.y.memberrole;
        var ContactID = this.y.memberid;
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        var MyMemberRole = $(".GroupMembersInfo[FeedChannelID='" + UserFeedChannelID + "']").attr("MemberRole");
        if (FeedChannelID != UserFeedChannelID) {
            if (MyMemberRole == "Owner" || MyMemberRole == "Administrator") {
                if (MemberRole != "Owner" && MemberRole != "Administrator") {
                    $(".RemoveParticipant").removeClass("hide");
                    $(".RemoveParticipant").addClass("d-block");
                    $(".RemoveParticipant").attr("FeedChannelID", FeedChannelID);
                    $(".RemoveParticipant").attr("ContactID", ContactID);
                    $(".MakeGroupAdmin").removeClass("hide");
                    $(".MakeGroupAdmin").addClass("d-block");
                    $(".MakeGroupAdmin").attr("FeedChannelID", FeedChannelID);
                    $(".MakeGroupAdmin").attr("ContactID", ContactID);
                    if (MyMemberRole == "Owner") {
                        $(".MakeGroupAdmin").attr("RoleID", "1");
                    }
                    else {
                        $(".MakeGroupAdmin").attr("RoleID", "2");
                    }
                }
                else {
                    $(".MakeGroupAdmin").addClass("hide");
                    $(".MakeGroupAdmin").removeClass("d-block");
                }

            }
            else {
                $(".RemoveParticipant").addClass("hide");
                $(".RemoveParticipant").removeClass("d-block");
                $(".MakeGroupAdmin").addClass("hide");
                $(".MakeGroupAdmin").removeClass("d-block");
            }
            $(".MessageToParticipant").attr("FeedChannelParticipantGroupID", ContactID);
            $(".MessageToParticipant").html("Message " + FullName);
            $(".MessageToParticipant").attr("FeedChannelID", FeedChannelID);
            $(".MessageToParticipant").attr("FeedChannelLogo", this.y.ProfilePic);

            $(".MessageToParticipant").attr("FeedChannelTitle", FullName);

            $(".ViewParticipant").html("View " + FullName);
            $(".MessageToParticipant").attr("FeedChannelID", FeedChannelID);
            $("#partcipantclickoption").modal("open");
        }


    }
    $("#RecipientsForBroadCastList").scroll(function (e) {
        if ($("#RecipientsForBroadCastList").hasClass("open")) {
            var windowheight = $("#RecipientsForBroadCastList").height();
            var searchfriends = $("#RecipientsForBroadCastList").attr("SearchType");
            var documentheight = $(this).find(".modal-content").height();
            var scrolltop = $("#RecipientsForBroadCastList").scrollTop();

            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $("#RecipientsForBroadCastList").find(".RecipientsMembers").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    SearchFriendsPartial("", "0", "1", PageNo, "20");


                }

            } else {
            }
        }
    });
    $(document).on("click", ".SearchForwardFriends", function () {
        var SearchString = $(this).parent().prev().val();
        SearchFriendsPartial(SearchString, "0", "0", "1", "20");
    });
    $(document).on("click", ".CloseUpdateRecipient", function () {
        RecipientsMembers = [];
    });
    var RecipientsMembers = [];
    $(document).on("change", ".RecipientsMembers", function () {
        $("#TaggedRecipientsMembers").html("");
        var checked = $(this).prop("checked");
        var Profile_Pic = $(this).attr("Profile_Pic");
        var Full_Name = $(this).attr("Profile_Name");
        var contactid = $(this).attr("ContactID");
        var index = RecipientsMembers.findIndex(x => x.contactid == contactid);
        if (checked && index == -1) {
            RecipientsMembers.push({ Full_Name: Full_Name.split(" ")[0], Profile_Pic: Profile_Pic, contactid: contactid });
        }
        else {
            RecipientsMembers.splice(index, 1)
        }
        Profile_Pic = "";
        Full_Name = "";
        contactid = "";
        $.each(RecipientsMembers, function (i) {
            $("#TaggedRecipientsMembers").append(" <a href='#!' class='c_black center-align mlr8px-im'>" +
                "<img src='" + RecipientsMembers[i].Profile_Pic + "' alt_firstleter='" + RecipientsMembers[i].Full_Name.substring(0, 1) + "' height='35' width='35' class='vam  circle'>" +
                "<div class=''>" + RecipientsMembers[i].Full_Name + "</div>" +
                "</a>");
        });
    })

    function SearchFriendsPartial(SearchString, Requested, FeedChannelParticipantTypeID, PageID, PageSize) {
        if (PageID == undefined || PageID == "" || PageID == null) {
            PageID = "1";
        }

        if (PageSize == undefined || PageSize == "" || PageSize == null) {
            PageSize = "20";
        }
        if (Requested == "1") {
            $http.get("/workplace/SearchRequestsFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=0&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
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
            $http.get("/workplace/SearchAllFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=0&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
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
                                    "<img src='" + RecipientsMembers[i].Profile_Pic + "' alt_firstleter='" + RecipientsMembers[i].Full_Name.substring(0, 1) + "' height='35' width='35' class='vam  circle'>" +
                                    "<div class=''>" + RecipientsMembers[i].Full_Name + "</div>" +
                                    "</a>");

                                $("#broadcastselected").append("<a href='#!' class='c_black center-align mlr8px-im padding5pxtb' removeself>" +
                                    " <span class='img_cross d-inline DeselectList' FeedChannelID='" + RecipientsMembers[i].FeedChannelID + "'>" +
                                    "      <img src='" + RecipientsMembers[i].Profile_Pic + "' alt_firstleter='" + RecipientsMembers[i].Full_Name.substring(0, 1) + "' height='50' width='50' class='vam  circle coversize'>" +
                                    "   </span>" +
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


    //----SaveGroupNewMemberIntro----------------------------


    $scope.SaveGroupNewMemberIntro = function () {
        var ShowPicture = $scope.GroupMemberShowIntroPicture == true ? 1 : 0;
        var IntroMessage = $scope.GroupMemberIntroMessage.replace("'", "''");
        var ShowMemberIntro = $scope.GroupMemberShowIntro == true ? 1 : 0;
        var PromptMemberToPost = $scope.PromptMemberToPost == true ? 1 : 0;
        var ActionType = "Add Intro";
        var FeedChannelID = urlParam("FeedChannelID");

        if (!IntroMessage) {
            M.toast({ html: "Enter Intro Message." }, 1000);
            return false;
        }
        crm_insert_feed_community_group_new_member_settings(ActionType, FeedChannelID, ShowPicture, ShowMemberIntro, IntroMessage, PromptMemberToPost, "");
    }



    $scope.GroupNewMemberIntro = function (ActionType) {
        var FeedChannelID = urlParam("FeedChannelID");
        var ActionType = "delete Intro";

        crm_insert_feed_community_group_new_member_settings(ActionType, FeedChannelID, "", "", "", "", "")

    }

    $scope.GroupAffiliationForm = function () {
        $scope.GetGroupMembersDetailsTab();
    }

    $scope.SaveGroupAffiliation = function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var ActionType = "GroupAffiliaton";
        var GroupAffiliation = $scope.AddGroupAffiliation == true ? 1 : 0;
        var AffiliationFeedChannelID = $("input[name=GroupAffiliationMember]:checked").val();
        crm_insert_feed_community_group_new_member_settings(ActionType, FeedChannelID, "", "", "", "", GroupAffiliation, AffiliationFeedChannelID)

    }





    function crm_insert_feed_community_group_new_member_settings(ActionType, FeedChannelID, ShowPicture, ShowMemberIntro, IntroMessage, PromptMemberToPost, AddGroupAffiliation, AffiliationFeedChannelID = "") {
        $http.get("/workplace/crm_insert_feed_community_group_new_member_settings?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&ShowPicture=" + ShowPicture + "&ShowMemberIntro=" + ShowMemberIntro + "&IntroMessage=" + IntroMessage + "&PromptMemberToPost=" + PromptMemberToPost + "&AddGroupAffiliation=" + AddGroupAffiliation + "&AffiliationFeedChannelID=" + AffiliationFeedChannelID).then(function mySuccess(response) {
            if (ActionType == "Add Intro") {
                M.toast({ html: "Intro added." }, 1000);
                crm_insert_feed_community_group_new_member_settings("get", FeedChannelID, "", "", "", "", "");
            }
            else if (ActionType == "get") {
                var result = JSON.parse(response.data.ActionResult.result[0]).table;
                $scope.GroupMemberShowIntroDetail = result;
                $scope.AffiliationFeedChannelName = "";

                if (result.length > 0) {
                    $scope.GroupMemberShowIntroPicture = result[0].showpicture;
                    $scope.GroupMemberIntroMessage = result[0].intromessage;
                    $scope.GroupMemberShowIntro = result[0].showmemberintro;
                    $scope.PromptMemberToPost = result[0].promptmembertopost;
                    $scope.AddGroupAffiliation = result[0].addgroupaffiliation;
                    $scope.AffiliationFeedChannelID = result[0].affiliationfeedchannelid;
                    $scope.AffiliationFeedChannelName = result[0].affiliationfeedchanneltitle;
                }
            }
            else if (ActionType == "GroupAffiliaton") {
                M.toast({ html: "Group affiliation's has been updated" }, 1000);
                crm_insert_feed_community_group_new_member_settings("get", FeedChannelID, "", "", "", "", "")
            }
            else if (ActionType == "delete Intro") {
                M.toast({ html: "Intro deleted." }, 1000);
                crm_insert_feed_community_group_new_member_settings("get", FeedChannelID, "", "", "", "", "")
            }


        });
    }
    //----SaveGroupNewMemberIntro----------------------------


    //-----------------------GetGroupBadges----------------------------------

    $scope.GetGroupBadges = function () {

        var FeedChannelID = urlParam("FeedChannelID");
        //var GroupBadge = this.x.badgetypetitle;

        crm_insert_feed_community_group_badges("Badge Types", FeedChannelID, "", "", "")
        crm_insert_feed_community_group_badges("Group Badges", FeedChannelID, "", "", "")
    }

    $scope.GroupBadgesSetting = function () {
        var BadgeTypeID = this.x.badgetypeid;
        $scope.SelectedGroupBadge = this.x;
    }

    $scope.GroupBadgesAction = function (ActionType) {//DeleteGroupBadges

        var FeedChannelID = urlParam("FeedChannelID");
        var obj = this.x;
        var BadgeTypeID = this.x.badgetypeid;
        var BadgeType = this.x.badgetypetitle;
        //var ActionType = "Insert";

        crm_insert_feed_community_group_badges(ActionType, FeedChannelID, BadgeTypeID, "1", BadgeType)


    }

    $scope.ChangeGroupBadgesStatus = function (SelectedBadgeStatus, type) {//DeleteGroupBadges

        var FeedChannelID = urlParam("FeedChannelID");
        if (type == "0") {
            var obj = this.x;
            var BadgeTypeID = this.x.badgetypeid;
            var BadgeTypeTitle = this.x.badgetypetitle;
        }
        else {
            var BadgeTypeID = $scope.SelectedGroupBadge.badgetypeid;
            var BadgeTypeTitle = $scope.SelectedGroupBadge.badgetypetitle;

        }
        SelectedBadgeStatus = (SelectedBadgeStatus == true ? "1" : "0")


        //crm_insert_feed_community_group_badges("BadgeStatus", FeedChannelID, BadgeTypeID, SelectedBadgeStatus, BadgeTypeTitle)
        crm_insert_feed_community_group_badges("Insert", FeedChannelID, BadgeTypeID, SelectedBadgeStatus, BadgeTypeTitle)


    }

    $scope.RemoveBadges = function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var BadgeTypeID = $scope.SelectedGroupBadge.badgetypeid;
        crm_insert_feed_community_group_badges("Delete", FeedChannelID, BadgeTypeID, "", "")
    }





    //$scope.DeleteGroupBadges = function () {
    //    var BadgeTypeID = this.x.badgetypeid;
    //    var FeedChannelID = urlParam("FeedChannelID");
    //    var ActionType = "Delete";
    //    crm_insert_feed_community_group_badges(ActionType, FeedChannelID, BadgeTypeID, "", "")
    //}


    function crm_insert_feed_community_group_badges(ActionType, FeedChannelID, BadgeTypeID, BadgeActive, BadgeType) {
        $http.get("/workplace/crm_insert_feed_community_group_badges?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&BadgeTypeID=" + BadgeTypeID + "&BadgeActive=" + BadgeActive).then(function mySuccess(response) {
            if (ActionType == "Badge Types") {
                $scope.GroupBadgesTypes = JSON.parse(response.data.ActionResult.result[0]).table;
            }
            else if (ActionType == "Group Badges") {
                $scope.GroupBadges = JSON.parse(response.data.ActionResult.result[0]).table;

            }
            else if (ActionType == "Insert") {
                M.toast({ html: BadgeType + " has been added" }, 1000);
                crm_insert_feed_community_group_badges("Badge Types", FeedChannelID, "", "", "");
                crm_insert_feed_community_group_badges("Group Badges", FeedChannelID, "", "", "");
            }
            else if (ActionType == "BadgeStatus") {
                M.toast({ html: BadgeType + " has been turned " + (BadgeActive == "1" ? "on" : "off") }, 1000);
                crm_insert_feed_community_group_badges("Badge Types", FeedChannelID, "", "", "")
                crm_insert_feed_community_group_badges("Group Badges", FeedChannelID, "", "", "")

            }
            else if (ActionType == "Delete") {
                M.toast({ html: "Badge deleted." }, 1000);
                $("#Consideringparenthood_badges").modal("close");
                crm_insert_feed_community_group_badges("Badge Types", FeedChannelID, "", "", "")
                crm_insert_feed_community_group_badges("Group Badges", FeedChannelID, "", "", "")
            }


        });
    }
    //-----------------------GetGroupBadges----------------------------------

    //-----------------------GetEditPostFormats------------------------------
    $scope.GetEditPostFormats = function () {
        var FeedChannelID = urlParam("FeedChannelID");

        crm_insert_feed_feedchannel_post_types("Get Post Types", "7", FeedChannelID, "", "", "", "", "", "");
        crm_insert_feed_feedchannel_post_types("Get Feed Channel Post Types", "7", FeedChannelID, "", "", "", "", "", "")
    }

    $scope.CheckFeedChannelPostTypes = function (ToggleActiveStatus) {
        var FeedChannelID = urlParam("FeedChannelID");
        var obj = this.x;
        var PostTypeID = obj.posttypeid;
        ToggleActiveStatus = (ToggleActiveStatus == true ? "1" : "0")
        crm_insert_feed_feedchannel_post_types("Toggle Active", "7", FeedChannelID, PostTypeID, ToggleActiveStatus, "", "", "", "");
        
        crm_insert_feed_feedchannel_post_types("Get Post Types", "7", FeedChannelID, "", "", "", "", "", "");
        crm_insert_feed_feedchannel_post_types("Get Feed Channel Post Types", "7", FeedChannelID, "", "", "", "", "", "")
    }

    

    function crm_insert_feed_feedchannel_post_types(ActionType, FeedChannelParticipantTypeID, FeedChannelID, PostTypeID, Active, PostFormatType
        , ShortCut1PostTypeID, ShortCut2PostTypeID, ShortCut3PostTypeID) {
        $http.get("/workplace/crm_insert_feed_feedchannel_post_types?ActionType=" + ActionType + "&FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&FeedChannelID=" + FeedChannelID + "&PostTypeID=" + PostTypeID + "&Active=" + Active+"&PostFormatType=" + PostFormatType+"&ShortCut1PostTypeID=" + ShortCut1PostTypeID+"&ShortCut2PostTypeID=" + ShortCut2PostTypeID+"&ShortCut3PostTypeID=" + ShortCut3PostTypeID).then(function mySuccess(response) {
            if (ActionType == "Get Post Types") {
                $scope.GetPostTypes = JSON.parse(response.data.ActionResult.result[0]).table;
            }
            else if (ActionType == "Toggle Active") {
                M.toast({ html: BadgeType + " has been added" }, 1000);

            }

            else if (ActionType == "Get Feed Channel Post Types") {
                $scope.GetFeedChannelPostTypes = JSON.parse(response.data.ActionResult.result[0]).table;

            }
            else if (ActionType == "Update Post Format") {
                M.toast({ html: "Post Format Updated." }, 1000);
                $("#Consideringparenthood_badges").modal("close");
                crm_insert_feed_feedchannel_post_types("Get Feed Channel Post Types", FeedChannelParticipantTypeID, FeedChannelID, PostTypeID, Active, PostFormatType
                    , ShortCut1PostTypeID, ShortCut2PostTypeID, ShortCut3PostTypeID)

            }
            else if (ActionType == "get Post Format") {
                $scope.GetPostFormat = JSON.parse(response.data.ActionResult.result[0]).table;

            }


        });
    }


    //-----------------------GetEditPostFormats------------------------------

    $scope.GetGroupSideMenuData = function () {
        GetAllActivities("1", "3");
        var FeedChannelID = urlParam("FeedChannelID");
        GetAllAlbums("0", "", "1", "", FeedChannelID, "1", "1", "10", "", "0");
    }
});
