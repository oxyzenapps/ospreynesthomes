var Is_pageLoaded = false;
function pageLoaded() {
    Is_pageLoaded = true;
}
var app = angular.module("main", ['angular.filter']).config([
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
 
app.controller("mainPage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    $scope.LogUserDetail = { ContactID: "", AgencyID: "", DevelperID: "", EntityFeedChannelID: "", LoginFeedChannelID: "" };
    function LoginUserDetails() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetLoginUserDetail",
            data: {},
            async: false,
            success: function (response) {
                //ContactID: "APL-5"
                //EntityID: "IND-MUM-00002"
                //EntityTypeID: "2"
                $scope.LoginInfo = response._ListLoginInfo[0];

                $("#user_FeedChannelID").val($scope.LoginInfo.FeedChannelID);
                $("#Latitude").val($scope.LoginInfo.Latitude);
                $("#Longitude").val($scope.LoginInfo.Longitude);
                $("#user_address").val($scope.LoginInfo.Address);
                $("#user_name").val($scope.LoginInfo.name);
                $("#user_image").val($scope.LoginInfo.image);
                $("#User_DeviceID").val($scope.LoginInfo.DeviceID);
                $("#user_mobile").val($scope.LoginInfo.mobile);
                $("#user_email").val($scope.LoginInfo.email);
                $("#User_gender").val($scope.LoginInfo.gender);
                $("#GoogleApiKey").val($scope.LoginInfo.GoogleApiKey);

                $scope.LogUserDetail.ContactID = response.ContactID;
                $scope.LogUserDetail.EntityFeedChannelID = response.EntityFeedChannelID;
                $scope.LogUserDetail.LoginFeedChannelID = response.LoginFeedChannelID;
                $("#user_FeedChannelID").val($scope.LogUserDetail.LoginFeedChannelID);
                if (response.EntityTypeID == "2") {
                    $scope.LogUserDetail.AgencyID = response.EntityID;
                }
                else if (response.EntityTypeID == "1") {
                    $scope.LogUserDetail.DevelperID = response.EntityID;
                }
                if (response._ListLoginInfo.length > 0 && (response._ListLoginInfo[0].email == "" || response._ListLoginInfo[0].name.trim() == "" || response._ListLoginInfo[0].image == "")) {
                    window.location.href = "https://www.grapevine.work/workplace/GrapevineLogin";

                }
                //setInterval(function () {
                //    UpdateCurrentTime();
                //}, 5000)
           
                //window.location.href = "intent://UpdateContactInPreference&ContactID=" + $scope.LogUserDetail.ContactID + "#Intent;scheme=http;";
            }
        })
    }

    function UpdateCurrentTime() {
       
        //setTimeout(function run() {
            var FeedChannelID = $scope.LogUserDetail.LoginFeedChannelID;
            $.ajax({
                type: "GET",
                url: "/workplace/insert_temp_enquire",
                data: { FeedChannelID: FeedChannelID },
                async: false,
                success: function () {

                }
            });
        //    setTimeout(run, 5000);
        //},5000)
        
    }
    //localStorage.clear();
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
   

    function LoadChat_Message_Partial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetMessagePartial",
            //async: false,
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
    
    function GroupTabPopUps() {

        $.ajax({
            type: "GET",
            url: "/PartialPage/GroupTabPopUps",
            data: {},
            //async: false,
            success: function (response) {
                response = $compile(response)($scope);
                $("#launch_page").append(response);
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
                    basicModal($("#NearByPlacePopup").find(".modal"));
                }, 500);
            }
        });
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
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        var GoogleApiKey = $("#GoogleApiKey").val();
        script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000&callback=initialize";
        script.type = "text/javascript";
        document.getElementsByTagName("head")[0].appendChild(script);
    }
    setTimeout(function run() {
        if (Is_pageLoaded) {
         
            //alert('page is fully loaded');
            LoginUserDetails();
            loadGoogleChartsAPI();
            
            AllChannelsPartial();
            NearByPlacePopup();
            LoadChat_Message_Partial();
            GroupTabPopUps();
            FeedPopUps();

            ReturnPartial("_ManageSocialMedia");
            setTimeout(function () {
                basicModal($("#launch_page").find(".modal"));
            }, 2000);
        }
        else {
            setTimeout(run, 100);
        }
    }, 100);
    var IsFeedPopupLoaded = false;
    function FeedPopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/FeedPopUps",
            data: {},
            success: function (response) {
                response = $compile(response)($scope);
                $("#FeedPopupsDiv").append(response);
                var Length = $("#FeedPopupsDiv").find(".modal").length;
                $("#FeedPopupsDiv").find(".modal").each(function (i) {
                    //$(this).modal();
                    basicModal($(this));
                    if (i == Length - 1) {
                        IsFeedPopupLoaded = true;
                    }
                });
                
                //DomFn();
            }
        });
    }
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

    $scope.SaveSocialMediaGroup = function (ActionType) {

        var GroupID = "0";
        var GroupName = "";
        var GroupDesc = "";
        if (ActionType == "Insert") {
            GroupName = $scope.group_model.groupname;
            GroupDesc = $scope.group_model.group_description;
        }
        else if (ActionType == "Delete") {
            GroupID = this.x.groupid;
        }

        var FeedChannelID = $("#user_FeedChannelID").val();
        insert_update_crm_social_media_groups(ActionType, GroupID, GroupName, GroupDesc,
            FeedChannelID);
        $scope.group_mode = {};

    }

    function insert_update_crm_social_media_groups(ActionType, GroupID, GroupName, GroupDesc,
        FeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/insert_update_crm_social_media_groups",
            data: {
                ActionType: ActionType, GroupID: GroupID, GroupName: GroupName, GroupDesc: GroupDesc, FeedChannelID: FeedChannelID
            },
            async: false,
            success: function (response) {
                if (ActionType == "Insert" || ActionType == "Delete") {
                    if (ActionType == "Insert") {
                        var GroupID = $.parseJSON(response.ActionResult.result[0])[0].groupid;
                        $.each($scope.UserMediaList, function (i) {
                            if ($scope.UserMediaList[i].status) {
                                var Social_Media_Connection_ID = "0";
                                var Social_Media_ID = $scope.UserMediaList[i].social_media_id;
                                crm_social_media_group_connections("Insert", Social_Media_Connection_ID, Social_Media_ID, GroupID, FeedChannelID);
                                $scope.UserMediaList[i].status = false;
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

    function crm_social_media_group_connections(ActionType, Social_Media_Connection_ID, Social_Media_ID, GroupID, FeedChannelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/insert_update_crm_social_media_group_connections",
            data: {
                ActionType: ActionType, Social_Media_Connection_ID: Social_Media_Connection_ID, Social_Media_ID: Social_Media_ID,
                GroupID: GroupID, FeedChannelID: FeedChannelID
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
    $(document).on("click", ".gotofeedsgroup", function (e) {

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
        if (MessageType == "SinglePage" || MessageType == "Messages") {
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
            $('#gravine_browser').modal("open");

            $("iframe[name=gravine_browser]").attr("src", "/workplace/Post_Feed?FeedChannelID=" + $("#user_FeedChannelID").val() + "&friendname=" + full_name + "&Page=" + pagetype + "&ContactID=" + Applicant_ID + "&backpage=" + window.location.href.replace("?ParticipantTypeID=" + ParticipantTypeID, "").replace(/&/g, "!") + "&ParticipantTypeID=" + ParticipatTypeID);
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
                    if (SavePost == undefined) {
                        $('#gravine_browser').modal("close");
                        $("body").css("overflow", "scroll");
                        $("#gravine_browser_iframe").html("");
                        $(".pageloader").removeClass("showloader");
                    }
                });
                $(Post_Feed).click(function () {
                    $(".pageloader").addClass("showloader");
                    setTimeout(function () {
                        $('#gravine_browser').modal("close");
                        $("body").css("overflow", "scroll");

                        $("iframe[name=gravine_browser]").contents().find(".pageloader").removeClass("showloader");
                        GetAllFeedsSearch("", "");
                        $(".pageloader").removeClass("showloader");

                    }, 5000);

                });
            };
        }
        if (checkin == "checkin") {

            window.location.href = "/workplace/Post_Feed?FeedChannelID=" + $("#user_FeedChannelID").val() + "&Page=" + pagetype + "&type=checkin&ContactID=" + Applicant_ID + "&backpage=" + window.location.href.replace("?ParticipantTypeID=" + ParticipantTypeID, "").replace(/&/g, "!") + "&ParticipantTypeID=" + ParticipatTypeID;
        }
        else if (buttonname == "Messages") {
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

            OpenSinglePageUser(FeedChannelID);
        }
        var ParticipantDescription = $(this).attr("ParticipantDescription");
        if (ParticipantDescription == "People") {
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
       // e.stopImmediatePropagation();


    });
    function OpenSinglePageUser(FeedChannelID) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $('#gravine_browser').modal("open");
        $("iframe[name=gravine_browser]").attr("src", "/workplace/SinglePageUser?FeedChannelID=" + FeedChannelID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&UrlType=SinglePageUser&UploadImage=True&backpage=" + window.location.href);
        $("body").css("overflow", "hidden");
        document.getElementById('gravine_browser_iframe').onload = function () {
            $(".pageloader").removeClass("showloader");
            $("iframe[name=gravine_browser]").contents().find("#discardpostingpostfromback").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").show();
            $("iframe[name=gravine_browser]").contents().find("#backtohome").attr("from", "iframe");
            var backtohomefromiframe = $("iframe[name=gravine_browser]").contents().find("#gobackPageIframe");
            $(backtohomefromiframe).click(function () {
                $("body").css("overflow", "scroll");
                $("#gravine_browser_iframe").html("");
                $(".pageloader").removeClass("showloader");
                $('#gravine_browser').modal("close");
                $("iframe[name=gravine_browser]").attr("src", "");
            });
        };
    }
    $(document).on("click", ".GetAllGroups", function (e) {
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        var ButtonName = $(this).attr("ButtonName");
        var feedtypeid = $(this).attr("feedtypeid");
        var objecttypeid = $(this).attr("objecttypeid");
        if (!$(this).hasClass("active")) {
            $(".GetAllGroups").removeClass("active");
            $(this).addClass("active");
            $(".pageloader").addClass("showloader");

            $("#AllChannels_Popup").attr("ParticipantTypeID", ParticipantTypeID);
            $("#AllChannels_Popup").attr("feedtypeid", feedtypeid);
            $("#AllChannels_Popup").attr("objecttypeid", objecttypeid);
            $("#AllChannels_Popup").attr("ButtonName", ButtonName);
            

            RefreshFeedChannels("1", "20");
        }

    });
    $(document).on("keyup", ".SearchChatFeedChannels", function () {
        var value = $(this).val().trim();
        if (value.length > 3 || value == "") {
            RefreshFeedChannels("1", "20", "keyup");
        }
    })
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
    function Get_Default_Company() {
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

    function Get_All_Company() {

        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/GetAllEntities",
            data: {},
            async: false,
            success: function (response) {
                $(".AllBussiness").html(" ");
                $.each(response, function (i) {
                    $(".AllBussiness").append("<div class='d-flex alignv paddingtb10px borderbottom1pxed modal-close SelectBussines' EntityFeedChannelID='" + response[i].EntityFeedChannelID + "'>"
                        + "<img src='" + response[i].EntityLogo + "'  height='30' width='30' class='mr10px circle coverszie'>"
                        + "<p class='f15px'>" + response[i].EntityName + "</p>"
                        + "</div>");

                })

            }
        });

    }
    $(document).on("click", ".SelectBussines", function (e) {
        var EntityFeedChannelID = $(this).attr("entityfeedchannelid");
        $.ajax({
            type: "GET",
            url: "/workplace/SetEntityType",
            data: { EntityFeedChannelID: EntityFeedChannelID },
            async: false,
            success: function (response) {

            }
        });
    });

    $(document).on("click", ".GetSortItems", function () {
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        var GroupList = $(this).attr("GroupList");
        $("#SortItems").attr("ParticipantTypeID", ParticipantTypeID);
        $("#SortItems").attr("GroupList", GroupList);
        $("#SortItems").modal("open");
    });
    $(document).on("change", ".sortby", function () {
        $(".sortby").prop("checked", false);
        $(".sortby").removeAttr("checked");
        $(this).prop("checked", true);
        var ParticipantTypeID = $("#SortItems").attr("ParticipantTypeID");
        if (ParticipantTypeID == undefined) {
            ParticipantTypeID = "0";
        }
        //var ContactID = $("#customer_applicant").val();
        //var EntityTypeID = $("#EntityTypeID").val();
        //var EntityID = $("#EntityID").val();
        var SortBy = $(this).attr("SortType");
        var GroupList = $(this).attr("GroupList");

        var ButtonName = $("#AllChannels_Popup").attr("ButtonName");
        $(".GetSortItems").find(".fg1").text(SortBy);
        var FeedTypeID = "0";
        if (ParticipantTypeID == "0") {
            FeedTypeID = "1";
        }
        $("#AllChannels_Popup").attr("feedtypeid", FeedTypeID);
        RefreshFeedChannels("1", "20");

    });
    $(document).on("click", ".GetAllCallLogs", function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        GetCallLogs(FeedChannelID);
    });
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
    $(document).on("click", ".CreateNewGroup", function () {
        $("#CreateUserGroup").attr("FromMessage", "FromMessage");
    });
    $(document).on("click", ".GetAllBroadCastList", function (e) {
        GetAllCustomListRec("0");
        SearchFriendsPartial("", "0", "1");
        e.stopImmediatePropagation();
    });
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

    function GetAllCustomListRec(CustomListID) {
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
    
    $(document).on("click", ".GetFriendsForInvite", function (e) {
       
        var href = $(this).attr("href");
        if (href == "#create_grapvinepages") {
            window.location.href = "/Grapevine/CreateGrapevinePage.html?backpage=" + window.location.href.replace(/&/g, "!");
        }
        //e.stopImmediatePropagation();
    });

    $(document).on("click", ".PostFloat_Participant,.PostFloat_Participant_plus", function (e) {
        var participanttypeid = $("#AllChannels_Popup").attr("ParticipantTypeID");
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
            var SenderName = $scope.LoginInfo.name;
            var url = SenderName + " has invited you to join Grapevine, please click on link below. http://play.google.com/store/apps/details?id=com.oxyzenhomes.grapevine";
            url = "intent://ShareToAnother&" + url + "#Intent;scheme=https";
            $(".ShareInvitationLink").attr("href", url);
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

    function GetAllChatParticipants(SearchString, FeedChannelParticipantTypeID, PageNo, PageSize, btnType) {

        $("#teammessageslist").attr("btnType", btnType);

        $http.get("/workplace/GetAllChatParticipants?SearchString=" + SearchString + "&FeedChannelParticipantTypeID=" + FeedChannelParticipantTypeID + "&WhereOneCanPostOnly=1&PageNo=" + PageNo + "&PageSize=" + PageSize + "&SortOption=2").then(function mySuccess(response) {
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
            }, 300)

        });
    }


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
                            Place = Place[0].trim() + ", " + place[1].trim();
                        }
                        else if (Place.length == 3) {
                            Place = Place[0].trim() + ", " + place[1].trim() + ", " + place[2].trim();
                        }
                        else if (Place.length > 3) {
                            Place = Place[0].trim() + ", " + place[1].trim() + ", " + place[2].trim() + ", " + place[3].trim();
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
                            $(".PostFloat_Participant").hide();
                            GetAllMessages(FeedChannelID, "0", "1", "", "0");
                            $("#teammessages").modal("open");
                            ChatMessageChannel = pubnubchannel;
                            var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
                            //if (isBlocked == 0) {
                            //    getOnlineStatus(pubnubchannel, FeedChannelID);
                            //}
                            //pubnub.subscribe({ channels: [pubnubchannel], withPresence: false });

                        }

                    }

                }
            });
        }
    }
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
    $(document).on("change", ".picked_color .SolidColor", function () {

        $(".SolidColor").prop("checked", false);
    });
    $(document).on("click", ".SetSolidColor", function (e) {
        var ColorCode;
        if (!$(".SolidColor:checked").length == 0) {
            ColorCode = $(".SolidColor:checked").attr("data-color");
        }
        else {
            ColorCode = $(".picked_color .SolidColor").val();
        }
        $("#teammessages").css("background", ColorCode);
        var FeedChannelID = $("#user_FeedChannelID").val();
        SetWallpaper(FeedChannelID, "3", "", ColorCode.trim(), "0");
        GetChatBackground(FeedChannelID);
        e.stopImmediatePropagation();
    });
   
    function formatBytes(bytes, decimals) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
    $(document).on("change", "#UpdateWallpaper", function () {
        var path = [];
        var name = [];
        var FeedChannelID = $("#user_FeedChannelID").val();
        for (var i = 0; i < $(this).get(0).files.length; ++i) {
            name.push($(this).get(0).files[i].name);
            path.push(URL.createObjectURL(event.target.files[i]));
            $("#teammessages").attr("background-img", path[i]);
            $("#teammessages").css("background", "url('" + path[i] + "')");
        }
        fileUpload = $("#UpdateWallpaper").get(0);


        var files = fileUpload.files;
        var fileData = new FormData();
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
            url: '/workplace/SendFileToFTP?FolderPath=Wallpaper/' + FeedChannelID,
            data: fileData,
            async: false,
            processData: false,
            contentType: false,
            complete: function (response) {
                response = JSON.parse(response.responseText);
                $.each(response, function (i) {
                    var url = response[i].FileUrl;
                    var ImageFileLength = response[i].ImageFileLength;
                    var FeedObjectTypeID = response[i].FeedObjectTypeID;
                    SetWallpaper(FeedChannelID, "1", url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", "0");

                })


            }
        })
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

    function GetAllStarredMessage(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, Starred, LabelID) {
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllStarredMessages",
            data: { FeedChannelID: FeedChannelID, SearchID: SearchID, PageNo: PageNo, SearchString: SearchString, CustomFriendListID: CustomFriendListID, FeedID: FeedID, Starred: Starred, LabelID: LabelID },
            async: false,
            success: function (response) {
                if (Starred == "1") {
                    $("#AllStarredMessages").html(response);
                }
                else if (LabelID != "0" && LabelID != "") {
                    $("#AllLabelledMessages").html(response);
                }

            }
        })
    }
    function GetAllFeedLabels(LabelGroupID, FeedChannelID, FeedTypeiD, LoginFeedChannelID) {
        $http.get("/workplace/GetAllFeedLabels?LabelGroupID=" + LabelGroupID + "&LoginFeedChannelID=" + LoginFeedChannelID + "&FeedChannelID=" + FeedChannelID + "&FeedTypeiD=" + FeedTypeiD).then(function mySuccess(response) {
            $scope.AllFeedLabel = response.data;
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
    function crm_update_feed_coverPhoto_profilePic(FeedChannelID, CoverPhoto, ProfilePic) {

        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_coverPhoto_profilePic",
            data: { FeedChannelID: FeedChannelID, CoverPhoto: CoverPhoto, ProfilePic: ProfilePic},
            async: false,
            success: function (response) {
                $("#chat_image_show").modal("close");
            }
        })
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
    function RefreshFeedChannels(PageID, PageSize, type) {
        
        var ParticipantTypeID = $("#AllChannels_Popup").attr("ParticipantTypeID");
        var FeedTypeID = $("#AllChannels_Popup").attr("feedtypeid");
        var ObjectTypeID = $("#AllChannels_Popup").attr("objecttypeid");
        var ButtonName = $("#AllChannels_Popup").attr("ButtonName");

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
        GetHomePageGroups(ParticipantTypeID, FeedTypeID, ObjectTypeID, ButtonName, "0", PageID, PageSize);
    }

    $("#AllChannels_Popup").scroll(function () {

        var windowheight = $(this).height();
        var documentheight = $(this).find(".getlength").height();
        var scrolltop = $(this).scrollTop();
        var id = $(this).attr("id");
        var x = windowheight + scrolltop + 5;
        if (x == documentheight || x > documentheight) {
            $("body").addClass("bottomloader");
            var PageNo = "1";

            PageNo = $("#" + id).find(".gotofeedsgroup").last().attr("PageNo");

            PageNo = parseInt(PageNo) + 1;
            if (refreshsuggested == 0) {
                refreshsuggested = 1;
                RefreshFeedChannels(PageNo, "20");
            }
        }

    });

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
    function urlParam(name) {
        var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
        if (results == null) {
            return null;
        }
        else {
            return decodeURI(results[1]) || 0;
        }
    }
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
                RefreshFeedChannels(PageNo, "20");
            }

        }
    });
    $(document).on("keyup", "#filterchannel", function () {
        var SearchString = $(this).val();
     

        var ParticipantTypeID = $("#AllChannels_Popup").attr("ParticipantTypeID");
        var FeedTypeID = $("#AllChannels_Popup").attr("feedtypeid");
        var ObjectTypeID = $("#AllChannels_Popup").attr("objecttypeid");
        var ButtonName = $("#AllChannels_Popup").attr("ButtonName");

        if (!ParticipantTypeID) {
            ParticipantTypeID = "0";
        }
        GetHomePageGroups(ParticipantTypeID, FeedTypeID, ObjectTypeID, ButtonName, "0", "1", "20", SearchString);
    });
    $(document).on("click", ".RefreshAllgroups", function (e) {
        $("#filterchannel").val("");
        var ParticipantTypeID = $("#AllChannels_Popup").attr("ParticipantTypeID");
        var FeedTypeID = $("#AllChannels_Popup").attr("feedtypeid");
        var ObjectTypeID = $("#AllChannels_Popup").attr("objecttypeid");
        var ButtonName = $("#AllChannels_Popup").attr("ButtonName");
        $(this).children().addClass("fa-spin");
        GetHomePageGroups(ParticipantTypeID, FeedTypeID, ObjectTypeID, ButtonName, "0", "1", "20","");
        e.stopImmediatePropagation();
    });
    $(document).on("click", "#filterchannelclear", function (e) {
        $("#filterchannel").val("");
        var ParticipantTypeID = $("#AllChannels_Popup").attr("ParticipantTypeID");
        var FeedTypeID = $("#AllChannels_Popup").attr("feedtypeid");
        var ObjectTypeID = $("#AllChannels_Popup").attr("objecttypeid");
        var ButtonName = $("#AllChannels_Popup").attr("ButtonName");

        if (!ParticipantTypeID) {
            ParticipantTypeID = "0";
        }
        GetHomePageGroups(ParticipantTypeID, FeedTypeID, ObjectTypeID, ButtonName, "0", "1", "20","");
    });
    function GetHomePageGroups(ParticipantTypeID, FeedTypeID, ObjectTypeID, ButtonName, LabelID, PageID, PageSize, SearchString) {
        var ContactID = $scope.LogUserDetail.ContactID;
        var EntityTypeID = "";
        var EntityID = "";
        var SortBy = $("#SortItems").find(".sortby:checked").attr("SortType");

        var ParticipantType = ButtonName;

        var StarredFeed = "";
        var FeedLabelID = "";
        var SearchString = "";
        ParticipantType = "Your " + ButtonName;
        if (ButtonName == "Starred Messages") {
            StarredFeed = "1";
            FeedLabelID = "0";
        }
        else if (ButtonName == "Labelled Messages") {
            StarredFeed = "0";
            FeedLabelID = LabelID;
        }
        else if (ButtonName == "Messages" || ButtonName == "Groups" || ButtonName == "Work Teams" || ButtonName == "Pages") {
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

        if ($('#activities').is(':visible')) {
            SearchString = $('#activities').find("#filterchannel").val();
        }
        else {
            SearchString= $("#AllChannels_Popup").find("#filterchannel").val();
        }

        if (!SearchString) {
            SearchString = "";
        }

        GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, ParticipantTypeID, SortBy, "", SearchString, FeedTypeID, ObjectTypeID, ButtonName, StarredFeed, FeedLabelID, PageID, PageSize);

        $(".ParticipantTypes").html(ParticipantType);
        $(".GetSortItems[grouplist='GroupPopUp']").attr("ParticipantTypeID", ParticipantTypeID);
        $(".PostFloat_Participant").removeClass("d-none");

    }
    $rootScope.chat_refreshsuggested = 0;
    function GetAllGroupsAndPages(ContactID, EntityTypeID, EntityID, ParticipantTypeID, SortBy, GroupList, SearchString, FeedTypeID, ObjectTypeID, ButtonName, StarredFeed, FeedLabelID, PageID, PageSize) {
        if (ParticipantTypeID == "16")
        {
            ParticipantTypeID = "0";
        }
        if (PageID == undefined || PageID == "") {
            PageID = "1";
        }

        if (PageSize == undefined || PageSize == "") {
            PageSize = "20";
        }

        $http.get("/workplace/GetAllPrefrencesGroupList?ContactID=" + ContactID + "&EntityTypeID=" + EntityTypeID + "&EntityID=" + EntityID + "&ParticipantTypeID=" + ParticipantTypeID + "&SortBy=" + SortBy + "&SearchString=" + SearchString + "&FeedTypeID=" + FeedTypeID + "&ObjectTypeID=" + ObjectTypeID + "&StarredFeed=" + StarredFeed + "&FeedLabelID=" + FeedLabelID + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
            refreshsuggested = 0;
            $rootScope.chat_refreshsuggested = 0;
            var LabelledFrom = $(".StarredMessageChannel").attr("LabelledFrom");
            if (LabelledFrom == "Preferences" || LabelledFrom == undefined) {
                if (PageID == "1") {
                    $scope.GetAllGroupsAndPages = response.data;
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
                    $(".gotofeedsgroup").attr("MessageType", ButtonName)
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
                    //ShowOnlineUser();
                }
                else {
                    $(".ParticipantMessage").addClass("hide");
                    $(".AudioCallTouserChat").addClass("hide");
                    $(".VideoCallTouserChat").addClass("hide");
                }
            }, 1000)

        });
    }

    $(document).on('click', '.GetAllHisabKitabUserPre', function () {
        var LastUsedHissabKitaabEntityFeedChannelID = 0;
        var LastUsedHissabKitaabEntityFeedChannelID1 = 0;
        $.ajax({
            url: "/Home/Get_crm_feed_user_preferences",
            type: 'GET',
            data: {},
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    LastUsedHissabKitaabEntityFeedChannelID1 = response[0].LastUsedHissabKitaabEntityFeedChannelID
                    Check_Customer_Preference(LastUsedHissabKitaabEntityFeedChannelID1);
                }
                else {
                    LastUsedHissabKitaabEntityFeedChannelID1 = 0;
                    Check_Customer_Preference(LastUsedHissabKitaabEntityFeedChannelID1);
                }

            }
        });
    });
    function Check_Customer_Preference(LastUsedHissabKitaabEntityFeedChannelID1) {
        LastUsedHissabKitaabEntityFeedChannelID1 = parseInt(LastUsedHissabKitaabEntityFeedChannelID1);
        if (LastUsedHissabKitaabEntityFeedChannelID1 > 0) {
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
            //  window.location.href = "/Home/HisabKitab";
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
                success: function (response) {
                    // window.location.href = "/Home/HisabKitab";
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


})