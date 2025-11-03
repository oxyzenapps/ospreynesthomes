var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

var app = angular.module("Post", []);
//app.config(function ($routeProvider) {

//    $routeProviderRef = $routeProvider;
//    $routeProvider.otherwise('/');
//    $routeProvider.when("/", {
//        ///templateUrl: "NG/HTML/TAStatus.html"  //Commented By Atmesh On 24-FEB-2018
//    })
   
//});
var ftpChannel = "";
app.filter("trust", ['$sce', function ($sce) {
    return function (htmlCode) {
        return $sce.trustAsHtml(htmlCode);
    }
}]);
app.directive('compileHtml', function ($compile) {
    return {
        restrict: 'AE',
        link: function (scope, element, attr) {
            attr.$observe('ngBindHtml', function () {
                if (attr.ngBindHtml) {
                    $compile(element[0].children)(scope);
                }
            });
        }
    };
});
app.controller("Post_Feed", function ($scope, $http, $timeout,$location) {

    function initializepubnub() {
        pubnub = new grapevine_io();


        //pubnub = new PubNub({
        //    publishKey: 'pub-c-08e3ac34-7c3e-46ea-be2e-ae7b94b2ac1d',
        //    subscribeKey: 'sub-c-d582c810-2da1-11ea-9e12-76e5f2bf83fc',
        //    uuid: $("#user_FeedChannelID").val()
        //}); // Your PubNub keys here. Get them from https://dashboard.pubnub.com.
        ftpChannel = "ftp." + $("#user_FeedChannelID").val();
        setTimeout(function run() {
            if (pubnub.isConnected) {
                ftpChannel = "ftp." + $("#user_FeedChannelID").val();
                //      SpinChannel = "SPIN-" + $("#user_FeedChannelID").val();
                pubnub.subscribe({
                    channels: [ftpChannel],
                    withPresence: true
                });
            }
            else {
                setTimeout(run, 100);
            }
        }, 100)
       
        pubnub.addListener({
            signal: function (s) {
                if (s.channel == ftpChannel) {
                    var perc = parseInt(s.message);
                    $(".FileProgressInPerc").css({ "width": perc + "%" });
                    $(".FileProgressInPerc_").html(perc + "%");
                    if (perc < 100) {

                        // setTimeout(loop, 100);
                    }
                    else {
                        $(".FileProgress[progresstype='Loading']").addClass("d-none");
                        $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                        $(".FileProgress[progresstype='Error']").addClass("d-none");
                        $("#filedownload_progress").modal("close");
                    }
                }
            }
        })
    }
    var Parameter = urlParam("Page")
    if (Parameter == "Pages") {
        $("body").find(".pageloader").removeClass("showloader");
    }
    initializepubnub();
    $scope.LogUserDetail = { ContactID: "", AgencyID: "", DeveloperID: "", EntityFeedChannelID: "", LoginFeedChannelID: "", _ListLoginInfo: [] };
    function LoginUserDetails() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetLoginUserDetail",
            data: {},
            async: false,
            success: function (response) {

                $scope.LogUserDetail.ContactID = response.ContactID;
                $scope.LogUserDetail.EntityFeedChannelID = response.EntityFeedChannelID;
                $scope.LogUserDetail.LoginFeedChannelID = response.LoginFeedChannelID;
                $scope.LogUserDetail._ListLoginInfo = response._ListLoginInfo;
                if (response.EntityTypeID == "2") {
                    $scope.LogUserDetail.AgencyID = response.EntityID;
                }
                else if (response.EntityTypeID == "1") {
                    $scope.LogUserDetail.DeveloperID = response.EntityID;
                }

                var Latitude = response._ListLoginInfo[0].Latitude;
                var Longitude = response._ListLoginInfo[0].Longitude;
                var obj = {
                    "App_Name": "Grapevine", "Key_Set_Name": "Grapevine", "Publish_Key": "Pub-1",
                    "Subscribe_Key": "Sub-1", "Secret_Key": "Secret-1", "UUID": $scope.LogUserDetail.LoginFeedChannelID,
                    "AndroidDeviceTokens": "", "AppleDeviceTokens": "",
                    "Purpose": "General"
                    //, "Latitude": Latitude, "Longitude": Longitude
                };
                pubnub.connect(obj);
            }
        })
    }
    LoginUserDetails();
    $scope.WorkTeamID = 0;
    $scope.FeedChannelTitle = "";
    function GetPostChannelList(FeedChannelID) {
        $http.get("/workplace/GetPostChannelList?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.ChannelList = response.data;
            if (response.data.length > 0) {
                $scope.WorkTeamID = response.data[0].WorkTeamID;
                $scope.FeedChannelTitle = response.data[0].FeedChannelTitle;
                $("#pageheadertitle").html(response.data[0].FeedChannelTitle);
                if (response.data[0].FeedChannelPrivacyTypeID == "5") {
                    $("#Post_Feed").attr("FeedVisibilityID", "3");
                    $(".tooltipped").html("<i class='material-icons f18px mr5px'>group</i> Public");
                    $(".tooltipped").attr("data-tooltip", "");
                    $(".tooltipped").attr("data-tooltip", "This post will be visible to everyone.");
                }
                else if (response.data[0].FeedChannelPrivacyTypeID == "6") {
                    $("#Post_Feed").attr("FeedVisibilityID", "4");
                    $(".tooltipped").html("<i class='material-icons f18px mr5px'>group</i> Member of" + response.data[0].FeedChannelTitle);
                }
                else {
                    $(".tooltipped").html("<i class='material-icons f18px mr5px'>group</i> Friends");
                    $(".tooltipped").attr("href", "#groupprivacy");
                    $(".tooltipped").attr("data-tooltip", "This post will be visible All");
                    $("#Post_Feed").attr("FeedVisibilityID", "4");
                }
            }

        });
    }

    function GetPageDetails(FeedChannelID) {
        $http.get("/workplace/GetPageDetails?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + $("#user_FeedChannelID").val() + "&InsightDays=28").then(function mySuccess(response) {
            $scope.SinglePageRecord = $.parseJSON(response.data.ActionResult.result);
            $scope.SinglePageData = $scope.SinglePageRecord.table[0];
            $scope.ChannelList = $.parseJSON(response.data.ActionResult.result);
            $("#PostToImg").attr("src", "");
            $("#PostToImg").attr("alt_firstleter", $scope.SinglePageData.pagename.trim().substring(0, 1));
            $("#PostToImg").attr("src", $scope.SinglePageData.logo);
            $("#PostToName").html($scope.SinglePageData.pagename);
            //$scope.WorkTeamID = response.data[0].WorkTeamID;
            $scope.FeedChannelTitle = $scope.SinglePageData.pagename;
            $(".pageheadertitle").html("Posting as " + $scope.SinglePageData.pagename);
            $(".tooltipped").html("<i class='material-icons f18px mr5px'>group</i> People who like " + $scope.FeedChannelTitle);
            $("#Post_Feed").attr("FeedVisibilityID", "3");
            if (urlParam("Allow") == "3" || urlParam("Allow") == "1") {
                $(".CameraDisabled").addClass("disabled");
            }
            else if (urlParam("Allow") == "5") {
                $(".CameraDisabled").removeClass("disabled");
            }
            else {
                $(".CameraDisabled").removeClass("disabled");
            }
            $(".ReviewPostsShowHide").removeClass("hide");
        });
    }

    if (urlParam("Page") && (urlParam("Page") == "Group" || urlParam("Page") == "Index" || urlParam("Page").indexOf("GroupSinglePage") != -1)) {
        GetPostChannelList(urlParam("FeedChannelID"));
        $(".opencoworker").addClass("hide-im");
        $(".opencoworker").removeClass("d-inline");
        $("#discardpostingpostfromback").show();
        $(document).on("click", "#discardpostingpostfromback", function () {
            var backurl = urlParam("backpage");
            if (backurl.indexOf("~") != -1) {
                window.location.href = backurl.replace(/~/g, "&");
            }
            else {
                window.location.href = backurl.replace(/!/g, "&");
            }
        });
    }
    else if (urlParam("Page") && urlParam("Page") == "PostKudos") {
        $("#pageheadertitle").html("Post");
        $(".pageheadertitle").html("Post");
        $(".opencoworker").addClass("hide-im");
        $(".opencoworker").removeClass("d-inline");
        $("#discardpostingpostfromback").show();
        $(document).on("click", "#discardpostingpostfromback", function () {
            var backurl = urlParam("backpage");
            if (backurl.indexOf("~") != -1) {
                window.location.href = backurl.replace(/~/g, "&");
            }
            else {
                window.location.href = backurl.replace(/!/g, "&");
            }
        });
    }

    else if (urlParam("Page") && urlParam("Page") == "Pages") {
        GetPageDetails(urlParam("FeedChannelID"));
        GetAllAlbums("0", "0", "1", "", "1","1");
        $(".opencoworker").addClass("hide-im");
        $(".opencoworker").removeClass("d-inline");
        $(".tooltipped").html("<i class='material-icons f18px mr5px'>group</i> Public");
        $(".tooltipped").attr("data-tooltip", "");
        $(".tooltipped").attr("data-tooltip", "This post will be visible to everyone.");
    }


    function GetMyFriends() {
        $http.get("/workplace/SearchAllFriendsPartial?SearchString=&Requested=0&FeedChannelID=0&PageID=1&PageSize=20").then(function mySuccess(response) {
            $scope.usersallfriends = response.data;

        });
      
    }
    function GetAllFeedsDetailsForJson(FeedID, IsPosted, ContactID, SearchID, PageNo, FeedChannelID,Review) {
        if (FeedChannelID == undefined) {
            FeedChannelID = "0";
        }
       
        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=" + SearchID + "&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() + "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=" + FeedChannelID + "&ContactID=" + ContactID + "&FeedBy=&PageNo=" + PageNo + "&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=0&ObjectTypeID=0&Isposted=" + IsPosted).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (PageNo == "1") {
                $scope.AllFeeds = response.data;
            }
            else {
                $scope.AllFeeds._AllFeeds = $scope.AllFeeds._AllFeeds.concat(response.data._AllFeeds);
                setTimeout(function () {
                    $(".DraftFeed").attr("SearchID", response.data.SearchID);
                    $(".DraftFeed").attr("PageNo", response.data.PageNo);
                },2000)
            }
            
            if (IsPosted == "1") {
                OpenDraftPost(FeedID, "1");
            }
            else
            {
                if (Review == "1") {
                    $("#postReviewdraft").modal("open");
                    $(".pageloader").removeClass("showloader");
                }
                else {
                    $("#postdraft").modal("open");
                    $(".pageloader").removeClass("showloader");
                }
            }
         
        });
    }
    $(document).on("click", ".GetAllDraftPosts", function () {
       // $(".pageloader").addClass("showloader");
        var ContactID = $("#customer_applicant").val();
        if (urlParam("Page") == "Group") {
            GetAllFeedsDetailsForJson("0", "0", "", "0", "1", urlParam("FeedChannelID"));
        }
        else {
            GetAllFeedsDetailsForJson("0", "0", ContactID, "0", "1","0");
        }
    });
    $(document).on("click", ".GetAllReviewPosts", function () {
        //$(".pageloader").addClass("showloader");
        if (urlParam("Page") == "Pages") {
            GetAllFeedsDetailsForJson("0", "0", "", "0", "1", urlParam("FeedChannelID"));
        }
    });
    $("#Post_Comment").bind("paste", function (e) {
        // access the clipboard using the api
        $(".enable-valid-me").addClass("enable-valid-enable");
    });
    $("#postdraft").scroll(function (e) {


        if ($("#postdraft").hasClass("open")) {
            var windowheight = $("#postdraft").height();

            var documentheight = $(this).find(".modal-content").height();
            var scrolltop = $("#postdraft").scrollTop();

            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var ContactID = urlParam("ContactID");
                var PageNo = $("#postdraft").find(".DraftFeed").last().attr("PageNo");
                var SearchID = $("#postdraft").find(".DraftFeed").last().attr("SearchID");
                PageNo = parseInt(PageNo) + 1;
                SearchID = parseInt(SearchID);
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    GetAllFeedsDetailsForJson("0", "0", ContactID, SearchID, PageNo,"0");
                }

            } else {
                // $("body").removeClass("bottomloader");
            }
        }
    });


    $(document).on("click", ".OpenDraftPost", function () {
        var FeedIDDraft = $(this).attr("FeedID");
        OpenDraftPost(FeedIDDraft, "0");
    });

    function OpenDraftPost(FeedIDDraft,IsPosted) {
      
        FeedID = FeedIDDraft;
        $("#Post_Feed").attr("FeedID", FeedID);
        var Detail = "";
        $.each($scope.AllFeeds._AllFeeds, function (i) {
            if (FeedIDDraft == $scope.AllFeeds._AllFeeds[i].FeedID) {
                Detail = $scope.AllFeeds._AllFeeds[i];
            }
        });
        $("#postdraft").modal("close");
        $(".exploreoption").removeClass("exploresibbling");
        if (Detail.FeedObjectType == "Text") {
            $("#Post_Comment").html(Detail.FeedText);
        }
        else if (Detail.FeedObjectType == "Doc" || Detail.FeedObjectType == "Media") {
            $("#Post_Comment").html(Detail.FeedText);
            GetFilesOverFeedID(FeedID, "0", "0");
        }
        else if (Detail.FeedObjectType == "Location") {
            $("#Post_Comment").html(Detail.FeedText);
            GetLocationDetail(Detail);
        }
        else if (Detail.FeedObjectType == "Poll") {

            GetAllPollDetail(Detail);
        }
        else if (Detail.FeedObjectType == "Event") {
            GetAllEventDetail(Detail);
        }
        $(".enable-valid-me").addClass("enable-valid-enable");
    }

    function GetAllEventDetail(Detail) {
        CreateEventPartial();
        $("#CreateEvent").attr("ActivityID", Detail._ActivityPollDetails.ActivityID);
        $("#CreateEvent").attr("ActivityTypeID", Detail._ActivityPollDetails.ActivityTypeID);
        $("#CreateEvent").attr("FeedChannelID", Detail._ActivityPollDetails.FeedChannelID);
        $("#CreateEvent").html("Save");
        $("#event_create_tab_create_now").modal("open");
        $("#EventImage").attr("src", Detail._ActivityPollDetails.ActivityImagePath);
        var FileName = Detail._ActivityPollDetails.ActivityImagePath.split("/");
        FileName = FileName[FileName.length - 1];
        $("#EventImage").attr("FileName", FileName);
        $("#Attendees").val(Detail._ActivityPollDetails.Attendees);
        $("#EventName").val(Detail._ActivityPollDetails.ActivityDetails);
        $("#EventDescription").val(Detail._ActivityPollDetails.ActivityDescription);
        var ScheduleDateTime = GetDateAndTime(Detail._ActivityPollDetails.ScheduleDateTime, Detail._ActivityPollDetails.EventWeekName, "Date");
        $("#EventStartDate").val(ScheduleDateTime);
        var EventStartTime = GetDateAndTime(Detail._ActivityPollDetails.ScheduleDateTime, Detail._ActivityPollDetails.EventWeekName, "Time");
        $("#EventStartTime").val(EventStartTime);

        var EventEndDate = GetDateAndTime(Detail._ActivityPollDetails.ExpiryDateTime, Detail._ActivityPollDetails.EventEndWeekName, "Date");
        $("#EventEndDate").val(EventEndDate);
        var EventEndTime = GetDateAndTime(Detail._ActivityPollDetails.ExpiryDateTime, Detail._ActivityPollDetails.EventEndWeekName, "Time");
        $("#EventEndTime").val(EventEndTime);

        $("#EventLocation").val(Detail._ActivityPollDetails._crm_FeedLocation.Place);
        $("#LocationAutoComplete").attr("Latitude", Detail._ActivityPollDetails._crm_FeedLocation.Latitude);

        $("#LocationAutoComplete").attr("Longitude", Detail._ActivityPollDetails._crm_FeedLocation.Longitude);
        $("#LocationAutoComplete").val(Detail._ActivityPollDetails._crm_FeedLocation.Place);
        if (Detail._ActivityPollDetails.GuestCanInviteFriends == 1) {
            $("#GuestCanInvite").prop("checked", true);
        }
        if (Detail._ActivityPollDetails.OnlyAdminCanPostToWall == 1) {
            $("#AdminsCanPost").prop("checked", true);
        }
        if (Detail._ActivityPollDetails.PostToBeApprovedByAdmin == 1) {
            $("#PostApprovedByAdmin").prop("checked", true);
        }
        $("#TicketLink").val(Detail._ActivityPollDetails.TicketLink);
        var Cohosts = "";
        var HostFeedChannelID = "";
        $.each(Detail._ActivityPollDetails._EventCo_Hosts, function (i) {
            if (Cohosts == "") {
                Cohosts = Detail._ActivityPollDetails._EventCo_Hosts[i].FeedChannelTitle;
                HostFeedChannelID = Detail._ActivityPollDetails._EventCo_Hosts[i].FeedChannelID;
            }
            else {
                Cohosts = Cohosts + "," + Detail._ActivityPollDetails._EventCo_Hosts[i].FeedChannelTitle;
                HostFeedChannelID = HostFeedChannelID + "," + Detail._ActivityPollDetails._EventCo_Hosts[i].FeedChannelID;
            }
        });
        $("#SelectedCoHosts").attr("FeedChannelID", HostFeedChannelID);
        $("#SelectedCoHosts").val(Cohosts);
    }

    function GetLocationDetail(Detail) {
        $("#LocationAutoComplete").attr("Latitude", Detail._crm_FeedLocation.Latitude);
        $("#LocationAutoComplete").attr("Longitude", Detail._crm_FeedLocation.Longitude);
        if ($(".UserFeeling").html().trim() == "") {
            $(".UserFeeling").attr("TagTypeID", "3");
        }
        
        //$("#tagpeopleforpost").modal("open");
        //$("#withinkm").show();

        $('#mapdiv').show();
        $('#mapdiv').attr("visiblity", "show");

        var map = "";
        var mapOptions = {
            zoom: 14,
            center: new google.maps.LatLng(Detail._crm_FeedLocation.Latitude, Detail._crm_FeedLocation.Longitude),
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            radius: 1500,

        };

        map = new google.maps.Map(document.getElementById('map'),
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
        $("#LocationAutoComplete").attr("Latitude", Detail._crm_FeedLocation.Latitude);
        $("#LocationAutoComplete").attr("Longitude", Detail._crm_FeedLocation.Longitude);
        $("#LocationAutoComplete").attr("Address", Detail._crm_FeedLocation.Place);
        $("#LocationAutoComplete").attr("Place_ID", Detail._crm_FeedLocation.PlaceID);
        $("#LocationAutoComplete").attr("CheckInFlag", "1");
        $("#LocationAutoComplete").val(Detail._crm_FeedLocation.PlaceName);
        $("#EventLocation").val(Detail._crm_FeedLocation.Place);
        var Address = Detail._crm_FeedLocation.Place.split(",");
        Address = Address[Address.length - 1] + ", " + Address[Address.length - 2];
        $("#CityName").html(Address);
        SetActivities();
    }
    function GetAllPollDetail(Detail) {
        CreatePollPartial();
        $("#PollPartial").show();
        $("#Post_Feed").attr("ActivityID",Detail._ActivityPollDetails.ActivityID);
        $("#Post_Feed").attr("Poll", "Poll");
        $("#PollImages").attr("src", Detail._ActivityPollDetails.ActivityImagePath);
        var FileName = Detail._ActivityPollDetails.ActivityImagePath.split("/");
        FileName = FileName[FileName.length - 1];
        $("#PollImages").attr("FileName", FileName);
        $("#Attendees").val(Detail._ActivityPollDetails.Attendees);
        $("#ActivityDetails").val(Detail._ActivityPollDetails.ActivityDetails);
        $("#ActivityDescription").val(Detail._ActivityPollDetails.ActivityDescription);
        $("#ActivityQuestion").val(Detail._ActivityPollDetails.ActivityQuestion);
        var ScheduleDateTime = GetDateAndTime(Detail._ActivityPollDetails.ScheduleDateTime, Detail._ActivityPollDetails.EventWeekName, "Date");
        $("#ActivityStartDate").val(ScheduleDateTime);
        var EventStartTime = GetDateAndTime(Detail._ActivityPollDetails.ScheduleDateTime, Detail._ActivityPollDetails.EventWeekName, "Time");
        $("#ActivityStartTime").val(EventStartTime);

        var EventEndDate = GetDateAndTime(Detail._ActivityPollDetails.ExpiryDateTime, Detail._ActivityPollDetails.EventEndWeekName, "Date");
        $("#ActivityEndDate").val(EventEndDate);
        var EventEndTime = GetDateAndTime(Detail._ActivityPollDetails.ExpiryDateTime, Detail._ActivityPollDetails.EventEndWeekName, "Time");
        $("#ActivityEndTime").val(EventEndTime);


        $("#ActivityCurrency").val(Detail._ActivityPollDetails.Currency);
        if (Detail._ActivityPollDetails.PaidActivity == "True") {
            $("#PaidPoll").prop("checked", true);
          
                $("#ActivityCurrency").removeAttr("disabled");
                $("#ActivityAmount").removeAttr("disabled");
            
        }
        if (Detail._ActivityPollDetails.AddOptionbyOthers == "True") {
            $("#AllowPeopleOption").prop("checked", true);
        }
        if (Detail._ActivityPollDetails.AllowMultipleAnswers == "True") {
            $("#AllowMembers").prop("checked", true);
        }
        $("#ActivityAmount").val(Detail._ActivityPollDetails.ParticipationAmount);
        if (Detail._ActivityPollDetails._PollOptions.length > 0) {
            $(".PollOption").remove();
            $.each(Detail._ActivityPollDetails._PollOptions, function (i) {
                $("#AddPollOption").parent().parent().before(" <div class='d-flex alignv paddingleft5px mb12'>" +
"               <div class='border1pxf1 brds5px d-flex alignv  padding5px fg1'>" +
"     <input type='text' placeholder='Option " + Detail._ActivityPollDetails._PollOptions[i].OptionID + "' value='" + Detail._ActivityPollDetails._PollOptions[i].OptionText + "' class='border_none shadow_none padding12pxlr-im fg1 mb0-im PollsOption'>" +
    "  </div>" +
   "   <a href='#!' optionid=" + Detail._ActivityPollDetails._PollOptions[i].OptionID + " class='f18px c_light_black ml5px linkactive DeleteOption'><i class='material-icons vam'>close</i></a>" +
  "</div>");
            });
        }
    }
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
    function GetFilesOverFeedID(FeedID, ObjectID, ActivityID) {
        //var FeedChannelID = $("#user_FeedChannelID").val();
        
        $.ajax({
            type: "GET",
            url: "/workplace/GetFilesOverFeedID",
            data: { FeedID: FeedID, ObjectID: ObjectID, ActivityID: ActivityID },
            aysnc: false,
            success: function (response) {
                $("#FilesBeforePost").html(response);
            }
        });

    }

    //GetMyFriends();

    function GetAllHashTags(HashtagID, SearchString, HashTagforFeedChannelID, PageID, PageSize, OnlyFeaturedHashTags, ExcludeZeroCount) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_HashTags?LoginFeedChannelID=" + LoginFeedChannelID + "&HashtagID=" + HashtagID + "&ExcludeZeroCount=" + ExcludeZeroCount + "&OnlyFeaturedHashTags=" + OnlyFeaturedHashTags + "&SearchString=" + SearchString + "&HashTagforFeedChannelID=" + HashTagforFeedChannelID + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            $scope.AllHashTags = response.data;
        });
    }
    GetAllHashTags("0","","0","1","20",0,0);
    function GetFeedTagTypeOnParentID(ParentTagValueID,ParentTagValue) {
        $http.get("/workplace/GetFeedTagTypeOnParentID?ParentTagValueID=" + ParentTagValueID).then(function mySuccess(response) {
            $scope.GetFeedTagTypeOnParentID = response.data;
            $scope.TagValue = ParentTagValue;
        });

    }
    function GetFeedTagType(ParentTagValueID, ParentTagValue) {
        $http.get("/workplace/GetFeedTagTypeOnParentID?ParentTagValueID=" + ParentTagValueID).then(function mySuccess(response) {
            $scope.GetFeedTagType = response.data;
            $scope.TagValue = ParentTagValue;
        });

    }
    //GetFeedTagType("0", "");
    function SearchRequestsFriendsPartial(PageID, PageSize) {
        if (!PageID) {
            PageID = "1";
        }
        if (!PageSize) {
            PageSize = "20";
        }
        var SearchString = $scope.txtTaggedMembers;
        if (!SearchString) {
            SearchString="";
        }
        $http.get("/workplace/SearchRequestsFriendsPartial?SearchString=" + SearchString + "&Requested=0&FeedChannelID=0&PageID=" +
            PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            if (PageID == "1") {
                $scope.SearchFriends = response.data;
            }
            else {
                refreshsuggested = 0;
                $scope.SearchFriends = $scope.SearchFriends.concat(response.data);
            }
            
            
            
        });
    }
    SearchRequestsFriendsPartial();
    function GetAllCustomListRec() {
        $http.get("/workplace/GetAllCustomListRec").then(function mySuccess(response) {
            $scope.CustomList = response.data;

        });
    }
    //GetAllCustomListRec();
    function GetGroupMembersAdmin(FeedChannelID) {
        $http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.GetGroupMembersAdmin = response.data;
            
        });
    }

    
    $(document).on("click", ".opencoworker,.opencoworkers", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        GetGroupMembersAdmin(FeedChannelID);
    })

    $(document).on("click", ".setUserActivity", function () {
        var TagValue = $(this).attr("TagValue");
        var TagValueID = $(this).attr("TagValueID");
        GetFeedTagTypeOnParentID(TagValueID, TagValue)
    })


    $(document).on("click", ".setUserFeeling", function () {

        var TagIcon = $(this).attr("TagIcon");
        var TagValue = $(this).attr("TagValue");
        var TagValueID = $(this).attr("TagValueID");
        $(".UserFeeling").html("");
        $(".UserFeeling").attr("TagValueID", TagValueID);
        $(".UserFeeling").append("<img src='" + TagIcon + "' height='30' width='30' class='vam mr8px'>" +
                                "<div class='c_black fg1'> " + TagValue + "</div>" +
                                "<a href='#!' class='c_light_black'><i class='fa fa-times'></i></a>");
        SetActivities();
        $("#checkin").modal("open");
        
    });
    var PeoplesInPos = 0;


    var refreshsuggested = 0;

    $("#tagpeopleforpost").scroll(function (e) {


        if ($("#tagpeopleforpost").hasClass("open")) {
            var windowheight = $("#tagpeopleforpost").height();
           
            var documentheight = $(this).find(".modal-content").height();
            var scrolltop = $("#tagpeopleforpost").scrollTop();

            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $("#tagpeopleforpost").find(".WorkTeamMembers").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    SearchRequestsFriendsPartial(PageNo, "20");
                    


                }

            } else {
                // $("body").removeClass("bottomloader");
            }



        }
    });


    function GetTagPeoplesInPost(PageID, PageSize) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetTagPeoplesInPost",
            data: { FeedChannelID: "0", PageID: PageID, PageSize: PageSize },
            async: false,
            success: function (response) {
                $(".tagpeopleforpost").html(response);
                $(".pageloader").removeClass("showloader");
            }
        });
    }
    $(document).on("change", ".WorkTeamMembers", function () {
        $("#TaggedWorkteamMembers").html("");
        var ContactID = "";
        $(".WorkTeamMembers:checked").each(function () {
            $("#TaggedWorkteamMembers").append(" <a href='#!' class='c_black center-align mlr8px-im'>" +
                        "<img src='" + $(this).attr("Profile_Pic") + "' alt_firstleter='" + $(this).attr("Profile_Name").trim().substring(0,1) + "' height='35' width='35' class='vam  circle'>" +
                        "<div class=''>" + $(this).attr("Profile_Name") + "</div>" +
                    "</a>");

            if (ContactID == "") {
                ContactID = $(this).attr("ContactID");
            }
            else {
                ContactID = ContactID + "," + $(this).attr("ContactID");
            }
        });
        SetActivities();
        $("#Post_Feed").attr("members", ContactID);
    });

    $(document).on("click", ".backtopost", function () {
        var visiblity = $('#mapdiv').attr("visiblity");
        if (visiblity == "show") {
            $("#checkin").modal("close");
        }
        if (!$("#event_create_tab_create_now").hasClass("open")) {
            SetActivities();
        }
        $("#feelingactivity").modal("close");
        $(".pageloader").removeClass("showloader");
    });
    function SetActivities() {
        var FeelingPart = $(".UserFeeling").html().trim();
        var TaggedPeopleLength = $(".WorkTeamMembers:checked").length;
        var HtmlForActivity = "";
        var UserEmotion = $(".UserEmotion.active").html();
        var visiblity = $('#mapdiv').attr("visiblity");
        //if (visiblity == "show") {
        //    $("#checkin").modal("close");
        //}
        if (UserEmotion == "FEELINGS") {
            UserEmotion = "Feeling";
        }
        else {
            UserEmotion = $(".Activity").html();
        }
        if (FeelingPart != "") {
            var TagValueID = $(".UserFeeling").attr("TagValueID");
            var TagValue = $(".setUserFeeling[TagValueID='" + TagValueID + "']").attr("TagValue");
            HtmlForActivity = "-is "+UserEmotion+" " + TagValue;
        }
        if (TaggedPeopleLength > 0) {
            if (HtmlForActivity != "") {
                if (TaggedPeopleLength == 1) {

                    HtmlForActivity = HtmlForActivity + " with " + $(".WorkTeamMembers:checked").attr("Profile_Name");
                }
                else if (TaggedPeopleLength == 2) {
                    var CheckedMember1 = $(".WorkTeamMembers:checked")[0];
                    var CheckedMember2 = $(".WorkTeamMembers:checked")[1];
                    HtmlForActivity = HtmlForActivity + " with " + $(CheckedMember1).attr("Profile_Name") + " and " + $(CheckedMember2).attr("Profile_Name");
                }
                else {
                    var CheckedMember1 = $(".WorkTeamMembers:checked")[0];
                    var lengthpeople = $(".WorkTeamMembers:checked").length;
                    lengthpeople = parseInt(lengthpeople) - 1;
                    HtmlForActivity = HtmlForActivity + " with " + $(CheckedMember1).attr("Profile_Name") + " and " + lengthpeople + " others";
                }
                if (HtmlForActivity == "") {
                    if ($("#LocationAutoComplete").val() != "") {
                        HtmlForActivity = "is at " + $("#LocationAutoComplete").val();
                    }


                }
                else {
                    if ($("#LocationAutoComplete").val() != "") {
                        HtmlForActivity = HtmlForActivity + " at " + $("#LocationAutoComplete").val();
                    }
                   
                }
            }
            else {
                if (TaggedPeopleLength == 1) {

                    HtmlForActivity = "- with " + $(".WorkTeamMembers:checked").attr("Profile_Name");
                }
                else if (TaggedPeopleLength == 2) {
                    var CheckedMember1 = $(".WorkTeamMembers:checked")[0];
                    var CheckedMember2 = $(".WorkTeamMembers:checked")[1];
                    HtmlForActivity = "- with " + $(CheckedMember1).attr("Profile_Name") + " and " + $(CheckedMember2).attr("Profile_Name");
                }
                else {
                    var CheckedMember1 = $(".WorkTeamMembers:checked")[0];
                    var lengthpeople = $(".WorkTeamMembers:checked").length;
                    lengthpeople = parseInt(lengthpeople) - 1;
                    HtmlForActivity = "- with " + $(CheckedMember1).attr("Profile_Name") + " and " + lengthpeople + " others";
                }
                if (HtmlForActivity == "") {
                    if ($("#LocationAutoComplete").val() != "") {
                        HtmlForActivity = "is at " + $("#LocationAutoComplete").val();
                    }


                }
                else {
                    if ($("#LocationAutoComplete").val() != "") {
                        HtmlForActivity = HtmlForActivity + " at " + $("#LocationAutoComplete").val();
                    }

                }
            }

        }
        else {

            if (HtmlForActivity == "") {
                if ($("#LocationAutoComplete").val() != "") {
                    $(".UserFeeling").attr("TagTypeID", "3");
                    var Address = $("#LocationAutoComplete").val().split(",")[0];
                    HtmlForActivity = "is at " + Address;
                }


            }
            else {
                if ($("#LocationAutoComplete").val() != "") {
                    //$(".UserFeeling").attr("TagValueID", "3");
                    var Address = $("#LocationAutoComplete").val().split(",")[0];
                    HtmlForActivity = HtmlForActivity + " at " + Address;
                }

            }
        }
        
        $("#TaggedMembers").html(HtmlForActivity);
    }

    $(document).on("click", ".GetAllFriends", function () {
       // $(".pageloader").addClass("showloader");
        var type=$(this).attr("type");
        if (PeoplesInPos == 0) {
            PeoplesInPos = 1;
            GetTagPeoplesInPost("1", "20");
            SearchRequestsFriendsPartial("1", "20");
            GetFeedTagType("0", "");
        }
        if (type == "checkinpost") {
            var Latitude = $("#Latitude").val(), Longitude = $("#Longitude").val(), DistancInKM = "50", SearchString = "";
            GetNearByPlaces(Latitude, Longitude, DistancInKM, SearchString, "1", "20");
        }
        $(".pageloader").removeClass("showloader");
    });
    $(document).on("keyup", "#filterSpecificFriendsList", function () {
        GetSpecificFriendsList($(this).val());
    })
    $(document).on("click", ".GetAllFriendsExceptList", function () {
        GetFriendsExceptList("");
    });
    $(document).on("keyup", "#filterFriendsExcept", function () {
        GetFriendsExceptList($(this).val());
    });
    function GetSpecificFriendsList(SearchString) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetSpecificFriendsList",
            data: { SearchString: SearchString, PageID: "1", PageSize:"50" },
            async: false,
            success: function (response) {
                $("#SpecificFriendsList").html(response);
            }
        });
    }
    function GetFriendsExceptList(SearchString) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetFriendsExceptList",
            data: { SearchString: SearchString, PageID: "1", PageSize: "50" },
            async: false,
            success: function (response) {
                $("#FriendsExceptList").html(response);
            }
        });
    }

    function GetAllAlbums(AlbumID, Uploads, AlbumMode, AlbumName, AlbumTypeID, onlyCreatedAlbum) {
        $http.get("/workplace/GetAllAlbums?FeedChannelID=" + urlParam("FeedChannelID") + "&AlbumID=" + AlbumID
            + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName
            + "&AlbumTypeID=" + AlbumTypeID + "&IncludePublicAlbum=0&onlyCreatedAlbum=" + onlyCreatedAlbum).then(function mySuccess(response) {
            $scope.GetAllAlbums = response.data;
            if ($scope.GetAllAlbums.length > 0) {

                $(".opencoworker").removeClass("d-inline");
                $(".opencoworker").addClass("hide");
            }
            if (response.data._AlbumDetails.length > 0) {
                if ($scope.AlbumID != undefined) {
                    $.each(response.data._AlbumDetails, function (i) {
                        if (response.data._AlbumDetails[i].AlbumID == $scope.AlbumID) {
                            $scope.AlbumName = response.data._AlbumDetails[i].AlbumName;
                        }
                    });
                }
                else {
                    $scope.AlbumName = response.data._AlbumDetails[0].AlbumName;
                    $scope.AlbumID = response.data._AlbumDetails[0].AlbumID;
                }

            }
            setTimeout(function () {
                if (urlParam("PhotoType")) {
                    $(".AlbumPhotoPost").attr("AlbumID", urlParam("PhotoType"));
                }
            }, 3000);
            
        });
    }


    $(document).on("change", "#AddContributors", function () {
        if ($(this).prop("checked") == true) {
            $(".contributorPrivacygroup").addClass("hide");
            $(".contributorPrivacy").removeClass("hide");
        }
        else {
            
                $(".contributorPrivacy").addClass("hide");
                $(".contributorPrivacygroup").removeClass("hide");
            
        }
    });

    $(document).on("click", ".contributorPrivacy", function () {
        SearchRequestsFriendsPartial("1", "20")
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
    $(document).on("click", ".Crm_FeedVisiblity", function () {
        var Visibiltiy = $(this).html();
        $(".tooltipped").html("<i class='material-icons f18px mr5px'>group</i> " + Visibiltiy);

    });
    var view_agent = "";
    $(document).ready(function () {
        //$(".pageloader").addClass("showloader");


        var agent = window.navigator.userAgent.toLowerCase();
        const isWebView = agent.includes('wv');


        //Useragent detection from http://stackoverflow.com/questions/21741841/detecting-ios-android-operating-system
        function getMobileOperatingSystem() {
            var userAgent = navigator.userAgent || navigator.vendor || window.opera;

            // Windows Phone must come first because its UA also contains "Android"
            // alert(agent);
            if (/windows/i.test(userAgent)) {
                //alert("windows");
                
            }
            if (/linux/i.test(userAgent)) {
                //alert("windows");
                
            }

            if (/android webview/i.test(agent)) {
                view_agent = "android";
                //alert("android");
                //window.location = 'https://play.google.com/store/apps/details?id=YOUR_APPLICTION_ID';
            }

            // iOS detection from: http://stackoverflow.com/a/9039885/177710
            if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
                //alert("iphone");
                view_agent = "iPhone";
                //Code here for itunes. 
            }
            //M.toast({ html: view_agent }, 1000);
            
            //Code to navigation for your website.
        }
        getMobileOperatingSystem();

        setTimeout(function () {
            //$(".pageloader").removeClass("showloader");
            if ((urlParam("PhotoType") == undefined || urlParam("PhotoType") == null) && urlParam("Page") == "Profile" || urlParam("Page") == "Pages" || urlParam("Page") == "Group") {
                $(".AlbumPhotoPost").html("<i class='material-icons f18px mr5px'>add</i> Album");
                if (urlParam("Page") == "Group") {
                    GetAllAlbums("0", "0", "1", "", "1","1");
                }
            }
            $("#backtohome").show();
        }, 3000)
       
        if (urlParam("Page") == "Profile" || urlParam("Page") == "User" || urlParam("Page") == "PagesSinglePage") {
            $("#discardpostingpostfromback").show();
            $("#backtohome").show();
            if (urlParam("FeedChannelID") != $("#user_FeedChannelID").val() && urlParam("FeedChannelID") != null && urlParam("friendname")!=null) {
                
                $(".pageheadertitle").html("On " + urlParam("friendname") + "'s timeline");
                $(".tooltipped").html("<i class='material-icons f18px mr5px'>settings_applications</i>"+urlParam("friendname")+" Friends");
                //$(".tooltipped").attr("href", "#groupprivacy");
                $(".tooltipped").attr("data-tooltip", urlParam("friendname")+" control who can see this");
                $(".opencoworker").removeClass("d-inline");
                $(".opencoworker").addClass("hide");
                
                if (urlParam("type") == "checkin") {
                    $("#checkin").modal("open");
                    
                    GetTagPeoplesInPost("1", "20");
                    SearchRequestsFriendsPartial("1", "20");
                    GetFeedTagType("0", "");
                    var Latitude = $("#Latitude").val(), Longitude = $("#Longitude").val(), DistancInKM = "50", SearchString = "";
                    GetNearByPlaces(Latitude, Longitude, DistancInKM, SearchString,"1","20")
                }
            }
            else if (urlParam("PhotoType") == "FileUploading") {
                $("#pageheadertitle").html("Upload File");
                $(".AlbumPhotoPost").addClass("hide");
                $(".opencoworker").addClass("hide");
                $(".opencoworker").removeClass("d-inline");
            }
            else {
                if (urlParam("type") == "ShareLink") {
                    //$(".pageheadertitle").html("Create Post");
                    //$(".AlbumPhotoPost").addClass("hide");
                    //$(".opencoworker").addClass("hide");
                    //$(".opencoworker").removeClass("d-inline");
                   // $(".pageloader").addClass("showloader");
                    window.location.href = "/workplace/SharePost?FeedChannelID=" + urlParam("FeedChannelID") + "&Page=" + urlParam("Page") + "&type=" + urlParam("type") + "&Link=" + urlParam("Link") + "&ContactID=" + urlParam("ContactID") + "&backpage=" + urlParam("backpage");
                }
                else {
                    $(".pageheadertitle").html("Create Post");
                    $(".tooltipped").html("<i class='material-icons f18px mr5px'>group</i> Friends");
                    $(".tooltipped").attr("href", "#groupprivacy");
                    $(".tooltipped").attr("data-tooltip", "This post will be visible All");
                    $(".opencoworker").removeClass("d-inline");
                    $(".opencoworker").addClass("hide");
                    $(".AlbumPhotoPost").attr("AlbumID", urlParam("PhotoType"));
                    $scope.AlbumID = urlParam("PhotoType");
                    //GetAllAlbums(AlbumID, Uploads, AlbumMode, AlbumName)
                    GetAllAlbums("0", "0", "1", "","1","1");

                }
                
                if (urlParam("type") == "checkin") {
                    $("#checkin").modal("open");
                    GetTagPeoplesInPost("1", "20");
                    SearchRequestsFriendsPartial("1", "20");
                    GetFeedTagType("0", "");
                    var Latitude = $("#Latitude").val(), Longitude = $("#Longitude").val(), DistancInKM = "50", SearchString = "";
                    GetNearByPlaces(Latitude, Longitude, DistancInKM, SearchString, "1", "20");
                }
            }
            
        }
        else if (urlParam("Page") == "LeadIndex") {
            $(".GroupPrivacyType").attr("checked", false);
            $(".GroupPrivacyType").prop("checked", false);
            $(".GroupPrivacyType[value='7']").prop("checked", true);

            $(".pageheadertitle").html("On " + urlParam("friendname") + "'s timeline");
            $(".tooltipped").html("<i class='material-icons f18px mr5px'>lock</i>Only Me");
            //$(".tooltipped").attr("href", "#groupprivacy");
            $(".tooltipped").attr("data-tooltip", urlParam("friendname") + " control who can see this");
            $(".opencoworker").removeClass("d-inline");
            $(".opencoworker").addClass("hide");
        }
        else if (urlParam("PhotoType") != undefined && urlParam("PhotoType") != null && (urlParam("Page") == "Profile" || urlParam("Page") == "Group") && urlParam("PhotoType") != "FileUploading") {
            $scope.AlbumID = urlParam("PhotoType");
            $(".AlbumPhotoPost").attr("AlbumID",urlParam("PhotoType"));
            GetAllAlbums("0", "0", "1", "", "1", "1");
            
        }
        else if (urlParam("Page") == "Edit") {
            $(".pageheadertitle").html("Edit Post")
            
            $(".tooltipped").html("<i class='material-icons f18px mr5px'>group</i> Friends");
            $(".tooltipped").attr("href", "#groupprivacy");
            $(".tooltipped").attr("data-tooltip", "This post will be visible All");
            $(".opencoworker").removeClass("d-inline");
            $(".opencoworker").addClass("hide");
            //GetAllFeedsDetailsForJson(FeedID, IsPosted, ContactID, SearchID, PageNo, FeedChannelID, Review)
            GetAllFeedsDetailsForJson(urlParam("FeedID"), "1","","0","1","0","");
        }
        else if (urlParam("Page") == "birthday") {
            $(".pageheadertitle").html("On " + urlParam("friendname") + "'s timeline");
            $(".tooltipped").html("<i class='material-icons f18px mr5px'>settings_applications</i>" + urlParam("friendname") + " Friends");
            //$(".tooltipped").attr("href", "#groupprivacy");
            $(".tooltipped").attr("data-tooltip", urlParam("friendname") + " control who can see this");
            $(".opencoworker").removeClass("d-inline");
            $(".opencoworker").addClass("hide");
            $("#Post_Comment").html("Happy Birthday");
            $(".enable-valid-me").addClass("enable-valid-enable");
        }
        else if (urlParam("Page") == "PostKudos") {
            $(".pageheadertitle").html("On " + urlParam("friendname") + "'s timeline");
            //$(".tooltipped").html("<i class='material-icons f18px mr5px'>settings_applications</i>" + urlParam("friendname") + " Friends");
           
            //$(".tooltipped").attr("data-tooltip", urlParam("friendname") + " control who can see this");
            $(".opencoworker").removeClass("d-inline");
            $(".opencoworker").addClass("hide");
            var FeedText = decodeURIComponent(urlParam("FeedText"));
            $("#Post_Comment").html(FeedText);
            $(".enable-valid-me").addClass("enable-valid-enable");
            $("#FilesBeforePost").html("");
            var FeedChannelID=urlParam("FeedChannelID");
            GetTempFileOfUser(FeedChannelID);
            
        }
        else if (urlParam("Page") && urlParam("Page").indexOf("EventSinglePage") != -1)
        {
            var activity_type=urlParam("Page").split("-")[1];
            var valid=activity_type.charAt(0).toUpperCase()=="A" || activity_type.charAt(0).toUpperCase()=="E"|| activity_type.charAt(0).toUpperCase()=="I"|| activity_type.charAt(0).toUpperCase()=="O" || activity_type.charAt(0).toUpperCase()=="U";
            var html="";
            if(valid){
                html="Post to an "+activity_type;
            }
            else{
                html="Post to a "+activity_type;
            }
            $("#pageheadertitle").html(html);
            
        }
       
    else if(urlParam("PhotoType") == "FileUploading") {
        $("#pageheadertitle").html("Post to a Group");
        $(".AlbumPhotoPost").addClass("hide");
        $(".opencoworker").addClass("hide");
        $(".opencoworker").removeClass("d-inline");
        }
    });

   

    $(document).on("click", ".selectAlbum", function () {
        $scope.AlbumID = $(this).attr("AlbumID");
        $scope.AlbumName = $(this).attr("link_dis_title");
        $(".AlbumPhotoPost").html("<i class='material-icons f18px mr5px'>add</i>" + $scope.AlbumName);
        $(".AlbumPhotoPost").attr("AlbumID", $(this).attr("AlbumID"));
        //GetAllAlbums();
    });

    $(document).on("click", "#backtohome", function () {
       
          //$routeProviderRef.when("/workplace", {
          //              templateUrl: "Grapevine/Index.html",
          //          })
          //$location.url("Index");


        //var from = $(this).attr("from");
        //var SavePost = $(this).attr("SavePost");
        //if (SavePost == "Event") {
        //    $("#event_create_tab_create_now").modal("close");
        //    $("#discardpostingpost").modal("close");
        //    $(this).removeAttr("SavePost");
        //}
        //else
        //{
        //    //$(".pageloader").addClass("showloader");
        //    if (from == undefined) {
        //        var FeedChannelID = urlParam("FeedChannelID");

        //        $.ajax({
        //            type: "GET",
        //            //url: "/workplace/DeleteFileFromBucket",
        //            url: "/workplace/DeleteFileFromFtp",
        //            data: { FeedChannelID: FeedChannelID, TempfileID: "" },
        //            async: false,
        //            success: function (response) {
        //                var backurl = urlParam("backpage");
        //                //if (backurl.indexOf("~") != -1) {
        //                //    window.location.href = backurl.replace(/~/g, "&");
        //                //}
        //                //else {
        //                //    window.location.href = backurl.replace(/!/g, "&");
        //                //}
        //            }
        //        });
        //    }
        //}
       
        
        
        

    });


    function Deletecrm_FeedObjects(FeedID, ObjectID) {
        $.ajax({
            type:"GET",
            url: "/workplace/Deletecrm_FeedObjects",
            data:{FeedID:FeedID,ObjectID:ObjectID},
            async:false,
            success: function () {

            }
        })
    }
    $(document).on("click", ".deletetempfilebyid", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var TempfileID = $(this).attr("FileLink");
        var FeedID = $(this).attr("FeedID");
        var ObjectID = $(this).attr("ObjectID");
        if (FeedID != "0") {
            if ($(".PostPhoto[FeedID='" + FeedID + "']").length == 1) {

                $("#Post_Feed").removeAttr("FeedID");
                if (FeedID != "0") {
                    $.ajax({
                        type: "GET",
                        url: "/workplace/DeletePost",
                        data: { FeedID: FeedID, DeleteMode: "0" },
                        async: false,
                        success: function (response) {
                        }
                    });
                }
            }
            Deletecrm_FeedObjects(FeedID, ObjectID);
        }
        $(this).parent().remove();
        $.ajax({
            type: "GET",
            //url: "/workplace/DeleteFileFromBucket",
            url: "/workplace/DeleteFileFromFtp",
            data: {  FeedObjectFilePath: TempfileID,FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                //var backurl = urlParam("backpage");
                //if (backurl.indexOf("~") != -1) {
                //    window.location.href = backurl.replace(/~/g, "&");
                //}
                //else {
                //    window.location.href = backurl.replace(/!/g, "&");
                //}
            }
        })
    });
    $(document).on("click", ".fileuploadbtn", function () {
        var SourceID = $(this).attr("sourceid");
        $("#Post_Feed").attr("ObjectSourceID", SourceID);
    })



    $(document).on("change", "#PaidPoll", function () {
        if ($(this).prop("checked") == false) {
            $("#ActivityCurrency").attr("disabled", "disabled");
            $("#ActivityAmount").attr("disabled", "disabled");
        }
        else
        {
            $("#ActivityCurrency").removeAttr("disabled");
            $("#ActivityAmount").removeAttr("disabled");
        }
    })


    var FeedID = "0";
    $(document).on("click", "#Post_Feed", function () {
        //$(".pageloader").addClass("showloader");
        $(this).attr("btnType", "Clicked");
          Post_Feed("1")
    });
    $(document).on("click", "#SaveAsDraft", function () {
        //$(".pageloader").addClass("showloader");
        var SavePost = $(this).attr("SavePost");
        if (SavePost == "Event") {
            CreateEvent("0");
        }
        else {
            Post_Feed("0");
        }
        

    });

    function Post_Feed(isPost) {
        //$(".pageloader").addClass("showloader");
        var FeedChannelID = urlParam("FeedChannelID");
        var WorkTeamID = $("#Post_Feed").attr("WorkTeamID");
        var FormatText = "";
        var FeedObjectTypeID = "1";
        if ($("#Post_Comment").is(":visible") || $("#Post_Comment").html().trim() != "") {
            FormatText = $("#Post_Comment").html();
            FeedObjectTypeID="1";
            if ($("#Post_Comment").hasClass("backgound_ui_active")) {
                FormatText = $("#Post_Comment").parent().html();
                FormatText = FormatText.replace(/contenteditable="true"/g, "");
                FormatText = FormatText.replace(/id="Post_Comment"/g, "");
                FeedObjectTypeID = "11";
                
            }
   
        }
        else if ($("#description").is(":visible")) {
            FormatText = CKEDITOR.instances['description'].getData();
            FeedObjectTypeID = "11";
            if (FormatText.trim() == "") {
                M.toast({ html: "Please type something to post." }, 1000);
                $(".pageloader").removeClass("showloader");
                return false;
            }

        }

       
        var FeedObjectFilePath = "";
        var FeedByID = "1";
        var FeedVisibilityID = "3";
        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = "";

        if (urlParam("Page") == "Profile") {
            WorkTeamID = 0;
            FeedChannelID = $("#user_FeedChannelID").val();


        }
        FeedByContactid = urlParam("ContactID");
        var MemberContactID = $("#Post_Feed").attr("members");
        var ObjectSourceID = $("#Post_Feed").attr("ObjectSourceID");
        if (MemberContactID == undefined) {
            MemberContactID = "";
        }
        if (FeedChannelID == $("#user_FeedChannelID").val()) {
            FeedVisibilityID = $(".GroupPrivacyType:checked").val();
        }
        var VisibilityExceptFriendList = "";
        var VisibilitySpecificFriendList = "";
        var CustomFriendListID = "";
        var Latitude = $("#LocationAutoComplete").attr("Latitude");
        if (Latitude == undefined) {
            Latitude = "0.00";
        }
        var Longitude = $("#LocationAutoComplete").attr("Longitude");
        if (Longitude == undefined) {
            Longitude = "0.00";
        }
        var Place = $("#LocationAutoComplete").attr("Address");
        var Place_ID = $("#LocationAutoComplete").attr("Place_ID");
        if (Place == undefined) {
            Place = "";
        }
        var PlaceName = $("#LocationAutoComplete").val();
        if (Place_ID == undefined) {
            Place_ID = 0;
        }
        var LocationID = $("#LocationAutoComplete").attr("LocationID");
        var CheckInFlag = $("#LocationAutoComplete").attr("CheckInFlag");
        if (CheckInFlag == undefined) {
            CheckInFlag = "0";
        }
        //var PlaceTagValue = Place.split(",")[0].trim();

        if (FeedVisibilityID == "6") {
            $(".SpecificFriends:checked").each(function () {
                if (VisibilitySpecificFriendList == "") {
                    VisibilitySpecificFriendList = $(this).attr("FeedChannelID");
                }
                else {
                    VisibilitySpecificFriendList = VisibilitySpecificFriendList + "," + $(this).attr("FeedChannelID");
                }
            });
        }
        else if (FeedVisibilityID == "5") {
            $(".FriendsExcept:checked").each(function () {
                if (VisibilityExceptFriendList == "") {
                    VisibilityExceptFriendList = $(this).attr("FeedChannelID");
                }
                else {
                    VisibilityExceptFriendList = VisibilityExceptFriendList + "," + $(this).attr("FeedChannelID");
                }
            });
        }

        if (urlParam("Page") == "Group") {
            FeedVisibilityID = $("#Post_Feed").attr("FeedVisibilityID");
            //if (urlParam("Page") == "Pages") {
            //    FeedByContactid = "0";
            //}
        }
        if (urlParam("Page") == "Pages") {
            FeedVisibilityID = "3";
            var Allow = urlParam("Allow");
            if (Allow != "5") {
                if (Allow == "1") {
                    isPost = "1";
                }
                else if (Allow == "2") {
                    isPost = "1";
                }
                else if (Allow == "3") {
                    isPost = "0";
                }
                else if (Allow == "4") {
                    isPost = "0";
                }
            }
        }
        var Poll = $("#Post_Feed").attr("Poll");
        if (Poll == "Poll") {
            var ActivityTypeID = "1";
            var ActivityImagePath = "";
            var ActivityDescription = $("#ActivityDescription").val();
            var ActivityDetails = $("#ActivityDetails").val();
            var ActivityQuestion = $("#ActivityQuestion").val();
            var AllowMembers = $("#AllowMembers").prop("checked");
            if (AllowMembers == true) {
                AllowMembers = "1";
            }
            else {
                AllowMembers = "0";
            }
            var AllowPeopleOption = $("#AllowPeopleOption").prop("checked");
            if (AllowPeopleOption == true) {
                AllowPeopleOption = "1";
            }
            else {
                AllowPeopleOption = "0";
            }
            var PaidPoll = $("#PaidPoll").prop("checked");
            if (PaidPoll == true) {
                PaidPoll = "1";
            }
            else {
                PaidPoll = "0";
            }
            var ActivityCurrency = $("#ActivityCurrency").val();
            var ActivityAmount = $("#ActivityAmount").val();
            //---2020-01-28 00:32:30.023--//
            //--Date Time format--//
            var ActivityStartDate = $("#ActivityStartDate").val();
            ActivityStartDate = ActivityStartDate.replace(",", "");
            ActivityStartDate = ActivityStartDate.split(" ");
            var index = jQuery.inArray(ActivityStartDate[0].trim(), month);
            if (index + 1 < 10) {
                index = "0" + (index + 1);
            }
            else {
                index = index + 1;
            }
            ActivityStartDate = ActivityStartDate[2] + "-" + index + "-" + ActivityStartDate[1]
            var ActivityStartTime = $("#ActivityStartTime").val();
            ActivityStartDate = ActivityStartDate + " " + ActivityStartTime.replace("AM", "").replace("PM", "");
            var ActivityEndDate = $("#ActivityEndDate").val();
            var ActivityEndTime = $("#ActivityEndTime").val();
            ActivityEndDate = ActivityEndDate.replace(",", "");
            ActivityEndDate = ActivityEndDate.split(" ");
            var index = jQuery.inArray(ActivityEndDate[0].trim(), month);
            if (index + 1 < 10) {
                index = "0" + (index + 1);
            }
            else {
                index = index + 1;
            }
            ActivityEndDate = ActivityEndDate[2] + "-" + index + "-" + ActivityEndDate[1]
            ActivityEndDate = ActivityEndDate + " " + ActivityEndTime.replace("AM", "").replace("PM", "");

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
            if (ActivityAmount == "" || ActivityAmount == undefined || ActivityAmount == null) {
                ActivityAmount = "0.00";
            }
            var ActivityID = urlParam("ActivityID");
            if (ActivityID == null || ActivityID == "" || ActivityID == "null") {
                ActivityID = "0";
            }
            if (ActivityID == "0") {
                ActivityID = $("#Post_Feed").attr("ActivityID");
                if (ActivityID == undefined) {
                    ActivityID = "0"
                }
            }

            insert_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidPoll, ActivityCurrency, ActivityAmount, ActivityStartDate, ActivityEndDate, AllowPeopleOption, AllowMembers, FeedVisibilityID, VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, ObjectSourceID, MemberContactID, ActivityQuestion, GuestCanInvite, CohostsFeedChannelID, Attendees, isPost, ActivityID);
        }
        else {
            if (urlParam("PhotoType") == "FileUploading") {
                FeedObjectTypeID = "10";
            }
            var ActivityID = urlParam("ActivityID");
            if (ActivityID == null || ActivityID == "" || ActivityID == "null") {
                ActivityID = "0";
            }
            if (ActivityID == "0") {
                ActivityID = $("#Post_Feed").attr("ActivityID");
                if (ActivityID == undefined) {
                    ActivityID = "0"
                }
            }
            
            if ($("#TaggedMembers").html().trim() != "") {
                if (FeedID == "0") {
                    FeedID = crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, "Feelings", VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, "0", Place, Latitude, Longitude, ObjectSourceID, ActivityID, "0", Place_ID, CheckInFlag, PlaceName, isPost, FeedID,LocationID);

                }
                if ($("#Post_Feed").attr("FeedID") != undefined) {
                    FeedID = $("#Post_Feed").attr("FeedID");
                    FeedID = crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, "TargetTags", VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, "0", Place, Latitude, Longitude, ObjectSourceID, ActivityID, "0", Place_ID, CheckInFlag, PlaceName, isPost, FeedID, LocationID);
                }

                //if (FeedVisibilityID != "0") {
                //    crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, "TargetTags", "", "", CustomFriendListID, "0", Place, Latitude, Longitude);
                //}
            }
            else {
                if (FeedID == "0") {
                    FeedID = crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, "TargetTags", VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, "0", Place, Latitude, Longitude, ObjectSourceID, ActivityID, "0", Place_ID, CheckInFlag, PlaceName, isPost, FeedID,LocationID);
                }
                if ($("#Post_Feed").attr("FeedID") != undefined) {
                    FeedID = $("#Post_Feed").attr("FeedID");
                    FeedID = crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
                        Target_ID, BOTID, FeedByContactid, MemberContactID, "TargetTags", VisibilityExceptFriendList, VisibilitySpecificFriendList,
                        CustomFriendListID, "0", Place, Latitude, Longitude, ObjectSourceID, ActivityID, "0", Place_ID, CheckInFlag, PlaceName, isPost, FeedID, LocationID);
                }
            }
            
        }
        if (urlParam("ProfileMode") == "ProfileLogoVideo" || urlParam("ProfileMode") == "ProfileCoverVideo") {
            if (FeedID != "" && FeedID != undefined && FeedID != "0") {
                if (urlParam("ProfileMode") == "ProfileLogoVideo") {
                    crm_update_feed_profilePicVideo(FeedChannelID, "", "ProfilePicture", FeedID);
                }
                else if (urlParam("ProfileMode") == "ProfileCoverVideo") {
                    crm_update_feed_profilePicVideo(FeedChannelID, "CoverPhoto", "", FeedID);
                }
            }

        }
    }
    function crm_insert_knowledge_base_initial_share(EntityFeedChannelID, ProjectID, AssociateFeedChannelID, FeedID) {

        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/crm_insert_knowledge_base_initial_share",
            data: {
                ActionType: "Insert", EntityFeedChannelID: EntityFeedChannelID, ProjectID: ProjectID,
                AssociateFeedChannelID: AssociateFeedChannelID, FeedID: FeedID, SortOrder: "0"
                
            },
            async: false,
            success: function (response) {
            }
        })
    }
    function crm_update_feed_profilePicVideo(FeedChannelID, CoverPhoto, ProfilePic, FeedID) {

        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_coverPhoto_profilePic",
            data: {
                FeedChannelID: FeedChannelID, CoverPhoto: CoverPhoto, ProfilePic: ProfilePic,
                FeedObjectTypeID: "6", FeedID: FeedID
            },
            async: false,
            success: function (response) {
            }
        })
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
        var ObjectID = $(".Video_Feed_Link").attr("ObjectID");
        var isValidate = ValidateVideoDetailsPopup();
        if (isValidate) {
            Get_crm_feed_details(FeedID, Ttitle, Description, SearchTags, ThumbnailImage, Kids, AudienceRating, PaidPromotion, AutomaticChapter, AllowEmbedding
        , NotifySubscribers, ShortSampling, CommentVisibilityID, SortCommentBy, ReactionVisibility, LanguageIDs, LocalityID,
        License, DistributionID, ActionType, EndScreen, Subtitles, Card, ObjectID);
        }
        
    });

    function ValidateVideoDetailsPopup() {
        var result = true;
        var Ttitle = $("#Feed_Details_Title").val();
        var Description = $("#Feed_Details_Description").val();
        if (Ttitle.trim() == "") {
            result = false;
            M.toast({ html: "Please enter Video Title." }, 1000);
        }
        else if (Description.trim() == "") {
            result = false;
            M.toast({ html: "Please enter Video Description." }, 1000);
        }
        return result;
    }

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
            async: false,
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
                else if (ActionType == "Insert") {
                    GoBacktoPage(urlParam("FeedChannelID"), FeedID);
                }
            }
        })
    }

    function insert_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidActivity, Currency, ParticipationAmount, ScheduleDateTime, ExpiryDateTime, AllowMultipleAnswers, AddOptionbyOthers, FeedVisibilityID, VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, ObjectSourceID, MemberContactID, ActivityQuestion, GuestCanInvite, CohostsFeedChannelID, Attendees, IsPosted, activityID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_Activities",
            data: {
                FeedChannelID: FeedChannelID, ActivityTypeID: ActivityTypeID,
                ActivityDescription: ActivityDescription, ActivityDetails: ActivityDetails,
                PaidActivity: PaidActivity, Currency: Currency,
                ParticipationAmount: ParticipationAmount,
                ScheduleDateTime: ScheduleDateTime, ExpiryDateTime: ExpiryDateTime,
                AllowMultipleAnswers: AllowMultipleAnswers,
                AddOptionbyOthers: AddOptionbyOthers,
                FeedVisibilityID: FeedVisibilityID,
                VisibilityExceptFriendList: VisibilityExceptFriendList,
                VisibilitySpecificFriendList: VisibilitySpecificFriendList,
                CustomFriendListID: CustomFriendListID, ActivityQuestion: ActivityQuestion,
                CoHostsFeedChannelID: CohostsFeedChannelID, GuestCanInviteFriends: GuestCanInvite, Attendees: Attendees,
                IsPosted: IsPosted,
                activityID: activityID,FeedID:'0'
            },
            async: false,
            success: function (response) {
                var FeedID = "";
                var ActivityID = "";
                response = response.split("-");
                FeedID = response[0];
                ActivityID = response[1];
                $(".PollsOption").each(function (i) {
                    crm_insert_Feed_Activity_Option(FeedChannelID, ActivityID, i + 1, $(this).val(), "Add");
                });
                UploadActivityFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID);
            }
        })
    }

    function crm_insert_Feed_Activity_Option(FeedChannelID, ActivityID, OptionID, OptionText, ActionType) {

        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Activity_Option",
            data: { FeedChannelID: FeedChannelID, ActivityID: ActivityID, OptionID: OptionID, OptionText: OptionText, ActionType: ActionType },
            async: false,
            success: function (response) {

            }
        })
    }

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


    function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
        Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID,
        IsMessageFeed, Place, Latitude, Longitude, ObjectSourceID, ActivityID, ListingID, Place_ID, CheckInFlag, PlaceName, IsPosted, EditFeedID,
        LocationID) {
        var FeedID = "";
        var UniversalTransactionID = urlParam("UniversalTransactionID");
        if (!UniversalTransactionID) {
            UniversalTransactionID = "0";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Insert_Feed_Post",
            data: {
                FeedChannelID: FeedChannelID, WorkTeamID: WorkTeamID, FormatText: FormatText, FeedObjectTypeID: FeedObjectTypeID, FeedByID: FeedByID,
                FeedVisibilityID: FeedVisibilityID, ApplicationFeedEventType_ID: ApplicationFeedEventType_ID,
                Target_ID: Target_ID, BOTID: BOTID, FeedByContactid: FeedByContactid, MemberContactID: MemberContactID, Type: Type, VisibilityExceptFriendList: VisibilityExceptFriendList,
                VisibilitySpecificFriendList: VisibilitySpecificFriendList,
                CustomFriendListID: CustomFriendListID, IsMessageFeed: IsMessageFeed, IsPosted: IsPosted, ActivityID: ActivityID, ListingID: ListingID,
                FeedID: EditFeedID, UniversalTransactionID: UniversalTransactionID
            },
            async: false,
            success: function (response) {
                //alert('inserted');
                FeedID = response;
                $("#Post_Feed").attr("FeedID", FeedID);
                M.toast({ html: FeedID }, 1000);

                if (urlParam("PostFrom") == "Leads") {
                    var EntityFeedChannelID = urlParam("EntityFeedChannelID");
                    var ProjectID = urlParam("ProjectID");
                    var LoginFeedChannelID = urlParam("LoginFeedChannelID");
                    crm_insert_knowledge_base_initial_share(EntityFeedChannelID, ProjectID, LoginFeedChannelID, FeedID);
                }
               // M.toast({ html: view_agent }, 1000);
                //alert(view_agent);
                if (view_agent == "android" || view_agent=="iPhone") {
                    window.location.href = "intent://CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID + "#Intent;scheme=http;";
                }
                else {
                    var lat = $scope.LogUserDetail._ListLoginInfo[0].Latitude;
                    var long = $scope.LogUserDetail._ListLoginInfo[0].Longitude;
                    
                    ode_Insert_Contact_CurrentLocation("", "", "", "", "", FeedByContactid, lat, long, "", "CurrentLocationMode", "", FeedID, CheckInFlag, LocationID);
                }
               
                if (FormatText.trim().indexOf("#") != -1) {
                    crm_insert_Feed_HashTags(FeedID);
                }
                InsertFeelings(FeedID, "", "0", "0", "");
             
                if (Place != "") {
                    //var LocalityID = GetLocalityID(Place);
                    //InsertFeelings(response, MemberContactID);
                    //if ($(".UserFeeling").attr("TagValueID") != undefined && $(".UserFeeling").attr("TagValueID")!="3") {
                    if ($(".UserFeeling").attr("TagValueID") != undefined && $(".UserFeeling").html().trim() != "") {
                        CheckInFlag = 0;
                    }
                    // alert(FeedID + "," + CheckInFlag);
                    //ode_Insert_Contact_CurrentLocation(PlaceID, Formatted_address, Placename, CityID, LocalityID, ContactID, Latitude, Longitude, Distance, LocationMode, PlaceIDjson, FeedID, CheckINFlag)
                    if (CheckInFlag != "0") {

                        UpdateCrmFeedObjectTypeID("4", FeedID);
                    }

                    ode_Insert_Contact_CurrentLocation(Place_ID, "", "", "", "", FeedByContactid, "", "", "", "CurrentLocationMode", "", FeedID, CheckInFlag, LocationID);
                    // Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, Place_ID, CheckInFlag, PlaceName);
                }
                
                // if ($("#TaggedMembers").html().trim() != "") {
                if ($(".PostPhoto").length > 0) {
                    $(".PostPhoto").each(function () {

                        //$(".Video_Feed_Link").html(FeedObjectFilePath);
                        //$(".Video_Feed_File").attr("video_reciever_self",FeedObjectFilePath);

                        var FeedObjectFilePath = $(this).attr("src");
                        FeedObjectFilePath = FeedObjectFilePath.replace("#t=0.5", "");
                        var VideoFeedObjectFilePath = FeedObjectFilePath.replace("#t=0.5", "")
                        //var ReplaceFeedChannelID = "/" + FeedChannelID;
                        //var ReplaceFeedID = "/" + FeedID;
                       
                        
                        var FileSize = $(this).attr("FileSize");
                        FeedObjectFilePath = FeedObjectFilePath.replace("https://cdn.grapevine.work/grapevine.work", "");
                        var FeedIDpic = $(this).attr("FeedID");
                        var PlayDuration = $(this).attr("File_Duration");
                        var FeedObjectType = $(this).attr("FeedObjectType");
                        var Width = $(this).attr("Width");
                        var Height = $(this).attr("Height");
                        //var VideoType = "";
                        //if (FeedObjectType == "Short Videos") {
                        //    VideoType = "Spin Video";
                        //}

                        var exten = FeedObjectFilePath.replace("#t=0.5", "").split('.');
                        exten = exten[exten.length - 1];
                        var ObjectID = get_sequence_FeedID(3);
                   
                        if (FeedIDpic == "0") {
                            crm_insert_feed_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, "", Width, Height,ObjectID);
                        }
                        var VideoFeedObjectFilePath = VideoFeedObjectFilePath.replace(FeedChannelID, FeedID + "/" + ObjectID);
                        var ObjectTypeID = "5";
                        if (exten == "jpg" || exten == "jpeg" || exten == "png")
                        {

                            FeedObjectTypeID = "5";
                            ObjectTypeID = "31";
                        }
                        else if (exten == "mp4" || exten == "mkv" || exten == "gif" || exten == "3gp" || exten == "wmv" || exten == "webm" || exten=="m4v")
                        {
                            FeedObjectTypeID = "6";
                            ObjectTypeID = "31";

                            $(".Video_Feed_Link").attr("ObjectID", ObjectID);
                            $(".Video_Feed_Link").html(VideoFeedObjectFilePath);
                            $(".Video_Feed_File").attr("video_reciever_self", VideoFeedObjectFilePath);
                            $(".video_file_thumbnail").attr("src", "/" + FeedID + "/" + ObjectID + "/thumbnail.jpg");
                            videoSelfplay($(".Video_Feed_File"), 0);


                            var videoPath = FeedObjectFilePath.replace(FeedChannelID, FeedID + "/" + ObjectID);
                            videoPath = videoPath.split("/");
                            var Filename = videoPath[videoPath.length - 1];
                            Filename = Filename.split(".");
                            var Filename1 = "";
                            $.each(Filename, function (i) {
                                if (i != Filename.length - 1) {
                                    if (Filename1 == "") {
                                        Filename1 = Filename[i];
                                    }
                                    else {
                                        Filename1 = Filename1 + Filename[i];
                                    }

                                }
                                else {
                                    Filename = Filename1;
                                }

                            });
                            videoPath = videoPath.join("\\");
                            var audioPath = "";
                            var FeedObjectAccessTypeID = "0";
                            var AudioReference = "";
                            if ($scope.SingleAudio != undefined && $scope.SingleAudio._FeedObjectFilePath.length > 0) {
                                audioPath = $scope.SingleAudio._FeedObjectFilePath.findIndex(x=>x.FeedObjectType == 'Audio Clip');
                                FeedObjectAccessTypeID = $scope.SingleAudio._FeedObjectFilePath[audioPath].FeedObjectAccessTypeiD;
                                audioPath = $scope.SingleAudio._FeedObjectFilePath[audioPath].FeedObjectFilePath.replace("https://cdn.grapevine.work/grapevine.work", "");
                                if ($scope.SingleAudio.FeedText.trim() != "") {
                                    AudioReference = $scope.SingleAudio.FeedText.trim();
                                }
                                if (FeedObjectAccessTypeID == "1") {
                                    audioPath = audioPath.replace("https://cdn.grapevine.work/grapevine.work", "");
                                    audioPath = audioPath.split("/");
                                    audioPath = audioPath.join("\\");
                                }
                            }

                            //var Filename = GetFilename(videoPath);
                            var OutPutVideopath = "/" + FeedID + "/" + ObjectID + "/" + Filename + ".mp4";
                            //crm_insert_feed_objects(FeedID, OutPutVideopath, "", ImageFileLength, "2", files_duration[0], "Spin Video",ObjectID);
                            OutPutVideopath = OutPutVideopath.split("/");
                            OutPutVideopath = OutPutVideopath.join("\\");
                            var VideoStartPoint = $(".FirstLoadInteractionDone").attr("croppreviewvideostartpoint");
                            VideoStartPoint = parseInt(VideoStartPoint);
                            var VideoDuration = $(".FirstLoadInteractionDone").attr("croppreviewvideosduration");
                            VideoDuration = parseInt(VideoDuration);
                            var minutes, seconds;
                            if (VideoStartPoint > 60) {
                                minutes = Math.floor(VideoStartPoint / 60);
                                seconds = VideoStartPoint - minutes * 60;
                            }
                            else {
                                if (VideoStartPoint < 10) {
                                    VideoStartPoint = "0" + VideoStartPoint;
                                }
                                VideoStartPoint = "00:00:" + VideoStartPoint;
                            }

                            if (minutes < 10) {
                                minutes = "0" + minutes;
                            }
                            if (seconds < 10) {
                                seconds = "0" + seconds;
                            }
                            if (minutes != undefined && seconds != undefined) {
                                VideoStartPoint = "00:" + minutes + ":" + seconds;
                            }
                            


                            var AudioStartPoint = $("#getaudoduration").attr("rangestartpoint");
                            if (AudioStartPoint == undefined || AudioStartPoint == "" || AudioStartPoint == null) {
                                AudioStartPoint = "0";
                            }
                            AudioStartPoint = parseInt(AudioStartPoint);
                            var AudioDuration = 30;

                            if (AudioStartPoint > 60) {
                                minutes = Math.floor(AudioStartPoint / 60);
                                seconds = AudioStartPoint - minutes * 60;
                            }
                            else {
                                if (AudioStartPoint < 10) {
                                    AudioStartPoint = "0" + AudioStartPoint;
                                }
                                AudioStartPoint = "00:00:" + AudioStartPoint;
                            }

                            if (minutes < 10) {
                                minutes = "0" + minutes;
                            }
                            if (seconds < 10) {
                                seconds = "0" + seconds;
                            }
                            if (minutes != undefined && seconds != undefined) {
                                AudioStartPoint = "00:" + minutes + ":" + seconds;
                            }

                            if (VideoDuration < AudioDuration) {
                                AudioDuration = VideoDuration;
                            }

                            if (VideoDuration > AudioDuration) {
                                VideoDuration = AudioDuration;
                            }


                            var message = {
                                videopath: videoPath,
                                audiopath: audioPath,
                                videostarttime: VideoStartPoint,
                                audiostarttime: AudioStartPoint,
                                durationofvideo: VideoDuration,
                                durationofaudio: AudioDuration,
                                outputfilepath: OutPutVideopath,
                                FeedID: FeedID,
                                TaskTypeID: '1',
                                ObjectID: "0",
                                FeedObjectAccessTypeID: FeedObjectAccessTypeID,
                                Message: "",
                                FileSize: "0.0",
                                AudioReference: AudioReference
                            }

                            pubnub.publish({
                                //message: 'C:\\inetpub\\wwwroot\\cdn.grapevine.work\\www\\ffmpeg\\ffmpeg-4.3.1-2020-10-01-full_build\\bin\\ffmpeg.exe -ss 00:00:10  -t 20 -i "C:\\inetpub\\wwwroot\\cdn.grapevine.work\\www\\grapevine.work\\26\\1280.mp4" -ss 0:00:01 -t 20 -i "C:\\inetpub\\wwwroot\\cdn.grapevine.work\\www\\grapevine.work\\26\\ddlj.mp3" -map 0:v:0 -map 1:a:0 -y C:\\inetpub\\wwwroot\\cdn.grapevine.work\\www\\grapevine.work\\26\\out.mp4',
                                message: message,
                                channel: "SPIN",
                                storeinhistory: true,
                                ttl: 24
                            });



                        }
                        else if (exten == "xlsx" || exten == "xls" || exten == "doc" || exten == "docx" || exten == "ppt" || exten == "pptx" || exten == "txt" || exten == "pdf")
                        {
                            FeedObjectTypeID = "10";
                            ObjectTypeID = "10";

                        }
                        else if (exten == "mp3")
                        {
                            FeedObjectTypeID = "13";
                            ObjectTypeID = "31";
                        }
                        if (urlParam("PhotoType") == "FileUploading") {
                            ObjectTypeID = "10";
                        }
                        $.ajax({
                            type: "GET",
                            url: "/workplace/UpdatePollImageActivityTypeID",
                            data: { ActivityImagePath: "", FeedObjectTypeID: ObjectTypeID, ActivityID: "0", FeedID: FeedID },
                            async:false,
                            success: function (response) {
                                
                            }
                        });

                    });
                   
                    DeleteTempFiles(FeedChannelID, "");
                  
                    //InsertFeelings(FeedID, MemberContactID, "0", "0", "");
                    
                }
                var isAlbumPost = 0;
                var AlbumID="";
                
                var LiveStreamURL = $("#LiveStreamURL").val();
                var LinkUrl_FeedObjectTypeID = $(".LinkUrl_FeedObjectTypeID:checked").attr("FeedObjectTypeID");
                if (LiveStreamURL.trim() != "") {
                    var file_path = "";
                    var hls_path = "";
                    var mpd_path = "";
                    if (LiveStreamURL.indexOf("m3u8") != -1) {
                        hls_path = LiveStreamURL;
                    }
                    else if (LiveStreamURL.indexOf("mpd") != -1) {
                        mpd_path = LiveStreamURL;
                    }
                    else {
                        file_path = LiveStreamURL;
                    }
                    crm_insert_feed_object(FeedID, file_path, "0.0", ObjectSourceID,LinkUrl_FeedObjectTypeID, "0.0"
        , "2", "0", "", "", "0", hls_path, mpd_path);
                    $.ajax({
                        type: "GET",
                        url: "/workplace/UpdatePollImageActivityTypeID",
                        data: { ActivityImagePath: "", FeedObjectTypeID: "31", ActivityID: "0", FeedID: FeedID },
                        async: false,
                        success: function (response) {

                        }
                    });
                }
                    Crm_update_Feed_string(FeedID);
                
                    
                //}
              
                //var fileUpload = $("#getPicTabImagefile").get(0);
                //var files = fileUpload.files;
                //var DocfileUploadfile = $("#getPicTabDocfile").get(0);
                //var DocFiles = DocfileUploadfile.files;
                if (MemberContactID != "" && $(".UserFeeling").attr("TagValueID") != undefined) {

                    var TagValueID = $(".UserFeeling").attr("TagValueID");
                    var TagValue = $(".setUserFeeling[TagValueID='" + TagValueID + "']").attr("TagValue");
                    var TagTypeID = $(".setUserFeeling[TagValueID='" + TagValueID + "']").attr("TagTypeID");
                    InsertFeelings(FeedID, MemberContactID, TagTypeID, TagValueID, TagValue);
                }
                 if (Place != "") {
                    var TagValueID = "0";
                    var TagValue = $("#LocationAutoComplete").val();
                    var TagTypeID = "3";
                    TagValue = Place.split(",")[0].trim();
                    var YCoord = Latitude;
                    var Xcord = Longitude;
                    InsertFeelings(FeedID, MemberContactID, TagTypeID, TagValueID, TagValue,Xcord,  YCoord);
                 }
                 if (FeedObjectTypeID == "6") {
                     $("#Submit_Feed_Details").attr("FeedID", FeedID);
                     $("#videodetails").modal("open");
                     $(".SkiptVideoEdit").removeClass("hide");
                     $(".pageloader").removeClass("showloader");
                     $(".SkiptVideoEdit").attr("FeedChannelID",FeedChannelID)
                     $(".SkiptVideoEdit").attr("FeedID", FeedID);
                     Get_crm_feed_details(FeedID, "", "", "", "", "", "", "", "", ""
, "", "", "", "", "", "", "", "", "", "Get", "", "", "","0");
                     return false;

                 }
                if (urlParam("type") == "ShareLink") {
                    var WebsiteURL = $("#ShareLinkDetail").attr("Website");
                    var LinkTitle = $("#ShareLinkDetail").attr("WebsiteTitle");
                    var LinkURL = $("#ShareLinkDetail").attr("post_url");
                    var LinkDescription = $("#ShareLinkDetail").attr("description");
                    var LinkImagePath = $("#ImageLink").attr("src");
                    var WebsiteName = $("#ShareLinkDetail").attr("WebsiteName");
                    //var FeedID = response;
                    $.ajax({
                        type: "GET",
                        url: "/workplace/crm_feed_insert_LinkShare",
                        data: { LinkURL: LinkURL, Blocked: "0", FeedID: FeedID, WebsiteName: WebsiteName },
                        async: false,
                        success: function (response) {
                            Crm_update_Feed_string(FeedID);
                            if ($("#backtohome").attr("from") == undefined || $("#backtohome").attr("from") == "iframe") {
                                var backurl = urlParam("backpage");
                                if (backurl.indexOf("~") != -1) {
                                    window.location.href = backurl.replace(/~/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                                }
                                else {
                                    window.location.href = backurl.replace(/!/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                                }
                            }
                        }

                    })
                }
                if (FeedObjectTypeID != "6") {
                setTimeout(function () {
                    GoBacktoPage(FeedChannelID, FeedID);
                }, 1000);
                }
                
            //}
               
            }

        });
        return FeedID;

    }

    $(document).on("click", ".SkiptVideoEdit", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var FeedID = $(this).attr("FeedID");
        GoBacktoPage(FeedChannelID, FeedID);
    })
    function GoBacktoPage(FeedChannelID, FeedID) {
        var CheckInFlag = "0";
       

        if ((urlParam("FolderName") != "" && urlParam("FolderName") != undefined) || ($(".AlbumPhotoPost").attr("AlbumID") != undefined && $(".AlbumPhotoPost").attr("AlbumID") != null && $(".AlbumPhotoPost").attr("AlbumID") != "" && $(".AlbumPhotoPost").attr("AlbumID") != "0")) {
            var AlbumTypeiD = "1";
            if (urlParam("FolderName") != "" && urlParam("FolderName") != undefined) {
                var FolderName = urlParam("FolderName");
                FolderName = FolderName.split("!");
                if (FolderName[1] == "0") {
                    FolderName = FolderName[0];
                    AlbumID = crm_insert_New_Album(FeedChannelID, "0", FolderName, FolderName, "10", "3",
"0", "", "", "3");
                    if (AlbumID) {
                        $("#Post_Feed").attr("AlbumID", AlbumID);
                    }
                    
                }
                else {
                    AlbumID = FolderName[1];
                }

                AlbumTypeiD = "3";
            }
            else {
                AlbumID = $(".AlbumPhotoPost").attr("AlbumID");
            }
           
            var isAlbumPost = 1;
            $.ajax({
                type: "GET",
                url: "/workplace/crm_insert_Album_Objects",
                data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, FeedID: FeedID, ObjectID: "0", ActionType: "ADD", AlbumTypeiD: AlbumTypeiD },
                success: function (response) {

                }
            });
        }
        if ($("#backtohome").attr("from") == undefined || $("#backtohome").attr("from") == "iframe") {
            if (FeedID != "") {
                if (FeedChannelID == $("#user_FeedChannelID").val()) {
                    var backurl = urlParam("backpage");
                    if (backurl.indexOf("~") != -1) {
                        if (isAlbumPost == 1) {
                            if (backurl.replace(/~/g, "&").indexOf("?") != -1) {
                                window.location.href = backurl.replace(/~/g, "&") + "&ShowAlbum=Yes&AlbumID=" + AlbumID + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }
                            else {
                                window.location.href = backurl.replace(/~/g, "&") + "?ShowAlbum=Yes&AlbumID=" + AlbumID + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }

                        }
                        else {
                            if (backurl.replace(/~/g, "&").indexOf("?") != -1) {
                                window.location.href = backurl.replace(/~/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }
                            else {
                                window.location.href = backurl.replace(/~/g, "&") + "?CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }
                        }

                    }
                    else {
                        if (isAlbumPost == 1) {
                            if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                                window.location.href = backurl.replace(/!/g, "&") + "&ShowAlbum=Yes&AlbumID=" + AlbumID + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }
                            else {
                                window.location.href = backurl.replace(/!/g, "&") + "?ShowAlbum=Yes&AlbumID=" + AlbumID + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }

                        }
                        else {
                            if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                                window.location.href = backurl.replace(/!/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }
                            else {
                                window.location.href = backurl.replace(/!/g, "&") + "?CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }
                        }

                    }
                }
                else {
                    var backurl = urlParam("backpage");
                    if (backurl && backurl.indexOf("~") != -1) {
                        if (isAlbumPost == 1) {
                            if (backurl.replace(/~/g, "&").indexOf("?") != -1) {
                                window.location.href = backurl.replace(/~/g, "&") + "&ShowAlbum=Yes&AlbumID=" + AlbumID + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }
                            else {
                                window.location.href = backurl.replace(/~/g, "&") + "?ShowAlbum=Yes&AlbumID=" + AlbumID + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }

                        }
                        else {
                            if (backurl.replace(/~/g, "&").indexOf("?") != -1) {
                                setTimeout(function () {
                                    window.location.href = backurl.replace(/~/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                                },1000)
                                
                            }
                            else {
                                setTimeout(function () {
                                    window.location.href = backurl.replace(/~/g, "&") + "?CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                                }, 1000)
                             
                            }

                        }

                    }
                    else {
                        if (isAlbumPost == 1) {
                            if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                                window.location.href = backurl.replace(/!/g, "&") + "&ShowAlbum=Yes&AlbumID=" + AlbumID + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }
                            else {
                                window.location.href = backurl.replace(/!/g, "&") + "?ShowAlbum=Yes&AlbumID=" + AlbumID + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }

                        }
                        else {
                            if (backurl && backurl.replace(/!/g, "&").indexOf("?") != -1) {
                                window.location.href = backurl.replace(/!/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }
                            else {
                                if (!backurl) {
                                    
                                    window.location.href = "intent://LoadHomePage#Intent;scheme=http;";
                                }
                                else {
                                    window.location.href = backurl.replace(/!/g, "&") + "?CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                                }
                                
                            }

                        }

                    }

                }
            }
            else {

                window.location.href = "/Grapevine/Index.html?CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
            }

        }
    }

    $(document).on("click", ".PreviewOfLinkUrl", function () {
        var LiveStreamURL = $("#LiveStreamURL").val();
        var btnType = $(this).attr("btnType");
        if (btnType == "Open") {
            $("#customanyid").attr("video_reciever_self", LiveStreamURL);
            videoSelfplay($("#customanyid"), 0);
            $("#customanyid").removeClass("hide");
        }
        else {
            $("#LiveStreamURL").val("");
            $("#customanyid").addClass("hide");
        }
        
    })
    function Crm_update_Feed_string(FeedID) {
        $.ajax({
            type:"GET",
            url: "/workplace/Crm_update_Feed_string",
            data: { FeedID: FeedID },
            async: false,
            success: function (response) {
                $("#Post_Feed").attr("btnType", "posted");
            }
        })
    }

    function ode_Insert_Contact_CurrentLocation(PlaceID, Formatted_address, Placename, CityID, LocalityID, ContactID, Latitude, Longitude, Distance, LocationMode, PlaceIDjson, FeedID, CheckINFlag, LocationID) {
        $.ajax({
            type: "GET",
            url: "/workplace/ode_Insert_Contact_CurrentLocation",
            data: {
                PlaceID: PlaceID, Formatted_address: Formatted_address,
                Placename: Placename, CityID: CityID, LocalityID: LocalityID,
                ContactID: ContactID, Latitude: Latitude, Longitude: Longitude,
                Distance: Distance, LocationMode: LocationMode,
                PlaceIDjson: PlaceIDjson, FeedID: FeedID, CheckINFlag: CheckINFlag, LocationID: LocationID
            },
            async: false,
            success: function (response) {
                var result = response;
            }
        })
    }

    function DeleteTempFiles(FeedChannelID, FeedObjectFilePath) {
        $.ajax({
            type: "GET",
            //url: "/workplace/DeleteFileFromBucket",
            url: "/workplace/DeleteFileFromFtp",
            data: { FeedChannelID: FeedChannelID, FeedObjectFilePath: FeedObjectFilePath },
            async: false,
            success: function (response) {
            }
        });
    }
    function crm_insert_feed_objects(FeedID, FeedObjectFilePath, FeedChannelID, FileSize, ObjectSourceID, PlayDuration, VideoType, Width, Height, ObjectID) {
        if (!ObjectSourceID) {
            ObjectSourceID = "0";
        }
        if (!Width) {
            Width = "0";
        }
        if (!Height) {
            Height = "0";
        }
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_objects",
            data: {
                WebsiteID: "9", FeedID: FeedID,
                FeedObjectFilePath: FeedObjectFilePath,
                FeedChannelID: FeedChannelID, FileSize: FileSize,
                ObjectSourceID: ObjectSourceID, 
                PlayDuration: PlayDuration,
                VideoType: VideoType,
                videoWidth: Width, videoHeight: Height,
                ObjectID: ObjectID

            },
            async: false,
            success: function (response) {

            },
            error: function (response) {

            }
        });
    }

    function crm_insert_feed_object( FeedID,  FeedObjectFilePath,  FileSize,  ObjectSourceID,FeedObjectTypeID,PlayDuration
        , FeedObjectAccessTypeID, CloudApplicationID, VideoImagePath, Folder, CommentID, VideoHLSPath, VideoMPDPath) {
        var data = {
            FeedID: FeedID, FeedObjectFilePath: FeedObjectFilePath, FileSize: FileSize, ObjectSourceID: ObjectSourceID,
            FeedObjectTypeID: FeedObjectTypeID, PlayDuration: PlayDuration
        , FeedObjectAccessTypeID: FeedObjectAccessTypeID, CloudApplicationID: CloudApplicationID, VideoImagePath: VideoImagePath, Folder: Folder
            , CommentID: CommentID, VideoHLSPath: VideoHLSPath, VideoMPDPath: VideoMPDPath
        };
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_object",
            data: data,
            async:false,
            success: function (response) {

            }
        })
    }

    function GetTempFileOfUser(FeedChannelID) {
        //var FeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/GetTempFileOfUser",
            data: { FeedChannelID: FeedChannelID },
            aysnc: false,
            success: function (response) {
                //alert(response);
                //console.log("response: ", response);
                if ($(".PostPhoto").length > 0) {
                    $("#FilesBeforePost").append(response);
                }
                else
                {
                    $("#FilesBeforePost").html(response);
                }
                

            }
        });
       
    }


    function crm_insert_Feed_HashTags(FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_HashTags",
            data: { FeedID: FeedID },
            async: false,
            success: function () {

            }
        });
    }
    $(document).on("click", "#SetCohosts", function () {
        var Full_Name = "";
        var FeedChannelID = "";
        $(".Forwardtofriends.select_img_link").each(function () {
            if (Full_Name == "") {
                Full_Name = $(this).attr("full_name").split(" ")[0];
                FeedChannelID = $(this).attr("FeedChannelID");
            }
            else {
                Full_Name = Full_Name + ", " + $(this).attr("full_name").split(" ")[0];
                FeedChannelID = FeedChannelID + "," + $(this).attr("FeedChannelID");
            }
        });
        $("#SelectedCoHosts").val(Full_Name);
        $("#SelectedCoHosts").attr("FeedChannelID", FeedChannelID);
        $("#CoHostsFriends").modal("close");
    })
    $(document).on("click", "#AddPollOption", function () {
        $(this).parent().parent().before(" <div class='d-flex alignv paddingleft5px mb12'>" +
         "               <div class='border1pxf1 brds5px d-flex alignv  padding5px fg1'>" +
        "     <input type='text' placeholder='Option 2' class='border_none shadow_none padding12pxlr-im fg1 mb0-im PollsOption'>" +
                      "  </div>" +
                     "   <a href='#!' class='f18px c_light_black ml5px linkactive DeleteOption'><i class='material-icons vam'>close</i></a>" +
                    "</div>");
        $(".PollsOption").each(function (i) {
            var count = i + 1;

            $(this).attr("placeholder", "Option " + count);
        });
        if ($(".PollsOption").length == 1) {
            $(".DeleteOption").hide();
        }
        else {
            $(".DeleteOption").show();
        }
    });
    $(document).on("click", ".DeleteOption", function () {
        $(this).parent().remove();
        $(".PollsOption").each(function (i) {
            var count = i + 1;

            $(this).attr("placeholder", "Option " + count);

        });
        if ($(".PollsOption").length == 1) {
            $(".DeleteOption").hide();
        }
        else {
            $(".DeleteOption").show();
        }
    })


    $(document).on("change", "#PollobjectFile", function () {
        var path = [];
        var name = [];
        resizePhotos(this).then((response) => {
            for (var i = 0; i < $("#PollobjectFile").get(0).files.length; ++i) {
                // name.push($(this).get(0).files[i].name);
                path.push(URL.createObjectURL($("#PollobjectFile").get(0).files[i]));
                $("#PollImages").attr("src", path[i]);
            }
        });
    });

    $(document).on("click", "#CreateAlbum", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        var AlbumName = $("#AlbumName").val();
        var AlbumDescription = $("#AlbumDescription").val();
        var AlbumObjectTypeID = "5";
        var FeedVisibilityID = $(".GroupPrivacyType:checked").val();
        var AddContributorsbtn = $("#AddContributors").prop("checked");
        var ContributorsFriendsContactIDList = "";
        var FriendFeedChannelID = "";
        var VisibilityExceptFriendList = "";
        var VisibilitySpecificFriendList = "";
        var CustomFriendListID = "";
        if (AddContributorsbtn == true) {
            FeedVisibilityID = $(".SelectContributorsGroupType.fwcheck").attr("grouptypeid");
        }
        $(".ContributorsFriends:checked").each(function () {
            
            if (FriendFeedChannelID == "") {
                FriendFeedChannelID = $(this).attr("FriendFeedChannelID");
            }
            else {
                FriendFeedChannelID = FriendFeedChannelID + "," + $(this).attr("FriendFeedChannelID");
            }
        })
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
        var AlbumID = crm_insert_New_Album(FeedChannelID, "0", AlbumName, AlbumDescription, "5", FeedVisibilityID, CustomFriendListID, VisibilityExceptFriendList, VisibilitySpecificFriendList, "1");
        $scope.AlbumName = AlbumName;

        AddContributors(FeedChannelID, FriendFeedChannelID, FeedVisibilityID, AlbumID);
        GetAllAlbums(AlbumID, "0", "1", "", "1", "1");
        //GetAllAlbums(response);
        $(".GroupPrivacyType").attr("checked", false);
        $(".GroupPrivacyType").prop("checked", false);
        $(".GroupPrivacyType[value='4']").attr("checked", true);
        $("#postfeed_album_create_design").modal("close");
        $("#postfeed_album_create").modal("close");
        $(".AlbumPhotoPost").attr("AlbumID", AlbumID);
        $(".AlbumPhotoPost").html("<i class='material-icons f18px mr5px'>add</i>" + AlbumName);
       
    });
    function crm_insert_New_Album(FeedChannelID, AlbumID, AlbumName, AlbumDescription, AlbumObjectTypeID, AlbumVisibilityID,
        CustomFriendListID, VisibilityExceptFriendList, VisibilitySpecificFriendList, AlbumTypeID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_New_Album",
            data: {
                FeedChannelID: FeedChannelID, AlbumID: "0", AlbumName: AlbumName, AlbumDescription: AlbumDescription,
                AlbumObjectTypeID: AlbumObjectTypeID, AlbumVisibilityID: AlbumVisibilityID,
                CustomFriendListID: CustomFriendListID, VisibilityExceptFriendList: VisibilityExceptFriendList,
                VisibilitySpecificFriendList: VisibilitySpecificFriendList, AlbumTypeID: AlbumTypeID
            },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    function AddContributors(FeedChannelID, FriendFeedChannelID, FeedVisibilityID, AlbumID)
    {
        
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Album_Contributors",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, ContributorFeedChannelID: FriendFeedChannelID, ActionType: "Add", VisibilityID: FeedVisibilityID },
            async: false,
            success: function () {

            }
        })
    }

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

    function Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, PlaceID, CheckInFlag, PlaceName) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_location",
            data: { FeedID: FeedID, Longitude: Longitude, Latitude: Latitude, LocalityID: LocalityID, Place: Place, PlaceID: PlaceID, CheckInFlag: CheckInFlag, PlaceName: PlaceName },
            async: false,
            success: function (response) {
                
            }
        })
    }

    function InsertFeelings(FeedID, MemberContactID, TagTypeID, TagValueID, TagValue, Xcord, YCoord) {
        //var TagValueID = $(".UserFeeling").attr("TagValueID");
        //var TagValue = $(".setUserFeeling[TagValueID='" + TagValueID + "']").attr("TagValue");
        //var TagTypeID = $(".setUserFeeling[TagValueID='" + TagValueID + "']").attr("TagTypeID");
        //if ($("#LocationAutoComplete").val() != "") {
        //    TagValue = $("#LocationAutoComplete").val();
        //    TagValueID = "0";
        //    TagTypeID = "3";
        //    TagValue = TagValue.split(",")[0].trim();
            
        //}
        //if (TagValueID == undefined){
        //    TagValueID="";
        //}
        //if (TagValue == undefined) {
        //    TagValue = "";
        //}
        //if (TagTypeID == undefined) {
        //    TagTypeID = "";
        //}
        $.ajax({
            type: "GET",
            url: "/workplace/Insert_CRM_FeedTags",
            data: {
                WebsiteID: "9", FeedID: FeedID, FeedTagTypeID: TagTypeID,
                FeedTagvalueID: TagValueID, FeedTagValue: TagValue,
                MemberContactID: MemberContactID, Xcord: Xcord, YCoord: YCoord
            },
            async: false,
            success: function (resposne) {

            }


        })
    }
    var files_duration = [];
    var vid = document.createElement('video');
    $(document).on("change", "#getPicTabImagefile", function () {
        var FeedChannelID = urlParam("FeedChannelID");
        $("#Post_Feed").attr("ObjectSourceID", "2");
        $(".enable-valid-me").addClass("enable-valid-enable");
        if (FeedChannelID == "0") {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        //alert("FeedChannelID: "+ FeedChannelID);
        //console.log("FeedChannelID: ", FeedChannelID);
        resizePhotos(this).then((response) => {
            if (window.FormData !== undefined) {
                //$(".pageloader").addClass("showloader");

                fileUpload = $("#getPicTabImagefile").get(0);

                var file_name = "";
                var FileSize = "";
                var files = fileUpload.files;



                //var Propertyid = fileUpload.attributes[3].nodeValue
                // Create FormData object
                var fileData = new FormData();
                $scope.videoWidth = "";
                $scope.videoHeight = "";

                // Looping over all files and add it to FormData object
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

                    var filepath = "https://cdn.grapevine.work/grapevine.work/" + FeedChannelID + "/" + FeedChannelID + "." + files[i].name.split(".")[0] + ".png";
                    if ($(".PostPhoto[src='" + filepath + "']").length == 0) {

                        fileData.append(files[i].name, files[i]);
                        if (file_name == "") {
                            file_name = files[i].name;
                            FileSize = files[i].size;

                        }
                        else {
                            file_name = file_name + "," + files[i].name;
                            FileSize = FileSize + files[i].size;
                        }
                    }

                }
                if (FileSize > 100000) {
                    $("#filedownload_progress").modal("open");
                }
                FileSize = formatBytes(FileSize, 2);
                $(".FileProgressFileName").html(file_name);
                $(".FileProgressSize").html(FileSize);
                $(".FileProgress[progresstype='Loading']").removeClass("d-none");
                $(".FileProgress[progresstype='Complete']").addClass("d-none");
                $(".FileProgress[progresstype='Error']").addClass("d-none");
                $.ajax({
                    cache: false,
                    type: "POST",

                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedChannelID,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        //M.toast({html:response.length},1000)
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
                            //M.toast({ html: FeedChannelID }, 1000)
                            UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, duration, videoWidth, videoHeight);
                        });
                        $("#FilesBeforePost").html("");
                        GetTempFileOfUser(FeedChannelID);
                        $(".FileProgressInPerc").css({ "width": "100%" });
                        $(".FileProgressInPerc_").html("100%");
                        $(".FileProgress[progresstype='Loading']").addClass("d-none");
                        $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                        $(".FileProgress[progresstype='Error']").addClass("d-none");
                        $(".pageloader").removeClass("showloader");

                    },
                    error: function (data) {
                        alert("Something Went Wrong...");

                    }
                });
            }
        });
    });
    function UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, Time_Duration,Width, Height) {
        $.ajax({
            type:"GET",
            url: "/workplace/UpdateTempFile",
            data: {
                url: url, FeedChannelID: FeedChannelID, ImageFileLength: ImageFileLength,
                FeedObjectTypeID: FeedObjectTypeID, Time_Duration: Time_Duration, Width: Width, Height: Height
            },
            async:false,
            function(response) {

            }
        })
    }
 // $(document).on("change", "#getPicTabCameraFile", function () {
    $(document).on("click", ".postphoto", function () {
        var button = this;
        setTimeout(function () {
         var photoaddress = $("#grapevine_camera").attr("capture_data");
      
        var FeedChannelID = urlParam("FeedChannelID");
        $("#Post_Feed").attr("ObjectSourceID", "1");
        
        $(".enable-valid-me").addClass("enable-valid-enable");
        if (FeedChannelID == "0") {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        if (window.FormData !== undefined) {
            
            var file_name = "";
            var FileSize = 0;
            if ($(button).hasClass("cameraMode_video"))
            {
                return;
            }
            var fileData;
            if ($(button).attr("filetype") == "Image") {

                fileData = image_from_canvas(FeedChannelID);
            }
            else {
                fileData = video_from_recording(VideoRecordingBlobFile, FeedChannelID);
                FileSize = VideoRecordingBlobFile.size;
                
                file_name = FeedChannelID + "_" + randomno + ".mp4";
            }

            if (FileSize > 100000) {
                $("#filedownload_progress").modal("open");
            }
            FileSize = formatBytes(FileSize, 2);
            $(".FileProgressFileName").html(file_name);
            $(".FileProgressSize").html(FileSize);
            $(".FileProgress[progresstype='Loading']").removeClass("d-none");
            $(".FileProgress[progresstype='Complete']").addClass("d-none");
            $(".FileProgress[progresstype='Error']").addClass("d-none");
            $.ajax({
                cache: false,
                type: "POST",
                //url: '/workplace/SendFileToPost?FeedChannelID=' + FeedChannelID,
                url: '/workplace/SendFileToFTP?FolderPath=' + FeedChannelID,
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, "0.0");
                    });
                    $("#FilesBeforePost").html("");
                    GetTempFileOfUser(FeedChannelID);
                    $(".FileProgressInPerc").css({ "width": "100%" });
                    $(".FileProgressInPerc_").html("100%");


                    $(".FileProgress[progresstype='Loading']").addClass("d-none");
                    $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                    $(".FileProgress[progresstype='Error']").addClass("d-none");
                    $(".pageloader").removeClass("showloader");
                    // GetAllMessages(FeedChannelID, "0", "1", "");

                    //if (backurl.indexOf("~") != -1) {
                    //    window.location.href = backurl.replace(/~/g, "&");
                    //}
                    //else {
                    //    window.location.href = backurl.replace("!");
                    //}
                },
                error: function (data) {
                    alert("Something Went Wrong...");

                }
            });
            }
        }, 200);
    });
    var randomno;
    function video_from_recording(File, FeedID) {
        randomno=Get_RandomNumber() ;
        var fname = FeedID + "_" + randomno + ".mp4";
     
        var formdata = new FormData();
        formdata.append(fname, File);
        return formdata;
    }
    function image_from_canvas(FeedChannelID) {

        //var canvasImage = document.getElementById("c");
        //if(!canvasImage.toBlob){
        var dataURL = $("#grapevine_camera").attr("capture_data");
        var bytes = atob(dataURL.split(',')[1])
        var arr = new Uint8Array(bytes.length);
        for (var i = 0; i < bytes.length; i++) {
            arr[i] = bytes.charCodeAt(i);
        }
        var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
        var File = new Blob([arr], { type: 'image/png' });

        var formdata = new FormData();
        formdata.append(fname, File);
        return formdata;
        //send(new Blob([arr], { type: 'image/png', FileName: fname }));
    }
    function Get_RandomNumber() {
        return Math.floor(100000 + Math.random() * 900000);
    }
    function uploadfiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, CheckInFlag) {
        if (window.FormData !== undefined) {
            var extn = [];
            var file_name = "";
            var FileSize = "";
            var fileUpload = $("#getPicTabImagefile").get(0);
            var files = fileUpload.files;
            var DocfileUploadfile = $("#getPicTabDocfile").get(0);
            var DocFiles = DocfileUploadfile.files;
            //var Propertyid = fileUpload.attributes[3].nodeValue
            // Create FormData object
            var fileData = new FormData();

            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
                extn.push(files[i].name.split('.')[1]);
                if (file_name == "") {
                    file_name = files[i].name;
                    FileSize = files[i].size;

                }
                else {
                    file_name = file_name + "," + files[i].name;
                    FileSize = FileSize + files[i].size;
                }
            }
            for (var i = 0; i < DocFiles.length; i++) {
                fileData.append(DocFiles[i].name, DocFiles[i]);
                extn.push(DocFiles[i].name.split('.')[1]);
                if (file_name == "") {
                    file_name = DocFiles[i].name;
                    FileSize = DocFiles[i].size;

                }
                else {
                    file_name = file_name + "," + DocFiles[i].name;
                    FileSize = FileSize + DocFiles[i].size;
                }
            }

            if (FileSize > 100000) {
                $("#filedownload_progress").modal("open");
            }
            FileSize = formatBytes(FileSize, 2);
            $(".FileProgressFileName").html(file_name);
            $(".FileProgressSize").html(FileSize);
            $(".FileProgress[progresstype='Loading']").removeClass("d-none");
            $(".FileProgress[progresstype='Complete']").addClass("d-none");
            $(".FileProgress[progresstype='Error']").addClass("d-none");

            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
                //url: '/workplace/UploadFiles?FeedID=' + FeedID + '&type=0&ObjectSourceID=' + ObjectSourceID,
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (data) {
                    $(".FileProgressInPerc").css({ "width": "100%" });
                    $(".FileProgressInPerc_").html("100%");


                    $(".FileProgress[progresstype='Loading']").addClass("d-none");
                    $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                    $(".FileProgress[progresstype='Error']").addClass("d-none");
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        FeedObjectTypeID = extn[i];
                        if (extn == "jpg" || extn == "jpeg" || extn == "png")
                        {
                            FeedObjectTypeID = "31";
                        }
                        else if (extn == "mp4" || extn == "mkv" || extn == "gif" || extn == "3gp" || extn == "wmv" || extn == "webm" || exten == "m4v")
                        {
                            FeedObjectTypeID = "31";
                        }
                        else if (extn == "xlsx" || extn == "xls" || extn == "doc" || extn == "docx" || extn == "ppt" || extn == "pptx" || extn == "txt" || extn == "pdf")
                        {
                            FeedObjectTypeID = "10";

                        }
                        else if (extn == "mp3" || exten == "m4a")
                        {
                            FeedObjectTypeID = "13";
                        }
                        crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, ObjectSourceID, PlayDuration,"0","0");
                        UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
                    })
                    InsertFeelings(FeedID, MemberContactID, "0", "0", "");
                    if ($(".AlbumPhotoPost").attr("AlbumID") != undefined && $(".AlbumPhotoPost").attr("AlbumID") != null && $(".AlbumPhotoPost").attr("AlbumID") != "" && $(".AlbumPhotoPost").attr("AlbumID") != "0") {
                        AlbumID = $(".AlbumPhotoPost").attr("AlbumID");
                        var isAlbumPost = 1;
                        $.ajax({
                            type: "GET",
                            url: "/workplace/crm_insert_Album_Objects",
                            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, FeedID: FeedID, ObjectID: "0", ActionType: "ADD", AlbumTypeiD :"1"},
                            success: function (response) {
                                
                            }
                        })
                    }
                    if ($("#backtohome").attr("from") == undefined || $("#backtohome").attr("from") == "iframe") {
                    if (FeedID != "") {
                        if (FeedChannelID == $("#user_FeedChannelID").val()) {
                            var backurl = urlParam("backpage");
                            if (backurl.indexOf("~") != -1) {
                                if (isAlbumPost == 1) {
                                    if (backurl.replace(/~/g, "&").indexOf("?") != -1) {
                                        window.location.href = backurl.replace(/~/g, "&") + "&ShowAlbum=Yes&AlbumID=" + AlbumID + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;;
                                    }
                                    else {
                                        window.location.href = backurl.replace(/~/g, "&") + "?ShowAlbum=Yes&AlbumID=" + AlbumID + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                                    }

                                }
                                else {
                                    if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                                        window.location.href = backurl.replace(/~/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                                    }
                                    else {
                                        window.location.href = backurl.replace(/~/g, "&") + "?CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                                    }
                                    
                                }

                            }
                            else {
                                if (isAlbumPost == 1) {
                                    if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                                        window.location.href = backurl.replace(/!/g, "&") + "&ShowAlbum=Yes&AlbumID=" + AlbumID + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;;
                                    }
                                    else {
                                        window.location.href = backurl.replace(/!/g, "&") + "?ShowAlbum=Yes&AlbumID=" + AlbumID + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;;
                                    }

                                }
                                else {
                                    if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                                        window.location.href = backurl.replace(/!/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                                    }
                                    else {
                                        window.location.href = backurl.replace(/!/g, "&") + "?CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                                    }
                                    
                                }

                            }
                        }
                        else {
                            window.location.href = "/workplace/Feeds_Groups?FeedChannelID=" + FeedChannelID + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID+"&backpage=/Grapevine/Index.html";
                        }
                    }
                    else {

                        window.location.href = "/Grapevine/Index.html";
                    }
                   // $(".pageloader").addClass("showloader");
                }
                   
                    

                    //if (backurl.indexOf("~") != -1) {
                    //    window.location.href = backurl.replace(/~/g, "&");
                    //}
                    //else {
                    //    window.location.href = backurl.replace("!");
                    //}
                }
            });
        }

    }
    function UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID) {
        $.ajax({
            type:"GET",
            url: "/workplace/UpdateCrmFeedObjectTypeID",
            data: { FeedObjectTypeID: FeedObjectTypeID, FeedID: FeedID },
            async:false,
            success: function (response) {

            }
            
        })
    }
    $(document).on("keyup", "#Post_Comment", function (e) {
        var value = $(this).html().trim().length;
        //if (value < 100) {
        //    $(this).attr("style", "font-size:30px!important");
        //}
        //else {
        //    $(this).attr("style", "font-size:20px!important");
        //}
        if (value > 0) {
            $(".enable-valid-me").addClass("enable-valid-enable");
        }
        else
        {
            $(".enable-valid-me").removeClass("enable-valid-enable");
        }
        var value = $(this).text();
        var hash = value.substring(value.length - 1, value.length);
        if (hash=="#") {
            $("#HashTags").modal("open");
            $(".SearchhashTags").val(value);
            $(".SearchhashTags").attr('autofocus', 'autofocus');
            GetAllHashTags("0", "", "0", "1", "20", 0, 0);
            //$(".SearchhashTags").focusin();
        }

        var evt = e ? e : event;
        if ((evt.keyCode && evt.keyCode != 13) || evt.which != 13)
            return;
        var elm = evt.target ? evt.target : evt.srcElement;
        var lines = elm.value.split("\n");
        for (var i = 0; i < lines.length; i++)

            elm.value = lines.join("\n");
    });

    $(document).on("click", ".addtagmember", function () {
        var ContactID = "";
        var Name = [];
        $(".addtagmember.selected").each(function (i) {
            if (ContactID == "") {
                ContactID = $(this).attr("ContactID");
            }
            else {
                ContactID = ContactID + "," + $(this).attr("ContactID");
            }
            Name.push($(this).attr("ContactName"));
            if (i <= 2) {
                if (Name.length > 0 && Name.length == 1) {
                    $("#TaggedMembers").html("- With " + Name[0].trim());
                }
                else if (Name.length > 0 && Name.length == 2) {
                    $("#TaggedMembers").html("- With " + Name[0].trim() + "and" + Name[1].trim());
                }
                else {
                    $("#TaggedMembers").html("- With " + Name[0].trim() + " and " + (parseInt(Name.length) - 1) + " other Members");
                }

            }


        })
        if ($(".addtagmember.selected").length == 0) {
            $("#TaggedMembers").html("");
            ContactID = "";
        }
        $("#Post_Feed").attr("members", ContactID);
    });
    var customcount = 0;
    $(document).on("change", ".GroupPrivacyType", function () {
        $(".GroupPrivacyType").removeAttr("checked");
        $(this).attr("checked", true);
        if ($(this).attr("value") == "3") {
            $(".tooltipped").html("<i class='material-icons  f18px mr5px'>people</i> Public");
        }
        else if($(this).attr("value") == "4")
        {
            $(".tooltipped").html("<i class='material-icons  f18px mr5px'>people</i> Friends");
        }
        else if ($(this).attr("value") == "8")
        {
            if (customcount == 0) {
                customcount = 1;
                GetAllCustomListRec();
            }
            
        }
    })
    $(document).on("change", ".CustomList", function () {
        if ($(".CustomList:checked").length > 0) {
            $(".tooltipped").html("<i class='material-icons  f18px mr5px'>people</i> Custom List");
            $(".FriendsExcept").attr("checked", false);
            $(".FriendsExcept").prop("checked", false);
            $(".SpecificFriends").attr("checked", false);
            $(".SpecificFriends").prop("checked", false);
            $(".GroupPrivacyType").attr("checked", false);
            $(".GroupPrivacyType").prop("checked", false);
            $(".GroupPrivacyType[value='8']").prop("checked", true);
        }
        else {
            $(".GroupPrivacyType").attr("checked", false);
            $(".GroupPrivacyType").prop("checked", false);
            $(".GroupPrivacyType[value='4']").prop("checked", true);
        }
    });
    $(document).on("change", ".FriendsExcept", function () {
        if ($(".FriendsExcept:checked").length > 0) {
            $(".tooltipped").html("<i class='material-icons  f18px mr5px'>people</i> Friends; except:" + $($(".FriendsExcept:checked")[0]).attr("fname"));
            $(".SpecificFriends").attr("checked", false);
            $(".SpecificFriends").prop("checked", false);
            $(".CustomList").attr("checked", false);
            $(".CustomList").prop("checked", false);
            $(".GroupPrivacyType").attr("checked", false);
            $(".GroupPrivacyType").prop("checked", false);
            $(".GroupPrivacyType[value='5']").attr("checked", true);
        }
        else {
            $(".GroupPrivacyType").attr("checked", false);
            $(".GroupPrivacyType").prop("checked", false);
            $(".GroupPrivacyType[value='4']").attr("checked", true);


        }

    });
    $(document).on("change", ".SpecificFriends", function () {
        if ($(".SpecificFriends:checked").length > 0) {
            if ($(".SpecificFriends:checked").length == 1) {
                $(".tooltipped").html("<i class='material-icons  f18px mr5px'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname"));
            }
            else if ($(".SpecificFriends:checked").length == 2) {
                $(".tooltipped").html("<i class='material-icons  f18px mr5px'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname") + " and " + $($(".SpecificFriends:checked")[1]).attr("fname"));
            }
            else if ($(".SpecificFriends:checked").length > 2) {
                $(".tooltipped").html("<i class='material-icons  f18px mr5px'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname") + " and " + $($(".SpecificFriends:checked")[1]).attr("fname"));
            }
            $(".CustomList").attr("checked",false);
            $(".CustomList").prop("checked", false);
            $(".FriendsExcept").attr("checked", false);
            $(".FriendsExcept").prop("checked", false);
            $(".GroupPrivacyType").attr("checked", false);
            $(".GroupPrivacyType").prop("checked", false);
            $(".GroupPrivacyType[value='6']").attr("checked", true);
        }
        else {
            $(".GroupPrivacyType").attr("checked", false);
            $(".GroupPrivacyType").prop("checked", false);
            $(".GroupPrivacyType[value='4']").attr("checked", true);
        }

    });
    //------Create Event Start----////

    $(document).on("change", "#EventFiles", function () {
        var path = [];
        resizePhotos(this).then((response) => {
            for (var i = 0; i < $("#EventFiles").get(0).files.length; ++i) {
                //name.push($(this).get(0).files[i].name);
                path.push(URL.createObjectURL(event.target.files[i]));
                $("#EventImage").attr("src", path[i]);
            }
        });
    });

    $(document).on("click", "#CreateEvent", function () {
        CreateEvent("1");
    });

    function CreateEvent(IsPosted) {
        //$(".pageloader").addClass("showloader");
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
        else {
            index = index + 1;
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
        else
        {
            index = index + 1;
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
        var Place = $("#LocationAutoComplete").attr("Address");
        var Place_ID = $("#LocationAutoComplete").attr("Place_ID");
        var PlaceName = $("#LocationAutoComplete").val();
        var CheckInFlag = "0";
        var TicketLink = $("#TicketLink").val();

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
        var activityID = $("#CreateEvent").attr("ActivityID");
        if (activityID == undefined) {
            activityID = "0";
        }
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
        insert_Feed_Poll_Event(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidPoll, ActivityCurrency, ActivityAmount, ActivityStartDate, ActivityEndDate, AllowPeopleOption, AllowMembers, "4", "", "", "", "", "", Place, Latitude, Longitude, "", TicketLink, OnlyAdminCanPost, PostToBeApprovedByAdmin, Place_ID, CheckInFlag, PlaceName, IsPosted, CohostsFeedChannelID, GuestCanInvite, Attendees,activityID);
    }


    function insert_Feed_Poll_Event(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidActivity, Currency, ParticipationAmount, ScheduleDateTime, ExpiryDateTime, AllowMultipleAnswers, AddOptionbyOthers, FeedVisibilityID, VisibilityExceptFriendList, VisibilitySpecificFriendList, CustomFriendListID, ObjectSourceID, MemberContactID, Place, Latitude, Longitude, ActivityQuestion, TicketLink, OnlyAdminCanPost, PostToBeApprovedByAdmin, Place_ID, CheckInFlag, PlaceName, IsPosted, CohostsFeedChannelID, GuestCanInvite, Attendees, activityID) {
        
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
                CustomFriendListID: CustomFriendListID,
                ActivityQuestion: ActivityQuestion,

                CoHostsFeedChannelID: CohostsFeedChannelID,
                GuestCanInviteFriends: GuestCanInvite,
                Attendees: Attendees,
                activityID: activityID,

                TicketLink: TicketLink,
                OnlyAdminCanPost: OnlyAdminCanPost,
                PostToBeApprovedByAdmin: PostToBeApprovedByAdmin,
                IsPosted: IsPosted,FeedID:"0"
            },
            async: false,
            success: function (response) {
                var FeedID = "";
                var ActivityID = "";
                response = response.split("-");
                FeedID = response[0];
                ActivityID = response[1];
                if (FeedID != "") {
                    var LocalityID = GetLocalityID(Place);

                    if (CheckInFlag == "0") {
                        Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, Place_ID, CheckInFlag, PlaceName);
                    }

                    UploadActivityEventFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID, CheckInFlag);
                }
                
            }
        });
    }
    //function Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/crm_insert_feed_location",
    //        data: { FeedID: FeedID, Longitude: Longitude, Latitude: Latitude, LocalityID: LocalityID, Place: Place },
    //        async: false,
    //        success: function (response) {
    //          
    //        }
    //    })
    //}
    function UploadActivityFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID) {
        if (window.FormData !== undefined) {
            var extn = [];
            var fileUpload = $("#PollobjectFile").get(0);
            var files = fileUpload.files;
            //var Propertyid = fileUpload.attributes[3].nodeValue
            // Create FormData object
            var fileData = new FormData();
            var file_name = "";
            var FileSize = "";
            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
                extn.push(files[i].name.split('.')[1]);
                if (file_name == "") {
                    file_name = files[i].name;
                    FileSize = files[i].size;

                }
                else {
                    file_name = file_name + "," + files[i].name;
                    FileSize = FileSize + files[i].size;
                }
            }

            if (FileSize > 100000) {
                $("#filedownload_progress").modal("open");
            }
            FileSize = formatBytes(FileSize, 2);
            $(".FileProgressFileName").html(file_name);
            $(".FileProgressSize").html(FileSize);
            $(".FileProgress[progresstype='Loading']").removeClass("d-none");
            $(".FileProgress[progresstype='Complete']").addClass("d-none");
            $(".FileProgress[progresstype='Error']").addClass("d-none");

            if (files.length > 0) {
                if ($("#PollImages").attr("FileName") != files[0].name) {
                    $.ajax({
                        cache: false,
                        type: "POST",
                        //url: '/workplace/UploadFiles?FeedID=' + FeedID + '&type=0&ObjectSourceID=' + ObjectSourceID,
                        url: '/workplace/SendFileToFTP?FolderPath=' + FeedID ,
                        data: fileData,
                        processData: false,
                        contentType: false,
                        complete: function (response) {
                            response = JSON.parse(response.responseText);
                            $(".FileProgressInPerc").css({ "width": "100%" });
                            $(".FileProgressInPerc_").html("100%");


                            $(".FileProgress[progresstype='Loading']").addClass("d-none");
                            $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                            $(".FileProgress[progresstype='Error']").addClass("d-none");
                            $.each(response, function (i) {
                                var url = response[i].FileUrl;
                                var ImageFileLength = response[i].ImageFileLength;
                                var FeedObjectTypeID = response[i].FeedObjectTypeID;
                                FeedObjectTypeID = extn[i];
                                if (extn == "jpg" || extn == "jpeg" || extn == "png") {
                                    FeedObjectTypeID = "31";
                                }
                                else if (extn == "mp4" || extn == "mkv" || extn == "gif" || extn == "3gp" || extn == "wmv" || extn == "webm" || exten == "m4v") {
                                    FeedObjectTypeID = "31";
                                }
                                else if (extn == "xlsx" || extn == "xls" || extn == "doc" || extn == "docx" || extn == "ppt" || extn == "pptx" || extn == "txt" || extn == "pdf") {
                                    FeedObjectTypeID = "10";

                                }
                                else if (extn == "mp3" || exten == "m4a") {
                                    FeedObjectTypeID = "13";
                                }
                                crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, ObjectSourceID,"0.0","0","0");
                                UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
                                $.ajax({
                                    type: "GET",
                                    url: "/workplace/UpdatePollImageActivityTypeID",
                                    data: { FeedObjectTypeID: "17", ActivityImagePath: url.replace("https://cdn.grapevine.work/grapevine.work", ""), ActivityID: ActivityID, FeedID: FeedID },
                                    async: false,
                                    success: function () {

                                    }

                                })
                            })
                           
                            
                       
                            InsertFeelings(FeedID, MemberContactID, "0", "0", "") 
                            if ($("#backtohome").attr("from") == undefined || $("#backtohome").attr("from") == "iframe") {
                                if (FeedID != "") {
                                    if (FeedChannelID == $("#user_FeedChannelID").val()) {
                                        var backurl = urlParam("backpage");
                                        if (backurl.indexOf("~") != -1) {

                                            window.location.href = backurl.replace(/~/g, "&");


                                        }
                                        else {


                                            window.location.href = backurl.replace(/!/g, "&");


                                        }
                                    }
                                    else {
                                        var backurl = urlParam("backpage");
                                        if (backurl.indexOf("~") != -1) {

                                            window.location.href = backurl.replace(/~/g, "&");


                                        }
                                        
                                    }
                                }
                                else {

                                    window.location.href = "/Grapevine/Index.html";
                                }
                            }


                        }
                    });
                }
                else {
                    $("#PollPartial").hide();
                    //GetAllActivities();
                    if ($("#backtohome").attr("from") == undefined || $("#backtohome").attr("from") == "iframe") {
                        var backurl = urlParam("backpage");
                        if (backurl.indexOf("~") != -1) {
                            if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                                window.location.href = backurl.replace(/~/g, "&") + "&CheckInFlag=0&FeedID=" + FeedID;
                            }
                            else {
                                window.location.href = backurl.replace(/~/g, "&") + "?CheckInFlag=0&FeedID=" + FeedID;
                            }



                        }
                        else {

                            if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                                window.location.href = backurl.replace(/!/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }
                            else {
                                window.location.href = backurl.replace(/!/g, "&") + "?CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }



                        }
                    }
                }
            } else {
                $("#PollPartial").hide();
                //GetAllActivities();
                if ($("#backtohome").attr("from") == undefined || $("#backtohome").attr("from") == "iframe") {
                    var backurl = urlParam("backpage");
                    if (backurl.indexOf("~") != -1) {
                        if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                            window.location.href = backurl.replace(/~/g, "&") + "&CheckInFlag=0&FeedID=" + FeedID;
                        }
                        else {
                            window.location.href = backurl.replace(/~/g, "&") + "?CheckInFlag=0&FeedID=" + FeedID;
                        }



                    }
                    else {

                        if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                            window.location.href = backurl.replace(/!/g, "&") + "&CheckInFlag=0&FeedID=" + FeedID;
                        }
                        else {
                            window.location.href = backurl.replace(/!/g, "&") + "?CheckInFlag=0&FeedID=" + FeedID;
                        }



                    }
                }
            }
        }
    }

    function UploadActivityEventFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID, CheckInFlag) {
        if (window.FormData !== undefined) {
            var extn = [];
            var fileUpload = $("#EventFiles").get(0);
            var files = fileUpload.files;
            //var Propertyid = fileUpload.attributes[3].nodeValue
            // Create FormData object
            var fileData = new FormData();
            var file_name = "";
            var FileSize = "";
            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
                extn.push(files[i].name.split('.')[1]);
                if (file_name == "") {
                    file_name = files[i].name;
                    FileSize = files[i].size;

                }
                else {
                    file_name = file_name + "," + files[i].name;
                    FileSize = FileSize + files[i].size;
                }
            }
            if (FileSize > 100000) {
                $("#filedownload_progress").modal("open");
            }
            FileSize = formatBytes(FileSize, 2);
            $(".FileProgressFileName").html(file_name);
            $(".FileProgressSize").html(FileSize);
            $(".FileProgress[progresstype='Loading']").removeClass("d-none");
            $(".FileProgress[progresstype='Complete']").addClass("d-none");
            $(".FileProgress[progresstype='Error']").addClass("d-none");
            if (files.length > 0) {
                if ($("#EventImage").attr("FileName") != files[0].name) {
                    $.ajax({
                        cache: false,
                        type: "POST",
                        url: '/workplace/SendFileToFTP?FolderPath=' + FeedID ,
                        data: fileData,
                        processData: false,
                        contentType: false,
                        complete: function (response) {
                            response = JSON.parse(response.responseText);
                            $(".FileProgressInPerc").css({ "width": "100%" });
                            $(".FileProgressInPerc_").html("100%");


                            $(".FileProgress[progresstype='Loading']").addClass("d-none");
                            $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                            $(".FileProgress[progresstype='Error']").addClass("d-none");
                            $.each(response, function (i) {
                                var url = response[i].FileUrl;
                                var ImageFileLength = response[i].ImageFileLength;
                                var FeedObjectTypeID = response[i].FeedObjectTypeID;
                                FeedObjectTypeID = extn[i];
                                if (extn == "jpg" || extn == "jpeg" || extn == "png") {
                                    FeedObjectTypeID = "31";
                                }
                                else if (extn == "mp4" || extn == "mkv" || extn == "gif" || extn == "3gp" || extn == "wmv" || extn == "webm" || exten == "m4v") {
                                    FeedObjectTypeID = "31";
                                }
                                else if (extn == "xlsx" || extn == "xls" || extn == "doc" || extn == "docx" || extn == "ppt" || extn == "pptx" || extn == "txt" || extn == "pdf") {
                                    FeedObjectTypeID = "10";

                                }
                                else if (extn == "mp3" || exten == "m4a") {
                                    FeedObjectTypeID = "13";
                                }
                                crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, ObjectSourceID, "0.0", "0", "0");
                                UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
                                $.ajax({
                                    type: "GET",
                                    url: "/workplace/UpdatePollImageActivityTypeID",
                                    data: { FeedObjectTypeID: "18", ActivityImagePath: url.replace("https://cdn.grapevine.work/grapevine.work", ""), ActivityID: ActivityID, FeedID: FeedID },
                                    async: false,
                                    success: function () {
                                        $(".pageloader").removeClass("showloader");
                                        M.toast({ html: "Event created successfully." }, 1000);
                                    }

                                })
                            });
                            //InsertFeelings(FeedID, "");
                            $("#event_create_tab_create_now").modal("close");
                            //GetAllActivities();
                            if ($("#backtohome").attr("from") == undefined || $("#backtohome").attr("from") == "iframe") {
                                var backurl = urlParam("backpage");
                                if (backurl.indexOf("~") != -1) {
                                    if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                                        window.location.href = backurl.replace(/~/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                                    }
                                    else {
                                        window.location.href = backurl.replace(/~/g, "&") + "?CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                                    }



                                }
                                else {

                                    if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                                        window.location.href = backurl.replace(/!/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                                    }
                                    else {
                                        window.location.href = backurl.replace(/!/g, "&") + "?CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                                    }



                                }
                            }
                        }
                    });
                }
                else {
                    $("#event_create_tab_create_now").modal("close");
                    //GetAllActivities();
                    if ($("#backtohome").attr("from") == undefined || $("#backtohome").attr("from") == "iframe") {
                        var backurl = urlParam("backpage");
                        if (backurl.indexOf("~") != -1) {
                            if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                                window.location.href = backurl.replace(/~/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }
                            else {
                                window.location.href = backurl.replace(/~/g, "&") + "?CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }



                        }
                        else {

                            if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                                window.location.href = backurl.replace(/!/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }
                            else {
                                window.location.href = backurl.replace(/!/g, "&") + "?CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                            }



                        }
                    }
                }
            } else {
                $("#event_create_tab_create_now").modal("close");
                //GetAllActivities();
                if ($("#backtohome").attr("from") == undefined || $("#backtohome").attr("from") == "iframe") {
                    var backurl = urlParam("backpage");
                    if (backurl.indexOf("~") != -1) {
                        if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                            window.location.href = backurl.replace(/~/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                        }
                        else {
                            window.location.href = backurl.replace(/~/g, "&") + "?CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                        }



                    }
                    else {

                        if (backurl.replace(/!/g, "&").indexOf("?") != -1) {
                            window.location.href = backurl.replace(/!/g, "&") + "&CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                        }
                        else {
                            window.location.href = backurl.replace(/!/g, "&") + "?CheckInFlag=" + CheckInFlag + "&FeedID=" + FeedID;
                        }



                    }
                }
            }
            
        }
    }


    $(document).on("click", ".OpenLocation", function () {
        $("#checkin").modal("open");
    })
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
    //----File Upload---//

    $(document).on("change", "#getPicTabDocfile", function () {
        resizePhotos(this).then((response) => {
            var fileUpload = $("#getPicTabDocfile").get(0);
            var files = fileUpload.files;
            var FileName = files[0].name;
            $("#DocFileName").html(FileName);
            $(".enable-valid-me").addClass("enable-valid-enable");

            var FeedChannelID = urlParam("FeedChannelID");
            if (FeedChannelID == "0") {
                FeedChannelID = $("#user_FeedChannelID").val();
            }
            if (window.FormData !== undefined) {
                // $(".pageloader").addClass("showloader");

                fileUpload = $("#getPicTabDocfile").get(0);


                var files = fileUpload.files;

                //var Propertyid = fileUpload.attributes[3].nodeValue
                // Create FormData object
                var fileData = new FormData();
                var file_name = "";
                var FileSize = "";
                // Looping over all files and add it to FormData object
                for (var i = 0; i < files.length; i++) {
                    fileData.append(files[i].name, files[i]);
                    //alert(files[i].type);
                    var extension = files[i].name.substr((files[i].name.lastIndexOf('.') + 1));

                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;

                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                }
                if (FileSize > 100000) {
                    $("#filedownload_progress").modal("open");
                }
                FileSize = formatBytes(FileSize, 2);
                $(".FileProgressFileName").html(file_name);
                $(".FileProgressSize").html(FileSize);
                $(".FileProgress[progresstype='Loading']").removeClass("d-none");
                $(".FileProgress[progresstype='Complete']").addClass("d-none");
                $(".FileProgress[progresstype='Error']").addClass("d-none");
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedChannelID,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;

                            UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, "0.0");
                        });
                        $("#FilesBeforePost").html("");
                        GetTempFileOfUser(FeedChannelID);
                        //alert("FileUploaded");
                        $(".FileProgressInPerc").css({ "width": "100%" });
                        $(".FileProgressInPerc_").html("100%");


                        $(".FileProgress[progresstype='Loading']").addClass("d-none");
                        $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                        $(".FileProgress[progresstype='Error']").addClass("d-none");
                        //$("#filedownload_progress").modal("open");


                        //GetTempFileOfUser(FeedChannelID);
                        $(".pageloader").removeClass("showloader");
                        // GetAllMessages(FeedChannelID, "0", "1", "");

                        //if (backurl.indexOf("~") != -1) {
                        //    window.location.href = backurl.replace(/~/g, "&");
                        //}
                        //else {
                        //    window.location.href = backurl.replace("!");
                        //}
                    }
                });
            }

        });

    })
   
    //----File Upload---//


    $(document).on("click", ".poll_call_click", function () {
        //var d = new window.Date();
        var currentdate = new window.Date();
        //var datetime = "Now: " + currentdate.getDate() + "/"
        //       + (currentdate.getMonth() + 1) + "/"
        //       + currentdate.getFullYear() + " @ "
        //       + currentdate.getHours() + ":"
        //       + currentdate.getMinutes() + ":"
        //       + currentdate.getSeconds();
        var Month = currentdate.getMonth();
        Month = month[Month];
        var Date = currentdate.getDate();
        var EndDate = Date + 3;
        if (Date < 10) {
            Date = "0" + Date;
        }
        if (EndDate < 10) {
            EndDate = "0" + EndDate;
        }
        
        var year = currentdate.getFullYear();

        var StartDate = Month + " " + Date + ", " + year;
        var EndDate = Month + " " + EndDate + ", " + year;

       
        //document.write(StartDate);
        CreatePollPartial();
        $("#ActivityStartDate").val(StartDate);
        $("#ActivityEndDate").val(EndDate);
        $("#ActivityStartTime").val("12:00 AM");
        $("#ActivityEndTime").val("12:00 AM");
    });

    $(document).on("click", ".OpenURL", function () {
        var url = $(this).attr("url");
        window.location.href = url + "?backpage=" + window.location.href.replace(/&/g, "!");
    })

    

    function CreateEventPartial() {
        $.ajax({
            type: "GET",
            url: "/workplace/CreateEventPartial",
            data: {},
            async: false,
            success: function (response) {
                GetMyFriends();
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
                $("#CreatePoll").parent().addClass("hide");
            }
        })
    }
    
  
   
    $scope.SetHashtags = function () {
        var Value = this.x.HashTag;
        var Comment = $(".SearchhashTags").val();
        if (Comment.trim() == "#") {
            $(".SearchhashTags").val(Value);
        }
        else {
            $(".SearchhashTags").val(Comment.substring(0,Comment.length-1) + " " + Value);
        }

    }


    $(document).on("click", ".SaveEventAsDraft", function () {
        var count = 0;
        var EventImage=$("#EventImage").attr("src");
        var EventName=$("#EventName").val();
        var fileUpload = $("#EventFiles").get(0);
        var files = fileUpload.files;
        if (files.length > 0) {
            count = 1;
        }
        if (EventImage != "https://www.pngitem.com/pimgs/m/344-3442039_blank-white-image-50-kb-hd-png-download.png" && EventImage != "") {
            count = 1;
        }
        if (EventName.trim() != "") {
            count = 1;
        }
        var EventStartDate = $("#EventStartDate").val();
        if (EventStartDate != "" && EventStartDate!="Today") {
            count = 1;
        }
        var EventEndDate = $("#EventEndDate").val();
        if (EventEndDate != "") {
            count = 1;
        }
        var EventLocation = $("#EventLocation").val();
        if (EventLocation != "") {
            count = 1;
        }
        var EventDescription = $("#EventDescription").val();
        if (EventDescription != "") {
            count = 1;
        }
        var TicketLink = $("#TicketLink").val();
        if (TicketLink != "") {
            count = 1;
        }
        var SelectedCoHosts = $("#SelectedCoHosts").val();
        if (SelectedCoHosts != "") {
            count = 1;
        }
        if (count == 1) {
            $("#discardpostingpost").modal("open");
            $("#SaveAsDraft").attr("SavePost", "Event");
            $("#backtohome").attr("SavePost", "Event");
        }
        else
        {
            $("#event_create_tab_create_now").modal("close");
            $("#SaveAsDraft").removeAttr("SavePost");
            $("#backtohome").removeAttr("SavePost");
        }

    });

    $(document).on("click", "#discardpostingpostfromback", function () {
        if ($("#Post_Feed").hasClass("enable-valid-enable")) {
            $("#discardpostingpost").modal("open");
        }
    });


    $(document).on("click", ".DeleteFeed", function () {
        var FeedID = $(this).attr("FeedID");
        if ($(".PostPhoto").length >0) {
            $(".PostPhoto").each(function () {
                var FeedID1 = $(this).attr("FeedID");
                var ObjectID = $(this).attr("ObjectID");
                Deletecrm_FeedObjects(FeedID1, ObjectID);
            });
            
            
        }
        
        if (FeedID != "0") {
            $.ajax({
                type: "GET",
                url: "/workplace/DeletePost",
                data: { FeedID: FeedID, DeleteMode: "0" },
                async: false,
                success: function (response) {
                }
            });
        }
        var ContactID = $("#customer_applicant").val();
        if (urlParam("Page") == "Group") {
            GetAllFeedsDetailsForJson("0", "0", "", "0", "1", urlParam("FeedChannelID"));
        }
        else {
            GetAllFeedsDetailsForJson("0", "0", ContactID, "0", "1", "0");
        }
        var FeedChannelID = urlParam("FeedChannelID");
        if (urlParam("Page") == "Profile") {            
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        if (!FeedID) {
            FeedID = "0";
        }
        GoBacktoPage(FeedChannelID, FeedID);
        //if($("#postdraft").hasClass("open"))
        //{
        //    $("#postdraft").modal("close");
        //}
    });
    function formatBytes(bytes, decimals) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
    $(document).on("click", ".GetAllAudioFeeds", function () {

        GetAllSpinVideosJson("0", "13", "", "0", "1", "");
    });
    $scope.GetAudioDetail = function () {
        $scope.SingleAudio = this.x;
    }
    $(document).on("click", ".UploadTrimmedVideo", function () {
        $("#previewscreen").modal("close");
    })
    function GetAllSpinVideosJson(FeedChannelID, ObjectTypeID, ContactID, SearchID, PageNo, SearchString, GetType) {

        var LoginFeedChannelID = $("#user_FeedChannelID").val();
  

        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=" + SearchID + "&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() + "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=" + FeedChannelID + "&ContactID=" + ContactID + "&ActivityID=0&FeedBy=&PageNo=" + PageNo + "&FeedID=0&SearchString=" + SearchString + "&ParticipantTypeID=0&ObjectTypeID=" + ObjectTypeID + "&Isposted=1&ExcludeContactID=&DateUpto=0&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
           
                if (PageNo == "1" && SearchString == "") {
                    $scope.AllSpinAudio = response.data;
                }
                else {
                    $scope.AllSpinAudio._AllFeeds = $scope.AllSpinAudio._AllFeeds.concat(response.data._AllFeeds);
                    $scope.AllSpinAudio.PageNo = PageNo;
                }
                if (SearchString != "") {
                    $scope.AllSpinSearchedAudio = response.data;
                }
                //$(".AllSpinAudio").prev().addClass("hide-im");
           

        });
    }
});