
var Is_pageLoaded = false;
function pageLoaded() {
    Is_pageLoaded = true;
}

var cipherKey = "pubnubrealtimecommunicationplatf";
var cipherKey1 = "pubnubrealtimecommunicationplatf1";
var ListingIDSlider = "";
var onlinechatclass = "border4pxinherit text-lighten-2 z-depth-1 green-text";
var ChatMessageChannel = "";
var FeedChannelcolor = "";
var MemberApprovedBy = "";
var MemberApproval = "";
var NewUserContactID = "";
var PagesJoining = "";
var feedby = "";
var FeedApproval = "";
var PlaceID = "";
var PostTopics = "";
var Visible = "";
var WatchParty = "";
var WatchPartyBy = "";
var MembershipAge = "";
var AutoJoinMemberFriends = "";
var AutoJoinExistingFacebookMembers = "";
var AutoJoinLocation = "";
var CommunityGroupID = "";
var LocationFeedID = "";
var AutoJoinGrapevineMembers = "";
var NotificationPurposeID = "";
var FeedChannelNotificationScopeID = "";
var EditInfo = "";
var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var full_month = ["January", "Feburary", "March",
"April", "May", "June",
"July", "August", "September",
"October", "November", "December"];
Date.prototype.toShortFormat = function () {
var day = this.getDate();
var month_index = this.getMonth();
var year = this.getFullYear();
return day + "-" + month[month_index] + "-" + year;
}
Date.prototype.addDays = function(days) {
var date = new Date(this.valueOf());
date.setDate(date.getDate() + days);
return date;
}
function formatAMPM(date) {
var hours = date.getHours();
var minutes = date.getMinutes();
var ampm = hours >= 12 ? 'pm' : 'am';
hours = hours % 12;
hours = hours ? hours : 12; 
minutes = minutes < 10 ? '0' + minutes : minutes;
var strTime = hours + ':' + minutes + ' ' + ampm;
return strTime;
}
var today = new Date();

var pubnub_FeedChannelID = "";
var pubnub = "";
var input = "";
var box = "";
var globalChannel = "";
var ftpChannel = "";
var SpinChannel = "";
var app = angular.module("Index", ['angular.filter','d-FileUpload']).config([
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
 
app.controller("GroupChannel", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    $scope.LoginUserImage = $("#user_image").val();
    $scope.colorpickercode = ["red", "green", "orange", "blue"]
    $scope.LoginInfo = {};
    $scope.CollectionFeedChannelID = "0";
    $scope.CollectionMode = "Index";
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
    $scope.isMobile = (!isMobile.any()) ? false : true;
    function MusicPage_Partial(Mode) {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/MusicPage_Partial",
            async: true,
            success: function (response) {
                IS_MusicPage_Partial = true;
                var result = $compile(response)($scope);
                $("#MusicPartialDiv").html(result);


                setTimeout(function () {
                    basicModal($("#MusicPartialDiv").find(".modal"));
                    setTimeout(muiscwindow(), 100)
                    if (urlParam("From") == "MusicIndex") {
                        setTimeout(function () {
                            $("#musicplayer").modal("open");
                        }, 500)
                    }
                    //else if (Mode=="Icon") {
                    //    $("#musicplayer").modal("open");
                    //}
                }, 1000);

            }
        });
    }
    $scope.BindMusicPartial = function (Mode) {
        if ($("#MusicPartialDiv").html().trim() == "") {
            MusicPage_Partial(Mode);
        }
    }
    //CheckPath("25", "940963", "https://cdn.grapevine.work/grapevine.work/25/25_VID-21102021_11_17_45.mp4");
    //function CheckPath(FeedChannelID, FeedID, Path) {
    //    var VideoFeedObjectFilePath = Path.replace(FeedChannelID, FeedID);
    //    $.ajax({
    //        type: "GET",
    //        url: "/workplace/CheckPath",
    //        data: { FeedChannelID: FeedChannelID, FeedID: FeedID, Path: Path},
    //        async: false,
    //        success: function (response) {

    //        }
    //    })
    //}

    function GetGroupEntityCountPartial() {
        $.ajax({
            type: "GET",
            url: "/workplace/GetGroupEntityCountPartial",
            data: {},
            async: true,
            success: function (response) {
                response = $compile(response)($scope);
                $("#GetGroupBusinessCount").html(response);
                GetGroupEntityCountjson("0", "0");
                setTimeout(function () {
                    GrouptabsScroll();
                }, 100)
            }
        })
    }
    var IsCreateGrapevinePage=false;
    function CreateGrapevinePage() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/CreateGrapevinePage",
            data: {},
            async: false,
            success: function (response) {
                IsCreateGrapevinePage=true;
                response = $compile(response)($scope);
                $("#CreateGrapevinePage").html(response);
                setTimeout(function () {
                    //basicModal($("#CreateGrapevinePage").find(".modal"));
                }, 1000);
            }
        });
    }
    var IsActivityPagePopUps = false;
    function ActivityPagePopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/ActivityPagePopUps",
            data: {},
            async: false,
            success: function (response) {
                IsActivityPagePopUps = true;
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
    var isPopupLoaded = false;
    var IsFeedPopupLoaded = false;
    function FeedPopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/FeedPopUps",
            data: {},
            success: function (response) {
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);
                var Length = $("#feedrefresh").find(".modal").length;
                $("#feedrefresh").find(".modal").each(function (i) {
                    //$(this).modal();
                    basicModal($(this));
                    if (i == Length - 1) {
                        IsFeedPopupLoaded = true;
                    }
                });
                $("#commentwithpost").find(".comment_userpic").attr("src", $scope.LoginInfo.loginInfo[0].image);
                ReturnPartial("_WatchVideos");
                scroll_feedpost("#feedpostwithphoto");
                //DomFn();
            }
        });
    }
    var IsStoryPartialLoaded = false;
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
                if (PageName == "_CreateStoryPartial") {
                    IsStoryPartialLoaded = true;
                }
            }
        });
    }

    //function CRMReturnPartial(PageName) {
    //    $.ajax({
    //        type: "GET",
    //        url: "/OxyzenCRM/ReturnPartial",
    //        data: { PageName: PageName },
    //        //async: false,
    //        success: function (response) {
    //            var result = $compile(response)($scope);
    //            $(".AppendPartial[PageName='" + PageName + "']").html(result);
    //            $(".AppendPartial[PageName='" + PageName + "']").find(".modal").each(function () {
    //                $(this).modal();
    //            });
                
    //        }
    //    });
    //}
    function PagetabAllPopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/PagetabAllPopUps",
            async: false,
            success: function (response) {
                Is_LoadPagetabAllPopUps = true;
                response = $compile(response)($scope);
                $("#PagetabAllPopUps").html(response);
                //basicModal($("#PagetabAllPopUps").find(".modal"));
                setTimeout(function () {
                    isPopupLoaded = true;
                }, 3000);
            }
        });
    }
    var IS_LoadedVendorSettingPops = false;
    function VendorSettingPops() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/VendorSettingPops",
            async: false,
            success: function (response) {
                IS_LoadedVendorSettingPops = true;
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);
                setTimeout(function () {
                    //basicModal($("#feedrefresh").find(".modal"));
                }, 500);
            }
        });
    }
    function StockItemVarriantPops() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/StockItemVarriantPops",
            success: function (response) {
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);

            }
        });
    }
    function NearByPlacePopup() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/NearByPlacePopup",
            success: function (response) {
                response = $compile(response)($scope);
                $("#NearByPlacePopup").append(response);
                setTimeout(function () {
                    //basicModal($("#NearByPlacePopup").find(".modal"));
                }, 500);
            }
        });
    }
    var Is_GroupTabPopUps = false;
    function GroupTabPopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/GroupTabPopUps",
            //async: false,
            success: function (response) {
                Is_GroupTabPopUps = true;
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);
                setTimeout(function () {
                    basicModal($("#feedrefresh").find(".modal"));
                }, 500);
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
    function SavedItems() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/SavedItems",
            success: function (response) {
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);
            }
        });
    }
    function LifeEvents() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/LifeEvents",
            success: function (response) {
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);
            }
        });
    }
    function IndexPrefrences() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/IndexPrefrences",
            success: function (response) {
                response = $compile(response)($scope);
                $("#index_menu").append(response);
            }
        });
    }
    function ChannelPartial() {
        $.ajax({
            type: "GET",
            url: "/Workplace/ChannelsPartial",
            success: function (response) {
                response = $compile(response)($scope);
                $("#ChannelsSection").append(response);
                setTimeout(function () {
                    //basicModal($("#ChannelsSection").find(".modal"));
                }, 500);
            }
        });
    }

    var Is_LoadPagetabAllPopUps = false;
    var IS_MusicPage_Partial = false;

    function AllChannelsPartial() {
        $.ajax({
            type: "GET",
            url: "/workplace/AllChannelsPartial",
            //async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#AllChannels").html(result);
            }
        });
    }
    function LoadAllPartials() {

        GetAllLikeType();
        Showgenderandorientation();

        setTimeout(function run() {
            if (LoginInfo == 1) {
                if (urlParam("From") == "MusicIndex") {
                    MusicPage_Partial();
                }
                GetGroupEntityCountPartial();
                AllChannelsPartial();
                NearByPlacePopup();
                ReturnPartial("_CreateStoryPartial");
                ReturnPartial("_UserSettings");
                ReturnPartial("_AddressPage");
                ReturnPartial("_Channels");
                //CRMReturnPartial("_LeadIndexPartialWithCtrl");
                ReturnPartial("_Collection");
                FeedPopUps();
                StockItemVarriantPops();
                GroupTabPopUps();
                FileProgressBar();
                LifeEvents();
                IndexPrefrences();
                ChannelPartial();
                ReturnPartial("_PaymentSections");
                
              }
            else {
                setTimeout(run, 500);
            }
        }, 5000);
    }
    
    $scope.GetUserSavedPreferencesJson = function () {
        $http.get("/workplace/GetUserSavedPreferencesJson").then(function (response) {
            $scope.UserSavedPreferences = response.data;
            GetAllFeedsSearch("", "HomePage", $scope.UserSavedPreferences.FeedByDescription);
            var EntityFeedChannelID = $scope.UserSavedPreferences.LastUsedEntityFeedChannelID;
            $("#LastUsedEntityFeedChannelID").val(EntityFeedChannelID);
            $.ajax({
                url: "/workplace/crm_feed_Get_FeedChannel_Details",
                type: 'GET',
                data: { EntityFeedChannelID: EntityFeedChannelID },
                async: true,
                success: function (response) {
                    if (response != undefined && response.length > 0) {
                        $(".WorkteamCompanyPageID").html(response[0].Title);
                        $(".WorkteamCompanyPageID").attr("FeedChannel_ID", EntityFeedChannelID);
                        $(".BindWorkteamMember").attr("FeedChannel_ID", EntityFeedChannelID);
                        $(".WorkteamCompanyPageLogo").attr("src", response[0].Logo);
                    }
                }
            });

        })
    }


    

    $scope.GetUserSavedPreferencesJson();
    $scope.GetLoginInfo = function () {
        $.ajax({
            type: "GET",
            url: "/workplace/GetLoginInfo",
            data: {},
            async: false,
            success: function (response) {
                LoginInfo = 1;
                $scope.LoginInfo = response;
                if ($scope.LoginInfo.loginInfo.length > 0) {
                    $("#user_FeedChannelID").val($scope.LoginInfo.loginInfo[0].FeedChannelID);
                    $("#Latitude").val($scope.LoginInfo.loginInfo[0].Latitude);
                    $("#Longitude").val($scope.LoginInfo.loginInfo[0].Longitude);
                    $("#user_address").val($scope.LoginInfo.loginInfo[0].Address);
                    $("#user_name").val($scope.LoginInfo.loginInfo[0].name);
                    $("#user_image").val($scope.LoginInfo.loginInfo[0].image);
                    $("#User_DeviceID").val($scope.LoginInfo.loginInfo[0].DeviceID);
                    $("#user_mobile").val($scope.LoginInfo.loginInfo[0].mobile);
                    $("#user_email").val($scope.LoginInfo.loginInfo[0].email);
                    $("#User_gender").val($scope.LoginInfo.loginInfo[0].gender);
                    $("#GoogleApiKey").val($scope.LoginInfo.loginInfo[0].GoogleApiKey);
                    $("#customer_applicant").val($scope.LoginInfo.loginInfo[0].ContactID);
                    $rootScope.CDN_PATH = $scope.LoginInfo.loginInfo[0].CDN_ROOT_PATH;
                    $rootScope.ffmpegpath = $scope.LoginInfo.loginInfo[0].ffmpegpath;
                    var AndroidDeviceTokens = $scope.LoginInfo.loginInfo[0].DeviceID;
                    var AppleDeviceTokens = $scope.LoginInfo.loginInfo[0].AppleDeviceTokens;
                    var Latitude = $scope.LoginInfo.loginInfo[0].Latitude;
                    var Longitude = $scope.LoginInfo.loginInfo[0].Longitude;
                    var obj = {
                        "App_Name": "Grapevine", "Key_Set_Name": "Grapevine", "Publish_Key": "Pub-1",
                        "Subscribe_Key": "Sub-1", "Secret_Key": "Secret-1", "UUID": $scope.LoginInfo.loginInfo[0].FeedChannelID,
                        "AndroidDeviceTokens": AndroidDeviceTokens, "AppleDeviceTokens": AppleDeviceTokens,
                        "Purpose": "General"
                        //, "Latitude": Latitude, "Longitude": Longitude
                    };
                    pubnub.connect(obj);
                }
                

            }
        });

    }

    $scope.GetBirthdayList = function (tabfor) {
        if (tabfor == "Birthdays") {
            var PageID="1";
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
    

    function GetBirthdaysList(Type,PageID) {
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

    function GetContactDetails(ContactID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetContactDetails",
            data: { ContactID: ContactID },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    function GetTime() {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetTime",
            data: {},
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    //$rootScope.ContactLists = [];
    function initializepubnub() {
        pubnub = new grapevine_io();
        //pubnub = new PubNub({
        //publishKey: 'pub-c-08e3ac34-7c3e-46ea-be2e-ae7b94b2ac1d',
        //subscribeKey: 'sub-c-d582c810-2da1-11ea-9e12-76e5f2bf83fc',
        //uuid: $("#user_FeedChannelID").val(),
        ////cipherKey: cipherKey,
        ////ssl: true,
        //}); // Your PubNub keys here. Get them from https://dashboard.pubnub.com.
        globalChannel = 'grapevine-channel';
        ftpChannel = "ftp." + $("#user_FeedChannelID").val();
        //SpinChannel = "SPIN-" + $("#user_FeedChannelID").val();
        box = document.getElementById("box"), input = document.getElementById("TextMessage"), channel = 'grapevine';
        setTimeout(function run() {
            if (pubnub.isConnected) {
                ftpChannel = "ftp." + $("#user_FeedChannelID").val();
                //      SpinChannel = "SPIN-" + $("#user_FeedChannelID").val();
                pubnub.subscribe({
                    channels: [globalChannel, ftpChannel
                        //, SpinChannel
                    ],
                    withPresence: true
                });
                pubnub.addPushNotificationsOnChannels({
                    channels: [globalChannel],
                })
            }
            else {
                setTimeout(run, 100);
            }
        }, 100)

        typingIndicator = document.getElementById("typing-indicator"),
            typingUserId = document.getElementById("typing-user-id");
        chatMessageChannel = 'chat-signals-example',
            timeoutCache = 0,
            isTyping = false,
            isTypingChannel = 'is-typing';
        let hideTypingIndicator = () => {
            isTyping = false;
            $("#typingstatus").hide();
            var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
            var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
            var User_FeedChannelID = $("#user_FeedChannelID").val();
            var pubnubchannel = "";
            if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
            }
            else {
                pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
            }
            if (ParticipantTypeID != "1") {
                pubnubchannel = FeedChannelID;
            }
            var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
            if (isBlocked == 0) {
                getOnlineStatus(pubnubchannel, FeedChannelID);
            }
        };
        pubnub.addListener({
            connected: function () {

                console.log("connected from index js");
            },
            message: function (m) {
                var User_FeedChannelID = $("#user_FeedChannelID").val();
                var isForMe = false;
                //M.toast({ html: m.publisher + "-" + User_FeedChannelID + "-" + m.message }, 1000);
                //$("#ChatMsgContactsdiv").html(m.publisher + "-" + User_FeedChannelID + "-" + m.message);
                //if (m.message.indexOf("#Contact") > -1 && m.publisher == User_FeedChannelID) {
                //    var obj = JSON.parse(m.message.replace("#Contact-", ""));
                //    AppendContacts(obj);
                //    //M.toast({ html: m.message.replace("#Contact-", "") }, 1000);
                //    //if (!$scope.ContactLists) {
                //        //$scope.ContactLists.push(obj)
                //    //}
                //    //else if ($scope.ContactLists.length > 0) {
                //    //    $scope.ContactLists.push(obj);
                //    //}
                        
                //    return false;
                //}
                var currentTime = GetTime();
                pubnub_FeedChannelID = m.channel.split(".");
                var UserFeedChannelID = "";
                
                $.each(pubnub_FeedChannelID, function (i) {
                    if (User_FeedChannelID == pubnub_FeedChannelID[i]) {
                        isForMe = true;
                    }
                });
                var FeedChannelID2 = "";
                var following = false;
                if (m.channel.indexOf(".") == -1) {
                    FeedChannelID2 = m.channel;
                    following = GetFollowingGroupStatus(m.channel) > 0;
                }
                else {
                    var Channel = m.channel.split(".");
                    var index = Channel.findIndex(x => x == User_FeedChannelID);
                    if (index == 1) {
                        FeedChannelID2 = Channel[index - 1];
                    }
                    else if (index != -1) {
                        FeedChannelID2 = Channel[index + 1];
                    }
                    following = Channel.findIndex(x => x == User_FeedChannelID) > -1;
                }
                var IsBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID2);
                if (following && (m.publisher == User_FeedChannelID || IsBlocked == 0)) {
                    if (!$("#grapevine_videocall").hasClass("open")) {
                        if (m.channel != "global-channel" && m.channel.indexOf("$webRTC") == -1 && m.channel.indexOf("LV.") == -1) {
                            hideTypingIndicator();
                            if (m.message.indexOf("~") != -1) {
                                var FeedID = m.message.split("~");
                                var msg = FeedID[1];
                                var Reply = "";
                                var MessageLiked = "";
                                if (FeedID.length == 3) {
                                    Reply = "Reply";
                                }
                                FeedID = FeedID[0];
                                if (msg == undefined) {
                                    msg = FeedID[0];
                                }
                                msg = htmlForTextWithEmbeddedNewlines(msg);
                                var ContactID = $("#SendMessage").attr("sendToFeedChannelGroupID");
                                if (msg != undefined && msg != "Forward" && msg != "Video Recording" && msg != "Current Location" && msg != "Location" && msg != "Contact" && msg != "Document" && msg != "Audio" && msg != "images" && msg != "Record Audio" && msg != "Message Liked") {
                                    var groupFeedChannelID = "";
                                    var FeedChannelID = "";
                                    var group_user_detail = '';
                                    var UserDetail = GetUserName(m.publisher);
                                    if (m.channel.indexOf(".") != -1) {
                                        var channels = m.channel.split(".");
                                        var index = channels.findIndex(x => x == User_FeedChannelID);
                                        if (index == 1) {
                                            FeedChannelID = channels[index - 1];
                                        }
                                        else {
                                            FeedChannelID = channels[index + 1];
                                        }
                                        group_user_detail = "";
                                    }
                                    else {
                                        FeedChannelID = m.channel;
                                        isFollowing = GetFollowingGroupStatus(FeedChannelID);
                                        group_user_detail = ' <div class="d-flex alignv f14px mb8px">' +
                                            '<span class="red-text fg1">' + UserDetail.full_name.trim() + '</span>' +
                                            '<a href="tel:' + UserDetail.mobile.trim() + '" target="noaction" class="c_light_black mr8px">~ <span>' + UserDetail.mobile.trim() + '</span></a>' +
                                            ' </div>';
                                    }
                                    if (Reply == "Reply") {
                                        GetAllMessages(FeedChannelID, "0", "1", "", "0", "0", Reply);
                                        return;
                                    }
                                    var GroupDetail = GetUserName(FeedChannelID);
                                    if (m.publisher == User_FeedChannelID) {
                                        if ($(".comp_msg[id='msgref_" + FeedID + "']").length > 0) {
                                            GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
                                        }
                                        else {
                                            $("#AllMessages").append('<div class="comp_msg" id="msgref_' + FeedID + '"><div class="mymsg right-align">' +
                                                '<div class="sender msg emojibox" reactfrom="Messages" CommentID="0" FeedID="' + FeedID + '" reaction="no_reaction"> ' +
                                                group_user_detail +
                                                '<div class="" feedid="' + FeedID + '">' +
                                                '<div class="chat_mymsg" feedbycontact_name="' + UserDetail.full_name.trim() + '" feedbyfeedchannelid="' + User_FeedChannelID + '" feedid=' + FeedID + '>' +
                                                msg
                                                + '</div>' +
                                                '<div class="msg_status" feedid="' + FeedID + '">' +
                                                '<span starmsg="0" class="fa fa-star d-none-im"></span>' +
                                                '<span>' + currentTime + ' </span>' +
                                                '<span msgstatus="delivered"></span>' +
                                                '</div>' +
                                                '</div>' +
                                                '</div></div></div>');
                                        }

                                        if ($(".MessageThroughNoti[ChannelName='" + m.channel + "']").length > 0) {
                                            $(".MessageThroughNoti[ChannelName='" + m.channel + "']").append("<div class='d-flex alignv padding5px10px gotofeedsgroup'FeedID='" + FeedID + "' type='Feed' ParticipantTypeID='" + UserDetail.ParticipantTypeID + "' FeedChannelBanner='" + UserDetail.Cover_Photo + "' FeedChannelID='" + UserDetail.FeedChannelID + "' feedchannellogo='" + UserDetail.Profile_Pic + "' feedchanneltitle='" + UserDetail.full_name.trim() + "' feedchannelgroupid='" + UserDetail.ContactID + "'>" +
                                                "<img src='" + UserDetail.Profile_Pic + "' alt_firstleter='" + UserDetail.full_name.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
                                                "<div class='fg1'>" +
                                                " <div class='bold f13px black-text'>" + UserDetail.full_name + "</div>" +
                                                "<div class='bold f12px grey-text'>" + msg + "</div>" +
                                                " </div>" +
                                                "</div>");

                                        }
                                    }
                                    else {
                                        $("#AllMessages").append('<div class="comp_msg" id="msgref_' + FeedID + '"><div class="mymsg left-align"><div class="receiver msg emojibox" reactfrom="Messages" CommentID="0" FeedID="' + FeedID + '" reaction="no_reaction"> ' +
                                            group_user_detail +
                                            '<div class="" feedid="' + FeedID + '">' +
                                            '<div class="chat_mymsg" feedbycontact_name="' + UserDetail.full_name + '" feedbyfeedchannelid="' + UserDetail.FeedChannelID + '" feedid=' + FeedID + '>' +
                                            msg
                                            + '</div>' +
                                            '<div class="msg_status" feedid=' + FeedID + '>' +
                                            '<span starmsg="0" class="fa fa-star d-none-im"></span>' +
                                            '<span>' + currentTime + ' </span>' +
                                            '<span msgstatus="delivered"></span>' +
                                            '</div>' +
                                            '</div>' +
                                            '</div></div></div>');
                                        if ($(".MessageThroughNoti[ChannelName='" + m.channel + "']").length > 0) {
                                            $(".MessageThroughNoti[ChannelName='" + m.channel + "']").append("<div class='d-flex alignv padding5px10px gotofeedsgroup'FeedID='" + FeedID + "' type='Feed' ParticipantTypeID='" + GroupDetail.ParticipantTypeID + "' FeedChannelBanner='" + GroupDetail.Cover_Photo + "' FeedChannelID='" + GroupDetail.FeedChannelID + "' feedchannellogo='" + GroupDetail.Profile_Pic + "' feedchanneltitle='" + GroupDetail.full_name.trim() + "' feedchannelgroupid='" + GroupDetail.ContactID + "'>" +
                                                "<img src='" + UserDetail.Profile_Pic + "' alt_firstleter='" + UserDetail.full_name.trim().substring(0, 1) + "' height='40' width='40' class='circle coversize vam mr8px'>" +
                                                "<div class='fg1'>" +
                                                " <div class='bold f13px black-text'>" + UserDetail.full_name + "</div>" +
                                                "<div class='bold f12px grey-text'>" + msg + "</div>" +
                                                " </div>" +
                                                "</div>");
                                            window.location.href = "intent://InComingMessageNotification#Intent;scheme=http;";
                                        }
                                    }
                                }
                                else {
                                    $.each(pubnub_FeedChannelID, function (i) {
                                        if (User_FeedChannelID != pubnub_FeedChannelID[i]) {
                                            GetAllMessages(pubnub_FeedChannelID[i], "0", "1", "", "0", "0");

                                        }
                                    });

                                }
                            }
                        }
                    }
                    else {
                        $.each(pubnub_FeedChannelID, function (i) {
                            if (User_FeedChannelID != pubnub_FeedChannelID[i]) {
                                VideoCallMessages(pubnub_FeedChannelID[i], "0", "1", "", "0", "");
                            }
                        });
                    }
                }
                function VideoCallMessages(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID) {
                    $.ajax({
                        type: "GET",
                        url: "/workplace/VideoCallMessages",
                        data: { FeedChannelID: FeedChannelID, SearchID: SearchID, PageNo: PageNo, SearchString: SearchString, CustomFriendListID: CustomFriendListID, FeedID: FeedID },
                        async: false,
                        success: function (response) {
                            $("#AllLiveMessages").html(response);
                        }
                    })
                }

            },
            signal: function (s) {
                var User_FeedChannelID = $("#user_FeedChannelID").val();
                if (s.channel == ftpChannel) {
                    var perc = parseInt(s.message);
                    $(".FileProgressInPerc").css({ "width": perc + "%" });
                    $(".FileProgressInPerc_").html(perc + "%");
                    if (perc < 100) {
                    }
                    else {
                        $(".FileProgress[progresstype='Loading']").addClass("d-none");
                        $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                        $(".FileProgress[progresstype='Error']").addClass("d-none");
                        setTimeout(function () {
                            $("#filedownload_progress").modal("close");
                        }, 1000)
                    }
                }
                if (s.channel == globalChannel) {
                    var message = "";
                    if (s.message.message) {
                        message = s.message.message.split(".");
                    }
                    else {
                        message=s.message.split(".")
                    }
                    var forMe = message[2].split("!").findIndex(x=>x == User_FeedChannelID) > -1;

                    if (message[0] == "#600" && (ChatMessageChannel == "" || forMe)) {
                        var messagevalue = message[1];
                        var FeedID = messagevalue.split("~");
                        messagevalue = FeedID[1];
                        FeedID = FeedID[0];
                        if (messagevalue == undefined) {
                            messagevalue = FeedID[1];
                            FeedID = "0";
                        }
                        messagevalue = htmlForTextWithEmbeddedNewlines(messagevalue);

                        var isFollowing = "0";
                        var FeedChannelID = "";
                        
                        var myFeedChannelID = "";
                        var groupFeedChannelID = "";
                        if (message[2].indexOf("!") != -1) {
                            var channels = message[2].split("!");
                            var index = channels.findIndex(x => x == User_FeedChannelID);
                            if (index == 1) {
                                myFeedChannelID = channels[index];
                                FeedChannelID = channels[index - 1];
                            }
                            else if (index != -1) {
                                myFeedChannelID = channels[index];
                                FeedChannelID = channels[index + 1];
                            }
                        }
                        else {
                            FeedChannelID = s.publisher;
                            groupFeedChannelID = message[2];
                            myFeedChannelID = User_FeedChannelID;
                            isFollowing = GetFollowingGroupStatus(groupFeedChannelID);
                        }
                        var IsBlocked = "0";

                        if (groupFeedChannelID == "") {
                            IsBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
                        }
                        if (IsBlocked == "0") {
                            if (myFeedChannelID == pubnub.UUID || isFollowing == "1") {
                                var pubnubchannel = "";
                                var FeedChannelBanner = "";
                                var ChannelFeedChannelID = "";
                                var feedchannellogo = "";
                                var feedchanneltitle = "";
                                var feedchannelgroupid = "";
                                var GroupDetail = "";
                                var result = "";
                                if (isFollowing == "1") {
                                    var GroupDetail = GetUserName(groupFeedChannelID);
                                    result = GetUserName(FeedChannelID);
                                    pubnubchannel = groupFeedChannelID;
                                    ParticipantTypeID = GroupDetail.ParticipantTypeID;
                                    FeedChannelBanner = GroupDetail.Cover_Photo;
                                    ChannelFeedChannelID = GroupDetail.FeedChannelID;
                                    feedchannellogo = GroupDetail.Profile_Pic;
                                    feedchanneltitle = GroupDetail.full_name.trim();
                                    feedchannelgroupid = GroupDetail.ContactID;
                                    result.full_name = result.full_name + "@" + feedchanneltitle;
                                }
                                else {
                                    result = GetUserName(FeedChannelID);
                                    pubnubchannel = message[2].replace("!", ".");
                                    ParticipantTypeID = result.ParticipantTypeID;
                                    FeedChannelBanner = result.Cover_Photo;
                                    ChannelFeedChannelID = result.FeedChannelID;
                                    feedchannellogo = result.Profile_Pic;
                                    feedchanneltitle = result.full_name.trim();
                                    feedchannelgroupid = result.ContactID;
                                }

                            }
                            else {
                                var User_FeedChannelID = $("#user_FeedChannelID").val();
                                var currentTime = GetTime();
                                if (s.publisher == User_FeedChannelID) {
                                    var name = $("#user_name").val();
                                    if ($(".comp_msg[id='msgref_" + FeedID + "']").length > 0) {
                                        GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
                                    }
                                    else {
                                        $("#AllMessages").append('<div class="comp_msg" id="msgref_' + FeedID + '"><div class="mymsg right-align"><div class="sender msg"> ' +
                                            '<div class="" feedid="' + FeedID + '">' +
                                            '<div class="chat_mymsg" feedbycontact_name="' + name + '" feedbyfeedchannelid="' + User_FeedChannelID + '" feedid=' + FeedID + '>' +
                                            messagevalue
                                            + '</div>' +
                                            '<div class="msg_status" feedid="' + FeedID + '">' +
                                            '<span starmsg="0" class="fa fa-star d-none-im"></span>' +
                                            '<span>' + currentTime + ' </span>' +
                                            '<span msgstatus="delivered"></span>' +
                                            '</div>' +
                                            '</div>' +
                                            '</div></div></div>');
                                    }
                                }
                            }
                            if (!$("#DeskTopChat").hasClass("open")) {
                                $("#chat_notification").modal("open");
                            }
                            else {
                                $rootScope.RefreshFeedChannels("1", "20");
                            }
                            $("body").css("overflow", "scroll");
                            window.location.href = "intent://InComingMessageNotification#Intent;scheme=http;";
                        }
                    }
                    else if (message[0] == "#600" && s.publisher == User_FeedChannelID) {
                        $rootScope.RefreshFeedChannels("1", "20");
                    }
                }
                if (s.channel != globalChannel && s.channel != ftpChannel) {
                    clearTimeout(timeoutCache);
                    var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
                    if (s.publisher == FeedChannelID) {
                        $("#typingstatus").show();
                        $("#typingstatus").html("is typing...");
                    }
                    timeoutCache = setTimeout(hideTypingIndicator, 5000) // 10 seconds
                    if (s.message === '0') {
                        hideTypingIndicator();
                    }
                }
            },
            status: function (statusEvent) {
                var result = statusEvent;
            },
            presence: function (m) {
                var result = m;
            },
            pushNotification: function (m) {
                //alert(m);
            },
            getLocation: function () {
                var LatLong = GetCurrentLocationProgram();
                return LatLong;
            }

        });

        function htmlForTextWithEmbeddedNewlines(text) {
            var htmls = [];
            var lines = text.split(/\n/);
            var tmpDiv = jQuery(document.createElement('div'));
            for (var i = 0; i < lines.length; i++) {
                htmls.push(tmpDiv.text(lines[i]).html());
            }
            return htmls.join("<br>");
        }
    }

    initializepubnub();

    function AppendContacts(arr) {
       
            $.each(arr, function (i) {
                var obj = arr[i];
                if (obj.feedchannelid > 0) {
                    var length = $("#ChatMsgContacts").find("div[FeedChannelID='" + obj.feedchannelid + "']").length;
                    if (length == 0) {
                        $("#ChatMsgContacts").append("<div class='d-flex waves-effect fc_inherit  alignv  padding10px gotofeedsgroup divContacts' ContactName='" + obj.contactnameinphone + "' FeedChannelID=" + obj.feedchannelid + ">" +
                                        "<a href='#!' class='waves-effect absolute topleft0px wh100'></a>" +
                                        "<img src='" + obj.contactimageingrapevine + "' alt_firstleter='" + obj.contactnameinphone.substring(0, 1) + "' class='box40px mw40px circle mr10px' grpvimgpanel='/workplace_resfile/images/userphotoicon.jpg'>" +
                                        "<div class='bold fg1'>" +
                                            "<div class='bold'>" + obj.contactnameinphone + "</div>" +
                                            "<div class='f13px'>status name </div>" +
                                        "</div>" +
                                    "</div>");
                    }
                }
                else {
                    var length = $("#ChatMsgInvites").find("div[FeedChannelID='" + obj.feedchannelid + "']").length;
                    
                    $("#ChatMsgInvites").append("<div class='d-flex waves-effect fc_inherit  alignv  padding10px divContacts' ContactName='" + obj.contactnameinphone + "' FeedChannelID=" + obj.feedchannelid + ">" +
                                        "<a href='#!' class='waves-effect absolute topleft0px wh100'></a>" +
                                        "<img src='" + obj.contactimageingrapevine + "' alt_firstleter='" + obj.contactnameinphone.substring(0, 1) + "' class='box40px mw40px circle mr10px' grpvimgpanel='/workplace_resfile/images/userphotoicon.jpg'>" +
                                        "<div class='bold fg1'>" +
                                            "<div class='bold'>" + obj.contactnameinphone + "</div>" +
                                            "<div class='f13px'>status name </div>" +
                                        "</div>" +
                                        "<a href='#!' class='waves-effect padding5px10px brds5px ml10px SendInvitationLink' Mobile='" + obj.mobile + "'>invite</a>" +
                                    "</div>");
                    
                }
            });
        
        
    }

    $(document).on("keyup", "#SearchGrapevineContacts", function () {
        var input, filter, ul, li, a, i, txtValue;
        input = document.getElementById("SearchGrapevineContacts");
        filter = $(this).val().toUpperCase();
        ul = document.getElementsByClassName("divPhoneContacts");
        //li = ul.getElementsByTagName("div");
        li = $(ul).find(".divContacts");
        for (i = 0; i < li.length; i++) {
            txtValue = $(li[i]).attr("ContactName");

            if (txtValue.toUpperCase().indexOf(filter) > -1) {
                li[i].style.display = "";
            } else {
                li[i].style.display = "none";
            }
        }
        var participanttypeid="0";
        GetAllChatParticipants(filter, participanttypeid, "1", "20", "");
    });


    $(document).on("click", ".SendInvitationLink", function () {
        var Mobile = $(this).attr("Mobile");
        var SenderName = $scope.LoginInfo.loginInfo[0].name;
        //window.location.href = "http://play.google.com/store/apps/details?id=com.oxyzenhomes.grapevine";

        window.location.href = "intent://InvitationLink&MobileNo=" + Mobile + "&SenderName=" + SenderName + "#Intent;scheme=https;";
    })
    function GetCurrentLocationProgram() {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetCurrentLocationProgram",
            data: {},
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    result = response[0].latitude + "," + response[0].longitude;
                }
            }
        });
        return result;
    }

    

    

    $scope.GetLoginInfo();
    $(document).on("click", "#send", function () {
        var value = $("#message").val();
        pubnub.publish({
            message: value,
            channel: globalChannel,
            storeinhistory: true,
            ttl: 24
        });
    });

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
    function crm_Feed_IsBlockedForMessage(FeedChannelID1, FeedChannelID2) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_Feed_IsBlockedForMessage",
            data: { FeedChannelID1: FeedChannelID1, FeedChannelID2: FeedChannelID2 },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    $("#TextMessage").bind("paste", function (e) {
        $(".enablechangeme").addClass("switchchangeme");
    });

    function GetFollowingGroupStatus(FeedChannelID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetFollowingGroupStatus",
            data: { FeedChannelID: FeedChannelID },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }

    function crm_insert_feed_call_Messages(ProtocolID, DiallerFeedChannelID, ReceiverFeedChannelID) {
        var FeedID = "0";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_call_Messages",
            data: { ProtocolID: ProtocolID, DiallerFeedChannelID: DiallerFeedChannelID, ReceiverFeedChannelID: ReceiverFeedChannelID },
            async: false,
            success: function (response) {
                FeedID = response.split("-");
                FeedID = FeedID[0];
            }
        });
        return FeedID;
    }
    $(document).on("click", ".OpenNewsLink", function () {
        var Link = $(this).attr("Link");
        $('#grapevine_externallink_browser').modal("open");
        $("#gravine_browser_externallink_iframe").attr("src", Link);
    })
    function generate(n) {
        var add = 1, max = 12 - add;   // 12 is the min safe number Math.random() can generate without it starting to pad the end with zeros.   

        if (n > max) {
            return generate(max) + generate(n - max);
        }

        max = Math.pow(10, n + add);
        var min = max / 10; // Math.pow(10, n) basically
        var number = Math.floor(Math.random() * (max - min + 1)) + min;

        return ("" + number).substring(add);
    }

    var fnCount = -1;
    var con_count = 0;
    var arr = [];


    function launchOneDrivePicker() {
        var odOptions = {
            clientId: "e2480e40-920f-4b28-8792-b5942b22c1bd",
            action: "query",
            multiSelect: true,
            advanced: {},
            success: function (files) { /* success handler */ },
            cancel: function () { /* cancel handler */ },
            error: function (error) { /* error handler */ }
        }
        OneDrive.open(odOptions);
    }
    //FB.init({
    //    appId: '643577617196463',
    //    autoLogAppEvents: true,
    //    xfbml: true,
    //    version: 'v14.0'
    //});
    function VerifyCashFreeToken(token) {
        $.ajax({
            type: "GET",
            url: "/workplace/VerifyCashFreeToken",
            data: { token: token },
            async: false,
            success: function (response) {
                alert(response);
            }
        });
    }
    function GetBankAccountList(FeedChannelID) {
        var result = "";
        $.ajax({
            type:"GET",
            url: "/workplace/GetBankAccountList",
            data: { FeedChannelID: FeedChannelID },
            async:false,
            success: function (response) {
                result = JSON.parse(response.ActionResult.result[0]);
            }
        });
        return result;
    }
    function CreateBeneficiaryID(token, beneId, name, email,
             phone, bankAccount, ifsc, address1, city, state, pincode) {
        $.ajax({
            type:"GET",
            url:"/workplace/CreateBeneficiary",
            data: {
                token: token, beneId: beneId, name: name, email:email,
                phone: phone, bankAccount: bankAccount, ifsc: ifsc,
                address1: address1, city: city, state: state, pincode: pincode
            },
            async:false,
            success: function (response) {

            }
        })
    }

    function GenerateCashFreeToken() {
        var token = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GrpvPaymentGateway",
            data: {},
            async: false,
            success: function (response) {
                //alert(response);
                //VerifyCashFreeToken(response);
                token=response;
            }
        });
        return token;
    }
    function GetUserAddress(FeedChannelID, AddressID, OnlyOneAddress) {
        var result = "";
        $.ajax({
            type:"GET",
            url: "/workplace/crm_feed_Get_FeedChannel_Addresses",
            data: { FeedChannelID: FeedChannelID, AddressID: AddressID },
            async:false,
            success: function (response) {
                result = JSON.parse(response.ActionResult.result[0]).table;
            }
        });
        return result;
    }
    function uuidv4() {
  return ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c =>
    (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)
  );
}

    function RandomNumber(digit) {
        var number = Math.floor(100000 + Math.random() * 900000)
        return number;
    }
    function fmt(s){

    var formatted = "";
    if(s.length > 1){
        formatted = s.substring(0,1);
        s = s.substring(1);
    }

    while(s.length > 3){
        formatted += "," + s.substring(0,2);
        s = s.substring(2);
    }
    return formatted + "," + s + ".00"; 
    }
    $(document).on("click", ".Getcurrentlocation", function (e) {
        var agent = navigator.userAgent.toLowerCase();
        var isAndroid = agent.indexOf("android webview") > -1;
        if (!isAndroid) {
            ode_get_current_location();
        }
        else {
            var ContactID = $("#customer_applicant").val();
            //window.location.href = "intent://CheckInFlag=0&FeedID=0&ContactID=" + ContactID + "#Intent;scheme=http;";
            window.location.href = "intent://GetCurrentLocation&FeedID=0&ContactID=" + ContactID + "#Intent;scheme=http;";
            setTimeout(function () {
                ode_get_current_location();
            }, 1000);

        }

    });
    function ode_get_current_location() {
        
        var ContactID = $("#customer_applicant").val();
        $.ajax({
            type: "Post",
            url: "/workplace/ode_get_current_location",
            data: { WebsiteID: "9", ContactID: ContactID, FeedChannelID: "0" },
            async: false,
            success: function (response) {
                var Data = response[0];
                var Locality = Data.Locality;
                var LocalityID = Data.LocalityID;
                var CityID = Data.CityID;
                var City = Data.City;
                var Address = Data.Address;
                var latitude = Data.latitude;
                var longitude = Data.longitude;
                SetmapToLocation(latitude, longitude, "", $("#map_canvas"));
            },
            error: function (response) {
            }
        });
    }

    var InstanceID = "";

    
    function generateRandomState(length = 32) {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let state = '';
        for (let i = 0; i < length; i++) {
            state += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        return state;
    }

    function generateCodeVerifier() {
        const array = new Uint8Array(32);
        window.crypto.getRandomValues(array);
        return btoa(String.fromCharCode(...array))
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=+$/, '');
    }

    function SendWAMessage(instance_id, jwtToken) {
        setTimeout(function () {
            $.ajax({
                type: "GET",
                url: "/WhatsApp/SendMessage",
                data: { instanceId: instance_id, token: jwtToken, number: "9082399986", type: "media", message: "Test Message", media_url: "https://cdn.grapevine.work/grapevine.work/Attendence/IMG-07022025_01_10_01_891109.png" },
                async: false,
                success: function (response) {


                }

            });
        }, 10000);
    }

  

    $(document).on("click", ".gocompressimage", function (e) {
        var refreshToken = "1//0ggCRVwPWxMZ8CgYIARAAGBASNwF-L9Ir50o-DNub6pjGOm3QSGji0kYbx5dDKpzsEAyE6sSmNVt_jurD9p82ArahwIcEzCyvk6s";
        var videoFilePath = "https://cdn.grapevine.work/grapevine.work/12998563/140597/VID-10042024_00_23_49_295856.mp4";
        var title = "Test Video";
        var description = "Test Video";
        $.ajax({
            type: "GET",
            url: "/YouTube/UploadYouTubeVideoAsync",
            data: { refreshToken: refreshToken, videoFilePath: videoFilePath, title: title, description: description },
            async: false,
            success: function (response) {
                var result = response;
            }
        });
        return false;
        $.ajax({
            type: "GET",
            url: "/TwitterAuth/Login",
            data: {},
            async: false,
            success: function (response) {
                window.location.href = response;
            }
        });
        return false;
        var FeedChannelID = $("#user_FeedChannelID").val();
        var accessToken ="bHFmRXBuYy14WlRrUW5vQ0ZZQ1ZaVzhjM3lrRkJaYzFYanRvUGtSN1lLYWRoOjE3NDk2NjU5NzA0ODc6MTowOmF0OjE";
        $.ajax({
            type: "GET",
            url: "/web/PostTweetWithMedia",
            async: false,
            data: { accessToken:accessToken,filePath:"https://cdn.grapevine.work/grapevine.work/12998563/140597/VID-10042024_00_23_49_295856.mp4",tweetText:"Test" },
            success: function () {

            }
        })
        return false;


    return false;
    window.location.href = "/Grapevine/GrapevineLocation.html";
    $("#Campaign_AddMessages_Popup").modal("open");
    return false;
    var addresses = [{
                    city: "", country: "", country_code: "", state: "", street: "", type: "", zip: ""
                }];

                var birthday = "";
                var emails = [{ email: "gamil.com", type: "" }];
                var FirstName = "First Name";
                var LastName = "Last Name";
                
                var name = { first_name: FirstName, formatted_name: "Full Name", last_name: LastName };
                //var org = { company: "", department: "", title: "" };
                var phones = [{
                    phone: "+919082399986"
                    //, type: "", wa_id: ""
                }];
                //var urls = [{ url: "", type: "" }];
                var ContactDetails = [{
                    addresses: addresses, birthday: birthday, emails: emails, name: name,
                    //org: org,
                    phones: phones
                    //urls: urls
                }];
                ContactDetails = JSON.stringify(ContactDetails);

    ////var obj = {
    ////    "messaging_product": "whatsapp",
    ////    "recipient_type": "individual",
    ////    "to": "+916396911076",
    ////    "type": "template",
    ////    "template": {
    ////        "name": "my_test_test_campaign_english",
    ////        "language": {
    ////            "code": "en_US"
    ////        },
    ////        "components": [
    ////          {
    ////              "type": "header",
    ////              "parameters": [
    ////                {
    ////                    "type": "text",
    ////                    "text":"Testing Header"
    ////                    //"image": {
    ////                    //    "link": "http(s)://URL"
    ////                    //}
    ////                }
    ////              ]
    ////          },
    ////          {
    ////              "type": "body",
    ////              "parameters": [
    ////                {
    ////                    "type": "text",
    ////                    "text": "Hi testing String"
    ////                },
    ////                //{
    ////                //    "type": "currency",
    ////                //    "currency": {
    ////                //        "fallback_value": "VALUE",
    ////                //        "code": "USD",
    ////                //        "amount_1000": NUMBER
    ////                //    }
    ////                //},
    ////                //{
    ////                //    "type": "date_time",
    ////                //    "date_time": {
    ////                //        "fallback_value": "MONTH DAY, YEAR"
    ////                //    }
    ////                //}
    ////              ]
    ////          },
    ////          //{
    ////          //    "type": "button",
    ////          //    "sub_type": "quick_reply",
    ////          //    "index": "0",
    ////          //    "parameters": [
    ////          //      {
    ////          //          "type": "payload",
    ////          //          "payload": "PAYLOAD"
    ////          //      }
    ////          //    ]
    ////          //},
    ////          //{
    ////          //    "type": "button",
    ////          //    "sub_type": "quick_reply",
    ////          //    "index": "1",
    ////          //    "parameters": [
    ////          //      {
    ////          //          "type": "payload",
    ////          //          "payload": "PAYLOAD"
    ////          //      }
    ////          //    ]
    ////          //}
    ////        ]
    ////    }
    ////};

    //var obj = {
    //    "messaging_product": "whatsapp",
    //    "recipient_type": "individual",
    //    "to": "+916396911076",
    //    "type": "template",
    //    "template": {
    //        "name": "grpv_media_header",
    //        "language": {
    //            "code": "en_US"
    //        },
    //        "components": [
    //          {
    //              "type": "header",
    //              "parameters": [
    //                {
    //                    "type": "image",
    //                    "image": {
    //                        "link": "https://cdn.grapevine.work/grapevine.work/feedChannelImages/106862/Logo/image/45864f70-ed07-4906-9eb1-e9ac3c84e689.png"
    //                    }
    //                }
    //              ]
    //          },
    //          {
    //              "type": "body",
    //              "parameters": [
    //                {
    //                    "type": "text",
    //                    "text": "Hi testing String"
    //                },
    //                //{
    //                //    "type": "currency",
    //                //    "currency": {
    //                //        "fallback_value": "VALUE",
    //                //        "code": "USD",
    //                //        "amount_1000": NUMBER
    //                //    }
    //                //},
    //                //{
    //                //    "type": "date_time",
    //                //    "date_time": {
    //                //        "fallback_value": "MONTH DAY, YEAR"
    //                //    }
    //                //}
    //              ]
    //          },
    //          {
    //              "type": "button",
    //              "sub_type": "url",
    //              "index": "1",
    //              "parameters": [
    //                {
    //                    "type": "text",
    //                    "text": "Grapevine/Index.html"
    //                }
    //              ]
    //          },
    //          //{
    //          //    "type": "button",
    //          //    "sub_type": "quick_reply",
    //          //    "index": "0",
    //          //    "parameters": [
    //          //      {
    //          //          "type": "payload",
    //          //          "payload": "PAYLOAD"
    //          //      }
    //          //    ]
    //          //},
    //          //{
    //          //    "type": "button",
    //          //    "sub_type": "quick_reply",
    //          //    "index": "1",
    //          //    "parameters": [
    //          //      {
    //          //          "type": "payload",
    //          //          "payload": "PAYLOAD"
    //          //      }
    //          //    ]
    //          //}
    //        ]
    //    }
    //};
    //var HeaderText = "HI";
    //var HeaderMediaType = "";
    //var HeaderMediaLink = "";
    //var BodyText = "Testing Reply Text";
    //var FooterText = "Thanks";
    //var ActionType = "RequestLocation";
    ////var ActionJson = [{ "type": "reply", "reply": { "id": "Button1", "title": "Yes" } }, { "type": "reply", "reply": { "id": "Button2", "title": "No" } }];
    //var sections=[{
    //    "title": "1 BHK Flat-2 Baths", "rows":
    //      [
    //          {
    //              "id": "45860", "title": "481-Sq Ft", "description": "INR 24.72 L"
    //          },
    //      { "id": "45862", "title": "485-Sq Ft", "description": "INR 25.27 L" }
    //      ]
    //},
    //        {
    //            "title": "1 RK Flat-1 Bath", "rows":
    //            [
    //                { "id": "45858", "title": "316-Sq Ft", "description": "INR 16.02 L" },
    //                { "id": "63409", "title": "270-Sq Ft", "description": "INR 15.12 L" }
    //            ]
    //        },
    //        {
    //            "title": "2 BHK Flat-2 Baths", "rows":
    //            [{ "id": "45883", "title": "671-Sq Ft", "description": "INR 35.13 L" },
    //                { "id": "45885", "title": "679-Sq Ft", "description": "INR 35.32 L" }]
    //        }];
    //sections=JSON.stringify(sections);
    ////var ActionJson = {
    ////    "button": "cta-button-content", "sections": sections
            
    ////};
    //var ActionJson = "Testing Location";
    //var AppAccountID = "";
    //var AppListingID = "";
    //var EntityFeedChannelID = "94096";
    //var MessageTemplateID = "";
    //var FeedID = "";
    //var PageFeedChannelID = "116725";
    //var MessageToFeedChannelID = "25";
    //var CRMActivityChannelID = "";
    //ActionJson = JSON.stringify(ActionJson);
    //$.ajax({
    //    type:"GET",
    //    url: "/workplace/SendInteractiveMessage",
    //    data: {
    //        HeaderText: HeaderText, HeaderMediaType: HeaderMediaType, HeaderMediaLink: HeaderMediaLink, BodyText: BodyText, FooterText: FooterText,
    //        ActionType: ActionType, ActionJson: ActionJson, AppAccountID: AppAccountID, AppListingID: AppListingID,
    //        EntityFeedChannelID: EntityFeedChannelID, MessageTemplateID: MessageTemplateID, FeedID: FeedID,
    //        PageFeedChannelID: PageFeedChannelID, MessageToFeedChannelID: MessageToFeedChannelID, CRMActivityChannelID: CRMActivityChannelID
    //    },
    //    async:false,
    //    success: function (response) {
    //        var abc=response;
    //    }
    //})

    //var id1 = generate(9);
    //var id2 = generate(9);
    //var interactive;
    //$.ajax({
    //    type:"GET",
    //    url: "/workplace/OH_get_project_configuration_test",
    //    data:{},
    //    async:false,
    //    success: function (response) {
    //        interactive=response;
    //    }
    //})
    //var payload =
    //                {
    //                    "messaging_product": "whatsapp",
    //                    "recipient_type": "individual",
    //                    "to": "+919082399986",
    //                    "type": "interactive",
    //                    "interactive": {
    //                        "type": "list",
    //                        "header": {
    //                            "type": "text",
    //                            "text": "Hi"
    //                        },
    //                        "body": {
    //                            "text": "Test"
    //                        },
    //                        "footer": {
    //                            "text": "footer"
    //                        },
    //                        "action": {
    //                            "button": "cta-button-content",
    //                            "sections": interactive
    //                        }
    //                    }
    //                };
    
    //payload = JSON.stringify(payload);
    var MediaJson={
      "name": "address_message",
      "parameters": {
          "country": "IN",
          "saved_addresses": [
             {
                 "id": "address1",
                 "value": {
                    "name": "Harshit",
                    "phone_number": "+916396911076",
                    "in_pin_code": "243001",
                    "floor_number": "1",
                    "building_name": "",
                    "address": "Bareilly",
                    "landmark_area": "Bareilly",
                    "city": "Bareilly"
                 }
             }
          ]
       }
    }
    MediaJson = JSON.stringify(MediaJson);
    ContactDetails="Check Contact"
    $.ajax({
        type: "GET",
        url: "/workplace/SendMediaMessage",
        data: {
            ToMobile: "+919082399986", MediaLink: "", MediaType: "address_message", Location_Contact_Details: ContactDetails,
            EntityFeedChannelID: "94096", PageFeedChannelID: "111725", MessageToFeedChannelID: "25", CRMActivityChannelID: "", MediaJson: MediaJson
        },
        async: false,
        success: function (response) {

        }
    })
    //alert(fmt("123232"));
    //window.location.href = "intent://richsms#Intent;scheme=https;"; 
    //window.location.href = "intent://formatdate#Intent;scheme=https;"; 
    //var addresses = [{
    //    city: "", country: "", country_code: "", state: "", street: "", type: "", zip: ""
    //}];
    //var birthday = "1996-11-15";
    //var emails = [{ email: "", type: "" }];
    //var name = { first_name: "", formatted_name: "", last_name: "" };
    //var ORG = { company: "", department: "", title: "" };
    //var phones = [{ phone: "", type: "", wa_id: "" }];
    //var urls = [{ url: "", type: "" }];

    //var ContactDetails = [{
    //    "type": "BODY",
    //    "text": "Hi {{1}}, This is a testing template.",
    //    "example": { "body_text": [["Grapevine"]] }
    //},
    //     {
    //         "type": "HEADER",
    //         "format": "TEXT",
    //         "text": "Testing Template"
    //     },
    //     {
    //         "type": "FOOTER",
    //         "text": "Not interested?"
    //     },
    //     {
    //         "type": "BUTTONS",
    //         "buttons": [{ "type": "QUICK_REPLY", "text": "Yes" },
    //          { "type": "QUICK_REPLY", "text": "No" }]
    //     }]
    //ContactDetails = JSON.stringify(ContactDetails);
    //$.ajax({
    //    type:"GET",
    //    url: "/workplace/CreateWhatsappMessageTemplate",
    //    async:false,
    //    data: { name: "grapevine_template", language: "en_US", category: "TRANSACTIONAL", components: ContactDetails },
    //    success: function (response) {

    //    }
    //})
    //$.ajax({
    //    type:"GET",
    //    url: "/OxyzenCRM/PayAmount",
    //    data: {FeedChannelID:"1300",  AccountTypeID:"5",  PageID:"156859",  Currency:"INR",  Amount:"1"},
    //    async:false,
    //    success:function(response){
    //    var result=response;
    //    }
    //})
    //$.ajax({
    //    type: "GET",
    //    url: "/workplace/ode_insert_FeedChannel_Non_Bank_Accounts",
    //    data: {
    //        ActionType: "Get", FeedChannelID: "1300",
    //        NonBankCompanyFeedChannelID: "156859", AccountTypeID: "5"
    //    },
    //    async: false,
    //    success: function (response) {
    //        var abc = JSON.parse(response.ActionResult.result[0]);
    //        if (abc.length == 0) {
    //            var bank_list = GetBankAccountList("1300");
    //            abc = bank_list;
    //            var token = GenerateCashFreeToken();
    //            //var beneId = uuidv4();
    //            //var beneId = "1300GRAPEVINE";
    //            var beneId = RandomNumber(20);
    //            var name = bank_list[0].accountname;
    //            var bankAccount = bank_list[0].account_no;
    //            var ifsc = bank_list[0].ifsc_code;
    //            var address_details = GetUserAddress("1300", "0", "0");
    //            var user_details = GetUserName("1300");

    //            var email = user_details.email;
    //            var phone = user_details.mobile;

    //            var address1 = address_details[0].addressline1;
    //            var city = address_details[0].city;
    //            var state = address_details[0].state_name;
    //            var pincode = address_details[0].pincode;

    //            CreateBeneficiaryID(token, beneId, name, email,
    //         phone, bankAccount, ifsc, address1, city, state, pincode)
    //        }
    //    }
    //});
    //$.ajax({
    //    type: "GET",
    //    url: "/workplace/GrpvPaymentGateway",
    //    data: {},
    //    async: false,
    //    success: function (response) {
    //        //alert(response);
    //        VerifyCashFreeToken(response);
    //    }
    //});
    //window.location.href = "intent://AddToCalender&FeedChannelID=25&FeedID=11159150&ActivityTypeID=2&ActivityID=1339#Intent;scheme=https;";
    //var isMobile = {
    //    Android: function () {
    //        return navigator.userAgent.match(/Android/i);
    //    },
    //    BlackBerry: function () {
    //        return navigator.userAgent.match(/BlackBerry/i);
    //    },
    //    iOS: function () {
    //        return navigator.userAgent.match(/iPhone|iPad|iPod/i);
    //    },
    //    Opera: function () {
    //        return navigator.userAgent.match(/Opera Mini/i);
    //    },
    //    Windows: function () {
    //        return navigator.userAgent.match(/IEMobile/i) || navigator.userAgent.match(/WPDesktop/i);
    //    },
    //    any: function () {
    //        return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
    //    }
    //};
    //if (isMobile.any())
    //{
    //    alert('Mobile')
    //}
    //else {
    //    alert('desktop')
    //}
    //var token = "e0992e05718ff15b5cec085bc874e5a9";
    //var from = "20-Aug-2021";
    //var to = "29-Aug-2022";
    //var log_from = "1";
    //var page_size = "100";

    //    var xhr = new XMLHttpRequest();
    //    //xhr.withCredentials = true;
    //var data={ token: token, from: from, to: to, log_from: log_from, page_size: page_size };
    //    xhr.addEventListener("readystatechange", function () {
    //        if (this.readyState === 4) {
    //            console.log(this.responseText);
    //        }
    //    });

    //    xhr.open("GET", "https://developers.myoperator.co/search");
    //    //xhr.setRequestHeader("Authorization", "Bearer EAAJJVJdCJa8BAGFGPjtJXI4e2eOlySvK8UTvdhIrFTodKu1eUw5XOt7VsduV5HmBwDZAyzt346Ow7BVzk5QOBQAjncPCmkTdFX2oSY7H98OEnZC5w2xUYYtZCwLjQgcw8ncFcAsWdxHmSWEuMZAZBiHuuj0We0Hj44lrdVGPjuh5TnxDwnZChC");
    //    xhr.setRequestHeader("Content-Type", "application/json");
    //    xhr.setRequestHeader('Access-Control-Allow-Origin', 'http://localhost:58980');
    //    xhr.send(JSON.stringify(data));

    //$.ajax({
    //    type:"GET",
    //    url:"https://developers.myoperator.co/search",
    //    data: { token: token, from: from, to: to, log_from: log_from, page_size: page_size },
    //    async:false,
    //    success: function (response) {
    //        var abc = response;
    //    }
    //})
    
    //launchOneDrivePicker();
    //window.location.reload();
    //var clicked = $(this).attr("clicked");
    //var UserFeedChannelID = "25";
    //UserFeedChannelID = UserFeedChannelID.split(",");
    ////window.location.href = "intent://CheckPermission#Intent;scheme=http;";
    //window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
    //window.location.href = "intent://getcontacts=0&FeedID=0#Intent;scheme=http;";
    //window.location.href = "intent://CreateContact&ContactToAdd=+91 6396911076&ContactEmail=harshit.rastogi@gmail.com&ContactName=Harshit#Intent;";
    //window.location.href = "intent://GDRIVE#Intent;scheme=http;";
    //window.location.href = "intent://OpenDrop#Intent;scheme=http;";
    //window.location.href = "intent://OpenOneDrive#Intent;scheme=http;";
    //fbq('track', 'Purchase', {currency: "USD", value: 30.00});
//    var token = "EAAJJVJdCJa8BAKaU8DOa0N32mIJGttRvVxTQDWwfnvZAc5oWrUEuQZCvvvuZCZBtwOVs45WT7NxGgZCKUbwEholC14Yw8SnHdsfRse33TZCvXfXbufJ2DH6ZBAvcB1OeD7iswgcI89ZAlZBT6pcmDu4UUdCmLQgsKCTwEwvxVKDolh87ZBWFqYVZAQk";
//    FB.api(
//  '/744678690234813/events',
//  'POST',
//  { "access_token": token, "data": "[\n  {\n    \"event_name\": \"contacted\",\n    \"event_time\": 1659552352,\n    \"user_data\": {\n      \"lead_id\": 1972090813178736\n    },\n    \"action_source\": \"system_generated\",\n    \"custom_data\": {\n      \"lead_event_source\": \"Grapevine-CRM\",\n      \"event_source\": \"crm\"\n    }\n  }\n]" },
//  function (response) {
//      var abc = response;
//      // Insert your code here
//  }
//);
//    var data = [{
//        "event_name": "contacted",
//        "event_time": 1659552352,
//        "user_data": {
//            "lead_id": 1972090813178736
//        },
//        "action_source": "system_generated",
//        "custom_data": {
//            "lead_event_source": "Grapevine-CRM",
//            "event_source": "crm"
//        }
//    }]

//    //var xhr = new XMLHttpRequest();
//    ////xhr.withCredentials = true;

//    //xhr.addEventListener("readystatechange", function () {
//    //    if (this.readyState === 4) {
//    //        console.log(this.responseText);
//    //    }
//    //});

//    //xhr.open("POST", "https://graph.facebook.com/v14.0/744678690234813/events");
//    //xhr.setRequestHeader("Authorization", "Bearer EAAJJVJdCJa8BAGFGPjtJXI4e2eOlySvK8UTvdhIrFTodKu1eUw5XOt7VsduV5HmBwDZAyzt346Ow7BVzk5QOBQAjncPCmkTdFX2oSY7H98OEnZC5w2xUYYtZCwLjQgcw8ncFcAsWdxHmSWEuMZAZBiHuuj0We0Hj44lrdVGPjuh5TnxDwnZChC");
//    //xhr.setRequestHeader("Content-Type", "application/json");
//    //xhr.send(JSON.stringify(data));


    
//    var url = "https://graph.facebook.com/v14.0/744678690234813/events"
//    $.ajax({
//    url: url,
//    data: JSON.stringify(data),

//    beforeSend: function(xhr) {
//        xhr.setRequestHeader("Authorization", "Bearer " + token)
//        xhr.setRequestHeader("Content-Type", "application/json")
//    },

//})
//.done(function (data) {
//    $.each(data, function (key, value) {
//        // Do Something
//    })
//})
//.fail(function (jqXHR, textStatus) {
//console.log(jqXHR.responseText)
//    alert("Error: " + textStatus);
//})


    //xhr.send(data);

    //var url = "https://cdn.grapevine.work/grapevine.work/feedChannelImages/26/Logo/image/0b3b5522-d9dd-4c1e-896d-76ed9a579396.jpg";
    //url = "intent://GetDirection&Latitude=19.1880828&Longitude=72.9752783#Intent;scheme=https;";
    ////url = "https://cdn.oxyzenhomes.com/OxyzenHomes/SoftwareImages/15/17/Project%20Downloads/N%20A%20ORDER.pdf";
    ////url = "https://cdn.grapevine.work/grapevine.work/9856681/SPIN-VID-06042022_01_04_50.mp4";
    ////url = "https://wa.me/+916396911076/?text=Hi";
    //M.toast({html:"Test"},1000)
    //window.location.href = url;
    //window.location.href = "intent://ShareFileToOtherApp&" + url + "#Intent;scheme=http;";
    //ShareWhat=1 and 2(LTH-94096-000001425,559)
    //ShareWhat=5(LTH-94096-0000014465,606)
    //window.location.href = "intent://GetLeadFiles&LeadThreadID=LTH-94096-0000014465&ProjectID=606#Intent;scheme=http;";
    //$.ajax({
    //    type: "GET",
    //    url: "/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=APL-82901&EntityTypeID=&EntityID=&FeedChannelID=0&ContactID=&FeedBy=&PageNo=1&FeedID=9615352&SearchString=&ParticipantTypeID=0&ObjectTypeID=0&Isposted=1&ExcludeContactID=&DateUpto=0",
    //    async: false,
    //    success: function (response) {
    //        if (response._AllFeeds.length > 0) {
    //            Result = response._AllFeeds[0];
                
    //        }

        //    }
        //})

        //$.ajax({
        //    type:"POST",
        //    url: "/workplace/SendMessage",
        //    async:false,
        //    success: function () {

        //    }
        //})

        //$("#gravine_browser").modal("open");
        //$.ajax({
        //    type:"GET",
        //    url: "/workplace/SendAlertsThroughPubnub",
        //    data: { MyFeedChannelID: uuid, PubnubChannel: "25.26", Signal:"VCS" },
        //    async:false,

        //})
        //if (!clicked) {
        //    $(this).attr("clicked","yes");
        //window.location.href = "intent://OpenFullScreenMode&do=true#Intent;scheme=http;";
        //}
        //else {
        //    $(this).removeAttr("clicked");
        //    window.location.href = "intent://OpenFullScreenMode&do=false#Intent;scheme=http;";
        //}
        //$.ajax({
        //    type: "GET",
        //    url: "/workplace/ConnectGV_IO",
        //    async: false,
        //    success: function () {

        //    }
        //})
        //localStorage.clear();
        //var LatLong = getUserLocation();
        //pubnub.CorrectKeys();
        //arr.push({ ["ConnectionID1"]: "", ["valueSet1"]: "No", "Key_Set_Name": "", ["TimeStamp1"]: "" })
        //arr.push({ ["ConnectionID2"]: "", ["valueSet2"]: "No", "Key_Set_Name": "", ["TimeStamp2"]: "" })
        //    var obj = [{
        //            "name": "Raj",
        //             "Age":"15",
        //            "RollNumber": "123",
        //            "Marks": "99",

        //        }, {
        //            "name": "Aman",
        //             "Age":"15",
        //            "RollNumber": "223",
        //            "Marks": "69",
        //        },
        //        {
        //            "name": "Aman",
        //            "Age": "15",
        //            "RollNumber": "223",
        //            "Marks": "69",
        //        },
        //           {
        //            "name": "Vivek",
        //             "Age":"13",
        //            "RollNumber": "253",
        //            "Marks": "89",
        //           },
        //        ]
        //    var result = [];
        //    obj.forEach(function (item) {
        //        var index = result.findIndex(x=>x.name == item.name);
        //        if (index < 0) {
        //            result.push(item);
        //        }
        //    });
        //    var uniqueNames = [];
        //    $.each(obj, function (i, el) {
        //        if ($.inArray(el, uniqueNames) === -1) uniqueNames.push(el);
        //    });
        //    var uniqueArray = obj.filter(function (item, pos) {
        //        return obj.indexOf(x=>x.Age == item.Age) == pos;
        //    })

        //var newArray = obj.filter(function (el)
        //{
        //  return el.Age ==15 
        //}
        //);

        //    alert(newArray)

        //var str = localStorage.getItem("Connections")
        //alert(str);

        //var Info = crm_get_feed_PushNotification_MetaDetails("25", "94096", "0");
        //var meta = "";
        //if (Info.table.length > 0) {
        //    meta = Info.table[0].meta;
        //}
        //var ImageUrl = Info.table1[0].logo;
        //var Title = Info.table1[0].title;
        //alert(Info);
        //pubnub.hereNow({
        //    channels: ['grapevine-webrtc-9278023'],
        //    includeUUIDs: true,
        //    includeState: true
        //}).then((response) => {
        //    if (response) {

        //        var CallToAlluser = response.channels[globalChannel].occupants;
        //        //$.each(CallToAlluser, function (i) {
        //        //    if (CallToAlluser[i].uuid != pubnub.UUID) {
        //        //        var Media_Files = { StreamID: "", FileType: "", FileName: "" };
        //        //        webRtcPhone.callUser(CallToAlluser[i].uuid, {
        //        //            myStream: PeerMyVideoStream,
        //        //            Media_Files: Media_Files
        //        //        });
        //        //    }
        //        //})
        //    }
        //});
        //localStorage.clear();
        // fnCount = fnCount + 1;
        //con_count = fnCount;
        //arr.push({ ["ConnectionID"+con_count]: "", ["valueSet"+con_count]: "No" });
        //var obj = arr[con_count];
        //var value=obj["ConnectionID" + con_count];
        //arr = JSON.stringify(arr);
        //localStorage.setItem("Connections", arr);

        //id = localStorage.getItem("Connections");
        //if (!id) {
        //    arr.ConnectionID1 = 1;

        //    id=arr;
        //}
        //else {
        //    id = $.parseJSON(id);
        //    if (!id.ConnectionID1 || id.valueSet1=="No") {
        //        id.ConnectionID1 = 1
        //        id.valueSet1 = "Yes";
        //    } else if (!id.ConnectionID2 || id.valueSet2 == "No") {

        //        id.ConnectionID2 = 2
        //        id.valueSet2 = "Yes";
        //    }
        //}
        //id = JSON.stringify(id);
        //localStorage.setItem("Connections",id);

        //var message = "User has connected:AccountID=0:ConnectionID=0";
        //message = message.split(":");
        //var AccountID = (message[1]).split("=")[1];
        //var ConnectionID = (message[2]).split("=")[1];
        //var id = localStorage.getItem("id");
        //alert(id);
        //if (!id) {
        //    id=1;
        //}
        //localStorage.setItem("id", id);
        //var data = {
        //    "message": "", "Topic": "#VC-101", "title": "Test",
        //    "ImageUrl": "https://cdn.grapevine.work/grapevine.work/feedChannelImages/26/Logo/image/0b3b5522-d9dd-4c1e-896d-76ed9a579396.jpg",
        //    "type": "Message", "FeedChannelID": "25", "ChannelFeedChannelID": "", "FeedID": "9038447"
        //};
        //pubnub.pushNotification({
        //    message:data,
        //    channel: [globalChannel],
        //    meta: {
        //        uuid:"25"
        //    }
        //})
        //$.ajax({
        //    type: "GET",
        //    url: "/workplace/GetJsonString",
        //    async: false,
        //    success: function (response) {
        //        var abc = response;
        //        var abc1 = $.parseJSON(response);;
        //    }
        //});

        // var resuestNonce = generate(9);
        //// alert(resuestNonce);
        // window.location = "truecallersdk://truesdk/web_verify?requestNonce=" + resuestNonce +
        //     "&partnerKey=UV2Nh46ca3a524e854186b960d12b4fb311e8&partnerName=Grapevine1&lang=en&title=Test&loginPrefix=Use&ctaColor=#f5e404"+
        //     "&ctaTextColor=#424242&btnShape=Rectangular";
        // setTimeout(function() {
        //     if( document.hasFocus() ){
        //         // Truecaller app not present on the device and you redirect the user 
        //         // to your alternate verification page
        //         alert("truecaller not installed")
        //     } else {
        //         alert("truecaller installed")
        //         // Truecaller app present on the device and the profile overlay opens
        //         // The user clicks on verify & you'll receive the user's access token to fetch the profile on your 
        //         // callback URL - post which, you can refresh the session at your frontend and complete the user  verification
        //     }
        // }, 600);
        //function initializ(val) {
        //            alert(val);
        //}

        //var obj = {
        //    "App_Name": "Grapevine", "Key_Set_Name": "Grapevine", "Publish_Key": "Pub-1",
        //    "Subscribe_Key": "Sub-1", "Secret_Key": "Secret-1", "UUID": $scope.LoginInfo.loginInfo[0].FeedChannelID
        //};
        //pubnub.connect(obj);
        //var at = toUTF8Array("Test");
        //var abc=at;

        //if (!clicked) {
        //    $(this).attr("clicked","yes");
        //    var withPresence = false;
        //    if (uuid == "25") {
        //        withPresence = true;
        //    }
        //    pubnub.subscribe({ channels: ["test"], withPresence: withPresence });
        //}
        //else {
        //    pubnub.hereNow({
        //        channels: ["test"],
        //        includeUUIDs: true,
        //        includeState: true
        //    },
        //    (status, response) => {
        //        var abc = JSON.stringify(response);
        //    })
        //}

        //pubnu.subscribe({
        //    channel
        //})

        //    pubnub.setState(
        //  {
        //      state: {  "state":"Busy" },
        //      channels: [globalChannel],
        //  },
        //  function (status, response) {
        //      if (status.isError) {
        //          console.log(status);
        //      }
        //      else {
        //          console.log(response);
        //      }
        //  }
        //);
        //pubnub.getState(
        //  {
        //      uuid: uuid,
        //    channels: [globalChannel],
        //  },
        //  function (status, response) {
        //    // handle status, response
        //  }
        //);

        //$.ajax({
        //    type:"GET",
        //    url: "/workplace/IO_here_now",
        //    data: { IO_Account_ID: "1", ChannelName: "", Message: "", sender: "26", uuid: "", ProtocolID: "20031", Presence: "0" },
        //    async:false,
        //    success: function (response) {

        //        var result=$.parseJSON(response);
        //    }
        //})
        //$("#moodforstory").modal("open");
        //$("#main_profile-pages").modal("open");
        //window.location.href = "/workplace/Feeds_UserGroup?FeedChannelID=2611";
        //window.location.href = "intent://EnablePIPMode#Intent;scheme=http;";
        //window.location.href = "intent://ONEDRIVE#Intent;scheme=http;";

        //options = {

        //    // Required. Called when a user selects an item in the Chooser.
        //    success: function (files) {
        //        alert("Here's the file link: " + files[0].link)
        //    },

        //    // Optional. Called when the user closes the dialog without selecting a file
        //    // and does not include any parameters.
        //    cancel: function () {

        //    },

        //    // Optional. "preview" (default) is a preview link to the document for sharing,
        //    // "direct" is an expiring link to download the contents of the file. For more
        //    // information about link types, see Link types below.
        //    linkType: "preview", // or "direct"

        //    // Optional. A value of false (default) limits selection to a single file, while
        //    // true enables multiple file selection.
        //    multiselect: false, // or true

        //    // Optional. This is a list of file extensions. If specified, the user will
        //    // only be able to select files with these extensions. You may also specify
        //    // file types, such as "video" or "images" in the list. For more information,
        //    // see File types below. By default, all extensions are allowed.
        //    extensions: ['.pdf', '.doc', '.docx'],

        //    // Optional. A value of false (default) limits selection to files,
        //    // while true allows the user to select both folders and files.
        //    // You cannot specify `linkType: "direct"` when using `folderselect: true`.
        //    folderselect: false, // or true

        //    // Optional. A limit on the size of each file that may be selected, in bytes.
        //    // If specified, the user will only be able to select files with size
        //    // less than or equal to this limit.
        //    // For the purposes of this option, folders have size zero.
        //    sizeLimit: 1024, // or any positive number
        //};
        //Dropbox.choose(options);
    });
    function getTracks(stream, kind) {
        if (!stream || !stream.getTracks) {
            return [];
        }

        return stream.getTracks().filter(function (t) {
            return t.kind === (kind || 'audio');
        });
    }
    window.AudioContext = window.AudioContext || window.webkitAudioContext;
    var context = new AudioContext();
    var gainNode = context.createGain();
    gainNode.connect(context.destination);
    gainNode.gain.value = 0;
    function createSoundSource(buffer, callback) {
        var soundSource = context.createBufferSource();
        soundSource.loop = true;
        soundSource.buffer = buffer;
        soundSource.start(0, 0 / 1000);
        soundSource.connect(gainNode);
        var destination = context.createMediaStreamDestination();
        soundSource.connect(destination);
        callback(destination.stream);
    }
    function getMp4Stream(callback, file) {
        if (!file || !file.size) {
            alert('Please try again by selecting a valid mp3 file.');
            return;
        }
        var reader = new FileReader();
        reader.file = file;
        Mp_File = reader.file.name;
        reader.onload = (function (e) {
            context.decodeAudioData(e.target.result, function (buffer) {
                createSoundSource(buffer, callback);
            });
        });
        reader.readAsArrayBuffer(reader.file);
    }
    var Mp_File;
    //$(document).on("click", ".GetDropBoxFile", function (e) {
    //var FeedChannelID = $scope.GetAllActivitiesOnActivityID[0].FeedChannelID;
    //var ActivityID = $scope.GetAllActivitiesOnActivityID[0].ActivityID;
    //window.location.href = "intent://DropBoxFile&ActivityID=" + ActivityID + "&FeedChannelID=" + FeedChannelID + "#Intent;scheme=http;";
    //e.stopImmediatePropagation();

    //});
    function Get_Feed_FileObjectPathJsonForLive(FeedID, ObjectID, ActivityID, FeedObjectTypeID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/Get_Feed_FileObjectPathJson",
            async: false,
            data: { FeedID: FeedID, ObjectID: ObjectID, ActivityID: ActivityID, FeedObjectTypeID: FeedObjectTypeID },
            success: function (response) {
                result = response;
            }

        });
        return result;
    }

    $(document).on("click", ".StartLive[LiveType='ActivityLive']", function (e) {
        var media_server = $(this).attr("media_server");
        var FeedID = $(this).attr("FeedID");
        var activityid = $(this).attr("activityid");
        var LiveFrom = $(this).attr("LiveFrom");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var PageFeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
        var FeedByContactid = $("#customer_applicant").val();
        var FeedObjectTypeID = $(this).attr("FeedObjectTypeID");
        var FormatText = "";
        var Upto = $(this).attr("Upto");
        if (Upto == "10" || Upto == "100") {
            FormatText = "nonms";
        }
        else {
            FormatText = "ms";
        }
        if (media_server == "rtmp") {
            FormatText = "media_server";
        }
        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = "";
        var ObjectID = "";
        var MyRole = "Admin";
        var Signal = "LCV"
        if (FeedObjectTypeID == "7") {
            Signal = "LCA";
        }
        var StartDate = today.toShortFormat();
        var FormatAmPm = formatAMPM(new Date());
        StartDate = StartDate + " " + FormatAmPm;
        var Description = "";
        if (PageFeedChannelID == undefined) {
            PageFeedChannelID = "0";
        }
        if (FeedID != "0" && FeedID != undefined) {
            var files = Get_Feed_FileObjectPathJsonForLive(FeedID, "0", "0", "6");
            if (files.length > 0) {
                ObjectID = files[0].ObjectID;
            }
            else {
                ObjectID = get_sequence_FeedID(3);
            }
            insert_Feed_Poll(FeedChannelID, "0", "", "", "0", "", "0.0",
                "", "", "0", "0", "0", "",
                "", "", "", "", "", "0", "",
                "", "0", "", "0", activityid, "", "0",
                "0", "", "", "", media_server);
            var m3u8File = "/" + FeedID + "/master.m3u8";
            var BacthFileName = "SPINLIVE.bat";
            if (media_server == "nonms" || media_server == "ms") {
                m3u8File = "/" + FeedID + "/" + ObjectID + ".webm";
                BacthFileName = "SPINLIVEWEBRTC.bat";
            }
            crm_insert_feed_objects(FeedID, m3u8File, "", "0.0", "2", "0.0", "", ObjectID, "");
            var ffmpeg_path = $rootScope.CDN_PATH + $rootScope.ffmpegpath;
            var rtmpLink = '"-"';
            var filename_type = "webm";
            if (media_server == "rtmp") {
                rtmpLink = '"rtmp://cdn.grapevine.work:1935/live/' + FeedID + '"';
                filename_type = "flv";
            }
            var BatchFileParametres = '"' + ffmpeg_path + '"' + ' ' + rtmpLink + ' ' + '"' + $rootScope.CDN_PATH + '\\grapevine.work\\' + FeedID + '"' + ' ' + '"' + ObjectID + '"' + ' ' + '"' + filename_type + '"';
            crm_insert_feed_video_process_jobs(FeedID, ObjectID, BacthFileName, BatchFileParametres);
            var globalChannel = 'grapevine-webrtc-' + FeedID;
            if (media_server == "HLS" || media_server == "rtmp") {
                window.location.href = "/Grapevine/VideoCall.html?MyFeedChannelID=" + FeedChannelID
                    + "&UserFeedChannelID=" + PageFeedChannelID + "&MyRole=" + MyRole
                    + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate
                    + "&LiveSessionDescription=" + Description + "&media_server=" + media_server
                    + "&ObjectID=" + ObjectID;
            }
            else {
                window.location.href = "/Grapevine/VideoCall.html?MyFeedChannelID=" + FeedChannelID
                    + "&UserFeedChannelID=" + PageFeedChannelID + "&MyRole=" + MyRole
                    + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate
                    + "&LiveSessionDescription=" + Description
                    + "&media_server=" + media_server + "&ObjectID=" + ObjectID;
            }

            return;
        }
        else {
            FeedID = get_sequence_FeedID(1);
        }

        e.stopImmediatePropagation();
    });
    $(document).on("click", ".grouppagelisting[SelectUserForPosting='SelectUserForPosting']", function () {
        var FeedChannelID = $(this).attr("feedchannel_id");
        window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&Page=Group&backpage=" + window.location.href.replace(/&/g, "!");
    })
    $(document).on("click", ".GetTimeLineType[SelectUserForPosting='SelectUserForPosting']", function () {
        var grouptab = $(this).attr("grouptab");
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
                    grouppagelistingfuncIndex(i, response[i].FeedChannelLogo, type, response[i].FeedChannelTitle, response[i].FeedChannelParticiapntTypeID, response[i].FeedChannelContactID, response[i].FeedChannel_ID)

                });
                $(".grouppagelisting").attr("SelectUserForPosting", "SelectUserForPosting");
            }
        });
        function grouppagelistingfuncIndex(thispos, logo, type, FeedChannelTitle, FeedChannelParticiapntTypeID, FeedChannelContactID, FeedChannel_ID) {
            var grouppagelisting = $(".grouppagelisting:first-child")[0].outerHTML;
            if (thispos == "0") {
                $(".ShowAllGroupandPages").html(" ");
            }
            $(".ShowAllGroupandPages").append(grouppagelisting);
            $(".grouppagelisting").eq(thispos).find(".grouppagelisting_logo").attr({ "src": logo, "alt_firstleter": FeedChannelTitle.slice(0, 1) });
            $(".grouppagelisting").eq(thispos).find(".grouppagelisting_title").text(FeedChannelTitle);
            $(".grouppagelisting").eq(thispos).find(".grouppagelisting_type").text(type);
            $(".grouppagelisting").eq(thispos).attr({ "feedchannellogo": logo, "FeedChannelParticiapntTypeID": FeedChannelParticiapntTypeID, "FeedChannelContactID": FeedChannelContactID, "FeedChannel_ID": FeedChannel_ID, "FeedChannelTitle": FeedChannelTitle });
            $(".grouppagelisting").eq(thispos).removeClass("selectPagesworkteamgroup");
            $(".grouppagelisting").eq(thispos).removeClass("SelectGroupPageForManage");
            $(".grouppagelisting").eq(thispos).addClass(GlobalClass);
        }

    })

    $scope.GetHomePageShortsRooms = function (type) {
        if (type == "Reels") {
            crm_feed_get_media_json("50", "1", "0", "0", "0", "1", "0", "1", "0", "0", "", "0");
        }
        else if (type == "Rooms") {
            $scope.HomePageRooms = GetAllRoomsActivities("", "0", "0", "4", "", "1", "20", "0", "0", "1", "", "", "", "");
            setTimeout(function () {

                dom_pxvalue();

            }, 700);

        }

    }

    function GetAllRoomsActivities(SearchString, FeedChannelID, FeedID, ActivityTypeID, Password, PageNo, PageSize, IsResponded, IsActivityByLoginID, IsCohost, FromDatetime, ToDateTime, PastActivitiesOnly, UpcomingActivitiesOnly) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllActivities",
            data: {
                SearchString: SearchString, FeedChannelID: FeedChannelID,
                FeedID: FeedID, ActivityTypeID: ActivityTypeID, Password: Password,
                PageNo: PageNo, PageSize: PageSize, IsResponded: IsResponded,
                IsActivityByLoginID: IsActivityByLoginID, IsCohost: IsCohost,
                FromDatetime: FromDatetime, ToDateTime: ToDateTime,
                PastActivitiesOnly: PastActivitiesOnly, UpcomingActivitiesOnly: UpcomingActivitiesOnly
            },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }

    function crm_feed_get_media_json(FeedObjectTypeID, LatestFlag, PopularFlag,
        SuggestedFlag, SuggestedFeedChannelID,
        PageNo, SearchID,
        FollowingFlag, FeedByFeedChannelID, FeedByFeedChannelFlag,
        SearchString, DonotIncludeFeed) {


        $http.get("/workplace/crm_get_Feed_media_List_JSON?FeedObjectTypeID=" + FeedObjectTypeID + "&LatestFlag=" + LatestFlag + "&PopularFlag=" + PopularFlag +
            "&SuggestedFlag=" + SuggestedFlag + "&SuggestedFeedChannelID=" + SuggestedFeedChannelID + "&PageNo=" + PageNo + "&SearchID=" + SearchID
            + "&FollowingFlag=" + FollowingFlag + "&FeedByFeedChannelID=" + FeedByFeedChannelID
            + "&FeedByFeedChannelFlag=" + FeedByFeedChannelFlag + "&SearchString=" + SearchString + "&DonotIncludeFeed=" + DonotIncludeFeed).then(function mySuccess(response) {

                $scope.HomePageShorts = response.data._AllFeeds;
                setTimeout(function () {

                    dom_pxvalue();

                }, 700);

            });
    }
    function GetCallLogs(FeedChannelID) {
        $http.get("/workplace/GetCallLogs?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            if (FeedChannelID == "0") {
                $scope.AllCallLogs = JSON.parse(response.data.ActionResult.result[0]).table;
            }
            else {
                $scope.SingleCallLogs = JSON.parse(response.data.ActionResult.result[0]);
            }
        });
    }
    $(document).on("click", ".GetAllCallLogs", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        GetCallLogs(FeedChannelID);
    })

    $(document).on("click", ".bindpostedjob", function () {
        $(".ListingCat").removeClass("disabled");
        var jobid = $(".jobid:checked").attr("id");
        $("#post").attr("name", "1");
        crm_feed_ListingContractType();
        get_Units();
    });
    $(document).on("click", ".ReplayLiveVideo", function (e) {
        $("#live_streaming_video").modal("open");
        var FileUrl = $(this).attr("FileUrl");
        var player = document.getElementById("live-remote-video");
        var currentVID = document.getElementById("currentVID");
        currentVID.setAttribute("src", FileUrl);
        player.load();
        player.play();
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".JoinLiveMeeting", function () {
        var FeedID = $(this).attr("FeedID");
        var ObjectID = $(this).attr("ObjectID");
        if (ObjectID == undefined) {
            ObjectID = "0";
        }
        var activityid = $(this).attr("activityid");
        var ActivityTypeID = $(this).attr("ActivityTypeID");
        var ActivityDetails = $(this).attr("ActivityDetails");
        var AdminFeedChannelID = $(this).attr("Admin");
        var IsPassword = $(this).attr("IsPassword");
        var CoHosts = $(this).attr("CoHosts");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (CoHosts == undefined) {
            CoHosts = [];
        }
        else {
            CoHosts = CoHosts.split(",");
        }
        var index = CoHosts.findIndex(x => x == LoginFeedChannelID);
        var Attendees = $(this).attr("Attendees");
        var Role = "";
        var FeedByContactid = $("#customer_applicant").val();
        var ChannelName = "grapevine-webrtc-" + FeedID;
        var StartDate = today.toShortFormat();
        var FormatAmPm = formatAMPM(new Date());
        StartDate = StartDate + " " + FormatAmPm;
        var Signal = "!500.MEET." + LoginFeedChannelID + ".ms." + FeedID;
        if (AdminFeedChannelID == LoginFeedChannelID) {
            Role = "Admin";
        }
        else if (index != -1) {
            Role = "Publisher";
        }
        else {
            Role = "Subscriber";
        }
        if (ActivityTypeID == undefined) {
            ActivityTypeID = "10";
        }
        if (IsPassword == "0" && (ActivityTypeID == "10" || ActivityTypeID == "11")) {
            var FeedObjectTypeID = "105";
            Signal = "LCV";
            if (ActivityTypeID == "11") {
                FeedObjectTypeID = "57";
                Signal = "LCA";
            }
            if (Role == "Admin") {
                $("#livewith_option").modal("open");
                $("#livewith_option").find(".StartLive").attr("FeedID", FeedID);
                $("#livewith_option").find(".StartLive").attr("LiveType", "ActivityLive");
                $("#livewith_option").find(".StartLive").attr("activityid", activityid);
                $("#livewith_option").find(".StartLive").attr("ObjectID", ObjectID);
                $("#livewith_option").find(".StartLive").attr("FeedObjectTypeID", FeedObjectTypeID);
            }
            else {
                var media_server = crm_get_feed_activitiesJsonForLive("0", FeedID, ActivityTypeID, "0");
                media_server = media_server.OnlineDeliveryMethod;
                if (media_server == null || media_server == "" || media_server == undefined) {
                    media_server = $(this).closest(".post-content").find("div[FeedID='" + FeedID + "']").attr("media_server");
                }
                if (media_server == "rtmp") {
                    window.location.href = "intent://RTMP_Live&ObjectID=" + ObjectID + "&MyFeedChannelID=" + LoginFeedChannelID + "&UserFeedChannelID=0&MyRole=" +
                        Role + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate + "&LiveSessionDescription=" +
                        ActivityDetails + "&media_server=" + media_server + "#Intent;scheme=http;";
                }
                else if (media_server == "HLS") {
                    window.location.href = "/Grapevine/VideoCall.html?MyFeedChannelID=" + LoginFeedChannelID
                        + "&UserFeedChannelID=0&MyRole=" + Role
                        + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate
                        + "&LiveSessionDescription=" + ActivityDetails + "&media_server=" + media_server
                        + "&ObjectID=" + ObjectID;
                }
                else {
                    window.location.href = "/Grapevine/VideoCall.html?MyFeedChannelID=" + LoginFeedChannelID
                        + "&UserFeedChannelID=0&MyRole=" + Role
                        + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate
                        + "&LiveSessionDescription=" + ActivityDetails
                        + "&media_server=" + media_server + "&ObjectID=" + ObjectID;
                }
            }
        }
        else {
            var LiveMethod = "Meeting";
            var FeedObjectTypeID = "4";
            if (ActivityTypeID == "10" || ActivityTypeID == "11") {
                LiveMethod = "Live";
                FeedObjectTypeID = "105";
                Signal = "LCV";
                if (ActivityTypeID == "11") {
                    FeedObjectTypeID = "57";
                    Signal = "LCA";
                }
            }
            $(".MeetingDetail").html(ActivityDetails);
            $(".MeetingID").html(LiveMethod + " ID#: " + FeedID);
            $(".LiveMethod").html(LiveMethod + " ID");
            $(".JoinWithPassWord").attr("Role", Role);
            $(".JoinWithPassWord").attr("FeedID", FeedID);
            $(".JoinWithPassWord").attr("ActivityTypeID", ActivityTypeID);
            $(".JoinWithPassWord").attr("Signal", Signal);
            $(".JoinWithPassWord").attr("ObjectID", ObjectID);
            $(".JoinWithPassWord").attr("FeedObjectTypeID", FeedObjectTypeID);
            $(".JoinWithPassWord").attr("activityid", activityid);
            $(".JoinWithPassWord").attr("ActivityDetails", ActivityDetails);
            $(".JoinWithPassWord").html("Join " + LiveMethod);
            $(".MeetingFeedIDdiv").addClass("hide-im");
            $(".MeetingID").removeClass("hide-im");
            if (IsPassword == "1") {
                $("#LiveMeetingPasswordinput").val("");
                $(".divNotPassword").removeClass("hide-im");
                $(".ShareButtonDiv").addClass("hide-im");
            }
            else {
                $(".divNotPassword").addClass("hide-im");
                $(".ShareButtonDiv").removeClass("hide-im");
                if (!media_server) {
                    media_server = "ms";
                }
                var FullUrl = "https://www.grapevine.work/Grapevine/VideoCall.html?MyFeedChannelID=" + LoginFeedChannelID
                    + "&UserFeedChannelID=0&MyRole=" + Role
                    + "&Signal=" + Signal + "&FeedID=" + FeedID + "&StartDate=" + StartDate
                    + "&LiveSessionDescription=" + ActivityDetails
                    + "&media_server=" + media_server + "&ObjectID=" + ObjectID + "&URLShared=Shared&SharedBy=" + LoginFeedChannelID;
                var Link = crm_insert_feed_Short_url("Insert", FullUrl, "");
                $(".ShareButtonDiv").find(".CodedUrlLink").attr("href", "intent://ShareToAnother&amp;" + Link + "#Intent;scheme=https;");
                $(".ShareButtonDiv").find(".CodedUrl").html(Link);
            }
            $("#LiveMeetingPassword").modal("open");
        }
    });
    function crm_get_feed_activitiesJsonForLive(FeedChannelID, FeedID, ActivityTypeID, OptionID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_get_feed_activitiesJson",
            async: false,
            data: { FeedChannelID: FeedChannelID, FeedID: FeedID, ActivityTypeID: ActivityTypeID, OptionID: OptionID },
            success: function (response) {
                result = response;
            }
        });
        return result;
    }

    $(document).on("click", ".SeeallPageGroupWorkCont", function () {
        var participanttypeid = $(this).attr("participanttypeid");
        $(".Titlepopup").html("");
        if (participanttypeid == "15") {
            DeskHomeRightPageGroup("15");
            $(".Titlepopup").html("Your Pages");
        }
        else if (participanttypeid == "7") {
            DeskHomeRightPageGroup("7");
            $(".Titlepopup").html("Your Groups");
        }
        else if (participanttypeid == "9") {
            DeskHomeRightPageGroup("9");
            $(".Titlepopup").html("Your Work Teams");
        }
        else if (participanttypeid == "1") {
            DeskHomeRightPageGroup("1");
            $(".Titlepopup").html("Your Contact");
        }
        $(".pageloader").addClass("showloader");
    });
    function DeskHomeRightPageGroup(FeedChannelParticipantTypeID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/DeskHomeRightPageGroup?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID).then(function mySuccess(response) {
            if (FeedChannelParticipantTypeID == "0") {
                $scope.DeskHomeRightPageGroup = response.data;
                $(".pageloader").removeClass("showloader");
            }
            else {
                $scope.DeskSeeallPageGroup = response.data;
                $("#see_allPagesGroupWorkCont").modal("open");
                $(".pageloader").removeClass("showloader");
            }
        });
    }

    function ActivityCategory() {
        $http.get("/workplace/ActivityCategory").then(function mySuccess(response) {
            $scope.ActivityCategory = response.data;
        });
    }
    function GetLedgerBalance() {
        $.ajax({
            url: "/workplace/GetLedgerBalance",
            type: 'GET',
            data: {},
            async: false,
            success: function (response) {
                $("#BalanceAmountMyLife").html("");
                $("#BalanceAmountMyLife").html(response[0].Currency + '' + response[0].Amount);
            }
        });
    }

    $(document).on("click", ".MakeGroupAdmin", function () {
        var AdminRoleID = $(this).attr("RoleID");
        var ContactID = $(this).attr("ContactID");
        var FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid")
        MakeAdmin(ContactID, FeedChannelID, "1");
    })

    function MakeAdmin(ContactID, FeedChannelID, AdminRoleID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_admin",
            data: { FeedChannelID: FeedChannelID, AdminRoleID: AdminRoleID, ContactID: ContactID, TypeAction: "Add" },
            async: false,
            success: function (response) {
                GetGroupAdminMembers(FeedChannelID, "0");
            }
        })
    }
    $(document).on("click", ".PageClicks", function () {
        var FeedChanneliD = $(".GotoPostPage").attr("FeedChannelID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var ClickTypeID = $(this).attr("ClickTypeID");
        var ButtonID = $(this).attr("ButtonID");
        crm_insert_feed_page_clicks(FeedChanneliD, LoginFeedChannelID, ClickTypeID, ButtonID)
    });
    function crm_insert_feed_page_clicks(FeedChanneliD, ClickbyFeedChannelID, ClickTypeID, ButtonID) {
        $http.get("/workplace/crm_insert_feed_page_clicks?FeedChanneliD=" + FeedChanneliD + "&ClickbyFeedChannelID=" + ClickbyFeedChannelID + "&ClickTypeID=" + ClickTypeID + "&ButtonID=" + ButtonID).then(function mySuccess(response) {

        });
    }

    $(document).on("click", ".FeedInsights", function () {
        var FeedID = $(this).attr("FeedID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        SingleFeed_Insights(LoginFeedChannelID, FeedID, "28");
    });
    function SingleFeed_Insights(LoginFeedChannelID, FeedID, InsightDays) {
        $http.get("/workplace/crm_get_feed_Insights?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedID=" + FeedID + "&InsightDays=" + InsightDays).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);

            $scope.FeedReach = Data.table[0];
            $scope.FeedViews = Data.table1[0];
            $scope.FeedLikes = Data.table2[0];
            $scope.FeedComments = Data.table3[0];
            $scope.FeedShares = Data.table4[0];
            $scope.FeedEngagements = Data.table5[0];
            $scope.FeedTotal = Data.table6[0];
            $scope.ClickList = Data.table7;
            $scope.TotalClicks = Data.table8;

        });
    }
    $scope.contactCompany = function (tabtype) {
        var Data = $("#ProfileCompany").html();
        if (Data.trim() == "") {
            ProfileCompanyAdd(0);
        }
        var From = "Pages";//Only when From Edit Page else do it blank
        contactcompanyModal("open", tabtype, From)

    }
    
    var isProfileCompanyAdd = false;
    function ProfileCompanyAdd(CompanyID) {
        $.ajax({
            type: "GET",
            url: "/web/ProfileCompanyAdd",
            data: {
                CompanyID: CompanyID,
            },
            async: false,
            success: function (response) {
                if (!isProfileCompanyAdd) {
                    isProfileCompanyAdd = true;
                    var result = $compile(response)($scope);
                    $("#ProfileCompany").html(result);
                    setTimeout(function () {

                        $("#ExecutiveCompanyAddressID").formSelect();
                        $("#RegistrationType").formSelect();
                        $("#AddressRegistration").formSelect();
                        basicModal($("#ProfileCompany").find(".modal"));
                    }, 1000);
                }
            }
        })
    };



    $(document).on("click", ".salarytype_grapevine", function (e) {
        get_Units();
    });
    $(document).on("click", ".JobType", function (e) {
        crm_feed_ListingContractType();
    });

    function GetAllGroupPendingList(FeedChannelParticiapantTypeID) {
        $http.get("/workplace/GetAllGroupPendingList?FeedChannelParticiapantTypeID=" + FeedChannelParticiapantTypeID).then(function mySuccess(response) {
            if (FeedChannelParticiapantTypeID == "15") {
                $scope.AllPagesInvitations = response.data;
            }
        });
    }
    $(document).on("click", ".GetAllPagesInvitations", function (e) {
        GetAllGroupPendingList("15");
        crm_get_feed_groups("15", "Suggested", "0", "1", "");
        CountLoad = 0;
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".GetAllLikedPages", function (e) {
        crm_get_feed_groups("15", "Your Pages", "0", "0", "1", "50", "");
        e.stopImmediatePropagation();
    });
    function GetFeaturedImages(ContactID) {
        $http.get("/workplace/GetContactFeatureImages?ContactID=" + ContactID).then(function mySuccess(response) {
            $scope.FeaturedImages = response.data;
        });
    }
    function GetAllFeedLabels(LabelGroupID, FeedChannelID, FeedTypeiD, LoginFeedChannelID) {
        $http.get("/workplace/GetAllFeedLabels?LabelGroupID=" + LabelGroupID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&FeedTypeiD=" + FeedTypeiD).then(function mySuccess(response) {
            $scope.AllFeedLabel = response.data;
        })
    }
    function crm_get_ReportReason() {
        $http.get("/workplace/crm_get_ReportReason").then(function mySuccess(response) {
            $scope.ReportingReason = response.data;
        })
    }
    $(document).on("click", ".GetReportingReason", function (e) {
        crm_get_ReportReason();
        e.stopImmediatePropagation();
    });
    //function crm_feed_activity_type() {
    //    $http.get("/workplace/crm_feed_activity_type").then(function mySuccess(response) {
            
    //        $scope.Crm_ActivityType = response.data;
    //    })
    //}
    
    //$(document).on("click", ".CreateActitivityDetail", function (e) {
    //    crm_feed_activity_type();
    //    $("#CreateEvent").html("Create");
    //    e.stopImmediatePropagation();
    //});
    function GetAllFeedsDetailsForJson(FeedID, FeedChannelID, ParticipantTypeID, ObjectTypeID, ExcludeContactID, DateUpto, ActivityID) {
        if (ObjectTypeID == undefined) {
            ObjectTypeID = "0";
        }
        if (ActivityID == undefined) {
            ActivityID = "0";
        }
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=0&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() + "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=" + FeedChannelID + "&ContactID=&ActivityID=" + ActivityID + "&FeedBy=&PageNo=1&FeedID=" + FeedID + "&SearchString=&ParticipantTypeID=" + ParticipantTypeID + "&ObjectTypeID=" + ObjectTypeID + "&Isposted=1&ExcludeContactID=" + ExcludeContactID + "&DateUpto=" + DateUpto + "&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
            $scope.AllFeeds = response.data;
        });
    }
    $rootScope.GetAllAlbums = function(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum) {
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
            PageSize = "20";
        }
        if (SearchString == undefined) {
            SearchString = "";
        }
        if (IncludePublicAlbum == undefined) {
            IncludePublicAlbum = "0";
        }
        if (ExcludeMediaAlbum == undefined) {
            ExcludeMediaAlbum = "0";
        }
        $http.get("/workplace/GetAllAlbums?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum + "&ExcludeMediaAlbum=" + ExcludeMediaAlbum).then(function mySuccess(response) {
            if (AlbumMode == "1") {
                if (AlbumTypeID == "1") {
                    $scope.AlbumDetails = response.data._AlbumDetails;
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemDetails = response.data._AlbumDetails;
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 1000)
                        CountLoad = 0;
                    }
                    else {
                        $scope.SavedItemDetails = $scope.SavedItemDetails.concat(response.data._AlbumDetails);
                        if (ExcludeMediaAlbum == "1") {
                            $scope.PageNoMusicPriPlaylist = response.data._AlbumDetails[0].PageNo;
                        }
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
                        columnergrid();
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 3000)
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
                    columnergrid();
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
                        $scope.GetAllCollectionSingle = response.data;
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 3000)
                        CountLoad = 0;
                    }
                    else {
                        $scope.GetAllCollectionSingle._AllPhotosAndUploads = $scope.GetAllCollectionSingle._AllPhotosAndUploads.concat(response.data._AllPhotosAndUploads);
                    }
                }
            }
            $(".CreateNewPlayListShowHide").removeClass("hide");
            $(".ShowHideAddDiv").removeClass("hide");
        });
    }
    function GetAllAlbums(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum) {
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
            PageSize = "20";
        }
        if (SearchString == undefined) {
            SearchString = "";
        }
        if (IncludePublicAlbum == undefined) {
            IncludePublicAlbum = "0";
        }
        if (ExcludeMediaAlbum == undefined) {
            ExcludeMediaAlbum = "0";
        }
        $http.get("/workplace/GetAllAlbums?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum + "&ExcludeMediaAlbum=" + ExcludeMediaAlbum).then(function mySuccess(response) {
            if (AlbumMode == "1") {
                if (AlbumTypeID == "1") {
                    $scope.AlbumDetails = response.data._AlbumDetails;
                }
                else {
                    if (PageID == "1") {
                        $scope.SavedItemDetails = response.data._AlbumDetails;
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 1000)
                        CountLoad = 0;
                    }
                    else {
                        $scope.SavedItemDetails = $scope.SavedItemDetails.concat(response.data._AlbumDetails);
                        if (ExcludeMediaAlbum == "1") {
                            $scope.PageNoMusicPriPlaylist = response.data._AlbumDetails[0].PageNo;
                        }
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
                        columnergrid();
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 3000)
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
                    columnergrid();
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
                        $scope.GetAllCollectionSingle = response.data;
                        setTimeout(function () {
                            $(".ShowHideAddDiv").removeClass("hide");
                        }, 3000)
                        CountLoad = 0;
                    }
                    else {
                        $scope.GetAllCollectionSingle._AllPhotosAndUploads = $scope.GetAllCollectionSingle._AllPhotosAndUploads.concat(response.data._AllPhotosAndUploads);
                    }
                }
            }
            $(".CreateNewPlayListShowHide").removeClass("hide");
            $(".ShowHideAddDiv").removeClass("hide");
        });
    }
    $scope.SelectAlbum = function () {
        var AlbumID = this.x.AlbumID;
        var AlbumName = this.x.AlbumName;
        $(".DeleteAlbum").attr("AlbumID", AlbumID);
        $(".DeleteAlbum").attr("AlbumName", AlbumName);
        var FeedID = this.x.FeedID;
        var VisibilityID = this.x.VisibilityID;
        var AlbumDescription = this.x.AlbumDescription;
        var Contributors = this.x.Contributors;
        var ExceptFriendList = this.x.ExceptFriendList;
        var SpecificFriendList = this.x.SpecificFriendList;
        var MemberContactID = "";
        $("#CreateAlbum").attr("Mode", "Edit");
        $("#CreateAlbum").attr("AlbumID", AlbumID);
        $("#AlbumName").val(AlbumName);
        $("#AlbumDescription").val(AlbumDescription);
        $(".SelectContributorsGroupType").removeClass("fwcheck");
        $(".SelectContributorsGroupType[grouptypeid='" + VisibilityID + "']").addClass("fwcheck");
        if (VisibilityID == "3" || VisibilityID == "10" || VisibilityID == "11") {
            $("#AddContributors").prop("checked", true);
            $(".contributorPrivacygroup").addClass("hide");
            $(".contributorPrivacy").removeClass("hide");
            if (Contributors != "" && Contributors != null && Contributors != undefined) {
                MemberContactID = Contributors.split(",");
                $.each(MemberContactID, function (i) {
                    $(".ContributorsFriends[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
                });
            }
        }
        else if (VisibilityID == "5") {
            $("#AddContributors").prop("checked", false);
            $(".contributorPrivacygroup").removeClass("hide");
            $(".contributorPrivacy").addClass("hide");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='5']").prop("checked", true);
            if (ExceptFriendList != "" && ExceptFriendList != null && ExceptFriendList != undefined) {
                MemberContactID = ExceptFriendList.split(",");
                $.each(MemberContactID, function (i) {
                    $(".FriendsExcept[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
                });
            }
        }
        else if (VisibilityID == "6") {
            $("#AddContributors").prop("checked", false);
            $(".contributorPrivacygroup").removeClass("hide");
            $(".contributorPrivacy").addClass("hide");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='6']").prop("checked", true);
            if (SpecificFriendList != "" && SpecificFriendList != null && SpecificFriendList != undefined) {
                MemberContactID = SpecificFriendList.split(",");
                $.each(MemberContactID, function (i) {
                    $(".SpecificFriends[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
                });
            }
        }
        else if (VisibilityID == "8") {
            $("#AddContributors").prop("checked", false);
            $(".contributorPrivacygroup").removeClass("hide");
            $(".contributorPrivacy").addClass("hide");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='6']").prop("checked", true);
            if (SpecificFriendList != "" && SpecificFriendList != null && SpecificFriendList != undefined) {
                MemberContactID = SpecificFriendList.split(",");
                $.each(MemberContactID, function (i) {
                    $(".SpecificFriends[contactid='" + MemberContactID[i].trim() + "']").prop("checked", true);
                });
            }
        }
        else {
            $("#AddContributors").prop("checked", false);
            $(".contributorPrivacygroup").removeClass("hide");
            $(".contributorPrivacy").addClass("hide");
            $(".ShareGroupPrivacyType").prop("checked", false);
            $(".ShareGroupPrivacyType[value='" + VisibilityID + "']").prop("checked", true);
        }
        var FeedChannelID = urlParam("FeedChannelID");
        if (FeedChannelID == undefined || FeedChannelID == "") {
            FeedChannelID = "0";
        }
        $rootScope.GetAllAlbums(AlbumID, "0", "4", AlbumName, FeedChannelID, "1");
        GetAllFeedsDetailsForJson(FeedID, FeedChannelID, "0", "0", "0", "0");
        if (AlbumID == "0") {
            $(".FeedBack_OfAlbum").addClass("hide-im");
        }
        else {
            $(".FeedBack_OfAlbum").removeClass("hide-im");
        }
    }

    $(document).on("click", ".selectAlbum", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var AlbumName = $(this).attr("AlbumName");
        $(".DeleteAlbum").attr("AlbumID", AlbumID);
        $(".DeleteAlbum").attr("AlbumName", AlbumName);
        var FeedID = $(this).attr("FeedID");
        var FeedChannelID = urlParam("FeedChannelID");
        if (FeedChannelID == undefined || FeedChannelID == "") {
            FeedChannelID = "0";
        }
        $rootScope.GetAllAlbums(AlbumID, "0", "4", AlbumName, FeedChannelID, "1");
        GetAllFeedsDetailsForJson(FeedID, FeedChannelID, "0", "0", "0", "0");
        if (AlbumID == "0") {
            $(".FeedBack_OfAlbum").addClass("hide-im");
        }
        else {
            $(".FeedBack_OfAlbum").removeClass("hide-im");
        }
        e.stopImmediatePropagation();
    });

    function SendMessage(pubnubchannel, url, FeedID) {
        var value = "";
        if (url.trim() != "") {
            value = url;
        }
        else {
            value = input.value;
        }
        pubnub.subscribe({ channels: [pubnubchannel], withpresence: true });
        pubnub.publish({
            message: FeedID + "~" + value,
            channel: pubnubchannel,
            storeinhistory: true,
            ttl: 24
        });
        pubnub.signal({
            channel: globalChannel,
            message: "#600." + FeedID + "~" + value + "." + pubnubchannel.replace(".", "!")
        });
    }
    function GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, ParticipantTypeID, SortBy, GroupList, SearchString, FeedTypeID,
        ObjectTypeID, ButtonName, StarredFeed, FeedLabelID, PageID, PageSize, UnreadChat, NonContact) {
        if (ParticipantTypeID == "16") {
            ParticipantTypeID = "0";
        }
        if (!PageID) {
            PageID = "1";
        }
        if (!PageSize) {
            PageSize = "20";
        }
        if (!SearchString) {
            SearchString = "";
        }
        if (!UnreadChat) {
            UnreadChat = "0";
        }
        if (!NonContact) {
            NonContact = "0";
        }
        $http.get("/workplace/GetAllPrefrencesGroupList?ContactID=" + ContactID + "&EntityTypeID=" + EntityTypeID + "&EntityID=" + EntityID
            + "&ParticipantTypeID=" + ParticipantTypeID + "&SortBy=" + SortBy + "&SearchString=" + SearchString
            + "&FeedTypeID=" + FeedTypeID + "&ObjectTypeID=" + ObjectTypeID + "&StarredFeed=" + StarredFeed 
            + "&FeedLabelID=" + FeedLabelID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&UnreadChat=" + UnreadChat + "&NonContact=" + NonContact).then(function mySuccess(response) {
            refreshsuggested = 0;
            $rootScope.chat_refreshsuggested = 0;
            var LabelledFrom = $(".StarredMessageChannel").attr("LabelledFrom");
            if (LabelledFrom == "Preferences" || LabelledFrom == undefined) {
                if (PageID == "1") {
                    if (ParticipantTypeID == "0" || ParticipantTypeID == "1") {
                        $scope.GetAllGroupsAndPages = response.data;
                    }
                    else if (ParticipantTypeID == "7") {
                        $scope.GetAllGroups = response.data;
                    }
                    else if (ParticipantTypeID == "9") {
                        $scope.GetAllWorkteams = response.data;
                    }
                    else if (ParticipantTypeID == "15") {
                        $scope.GetAllPages = response.data;
                    }
                }
                else {
                    slidercount = 0;
                    refreshsuggested = 0;
                    $("body").removeClass("bottomloader");
                    $scope.GetAllGroupsAndPages._Feed_Channel_List = $scope.GetAllGroupsAndPages._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                }
            }
            else if (LabelledFrom == "ChatInbox") {
                if (PageID == "1") {
                    $scope.AllLabelledChats = response.data;
                }
                else {
                    refreshsuggested = 0;
                    $("body").removeClass("bottomloader");
                    $scope.AllLabelledChats._Feed_Channel_List = $scope.AllLabelledChats._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                }
            }
            $(".pageloader").removeClass("showloader");
            if (GroupList == "Grouptab") {
            }
            else {
                $("#GroupAndPages").attr("ParticpantTypeID", ParticipantTypeID);
            }
            $("a[feedchannellogo='{{x.FeedChannelLogo}}']").addClass("hide");
            setTimeout(function () {
                if (ButtonName == "Messages" || ButtonName == "Starred Messages" || ButtonName == "Labelled Messages") {
                    $(".AudioCallTouserChat").removeClass("hide");
                    $(".VideoCallTouserChat").removeClass("hide");
                    $(".ParticipantMessage").removeClass("hide");
                    $(".RefreshAllgroups").children().removeClass("fa-spin");
                    if (ButtonName == "Starred Messages") {
                        $(".gotofeedsgroup").attr("href", "#starredchatmsg_grapevinechat");
                        $(".gotofeedsgroup").addClass("GetChannelsStarredMessages");
                        $(".gotofeedsgroup").addClass("modal-trigger");
                        $(".GetChannelsStarredMessages").removeClass("gotofeedsgroup");
                        $(".GetChannelsStarredMessages").attr("MsgsOf", "Starred");
                    }
                    if (ButtonName == "Labelled Messages") {
                        $(".gotofeedsgroup").addClass("GetChannelsStarredMessages");

                        $(".GetChannelsStarredMessages").removeClass("gotofeedsgroup");
                        $(".GetChannelsStarredMessages").attr("MsgsOf", "Labelled");
                        $(".GetChannelsStarredMessages").attr("FeedLabelID", FeedLabelID);
                    }
                    ShowOnlineUser();
                }
                else {
                    $(".ParticipantMessage").addClass("hide");
                    $(".AudioCallTouserChat").addClass("hide");
                    $(".VideoCallTouserChat").addClass("hide");
                }
            }, 1000)
        });
    }

    function ShowOnlineUser() {
        chat_pubnub;
        pubnub.hereNow({
            channels: [globalChannel],
            includeUUIDs: true,
            includeState: true
        },
            (status, response) => {
                var abc = JSON.stringify(response);
                var result = response.channels[globalChannel].occupants;
                $.each(result, function (i) {
                    $(".gotofeedsgroup[FeedChannelID='" + result[i].uuid + "']").next().find(".userchatprofile").addClass(onlinechatclass);
                })
            });
    }
    function DeskFriends(SearchString, Requested, FeedChannelParticipantTypeID) {
        $http.get("/workplace/SearchAllFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=0&PageID=1&PageSize=20").then(function mySuccess(response) {
            $scope.DeskFriends = response.data;
        });
    }

    function crm_get_feed_groups(FeedChannelParticipantTypeID, grouptab, CommunityGroupTypeID, AdminRoleOnly, PageID, PageSize, SearchString, Sortby) {
        if (PageID == "undefined" || PageID == undefined || PageID == "null" || PageID == null || PageID == "") {
            PageID = "1";
        }
        if (PageSize == "undefined" || PageSize == undefined || PageSize == "null" || PageSize == null || PageSize == "") {
            PageSize = "10";
        }
        if (SearchString == "undefined" || SearchString == undefined || SearchString == "null" || SearchString == null) {
            SearchString = "";
        }
        if (Sortby == "undefined" || Sortby == undefined || Sortby == "null" || Sortby == null) {
            Sortby = "Most Visited";
        }
        $http.get("/workplace/crm_get_feed_groups?FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&CommunityGroupTypeID=" + CommunityGroupTypeID + "&grouptab=" + grouptab + "&AdminRoleOnly=" + AdminRoleOnly + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&Sortby=" + Sortby).then(function mySuccess(response) {
            if (grouptab == "Friends") {
                $scope.crm_get_feed_groupsFriends = response.data;
            }
            else if (grouptab == "Category") {
                $scope.crm_get_feed_groupscategory = response.data;
            }
            else if (grouptab == "Suggested") {
                if (PageID == "1") {
                    $scope.crm_get_feed_groupsSuggested = response.data;
                }
                else {
                    $scope.crm_get_feed_groupsSuggested.PageNo = response.data.PageNo;
                    $scope.crm_get_feed_groupsSuggested._Feed_Channel_List_Created = $scope.crm_get_feed_groupsSuggested._Feed_Channel_List_Created.concat(response.data._Feed_Channel_List_Created);
                }
            }
            else if (grouptab == "Popular Near You") {
                $scope.crm_get_feed_groupsPopular = response.data;
            }
            else {
                if (PageID == "1") {
                    $scope.crm_get_feed_groups = response.data;
                    $scope.crm_get_feed_groups._Feed_Channel_List_Created = response.data._Feed_Channel_List_Created;
                    setTimeout(function () {
                        $('.dropdown-trigger').dropdown();
                    }, 2000)
                } else {
                    slidercount = 0;
                    $scope.crm_get_feed_groups.PageNo = response.data.PageNo;
                    $scope.crm_get_feed_groups._Feed_Channel_List_Created = $scope.crm_get_feed_groups._Feed_Channel_List_Created.concat(response.data._Feed_Channel_List_Created);
                    $('.dropdown-trigger').dropdown();
                }
            }
            $(".pageloader").removeClass("showloader");
            if (PageID == "1") {
                CountLoad = 0;
            }
        });
    }

    $scope.GetGroupsOverCategory = function () {
        $scope.Category = this.x.CRM_FeedWorkTeamType;
        crm_get_feed_groups("7", "Category", this.x.CRM_FeedWorkTeamTypeID, "0", "1", "10");
    }
    function GetGroupCategory() {
        $http.get("/workplace/GetGroupCategory").then(function mySuccess(response) {
            $scope.GroupCategory = response.data;
        })
    }
    function GetNotificationScopeProcedure() {
        $http.get("/workplace/GetNotificationScopeProcedure").then(function mySuccess(response) {
            $scope.NotificationScope = response.data;
        })
    }
    $scope.LikedMoreOpt = function () {
        $scope.LikedMoreData = this.x;
    }
    $scope.getFavouriteDetails = function () {
        $scope.SelectedFavourite = this.x;
        var feedchannelid = this.x.feedchannelid;
        var FeedChannelTitle = this.x.title;
        var seefirstsince = this.x.seefirstsince;
        var Logo = this.x.logo;
        $(".FavouritesMessage").html("You added " + FeedChannelTitle + " on " + seefirstsince);
        $("#moreFavouritesList").find(".SeeFirstPage").attr("FeedChannelID", feedchannelid);
        $("#moreFavouritesList").find(".SeeFirstPage").attr("FeedChannelTitle", FeedChannelTitle);
        $(".FavouritesUserImg").attr("src", Logo);
    }
    $(document).on("click", ".SeeFirstPage", function (e) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $(this).attr("FeedChannelID");
        var FeedChannelTitle = $(this).attr("FeedChannelTitle");
        var SeeFirst = $(this).attr("SeeFirst");

        var Favourites = $(this).attr("Favourites");
        if (Favourites) {
            if (SeeFirst == "True") {
                $(this).removeClass("blue");
                $(this).addClass("grey");
                $(this).text("Added");
                $(this).attr("SeeFirst", "False");
            }
            else {
                $(this).removeClass("grey");
                $(this).addClass("blue");
                $(this).text("Add");
                $(this).attr("SeeFirst", "True");
            }

        }
        if (SeeFirst == "False") {
            SeeFirst = "0";
        }
        else {
            SeeFirst = "1";
        }
        $scope.$apply(function () {
            if ($scope.LikedMoreData) {
                if (SeeFirst == "0") {
                    $scope.LikedMoreData.SeeFirst = "True";
                }
                else {
                    $scope.LikedMoreData.SeeFirst = "False";
                }
            }

        });
        crm_update_feed_SeeFirst(LoginFeedChannelID, FeedChannelID, SeeFirst);


    });
   $scope.Mark_read_unread = function (FeedStatusID) {
    var FeedChannelID = this.x.FeedChannel_ID;
    crm_update_feed_mark_messages(FeedChannelID, FeedStatusID);
   }
   $scope.PinChat = function () {
       var FeedChannelID = this.x.FeedChannel_ID;
       var LoginFeedChannelID = $("#user_FeedChannelID").val();
       var SeeFirst = this.x.SeeFirst;
       if (SeeFirst == 1) {
           SeeFirst = "0";
       }
       else {
           SeeFirst = "1";
       }
       crm_update_feed_message_SeeFirst(LoginFeedChannelID, FeedChannelID, SeeFirst);
   }
   function crm_update_feed_message_SeeFirst(LoginFeedChannelID, FeedChannelID, SeeFirst) {
       $http.get("/workplace/crm_update_feed_message_SeeFirst?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" +
           FeedChannelID + "&SeeFirst=" + SeeFirst).then(function mySuccess(response) {

               $rootScope.RefreshFeedChannels("1", "20");

           });
   }
function crm_update_feed_mark_messages( FeedChannelID, FeedStatusID) {
    var LoginFeedChannelID = $scope.LoginInfo.loginInfo[0].FeedChannelID;
    $http.get("/workplace/crm_update_feed_mark_messages?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" +
            FeedChannelID + "&FeedStatusID=" + FeedStatusID).then(function mySuccess(response) {
                $rootScope.RefreshFeedChannels("1", "20");
            });
}
$scope.Archive_Unarchive_Chat = function (Archive) {
    var FeedChannelID = this.x.FeedChannel_ID;
    crm_update_feed_archive_messages(FeedChannelID, Archive);
}
function crm_update_feed_archive_messages(FeedChannelID, Archive) {
    var LoginFeedChannelID = $scope.LoginInfo.loginInfo[0].FeedChannelID;
    $http.get("/workplace/crm_update_feed_archive_messages?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" +
            FeedChannelID + "&Archive=" + Archive).then(function mySuccess(response) {
                $rootScope.RefreshFeedChannels("1", "20");
            });
}
    function crm_update_feed_SeeFirst(LoginFeedChannelID, FeedChannelID, SeeFirst) {
        $http.get("/workplace/crm_update_feed_SeeFirst?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" +
            FeedChannelID + "&SeeFirst=" + SeeFirst).then(function mySuccess(response) {
               
                    crm_get_feed_SeeFirst("1", "20");
                    if (SeeFirst == "0") {
                        $scope.GetAllUsersFollowing(1, 0, 0, 0, 1, 0);
                    }
                
                
            })
    }
    function crm_get_feed_SeeFirst(PageID, PageSize) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_SeeFirst?LoginFeedChannelID=" + LoginFeedChannelID + "&PageID=" +
            PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
                $scope.FavouritesList = JSON.parse(response.data.ActionResult.result[0]);
            })
    }

    $(document).on("click", ".RemoveLike", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Leave_FeedChannel",
            data: { ContactID: '', FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID, FeedTypeID: "1" },
            async: false,
            success: function (response) {
                $("#LikedPages_" + FeedChannelID).remove();
            }
        });
    });
    $(document).on("click", ".GetGroupAsSorted", function (e) {
        var type = $("#TabType").attr("TabType");
        var SortedType = $(this).attr("SortedType");
        if (type == "Group") {
            crm_get_feed_groups("7", "Your Groups", "0", "0", "1", "20", "", SortedType);
        }
        else if (type == "Workteam") {
            crm_get_feed_groups("9", "Your Work Teams", "0", "0", "1", "20", "", SortedType);
        }
        $("#groupsettingnotifiction").attr("SortedType", SortedType);
        $("#groupsettingfollowing").attr("SortedType", SortedType);
        $("#groupsettingmembership").attr("SortedType", SortedType);
        $("#SortOrderGroup").modal("close");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".NotificationSetting", function (e) {
        var type = $("#TabType").attr("TabType");
        if (type == "Group") {
            crm_get_feed_groups("7", "Your Groups", "0", "0", "1", "20", "", "");
        }
        else if (type == "Workteam") {
            crm_get_feed_groups("9", "Your Work Teams", "0", "0", "1", "20", "", "");
        }
        GetNotificationScopeProcedure();
        e.stopImmediatePropagation();
    });
    $(document).on("keyup", "#SearchGroupForNotification", function (e) {
        var SearchString = $(this).val();
        if (SearchString.length > 3) {
            crm_get_feed_groups("7", "Your Groups", "0", "0", "1", "20", SearchString);
        }
        e.stopImmediatePropagation();
    });
    $(document).on("keyup", "#SearchGroupForMembership", function (e) {
        var SearchString = $(this).val();
        if (SearchString.length > 3) {
            crm_get_feed_groups("7", "Your Groups", "0", "0", "1", "20", SearchString);
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".GetAllDiscover", function (e) {
        var type = $(this).attr("type");
        $scope.DiscoverType = type;
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (type == "Group") {

            crm_get_feed_groups("7", "Friends", "0", "0");
            crm_get_feed_groups("7", "Suggested", "0", "0");
            crm_get_feed_groups("7", "Popular Near You", "0", "0");
            GetGroupCategory();
        }
        else if (type == "Workteam") {
            crm_get_feed_groups("9", "Friends", "0", "0");
            crm_get_feed_groups("9", "Suggested", "0", "0");
            crm_get_feed_groups("9", "Popular Near You", "0", "0");
            GetGroupCategory();
        }
        else if (type == "Page") {
            var SearchString = $("#SearchYourPages").val();
            crm_get_feed_groups("15", "Suggested", "0", "1", SearchString);
            CountLoad = 0;
        }
        else if (type == "Activity") {
            GetAllActivities(LoginFeedChannelID, "0", "1", "20", "0", "0", "1")
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".GetGroupCategory", function (e) {
        GetGroupCategory();
        e.stopImmediatePropagation();
    })

    $(document).on("click", ".GetAllDiscover", function (e) {
       $(".for_you[value=1]").prop("checked",true);
    })
    var refreshsuggested = 0;
    $(window).scroll(function (e) {
        if ($(".friendscroll_event").hasClass("active")) {
            var windowheight = $(window).height();
            var documentheight = $(document).height();
            var scrolltop = $(window).scrollTop();
            var x = windowheight + scrolltop + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");

                if ($("input[name=GrapevineFriendstab][tabfor=CoWorkers]:checked").length>0) {
                    var PageNo = $("#GrapevineCoWorkersstabs_Friends").attr("PageNo");
                    

                    if (refreshsuggested == 0) {
                        PageNo = parseInt(PageNo) + 1;
                        $("#GrapevineCoWorkersstabs_Friends").attr("PageNo", PageNo);
                        
                        refreshsuggested = 1;
                        SearchOtherFriendList("", "1", PageNo, "20", "0", "", "1", "");
                    }
                }
                else if ($("input[name=GrapevineFriendstab][tabfor=Collegemates]:checked").length>0) {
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
    $(document).on("click", ".ShareFeed", function (e) {
        GetAllSuggested("", "1");
        GetAllSharePostToEntities("1", "Share On Messages", "Share", "0", "1", "", "1", "5");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".LeaveGroup", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        $(".MembersAction").attr("FeedChannelID", FeedChannelID);
        $(".MembersAction").attr("FeedChannelID", FeedChannelID);
        e.stopImmediatePropagation();
    })
    $(document).on("click", ".MembersAction", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var ContactID = $("#customer_applicant").val();
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/crm_feed_Leave_FeedChannel",
            data: { ContactID: '', FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID, FeedTypeID: "0" },
            async: false,
            success: function (response) {
                var Type = $(".GetAllFeeds.active").attr("type");
                var ParticipantTypeID = "7";
                if (Type == "Workteam") {
                    ParticipantTypeID = "9";
                    crm_get_feed_groups(ParticipantTypeID, "Your Work Teams", "0", "0");
                }
                else {
                    crm_get_feed_groups(ParticipantTypeID, "Your Groups", "0", "0");
                }
            }
        });
        e.stopImmediatePropagation();
    });
    function chennelfeed() {

        $(".feedscrollload").scroll(function () {

            if ($(this).find(".feedonStart").hasClass("active")) {
                var divid = $(this).find(".feedonStart").attr("href").replace("#", "");
                var windowheight = $(this).height();
                var documentheight = $(this).find(".myfeeddocument").height();
                var scrolltop = $(this).scrollTop();
                var x = scrolltop + windowheight;
                if (x == documentheight || x > documentheight) {
                    var proleng = $(".productcard>.productcarditem").length;
                    var inputlength = $("#" + divid).find(".SearchID").length;
                    var SearchID = $("#" + divid).find(".SearchID")[inputlength - 1];
                    SearchID = $(SearchID).val();
                    pageno = $("#" + divid).find(".PageNo")[inputlength - 1];
                    pageno = $(pageno).val();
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
                        FeedBy = "0";
                    }
                    var ButtonName = $(".GetAllGroups.selected").attr("ButtonName");
                    var ButtonID = $(".MediaChild[Parent='" + ButtonName + "']").attr("value");
                    var ObjectTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("ObjectTypeID");
                    var ParticipantTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("ParticipantTypeID");
                    var FeedTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("FeedTypeID");
                    var ScrollType = $(this).attr("ScrollType");
                    FeedChannelID = $("#channel_profile_section").attr("ContactID");
                    if (FeedChannelID == undefined) {
                        FeedChannelID = "";
                    }
                    if (ScrollType != "Profile") {
                        FeedChannelID = "0";
                    }
                    if (refreshChildFeeds == 0) {
                        refreshChildFeeds = 1;
                        GetChildFeeds(FeedChannelID, "", "", pageno, SearchID, ParticipantTypeID, ButtonName, ObjectTypeID, FeedTypeID, ScrollType);
                    }
                }
            }
        });
    }
    var refreshChildFeeds = 0;
    var first, last;
    $(document).on("click", ".GetYourPagesSearch", function () {
        var SearchString = $("#SearchYourPages").val();
        crm_get_feed_groupsPages("15", "Your Pages", "0", "1", "1", "20", SearchString);
    })
    $("#see_all_Your_Pages").scroll(function (e) {
        if ($("#see_all_Your_Pages").hasClass("open")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find("#PagesHome").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $("#PagesHome").find(".PagesList").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                var SearchString = $("#SearchYourPages").val();
                if (CountLoad == 0) {
                    crm_get_feed_groupsPages("15", "Your Pages", "0", "1", PageNo, "20", SearchString);
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    crm_get_feed_groupsPages("15", "Your Pages", "0", "1", PageNo, "20", SearchString);
                    CountLoad = PageNo;
                }
            }
        }
    });
    $("#create_grapvinediscover").scroll(function (e) {
        if ($("#create_grapvinediscover").hasClass("open")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".Discoverheight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(".Discoverheight").find(".PageDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (CountLoad == 0) {
                    crm_get_feed_groups("15", "Suggested", "0", "1", PageNo, "20", "");
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    crm_get_feed_groups("15", "Suggested", "0", "1", PageNo, "20", "");
                    CountLoad = PageNo;
                }
            }
        }
    });
    $("#create_grapvine-invites").scroll(function (e) {
        if ($("#create_grapvine-invites").hasClass("open")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".Invitesheight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(".Invitesheight").find(".PageDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (CountLoad == 0) {
                    crm_get_feed_groups("15", "Suggested", "0", "1", PageNo, "20", "");
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    crm_get_feed_groups("15", "Suggested", "0", "1", PageNo, "20", "");
                    CountLoad = PageNo;
                }
            }
        }
    });
    $("#groupsettingnotifiction").scroll(function (e) {
        if ($("#groupsettingnotifiction").hasClass("open")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".Notificationheight").height();
            var scrolltop = $(this).scrollTop();

            var x = scrolltop + windowheight;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(".Notificationheight").find(".PageDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                var SortedType = $(this).attr("SortedType");
                var type = $("#TabType").attr("TabType");
                if (CountLoad == 0) {
                    if (type == "Group") {
                        crm_get_feed_groups("7", "Your Groups", "0", "0", PageNo, "20", "", SortedType);
                    }
                    else if (type == "Workteam") {
                        crm_get_feed_groups("9", "Your Work Teams", "0", "0", PageNo, "20", "", SortedType);
                    }
                }
                else if (CountLoad != PageNo) {
                    if (type == "Group") {
                        crm_get_feed_groups("7", "Your Groups", "0", "0", PageNo, "20", "", SortedType);
                    }
                    else if (type == "Workteam") {
                        crm_get_feed_groups("9", "Your Work Teams", "0", "0", PageNo, "20", "", SortedType);
                    }
                }
                CountLoad = PageNo;
            }
        }
    });
    $("#groupsettingmembership").scroll(function (e) {
        if ($("#groupsettingmembership").hasClass("open")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".membershipheight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(".membershipheight").find(".PageDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                var SortedType = $(this).attr("SortedType");
                var type = $("#TabType").attr("TabType");
                if (CountLoad == 0) {
                    if (type == "Group") {
                        crm_get_feed_groups("7", "Your Groups", "0", "0", PageNo, "20", "", SortedType);
                    }
                    else if (type == "Workteam") {
                        crm_get_feed_groups("9", "Your Work Teams", "0", "0", PageNo, "20", "", SortedType);
                    }
                }
                else if (CountLoad != PageNo) {
                    if (type == "Group") {
                        crm_get_feed_groups("7", "Your Groups", "0", "0", PageNo, "20", "", SortedType);
                    }
                    else if (type == "Workteam") {
                        crm_get_feed_groups("9", "Your Work Teams", "0", "0", PageNo, "20", "", SortedType);
                    }
                }
                CountLoad = PageNo;
            }
        }
    });
    $("#groupsettingfollowing").scroll(function (e) {
        if ($("#groupsettingfollowing").hasClass("open")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".Followingheight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(".Followingheight").find(".PageDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                var SortedType = $(this).attr("SortedType");
                var type = $("#TabType").attr("TabType");
                if (CountLoad == 0) {
                    if (type == "Group") {
                        crm_get_feed_groups("7", "Your Groups", "0", "0", PageNo, "20", "", SortedType);
                    }
                    else if (type == "Workteam") {
                        crm_get_feed_groups("9", "Your Work Teams", "0", "0", PageNo, "20", "", SortedType);
                    }
                }
                else if (CountLoad != PageNo) {
                    if (type == "Group") {
                        crm_get_feed_groups("7", "Your Groups", "0", "0", PageNo, "20", "", SortedType);
                    }
                    else if (type == "Workteam") {
                        crm_get_feed_groups("9", "Your Work Teams", "0", "0", PageNo, "20", "", SortedType);
                    }
                }
                CountLoad = PageNo;
            }
        }

    });
    $(window).scroll(function (e) {
        if ($("#yourgroups").hasClass("open")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find("#OthersGroup").height();
            var scrolltop = $(this).scrollTop();

            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $("#OthersGroup").find(".OtherGroupList").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                crm_get_feed_groupsPages("7", "Your Groups", "0", "0", PageNo, "20", "");
            }

        }
    });

    $("#see_all_userfriends").scroll(function (e) {
        if ($("#see_all_userfriends_allfriends").is(":visible")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".see_all_userfriends_allfriendsHeight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(this).find(".see_all_userfriends_allfriendsHeight").find(".PageDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (CountLoad == 0) {
                    GetAllFriendsList(urlParam("Contact_ID"), "0", "0", "0", PageNo, "20", "", "0");
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    GetAllFriendsList(urlParam("Contact_ID"), "0", "0", "0", PageNo, "20", "", "0");
                    CountLoad = PageNo;
                }
            }
        }
        else if ($("#see_all_userfriends_allfriendsrecent").hasClass("active")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".see_all_userfriends_allfriendsrecentHeight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(this).find(".see_all_userfriends_allfriendsrecentHeight").find(".PageDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (CountLoad == 0) {
                    GetAllFriendsList(urlParam("Contact_ID"), "0", "1", "0", PageNo, "20", "", "0");
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    GetAllFriendsList(urlParam("Contact_ID"), "0", "1", "0", PageNo, "20", "", "0");
                    CountLoad = PageNo;
                }
            }
        }
        else if ($("#see_all_userfriends_allfriendsmutual").hasClass("active")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".see_all_userfriends_allfriendsmutualHeight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(this).find(".see_all_userfriends_allfriendsmutualHeight").find(".PageDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (CountLoad == 0) {
                    GetAllFriendsList(urlParam("Contact_ID"), "1", "0", "0", PageNo, "20", "", "0");
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    GetAllFriendsList(urlParam("Contact_ID"), "1", "0", "0", PageNo, "20", "", "0");
                    CountLoad = PageNo;
                }
            }
        }
        else if ($("#see_all_userfriends_allfriendssuggestions").hasClass("active")) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".see_all_userfriends_allfriendssuggestionsHeight").height();
            var scrolltop = $(this).scrollTop();
            var x = scrolltop + windowheight + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $(this).find(".see_all_userfriends_allfriendssuggestionsHeight").find(".PageDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (CountLoad == 0) {
                    GetAllFriendsList(urlParam("Contact_ID"), "0", "0", "1", PageNo, "20", "", "0");
                    CountLoad = PageNo;
                }
                if (CountLoad != PageNo) {
                    GetAllFriendsList(urlParam("Contact_ID"), "0", "0", "1", PageNo, "20", "", "0");
                    CountLoad = PageNo;
                }
            }
        }
    });
   
    $(document).on("keyup", "#SearchYourPages", function () {
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            crm_get_feed_groupsPages("15", "Your Pages", "0", "1", "1", "20", SearchString);
        }
        else if (SearchString.length == 0) {
            crm_get_feed_groupsPages("15", "Your Pages", "0", "1", "1", "20", "");
        }
    });
    $(document).on("change", "#SearchRecentPages", function () {
        var ActivityText = $("#SearchRecentPages").val();
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (ActivityText.length > 2) {
            crm_insert_feed_log_activity("Insert", LoginFeedChannelID, "1", "15", "0", ActivityText);
        }
    });
    function crm_insert_feed_log_activity(ActionType, LogbyFeedChannelID, LogActivityTYpeID, FeedChannelParticipantTypeID, FeedChannelID, ActivityText) {
        $http.get("/workplace/crm_insert_feed_log_activity?ActionType=" + ActionType + "&LogbyFeedChannelID=" + LogbyFeedChannelID + "&LogActivityTYpeID=" + LogActivityTYpeID + "&FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&FeedChannelID=" + FeedChannelID + "&ActivityText=" + ActivityText).then(function mySuccess(response) {
            if (ActionType == "Delete") {
                crm_insert_feed_log_activity("Get", LogbyFeedChannelID, "1", FeedChannelParticipantTypeID, "0", "");
            }
            else {
                $scope.feed_log_activity = response.data;
            }
        });
    }
    $(document).on("click", ".RecentSearch", function (e) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        crm_insert_feed_log_activity("Get", LoginFeedChannelID, "1", "15", "0", "");
        $(".RecentSearchDiv").removeClass("hide");
        $(".SearchDiv").addClass("hide");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SearchfromRecentSearch", function (e) {
        var ActivityText = $(this).attr("ActivityText");
        $("#SearchRecentPages").val(ActivityText);
        var Posts = "0";
        var FeedChannels = "1";
        var ParticipantTypeID = "15";
        get_SearchGrapevine(ActivityText, Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
        $(".RecentSearchDiv").addClass("hide");
        $(".SearchDiv").removeClass("hide");
        e.stopImmediatePropagation();
    });
    $(document).on("keyup", "#SearchRecentPages", function (e) {
        var SearchString = $("#SearchRecentPages").val();
        var Posts = "0";
        var FeedChannels = "1";
        var ParticipantTypeID = "15";
        if (SearchString.length >= 3) {
            get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
            $(".RecentSearchDiv").addClass("hide");
            $(".SearchDiv").removeClass("hide");
        }
        else if (SearchString.length < 3) {
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            crm_insert_feed_log_activity("Get", LoginFeedChannelID, "1", "15", "0", "");
            $(".RecentSearchDiv").removeClass("hide");
            $(".SearchDiv").addClass("hide");
        }
        e.stopImmediatePropagation();
    });
    $(document).on("keyup", "#FilterGroupFriendByName", function (e) {
        var SearchString = $(this).val();
        var Posts = $(this).attr("posts");
        var FeedChannels = $(this).attr("FeedChannels");
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        if (SearchString.length >= 3) {
            get_SearchGrapevine(SearchString, Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
            $("#searchedAllgroupsfriends").removeClass("hide");
            $(".RecentSearchMain").addClass("hide");
        }
        else if (SearchString.length < 3) {
            var LoginFeedChannelID = $("#user_FeedChannelID").val();
            crm_insert_feed_log_activity("Get", LoginFeedChannelID, "1", ParticipantTypeID, "0", SearchString);
            $("#searchedAllgroupsfriends").addClass("hide");
            $(".RecentSearchMain").removeClass("hide");
        }
        e.stopImmediatePropagation();
    });
    $(document).on("change", "#FilterGroupFriendByName", function () {
        var ActivityText = $(this).val();
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if (ActivityText.length > 2) {
            crm_insert_feed_log_activity("Insert", LoginFeedChannelID, "1", ParticipantTypeID, "0", ActivityText);
        }
    });
    $(document).on("click", ".SearchfromRecentSearchName", function (e) {
        var ActivityText = $(this).attr("ActivityText");
        $("#FilterGroupFriendByName").val(ActivityText);
        var Posts = "0";
        var FeedChannels = "1";
        var ParticipantTypeID = $("#FilterGroupFriendByName").attr("ParticipantTypeID");
        get_SearchGrapevine(ActivityText, Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
        $("#searchedAllgroupsfriends").removeClass("hide");
        $(".RecentSearchMain").addClass("hide");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".YourManageGroup", function () {
        var type = $("#TabType").attr("TabType");
        var TypeButton = $(this).attr("TypeButton");
        if (type == "Group") {
            crm_get_feed_groupsPages("7", "Your Groups", "0", "0", "1", "1000", "", "");
        }
        else if (type == "Workteam") {
            crm_get_feed_groupsPages("9", "Your Work Teams", "0", "0", "1", "1000", "", "");
        }
        if (TypeButton == "Workteams") {
            $(".pageheadertitle").html("");
            $(".pageheadertitle").html("Yours Workteam");
            $(".pagePinnedtitle").html("");
            $(".pagePinnedtitle").html("Pinned Workteam");
            $(".pageManagetitle").html("");
            $(".pageManagetitle").html("Workteam You Manage");
            $(".CreateGroupShowhide").hide();
            $(".CreateWorkteamShowhide").show();
        }
        else if (TypeButton == "Groups") {
            $(".pageheadertitle").html("");
            $(".pageheadertitle").html("Yours Groups");
            $(".pagePinnedtitle").html("");
            $(".pagePinnedtitle").html("Pinned Groups");
            $(".pageManagetitle").html("");
            $(".pageManagetitle").html("Groups You Manage");
            $(".CreateGroupShowhide").show();
            $(".CreateWorkteamShowhide").hide();
        }
    });
    function CompanyOnFeedChannelID(FeedChannelID, FilterName, PageID, PageSize) {
        $http.get("/workplace/CompanyOnFeedChannelID?FeedChannelID=" + FeedChannelID + "&FilterName=" + FilterName + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            $scope.CompanyOnFeedChannelIDDetails = response.data;
            var Data = $scope.CompanyOnFeedChannelIDDetails;
            var Company_ID = Data[0].Company_ID;
            $http.get("/web/GetProfileCompanyExecutives?companyId=" + Company_ID).then(function mySuccess(response) {
                $scope.ProfileCompanyExecutives = response.data;
            });
        });
    }

    $(document).on("click", ".BindWorkteamMember", function (e) {
        var FeedChannel_ID = $(this).attr("FeedChannel_ID");
        CompanyOnFeedChannelID(FeedChannel_ID, "", "1", "20");
        $scope.EntityID = $("#EntityID").val();
        $("#TaggedWorkteamMembers").html("");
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
    $(document).on("click", ".SortFilter", function () {
        send();
    });
    function send() {
        $scope.crm_get_feed_groups._Feed_Channel_List_Created = $scope.crm_get_feed_groups._Feed_Channel_List_Created.sort();
    }
    $(document).on("click", ".pinnedgroup", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var Type = $(".GetAllFeeds.active").attr("Type");
        var ParticipantTypeID = "7"
        if (Type == "Workteam") {
            ParticipantTypeID = "9";
        }
        $http.get("/workplace/crm_feed_pin_FeedChannels?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            crm_get_feed_groups(ParticipantTypeID, "Your Groups", "0", "0");
        });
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
    $(document).on("click", ".GetAllFriendsList", function (e) {
        var mode = $(this).attr("mode");
        if (mode == "Recent") {
            GetAllFriendsList(urlParam("Contact_ID"), "0", "1", "0", "1", "20", "", "0");
        }
        else if (mode == "Mutual") {
            GetAllFriendsList(urlParam("Contact_ID"), "1", "0", "0", "1", "20", "", "0");
        }
        else if (mode == "Suggestions") {
            GetAllFriendsList(urlParam("Contact_ID"), "0", "0", "1", "1", "20", "", "0");
        }
        else {
            GetAllFriendsList(urlParam("Contact_ID"), "0", "0", "0", "1", "20", "", "0");
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".RefreshAllgroups", function (e) {
        var ParticipantTypeID = $(".GetAllGroups.selected").attr("ParticipantTypeID");
        var FeedTypeID = $(".GetAllGroups.selected").attr("FeedTypeID");
        var ObjectTypeID = $(".GetAllGroups.selected").attr("ObjectTypeID");
        var ButtonName = $(".GetAllGroups.selected").attr("ButtonName");
        $(this).children().addClass("fa-spin");
        GetHomePageGroups(ParticipantTypeID, FeedTypeID, ObjectTypeID, ButtonName, "0");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SearchFeedChannels", function (e) {
        if ($('#activities').is(':visible')) {
            $(".pageloader").addClass("showloader");
            if ($("a.[href='#link_Feed_section']").hasClass("active")) {
                $rootScope.RefreshFeedChannels("1", "20");
            }
            else {
                var ButtonName = $(".GetAllGroups.selected").attr("ButtonName");
                var FeedTypeID = "";
                var ObjectTypeID = "";
                var ParticipantTypeID = "";
                if (ButtonName == "Activities" || ButtonName == "Media" || ButtonName == "Lists") {
                    var ButtonID = $(".MediaChild[Parent='" + ButtonName + "']").attr("value");
                    FeedTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("FeedTypeID");
                    ObjectTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("ObjectTypeID");
                    ParticipantTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("ParticipantTypeID");
                }
                var SearchString = $(this).next().find("#filterchannel").val();
                GetChildFeeds("0", "User", SearchString, "1", "0", ParticipantTypeID, ButtonName, ObjectTypeID, FeedTypeID, "");
            }
        }
    });
    function GetGroupEntityCountjson(ButtonID, ParentButtonID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetGroupEntityCountjson",
            data: { ButtonID: ButtonID, ParentButtonID: ParentButtonID },
            async: false,
            success: function (response) {
                result = response;
                if (ButtonID == "0" && ParentButtonID == "0") {
                    $scope.PreferenceButtons = response;
                }
            }
        });
        return result;
    }

    $(document).on("click", ".GetAllGroups", function (e) {
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        var btnFrom = $(this).attr("btnFrom");
        var ButtonName = $(this).attr("ButtonName");
        $(".GetAllGroups").removeClass("selected");
        $(this).addClass("selected");

        if (!$(this).hasClass("active") || btnFrom == "Home") {
            $(".GetAllGroups").removeClass("active");
            $(this).addClass("active");
            //$(".pageloader").addClass("showloader");

            if (ButtonName == "Activities" || ButtonName == "Media" || ButtonName == "Lists") {

                var ParentButtonID = $(this).attr("ButtonID");
                var childbutton = GetGroupEntityCountjson("0", ParentButtonID);
                var ButtonID = $(this).find(".MediaChild").attr("value");
                var index = childbutton.findIndex(x => x.ButtonID == ButtonID);
                var FeedTypeID = "0";
                var ObjectTypeID = "0";
                var FeedChannelParticipantTypeID = "0";
                if (childbutton[index]) {
                    FeedTypeID = childbutton[index].FeedTypeID;
                    ObjectTypeID = childbutton[index].ObjectTypeID;
                    FeedChannelParticipantTypeID = childbutton[index].FeedChannelParticipantTypeID;
                }
                $(this).find(".MediaChild").attr("FeedTypeID", FeedTypeID);
                $(this).find(".MediaChild").attr("ObjectTypeID", ObjectTypeID);
                $(this).find(".MediaChild").attr("ParticipantTypeID", FeedChannelParticipantTypeID);
            }
            $rootScope.RefreshFeedChannels("1", "20");
        }

        if (ButtonName == "Messages") {
            if (isMobile.any()) {
                $("#AllChannels_Popup").modal("open");
                window.location.href = "intent://GetAllPermissions#Intent;scheme=https;";
            }
            else {
                
                window.open("/Grapevine/Index.html?OpenDesktopChat=Yes", "_blank");
                //$("#DeskTopChat").modal("open");
            }

        }
    });
    
  

    $(document).on("click", ".RefreshFeedChannels", function (e) {
        var FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
        var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
        var User_FeedChannelID = $("#user_FeedChannelID").val();
        var pubnubchannel = "";
        if (ParticipantTypeID == "1") {
            if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
            }
            else {
                pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
            }
        }
        else {
            pubnubchannel = FeedChannelID;
        }
        ChatMessageChannel = "";
        $rootScope.RefreshFeedChannels("1", "20");
        $("#AllMessages").html("");
    });

    function GrouptabsScroll() {
        $(".linkboardtabs>div[id]").scroll(function (e) {
            var windowheight = $(this).height();
            var documentheight = $(this).find(".getlength").height();
            var scrolltop = $(this).scrollTop();
            var id = $(this).attr("id");
            var x = windowheight + scrolltop + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = "1";
                if (id == "home_workteam" || id == "media") {
                    PageNo = $("#" + id).find(".gotofeedsgroup").last().attr("PageNo");
                }
                else if (id == "activities") {
                    PageNo = $("#activities").find(".getprofiledata").last().attr("PageNo");
                }
                PageNo = parseInt(PageNo) + 1;
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    $rootScope.RefreshFeedChannels(PageNo, "20");
                }
            }
        });
    }


    $(document).on("keyup", ".SearchChatFeedChannels", function () {
        var value = $(this).val().trim();
        if (value.length > 3 || value == "") {
            $rootScope.RefreshFeedChannels("1", "20", "keyup");
        }
    })

    $rootScope.RefreshFeedChannels = function (PageID, PageSize, type, LabelID,SearchString) {
        var UnreadChat = "0";
        var NonContact = "0";
        
        var ParticipantTypeID = $(".GetAllGroups.selected").attr("ParticipantTypeID");
        var FeedTypeID = $(".GetAllGroups.selected").attr("FeedTypeID");
        var ObjectTypeID = $(".GetAllGroups.selected").attr("ObjectTypeID");
        var ButtonName = $(".GetAllGroups.selected").attr("ButtonName");
        if (ButtonName == "Activities" || ButtonName == "Media" || ButtonName == "Lists") {
            var ButtonID = $(".MediaChild[Parent='" + ButtonName + "']").attr("value");
            FeedTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("FeedTypeID");
            ObjectTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("ObjectTypeID");
            ParticipantTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("ParticipantTypeID");
        }
        if (ButtonName == "Messages" && type != "keyup") {
            $(".broadcast_on_linkboardmsgbtn").removeClass("d-none");
            $(".broadcast_on_linkboardmsgbtn").show();
            $(".search_on_linkboardmsgbtn").hide();
        }
        else {
            $(".broadcast_on_linkboardmsgbtn").addClass("d-none");
            $(".search_on_linkboardmsgbtn").show();
        }
        if (PageID == "" || PageID == undefined || PageID == null) {
            PageID = "1";
        }
        if (PageSize == "" || PageSize == undefined || PageSize == null) {
            PageSize = "20";
        }
        if (type == "Get Groups") {
            ParticipantTypeID = "7";
        }
        else if (type == "Get Workteams") {
            ParticipantTypeID = "9";
        }
        else if (type == "Get Business") {
            ParticipantTypeID = "15";
        }
        else if (type == "Get Contacts") {
            ParticipantTypeID = "1";
        }
        else if (type == "Get UnreadChats") {
            UnreadChat = "1";
        }
        else if (type == "Non-Contacts") {
            NonContact = "1";
        }
        else if (type == "Load Desktop Channels") {
            ParticipantTypeID = "0";
            FeedTypeID = "1";
            ObjectTypeID = "0";
            ButtonName = "Message";
        }
        else if(type=="Labelled"){
            ButtonName="Labelled Channels";
        }
        if (!LabelID) {
            LabelID = "0";
        }
        if (!ParticipantTypeID && urlParam("OpenDesktopChat") == "Yes") {
                ParticipantTypeID="0";
        }
        if (!FeedTypeID && urlParam("OpenDesktopChat") == "Yes") {
            FeedTypeID = "1";
        }
        if (!ObjectTypeID && urlParam("OpenDesktopChat") == "Yes") {
            ObjectTypeID = "0";
        }
        if (!ButtonName && urlParam("OpenDesktopChat") == "Yes") {
            ButtonName = "Message";
        }
        GetHomePageGroups(ParticipantTypeID, FeedTypeID, ObjectTypeID, ButtonName, LabelID, PageID, PageSize,UnreadChat,NonContact,SearchString);
    }

    $(document).on("click", ".UpdateLabelName", function (e) {
        var FeedLabelName = $("#ChangeLabelName").val();
        var FeedLabelID = $("#ChangeLabelName").attr("FeedLabelID");
        var AddedbyFeedChannelID = $("#ChangeLabelName").attr("AddedbyFeedChannelID");
        var FeedLabelGroupID = $("#ChangeLabelName").attr("FeedLabelGroupID");
        var FeedLabelType = $("#ChangeLabelName").attr("FeedLabelType");
        var LabelColor = $("#ChangeLabelName").attr("LabelColor");
        var FeedChannelID = $("#user_FeedChannelID").val();
        if (AddedbyFeedChannelID == FeedChannelID) {
            $(".LabelHeader").html(FeedLabelName);
            crm_insert_feed_label(FeedLabelGroupID, FeedLabelName, LabelColor, FeedLabelType, FeedLabelID);
        }
        else {
            M.toast({ html: "You can't update the label name." }, 1000);
        }
        e.stopImmediatePropagation();
    });

    $(document).on("click", ".UpdateLabelColor", function (e) {
        var FeedLabelName = $("#ChangeLabelName").val();
        var FeedLabelID = $("#ChangeLabelName").attr("FeedLabelID");
        var AddedbyFeedChannelID = $("#ChangeLabelName").attr("AddedbyFeedChannelID");
        var FeedLabelGroupID = $("#ChangeLabelName").attr("FeedLabelGroupID");
        var FeedLabelType = $("#ChangeLabelName").attr("FeedLabelType");
        var LabelColor = $(this).find("span").attr("getcolor");
        $scope.LabelledColor = LabelColor;
        $(".LabelColor").css("background", LabelColor);
        $(".UpdateLabel").css("color", LabelColor);
        var FeedChannelID = $("#user_FeedChannelID").val();
        if (AddedbyFeedChannelID == FeedChannelID) {
            $(".LabelHeader").html(FeedLabelName);
            crm_insert_feed_label(FeedLabelGroupID, FeedLabelName, LabelColor, FeedLabelType, FeedLabelID);
        }
        else {
            M.toast({ html: "You can't update the label color." }, 1000);
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".StarredMessageChannel", function (e) {
        var FilterType = $(this).attr("filtertype");
        var FeedLabelID = $(this).attr("FeedLabelID");
        var LabelID = "";
        var ButtonName = "";
        var Starred = "0";
        if (FilterType == "Labels") {
            var LabelColor = $(this).attr("LabelColor");
            $scope.LabelledColor = LabelColor;
            var LabelName = $(this).attr("LabelName");
            var ItemsCount = $(this).attr("ItemsCount");
            var AddedbyFeedChannelID = $(this).attr("AddedbyFeedChannelID");
            var FeedLabelGroupID = $(this).attr("FeedLabelGroupID");
            var FeedLabelType = $(this).attr("FeedLabelType");
            $(".LabelColor").css("background", LabelColor);
            $(".LabelHeader").html(LabelName);
            $("#ChangeLabelName").val(LabelName);
            $("#ChangeLabelName").attr("FeedLabelID", FeedLabelID);
            $("#ChangeLabelName").attr("AddedbyFeedChannelID", AddedbyFeedChannelID);
            $("#ChangeLabelName").attr("FeedLabelGroupID", FeedLabelGroupID);
            $("#ChangeLabelName").attr("FeedLabelType", FeedLabelType);
            $("#ChangeLabelName").attr("LabelColor", LabelColor);
            $(".LabelItems").html(ItemsCount + " Items");
            ButtonName = "Labelled Messages";
            LabelID = $(this).attr("FeedLabelID");
            Starred = "0";
        }
        else if (FilterType == "Starred") {
            ButtonName = "Starred Messages";
            LabelID = "0";
            Starred = "1";
        }
        var FeedChannelID = "0";
        var CustomFriendListID = "0";
        if ($("#teammessages").hasClass("open")) {
            FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
            CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
        }
        else {
            $("#label_grapevinechat").modal("close");
            $("#preferences_onmsg").modal("close");
        }

        GetHomePageGroups("0", "1", "0", ButtonName, LabelID);
        var LabelledFrom = $(this).attr("LabelledFrom");
        if (LabelledFrom == "ChatInbox") {
            GetAllStarredMessage(FeedChannelID, "0", "1", "", CustomFriendListID, "0", Starred, LabelID);
            $("#label_detail_grapevinechat").modal("open");
        }
        e.stopImmediatePropagation();
    });

    $(document).on("click", ".DeleteLabel", function (e) {
        var FeedLabelID = $("#ChangeLabelName").attr("FeedLabelID");
        var AddedbyFeedChannelID = $("#ChangeLabelName").attr("AddedbyFeedChannelID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        if (AddedbyFeedChannelID == FeedChannelID) {
            DeleteLabel(FeedLabelID);
            GetAllFeedLabels("1", "0", "1", $("#user_FeedChannelID").val());
        } else {
            M.toast({ html: "You can't delete the label." }, 1000);
        }
        e.stopImmediatePropagation();
    });

    function DeleteLabel(FeedLabelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/DeleteLabelByID",
            data: { FeedLabelID: FeedLabelID },
            async: false,
            success: function (response) {
            }
        })
    }
    function GetHomePageGroups(ParticipantTypeID, FeedTypeID, ObjectTypeID, ButtonName, LabelID, PageID, PageSize, UnreadChat, NonContact, SearchString) {
        var ContactID = $("#customer_applicant").val();
        var EntityTypeID = $("#EntityTypeID").val();
        var EntityID = $("#EntityID").val();
        var SortBy = $("#SortItems").find(".sortby:checked").attr("SortType");
        var ParticipantType = ButtonName;
        var StarredFeed = "";
        var FeedLabelID = "";
        
        ParticipantType = "Your " + ButtonName;
        if (ButtonName == "Starred Messages") {
            StarredFeed = "1";
            FeedLabelID = "0";
        }
        else if (ButtonName == "Labelled Messages" || ButtonName == "Labelled Channels") {
            StarredFeed = "0";
            FeedLabelID = LabelID;
        }
        else if (ButtonName == "Messages" && !SearchString) {
            SearchString = $(".SearchChatFeedChannels").val();
        }
        else {
            StarredFeed = "0";
            FeedLabelID = "0";
        }
        if (PageID == "" || PageID == undefined || PageID == null) {
            PageID = "1";
        }
        if (PageSize == "" || PageSize == undefined || PageSize == null) {
            PageSize = "20";
        }
        if ($('#activities').is(':visible') && !SearchString) {
            SearchString = $('#activities').find("#filterchannel").val();
        }
        if (!UnreadChat) {
            UnreadChat = "0";
        }
        if (!NonContact) {
            NonContact = "0";
        }
        GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, ParticipantTypeID, SortBy, "", SearchString, FeedTypeID,
            ObjectTypeID, ButtonName, StarredFeed, FeedLabelID, PageID, PageSize,UnreadChat,NonContact);

        $(".ParticipantTypes").html(ParticipantType);
        $(".GetSortItems[grouplist='GroupPopUp']").attr("ParticipantTypeID", ParticipantTypeID);
        if ($(".GetAllGroups.selected").length > 0) {
            $(".PostFloat_Participant[btnType!='plus_btn']").removeClass("d-none");
        }
    }

    $("#select_workteam_group").scroll(function (e) {
        var windowheight = $("#select_workteam_group").height();
        var searchfriends = $("#select_workteam_group").attr("SearchType");
        var documentheight = $(this).find(".modal-content").height();
        var scrolltop = $("#select_workteam_group").scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $("#select_workteam_group").find(".SelectFeedChannelForActivity").last().attr("PageNo");
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                var ParticipantTypeID = "1";
                if ($("#grapevine_camera").hasClass("open")) {
                    ParticipantTypeID = "0"; Fi
                }
                get_SearchGrapevine($(".filterActivityParticipant").val(), "0", "1", ParticipantTypeID, "0", "1", PageNo, "20");
            }

        }

    });
    $("#searchAllgroupsfriends").scroll(function (e) {

        var windowheight = $(this).height();

        var documentheight = $(this).find("#searchedAllgroupsfriends").height();
        var scrolltop = $(this).scrollTop();

        var x = windowheight + scrolltop + 5;

        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var participanttypeid = "0";
            var PageNo = "1";
            var type = $("#TabType").attr("TabType");
            if (type == "Friends") {
                participanttypeid = "1";
                PageNo = $(".SearchGrapevineFriendsContent").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
            }
            else {
                participanttypeid = $(".SearchGrapevineContent").find(".gotofeedsgroup").last().attr("participanttypeid");
                PageNo = $(".SearchGrapevineContent").find(".gotofeedsgroup").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
            }
            if (CountLoad == 0) {
                get_SearchGrapevine("", "0", "1", participanttypeid, "0", "1", PageNo, "20");
                CountLoad = PageNo;
            }
            if (CountLoad != PageNo) {
                get_SearchGrapevine("", "0", "1", participanttypeid, "0", "1", PageNo, "20");
                CountLoad = PageNo;
            }
        } else {
            $("body").removeClass("bottomloader");
        }
    });
    $(document).on("click", "#filterChatclear", function (e) {
        var participanttypeid = $(".GetAllGroups.selected").attr("participanttypeid");
        if (participanttypeid == "16") {
            participanttypeid = "0";
        }
        GetAllChatParticipants($(".filterChatParticipant").val(), participanttypeid, "1", "20");
        e.stopImmediatePropagation();
    });
    $(document).on("keyup", ".filterChatParticipant", function () {
        var value = $(this).val().trim();
        var participanttypeid = $(".GetAllGroups.selected").attr("participanttypeid");
        if (participanttypeid == "16") {
            participanttypeid = "0";
        }

        if (participanttypeid == undefined) {
            participanttypeid = "0";
        }
        if (value.length > 3) {
            GetAllChatParticipants(value, participanttypeid, "1", "20");
        }
    })
    $(document).on("click", "#filterActivityclear", function (e) {
        var participanttypeid = $(".GetAllGroups.selected").attr("participanttypeid");
        if (participanttypeid == "16" || participanttypeid == undefined) {
            participanttypeid = "0";
        }
        if ($("#grapevine_camera").hasClass("open")) {
            participanttypeid = "0";
        }
        get_SearchGrapevine($(".filterActivityParticipant").val(), "0", "1", participanttypeid, "0", "1", "1", "20");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".PostFloat_Participant,.PostFloat_Participant_plus", function (e) {
        var participanttypeid = $(".GetAllGroups.selected").attr("participanttypeid");
        var btnType = $(this).attr("btnType");
        if (!btnType) {
            btnType = "";
        }
        if ($(this).hasClass("PostFloat_Participant_plus")) {
            participanttypeid = "0";
        }
        var pageheadertitle = "";
        if (participanttypeid == undefined) {
            participanttypeid = "0";
        }
        if (participanttypeid == "9") {
            pageheadertitle = "Your Workteams";
        }
        else if (participanttypeid == "7") {
            pageheadertitle = "Your Groups";
        }
        else if (participanttypeid == "15") {
            pageheadertitle = "Your Pages";
        }
        else if (participanttypeid == "0") {
            pageheadertitle = "Users";
            participanttypeid = "0";
            var SenderName = $scope.LoginInfo.loginInfo[0].name;
            var url = SenderName + " has invited you to join Grapevine, please click on link below. http://play.google.com/store/apps/details?id=com.oxyzenhomes.grapevine";
            url = "intent://ShareToAnother&" + url + "#Intent;scheme=https";
            $(".ShareInvitationLink").attr("href",url);
            window.location.href = "intent://GetContactsList#Intent;scheme=https;";
            //ReturnPartial("_ChatParticipantList");
        }
        else if (participanttypeid == "18") {
            pageheadertitle = "News";
        }

        $(".pageheadertitle").html(pageheadertitle);
        GetAllChatParticipants("", participanttypeid, "1", "20", btnType);
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SelectEventParticipants", function (e) {
        if ($(this).attr("MyTimeLine") != undefined) {
            var FeedChannelID = $("#user_FeedChannelID").val();
            $("#CreateEvent").attr("FeedChannelID", FeedChannelID);
            $("#CreatePoll").attr("FeedChannelID", FeedChannelID);
        }
        else {
            $(".pageloader").addClass("showloader");

            get_SearchGrapevine("", "0", "1", "1", "0", "1", "1", "20");
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SelectFeedChannelForActivity[spin!='spin'][LiveVideo!='LiveVideo']", function (e) {
        var FeedChannelID = $(this).attr("FeedChannelID");
        if ($("#create_grapvineactivity").hasClass("open")) {
            $("#CreateEvent").attr("FeedChannelID", FeedChannelID);
            $("#CreatePoll").attr("FeedChannelID", FeedChannelID);
            $("#select_workteam_group").modal("close");
        }
        else if ($("#create_grapvinelisting").hasClass("open")) {
            $("#CreateListingJob").attr("FeedChannelID", FeedChannelID);
            $("#select_workteam_group").modal("close");
            $("#post").attr("FeedChannelID", FeedChannelID);
            var FeedChannelTitle = $(this).attr("feedchanneltitle");
            var participanttypeid = $(this).attr("participanttypeid");
            var feedchannelgroupid = $(this).attr("feedchannelgroupid");
            var feedchannelid = $(this).attr("feedchannelid");
            var imageforjob = $(this).attr("imageforjob")
            $("#bindmodelortimeline").text(FeedChannelTitle);
            $("#bindmodelortimeline").attr("FeedChannelTitle", FeedChannelTitle);
            $("#bindmodelortimeline").attr("participanttypeid", participanttypeid);
            $("#bindmodelortimeline").attr("feedchannelgroupid", feedchannelgroupid);
            $("#bindmodelortimeline").attr("feedchannelid", feedchannelgroupid);
            $("#bindmodelortimeline").attr("imageforjob", imageforjob);
            $("#CreateListingJob").removeClass("disabled");
        }
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".CreateActitivityDetail", function (e) {
        $("#CreateEvents_page").modal("open");
    });

    
    function getMonday(d) {
        d = new Date(d);
        
        var day = d.getDay();
        var diff = d.getDate() - day + (day == 0 ? -6 : 1); // adjust when day is sunday
        return new Date(d.setDate(diff));
    }
    function getSunday(d) {
        d = new Date(d);

        var day = d.getDay();
        var diff = d.getDate() - day + (day == 0 ? 6 : 1); // adjust when day is sunday
        diff = diff + 6;
        return new Date(d.setDate(diff));
    }
   
    $(document).on("click", ".EventType_Input", function (e) {
        var name = $("#user_name").val();
        var image = $("#user_image").val();
        $(".Login_User").html(name);
        $(".Login_UserImage").attr("src", image);
    });
    $(document).on("click", ".ToEventDetails", function (e) {
        var ActivityTypeID = $(".event_type:checked").val();
        
        var ename = $("#Event_name").val();
        var discription = $(".Event_Description").val();
    
        var host = "Hosted by" + " " + hname;
        var pid = $(".privacy_input:checked").text();
        var edate = $("#Event_sDate").val();
        var etime = $("#Event_sTime").val();
        var d3 = edate + " " + etime;
        var createventid= $(".CreateEvent_Input:checked").val();
        var location = $(".Location_Input:checked").val();
        var offlocation = $(".EventAddress").html();
        var getlocation = createventid + " " + location;
        var getofflocation = createventid + " " + offlocation;
        if (ActivityTypeID == "2"
            || ActivityTypeID == "3" || ActivityTypeID == "5" || ActivityTypeID == "6" || ActivityTypeID == "7" || ActivityTypeID == "9") {
            $(".SetLocation").html(getofflocation);
            
        }
        else if (ActivityTypeID == "4" || ActivityTypeID == "1" || ActivityTypeID == "8"
            || ActivityTypeID == "10" || ActivityTypeID == "11") {
            $(".SetLocation").html(getlocation);
        }
       
        $(".setprivacy").html(pid);
        $(".seteventname").html(ename);
        $(".setdatetime").html(d3);
        $(".setdescription").html(discription);
        $(".setcohostname").html(host);
    });
    $(document).on("change", "#Pollpaid", function () {
        if ($(this).prop("checked") == false) {
            $("#PollCurrency").attr("disabled", "disabled");
            $("#PollAmount").attr("disabled", "disabled");
        }
        else {
            $("#PollCurrency").removeAttr("disabled");
            $("#PollAmount").removeAttr("disabled");
        }
    })
   
    $(document).on("change", "#Event_CoverPhoto", function () {
        var path = [];
        resizePhotos(this).then((response) => {
            for (var i = 0; i < $("#Event_CoverPhoto").get(0).files.length; ++i) {
                path.push(URL.createObjectURL($("#Event_CoverPhoto").get(0).files[i]));
                $("#Event_CoverPhotoSrc").attr("src", path[i]);
            }
        })
    });
   
    $(document).on("click", ".EventType_Input", function (e) {
        if ($(this).prop("checked")) {
            $("#EventDetails_page").modal("open");
        }
    });
   
    $(document).on("click", "#Event_Create", function (e) {
        var ActivityTypeID = $(this).attr("ActivityTypeID");
        var ActivityDescription = $(".Event_Description").val();
        var ActivityImagePath = "";
        var ActivityDetails = $("#Event_name").val();
        var AllowMembers = "0";
        var AllowPeopleOption = "0";
        var PaidPoll = "0";
        var ActivityCurrency = "";
        var ActivityAmount = "";
        var ActivityCategoryID = $(".select_category").val();
        var EventStartDate = $("#Event_sDate").val();
        EventStartDate = EventStartDate.replace(",", "").split(" ");
        //EventStartDate =["Jul","25","2022"]
        var startMonth = month.findIndex(x => x == EventStartDate[0]);

        startMonth = startMonth + 1;
      /*  startMonth = parseInt(startMonth);*/
        //if (startMonth < 10) {
        //    startMonth = "0" + startMonth;
        //}

        var startDate = EventStartDate[1];
        var startYear = EventStartDate[2];

        EventStartDate = startMonth + "-" + startDate + "-" + startYear;
       

        var EventStartTime = $("#Event_sTime").val();
        

        var EventEndDate = $("#Event_eDate").val();
        EventEndDate = EventEndDate.replace(",", "").split(" ");
        var endMonth = month.findIndex(x => x == EventEndDate[0]);

        endMonth = endMonth + 1;
        //endMonth = parseInt(endMonth);
        //if (endMonth < 10) {
        //    endMonth = "0" + endMonth;
        //}

        var endDate = EventEndDate[1];
        var endYear = EventEndDate[2];

        EventEndDate = endMonth + "-" + endDate + "-" + endYear;

        var EventEndTime = $("#Event_eTime").val();
        var FeedChannelID = $(this).attr("FeedChannelID");
        var Latitude = $("#LocationAutoComplete").attr("Latitude");
        if (Latitude == undefined) {
            Latitude = "0.00";
        }
        var Longitude = $("#LocationAutoComplete").attr("Longitude");
        if (Longitude == undefined) {
            Longitude = "0.00";
        }
        var Place = $("#LocationAutoComplete").attr("Address");
        var GuestCanInvite = "";
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        if ($("#Guest_InviteFriends").prop("checked") == true) {
            GuestCanInvite = 1;
        }
        else {
            GuestCanInvite = 0;
        }
        var Attendees = "0";
        var TicketLink = $("#Ticket_Link").val();

        var OnlyAdminCanPost = $("#Only_Host").prop("checked");
        if (OnlyAdminCanPost == true) {
            OnlyAdminCanPost = "1";
        }
        else {
            OnlyAdminCanPost = "0";
        }
        var PostToBeApprovedByAdmin = $("#Host_Approval").prop("checked");
        if (PostToBeApprovedByAdmin == true) {
            PostToBeApprovedByAdmin = "1";
        }
        else {
            PostToBeApprovedByAdmin = "0";
        }
        var activityID = $(this).attr("ActivityID");
        if (activityID == undefined) {
            activityID = "0";
        }
        //if (ActivityTypeID == "1") {
        //    Place = "";
        //    Latitude = "";
        //    Longitude = "";
        //    GuestCanInvite = "0";
        //    CohostsFeedChannelID = LoginFeedChannelID;
        //    Attendees = "0";
        //}
        var EventPassword = "";
        var FeedVisibilityID = $(".privacy_input:checked").val();
        var id = "";
        $(".Forwardtofriends.select_img_link").each(function () {
            if (id == "") {
                id = $(this).attr("feedchannelid");
            }
            else {
                id = id + "," + $(this).attr("feedchannelid");
            }
        })
        var CohostsFeedChannelID = id;
        if (!CohostsFeedChannelID) {
            CohostsFeedChannelID = LoginFeedChannelID;
        }
        else {
            CohostsFeedChannelID = LoginFeedChannelID + "," + CohostsFeedChannelID;
        }
        var ActivityStartDate = EventStartDate + " " + EventStartTime;
        var ActivityEndDate = EventEndDate + " " + EventEndTime;
        
        var ActivityQuestion = "";
        if (ActivityTypeID == "1") {
            ActivityDetails = $(".Poll_Details").val();
            ActivityQuestion = $(".Poll_Question").val();
            AllowMembers = $("#PollAllowMember").prop("checked");
            if (AllowMembers == true) {
                AllowMembers = "1";
            }
            else {
                AllowMembers = "0";
            }
            AllowPeopleOption = $("#PollAllowPeople").prop("checked");
            if (AllowPeopleOption == true) {
                AllowPeopleOption = "1";
            }
            else {
                AllowPeopleOption = "0";
            }
            PaidPoll = $("#PollPaid").prop("checked");
            if (PaidPoll == true) {
                PaidPoll = "1";
            }
            else {
                PaidPoll = "0";
            }
             ActivityCurrency = $("#PollCurrency").val();
             ActivityAmount = $("#PollAmount").val();

        }
        else if (ActivityTypeID == "2") {

        }
    
       
          
        insert_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidPoll, ActivityCurrency, ActivityAmount,
           ActivityStartDate, ActivityEndDate, AllowPeopleOption, AllowMembers, FeedVisibilityID, "", "", "", "", "", Place, Latitude, Longitude, "",
            GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost, PostToBeApprovedByAdmin, EventPassword, "0", "New", ActivityCategoryID);

    });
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
    var infowindow;
    function initializeMap(lat, long) {
        try {
            var mapOptions = {
                zoom: 14,
                center: new google.maps.LatLng(lat, long),
                mapTypeId: google.maps.MapTypeId.ROADMAP,
                radius: 1500,

            };
            infowindow = new google.maps.InfoWindow();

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
                            $("#LocationAutoComplete").attr("Latitude", Latitude);
                            $("#LocationAutoComplete").attr("Longitude", Longitude);
                            DragLocation(Latitude, Longitude);
                        }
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
                var Pincode = result[0].pincode;
                var CityLocalityName = CityName;
                if (LocalityName != "" && LocalityName != undefined) {
                    CityLocalityName = LocalityName + " , " + CityName;
                }
                $("#LocationAutoComplete").attr("Address", Formatted_address);
                $(".EventAddress").html(CityName);
            }
        })
    }


    $(document).on("click", ".SelectGroupPageForManage", function () {
        var FeedChannelParticiapntTypeID = $(this).attr("feedchannelparticiapnttypeid");
        var FeedChannelContactID = $(this).attr("feedchannelcontactid");
        var FeedChannel_ID = $(this).attr("feedchannel_id");
        var FeedChannelTitle = $(this).attr("feedchanneltitle");
        var Logo = $(this).attr("feedchannellogo");
        var alt_firstleter = $(this).attr("firstleter");
        $("#EventChannel").html(FeedChannelTitle);
        $("#EventChannel").attr("FeedChannel_ID", FeedChannel_ID);        
        $("#EventChannel").attr("src", Logo);
        $("#ShowAllGroupandPages").modal("close");
    });
        function CreateEventPartial() {
$.ajax({
type: "GET",
url: "/workplace/CreateEventPartial",
data: {},
async: false,
success: function (response) {
$(".EventPartial").html(response);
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

$(document).on("click", ".gonext_screenChange", function (e) {

    var Pagetype = $(this).attr("Pagetype");
    var FeedChannelID = $(this).attr("FeedChannelID");
    var count = 0;
    if ($("#create_grapvineactivity").hasClass("open")) {
        if ($(".crm_activitytype:checked").length == 0) {
            M.toast({ html: "Please select atleast one type." }, 1000);
        }
        else {
            if (Pagetype == "Page") {
                var ActivityTypeID = $(".crm_activitytype:checked").val();
                $("#CreateEvent").attr("ActivityTypeID", ActivityTypeID);
                var currentdate = new window.Date();

                var Month = currentdate.getMonth();
                Month = month[Month];
                var Date = currentdate.getDate();
                var EndDate = Date.setDate(Date.getDate() + 3);
                if (Date < 10) {
                    Date = "0" + Date;
                }
                if (EndDate < 10) {
                    EndDate = "0" + EndDate;
                }

                var year = currentdate.getFullYear();
                SearchFriendsPartial("", "0", "0", "1", "50");
                var StartDate = Month + " " + Date + ", " + year;
                var EndDate = Month + " " + EndDate + ", " + year;
                if (ActivityTypeID == "2" || ActivityTypeID == "4") {
                    CreateEventPartial();
                    $("#EventStartDate").val(StartDate);
                    $("#EventEndDate").val(EndDate);
                    $("#EventStartTime").val("12:00 AM");
                    $("#EventEndTime").val("12:00 AM");
                    $("#event_create_tab_create_now").modal("open");
                    $("#SetCohosts").attr("SelectAction", "SelectCoHosts");
                    var ActivityTypeID = $(".crm_activitytype:checked").val();
                    $("#CreateEvent").attr("ActivityTypeID", ActivityTypeID);
                    $("#CreateEvent").attr("FeedChannelID", FeedChannelID);
                    $("#EventHeader").html("");
                    if (ActivityTypeID == "2") {
                        $("#EventHeader").html("Event");
                    }
                    if (ActivityTypeID == "4") {
                        $("#EventHeader").html("Live Meeting");
                    }
                }
                else if (ActivityTypeID == "1") {
                    CreatePollPartial();
                    $(".CreatePollHeader").html("Create Poll");
                    $("#CreatePoll").removeAttr("ActivityID");
                    $("#CreatePoll").removeAttr("ActivityTypeID");
                    $("#CreatePoll").removeAttr("FeedChannelID");
                    $("#CreatePoll").html("Create");
                    $("#ActivityStartDate").val(StartDate);
                    $("#ActivityEndDate").val(EndDate);
                    $("#ActivityStartTime").val("12:00 AM");
                    $("#ActivityEndTime").val("12:00 AM");
                    $("#event_create_tab_create_poll").modal("open");
                    $("#CreatePoll").attr("FeedChannelID", FeedChannelID);
                }
            }
            else {
                var ActivityTypeID = $(".crm_activitytype:checked").val();
                $("#CreateEvent").attr("ActivityTypeID", ActivityTypeID);

                $(this).closest(".screenbox").find(".screen-items>.screenbox-active").next().addClass("screenbox-active")
                $(this).closest(".screenbox").find(".screen-items>.screenbox-active").prev().removeClass("screenbox-active")
                var indicator_trns_temp = $(this).closest(".screenbox").find(".screen-items>.screenbox-active").prevAll().length;
                var indicator_trns = indicator_trns_temp + 1;
                $(this).closest(".screenbox").find(".screen_indicators>span:nth-child(" + indicator_trns + ")").addClass("indicator-active");
            }
        }
    }
    else if ($("#create_grapvinepages").hasClass("open")) {
        var indicator_trns_temp = $(this).closest(".screenbox").find(".screen-items>.screenbox-active").prevAll().length;
        var indicator_trns = indicator_trns_temp + 1;
        if (indicator_trns == 1) {
            if ($("#PageName").val().trim() == "") {
                M.toast({ html: "Enter Page Name First" }, 1000);
                count = 0;
                return false;
            }
            else {
                openSlideScreenbox($('#AllPagesSlides'), 'next');
                count = 1;
            }
        }
        else if (indicator_trns == 2) {
            if ($("#PageTypes").val().trim() == "") {
                M.toast({ html: "Select page type." }, 1000);
                count = 0;
                return false;
            }
            else {
                openSlideScreenbox($('#AllPagesSlides'), 'next');
                //openSlideScreenbox($('.AllPagesSlides'),'prev');
                count = 1;
            }
        }
        else if (indicator_trns == 3) {
            if ($("#PageCategories").val().trim() == "") {
                M.toast({ html: "Select atleast one category." }, 1000);
                count = 0;
                return false;
            }
            else {
                openSlideScreenbox($('#AllPagesSlides'), 'next');
                //openSlideScreenbox($('.AllPagesSlides').find(".screenbox-active").next());
                count = 1;
            }
        }
        else if (indicator_trns == 4) {
            if ($("#PageAddressCheck").prop("checked") == false && $("#PageAddress").val().trim() == "") {
                M.toast({ html: "Enter Page Address." }, 1000);
                count = 0;
                return false;
            }
            else {
                count = 1;
            }
        }
        else if (indicator_trns == 5) {
            if ($("#PageWebsiteCheck").prop("checked") == false && $("#PageWebsite").val().trim() == "") {
                M.toast({ html: "Enter Page Website." }, 1000);
                count = 0;
                return false;
            }
            else {
                count = 1;
            }
        }
        //if (count == 1) {
        //$(this).closest(".screenbox").find(".screen-items>.screenbox-active").next().addClass("screenbox-active")
        //$(this).closest(".screenbox").find(".screen-items>.screenbox-active").prev().removeClass("screenbox-active")
        //$(this).closest(".screenbox").find(".screen_indicators>span:nth-child(" + indicator_trns + ")").addClass("indicator-active");
        //}
    }
    else if ($("#create_grapvinelisting").modal("open")) {
        $(this).closest(".screenbox").find(".screen-items>.screenbox-active").next().addClass("screenbox-active")
        $(this).closest(".screenbox").find(".screen-items>.screenbox-active").prev().removeClass("screenbox-active")
        var indicator_trns_temp = $(this).closest(".screenbox").find(".screen-items>.screenbox-active").prevAll().length;
        var indicator_trns = indicator_trns_temp + 1;
        $(this).closest(".screenbox").find(".screen_indicators>span:nth-child(" + indicator_trns + ")").addClass("indicator-active");
    }
    e.stopImmediatePropagation();
});
$(document).on("change", ".PageAddressCheck", function () {
if ($(this).prop("checked") == true) {
$("#PageAddress").prop("disabled", true);
}
else {
$("#PageAddress").prop("disabled", false);
}
});
$("#teammessageslist").scroll(function (e) {
var windowheight = $(this).height();
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $(this).scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageNo = $(this).find(".gotofeedsgroup").last().attr("PageNo");
var participanttypeid = $(".GetAllGroups.selected").attr("participanttypeid");
var SearchString = $(this).find("#filterChat").val();
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
    refreshsuggested = 1;
    var btnType = $(this).attr("btnType");
GetAllChatParticipants(SearchString, participanttypeid, PageNo, "20",btnType);
}
} 
});
setTimeout(function () {
    $(".DesktopChatSelection").scroll(function (e) {
        //M.toast({ html: "test" }, 1000)
        var windowheight = $(this).height();
        var documentheight = $(this).find(".modalContent").height();
        var scrolltop = $(this).scrollTop();
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = $(this).find(".gotofeedsgroup").last().attr("PageNo");
            var participanttypeid = $(".GetAllGroups.selected").attr("participanttypeid");
            var SearchString = $(this).prev().find("#filterChat").val();
            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                var btnType = $(this).attr("btnType");
                GetAllChatParticipants(SearchString, participanttypeid, PageNo, "20", btnType);
            }
        }
    });
},3000)

function GetAllChatParticipants(SearchString, FeedChannelParticipantTypeID, PageNo, PageSize, btnType) {
    
    $("#teammessageslist").attr("btnType", btnType);

    $http.get("/workplace/GetAllChatParticipants?SearchString=" + SearchString + "&FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&WhereOneCanPostOnly=1&PageNo=" + PageNo + "&PageSize=" + PageSize+"&SortOption=2").then(function mySuccess(response) {
if (PageNo == "1") {
$scope.ChatParticipantList = response.data;
}
else {
$scope.ChatParticipantList._Feed_Channel_List = $scope.ChatParticipantList._Feed_Channel_List.concat(response.data._Feed_Channel_List);
}
refreshsuggested = 0;
setTimeout(function () {
    if (btnType == "ShareProfile") {
        $("#teammessageslist").find(".gotofeedsgroup").addClass("ShareUserProfile");
        $("#teammessageslist").find(".gotofeedsgroup").removeClass("gotofeedsgroup");
    }
},300)

});
}
$(document).on("keyup", ".filterChatParticipantHishavKitabOther", function () {
var value = $(this).val().trim();
var participanttypeid = "0";
if (value.length > 3) {
GetAllChatParticipantsHisabKitabOther(value, participanttypeid, "1", "20");
}
})
$(document).on("click", "#filterChatclearHishavKitabOther", function (e) {
var participanttypeid = "0";
GetAllChatParticipantsHisabKitabOther($(".filterChatParticipantHishavKitabOther").val(), participanttypeid, "1", "20");
e.stopImmediatePropagation();
});
$(document).on("change", ".sortby", function () {
$(".sortby").prop("checked", false);
$(".sortby").removeAttr("checked");
$(this).prop("checked", true);
var ParticipantTypeID = $("#SortItems").attr("ParticipantTypeID");
if (ParticipantTypeID == undefined) {
ParticipantTypeID = "0";
}
var ContactID = $("#customer_applicant").val();
var EntityTypeID = $("#EntityTypeID").val();
var EntityID = $("#EntityID").val();
var SortBy = $(this).attr("SortType");
var GroupList = $(this).attr("GroupList");
var ButtonName = $(".GetAllGroups.selected").attr("ButtonName");
$(".GetSortItems").find(".fg1").text(SortBy);
var FeedTypeID = "0";
if (ParticipantTypeID == "0") {
FeedTypeID = "1";
}
$rootScope.RefreshFeedChannels("1", "20");
});
$(document).on("click", ".GetSortItems", function () {
var ParticipantTypeID = $(this).attr("ParticipantTypeID");
var GroupList = $(this).attr("GroupList");
$("#SortItems").attr("ParticipantTypeID", ParticipantTypeID);
$("#SortItems").attr("GroupList", GroupList);
$("#SortItems").modal("open");
});
$(document).on("keyup", "#" + desktop + "filterchannel", function () {
var SearchString = $(this).val();
var ParticipantTypeID = $("#SortItems").attr("ParticipantTypeID");
var ContactID = $("#customer_applicant").val();
var EntityTypeID = $("#EntityTypeID").val();
var EntityID = $("#EntityID").val();
var SortBy = $(".sortby:checked").attr("SortType");
var GroupList = $("#SortItems").attr("GroupList");
var ButtonName = $(".GetAllGroups.selected").attr("ButtonName");
if (!EntityTypeID) {
    EntityTypeID = "0";
}
if (!EntityID) {
    EntityID = "0";
}
if (!ParticipantTypeID) {
    ParticipantTypeID = "0";
}
if (SearchString) {
    GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, "1", SortBy, "GroupPopUp", SearchString, "1", "0", ButtonName, "0", "0", "1", "20");
    GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, "7", SortBy, "GroupPopUp", SearchString, "1", "0", ButtonName, "0", "0", "1", "20");
    GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, "9", SortBy, "GroupPopUp", SearchString, "1", "0", ButtonName, "0", "0", "1", "20");
    GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, "15", SortBy, "GroupPopUp", SearchString, "1", "0", ButtonName, "0", "0", "1", "20");
    //GetAllChatParticipants(SearchString, "1", "1", "20", "");
    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    $scope.GetAllContacts(SearchString, "0", LoginFeedChannelID, "1", "20", "", "1", "1");
    $scope.GetAllMessagesJson("0", "0", "1", SearchString, "0", "0", "0")
    $(".search_participant_list[divType='Participant']").addClass("hide");
    $(".search_participant_list[divType='All']").removeClass("hide");
}
else {
    GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, ParticipantTypeID, SortBy, "GroupPopUp", SearchString, "1", "0", ButtonName, "0", "0", "1", "20");
    $(".search_participant_list[divType='All']").addClass("hide");
    $(".search_participant_list[divType='Participant']").removeClass("hide");
}

});

$scope.GetAllContacts = function (SearchString, Requested, FeedChannelID, PageID, PageSize, Contact_ID, SortOption, IsFriendOnly) {

    $http.get("/workplace/SearchAllFriendsPartial?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=" + FeedChannelID
        + "&PageID=" + PageID + "&PageSize=" + PageSize + "&Contact_ID=" + Contact_ID + "&SortOption=" + SortOption + "&=IsFriendOnly"+IsFriendOnly).then(function mySuccess(response) {

            $scope.SearchedAllContacts = response.data;
        })
}

$scope.GetAllMessagesJson = function (FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, FilterOnFeedChannelID) {
    var MediaLinksDocsObjectID = 0;
    
    $http.get("/workplace/GetAllMessagesJson?FeedChannelID=" + FeedChannelID + "&SearchID=" + SearchID + "&PageNo=" + PageNo + "&SearchString=" + SearchString
        + "&CustomFriendListID=" + CustomFriendListID + "&FeedID=" + FeedID + "&MediaLinksDocsObjectID=" + MediaLinksDocsObjectID + "&FilterOnFeedChannelID=" + FilterOnFeedChannelID).then(function mySuccess(response) {

            $scope.SearchedAllMessages = response.data._AllFeeds;
        })
}

$(document).on("click", "#" + desktop + "filterchannelclear", function (e) {
$("#filterchannel").val("");
var ParticipantTypeID = $("#SortItems").attr("ParticipantTypeID");
var ContactID = $("#customer_applicant").val();
var EntityTypeID = $("#EntityTypeID").val();
var EntityID = $("#EntityID").val();
var SortBy = $(".sortby:checked").attr("SortType");
var GroupList = $("#SortItems").attr("GroupList");
var ButtonName = $(".GetAllGroups.selected").attr("ButtonName");
if (!EntityTypeID) {
    EntityTypeID = "0";
}
if (!EntityID) {
    EntityID = "0";
}
if (!ParticipantTypeID) {
    ParticipantTypeID = "0";
}
GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, ParticipantTypeID, SortBy, "GroupPopUp", "", "0", "0", ButtonName, "0", "0", "1", "20");

    $(".search_participant_list[divType='All']").addClass("hide");
    $(".search_participant_list[divType='Participant']").removeClass("hide");

});
$(document).on("click", ".Crm_FeedVisiblity", function (e) {
var Visibiltiy = $(this).html();
$(".tooltipped").html("<i class='material-icons rectbadge-icon'>group</i> " + Visibiltiy);
$(".Crm_FeedVisiblity").removeClass("active");
$(this).addClass("active");
e.stopImmediatePropagation();
});
function crm_feed_remove_searchResults(SearchID) {
$.ajax({
type: "GET",
url: "/workplace/crm_feed_remove_searchResults",
data: { SearchID: SearchID },
async: false,
success: function (response) {
}
});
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
function SetImage() {
var devicewidth = $(window).width();
$("[mxeql3imgbox]").each(function () {
var gutterval = $(this).attr("gutter")
var mxeql3_link_mr = $(this).attr("mxeql3_link_mr")
var includeheight = $(this).find("[includeheight]").height();
var aftergutter = devicewidth - gutterval;
var mxeql3img = aftergutter / 3;
var linkwidth = mxeql3img - (mxeql3_link_mr * 2);
var linkheight = includeheight + mxeql3img;
$(this).find("img").css({ "width": linkwidth + "px", "height": mxeql3img + "px" })
$(this).find("a").css({ "width": linkwidth + "px", "height": linkheight + "px", "margin": mxeql3_link_mr + "px" })
});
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
function User_Profile_Friends(Contact_ID) {
$http.get("/workplace/SearchAllFriendsPartial?SearchString=&Requested=0&FeedChannelID=0&PageID=1&PageSize=6&Contact_ID=" + Contact_ID).then(function mySuccess(response) {
$scope.User_Profile_Friends = response.data;
setTimeout(function () {
SetImage()
}, 2000)
})
}

function CheckingAccountExistence(MobileNo, AndroidID,DeviceOS) {
var result = false;
$.ajax({
type: "GET",
url: "/workplace/CheckingAccountExistence",
data: { MobileNo: MobileNo, AndroidID: AndroidID, WebsiteID: "9",DeviceOS:DeviceOS },
async: false,
success: function (response) {
if (response.DeviceIDAccount == 0 && response.MobileNoAccount > 0) {
result = false;
}
else {
result = true;
}
}
});
return result;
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

function crm_insert_feed_media_user_settings(ActionType,LoginFeedChannelID,LanguageIDList,HomeLocationLocalityID, FeedObjectTypeiD) {
$http.get("/workplace/crm_insert_feed_media_user_settings?ActionType=" + ActionType + "&LoginFeedChannelID=" + LoginFeedChannelID + "&LanguageIDList=" + LanguageIDList + "&HomeLocationLocalityID=" + HomeLocationLocalityID+"&FeedObjectTypeiD="+FeedObjectTypeiD).then(function mySuccess(response) {
if (ActionType == "Get Settings") {
$scope.SelectedLanguage = JSON.parse(response.data.ActionResult.result[0]).table1;
var LanguageObj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });
if (LanguageObj.length > 0) {
LanguageSetting = 2;
$scope.Selected_Spin_LanguageID = LanguageObj[0].languageid;
$scope.Selected_Spin_Language = LanguageObj[0].description;
}
else {
LanguageSetting = 1;
}
}
});
}

 $(document).on("keyup", "#PostSpinText", function (e) {
var value = $(this).val().trim().length;
if (value > 0) {
$(".enable-valid-me").addClass("enable-valid-enable");
}
else
{
$(".enable-valid-me").removeClass("enable-valid-enable");
}
var value = $(this).val();
var hash = value.substring(value.length - 1, value.length);
if (hash=="#") {
$("#HashTags").modal("open");
$(".SearchhashTags").val(value);
$(".SearchhashTags").attr('autofocus', 'autofocus');
GetAllHashTags("0", "", "0", "1", "20",0,0,"","50");
}
var evt = e ? e : event;
if ((evt.keyCode && evt.keyCode != 13) || evt.which != 13)
return;
var elm = evt.target ? evt.target : evt.srcElement;
var lines = elm.value.split("\n");
for (var i = 0; i < lines.length; i++)
elm.value = lines.join("\n");
});
 $scope.SetHashtags = function () {
 var Value = this.x.HashTag;
 var Comment = $(".SearchhashTags").val();
 if (Comment.trim() == "#") {
 $(".SearchhashTags").val(Value);
 }
 else {
 $(".SearchhashTags").val(Comment.substring(0, Comment.length - 1) + " " + Value);
 }
 }

$("#HashTags").scroll(function (e) {
var windowheight = $(this).height();
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $(this).scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageNo = $(this).find(".AllHashTags").last().attr("PageNo");
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1; 
GetAllHashTags("0", "", "0", PageNo, "20", 0, 0, "","50");
}
}
});

$("#select_hastag_inshrotvideo").scroll(function (e) {
var windowheight = $(this).height();
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $(this).scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageNo = $(this).find(".AllHashTagsPage").last().attr("PageNo");
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
GetAllHashTags("0", "", "100317", PageNo, "20", 0, 0, "","50");
}
} 
});
function crm_get_feed_ObjectCount_For_HashTag(HashTagID,FeedObjectTypeID,LanguageIDList) {
$http.get("/workplace/crm_get_feed_ObjectCount_For_HashTag?HashTagID=" + HashTagID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&LanguageIDList=" + LanguageIDList).then(function mySuccess(response) {
$scope.FeedObjectCount = JSON.parse(response.data.ActionResult.result[0])[0];
});
}
$("#seeallfeatured").scroll(function (e) {
var windowheight = $(this).height();
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $(this).scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageNo = $scope.All_Featured_HashTagsPage_SeeMore.PageID;
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
M.toast({ html: "Loading" }, 1000);
setTimeout(function () {
$("#toast-container").remove();
}, 1000)
GetAllHashTags("0", "", "100317", PageNo, "20", 1, 0, "", "50","SeeMore");
}
}
});
$scope.Get_See_More_FeaturedHashTag = function () {
GetAllHashTags("0", "", "100317", "1", "20", 1, 0, "", "50","SeeMore");
}

function GetAllHashTags(HashtagID, SearchString, HashTagforFeedChannelID, PageID, PageSize, OnlyFeaturedHashTags, ExcludeZeroCount,type,FeedObjectTypeID,SeeMore) {
var LoginFeedChannelID = $("#user_FeedChannelID").val();
$http.get("/workplace/crm_get_feed_HashTags?LoginFeedChannelID=" + LoginFeedChannelID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&HashtagID=" + HashtagID + "&ExcludeZeroCount=" + ExcludeZeroCount + "&OnlyFeaturedHashTags=" + OnlyFeaturedHashTags + "&SearchString=" + SearchString + "&HashTagforFeedChannelID=" + HashTagforFeedChannelID + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
refreshsuggested = 0;
if (OnlyFeaturedHashTags == 0) {
if (type != "Category") {
if (HashTagforFeedChannelID == "0") {
if (PageID == "1") {
$scope.AllHashTags = response.data;
}
else {
$scope.AllHashTags = $scope.AllHashTags.concat(response.data);
}
}
else {
if (PageID == "1") {
$scope.AllHashTagsPage = response.data;
}
else {
$scope.AllHashTagsPage = $scope.AllHashTagsPage.concat(response.data);
}
if ($scope.AllHashTagsPage != undefined && $scope.AllHashTagsPage.length > 0) {
$scope.AllHashTagsPage.TotalHashTag = $scope.AllHashTagsPage[$scope.AllHashTagsPage.length - 1].TotalHashTag;
}
}
}
else {
if (PageID == "1") {
if (PageSize == "5") {
$scope.AllHashTagsPageCategory = response.data;
}
$scope.AllHashTagsPageCategoryMore = response.data;
}
else {
$scope.AllHashTagsPageCategoryMore = $scope.AllHashTagsPageCategoryMore.concat(response.data);
}
$scope.AllHashTagsPageCategoryMore.PageID = PageID;
}
}
else {
if (PageID == "1" && SeeMore != "SeeMore") {
$scope.All_Featured_HashTagsPage = response.data;
}
else if (PageID == "1" && SeeMore == "SeeMore")
{
$scope.All_Featured_HashTagsPage_SeeMore = $scope.All_Featured_HashTagsPage.concat(response.data);
$scope.All_Featured_HashTagsPage_SeeMore.PageID = PageID;
}
else if (PageID != "1" && SeeMore!="SeeMore") {
$scope.All_Featured_HashTagsPage = $scope.All_Featured_HashTagsPage.concat(response.data);
}
else if (PageID != "1" && SeeMore == "SeeMore") {
$scope.All_Featured_HashTagsPage_SeeMore = $scope.All_Featured_HashTagsPage_SeeMore.concat(response.data);
if (response.data.length > 0) {
$scope.All_Featured_HashTagsPage_SeeMore.PageID = PageID;
} else {
$scope.All_Featured_HashTagsPage_SeeMore.PageID = (PageID-1);
}
} 
}
 setTimeout(function () {
$(".tabs").tabs();
dom_pxvalue();
 
$("#spinFeatureddetail").carousel({
fullWidth: true,
noWrap: true,
indicators: true,
});
},1000);
});
}

 $scope.Remove_HashTag = function () {
 var HashTagID = this.x.HashTagID;
 $(".cbSpinHashtag[HashTagID='" + HashTagID + "']").removeAttr("checked");
 $(".cbSpinHashtag[HashTagID='" + HashTagID + "']").prop("checked", false);
 for(var i=0;i<$scope.AllHashTagsPage.length;i++){
 if ($scope.AllHashTagsPage[i].HashTagID == HashTagID) {
 $scope.AllHashTagsPage[i].status = false;
 }
 } 
 }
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
if (window.location.href.indexOf("GrapevineLocation.html") == -1) {
    LoadChat_Message_Partial();
}

function SingleUserStoriesPartial() {
    $.ajax({
        type: "GET",
        url: "/OxyzenCRM/SingleUserStoriesPartial",
        //async: false,
        success: function (response) {
            var result = $compile(response)($scope);
            $("#Single_User_Story_Partial").html(result);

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

    function Insert_SocialMediaContact(ActionType, Contact_ID, FeedChannelID, Social_Media_Id,
        Contact_Social_Media_ID, Contact_Social_Media_Name, SocialMediaSystemID, IsConnect, Contact_Social_Access_Token) {
        var result = [];
        $.ajax({
            type: "GET",
            url: "/workplace/Insert_SocialMediaContact",
            data: {
                ActionType: ActionType, Contact_ID: Contact_ID, FeedChannelID: FeedChannelID, Social_Media_Id: Social_Media_Id,
                Contact_Social_Media_ID: Contact_Social_Media_ID, Contact_Social_Media_Name: Contact_Social_Media_Name,
                SocialMediaSystemID: SocialMediaSystemID, IsConnect: IsConnect, Contact_Social_Access_Token: Contact_Social_Access_Token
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

    $scope.GetSingleGroupDetail = function () {
        $scope.SelectedSocialGroup = this.x;
        var GroupID = this.x.groupid;
        var FeedChannelID = $("#user_FeedChannelID").val();
        $scope.GroupName = this.x.groupname;
        crm_social_media_group_connections("Get", "0", "0", GroupID, FeedChannelID);
        $("#SinglePageSocialMediaGroup").modal("open");
    }

    async function FetchLinked(url,params){
        var response = await fetch('https://cors-anywhere.herokuapp.com/'+url, {
            method: 'POST',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Origin':'*'
            },
            body: params.toString(), // Convert the URLSearchParams to a string
        })
            .then(response => response.json())
            .then(data => console.log(data))
            .catch(error => console.error('Error:', error));
        debugger;
    }

    function GetLinkedInUserInfo(access_token) {
        var result = {};
        $.ajax({
            type: "GET",
            url: "/workplace/GetLinkedInUserInfo",
            data: { access_token: access_token },
            async: false,
            success: function (response) {
                result = $.parseJSON(response);
            }
        });
        return result;
    }


    function GetLinkedInAppID(ActionType, WebsiteID) {
        var result = {};
        $.ajax({
            type: "GET",
            url: "/workplace/ode_Insert_website_social_media",
            data: { ActionType: ActionType, WebsiteID: WebsiteID },
            async: false,
            success: function (response) {

                var obj = $.parseJSON(response.ActionResult.result);
                if (obj.length > 0) {
                    $.each(obj, function (i) {
                        if (obj[i].social_media_id == 8) {
                            result = obj[i];
                        }
                    });

                }
            }
        });
        return result;
    }

    $(document).ready(function () {
        if (!window.location.href.startsWith("http://localhost:58980/Grapevine/GrapevineLocation.html")) {
            setTimeout(function run() {
                if (Is_pageLoaded) {
                    LoadAllPartials();
                    SingleUserStoriesPartial();
                    chennelfeed();

                    //$scope.bind_Languages();
                    //ode_get_date_periods();
                    //$scope.UDF_DateRange();

                    setTimeout(function () {
                        basicModal($("#feedrefresh").find(".modal"));
                    }, 2000);
                }

                else {
                    setTimeout(run, 100);
                }
            }, 100);
        }

        
        var agent = window.navigator.userAgent.toLowerCase();
        const isWebView = agent.includes('wv');
       
        //Useragent detection from http://stackoverflow.com/questions/21741841/detecting-ios-android-operating-system
        function getMobileOperatingSystem() {
            var userAgent = navigator.userAgent || navigator.vendor || window.opera;
            if (/windows/i.test(userAgent) || /safari/i.test(userAgent)) {
                $("#AndroidAppLink").parent().removeClass("hide");
             
            }
            if (/linux/i.test(userAgent)) {
                $("#AndroidAppLink").parent().removeClass("hide");
            }
            if (/android webview/i.test(agent)) {
                $("#AndroidAppLink").parent().addClass("hide");
            }
            if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
                $("#AndroidAppLink").parent().addClass("hide");
            }
        }
        getMobileOperatingSystem();
        var MobileNo = $("#user_mobile").val();
        var AndroidID = urlParam("AndroidID");
        var DeviceOS = urlParam("DeviceOS");
        if (window.location.href.indexOf("LoginFrom=LinkedIn") != -1) {
            var code = urlParam("code");

            var FeedChannelID = $("#user_FeedChannelID").val();
            var Social_Media_Id = 8;
            var Contact_Social_Media_ID ="";
            var Contact_Social_Media_Name = "";
            var Contact_Social_Access_Token = code;
            var SocialMediaSystemID = "";
            var IsConnect = 1;

            var linkedInObj = GetLinkedInAppID("Get", "9");
            var client_id = linkedInObj.appid;
            var client_secret = linkedInObj.appsecret;
            
            const url = 'https://www.linkedin.com/oauth/v2/accessToken'; // Replace with your endpoint URL
            //code = 'AQS5GkKB1nKGH1Hy4a-wPWOg70tGDd55bcGXsbvapaBdpRArzAh1LfYhwTOG_Waauw7PGMT2eWhDYtt30N4KfqPEsrMGlvTJnbJO1u5TUudpGeRkUv5qyqXdJrGHYzEatbUZX7fn46m3s64VfwtJ_hVuccQzx_9koq9mC-HYyXMXWD9wdfmNXowwmCGMIRytVoxZ5IXeY12xe9v8MaI';
            debugger;
            $.ajax({
                type: "GET",
                url: "/workplace/FetchDetails",
                data: {
                    grant_type: "authorization_code", code: code, redirect_uri: 'https://www.grapevine.work/Grapevine/Index.html?LoginFrom=LinkedIn',
                    client_id: client_id, client_secret: client_secret
                },
                //data: {
                //    grant_type: "authorization_code", code: code, redirect_uri: 'http://localhost:58980/Grapevine/Index.html?LoginFrom=LinkedIn',
                //    client_id: client_id, client_secret: client_secret
                //},
                async: false,
                success: function (response) {
                    if (response) {
                        var obj = $.parseJSON(response);
                        Contact_Social_Access_Token = obj.access_token;
                        var userInfo = GetLinkedInUserInfo(Contact_Social_Access_Token);
                        Contact_Social_Media_Name = userInfo.name;
                        Contact_Social_Media_ID = userInfo.email;
                        SocialMediaSystemID = userInfo.sub;
                        Insert_SocialMediaContact("Insert", "", FeedChannelID, Social_Media_Id,
                            Contact_Social_Media_ID, Contact_Social_Media_Name, SocialMediaSystemID, IsConnect, Contact_Social_Access_Token);
                        debugger;
                    }
                    else {
                        M.toast({ html: "Linkedin login error!!" }, 1000);
                    }
                }
            })

            //window.location.href = "/LinkedIn.html";
        }
        if (window.location.href.indexOf("LoginFrom=X") != -1) {
            //var code = urlParam("oauth_token");
            ////var codeVerifier = urlParam("state");
            //var codeVerifier = urlParam("oauth_verifier");

            var code = urlParam("code");
            //var codeVerifier = urlParam("state");
            var codeVerifier = sessionStorage.getItem('code_verifier');
            $.ajax({
                type: "GET",
                url: "/web/Callback",
                data: { code: code, codeVerifier: codeVerifier },
                async: false,
                success: function (response) {
                    var result = response.split(":-");
                    if (result[0] == "Success") {
                        result = $.parseJSON(result[1]);
                        var accessToken = result.access_token;
                        //var filePath = "https://cdn.grapevine.work/grapevine.work/Attendence/IMG-07022025_01_10_01_891109.png";
                        ////filePath = "https://cdn.grapevine.work/grapevine.work/12998563/140597/VID-10042024_00_23_49_295856.mp4"
                        //$.ajax({
                        //    type: "GET",
                        //    url: "/TwitterAuth/Compose",
                        //    async: false,
                        //    data: {
                        //        accessToken: accessToken,
                        //        filePath: filePath, tweetText: "Test"
                        //    },
                        //    success: function () {

                        //    }
                        //})
                        $.ajax({
                            type: "GET",
                            url: "/web/GetUserDetails",
                            data: { accessToken: accessToken },
                            async: false,
                            success: function (response) {
                                var result = response.split(":-");
                                result = $.parseJSON(result[1]);

                                var FeedChannelID = $("#user_FeedChannelID").val();
                                var Social_Media_Id = 3;
                                var Contact_Social_Media_ID = result.data.username;
                                var Contact_Social_Media_Name = result.data.name;
                                var SocialMediaSystemID = result.data.id;
                                var IsConnect = 1;
                                var Contact_Social_Access_Token = accessToken;
                                Insert_SocialMediaContact("Insert", "", FeedChannelID, Social_Media_Id,
                                    Contact_Social_Media_ID, Contact_Social_Media_Name, SocialMediaSystemID, IsConnect, Contact_Social_Access_Token);
                                
                            }
                        })
                    }
                }
            })
            //window.location.href ="http://localhost:58980/TwitterLogin.html?code=" + code;
        }
        if (window.location.href.indexOf("LoginFrom=YouTube") != -1) {
            var code = urlParam("code");
            $.ajax({
                type: "GET",
                url: "/YouTube/AuthCallback",
                data: { code: code},
                async: false,
                success: function (response) {
                    debugger;
                    var result = $.parseJSON(response);
                    if (result.error == "invalid_grant") {
                        alert("Login Error");
                        return false;
                    }
                    var accessToken = result.access_token;
                    var refreshToken = result.refresh_token;
                    $.ajax({
                        type: "GET",
                        url:"/YouTube/GetGoogleUserInfo",
                        data: { accessToken: accessToken },
                        async: false,
                        success: function (response) {
                            result = $.parseJSON(response);

                            var FeedChannelID = $("#user_FeedChannelID").val();
                            var Social_Media_Id = 18;
                            var Contact_Social_Media_ID = result.email;
                            var Contact_Social_Media_Name = result.name;
                            var SocialMediaSystemID = result.sub;
                            var IsConnect = 1;
                            var Contact_Social_Access_Token = refreshToken;
                            Insert_SocialMediaContact("Insert", "", FeedChannelID, Social_Media_Id,
                                Contact_Social_Media_ID, Contact_Social_Media_Name, SocialMediaSystemID, IsConnect, Contact_Social_Access_Token);
                        }
                    })
                    
                }
            })
        }
        if (window.location.href.indexOf("JobListingID") != -1) {
            $("#jobsinglepageapply").modal("open");
            var JobListingID = urlParam("JobListingID");
            $("#SendJobButton").attr("ListingID", JobListingID);
            crm_Get_feed_Profile_PageDataforJobBind();
            WorkDetailForJobApply();
            EducationDetailForJobApply();
            setTimeout(function () {
                $(".hometabs >li>a").each(function () {
                    if ($(this).attr("href").replace("#", "") == "ListingSelect") {
                        $(this).addClass("active");
                        $($(this).attr("href")).show();
                    } else {
                        $(this).removeClass("active");
                        $($(this).attr("href")).hide();
                    }
                });
            }, 1000)
        }
        if (window.location.href.startsWith("http://localhost:58980/workplace/Index")
            || window.location.href.startsWith("https://www.grapevine.work/workplace/Index")
            || window.location.href.startsWith("https://grapevine.work/workplace/Index")
            || window.location.href.startsWith("http://localhost:58980/Grapevine/Index")
            || window.location.href.startsWith("https://www.grapevine.work/Grapevine/Index")
            || window.location.href.startsWith("https://grapevine.work/Grapevine/Index")) {
       
            setTimeout(function run() {
                if (IsStoryPartialLoaded) {
                    $rootScope.crm_get_Feed_Stories("1", "1", "0", "0", "0", "20", 0, 0);
                    $rootScope.crm_get_Feed_Stories("0", "1", "0", "0", "0", "20", 0, 0);
                }
                else {
                    setTimeout(run,100);
                }
            }, 100);
            
        }
        else if (window.location.href.indexOf("GrapevineLocation.html")!=-1) {
            $("#notification").modal("open");
            setTimeout(function () {
                ode_get_current_location();
            },2000);
            
        }
        loadGoogleChartsAPI();
        var WindowWidth = $(window).width();
        WindowWidth = parseInt(WindowWidth);
        if (WindowWidth > 1024) {
            DeskHomeRightPageGroup("0");
        }
        
        setTimeout(function () {
            $(".pageloader").removeClass("showloader");
        }, 1000);
        if (window.location.href.indexOf("EventSinglePage") != -1) {
            $("#singlepage_discoverevent").modal("open");
            var FeedChannelID = urlParam("FeedChannelID"), FeedID = urlParam("FeedID"), ActivityTypeID = urlParam("ActivityTypeID"), ActivityID = urlParam("ActivityID");
            GetAllActivitiesOnActivityID(FeedID, FeedChannelID, ActivityTypeID, ActivityID);
            Get_Feed_FileObjectPathJson("0", "0", ActivityID);
        }
        if (window.location.href.indexOf("/workplace/User_Profile") != -1) {
            User_Profile_Friends(urlParam("Contact_ID"));
            GetAllFeedsSearch("", "Profile");
        }
        if (urlParam("ShowAlbum") == "Yes") {
            $("#useruploadphoto_userprofile").modal("open");
            $("#upload_albums_tab_viewscreen").modal("open");
            $rootScope.GetAllAlbums(urlParam("AlbumID"), "0", "4", "", "0", "1", "1", "20", "", "0");
        }
        if (urlParam("OpenDesktopChat") == "Yes") {
     
            if (!isMobile.any()) {
                if (!IsActivityPagePopUps) {
                    ActivityPagePopUps();
                }
                $rootScope.RefreshFeedChannels("1", "20");
                $("#DeskTopChat").modal("open");
            }
            
        }
        var ParticipantTypeID = urlParam("ParticipantTypeID");
        if (ParticipantTypeID == "0" && ParticipantTypeID != undefined && ParticipantTypeID != null && ParticipantTypeID != "null") {
            $("#home_workteam").show();
            $(".GetAllGroups[participanttypeid='" + urlParam("ParticipantTypeID") + "']").addClass("selected");
            GetHomePageGroups(ParticipantTypeID);
            $(".show_not_with_another").hide();
            $("a[href='#home']").removeClass("active");
            $(".linkboardtabs>div[id]").css({ "display": "block", "overflow-y": "scroll", "height": "100vh" });
            $("body").css("overflow", "hidden");
            if ($(".GetAllGroups.selected").length > 0) {
                $(".PostFloat_Participant[btnType!='plus_btn']").removeClass("d-none");
            }
        }
        else {
            $(".PostFloat_Participant[btnType!='plus_btn']").addClass("d-none");
            $("a[href='#home']").addClass("active");
            $(".show_not_with_another").show();
        }
        if (urlParam("SinglePage") == "SinglePage") {
            $(".SinglePage").addClass("hide");
        }
        if (urlParam("AlertType") != null) {
            if (urlParam("AlertType").indexOf("!101.VCS") != -1 || urlParam("AlertType").indexOf("!201.ACS") != -1 || urlParam("AlertType").indexOf("MEET") != -1) {
                window.location.href = "intent://CheckPermission#Intent;scheme=http;";
                $('#gravine_browser').modal("open");
                var AlertType = urlParam("AlertType");
                var FeedID = urlParam("AlertType");
                FeedID = FeedID.split(".");
                var mediaserver = FeedID[3];
                FeedID = FeedID[4];
                if (FeedID.indexOf("Accepted") != -1) {
                    FeedID = FeedID.replace("-Accepted", "");
                }
                var StartDate = today.toShortFormat();
                var FormatAmPm = formatAMPM(new Date());
                StartDate = StartDate + " " + FormatAmPm;
                var user_FeedChanneID = $("#user_FeedChannelID").val();
                var CallFromFeedChannelID = urlParam("CallFromFeedChannelID");
                $("iframe[name=gravine_browser]").attr("src", "/Grapevine/VideoCall.html?MyFeedChannelID=" + user_FeedChanneID + "&UserFeedChannelID=" + CallFromFeedChannelID + "&MyRole=Publisher&Signal=" + AlertType + "&FeedID=" + FeedID + "&StartDate=" + StartDate + "&mediaserver=" + mediaserver);
                $("body").css("overflow", "hidden");
                $(".SendMessageToLive").attr("Fromuuid", CallFromFeedChannelID);
                $(".SendMessageToLive").attr("VideoType", "VideoCall");
                document.getElementById('gravine_browser_iframe').onload = function () {
                    var close_video1 = $("iframe[name=gravine_browser]").contents().find("#close-video1");
                    var close_video = $("iframe[name=gravine_browser]").contents().find("#close-video");
                    var remote_video = $("iframe[name=gravine_browser]").contents().find("#Slidervideos");
                    var reject_call = $("iframe[name=gravine_browser]").contents().find("#reject-call");
                    var MinimizeScreen = $("iframe[name=gravine_browser]").contents().find("#MinimizeScreen");
                    var OpenLiveVideoChatMessage = $("iframe[name=gravine_browser]").contents().find("#OpenLiveVideoChatMessage");
                    var CloseByNotify = $("iframe[name=gravine_browser]").contents().find("#CloseByNotify");
                    var MinimizeFrame = $("iframe[name=gravine_browser]").contents().find("#MinimizeFrame");
                    if (AlertType.indexOf("MEET") != -1) {
                        var Meetingremotevideo = $("iframe[name=gravine_browser]").contents().find("#Meeting-remote-video");
                        $(Meetingremotevideo).click(function () {
                            $('#gravine_browser').modal("close");
                            $("iframe[name=gravine_browser]").html("");
                            $("iframe[name=gravine_browser]").removeAttr("src");
                            $("body").css("overflow", "scroll");
                            window.location.href = "intent://EndCall#Intent;scheme=http;";
                        });
                    }
                    $(MinimizeFrame).click(function () {
                        $('#gravine_browser').removeClass("floatmodal");
                    });
                    $(CloseByNotify).click(function () {
                        $('#gravine_browser').modal("close");
                        $("iframe[name=gravine_browser]").html("")
                        $("iframe[name=gravine_browser]").removeAttr("src");
                        $("body").css("overflow", "scroll");
                        window.location.href = "intent://EndCall#Intent;scheme=http;";

                    });
                    $(OpenLiveVideoChatMessage).click(function () {
                        $('#floatmessages').modal("open");
                    });
                    $(MinimizeScreen).click(function () {
                        $('#gravine_browser').addClass("floatmodal");
                    });
                    $(remote_video).click(function () {
                        $('#gravine_browser').removeClass("floatmodal");
                    });
                    $(close_video1).click(function () {
                        $('#gravine_browser').modal("close");
                        $("iframe[name=gravine_browser]").html("")
                        $("iframe[name=gravine_browser]").removeAttr("src");
                        $("body").css("overflow", "scroll");
                        window.location.href = "intent://EndCall#Intent;scheme=http;";
                    });
                    $(close_video).click(function () {
                        $('#gravine_browser').modal("close");
                        $("iframe[name=gravine_browser]").html("")
                        $("iframe[name=gravine_browser]").removeAttr("src");
                        $("body").css("overflow", "scroll");
                        window.location.href = "intent://EndCall#Intent;scheme=http;";
                    });
                    $(reject_call).click(function () {
                        $('#gravine_browser').modal("close");
                        $("iframe[name=gravine_browser]").html("")
                        $("iframe[name=gravine_browser]").removeAttr("src");
                        window.location.href = "intent://EndCall#Intent;scheme=http;";
                    })
                };
                window.location.href = "intent://InComingCall#Intent;scheme=http;";
            }
            else if (urlParam("AlertType").indexOf("LCA") != -1 || urlParam("AlertType").indexOf("LCV") != -1) {
                window.location.href = "intent://CheckPermission#Intent;scheme=http;";
                var media_server = urlParam("ServerType");
                var FeedChannelID = $("#user_FeedChannelID").val();
                var FeedID = urlParam("FeedID");
                var signal = urlParam("AlertType");
                var StartDate = today.toShortFormat();
                var FormatAmPm = formatAMPM(new Date());
                StartDate = StartDate + " " + FormatAmPm;
                
                VideoCalluserCommon(FeedChannelID, "0", FeedID, signal, StartDate, "Subscriber", media_server);
            }
            else if (urlParam("AlertType") == "Message") {
                var FeedID =  urlParam("FeedID");
                var obj = crm_get_feed_message_alert_open_mode(FeedID);
                if (obj.length > 0) {
                    var IsAgentMode = obj[0].isagentmode;
                    var isCRMAssociate = obj[0].iscrmassociate;
                    var EntityFeedChannelID = Get_Default_Company();
                    var FeedEntityFeedChannelID = obj[0].entityfeedchannelid;
                    if (FeedEntityFeedChannelID != EntityFeedChannelID) {
                        SetEntityType(FeedEntityFeedChannelID);
                    }
                    if (IsAgentMode && isCRMAssociate) {
                        window.location.href = "/OxyzenCRM/LeadIndex?FeedID=" + FeedID + "&OpenPop=Message";
                    }
                }
                var User_FeedChannelID = $("#user_FeedChannelID").val();
                var FeedChannelID = urlParam("ChannelFeedChannelID");
                var result = "";
                if (FeedChannelID == User_FeedChannelID) {
                    FeedChannelID = urlParam("CallFromFeedChannelID");
                    result = GetUserName(FeedChannelID);
                }
                else {
                    FeedChannelID = urlParam("ChannelFeedChannelID");
                    result = GetUserName(FeedChannelID);
                }
                var FeedChannelGroupID = result.ContactID;
                var FeedChannelLogo = result.Profile_Pic;
                var FeedChannelTitle = result.full_name;
                var participanttypeid = result.ParticipantTypeID;
                if (participanttypeid == "9" || participanttypeid == "7") {
                    $("#SingleHeader").addClass("d-none");
                    $("#SingleHeader").addClass("hide");
                    $("#GroupHeader").removeClass("d-none");
                    $("#GroupHeader").removeClass("hide");
                    $(".SendContactToUser").removeClass("d-none");
                    $(".SendContactToUser").removeClass("hide");
                    $("#BroadcastHeader").addClass("d-none");
                    $("#BroadcastHeader").addClass("hide");
                    $("#PageHeader").addClass("d-none");
                    $("#PageHeader").addClass("hide");
                    $http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + FeedChannelID + "&PageNo=1&PageSize=20").then(function mySuccess(response) {
                        $scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);
                        $scope.GroupAdminMembers = $scope.GroupRecord.table[0];
                        $scope.GroupAdminMembers._GroupAdminMembers = $scope.GroupRecord.table1;
                        $scope.GroupAdminMembers._GroupMembers = $scope.GroupRecord.table2;
                        if (($scope.GroupAdminMembers.onlyadmincanpost == 1 && $scope.GroupAdminMembers.loginadminrole == "1") || ($scope.GroupAdminMembers.onlyadmincanpost == 0)) {
                            $(".msgchatcontentbox").removeClass("d-none");
                        }
                        else {
                            $(".msgchatcontentbox").addClass("d-none");
                        }
                        $("#GroupDescription").val($scope.GroupAdminMembers.description);
                        $("#CustomListName").val($scope.GroupAdminMembers.title);
                        $(".UpdateGroupDescription").attr("participanttypeid", participanttypeid);
                        $(".UpdateGroupDescription").attr("FeedChannelGroupID", FeedChannelGroupID);
                        $(".UpdateGroupDescription").attr("TypeID", $scope.GroupAdminMembers.typeid);
                        $(".UpdateCustomListName").attr("participanttypeid", participanttypeid);
                        $(".UpdateCustomListName").attr("FeedChannelGroupID", FeedChannelGroupID);
                        $(".UpdateCustomListName").attr("TypeID", $scope.GroupAdminMembers.typeid);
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
                    });
                    SearchFriendsPartial("", "0", "0", "1", "50");
                }
                else {
                    $(".msgchatcontentbox").removeClass("d-none");
                    $("#SingleHeader").removeClass("d-none");
                    $("#SingleHeader").removeClass("hide");
                    $("#GroupHeader").addClass("d-none");
                    $("#GroupHeader").addClass("hide");
                    $(".SendContactToUser").removeClass("d-none");
                    $(".SendContactToUser").removeClass("hide");
                    $("#BroadcastHeader").addClass("d-none");
                    $("#BroadcastHeader").addClass("hide");
                    $("#PageHeader").addClass("d-none");
                    $("#PageHeader").addClass("hide");
                    $http.get("/workplace/GetUserInfo?ContactID=" + FeedChannelGroupID).then(function mySuccess(response) {
                        $scope.GetUserDetails = response.data;
                    });
                    crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);
                    $(".ShareChatProfile").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/User_Profile?FeedChannelID=" + FeedChannelID + "#Intent;scheme=https;");
                }
                GetChatBackground(User_FeedChannelID);
                GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
                $(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
                $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
                $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
                $(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
                $(".MessageBoxUserProfileName").html(FeedChannelTitle);

                $("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
                $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
                $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
                $("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
                $("#SendMessage").attr("participanttypeid", participanttypeid);
                $("#SendMessage").removeAttr("sendToCustomListID");
                var MuteNotificationStatus = MuteNotification(User_FeedChannelID, "4", FeedChannelID, "0", "0");
                if (MuteNotificationStatus.FeedChannelNotificationScopeID == "5") {
                    $(".MuteNotificationInfo").prop("checked", true);
                }
                else {
                    $(".MuteNotificationInfo").prop("checked", false);
                }
                var pubnubchannel = "";
                if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                    pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
                }
                else {
                    pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
                }
                if (participanttypeid == "9" || participanttypeid == "7") {
                    pubnubchannel = FeedChannelID;
                }
                ChatMessageChannel = pubnubchannel;
                $("#typingstatus").addClass("d-none");
                $(".PostFloat_Participant[btnType!='plus_btn']").hide();
                setTimeout(function run() {
                    if (pubnub == "") {
                        setTimeout(run, 1000);
                    }
                    else {
                        pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
                    }
                }, 1000)

                var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID + "#Intent;scheme=https";
                $(".SendContactToUser").attr("href", href);
                GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
                setTimeout(function run() {
                    if (IsFeedPopupLoaded) {
                        $("#teammessages").modal("open");
                    }
                    else {
                        setTimeout(run, 100);
                    }
                }, 100)
                var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
                if (isBlocked == 0) {
                    getOnlineStatus(pubnubchannel, FeedChannelID);
                }
            }
            else if (urlParam("AlertType") == "Friends") {
                //setTimeout(function run() {
                //    $(".hometabs").find("a").removeClass("active");
                //    $(".hometabs").find(".GetFriendsNotifications").addClass("active");
                //    $("#home").hide();
                //    $("#home").removeClass("active");
                //    $("#friends").show();
                //    $("#friends").addClass("active");
                //    $("#TabType").attr("TabType", "Friends");
                //    GetAllPendingInvitations("1", "5");
                //    GetAllPendingInvitations("1", "ALL");
                //    GetAllSuggested("", "1");
                //    GetAllAcceptedInvitations();
                //},10000)
            }
        }
        if (urlParam("LinkType") == "JoinGroup") {
            var FeedChannelID = urlParam("FeedChannelID");
            var result = GetUserName(FeedChannelID);
            $(".gotofeedsgroup[btnType='JoinGroup']").attr("FeedChannelID", FeedChannelID);
            if (result.ParticipantTypeID == "9") {
                $(".JoinBtnText").html("Join Workteam");
            }
            else if (result.ParticipantTypeID == "7") {
                $(".JoinBtnText").html("Join Group");
            }
            else if (result.ParticipantTypeID == "15") {
                $(".JoinBtnText").html("Join Page");
            }
            setTimeout(function run() {
                if (IsFeedPopupLoaded) {
                    $("#JoinGroupByNotification").modal("open");
                }
                else {
                    setTimeout(run, 100);
                }
            }, 100)
        }
    });
    $(document).on("click", "#ListingSelect", function () {
        if (!IS_LoadedVendorSettingPops) {
            VendorSettingPops();
        }

    });

    function crm_get_feed_message_alert_open_mode(FeedID) {
        var result="";
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/crm_get_feed_message_alert_open_mode",
            data: { FeedID: FeedID },
            async: false,
            success: function (response) {
                result = $.parseJSON(response.ActionResult.result);
            }
        });
        return result;
    }
$(document).on("click", "#gotofeedlist", function (e) {
$(".pageloader").addClass("showloader");
var inputlength = $(".SearchID").length;
var SearchID = $(".SearchID")[inputlength - 1];
SearchID = $(SearchID).val();
crm_feed_remove_searchResults(SearchID);
window.location.href = "/workplace/GroupsList?Pagetype=SeeAll&backpage=" + window.location.href.replace(/&/g, "!");
e.stopImmediatePropagation();
});

$(document).on("click", ".OpenGroupMessageBox", function (e) {
var User_FeedChannelID = $("#user_FeedChannelID").val();
var FeedChannelLogo = $(this).attr("feedchannellogo");
var FeedChannelParticipantGroupID = $(this).attr("FeedChannelParticipantGroupID");
var FeedChannelID = $(this).attr("feedchannelid");
var FeedChannelTitle = $(this).attr("feedchanneltitle");
var ParticipantTypeID = $(this).attr("ParticipantTypeID");
if (ParticipantTypeID == "15") {
$("#SingleHeader").addClass("d-none");
$("#SingleHeader").addClass("hide");
$("#GroupHeader").addClass("d-none");
$("#GroupHeader").addClass("hide");
$("#BroadcastHeader").addClass("d-none");
$("#BroadcastHeader").addClass("hide");
$("#PageHeader").removeClass("d-none");
$("#PageHeader").removeClass("hide");
GetPageDetails(FeedChannelID, User_FeedChannelID, "28", "Message");
}
else {
$("#SingleHeader").addClass("d-none");
$("#SingleHeader").addClass("hide");
$("#GroupHeader").removeClass("d-none");
$("#GroupHeader").removeClass("hide");
$("#BroadcastHeader").addClass("d-none");
$("#BroadcastHeader").addClass("hide");
$("#PageHeader").addClass("d-none");
$("#PageHeader").addClass("hide");
}
$(".SendContactToUser").removeClass("d-none");
$(".SendContactToUser").removeClass("hide");
$http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + FeedChannelID + "&PageNo=1&PageSize=50").then(function mySuccess(response) {
$scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);
$scope.GroupAdminMembers = $scope.GroupRecord.table[0];
$scope.GroupAdminMembers._GroupAdminMembers = $scope.GroupRecord.table1;
$scope.GroupAdminMembers._GroupMembers = $scope.GroupRecord.table2;
$("#GroupDescription").val($scope.GroupAdminMembers.description);
var MembersName = "";
$("#GroupMembers").html("");
$("#PageMembers").html("");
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
$("#PageMembers").html(MembersName + "...");
});
SearchFriendsPartial("", "0", "0", "1", "50");
GetMessagePhotos(FeedChannelID, "5", "0", "0");
GetChatBackground(User_FeedChannelID);
GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
$(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
$(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
$(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
$(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
$(".MessageBoxUserProfileName").html(FeedChannelTitle);
$("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
$(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
$(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
$("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelParticipantGroupID);
var MuteNotificationStatus = MuteNotification(User_FeedChannelID, "4", FeedChannelID, "0", "0");
if (MuteNotificationStatus.FeedChannelNotificationScopeID == "5") {
$(".MuteNotificationInfo").prop("checked", true);
}
else {
$(".MuteNotificationInfo").prop("checked", false);
}
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
pubnub_FeedChannelID = pubnubchannel;
$("#typingstatus").addClass("d-none");
$(".PostFloat_Participant[btnType!='plus_btn']").hide();
pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID + "#Intent;scheme=https";
$(".SendContactToUser").attr("href", href);
GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
$("#userchat_userinfo").modal("close");
e.stopImmediatePropagation();
});
$(document).on("click", ".MessageToParticipant", function (e) {
var FeedChannelParticipantGroupID = $(this).attr("FeedChannelParticipantGroupID");
var User_FeedChannelID = $("#user_FeedChannelID").val();
var FeedChannelLogo = $(this).attr("feedchannellogo");
var FeedChannelParticipantGroupID = $(this).attr("FeedChannelParticipantGroupID");
var FeedChannelID = $(this).attr("feedchannelid");
var FeedChannelTitle = $(this).attr("feedchanneltitle");
$("#SingleHeader").removeClass("d-none");
$("#SingleHeader").removeClass("hide");
$("#GroupHeader").addClass("d-none");
$("#GroupHeader").addClass("hide");
$("#BroadcastHeader").addClass("d-none");
$("#BroadcastHeader").addClass("hide");
$("#PageHeader").addClass("d-none");
$("#PageHeader").addClass("hide");
$(".SendContactToUser").removeClass("d-none");
$(".SendContactToUser").removeClass("hide");
$http.get("/workplace/GetUserInfo?ContactID=" + FeedChannelParticipantGroupID).then(function mySuccess(response) {
$scope.GetUserDetails = response.data;
});
crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);
GetMessagePhotos(FeedChannelID, "5", "0", "0");
GetChatBackground(User_FeedChannelID);
GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
$(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
$(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
$(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
$(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
$(".MessageBoxUserProfileName").html(FeedChannelTitle);
$("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
$(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
$(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
$("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelParticipantGroupID);
var MuteNotificationStatus = MuteNotification(User_FeedChannelID, "4", FeedChannelID, "0", "0");
if (MuteNotificationStatus.FeedChannelNotificationScopeID == "5") {
$(".MuteNotificationInfo").prop("checked", true);
}
else {
$(".MuteNotificationInfo").prop("checked", false);
}
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
pubnub_FeedChannelID = pubnubchannel;
$("#typingstatus").addClass("d-none");
$(".PostFloat_Participant[btnType!='plus_btn']").hide();
pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID + "#Intent;scheme=https";
$(".SendContactToUser").attr("href", href);
GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
$("#groupchat_groupinfo").modal("close");
e.stopImmediatePropagation();
});

    $scope.SaveSocialMedia = function (ActionType, social_media_id) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var Social_Media_Id = 0;
        var IsConnect = 1;
        var Contact_Social_Media_URL = "";
        if (ActionType == "Delete") {
            if (!social_media_id) {
                Social_Media_Id = social_media_id;
            }
            else {
                Social_Media_Id = this.x.social_media_id;
            }
            
        }
        else if (ActionType == "Insert") {
            Social_Media_Id = $scope.main_model.social_media_id;
            Contact_Social_Media_URL = $scope.main_model.contact_social_media_url;
        }
        var Contact_Social_Media_ID = "";
        var Contact_Social_Media_Name = "";
        var SocialMediaSystemID = "";

        //Contact_Social_Media_ID = "harshit.rastogi23@yahoo.com";
        //Contact_Social_Media_Name = "Harshit Rastogi";
        //SocialMediaSystemID = "8646022225513903";

        $http.get("/workplace/Insert_SocialMediaContact?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&Social_Media_Id=" + Social_Media_Id
            + "&IsConnect=" + IsConnect + "&Contact_Social_Media_URL=" + Contact_Social_Media_URL + "&Contact_Social_Media_ID=" + Contact_Social_Media_ID
            + "&Contact_Social_Media_Name=" + Contact_Social_Media_Name + "&SocialMediaSystemID=" + SocialMediaSystemID).then(function mySuccess(response) {
                if (ActionType == "Get") {
                    $scope.UserMediaList = $.parseJSON(response.data.ActionResult.result);
                }
                else if (ActionType == "Insert" || ActionType == "Delete") {
                    $scope.SaveSocialMedia("Get");
                }
            });
    }
    $(document).on("keyup", "#SearchLinkedFeedChannel", function () {
        var SearchString = $(this).val();
        if (SearchString && SearchString.length > 5) {
            $scope.Search_grapevine(SearchString,  "0", "1");
        }
    })
    $scope.Search_grapevine = function (SearchString, ParticipantTypeID, PageNo) {
        $http.get("/workplace/Search_grapevine?SearchString=" + SearchString + "&ParticipantTypeID=" + ParticipantTypeID + "&PageNo=" + PageNo).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result);
            $scope.SearchGrapevine_Lists = obj.table;
        });
    }
    $scope.SaveSocialMediaGroup = function (ActionType) {

        var GroupID = "0";
        var GroupName = "";
        var GroupDesc = "";
        if (ActionType == "Insert") {
            GroupName = $scope.group_model.groupname;
            GroupDesc = $scope.group_model.group_description;
            if ($scope.group_model.groupid) {
                GroupID = $scope.group_model.groupid;
            }
            
        }
        else if (ActionType == "Delete") {
            GroupID = this.x.groupid;
        }
        
        var FeedChannelID = $("#user_FeedChannelID").val();
        if (ActionType == "Insert" || ActionType == "Delete") {
            SelectLinkedFeedChannelConfirm().then(function (response) {
                if (response.confirmed) {
                    var LinkedFeedChannelID = response.FeedChannelID;
                    insert_update_crm_social_media_groups(ActionType, GroupID, GroupName, GroupDesc,
                        FeedChannelID, LinkedFeedChannelID);
                }
                else {
                    M.toast({ html: "Please select channel to link." }, 1000);
                }
                
            });
        }
        else if (ActionType == "Edit") {
            $scope.group_model = {};
            $scope.group_model.groupname = this.x.groupname;
            $scope.group_model.group_description = this.x.group_description;
            $scope.group_model.groupid = this.x.groupid;
            var SocialMediaSystemID = this.x.socialmediasystemid.split(',');
            $.each(SocialMediaSystemID, function (i) {
                var ind = $scope.UserMediaList.findIndex(x => x.socialmediasystemid == SocialMediaSystemID[i]);
                if (ind > -1) {
                    $scope.UserMediaList[ind].status = true;
                }
            })
        }
        else {
            insert_update_crm_social_media_groups(ActionType, GroupID, GroupName, GroupDesc,
                FeedChannelID,"0");
            $scope.Search_grapevine("", "0", "1");
        }

        
        $scope.group_mode = {};

    }

    function SelectLinkedFeedChannelConfirm() {
        return new Promise((resolve) => {
            $(document).on("click", ".Clear_No", function () {
                resolve({ confirmed: false, FeedChannelID: 0 });
            });

            $(document).on("click", ".Forwardtofriends", function () {
                var FeedChannelID = $(this).attr("FeedChannelID");
                var ind = $scope.UserMediaList.findIndex(x => x.LinkedFeedChannelID == FeedChannelID);
                if (ind > -1) {
                    M.toast({ html: "Channel is already connected to a group, please select another Channel." }, 1000);
                    return false;
                }
                $("#SelectLinkedFeedChannel").modal("close");
                resolve({ confirmed: true, FeedChannelID: FeedChannelID });
            });

            $("#SelectLinkedFeedChannel").modal("open");
        });
    }



    function insert_update_crm_social_media_groups(ActionType,  GroupID,  GroupName,  GroupDesc,
        FeedChannelID, LinkedFeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/insert_update_crm_social_media_groups",
            data: {
                ActionType: ActionType, GroupID: GroupID, GroupName: GroupName, GroupDesc: GroupDesc, FeedChannelID: FeedChannelID, LinkedFeedChannelID: LinkedFeedChannelID
            },
            async: false,
            success: function (response) {
                if (ActionType == "Insert" || ActionType == "Delete") {
                    if (ActionType == "Insert") {
                        var GroupID = $.parseJSON(response.ActionResult.result[0])[0].groupid;
                        var obj = $filter('filter')($scope.UserMediaList, { status: true });
                        $.each(obj, function (i) {
                            if (obj[i].status) {
                                var Social_Media_Connection_ID = "0";
                                var Social_Media_ID = obj[i].social_media_id;
                                var SocialMediaSystemID = obj[i].socialmediasystemid;
                                crm_social_media_group_connections("Insert", Social_Media_Connection_ID, Social_Media_ID, GroupID, FeedChannelID, SocialMediaSystemID);
                                obj[i].status = false;
                            }
                        });
                    }
                    
                    $scope.SaveSocialMediaGroup("Get");
                    $("#CreateGroup_popup").modal("close");
                }
                else {
                    $scope.Social_Group_List = $.parseJSON(response.ActionResult.result[0]);
                }

            }
        });
    }

    function crm_social_media_group_connections(ActionType, Social_Media_Connection_ID, Social_Media_ID, GroupID, FeedChannelID, SocialMediaSystemID) {
        $.ajax({
            type: "GET",
            url: "/workplace/insert_update_crm_social_media_group_connections",
            data: {
                ActionType: ActionType, Social_Media_Connection_ID: Social_Media_Connection_ID, Social_Media_ID: Social_Media_ID,
                GroupID: GroupID, FeedChannelID: FeedChannelID, SocialMediaSystemID: SocialMediaSystemID
            },
            async: false,
            success: function (response) {
                if (ActionType == "Get") {
                    $scope.Social_Group_Connection_List = $.parseJSON(response.ActionResult.result[0]);
                }
            }
        })
    }
    $scope.ode_insert_social_media = function () {
        $scope.SocialMediaOtherAccountsAdd = "0";
        $http.get("/workplace/ode_insert_social_media").then(function mySuccess(response) {
            $scope.BindSocialMediaList = $.parseJSON(response.data.ActionResult.result);
        });
    }

    $scope.FilterSocialMediaAccounts = function (type) {
        $scope.SelectSocialMedia = type == "All" ? "" : type;
    }

    $scope.SelectSocialMediaAccount = function () {
        $scope.SelectedSocialMediaAccount = this.x;
    }

$(document).on("click", ".setUserMessageBox", function (e) {
var FeedChannelLogo = $(this).attr("FeedChannelLogo");
var FeedChannelGroupID = $(this).attr("FeedChannelGroupID");
var FeedChannelID = $(this).attr("FeedChannelID");
var FeedChannelTitle = $(this).attr("FeedChannelTitle");
$http.get("/workplace/GetUserInfo?ContactID=" + FeedChannelGroupID).then(function mySuccess(response) {
$scope.GetUserDetails = response.data;
});
var User_FeedChannelID = $("#user_FeedChannelID").val();
GetChatBackground(User_FeedChannelID);
GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
$(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
$(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
$(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
$(".MessageBoxUserProfileName").html(FeedChannelTitle);
$("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
$(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
$(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
$("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
pubnub_FeedChannelID = pubnubchannel;
$("#typingstatus").addClass("d-none");
$("#SingleHeader").removeClass("d-none");
$("#SingleHeader").removeClass("hide");
$("#GroupHeader").addClass("d-none");
$("#GroupHeader").addClass("hide");
$(".SendContactToUser").removeClass("d-none");
$(".SendContactToUser").removeClass("hide");
$("#BroadcastHeader").addClass("d-none");
$("#BroadcastHeader").addClass("hide");
$("#PageHeader").addClass("d-none");
$("#PageHeader").addClass("hide");
pubnub.subscribe({ channels: [pubnubchannel], withPresence: true });
GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);
$(".ShareChatProfile").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/User_Profile?FeedChannelID=" + FeedChannelID + "#Intent;scheme=https;");
ChatMessageChannel = pubnubchannel;
$("#typingstatus").addClass("d-none");
$(".PostFloat_Participant[btnType!='plus_btn']").hide();
var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID + "#Intent;scheme=https";
 $(".SendContactToUser").attr("href", href);
GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
$("#teammessages").modal("open");
var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
if (isBlocked == 0) {
getOnlineStatus(pubnubchannel, FeedChannelID);
}
e.stopImmediatePropagation();
});
function OpenMessageBox(FeedChannelLogo, FeedChannelGroupID, FeedChannelID, FeedChannelTitle) {
$http.get("/workplace/GetUserInfo?ContactID=" + FeedChannelGroupID).then(function mySuccess(response) {
$scope.GetUserDetails = response.data;
});

var User_FeedChannelID = $("#user_FeedChannelID").val();
GetChatBackground(User_FeedChannelID);
GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
$(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
$(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
$(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
$(".MessageBoxUserProfileName").html(FeedChannelTitle);
$("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
$(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
$(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
$("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
pubnub_FeedChannelID = pubnubchannel;
$("#typingstatus").addClass("d-none");
$("#SingleHeader").removeClass("d-none");
$("#SingleHeader").removeClass("hide");
$("#GroupHeader").addClass("d-none");
$("#GroupHeader").addClass("hide");
$(".SendContactToUser").removeClass("d-none");
$(".SendContactToUser").removeClass("hide");
$("#BroadcastHeader").addClass("d-none");
$("#BroadcastHeader").addClass("hide");
$("#PageHeader").addClass("d-none");
$("#PageHeader").addClass("hide");
pubnub.subscribe({ channels: [pubnubchannel], withPresence: true });
GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);
$(".ShareChatProfile").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/User_Profile?FeedChannelID=" + FeedChannelID + "#Intent;scheme=https;");
ChatMessageChannel = pubnubchannel;
$("#typingstatus").addClass("d-none");
$(".PostFloat_Participant[btnType!='plus_btn']").hide();
var href = "intent://getcontacts&FriendFeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + User_FeedChannelID + "&PubnubChannel=" + pubnub_FeedChannelID + "#Intent;scheme=https";
$(".SendContactToUser").attr("href", href);
GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
$("#teammessages").modal("open");
var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
if (isBlocked == 0) {
getOnlineStatus(pubnubchannel, FeedChannelID);
}
}
$(document).on("click", ".gotofeedsgroup", function (e) {
    var CreateGroup = $(this).attr("CreateGroup");
    if (CreateGroup) {
        return false;
    }
$(".filterChatParticipant").val("");
$scope.searchChatParticipants = "";
$scope.SearchFeedChannels = "";
var FeedChannelID = $(this).attr("FeedChannelID");
var FeedChannelTitle = $(this).attr("FeedChannelTitle");
var Profile = $(this).attr("Profile");
var checkin = $(this).attr("checkin");
var full_name = $(this).attr("full_name");
var type = $(this).attr("type");
var Applicant_ID = $("#customer_applicant").val();
var ParticipatTypeID = $(".GetAllGroups.selected").attr("participanttypeid");
var buttonname = $(".GetAllGroups.selected").attr("buttonname");
var MessageType = $(this).attr("MessageType");
if (MessageType == "SinglePage" || MessageType == "Messages"|| urlParam("OpenDesktopChat") == "Yes") {
buttonname = "Messages";
}
var ObjectTypeID = $(".GetAllGroups.selected").attr("ObjectTypeID");
var FeedTypeID = $(".GetAllGroups.selected").attr("FeedTypeID");
if (ParticipatTypeID == undefined || ParticipatTypeID == "0") {
ParticipatTypeID = $(this).attr("participanttypeid");
}
if (ObjectTypeID == undefined || ObjectTypeID == "" || ObjectTypeID == null) {
ObjectTypeID = "0";
}
if (FeedTypeID == undefined || FeedTypeID == "" || FeedTypeID == null) {
FeedTypeID = "0";
}
if (buttonname == "Activities" || buttonname == "Media" || buttonname == "Lists") {
var ButtonID = $(".MediaChild[Parent='" + buttonname + "']").attr("value");
FeedTypeID = $(".MediaChild[Parent='" + buttonname + "'][value='" + ButtonID + "']").attr("FeedTypeID");
ObjectTypeID = $(".MediaChild[Parent='" + buttonname + "'][value='" + ButtonID + "']").attr("ObjectTypeID");
ParticipatTypeID = $(".MediaChild[Parent='" + buttonname + "'][value='" + ButtonID + "']").attr("ParticipantTypeID");
}
if (type == "videocallbutton" || type == "Feed") {
buttonname = "Messages";
}
var inputlength = $(".SearchID").length;
var SearchID = $(".SearchID")[inputlength - 1];
SearchID = $(SearchID).val();
crm_feed_remove_searchResults(SearchID);
var ParticipantTypeID = urlParam("ParticipantTypeID");
var pagetype = "Profile";
var SinglePage = "";
if ($(this).hasClass("SinglePage")) {
SinglePage = "SinglePage";
}
if (FeedChannelID != "0" && FeedChannelID != undefined) {
pagetype = "User";
}
else {
FeedChannelID = "0";
}
if (Profile == "Profile") {

    window.location.href = "/workplace/Post_Feed?FeedChannelID=" + $("#user_FeedChannelID").val() + "&friendname=" + full_name + "&Page=" + pagetype + "&ContactID=" + Applicant_ID + "&backpage=" + window.location.href.replace("?ParticipantTypeID=" + ParticipantTypeID, "").replace(/&/g, "!") + "&ParticipantTypeID=" + ParticipatTypeID;

    
}
if (checkin == "checkin") {
window.location.href = "/workplace/Post_Feed?FeedChannelID=" + $("#user_FeedChannelID").val() + "&Page=" + pagetype + "&type=checkin&ContactID=" + Applicant_ID + "&backpage=" + window.location.href.replace("?ParticipantTypeID=" + ParticipantTypeID, "").replace(/&/g, "!") + "&ParticipantTypeID=" + ParticipatTypeID;
}
else if (buttonname == "Messages") {
    //setTimeout(function () {
    //    $rootScope.RefreshFeedChannels("1", "20");
    //}, 2000);
    
}
else if (ParticipatTypeID == "9") {

$('#gravine_browser').modal("open");
$(".gravine_browser .load_address").text(FeedChannelTitle);
$("iframe[name=gravine_browser]").attr("src", "/workplace/Feeds_Groups?FeedChannelID=" + FeedChannelID + "&ObjectTypeID=" + ObjectTypeID + "&ParticipantTypeID=" + ParticipatTypeID + "&FeedTypeID=" + FeedTypeID + "&SinglePage=" + SinglePage + "&backpage=" + window.location.href.replace("?ParticipantTypeID=" + ParticipatTypeID, "").replace(/&/g, "!"));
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
else if (ParticipatTypeID == "7") {
$("#gravine_browser").modal("open");
$(".gravine_browser .load_address").text(FeedChannelTitle);
$("iframe[name=gravine_browser]").attr("src", "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&ObjectTypeID=" + ObjectTypeID + "&ParticipantTypeID=" + ParticipatTypeID + "&FeedTypeID=" + FeedTypeID + "&SinglePage=" + SinglePage + "&backpage=" + window.location.href.replace("?ParticipantTypeID=" + ParticipatTypeID, "").replace(/&/g, "!"));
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
else if (ParticipatTypeID == "15") {
    OpenSinglePageUserAll(FeedChannelID, "","");

}
//var ParticipantDescription = $(this).attr("ParticipantDescription");
//if (ParticipantDescription == "People") {
else if (ParticipatTypeID == "1") {
var feedchannelgroupid = $(this).attr("feedchannelgroupid");
if (buttonname == "Activities" || buttonname == "Media" || buttonname == "Lists") {
}
else {
    if (ObjectTypeID == undefined) {
        ObjectTypeID = "0";
    }
    if (FeedTypeID == undefined) {
        FeedTypeID = "0";
    }
    $('#gravine_browser').modal("open");
    $("iframe[name=gravine_browser]").attr("src", "/workplace/User_Profile?Contact_ID=" + feedchannelgroupid + "&FeedChannelID=" + FeedChannelID + "&ObjectTypeID=" + ObjectTypeID + "&FeedTypeID=" + FeedTypeID + "&ParticipantTypeID=" + ParticipatTypeID + "&backpage=" + window.location.href.replace(/&/g, "!"));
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
}
e.stopImmediatePropagation();
});
function GetUserInfo(ContactID) {
var result = "";
$.ajax({
type: "GET",
url: "/workplace/GetUserInfo",
data: { ContactID: ContactID },
async: false,
success: function (response) {
result = response;
}
});
return result;
}
$(document).on("click", ".AddPhoneContact", function () {
    NewUserContactID = "";
    var btnType = $(this).attr("btnType");
    var FeedID = $(this).attr("FeedID");
    var ContactNo = $(this).attr("ContactNo");
setTimeout(function run() {
if (NewUserContactID != "") {
var Detail = GetUserInfo(NewUserContactID);
var FeedChannelLogo = Detail.Profile_Pic;
var FeedChannelGroupID = NewUserContactID;
var FeedChannelID = Detail.FeedChannelID;
var FeedChannelTitle = Detail.FeedChannelTitle;
OpenMessageBox(FeedChannelLogo, FeedChannelGroupID, FeedChannelID, FeedChannelTitle);
}
else {
setTimeout(run, 1000);
}
}, 1000);
if (btnType) {
    window.location.href = "intent://opencontact&FeedID=" + FeedID + "&ContactNo=" + ContactNo + "&BtnType=Message#Intent;";
}
else {
    window.location.href = "intent://AddPhoneContacts#Intent;scheme=http;";
}

})
function getOnlineStatus(Channel, FeedChannelID) {
var UserOnlineOnChat = 0;
pubnub.hereNow({
channels: [globalChannel, Channel],
includeUUIDs: true,
includeState: true
},
(status, response) => {
var result = response.channels[globalChannel];
var userchatstatus = response.channels[Channel];
if (userchatstatus == undefined) {
UserOnlineOnChat = 0;
return;
}
else {

var userindex = userchatstatus.occupants.findIndex(x => x.uuid == FeedChannelID);
if (userindex != -1) {
UserOnlineOnChat = 1;
}

}
var index = 0;
if (userchatstatus.occupants.length > 1) {
index = userchatstatus.occupants.findIndex(x => x.uuid == FeedChannelID);
}
else if (result.occupants.length > 0) {
index = result.occupants.findIndex(x => x.uuid == FeedChannelID);
}
if (index != -1) {
$("#typingstatus").show();
$("#typingstatus").html("Online");
$(".MessageBoxUserProfilePic").addClass(onlinechatclass);
$(".MessageBoxUserProfilePic").removeClass("border1pxfff");
}
else {
$("#typingstatus").hide();
$("#typingstatus").html("");
$(".MessageBoxUserProfilePic").removeClass(onlinechatclass);
$(".MessageBoxUserProfilePic").addClass("border1pxfff");
}
});

}

function GetGroupAdminMembers(FeedChannelID) {
$http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + FeedChannelID + "&PageNo=1&PageSize=20").then(function mySuccess(response) { 
$scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);
$scope.GroupAdminMembers = $scope.GroupRecord.table[0];
$scope.GroupAdminMembers._GroupAdminMembers = $scope.GroupRecord.table1;
$scope.GroupAdminMembers._GroupMembers = $scope.GroupRecord.table2;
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
});
}



$(document).on("change", "#setBroadCastImage", function () {
    resizePhotos(this).then((response) => {
    if (window.FormData !== undefined) {
        var CustomListID = $scope.BroadCastListDetails.CustomListID;
        var fileUpload = $("#setBroadCastImage").get(0);
        var files = fileUpload.files;
 
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
        }
        DeleteTempFiles("0", $scope.BroadCastListDetails.CustomListImagepath);
        $.ajax({
            cache: false,
            type: "POST",
            url: '/workplace/SendFileToFTP?FolderPath=CustomList/' + CustomListID,
            data: fileData,
            processData: false,
            contentType: false,
            complete: function (response) {
                response = JSON.parse(response.responseText);
                $.each(response, function (i) {
                    var url = response[i].FileUrl;
                    var ImageFileLength = response[i].ImageFileLength;
                    var FeedObjectTypeID = response[i].FeedObjectTypeID;
                    crm_insert_Feed_customList($scope.BroadCastListDetails.CustomListName, "", url.replace("https://cdn.grapevine.work/grapevine.work", ""), $scope.BroadCastListDetails.CustomListID);
                    GetAllCustomListRec($scope.BroadCastListDetails.CustomListID);
                })

            }
        });
    }
});
});

$(document).on("click", ".UpdateBroadCastListName", function () {
var CustomListID = $scope.BroadCastListDetails.CustomListID;
var CustomListImagepath = $scope.BroadCastListDetails.CustomListImagepath;
var Name = $(".brodacastgroupname").html();
 
crm_insert_Feed_customList(Name.trim(), "", CustomListImagepath.replace("https://cdn.grapevine.work/grapevine.work", ""), CustomListID);
    GetAllCustomListRecIndex($scope.BroadCastListDetails.CustomListID);
$("#BroadcastName").html(Name.trim());
});
    function GetAllCustomListRecIndex(CustomListID) {
        $http.get("/workplace/GetAllCustomListRec?CustomListID=" + CustomListID).then(function mySuccess(response) {
            if (CustomListID == "0") {
                $scope.GetAllCustomListRec = response.data;
                $scope.CustomList = response.data;
            }
            else {
                $scope.BroadCastListDetails = response.data[0];
            }


        });
    }

$scope.SelectBroadCast = function () {
var CustomListID = this.x.CustomListID;
var CustomListImagepath = this.x.CustomListImagepath;
var CustomListName = this.x.CustomListName;
$scope.BroadCastListDetails = this.x;
var GroupMember = "";
if (this.x.CustomListName == "") {
CustomListName = "";
CustomListName = this.x._CustomListMembers.length + " recipients";
}
var CustomListMember = this.x._CustomListMembers
$.each(CustomListMember, function (i) {
if (GroupMember == "") {
GroupMember = CustomListMember[i].name.split(" ")[0];
}
else {
if (i <= 2) {
GroupMember = GroupMember + "," + CustomListMember[i].name.split(" ")[0];
}
}
});
GroupMember = GroupMember + "...";
$("#SingleHeader").addClass("d-none");
$("#SingleHeader").addClass("hide");
$("#GroupHeader").addClass("d-none");
$("#GroupHeader").addClass("hide");
$("#PageHeader").addClass("d-none");
$("#PageHeader").addClass("hide");
$(".SendContactToUser").addClass("d-none");
$(".SendContactToUser").addClass("hide");
$("#BroadcastHeader").removeClass("d-none");
$("#BroadcastHeader").removeClass("hide");
$("#BroadcastMembers").html(GroupMember);
$("#BroadcastName").html(CustomListName);
GetChatBackground(User_FeedChannelID);
GetAllFeedLabels("1", "0", "1", User_FeedChannelID);
GetMessagePhotos("0", "5", CustomListID, "0");
$(".MessageBoxUserProfilePic").attr("src", CustomListImagepath);
$(".MessageBoxUserProfilePic").attr("alt_firstleter", CustomListName.trim().substring(0, 1));
$(".MessageBoxUserProfileName").attr("Name", CustomListName);
$(".MessageBoxUserProfileName").html(CustomListName);
$("#SendMessage").attr("sendToCustomListID", CustomListID);
$("#SendMessage").removeAttr("sendToFeedChannelID");
var User_FeedChannelID = $("#user_FeedChannelID").val();
var pubnubchannel = CustomListID;
ChatMessageChannel = pubnubchannel;
pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
GetAllMessages("0", "0", "1", "", CustomListID, "0");
$("#teammessages").modal("open"); 
SearchFriendsPartial("", "0", "0", "1", "50");
}

$(document).on("click", ".getprofiledata", function (e) {
var FeedChannelID = $(this).attr("FeedChannelID");
var ParticipatTypeID = $(".GetAllGroups.selected").attr("participanttypeid");
var buttonname = $(".GetAllGroups.selected").attr("buttonname");
var ObjectTypeID = $(".GetAllGroups.selected").attr("ObjectTypeID");
var FeedTypeID = $(".GetAllGroups.selected").attr("FeedTypeID");
if (ParticipatTypeID == undefined || ParticipatTypeID == "0") {
ParticipatTypeID = $(this).attr("participanttypeid");
}
var ParticipantDescription = $(this).attr("ParticipantDescription");
var feedchannelgroupid = $(this).attr("feedchannelgroupid");
if (buttonname == "Activities" || buttonname == "Media" || buttonname == "Lists") {
var ButtonID = $(".MediaChild[Parent='" + buttonname + "']").attr("value");
FeedTypeID = $(".MediaChild[Parent='" + buttonname + "'][value='" + ButtonID + "']").attr("FeedTypeID");
ObjectTypeID = $(".MediaChild[Parent='" + buttonname + "'][value='" + ButtonID + "']").attr("ObjectTypeID");
ParticipatTypeID = $(".MediaChild[Parent='" + buttonname + "'][value='" + ButtonID + "']").attr("ParticipantTypeID");
}
if (ParticipantDescription == "People") {
$("#profilepop").removeClass("hide");
$("#groupworkteampop").addClass("hide");
$http.get("/workplace/GetContactDetails?ContactID=" + FeedChannelID).then(function mySuccess(response) {
$scope.GetContactDetails = response.data;
$("#channel_profile_section").modal("open");
$("#channel_profile_section").attr("ContactID", feedchannelgroupid);
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: {
FeedChannelID: FeedChannelID, FeedBy: "", ContactID: feedchannelgroupid, FeedID: "0",
PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: ParticipatTypeID, ObjectTypeID: ObjectTypeID, FeedTypeID: FeedTypeID, ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0"
},
async: false,
success: function (response) {
$("#channel_profile_section").attr("FeedChannelID", FeedChannelID);
$("#channel_profile_section").attr("ParticipatTypeID", ParticipatTypeID);
$("#channel_profile_section").attr("ObjectTypeID", ObjectTypeID);
$("#channel_profile_section").attr("FeedTypeID", FeedTypeID);
$("#ChannelFeeds").html(response);
}
});
})
}
else {
$("#profilepop").addClass("hide");
$("#groupworkteampop").removeClass("hide");
$http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) { 
$scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);
$scope.GroupAdminMembers = $scope.GroupRecord.table[0];
$scope.GroupAdminMembers._GroupAdminMembers = $scope.GroupRecord.table1;
$scope.GroupAdminMembers._GroupMembers = $scope.GroupRecord.table2;
$("#GroupDescription").val($scope.GroupAdminMembers.description);
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: ParticipatTypeID, ObjectTypeID: ObjectTypeID, FeedTypeID: FeedTypeID, ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
async: false,
success: function (response) {
$("#ChannelFeeds").html(response);
}
});
$("#channel_profile_section").modal("open");
$("#channel_profile_section").attr("ContactID", FeedChannelID);
});

}
e.stopImmediatePropagation();
});

$("#channel_profile_section").scroll(function () {
var windowheight = $("#channel_profile_section").height();
var searchfriends = $("#channel_profile_section").attr("SearchType");
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $("#channel_profile_section").scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var inputlength = $("#channel_profile_section").find("#ChannelFeeds").find(".SearchID").length;
var SearchID = $("#channel_profile_section").find("#ChannelFeeds").find(".SearchID")[inputlength - 1];
SearchID = $(SearchID).val();
var pageno = $("#channel_profile_section").find("#ChannelFeeds").find(".PageNo")[inputlength - 1];
pageno = $(pageno).val();
pageno = parseInt(pageno) + 1;
var FeedChannelID = $("#channel_profile_section").attr("FeedChannelID");
var ParticipatTypeID = $("#channel_profile_section").attr("ParticipatTypeID");
var ObjectTypeID = $("#channel_profile_section").attr("ObjectTypeID");
var FeedTypeID = $("#channel_profile_section").attr("FeedTypeID");
var feedchannelgroupid = $("#channel_profile_section").attr("ContactID");
if (refreshChildFeeds == 0) {
refreshChildFeeds = 1;
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: {
FeedChannelID: FeedChannelID, FeedBy: "", ContactID: feedchannelgroupid, FeedID: "0",
PageNo: pageno, SearchID: SearchID, SearchString: "", ParticipantTypeID: ParticipatTypeID, ObjectTypeID: ObjectTypeID, FeedTypeID: FeedTypeID, ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0"
},
async: false,
success: function (response) {
refreshChildFeeds = 0;
$("#ChannelFeeds").append(response);
}
});
}

}
})
$(document).on("click", ".gotologinprofile", function (e) {
var Applicant_ID = $("#customer_applicant").val();
var FeedChannelID = $("#user_FeedChannelID").val();
var inputlength = $(".SearchID").length;
var SearchID = $(".SearchID")[inputlength - 1];
SearchID = $(SearchID).val();
crm_feed_remove_searchResults(SearchID);
$('#gravine_browser').modal("open");
$("iframe[name=gravine_browser]").attr("src", "/workplace/User_Profile?Contact_ID=" + Applicant_ID + "&FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!"));
$("body").css("overflow", "hidden");
document.getElementById('gravine_browser_iframe').onload = function () {
$("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe").show();
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohomefromiframe");
$(backtohomefromiframe).click(function () {
$('#gravine_browser').modal("close");
$("#gravine_browser_iframe").html("");
$("body").css("overflow", "scroll");
$(".pageloader").removeClass("showloader");
})
};
e.stopImmediatePropagation();
});
$(document).on("click", ".UserPostFeed", function (e) {
$(".pageloader").addClass("showloader");
var ContactID = $("#customer_applicant").val();
var inputlength = $(".SearchID").length;
var SearchID = $(".SearchID")[inputlength - 1];
SearchID = $(SearchID).val();
crm_feed_remove_searchResults(SearchID);
window.location.href = "/workplace/Post_Feed?FeedChannelID=0&Page=Profile&ContactID=" + ContactID + "&backpage=" + window.location.href.replace(/&/g, "!");
e.stopImmediatePropagation();
});
$(document).on("change", ".FeedBy_Feeds", function (e) {

    var Type = $(".GetAllFeeds.active").attr("type");
    var feedby_id = $(this).attr("feedby_id");
    var value = $(this).attr("value");
    $scope.UserSavedPreferences.FeedByID = feedby_id;
    $scope.UserSavedPreferences.FeedByDescription = value;
    crm_update_feed_user_preferences(feedby_id, "0", "0", "0", "0", "0", "0", "0", "0", "0", "0");
    GetAllFeedsSearch("", Type);
    e.stopImmediatePropagation();
});
function crm_update_feed_user_preferences(FeedByID, LastUsedMediaButtonID, LastUsedActivityButtonID, LastUsedListingButtonID, LastUsedListingCategoryID, LastUsedListingTopicID, LastUsedVisibilityID, UpdateAudio, AudioStatus, LastUsedNewsViewTypeID, LastUsedEntityFeedChannelID) {
if (LastUsedEntityFeedChannelID == undefined || LastUsedEntityFeedChannelID == null || LastUsedEntityFeedChannelID == "" || LastUsedEntityFeedChannelID == "undefined") {
LastUsedEntityFeedChannelID = "0";
}
$.ajax({
type: "GET",
url: "/workplace/crm_update_feed_user_preferences",
data: {
FeedByID: FeedByID,
LastUsedMediaButtonID: LastUsedMediaButtonID,
LastUsedActivityButtonID: LastUsedActivityButtonID,
LastUsedListingButtonID: LastUsedListingButtonID,
LastUsedListingCategoryID: LastUsedListingCategoryID,
LastUsedListingTopicID: LastUsedListingTopicID,
LastUsedVisibilityID: LastUsedVisibilityID,
UpdateAudio: UpdateAudio,
AudioStatus: AudioStatus,
LastUsedNewsViewTypeID: LastUsedNewsViewTypeID, LastUsedEntityFeedChannelID: LastUsedEntityFeedChannelID
},
async: true,
success: function () {
}
})
}
$(document).on("keyup", "#FilterFeedsByName", function () {
var SearchString = $(this).val();
GetAllFeedsSearch(SearchString, "Popup");
});
$scope.GetFavouriteFeeds = function () {
    GetAllFeedsSearch("", "HomePage","","Favourites");
}
    
$(document).on("click", ".GetAllFeeds", function (e) {
    
    var Type = $(this).attr("type");
    var subType = $(this).attr("subtype");
    $("#TabType").attr("TabType", Type);
    var FeedChannelID = $("#user_FeedChannelID").val();
    if (Type == "Group") {
        if (!Is_GroupTabPopUps) {
            GroupTabPopUps();
        }

        GetAllFeedsSearch("", Type);
        crm_get_feed_groups("7", "Your Groups", "0", "0", "1", "10", "");
        $(".SendPageInvitation").attr("ParticipantTypeID", "7");
        $(".SendPageInvitation").removeClass("d-block");
        $(".SendPageInvitation").hide();
    }
    else if (Type == "Workteam") {
        GetAllFeedsSearch("", Type);
        crm_get_feed_groups("9", "Your Work Teams", "0", "0", "1", "10", "");
        $(".SendPageInvitation").attr("ParticipantTypeID", "9");
        $(".SendPageInvitation").removeClass("d-block");
        $(".SendPageInvitation").hide();
    }
    else if (Type == "Page") {
        //if (!IsCreateGrapevinePage) {
        //CreateGrapevinePage();
        //}
        
        GetAllFeedsSearch("", Type);
    }
    else if (Type == "HomePage" || Type == "WatchTab") {
        GetAllFeedsSearch("", Type);
    }
  
});
$(document).on("click", ".YourPages", function () {
crm_get_feed_groups("15", "Your Pages", "0", "1", "1", "20", "");
$(".SendPageInvitation").attr("ParticipantTypeID", "15");
$(".SendPageInvitation").show();
$(".SendPageInvitation").addClass("d-block");
});

function GetAllFeedsSearch(SearchString, Type,FeedByName,Subtype) {
var ContactID = $("#customer_applicant").val();
var EntityTypeID = $("#EntityTypeID").val();
var EntityID = $("#EntityID").val();
var SortBy = "Latest Activity";
var subType = $(".subTypeTabs").find(".GetAllFeeds.active").attr("subtype");
var Favourite = "0";
if (subType == "Favourites" || Subtype == "Favourites") {
    Favourite = "1";
}
    var FeedBy = $(".FeedBy_Feeds[checked]").attr("value");
    if (FeedBy != undefined) {
        if (FeedBy == "All") {
            FeedBy = "";
            $("#feedby").html("All");
        }
        else {
            $("#feedby").html(FeedBy);
        }
        FeedBy = $("#feedby").html();
    }
    else {
        if (FeedByName == "") {
            $("#feedby").html("All");
            FeedBy = "All";
        }
        else {
            $("#feedby").html(FeedByName);
            FeedBy = FeedByName;
        }
    }

var FeedChannelID = "0";
var ParticipantTypeID = "";
var PageName = "";
var ObjectTypeID = "0";
if (Type == "HomePage") {
PageName = "Index";
ParticipantTypeID = "0";
}
if (Type == "WatchTab") {
    PageName = "Watch";
    ParticipantTypeID = "0";
    var subTypeTabsWatch = $(".subTypeTabsWatch").find("input[name='vidowatchcategory']:checked").attr("subtype");
    ObjectTypeID = "6";
    if (subTypeTabsWatch == "Live") {
      ObjectTypeID = "109";
    }
  
}
else if (Type == "Group") {
ParticipantTypeID = "7";
}
else if (Type == "Page") {
PageName = "Page";
ParticipantTypeID = "15";
}
else if (Type == "Workteam") {
ParticipantTypeID = "9";
GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, ParticipantTypeID, SortBy, "", "", "0", "0", "", "0", "0");
}
else if (Type == "Profile") {
PageName = "";
ParticipantTypeID = "0";
FeedChannelID = urlParam("FeedChannelID");
}
else {
PageName = "Index";
ParticipantTypeID = "0";
}

var FeedID="0";
//if (ContactID=="APL-5") {
//    //FeedID = "10298652";
//    ObjectTypeID = "6";
//}

    if (ContactID == "APL-5" || ContactID == "APL-82901" || ContactID == "APL-102691") {
        //FeedID = "13081528";
        //FeedID = "10488415";
        //FeedID = "9038447";
        //FeedID = "9058523";
        //FeedID = "9659038";
        //ObjectTypeID = "5";
    }
//else if (ContactID == "APL-94521") {
//     FeedID = "9617068";
    //}
if (ContactID == "APL-102691") {
    //FeedID="10105924";
    
}
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: {
    PageName: PageName, FeedChannelID: FeedChannelID, FeedBy: FeedBy, ContactID: ContactID,
PageNo: "1", SearchID: "0", SearchString: SearchString, ParticipantTypeID: ParticipantTypeID,
ObjectTypeID: ObjectTypeID, FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0",
FeedID:FeedID, Favourite: Favourite
},
async: true,
success: function (response) {
if (Type == "Popup") {
$("#searchedAllFeeds").html(response);
}
else if (Type == "Page") {
$("#pagepost").html(response);
}
else if (Type == "WatchTab") {
    $("#videoWatchTabFeeds").html(response);
  
}
else {
    if (!Subtype) {
        $("#allfeeds").html(response);
        setTimeout(function () { seemoretext($("#allfeeds .post-text-container.seemore_container"));},1000)
        }
    
    if (Subtype) {
        $("#FavouriteFeeds").html(response);
    }
    if (PageName == "Index" && Type != "HomePage") {
GetAllSuggested("HomePage","1");
}

}
$(".pageloader").removeClass("showloader");

$(".FeedLocation").each(function () {
    var Latitude = $(this).attr("Latitude");
    var Longitude = $(this).attr("Longitude");
    var address = $(this).attr("address");
    SetmapToLocation(Latitude, Longitude, address, $(this));
});
}
});
}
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
        e.stopImmediatePropagation();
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
GetAllFriendsList(urlParam("Contact_ID"), "0", "0", "1", "1", "20", "","0");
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
$(document).on("click", ".GetFriendsNotifications", function (e) {
$("#TabType").attr("TabType", "Friends");
GetAllPendingInvitations("1", "5");
GetAllPendingInvitations("1", "ALL");
GetAllSuggested("", "1");
GetAllAcceptedInvitations();
e.stopImmediatePropagation();
});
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
$(document).on("keyup", ".txtSelectShareToEntitiesFilter,.SelectSharePostToEntitiesFilter", function () {
    var ParticipantTypeID = $(this).next().attr("ParticipantTypeID");
    var ParticipantName = $(this).next().attr("ParticipantName");
    var From = $(this).next().attr("From");
    var type = $(this).next().attr("type");
    var FeedID = $("#SharePost").attr("FeedID");
    if (From == "Privacy") {
        $("a[href='#Destination']").html(ParticipantName);
        if (type != "filter") {
            $(".SelectSharePostToEntitiesFilter").attr("ParticipantTypeID", ParticipantTypeID);
            $(".SelectSharePostToEntitiesFilter").attr("ParticipantName", ParticipantName);
            $(".SelectSharePostToEntitiesFilter").attr("From", From);
        }
        if (ParticipantName.trim() == "Share on Grapevine") {
            var FeedChannelID = $("#user_FeedChannelID").val();
            $("#SharePost").attr("FeedChannelID", FeedChannelID);
        }
    }
    else {
        if (type != "filter") {
            $(".SelectShareToEntitiesFilter").attr("ParticipantTypeID", ParticipantTypeID);
            $(".SelectShareToEntitiesFilter").attr("ParticipantName", ParticipantName);
            $(".SelectShareToEntitiesFilter").attr("From", From);
        }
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
        else {
            $(".SharePostTitle").html("");
        }
    }
    var FeedTypeID = "0";
    if (ParticipantTypeID == "0") {
        FeedTypeID = "1";
    }
    var SearchString = "";
    if (type == "filter") {
        SearchString = $(this).val();
    }
    GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, "1", SearchString, "1", "20");
});

$(document).on("click", ".SelectSharePostToEntities,.SelectSharePostToEntitiesFilter,.SelectShareToEntitiesFilter", function (e) {
    var ParticipantTypeID = $(this).attr("ParticipantTypeID");
    var ParticipantName = $(this).attr("ParticipantName");
    var From = $(this).attr("From");
    var type = $(this).attr("type");
    var FeedID = $("#SharePost").attr("FeedID");
    var FeedChannelID = $("#user_FeedChannelID").val();
    if (From == "Privacy") {
        $("a[href='#Destination']").html(ParticipantName);
        if (type != "filter") {
            $(".SelectSharePostToEntitiesFilter").attr("ParticipantTypeID", ParticipantTypeID);
            $(".SelectSharePostToEntitiesFilter").attr("ParticipantName", ParticipantName);
            $(".SelectSharePostToEntitiesFilter").attr("From", From);
        }
        if (ParticipantName.trim() == "Share on Grapevine") {
            var FeedChannelID = $("#user_FeedChannelID").val();
            $("#SharePost").attr("FeedChannelID", FeedChannelID);
        }
    }
    else if (From == "Dating") {
        var ListingID = $(this).attr("ListingID");
        $(".DatingMessageSend").attr("ListingID", ListingID)
    }
    else {
        if (type != "filter") {
            $(".SelectShareToEntitiesFilter").attr("ParticipantTypeID", ParticipantTypeID);
            $(".SelectShareToEntitiesFilter").attr("ParticipantName", ParticipantName);
            $(".SelectShareToEntitiesFilter").attr("From", From);
        }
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
        else {
            $(".SharePostTitle").html("");
        }
    }
    var FeedTypeID = "0";
    if (ParticipantTypeID == "0" && ParticipantName.trim() != "Message" && ParticipantName.trim() != "Share On Messages") {
        FeedTypeID = "1";
    }
    var SearchString = "";
    if (type == "filter") {
        SearchString = $(this).prev().val();
    }
    $("#sharepostwithother").attr("FeedTypeID", FeedTypeID);
    $("#sharepostwithother").attr("ParticipantTypeID", ParticipantTypeID);
    $("#sharepostwithother").attr("ParticipantName", ParticipantName);
    $("#sharepostwithother").attr("From", From);
    if (ParticipantName.trim() == "Share to Your Story") {
        var ShareText = $("#Share_Text").val();
        var NewFeedID = Insert_Crm_Feed_SharePost(FeedID, FeedChannelID, ShareText, "4", "", "0");
        crm_insert_feed_stories("Insert", FeedChannelID, NewFeedID, "72", "0");
        $("#sharepost").modal("close");
        $rootScope.crm_get_Feed_Stories("1", "1", "0", "0", "0", "40", 0, 0);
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
    e.stopImmediatePropagation();
});
$("#onfriendstimeline,#sharepostwithother").scroll(function (e) {
var windowheight = $(this).height();
var searchfriends = $(this).attr("SearchType");
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $(this).scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageNo = $(this).find(".ShareToEntity").last().attr("PageNo");
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
var ParticipantTypeID, From, ParticipantName, FeedTypeID
if ($("#sharepostwithother").hasClass("open")) {
FeedTypeID=$("#sharepostwithother").attr("FeedTypeID"),
ParticipantTypeID=$("#sharepostwithother").attr("ParticipantTypeID"),
ParticipantName=$("#sharepostwithother").attr("ParticipantName"),
From= $("#sharepostwithother").attr("From", From);
}
else {
 ParticipantTypeID = $("#ShareToPostHeader").attr("ParticipantTypeID"), ParticipantName = $("#ShareToPostHeader").html().trim(),
 From = $("#ShareToPostHeader").attr("From"), FeedTypeID = $("#ShareToPostHeader").attr("FeedTypeID");
}
GetAllSharePostToEntities(ParticipantTypeID, ParticipantName, From, FeedTypeID, "1", "", PageNo, "20");
}
} 
});
$scope.OpenWhatsapp = function (mobile, FeedChannelID, Message) {
    debugger;
    if (!Message) {
        Message = "";
    }
    if (!desktop) {
        window.location.href = "https://wa.me/" + mobile + "/" + FeedChannelID + "/?text=" + Message;
    }
    else {
        window.open("https://api.whatsapp.com/send?phone=" + mobile + "&text=" + Message, "_blank");
    }
}
function GetAllSharePostToEntities(ParticipantTypeID, ShareToPostHeader, From, FeedTypeID, WhereOneCanPostOnly, SearchString, PageNo, PageSize) {
    $http.get("/workplace/GetSharePostToEntities?ParticipantTypeID=" + ParticipantTypeID + "&Type=" + From + "&FeedTypeID=" + FeedTypeID + "&WhereOneCanPostOnly=" + WhereOneCanPostOnly + "&SearchString=" + SearchString + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
        if (From == "Share") {
            if (ParticipantTypeID == "1") {
                $scope.ShareToEntityPeople=response.data;
            }
            else {
                $scope.ShareToEntity = response.data;
            }
            
            $(".pageloader").removeClass("showloader");
            $(".sharepost_popup").attr("IsMessageFeed", FeedTypeID);
            if (ShareToPostHeader == "Share On Messages") {
                FeedTypeID = "1";
            }
            $("#ShareToEntity").attr("FeedTypeID", FeedTypeID);
        }
        else {
            if (PageNo == "1") {
                $scope.SharePostToEntities = response.data;
            }
            else {
                $scope.SharePostToEntities._SuggestedFriends = $scope.SharePostToEntities._SuggestedFriends.concat(response.data._SuggestedFriends);
            }
            $("#TaggedShareToEntity").html("");
            $("#onfriendstimeline").modal("open");
            $(".pageloader").removeClass("showloader");
            $("#ShareToPostHeader").html(ShareToPostHeader);
            if (ShareToPostHeader == "Message") {
                FeedTypeID = "1";
            }
            $("#ShareToPostHeader").attr("ParticipantTypeID", ParticipantTypeID);
            $("#ShareToPostHeader").attr("FeedTypeID", FeedTypeID);
            $("#ShareToPostHeader").attr("From", From);
            $("#ShareToPostHeader").attr("WhereOneCanPostOnly", WhereOneCanPostOnly);
        }
    });
}

$(document).on("click", "#ForwardFeedtoMessage", function (e) {
var FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
var User_FeedChannelID = $("#user_FeedChannelID").val();
var FeedChannelID = "";
if ($(".Forwardtofriends.select_img_link").length > 0) {
$(".Forwardtofriends.select_img_link").each(function () {
FeedChannelID = $(this).attr("FeedChannelID");
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
if (FeedID != undefined && FeedID != null && FeedID != "") {
Insert_Crm_Feed_Share(FeedID, FeedChannelID, "", "4", "");
SendMessage(pubnubchannel, "Forward", FeedID);
}
});
}
e.stopImmediatePropagation();
M.toast({ html: "Message Sent." }, 1000);
});


$(document).on("click", ".BroadCastFriends", function (e) {
$("#broadcastselected").removeClass("hide");
$("#broadcastmsg").addClass("hide");
$("#broadcastselected").html("");
var checked = $(this).hasClass("select_img_link");
var contactid = $(this).attr("ContactID");
var FeedChannelLogo = $(this).attr("FeedChannelLogo");
var FeedChannelTitle = $(this).attr("full_name");
var FeedChannelID = $(this).attr("FeedChannelID");
var index = RecipientsMembers.findIndex(x => x.contactid == contactid);
if (checked && index == -1) {
RecipientsMembers.push({ Full_Name: FeedChannelTitle.split(" ")[0], Profile_Pic: FeedChannelLogo, contactid: contactid, FeedChannelID: FeedChannelID });
}
else {
RecipientsMembers.splice(index, 1)
}

$.each(RecipientsMembers, function (i) {
$("#broadcastselected").append("<a href='#!' class='c_black center-align mlr8px-im padding5pxtb' removeself>" +
" <span class='img_cross d-inline DeselectList' FeedChannelID='" + RecipientsMembers[i].FeedChannelID + "'>" +
"<img src='" + RecipientsMembers[i].Profile_Pic + "' alt_firstleter='" + RecipientsMembers[i].Full_Name.substring(0, 1) + "' height='50' width='50' class='vamcircle coversize'>" +
" </span>" +
"<div class='text_ellipse2lines'>" + RecipientsMembers[i].Full_Name + "</div>" +
"</a>");
});
$("#SelectListCount").html(RecipientsMembers.length);
if (RecipientsMembers.length == 0) {
$("#broadcastselected").addClass("hide");
$("#broadcastmsg").removeClass("hide");
$("#broadcastselected").html("");
}
e.stopImmediatePropagation();

});
function SelectBroadcastList() {
if ($(".BroadCastFriends.select_img_link").length > 0) {
$("#broadcastselected").removeClass("hide");
$("#broadcastmsg").addClass("hide");
$("#broadcastselected").html("");
$(".BroadCastFriends.select_img_link").each(function () {
var FeedChannelLogo = $(this).attr("FeedChannelLogo");
var FeedChannelTitle = $(this).attr("full_name");
var FeedChannelID = $(this).attr("FeedChannelID");
$("#broadcastselected").append("<a href='#!' class='c_black center-align mlr8px-im padding5pxtb' removeself>" +
" <span class='img_cross d-inline DeselectList' FeedChannelID='" + FeedChannelID + "'>" +
"<img src='" + FeedChannelLogo + "' alt_firstleter='" + FeedChannelTitle.substring(0, 1) + "' height='50' width='50' class='vamcircle coversize'>" +
" </span>" +
"<div class='text_ellipse2lines'>" + FeedChannelTitle + "</div>" +
"</a>");
});
}
else {
$("#broadcastselected").addClass("hide");
$("#broadcastmsg").removeClass("hide");
$("#broadcastselected").html("");
}
$("#SelectListCount").html($(".BroadCastFriends.select_img_link").length);
}

$(document).on("click", ".CreateBroadCastList", function (e) {
$.each(RecipientsMembers, function (i) {
var FriendID = RecipientsMembers[i].contactid;
crm_insert_Feed_customList("", FriendID, "", "0");
})

$("#messages_broadcasting_new").modal("close");
$("#messages_broadcasting").modal("open");
    GetAllCustomListRecIndex("0");
RecipientsMembers = [];
e.stopImmediatePropagation();
})
function crm_insert_Feed_customList(CustomListName, FriendID, CustomListImagepath, CustomListID) {
$.ajax({
type: "GET",
url: "/workplace/crm_insert_Feed_customList",
data: { CustomListName: CustomListName, CustomListImagepath: CustomListImagepath, FriendID: FriendID, CustomListID: CustomListID },
async: false,
success: function () {
}
})
}
$(document).on("click", ".EditBroadCastName", function (e) {
$("#CustomListName").val($("#BroadcastName").html());
e.stopImmediatePropagation();
})
function UpdateCustomList(CustomListID, CustomListName) {
$.ajax({
type: "GET",
url: "/workplace/UpdateCustomList",
data: { CustomListID: CustomListID, CustomListName: CustomListName },
async: false,
success: function (response) {
}
})
}

$(document).on("click", ".DeleteBroadCastList", function (e) {
var CustomListID = $("#SendMessage").attr("sendToCustomListID");
$.ajax({
type: "GET",
url: "/workplace/DeleteCustomList",
data: { CustomListID: CustomListID },
async: false,
success: function (response) {
M.toast({ html: "Broadcast List Deleted." }, 1000);
    GetAllCustomListRecIndex("0");
$("#teammessages").modal("close");
$("#broadcastchatt_broadcastinfo").modal("close");
}
});
e.stopImmediatePropagation();
});


$(document).on("click", ".SetProfilePic", function (e) {
var FeedChannelID = $("#user_FeedChannelID").val();
var src = $("#ImageLink").attr("src");
var FeedID = $(".StarredMessageFromPop").attr("FeedID");
CopyImageFromBucketToProfile(keypath, FeedChannelID, FeedID);
e.stopImmediatePropagation();
});

function CopyImageFromBucketToProfile(keypath, FeedChannelID, FeedID) {
$.ajax({
type: "GET",
url: "/workpalace/CopyImageFromBucketToProfile",
data: { keypath: keypath, FeedChannelID: FeedChannelID, FeedID: FeedID },
async: false,
success: function (response) {
var path = keypath.replace("https://s3.ap-south-1.amazonaws.com/grapevine.work");
path = path.replace(FeedID, "feedChannelImages/" + FeedChannelID + "/Logo/image");
crm_update_feed_coverPhoto_profilePic(FeedChannelID, "", path)
}
})
}
function crm_update_feed_coverPhoto_profilePic(FeedChannelID, CoverPhoto, ProfilePic) {
$.ajax({
type: "GET",
url: "/workplace/crm_update_feed_coverPhoto_profilePic",
data: { FeedChannelID: FeedChannelID, CoverPhoto: CoverPhoto, ProfilePic: ProfilePic },
async: false,
success: function (response)
{
$("#chat_image_show").modal("close");
}
})
}

$(document).on("keyup", "#FilterFriendByName", function () {
var SearchType = $("#searchfriends").attr("SearchType");
if (SearchType == "AllFriends") {
SearchFriendsPartial($(this).val(), "0", "1");
}
else {
SearchFriendsPartial($(this).val(), "1", "1");
}
});

$("#searchfriends").scroll(function (e) {
var windowheight = $("#searchfriends").height();
var searchfriends = $("#searchfriends").attr("SearchType");
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $("#searchfriends").scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageNo = $("#searchfriends").find(".RemoveFriendDiv").last().attr("PageNo");
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
if (searchfriends == "AllFriends") {
SearchFriendsPartial("", "0", "0", PageNo, "20");
}
else {
SearchFriendsPartial("", "1", "0", PageNo, "20");
}
}
} 
});
$(document).on("click", ".RemoveTagPeople", function () {
var FeedChannelID = $(this).attr("FeedChannelID");
var FeedID = $(this).attr("FeedID");
var ContactID = $(this).attr("ContactID");
CRM_Insert_FeedTagsSingle("9", FeedID, "4", "0", ContactID, "0.0", "0.0");
$(this).parent().remove();
})

$(document).on("click", ".ShowUserOnAxis", function (event) { 
var x = $("#feedphototag").attr("x-axis");
var y = $("#feedphototag").attr("y-axis");
var UserName = $(this).attr("UserName");
var FeedChannelID = $(this).attr("FeedChannelID");
var ContactID = $(this).attr("ContactID");
var IsLength = $(".TaggedPeopleInPic").find("div[FeedChannelID='" + FeedChannelID + "']").length == 0;
var FeedID = $("#AllSinglePhotos").attr("FeedID");
if (IsLength) {
$(".TaggedPeopleInPic").append("<div class='bg_tran_black brds5px padding5px d-flex alignv absolute-im white-text' FeedChannelID='" + FeedChannelID + "' style='top:" + y + "px;left:" + x + "px;'>" +
 "<div>" + UserName + "</div>" +
" <a href='#!' FeedChannelID='" + FeedChannelID + "' FeedID='" + FeedID + "' ContactID='" + ContactID + "' class='box30px mw30px waves-effect material-icons point-flex fc_inheritcicrle ml10px RemoveTagPeople'>close</a>" +
 "</div>");
    CRM_Insert_FeedTagsSingle("9", FeedID, "4", "0", ContactID, x, y);
}
else {
alert("Already added");
}
});
$(document).on("change", ".GetAllFriendsToTag", function () {
var FeedID = $("#AllSinglePhotos").attr("FeedID");
var response = crm_get_feed_taggedPeoplelistJson(FeedID, "9");
$.each(response, function (i) {
var obj = response[i];
var FeedChannelID = obj.FeedChannel_ID;
var y = obj.TagYCoordinate;
var x = obj.TagXCoordinate;
var UserName = obj.full_name;
var ContactID = obj.MemberID;
$(".TaggedPeopleInPic").append("<div class='bg_tran_black brds5px padding5px d-flex alignv absolute-im white-text' FeedChannelID='" + FeedChannelID + "' style='top:" + y + "px;left:" + x + "px;'>" +
 "<div>" + UserName + "</div>" +
" <a href='#!' FeedChannelID='" + FeedChannelID + "' FeedID='" + FeedID + "' ContactID='" + ContactID + "' class='box30px mw30px waves-effect material-icons point-flex fc_inheritcicrle ml10px RemoveTagPeople'>close</a>" +
 "</div>");
})
SearchFriendsPartial("", "0", "1", "1", "50");
});

$(document).on("click", ".GetCordsToTag", function (event) {
var x = event.offsetX-30;
var y = event.offsetY;
$("#feedphototag").attr("x-axis", x);
$("#feedphototag").attr("y-axis", y);

});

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
SearchFriendsPartial(SearchString, "1", "1", PageNo, "20",SortType);
}
} 
});


    $scope.GetMessagePopupDetail = function (MobileNo,FeedChannelID) {
        $scope.MessagePopupMobileNo = MobileNo;
        $scope.MessagePopupFriendFeedChannelID = FeedChannelID;
    }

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
            SearchOtherFriendList("", "1", "1", "20","0","","1","");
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
        e.stopImmediatePropagation();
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
        $http.get("/workplace/SearchAllOtherFriendList?SearchString=" + SearchString + "&Requested=" + Requested + "&FeedChannelID=" + FeedChannelID+"&PageID=" + PageID +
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


    $(document).on("keyup", "#SearchInvitedFriends", function (e) {
        var SearchInvitedFriends = $(this).val();
        if (SearchInvitedFriends.length > 2) {
            SearchFriendsPartial(SearchInvitedFriends, "1", "1", "1", "20");
        }
    });
    $(document).on("keyup", "#SearchYourFriends", function (e) {
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            var Contact_ID = $("#customer_applicant").val();
            GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", SearchString, "0");
        }
        else if (SearchString.length == 0) {
            var Contact_ID = $("#customer_applicant").val();
            GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50", "", "0");
        }
        e.stopImmediatePropagation();
    });
    $(document).on("keyup", "#jobemail", function (e) {
        var SearchType = $(this).val();
        if (SearchType.length > 1) {
            SearchFriendsPartial(SearchType, "0", "1", "1", "50");
        }
        e.stopImmediatePropagation();
    });
$(document).on("click", ".bindFriendEmail", function (e) {
var grouptab = $(this).attr("grouptab");
var FeedChannelID = $("#selectedGroupPagesandWorkTeams").attr("FeedChannel_ID");
var LoginFeedChannelID = $("#user_FeedChannelID").val();
if (grouptab == "Your Work Teams" || grouptab == "Your groups") {
$http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + FeedChannelID + "&PageNo=1&PageSize=20").then(function mySuccess(response) { 
$scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);
$scope.GroupWorkteamEmail = $scope.GroupRecord.table[0];
$scope.GroupWorkteamEmail._GroupAdminMembers = $scope.GroupRecord.table1;
$scope.GroupWorkteamEmail._GroupMembers = $scope.GroupRecord.table2;
});
}
else if (grouptab == "Your Pages") {
$http.get("/workplace/GetPageDetails?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
$scope.PageEmailfriends = response.data;
});
$(".ForPageEmailDiv").removeClass("hide");
$(".ForGroupWorkteamEmailDiv").addClass("hide");
$(".ForMytimelineDiv").addClass("hide");
}
else {
SearchFriendsPartial("", "0", "1", "1", "50");
$(".ForPageEmailDiv").addClass("hide");
$(".ForGroupWorkteamEmailDiv").addClass("hide");
$(".ForMytimelineDiv").removeClass("hide");
}
e.stopImmediatePropagation();
});
    //User 1
    //Group 7
    //workteam 9
    //pages 15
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
    $rootScope.SearchFriendsPartial = function(SearchString, Requested, FeedChannelParticipantTypeID, PageID, PageSize, SortOption) {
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

    $(document).on("click", ".OpenURL", function () {
        var url = $(this).attr("url");
        window.location.href = url+"?backpage=" + window.location.href.replace(/&/g, "!");
    })

$(document).on("click", ".GetFriendsForInvite", function (e) {
var FeedChannelID = $(this).attr("FeedChannelID");
$(".SendPageInvitation").attr("FeedChannelID", FeedChannelID);
if (FeedChannelID == undefined) {
FeedChannelID = "0";
}
$(".pageloader").removeClass("showloader");
var href = $(this).attr("href");
if (href == "#create_grapvinepages") {
    window.location.href="/Grapevine/CreateGrapevinePage.html?backpage=" + window.location.href.replace(/&/g, "!");
}
GetMyFriends("0");
GetAllCoworkers("0");
//e.stopImmediatePropagation();
});
$(document).on("click", ".SendLinkToUser", function () {
var FileName = $(this).attr("FileName");
var FeedObjectFilePath = $(this).attr("FeedObjectFilePath");
$("#ForwardMessage").attr("SendLink", "SendLink");
$("#ForwardMessage").attr("FeedObjectFilePath", FeedObjectFilePath);
$("#ForwardMessage").attr("FileName", FileName);
GetMyFriends();
});
$scope.GetLoginFriends = function () {
GetMyFriends("0")
}
function GetMyFriends(FeedChannelID) {
$http.get("/workplace/GetAllSuggestedFeedChannelFriends?LoginFeedChannelID=" + $("#user_FeedChannelID").val() + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
$scope.usersallfriendsPage = response.data;
$scope.usersallfriends = response.data;
$(".pageloader").removeClass("showloader");
});
$http.get("/workplace/SearchAllFriendsPartial?SearchString=&Requested=1&FeedChannelID=" + FeedChannelID + "&PageID=1&PageSize=20").then(function mySuccess(response) {
$scope.pendinginvitations = response.data;
});
$(".pageloader").removeClass("showloader");
}
function GetAllCoworkers(FeedChannelID) {
$http.get("/workplace/GetAllCoworkers?LoginFeedChannelID=" + $("#user_FeedChannelID").val() + "&FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
$scope.GetAllCoworkers = response.data;
})
}
$(document).on("click", ".SendPageInvitation", function (e) {
var FeedChannelID = $(this).attr("FeedChannelID");
var ParticipantTypeID = $(this).attr("participanttypeid");

if ($(".MemberForPage:checked").length > 0) {
$(".MemberForPage:checked").each(function () {
var ContactID = $(this).attr("contactid");
var UserFeedChannelID = $(this).attr("ChannelID");
var Button = $(this);
$.ajax({
type: "GET",
url: "/workplace/InsertInvitations",
data: { ToApplicantID: ContactID, FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID },
async: false,
success: function (response) {
}
});
});
GetMyFriends(FeedChannelID);
M.toast({ html: "All Selected Members Are Invited." }, 1000);
}
else {
M.toast({ html: "Select atleast one member to invite." }, 1000);
}

e.stopImmediatePropagation();
});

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
$(".user_friend_action").attr("FeedChannelID", FeedChannelID);
$(".user_friend_action").attr("FeedChannelLogo", logo);
$(".user_friend_action").attr("FeedChannelGroupID", contactid);
$(".user_friend_action").attr("FeedChannelTitle", full_name);
$(".user_friend_img").attr("src", logo);
$(".user_friend_img").attr("alt_firstleter", alt_firstleter);
e.stopImmediatePropagation();
});


$scope.main_model = {};
$scope.Selected_SortType=0;
$scope.SortFriends = function (SortType) {
var Contact_ID = $("#customer_applicant").val();
var SortingType = $scope.main_model.FriendsSorting;
$scope.Selected_SortType=SortType;
if (SortingType == "All Friends") {
SearchFriendsPartial("", "0", "1", "1", "50",SortType);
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
if (type == "Message") {
var FeedChannelLogo = $(".user_friend_img").attr("src");
var FeedChannelTitle = $(".userdetails_on_dot[contactid='" + FeedChannelGroupID + "']").attr("full_name");
$http.get("/workplace/GetUserInfo?ContactID=" + FeedChannelGroupID).then(function mySuccess(response) {
$scope.GetUserDetails = response.data;
});
crm_get_feed_getcommongroups(LoggedInFeedChannelID, FeedChannelID);
GetChatBackground(LoggedInFeedChannelID);
GetAllFeedLabels("1", FeedChannelID, "1", LoggedInFeedChannelID);
$(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
$(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
$(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
$(".MessageBoxUserProfileName").html(FeedChannelTitle);
$("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
$(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
$(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
$("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
$("#SingleHeader").removeClass("d-none");
$("#SingleHeader").removeClass("hide");
$("#GroupHeader").addClass("d-none");
$("#GroupHeader").addClass("hide");
$("#BroadcastHeader").addClass("d-none");
$("#BroadcastHeader").addClass("hide");
$("#PageHeader").addClass("d-none");
$("#PageHeader").addClass("hide");
$(".SendContactToUser").removeClass("d-none");
$(".SendContactToUser").removeClass("hide");
GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
}
else if (type == "Block") {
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
GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50","", "0"); 
}
else if (type == "Follow") {
Follow_Friend(FeedChannelID, "1");
M.toast({ html: FriendName + ' Followed' }, 1000);
var Contact_ID = urlParam("Contact_ID");
if (Contact_ID == undefined || Contact_ID == "" || Contact_ID == "undefined") {
Contact_ID = $("#customer_applicant").val();
}
GetAllFriendsList(Contact_ID, "0", "0", "0", "1", "50","", "0");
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
$(document).on("click", ".ClearSearches", function () {
var ParticipantTypeID = $(this).attr("ParticipantTypeID");
var LogByFeedChannelID = $(this).attr("LogByFeedChannelID");
crm_insert_feed_log_activity("Delete", LogByFeedChannelID, "1", ParticipantTypeID, "0", "");
});
$(document).on("click", ".ClearSingleSearch", function () {
var ActivityText = $(this).attr("ActivityText");
var ParticipantTypeID = $(this).attr("ParticipantTypeID");
var LogByFeedChannelID = $(this).attr("LogByFeedChannelID");
crm_insert_feed_log_activity("Delete", LogByFeedChannelID, "1", ParticipantTypeID, "0", ActivityText);
});
$(document).on("click", ".SearchEventsByText", function () {
var EventByLoginID = $(".SearchEventsByText").attr("EventByLoginID");
var isCoHost = $(".SearchEventsByText").attr("isCoHost");
var IsResponded = $(".SearchEventsByText").attr("IsResponded");
var Past = $(".SearchEventsByText").attr("Past");
var FromDatetime = "1900-01-01";
var ToDateTime = "2200-01-01";
var txtEvents = $("#txtEvents").val();
var ActivityTypeID = $("#eventlist_ondate").attr("ActivityTypeID");
$(".pageloader").addClass("showloader");
GetAllEventResponse("0", ActivityTypeID, "1", "10", IsResponded, EventByLoginID, isCoHost, FromDatetime, ToDateTime, Past, txtEvents);
});
    $("#eventlist_ondate").scroll(function (e) {
        if ($("#eventlist_ondate").hasClass("open")) {
            var windowheight = $("#eventlist_ondate").height();
            var documentheight = $(this).find(".modal-content").height();
            var scrolltop = $("#eventlist_ondate").scrollTop();
            var x = windowheight + scrolltop + 5;
            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $("#eventlist_ondate").find(".SelectEvent").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    var EventByLoginID = $(".SearchEventsByText").attr("EventByLoginID");
                    var isCoHost = $(".SearchEventsByText").attr("isCoHost");
                    var IsResponded = $(".SearchEventsByText").attr("IsResponded");
                    var Past = $(".SearchEventsByText").attr("Past");
                    var FromDatetime = "1900-01-01";
                    var ActivityTypeID = $("#eventlist_ondate").attr("ActivityTypeID");
                    var ToDateTime = "2200-01-01";
                    var txtEvents = $("#txtEvents").val();
                    $(".pageloader").addClass("showloader");
                    GetAllEventResponse("0", ActivityTypeID, PageNo, "10", IsResponded, EventByLoginID, isCoHost, FromDatetime, ToDateTime, Past, txtEvents);
                }
            }
        }
    })
$(document).on("click", ".GetPages", function (e) {
var ParticipantTypeID = $(this).attr("feedchannelparticipanttypeid");
var Posts = 0;
var FeedChannels = 1;
$("#FilterGroupFriendByName").attr("posts", Posts);
$("#FilterGroupFriendByName").attr("FeedChannels", FeedChannels);
$("#FilterGroupFriendByName").val("");
$("#FilterGroupFriendByName").attr("ParticipantTypeID", ParticipantTypeID);
get_SearchGrapevine("", Posts, FeedChannels, ParticipantTypeID, "0", "1", "1", "20");
e.stopImmediatePropagation();
});
$(document).on("click", ".searchAllFeeds", function (e) {
$(".pageloader").addClass("showloader");
GetAllFeedsSearch("", "Popup");
e.stopImmediatePropagation();
});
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
$(document).on("click", ".SetLocationSearch", function () {
var PlaceName = $(this).attr("PlaceName");
var CityID = $(this).attr("CityID");
var LocalityID = $(this).attr("LocalityID");
$("#WorkTeamLocation").val(PlaceName);
$("#WorkTeamLocation").attr("CityID", CityID);
$("#WorkTeamLocation").attr("LocalityID", LocalityID);
});
$(document).on("click", ".CreateWorkTeam", function (e) {
var WorkTeamDescription = $("#WorkTeamDescription").val();
var WorkTeamName = $("#WorkTeamName").val();
var WorkTeamTypeID = $(".WorkteamType").attr("WorkTeamTypeID");
var WorkteamLogo = "";
var WorkteamBanner = "";
var MemberID = "";
$("#TaggedWorkteamMembers").find(".WorkTeamMembersSelected").each(function () {
if (MemberID == "") {
MemberID = $(this).attr("ContactID");
}
else {
MemberID = MemberID + "," + $(this).attr("ContactID");
}
});
var ProjectID = $("#WorkteamProjectID").val();
var CompanyPageID = $(".WorkteamCompanyPageID").attr("FeedChannel_ID");
if (CompanyPageID == undefined) {
CompanyPageID = "0";
}
var WorkteamID = "0";
var CityID = $("#WorkTeamLocation").attr("CityID") || 0;
var LocalityID = $("#WorkTeamLocation").attr("LocalityID") || 0;
crm_insert_Feed_Workteam(WorkteamID,WorkTeamName, WorkTeamDescription, WorkTeamTypeID, WorkteamLogo, WorkteamBanner, MemberID, ProjectID, CompanyPageID, CityID, LocalityID);
e.stopImmediatePropagation();
});
$(document).on("change", ".PageWorkteam", function (e) {
var Title = $(this).attr("FeedChannelTitle");
var Logo = $(this).attr("FeedChannelLogo");
var FeedChannel_ID = $(this).attr("FeedChannel_ID");
$(".WorkteamCompanyPageID").html(Title);
$(".WorkteamCompanyPageID").attr("FeedChannel_ID",FeedChannel_ID);
$(".WorkteamCompanyPageLogo").attr("src", Logo);
});
function crm_insert_Feed_Workteam(WorkteamID,WorkTeamName, WorkTeamDescription, WorkTeamTypeID, WorkteamLogo, WorkteamBanner, MemberID, ProjectID, CompanyPageID, CityID, LocalityID) {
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
WorkTeamLogo(response);
}
}
});
}
$(document).on("change", "#WorkTeamLogoFile", function (e) {
    resizePhotos(this).then((response) => {
        var fileUpload = $("#WorkTeamLogoFile").get(0);
        var files = fileUpload.files;
        $("#WorkTeamLogoimg").attr("src", URL.createObjectURL(files[0]));
    });
});
function WorkTeamLogo(FeedChannelID) {
if (window.FormData !== undefined) {
var fileUpload = $("#WorkTeamLogoFile").get(0);
var files = fileUpload.files;
var fileData = new FormData();
for (var i = 0; i < files.length; i++) {
fileData.append(FeedChannelID + "_" + files[i].name, files[i]);
}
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
if (FeedChannelID != "" && FeedChannelID != "0") {
var inputlength = $(".SearchID").length;
var SearchID = $(".SearchID")[inputlength - 1];
SearchID = $(SearchID).val();
crm_feed_remove_searchResults(SearchID);
window.location.href = "/workplace/Feeds_Groups?FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!");
}
}
});
}
}
$(document).on("keyup", "#GroupName", function () {
if ($(this).val() == "") {
$("#CreateUserGroup").addClass("disabled");
}
else {
$("#CreateUserGroup").removeClass("disabled");
}
});

$(document).on("click", ".GroupPrivacyType", function (e) {
$(".GroupPrivacyType").attr("checked", false);
$(this).attr("checked", true);
e.stopImmediatePropagation();
});
$(document).on("click", ".GroupFromPage", function (e) {
var PageID = $(this).attr("PageID");
$("#CreateUserGroup").attr("TypePage", "Page");
$("#CreateUserGroup").attr("PageID", PageID);
Get_Crm_FeedWorkTeamType();
GetPrivacyType("7");
GetMyFriends("0");
GetAllCoworkers("0");
e.stopImmediatePropagation();
});
$(document).on("click", "#CreateUserGroup", function (e) {
    var GroupTypeID = $(".SelectGroupType.fwcheck").attr("Grouptypeid");
    var PrivacyTypeID = $(".GroupPrivacyType:checked").attr("value");
    var GroupName = $("#GroupName").val();
    var ContactID = "";
    var CategoryID = $(".GroupCategory").attr("CategoryID");
    if ($(".SelectGroupType.fwcheck").length > 0) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Group",
            data: { GroupName: GroupName, GroupDescription: "", GroupTypeID: GroupTypeID, GroupPrivacyTypeID: PrivacyTypeID, GroupBanner: "", GroupCategories: CategoryID },
            async: false,
            success: function (response) {
                var FeedChannelID = "";
                var GroupID = "";
                var FeedID = "";
                if (response != "") {
                    response = response.split("-");
                    GroupID = response[0];
                    FeedChannelID = response[1];
                    FeedID = response[2];
                    if ($(".MemberForPage:checked").length > 0) {
                        $(".MemberForPage:checked").each(function () {
                            var ContactID = $(this).attr("ContactID");
                            $.ajax({
                                type: "GET",
                                url: "/workplace/InsertInvitations",
                                data: { ToApplicantID: ContactID, FeedChannelID: FeedChannelID },
                                async: false,
                                success: function (response) {
                                }
                            });
                        });
                    }
                    var Place = "";
                    var PlaceName = $("#GroupLocation").val();
                    Place = PlaceName.split(",");
                    if (Place.length == 1) {
                        Place = Place[0].trim();
                    }
                    else if (Place.length == 2) {
                        Place = Place[0].trim() + ", " + Place[1].trim();
                    }
                    else if (Place.length == 3) {
                        Place = Place[0].trim() + ", " + Place[1].trim() + ", " + Place[2].trim();
                    }
                    else if (Place.length > 3) {
                        Place = Place[0].trim() + ", " + Place[1].trim() + ", " + Place[2].trim() + ", " + Place[3].trim();
                    }
                    else {
                        Place = "";
                    }
                    var Latitude = $("#GroupLocation").attr("Latitude");
                    var Longitude = $("#GroupLocation").attr("Longitude");
                    var LocalityID = GetLocalityID(PlaceName);
                    var PlaceID = GetPlaceID(Latitude, Longitude);
                    var PlaceName = $("#GroupLocation").attr("Address");
                    Insert_FeedLocation(FeedID, PlaceName, Latitude, Longitude, LocalityID, PlaceID, "0", Place);
                    M.toast({ html: "Group created successfully." }, 1000);
                    UploadGroupCoverPhoto(FeedChannelID);
                }
            }
        })
    }
    else {
        M.toast({ html: "Please select a group type." }, 1000);
    }
    e.stopImmediatePropagation();
});
function UploadGroupCoverPhoto(FeedChannelID) {
    if (window.FormData !== undefined) {
        var fileUpload = $("#GroupCoverPhoto").get(0);
        var files = fileUpload.files;
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {
            fileData.append(FeedChannelID + "_" + files[i].name, files[i]);
        }
        $.ajax({
            cache: false,
            type: "POST",
            url: '/workplace/SendFileToFTP?FolderPath=Groups/Cover',
            data: fileData,
            processData: false,
            contentType: false,
            complete: function (response) {
                response = JSON.parse(response.responseText);
                $.each(response, function (i) {
                    var url = response[i].FileUrl;
                    var ImageFileLength = response[i].ImageFileLength;
                    var FeedObjectTypeID = response[i].FeedObjectTypeID;
                    crm_update_feed_coverPhoto_profilePic(FeedChannelID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "");
                })
                if (FeedChannelID != "" && FeedChannelID != "0") {
                    var inputlength = $(".SearchID").length;
                    var SearchID = $(".SearchID")[inputlength - 1];
                    SearchID = $(SearchID).val();
                    crm_feed_remove_searchResults(SearchID);
                    if ($("#CreateUserGroup").attr("FromMessage") == undefined) {
                        $(".pageloader").addClass("showloader");
                        window.location.href = "/workplace/Feeds_UserGroup?FeedChannelID=" + FeedChannelID + "&backpage=" + window.location.href.replace(/&/g, "!");
                    }
                    else {
                        $("#createnewgroup").modal("close");
                        var User_FeedChannelID = $("#user_FeedChannelID").val();
                        var fileUpload = $("#GroupCoverPhoto").get(0);
                        var files = fileUpload.files;
                        var FeedChannelLogo = URL.createObjectURL(files[0]);
                        var FeedChannelGroupID = "";
                        var pubnubchannel = "";
                        if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                            pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
                        }
                        else {
                            pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
                        }
                        var FeedChannelTitle = $("#GroupName").val();
                        GetChatBackground(User_FeedChannelID);
                        GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
                        $(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
                        $(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
                        $(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
                        $(".MessageBoxUserProfileName").attr("Name", FeedChannelTitle);
                        $(".MessageBoxUserProfileName").html(FeedChannelTitle);
                        $("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
                        $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
                        $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
                        $("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
                        $(".ShareChatProfile").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/User_Profile?FeedChannelID=" + FeedChannelID + "#Intent;scheme=https;");
                        $("#typingstatus").addClass("d-none");
                        $(".PostFloat_Participant[btnType!='plus_btn']").hide();
                        GetAllMessages(FeedChannelID, "0", "1", "", "0");
                        $("#teammessages").modal("open");
                        ChatMessageChannel = pubnubchannel;
                        var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
                        if (isBlocked == 0) {
                            getOnlineStatus(pubnubchannel, FeedChannelID);
                        }
                        pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });
                    }
                }
            }
        });
    }
}
$(document).on("change", "#PaidPoll", function () {
if ($(this).prop("checked") == false) {
$("#ActivityCurrency").attr("disabled", "disabled");
$("#ActivityAmount").attr("disabled", "disabled");
}
else {
$("#ActivityCurrency").removeAttr("disabled");
$("#ActivityAmount").removeAttr("disabled");
}
})
$(document).on("click", ".CreateNewGroup", function () {
$("#CreateUserGroup").attr("FromMessage", "FromMessage");
});
function user_CanMessage(RecieverFeedChannelID) {
var result = 0;
$.ajax({
type: "GET",
url: "/workplace/user_CanMessage",
data: { RecieverFeedChannelID: RecieverFeedChannelID },
async: false,
success: function (response) {
result = response;
}
});
return result;
}

function PostFeed(SendType, userPlace, userLocalityID, userLatitude, userLongitude) {
var TextMessage = $("#TextMessage").val();
var FeedID = $("#TextMessage").parent().find(".s_r_msgbox").attr("FeedID");
var User_FeedChannelID = $("#user_FeedChannelID").val();
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
var CustomListID = $("#SendMessage").attr("sendToCustomListID");
var FeedChannelGroupID = $("#SendMessage").attr("sendToFeedChannelGroupID");
var pubnubchannel = "";
var FeedVisibilityID = "4";
if (CustomListID != undefined) {
FeedChannelID = "0";
FeedChannelGroupID = "0";
FeedVisibilityID = "8";
pubnubchannel = CustomListID;
}
else {
var i_can_msg = user_CanMessage(FeedChannelID); 
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
}
var FeedObjectTypeID = "1";
var FeedObjectFilePath = "";
var FeedByID = "1";
var ApplicationFeedEventType_ID = "1";
var Target_ID = "1";
var BOTID = "0";
var FeedByContactid = "";
var Type = "MeesageFeed";
var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
if (ParticipantTypeID == undefined) {
ParticipantTypeID = "0";
}
if ((ParticipantTypeID != "1" && ParticipantTypeID != "0") && CustomListID == undefined) {
pubnubchannel = FeedChannelID;
}
var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
if (TextMessage != "") {
if (FeedID != undefined && FeedID != null && FeedID != "") {
var ReplyPrivate = $("#TextMessage").parent().find(".s_r_msgbox").attr("ReplyPrivate");
var feedbyfeedchannelid = "";
var VisibilityID = "4";
if (ReplyPrivate != undefined) {
feedbyfeedchannelid = $(".chat_mymsg[FeedID='" + FeedID + "']").attr("feedbyfeedchannelid");
VisibilityID = "6";
feedbyfeedchannelid = User_FeedChannelID + "," + feedbyfeedchannelid;
}
if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {
TextMessage = TextMessage + "~Reply";
SendMessage(pubnubchannel, TextMessage, FeedID);
}
TextMessage = TextMessage.replace("~Reply", "");
Insert_Crm_Feed_Share(FeedID, FeedChannelID, TextMessage, VisibilityID, feedbyfeedchannelid);
$(".msgeditheader").css("display", "none");
$(".userchatheader").css("display", "flex");
}
else {
if (TextMessage.match(/^http([s]?):\/\/.*/)) {
FeedObjectTypeID = "15";
}
FeedID = get_sequence_FeedID(1);
if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {
SendMessage(pubnubchannel, TextMessage, FeedID);
}
crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1");
}
if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
if (TextMessage != "") {
SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID, "0");
}
}
else {
if (CustomListID != undefined && (isBlocked == "0" || isBlocked == undefined)) {
SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, CustomListID);
}
else if (FeedChannelID != "0" && (isBlocked == "0" || isBlocked == undefined)) {
SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, "0");
}
}
$("#TextMessage").val("");
$(".s_r_replybox").remove();
}
else if (SendType == "CurrentLocation") {
FeedID = get_sequence_FeedID(1);
crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1");
var Place = $("#user_address").val();
var LocalityID = GetLocalityID(Place);
var Latitude = $("#Latitude").val();
var Longitude = $("#Longitude").val();
var PlaceID = GetPlaceID(Latitude, Longitude);
if (LocalityID == null || LocalityID == undefined || LocalityID == "") {
LocalityID = "0";
}
Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, PlaceID, "1", "");
if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {
SendMessage(pubnubchannel, "Location", FeedID);
}
if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
if (TextMessage != "") {
SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID, "0");
}
else {
if (isBlocked == "0" || isBlocked == undefined) {
SendMessageNotification(User_FeedChannelID, pubnubchannel, "Current Location", "", FeedID, "0");
} 
}
}
else {
if (TextMessage == "") {
TextMessage = "Current Location";
}
if (CustomListID != undefined && (isBlocked == "0" || isBlocked == undefined)) {
SendMessageNotification(User_FeedChannelID, "0", TextMessage, "", FeedID, CustomListID);
}
else {
if (isBlocked == "0" || isBlocked == undefined) {
SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, "0");
}
}
}
$("#w_chatlocation").modal("close");
}
else if (SendType == "Location") {
FeedID = get_sequence_FeedID(1);
crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1");
var PlaceID = GetPlaceID(userLatitude, userLongitude);
Insert_FeedLocation(FeedID, userPlace, userLatitude, userLongitude, userLocalityID, PlaceID, "1", "");
if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {
SendMessage(pubnubchannel, "Location", FeedID);
}
if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
if (TextMessage != "" && (isBlocked == "0" || isBlocked == undefined)) {
SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID);
}
else {
if (isBlocked == "0" || isBlocked == undefined) {
SendMessageNotification(User_FeedChannelID, pubnubchannel, "Location", "", FeedID);
}
}
}
else {
if (TextMessage == "") {
TextMessage = "Location";
}
if (CustomListID != undefined && (isBlocked == "0" || isBlocked == undefined)) {
SendMessageNotification(User_FeedChannelID, "0", TextMessage, "", FeedID, CustomListID);
}
else {
if (isBlocked == "0" || isBlocked == undefined) {
SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage, "", FeedID, "0");
}
}
}
$("#w_chatlocation").modal("close");
}
$("#SendMessage").removeClass("disabled");
}
function SendMessageNotification(User_FeedChannelID, FeedChannelID, Message, type, FeedID, CustomListID, NotificationImage, Title) {
return new Promise((resolve) => {
if (type == null || type == undefined || type == "") {
type = "Message";
}
var FeedChannel_Detail = GetUserName(FeedChannelID);
var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
var FeedChannel_Name = FeedChannel_Detail.full_name;
$.ajax({
type: "GET",
url: "/workplace/SendMessageNotification",
data: { User_FeedChannelID: User_FeedChannelID, FeedChannelID: FeedChannelID, Message: Message, Type: type, FeedID: FeedID, ParticipantTypeID: ParticipantTypeID, FeedChannel_Name: FeedChannel_Name, CustomListID: CustomListID,NotificationImage: NotificationImage, Title: Title },
success: function (response) {
}
});
resolve(true);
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
$(document).on("click", ".SendMessageToLive", function (e) {
var VideoType = $(this).attr("VideoType");
var value = $("#MessageText").val();
var pubnubchannel = "";
var FeedChannelID = $(this).attr("fromUUid");
var User_FeedChannelID = $("#user_FeedChannelID").val();
var FeedObjectTypeID = "1";
var FeedObjectFilePath = "";
var FeedByID = "1";
var FeedVisibilityID = "4";
var ApplicationFeedEventType_ID = "1";
var Target_ID = "1";
var BOTID = "0";
var FeedByContactid = "";
var Type = "MeesageFeed";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
if (VideoType == "VideoCall") {
var FeedID = get_sequence_FeedID(1);
crm_Insert_Feed_Post(User_FeedChannelID, "0", value, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", "0", FeedID, "1");
SendMessage(pubnubchannel, "", value);
}
e.stopImmediatePropagation();
});
var files_duration = [];
var vid = document.createElement('video');
$scope.GetExcelFile = function (file) {
    $scope.main_model.filename = $scope.main_model.filename.substring(0, $scope.main_model.filename.indexOf('@'));
    $scope.main_model.origfilename = file.substring(file.indexOf('@'));
    var excel = $scope.main_model.filename;
    var dataValue = JSON.stringify({ "file": excel, "File_Name": $scope.main_model.origfilename, "templateID": 0 });
    $.ajax({
        type: 'POST',
        //url: '/workplace/SendFileToFTP?FolderPath=' + $("#user_FeedChannelID").val(),
        url: '/workplace/UploadDataTemp?file=' + excel + '&File_Name=' + $scope.main_model.origfilename,
        data: {},
        contentType: false,
        cache: false,
        processData: false,
        beforeSend: function () {
        },
        error: function () {
            M.toast({ html: "Check your network, try again." }, 1000);
        },
        success: function (response) {
        }
    });
}
$scope.main_model = {};
$(document).on("change", "#SendToPost", function () {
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
            DeleteTempFiles($("#user_FeedChannelID").val(), "");
            var filepath=$(this).val();
            $(".FileProgressFileName").html(file_name);
            $(".FileProgressSize").html(FileSize);
            $(".FileProgress[progresstype='Loading']").removeClass("d-none");
            $(".FileProgress[progresstype='Complete']").addClass("d-none");
            $(".FileProgress[progresstype='Error']").addClass("d-none");

            var dataValue = JSON.stringify({ "file": filepath, "File_Name": file_name, "templateID": 0 });

            $.ajax({
                type: 'POST',
                url: '/workplace/SendFileToFTP?FolderPath=' + $("#user_FeedChannelID").val(),
                //url: '/workplace/UploadDataTemp?file=' + file_name + '&File_Name=' + file_name,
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
                        var duration=files_duration[i];
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        var videoWidth = "0";
                        var videoHeight = "0";
                        if (FeedObjectTypeID == "6") {
                            videoWidth = $scope.videoWidth;
                            videoHeight = $scope.videoHeight;
                        }
                        
                        UpdateTempFile($("#user_FeedChannelID").val(), url, ImageFileLength, FeedObjectTypeID, duration, videoWidth,videoHeight);
                    });
                    var ContactID = $("#customer_applicant").val();
                    var inputlength = $(".SearchID").length;
                    var SearchID = $(".SearchID")[inputlength - 1];
                    SearchID = $(SearchID).val();
                    crm_feed_remove_searchResults(SearchID);
                    window.location.href = "/workplace/Post_Feed?FeedChannelID=" + $("#user_FeedChannelID").val() + "&Page=Index&ContactID=" + ContactID + "&backpage=" + window.location.href.replace(/&/g, "!");
                }
            });
        }
    })
});

function get_img_fromvideo(File, FeedID) {
var video = document.createElement("video");
var selectedLocalVID = File;
var canvas = document.getElementById('showcanvas');
var ctx = canvas.getContext('2d');
video.setAttribute("src", URL.createObjectURL(selectedLocalVID));
video.addEventListener('play', function () {
var $this = this; 
(function loop() {
if (!$this.paused && !$this.ended) {
ctx.drawImage($this, 0, 0);
setTimeout(loop, 1000 / 25);
}
})();
}, 0);
video.play();
}

function formatBytes(bytes, decimals) {
if (bytes === 0) return '0 Bytes';
const k = 1024;
const dm = decimals < 0 ? 0 : decimals;
const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
const i = Math.floor(Math.log(bytes) / Math.log(k));
return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}
function UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, Time_Duration, Width, Height) {
$.ajax({
type: "GET",
url: "/workplace/UpdateTempFile",
data: {
    url: url, FeedChannelID: FeedChannelID, ImageFileLength: ImageFileLength, FeedObjectTypeID: FeedObjectTypeID,
    Time_Duration: Time_Duration, Width: Width, Height: Height
},
async: false,
function(response) {
}
})
}
$(document).on("click", ".selectforoffertype", function () {
BindPostedJobs("0", "0", "0", "0", "0");
$("#CommonTypelist").modal("close");
});
$(document).on("click", ".selectCategoryForStock ", function () {
BindPostedJobs("0", "0", "0", "0", "0");
$("#CommonCategoryList").modal("close");
});
function BindPostedJobs(FeedChannelID, FeedID, ListingByFeedChannelID, ListingTopicID, ListingCategoryID) {
var FeedChannelID = "0";
var FeedID = "0";
var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
if (ListingCategoryID == null || ListingCategoryID == "" || ListingCategoryID == undefined) {
ListingCategoryID = 1;
}
if (ListingTopicID == null || ListingTopicID == "" || ListingTopicID == undefined) {
ListingTopicID = 0;
}
var ListingContractTypeID = $(".selectforoffertype").val();
if (ListingContractTypeID == null || ListingContractTypeID == "" || ListingContractTypeID == undefined) {
ListingContractTypeID = 0;
}
var RadiusKm = "0";
$.ajax({
url: "/workplace/GetAllListingsPages",
data: { ListingByFeedChannelID: ListingByFeedChannelID, FeedID: FeedID, ListingCategoryID: ListingCategoryID, ListingTopicID: ListingTopicID, ListingContractTypeID: ListingContractTypeID, RadiusKm: RadiusKm },
success: function (Response) {
$(".GetAllListingsPages").html("");
$(".GetAllListingsPages").append(Response);
}
});
}
$(document).on("click", ".BindJobsForMe", function () {
var LoginFeedChannelID = $("#user_FeedChannelID").val();
var ListingCategoryID = $(this).attr("ListingCategoryID");
var PageID = "1";
var PageSize = "20";
$http.get("/workplace/crm_get_feed_listings_ForMe?LoginFeedchannelID=" + LoginFeedChannelID + "&ListingCategoryID=" + ListingCategoryID + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
$scope.BindJobsForMe = response.data;
});
});

$(document).on("change", "#jobphotoupload", function () {
    resizePhotos(this).then((response) => {
var tmppath = URL.createObjectURL($("#jobphotoupload").get(0).files[0]);
$("#JobBanner").attr('src', tmppath);
})
});
function UpdatePageCoverPic(FeedID, ListingId) {
var FeedchannelId = $("#SetTeamTitles").attr("feedchannel_id");
var fileUpload = $("#jobphotoupload").get(0);
var FeedObjectFilePath = $(this).prev().attr("src");
var files = fileUpload.files;
if (window.FormData !== undefined) {
var fileUpload = $("#jobphotoupload").get(0);
var files = fileUpload.files;
var fileData = new FormData();
for (var i = 0; i < files.length; i++) {
fileData.append(files[i].name, files[i]);
}
$.ajax({
cache: false,
type: "POST",
url: '/workplace/UploadJobImages?FeedID=' + FeedID + '&type=1&ObjectSourceID=2&ListingId=' + ListingId,
data: fileData,
processData: false,
contentType: false,
complete: function (data) {
var Response = data.responseJSON;
var Result = Response.split(",");
var FilePath = Result[0];
var FileName = Result[1];
UploadListingImages("", "9", FilePath, FileName)
}
});
}
    }

function UploadListingImages(ContactID, WebsiteID, FilePath, FileName) {
var type1 = 0;
var type2 = 0;
var fileUpload = $("#jobphotoupload").get(0);
var files = fileUpload.files;
var fileData = new FormData();
var file_name = "";
var FileSize = "";
for (var i = 0; i < files.length; i++) {
if (file_name == "") {
file_name = files[i].name;
FileSize = files[i].size;
}
else {
file_name = file_name + "," + files[i].name;
FileSize = FileSize + files[i].size;
}
fileData.append(files[i].name, files[i]);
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
url: "/workplace/SendFileToFTPByUser?FolderPath=" + FilePath + "&website_id=" + WebsiteID + "&FileName=" + FileName,
type: "POST",
contentType: false, 
processData: false, 
data: fileData,
success: function (result) {
},
error: function (err) { 
}
});
}

$(document).on('click', '.backtopost', function () {
var address = $(this).attr("address");
$("#joblocation").val(address);
var address2 = $("#LocationAutoComplete").val();
$("#joblocation").val(address2);
});

$(document).on("click", "#clearjobphoto", function () {
$("#JobBanner").attr("src", "/workplace_resfile/images/jobbanner.jpg");
});

function Insert_Crm_Feed_Share(FeedID, FeedChannelID, ShareText, VisibilityID, VisibilitySpecificFriendList) {
var VisibilityExceptFriendList = "";
var CustomFriendListID = "";
$.ajax({
type: "GET",
url: "/workplace/Insert_Crm_Feed_Share",
data: { FeedID: FeedID, ShareText: ShareText, FeedChannelID: FeedChannelID,
VisibilityID: VisibilityID, VisibilityExceptFriendList: VisibilityExceptFriendList,
VisibilitySpecificFriendList: VisibilitySpecificFriendList, CustomFriendListID: CustomFriendListID, IsMessageFeed: "1" },
async: false,
success: function (response) {
var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
if (CustomFriendListID != undefined) {
FeedChannelID = "0";
}
GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
}
});
}

function UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID) {
$.ajax({
type: "GET",
url: "/workplace/UpdateCrmFeedObjectTypeID",
data: { FeedObjectTypeID: FeedObjectTypeID, FeedID: FeedID },
async: false,
success: function (response) {
}
})
}

$scope.GetUserAllStory = function () {
    var feedchannelid = this.x.originalfeedbyfeedchannelid;
    if (this.x.originalfeedbyfeedchannelid != undefined) {
        feedchannelid = this.x.originalfeedbyfeedchannelid;
        var btn = $("#home").find(".lengthpostion[FeedChannelID='" + feedchannelid + "']");
        var lengthpostion_value = $(btn).closest("[lengthpostionbox]").find(".lengthpostion").index(btn);
        $($(btn).closest("[lengthpostionbox]").attr("lengthpostionbox")).attr("getlengthpostion", lengthpostion_value);
        refreshsuggested = 0;
        $rootScope.crm_get_Feed_Stories("0", "1", "0", "1", feedchannelid, "1", 0, 0);
        setTimeout(function run() {
            if (refreshsuggested == 0) {
                setTimeout(run, 1000);
            }
            else {
                refreshsuggested = 1;
                if ($scope.User_single_Stories.length > 0) {
                    $("#myuploadstoryslider_single").modal("open");
                }
                else {
                    M.toast({ html: "No story available." }, 1000);
                    setTimeout(function () {
                        $("#toast-container").remove();
                    }, 1000)
                }
            }
        }, 1000)
    }
    else {
        if ($(".UserSingleStory[FeedChannelID='" + feedchannelid + "']").length > 0) {
            setTimeout(function () {
                $("#myuploadstoryslider").modal("open");
                $(".UserSingleStory[FeedChannelID='" + feedchannelid + "']").addClass("active");
            }, 1000)
        }
        else {
            setTimeout(function () {
                $("#toast-container").remove();
            }, 1000)
        }
    }
}
$scope.SetStorySetting = function () {
var feedid = this.x.feedid;
var feedchannelid = this.x.feedchannelid;
var FeedChannel_ID = $("#user_FeedChannelID").val();
if (feedchannelid == FeedChannel_ID) {
$(".storyprivacy").removeClass("hide");
}
else {
$(".storyprivacy").addClass("hide");
}
$(".UpdateFeedPrivacy").removeClass("hide");
$("#SharePost").attr("FeedID", feedid);
$("#post-dot-option").attr("FeedID", feedid);
}


$scope.SavePollStoryOption=function(){
var FeedID = this.y.FeedID;
var FeedChannelID = "";
var ActivityID = "";
var ResponsebyFeedChannelID = $("#user_FeedChannelID").val();
var OptionID = "";
var PaymentID = "0";
var EntityID = $("#EntityID").val();
var EntityTypeID = $("#EntityTypeID").val();
var ContactID = $("#customer_applicant").val();
var type = "Add";
var activitytypeid = this.y.ActivityTypeID;
FeedChannelID = this.y.FeedChannelID;
ActivityID = this.z.ActivityID;
OptionID = this.z.OptionID;
$.ajax({
type: "GET",
url: "/workplace/crm_insert_Feed_Activity_Response",
data: { FeedChannelID: FeedChannelID,
ActivityID: ActivityID,
ResponsebyFeedChannelID: ResponsebyFeedChannelID, OptionID: OptionID,
PaymentID: PaymentID, type: type, ActivityTypeID: activitytypeid
},
async: false,
success: function (response) {
var obj=$scope.Login_Poll_Details.findIndex(x=>x.FeedID==FeedID);
if (obj > -1) {
$scope.Login_Poll_Details[obj]._PollOptions=response;
}
obj = $scope.User_Poll_Details.findIndex(x=>x.FeedID == FeedID);
if (obj > -1) {
$scope.User_Poll_Details[obj]._PollOptions = response;
}
}
})
}
$scope.ShowAllStories = function () {
    $rootScope.crm_get_Feed_Stories("1", "1", "0", "0", "0", "40", 0, 0);
    $rootScope.crm_get_Feed_Stories("0", "1", "0", "0", "0", "40", 0, 0);
}

    $scope.GetBOTLists = function () {
        GetBOTLists("Get");
    }
    function GetBOTLists(ActionType) {
        $http.get(
            "/OxyzenCRM/crm_insert_feed_BOT?ActionType=" + ActionType)
            .then(function mySuccess(response) {
                $scope.BOT_Lists = $.parseJSON(response.data.ActionResult.result[0]);
            });
    }
$scope.StoryViewerObjectType = "";
$scope.Login_Poll_Details_Single = "";
$(document).on("click", ".GetViewsOfStory", function () {
var FeedID = $(this).attr("FeedID");
var FeedObjectType=$(this).attr("FeedObjectType");
var LogInFeedChannelID = $("#user_FeedChannelID").val();
crm_get_feed_feedviewers(FeedID, LogInFeedChannelID);
$rootScope.crm_get_Feed_Stories("1", "1", "0", "1", "0", "40",0,0);
$scope.StoryViewerObjectType = FeedObjectType;
if (FeedObjectType == "Poll") {
var obj = $filter('filter')($scope.Login_Poll_Details, { FeedID: FeedID });
if (obj.length > 0) {
$scope.Login_Poll_Details_Single = obj[0];
var FeedChannelID = obj[0].FeedChannelID;
var ActivityTypeID = obj[0].ActivityTypeID;
var OptionID = "-1";
GetAllPollOptionReactionJson(FeedChannelID, FeedID, ActivityTypeID, OptionID);
} 
}
});

$(document).on("click", ".RefreshViewers", function () {
var FeedID = $(".GetViewsOfStory.active").attr("FeedID");
var LogInFeedChannelID = $("#user_FeedChannelID").val();
crm_get_feed_feedviewers(FeedID, LogInFeedChannelID);
})
$scope.Stories_Viewers = "";
function crm_get_feed_feedviewers(FeedID, LoginFeedChannelID) {
$http.get("/workplace/crm_get_feed_feedviewers?FeedID=" + FeedID + "&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
$scope.LoginUser_Stories_Viewers = $.parseJSON(response.data.ActionResult.result);
if ($scope.LoginUser_Stories_Viewers.length > 1) {
$scope.Stories_Viewers = "Viewers";
}
else {
$scope.Stories_Viewers = "Viewer";
}
});
}
$scope.Show_Single_Viewer = function () {
var obj = this.x;
$scope.Single_Viewer = obj;
}
$scope.OpenCommentBox = function () {
$(".SendMessageToStory").attr("FeedID", this.x.feedid);
$(".SendMessageToStory").attr("feedchannelid", this.x.feedchannelid);
}
$(document).on("click", ".SendMessageToStory", function () {
var value = $("#StoryCommentText").val();
var pubnubchannel = "";
var User_FeedChannelID = $("#user_FeedChannelID").val();
var FeedObjectTypeID = "1";
var FeedObjectFilePath = "";
var FeedByID = "1";
var FeedVisibilityID = "4";
var ApplicationFeedEventType_ID = "1";
var Target_ID = "1";
var BOTID = "0";
var FeedByContactid = "";
var Type = "MeesageFeed";
var CommentID = "0";
var FeedID = $(this).attr("FeedID");
var FeedChannelID = $(this).attr("feedchannelid");
var ReplyCommentID = "0";
CommentID = InsertComment(FeedID, value, ReplyCommentID,"0");
Insert_Crm_Feed_Share(FeedID, FeedChannelID, value, "4", "");
if (value.trim() != "") { 
var user_name = $("#user_name").val();
value = user_name + " Replied to your story..";
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
SendMessage(pubnubchannel, value, FeedID);
SendMessageNotification(User_FeedChannelID, FeedChannelID, value, "", FeedID, "0");
$("#MessageText").val("");
$("#StoryCommentText").val("");
$(".ReplyOnCommentText").val("");
}
});
$(document).on("click", ".like_story_post", function () {
var LikeTypeID = $(this).attr("LikeTypeID");
var LikeIcon = $(this).attr("LikeIcon");
var LikeDescription = $(this).attr("LikeDescription");
var FeedID = $(this).attr("FeedID");
crm_Insert_Feed_Likes(FeedID, "0", LikeTypeID, LikeIcon, LikeDescription, "0");
});

function crm_Insert_Feed_Likes(FeedID, CommentID, FeedLikeTypeID, LikeIcon, LikeDescription, ObjectID) {
$.ajax({
type: "GET",
url: "/workplace/crm_Insert_Feed_Likes",
data: { FeedID: FeedID, CommentID: CommentID, FeedLikeTypeID: FeedLikeTypeID, ObjectID: ObjectID },
async: false,
success: function (response) {
}
});
}

function GetAllLikeType() {
$http.get("/workplace/GetAllLikeType").then(function mySuccess(response) {
$scope.AllLikeType = response.data;
});
}
$(document).on("click", ".setUserMessageBox", function (e) {
var FeedChannelLogo = $(this).attr("FeedChannelLogo");
var FeedChannelGroupID = $(this).attr("FeedChannelGroupID");
var FeedChannelID = $(this).attr("FeedChannelID");
var FeedChannelTitle = $(this).attr("FeedChannelTitle");
$http.get("/workplace/GetUserInfo?ContactID=" + FeedChannelGroupID).then(function mySuccess(response) {
$scope.GetUserDetails = response.data;
});
var User_FeedChannelID = $("#user_FeedChannelID").val();
GetChatBackground(User_FeedChannelID);
GetAllFeedLabels("1", FeedChannelID, "1", User_FeedChannelID);
$(".MessageBoxUserProfilePic").attr("src", FeedChannelLogo);
$(".MessageBoxUserProfilePic").attr("FeedChannelID", FeedChannelID);
$(".MessageBoxUserProfilePic").attr("alt_firstleter", FeedChannelTitle.trim().substring(0, 1));
$(".MessageBoxUserProfileName").html(FeedChannelTitle);
$("#SendMessage").attr("sendToFeedChannelID", FeedChannelID);
$(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
$(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
$("#SendMessage").attr("sendToFeedChannelGroupID", FeedChannelGroupID);
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
pubnub_FeedChannelID = pubnubchannel;
$("#typingstatus").addClass("d-none");
$("#SingleHeader").removeClass("d-none");
$("#SingleHeader").removeClass("hide");
$("#GroupHeader").addClass("d-none");
$("#GroupHeader").addClass("hide");
$("#BroadcastHeader").addClass("d-none");
$("#BroadcastHeader").addClass("hide");
$("#PageHeader").addClass("d-none");
$("#PageHeader").addClass("hide");
$(".SendContactToUser").removeClass("d-none");
$(".SendContactToUser").removeClass("hide");
pubnub.subscribe({ channels: [pubnubchannel], withPresence: true });
GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
crm_get_feed_getcommongroups(User_FeedChannelID, FeedChannelID);
e.stopImmediatePropagation();
});

function crm_get_feed_getcommongroups(FeedChannelID1, FeedChannelID2) {
$http.get("/workplace/crm_get_feed_getcommongroups?FeedChannelID1=" + FeedChannelID1 + "&FeedChannelID2=" + FeedChannelID2).then(function mySuccess(response) {
$scope.GroupsInCommon = response.data;
})
}

function GetAllMessages(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, type) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/GetAllMessages",
        data: { FeedChannelID: FeedChannelID, SearchID: SearchID, PageNo: PageNo, SearchString: SearchString, CustomFriendListID: CustomFriendListID, FeedID: FeedID },
        success: function (response) {
            result = response;
            if (PageNo != "1") {
                if (response != "No Record") {
                    $("#AllMessages msgloader").remove();
                    $("#AllMessages").prepend(response);

                    clearTimeout(onscrollmsgload_clear);
                    var onscrollmsgload_clear = setTimeout(function () {
                        $("#teammessages").removeClass("onscrollmsgloading bottomloader");
                        $("#teammessages").removeClass("msgdataloaded");
                    }, 1000);
                    $(".w100_parent").parent().addClass("w100");
                     MessageFeedLocation();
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
                    MessageFeedLocation();
                }
                else {
                    $("#AllMessages").html(response);
                    $(".w100_parent").parent().addClass("w100");
                    MessageFeedLocation()
                }
            }
            if (!$("#teammessages").hasClass("msgdataloaded")) {
                $("#teammessages").addClass("msgdataloaded");
            }
            BindJsForHold();
            setTimeout(function () {
                seemoretext()
                dom_pxvalue();
                $('.materialboxed').materialbox();
            }, 500)
        }
    })
    return result;
}
function MessageFeedLocation() {
$(".MessageFeedLocation").each(function () {
var Latitude = $(this).attr("Latitude");
var Longitude = $(this).attr("Longitude");
var address = $(this).attr("address");
SetMessagemapToLocation(Latitude, Longitude, address, $(this));
});
}

$(document).on("change", ".WorkTeamMembers", function () {
$("#TaggedWorkteamMembers").append("<div class='chip WorkTeamMembersSelected' ContactID='" + $(this).attr("ContactID") + "'>" +
"<img src='" + $(this).attr("Profile_Pic") + "' alt_firstleter='" + $(this).attr("Profile_Name").trim().substring(0, 1) + "'>" + $(this).attr("Profile_Name") + "" +
"<i class='close material-icons'>close</i>" +
"</div>");
});
var RecipientsMembers = [];
function crm_insert_Feed_GroupMembers(CommunityGroupID, MemberID, FeedChannelID) {
$.ajax({
type: "GET",
url: "/workplace/crm_insert_Feed_GroupMembers",
data: { CommunityGroupID: CommunityGroupID, MemberID: MemberID },
async: false,
success: function () {
GetGroupAdminMembers(FeedChannelID);
}
});
}
function Insert_WorkteamMembers(WorkTeamID, MemberID, FeedChannelID) {
$.ajax({
type: "GET",
url: "/workplace/Insert_WorkteamMembers",
data: { WorkTeamID: WorkTeamID, MemberID: MemberID },
async: false,
success: function () {
GetGroupAdminMembers(FeedChannelID);
}
})
}
$(document).on("click", ".DeleteCustomListMember", function (e) {
var CustomListID = $("#SendMessage").attr("sendToCustomListID");
var FriendID = $(this).attr("FriendID");
$.ajax({
type: "GET",
url: "/workplace/DeleteCustomListMember",
data: { CustomListID: CustomListID, FriendID: FriendID },
async: false,
success: function (response) {
    GetAllCustomListRecIndex(CustomListID);
}
});
e.stopImmediatePropagation();
});

$(document).on("click", ".selectentitytype", function (e) {
    var EntityFeedChannelID = $(this).attr("EntityFeedChannelID");
    var entity = $(this);
    var ContactID = $("#customer_applicant").val();
    SetEntityType(EntityFeedChannelID);
    
});
function SetEntityType(EntityFeedChannelID) {
    $.ajax({
        type: "GET",
        url: "/workplace/SetEntityType",
        data: { EntityFeedChannelID: EntityFeedChannelID },
        async: true,
        success: function (response) {
            $.ajax({
                url: "/workplace/crm_feed_Get_FeedChannel_Details",
                type: 'GET',
                data: { EntityFeedChannelID: EntityFeedChannelID },
                async: true,
                success: function (response) {
                    if (response != undefined && response.length > 0) {
                        $(".entitylogo").attr("src", response[0].Logo);
                        $(".entityname").html(response[0].Title);
                    }
                }
            });
            $(".SelfSetEntity").attr("EntityFeedChannelID", EntityFeedChannelID);
            $(".linkboardtabs>div[id]").css({ "display": "none", "overflow-y": "", "height": "" });
            crm_update_feed_user_preferences("", "0", "0", "0", "0", "0", "0", "0", "0", "0", EntityFeedChannelID);

            GetGroupEntityCountPartial();
            GetHomePageGroups("9");
        }
    });
}
$(document).on("click", ".getAllMediaFeeds", function () {
var ButtonName = $(".GetAllGroups.selected").attr("ButtonName");
var FeedTypeID = "";
var ObjectTypeID = "";
var ParticipantTypeID = "";
if (ButtonName == "Activities" || ButtonName == "Media" || ButtonName == "Lists") {
var ButtonID = $(".MediaChild[Parent='" + ButtonName + "']").attr("value");
FeedTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("FeedTypeID");
ObjectTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("ObjectTypeID");
ParticipantTypeID = $(".MediaChild[Parent='" + ButtonName + "'][value='" + ButtonID + "']").attr("ParticipantTypeID");
}
GetChildFeeds("0", "User", "", "1", "0", ParticipantTypeID, ButtonName, ObjectTypeID, FeedTypeID, "");
})


function GetChildFeeds(FeedChannelID, FeedBy, SearchString, PageNo, SearchID, ParticipantTypeID, Name, ObjectTypeID, FeedTypeID, ScrollType) {
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { FeedChannelID: FeedChannelID, FeedBy: FeedBy, ContactID: "", FeedID: "0", PageNo: PageNo, SearchID: SearchID, SearchString: SearchString, ParticipantTypeID: ParticipantTypeID, ObjectTypeID: ObjectTypeID, FeedTypeID: FeedTypeID, ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
success: function (response) {
refreshChildFeeds = 0;
var feedname = $("#link_Feed").attr("Name");
var Feedobject = $("#link_Feed").attr("ObjectTypeID");
var feedtype = $("#link_Feed").attr("FeedTypeID");
if (feedname != Name) {
$("#link_Feed").html("");
}
if (Feedobject != ObjectTypeID) {
$("#link_Feed").html("");
}
if (ScrollType == "Profile") {
$("#ChannelFeeds").append(response);
}
else {
$("#link_Feed").append(response);
}
$("#link_Feed").attr("Name", Name);
$("#link_Feed").attr("ObjectTypeID", ObjectTypeID);
$("#link_Feed").attr("FeedTypeID", FeedTypeID);
$("#allfeeds").html(""); 
if (Name == "Media") {
$("#media_link_Feed").html(response);
}
setTimeout(function () {
view_videoSelfplay();
}, 200)
}
});
}

function GetEntityChild(ButtonID, ParentButtonID, ButtonName) {
$http.get("/workplace/GetGroupEntityCountPartial?ButtonID=" + ButtonID + "&ParentButtonID=" + ParentButtonID).then(function mySuccess(response) {
if (ButtonName == "Activities") {
$scope.GetGroupEntityCountActivitiesChild = response.data;
$.each(response.data._crm_FeedChannelParticipantType, function (i) {
if (response.data._crm_FeedChannelParticipantType[i].FeedChannelParticipantTypeDescription == "Polls") {
GetChildFeeds("0", "", "", "1", "0", "0", "Activities", response.data._crm_FeedChannelParticipantType[i].ObjectTypeID, "0", "");
}
})
}
else if (ButtonName == "Media") {
$scope.GetGroupEntityCountMediaChild = response.data;
$.each(response.data._crm_FeedChannelParticipantType, function (i) {
if (response.data._crm_FeedChannelParticipantType[i].FeedChannelParticipantTypeDescription == "Video") {
GetChildFeeds("0", "", "", "", "1", "0", "Media", response.data._crm_FeedChannelParticipantType[i].ObjectTypeID, "0", "");
}
})
}
});
}
$(document).on("click", ".MediaChild", function () {
var ParentButtonID = $(this).attr("ParentButtonID");
var ButtonID = $(this).attr("value");
GetAllChildButtons(ButtonID, ParentButtonID);
});
function GetAllChildButtons(ButtonID, ParentButtonID) {
$.ajax({
type: "GET",
url: "/workplace/GetAllChildButtons",
data: { ButtonID: "0", ParentButtonID: ParentButtonID },
async: false,
success: function (response) {
$("#MediaButtonChild").html(response);
$("#MediaChildDropDown").modal("open");
$(".MediaChildButtons[ButtonID='" + ButtonID + "']").prop("checked", true);
}
});
}

$(document).on("change", ".MediaChildButtons", function () {
var ObjectTypeID = $(this).attr("ObjectTypeID");
var ButtonName = $(".GetAllGroups.selected").attr("ButtonName");
var ParticipantTypeID = $(this).attr("ParticipantTypeID");
var ItemCount = $(this).attr("ItemCount");
var ButtonName = $(this).attr("ButtonName");
var ButtonID = $(this).attr("ButtonID");
$(".GetAllGroups.selected").find(".MediaChild").next().html(ItemCount);
var FeedTypeID = $(this).attr("FeedTypeID");
$(".GetAllGroups.selected").find(".MediaChild").attr("ObjectTypeID", ObjectTypeID);
$(".GetAllGroups.selected").find(".MediaChild").attr("ParticipantTypeID", ParticipantTypeID);
$(".GetAllGroups.selected").find(".MediaChild").attr("FeedTypeID", FeedTypeID);
$(".GetAllGroups.selected").find(".MediaChild").attr("value", ButtonID);
$(".GetAllGroups.selected").find(".MediaChild").find("div").html(ButtonName);
$(".pageloader").addClass("showloader");
GetChildFeeds("0", "", "", "1", "0", ParticipantTypeID, ButtonName, ObjectTypeID, FeedTypeID, "");
GetHomePageGroups(ParticipantTypeID, FeedTypeID, ObjectTypeID, ButtonName, "0");
})
function GetAllGroupList(ContactID, EntityTypeID, EntityID) {
$.ajax({
type: "GET",
url: "/workplace/GetAllGroupList",
data: { WebsiteID: "9", ContactID: ContactID, EntityTypeID: EntityTypeID, EntityID: EntityID },
async: false,
success: function (response) {
$("#GroupList").html(response);
}
});
}
function GetAllPrefrencesGroupList(ContactID, EntityTypeID, EntityID) {
$.ajax({
type: "GET",
url: "/workplace/GetAllPrefrencesGroupList",
data: { WebsiteID: "9", ContactID: ContactID, EntityTypeID: EntityTypeID, EntityID: EntityID },
async: false,
success: function (response) {
$(".GroupList").html(response);
}
});
}
function GetAllFeeds(ContactID) {
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { FeedChannelID: "0", ContactID: "", FeedBy: "", PageNo: "1", SearchID: "0", FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
async: true,
success: function (response) {
    $("#allfeeds").html(response);
   
   
}
});
}
$(document).on("click", "#LogOut", function () {
    localStorage.clear();
Logout();
});
$scope.ConfirmText = "";
$scope.ConfirmHeader = "";
$(document).on("click", "#DeleteAccount", function () {
    var FeedChannelID = $scope.LoginInfo.loginInfo[0].FeedChannelID;

    $(".ConfirmText").html("Are you sure? your account will be permanently remvoed from the sytem.");
    $(".ConfirmHeader").html("Delete Account");
    fnConfirmBoxPopup().then((response) => {
        if (response) {
            localStorage.clear();
            DeleteAccount(FeedChannelID);
        }
    })
});

function fnConfirmBoxPopup() {
    return new Promise((resolve) => {
        $(document).on("click", ".btnDelete", function () {
            var btnType = $(this).attr("btnType");
            if (btnType == "Yes") {
                resolve(true);
            }
            else {
                resolve(false);
            }
        });
        $("#ConfirmDeletePopup").modal("open");
       
    });

}

function DeleteAccount(FeedChannelID) {
    $.ajax({
        type: "POST",
        url: "/workplace/crm_delete_feed_user",
        data:{FeedChannelID:FeedChannelID},
        async: false,
        success: function () {
            M.toast({ html: "We have initiated the process of account deletion, if you don't login for next 30 days, account will be permanently removed." }, 1000);
            setTimeout(function () {
                window.location.href = "/workplace/GrapevineLogin?type=backtologin";
            }, 2000);
            
        }
    });
}
function Logout() {
$.ajax({
type: "POST",
url: "/workplace/Logout",
async: false,
success: function () {
window.location.href = "/workplace/GrapevineLogin?type=backtologin";
}
});
}
    $(document).on("click", ".GetDeclinePost", function () {
        var FeedID = $(this).attr("FeedID");
        GetDeclinePostFeed(FeedID);
        Get_feed_post_rejection_feedback(FeedID);
    });
    function Get_feed_post_rejection_feedback(FeedID) {
        $http.get("/workplace/Get_feed_post_rejection_feedback?FeedID=" + FeedID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.PostText = Data.table[0];
            $scope.PostRules = Data.table1;
        });
    }
    function GetDeclinePostFeed(FeedID) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllFeeds",
            data: {
                FeedChannelID: "0", ContactID: "", FeedBy: "", PageNo: "1", SearchID: "0", FeedID: FeedID, ActivityID: "0", ListingID: "0", Isposted: "1",
                ExcludeContactID: "0", DateUpto: "0"
            },
            async: true,
            success: function (response) {
                $("#DeclinePost").html(response);
                $("#DeclinePost").find(".EventsOnFeeds").addClass("hide");
                $("#DeclinePost").find(".post_feedback").addClass("hide");
            }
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

$(document).on("click", ".getAllFriends", function (e) {
GetAllAlbums("0", "0", "1", "", "0", "1", "1", "10", "", "0");
GetAllAlbums("0", "0", "3", "", "0", "1", "1", "20", "", "0");
GetAllAlbums("0", "0", "2", "", "0", "1", "1", "20", "", "0");
SearchFriendsPartial("", "0", "1", "1", "50");
$("#CreateAlbum").attr("Mode", "Add");
e.stopImmediatePropagation();
});


$(document).on("change", ".Addqueue", function (e) {
var FeedID = $(this).attr("FeedID");
var FeedChannelID = "0";
var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
if (CreateMode == "Page") {
FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
}
$.ajax({
type: "GET",
url: "/workplace/crm_update_feed_media_queue",
data: { ActionType: 'Insert', FeedChannelID: FeedChannelID, FeedID: FeedID },
async: false,
success: function (response) {
}
});
});

$(document).on("click", ".GetAllContributors", function () {
SearchFriendsPartial("", "0", "0", "1", "20");
});


$(document).on("change", "#UploadAlbumPhotos", function () {
    resizePhotos(this).then((response) => {
    if (window.FormData !== undefined) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        fileUpload = $("#UploadAlbumPhotos").get(0);
        var AlbumID = $("#UploadAlbumPhotos").attr("AlbumID");
        var files = fileUpload.files;
        var fileData = new FormData();
        var file_name = "";
        var FileSize = "";
        for (var i = 0; i < files.length; i++) {
            if (file_name == "") {
                file_name = files[i].name;
                FileSize = files[i].size;
            }
            else {
                file_name = file_name + "," + files[i].name;
                FileSize = FileSize + files[i].size;
            }
            fileData.append(files[i].name, files[i]);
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
            url: '/workplace/SendFileToPost?FeedChannelID=' + FeedChannelID,
            data: fileData,
            processData: false,
            contentType: false,
            complete: function (response) {
                $(".pageloader").addClass("showloader");
                var backurl = urlParam("backpage");
                var inputlength = $(".SearchID").length;
                var SearchID = $(".SearchID")[inputlength - 1];
                var customer_applicant = $("#customer_applicant").val();
                SearchID = $(SearchID).val();
                crm_feed_remove_searchResults(SearchID);
                window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&PhotoType=" + AlbumID + "&ContactID=" + customer_applicant + "&Page=Profile&backpage=" + window.location.href.replace(/&/g, "~");
            }
        });
    }
})
});
$(document).on("click", ".UpdateEventAlbumName", function () {
var AlbumID = $(this).attr("AlbumID");
var FolderName = $(".foldername_" + AlbumID).text();
var FeedChannelID = $(this).attr("FeedChannelID");
var ActivityID = $(this).attr("ActivityID");
crm_update_feed_album("Rename", AlbumID, FolderName, "3", FeedChannelID, ActivityID);
});
$(document).on("click", ".DeleteFolderFromEvent", function () {
    var AlbumID = $(this).attr("AlbumID");
    var FeedChannelID = $(this).attr("FeedChannelID");
    var ActivityID = $(this).attr("ActivityID");
    var ApplicationID = $(this).attr("ApplicationID");
    ContinueWithDeleteEventFolder().then((response) => {
        if (response) {
            var FolderFiles = crm_get_feed_storage_files(FeedChannelID, ActivityID, "3", AlbumID, ApplicationID, "0", "1", "20");
            $.each(FolderFiles, function (i) {
                var feedobjectfilepathfull = FolderFiles[i].feedobjectfilepathfull;
                DeleteTempFiles("0", feedobjectfilepathfull);
            });
            crm_update_feed_album("Delete", AlbumID, "", "3", FeedChannelID, ActivityID, ApplicationID);
        }
    });
});

function ContinueWithDeleteEventFolder() {
return new Promise((resolve) => {
$(document).on("click", ".DeleteEventFolderYes", function () {
resolve(true);
});
$(document).on("click", ".DeleteEventFolderCancel", function () {
$("#DeleteEventFolder").modal("close");
resolve(false);
});
$("#DeleteEventFolder").modal("open");
});
}
function crm_update_feed_album(ActionType, AlbumID, NewAlbumName, AlbumTypeID, FeedChannelID, ActivityID, ApplicationID) {
$.ajax({
type: "GET",
url: "/workplace/crm_update_feed_album",
data: { ActionType: ActionType, AlbumID: AlbumID, NewAlbumName: NewAlbumName, AlbumTypeID: AlbumTypeID },
async: false,
success: function (response) {
var SeeMore = "0";
if ($("#docattchlist").hasClass("open")) {
SeeMore = "1";
}
crm_get_feed_storage_files(FeedChannelID, ActivityID, AlbumTypeID, "0", ApplicationID, SeeMore, "1", "10");
crm_get_feed_storage_files(FeedChannelID, ActivityID, AlbumTypeID, "0", ApplicationID, "0", "1", "10");
}
});
}
$("#docattchlist").scroll(function (e) {
if ($("#docattchlist").hasClass("open")) {
var windowheight = $("#docattchlist").height();
var searchfriends = $("#docattchlist").attr("SearchType");
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $("#docattchlist").scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageNo = $("#docattchlist").find(".Event_Files_PopUp").last().attr("PageNo");
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
var FeedChannelID = $scope.GetAllActivitiesOnActivityID[0].FeedChannelID;
var ActivityID = $scope.GetAllActivitiesOnActivityID[0].ActivityID;
var CloudApplicationID = $("#docattchlist").attr("ApplicationID");
crm_get_feed_storage_files(FeedChannelID, ActivityID, "3", "0", CloudApplicationID, "1", PageNo, "10");
}
} 
}
})
   
$(document).on("click", ".GetAllStorageFiles", function () {
var FeedChannelID = $scope.GetAllActivitiesOnActivityID[0].FeedChannelID;
var ActivityID = $scope.GetAllActivitiesOnActivityID[0].ActivityID;
crm_get_feed_storage_files(FeedChannelID, ActivityID, "3", "0", "0", "0", "1", "10");
})
$scope.SeeMoreStorageFiles = function () {
if (this.value.length > 0) {
var CloudApplicationID = this.value[0].cloudapplicationid;
var FeedChannelID = this.$parent.x.FeedChannelID;
var ActivityID = this.$parent.x.ActivityID;
crm_get_feed_storage_files(FeedChannelID, ActivityID, "3", "0", CloudApplicationID, "1", "1", "10");
}
}

function crm_get_feed_storage_files(FeedChannelID, ActivityID, AlbumTypeID, AlbumID, CloudApplicationID, SeeMore, PageID, PageSize) {
var result = "";
if (AlbumID != "0") {
$.ajax({
type: "GET",
url: "/workplace/crm_get_feed_storage_files?FeedChannelID=" + FeedChannelID + "&ActivityID=" + ActivityID + "&AlbumTypeID=" + AlbumTypeID + "&AlbumID=" + AlbumID,
data: { FeedChannelID: FeedChannelID, ActivityID: ActivityID, AlbumTypeID: AlbumTypeID, AlbumID: AlbumID, CloudApplicationID: CloudApplicationID, SeeMore: SeeMore, PageID: PageID, PageSize: PageSize },
async: false,
success: function (response) {
result = $.parseJSON(response.ActionResult.result).table;
}
})
}
else {
$http.get("/workplace/crm_get_feed_storage_files?FeedChannelID=" + FeedChannelID + "&ActivityID=" + ActivityID + "&AlbumTypeID=" + AlbumTypeID + "&AlbumID=" + AlbumID + "&CloudApplicationID=" + CloudApplicationID + "&SeeMore=" + SeeMore + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
if (SeeMore == "0") {
$scope.ActivitiesStorageFiles = $.parseJSON(response.data.ActionResult.result).table;
}
else {
$scope.ActivitiesStorageFilesMore = $.parseJSON(response.data.ActionResult.result).table;
$("#docattchlist").modal("open");
$("#docattchlist").attr("ApplicationID", CloudApplicationID);
}

setTimeout(function () {
$('.dropdown-trigger').dropdown();
}, 1000);
});
}
return result;
}

function GetAllActivitiesOnActivityID(FeedID, feedchannelid, ActivityTypeID, ActivityID) {
$http.get("/workplace/GetAllActivities?FeedChannelID=" + feedchannelid + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID).then(function mySuccess(response) {
$scope.GetAllActivitiesOnActivityID = response.data;
crm_get_feed_storage_files(feedchannelid, ActivityID, "3", "0", "0", "0", "1", "10");
if (response.data.length > 0) {

}
if (ActivityID != "0") {
InsertCheckList("Get", feedchannelid, ActivityID, "0", "", "0", "0");
GetAllFeedsDetailsForJson("0", feedchannelid, "0", "10", "", "0", ActivityID);
}

setTimeout(function () {
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { FeedChannelID: feedchannelid, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ActivityID: ActivityID, ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
async: true,
success: function (response) {
$("#EventFeeds").html(response);
setTimeout(function () { seemoretext() }, 500);
$(".pageloader").removeClass("showloader");
$('.dropdown-trigger').dropdown();
}
});
if (urlParam("PageFrom") != "iframe") {
$("#BackToHome").removeClass("d-none");
$(document).on("click", "#BackToHome", function () {
window.location.href = "/Grapevine/Index.html";
});
}
}, 2000)
})
}
function getFileEntry(imgUri) {
window.resolveLocalFileSystemURL(imgUri, function success(fileEntry) {
console.log("got file: " + fileEntry.fullPath);
console.log('cdvfile URI: ' + fileEntry.toInternalURL());
$('#imgPreview').attr("src", fileEntry.toInternalURL());
});
}

$(document).on("click", ".AddPollActivityGroup", function (e) {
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
});
$(document).on("click", ".EventParameters", function (e) {
var ActivityID = $(this).attr("ActivityID");
var FeedID = $(this).attr("FeedID");
var FeedChannelID = $(this).attr("FeedChannelID");
var ActivityTypeID = $(this).attr("ActivityTypeID");
$(".AddEventToCalender").attr("href", "intent://AddToCalender&FeedChannelID=" + FeedChannelID + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID + "&ActivityID=" + ActivityID + "#Intent;scheme=https;");
});

function crm_insert_Feed_Activity_Option(FeedChannelID, ActivityID, OptionID, OptionText, ActionType, FeedID, activitytypeid) {
$.ajax({
type: "GET",
url: "/workplace/crm_insert_Feed_Activity_Option",
data: { FeedChannelID: FeedChannelID, ActivityID: ActivityID, OptionID: OptionID, OptionText: OptionText, ActionType: ActionType },
async: false,
success: function (response) {
GetAllActivitiesOnActivityID(FeedID, FeedChannelID, activitytypeid);
}
})
}
function EventMap(lat, long) {
    var mapOptions = {
        zoom: 14,
        center: new google.maps.LatLng(lat, long),
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        radius: 1500,
    };
    setTimeout(function () {
        map = new google.maps.Map(document.getElementById('eventmap'),
        mapOptions);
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
        var pyrmont = new google.maps.LatLng($("#Latitude").val(), $("#Longitude").val());
        google.maps.event.trigger(map, "resize");
        var placestype = ""
        var request = {
            location: pyrmont,
            radius: '1500',
        };
    }, 3000)
}
$(document).on("click", ".SelectEvent", function () {
var FeedID = $(this).attr("FeedID");
var ActivityID = $(this).attr("ActivityID");
var ActivityTypeID = $(this).attr("ActivityTypeID");
    $(".pageloader").addClass("showloader");
    var FeedChannelID = $("#user_FeedChannelID").val();
/*var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");*///page
if (FeedChannelID == "" || FeedChannelID == undefined || FeedChannelID == null) {
FeedChannelID = $(this).attr("FeedChannelID");
}
$('#gravine_browser').modal("open");
$(".pageloader").addClass("showloader");
$("iframe[name=gravine_browser]").attr("src", "/workplace/EventSinglePage?FeedChannelID=" + FeedChannelID + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID + "&ActivityID=" + ActivityID + "&PageFrom=iframe&backpage=" + window.location.href);
$("body").css("overflow", "hidden");
document.getElementById('gravine_browser_iframe').onload = function () {
setTimeout(function () {
$(".pageloader").removeClass("showloader");
$("iframe[name=gravine_browser]").contents().find("#BackToHome").removeClass("d-none");
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#BackToHome");
$(backtohomefromiframe).click(function () {
$("body").css("overflow", "scroll");
$("#gravine_browser_iframe").html("");
$(".pageloader").removeClass("showloader");
$('#gravine_browser').modal("close");
});
}, 5000);
}
});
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

function Get_Feed_FileObjectPathStory(FeedID, ObjectID, ActivityID) {
if ($scope.Stories_Images == undefined) {
$scope.Stories_Images = [];
}
var obj1 = "";
$.ajax({
type: "GET",
url: "/workplace/Get_Feed_FileObjectPathJson?FeedID=" + FeedID + "&ObjectID=" + ObjectID + "&ActivityID=" + ActivityID,
data: {},
async: false,
success: function (response) {
obj1 = response;
if (obj1.length > 0) {
var index = $scope.Stories_Images.findIndex(x => x.ObjectID == obj1[0].ObjectID);
if (index == -1) {
if ($scope.Stories_Images.length == 0) {
$scope.Stories_Images = obj1;
}
else {
$scope.Stories_Images = $scope.Stories_Images.concat(obj1)
}
}
}
}
});
return obj1;
}
function Get_Feed_FileObjectPathJson(FeedID, ObjectID, ActivityID) {
$http.get("/workplace/Get_Feed_FileObjectPathJson?FeedID=" + FeedID + "&ObjectID=" + ObjectID + "&ActivityID=" + ActivityID).then(function mySuccess(response) {
$scope.GetAllActivitiesObject = response.data;
});
}
$(document).on("click", ".GetAllReactions", function (e) {
var FeedID = $(this).attr("FeedID");
var feedchannelid = $(this).attr("feedchannelid");
var ActivityTypeID = $(this).attr("ActivityTypeID");
var OptionID = $(this).attr("OptionID");
GetAllPollOptionReactionJson(feedchannelid, FeedID, ActivityTypeID, OptionID);
e.stopImmediatePropagation();
})
function GetAllPollOptionReactionJson(FeedChannelID, FeedID, ActivityTypeID, OptionID) {
$http.get("/workplace/GetAllPollOptionReactionJson?FeedChannelID=" + FeedChannelID + "&FeedID=" + FeedID + "&ActivityTypeID=" + ActivityTypeID + "&OptionID=" + OptionID).then(function mySuccess(response) {
if (OptionID == "-1") {
$scope.GetAllActivityPollOptionReactions = response.data;
}
else {
$scope.GetAllPollOptionReaction = response.data;
}
})
}

$(document).on("click", ".GetAllBroadCastList", function (e) {
    GetAllCustomListRecIndex("0");
SearchFriendsPartial("", "0", "1");
e.stopImmediatePropagation();
});
$("#forwardFeedmessage").scroll(function (e) {
if ($("#forwardFeedmessage").hasClass("open")) {
var windowheight = $("#forwardFeedmessage").height();
var searchfriends = $("#forwardFeedmessage").attr("SearchType");
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $("#forwardFeedmessage").scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageNo = $("#forwardFeedmessage").find(".Forwardtofriends").last().attr("PageNo");
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
SearchFriendsPartial("", "0", "1", PageNo, "20");
}
}
}
})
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
}
}
});
    $(document).on("keyup", "#SearchFriend, #SearchFriendsForChat, #SearchFriendBroad, #SearchSuggestedBroadCast", function () {
        var SearchString = $(this).val();
        if (SearchString && SearchString.length>5) {
            SearchFriendsPartial(SearchString, "0", "0", "1", "20");
        }
    })
//    $("#SearchFriend, #SearchFriendsForChat, #SearchFriendBroad, #SearchSuggestedBroadCast,#SearchLinkedFeedChannel").keyup(function () {
//var SearchString = $(this).val();
//if (SearchString == "") {
//SearchFriendsPartial(SearchString, "0", "0", "1", "20");
//}
//});
$(document).on("click", ".ClearCohostFilter", function () {
$(this).next().find("input").val("");
SearchFriendsPartial("", "0", "0", "1", "20");
})

$(document).on("click", ".SearchForwardFriends", function () {
var SearchString = $("#SearchFriendsForChat").val();
SearchFriendsPartial(SearchString, "0", "0", "1", "20");
});

$("#messages_broadcasting_new").scroll(function (e) {
if ($("#messages_broadcasting_new").hasClass("open")) {
var windowheight = $("#messages_broadcasting_new").height();
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $("#messages_broadcasting_new").scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageNo = $("#messages_broadcasting_new").find(".BroadCastFriends").last().attr("PageNo");
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
SearchFriendsPartial("", "0", "1", PageNo, "20");
}
} 
}
});
$("#CoHostsFriends").scroll(function (e) {
if ($("#CoHostsFriends").hasClass("open")) {
var windowheight = $("#CoHostsFriends").height();
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $("#CoHostsFriends").scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageNo = $("#CoHostsFriends").find(".Forwardtofriends").last().attr("PageNo");
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
SearchFriendsPartial("", "0", "1", PageNo, "20");
}
} 
}
});
$(document).on("click", ".InviteSpecificFriends", function (e) {
var ActivityID = $(this).attr("ActivityID");
var FeedID = $(this).attr("FeedID");
var ActivityTypeID = $(this).attr("ActivityTypeID");
var ActivityImagePath = $(this).attr("ActivityImagePath");
$(".SendStatusCohost").html("Friends to invite...");
$("#SetCohosts").attr("SelectAction", "SelectInviteFriends");
$("#SetCohosts").attr("ActivityID", ActivityID);
$("#SetCohosts").attr("FeedID", FeedID);
$("#SetCohosts").attr("ActivityImagePath", ActivityImagePath);
if (ActivityTypeID == "1") {
$scope.ActivityVoterMessage = "Voters for option name for polls";
}
else {
$scope.ActivityVoterMessage = "Responses for option name for others";
}
SearchFriendsPartial("", "0", "1", "1", "50");
e.stopImmediatePropagation();
});
$(document).on("click", ".EditEvent", function (e) {
var FeedID = $(this).attr("FeedID");
var ActivityID = $(this).attr("ActivityID");
var FeedChannelID = $(this).attr("FeedChannelID");
var ActivityTypeID = $(this).attr("ActivityTypeID");
$.ajax({
type: "GET",
url: "/workplace/GetAllActivities",
data: { FeedChannelID: FeedChannelID, FeedID: FeedID, ActivityTypeID: ActivityTypeID },
async: false,
success: function (response) {
if (response.length > 0) {
if (response[0].ActivityTypeID == "2" || response[0].ActivityTypeID == "4") {
CreateEventPartial();
$("#CreateEvent").attr("ActivityID", ActivityID);
$("#CreateEvent").attr("ActivityTypeID", ActivityTypeID);
$("#CreateEvent").attr("FeedChannelID", FeedChannelID);
$("#CreateEvent").html("Save");
$("#event_create_tab_create_now").modal("open");
$("#EventImage").attr("src", response[0].ActivityImagePath);
var FileName = response[0].ActivityImagePath.split("/");
FileName = FileName[FileName.length - 1];
$("#EventImage").attr("FileName", FileName);
$("#Attendees").val(response[0].Attendees);
$("#EventName").val(response[0].ActivityDetails);
$("#EventDescription").val(response[0].ActivityDescription);
var ScheduleDateTime = GetDateAndTime(response[0].ScheduleDateTimeFormat1, response[0].EventWeekName, "Date");
$("#EventStartDate").val(ScheduleDateTime);
var EventStartTime = GetDateAndTime(response[0].ScheduleDateTimeFormat1, response[0].EventWeekName, "Time");
$("#EventStartTime").val(EventStartTime);
var EventEndDate = GetDateAndTime(response[0].ExpiryDateTimeFormat1, response[0].EventEndWeekName, "Date");
$("#EventEndDate").val(EventEndDate);
var EventEndTime = GetDateAndTime(response[0].ExpiryDateTimeFormat1, response[0].EventEndWeekName, "Time");
$("#EventEndTime").val(EventEndTime);
$("#EventLocation").val(response[0]._crm_FeedLocation.Place);
$("#LocationAutoComplete").attr("Latitude", response[0]._crm_FeedLocation.Latitude);
$("#LocationAutoComplete").attr("Longitude", response[0]._crm_FeedLocation.Longitude);
$("#LocationAutoComplete").val(response[0]._crm_FeedLocation.Place);
if (response[0].GuestCanInviteFriends == 1) {
$("#GuestCanInvite").prop("checked", true);
}
var Cohosts = "";
var HostFeedChannelID = "";
$.each(response[0]._EventCo_Hosts, function (i) {
if (Cohosts == "") {
HostFeedChannelID = response[0]._EventCo_Hosts[i].FeedChannelID;
Cohosts = response[0]._EventCo_Hosts[i].FeedChannelTitle;
}
else {
HostFeedChannelID = HostFeedChannelID + "," + response[0]._EventCo_Hosts[i].FeedChannelID;
Cohosts = Cohosts + "," + response[0]._EventCo_Hosts[i].FeedChannelTitle;
}
});
$(".SelectedCoHosts").attr("FeedChannelID", HostFeedChannelID);
$(".SelectedCoHosts").val(Cohosts);
}
else if (response[0].ActivityTypeID == "1") {
CreatePollPartial();
$(".CreatePollHeader").html("Update Poll");
$("#CreatePoll").attr("ActivityID", ActivityID);
$("#CreatePoll").attr("ActivityTypeID", ActivityTypeID);
$("#CreatePoll").attr("FeedChannelID", FeedChannelID);
$("#CreatePoll").html("Save");
$("#event_create_tab_create_poll").modal("open");
$("#PollImages").attr("src", response[0].ActivityImagePath);
var FileName = response[0].ActivityImagePath.split("/");
FileName = FileName[FileName.length - 1];
$("#PollImages").attr("FileName", FileName);
$("#Attendees").val(response[0].Attendees);
$("#ActivityDetails").val(response[0].ActivityDetails);
$("#ActivityDescription").val(response[0].ActivityDescription);
$("#ActivityQuestion").val(response[0].ActivityQuestion);
var ScheduleDateTime = GetDateAndTime(response[0].ScheduleDateTimeFormat1, response[0].EventWeekName, "Date");
$("#ActivityStartDate").val(ScheduleDateTime);
var EventStartTime = GetDateAndTime(response[0].ScheduleDateTimeFormat1, response[0].EventWeekName, "Time");
$("#ActivityStartTime").val(EventStartTime);
var EventEndDate = GetDateAndTime(response[0].ExpiryDateTimeFormat1, response[0].EventEndWeekName, "Date");
$("#ActivityEndDate").val(EventEndDate);
var EventEndTime = GetDateAndTime(response[0].ExpiryDateTimeFormat1, response[0].EventEndWeekName, "Time");
$("#ActivityEndTime").val(EventEndTime);
$("#ActivityCurrency").val(response[0].Currency);
if (response[0].PaidActivity == "True") {
$("#PaidPoll").prop("checked", true);
}
if (response[0].AddOptionbyOthers == "True") {
$("#AllowPeopleOption").prop("checked", true);
}
if (response[0].AllowMultipleAnswers == "True") {
$("#AllowMembers").prop("checked", true);
}
$("#ActivityAmount").val(response[0].ParticipationAmount);
if (response[0]._PollOptions.length > 0) {
$(".PollOption").remove();
$.each(response[0]._PollOptions, function (i) {
$("#AddPollOption").parent().parent().before(" <div class='d-flex alignv paddingleft5px mb12'>" +
" <div class='border1pxf1 brds5px d-flex alignvpadding5px fg1'>" +
" <input type='text' placeholder='Option " + response[0]._PollOptions[i].OptionID + "' value='" + response[0]._PollOptions[i].OptionText + "' class='border_none shadow_none padding12pxlr-im fg1 mb0-im PollsOption'>" +
"</div>" +
" <a href='#!' optionid=" + response[0]._PollOptions[i].OptionID + " class='f18px c_light_black ml5px linkactive DeleteOption'><i class='material-icons vam'>close</i></a>" +
"</div>");
});
}
}
SearchFriendsPartial("", "0", "0", "1", "20");
}
}
})
e.stopImmediatePropagation();
});
$(document).on("click", ".GetAllActivities", function () {
GetAllEventResponse("0", "0", "1", "3", 1, 0, 0);//invitationrespond
GetAllEventResponse("0", "0", "1", "3", -1, 0, 0);//pendinginvitation
GetAllEventResponse("0", "0", "1", "3", 2, 0, 0);//activityattending
GetAllEventResponse("0", "0", "1", "3", 0, 1, 0);//activitybylogin
GetAllEventResponse("0", "0", "1", "3", 0, 0, 0);//activityhosting
});
$(document).on("click", ".GetAllEventsActivity", function () {
var IsResponded = $(this).attr("IsResponded");
var IsActivityByLoginID = $(this).attr("IsActivityByLoginID");
var IsCohost = $(this).attr("IsCohost");
var Section = $(this).attr("Section");
$("#EventSection").html(Section);
var PageNo = "1";
var PageSize = "10";
GetAllEventResponse("0", "0", PageNo, PageSize, IsResponded, IsActivityByLoginID, IsCohost, "");
})
function GetAllEventResponse(FeedChannelID, ActivityTypeID, PageNo, PageSize, IsResponded, IsActivityByLoginID, IsCohost, FromDatetime, ToDateTime, PastActivitiesOnly, SearchString) {
if (IsResponded == null) {
IsResponded = 0;
}
if (SearchString == null) {
SearchString = "";
}
if (PastActivitiesOnly == null) {
PastActivitiesOnly = 0;
}
if (FromDatetime == null) {
FromDatetime = "1900-01-01";
}
if (ToDateTime == null) {
ToDateTime = "2200-01-01";
}
if (IsActivityByLoginID == null) {
IsActivityByLoginID = 0
}
if (IsCohost == null) {
IsCohost = 0
}
$.ajax({
type: "GET",
url: "/workplace/GetAllEventResponse?SearchString=" + SearchString + "&FeedChannelID=" + FeedChannelID + "&FromDatetime=" + FromDatetime + "&ToDateTime=" + ToDateTime + "&FeedID=0&ActivityTypeID=" + ActivityTypeID + "&Password=&PageNo=" + PageNo + "&PageSize=" + PageSize + "&IsResponded=" + IsResponded + "&IsActivityByLoginID=" + IsActivityByLoginID + "&IsCohost=" + IsCohost + "&PastActivitiesOnly=" + PastActivitiesOnly,
success: function (response) {
refreshsuggested = 0;
$("#eventlist_ondate").attr("ActivityTypeID", ActivityTypeID);
$(".pageloader").removeClass("showloader");
if (PageSize == "3") {
if (IsResponded == 1 && IsActivityByLoginID == 0 && IsCohost == 0) {

$("#InvitationRespond").html(response);
}
else if (IsResponded == 2 && IsActivityByLoginID == 0 && IsCohost == 0) {

$("#ActivityAttending").html(response);
}
else if (IsResponded == 0 && IsActivityByLoginID == 1 && IsCohost == 0) {

$("#ActivityByLogin").html(response);
}
else if (IsResponded == 0 && IsActivityByLoginID == 0 && IsCohost == 0) {

$("#ActivityHosting").html(response);
}
else if (IsResponded == -1 && IsActivityByLoginID == 0 && IsCohost == 0) {

$("#PendingInvitations").html(response);
}
}
else {
if (PageNo == "1") {
$("#EventsByCalendar").html(response);
$("#AllEventActivity").html(response);
}
else {
$("#EventsByCalendar").append(response);
$("#AllEventActivity").append(response);
}
}
}
});
}
function GetDateAndTime(Value, WeekName, Type) {
Value = Value.replace(WeekName, "").replace(/,/g, "").trim();
Value = Value.split(" ");
//22-08-2020 09:00:00
//0: "8/15/2020"
//1: "8:30:00"
//2: "AM"
if (Type == "Date") {
var index = full_month.findIndex(x => x == Value[0]);
var monthname = month[index];
Value = monthname + " " + Value[1] + ", " + Value[2];
}
else {
 Value = Value[3] + " " + Value[4];
}
return Value;
}



$(document).on("click", "#CreateEvent", function (e) {
    var ActivityTypeID = $(this).attr("ActivityTypeID");
    var ActivityImagePath = "";
    var ActivityDescription = $("#EventDescription").val();
    var ActivityDetails = $("#EventName").val();
    var AllowMembers = "0";
    var AllowPeopleOption = "0";
    var PaidPoll = "0";
    var ActivityCurrency = "";
    var ActivityAmount = "";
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
    ActivityStartDate = ActivityStartDate + " " + ActivityStartTime;
    var ActivityEndDate = $("#EventEndDate").val();
    var ActivityEndTime = $("#EventEndTime").val();
    ActivityEndDate = ActivityEndDate.replace(",", "");
    ActivityEndDate = ActivityEndDate.split(" ");
    var index = jQuery.inArray(ActivityEndDate[0].trim(), month);
    if (index + 1 < 10) {
        index = "0" + (index + 1);
    }
    ActivityEndDate = ActivityEndDate[2] + "-" + index + "-" + ActivityEndDate[1]
    ActivityEndDate = ActivityEndDate + " " + ActivityEndTime;
    var FeedChannelID = $(this).attr("FeedChannelID");
    var Latitude = $("#LocationAutoComplete").attr("Latitude");
    if (Latitude == undefined) {
        Latitude = "0.00";
    }
    var Longitude = $("#LocationAutoComplete").attr("Longitude");
    if (Longitude == undefined) {
        Longitude = "0.00";
    }
    var Place = $("#LocationAutoComplete").attr("Address");
    var GuestCanInvite = "";
    var LoginFeedChannelID = $("#user_FeedChannelID").val();
    if ($("#GuestCanInvite").prop("checked") == true) {
        GuestCanInvite = 1;
    }
    else {
        GuestCanInvite = 0;
    }
    var CohostsFeedChannelID = $(".SelectedCoHosts").attr("FeedChannelID");
    if (CohostsFeedChannelID == undefined) {
        CohostsFeedChannelID = LoginFeedChannelID;
    }
    else {
        CohostsFeedChannelID = LoginFeedChannelID + "," + CohostsFeedChannelID;
    }
    var Attendees = $("#Attendees").val();
    var activityID = $(this).attr("ActivityID");
    if (activityID == undefined) {
        activityID = "0";
    }
    if (ActivityTypeID == "1") {
        Place = "";
        Latitude = "";
        Longitude = "";
        GuestCanInvite = "0";
        CohostsFeedChannelID = LoginFeedChannelID;
        Attendees = "0";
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
    var EventPassword = $("#EventPassword").val();
    var FeedVisibilityID = "";
    if (LoginFeedChannelID == FeedChannelID) {
        if (Attendees == "0") {
            FeedVisibilityID = "3";
        }
        else {
            FeedVisibilityID = "6";
        }
    }
    else {
        FeedVisibilityID = "4";
    }
    if (ActivityTypeID == "4" && EventPassword.trim() == "") {
        M.toast({ html: "Please enter password for private event." }, 1000);
        return false;
    }
    CohostsFeedChannelID = CohostsFeedChannelID.split(",");
    CohostsFeedChannelID = CohostsFeedChannelID.filter(function (elem, index, self) {
        return index === self.indexOf(elem);
    });
    CohostsFeedChannelID = CohostsFeedChannelID.join(",");
    insert_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidPoll, ActivityCurrency, ActivityAmount,
        ActivityStartDate, ActivityEndDate, AllowPeopleOption, AllowMembers, FeedVisibilityID, "", "", "", "", "", Place, Latitude, Longitude, "",
        GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost, PostToBeApprovedByAdmin, EventPassword, "0", "New");
    SelectedCohosts = [];
    e.stopImmediatePropagation();
});
$(document).on("change", "#fileUploadRoom", function () {
    var path = [];
    var name = [];
    resizePhotos(this).then((response) => {
        for (var i = 0; i < $("#fileUploadRoom").get(0).files.length; ++i) {
            path.push(URL.createObjectURL($("#fileUploadRoom").get(0).files[i]));
            $("#fileUploadRoomImg").attr("src", path[i]);
        }
    });
});
$scope.CreateRoom = function () {
  
    var FeedChannelID = $("#user_FeedChannelID").val();
    var ActivityTypeID = "4";
    var ActivityDescription = "";
    var ActivityDetails=$scope.main_model.RoomsTitle;
    var PaidPoll = 0;
    var AllowMembers = "0";
    var AllowPeopleOption = $(".AllowedMembersRoom:checked").attr("JoinPeople");
    if (AllowPeopleOption == "All") {
        AllowPeopleOption = "1";
    }
    else {
        AllowPeopleOption = 0;
    }
    var PaidPoll = "0";
    var ActivityCurrency = "";
    var ActivityAmount = "";
    var ActivityStartDate = $scope.main_model.RoomStartDate;

    ActivityStartDate = ActivityStartDate.replace(",", "");
    ActivityStartDate = ActivityStartDate.split(" ");
    var index = jQuery.inArray(ActivityStartDate[0].trim(), month);
    if (index + 1 < 10) {
        index = "0" + (index + 1);
    }
    ActivityStartDate = ActivityStartDate[2] + "-" + index + "-" + ActivityStartDate[1];
    var ActivityStartTime = $scope.main_model.RoomStartTime;
    ActivityStartDate = ActivityStartDate + " " + ActivityStartTime;
    var ActivityEndDate = "";
    var FeedVisibilityID = "6";
    var Place = $scope.LoginInfo.loginInfo[0].Address;
    var Latitude = $scope.LoginInfo.loginInfo[0].Latitude;
    var Longitude = $scope.LoginInfo.loginInfo[0].Longitude;
    var GuestCanInvite = "0";
    var CohostsFeedChannelID = FeedChannelID;
    var SelectedUsers = $filter('filter')($scope.LoginUserPeopleFollowing.table2, { chkstatus: true });
    $.each(SelectedUsers, function (i) {       
            CohostsFeedChannelID = CohostsFeedChannelID + "," + SelectedUsers[i].feedchannel_id;
        
    });
    CohostsFeedChannelID = CohostsFeedChannelID.split(",");
    CohostsFeedChannelID = CohostsFeedChannelID.filter(function (elem, index, self) {
        return index === self.indexOf(elem);
    });
    CohostsFeedChannelID = CohostsFeedChannelID.join(",");
    var Attendees = "0";
    var activityID = 0;
    TicketLink = "";
    var OnlyAdminCanPost = "0";
    var PostToBeApprovedByAdmin = "1";
    var EventPassword = "";
    var RoomDetail=insert_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidPoll, ActivityCurrency, ActivityAmount,
    ActivityStartDate, ActivityEndDate, AllowPeopleOption, AllowMembers, FeedVisibilityID, "", "", "", "", "", Place, Latitude, Longitude, "",
    GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost, PostToBeApprovedByAdmin, EventPassword, "0", "New");
    var fileUpload = $("#fileUploadRoom").get(0);
    var files = [];
    if (fileUpload) {
        files = fileUpload.files;
    }
     
    if (files.length ==0) {
        var FeedID = RoomDetail.split("-")[0];
        var ActivityID = RoomDetail.split("-")[0];
        var url = $scope.LoginInfo.loginInfo[0].image;
        var FeedObjectTypeID = "32";
        crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", "0.0", "", "0.0", "0");

        $.ajax({
            type: "GET",
            url: "/workplace/UpdatePollImageActivityTypeID",
            data: { FeedObjectTypeID: FeedObjectTypeID, ActivityImagePath: url.replace("https://cdn.grapevine.work/grapevine.work", ""), ActivityID: ActivityID, FeedID: FeedID },
            async: false,
            success: function (response) {
                
            }
        });
    }
    M.toast({ html: "Room Created." }, 1000);
    $scope.GetHomePageShortsRooms("Rooms");
    
}
function ContinueWithDuplicateEvent() {
return new Promise((resolve) => {
$(document).on("click", ".CreateDuplicateEventPassWord", function () {
resolve(true);
});
$(document).on("click", ".CancelDuplicateEventPassWord", function () {
$("#DuplicateEventPasswordinput").val("");
$("#DuplicateEventPassword").modal("close");
resolve(false);
});
$("#DuplicateEventPassword").modal("open");
});
}

$(document).on("click", ".CreateDuplicateEvent", function () {
var LoginFeedChannelID = $("#user_FeedChannelID").val();
var SingleEvent = $scope.GetAllActivitiesOnActivityID[0];
var FeedChannelID = SingleEvent.FeedChannelID;
var ActivityTypeID = SingleEvent.ActivityTypeID;
var ActivityDescription = SingleEvent.ActivityDescription + " (Duplicate)";
var ActivityDetails = SingleEvent.ActivityDetails;
var PaidPoll = SingleEvent.PaidActivity;
if (PaidPoll == "False") {
PaidPoll = "0";
}
else {
PaidPoll = "1";
}
var ActivityCurrency = SingleEvent.Currency;
var ActivityAmount = SingleEvent.ParticipationAmount;
var ActivityStartDate = SingleEvent.ScheduleDateTimeFormat;
ActivityStartDate = ActivityStartDate.split(" ");
var date = ActivityStartDate[0];
date = date.split("/");
var month = date[0];
if (parseInt(month) < 10) {
month = "0" + month;
}
date = date[2] + "-" + month + "-" + date[1];
var time = ActivityStartDate[1];
ActivityStartDate = date + " " + time;
//8/22/2020 11:00:00 AM
//8/22/2020 9:00:00 AM
//2020-08-22 09:00:00
var ActivityEndDate = SingleEvent.ExpiryDateTimeFormat;
ActivityEndDate = ActivityEndDate.split(" ");
date = ActivityEndDate[0];
date = date.split("/");
month = date[0];
if (parseInt(month) < 10) {
month = "0" + month;
}
date = date[2] + "-" + month + "-" + date[1];
time = ActivityEndDate[1];
ActivityEndDate = date + " " + time;
var AllowPeopleOption = SingleEvent.AllowMultipleAnswers;
if (AllowPeopleOption == "False") {
AllowPeopleOption = "0";
}
else {
AllowPeopleOption = "1";
}
var AllowMembers = SingleEvent.AddOptionbyOthers;
if (AllowMembers == "False") {
AllowMembers = "0";
}
else {
AllowMembers = "1";
}
var FeedVisibilityID = "";
if (LoginFeedChannelID == FeedChannelID) {
if (Attendees == "0") {
FeedVisibilityID = "3";
}
else {
FeedVisibilityID = "6";
}
}
else {
FeedVisibilityID = "4";
}
var Place = SingleEvent._crm_FeedLocation.Place;
var Latitude = SingleEvent._crm_FeedLocation.Latitude;
var Longitude = SingleEvent._crm_FeedLocation.Longitude;
var GuestCanInvite = SingleEvent.GuestCanInviteFriends;
var CohostsFeedChannelID = "";
$.each(SingleEvent._EventCo_Hosts, function (i) {
if (CohostsFeedChannelID == "") {
CohostsFeedChannelID = SingleEvent._EventCo_Hosts[i].FeedChannelID;
}
else {
CohostsFeedChannelID = CohostsFeedChannelID + "," + SingleEvent._EventCo_Hosts[i].FeedChannelID;
}
});
CohostsFeedChannelID = CohostsFeedChannelID.split(",");
CohostsFeedChannelID = CohostsFeedChannelID.filter(function (elem, index, self) {
return index === self.indexOf(elem);
});
CohostsFeedChannelID = CohostsFeedChannelID.join(",");
var Attendees = SingleEvent.Attendees;
var activityID = "0";
var TicketLink = SingleEvent.TicketLink;
var OnlyAdminCanPost = SingleEvent.OnlyAdminCanPostToWall;
var PostToBeApprovedByAdmin = SingleEvent.PostToBeApprovedByAdmin;
var EventPassword = "";
ContinueWithDuplicateEvent().then((response) => {
if (response) {
EventPassword = $("#DuplicateEventPasswordinput").val();
insert_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidPoll, ActivityCurrency, ActivityAmount, ActivityStartDate,
ActivityEndDate, AllowPeopleOption, AllowMembers, FeedVisibilityID, "", "", "", "", "",
Place, Latitude, Longitude, "", GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost,
PostToBeApprovedByAdmin, EventPassword, "0", "Duplicate");
}
})
});

    
function insert_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidActivity, Currency, ParticipationAmount,
ScheduleDateTime, ExpiryDateTime, AllowMultipleAnswers, AddOptionbyOthers, FeedVisibilityID, VisibilityExceptFriendList,
VisibilitySpecificFriendList, CustomFriendListID, ObjectSourceID, MemberContactID, Place, Latitude, Longitude,
ActivityQuestion, GuestCanInvite, CohostsFeedChannelID, Attendees, activityID, TicketLink, OnlyAdminCanPost,
    PostToBeApprovedByAdmin, EventPassword, CoHostOption, EventTypeToCreate, OnlineDeliveryMethod, ActivityCategoryID) {
    var FeedID = "";
    var ActivityID = "";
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
            ScheduleDateTime: ScheduleDateTime.trim(),
            ExpiryDateTime: ExpiryDateTime.trim(),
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
            IsPosted: "1",
            EventPassword: EventPassword,
            CoHostOption: CoHostOption, FeedID: "0", OnlineDeliveryMethod: OnlineDeliveryMethod,
            ActivityCategoryID: ActivityCategoryID
        },
        async: false,
        success: function (response) {
          
            $("#CreateEvent").removeAttr("ActivityID");
            response = response.split("-");
            FeedID = response[0];
            ActivityID = response[1];
            var LocalityID = GetLocalityID(Place);
            var PlaceID = GetPlaceID(Latitude, Longitude);
            var PlaceName = $("#LocationAutoComplete").val();
            if (OnlineDeliveryMethod != "" && OnlineDeliveryMethod != null && OnlineDeliveryMethod != undefined) {
                return false;
            }
            Insert_FeedLocation(FeedID, Place, Latitude, Longitude, LocalityID, PlaceID, "0", PlaceName);
            
   

            if (ActivityTypeID != "2" && ActivityTypeID != "4" && ActivityTypeID == "10" && ActivityTypeID == "11") {
                $(".PollsOption").each(function (i) {
                    crm_insert_Feed_Activity_Option(FeedChannelID, ActivityID, i + 1, $(this).val(), "Add");
                });
            }
            if (EventTypeToCreate == "New") {
                if (ActivityTypeID == "1") {
                    UploadActivityFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID);
                }
                else if (ActivityTypeID == "2" || ActivityTypeID == "4"
                || ActivityTypeID == "5" || ActivityTypeID == "6"
                || ActivityTypeID == "7" || ActivityTypeID == "8"
                || ActivityTypeID == "10" || ActivityTypeID == "11") {
                    UploadActivityEventFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID, ActivityTypeID,CohostsFeedChannelID,ActivityDetails,ScheduleDateTime);
                }
            }
            else {
                var SingleEvent = $scope.GetAllActivitiesOnActivityID[0];
                var FeedObjectFilePath = SingleEvent.ActivityImagePath;
                var NewFeedID = FeedID;
                var OldFeedID = SingleEvent.FeedID;
                var FeedObjectTypeID = "";
                if (ActivityTypeID == "1") {
                    FeedObjectTypeID = "17";
                }
                else if (ActivityTypeID == "2") {
                    FeedObjectTypeID = "18";
                }
                if (ActivityTypeID == "4") {
                    FeedObjectTypeID = "32";

                }
                else if (ActivityTypeID == "5") {
                    FeedObjectTypeID = "33";
                }
                else if (ActivityTypeID == "6") {
                    FeedObjectTypeID = "34";
                }
                else if (ActivityTypeID == "7") {
                    FeedObjectTypeID = "35";
                }
                else if (ActivityTypeID == "8") {
                    FeedObjectTypeID = "38";
                }
                CopyImageFromOneFolderToSecond(FeedObjectFilePath.replace("https://cdn.grapevine.work/grapevine.work", ""), NewFeedID, OldFeedID, FeedObjectTypeID, ActivityID);
                UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
                GetAllActivitiesOnActivityID(FeedID, FeedChannelID, ActivityTypeID, ActivityID);
                Get_Feed_FileObjectPathJson("0", "0", ActivityID);
            }
            $("#event_create_tab_create_poll").modal("close");
        }
    });
    return FeedID + "-" + ActivityID;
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

function UploadActivityEventFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID, ActivityTypeID, CohostsFeedChannelID, ActivityDetails, ScheduleDateTime) {
    if (window.FormData !== undefined) {
        var extn = [];
        var FeedObjectTypeID = "";
        if (ActivityTypeID == "1") {
            FeedObjectTypeID = "17";
        }
        else if (ActivityTypeID == "2") {
            FeedObjectTypeID = "18";
        }
        if (ActivityTypeID == "4") {
            FeedObjectTypeID = "32";
        }
        else if (ActivityTypeID == "5") {
            FeedObjectTypeID = "33";
        }
        else if (ActivityTypeID == "6") {
            FeedObjectTypeID = "34";
        }
        else if (ActivityTypeID == "7") {
            FeedObjectTypeID = "35";
        }
        else if (ActivityTypeID == "8") {
            FeedObjectTypeID = "38";
        }
        else if (ActivityTypeID == "10") {
            FeedObjectTypeID = "105";
        }
        else if (ActivityTypeID == "11") {
            FeedObjectTypeID = "57";
        }
        var fileUpload = $("#EventFiles").get(0);
        var files = [];
        if (fileUpload) {
            files = fileUpload.files;
        }
        else {
            fileUpload = $("#fileUploadRoom").get(0);
            if (fileUpload) {
                files = fileUpload.files;
            }
        }
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
            extn.push(files[i].name.split(".")[1]);
        }
        if (files.length > 0) {
            if ($("#EventImage").attr("FileName") != files[0].name) {
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID1 = response[i].FeedObjectTypeID;
                            FeedObjectTypeID1 = extn[i];
                            if (extn == "jpg" || extn == "jpeg" || extn == "png") {
                                FeedObjectTypeID1 = "31";
                            }
                            else if (extn == "mp4" || extn == "mkv" || extn == "gif" || extn == "3gp" || extn == "wmv" || extn == "webm" || exten == "m4v") {
                                FeedObjectTypeID1 = "31";
                            }
                            else if (extn == "xlsx" || extn == "xls" || extn == "doc" || extn == "docx" || extn == "ppt" || extn == "pptx" || extn == "txt" || extn == "pdf") {
                                FeedObjectTypeID1 = "10";

                            }
                            else if (extn == "mp3" || exten == "m4a") {
                                FeedObjectTypeID1 = "13";
                            }
                            if (ActivityTypeID == "4") {
                                var LoginName = $("#user_name").val();
                                var Message = "You are invited to join the meeting in Room " + ActivityDetails + " by " + LoginName + ". Join the meeting at " + ScheduleDateTime + "!" + url;
                                var LoginFeedChannelID = $("#user_FeedChannelID").val();
                                var Signal = "!500.MEET." + LoginFeedChannelID + ".ms." + FeedID;
                                var NotifToFeedChannel = CohostsFeedChannelID.split(",");
                                $.each(NotifToFeedChannel, function (i) {
                                    if (NotifToFeedChannel[i] != LoginFeedChannelID) {

                                        SendMessageNotification(LoginFeedChannelID, NotifToFeedChannel[i], Message, Signal.replace("!", "#"), FeedID, "0", url, ActivityDetails)

                                    }
                                });

                            }
                            crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, ObjectSourceID, "0.0", "0");
                            UpdateCrmFeedObjectTypeID(FeedObjectTypeID1, FeedID);
                            $.ajax({
                                type: "GET",
                                url: "/workplace/UpdatePollImageActivityTypeID",
                                data: { FeedObjectTypeID: FeedObjectTypeID, ActivityImagePath: url.replace("https://cdn.grapevine.work/grapevine.work", ""), ActivityID: ActivityID, FeedID: FeedID },
                                async: false,
                                success: function () {
                                }
                            })
                        });
                        InsertFeelings(FeedID, "");
                        $("#event_create_tab_create_now").modal("close");
                    }
                });
            }
            else {
                $("#event_create_tab_create_now").modal("close");
                GetAllActivitiesOnActivityID(FeedID, FeedChannelID, "2", ActivityID);
                Get_Feed_FileObjectPathJson("0", "0", ActivityID);
            }
        } else {
            $.ajax({
                type: "GET",
                url: "/workplace/UpdatePollImageActivityTypeID",
                data: { FeedObjectTypeID: FeedObjectTypeID, ActivityImagePath: "", ActivityID: ActivityID, FeedID: FeedID },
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

function UploadActivityFiles(FeedID, FeedChannelID, ObjectSourceID, MemberContactID, ActivityID, ActivityTypeID) {
if (window.FormData !== undefined) {
var extn = [];
var fileUpload = $("#PollobjectFile").get(0);
var files = fileUpload.files;
var fileData = new FormData();
for (var i = 0; i < files.length; i++) {
fileData.append(files[i].name, files[i]);
extn.push(files[i].name.split(".")[1]);
}
if (files.length > 0) {
if ($("#PollImages").attr("FileName") != files[0].name) {
$.ajax({
cache: false,
type: "POST",
url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
data: fileData,
processData: false,
contentType: false,
complete: function (response) {
response = JSON.parse(response.responseText);
$.each(response, function (i) {
url = response[i].FileUrl;
var ImageFileLength = response[i].ImageFileLength;
var FeedObjectTypeID1 = response[i].FeedObjectTypeID;
FeedObjectTypeID1 = extn[i];
if (extn == "jpg" || extn == "jpeg" || extn == "png") {
FeedObjectTypeID1 = "31";
}
else if (extn == "mp4" || extn == "mkv" || extn == "gif" || extn == "3gp" || extn == "wmv" || extn == "webm" || exten == "m4v") {
FeedObjectTypeID1 = "31";
}
else if (extn == "xlsx" || extn == "xls" || extn == "doc" || extn == "docx" || extn == "ppt" || extn == "pptx" || extn == "txt" || extn == "pdf") {
FeedObjectTypeID1 = "10";
}
else if (extn == "mp3" || exten == "m4a") {
FeedObjectTypeID1 = "13";
}
crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, ObjectSourceID, "0.0", "0");
UpdateCrmFeedObjectTypeID(FeedObjectTypeID1, FeedID);
$.ajax({
type: "GET",
url: "/workplace/UpdatePollImageActivityTypeID",
data: { FeedObjectTypeID: "17", ActivityImagePath: url.replace("https://cdn.grapevine.work/grapevine.work", ""), ActivityID: ActivityID, FeedID: FeedID },
async: false,
success: function () {
}
})
});
InsertFeelings(FeedID, "");
$("#event_create_tab_create_poll").modal("close");
}
});
}
else {
$("#event_create_tab_create_poll").modal("close");
GetAllActivitiesOnActivityID(FeedID, FeedChannelID, "`1", ActivityID);
Get_Feed_FileObjectPathJson("0", "0", ActivityID);
}
}
else {
$.ajax({
type: "GET",
url: "/workplace/UpdatePollImageActivityTypeID",
data: { FeedObjectTypeID: "17", ActivityImagePath: "", ActivityID: ActivityID, FeedID: FeedID },
async: false,
success: function () {
}
})
$("#event_create_tab_create_poll").modal("close");
GetAllActivitiesOnActivityID(FeedID, FeedChannelID, "1", ActivityID);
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
$("#checkin").modal("open");
})
$(document).on("click", "#AddPollOption", function (e) {
$(this).parent().parent().before(" <div class='d-flex alignv paddingleft5px mb12'>" +
" <div class='border1pxf1 brds5px d-flex alignvpadding5px fg1'>" +
" <input type='text' placeholder='Option 2' class='border_none shadow_none padding12pxlr-im fg1 mb0-im PollsOption'>" +
"</div>" +
" <a href='#!' class='f18px c_light_black ml5px linkactive DeleteOption'><i class='material-icons vam'>close</i></a>" +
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
e.stopImmediatePropagation();
});
$(document).on("click", ".DeleteOption", function (e) {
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
e.stopImmediatePropagation();
})
$(document).on("change", "#PollobjectFile", function () {
var path = [];
var name = [];
resizePhotos(this).then((response) => {
    for (var i = 0; i < $("#PollobjectFile").get(0).files.length; ++i) {
        path.push(URL.createObjectURL($("#PollobjectFile").get(0).files[i]));
        $("#PollImages").attr("src", path[i]);
    }
})
});
$(document).on("click", "#CreatePoll", function (e) {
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
index = index + 1;
if (index < 10) {
index = "0" + index;
}
ActivityStartDate = ActivityStartDate[2] + "-" + index + "-" + ActivityStartDate[1]
var ActivityStartTime = $("#ActivityStartTime").val();
ActivityStartDate = ActivityStartDate + " " + ActivityStartTime;
var ActivityEndDate = $("#ActivityEndDate").val();
var ActivityEndTime = $("#ActivityEndTime").val();
ActivityEndDate = ActivityEndDate.replace(",", "");
ActivityEndDate = ActivityEndDate.split(" ");
var index = jQuery.inArray(ActivityEndDate[0].trim(), month);
index = index + 1;
if (index < 10) {
index = "0" + index;
}
ActivityEndDate = ActivityEndDate[2] + "-" + index + "-" + ActivityEndDate[1]
ActivityEndDate = ActivityEndDate + " " + ActivityEndTime;
var GuestCanInvite = "";
if ($("#GuestCanInvite").prop("checked") == true) {
GuestCanInvite = 1;
}
else {
GuestCanInvite = 0;
}
var CohostsFeedChannelID = $("#user_FeedChannelID").val();
var FeedVisibilityID = "4";
var Attendees = $("#Attendees").val();
var FeedChannelID = $(this).attr("FeedChannelID");
var ActivityID = $(this).attr("ActivityID");
var EventTypeToCreate = "";
if (ActivityID == undefined) {
ActivityID = "0";
EventTypeToCreate = "New";
}
insert_Feed_Poll(FeedChannelID, ActivityTypeID, ActivityDescription, ActivityDetails, PaidPoll, ActivityCurrency, ActivityAmount, ActivityStartDate,
ActivityEndDate, AllowPeopleOption, AllowMembers, FeedVisibilityID, "", "", "", 2, "", "", "0.00", "0.00", ActivityQuestion, 0,
CohostsFeedChannelID, Attendees, ActivityID, "", "0", "", "", "", EventTypeToCreate);
e.stopImmediatePropagation();
});
$(document).on("click", "#SetCohosts[SelectUserForLive!='SelectUserForLive'][selectaction!='SelectCoHosts']", function (e) {
var Full_Name = "";
var FeedChannelID = "";
var contactid = "";
var FeedID = $(this).attr("FeedID");
var ActivityID = $(this).attr("ActivityID");
var ActivityImagePath = $(this).attr("ActivityImagePath");
var result = GetFeedDetail(FeedID);
var FeedTagString = $(result.FeedTagString).text();
var description = "Event Invitation";
var UserFeedChannelID = $("#user_FeedChannelID").val();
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
SendMessageNotification(UserFeedChannelID, $(this).attr("FeedChannelID"), description + "-" + ActivityImagePath + "-" + FeedTagString, "EventInvitation", FeedID, "0");
});
if ($(this).attr("SelectAction") == "SelectCoHosts") {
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
});
function BindJsForHold() {
    setTimeout(background_img, 100);
    $(function () {
        $(".chatmessage .msg").bind("taphold", tapholdHandler);
        function tapholdHandler(event) {
            $(this).removeClass("msgtouch");
            $(this).find(".msgtouchshadow").remove();
            $(this).addClass("msgselected")
            $(this).closest(".chatmessage").addClass("msg_selected_state");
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
            if (!$("#GroupHeader").hasClass("hide")) {
                $(".Infoli").addClass("hide");
                $(".Copyli").addClass("hide");
                $(".Privateli").removeClass("hide");
                $(".MessageToMemberli").removeClass("hide");
            }
            else {
                $(".Infoli").removeClass("hide");
                $(".Copyli").removeClass("hide");
                $(".Privateli").addClass("hide");
                $(".MessageToMemberli").addClass("hide");
            }
        }
    });
}
function LeaveMember(FeedChannelID, ContactID) {
var UserFeedChannelID = $("#user_FeedChannelID").val();
$.ajax({
type: "GET",
url: "/workplace/crm_feed_Leave_FeedChannel",
data: { ContactID: '', FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID, FeedTypeID: "1" },
async: false,
success: function (response) {
M.toast({ html: "Member Removed." }, 1000);
GetGroupAdminMembers(FeedChannelID);
}
})
}



function crm_feed_insert_reportFeed(FeedID, ReportReasonText, FeedReportReasonID, FeedChannelID) {
$.ajax({
type: "GET",
url: "/workplace/crm_feed_insert_reportFeed",
data: { FeedID: FeedID, ReportReasonText: ReportReasonText, FeedReportReasonID: FeedReportReasonID, FeedChannelID: FeedChannelID }
})
}
function crm_delete_allFeeds(FeedChannelID, FeedTypeID, CustomListID) {
$.ajax({
type: "GET",
url: "/workplace/crm_delete_allFeeds",
data: { FeedChannelID: FeedChannelID, FeedTypeID: FeedTypeID, CustomListID: CustomListID },
async: false,
success: function (response) {
M.toast({ html: "Chat Cleared." }, 1000);
GetAllMessages()
GetAllMessages(FeedChannelID, "0", "1", CustomListID, "0", "0");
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
$(document).on("change", "#GroupReportReason", function () {
if ($(this).val() == "0") {
$("#GroupOtherReason").removeAttr("disabled");
}
else {
$("#GroupOtherReason").attr("disabled", "disabled");
}
});

$(document).on("click", "#GroupReport", function (e) {
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
var ContactID = $("#customer_applicant").val();
if ($("#GroupCheckBox").prop("checked") == true) {
RemoveMember(FeedChannelID, ContactID, "1");
crm_delete_allFeeds(FeedChannelID, "1");
GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");
var User_FeedChannelID = $("#user_FeedChannelID").val();
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}
pubnub.subscribe({ channels: [pubnubchannel], withPresence: true });
}
var ReportReasonText = "";
var FeedReportReasonID = $("#GroupReportReason").val();
if (FeedReportReasonID == "0") {
ReportReasonText = $("#GroupOtherReason").val();
}
else {
ReportReasonText = "";
}
crm_feed_insert_reportFeed("0", ReportReasonText, FeedReportReasonID, FeedChannelID);
M.toast({ html: "Report Sent" }, 1000);
e.stopImmediatePropagation();
});

$(document).on("click", "#ChatReport", function (e) {
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
var ContactID = $("#customer_applicant").val();
if ($("#ChatCheckBox").prop("checked") == true) {
RemoveMember(FeedChannelID, ContactID, "1");
crm_delete_allFeeds(FeedChannelID, "1");
GetAllMessages(FeedChannelID, "0", "1", "", "0", "0");

var User_FeedChannelID = $("#user_FeedChannelID").val();
var pubnubchannel = "";
if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}

pubnub.subscribe({ channels: [pubnubchannel], withPresence: true });
}
var ReportReasonText = "";
var FeedReportReasonID = $("#ChatReportReason").val();
if (FeedReportReasonID == "0") {
ReportReasonText = $("#ChatOtherReason").val();
}
else {
ReportReasonText = "";
}
crm_feed_insert_reportFeed("0", ReportReasonText, FeedReportReasonID, FeedChannelID);
M.toast({ html: "Report Sent" }, 1000);
e.stopImmediatePropagation();
})

$(document).on("click", ".GetAllLiberary", function () {
var FeedChannelID = $("#user_FeedChannelID").val();
GetChatBackground(FeedChannelID);
});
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
$(document).on("change", ".MuteNotificationInfo", function () {
if ($(this).prop("checked") == true) {
$("#chatoption_mute_notification").modal("open");
}
else {
var LoginFeedChanneLID = $("#user_FeedChannelID").val();
var HomePageButtonID = "4";
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
var FeedChannelNotificationScopeID = "2";
var Minutes = "0";
MuteNotification(LoginFeedChanneLID, HomePageButtonID, FeedChannelID, FeedChannelNotificationScopeID, Minutes);
}
});
function MuteNotification(LoginFeedChanneLID, HomePageButtonID, FeedChannelID, FeedChannelNotificationScopeID, Minutes) {
    var result = "";
    $.ajax({
        type: "GET",
        url: "/workplace/crm_Update_feed_Notificaiton_settings",
        data: {
            LoginFeedChanneLID: LoginFeedChanneLID, HomePageButtonID: HomePageButtonID, FeedChannelID: FeedChannelID,
            FeedChannelNotificationScopeID: FeedChannelNotificationScopeID, Minutes: Minutes
        },
        async: false,
        success: function (response) {
            if (FeedChannelNotificationScopeID == "0") {
                result = response;
            }
        }
    });
    return result;
}
$(document).on("click", ".MutegroupNotification", function (e) {
var type = $(this).attr("type");
var FeedChannelNotificationScopeID = "5";
if (type == "Mute") {
FeedChannelNotificationScopeID = "5";
}
else {
FeedChannelNotificationScopeID = "2";
}
var LoginFeedChanneLID = $("#user_FeedChannelID").val();
var HomePageButtonID = "2";
var FeedChannelID = $(this).attr("FeedChannelID");
var Minutes = "0";
MuteNotification(LoginFeedChanneLID, HomePageButtonID, FeedChannelID, FeedChannelNotificationScopeID, Minutes);
$("#groupwholike").modal("close");
e.stopImmediatePropagation();
});
$(document).on("click", ".SetGroupNotifications", function () {
FeedChannelNotificationScope = $(this).attr("FeedChannelNotificationScope");
var FeedChannelID = $(this).attr("FeedChannelID");
var FeedChannelNotificationScopeID = "";
if (FeedChannelNotificationScope == "High lights") {
FeedChannelNotificationScopeID = "3";
}
else if (FeedChannelNotificationScope == "Friends Posts") {
FeedChannelNotificationScopeID = "4";
}
else if (FeedChannelNotificationScope == "Off") {
FeedChannelNotificationScopeID = "5";
}
else {
FeedChannelNotificationScopeID = "2";
}
UpdateGroupSettingNotifications(FeedChannelID, FeedChannelNotificationScopeID);
});
function UpdateGroupSettingNotifications(FeedChannelID, FeedChannelNotificationScopeID) {
var LoginFeedChanneLID = $("#user_FeedChannelID").val();
var NotificationPurposeID = "3";
$.ajax({
url: "/workplace/UpdateGroupSettingNotifications",
type: "get",
data: {
LoginFeedChanneLID: LoginFeedChanneLID, NotificationPurposeID: NotificationPurposeID, FeedChannelID: FeedChannelID, FeedChannelNotificationScopeID: FeedChannelNotificationScopeID
},
async: false,
success: function (response) { 
}
});
}


$(document).on("click", ".InsertNewLabel", function (e) {
var FeedLabelGroupID = "1";
var FeedLabelText = $("#NewLabeltext").val();
var FeedLabelColorCode = $(".LabelNewColor").attr("labelcolor");
var feedLabelType = "0";
var FeedLabelID = "0";
crm_insert_feed_label(FeedLabelGroupID, FeedLabelText, FeedLabelColorCode, feedLabelType, FeedLabelID);
e.stopImmediatePropagation();
});

function crm_insert_feed_label(FeedLabelGroupID, FeedLabelText, FeedLabelColorCode, feedLabelType, FeedLabelID) {
$.ajax({
type: "GET",
url: "/workplace/crm_insert_feed_label",
data: { FeedLabelGroupID: FeedLabelGroupID, FeedLabelText: FeedLabelText, FeedLabelColorCode: FeedLabelColorCode, feedLabelType: feedLabelType, FeedLabelID: FeedLabelID },
success: function (response) {
GetAllFeedLabels("1", "0", "1", $("#user_FeedChannelID").val());
}
});
}

function UpdatePageCoverImage(url, FeedChannelID, PhotoType) {
$.ajax({
type: "GET",
url: "/workplace/UpdatePageCoverImage",
data: { url: url, FeedChannelID: FeedChannelID, PhotoType: PhotoType },
async: false,
success: function (response) {
}
})
}
$(document).on("click", ".UpdateCustomListName", function (e) {
var CustomListName = $("#CustomListName").val();
var CustomListID = $("#SendMessage").attr("sendToCustomListID");
var FeedChannelID = $("#SendMessage").attr("SendToFeedChannelID");
var participanttypeid = $(".UpdateCustomListName").attr("participanttypeid");
var FeedChannelGroupID = $(".UpdateCustomListName").attr("FeedChannelGroupID");
var TypeID = $(".UpdateCustomListName").attr("TypeID");
var GroupDescription = $(".GroupDescription").html();
if (participanttypeid == "15") {
GroupDescription = $(".PageDescription").html().trim();
}
if (CustomListID != undefined) {
crm_insert_Feed_customList(CustomListName.trim(), "", $scope.BroadCastListDetails.CustomListImagepath, $scope.BroadCastListDetails.CustomListID);
$("#BroadcastName").html(CustomListName);
    GetAllCustomListRecIndex(CustomListID);
}
else if (FeedChannelID != undefined) {
if (participanttypeid != "15") {
UpdateNameANdDescription(FeedChannelGroupID, CustomListName, GroupDescription, TypeID, FeedChannelID);
}
}
e.stopImmediatePropagation();
});
function UpdateFeedChannelTitle(FeedChannelID, Description) {
$.ajax({
type: "GET",
url: "/workplace/UpdateFeedChannelTitle",
data: { FeedChannelID: FeedChannelID, Description: Description },
async: false,
success: function () {
$(".MessageBoxUserProfileName").html(Description);
$(".MessageBoxUserProfileName").attr("name", Description);
GetGroupAdminMembers(FeedChannelID); 
}
})
}
$(document).on("click", ".UpdateGroupDescription", function (e) {
var participanttypeid = $(".UpdateGroupDescription").attr("participanttypeid");
var FeedChannelGroupID = $(".UpdateGroupDescription").attr("FeedChannelGroupID");
var FeedChannelID = $("#SendMessage").attr("SendToFeedChannelID");
var TypeID = $(this).attr("typeID");
var CommunityGroupName = $("#CustomListName").val();
var GroupDescription = $("#GroupDescription").val();
if (participanttypeid == "7") {
UpdateNameANdDescription(FeedChannelGroupID, CommunityGroupName, GroupDescription, TypeID, FeedChannelID);
}
else {
crm_update_feed_WorkTeam(FeedChannelGroupID, CommunityGroupName, GroupDescription, TypeID, Longitude, latitude, LocalityID, PlaceID, PlaceName, PlaceAddress, FeedChannelID);
}
e.stopImmediatePropagation();
});
function crm_update_feed_WorkTeam(WorkteamID, WorkteamName, WorkteamDescription, WorkTeamTypeID, Longitude, latitude, LocalityID, PlaceID, PlaceName, PlaceAddress, FeedChannelID) {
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
$http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + FeedChannelID + "&PageNo=1&PageSize=20").then(function mySuccess(response) {
 $scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);
$scope.GroupAdminMembers = $scope.GroupRecord.table[0];
$scope.GroupAdminMembers._GroupAdminMembers = $scope.GroupRecord.table1;
$scope.GroupAdminMembers._GroupMembers = $scope.GroupRecord.table2;
$("#GroupDescription").val($scope.GroupAdminMembers.description);
$("#CustomListName").val($scope.GroupAdminMembers.title);
});
}
})
}
function UpdateNameANdDescription(CommunityGroupID, CommunityGroupName, CommunityGroupDescription, CommunityGroupTypeID, FeedChannelID) {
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
$http.get("/workplace/GetGroupMembersAdmin?FeedChannelID=" + FeedChannelID + "&PageNo=1&PageSize=20").then(function mySuccess(response) {
$scope.GroupRecord = $.parseJSON(response.data.ActionResult.result);
$scope.GroupAdminMembers = $scope.GroupRecord.table[0];
$scope.GroupAdminMembers._GroupAdminMembers = $scope.GroupRecord.table1;
$scope.GroupAdminMembers._GroupMembers = $scope.GroupRecord.table2;
$("#GroupDescription").val($scope.GroupAdminMembers.description);
$("#CustomListName").val($scope.GroupAdminMembers.title);
});
}
})
}
function GetAllActivities(FeedChannelID, ActivityTypeID, PageNo, PageSize, IsResponded, IsActivityByLoginID, IsCohost,
    FromDatetime, ToDateTime, Local, Online, FriendsOnly, FollowingOnly, GroupEvents, WorkteamEvents, PageEvents, Performance) {
    if (IsResponded == null) {
        IsResponded = 0
    }
    if (IsActivityByLoginID == null) {
        IsActivityByLoginID = 0
    }
    if (IsCohost == null) {
        IsCohost = 0
    }
    if (!FromDatetime) {
        FromDatetime = "1900-01-01"
    }
    if (!ToDateTime) {
        ToDateTime = "2200-01-01";
    }
    if (!Local) {
        Local = 0;
    }
    if (!Online) {
        Online = 0;
    }
    if (!FriendsOnly) {
        FriendsOnly = 0;
    }
    if (!FollowingOnly) {
        FollowingOnly = 0;
    }
    if (!GroupEvents) {
        GroupEvents = 0;
    }
    if (!WorkteamEvents) {
        WorkteamEvents = 0;
    }
    if (!PageEvents) {
        PageEvents = 0;
    }
    if (!Performance) {
        Performance = 0;
    }
    $http.get("/workplace/GetAllActivities?FeedChannelID=" + FeedChannelID + "&FeedID=0&ActivityTypeID=" + ActivityTypeID + "&Password=&PageNo=" + PageNo + "&PageSize=" + PageSize + "&IsResponded=" + IsResponded + "&IsActivityByLoginID=" + IsActivityByLoginID + "&IsCohost=" + IsCohost + "&FromDatetime=" + FromDatetime + "&ToDateTime=" + ToDateTime + "&Local=" + Local + "&Online=" + Online +
        "&FriendsOnly=" + FriendsOnly + "&FollowingOnly=" + FollowingOnly + "&GroupEvents=" + GroupEvents + "&WorkteamEvents=" + WorkteamEvents + "&PageEvents=" + PageEvents + "&Performance=" + Performance).then(function mySuccess(response) {

            $scope.GetAllActivities = response.data;
        });
}
$(document).on("click", ".SeeAllUpcomingEvents", function (e) {
var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
GetAllActivitiesMore(FeedChannelID, "0", "2", "0", "1");
e.stopImmediatePropagation();
});
$(document).on("click", ".SeeAllPastEvents", function (e) {
var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
GetAllActivitiesMore(FeedChannelID, "0", "2", "1", "0");
e.stopImmediatePropagation();
});

$(document).on("click", "#gotopost", function () {
var FeedChannelID = $(this).attr("FeedChannelID");
var ActivityID = $(this).attr("ActivityID");
var customer_applicant = $("#customer_applicant").val();
var ActivityTypeName = $(this).attr("ActivityTypeName");
$('#gravine_browser').modal("open");
$("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&ContactID=" + customer_applicant + "&ActivityID=" + ActivityID + "&FeedID=0&Page=EventSinglePage-" + ActivityTypeName + "&backpage=" + window.location.href);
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
$(".pageloader").addClass("showloader");
setTimeout(function () {
$("#gravine_browser_iframe").html("");
$("body").css("overflow", "scroll");
$("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ActivityID: ActivityID, ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
async: true,
success: function (response) {
$("#EventFeeds").html(response);
$(".pageloader").removeClass("showloader");
}
});
$(".pageloader").removeClass("showloader");
$('#gravine_browser').modal("close");
}, 5000);
});
};
});
$(document).on("change", "#uploadActivityPhotos", function () {
    resizePhotos(this).then((response) => {
        if (window.FormData !== undefined) {
            var ActivityID = $("#uploadActivityPhotos").attr("ActivityID");
            var FeedChannelID = $("#uploadActivityPhotos").attr("FeedChannelID");
            var customer_applicant = $("#customer_applicant").val();
            var ActivityTypeName = $("#uploadActivityPhotos").attr("ActivityTypeName");
            fileUpload = $("#uploadActivityPhotos").get(0);
            var file_name = "";
            var files = fileUpload.files;
            var fileData = new FormData();
            var FileSize = "";
            for (var i = 0; i < files.length; i++) {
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
                        var url = response[i].FileUrl;
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, "0.0");
                    })
                    var ContactID = $("#customer_applicant").val();
                    var inputlength = $(".SearchID").length;
                    var SearchID = $(".SearchID")[inputlength - 1];
                    SearchID = $(SearchID).val();
                    crm_feed_remove_searchResults(SearchID);
                    $('#gravine_browser').modal("open");
                    $("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&ContactID=" + customer_applicant + "&ActivityID=" + ActivityID + "&FeedID=0&Page=EventSinglePage-" + ActivityTypeName + "&backpage=" + window.location.href);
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
                            $("body").css("overflow", "scroll");
                            $("#gravine_browser_iframe").html("");
                            $(".pageloader").removeClass("showloader");
                            $('#gravine_browser').modal("close");
                        });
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
                            $(".pageloader").addClass("showloader");
                            setTimeout(function () {
                                $("#gravine_browser_iframe").html("");
                                $("body").css("overflow", "scroll");
                                $("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");
                                $.ajax({
                                    type: "GET",
                                    url: "/workplace/GetAllFeeds",
                                    data: { FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ActivityID: ActivityID, ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
                                    async: true,
                                    success: function (response) {
                                        $("#EventFeeds").html(response);
                                        $(".pageloader").removeClass("showloader");
                                    }
                                });
                                $(".pageloader").removeClass("showloader");
                                $('#gravine_browser').modal("close");
                            }, 5000);
                        });
                    };
                }
            });
        }
    })
});
function GetAllActivitiesMore(FeedChannelID, ActivityTypeID, PageNo, PastActivitiesOnly, UpcomingActivitiesOnly) {
$http.get("/workplace/GetAllActivities?FeedChannelID=" + FeedChannelID + "&FeedID=0&ActivityTypeID=" + ActivityTypeID + "&PageNo=" + PageNo + "&PastActivitiesOnly=" + PastActivitiesOnly + "&UpcomingActivitiesOnly=" + UpcomingActivitiesOnly).then(function mySuccess(response) {
$scope.GetAllActivities = $scope.GetAllActivities.concat(response.data);
})
}

$(document).on("click", ".GetAllPageTabRecord", function (e) {
var TabName = $(this).attr("TabName");
var FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
if (TabName == "photos") {
GetAllAlbums("0", "", "1", "", FeedChannelID, "1");
GetAllAlbums("0", "", "2", "", FeedChannelID, "1");
}
else if (TabName == "album") {
GetAllAlbums("0", "", "1", "", FeedChannelID, "1");
}
else if (TabName == "videos") {
GetAllFeedsDetailsForJson("0", FeedChannelID, "15", "6", "", 0);
}
else if (TabName == "events") {
GetAllFeedsDetailsForJson("0", FeedChannelID, "15", "", "0", "0");
GetAllActivities(FeedChannelID, "0", "1", "10");
}
else if (TabName == "jobs") {
BindPostedJobs("0", "0", FeedChannelID, "0", "1");
}
else if (TabName == "offers") {
BindPostedJobs("0", "0", FeedChannelID, "0", "2");
}
else if (TabName == "shop") {
BindPostedJobs("0", "0", FeedChannelID, "0", "3");
}
else if (TabName == "files") {
GetAllDocumentsOfGroup();
$(".bindpostedjobsinglepage").attr("FeedChannelID", FeedChannelID);
}
e.stopImmediatePropagation();
});
$(document).on("click", ".OpenSinglePage", function (e) {
var FeedChannelID = $(this).attr("FeedChannelID");
    OpenSinglePageUserAll(FeedChannelID, "ForAdmin","True")
e.stopImmediatePropagation();
});
$(document).on("click", ".OpenSinglePageUserAll", function (e) {
var FeedChannel_ID = $(this).attr("FeedChannel_ID");
OpenSinglePageUserAll(FeedChannel_ID,"","");
e.stopImmediatePropagation();
});
    
function OpenSinglePage(FeedChannelID) {
var LoginFeedChannelID = $("#user_FeedChannelID").val();
GetPageDetails(FeedChannelID, LoginFeedChannelID, "28", "SinglePage");
crm_get_feed_Page_Addresses(LoginFeedChannelID, FeedChannelID);
crm_get_feed_PageInsights(FeedChannelID, LoginFeedChannelID,"28","0");
var PageName = "Page";
}
    function OpenSinglePageUserAll(FeedChannelID, From, UploadImage) {
var LoginFeedChannelID = $("#user_FeedChannelID").val();
$('#gravine_browser').modal("open");
    $("iframe[name=gravine_browser]").attr("src", "/workplace/SinglePageUser?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&From=" + From + "&UploadImage=" + UploadImage+"&UrlType=SinglePageUser&backpage=" + window.location.href);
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
$(document).on("click", ".OpenSinglePageUser", function (e) {
var FeedChannelID = $(this).attr("FeedChannelID");
    OpenSinglePageUserAll(FeedChannelID, "","True");
e.stopImmediatePropagation();
});

$(document).on("click", ".OpenPrivacy", function (e) {
    var url = $(this).attr("url");
    $('#gravine_browserPrivacy').modal("open");
    $("iframe[name=gravine_browserPri]").attr("src", url);
    $("body").css("overflow", "hidden");
    document.getElementById('gravine_browser_iframePri').onload = function () {
        $(".pageloader").removeClass("showloader");
    };
});
$(document).on("click", ".GotoPostPage", function (e) {
var FeedChannelID = $(this).attr("FeedChannelID");
var customer_applicant = $("#customer_applicant").val();
$('#gravine_browser').modal("open");
$("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&ContactID=&ActivityID=0&FeedID=0&Page=Pages&backpage=" + window.location.href);
$("body").css("overflow", "hidden");
$("body").find(".pageloader").removeClass("showloader");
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
$("iframe[name=gravine_browser]").attr("src", "");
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
$("body").find(".pageloader").removeClass("showloader");
$(".pageloader").removeClass("showloader");
$("#gravine_browser_iframe").html("");
$('#gravine_browser').modal("close");
}
});
$(Post_Feed).click(function () {
$(".pageloader").addClass("showloader");
setTimeout(function () {
$("body").css("overflow", "scroll");
$("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader"); 
GetAllFeedsSearch("", "");
$(".pageloader").removeClass("showloader");
$('#gravine_browser').modal("close");
}, 5000);
});
};
e.stopImmediatePropagation();
});

$(document).on("click", ".FollowGroup", function (e) {
var FriendFeedChannelID = $(this).attr("FeedChannelID");
var FollowFlag = $(this).attr("isFollow");
var FeedChannelParticipantTypeID = $(this).attr('FeedChannelParticiapntTypeID');
if (FollowFlag == 0) {
FollowFlag = 1;
}
else {
FollowFlag = 0;
}
Follow_Friend(FriendFeedChannelID, FollowFlag);
crm_get_feed_groups("7", "Your Groups", "0", "0"); 
e.stopImmediatePropagation();
});


$("#CreateListingJob").click(function () {
$("#craetejob_grapevine").modal("open");
});
$(document).on("click", ".SelectTitle", function () {
var Title = $(this).attr("Title");
$("#JobTitle").val(Title);
});
$("#jobconfirm").click(function () {
var JobTitle = $("#JobTitle").val();
$('#jobtit').val(JobTitle);
$('#jobtit').attr('value', JobTitle);
$('#jobtit').text(JobTitle);
$(".JobtitleShowHide").addClass("hide");
$(".JobtitleShowHideValue").removeClass("hide");
var SearchText = JobTitle.trim();
crm_Feed_Listing_TitleOptionsProcedure(SearchText);
});
$("#locationconfirm").click(function () {
var joblocation = $("#joblocation").val();
$('#jobloc').val(joblocation);
$('#jobloc').attr('value', joblocation);
$('#jobloc').text(joblocation);
$(".JobLocShowHide").addClass("hide");
$(".JobLocShowHideValue").removeClass("hide");
});

$("#confirmemail").click(function () {
var friendemailContactID = "";
if ($(".friendemail:checked").length > 0) {
$(".friendemail:checked").each(function () {
friendemailContactID += ($(this).attr("friendsfeedchannelid"));
});
}
});
$(document).on("click", ".SelectjobParticipants", function (e) {
if ($(this).attr("mytimelinejob") != undefined) {
var FeedChannelID = $("#user_FeedChannelID").val();
$("#CreateListingJob").attr("FeedChannelID", FeedChannelID);
$("#post").attr("FeedChannelID", FeedChannelID);
}
else {
$(".pageloader").addClass("showloader");
get_SearchGrapevine("", "0", "1", "1", "1");
}
e.stopImmediatePropagation();
});
$('#modelbindjob').click(function () {
get_SearchGrapevine("", "0", "1", "1", "1");
});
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
$(document).on("click", ".RemovePage", function (e) {
var FeedChannelID = $(this).attr("FeedChannelID");
$(".PageDiv[FeedChannelID='" + FeedChannelID + "']").remove();
BlockMember("0", FeedChannelID, "Blocked");
crm_get_feed_groups("15", "Suggested", "0", "1", "");
e.stopImmediatePropagation();
});
    $(document).on("click", ".JoinGroup", function (e) {
        var BtnType = $(this).attr("btntype");
        var ContactID = $("#customer_applicant").val();
        var FeedChannelID = $(this).attr("FeedChannelID");
        var UserFeedChannelID = $("#user_FeedChannelID").val();
        var Button = $(this);
        var from = $(this).attr("from");
        var btncolor = $(this).attr("btncolor");
        $.ajax({
            type: "GET",
            url: "/workplace/InsertInvitations",
            data: { ToApplicantID: ContactID, FeedChannelID: FeedChannelID, UserFeedChannelID: UserFeedChannelID },
            async: false,
            success: function (response) {
                if (BtnType == "Join") {
                    var forbtn = $(Button).attr("for");
                    if (forbtn != "Page") {
                        if ($(Button).attr("page") == undefined) {
                            $(Button).removeClass("blue");
                            $(Button).addClass("silver");
                        }
                        $(Button).html("Cancel");
                        $(Button).attr("btntype", "Cancel");
                    }
                    else {
                        if (from == "AcceptInvite") {
                            $(Button).parent().html("You accepted this invite.");
                        }
                        else if (from == "Suggested") {
                            $(Button).parent().html("You liked this page.");
                        }
                        $(Button).html("<i class='fa fa-check' aria-hidden='true' height='24' width='24'></i><span>Liked</span>");
                    }
                }
                else if (BtnType == "Cancel") {
                    if ($(Button).attr("btn") == "Page") {
                        $(Button).prev().show();
                        $(Button).hide();
                    }
                    else {
                        $(Button).attr("btntype", "Join");
                        if (btncolor != "grey") {
                            $(Button).html("Join " + $scope.DiscoverType);
                            if ($(Button).attr("page") == undefined) {
                                $(Button).addClass("blue");
                                $(Button).removeClass("silver");
                            }
                        }
                        else {
                            $(Button).html("Join");
                        }
                    }
                }
                else if (BtnType == "Like") {
                    if ($(Button).attr("btn") == "Page") {
                        $(Button).next().show();
                        $(Button).hide();
                    }
                }
            }
        });
        e.stopImmediatePropagation();
    });


$(document).on("click", ".CopyAppLink", function (e) {
var link = $(this).attr("link");
var btnType=$(this).attr("btnType");
if (btnType == "copy") {
 copyTextToClipboard(link.trim(), "Link");
}
else {
window.open(link);
} 
e.stopImmediatePropagation();
});
function crm_feed_ListCategory_bind() {
$http.get("/workplace/crm_feed_ListCategory_bind").then(function mySuccess(response) {
$scope.crm_feed_ListCategory_bind_data = response.data; 
});
}
function get_Units() {
$http.get("/workplace/get_Units").then(function mySuccess(response) {
$scope.get_Units_data = response.data;
});
}
$("#JobTitle").keyup(function () {
var JobTitle = $("#JobTitle").val();
if (JobTitle.length > 0) {
$("#jobconfirm").removeClass("disabled")
}
else {
$("#jobconfirm").addClass("disabled")
}
JobTitleFilter(JobTitle);
});
$(document).on("click", ".OpenQuesModal", function () {
var QuesType = $(this).attr("QuesType");
if (QuesType == "FreeText") {
$("#jobdone").attr("QuesType", QuesType);
$(".YesOrNoDiv").addClass("hide");
$("#AddQuesTitle").html("");
$("#AddQuesTitle").html("Free Text");
}
else if (QuesType == "YesorNo") {
$("#jobdone").attr("QuesType", QuesType);
$(".YesOrNoDiv").removeClass("hide");
$("#AddQuesTitle").html("");
$("#AddQuesTitle").html("Yes or No");
}
else if (QuesType == "Edit") {
var QuesTypeEdit = $(this).attr("QuesTypeEdit");
var addQuestionText = $(this).attr("addjobquestion");
$(".jobtextarea").text(addQuestionText);
$(".jobtextarea").html(addQuestionText);
$(".jobtextarea").val(addQuestionText);
$(".jobtextarea").attr("value", addQuestionText);
$(".jobtextarea").attr("placeholder", addQuestionText);
var length = $(this).attr("length");
$(".deletetempQues").attr("length", length);
if (QuesTypeEdit == "FreeText") {
$("#jobdone").attr("QuesType", QuesType);
$(".YesOrNoDiv").addClass("hide");
$("#AddQuesTitle").html("");
$("#AddQuesTitle").html("Free Text");
}
else if (QuesTypeEdit == "YesorNo") {
$("#jobdone").attr("QuesType", QuesType);
$(".YesOrNoDiv").removeClass("hide");
$("#AddQuesTitle").html("");
$("#AddQuesTitle").html("Yes or No");
}
else {
$("#jobdone").attr("QuesType", QuesType);
$(".YesOrNoDiv").removeClass("hide");
$("#AddQuesTitle").html("");
$("#AddQuesTitle").html("Multiple Choice");
}
}
else {
$("#jobdone").attr("QuesType", QuesType);
$(".YesOrNoDiv").removeClass("hide");
$("#AddQuesTitle").html("");
$("#AddQuesTitle").html("Multiple Choice");
}
});
$("#CreateListingJob").click(function () {
$("#craetejob_grapevine").modal("open");
$("#jobconfirm").click(function () {
var JobTitle = $("#JobTitle").val();
if (JobTitle == "") {
$("#JobTitle").css({ "border": "1px solid red" });
alert("please fill form");
return false;
}
$('#jobtit').val(JobTitle);
$('#jobtit').attr('value', JobTitle);
$('#jobtit').text(JobTitle);
});
$("#confirmemail").click(function () {
var friendemailContactID = "";
var FeedChannelID = "";
var FriendName = "";
var ModeType = $(this).attr("ModeType");
if (ModeType == "Edit") {
FeedChannelID = $("#jonem").attr("value");
FriendName = $("#jonem").text();
}

if ($(".friendemail:checked").length > 0) {
$(".friendemail:checked").each(function () {
if (FeedChannelID == "") {
FeedChannelID = $(this).attr("friendsfeedchannelid");
}
else {
FeedChannelID = FeedChannelID + "," + $(this).attr("friendsfeedchannelid");
}
friendemailContactID += ($(this).attr("friendsfeedchannelid"));
if (FriendName == "") {
FriendName = $(this).attr("friendname").split(" ")[0];
}
else {
FriendName = FriendName + "," + $(this).attr("friendname").split(" ")[0];
}
});
}
$("#jonem").attr("value", FeedChannelID);
$("#jonem").text(FriendName);
$("#jonem").html(FriendName)
});
$(document).on("click", "#joblocation", function () {
$('#checkin').modal("open");
});
$("#jobdone").click(function () {
var jobthink = $("#jobthink").val();
});
$('.jobtypes').change(function () {
var JobType = $(".jobtypes:checked").attr("jobtypeattr");
$("#jobtypespan").val(JobType);
$('#jobtypespan').attr('value', JobType);
$('#jobtypespan').text(JobType);
var ListingContractTypeID = $(".jobtypes:checked").attr("listingcontracttypeid");
$("#jobtypespan").attr("listingcontracttypeid", ListingContractTypeID)
$(".JobtypeShowHide").addClass("hide");
$(".JobtypeShowHideValue").removeClass("hide");
});
$(".sallrytype").change(function () {
var sallaryType = $(".sallrytype:checked").attr("sallrytypeattr");
$('#sallrytypespan').val(sallaryType);
$('#sallrytypespan').attr('value', sallaryType);
$('#sallrytypespan').text(sallaryType);
$("#sallrytypespan").attr("unitid", unitid);
});
$(document).on("click", ".addquestion", function () {
$("#jobtextarea").val('');
$("#jobdone").attr("question", "add");
});
$(document).on("click", ".avilablestartclass", function () {
$("#jobtextarea").val('');
$("#jobdone").attr("question", "write");
});

$(document).on("click", "#addjobquestion,.material-icons", function (e) {
$("#jobtextarea").val('');
$("#jobdone").attr("question", "addjobque");
var FeedChannelId = $("#post").attr("feedchannelid"); 
e.stopImmediatePropagation();
});
$("#jobdone").click(function () {
var valueattr = $(this).attr("question");
if (valueattr == "add") {
var AddQuestion = $('#jobtextarea').val();
$("#addquestion").val(AddQuestion);
$('#addquestion').attr('value', AddQuestion);
$('#addquestion').text(AddQuestion);
$("#jobdone").removeAttr("question", "add");
}
else if (valueattr == "write") {
var avilabletostart = $("#jobtextarea").val();
$("#avilablestart").val(avilabletostart);
$("#avilablestart").attr('value', avilabletostart);
$("#avilablestart").text(avilabletostart);
$("#jobdone").removeAttr("question", "write");
}
else if (valueattr == "addjobque") {
var addjobquestion = $("#jobtextarea").val();
var FeedChannelId = $("#post").attr("feedchannelid");
$("#addqqqqqqq").val(addjobquestion);
$('#addqqqqqqq').attr('value', addjobquestion);
}
});
function removest() {
$('input').each(function () {
var s = $(this).val();
s = s.replace("'", "`");
$(this).val(s);
});
}
});
$('#jobbind').click(function () {
crm_feed_ListCategory_bind()
});
$(document).on("click", ".emm", function (e) {
SearchFriendsPartial('', 0, 0);
e.stopImmediatePropagation();
});
$(document).on("click", "#joblocationcancle", function () {
$('#jobloc').val('');
$('#jobloc').attr('value', '');
$('#jobloc').text('');
});
$(document).on("click", "#salsave", function (e) {
var salryfrom = $("#salryfrom").val();
var salryto = $("#salryto").val();
if (salryto == '') {
M.toast({ html: 'please fill Maximum Salary! ' }, 1000);
$("#sallto").val("");
$("#sallto").text("")
return false;
}
if (salryto <= salryfrom) {
M.toast({ html: 'Please Select Correct Salary Format!' }, 1000);
return false;
}
if (salryfrom == '') {
M.toast({ html: 'please fill Minimum Salary! ' }, 1000);
$("#salryfrom").val("");
$("#salryfrom").text("")
return false;
}
$("#sallfrom").attr('value', +salryfrom);
$("#sallfrom").text(+salryfrom);
$("#sallto").attr('value', +salryto);
$("#sallto").text(+salryto);
e.stopImmediatePropagation();
});
$(document).on("click", "#bindmodelortimeline", function (e) {
var FeedChannelTitle = $(this).attr("feedchanneltitle");
var imageforjob = $(this).attr("imageforjob");
$("#popupname").text(FeedChannelTitle);
$("#popupname").html(FeedChannelTitle);
$("#imagejobpopup").attr("src", imageforjob);
e.stopImmediatePropagation();
});
$(document).on("click", ".mytimeline", function (e) {
$("#CreateListingJob").removeClass("disabled");
var MytimelineUserName = $("#user_name").val();
var MytimelineuserImage = $("#user_image").val();
var user_FeedChannelID = $("#user_FeedChannelID").val();
$("#bindmodelortimeline").attr("imageforjob", MytimelineuserImage);
$("#bindmodelortimeline").attr("feedchannelid", user_FeedChannelID);
$("#bindmodelortimeline").text(MytimelineUserName);
$("#bindmodelortimeline ").attr("FeedChannelTitle", MytimelineUserName);
e.stopImmediatePropagation();
});
function Showgenderandorientation() {
$http.get("/workplace/Showgenderandorientation").then(function mySuccess(response) {
$scope.Showgenderandorientation = response.data;
});
}
$(document).on("click", "#jobpostcancle", function (e) {
$("#bindmodelortimeline").removeAttr("FeedChannelTitle");
$("#bindmodelortimeline").removeAttr("participanttypeid");
$("#bindmodelortimeline").removeAttr("feedchannelgroupid");
$("#bindmodelortimeline").text("");
$("#popupname").text("");
$("#imagejobpopup").attr("src", "");
$("#jobloc").text("");
$("#jobloc").attr("value", "");
$("#sallfrom").attr("value", "");
$("#sallfrom").text("");
$("#salryto").attr("value", "");
$("#salryto").text("");
$("#JobDescription").val("");
$("#jobtit").attr("value", "");
$("#jobtit").text("");
$("#sallto").attr("value", "");
$("#sallto").text("");
$("#jobtypespan").text("");
$("#jobtypespan").attr("listingcontracttypeid", "");
$("#jobtypespan").attr("value", "");
e.stopImmediatePropagation();
})
$(document).on("change", ".jobid", function () {
$(".ListingCat").removeClass("disabled");
var jobid = $(".jobid:checked").attr("id");
$("#post").attr("name", jobid);
crm_feed_ListingContractType();
get_Units();
})
$(document).on("click", "#post", function () {
var insertmode = 0;
var JobTitle = $("#jobtit").val();
var JobCategory = $('#SelectJobCategory option:selected').text();
var JobScheduleDate = $("#JobScheduleDate").val();
var JobExpiryDate = $("#JobExpiryDate").val();
var JobExpiryStatus = $("#JobExpiryStatus").prop("checked")
if (JobExpiryStatus == true) {
JobExpiryStatus = 1
}
else {
JobExpiryStatus = 0;
}var ListingTopicsIDList = $("#TopicListForJobs").attr("feedlisttopicid");
if (JobTitle == "") { 
M.toast({ html: 'Job posts require a job title to be published!', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
$("#post").addClass("disabled");
return false;
}
var JobDescription = $("#JobDescription").val();
if (JobDescription == '') {
M.toast({ html: 'Job posts require a job description to be published!', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
$("#post").addClass("disabled");
return false;
}
var joblocation = $("#jobloc").val();
if (joblocation == '') {
M.toast({ html: 'Please include a location for the job you hiring for', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
$("#post").addClass("disabled");
return false;
}
var sallfrom = $("#sallfrom").val();
if (sallfrom == undefined) {
M.toast({ html: 'Please Fill Salary for job published', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
$("#post").addClass("disabled");
return false;
}
var sallto = $("#sallto").val();
var sallrytypespan = $("#sallrytypespan").val();
if (sallrytypespan == '') {
M.toast({ html: 'please fill salary Type', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
$("#post").addClass("disabled");
return false;
}
var jobtypespan = $("#jobtypespan").val();
if (jobtypespan == undefined) {
M.toast({ html: 'please fill job type Type', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
$("#post").addClass("disabled");
return false;
}
var jonem = $("#jonem").attr("value");
var friendsNameJob = $("#jonem").text();
var addquestion = $("#addquestion").val();
var avilablestart = $("#avilablestart").val();
var addqqqqqqq = $("#addqqqqqqq").val();
var jobId = $("#CommonJobsPages").attr("FeedListCategoryID");
var FeedChannelID = $("#SetTeamTitles").attr("feedchannel_id");
var listingcontracttypeid = $("#jobtypespan").attr("listingcontracttypeid");
var ResponseContactFeedChannelID = $("#jonem").attr("value");
var Latitude = $("#LocationAutoComplete").attr("Latitude");
if (Latitude == undefined) {
Latitude = 0;
}
var Longitude = $("#LocationAutoComplete").attr("Longitude");
if (Longitude == undefined) {
Longitude = 0;
}
$('#jobloc').val(Place);
$('#jobloc').attr('value', Place);
$('#jobloc').text(Place);
var Place = $("#LocationAutoComplete").val();
var split = [];
split = Place.split(",");
var PlaceName = split[0];
if (PlaceName == undefined) {
PlaceName = '';
}
var CheckInFlag = $("#LocationAutoComplete").attr("CheckInFlag");
if (CheckInFlag == undefined) {
CheckInFlag = 0;
}
var place_id = getplaceId(Latitude, Longitude, '', '', '', '', '');
if (place_id == undefined) {
place_id = 0;
}
var LocalityID = GetLocalityID(Place);
if (LocalityID == undefined) {
LocalityID = 0;
}
var unitid = $("#sallrytypespan").attr("unitid");
var AllowReponseDocument = "";
if ($("#ResumeYesNo").prop('checked') == true) {
AllowReponseDocument = 1;
} else {
AllowReponseDocument = 0;
}
Place = $("#LocationAutoComplete").val();
var IsPosted = "0";
$.ajax({
type: "POST",
url: "/workplace/insertjobs",
data: {
insertmode: insertmode, JobTitle: JobTitle, JobDescription: JobDescription, joblocation: joblocation, sallrytypespan: unitid, jobtypespan: jobtypespan, jonem: jonem,
addquestion: addquestion, avilablestart: avilablestart, addqqqqqqq: addqqqqqqq, jobId: jobId, FeedChannelID: FeedChannelID, sallfrom: sallfrom, sallto: sallto,
listingcontracttypeid: listingcontracttypeid, ResponseContactFeedChannelID: ResponseContactFeedChannelID, Latitude: Latitude, Longitude: Longitude,
LocalityID: LocalityID, Place: Place, place_id: place_id, CheckInFlag: CheckInFlag, PlaceName: PlaceName, friendsNameJob: friendsNameJob,
unitid: unitid, AllowReponseDocument: AllowReponseDocument, JobScheduleDate: JobScheduleDate, JobExpiryDate: JobExpiryDate, JobExpiryStatus: JobExpiryStatus,
ListingTopicsIDList: ListingTopicsIDList, IsPosted: IsPosted
},
async: false,
beforeSend: function () {
$("#JobTitle").val("");
$("#JobDescription").val("");
$("#joblocation").val("");
$("#sallrytypespan").val("");
$("#jobtypespan").val("");
$("#jonem").attr("value", "");
$("#jonem").text('');
$("#jobloc").attr("value", "");
$("#jobloc").text("");
$("#sallfrom").attr("value", "");
$("#sallfrom").text("");
$("#addquestion").val("");
$("#addquestion").text("");
$("#avilablestart").val("");
$("#addqqqqqqq").val("");
$("#addqqqqqqq").text("");
$("#jobtextarea").val("");
$("#jobtit").text("");
$("#sallfrom").attr("value", "");
$("#sallfrom").val("");
$("#sallto").text("");
$("#sallto").attr("value", "");
$("#sallrytypespan").text("");
$("#jobtypespan").text("");
$("#craetejob_grapevine").modal("close");
$("#craetejob_grapevine_next").modal("close");
},
success: function (response) {
var ListingId = response.ListingId;
if ($(".questionjobedit").find(".OpenQuesModal").length > 0) {
$(".OpenQuesModal").each(function () {
if ($(this).attr("questype") == "Edit") {
var QuestionID = $(this).attr("length");
var QuestionText = $(this).attr("addjobquestion");
var questypeedit = $(this).attr("questypeedit");
var QuestionReplyTypeID = "0";
if (questypeedit == "FreeText") {
QuestionReplyTypeID = "0";
}
else if (questypeedit == "YesorNo") {
QuestionReplyTypeID = "1";
}
else if (questypeedit == "MultipleChoice") {
QuestionReplyTypeID = "2";
}
UpdateQuestionForJobs(ListingId, QuestionID, QuestionText, QuestionReplyTypeID)
}
});
}
UpdatePageCoverPic(response.FeedID, ListingId);
$("#JobTitle").val("");
$("#JobDescription").val("");
$("#joblocation").val("");
$("#sallrytypespan").val("");
$("#jobtypespan").val("");
$("#jonem").attr("value", "");
$("#jonem").text('');
$("#jobloc").val();
$("#jobloc").text();
$("#addquestion").val("");
$("#addquestion").text("");
$("#avilablestart").val("");
$("#addqqqqqqq").val("");
$("#addqqqqqqq").text("");
$("#jobtextarea").val("");
$("#jobtit").text("");
$("#sallfrom").attr("value", "");
$("#sallfrom").val("");
$("#sallto").text("");
$("#sallto").attr("value", "");
$("#craetejob_grapevine_next").modal("close");
$("#craetejob_grapevine").modal("close");
var PostFeedChannelID = $("#user_FeedChannelID").val();
var PageType = $(this).attr("PageType");
if (PageType == "SinglePage") {
PostFeedChannelID = $("#SetTeamTitles").attr("feedchannel_id");
}
else {
PostFeedChannelID = $("#user_FeedChannelID").val();
}
BindPostedJobs(PostFeedChannelID, 0, 0, 0, 0);
PostJobShowonProfile(PostFeedChannelID);
M.toast({ html: "Job Saved in Drafts." }, 1000);
},
error: function (data) {
alert("Something Went Wrong...");
}
});
});
function UpdateQuestionForJobs(ListingId, QuestionID, QuestionText, QuestionReplyTypeID) {
var Place_ID = "";
$.ajax({
type: "POST",
url: "/workplace/UpdateQuestionForJobs",
data: { ListingId: ListingId, QuestionID: QuestionID, QuestionText: QuestionText, QuestionReplyTypeID: QuestionReplyTypeID },
async: false,
beforeSend: function () {
},
success: function (response) {
},
error: function (data) {
alert("Something Went Wrong...");
}
});
}
function crm_feed_ListingContractType() {
$http.get("/workplace/crm_feed_ListingContractType").then(function mySuccess(response) {
$scope.crm_feed_ListingContractType_data = response.data;
});
}
$(document).on("click", "#jobback", function () {
var Place = $("#LocationAutoComplete").val();
$("#joblocation").val(Place);
});
function getplaceId(Latitude, Longitude, Place, FeedID, LocalityID, CheckInFlag, PlaceName) {
var Place_ID = "";
$.ajax({
type: "POST",
url: "/workplace/GetPlaceID",
data: { Latitude: Latitude, Longitude: Longitude, Place: Place, FeedID: FeedID, LocalityID: LocalityID, CheckInFlag: CheckInFlag, PlaceName: PlaceName },
async: false,
beforeSend: function () {
},
success: function (response) {
Place_ID = response;
},
error: function (data) {
alert("Something Went Wrong...");
}
});
return Place_ID;
}
function JobTitleFilter(SearchText) {
$http.get("/workplace/JobTitleFilter?SearchText=" + SearchText).then(function mySuccess(response) {
$scope.JobTitleFilter_data = response.data;
});
}
function crm_Feed_Listing_TitleOptionsProcedure(SearchText) {
$http.get("/workplace/crm_Feed_Listing_TitleOptionsProcedure?FeedListCategoryID=1&ListingTitleOptions=" + SearchText).then(function mySuccess(response) {
});
}
function BindQuestionsjob(FeedChannelId) {
$http.get("/workplace/BindQuestionsjob?FeedChannelId=" + FeedChannelId).then(function mySuccess(response) {
$scope.BindQuestionsjob_data = response.data;
});
}
$(document).on("click", ".addquestionedit", function (e) {
var addQuestionText = $(this).attr("question");
var questionid = $(this).attr("questionid");
var communitygroupid = $(this).attr("communitygroupid");
$(".jobtextarea").attr("question", addQuestionText);
$(".jobtextarea").attr("questionid", questionid);
$(".jobtextarea").attr("communitygroupid", communitygroupid);
$(".jobtextarea").text(addQuestionText);
$(".jobtextarea").html(addQuestionText);
$(".jobtextarea").val(addQuestionText);
$(".jobtextarea").attr("value", addQuestionText);
$(".jobtextarea").attr("placeholder", addQuestionText);
$("#jobdone").attr("addquestion", "addquestion");
$(".jobtextarea").attr("value", addQuestionText);
$(".deletejobquestion").attr("question", addQuestionText);
$(".deletejobquestion").attr("questionid", questionid);
$(".deletejobquestion").attr("communitygroupid", communitygroupid);
$(document).on("click", "#gobackjobcancle", function () {
$(".deletejobquestion").removeAttr("question", addQuestionText);
$(".deletejobquestion").removeAttr("questionid", questionid);
$(".deletejobquestion").removeAttr("question", communitygroupid);
})
$(document).on("click", "#jobdone", function () {
var updatejobquestion = $(".jobtextarea").val();
var QuestionID = $(".jobtextarea").attr("questionid");
var communitygroupid = $(".jobtextarea").attr("communitygroupid");
$.ajax({
type: "POST",
url: "/workplace/UpdateJobQuestion",
data: { QuestionID: QuestionID, communitygroupid: communitygroupid, updatejobquestion: updatejobquestion },
success: function (data) {
var FeedChannelId = $("#post").attr("feedchannelid");
BindQuestionsjob(FeedChannelId);
}
});
});
e.stopImmediatePropagation();
});

$(document).on("click", ".freetextjob", function (e) {
$(this).attr("replaytype", "0");
$(".jobtextarea").val("");
$(".jobtextarea").attr("placeholder", "Please Type Question");
var FeedChannelId = $("#post").attr("feedchannelid");
BindQuestionsjob(FeedChannelId);
e.stopImmediatePropagation();
});
$(document).on("click", ".yesornoquestionjob", function () {
$(this).attr("replaytype", "1");
});

$(document).on("click", ".multipletypequestion", function () {
$(this).attr("replaytype", "2");
});
$(document).on("click", ".deletejobquestionfromfunction", function (e) {
var question = $(".deletejobquestion").attr("question");
var questionid = $(".deletejobquestion").attr("questionid");
var communitygroupid = $(".deletejobquestion").attr("communitygroupid");
$.ajax({
type: "POST",
url: "/workplace/DeleteJobQuestion",
data: { question: question, questionid: questionid, communitygroupid: communitygroupid },
success: function (data) {
$("#addquestiontype_createjob_grapevine").modal("close");
$(this).attr("replaytype", "0");
var FeedChannelId = $("#post").attr("feedchannelid");
BindQuestionsjob(FeedChannelId)
}
});
e.stopImmediatePropagation();
});
 
$(document).on("click", ".SelectAllMembers", function (e) {
var btnMember = $(this).attr("btnMember");
if ($(".MemberForPage[btnMember='" + btnMember + "']:checked").length == $(".MemberForPage[btnMember='" + btnMember + "']").length) {
$(".MemberForPage[btnMember='" + btnMember + "']").prop("checked", false);
$(this).html("Select All (" + $(".MemberForPage[btnMember='" + btnMember + "']").length + ")");
}
else {
$(".MemberForPage[btnMember='" + btnMember + "']").prop("checked", true);
$(this).html("Unselect All (" + $(".MemberForPage[btnMember='" + btnMember + "']").length + ")");
}
e.stopImmediatePropagation();
});
$(document).on("click", ".SelectGroupType", function (e) {
var GroupType = $(this).attr("GroupType");
var Grouptypeid = $(this).attr("Grouptypeid");
var catGrouptypeid = $(".GroupCategory").attr("Grouptypeid");
if (catGrouptypeid != Grouptypeid) {
$(".GroupCategory").html("");
$(".GroupCategory").attr("CategoryID", "0");
$(".GroupCategory").attr("Grouptypeid", "0");
}
$(".GroupType").html(GroupType);
$(".GroupType").attr("Grouptypeid", Grouptypeid);
crm_feed_GroupTypeCategoriesProcedure(Grouptypeid);
e.stopImmediatePropagation();
});
$(document).on("click", ".SelectGroupCategory", function (e) {
var CategoryDescription = "";
var CategoryID = "";
var Grouptypeid = "";
$(".SelectGroupCategory.fwcheck").each(function () {
if (CategoryDescription == "") {
CategoryDescription = $(this).attr("CategoryDescription");
CategoryID = $(this).attr("CategoryID");
}
else {
CategoryDescription = CategoryDescription + "," + $(this).attr("CategoryDescription");
CategoryID = CategoryID + "," + $(this).attr("CategoryID");
}
});
$(".SelectGroupCategory:not(.fwcheck)").each(function () {
var CategoryDescription1 = $(this).attr("CategoryDescription");
var CategoryID1 = $(this).attr("CategoryID");
CategoryDescription = CategoryDescription.replace("," + CategoryDescription1, "");
CategoryID = CategoryID.replace("," + CategoryID1, "");
});
$(".GroupCategory").html(CategoryDescription);
$(".GroupCategory").attr("CategoryID", CategoryID);
$(".GroupCategory").attr("Grouptypeid", Grouptypeid);
e.stopImmediatePropagation();
})
function crm_feed_GroupTypeCategoriesProcedure(GroupTypeID) {
$http.get("/workplace/crm_feed_GroupTypeCategoriesProcedure?CommunitygrouptypeID=" + GroupTypeID).then(function mySuccess(response) {
$scope.GetAllGroupCategory = response.data;
if (response.data.length > 0) {
$(".GroupCategoryDiv").removeClass("hide-im");
}
});
}

$(document).on("click", ".GetAllWebShare_Info", function (e) {
var FeedID = $(this).attr("FeedID");
GetAllWebShare_Info(FeedID);
e.stopImmediatePropagation();
});


function GetAllWebShare_Info(FeedID) {
$http.get("/workplace/GetLinkShareRecordInfo?FeedID=" + FeedID).then(function mySuccess(response) {
$scope.WebShare_Info = response.data;
});
}
$(document).on("click", ".FollowPage", function (e) {
var isFollow = $(this).attr("isFollow");
var FeedChannelID = $(this).attr("FeedChannelID");
if (isFollow == "1") {
if ($(this).attr("page") == undefined) {
$(this).html("Unfollow");
}
else {
$(this).html("<i class='material-icons circular-fonticon xs feel'> rss_feed</i>" +
"<div class='circular_title c_blue'>Unfollow </div>");
}
$(this).attr("isFollow", "0");
}
else {
if ($(this).attr("page") == undefined) {
$(this).html("Follow");
}
else {
$(this).html("<i class='material-icons circular-fonticon xs'> rss_feed</i>" +
"<div class='circular_title'>Follow </div>");
}
$(this).attr("isFollow", "1");
}
Follow_Friend(FeedChannelID, isFollow);
e.stopImmediatePropagation();
});

$(document).on("click", ".bindpostedjobsinglepage", function () {
WorkDetailForJobApply();
crm_Get_feed_Profile_PageDataforJobBind();
EducationDetailForJobApply();
$("#jobs_single_page").modal("open");
var FeedChannelID = $("#user_FeedChannelID").val();
var FeedID = $(this).attr("feedid");
var ListingByFeedChannelID = $(this).attr("ListingByFeedChannelID");
var ListingTopicID = $(this).attr("ListingTopicID");
var feedchanneltitle = $(this).attr("feedchanneltitle");
var place = $(this).attr("place");
var latitude = $(this).attr("latitude");
var longitude = $(this).attr("longitude");
var ListingContractType = $(this).attr("ListingContractType");
var ListingDescription = $(this).attr("ListingDescription");
var sallaryfrom = $(this).attr("sallaryfrom");
var sallartto = $(this).attr("sallartto");
var SallaryType = $(this).attr("SallaryType");
var FeedChannelTitle = $(this).attr("feedchanneltitle");
var FeedChannellogo = $(this).attr("feedchannellogo");
var DurationforSinglePage = $(this).attr("DurationforSinglePage");
var ButtonColor = $(this).attr("ButtonColor");
var FullWide = $(this).attr("FullWide");
var PageCategory = $(this).attr("PageCategory");
var ButtonIcon = $(this).attr("ButtonIcon");
var ButtonName = $(this).attr("ButtonName");
var Members = $(this).attr("Members");
var ListingTitle = $(this).attr("ListingTitle");
var FeedChannelParticiapntTypeID = $(this).attr("FeedChannelParticiapntTypeID");
var path = "https://cdn.grapevine.work/grapevine.work";
var addpath = path + FeedChannellogo;
var sallaryType = $(this).attr("SallaryType");
var ListingID = $(this).attr("ListingID");
var listingcommercial = $(this).attr("ListingCommercial");
$("#applyjobTitleForResponse").html(ListingTitle)
$("#applyjobContractTypeForResponse").html(ListingContractType);
$("#SalaryDetailsforResponse").html(listingcommercial);
$("#applyjobPageNameForResponse").html(FeedChannelTitle);
var ListingCategoryID = $(this).parent().parent().attr("ListingCategoryID");
ListingCategoryID = ListingCategoryID.replace(" ", "");
var StockUnitID = $(this).attr("stockunitid");
if (ListingContractType == "Sale") {
ListingCategoryID = 3;
}
$.ajax({
type: "GET",
url: "/workplace/GetSingleJobPartialPage",
data: { StockUnitID: StockUnitID, StockUnitVariantID: "0", FeedChannelID: ListingByFeedChannelID, ListingID: ListingID, ListingCategoryID: ListingCategoryID },
async: false,
success: function (response) {
$("#jobs_single_page").html(" ");
$("#jobs_single_page").append(response);
initializeMap(latitude, longitude);
var stockunitvariantmodel = $(".click_c_active").attr("stockunitvariantmodel");
$("#varriantModel").html(", " + stockunitvariantmodel);
}
});
if (ListingTopicID == "") {
ListingTopicID = 0;
}
$("#singlePagejobmap").text(place);
$("#jobapplysecondbutton").attr("ListingID", ListingID);
$(".singlejobbuttonName").attr("ListingID", ListingID);
$(".singlejobbuttonName").attr("ListingCategoryID", ListingCategoryID);
$(".singlejobbuttonNameFeed").attr("ListingCategoryID", ListingCategoryID);
$("#jobapplysecondbutton").attr("ListingID", ListingID);
$("#jobapplysecondbutton").text(ButtonName);
$("#singlejobtitle1").text(feedchanneltitle);
$(".SinglejobCommint").attr("FeedID", FeedID);
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { FeedChannelID: "0", ContactID: "", FeedBy: "", PageNo: "1", SearchID: "0", FeedID: FeedID, ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
async: false,
success: function (response) {
$("#LikeCommintShare").append(" ");
$("#LikeCommintShare").append(response);
setTimeout(function () { dom_pxvalue() }, 500);
}
});
$(".CheckBoxHideClass").addClass("hide");
$('#LikeCommintShare .carousel.carousel-slider').carousel({
fullWidth: true,
indicators: true,
}); 
});

function GetCuruselclass() {
$('.carousel_fullwidth.carousel.carousel-slider:not(.modal-carousel)').carousel({
fullWidth: true,
indicators: true,
});
}
function LoadMpan(latitude, longitude) {
var myLatlng = new google.maps.LatLng(longitude, latitude);
var myOptions = {
zoom: 4,
center: myLatlng,
mapTypeId: google.maps.MapTypeId.ROADMAP
}
map = new google.maps.Map(document.getElementById("map"), myOptions);
var marker = new google.maps.Marker({
position: myLatlng,
map: map,
title: "Fast marker"
});
}
$(document).on("click", ".gobackjobsinglepage", function (e) {
$("#singlejobtitle1").text("");
$("#singlejobtitle2").text("");
$("#jobsingleSallaryFrom").text("");
$("#jobsingleSallaryTo").text("");
$("#singlejobsallaryTime").text("");
$("#jobDescription").text("");
$("#jonsinglecontracttype").text("");
$("#SinglePageListedByLogo").attr("src", "");
$("#ListedByNAme").text("");
$("#ListedByNAme").text("");
$("#singlejobsallaryTime").text("");
$("#singlejobmembers").text("");
$("singlepagejobduration").text("");
$("#singlepagejobduration").text("");
$("#singlejobbuttonName").text("");
var FeedChannelID = $("#user_FeedChannelID").val();
BindPostedJobs(FeedChannelID, 0, 0, 0, 0);
e.stopImmediatePropagation();
});
$(document).on("click", ".bindpostedjob", function (e) {
var FeedChannelID = $("#user_FeedChannelID").val();
BindPostedJobs(0, 0, 0, 0, 0);
PostJobShowonProfile(FeedChannelID);
e.stopImmediatePropagation();
});
$(document).on("click", ".GetAllLifeEventFeeds", function (e) {
var FeedChannelID = urlParam("FeedChannelID");
var ObjectTypeID = "19";
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ParticipantTypeID: "0", ObjectTypeID: "19", FeedTypeID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
async: false,
success: function (response) {
$("#AllLifeEventsFeed").html(response);
}
});
e.stopImmediatePropagation();
});
$(document).on("click", ".MoreInfoClick", function () {
var ResponseStatusID = $(this).attr("ResponseStatusID");
if (ResponseStatusID == "12") {
modulebox_action($("#datainglikeunlike"), "right");
}
else if (ResponseStatusID == "11") {
modulebox_action($("#datainglikeunlike"), "left");
}
else if (ResponseStatusID == "15") {
modulebox_action($("#datainglikeunlike"), "up");
}
var Mode = $scope.MoreInformationMode;
if (Mode == "Feed") {
var ResponsebyListingID = $("#FeedDatingResponseByListingId").attr("ListingID");
var ListingID = $(this).attr("ListingID");
var ResponseByResponseStatusID = ResponseStatusID;
ResponseStatusID = "0";
var Image = $("#FeedDatingResponseByListingIdImage").attr("src");
var Title = $("#FeedDatingResponseByListingIdImage").html();
UpdateResponseDating(ListingID, ResponsebyListingID, ResponseStatusID, ResponseByResponseStatusID, Title, Image);
}
});

function UpdateResponseDating(ListingID, ResponsebyListingID, ResponseStatusID, ResponseByResponseStatusID, TitleFeed, ImageFeed) {
var ResponseName = $("#user_name").val();
var ResponseEmail = $("#user_email").val();
var ResponseMobile = $("#user_mobile").val();
var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
$.ajax({
url: "/workplace/SaveUserResponse",
data: {
ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: ResponsebyListingID, ResponseButtonID: "23",
ResponseStatusID: ResponseStatusID, ResponseByResponseStatusID: ResponseByResponseStatusID, Starred: "0", LabelID: "1", ResponseText: "",
ResponseName: ResponseName, ResponseEmail: ResponseEmail, ResponseMobile: ResponseMobile
},
success: function (Response) {
if (ResponseStatusID != "11" && ResponseByResponseStatusID != "11") {
var obj = $scope.DatingDetailsProfile._BindJobListingValueUnit[0]; 
var SenderListingID = ResponsebyListingID;
var RecieverListingID = ListingID;
var Like = "Liked";
if (ResponseStatusID == "12" || ResponseByResponseStatusID == "12") {
Like = "Liked";
}
else {
Like = "Super-Liked";
}
var Message = Title + " " + Like + " your profile. Check profile or respond now!~" + SenderListingID + "~" + RecieverListingID;
var UserFeedChannelID = ResponseByFeedChannelID;
var MyFeedChannelID = $scope.SingleMoreInformation.ListingByFeedChannelID;
SendMessageNotification(UserFeedChannelID, MyFeedChannelID, Message, "Dating", "0", "0", ImageFeed, TitleFeed);
}
}
});
}

$(document).on("click", ".singlejobbuttonName", function () {
var ListingCategoryID = $(this).attr("ListingCategoryID");
var ListCateID = $(this).attr("ListCateID");
var ListingID = $(this).attr("listingid");
var listingtitle = $(this).attr("listingtitle");
var ListingByFeedChannelID = $(this).attr("ListingByFeedChannelID");
if (ListingCategoryID == "9") {
$http.get("/workplace/GetDatingFeed?ListingID=" + ListingID).then(function mySuccess(response) {
$scope.SingleMoreInformation = response.data._BindJobListingValueUnit._BindJobListingValueUnit[0];
$scope.MoreInformationMode = "Feed";
$("#datematch_singleprofileinfo").modal("open");
$(".ShiftButton").addClass("topleft0px rot_90");
$(".ShiftButton").removeClass("bottomright0px");
});
var LoginFeedChannelID = $("#user_FeedChannelID").val();
GetDatingDetailsProfile(LoginFeedChannelID, "9", "0");
$(".ProfileSelectionFeedShowHide").removeClass("hide");
}
else {
var feedchanneltitle = $("#singlejobtitle2").text();
var singlejobtitle1 = $("#singlejobtitle1").text();
var singlejobtitle2 = $("#singlejobtitle2").text();
var jobsingleSallaryFrom = $("#jobsingleSallaryFrom").text();
var singlejobsallaryTime = $("#singlejobsallaryTime").text();
var jobsingleplaceName = $("#jobsingleplaceName").text();
var SinglePageListedByLogo = $("#SinglePageListedByLogo").attr("src");
var SallryType = $(".singlejobbuttonName").attr("sallarytype");
$("#SendJobButton").attr("ListingID", ListingID);
$("#SendJobButton").attr("listingtitle", listingtitle);
$("#SendJobButton").attr("ListingCategoryID", ListingCategoryID);
$("#SendJobButton").attr("ListingByFeedChannelID", ListingByFeedChannelID);
$("#applyjobFeedChannelTitleLogo").attr("src", SinglePageListedByLogo); 
$("#applyjobsallryfrom").text(jobsingleSallaryFrom);
$("#sallrytypeSingleJobPage").text(SallryType);
$("#jobsinglepageapply").modal("open");
if (ListingCategoryID == "1") {
$(".ResumeJob").removeClass("hide");
$(".EducationHistory").removeClass("hide");
$(".WorkExperience").removeClass("hide");
$(".DatingDetailsShowHide").addClass("hide");
$(".HomesShowHide").addClass("hide");
$(".ApplyText").html("Application");
}
else {
$(".ResumeJob").addClass("hide");
$(".EducationHistory").addClass("hide");
$(".WorkExperience").addClass("hide");
$(".HomesShowHide").addClass("hide");
if (ListingCategoryID == "2") {
$(".ApplyText").html("Offer");
}
else if (ListingCategoryID == "3") {
$(".ApplyText").html("Shop");
}
else if (ListingCategoryID == "7") {
$(".ApplyText").html("Homes");
$(".HomesShowHide").removeClass("hide");
}
}
}
});
function GetDatingDetailsProfile(ListingByFeedChannelID, ListingCategoryID, ListingID) {
$http.get("/workplace/GetDatingProfileData?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=" + ListingCategoryID + "&ListingID=" + ListingID).then(function mySuccess(response) {
$scope.DatingDetailsAllProfile = response.data;
var Usergender = $("#User_gender").attr("value");
if (Usergender = "Male") {
$(".genderDating[Gender='Man']").prop("checked", true);
}
else if (Usergender = "Female") {
$(".genderDating[Gender='Woman']").prop("checked", true);
}
else {
$(".genderDating[Gender='Transgender']").prop("checked", true);
}
$("#FeedDatingResponseByListingId").html($scope.DatingDetailsAllProfile._BindJobListingValueUnit[0].ListingTitle);
$("#FeedDatingResponseByListingId").attr("ListingID", $scope.DatingDetailsAllProfile._BindJobListingValueUnit[0].ListingID);
$("#FeedDatingResponseByListingIdImage").attr("src", $scope.DatingDetailsAllProfile._BindJobListingValueUnit[0]._BindImages[0].FeedObjectFilePath);

$(".UserDatingProfileMobileNumber").html($("#user_mobile").attr("value"));
$("#UserGenderDating").html($("#User_gender").attr("value"));
});
}
$(document).on("click", ".datingFeedprofileselection", function () {
var ListingTitle = $(this).attr("ListingTitle");
var ListingID = $(this).attr("ListingID");
var Image = $(this).find(".DatingFeedSelectedImage").attr("src");
$("#FeedDatingResponseByListingId").html(ListingTitle);
$("#FeedDatingResponseByListingId").attr("ListingID", ListingID);
$("#FeedDatingResponseByListingIdImage").attr("src", Image);

});
$(document).on("click", ".singlejobbuttonNameFeed", function () {
var ListCateID = $(this).attr("ListCateID");
var listingtitle = $(this).attr("listingtitle");
var ListingCategoryID = $(this).parent().parent().parent().parent().attr("ListingCategoryID");
var feedchannellogo = $(this).parent().parent().parent().parent().attr("feedchannellogo");
if (ListingCategoryID != undefined) {
ListingCategoryID = ListingCategoryID.replace(" ", "");
}
else {
ListingCategoryID = $(this).attr("ListCateID");
}
if (ListCateID == "9") {
var ListingID = $(this).attr("ListingID");
$http.get("/workplace/GetDatingFeed?ListingID=" + ListingID).then(function mySuccess(response) {
$scope.SingleMoreInformation = response.data._BindJobListingValueUnit._BindJobListingValueUnit[0];
$scope.MoreInformationMode = "Feed";
$("#datematch_singleprofileinfo").modal("open");
$(".ShiftButton").addClass("topleft0px rot_90");
$(".ShiftButton").removeClass("bottomright0px");
});
var LoginFeedChannelID = $("#user_FeedChannelID").val();
GetDatingDetailsProfile(LoginFeedChannelID, "9", "0");
$(".ProfileSelectionFeedShowHide").removeClass("hide");
}
else {
crm_Get_feed_Profile_PageDataforJobBind();
var ListingID = $(this).attr("ListingID");
var ListingTitle = $(this).attr("ListingTitle");
var ListingContractType = $(this).attr("ListingContractType");
var ListingCommercial = $(this).attr("ListingCommercial");
var FeedChannelTitle = $(this).attr("FeedChannelTitle");
$("#SendJobButton").attr("listingtitle", listingtitle);
if (ListingContractType == "Sale") {

}
else {
$("#applyjobTitleForResponse").html(ListingTitle)
$("#applyjobContractTypeForResponse").html(ListingContractType);
$("#SalaryDetailsforResponse").html(ListingCommercial);
$("#applyjobPageNameForResponse").html(FeedChannelTitle);

$("#SendJobButton").attr("ListingID", ListingID);
$("#SendJobButton").attr("ListingCategoryID", ListingCategoryID);
$("#applyjobFeedChannelTitleLogo").attr("src", feedchannellogo);
$("#jobsinglepageapply").modal("open");
}
if (ListingCategoryID == "1" || ListCateID=="1") {
WorkDetailForJobApply();
EducationDetailForJobApply();
$(".ResumeJob").removeClass("hide");
$(".EducationHistory").removeClass("hide");
$(".WorkExperience").removeClass("hide");
$(".ApplyText").html("Application");
$(".HomesShowHide").addClass("hide");
}
else {
$(".ResumeJob").addClass("hide");
$(".EducationHistory").addClass("hide");
$(".WorkExperience").addClass("hide");
$(".HomesShowHide").addClass("hide");
if (ListCateID == "2") {
$(".ApplyText").html("Offer");
}
else if (ListCateID == "3") {
$(".ApplyText").html("Shop");
}
else if (ListCateID == "7") {
$(".ApplyText").html("Homes");
$(".HomesShowHide").removeClass("hide");
}
}
}

});
$(document).on("click", "#jobapplysecondbutton", function () {
var feedchanneltitle = $("#singlejobtitle2").text();
var singlejobtitle1 = $("#singlejobtitle1").text();
var singlejobtitle2 = $("#singlejobtitle2").text();
var jobsingleSallaryFrom = $("#jobsingleSallaryFrom").text();
var singlejobsallaryTime = $("#singlejobsallaryTime").text();
var jobsingleplaceName = $("#jobsingleplaceName").text();
var SinglePageListedByLogo = $("#SinglePageListedByLogo").attr("src");
var SallryType = $(".singlejobbuttonName").attr("sallarytype");
var ListingID = $(this).attr("listingid");
$("#SendJobButton").attr("ListingID", ListingID);
$("#applyjobFeedChannelTitleLogo").attr("src", SinglePageListedByLogo);
$("#applyjobPageName").text(singlejobtitle2);
$("#applyjobTitle").text(singlejobtitle1);
$("#applyjobContractType").text(singlejobsallaryTime);
$("#applyjobsallryfrom").text(jobsingleSallaryFrom);
$("#sallrytypeSingleJobPage").text(SallryType);
});
$(document).on("click", "#jobsinglepageapply", function (e) {
$("#applyjobFeedChannelTitleLogo").attr("src", "");
$("#applyjobPageName").text("");
$("#applyjobTitle").text("");
$("#applyjobContractType").text("");
$("#applyjobsallryfrom").text("");
$("#sallrytypeSingleJobPage").text("");
e.stopImmediatePropagation();
});
function crm_Get_feed_Profile_PageDataforJobBind() {
$http.get("/workplace/crm_Get_feed_Profile_PageDataforJobBind").then(function mySuccess(response) {
$scope.crm_Get_feed_Profile_PageDataforJobBind_data = response.data;
});
}
function WorkDetailForJobApply() {
$http.get("/workplace/WorkDetailForJobApply").then(function mySuccess(response) {
$scope.WorkDetailForJobApply_data = response.data;
});
}

function EducationDetailForJobApply() {
$http.get("/workplace/EducationDetailForJobApply").then(function mySuccess(response) {
$scope.EducationDetailForJobApply_data = response.data;
});
}

function PostJobShowonProfile(FeedChannelID) {
$http.get("/workplace/PostJobShowonProfile?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
$scope.PostJobShowonProfile_data = response.data;
});
}
$(document).on("click", ".gotoEdituserFromJob", function () {
var Applicant_ID = $("#customer_applicant").val();
var ListingID = $("#SendJobButton").attr("ListingID");
var Path = window.location.href + "&JobListingID=" + ListingID;
window.location.href = "https://m.oxyzenhomes.com/Web/Edit_User_Profile?ContactID=" + Applicant_ID + "&WebsiteID=9&PrevPage=" + Path.replace(/&/g, "!").replace(/!/g, "~");
});
//Iska Alag Kaam Hai Index Page KE map Wala Function Nhi hai
function initMap(latitude, longitude) {
var uluru = { lat: latitude, lng: longitude }; 
var map = new google.maps.Map(
document.getElementById('map'), { zoom: 15, center: uluru }); 
var marker = new google.maps.Marker({ position: uluru, map: map });
}
$(document).on("click", ".postjobListing", function (e) {
var ListingID = $(this).attr("ListingID");
var ActionId = $(this).attr("ActionId");
$.ajax({
type: "GET",
url: "/workplace/crm_update_feed_listing_for_job",
data: { ListingID: ListingID, ActionId: ActionId },
success: function (data) {
var FeedChannelID = $("#user_FeedChannelID").val();
BindPostedJobs(FeedChannelID, 0, 0, 0, 0);
PostJobShowonProfile(FeedChannelID);
}
});
e.stopImmediatePropagation();
});
$(document).on("click", ".ExpirejobListing", function (e) {
var ListingID = $(this).attr("ListingID");
var ActionId = $(this).attr("ActionId");
$.ajax({
url: "/workplace/crm_update_feed_listing_for_job",
data: { ListingID: ListingID, ActionId: ActionId },
success: function (data) {
var FeedChannelID = $("#user_FeedChannelID").val();
BindPostedJobs(FeedChannelID, 0, 0, 0, 0);
PostJobShowonProfile(FeedChannelID);
}
});
e.stopImmediatePropagation();
});
$(document).on("click", ".removejobListing", function (e) {
var ListingID = $(this).attr("ListingID");
var ActionId = $(this).attr("ActionId");
$.ajax({
url: "/workplace/crm_update_feed_listing_for_job",
data: { ListingID: ListingID, ActionId: ActionId },
success: function (data) {
var FeedChannelID = $("#user_FeedChannelID").val();
BindPostedJobs(FeedChannelID, 0, 0, 0, 0);
PostJobShowonProfile(FeedChannelID);
}
});
e.stopImmediatePropagation();
});
//$(document).on("click", ".GetAllFriendRequestFromNotification", function (e) {
//var isEarlier = $(this).attr("isEarlier");
//var IsBirthday = $(this).attr("IsBirthday");
//var IsFriendRequest = $(this).attr("IsFriendRequest");
//var IsRecent = $(this).attr("IsRecent");
//var FeedChannelID = $("#user_FeedChannelID").val();
//var PageType = $(this).attr("PageType");
//var PageFeedChannelID = "0";
//if (PageType == "PageSinglePage") {
//PageFeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
//}
//else {
//PageType = "";
//}
//GetAllNotification(FeedChannelID, "0", IsRecent, IsFriendRequest, isEarlier, IsBirthday, PageFeedChannelID, PageType);
//e.stopImmediatePropagation();
//});
//function GetAllNotification(FeedChannelID, NotificationID, IsRecent, IsFriendRequest, isEarlier, IsBirthday, PageFeedChannelID, PageType) {
//if (PageFeedChannelID == "undefined" || PageFeedChannelID == undefined || PageFeedChannelID == null || PageFeedChannelID == "null") {
//PageFeedChannelID = "0";
//}
//if (PageType == "undefined" || PageType == undefined || PageType == null || PageType == "null") {
//PageType = "";
//}
//$.ajax({
//type: "GET",
//url: "/workplace/crm_get_feed_notifications",
//data: { FeedChannelID: FeedChannelID, NotificationID: NotificationID, IsRecent: IsRecent, IsFriendRequest: IsFriendRequest, isEarlier: isEarlier, IsBirthday: IsBirthday, PageFeedChannelID: PageFeedChannelID, PageType: PageType },
//async: false,
//success: function (response) {
//$("#AllRequestNotification").html(response);
//$(".notificationdiv").each(function () {
//if ($(this).html().trim() == "") {
//$(this).remove();
//}
//});
////}
//$("#AllFriendRequestsNotification").find(".GetAllFriendRequestFromNotification").hide();
//$("#AllFriendRequestsNotification").find(".GetAllFriendRequestFromNotification").removeClass("d-block");
//}
//})
//    }
   
$(document).on("click", "#postjobedit", function (e) { 
var insertmode = 0;
var ListingID = $("#postjobedit").attr("ListingID");
var FeedId = $("#postjobedit").attr("FeedID");
var JobTitle = $("#jobtit").val();
var JobCategory = $('#SelectJobCategory option:selected').text();
var JobScheduleDate = $("#JobScheduleDate").val();
var JobExpiryDate = $("#JobExpiryDate").val();
var JobExpiryStatus = $("#JobExpiryStatus").prop("checked")
if (JobExpiryStatus == true) {
JobExpiryStatus = 1;
}
else {
JobExpiryStatus = 0;
}
var ListingTopicsIDList = $("#TopicListForJobs").attr("feedlisttopicid");
if (JobTitle == "") {
M.toast({ html: 'Job posts require a job title to be published!', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
$("#post").addClass("disabled");
return false;
}
var JobDescription = $("#JobDescription").val();
if (JobDescription == '') {
M.toast({ html: 'Job posts require a job description to be published!', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
$("#post").addClass("disabled");
return false;
}
var joblocation = $("#jobloc").val();
if (joblocation == '') {
M.toast({ html: 'Please include a location for the job you hiring for', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
$("#post").addClass("disabled");
return false;
}
var sallfrom = $("#sallfrom").val();
if (sallfrom == undefined) {
M.toast({ html: 'Please Fill Salary for job published', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
$("#post").addClass("disabled");
return false;
}
var sallto = $("#sallto").val();
var sallrytypespan = $("#sallrytypespan").val();
if (sallrytypespan == '') {
M.toast({ html: 'please fill salary Type', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
$("#post").addClass("disabled");
return false;
}
var jobtypespan = $("#jobtypespan").val();
if (jobtypespan == undefined) {
M.toast({ html: 'please fill job type Type', completeCallback: function () { $("#post").removeClass("disabled") } }, 1000);
$("#post").addClass("disabled");
return false;
}
var jonem = $("#jonem").attr("value");
var friendsNameJob = $("#jonem").text();
var addquestion = $("#addquestion").val();
var avilablestart = $("#avilablestart").val();
var addqqqqqqq = $("#addqqqqqqq").val();
var jobId = $("#CommonJobsPages").attr("FeedListCategoryID");
var FeedChannelID = $("#SetTeamTitles").attr("feedchannel_id");
var listingcontracttypeid = $("#jobtypespan").attr("listingcontracttypeid");
var ResponseContactFeedChannelID = $("#jonem").attr("value");
var Latitude = $("#LocationAutoComplete").attr("Latitude");
if (Latitude == undefined) {
Latitude = 0;
}
var Longitude = $("#LocationAutoComplete").attr("Longitude");
if (Longitude == undefined) {
Longitude = 0;
}
$('#jobloc').val(Place);
$('#jobloc').attr('value', Place);
$('#jobloc').text(Place);
var Place = $("#LocationAutoComplete").val();
var split = [];
split = Place.split(",");
var PlaceName = split[0];
if (PlaceName == undefined) {
PlaceName = '';
}
var CheckInFlag = $("#LocationAutoComplete").attr("CheckInFlag");
if (CheckInFlag == undefined) {
CheckInFlag = 0;
}
var place_id = getplaceId(Latitude, Longitude, '', '', '', '', '');
if (place_id == undefined) {
place_id = 0;
}
var LocalityID = GetLocalityID(Place);
if (LocalityID == undefined) {
LocalityID = 0;
}
var unitid = $("#sallrytypespan").attr("unitid");
var AllowReponseDocument = "";
if ($("#ResumeYesNo").prop('checked') == true) {
AllowReponseDocument = 1;
} else {
AllowReponseDocument = 0;
}
Place = $("#LocationAutoComplete").val();
var IsPosted = "0";
$.ajax({
type: "POST",
url: "/workplace/updatejobs",
data: {
insertmode: insertmode, feedchannelid: feedchannelid, ListingCategoryID: ListingCategoryID, ListingTitle: ListingTitle, ListingDescription: ListingDescription, ListingContractType: ListingContractType,
ListingValueFrom: ListingValueFrom, ListingValueTo: ListingValueTo, Latitude: Latitude, Longitude: Longitude, Place: Place, PlaceName: PlaceName, CheckInFlag: CheckInFlag,
ResponseContactFeedChannelID: ResponseContactFeedChannelID, place_id: place_id, LocalityID: LocalityID, ListingValueUnitID: ListingValueUnitID, FeedId: FeedId, ListingID: ListingID, IsPosted: IsPosted
},
async: false,
beforeSend: function () {
},
success: function (response) {
var ListingId = response.ListingId;
if ($(".questionjobedit").find(".OpenQuesModal").length > 0) {
$(".OpenQuesModal").each(function () {
if ($(this).attr("questype") == "Edit") {
var QuestionID = $(this).attr("length");
var QuestionText = $(this).attr("addjobquestion");
var questypeedit = $(this).attr("questypeedit");
var QuestionReplyTypeID = "0";
if (questypeedit == "FreeText") {
QuestionReplyTypeID = "0";
}
else if (questypeedit == "YesorNo") {
QuestionReplyTypeID = "1";
}
else if (questypeedit == "MultipleChoice") {
QuestionReplyTypeID = "2";
}
UpdateQuestionForJobs(ListingId, QuestionID, QuestionText, QuestionReplyTypeID)
}
});
}
UpdatePageCoverPic(response.FeedID, ListingId);
$("#JobTitle").val("");
$("#JobDescription").val("");
$("#joblocation").val("");
$("#sallrytypespan").val("");
$("#jobtypespan").val("");
$("#jonem").attr("value", "");
$("#jonem").text('');
$("#jobloc").val("");
$("#jobloc").text("");
$("#addquestion").val("");
$("#addquestion").text("");
$("#avilablestart").val("");
$("#addqqqqqqq").val("");
$("#addqqqqqqq").text("");
$("#jobtextarea").val("");
$("#jobtit").text("");
$("#sallfrom").attr("value", "");
$("#sallfrom").val("");
$("#sallto").text("");
$("#sallto").attr("value", "");
$("#postjobedit").removeAttr("feedid");
$("#postjobedit").removeAttr("feedid");
$("#postjobedit").removeAttr("listingid");
$("#postjobedit").removeAttr("listingid");
$("#jobloc").removeAttr("listingid");
$("#jobloc").removeAttr("latitude");
$("#jobloc").removeAttr("longitude");
$("#sallrytypespan").removeAttr("unitid");
$("#jobtypespan").removeAttr("value");
$("#jobtypespan").text("");
$("#jobtypespan").removeAttr("listingcontracttypeid");
$("#sallrytypespan").text("");
$("#sallfrom").text("");
$(".posteditjobs").attr("id", "post");
$("#craetejob_grapevine").modal("close");
var FeedChannelID = $("#user_FeedChannelID").val();
BindPostedJobs(FeedChannelID, 0, 0, 0, 0);
PostJobShowonProfile(FeedChannelID);
},
error: function (data) {
alert("Something Went Wrong...");
}
});
e.stopImmediatePropagation();
});
//$(document).on("click", ".Updatenotification", function (e) {
//var NotificationID = $(this).attr("NotificationID");
//$(this).removeClass("lightblue");
//var Trigger = $(this).attr("Triggers");
//if (Trigger == "birthday") {
//var Title = $(this).attr("Title");
//var FeedChannelID = $(this).attr("ByFeedChnnelID");
//$("#AllFriendRequestsNotification").modal("close");
//$('#gravine_browser').modal("open");
//var Applicant_ID = $("#customer_applicant").val();
//$("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&friendname=" + Title + "&Page=" + Trigger + "&ContactID=" + Applicant_ID + "&backpage=" + window.location.href.replace(/&/g, "!"));
//$("body").css("overflow", "hidden");
//$(".pageloader").removeClass("showloader");
//document.getElementById('gravine_browser_iframe').onload = function () {
//$("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
//$("iframe[name=gravine_browser]").contents().find("#backtohome").show();
//$("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
//var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#backtohome");
//var Post_Feed = $("iframe[name=gravine_browser]").contents().find("#Post_Feed");
//var SaveAsDraft = $("iframe[name=gravine_browser]").contents().find("#SaveAsDraft");
//var discardpostingpostfromback = $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback"); 
//$(SaveAsDraft).click(function () {
//$("body").css("overflow", "scroll");
//$("#gravine_browser_iframe").html("");
//$(".pageloader").removeClass("showloader");
//$('#gravine_browser').modal("close");
//})
//$(discardpostingpostfromback).click(function () {
//if (!$(Post_Feed).hasClass("enable-valid-enable")) {
//$("body").css("overflow", "scroll");
//$("#gravine_browser_iframe").html("");
//$(".pageloader").removeClass("showloader");
//$('#gravine_browser').modal("close");
//}
//})
//$(backtohomefromiframe).click(function () {
//var SavePost = $(backtohomefromiframe).attr("SavePost");
//if (!SavePost) {
//$("body").css("overflow", "scroll");
//$("#gravine_browser_iframe").html("");
//$(".pageloader").removeClass("showloader");
//$('#gravine_browser').modal("close");
//}
//});
//$(Post_Feed).click(function () {
//$(".pageloader").addClass("showloader")
//setTimeout(function () {
//$("body").css("overflow", "scroll");
//$("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");
//GetAllFeedsSearch("", "");
//$(".pageloader").removeClass("showloader");
//$('#gravine_browser').modal("close");
//}, 5000);
//});
//};
//}
//UpdateNotification(NotificationID, "1");
//e.stopImmediatePropagation();
//});
//$(document).on("click", ".RemoveNotification", function (e) {
//var NotificationID = $(this).attr("NotificationID");
//$(".Updatenotification").removeClass("lightblue");
//UpdateNotification(NotificationID, "2");
//M.toast({ html: "Notification Removed." }, 1000);
//$("#notification_dot_option").modal("close");
//$(".notificationdiv[NotificationID='" + NotificationID + "']").remove();
//e.stopImmediatePropagation();
//});
//function UpdateNotification(NotificationID, ActionID) {
//$.ajax({
//type: "GET",
//url: "/workplace/crm_update_feed_notifcations",
//data: { NotificationID: NotificationID, ActionID: ActionID },
//async: false,
//success: function (response) {
//}
//});
//}
//$(document).on("click", ".NotificationMore", function (e) {
//var profile_pic = $(this).attr("profile_pic");
//var alt_firstleter = $(this).attr("firstleter");
//var NotificationID = $(this).attr("NotificationID");
//var NotificationText = $(this).attr("NotificationText");
//var FeedChannelTitle = $(this).attr("FeedChannelTitle");
//$("#NotificationImage").attr("src", profile_pic);
//$("#NotificationImage").attr("alt_firstleter", alt_firstleter);
//$(".NotificationString").html(NotificationText);
//$(".FeedChannelTitle").html(" " + FeedChannelTitle);
//$(".RemoveNotification").attr("NotificationID", NotificationID);
//e.stopImmediatePropagation();
//});
$(document).on("click", ".PostByOption", function (e) {
var PostBy = $(this).attr("PostsBy");
$(".PostSelectedOption").html(PostBy);
$(".PostSelectedOption").attr("PostsBy", PostBy);
e.stopImmediatePropagation();
});

$(document).on("click", "#ProfileFeedFilter", function (e) {
var PostSelectedOption = $(".PostSelectedOption").attr("PostsBy");
var ContactID = "";
var ExcludeContactID = "0";
if (PostSelectedOption == "You") {
ContactID = $("#customer_applicant").val();
}
else if (PostSelectedOption == "Other") {
ContactID = $("#customer_applicant").val();
ExcludeContactID = "1";
} else {
ContactID = "";
ExcludeContactID = "0";
}
var FeedChannelID = urlParam("FeedChannelID");
var TaggedOnly = "0";
if ($(".TaggedPost").prop("checked") == true) {
TaggedOnly = "1";
}
$.ajax({
type: "GET",
url: "/workplace/GetAllFeeds",
data: { FeedChannelID: FeedChannelID, ContactID: ContactID, FeedBy: "", PageNo: "1", SearchID: "0", FeedID: "0", ActivityID: "0", ListingID: "0", Isposted: "1", ExcludeContactID: ExcludeContactID, DateUpto: "0", TaggedOnly: TaggedOnly },
async: false,
success: function (response) {
$("#allfeeds").html(response);
$("#filterpostupload").modal("close");
}
});

e.stopImmediatePropagation();
});
$(document).on("change", "#GroupCoverPhoto", function () {
    resizePhotos(this).then((response) => {
        var fileUpload = $("#GroupCoverPhoto").get(0);
        var files = fileUpload.files;
        $(".coverphoto").attr("src", URL.createObjectURL(files[0]));
    });
});
$(document).on("click", ".GetGroupType", function (e) {
Get_Crm_FeedWorkTeamType();
GetPrivacyType("7");
GetMyFriends("0");
GetAllCoworkers("0");
e.stopImmediatePropagation();
});
    function GetSelectedBusiness() {
        var LastUsedEntityFeedChannelID = $("#LastUsedEntityFeedChannelID").val();
        if (LastUsedEntityFeedChannelID != "" && LastUsedEntityFeedChannelID != undefined && LastUsedEntityFeedChannelID != "0") {

            $http.get("/workplace/GetAllBusiness?EntityFeedChannelID=" + LastUsedEntityFeedChannelID).then(function mySuccess(response) {
                $scope.EntitySelected = response.data._List_EntityList;
            });
        }
        else {
            $scope.EntitySelected = [];
        }
    }
$(document).on("click", ".GetWorkTeamType", function (e) {
Get_Crm_FeedWorkTeamType();
GetPrivacyType("9");
GetMyFriends("0");
GetAllCoworkers("0");
Get_EntityListWorkteam();
GetAllBusiness();
e.stopImmediatePropagation();
});
function GetAllBusiness() {
$http.get("/workplace/GetAllBusiness").then(function mySuccess(response) {
$scope.EntityList = response.data;
var LastUsedEntityFeedChannelID = $("#LastUsedEntityFeedChannelID").val();
var Data = $scope.EntityList._List_EntityList;
    if (LastUsedEntityFeedChannelID != "" && LastUsedEntityFeedChannelID != undefined && LastUsedEntityFeedChannelID != "0") {

        $.ajax({
            url: "/workplace/crm_feed_Get_FeedChannel_Details",
            type: 'GET',
            data: { EntityFeedChannelID: LastUsedEntityFeedChannelID },
            async: true,
            success: function (response) {
                if (response.length > 0) {
                    var Logo = response[0].Logo;
                    var Title = response[0].Title;
                    var FeedChannelID = response[0].FeedChannelID;
                    
                    $(".WorkteamCompanyPageID").html(Title);
                    $(".WorkteamCompanyPageID").attr("FeedChannel_ID", FeedChannelID);
                    $(".BindWorkteamMember").attr("FeedChannel_ID", FeedChannelID);
                    $(".WorkteamCompanyPageLogo").attr("src", Logo);
                }
            }
        });

}
});
}
$(document).on("keyup", "#SearchBusinessText", function (e) {
var SearchString = $(this).val();
var PageID = $scope.EntityList.PageID;
if (SearchString.length > 3) {
GetAllBusinessSearch(SearchString, PageID, "20");
}
});
$("#AllBusiness").scroll(function (e) {
var windowheight = $(this).height();
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $(this).scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageID = $scope.EntityList.PageID;
PageID = parseInt(PageID) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
var SearchString = $("#SearchBusinessText").val();
GetAllBusinessSearch(SearchString, PageID, "20");
}
} else { }
});
function GetAllBusinessSearch(SearchString, PageID, PageSize){
$http.get("/workplace/GetAllBusiness?SearchString=" + SearchString + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
refreshsuggested = 0;
if (PageID == "1") {
$scope.EntityList = response.data;
$scope.EntityList.PageID = response.data.PageID;
}
else {
$scope.EntityList._List_EntityList = $scope.EntityList._List_EntityList.concat(response.data._List_EntityList);
$scope.EntityList.PageID = $scope.EntityList.PageID.concat(response.data.PageID);
}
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
$.ajax({
url: "/workplace/crm_feed_Get_FeedChannel_Details",
type: 'GET',
data: { EntityFeedChannelID: EntityFeedChannelID },
async: true,
success: function (response) {
if (response.length > 0) {
var Logo = response[0].Logo;
var Title = response[0].Title;
var FeedChannelID = response[0].FeedChannelID;
$(".WorkteamCompanyPageID").html(Title);
$(".WorkteamCompanyPageID").attr("FeedChannel_ID", FeedChannelID);
$(".BindWorkteamMember").attr("FeedChannel_ID", FeedChannelID);
$(".WorkteamCompanyPageLogo").attr("src", Logo);
}
}
});
}
});
}
});
}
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
    $(document).on("click", ".GetAllEntities", function (e) {
        $scope.EntityID = $("#EntityID").val();

        ProfileCompanyAdd(0);//ready
        GetSelectedBusiness();
        GetAllBusiness();

        $.ajax({
            url: "/workplace/GetLedgerBalance",
            type: 'GET',
            data: {},
            async: true,
            success: function (response) {
                $("#BalanceAmount").html("");
                if (response.length > 0) {
                    $("#BalanceAmount").html('<i class="fa fa-inr"></i>' + '' + response[0].Amount);
                }
            }
        });
        e.stopImmediatePropagation();
    });

function Get_EntityList() {
$http.get("/workplace/Get_EntityList").then(function mySuccess(response) {
$scope.EntityList = response.data;
});
}
$(document).on("click", ".GetBookmarks", function (e) {
var LoginFeedChannelID = $("#user_FeedChannelID").val();
crm_get_geed_bookmarks(LoginFeedChannelID);
e.stopImmediatePropagation();
});
function crm_get_geed_bookmarks(LoginFeedChannelID) {
$http.get("/workplace/crm_get_geed_bookmarks?LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
$scope.Bookmarks = response.data;
});
}

$(document).on("click", ".Setmaplocation", function (e) {
var Longitude = $(this).attr("Longitude");
var Latitude = $(this).attr("Latitude");
$("#Latitude").val(Latitude);
$("#Longitude").val(Longitude);
e.stopImmediatePropagation();
});

$(document).on("click", ".GetPrivacyTimelineSetting", function () {
GetAllSuggested("", "1");
});

var ContactID = "";
var Activity_FuturePostVisibilityVID = 0;
var Activity_LimitPastPostsVID = 0;
var Activity_WhocanSeeyoufollowVID = 0;
var Activity_WhocanseestoriesVID = 0;
var Activity_WhocanseehighlightsVID = 0;
var Find_Contact_SendFriendRequestVID = 0;
var Find_Contact_SeeFriendsListVID = 0;
var Find_Contact_EmailLookupVID = 0;
var Find_Contact_PhoneNumberLookupVID = 0;
var Find_Contact_ExternalSearchengineLinking = 0;
var TimelineWhoCanPostVID = 0;
var TimelineWhoCanSeeVID = 0;
var TimelineAllowOtherstoshareyourPosts = 0;
var TaggingWhoCanseepostsVID = 0;
var TaggingAudienceVID = 0;
var ReviewTagsPeopleAdd = 0;
var ReviewTaggedinPosts = 0;
var PublicPostsWhoCanFollowVID = 0;
var PublicPostsCommentVID = 0;
var PublicProfileInfoVID = 0;
$(document).on("click", ".GetPrivacySettings", function (e) {
GetPrivacySettings();
    GetAllCustomListRecIndex("0");
e.stopImmediatePropagation();
}); 
function GetPrivacySettings(e) {
$http.get("/workplace/GetPrivacySetting").then(function mySuccess(response) {
$scope.GetPrivacySettings = response.data;
Activity_LimitPastPostsVID = response.data[0].Activity_LimitPastPostsVID;
Activity_WhocanSeeyoufollowVID = response.data[0].Activity_WhocanSeeyoufollowVID;
if (Activity_WhocanSeeyoufollowVID != 0) {
$("input[name='ActivityFollowing'][visibility='" + Activity_WhocanSeeyoufollowVID + "']").attr("checked", "checked");
}
Activity_WhocanseestoriesVID = response.data[0].Activity_WhocanseestoriesVID;
if (Activity_WhocanseestoriesVID == 3 || Activity_WhocanseestoriesVID == 4 || Activity_WhocanseestoriesVID == 8) {
$("input[name='ActivityStory'][visibility='" + Activity_WhocanseestoriesVID + "']").attr("checked", "checked");
}
Activity_WhocanseehighlightsVID = response.data[0].Activity_WhocanseehighlightsVID;
if (Activity_WhocanseehighlightsVID == 3 || Activity_WhocanseehighlightsVID == 4 || Activity_WhocanseehighlightsVID == 8) {
$("input[name='ActivityHighlights'][visibility='" + Activity_WhocanseehighlightsVID + "']").attr("checked", "checked");
}
Find_Contact_SendFriendRequestVID = response.data[0].Find_Contact_SendFriendRequestVID;
if (Activity_WhocanseehighlightsVID != 0) {
$("input[name='FriendRequest'][visibility='" + Find_Contact_SendFriendRequestVID + "']").attr("checked", "checked");
}
Find_Contact_SeeFriendsListVID = response.data[0].Find_Contact_SeeFriendsListVID;
if (Activity_WhocanseehighlightsVID != 0) {
$("input[name='FriendList'][visibility='" + Find_Contact_SeeFriendsListVID + "']").attr("checked", "checked");
}
Find_Contact_EmailLookupVID = response.data[0].Find_Contact_EmailLookupVID;
if (Activity_WhocanseehighlightsVID != 0) {
$("input[name='PrivacyEmail'][visibility='" + Find_Contact_EmailLookupVID + "']").attr("checked", "checked");
}
Find_Contact_PhoneNumberLookupVID = response.data[0].Find_Contact_PhoneNumberLookupVID;
if (Activity_WhocanseehighlightsVID != 0) {
$("input[name='PrivacyPhoneNum'][visibility='" + Find_Contact_PhoneNumberLookupVID + "']").attr("checked", "checked");
}
Find_Contact_ExternalSearchengineLinking = response.data[0].Find_Contact_ExternalSearchengineLinking;
if (Find_Contact_ExternalSearchengineLinking == true) {
$("#PrivacySearchEngine:checkbox").prop("checked", true);
Find_Contact_ExternalSearchengineLinking = 1;
}
if (Find_Contact_ExternalSearchengineLinking == false) {
$("#PrivacySearchEngine:checkbox").prop("checked", false);
Find_Contact_ExternalSearchengineLinking = 0;
}

TimelineWhoCanPostVID = response.data[0].TimelineWhoCanPostVID;
if (TimelineWhoCanPostVID != 0) {
$("input[name='CanPostTimeline'][visibility='" + TimelineWhoCanPostVID + "']").attr("checked", "checked");
}
TimelineWhoCanSeeVID = response.data[0].TimelineWhoCanSeeVID;
if (TimelineWhoCanSeeVID != 0) {
$("input[name='SeePostTimeline'][visibility='" + TimelineWhoCanSeeVID + "']").attr("checked", "checked");
}
TimelineAllowOtherstoshareyourPosts = response.data[0].TimelineAllowOtherstoshareyourPosts;
if (TimelineAllowOtherstoshareyourPosts == true) {
TimelineAllowOtherstoshareyourPosts = 1;
$("input[name='OtherstoshareyourPosts'][visibility='" + TimelineAllowOtherstoshareyourPosts + "']").attr("checked", "checked");
}
if (TimelineAllowOtherstoshareyourPosts == false) {
TimelineAllowOtherstoshareyourPosts = 0;
$("input[name='OtherstoshareyourPosts'][visibility='" + TimelineAllowOtherstoshareyourPosts + "']").attr("checked", "checked");
}

TaggingWhoCanseepostsVID = response.data[0].TaggingWhoCanseepostsVID;
if (TaggingWhoCanseepostsVID != 0) {
$("input[name='TagPostTimeline'][visibility='" + TaggingWhoCanseepostsVID + "']").attr("checked", "checked");
}
TaggingAudienceVID = response.data[0].TaggingAudienceVID;
if (TaggingAudienceVID != 0) {
$("input[name='TagSeePost'][visibility='" + TaggingAudienceVID + "']").attr("checked", "checked");
}
ReviewTagsPeopleAdd = response.data[0].ReviewTagsPeopleAdd;
if (ReviewTagsPeopleAdd == true) {
$("#ReviewAddPeople:checkbox").prop("checked", true);
ReviewTagsPeopleAdd = 1;
}
if (ReviewTagsPeopleAdd == false) {
$("#ReviewAddPeople:checkbox").prop("checked", false);
ReviewTagsPeopleAdd = 0;
}
ReviewTaggedinPosts = response.data[0].ReviewTaggedinPosts;
if (ReviewTaggedinPosts == true) {
$("#ReviewPost:checkbox").prop("checked", true);
ReviewTaggedinPosts = 1;
}
if (ReviewTagsPeopleAdd == false) {
$("#ReviewAddPeople:checkbox").prop("checked", false);
ReviewTaggedinPosts = 0;
}
PublicPostsWhoCanFollowVID = response.data[0].PublicPostsWhoCanFollowVID;
if (TaggingAudienceVID != 0) {
$("input[name='PublicPost'][visibility='" + PublicPostsWhoCanFollowVID + "']").attr("checked", "checked");
}
PublicPostsCommentVID = response.data[0].PublicPostsCommentVID;
if (TaggingAudienceVID != 0) {
$("input[name='PublicPostComment'][visibility='" + PublicPostsCommentVID + "']").attr("checked", "checked");
}
PublicProfileInfoVID = response.data[0].PublicProfileInfoVID;
if (TaggingAudienceVID != 0) {
$("input[name='PublicProfileInfo'][visibility='" + PublicProfileInfoVID + "']").attr("checked", "checked");
}

});
}
$(document).on("click", ".ExceptFriendsModal", function (e) {
var param = $(this).attr("param");
$(".PrivacyFriendsExcept").attr("param", param);
$("#Privacyfriendsexcept").modal("open");
e.stopImmediatePropagation();
});
$(document).on("click", ".SpecificFriendsModal", function (e) {
var param = $(this).attr("param");
$(".PrivacySpecificFriends").attr("param", param);
$("#Privacyspecificfriends").modal("open");
e.stopImmediatePropagation();
});
$(document).on("click", ".CustomFriendsModal", function (e) {
var param = $(this).attr("param");
$(".PrivacyCustomfriends").attr("param", param);
$("#PrivacyCustomfriends").modal("open");
e.stopImmediatePropagation();
});
$(document).on("click", ".UpdateLimitPastPost", function (e) {
var visibility = $(this).attr("visibility");
Activity_LimitPastPostsVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});

$(document).on("change", ".ActivityFollowing", function (e) {
var visibility = $(this).attr("visibility");
Activity_WhocanSeeyoufollowVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", ".ActivityStory", function (e) {
var visibility = $(this).attr("visibility");
Activity_WhocanseestoriesVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", ".ActivityHighlights", function (e) {
var visibility = $(this).attr("visibility");
Activity_WhocanseehighlightsVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", ".FriendRequest", function (e) {
var visibility = $(this).attr("visibility");
Find_Contact_SendFriendRequestVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", ".FriendList", function (e) {
var visibility = $(this).attr("visibility");
Find_Contact_SeeFriendsListVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", ".PrivacyEmail", function (e) {
var visibility = $(this).attr("visibility");
Find_Contact_EmailLookupVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", ".PrivacyPhoneNum", function (e) {
var visibility = $(this).attr("visibility");
Find_Contact_PhoneNumberLookupVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", "#PrivacySearchEngine", function (e) {
if ($(this).prop("checked") == true) {
var visibility = 1;
}
else {
var visibility = 0;
}
Find_Contact_ExternalSearchengineLinking = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", ".PrivacyFriendsExcept", function (e) {
$this = $(this)
var param = $this.attr("param");
if ($(".PrivacyFriendsExcept:checked").length > 0) {
$(".tooltipped").html("<i class='material-iconsrectbadge-icon'>people</i> Friends; except:" + $($(".PrivacyFriendsExcept:checked")[0]).attr("fname"));
if (param == "FriendsList") {
$(".FriendList").removeAttr("checked");
$(".FriendList").prop("checked", false);
$(".FriendList[visibility='5']").prop("checked", true);
Find_Contact_SeeFriendsListVID = 5;
UpdatePrivacySetting();
}
if (param == "PostTimeline") {
$(".SeePostTimeline").removeAttr("checked");
$(".SeePostTimeline").prop("checked", false);
$(".SeePostTimeline[visibility='5']").prop("checked", true);
TimelineWhoCanSeeVID = 5;
UpdatePrivacySetting();
}
if (param == "TagTimeline") {
$(".TagPostTimeline").removeAttr("checked");
$(".TagPostTimeline").prop("checked", false);
$(".TagPostTimeline[visibility='5']").prop("checked", true);
TaggingWhoCanseepostsVID = 5;
UpdatePrivacySetting();
}
if (param == "Following") {
$(".ActivityFollowing").removeAttr("checked");
$(".ActivityFollowing").prop("checked", false);
$(".ActivityFollowing[visibility='5']").prop("checked", true);
Activity_WhocanSeeyoufollowVID = 5;
UpdatePrivacySetting();
}
if (param == "ActivityStoryhidepeople") {
$(".ActivityStory").removeAttr("checked");
$(".ActivityStory").prop("checked", false);
$(".ActivityStory[visibility='5']").prop("checked", true);
Activity_WhocanseestoriesVID = 5;
UpdatePrivacySetting();
}
if (param == "ActivityHighLightshidepeople") {
$(".ActivityHighlights").removeAttr("checked");
$(".ActivityHighlights").prop("checked", false);
$(".ActivityHighlights[visibility='5']").prop("checked", true);
Activity_WhocanseehighlightsVID = 5;
UpdatePrivacySetting();
}
e.stopImmediatePropagation();
}
else {
if (param == "FriendsList") {
$(".FriendList").removeAttr("checked");
$(".FriendList").prop("checked", false);
$(".FriendList[visibility='4']").prop("checked", true);
}
if (param == "PostTimeline") {
$(".SeePostTimeline").removeAttr("checked");
$(".SeePostTimeline").prop("checked", false);
$(".SeePostTimeline[visibility='4']").prop("checked", true);
}
if (param == "TagTimeline") {
$(".TagPostTimeline").removeAttr("checked");
$(".TagPostTimeline").prop("checked", false);
$(".TagPostTimeline[visibility='4']").prop("checked", true);
}
if (param == "Following") {
$(".ActivityFollowing").removeAttr("checked");
$(".ActivityFollowing").prop("checked", false);
$(".ActivityFollowing[visibility='4']").prop("checked", true);
}
}
});
$(document).on("change", ".PrivacySpecificFriends", function (e) {
$this = $(this)
var param = $this.attr("param");
if ($(".PrivacySpecificFriends:checked").length > 0) {
if ($(".PrivacySpecificFriends:checked").length == 1) {
$(".tooltipped").html("<i class='material-iconsrectbadge-icon'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname"));
}
else if ($(".PrivacySpecificFriends:checked").length == 2) {
$(".tooltipped").html("<i class='material-iconsrectbadge-icon'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname") + " and " + $($(".SpecificFriends:checked")[1]).attr("fname"));
}
else if ($(".PrivacySpecificFriends:checked").length > 2) {
$(".tooltipped").html("<i class='material-iconsrectbadge-icon'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname") + " and " + $($(".SpecificFriends:checked")[1]).attr("fname"));
}
if (param == "FriendsList") {
$(".FriendList").removeAttr("checked");
$(".FriendList").prop("checked", false);
$(".FriendList[visibility='6']").prop("checked", true);
Find_Contact_SeeFriendsListVID = 6;
UpdatePrivacySetting();
}
if (param == "PostTimeline") {
$(".SeePostTimeline").removeAttr("checked");
$(".SeePostTimeline").prop("checked", false);
$(".SeePostTimeline[visibility='6']").prop("checked", true);
TimelineWhoCanSeeVID = 6;
UpdatePrivacySetting();
}
if (param == "TagTimeline") {
$(".TagPostTimeline").removeAttr("checked");
$(".TagPostTimeline").prop("checked", false);
$(".TagPostTimeline[visibility='6']").prop("checked", true);
TaggingWhoCanseepostsVID = 6;
UpdatePrivacySetting();
}
if (param == "Following") {
$(".ActivityFollowing").removeAttr("checked");
$(".ActivityFollowing").prop("checked", false);
$(".ActivityFollowing[visibility='6']").prop("checked", true);
Activity_WhocanSeeyoufollowVID = 6;
UpdatePrivacySetting();
}
e.stopImmediatePropagation();
}
else {
if (param == "FriendsList") {
$(".FriendList").removeAttr("checked");
$(".FriendList").prop("checked", false);
$(".FriendList[visibility='4']").prop("checked", true);
}
if (param == "PostTimeline") {
$(".SeePostTimeline").removeAttr("checked");
$(".SeePostTimeline").prop("checked", false);
$(".SeePostTimeline[visibility='4']").prop("checked", true);
}
if (param == "TagTimeline") {
$(".TagPostTimeline").removeAttr("checked");
$(".TagPostTimeline").prop("checked", false);
$(".TagPostTimeline[visibility='4']").prop("checked", true);
}
if (param == "Following") {
$(".ActivityFollowing").removeAttr("checked");
$(".ActivityFollowing").prop("checked", false);
$(".ActivityFollowing[visibility='4']").prop("checked", true);
}
}
});
$(document).on("change", ".PrivacyCustomfriends", function (e) {
$this = $(this)
var param = $this.attr("param");
if ($(".PrivacyCustomfriends:checked").length > 0) {
if ($(".PrivacyCustomfriends:checked").length == 1) {
$(".tooltipped").html("<i class='material-iconsrectbadge-icon'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname"));
}
else if ($(".PrivacyCustomfriends:checked").length == 2) {
$(".tooltipped").html("<i class='material-iconsrectbadge-icon'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname") + " and " + $($(".SpecificFriends:checked")[1]).attr("fname"));
}
else if ($(".PrivacyCustomfriends:checked").length > 2) {
$(".tooltipped").html("<i class='material-iconsrectbadge-icon'>person</i>" + $($(".SpecificFriends:checked")[0]).attr("fname") + " and " + $($(".SpecificFriends:checked")[1]).attr("fname"));
} 
if (param == "ActivityStory") {
$(".ActivityStory").removeAttr("checked");
$(".ActivityStory").prop("checked", false);
$(".ActivityStory[visibility='8']").prop("checked", true);
Activity_WhocanseestoriesVID = 8;
UpdatePrivacySetting();
}
if (param == "ActivityHighlights") {
$(".ActivityHighlights").removeAttr("checked");
$(".ActivityHighlights").prop("checked", false);
$(".ActivityHighlights[visibility='8']").prop("checked", true);
Activity_WhocanseehighlightsVID = 8;
UpdatePrivacySetting();
}
e.stopImmediatePropagation();
}
else {
if (param == "ActivityStory") {
$(".ActivityStory").removeAttr("checked");
$(".ActivityStory").prop("checked", false);
$(".ActivityStory[visibility='4']").prop("checked", true);
}
if (param == "ActivityHighlights") {
$(".ActivityHighlights").removeAttr("checked");
$(".ActivityHighlights").prop("checked", false);
$(".ActivityHighlights[visibility='4']").prop("checked", true);
}
}
});
//find and contact end
//timeline start
$(document).on("change", ".CanPostTimeline", function (e) {
var visibility = $(this).attr("visibility");
TimelineWhoCanPostVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", ".SeePostTimeline", function (e) {
var visibility = $(this).attr("visibility");
TimelineWhoCanSeeVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", ".OtherstoshareyourPosts", function (e) {
var visibility = $(this).attr("visibility");
TimelineAllowOtherstoshareyourPosts = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", ".TagPostTimeline", function (e) {
var visibility = $(this).attr("visibility");
TaggingWhoCanseepostsVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", ".TagSeePost", function (e) {
var visibility = $(this).attr("visibility");
TaggingAudienceVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
//timeline end
$(document).on("change", "#ReviewAddPeople", function (e) {
if ($(this).prop("checked") == true) {
var visibility = 1;
}
else {
var visibility = 0;
}
ReviewTagsPeopleAdd = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", "#ReviewPost", function (e) {
if ($(this).prop("checked") == true) {
var visibility = 1;
}
else {
var visibility = 0;
}
ReviewTaggedinPosts = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
//public posts
$(document).on("change", ".PublicPost", function (e) {
var visibility = $(this).attr("visibility");
PublicPostsWhoCanFollowVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", ".PublicPostComment", function (e) {
var visibility = $(this).attr("visibility");
PublicPostsCommentVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
$(document).on("change", ".PublicProfileInfo", function (e) {
var visibility = $(this).attr("visibility");
PublicProfileInfoVID = visibility;
UpdatePrivacySetting();
e.stopImmediatePropagation();
});
function UpdatePrivacySetting() {
$.ajax({
type: "GET",
url: "/workplace/UpdatePrivacySetting",
data: {
Activity_FuturePostVisibilityVID: 0, Activity_LimitPastPostsVID: Activity_LimitPastPostsVID, Activity_WhocanSeeyoufollowVID: Activity_WhocanSeeyoufollowVID, Activity_WhocanseestoriesVID: Activity_WhocanseestoriesVID, Activity_WhocanseehighlightsVID: Activity_WhocanseehighlightsVID,
Find_Contact_SendFriendRequestVID: Find_Contact_SendFriendRequestVID, Find_Contact_SeeFriendsListVID: Find_Contact_SeeFriendsListVID, Find_Contact_EmailLookupVID: Find_Contact_EmailLookupVID, Find_Contact_PhoneNumberLookupVID: Find_Contact_PhoneNumberLookupVID, Find_Contact_ExternalSearchengineLinking: Find_Contact_ExternalSearchengineLinking,
TimelineWhoCanPostVID: TimelineWhoCanPostVID, TimelineWhoCanSeeVID: TimelineWhoCanSeeVID, TimelineAllowOtherstoshareyourPosts: TimelineAllowOtherstoshareyourPosts,
TaggingWhoCanseepostsVID: TaggingWhoCanseepostsVID, TaggingAudienceVID: TaggingAudienceVID, ReviewTagsPeopleAdd: ReviewTagsPeopleAdd, ReviewTaggedinPosts: ReviewTaggedinPosts,
PublicPostsWhoCanFollowVID: PublicPostsWhoCanFollowVID, PublicPostsCommentVID: PublicPostsCommentVID, PublicProfileInfoVID: PublicProfileInfoVID
},
async: false,
success: function (response) {
GetPrivacySettings();
}
})
}

$(document).on("click", ".DeletePage", function () {
var loginFeedChannelID = $("#user_FeedChannelID").val();
var PageFeedChannelID = $("#Feedchannelid").attr("FeedChannelID");
$.ajax({
type: "GET",
url: "/workplace/crm_Delete_Feed_Page",
data: {
LoginFeedChannelID: loginFeedChannelID, PageFeedChannelID: PageFeedChannelID
},
async: false,
success: function (response) {
M.toast({ html: "Page Deleted." });
}
})
});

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
$(document).on("change", "#fileuploadworkteam,#fileuploadworkteam2", function () {
    var $this = this;
    var file_uploader_id = $($this).attr("id");
resizePhotos(this).then((response) => {
    if (window.FormData !== undefined) {
        var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
       
        fileUpload = $("#" + file_uploader_id).get(0);
        var AlbumID = $("#" + file_uploader_id).attr("AlbumID");
        var files = fileUpload.files;
        var fileData = new FormData();
        var file_name = "";
        var FileSize = "";
        for (var i = 0; i < files.length; i++) {
            if (file_name == "") {
                file_name = files[i].name;
                FileSize = files[i].size;
            }
            else {
                file_name = file_name + "," + files[i].name;
                FileSize = FileSize + files[i].size;
            }
            fileData.append(files[i].name, files[i]);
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
        DeleteTempFiles(FeedChannelID, "");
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
                })
                FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
                var inputlength = $(".SearchID").length;
                var SearchID = $(".SearchID")[inputlength - 1];
                var customer_applicant = $("#customer_applicant").val();
                SearchID = $(SearchID).val();
                crm_feed_remove_searchResults(SearchID);
                window.location.href = "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&ContactID=" + customer_applicant + "&PhotoType=FileUploading&Page=Pages&backpage=" + window.location.href.replace(/&/g, "~");
            }
        });
    }
});
});

var SelectedCohosts = [];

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
GetMyFriends("0");
})
$(document).on("click", ".DeleteGroupFile", function () {
var FeedID = $(this).attr("FeedID");
$.ajax({
type: "GET",
url: "/workplace/DeletePost",
data: { FeedID: FeedID, DeleteMode: "0" },
async: false,
success: function (response) {
M.toast({ html: "File has been deleted." }, 1000);
GetAllDocumentsOfGroup();
$("#filemoreoption").modal("close");
}
})
})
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
$(document).on("click", ".getGroupFiles", function () {
GetAllDocumentsOfGroup();
});
function GetAllDocumentsOfGroup() {
var FeedChannelID = $("#Feedchannelid").attr("FeedChannelID");//page
$http.get("/workplace/GetAllDocumentsOfGroup?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
$scope.GetAllDocumentsOfGroup = response.data;
columnergrid();
});
}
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

var totalwidthele;
$(".right_pagination").scroll(function () {
var right_pagination = $(this).attr("id");
scroll_rightload(right_pagination);
});
var slidercount = 0;
function scroll_rightload(loadbyid_right_pagination) {
$this = loadbyid_right_pagination; //id of slider
var containerwidth = $("#" + $this).width();
var scrolled_left = $("#" + $this).scrollLeft();
var scrolled_width = document.getElementById($this).scrollWidth;
var comparevalue = containerwidth + scrolled_left;
var PageNo = "";
if ($this == "grouptab" || $this == "workteamtab") {
PageNo = $("#" + $this).find("a.gotofeedsgroup").last().attr("PageNo");
}
else {
PageNo = $("#" + $this).find("a.gotoprofile").last().attr("PageNo");
}
PageNo = parseInt(PageNo) + 1;
if (comparevalue == scrolled_width) {
if (slidercount == 0) {
slidercount = 1;
$(".addfriendloader").removeClass("d-none");
if ($this == "grouptab" || $this == "workteamtab") {
var Type = $(".GetAllFeeds.active").attr("type");
var FeedChannelID = $("#user_FeedChannelID").val();
if (Type == "Group") {
crm_get_feed_groups("7", "Your Groups", "0", "0", PageNo, "10");
}
else if (Type == "Workteam") {
var ContactID = $("#customer_applicant").val();
var EntityTypeID = $("#EntityTypeID").val();
var EntityID = $("#EntityID").val();
GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, "9", "Latest Activity", "", "", "0", "0", "", "0", "0", PageNo, "10");
}
}
else {
GetAllSuggestedFriends(PageNo);
}
}
}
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


$(document).on("click", ".SetFullStreetAddress", function () {
var Place = $(this).attr("Place");
var Address1 = $(this).attr("Address1");
var Address2 = $(this).attr("Address2");
var Locality = $(this).attr("Locality");
var City = $(this).attr("City");
var PinCode = $(this).attr("PinCode");
var OpenDayStatus = $(this).attr("OpenDayStatus");
var FullStreetAddress = Address1 + "," + Address2 + "," + Locality + "," + City + "-" + PinCode;
$("#FullStreetAddress").html("");
$("#FullStreetAddress").html(Place);
$("#OpenDayTiming").html("");
$("#OpenDayTiming").html(OpenDayStatus);
});
$(document).on("click", ".BlockChatUserForMessage", function () {
var block = $(this).attr("block");
var ActionID = "0";
if (block == "Block" || block == "Report_Block") {
if (block == "Block") {
ActionID = "1";
}
else {
ActionID = "2";
}
}
var BlockedFeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
var User_FeedChannelID = $("#user_FeedChannelID").val();
crm_update_feed_Blocks(User_FeedChannelID, BlockedFeedChannelID, ActionID);
if (block == "Block" || block == "Report_Block") {
if (block == "Block") {
var html = $(".BlockHtmlPopUp").html();
html = html.replace("Block", "Unblock");
$(".BlockHtmlPopUp").html(html);

$(this).html("Unblock");
$(this).attr("block", "Unblock");
$(".BlockChatUserForMessage[block='Report_Block']").addClass("hide");
}
else {
var html = $(".BlockHtmlPopUp").html();
html = html.replace("Block", "Unblock");
$(".BlockHtmlPopUp").html(html);
$(".BlockChatUserForMessage[block='Block']").html("Unblock");
$(".BlockChatUserForMessage[block='Block']").attr("block", "Unblock");
$(this).addClass("hide");
}
}
else {
var html = $(".BlockHtmlPopUp").html();
html = html.replace("Unblock", "Block");
$(".BlockHtmlPopUp").html(html);
$(this).html("Block");
$(this).attr("block", "Block");
$(".BlockChatUserForMessage[block='Report_Block']").removeClass("hide");
}
});
function crm_update_feed_Blocks(BlockedByFeedchnnelID, BlockedFeedChannelID, ActionType) {
$.ajax({
type: "GET",
url: "/workplace/crm_update_feed_Blocks",
data: { BlockedByFeedchnnelID: BlockedByFeedchnnelID, BlockedFeedChannelID: BlockedFeedChannelID, ActionType: ActionType },
async: false,
success: function (response) {
if (ActionType == "0") {
M.toast({ html: "User unblocked." }, 1000);
}
else {
M.toast({ html: "User blocked." }, 1000);
}
}
});
}
$(document).on("keyup", ".SearchLocation_search", function () {
var SearchString = $(this).val();
    if (SearchString.length >= 3) {
        var Locality = $(this).attr("Locality");
        if (!Locality) {
            Locality = "0";
        }
        $http.get("/workplace/ode_get_location_search?SearchString=" + SearchString + "&localityIDRequired=" + Locality).then(function mySuccess(response) {
$scope.location_search = response.data;
});
}

});

function setTimeCurrentMonth(Month, Year) {
var monthname = full_month[Month];
var html = monthname + "<span class='withdot_before'>" + Year + "</span>";
$(".nextPrevMonth").attr("nextMonthIndex", Month);
$(".nextPrevMonth").attr("nextYear", Year);
$("#ActivitiesByMonth").html(html);
var monthname = full_month[Month];
Month = Month + 1;
if (Month < 10) {
Month = "0" + Month;
}
var nextDate = Year + "-" + Month + "-01";
crm_get_feed_actitivities_calendar(nextDate, "0");
}
    $(document).on("click", "#creaetpostFloatbtn", function () {
        if (!IsActivityPagePopUps) {
            ActivityPagePopUps();
        }
    
    //if (!IsCreateGrapevinePage) {
    //    CreateGrapevinePage();
    //}
    if (!Is_GroupTabPopUps) {
        GroupTabPopUps();
    }
    if (!isProfileCompanyAdd) {
        ProfileCompanyAdd(0);//ready
    }

    ActivityCategory();
});


//$(document).on("click", ".getActivityByCalendar", function () {
//    var LoginFeedChannelID = $("#user_FeedChannelID").val();
//    if (!IsActivityPagePopUps) {
//        ActivityPagePopUps();
//    }
//    setTimeout(function () {
        
//            $("#eventdiscover").modal("open");
//        GetAllActivities(LoginFeedChannelID, "0", "1", "20", "0", "0", "1")
        
        
//    },2000)
    
////setTimeCurrentMonth(today.getMonth(), today.getFullYear());
//});


$(document).on("click", ".GetAllChatMedia", function () {
var FeedID = $(this).attr("FeedID");
var FeedChannelID = $("#SendMessage").attr("sendtofeedchannelid");
var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
if (CustomFriendListID != undefined) {
FeedChannelID = "0";
}
else {
CustomFriendListID = "0";
}
GetMessagePhotos(FeedChannelID, "31", CustomFriendListID, FeedID);
});
$scope.All_is_CoHost = 0;
$scope.checkCoHost = function (e, action, modal) {
$scope.All_is_CoHost = modal;
for (var i = 0; i < $scope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts.length; i++) {
if (action == 'check') {
if ($scope.All_is_CoHost) {
$scope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts[i].status = 1;
}
else {
$scope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts[i].status = 0;
}
}
} 
}
$(document).on("click", ".DeleteSavedCohost", function () {
var FeedChannelID = $(this).attr("FeedChannelID");
for (var i = 0; i < $scope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts.length; i++) {
if (FeedChannelID == $scope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts[i].FeedChannelID) {
$scope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts[i].status = 0;
}
}
$(".cohost[FeedChannelID='" + FeedChannelID + "']").prop("checked", false);
$scope.GetSelectedCohosts();
$("a[href='#deltedchecklisted_user'][FeedChannelID='" + FeedChannelID + "']").parent().remove();
});
$scope.GetSelectedCohosts = function () {
$scope.SelectedCohosts = $filter('filter')($scope.GetAllActivitiesOnActivityID[0]._EventCo_Hosts, { status: 1 });
     $("#addchecklistuser").modal("close");
}

$scope.GetAllCheckList = function () {
 var FeedChannelID = $scope.GetAllActivitiesOnActivityID[0].FeedChannelID;
 var ActivityID = $scope.GetAllActivitiesOnActivityID[0].ActivityID;
 InsertCheckList("Get", FeedChannelID, ActivityID, "0", "", "0", "0","All");
}

$(document).on("click", "#SaveCheckList", function () {
var CheckListName = $("#CheckListName").val();
var CheckListRange = $("#CheckListRange").val();
var FeedChannelID = $scope.GetAllActivitiesOnActivityID[0].FeedChannelID;
var ActivityID = $scope.GetAllActivitiesOnActivityID[0].ActivityID;
if ($scope.SelectedCohosts != undefined && $scope.SelectedCohosts.length > 0) {
for (var i = 0; i < $scope.SelectedCohosts.length; i++) {
InsertCheckList("Insert", FeedChannelID, ActivityID, "0", CheckListName, CheckListRange, $scope.SelectedCohosts[i].FeedChannelID, i);

}
$("#assignto_checklist_add").modal("close");
}
else {
M.toast({ html: "Select user to save checklist.!!" }, 1000);
setTimeout(function () {
$("#toast-container").remove();
}, 1000)
}
 
});
function InsertCheckList(ActionType, FeedChannelID, ActivityID, ChecklistID, CheckListItem, CheckListCompletionPercentage, CoHostFeedChannelID,index) {
$http.get("/workplace/crm_insert_feed_Activity_Checklist?ActionType=" + ActionType + "&FeedChannelID=" + FeedChannelID + "&ActivityID=" + ActivityID + "&ChecklistID=" + ChecklistID + "&CheckListItem=" + CheckListItem + "&CheckListCompletionPercentage=" + CheckListCompletionPercentage + "&CoHostFeedChannelID=" + CoHostFeedChannelID).then(function mySuccess(response) {
if (ActionType == "Get") {
if (index != "All") {
var obj = $.parseJSON(response.data.ActionResult.result);
if (index > obj.length) {
index = obj.length;
}
for (var i = 0; i < index; i++) {
$scope.EventCheckList = $.parseJSON(response.data.ActionResult.result);
}
}
else {
$scope.EventCheckListAll = $.parseJSON(response.data.ActionResult.result);
}
}
if (ActionType == "Insert" && index == $scope.SelectedCohosts.length - 1) {
InsertCheckList("Get", FeedChannelID, ActivityID, "0", "", "0", "0",4);
}
});
}
$(document).on("change", "#UploadEventAlbumPhotos", function () {
    resizePhotos(this).then((response) => {
    if (window.FormData !== undefined) {
        var ActivityID = $("#UploadEventAlbumPhotos").attr("ActivityID");
        var extn = [];
        var TextMessage = "";
        fileUpload = $("#UploadEventAlbumPhotos").get(0);
        var files = fileUpload.files;
        var FeedChannelID = urlParam("FeedChannelID"); 
        var fileData = new FormData();
        var FeedObjectTypeID = "5";
        var FeedByID = "1";
        var FeedVisibilityID = "4";
        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = "";
        var Type = "Photos";
        var FeedID = get_sequence_FeedID(1);
        crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "0", Type, ActivityID, "0", "0", FeedID, "1");
        for (var i = 0; i < files.length; i++) {
            fileData.append(files[i].name, files[i]);
        }
        $.ajax({
            cache: false,
            type: "POST",
            url: "/workplace/SendFileToFTP?FolderPath=" + FeedID + "&website_id=9",
            data: fileData,
            processData: false,
            contentType: false,
            complete: function (response) {
                response = JSON.parse(response.responseText);
                $.each(response, function (i) {
                    var url = response[i].FileUrl;
                    var duration = "0.0";
                    var ImageFileLength = response[i].ImageFileLength;
                    var FeedObjectTypeID = response[i].FeedObjectTypeID;
                    crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", duration, "0");
                });
                UpdateCrmFeedObjectTypeID("31", FeedID);
                Crm_update_Feed_string(FeedID);
                Get_Feed_FileObjectPathJson("0", "0", ActivityID);
            }
        });
    }
});
});
function Crm_update_Feed_string(FeedID) {
$.ajax({
type: "GET",
url: "/workplace/Crm_update_Feed_string",
data: { FeedID: FeedID },
async: false,
success: function (response) {
}
});
}
function ContinueWithEventFileName() {
return new Promise((resolve) => {
$(document).on("click", ".CreateEventDocFiles", function () {
resolve(true);
});
$(document).on("click", ".CancelEventDocFiles", function () {
$("#EventDocFilesInput").val("");
$("#EventDocFiles").modal("close");
resolve(false);
});
$("#EventDocFiles").modal("open");
});
}
$(document).on("click", "#UploadEventDocFiles,#UploadEventDocFilesPopUp", function () {
GetAllAlbums("0", "0", "1", "", "0", "3");
})
$(document).on("change", "#UploadEventDocFiles,#UploadEventDocFilesPopUp", function () {
    var file_uploader_id = $(this).attr("id");
    resizePhotos(this).then((response) => {
        if (window.FormData !== undefined) {
            var FeedChannelID = $scope.GetAllActivitiesOnActivityID[0].FeedChannelID;
            var ActivityID = $scope.GetAllActivitiesOnActivityID[0].ActivityID;
            var ActivityTypeName = $scope.GetAllActivitiesOnActivityID[0].ActivityTypeName;
            fileUpload = $("#" + file_uploader_id).get(0);
            var AlbumID = $("#" + file_uploader_id).attr("AlbumID");
            var FolderName = "";
            ContinueWithEventFileName().then((response) => {
                if (response) {
                    FolderName = $("#EventDocFilesInput").val();
                    var AlbumID = "0";
                    if (FolderName == "") {
                        AlbumID = $(".event_files_folders:checked").attr("AlbumID");
                        FolderName = "AlbumID!" + AlbumID;
                    }
                    else {
                        FolderName = FolderName + "!" + AlbumID;
                    }
                }
                var files = fileUpload.files;
                var fileData = new FormData();
                var file_name = "";
                var FileSize = "";
                for (var i = 0; i < files.length; i++) {
                    if (file_name == "") {
                        file_name = files[i].name;
                        FileSize = files[i].size;
                    }
                    else {
                        file_name = file_name + "," + files[i].name;
                        FileSize = FileSize + files[i].size;
                    }
                    fileData.append(files[i].name, files[i]);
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
                DeleteTempFiles(FeedChannelID, "");
                $.ajax({
                    cache: false,
                    type: "POST",
                    url: '/workplace/SendFileToFTP?FolderPath=' + FeedChannelID,
                    data: fileData,
                    processData: false,
                    contentType: false,
                    complete: function (response) {
                        $(".pageloader").addClass("showloader");
                        var backurl = urlParam("backpage");
                        var inputlength = $(".SearchID").length;
                        var SearchID = $(".SearchID")[inputlength - 1];
                        SearchID = $(SearchID).val();
                        crm_feed_remove_searchResults(SearchID);
                        response = JSON.parse(response.responseText);
                        $.each(response, function (i) {
                            var url = response[i].FileUrl;
                            var ImageFileLength = response[i].ImageFileLength;
                            var FeedObjectTypeID = response[i].FeedObjectTypeID;
                            UpdateTempFile(FeedChannelID, url, ImageFileLength, FeedObjectTypeID, "0.0");
                        });
                        var customer_applicant = $("#customer_applicant").val();
                        $('#gravine_browser').modal("open");
                        $("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + FeedChannelID + "&ContactID=" + customer_applicant + "&ActivityID=" + ActivityID + "&FeedID=0&Page=EventSinglePage-" + ActivityTypeName + "&FolderName=" + FolderName + "&backpage=" + window.location.href);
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
                                $(".pageloader").addClass("showloader");
                                setTimeout(function () {
                                    $("body").css("overflow", "scroll");
                                    $("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");
                                    $.ajax({
                                        type: "GET",
                                        url: "/workplace/GetAllFeeds",
                                        data: { FeedChannelID: FeedChannelID, FeedBy: "", ContactID: "", FeedID: "0", PageNo: "1", SearchID: "0", SearchString: "", ActivityID: ActivityID, ListingID: "0", Isposted: "1", ExcludeContactID: "0", DateUpto: "0" },
                                        async: true,
                                        success: function (response) {
                                            $("#EventFeeds").html(response);
                                            $(".pageloader").removeClass("showloader");
                                        }
                                    });
                                    var ApplicationID = "0";
                                    var SeeMore = "0";
                                    if ($("#docattchlist").hasClass("open")) {
                                        ApplicationID = $("#docattchlist").attr("ApplicationID");
                                        SeeMore = "1";
                                    }
                                    crm_get_feed_storage_files(FeedChannelID, ActivityID, "3", "0", ApplicationID, SeeMore, "1", "10");
                                    $(".pageloader").removeClass("showloader");
                                    $('#gravine_browser').modal("close");
                                }, 5000);
                            });
                        };
                    }
                });
            }
            )
        }
    });
});
// editpage tab

function BindListing() {
var res = 0;
$.ajax({
url: "/workplace/GetCommonJobListingPage",
data: {},
async: false,
success: function (Response) {
$("#OptionListingCategory").html("");
$.each(Response, function (i) {
$("#OptionListingCategory").append("<div class='padding10px d-flex-im black-text waves-effect cr_toggle waves-effect alignv alignv modal-close'>" +
"<input type='radio' class='cr_input ListingCategoryOption' name='listingoption' ListingOnlyOnTimeLine='" + Response[i].ListingOnlyOnTimeLine + "' value='" + Response[i].FeedListCategoryID + "' FeedListCategory='" + Response[i].FeedListCategory + "' FeedObjectTypeID='" + Response[i].FeedObjectTypeID + "' UnitType='" + Response[i].UnitType + "' IconPath='" + Response[i].IconPath + "'>" +
"<div class='fg1 ListingCategoryOptionText'>" + Response[i].FeedListCategory + " </div>" +
"<div class='cr_active'><i class='material-icons blue-text vam'>check</i></div>" +
"</div>");
});
$("#CommonJobsPages").html(Response[0].FeedListCategory);
$("#CommonJobsPages").attr("FeedListCategoryID", Response[0].FeedListCategoryID);
$("#CommonJobsPages").attr("FeedListCategory", Response[0].FeedListCategory);
$("#OptionListingCategory").find(".ListingCategoryOption[value='" + Response[0].FeedListCategoryID + "']").prop("checked", true);
}
});
}

$(document).on("change", ".ListingCategoryOption", function () {
var FeedListCategoryID = $(this).attr("value");
var FeedListCategory = $(this).attr("FeedListCategory");
$("#CommonJobsPages").attr("FeedListCategoryID", FeedListCategoryID);
$("#CommonJobsPages").attr("FeedListCategory", FeedListCategory);
$("#CommonJobsPages").html(FeedListCategory);
var ListingOnlyOnTimeLine = $("#OptionListingCategory").find(".ListingCategoryOption:checked").attr("ListingOnlyOnTimeLine");
if (ListingOnlyOnTimeLine == "True") {
$(".DisableSelection").addClass("hide");
}
else {
$(".DisableSelection").removeClass("hide");
}
var ObjectTypeID = "21";
if (FeedListCategoryID == "1") {
ObjectTypeID = "21";
}
else if (FeedListCategoryID == "2") {
ObjectTypeID = "22";
}
else if (FeedListCategoryID == "3") {
ObjectTypeID = "23";
}
else if (FeedListCategoryID == "9") {
ObjectTypeID = "29";
}
else if (FeedListCategoryID == "10") {
ObjectTypeID = "55";
}
else if (FeedListCategoryID == "7") {
ObjectTypeID = "27";
}
GetAllFeedsListing(ObjectTypeID);
$(".ListingCat").removeClass("disabled");
var jobid = $(".jobid:checked").attr("id");
$("#post").attr("name", "1");
crm_feed_ListingContractType();
get_Units();
Update_Customer_Prefernec("", "", "", "", FeedListCategoryID, "", "", "", "", "");
});


 
function Update_Customer_Prefernec(FeedByID, LastUsedMediaButtonID, LastUsedActivityButtonID, LastUsedListingButtonID, LastUsedListingCategoryID, LastUsedListingTopicID, LastUsedVisibilityID, UpdateAudio, AudioStatus, ListingFeedChannelID) {
$.ajax({
url: "/Home/Update_user_preferences",
type: 'GET',
data: {
FeedByID: FeedByID,
LastUsedMediaButtonID: LastUsedMediaButtonID,
LastUsedActivityButtonID: LastUsedActivityButtonID,
LastUsedListingButtonID: LastUsedListingButtonID,
LastUsedListingCategoryID: LastUsedListingCategoryID,
LastUsedListingTopicID: LastUsedListingTopicID,
LastUsedVisibilityID: LastUsedVisibilityID,
UpdateAudio: UpdateAudio,
AudioStatus: AudioStatus,
AudioStatus: AudioStatus,
ListingFeedChannelID: ListingFeedChannelID
},
async: false,
success: function (response) {
}
});
}
 
function GetJobResponse(ListingByFeedChannelID) {
if (ListingByFeedChannelID == null || ListingByFeedChannelID == undefined || ListingByFeedChannelID == "") {
$.ajax({
url: "/home/crm_get_Feed_UserPreferences",
data: {},
success: function (Response) {
$("#SelectResponsePageGroup").attr("feedchannel_id", Response.ListingFeedChannelID);
$("#SelectResponsePageGroup").html(Response.ListingFeedChannelTitle);
ListingByFeedChannelID = Response.ListingFeedChannelID;
}
});

}
var VendorFeedChanelID = "0";
var TopicIDList = "0";
var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
if (ListingCategoryID == null || ListingCategoryID == undefined || ListingCategoryID == "") {
alert("Please select Listing Category");
return false;
}
else {
if (ListingCategoryID == 3) {

$(".CheckCategoryType").removeClass("hide");

}
else {
$(".CheckCategoryType").addClass("hide");
}
$.ajax({
url: "/workplace/GetJobResponse",
data: { ListingByFeedChannelID: ListingByFeedChannelID, ListingCategoryID: ListingCategoryID },
success: function (Response) {
$("#responses_grapevinelisting").html(" ")
$("#responses_grapevinelisting").html(Response);
}
});
$.ajax({
url: "/workplace/GetManagePostLstings",
data: { ListingByFeedChannelID: ListingByFeedChannelID, ListingCategoryID: ListingCategoryID },
success: function (Response) {
$("#ManagePostListings").html(" ")
$("#ManagePostListings").html(Response);
}
});
GetAllVendorOrders(ListingByFeedChannelID);
var CartID = "0";
$.ajax({
url: "/Home/GetVendorCartLsitings",
data: { VendorFeedChannelID: ListingByFeedChannelID, CartID: CartID },
success: function (Response) {
$("#VendorCarts").html(" ")
$("#VendorCarts").append(Response);
}
});
$.ajax({
url: "/Home/crm_get_feed_vendor_categories_brands_StockUnits",
data: { VendorFeedChanelID: ListingByFeedChannelID, FeedListCateogryID: ListingCategoryID, TopicIDList: TopicIDList },
success: function (Response) {
$("#Vendcategories").html(" ")
$("#Vendcategories").append(Response);
}
});
$.ajax({
url: "/Home/GetVendorTransactions",
data: { ListingByFeedChannelID: ListingByFeedChannelID },
success: function (Response) {
$(".ShopVendorTransactions").html(" ")
$(".ShopVendorTransactions").append(Response);
}
});
$.ajax({
url: "/Home/GetVendorSettings",
data: { VendorFeedChannelID: ListingByFeedChannelID },
success: function (Response) {
$(".VendorSettings").html(" ")
$(".VendorSettings").append(Response);
}
});

dom_pxvalue();
$('.dropdown-trigger').dropdown();

$("#manage_grapvinelisting").modal("open");
}
}
function GetAllVendorOrders(ListingByFeedChannelID) {
$.ajax({
url: "/workplace/GetAllVendorOrder",
data: { LoginFeedChannelID: ListingByFeedChannelID },
success: function (Response) {
$(".AllOrders").html(" ")
$(".AllOrders").append(Response);

}
});
dom_pxvalue();
$('.dropdown-trigger').dropdown();
}

$(document).on("click", ".SetMode", function () {
var mode = $(this).attr("mode");
$("#PrefrencesListingSettingSave").attr("mode", mode);
$(".SelectTopicIdforShops").attr("mode", mode);

if (mode == "Topic") {
var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
$http.get("/workplace/Getcrm_feed_ListTopic?FeedListCategoryID=" + FeedListCategoryID).then(function mySuccess(response) {
$scope.Getcrm_feed_ListTopic = response.data;
});
}
});
$(document).on("click", ".ShowShop_Specifcations", function () {
var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
var SearchString = "";
var LeafLevelOnly = 1;
var TopLevelOnly = 0;
Getcrm_feed_ListTopic(FeedListCategoryID, LeafLevelOnly, TopLevelOnly, SearchString);
});
$(document).on("click", ".SearchTopic", function () {
var FeedListCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
var SearchString = $("#SearchStringTopic").val();
var LeafLevelOnly = 1;
var TopLevelOnly = 0;
Getcrm_feed_ListTopic(FeedListCategoryID, LeafLevelOnly, TopLevelOnly, SearchString);
});
function Getcrm_feed_ListTopic(FeedListCategoryID, LeafLevelOnly, TopLevelOnly, SearchString) {
$http.get("/workplace/Getcrm_feed_ListTopic?FeedListCategoryID=" + FeedListCategoryID + "&LeafLevelOnly=" + LeafLevelOnly + "&TopLevelOnly=" + TopLevelOnly + "&SearchString=" + SearchString).then(function mySuccess(response) {
$scope.Feed_ListTopic = response.data;
$scope.Getcrm_feed_ListTopic = response.data;
});
}
$(document).on("click", ".SettingListings", function () {
var LoginFeedChannelID = $("#user_FeedChannelID").val();
Get_listing_response_preferences(LoginFeedChannelID);
});
$(document).on("click", ".PrefrenceList", function () {
$(this).remove();
var LoginFeedChannelID = $("#user_FeedChannelID").val();
PrefrencesListingSetting("Insert", LoginFeedChannelID);
});

$(document).on("click", "#PrefrencesListingSettingSave", function () {
var Text = $("#PrefrencesListingSetting").val();
var mode = $(this).attr("mode");
if (mode == "Topic") {
}
else if (mode == "Title") {
$("#TitleAppend").append("<div class='chip feel PrefrenceList' Text='" + Text + "'>" + Text + "<i class='close material-icons mr5px'>close</i> </div>");
}
var LoginFeedChannelID = $("#user_FeedChannelID").val();
PrefrencesListingSetting("Insert", LoginFeedChannelID);
});
function PrefrencesListingSetting(ActionType, FeedChannelID) {
var TopicText = "";
var TitleText = "";
var ListingTitlePreferences = "";
var ListingTopicPreferences = "";
if (ActionType == "Insert") {
$("#TopicAppend").find(".PrefrenceList").each(function () {
if (TopicText == "") {
TopicText = $(this).attr("Text");
}
else {
TopicText = TopicText + "," + $(this).attr("Text");
}
});

$("#TopicAppend").attr("TopicText", TopicText);
$("#TitleAppend").find(".PrefrenceList").each(function () {
if (TitleText == "") {
TitleText = $(this).attr("Text");
}
else {
TitleText = TitleText + "," + $(this).attr("Text");
}
});

$("#TitleAppend").attr("TitleText", TitleText);
ListingTopicPreferences = TopicText;
ListingTitlePreferences = TitleText;
}

$.ajax({
url: "/workplace/crm_insert_feed_listing_response_preferences",
type: "GET",
data: { ActionType: ActionType, FeedChannelID: FeedChannelID, ListingTitlePreferences: ListingTitlePreferences, ListingTopicPreferences: ListingTopicPreferences },
async: false,
success: function (response) {
$("#addtopic_listingsetting").modal("close");
if (ActionType == "Insert") {
$("#TitleAppend").html("");
$("#TopicAppend").html("");
Get_listing_response_preferences(FeedChannelID);
}

}
});
}
function Get_listing_response_preferences(FeedChannelID) {
$http.get("/workplace/Get_listing_response_preferences?ActionType=Get&FeedChannelID=" + FeedChannelID +"&ListingCategoryID=1").then(function mySuccess(response) {
$scope.Get_listing_response_preferences = response.data;
});
}

$(document).on("click", ".YourListings", function () {
var ListingByFeedChannelID = $("#user_FeedChannelID").val();
var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
$http.get("/workplace/GetSingleFeedData?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=" + ListingCategoryID + "&ListingID=0").then(function mySuccess(response) {
$scope.ListingData = response.data;
});
$http.get("/workplace/GetJobResponseJson?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=" + ListingCategoryID).then(function mySuccess(response) {
$scope.ListingDataResponse = response.data;
});
});


$(document).on("click", ".GetAllSpinVideos", function () {
window.location.href = "/workplace/SpinVideos";
});

$(document).on("click", ".OpenShortCreatePage", function () {
    $('#gravine_browser').modal("open");
    $("iframe[name=gravine_browser]").attr("src", "/workplace/SpinVideos?OpenCreateForm=CreateForm");
    $("body").css("overflow", "hidden");
    $('.gravine_browser').click(function () {
        if ($(this).hasClass("floatmodal")) {
            $('.gravine_browser').removeClass("floatmodal");
        }
    });

    document.getElementById('gravine_browser_iframe').onload = function () {

        var CloseShortVideos = $("iframe[name='gravine_browser']").contents().find("#CloseShortVideos");
        $(CloseShortVideos).click(function () {
           
            $("#gravine_browser_iframe").html("");
            $("#gravine_browser_iframe").removeAttr("src");
            $("body").css("overflow", "scroll");
             $('#gravine_browser').modal("close");

        });
    };
    
})

$scope.GetCreators = function (PageID,PageSize) {
var SelectedLanguages = [];
var LoginFeedChannelID = $("#user_FeedChannelID").val();

crm_insert_feed_media_user_settings("Get Settings", LoginFeedChannelID, "0", "0", "50");
setTimeout(function run() {
if ($scope.SelectedLanguage.length > 0) {
var obj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });
for (var i = 0; i < obj.length; i++) {
SelectedLanguages.push(obj[i].languageid);
}
SelectedLanguages = SelectedLanguages.join(',');
crm_get_feed_media_creators("50", SelectedLanguages, PageID, PageSize);
if (PageID == 1) {
GetAllHashTags("0", "", "100317", "1", "20", 1, 0, "", "50");
GetAllHashTags("0", "", "100317", "1", "40", 0, 0, "", "50");
GetAllHashTags("0", "", "100317", "1", "5", 0, 0, "Category", "50");
}
}
else {
setTimeout(run, 100);
}
},100) 
} 
$("#Spin_AllHashTagCategories").scroll(function (e) {
var windowheight = $("#Spin_AllHashTagCategories").height();
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $("#Spin_AllHashTagCategories").scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
var PageNo = $scope.AllHashTagsPageCategoryMore.PageID;
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
$scope.Get_SpinHashTagCategories(PageNo, "20");
}
}
});
$scope.Get_SpinHashTagCategories = function (PageNo,PageSize) {
GetAllHashTags("0", "", "100317", PageNo, PageSize, 0, 0,"Category","50");
}
$scope.GETALL_SPINHASHTAGS = function () {
var len = $scope.AllHashTagsPage.length;
var PageID =parseInt($scope.AllHashTagsPage[len-1].PageNo) + 1;
var PageSize = 40;
GetAllHashTags("0", "", "100317", PageID, PageSize, 0, 0,"","50");
}
function crm_get_feed_media_creators(FeedObjectTypeID, LanguageIDList, PageID, PageSize) {
$http.get("/workplace/crm_get_feed_media_creators?FeedObjectTypeID=" + FeedObjectTypeID + "&LanguageIDList=" + LanguageIDList + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
refreshsuggested=0;
if (PageID == "1" && PageSize==3) {
$scope.Spin_Creators = JSON.parse(response.data.ActionResult.result[0]).table;
}
else if (PageID == "1" && PageSize != 3) {
$scope.Spin_Creators_More = JSON.parse(response.data.ActionResult.result[0]).table;
}
else {
$scope.Spin_Creators_More = $scope.Spin_Creators_More.concat(JSON.parse(response.data.ActionResult.result[0]).table);
}
if (JSON.parse(response.data.ActionResult.result[0]).table.length > 0 && $scope.Spin_Creators_More!=undefined) {
$scope.Spin_Creators_More.PageNo = PageID;
}
});
}

$("#Spin_AllCreators").scroll(function (e) {
var windowheight = $("#Spin_AllCreators").height();
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $("#Spin_AllCreators").scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) { 
var PageNo = $scope.Spin_Creators_More.PageNo;
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
$scope.GetCreators(PageNo,"20");
}

} 
});

$(document).on("click", ".CloseShortVideos", function () {
$("#shortvideos").modal("close");
shortvideoclose($("#shortvideos"));
$("#SpinVideos").html("");
window.location.href = "intent://SetFullScreen&do=false#Intent;scheme=http;";
})
$(document).on("click", ".cb_Tending_Spin_Videos", function () {
var btntype = $(this).attr("btntype");
var text = $(this).attr("text");
var value = $(this).attr("value");
var CurrentCountry = "0";
var CurrentState = "0";
var CurrentCity = "0";
var CurrentLocality = "0";
var TrendTypeID = "2";
var TrendingParameterID = "50";
var FeedObjectTypeID = "50";
var id = "#shortvideos";
var parent = $(this).closest("#feedpostwithphoto");
if (parent.length > 0) {
id = "#feedpostwithphoto";
FeedObjectTypeID = "6";
}
$(id).attr("btntype", btntype);
$(id).attr("value", value);
$('a[href="#latest_spin_trendingmedia"]').html(text + " <i class='material-icons'>expand_more</i>");
shortvideoclose($(id));
if (btntype == "Latest") {

GetAllSpinVideos("0", "1", "0", "", "0", "Main", "", FeedObjectTypeID);
}
else {
if (btntype == "Country") {
CurrentCountry = value;
}
else if (btntype == "State") {
CurrentState = value;
}
else if (btntype == "City") {
CurrentCity = value;
}
else if (btntype == "Locality") {
CurrentLocality = value;
}
else if (btntype == "HashTagCategory") {
TrendTypeID = "1";
TrendingParameterID = $(this).attr("TrendingParameterID");
}
shortvideoclose($(id));

var SelectedLanguages = [];
var obj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });
for (var i = 0; i < obj.length; i++) {
SelectedLanguages.push(obj[i].languageid);
}
SelectedLanguages = SelectedLanguages.join(',');
$(id).attr("SelectedLanguages", SelectedLanguages);
$(id).attr("TrendTypeID", TrendTypeID);
$(id).attr("TrendingParameterID", TrendingParameterID);
crm_get_Feed_Trend_Spin_feeds(TrendTypeID, TrendingParameterID, "0", CurrentCountry, CurrentState, CurrentCity, CurrentLocality, "168", "1", "1", "0", FeedObjectTypeID, SelectedLanguages, "Append", "Main", "0");
$("#latest_spin_trendingmedia").modal("close");
}
})
$(document).on("change", ".GetTrendingSpinFeed", function () {
$(".GetTrendingSpinFeed").prop("checked", false);
$(".GetTrendingSpinFeed").removeAttr("checked");
$(this).prop("checked", true);
var LatestFlag = $(this).attr("LatestFlag");
var PopularFlag = $(this).attr("PopularFlag");
var SuggestedFlag = $(this).attr("SuggestedFlag");
var Following = $(this).attr("Following");
var FeedObjectTypeID = "50";
var btnText = $(this).attr("btnText");
var parent = $(this).closest("#feedpostwithphoto");
var id = "#shortvideos";
if (parent.length > 0) {
id = "#feedpostwithphoto";
FeedObjectTypeID = "6";
btnText = btnText.replace("SPINs", "").trim();
}
$('a[href="#latest_spin_trendingmedia"]').html(btnText + " <i class='material-icons'>expand_more</i>");
$(id).attr("LatestFlag", LatestFlag);
$(id).attr("PopularFlag", PopularFlag);
$(id).attr("SuggestedFlag", SuggestedFlag);
$(id).attr("Following", Following);
shortvideoclose($(id));
if (id == "#shortvideos") {
$("#SpinVideos").html("");
}
else {
$("#AllPhotos").html("");
}

crm_get_Feed_media(FeedObjectTypeID, LatestFlag, PopularFlag, SuggestedFlag, "0", "1", "20", Following, "0", "0", "Append", "Main","");
$("#latest_spin_trendingmedia").modal("close");
});
function NearByLocations() {
$http.get("/workplace/NearByLocations").then(function mySuccess(response) {
$scope.UsersLocations = JSON.parse(response.data.ActionResult.result[0]).table1[0];
})
}
function GetFilename(url) {
if (url) {
var m = url.toString().match(/.*\/(.+?)\./);
if (m && m.length > 1) {
return m[1];
}
}
return "";
}

$(document).on("click", ".GetAllAudioFeeds", function () {
var Mode = $(this).attr("Mode");
if (Mode == "Anthem") {
$("#AddmusicMode").attr("Mode", "Anthem");
}
GetAllSpinVideosJson("0", "13", "", "0", "1", "");
});
$(document).on("click", ".GetAllSpinVideosJson", function () {
var tagname = this.nodeName;
if (tagname == "IMG") {
$("#shortprofilevideo").modal();
$("#shortprofilevideo").modal("open");
}
$scope.ProfileDetail = "";
var FeedChannelID = $(this).attr("FeedChannelID");
var FeedObjectTypeID = $(this).attr("FeedObjectTypeID");
var ContactID = $(this).attr("ContactID");
var GetType = $(this).attr("GetType");
get_LoginUser_detail(FeedChannelID);
var parent = $("#latest_spin_trendingmedia").closest("#feedpostwithphoto");
if (parent.length > 0) {
FeedObjectTypeID = "6";
}
var FeedByFeedChannel_ID = "0";
var Feed_ChannelID = "0";
if (GetType == "FeedBy") {
FeedByFeedChannel_ID = FeedChannelID;
Feed_ChannelID = "0";
FeedChannelID = "0";
}
else {
FeedByFeedChannel_ID = "0";
Feed_ChannelID = FeedChannelID;
ContactID = "";
}
var SelectedLanguages = [];
var obj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });
for (var i = 0; i < obj.length; i++) {
SelectedLanguages.push(obj[i].languageid);
}
SelectedLanguages = SelectedLanguages.join(',');
crm_get_feed_ObjectCount(Feed_ChannelID, FeedByFeedChannel_ID, FeedObjectTypeID, SelectedLanguages);
$scope.AllSpinVideos = "";
if (FeedObjectTypeID == "50") {
GetAllFeedsDetailsForSpinProfile("50", "0", "0", FeedByFeedChannel_ID, "1", "0", "0", "0", "1", "0");

}
else {
GetAllSpinVideosJson(FeedChannelID, FeedObjectTypeID, ContactID, "0", "1", "", "");
}
$("#shortprofilevideo").find(".gotoprofile").removeClass("hide");
$("#shortprofilevideo").find(".gotoprofile").addClass("d-block");
$("#shortprofilevideo").find(".spin_profile_message").removeClass("hide");
$("#shortprofilevideo").find(".spin_profile_message").addClass("d-block");
$(".SpinProfilePic").removeClass("hide");
$(".CreateHashTagPost").addClass("hide");
$("#shortprofilevideo").attr("ProfileType", "User");
});
function crm_get_Feed_trendfeeds_Partial(TrendTypeID, TrendingParameterID, TrendFeedChannelID, CurrentCountry,
CurrentState, CurrentCity, CurrentLocality, LookbackHours, Isposted, PageNo, SearchID, FeedObjectTypeID, LanguageIDList) {
var data = {
TrendTypeID: TrendTypeID, TrendingParameterID: TrendingParameterID, TrendFeedChannelID: TrendFeedChannelID, CurrentCountry:CurrentCountry,
CurrentState: CurrentState, CurrentCity:CurrentCity, CurrentLocality:CurrentLocality, LookbackHours:LookbackHours,
Isposted: Isposted, PageNo:PageNo, SearchID:SearchID, FeedObjectTypeID:FeedObjectTypeID, LanguageIDList:LanguageIDList
}
$.ajax({
type:"GET",
url:"/workplace/crm_get_Feed_trendfeeds_Partial",
data:data,
async:false,
success: function (response) {
refreshsuggested = 0;
response = $compile(response)($scope);
if (PageNo == "1") {
$("#SpinProfileFeeds").html(response);
}
else {
$("#SpinProfileFeeds").append(response);
}
}
})
} 
function crm_get_Feed_trendfeeds_JSON(TrendTypeID, TrendingParameterID, TrendFeedChannelID, CurrentCountry,
CurrentState, CurrentCity, CurrentLocality, LookbackHours, Isposted, PageNo, SearchID, FeedObjectTypeID, LanguageIDList) {
$http.get("/workplace/crm_get_Feed_trendfeeds_JSON?TrendTypeID=" + TrendTypeID + "&TrendingParameterID=" +
TrendingParameterID + "&TrendFeedChannelID=" + TrendFeedChannelID + "&CurrentCountry=" +
CurrentState + "&CurrentCity=" + CurrentCity + "&CurrentLocality=" + CurrentLocality +
"&LookbackHours=" + LookbackHours + "&Isposted=" + Isposted + "&PageNo=" + PageNo + 
"&SearchID=" + SearchID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&LanguageIDList=" + LanguageIDList).then(function mySuccess(response) {
refreshsuggested = 0;
if (PageNo == "1") {
$scope.AllSpinVideos = response.data;
}
else {
$scope.AllSpinVideos._AllFeeds = $scope.AllSpinVideos._AllFeeds.concat(response.data._AllFeeds);
$scope.AllSpinVideos.PageNo = PageNo;
}
});
}
function GetAllFeedsDetailsForSpinProfile(FeedObjectTypeID, LatestFlag, FollowingFlag, FeedByFeedChannelID, FeedByFeedChannelFlag, PopularFlag, SuggestedFlag, SuggestedFeedChannelID, PageNo, SearchID) {
var LoginFeedChannelID = $("#user_FeedChannelID").val();
$("#shortprofilevideo").attr("FeedChannelID", FeedByFeedChannelID);
var data = {
FeedObjectTypeID: FeedObjectTypeID,
LatestFlag:LatestFlag,
FollowingFlag: FollowingFlag,
FeedByFeedChannelID: FeedByFeedChannelID, 
FeedByFeedChannelFlag: FeedByFeedChannelFlag,
PopularFlag: PopularFlag, 
SuggestedFlag:SuggestedFlag, 
SuggestedFeedChannelID:SuggestedFeedChannelID, 
PageNo:PageNo, SearchID:SearchID
};
$.ajax({
type: "GET",
url: "/workplace/GetAllFeedsDetailsForSpinProfile",
data: data,
success: function (response) {
refreshsuggested = 0;
response = $compile(response)($scope);
$("#shortvideos_single").attr("FeedChannelID", FeedByFeedChannelID);
$("#shortvideos_single").attr("ObjectTypeID", FeedObjectTypeID);
if (PageNo == "1") {
$("#SpinProfileFeeds").html(response);
}
else {
$("#SpinProfileFeeds").append(response);
}
}
})
}

function GetAllSpinVideosJson(FeedChannelID, ObjectTypeID, ContactID, SearchID, PageNo, SearchString,GetType) {
var LoginFeedChannelID = $("#user_FeedChannelID").val();
$("#shortprofilevideo").attr("FeedChannelID", FeedChannelID);
$("#shortprofilevideo").attr("ContactID", ContactID);

$http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=" + SearchID + "&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() + "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=" + FeedChannelID + "&ContactID=" + ContactID + "&ActivityID=0&FeedBy=&PageNo=" + PageNo + "&FeedID=0&SearchString=" + SearchString + "&ParticipantTypeID=0&ObjectTypeID=" + ObjectTypeID + "&Isposted=1&ExcludeContactID=&DateUpto=0&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
refreshsuggested = 0;
$("#shortvideos_single").attr("FeedChannelID", FeedChannelID);
$("#shortvideos_single").attr("ObjectTypeID", ObjectTypeID);
$("#shortvideos_single").attr("ContactID", ContactID);
if (ObjectTypeID == "50") {
if (PageNo == "1") {
$scope.AllSpinVideos = response.data;
}
else {
$scope.AllSpinVideos._AllFeeds = $scope.AllSpinVideos._AllFeeds.concat(response.data._AllFeeds);
$scope.AllSpinVideos.PageNo = PageNo;
}
}
else {
if (PageNo == "1" && SearchString == "") {
$scope.AllSpinAudio = response.data;
}
else if (PageNo == "1" && SearchString != "") {
$scope.AllSpinSearchedAudio = response.data;
}
else {
$scope.AllSpinAudio._AllFeeds = $scope.AllSpinAudio._AllFeeds.concat(response.data._AllFeeds);
$scope.AllSpinAudio.PageNo = PageNo;
}
}

});
}
$(document).on("click", ".MediaAnthem", function () {
var LoginFeedChannelID = $("#user_FeedChannelID").val();
crm_get_Feed_media_details(LoginFeedChannelID, "0", "0", "0", "0", "0", "1", "0", "0", "", "0", "0", "0", "0", "0", "0", "1", "10");
});

function crm_get_Feed_media_details(LoginFeedChannelID, PageID, ArtistTypeFlag, ArtistFlag, AlbumFlag, SeasonFlag, TrackFlag, PlaylistFlag, SpotLightFlag, SearchString, FeedAlbumID, PlayListID, SectionID, AudioBitRateFlag, VideoBitRateFlag, VideoResolutionFlag, PageNo, PageSize) {
if (PageNo == undefined) {
PageNo = "1";
}
if (PageSize == undefined) {
PageSize = "10";
}
$http.get("/workplace/crm_get_Feed_media_details?LoginFeedChannelID=" + LoginFeedChannelID + "&PageID=" + PageID + "&AudioBitRateFlag=" + AudioBitRateFlag + "&VideoBitRateFlag=" + VideoBitRateFlag + "&VideoResolutionFlag=" + VideoResolutionFlag + "&ArtistTypeFlag=" + ArtistTypeFlag + "&ArtistFlag=" + ArtistFlag + "&AlbumFlag=" + AlbumFlag + "&SeasonFlag=" + SeasonFlag + "&TrackFlag=" + TrackFlag + "&PlaylistFlag=" + PlaylistFlag + "&SpotLightFlag=" + SpotLightFlag + "&SearchString=" + SearchString + "&FeedAlbumID=" + FeedAlbumID + "&PlayListID=" + PlayListID + "&SectionID=" + SectionID + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
refreshsuggested = 0;
if (PageNo == "1" && SearchString == "") {
$scope.AllMediaAudio = response.data;
}
else if (PageNo == "1" && SearchString != "") {
$scope.AllSpinSearchedAudio = response.data;
}
else {
$scope.AllMediaAudio._MediaTrack = $scope.AllMediaAudio._MediaTrack.concat(response.data._MediaTrack);
$scope.AllMediaAudio.PageNo = PageNo;
} 
});
}
$scope.SpinSearchedAudio = function () {
$("#searchmusic").modal("open");
if ($("#addmusic_uploads").hasClass("active")) {
$scope.AllSpinSearchedAudio = $scope.AllSpinAudio;
$(".ShohwHideMedia").addClass("hide");
$(".ShowHideUpload").removeClass("hide");
}
else {
$scope.AllSpinSearchedAudio = $scope.AllMediaAudio;
$(".ShohwHideMedia").removeClass("hide");
$(".ShowHideUpload").addClass("hide");
}
}
function crm_get_feed_ObjectCount(FeedChannelID, FeedByFeedChannelID, FeedObjectTypeID,SelectedLanguages) {
$http.get("/workplace/crm_get_feed_ObjectCount?FeedChannelID=" + FeedChannelID + "&FeedByFeedChannelID=" + FeedByFeedChannelID + "&FeedObjectTypeID=" + FeedObjectTypeID + "&LanguageIDList=" + SelectedLanguages).then(function mySuccess(response) {
$scope.FeedObjectCount = JSON.parse(response.data.ActionResult.result[0])[0];
});
}

$("#shortprofilevideo").scroll(function (e) {
var windowheight = $("#shortprofilevideo").height();
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $("#shortprofilevideo").scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageNo = $("#shortprofilevideo").find(".Spin_Videos_Feed").last().attr("PageNo");
var SearchID = $("#shortprofilevideo").find(".Spin_Videos_Feed").last().attr("SearchID");
var FeedChannelID=$("#shortprofilevideo").attr("FeedChannelID");
var ContactID = $("#shortprofilevideo").attr("ContactID");
var ProfileType=$("#shortprofilevideo").attr("ProfileType");
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
if (ProfileType == "HashTag") {
var HashTagID = $("#shortprofilevideo").attr("HashTagID");
var SelectedLanguages = [];
var obj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });
for (var i = 0; i < obj.length; i++) {
SelectedLanguages.push(obj[i].languageid);
}
SelectedLanguages = SelectedLanguages.join(',');
crm_get_Feed_trendfeeds_Partial("1", HashTagID, "0", "0", "0", "0", "0", "5000", "1", PageNo, SearchID, "50", SelectedLanguages);
}
else {
GetAllFeedsDetailsForSpinProfile("50", "0", "0", FeedChannelID, "1", "0", "0", "0", PageNo, SearchID);
}
}
} 
});

$("#addMusic").scroll(function (e) {
var windowheight = $("#addMusic").height();
var documentheight = $(this).find(".AllSpinAudio").height();
if ($("#addmusic_media").hasClass("active")) {
documentheight = $(this).find(".AllSpinMediaAudio").height();
}
var scrolltop = $("#addMusic").scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageNo = $("#addMusic").find(".AllSpinAudio").last().attr("PageNo");
if ($("#addmusic_media").hasClass("active")) {
PageNo = $("#addMusic").find(".AllSpinMediaAudio").last().attr("PageNo");
}
var SearchID = $("#addMusic").find(".AllSpinAudio").last().attr("SearchID");
var FeedChannelID = "0";
var ContactID="";
var LoginFeedChannelID = $("#user_FeedChannelID").val();
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
if ($("#addmusic_media").hasClass("active")) {
crm_get_Feed_media_details(LoginFeedChannelID, "0", "0", "0", "0", "0", "1", "0", "0", "", "0", "0", "0", "0", "0", "0", PageNo, "10")
}
else {
GetAllSpinVideosJson(FeedChannelID, "13", ContactID, SearchID, PageNo, "", "");
}
}
} 
});

$(document).on("keyup", ".SearchAudioFile", function () {
var LoginFeedChannelID = $("#user_FeedChannelID").val();
var SearchString = $(this).val();
if (SearchString.length > 2) {
if ($("#addmusic_media").hasClass("active")) {
crm_get_Feed_media_details(LoginFeedChannelID, "0", "0", "0", "0", "0", "1", "0", "0", SearchString, "0", "0", "0", "0", "0", "0", "1", "10")
}
else {
GetAllSpinVideosJson("0", "13", "", "0", "1", SearchString);
}
}
});
$(document).on("click", ".UpdatePinAnthemSong", function () {
var Statustext = "";
var AnthemTrackFeedID = $(this).attr("AnthemTrackFeedID");
var LoginFeedChannelID = $("#user_FeedChannelID").val();
var PinAnthemToProfile = $(this).attr("PinAnthemToProfile");
if (PinAnthemToProfile == "True") {
PinAnthemToProfile = "0";
}
else {
PinAnthemToProfile = "1";
}
$.ajax({
url: "/workplace/crm_update_feedChannel_StatusAnthem",
type: 'POST',
data: { FeedChannelID: LoginFeedChannelID, Statustext: Statustext, AnthemTrackFeedID: AnthemTrackFeedID, PinAnthemToProfile: PinAnthemToProfile },
async: false,
success: function (response) {
if (PinAnthemToProfile == "0") {
$(".UpdatePinAnthemSong").attr("PinAnthemToProfile","False")
$("#TextPinanthem").html("Pin from Profile");
M.toast({ html: "UnPinned" }, 1000);
}
else {
$(".UpdatePinAnthemSong").attr("PinAnthemToProfile", "True");
$("#TextPinanthem").html("Unpin from Profile");
M.toast({ html: "Pinned" }, 1000);
}
}
});
}); 
$scope.OpenHashTagProfile = function () {
var obj = this.x;
var SelectedLanguages = [];
var HashTagID = obj.HashTagID;
var scope = { full_name: "", FeedText: obj.FeedText, SelectedLanguages: "", HashTagID: obj.HashTagID, ProfileType: "HashTag", Cover_Photo: obj.FeaturedHashTagImage, Profile_Pic: obj.FeaturedHashTagImage, HashTags: obj.HashTag, hcount: obj.Count, FeedID: obj.FeedID }
$scope.ProfileDetail = scope;
obj = $filter('filter')($scope.SelectedLanguage, { languagestatus: 1 });
for (var i = 0; i < obj.length; i++) {
SelectedLanguages.push(obj[i].languageid);
}
var FeedObjectTypeID = "50";
SelectedLanguages = SelectedLanguages.join(',');
var parent = $("#latest_spin_trendingmedia").closest("#feedpostwithphoto");
if (parent.length > 0) {
FeedObjectTypeID = "6";
}
crm_get_feed_ObjectCount_For_HashTag(HashTagID, FeedObjectTypeID, SelectedLanguages);
$scope.ProfileDetail.SelectedLanguages = SelectedLanguages;
crm_get_Feed_trendfeeds_Partial("1", HashTagID, "0", "0", "0", "0", "0", "5000", "1", "1", "0", FeedObjectTypeID, SelectedLanguages);
$("#shortprofilevideo").modal();
$("#shortprofilevideo").modal("open");
$("#shortprofilevideo").find(".gotoprofile").addClass("hide");
$("#shortprofilevideo").find(".gotoprofile").removeClass("d-block");
$("#shortprofilevideo").find(".spin_profile_message").addClass("hide");
$("#shortprofilevideo").find(".spin_profile_message").removeClass("d-block");
$(".SpinProfilePic").addClass("hide");
$(".CreateHashTagPost").removeClass("hide");
$("#shortprofilevideo").attr("ProfileType", "HashTag");
$("#shortprofilevideo").attr("HashTagID", HashTagID);
}

$scope.get_single_video = function (FeedID, PageNo, FeedbyFeedChannelID, SearchID) {
window.location.href = "intent://SetFullScreen&do=true#Intent;scheme=http;";
var ProfileType = $scope.ProfileDetail.ProfileType;
if (ProfileType == "HashTag") {
var TrendingParameterID = $scope.ProfileDetail.HashTagID;
var SelectedLanguages = $scope.ProfileDetail.SelectedLanguages;
$("#shortvideos_single").attr("btntype", ProfileType);
$("#shortvideos_single").attr("TrendTypeID","1");
$("#shortvideos_single").attr("TrendingParameterID", TrendingParameterID);
$("#shortvideos_single").attr("SelectedLanguages", SelectedLanguages);
$("#shortvideos_single").attr("SearchID", SearchID);
crm_get_Feed_Trend_Spin_feeds("1", TrendingParameterID, "0", "", "", "", "", "5000", "1", PageNo, SearchID, "50", SelectedLanguages, "Append","",FeedID);
}
else {
$("#shortvideos_single").attr("btntype", ProfileType);

crm_get_Feed_media("50", "0", "0", "0", "0", PageNo, SearchID, "0", FeedbyFeedChannelID, "1", "Append", "", FeedID,"");
}

$("#shortvideos_single").modal("open");
}

function get_LoginUser_detail(FeedChannelID) {
$http.get("/workplace/GetUserDetailOverFeedChannelID?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
$scope.ProfileDetail = response.data;
$scope.ProfileDetail.ProfileType="";
$scope.isFollowing = GetFollowingGroupStatus(FeedChannelID);
});
}

$(document).on("click", ".GoBackTrend", function () {
$("#trendingmedia_more").attr("OnlyGlobal","0"),
$("#trendingmedia_more").attr("OnlyCountry","0"),
 $("#trendingmedia_more").attr("OnlyState","0"),
 $("#trendingmedia_more").attr("OnlyCity", "0"),
$("#trendingmedia_more").attr("OnlyLocality", "0");
$(".txt_trends").val("");
})

$(document).on("change", ".cb_Get_trendings", function () {
$(".cb_Get_trendings").prop("checked", false);
$(".cb_Get_trendings").removeAttr("checked");
$(this).prop("checked", true);
var btntype = $(this).attr("btntype");
var OnlyGlobal = "",
OnlyCountry = "",
OnlyState = "",
OnlyCity = "",
OnlyLocality = "",
SearchString = "",
hours = 0,
value = $(this).attr("TrendType");
$(".GetTrendItems").find(".fg1").text($(this).attr("value"));
if (btntype == "search") {
OnlyGlobal = $("#trendingmedia_more").attr("OnlyGlobal");
OnlyCountry = $("#trendingmedia_more").attr("OnlyCountry");
OnlyState = $("#trendingmedia_more").attr("OnlyState");
OnlyCity = $("#trendingmedia_more").attr("OnlyCity");
OnlyLocality = $("#trendingmedia_more").attr("OnlyLocality");
SearchString = $(".txt_trends").val();
}
else {
OnlyGlobal = $(this).attr("OnlyGlobal");
OnlyCountry = $(this).attr("OnlyCountry");
OnlyState = $(this).attr("OnlyState");
OnlyCity = $(this).attr("OnlyCity");
OnlyLocality = $(this).attr("OnlyLocality");
}
if (value == "couple of hours") {
hours=10;
}
else if (value == "24 hours") {
hours = 24;
}
else if (value == "7 days") {
hours = 7*24;
}
else if (value == "14 days") {
hours = 14*24;
}
else if (value == "last month") {
hours = 30*24;
}
else if (value == "last year") {
hours = 365*24;
}

crm_get_feed_trends("1", "0", "0", OnlyGlobal, OnlyCountry, OnlyState, OnlyCity, OnlyLocality, "0", "0", "0", "0", hours, "1", "20", SearchString);
})

$(document).on("click", ".Get_trendings", function () {
var btntype = $(this).attr("btntype");
var OnlyGlobal = "",
OnlyCountry = "",
OnlyState = "",
OnlyCity = "",
OnlyLocality = "",
SearchString = "",
hours=0,
value = $(".cb_Get_trendings:checked").attr("TrendType");
if (value == undefined) {
value = "7 days";
}

if (value == "couple of hours") {
hours = 10;
}
else if (value == "24 hours") {
hours = 24;
}
else if (value == "7 days") {
hours = 7 * 24;
}
else if (value == "14 days") {
hours = 14 * 24;
}
else if (value == "last month") {
hours = 30 * 24;
}
else if (value == "last year") {
hours = 365 * 24;
}
if (btntype == "search") {
OnlyGlobal = $("#trendingmedia_more").attr("OnlyGlobal");
OnlyCountry = $("#trendingmedia_more").attr("OnlyCountry");
OnlyState = $("#trendingmedia_more").attr("OnlyState");
OnlyCity = $("#trendingmedia_more").attr("OnlyCity");
OnlyLocality = $("#trendingmedia_more").attr("OnlyLocality");
SearchString = $(this).find(".txt_trends").val();
}
else {
OnlyGlobal = $(this).attr("OnlyGlobal");
OnlyCountry = $(this).attr("OnlyCountry");
OnlyState = $(this).attr("OnlyState");
OnlyCity = $(this).attr("OnlyCity");
OnlyLocality = $(this).attr("OnlyLocality");
}

crm_get_feed_trends("1", "0", "0", OnlyGlobal, OnlyCountry, OnlyState, OnlyCity, OnlyLocality, "0", "0", "0", "0", hours, "1", "20", SearchString);
});

function crm_get_feed_trends(TrendTypeID, TrendingParameterID, TrendFeedChannelID, OnlyGlobal, OnlyCountry, OnlyState, OnlyCity, OnlyLocality, CurrentCountry, CurrentState, CurrentCity, CurrentLocality, LookbackHours, PageID, PageSize, SearchString) {
$http.get("/workplace/crm_get_feed_trends?TrendTypeID=" + TrendTypeID + "&TrendingParameterID=" + TrendingParameterID
+ "&TrendFeedChannelID=" + TrendFeedChannelID +
"&OnlyGlobal=" + OnlyGlobal + "&OnlyCountry=" + OnlyCountry + "&OnlyState=" + OnlyState + "&onlyCity=" + OnlyCity +
"&OnlyLocality=" + OnlyLocality + "&CurrentCountry=" + CurrentCountry + "&CurrentState=" + CurrentState +
"&CurrentCity=" + CurrentCity + "&CurrentLocality=" + CurrentLocality + "&LookbackHours=" + LookbackHours +
"&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString).then(function mySuccess(response) {
$("#trendingmedia_more").attr("OnlyGlobal", OnlyGlobal);
$("#trendingmedia_more").attr("OnlyCountry", OnlyCountry);
$("#trendingmedia_more").attr("OnlyState", OnlyState);
$("#trendingmedia_more").attr("OnlyCity", OnlyCity);
$("#trendingmedia_more").attr("OnlyLocality", OnlyLocality);
if (OnlyGlobal == "0" && OnlyCountry == "0" && OnlyState == "0" && OnlyCity == "0" && OnlyLocality == "0") {
$scope.Trending = JSON.parse(response.data.ActionResult.result[0]);
$scope.Trending_Global = [];
$scope.Trending_Country = [];
$scope.Trending_State = [];
$scope.Trending_City = [];
$scope.Trending_Locality = [];
}
else if (OnlyGlobal == "1" && OnlyCountry == "0" && OnlyState == "0" && OnlyCity == "0" && OnlyLocality == "0") {
$scope.Trending_Global = JSON.parse(response.data.ActionResult.result[0]);
$scope.Trending_Country = [];
$scope.Trending_State = [];
$scope.Trending_City = [];
$scope.Trending_Locality = [];
}
else if (OnlyGlobal == "0" && OnlyCountry == "1" && OnlyState == "0" && OnlyCity == "0" && OnlyLocality == "0") {
$scope.Trending_Global = [];
$scope.Trending_Country = JSON.parse(response.data.ActionResult.result[0]);
$scope.Trending_State = [];
$scope.Trending_City = [];
$scope.Trending_Locality = [];
}
else if (OnlyGlobal == "0" && OnlyCountry == "0" && OnlyState == "1" && OnlyCity == "0" && OnlyLocality == "0") {
$scope.Trending_Global = [];
$scope.Trending_Country = [];
$scope.Trending_State = JSON.parse(response.data.ActionResult.result[0]);
$scope.Trending_City = [];
$scope.Trending_Locality = [];
}
else if (OnlyGlobal == "0" && OnlyCountry == "0" && OnlyState == "0" && OnlyCity == "1" && OnlyLocality == "0") {
$scope.Trending_Global = [];
$scope.Trending_Country = [];
$scope.Trending_State = [];
$scope.Trending_City = JSON.parse(response.data.ActionResult.result[0]);
$scope.Trending_Locality = [];
}
else if (OnlyGlobal == "0" && OnlyCountry == "0" && OnlyState == "0" && OnlyCity == "0" && OnlyLocality == "1") {
$scope.Trending_Global = [];
$scope.Trending_Country = [];
$scope.Trending_State = [];
$scope.Trending_City = [];
$scope.Trending_Locality = JSON.parse(response.data.ActionResult.result[0]);
}
});
}

$scope.GetTrendingFeeds = function () {
var TrendParameterID = this.x.trendparameterid;
var level = this.x.level;
var countryid = this.x.countryid;
var stateid = this.x.stateid;
var cityid = this.x.cityid;
var localityid = this.x.localityid;
if (level == 1 || level == 2) {
$scope.TrendingPlace = this.x.country + " Trends";
}


else if (level == 3) {
$scope.TrendingPlace = this.x.state + " Trends";
}
else if (level == 4) {
$scope.TrendingPlace = this.x.city + " Trends";
}
else if (level == 5) {
$scope.TrendingPlace = this.x.locality + " Trends";
}
$scope.TrendParameter = this.x.trendparameter;
$("#searchAllTrendsFeeds").attr("CurrentCountry", countryid);
$("#searchAllTrendsFeeds").attr("CurrentState", stateid);
$("#searchAllTrendsFeeds").attr("CurrentCity", cityid);
$("#searchAllTrendsFeeds").attr("CurrentLocality", localityid);
crm_get_Feed_Trendfeeds("1", TrendParameterID, "0", countryid, stateid, cityid, localityid, "10000", "1", "1", "0");
} 

function crm_get_Feed_Trendfeeds(TrendTypeID, TrendingParameterID, TrendFeedChannelID, CurrentCountry, CurrentState, CurrentCity, CurrentLocality, LookbackHours, Isposted, PageNo, SearchID) {
$.ajax({
type:"GET",
url: "/workplace/crm_get_Feed_Trendfeeds",
data: {
TrendTypeID: TrendTypeID, TrendingParameterID: TrendingParameterID, TrendFeedChannelID: TrendFeedChannelID,
CurrentCountry: CurrentCountry, CurrentState: CurrentState, CurrentCity: CurrentCity, CurrentLocality: CurrentLocality,
LookbackHours: LookbackHours, Isposted: Isposted, PageNo: PageNo, SearchID: SearchID,FeedObjectTypeID:"0",LanguageIDList:""
},
success: function (response) {
$("#searchAllTrendsFeeds").attr("TrendingParameterID", TrendingParameterID);
$("#searchAllTrendsFeeds").attr("TrendFeedChannelID", TrendFeedChannelID);
$("#searchAllTrendsFeeds").attr("CurrentCountry", CurrentCountry);
$("#searchAllTrendsFeeds").attr("CurrentState", CurrentState);
$("#searchAllTrendsFeeds").attr("CurrentCity", CurrentCity);
$("#searchAllTrendsFeeds").attr("CurrentLocality", CurrentLocality);
$("#searchAllTrendsFeeds").attr("LookbackHours", LookbackHours);
refreshsuggested = 0;
if (PageNo == "1") {
$("#searchedAllTrendsFeeds").html(response);
}
else {
$("#searchedAllTrendsFeeds").append(response);
}

setTimeout(function () {
view_videoSelfplay()
}, 500);

}
})
}
$("#searchAllTrendsFeeds").scroll(function (e) {
var windowheight = $("#searchAllTrendsFeeds").height();
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $("#searchAllTrendsFeeds").scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageNo = $("#searchAllTrendsFeeds").find("#searchedAllTrendsFeeds").find(".PageNo").last().val();
var SearchID = $("#searchAllTrendsFeeds").find("#searchedAllTrendsFeeds").find(".SearchID").last().val();
var TrendingParameterID = $("#searchAllTrendsFeeds").attr("TrendingParameterID");
var TrendFeedChannelID = $("#searchAllTrendsFeeds").attr("TrendFeedChannelID");
var CurrentCountry = $("#searchAllTrendsFeeds").attr("CurrentCountry");
var CurrentState = $("#searchAllTrendsFeeds").attr("CurrentState");
var CurrentCity = $("#searchAllTrendsFeeds").attr("CurrentCity");
var CurrentLocality = $("#searchAllTrendsFeeds").attr("CurrentLocality");
var LookbackHours = $("#searchAllTrendsFeeds").attr("LookbackHours");
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
crm_get_Feed_Trendfeeds("1", TrendingParameterID, TrendFeedChannelID, CurrentCountry, CurrentState, CurrentCity, CurrentLocality, LookbackHours, "1", PageNo, SearchID);
}
} 
});

$(document).on("click", ".GetTrendItems", function () {
var btntype = $(this).attr("btntype");
if (btntype == "") {
var OnlyGlobal = $(this).attr("OnlyGlobal"),
OnlyCountry = $(this).attr("OnlyCountry"),
OnlyState = $(this).attr("OnlyState"),
onlyCity = $(this).attr("onlyCity"),
OnlyLocality = $(this).attr("OnlyLocality");
$(".cb_Get_trendings").attr("OnlyGlobal", OnlyGlobal);
$(".cb_Get_trendings").attr("OnlyCountry", OnlyCountry);
$(".cb_Get_trendings").attr("OnlyState", OnlyState);
$(".cb_Get_trendings").attr("onlyCity", onlyCity);
$(".cb_Get_trendings").attr("OnlyLocality", OnlyLocality);
}
$(".cb_Get_trendings").attr("btntype", btntype);
$("#TrendsItems").modal("open");
});

$(document).on("click", ".GetUserFollowings", function () {
var OnlyPages = $(this).attr("OnlyPages"),
OnlyGroups=$(this).attr("OnlyGroups"),
OnlyWorkteams = $(this).attr("OnlyWorkteams"),
OnlyPeople = $(this).attr("OnlyPeople");
var ParticipantTypeID = $(this).attr("ParticipantTypeID");
if (ParticipantTypeID != "0") {
var index=$scope.LoginUserFollowing.table1.findIndex(x => x.feedchannelparticiapnttypeid == ParticipantTypeID)
$scope.SelectedFollowing = $scope.LoginUserFollowing.table1[index];
}

crm_get_feed_following(OnlyPages, OnlyGroups, OnlyWorkteams,OnlyPeople, "", "1", "20");
});
$("#userprofilefollowing_more").scroll(function (e) {
var windowheight = $("#userprofilefollowing_more").height();
var documentheight = $(this).find(".modal-content").height();
var scrolltop = $("#userprofilefollowing_more").scrollTop();
var x = windowheight + scrolltop + 5;
if (x == documentheight || x > documentheight) {
$("body").addClass("bottomloader");
var PageNo = $("#userprofilefollowing_more").attr("PageNo");
var OnlyPages, OnlyGroups, OnlyWorkteams, OnlyPeople;
if ($scope.SelectedFollowing.feedchannelparticiapnttypeid == 1) {
OnlyPages = "0", OnlyGroups = "0", OnlyWorkteams = "0", OnlyPeople = "1";
}
else if ($scope.SelectedFollowing.feedchannelparticiapnttypeid == 15) {
OnlyPages = "1", OnlyGroups = "0", OnlyWorkteams = "0", OnlyPeople = "0";
}
else if ($scope.SelectedFollowing.feedchannelparticiapnttypeid == 7) {
OnlyPages = "0", OnlyGroups = "1", OnlyWorkteams = "0", OnlyPeople = "0";
}
else if ($scope.SelectedFollowing.feedchannelparticiapnttypeid == 9) {
OnlyPages = "0", OnlyGroups = "0", OnlyWorkteams = "1", OnlyPeople = "0";
}
PageNo = parseInt(PageNo) + 1;
if (refreshsuggested == 0) {
refreshsuggested = 1;
crm_get_feed_following(OnlyPages, OnlyGroups, OnlyWorkteams, OnlyPeople, "", PageNo, "20");
}
}
});
$scope.Follw_UnfollowParticipants = function (Follow) {
    var arr_FeedChannelID = $filter('filter')($scope.LoginUserFollowing.table2, { chkstatus: true });
    $.each(arr_FeedChannelID, function (i) {
        var FeedChannelID = arr_FeedChannelID[i].feedchannel_id;
        Follow_Friend(FeedChannelID, Follow);
    })
    
}
$scope.GetAllUsersFollowing = function (Following, OnlyPages, OnlyGroups, OnlyWorkteams, OnlyPeople, IgnoreSeeFirst) {
    $scope.LoginUserFollowing = {};
    $scope.LoginUserPageFollowing = {};
    $scope.LoginUserPeopleFollowing = {};
    if (IgnoreSeeFirst==0) {
   
    crm_get_feed_SeeFirst("1", "20");
    }
    
    crm_get_feed_following(OnlyPages, OnlyGroups, OnlyWorkteams, OnlyPeople, "", 1, "50", 10000, 2, Following,IgnoreSeeFirst);
}

$("#InstantFeedPreferencesFavourites").scroll(function (e) {
    var windowheight = $("#InstantFeedPreferencesFavourites").height();
    var searchfriends = $("#InstantFeedPreferencesFavourites").find(".favouriteChannels.active").attr("Type");
    var documentheight = $(this).find(".modal-content").height();
    var scrolltop = $("#InstantFeedPreferencesFavourites").scrollTop();
    var x = windowheight + scrolltop + 5;
    if (x == documentheight || x > documentheight) {
        $("body").addClass("bottomloader");
       
        if (refreshsuggested == 0) {
            refreshsuggested = 1;
            if (searchfriends == "People") {
                var PageNo = $scope.LoginUserPeopleFollowing.PageNo;
                PageNo = parseInt(PageNo) + 1;
                crm_get_feed_following("0", "0", "0", "1", "", PageNo, "50", 10000, 2, "1", "0");
            }
            else {
                var PageNo = $scope.LoginUserPageFollowing.PageNo;
                PageNo = parseInt(PageNo) + 1;
                crm_get_feed_following("1", "0", "0", "0", "", PageNo, "50", 10000, 2, "1", "0");
            }
        }
    }
});

$scope.DeSelectUser = function () {
    var FeedChannel_ID = this.x.feedchannel_id;
    var index = $scope.LoginUserPeopleFollowing.table2.findIndex(x=>x.feedchannel_id == FeedChannel_ID);
    $scope.LoginUserPeopleFollowing.table2[index].chkstatus = false;
    $(".roomUsers[FeedChannel_ID='" + FeedChannel_ID + "']").removeAttr("checked");
    
}
function crm_get_feed_following(OnlyPages, OnlyGroups, OnlyWorkteams, OnlyPeople, SearchString, PageID, PageSize, RowNum, SortOption, Following, IgnoreSeeFirst) {
    if (!RowNum) {
        RowNum = 10000;
    }
    if (!SortOption) {
        SortOption = 1;
    }
    if (!Following && Following!=0) {
        Following = 1;
    }
    if (!IgnoreSeeFirst && IgnoreSeeFirst != 0) {
        IgnoreSeeFirst = 1;
    }
    $http.get("/workplace/crm_get_feed_following?OnlyPages=" + OnlyPages + "&OnlyGroups=" + OnlyGroups
    + "&OnlyWorkteams=" + OnlyWorkteams + "&OnlyPeople=" + OnlyPeople + "&SearchString=" + SearchString + "&PageID=" +
    PageID + "&PageSize=" + PageSize + "&RowNum=" + RowNum + "&SortOption=" + SortOption + "&Following=" + Following + "&IgnoreSeeFirst=" + IgnoreSeeFirst).then(function mySuccess(response) {
        $("#userprofilefollowing_more").attr("PageNo", PageID);
        refreshsuggested = 0;
        var obj = JSON.parse(response.data.ActionResult.result[0]);
        if (OnlyPages == "0" && OnlyGroups == "0" && OnlyWorkteams == "0" && OnlyPeople == "0") {
            $scope.LoginUserFollowing = JSON.parse(response.data.ActionResult.result[0]);
        }
        else if (OnlyPages == "1" && OnlyGroups == "0" && OnlyWorkteams == "0" && OnlyPeople == "0") {
            
            if (PageID == "1") {
                
                $scope.LoginUserPageFollowing = obj;
            }
            else {
                $scope.LoginUserPageFollowing.table2 = $scope.LoginUserPageFollowing.table2.concat(obj.table2);
            }
            if (obj.table2.length > 0) {
                $scope.LoginUserPageFollowing.PageNo = PageID;
            }
        }
        else if (OnlyPages == "0" && OnlyGroups == "1" && OnlyWorkteams == "0" && OnlyPeople == "0") {
            if (PageID == "1") {
                $scope.LoginUserGroupsFollowing = obj;
            }
            else {
                obj = JSON.parse(response.data.ActionResult.result[0]).table2;
                $scope.LoginUserGroupsFollowing.table2 = $scope.LoginUserGroupsFollowing.table2.concat(obj.table2);
            }
        }
        else if (OnlyPages == "0" && OnlyGroups == "0" && OnlyWorkteams == "1" && OnlyPeople == "0") {
            if (PageID == "1") {
                $scope.LoginUserWorkteamsFollowing = obj;
            }
            else {
                $scope.LoginUserWorkteamsFollowing.table2 = $scope.LoginUserWorkteamsFollowing.table2.concat(obj.table2);
            }
        }
        else if (OnlyPages == "0" && OnlyGroups == "0" && OnlyWorkteams == "0" && OnlyPeople == "1") {
            if (PageID == "1") {
                $scope.LoginUserPeopleFollowing = obj;
            }
            else {
                $scope.LoginUserPeopleFollowing.table2 = $scope.LoginUserPeopleFollowing.table2.concat(obj.table2);
            }
            if (obj.table2.length > 0) {
                $scope.LoginUserPeopleFollowing.PageNo = PageID;
            }
        }
    });
}
$(document).on("click", ".SpinMoreOptions", function () {
var FeedID = $(this).attr("FeedID");
$(".ShareSpinFeedLink").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/SingleFeed?FeedID=" + FeedID + "#Intent;scheme=https;")
});
 var LanguageSetting=0;
$(document).on("click", ".GetFeedNews", function () {
$('#gravine_browser').modal("open");
$("iframe[name=gravine_browser]").attr("src", "/workplace/NewsPage");
$("body").css("overflow", "hidden");
document.getElementById('gravine_browser_iframe').onload = function () {
$(".pageloader").removeClass("showloader");
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".CloseNewsIframe");

$(backtohomefromiframe).click(function () {
$("body").css("overflow", "scroll");
$("#gravine_browser_iframe").html("");
$(".pageloader").removeClass("showloader");
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").attr("src", "");
});
};
})
$(document).on("change", ".checkCommunityGroupType", function () {
var ActionType = "";
var sources = $(this).attr("sources");
if (sources == "yes") {
$(".checkCommunityGroupType[sources='yes']").removeAttr("checked");
$(".checkCommunityGroupType[sources='yes']").prop("checked", false);
$(this).prop("checked", true);
}
var NewsSourceGroupCategoryID = $(this).attr("categoryid");
var NewsSourceFeedChannelID = $(this).attr("NewsSourceFeedChannelID");
var NewsSourceGroupTypeID = $scope.selected_group.communitygrouptypeid;
if ($(this).prop("checked")) {
ActionType = "Add Subscription Settings";
}
else {
ActionType = "Remove Subscription Settings";
}
var RecentFlag = "0", TrendingFlag = "0", FollowingFlag = "0", AllNewsFlag = "0";

if ($scope.NewsType == "Latest") {
RecentFlag = "1";
}
else if ($scope.NewsType == "Trending") {
TrendingFlag = "1";
}
else if ($scope.NewsType == "Following") {

FollowingFlag = "1";
}
else if ($scope.NewsType = "All News") {
AllNewsFlag = "1";
}
if (sources != "yes" && (NewsSourceFeedChannelID == "0" || ActionType == "Add Subscription Settings" || ActionType == "Remove Subscription Settings")) {
crm_get_feed_news(ActionType, NewsSourceFeedChannelID, NewsSourceGroupTypeID, NewsSourceGroupCategoryID, "0", "0", "", "",
"", RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, "1", "20", "");
}
else {
crm_get_feed_news("Get Subscription Settings", NewsSourceFeedChannelID, NewsSourceGroupTypeID, "0", "0", "0", "", "",
 "0", RecentFlag, TrendingFlag, FollowingFlag, AllNewsFlag, "1", "20", "");
}
});
$scope.bind_Languages=function() {
$http.get("/workplace/bind_LanguageID").then(function mySuccess(response) {
$scope.Languages = JSON.parse(response.data.ActionResult.result[0]);
if ($scope.SelectedLanguage) {
for (var i = 0; i < $scope.Languages.length; i++) {
var index = $scope.SelectedLanguage.findIndex(x=>x == $scope.Languages[i].languageid);
if (index != -1) {
$scope.Languages[i].status = 1;
}
}
}

});
}
//$scope.bind_Languages();
$scope.GetAllCities = function () {
$http.get("/workplace/GetAllCities").then(function mySuccess(response) {
$scope.Cities = response.data;
for (var i = 0; i < $scope.Cities.length; i++) {
var index = $scope.SelectedCity.findIndex(x=>x == $scope.Cities[i].CityID);
if (index != -1) {
$scope.Cities[i].Status = 1;
}
}
})
}

$(document).on("click", ".SaveNewsSettings[SaveFor='Spin']", function () {
var SettingType = $(this).attr("SettingType");
var LanguageIDList = "";
var LocalNewsCityIDList = "";
var HomeLocationLocalityID = "";
var PreferredNewsSources="";
var SaveFor = $(this).attr("SaveFor");
if (SettingType == "Language") {
$scope.LanguageName = "";
$(this).parent().parent().find(".News_Languages:checked").each(function () {
if (LanguageIDList == "") {
LanguageIDList = $(this).attr("languageid");
if (SaveFor == "Spin")
{
$scope.Selected_Spin_LanguageID = $(this).attr("languageid");
$scope.Selected_Spin_Language=$(this).attr("language");
}

}
else {
LanguageIDList = LanguageIDList + "," + $(this).attr("languageid");
}
if ($scope.LanguageName == "") {
$scope.LanguageName =$(this).attr("language");
}
else {
$scope.LanguageName = $scope.LanguageName + ", " + $(this).attr("language");
}
});
}
else if (SettingType == "Cities") {
$(".News_Cities:checked").each(function () {
if (LocalNewsCityIDList == "") {
LocalNewsCityIDList = $(this).attr("CityID");
}
else {
LocalNewsCityIDList = LocalNewsCityIDList + "," + $(this).attr("CityID");
}
});
}
else if (SettingType == "Sources") {
$(".News_Sources:checked").each(function () {
if (PreferredNewsSources == "") {
PreferredNewsSources = $(this).attr("newssourcefeedchannelid");
}
else {
PreferredNewsSources = PreferredNewsSources + "," + $(this).attr("newssourcefeedchannelid");
}
});
}
var LoginFeedChannelID = $("#user_FeedChannelID").val();
crm_insert_feed_media_user_settings("Update Settings", LoginFeedChannelID, LanguageIDList, "0", "50");
});

$(document).on("click", ".GetDatingDetails", function () {
DatingPage();
});
function DatingPage(ListingID) {
    if (!ListingID) {
        ListingID = "0";
    }
$('#gravine_browser').modal("open");
$("iframe[name=gravine_browser]").attr("src", "/workplace/Dating?ListingID=" + ListingID+"&backpage=" + window.location.href);
$("body").css("overflow", "hidden");
document.getElementById('gravine_browser_iframe').onload = function () {
$(".pageloader").removeClass("showloader");
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".CloseDatingIframe");

$(backtohomefromiframe).click(function () {
$("body").css("overflow", "scroll");
$("#gravine_browser_iframe").html("");
$(".pageloader").removeClass("showloader");
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").attr("src", "");
});
};

}
$(document).on("click", ".GetVehicleDetails", function () {
VehiclePage();
});
function VehiclePage() {
$('#gravine_browser').modal("open");
$("iframe[name=gravine_browser]").attr("src", "/workplace/Vehicles?backpage=" + window.location.href);
$("body").css("overflow", "hidden");
document.getElementById('gravine_browser_iframe').onload = function () {
$(".pageloader").removeClass("showloader");
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".CloseVehicleIframe");

$(backtohomefromiframe).click(function () {
$("body").css("overflow", "scroll");
$("#gravine_browser_iframe").html("");
$(".pageloader").removeClass("showloader");
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").attr("src", "");
});
};
}
$(document).on("click", ".GetJobsPage", function () {
JobsPage();
});
function JobsPage() {
$('#gravine_browser').modal("open");
$("iframe[name=gravine_browser]").attr("src", "/workplace/JobsPage?backpage=" + window.location.href);
$("body").css("overflow", "hidden");
document.getElementById('gravine_browser_iframe').onload = function () {
$(".pageloader").removeClass("showloader");
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".iframeClose");

$(backtohomefromiframe).click(function () {
$("body").css("overflow", "scroll");
$("#gravine_browser_iframe").html("");
$(".pageloader").removeClass("showloader");
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").attr("src", "");
});
};
}
$(document).on("click", ".GetoffersPage", function () {
offersPage();
});
function offersPage() {
$('#gravine_browser').modal("open");
$("iframe[name=gravine_browser]").attr("src", "/workplace/OffersPage?backpage=" + window.location.href);
$("body").css("overflow", "hidden");
document.getElementById('gravine_browser_iframe').onload = function () {
$(".pageloader").removeClass("showloader");
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".iframeClose");

$(backtohomefromiframe).click(function () {
$("body").css("overflow", "scroll");
$("#gravine_browser_iframe").html("");
$(".pageloader").removeClass("showloader");
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").attr("src", "");
});
};
}

$(document).on("click", ".GoRealState", function () {
RealStatePage();
});
function RealStatePage() {
$('#gravine_browser').modal("open");
$("iframe[name=gravine_browser]").attr("src", "/workplace/RealState?backpage=" + window.location.href);
$("body").css("overflow", "hidden");
document.getElementById('gravine_browser_iframe').onload = function () {
$(".pageloader").removeClass("showloader");
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".iframeClose");

$(backtohomefromiframe).click(function () {
$("body").css("overflow", "scroll");
$("#gravine_browser_iframe").html("");
$(".pageloader").removeClass("showloader");
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").attr("src", "");
});
};
}
function clearFileInput(ctrl) {
 try {
 ctrl.value = null;
 } catch (ex) { }
 if (ctrl.value) {
 ctrl.parentNode.replaceChild(ctrl.cloneNode(true), ctrl);
 }
}

    $(document).on('click', '.OpenCRM', function () {
        var EntityFeedChannelID = 0;
        EntityFeedChannelID = Get_Default_Company();
        if (EntityFeedChannelID > 0) {
            window.location.href = "/OxyzenCRM/LeadIndex";
        }
        else {
            Get_All_Company();
            $("#SelectConfirmCompany").modal("open");
        }

    });
function Get_Default_Company()
{
var ContactID = "0";
var EntityFeedChannelID = "0";
var LoginFeedChannelID = "0";
$.ajax({
type: "GET",
url: "/OxyzenCRM/GetLoginUserDetail",
data: {},
async: false,
success: function (response) {
ContactID = response.ContactID;
EntityFeedChannelID = response.EntityFeedChannelID;
LoginFeedChannelID = response.LoginFeedChannelID;
}
});
return EntityFeedChannelID;
}

function Get_All_Company()
{

$.ajax({
type: "GET",
url: "/OxyzenCRM/GetAllEntities",
data: {},
async: false,
success: function (response)
{
$(".AllBussiness").html(" ");
$.each(response, function (i)
{
$(".AllBussiness").append("<div class='d-flex alignv paddingtb10px borderbottom1pxed modal-close SelectBussines' EntityFeedChannelID='" + response[i].EntityFeedChannelID+"'>"
+ "<img src='" + response[i].EntityLogo + "'height='30' width='30' class='mr10px circle coverszie'>"
+ "<p class='f15px'>" + response[i].EntityName +"</p>"
+ "</div>");

})

}
});

}
$(document).on("click", ".SelectBussines", function (e)
{
var EntityFeedChannelID = $(this).attr("entityfeedchannelid");
$.ajax({
type: "GET",
url: "/workplace/SetEntityType",
data: { EntityFeedChannelID: EntityFeedChannelID },
async: false,
success: function (response)
{
}
});
});

$(document).on('click', '.GetAllHisabKitabUserPre', function () {
var LastUsedHissabKitaabEntityFeedChannelID = 0;
var LastUsedHissabKitaabEntityFeedChannelID1 = 0;
$.ajax({
url: "/Home/Get_crm_feed_user_preferences",
type: 'GET',
data: {},
async: false,
success: function (response) {
if (response.length > 0)
{
LastUsedHissabKitaabEntityFeedChannelID1 = response[0].LastUsedHissabKitaabEntityFeedChannelID
Check_Customer_Preference(LastUsedHissabKitaabEntityFeedChannelID1);
}
else
{
LastUsedHissabKitaabEntityFeedChannelID1 = 0;
Check_Customer_Preference(LastUsedHissabKitaabEntityFeedChannelID1);
}

}
});
});
function Check_Customer_Preference(LastUsedHissabKitaabEntityFeedChannelID1)
{
LastUsedHissabKitaabEntityFeedChannelID1 = parseInt(LastUsedHissabKitaabEntityFeedChannelID1);
if (LastUsedHissabKitaabEntityFeedChannelID1 > 0) {
$.ajax({
url: "/Home/GetCustomerEntityPre",
type: 'GET',
data: { EndityFeedChannelID: LastUsedHissabKitaabEntityFeedChannelID1 },
async: false,
success: function (response)
{
if(response.length > 0)
{
if (response[0].EntityFeedChannelID > 0)
{
}
}
else
{
var ActionType = "Insert";
var EndityFeedChannelID = "0";
var Currency = "INR";
var LanguageID = "4";
var CountryID = "1";
var Culture = "en-IN";
$.ajax({
url: "/Home/crm_insert_feed_hk_entity_preferences",
type: 'GET',
data: {
ActionType: ActionType,
EndityFeedChannelID: EndityFeedChannelID,
Currency: Currency,
LanguageID: LanguageID,
CountryID: CountryID,
Culture: Culture
},
async: false,
success: function (response)
{
}
});
}
}
});
Open_Hisab_Kitab_Ifram();
}
else {
$.ajax({
url: "/Home/GetCustomerEntityPre",
type: 'GET',
data: { EndityFeedChannelID: LastUsedHissabKitaabEntityFeedChannelID1 },
async: false,
success: function (response) {
if (response.length > 0) {
if (response[0].EntityFeedChannelID > 0) {

}
}
else {
var ActionType = "Insert";
var EndityFeedChannelID = "0";
var Currency = "INR";
var LanguageID = "4";
var CountryID = "1";
var Culture = "en-IN";
$.ajax({
url: "/Home/crm_insert_feed_hk_entity_preferences",
type: 'GET',
data: {
ActionType: ActionType,
EndityFeedChannelID: EndityFeedChannelID,
Currency: Currency,
LanguageID: LanguageID,
CountryID: CountryID,
Culture: Culture
},
async: false,
success: function (response) {

}
});
}

}
});

$.ajax({
url: "/Home/crm_update_feed_user_preferences",
type: 'GET',
data: { LastUsedHissabKitaabEntityFeedChannelID: LastUsedHissabKitaabEntityFeedChannelID1 },
async: false,
success: function (response)
{
Open_Hisab_Kitab_Ifram();
}
});
}

}
function Open_Hisab_Kitab_Ifram() {
$('#gravine_browser').modal("open");
$("iframe[name=gravine_browser]").attr("src", "/Home/HisabKitab?backpage=" + window.location.href);

document.getElementById('gravine_browser_iframe').onload = function () {
$(".pageloader").removeClass("showloader");
var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".iframeClose");
$(backtohomefromiframe).click(function () {
$("#gravine_browser_iframe").html("");
$('#gravine_browser').modal("close");
$("iframe[name=gravine_browser]").attr("src", "");
});
};

}

$(document).on("click", "#SendJobButton", function () {
    var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");
    $scope.ListingCategoryID = ListingCategoryID;
var ListingID = $(this).attr("listingid");
var listingtitle = $(this).attr("listingtitle");
var ResponseButtonID = "20";
var ResponseStatusID = "1";
var ResponsebyListingID = "0";
var ResponseByResponseStatusID = "0";
var ResponseText = "";

if (ListingCategoryID == "2") {
ResponseButtonID = "22";
ResponseStatusID = "9";
}
else if (ListingCategoryID == "9") {
ResponseButtonID = "23";
ResponseStatusID = $("#StatusCategory option:selected").val();
ResponsebyListingID = $("#ResponsebyListingID option:selected").val();
ResponseByResponseStatusID = ResponseStatusID;
ResponseStatusID = "0";
}
else if (ListingCategoryID == "7") {
ResponseButtonID = "1";
ResponseStatusID = "25";
ResponseByResponseStatusID = "0";
ResponseText = $("#ResponseTextListing").val();
}
var Starred = "0";
var LabelID = "1";

var ResponseName = $("#SaveResPonseName").val();
var ResponseEmail = $("#SaveResponseEmail").val();
var ResponseMobile = $("#SaveResponseNumber").val();
var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
if (ListingID == "" || ListingID == null || ListingID == undefined) {
alert("Some Thing Wrong");
return;
}
else {
    $scope.ListingID = ListingID;
$.ajax({

url: "/workplace/SaveUserResponse",
data: {
ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: ResponsebyListingID, ResponseButtonID: ResponseButtonID,
ResponseStatusID: ResponseStatusID, ResponseByResponseStatusID: ResponseByResponseStatusID, Starred: Starred, LabelID: LabelID, ResponseText: ResponseText,
ResponseName: ResponseName, ResponseEmail: ResponseEmail, ResponseMobile: ResponseMobile
},
    success: function (Response) {
if (ListingCategoryID == "1") {
    //M.toast({ html: "Job Applied" }, 1000);
    $("#Request_popup").modal("open");
UploadResumes(ListingID, Response);
}
else if (ListingCategoryID == "2") {
    $("#Request_popup").modal("open");
//M.toast({ html: "Offer Applied" }, 1000);
}
else if (ListingCategoryID == "9") {
    $("#Request_popup").modal("open");
//M.toast({ html: "Interest Sent" }, 1000);
}
else if (ListingCategoryID == "7") {
    $("#Request_popup").modal("open");
    SendNoti(ListingID, ResponseByFeedChannelID, ResponseName, Response, listingtitle);
}
$("#jobsinglepageapply").modal("close");
}
});
}

});
    $scope.ViewSinglePage = function(){
        if ($scope.ListingCategoryID == "7") {            
            $("#gravine_browser").modal("open");
            $("iframe[name=gravine_browser]").attr("src", "/workplace/RealState?ListingID=" + $scope.ListingID + "&From=Share&ListingCategoryID=7");
            $("body").css("overflow", "hidden");
            document.getElementById('gravine_browser_iframe').onload = function () {
                var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".SinglePropertyPageBack");
                $(backtohomefromiframe).click(function () {
                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                    $("iframe[name=gravine_browser]").attr("src", "");
                });
            };
        }
    }
$(document).on("change", "#UploadResumes", function () {
    resizePhotos(this).then((response) => {
        fileUpload = $("#UploadResumes").get(0);
        var files = fileUpload.files;
        var fileData = new FormData();
        for (var i = 0; i < files.length; i++) {

            $("#SelectedFileName").html(files[i].name);
        }
    });
});

function UploadResumes(ListingID, ResponseID) {
if (window.FormData !== undefined) {

fileUpload = $("#UploadResumes").get(0);
var files = fileUpload.files;
var fileData = new FormData();

var DocumentName = "Resume";
for (var i = 0; i < files.length; i++) {
sessionStorage.setItem("Name", files[i].name);
sessionStorage.setItem("File", files[i]);
fileData.append(files[i].name, files[i]);
fileData.append("ListingID", ListingID);
fileData.append("ResponseID", ResponseID);
fileData.append("DocumentName", DocumentName);
}
$.ajax({
cache: false,
type: "POST",
url: '/workplace/UploadResumes',
data: fileData,
processData: false,
contentType: false,
complete: function (response) {

}
});
}
}
function GetListingFeedChannel(ListingID) {
var result = "";
$.ajax({
type: "GET",
url: "/workplace/GetListingDetails",
data: { ListingID: ListingID },
async: false,
success: function (response) {
result = response.ContactFeedChannelID;
}
});
return result;
}
function SendNoti(ListingID, ResponseByFeedChannelID, ResponseName, Response, PropertyTitle) {
var ListingByFeedChannelID = GetListingFeedChannel(ListingID);
var Title = $("#user_name").val();
var Photo = $("#user_image").val();
var FeedChannel_Detail = GetUserName(ListingByFeedChannelID);
var FeedChannel_Name = FeedChannel_Detail.full_name;
var FeedChannel_email = FeedChannel_Detail.email;
var Profile_Pic = FeedChannel_Detail.Profile_Pic;
var AlertType = "CallMessage";
var Message = "You have received a message from " + ResponseName + " for the following listing!~" + ListingID + "~" + AlertType + "~" + ResponseByFeedChannelID + "~" + Response;

var UserFeedChannelID = $("#user_FeedChannelID").val();
SendMessageNotification(UserFeedChannelID, ListingByFeedChannelID, Message, "Oxy_Homes", "0", "0", Photo, FeedChannel_Name);

var ContactID = FeedChannel_Detail.ContactID;
var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
$("#SendMessage").attr("sendToFeedChannelID", ListingByFeedChannelID);
$("#SendMessage").attr("sendToFeedChannelGroupID", ContactID);
$("#SendMessage").attr("participanttypeid", ParticipantTypeID);

var MessageEmail = ResponseName + ", message for your property" + " " + PropertyTitle; 
SendgrapevineEmail(FeedChannel_email, FeedChannel_Name, ListingID, ResponseByFeedChannelID, MessageEmail, "CallMessage");
NotificationListing(ResponseByFeedChannelID, ListingID, "CallMessage", MessageEmail);
}

function SendgrapevineEmail(email, Name, ListingID, ResponseByFeedChannelID, Message, From) {
$.ajax({
type: "GET",
url: "/workplace/SendEmailListingRealState",
data: { Email: email, Name: Name, ListingID: ListingID, Message: Message, ResponseByFeedChannelID: ResponseByFeedChannelID, From: From, EmailType:"Homes Advertiser" },
async: false,
success: function (response) {
}
});
}
function NotificationListing(ResponseByFeedChannelID, ListingID, From, Message) {
$http.get("/workplace/ListingIDResponsesRealState?ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingID=" + ListingID + "&ListingCategoryID=7").then(function mySuccess(response) {
$scope.SinglePageDetailsNoti = response.data;
SinglePageApplyMessage(From, Message);
});
}
function SinglePageApplyMessage(From, Message) {
var Data = $scope.SinglePageDetailsNoti[0];
$("#TextMessage").val('<div>' + Message + '</div>' +
'<div class="brds5px white mb10px black-text relative">' +
'<a href="https://www.grapevine.work/workplace/RealState?ListingID=' + Data.ListingID + '&From=' + From + '" class="wh100 absolute-im waves-effect topleft0px modal-trigger waves-effect" ></a>' +
'<section class="d-flex aligntop padding5px">' +
'<img ng-src="' + Data.ResponseByProfilePic + '" class="box80px blue lighten-6mw80px coversize brds5px mr10px">' +
'<div class="fg1">' +
'<div class="d-flex alignv">' +
'<div class="black-text f17px text_ellipse1lines bold fg1 text_ellipse1lines ng-binding">' + Data.RespponseName + '</div>' +
'</div>' +
'<div class="grey-text text-darken-4 f13px text_ellipse1linestext_ellipse3lines">' +
'<span class="">' + Data.gender + '<span > ,' + Data.age + '</span>' +
'</span>' +
'<span class="mlr5px" >|</span>' +
'<span class="" >' + Data.Locality + '</span>' +
'<span class="" >' + Data.City + '</span>' +
'</div>' +
'<a href="#!" class="grey-text waves-effect text-darken-2 f13px text_ellipse1lines text_ellipse3lines d-flex alignv">' +
'<div class="relative mr10px "><i class="fa fa-user mr10px center-align f14px mt5"></i><i class="fa fa-plus absolute bottomright0px f10px"></i></div>' +
'<span class="ng-binding">' + Data.Followers + ' Follower</span>' +
'</a>' +
'<a href="#!" class="grey-text waves-effect text-darken-2 f13px text_ellipse1lines text_ellipse3lines d-flex alignv">' +
'<div class="relative mr10px "><i class="fa fa-user mr10px center-align f14px mt5"></i><i class="fa fa-check absolute bottomright0px f10px"></i></div>' +
'<span class="ng-binding">' + Data.Following + ' following</span>' +
'</a>' +
'</div>' +
'</section>' +
'<section>' +
'<div class=" f14px d-flex aligntoppaddinglr5px mb5px" >' +
'<i class="fa fa-money mr5px center-align f14px mw20px mt5 blue-text text-oxy"></i>' +
'<div class=" ">' + Data.AnnualIncomeCurrency + '' + Data.AnnualIncome + '/' + Data.IncomePeriod + '' +
'</div>' +
'</div>' +
'<div class="mb5px z101 relative" tg_on_off="">' +
'<a class=" f14px d-flex aligntop fc_inherit waves-effect paddinglr5px tg_on_off" href="#!">' +
'<i class="fa fa-inr mr5px center-align f14px mw20px mt5 blue-text text-oxy"></i>' +
'<div class="fg1">Financial Bid</div><span class="ml5px orange-text"></span>' +
'<span class="ml5px orange-text" ></span>' +
'<i class="material-icons blue-text text-oxy on_drp_switch">expand_more</i>' +
'</a>' +
'<div class="upwardeffect grey lighten-5 off_switch paddinglr10px">' +
'<div class="d-flex alignv padding5pxtb f15px">' +
'<div class="fg1">Land Amount</div>' +
'<span class="ml5px">' + Data.FormattedResponseText.split("~")[0] + '</span>' +
'</div>' +
'<div class="d-flex alignv padding5pxtb f15px">' +
'<div class="fg1">Construction Amount</div>' +
'<span class="ml5px">' + Data.FormattedResponseText.split("~")[1] + '</span>' +
'</div><div class="d-flex alignv padding5pxtb bold bordertop1pxed f15px">' +
'<div class="fg1">Total Amount</div>' +
'<span class="ml5px">' + Data.FormattedResponseTextSum + '</span>' +
'</div>' +
'</div>' +
'</div>' +
'<div class=" f14px d-flex aligntoppaddinglr5px mb5px">' +
'<i class="fa fa-thumb-tack center-align mr5px f14px mw20px mt5 blue-text text-oxy"></i>' +
'<a href="#LogStatus" class="modal-trigger orange-text waves-effect fg1 bold4 whitespace_nowrap f13px GetResponseLog " ListingID="{{x.ListingID}}" ResponseID="{{x.ResponseID}}"><span class="underline">' + Data.ResponseStatus + '</span><span class="mlr5px">|</span>' + Data.StatusUpdateDateTime + '</a>' +
'</div>' +
'</section>' +
'</div>');
PostFeedMessage("SendMessage");
}

function PostFeedMessage(SendType, userPlace, userLocalityID, userLatitude, userLongitude) {
var TextMessage = $("#TextMessage").val();

var FeedID = $("#TextMessage").parent().find(".s_r_msgbox").attr("FeedID");
var User_FeedChannelID = $("#user_FeedChannelID").val();
var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
var CustomListID = $("#SendMessage").attr("sendToCustomListID");
var FeedChannelGroupID = $("#SendMessage").attr("sendToFeedChannelGroupID");
var pubnubchannel = "";
var FeedVisibilityID = "4";

if (CustomListID != undefined) {
FeedChannelID = "0";
FeedChannelGroupID = "0";
FeedVisibilityID = "8";
pubnubchannel = CustomListID;
}
else {
var i_can_msg = user_CanMessage(FeedChannelID);

if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
}
else {
pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
}

}

var FeedObjectTypeID = "1";
var FeedObjectFilePath = "";
var FeedByID = "1";

var ApplicationFeedEventType_ID = "1";
var Target_ID = "1";
var BOTID = "0";
var FeedByContactid = "";
var Type = "MeesageFeed";
var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
if (ParticipantTypeID == undefined) {
ParticipantTypeID = "0";
}
if ((ParticipantTypeID != "1" && ParticipantTypeID != "0") && CustomListID == undefined) {
pubnubchannel = FeedChannelID;
}
var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
if (TextMessage != "") {
if (FeedID != undefined && FeedID != null && FeedID != "") {
var ReplyPrivate = $("#TextMessage").parent().find(".s_r_msgbox").attr("ReplyPrivate");
var feedbyfeedchannelid = "";
var VisibilityID = "4";
if (ReplyPrivate != undefined) {
feedbyfeedchannelid = $(".chat_mymsg[FeedID='" + FeedID + "']").attr("feedbyfeedchannelid");
VisibilityID = "6";
feedbyfeedchannelid = User_FeedChannelID + "," + feedbyfeedchannelid;
}
if (CustomListID == undefined || CustomListID == "" || CustomListID == "0") {
TextMessage = TextMessage + "~Reply";

}
TextMessage = TextMessage.replace("~Reply", "");
Insert_Crm_Feed_Share(FeedID, FeedChannelID, TextMessage, VisibilityID, feedbyfeedchannelid);
$(".msgeditheader").css("display", "none");
$(".userchatheader").css("display", "flex");
}
else {
if (TextMessage.match(/^http([s]?):\/\/.*/)) {
FeedObjectTypeID = "15";
}
FeedID = get_sequence_FeedID(1); 
crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", CustomListID, FeedID, "1");
}
$("#TextMessage").val("");
$(".s_r_replybox").remove();
}
$("#SendMessage").removeClass("disabled");
    }
    $scope.UDF_DateRange = function () {
        var SearchType = $scope.main_model.Selected_dateType;
        var MinDate = $scope.main_model.Selected_MinDate;
        var MaxDate = $scope.main_model.Selected_MaxDate;
        var Count = $scope.main_model.Selected_Count;

        $http.get("/OxyzenCRM/UDF_DateRange?SearchType=" + SearchType + "&MinDate=" + MinDate + "&MaxDate=" + MaxDate + "&Count=" + Count).then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result[0]);
            if (obj.length > 0) {
                $scope.main_model.crm_FromDate = obj[0].fromdate;
                $scope.main_model.crm_ToDate = obj[0].todate;
                $scope.main_model.crm_FromDate_Formatted = obj[0].formattedfromdate;
                $scope.main_model.crm_ToDate_Formatted = obj[0].formattedtodate;
                
            }
        });
    }

    //ode_get_date_periods();
    function ode_get_date_periods() {
        $http.get("/OxyzenCRM/ode_get_date_periods").then(function mySuccess(response) {
            var obj = $.parseJSON(response.data.ActionResult.result[0]);
            $scope.crm_DatePeriods = obj;
        });
    }
    $scope.main_model.Selected_Date_Type = "Today";
    $scope.main_model.Selected_dateType = "Today";
    $scope.main_model.Selected_MinDate = "";
    $scope.main_model.Selected_MaxDate = "";
    $scope.main_model.Selected_Count = 0;
    //$scope.UDF_DateRange();
    $scope.Select_Date_Range = function () {
        $scope.main_model.Selected_Date_Type = this.x.daterange;
        $scope.main_model.Selected_dateType = this.x.daterangeparam;
        $scope.main_model.Selected_MinDate = "";
        $scope.main_model.Selected_MaxDate = "";
        $scope.main_model.Selected_Count = 0;
        $scope.UDF_DateRange();
    }
    $scope.add_sub_dates = function (val) {
        $scope.main_model.Selected_Count = $scope.main_model.Selected_Count + val;
        $scope.UDF_DateRange();
    }

    $(document).on("click", ".JobsListingPop", function () {
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/Listings");
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find(".BackToHome");
            $(".pageloader").removeClass("showloader");
            $(backtohomefromiframe).click(function () {
                var SavePost = $(backtohomefromiframe).attr("SavePost");
                if (!SavePost) {
                    $("body").css("overflow", "scroll");
                    $("#gravine_browser_iframe").html("");
                    $(".pageloader").removeClass("showloader");
                    $('#gravine_browser').modal("close");
                    $("iframe[name=gravine_browser]").attr("src", "");
                }
            });
        };
    });
    

    $(document).on("click", ".BindReportReason", function () {        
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
                $("#ReportFeedNext").modal("close");
                $("#ReportFeed").modal("close");
            }
        });
    }

    $scope.GetDesktopViewStatus = function (FeedChannelID) {
        if (FeedChannelID == "0") {
            
            $rootScope.crm_get_Feed_Stories("1", "1", "0", "1", "0", "20", 0, 0);
        }
        var self_stories = "0";
        if ($scope.LoginInfo.loginInfo[0].FeedChannelID == FeedChannelID) {
            self_stories = "1";
        }

        $scope.crm_get_Feed_Stories(self_stories, "1", "0", "1", FeedChannelID, "20", "0", "0");
    }



    $scope.ShowMemberForGroupInvites = function (GroupId) {
        $scope.GroupIdForSendInvites = GroupId
        GetMyFriends(GroupId);
    }

    $scope.SendGroupInvites = function (event) {
        var obj = this.x;
        var ContactID = obj.FeedChannelParticipantGroupID;
        var FeedChannelID = $scope.GroupIdForSendInvites;
        var UserFeedChannelID = obj.FriendFeedChannelID;
        $http.get("/workplace/InsertInvitations?ToApplicantID=" + ContactID + "&FeedChannelID=" + FeedChannelID + "&UserFeedChannelID=" + UserFeedChannelID).then(function mySuccess(response) {
            event.target.disabled = true;
            GetMyFriends(FeedChannelID);
        });
    }
});

function GetTodayDate() {
var tdate = new Date();
var dd = tdate.getDate(); //yields day
var MM = tdate.getMonth(); //yields month
var yyyy = tdate.getFullYear(); //yields year
var currentDate = yyyy + "-" + (MM + 1) + "-" + dd;
return currentDate;
}
function NewContact(AplID) {
NewUserContactID = AplID;
}
    function goAwayPopup() {
        if ($(".modal[opened='yes']").length > 0) {
            $("iframe[name='newslivetv']").removeAttr("src");
            $("video[name='newslivetv']").removeAttr("src");
            $(".modal[opened='yes']").each(function (i) {
                if ($(".modal[opened='yes']").length - 1 == i) {
                    $(this).modal("close");
                }
            });
        }

        else {
            window.location.href = "intent://CloseApp#Intent;scheme=http;";
        }
    }


