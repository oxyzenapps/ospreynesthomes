
var Is_pageLoaded = false;
var chatMessageChannel = "";
var LocationSearch;
function pageLoaded() {
    Is_pageLoaded = true;
}
var onlinechatclass = "border4pxinherit text-lighten-2 z-depth-1 green-text";
var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var ChatMessageChannel = "";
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
Date.prototype.addDays = function (days) {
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
var Min_Price = "";
var Max_Price = "";
var app = angular.module("RentProperty", ['angular.filter']).config([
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
app.controller("RentPropertyPage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    var customer_applicant = $("#customer_applicant").val();
    var IsBrowser = false;
    var LoggedIn = 0;
    var SecondPartCount = 0;
    var PageScrollListing = 0;

    $scope.ProjVediosIndex = 0;

    var filterparameter = [];
    var parameter1 = [];
    var parameter2 = [];
    var Latitude = "";
    var Longitude = "";
    var full_Address = "";
    var user_address = "";
    var user_name = "";
    $scope.T_Pic = "/workplace_resfile/images/transparent_img.png";
    $scope.P_Pic = "../workplace_resfile/images/icons/picture.png";
    loadGoogleChartsAPI();

    var infowindow;
    function LoadAllPartials() {
        SingleUserStoriesPartial();
        FeedPopUps();
        ReturnPartial("_Collection");

    }
    function loadGoogleChartsAPI() {
        var script = document.createElement("script");
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        var GoogleApiKey = $("#GoogleApiKey").val();
        if (GoogleApiKey) {
            script.src = "https://maps.googleapis.com/maps/api/js?key=" + GoogleApiKey + "&libraries=places&location=" + Latitude + "," + Longitude + "&radius=1000";
            script.type = "text/javascript";
            document.getElementsByTagName("head")[0].appendChild(script);
        }
    }
    function FeedPopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/FeedPopUps",
            data: {},
            async: true,
            success: function (response) {
                response = $compile(response)($scope);
                $("#feedrefresh").append(response);

                ReturnPartial("_WatchVideos");
                basicModal($("#feedrefresh").find(".modal"));
            }
        });
    }
    function SingleUserStoriesPartial() {
        if (customer_applicant) {
            $.ajax({
                type: "GET",
                url: "/OxyzenCRM/SingleUserStoriesPartial",
                async: true,
                success: function (response) {
                    var result = $compile(response)($scope);
                    $("#Single_User_Story_Partial").html(result);
                }
            });
        }
    }
    function ReturnPartial(PageName) {
        $.ajax({
            type: "GET",
            url: "/workplace/ReturnPartial",
            data: { PageName: PageName },
            async: true,
            success: function (response) {
                var result = $compile(response)($scope);
                $(".AppendPartial[PageName='" + PageName + "']").html(result);
                basicModal($(".AppendPartial[PageName='" + PageName + "']").find(".modal"));
                //if (PageName == "_RealStatePopups") {
                //    setTimeout(function () {
                //        ScrollLoaded();
                //        $(".tabs").tabs();
                //    }, 1000);
                //}
            }
        });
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
    $scope.SingleRentProperty = function (PropertyID, FeedID, ListingID, FeedChannelID, Latitude, Longitude, SaleListingID) {
        $http.get("/workplace/SingleRentProperty?Property_id=" + PropertyID + "&FeedID=" + FeedID + "&SaleListID=" + SaleListingID).then(function mySuccess(response) {
            $scope.SingleRentProp = response.data;
            $scope.AllAmount = [];
            $scope.SingleRentProp.FeedID = FeedID;
            $scope.SingleRentProp.ListingID = ListingID;
            $scope.SingleRentProp.FeedChannelID = FeedChannelID;
            $scope.SingleRentProp.ProjectAmenities = $scope.SingleRentProp.Amenities.filter(x => x.FeatureCategoryID == "1");
            $scope.SingleRentProp.InternalAmenities = $scope.SingleRentProp.Amenities.filter(x => x.FeatureCategoryID == "2");
            $scope.SingleRentProp.BuildingAmenities = $scope.SingleRentProp.Amenities.filter(x => x.FeatureCategoryID == "3");
            setTimeout(function () {
                $(".tabs.RentTabsRules").tabs();
                dom_pxvalue();
                matcarousel($('#ImagesRentSingle'));
            })
            if (Latitude == "" || Latitude == null) {
                Latitude = $scope.SingleRentProp.Latitude;
                Longitude = $scope.SingleRentProp.Longitude;
            }
            $(".ShareLocation").attr("Url", "intent://ShareToAnother&https://maps.google.com/?q=" + Latitude + "," + Longitude + "#Intent;scheme=https;");
            initializeMap(Latitude, Longitude);

            var LocalityID = $scope.SingleRentProp.LocalityID;
            var PropertySubType = $scope.SingleRentProp.ProjectSubtype1;
            filterparameter = [];
            parameter1 = [];
            parameter2 = [];
            if (LocalityID != "" && LocalityID != undefined) {
                Pushfiltervalues(3, LocalityID, '');
            }
            if (PropertySubType != "" && PropertySubType != undefined) {
                Pushfiltervalues(14, PropertySubType, '');
            }
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0", "3");

            PropertyRentListing("1", "5", "", "4", "", "0");
        });
    }
    $scope.SingleRentProperty(urlParam("PropertyID"), urlParam("FeedID"), urlParam("ListingID"), urlParam("FeedChannelID"), urlParam("Lattitude"), urlParam("Longitude"), urlParam("SaleListingID"));
    function PropertyRentListing(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        if (sort == "0") {
            sort = "";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageRentListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            if (pageno == "1") {
                $scope.PropRentSearch = response.data;
                $scope.PropRentSearch.Search_ID = response.data.Search_ID;
                $scope.PropRentSearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            else {
                $scope.PropRentSearch._Propertysearch_page = $scope.PropRentSearch._Propertysearch_page.concat(response.data._Propertysearch_page);
                $scope.PropRentSearch.Search_ID = response.data.Search_ID;
                $scope.PropRentSearch.pageno = response.data.pageno;
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            }
            $scope.Show_rent_Listing_count($scope.PropRentSearch.Search_ID, ListingStatusID, sort, "0", MyFeedChannelID, "PropRentSearch");
            $("body").removeClass("bottomloader");
        });
    }
    $scope.Show_rent_Listing_count = function (Search_ID, ListingStatusID, sort, FeedChannelID, MyFeedChannelID, Type) {
        $http.get("/workplace/Show_rent_Listing_count?Search_ID=" + Search_ID + "&ListingStatusID=" + ListingStatusID + "&sort=" + sort + "&FeedChannelID=" + FeedChannelID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            if (Data.length > 0) {
                var obj = Data[0].reccount;
                if (Type == "ForYouRent") {
                    $scope.ForYouRent.property_count = obj;
                }
                else if (Type == "NewListingRent") {
                    $scope.NewListingRent.property_count = obj;
                }
                else if (Type == "PropRentSearch") {
                    $scope.PropRentSearch.property_count = obj;
                }
                else if (Type == "ProjectRentSearch") {
                    $scope.ProjectRentSearch.property_count = obj;
                }
                else if (Type == "AgeDevRentSearch") {
                    $scope.AgeDevRentSearch.property_count = obj;
                }
            }
        });
    }

    $(document).on("click", ".ShareListing", function () {
        var FeedID = $(this).attr("FeedID");
        var ListingID = $(this).attr("ListingID");
        var ListingCategoryID = $(this).attr("ListingCategoryID");
        $(".ShareFeed").attr("FeedID", FeedID);
        $(".DatingMessageSend").attr("ListingCategoryID", ListingCategoryID);
        $(".SelectSharePostToEntities").attr("ListingID", ListingID);
        var Url = "https://www.grapevine.work/workplace/RealState?ListingID=" + ListingID + "&From=Share&ListingCategoryID=" + ListingCategoryID;
        $(".ShareOfferMoreOption").attr("Url", Url);
    });
    $(document).on("click", ".ShareFeed", function (e) {
        GetAllSuggested("", "1");
    });
    $(document).on("click", ".ShareOfferMoreOption,.ShareUrl,.ShareLocation", function (e) {
        var Url = $(this).attr("Url");
        $scope.ShareUrl(Url, "Homes");
    });
    $scope.ShareUrl = function (Url, title) {
        Url = Url.replace(/&/g, '%');
        var Short_Url = crm_insert_feed_Short_url("Insert", Url, "");
        Url = Short_Url;

        var GrpvShareobj = "";
        GrpvShareobj = { title: title, text: "", url: Url }
        GrpvShare(GrpvShareobj);
    }
    function crm_insert_feed_Short_url(ActionType, Url, CodeUrl) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_Short_url",
            data: { ActionType: ActionType, Url: Url, CodeUrl: CodeUrl },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
    }
    function GetAllSuggested(from, PageNo) {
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
    $(document).on("click", ".SetRentCallDetail", function () {
        var ListingID = $(this).attr("ListingID");
        $(".SaveUserRentCall").attr("ListingID", ListingID);
        var FeedChannelID = $(this).attr("FeedChannelID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        $(".SaveUserRentCall").attr("PropertyTitle", PropertyTitle);
        $("#SendMessage").attr("sendtofeedchannelid", FeedChannelID);
        $(".StartVideoCall").attr("FeedChannelID", FeedChannelID);
        $(".StartAudioCall").attr("FeedChannelID", FeedChannelID);
        var Mobile = $(this).attr("Mobile");
        Mobile = Mobile.replace('-', '').replace('+91', '');
        var Intent = "tel:" + Mobile;
        $(".RentValuesCall").attr("href", Intent);
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenRentCallPopup").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenRentCallPopup").find(".AgentName").html(FeedChannel_Name);
        $("#OpenRentCallPopup").find(".AgentMobile").html(Mobile);
        window.location.href = "intent://CheckPermission#Intent;scheme=http;";
    });
    $(document).on('click', '.SetRentMessageDetail', function () {
        var FeedChannelID = $(this).attr("FeedChannelID");
        var Mobile = $(this).attr("Mobile");
        var Data = GetUserName(FeedChannelID);
        var FeedChannel_Name = Data.full_name;
        var Profile_Pic = Data.Profile_Pic;
        $("#OpenRentMessagePopup").find(".AgentImage").attr("src", Profile_Pic);
        $("#OpenRentMessagePopup").find(".AgentName").html(FeedChannel_Name);
        $("#OpenRentMessagePopup").find(".AgentMobile").html(Mobile);
        $(".gotofeedsgroup").attr("FeedChannelID", FeedChannelID);
        //var Link = "whatsapp://send?text=&phone=91" + Mobile;
        var Link = "https://wa.me/91" + Mobile + "/?text="
        $(".RentValueswhatsapp").attr("href", Link);
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        $(".SaveUserRentMessage").attr("ListingID", ListingID);
        $(".SaveUserRentMessage").attr("PropertyTitle", PropertyTitle);

    });
    $(document).on("click", ".SaveUserRentCall", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponseRent(ListingID, ResponseStatusID, PropertyTitle, "", "0", "");
    });
    $(document).on("click", ".SaveUserRentMessage", function (e) {
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");

        SaveUserResponseRent(ListingID, ResponseStatusID, PropertyTitle, "", "0", "");
    });
    $(document).on("click", ".RentSiteVisit", function () {
        var ResponseStatusID = "34";//Site Visit Requested
        var ListingID = $(this).attr("ListingID");
        var Starred = "0";
        var ResponseText = "";
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponseRent(ListingID, ResponseStatusID, PropertyTitle, ResponseText, Starred, "");
        M.toast({ html: "Your request for site visit has been sent." }, 1000);

    });
    $(document).on("click", ".setRentValuesQuestion", function () {
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        $(".AskNowRentQuestion").attr("ListingID", ListingID);
        $(".AskNowRentQuestion").attr("PropertyTitle", PropertyTitle);
    });
    $(document).on("click", ".AskNowRentQuestion", function () {
        var ResponseStatusID = "38";
        var ListingID = $(this).attr("ListingID");
        var Starred = "0";
        var ResponseText = $("#AskRentQuestionText").val();
        if (ResponseText == "") {
            M.toast({ html: "Question Cannot be blank" }, 1000);
            return false;
        }
        var PropertyTitle = $(this).attr("PropertyTitle");
        SaveUserResponseRent(ListingID, ResponseStatusID, PropertyTitle, ResponseText, Starred, "");
        M.toast({ html: "Your Question has been sent." }, 1000);
    });
    $(document).on("click", "#SendOfferRent", function () {
        var ResponseStatusID = "35";//Offered
        var ListingID = $(this).attr("ListingID");
        var PropertyTitle = $(this).attr("PropertyTitle");
        var ResponseOfferValue = $("#GettotalBidAmount").val();
        SaveUserResponseRent(ListingID, ResponseStatusID, PropertyTitle, "", "0", ResponseOfferValue);
        M.toast({ html: "Bid Submitted, Wait for Reply" }, 1000);
    });
    $scope.MakeOfferRent = function () {
        var Data = this.x;
        $(".GetRentLandAmount").html(Data.minamount);
        $("#SendOfferRent").attr("ListingID", Data.listingid);
        $("#SendOfferRent").attr("FeedChannelID", Data.feedchannelid);
        $("#SendOfferRent").attr("PropertyTitle", Data.propertytitle);
    }
    function Rent_Response_Status(ResponseStatusID) {
        var ResponseStatus = "";
        $.ajax({
            url: "/workplace/crm_get_feed_listing_Response_Status",
            data: {
                ListCategoryID: "6"
            },
            async: false,
            success: function (Response2) {
                $scope.RentResponse_Status = Response2;
                Resp = $scope.RentResponse_Status;
                if (Resp.length > 0) {
                    $.each(Resp, function () {
                        if (ResponseStatusID == this.ResponseStatusID) {
                            ResponseStatus = this.ResponseStatus;
                        }
                    })
                }
            }
        });
        return ResponseStatus;
    }

    function SaveUserResponseRent(ListingID, ResponseStatusID, PropertyTitle, ResponseText, Starred, ResponseOfferValue) {
        var ResponseButtonID = "1";
        var LabelID = "1";
        var ResponseName = $("#user_name").val();
        var ResponseEmail = $("#user_email").val();
        var ResponseMobile = $("#user_mobile").val();
        var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        var ResponsebyListingID = "0";
        if (ListingID == "" || ListingID == null || ListingID == undefined) {
            alert("Some Thing Wrong");
            return;
        }
        else {
            $.ajax({
                url: "/workplace/SaveUserResponse",
                data: {
                    ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: ResponsebyListingID, ResponseButtonID: ResponseButtonID,
                    ResponseStatusID: ResponseStatusID, Starred: Starred, LabelID: LabelID, ResponseText: ResponseText, ResponseName: ResponseName, ResponseEmail: ResponseEmail,
                    ResponseOfferValue: ResponseOfferValue, ResponseMobile: ResponseMobile
                },
                success: function (Response) {
                    var ResponseStatus = "";
                    var Resp = $scope.RentResponse_Status;
                    if (Resp != undefined) {
                        $.each(Resp, function () {
                            if (ResponseStatusID == this.ResponseStatusID) {
                                ResponseStatus = this.ResponseStatus;
                            }
                        })
                    }
                    else {
                        ResponseStatus = Rent_Response_Status(ResponseStatusID);
                    }
                    var Data = GetListingFeedChannel(ListingID, "6");
                    var ListingByFeedChannelID = Data.ContactFeedChannelID;
                    var ListingPic = Data.FeedObjectFilePath;
                    var ListingByName = Data.name;
                    var Title = $("#user_name").val();
                    var Photo = $("#user_image").val();
                    var FeedChannel_Detail = GetUserName(ListingByFeedChannelID);
                    var FeedChannel_Name = FeedChannel_Detail.full_name;
                    var FeedChannel_email = FeedChannel_Detail.email;
                    var Profile_Pic = FeedChannel_Detail.Profile_Pic;
                    var AlertType = "RentUser";
                    var Message = ResponseName + " has " + ResponseStatus + " for your Rent Listing" + " " + PropertyTitle + "!~" + ListingID + "~" + AlertType + "~" + ResponseByFeedChannelID + "~" + Response;

                    var UserFeedChannelID = $("#user_FeedChannelID").val();
                    SendMessageNotification(UserFeedChannelID, ListingByFeedChannelID, Message, "Oxy_Homes", "0", "0", ListingPic, FeedChannel_Name);
                    var ContactID = FeedChannel_Detail.ContactID;
                    var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
                    $("#SendMessage").attr("sendToFeedChannelID", ListingByFeedChannelID);
                    $("#SendMessage").attr("sendToFeedChannelGroupID", ContactID);
                    $("#SendMessage").attr("participanttypeid", ParticipantTypeID);
                    var MessageEmail = ResponseName + " has " + ResponseStatus + " for your Rent Listing" + " " + PropertyTitle;
                    var EmailType = "Rent To Advertiser";
                    if (ResponseStatusID == "35") {
                        EmailType = "Rent To Advertiser Bid";
                    }
                    SendgrapevineEmailRent(FeedChannel_email, FeedChannel_Name, ListingID, ResponseByFeedChannelID, MessageEmail, "RentUserToAdv", EmailType);

                    MyResponsesRent(ResponseByFeedChannelID, ListingID, MessageEmail);
                }
            })
        }
    }
    function GetListingFeedChannel(ListingID, ListingCategoryID) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetListingDetails",
            data: { ListingID: ListingID, ListingCategoryID: ListingCategoryID },
            async: false,
            success: function (response) {
                result = response;
            }
        });
        return result;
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
    function SendgrapevineEmailRent(email, Name, ListingID, ResponseByFeedChannelID, Message, From, EmailType) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendEmailListingRent",
            data: { Email: email, Name: Name, ListingID: ListingID, Message: Message, ResponseByFeedChannelID: ResponseByFeedChannelID, From: From, EmailType: EmailType },
            async: false,
            success: function (response) {
            }
        });
    }
    function MyResponsesRent(ResponseByFeedChannelID, ListingID, MessageEmail) {
        $http.get("/workplace/ListingIDResponsesRealState?ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingID=" + ListingID + "&ListingCategoryID=6").then(function mySuccess(response) {
            $scope.MyRespOnRent = response.data;
            filterparameter = [];
            parameter1 = [];
            parameter2 = [];
            var ListingID = "";
            var x = $scope.MyRespOnRent;
            $.each(x, function (i) {
                if (ListingID == "") {
                    if (x[i].CustomNvarchar1 != null && x[i].CustomNvarchar1 != undefined && x[i].CustomNvarchar1 != "null") {
                        ListingID = x[i].CustomNvarchar1;
                    }
                }
                else {
                    if (x[i].CustomNvarchar1 != null && x[i].CustomNvarchar1 != undefined && x[i].CustomNvarchar1 != "null") {
                        ListingID = ListingID + "," + x[i].CustomNvarchar1;
                    }
                }
            });
            Pushfiltervalues(26, ListingID, '');
            Updatefiltervalues(filterparameter, parameter1, parameter2, "0")
            ResponsesDetailRent("1", "20", "", "4", "", "0", MessageEmail);
        });
    }
    function Pushfiltervalues(filterid, param1, param2) {
        filterparameter.push(filterid);
        parameter1.push(param1);
        parameter2.push(param2);
    }
    function Updatefiltervalues(filterparameter, parameter1, parameter2, SearchID, searchidid, From) {
        if (searchidid == "" || searchidid == "0" || searchidid == 0 || searchidid == undefined) { searchidid = 2; }
        var CityID = $scope.FilterCityID;
        var LocalityID = $scope.Main_LocalityID;
        var DistanceInKm = $(".DistanceFilter:checked").attr("value");
        if (!CityID) {
            CityID = "0";
        }
        if (!LocalityID) {
            LocalityID = "0";
        }
        if (!DistanceInKm) {
            DistanceInKm = "0";
        }
        var postData = JSON.stringify({
            filterparameter: filterparameter, parameter1: parameter1, parameter2: parameter2, searchidid: searchidid, SearchID: SearchID,
            CityID: CityID, LocalityID: LocalityID, DistanceInKm: DistanceInKm
        });

        $.ajax({
            type: "POST",
            url: "/workplace/UpdateFilterparameter",
            data: postData,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            async: false,
            success: function (data) {
                if (From == "SearchID") {
                    $scope.Search_Listing.Search_ID = data;
                }
                else if (From == "AdvanceSearch") {
                    //Getfilterparameterdetails(data, "1", "AdvanceSearch");
                }
            },

        });
    }
    function ResponsesDetailRent(pageno, PageSize, sort, ListingStatusID, Mode, OldSearchID, MessageEmail) {
        if (Mode == undefined) {
            Mode = "";
            OldSearchID = "0";
        }
        var MyFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/SearchPageRentListing?pageno=" + pageno + "&PageSize=" + PageSize + "&sort=" + sort + "&ListingStatusID=" + ListingStatusID + "&Mode=" + Mode + "&OldSearchID=" + OldSearchID + "&MyFeedChannelID=" + MyFeedChannelID).then(function mySuccess(response) {
            $scope.RentDetail = response.data;
            var Data = $scope.RentDetail._Propertysearch_page[0];
            $(".MRentMessage").html(MessageEmail);
            $(".MRentMinAmount").html(Data.MinAmount);
            $(".MRentArea").html(Data.SaleableArea + " " + Data.LandAreaUnit);
            $(".MRentConfiguration").html(Data.Configuration);

            $(".MRentprofile_pic").attr("src", Data.profile_pic);
            $(".MRentfull_name").html(Data.full_name);

            $(".MRentPropertyPic").attr("src", Data.PropertyPic);
            $(".MRentManagedBy").html(Data.ManagedBy);
            $(".MRentPropertyTitle").html(Data.PropertyTitle);
            $(".MRentDeveloeprAgencyPic").attr("src", Data.DeveloeprAgencyPic);
            $(".MRentDeveloperAgencyName").html(Data.DeveloperAgencyName);

            $(".MRentLocation").html(Data.locality_name + "" + Data.Region_name + "" + Data.City_Name);
            $(".MRentListingSince").html(Data.ListingSince);
            $(".MRenttotalbed").html(Data.totalbed);
            $(".MRentAmount").html(Data.Currency + " " + Data.Amount);
            $(".MRentProject_Logo").attr("src", Data.Project_Logo);
            $(".MRentProjectName").html(Data.ProjectName);
            $(".MRentProject_subtypeid").html(Data.Project_subtypeid);
            $(".MRentglListingStatus").html(Data.glListingStatus);

            if (Data._Feed_Like_Reactions.vLikeCount != "") {
                $(".MRentLikeImage").html("src", Data._Feed_Like_Reactions._FeedLikeTypes[0].FeedLikeIcon);
            }
            $(".MRentLikeCount").html(Data._Feed_Like_Reactions.vLikeCount);
            $(".MRentCommentCount").html(Data._Feed_Like_Reactions.vCommentsCount);
            $(".MRentShareCount").html(Data._Feed_Like_Reactions.vShareCount);
            $(".MRentSeenCount").html(Data._Feed_Like_Reactions.vSeenCount);
            if (Data._Feed_Like_Reactions.MyLikeTypeID != "0") {
                $(".MRentLikeChecked").attr("checked", "checked");
            }
            //$("#MessageHtmlProject").modal("open");
            var Data = $("#MessageHtmlRent").html();
            $("#TextMessage").val(Data);
            PostFeedMessage("SendMessage");
        });
    }
    $(document).on("click", ".SelectSharePostToEntities,.SelectSharePostToEntitiesFilter,.SelectShareToEntitiesFilter", function (e) {
        var ParticipantTypeID = $(this).attr("ParticipantTypeID");
        var ParticipantName = $(this).attr("ParticipantName");
        var From = $(this).attr("From");
        var type = $(this).attr("type");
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
        else if (From == "Dating" || From == "RealState" || From == "Offers" || From == "Vehicle" || From == "Jobs") {
            var ListingID = $(this).attr("ListingID");
            $(".DatingMessageSend").attr("ListingID", ListingID);
            var Type = $(".TypeSelection:checked").attr("value");
            if (Type == "Projects") {
                var ProjectID = $(this).attr("ProjectID");
                $(".DatingMessageSend").attr("ProjectID", ProjectID);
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
            $("#ShareToPostHeader").html("Share on Message");

            GetAllSharePostToEntities(ParticipantTypeID, ParticipantName.trim(), From, FeedTypeID, "1", SearchString, "1", "20");
        }
    });

    var refreshsuggested = 0;


    function GetAllSharePostToEntities(ParticipantTypeID, ShareToPostHeader, From, FeedTypeID, WhereOneCanPostOnly, SearchString, PageNo, PageSize) {
        $http.get("/workplace/GetSharePostToEntities?ParticipantTypeID=" + ParticipantTypeID + "&Type=" + From + "&FeedTypeID=" + FeedTypeID + "&WhereOneCanPostOnly=" + WhereOneCanPostOnly + "&SearchString=" + SearchString + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
            if (From == "Share") {
                $scope.ShareToEntity = response.data;
                $(".pageloader").removeClass("showloader");
                $(".sharepost_popup").attr("IsMessageFeed", FeedTypeID);
                if (ShareToPostHeader == "Share On Messages") {
                    FeedTypeID = "1";
                }
                $("#ShareToEntity").attr("FeedTypeID", FeedTypeID);
            }
            else {
                refreshsuggested = 0;
                if (PageNo == "1") {
                    $scope.SharePostToEntities = response.data;
                }
                else {
                    $scope.SharePostToEntities._Feed_Channel_List = $scope.SharePostToEntities._Feed_Channel_List.concat(response.data._Feed_Channel_List);
                }

                $("#TaggedShareToEntity").html("");
                $("#onfriendstimeline").modal("open");
                $(".pageloader").removeClass("showloader");
                $("#ShareToPostHeader").html("Share on Message");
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
    function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID, IsPosted) {
        return new Promise((resolve) => {
            var Link = FormatText;
            if (FeedObjectTypeID == "15") {
                FormatText = "";
            }
            $.ajax({
                type: "POST",
                url: "/workplace/crm_Insert_Feed_Post",
                data: {
                    FeedChannelID: FeedChannelID, WorkTeamID: WorkTeamID, FormatText: FormatText, FeedObjectTypeID: FeedObjectTypeID, FeedByID: FeedByID,
                    FeedVisibilityID: FeedVisibilityID, ApplicationFeedEventType_ID: ApplicationFeedEventType_ID,
                    Target_ID: Target_ID, BOTID: BOTID, FeedByContactid: FeedByContactid, MemberContactID: MemberContactID,
                    Type: Type, VisibilityExceptFriendList: VisibilityExceptFriendList,
                    VisibilitySpecificFriendList: VisibilitySpecificFriendList, IsMessageFeed: IsMessageFeed
                    , IsPosted: IsPosted, ActivityID: ActivityID, ListingID: ListingID, CustomFriendListID: CustomFriendListID, FeedID: FeedID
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
                    if (Type == "Text") {
                        var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
                        if (CustomFriendListID != undefined) {
                            FeedChannelID = "0";
                        }
                        if (CustomFriendListID != undefined && CustomFriendListID != "0" && CustomFriendListID != "") {
                            GetAllMessages("0", "0", "1", "", CustomFriendListID, "0");

                        }
                    }
                }
            })
            resolve(FeedID);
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

    function Insert_Crm_Feed_Share(FeedID, FeedChannelID, ShareText, VisibilityID, VisibilitySpecificFriendList) {


        var VisibilityExceptFriendList = "";
        var CustomFriendListID = "";


        $.ajax({
            type: "GET",
            url: "/workplace/Insert_Crm_Feed_Share",
            data: { FeedID: FeedID, ShareText: ShareText, FeedChannelID: FeedChannelID, VisibilityID: VisibilityID, VisibilityExceptFriendList: VisibilityExceptFriendList, VisibilitySpecificFriendList: VisibilitySpecificFriendList, CustomFriendListID: CustomFriendListID, IsMessageFeed: "1" },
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
    function get_sequence_FeedID(SequenceID) {
        var FeedID = "";
        $.ajax({
            type: "GET",
            url: "/workplace/get_sequence_FeedID",
            async: false,
            data: { SequenceID: SequenceID },
            success: function (response) {
                FeedID = response;
            }
        });
        return FeedID;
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
                data: {
                    User_FeedChannelID: User_FeedChannelID,
                    FeedChannelID: FeedChannelID, Message: Message,
                    Type: type, FeedID: FeedID,
                    ParticipantTypeID: ParticipantTypeID,
                    FeedChannel_Name: FeedChannel_Name,
                    CustomListID: CustomListID,
                    NotificationImage: NotificationImage, Title: Title
                },
                success: function (response) {

                }
            });
            resolve(true);
        })


    }
    $scope.AddToCollection = function (FeedID, FeedChannelID, AlbumTypeID, Mode) {
        var val = TrueCallerCheck();
        if (val) {
            var User_FeedChannelID = $("#user_FeedChannelID").val();
            if (!FeedChannelID) {
                FeedChannelID = User_FeedChannelID;
            }
            if (!AlbumTypeID) {
                AlbumTypeID = $scope.AlbumTypeID;
            }
            $rootScope.CollectionFeedID = FeedID;
            $rootScope.CollectionFeedChannelID = FeedChannelID;
            $rootScope.CollectionMode = Mode;
            $rootScope.AlbumTypeID = AlbumTypeID;
            Homes_crm_get_feed_album_types(AlbumTypeID);
            $("#selected_item_move").modal("open");
            $("#selected_item_move").attr("SaveItem", "Add");
            $("#saveditem_recnet_more_option").attr("FeedID", FeedID);
            $rootScope.GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
            if (Mode == "Buy" || Mode == "Project" || Mode == "Rent" || Mode == "MyRent" || Mode == "SingleProp") {
                $(".ShowHideCity").removeClass("hide");
            }
        }
    }
    $scope.TotalRent = function () {
        var Data = this.x;
        var RentLayoutID = "0";
        $(".EntireRent:checked").each(function () {
            if (RentLayoutID == "0") {
                RentLayoutID = $(this).attr("RentLayoutID");
            }
            else {
                RentLayoutID = RentLayoutID + "," + $(this).attr("RentLayoutID");
            }
        })
        GetTotalAmount(Data.TransactionID, Data.RentStructureID, RentLayoutID);
    }
    $scope.TotalRentRoom = function () {
        var Data = this.y;
        var RentLayoutID = "0";
        $(".RoomRent:checked").each(function () {
            if (RentLayoutID == "0") {
                RentLayoutID = $(this).attr("RentLayoutID");
            }
            else {
                RentLayoutID = RentLayoutID + "," + $(this).attr("RentLayoutID");
            }
        })
        GetTotalAmount(Data.TransactionID, Data.RentStructureID, RentLayoutID);
    }
    $scope.TotalRentBed = function () {
        var Data = this.z;
        var RentLayoutID = "0";
        $(".BedRent:checked").each(function () {
            if (RentLayoutID == "0") {
                RentLayoutID = $(this).attr("RentLayoutID");
            }
            else {
                RentLayoutID = RentLayoutID + "," + $(this).attr("RentLayoutID");
            }
        })
        GetTotalAmount(Data.TransactionID, Data.RentStructureID, RentLayoutID);
    }
    function GetTotalAmount(TransactionID, RentStructureID, RentLayoutID) {
        $http.get("/workplace/GetTotalAmount?TransactionID=" + TransactionID + "&RentStructureID=" + RentStructureID + "&RentLayoutID=" + RentLayoutID).then(function mySuccess(response) {
            $scope.AllAmount = response.data;
            setTimeout(function () {
                $(".tabs.UtilityTabsRules").tabs();
            }, 1000);
        });
    }
    $scope.AmenitiesPopupRent = function () {
        $scope.SingleAmenities = this.SingleRentProp.Amenities;
        $scope.SingleAmenities.FeatureCate = "1";

    }
    $scope.InternalAmenitiesPopupRent = function () {
        $scope.SingleAmenities = this.SingleRentProp.Amenities;
        $scope.SingleAmenities.FeatureCate = "2";

    }
    $scope.BuildingAmenitiesPopupRent = function () {
        $scope.SingleAmenities = this.SingleRentProp.Amenities;
        $scope.SingleAmenities.FeatureCate = "3";

    }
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
                    mapPage = new google.maps.Map(document.getElementById('mapPagePartialMap'), {
                        center: { lat: parseFloat(lat), lng: parseFloat(long) },
                        zoom: 13
                    });
                    //var marker = new google.maps.Marker({
                    //    map: mapPage,
                    //    position: new google.maps.LatLng(lat, long),
                    //});
                    $('<div />').addClass('centerMarker').appendTo(mapPage.getDiv())
                        //do something onclick
                        .click(function () {
                            var that = $(this);
                            if (!that.data('win')) {
                                that.data('win', new google.maps.InfoWindow({
                                    content: 'this is the center'
                                }));
                                that.data('win').bindTo('position', mapPage, 'center');
                            }
                            that.data('win').open(mapPage);
                        });
                    google.maps.event.addListener(mapPage, 'dragend', function () {
                        var Latitude = mapPage.getCenter().lat();
                        var Longitude = mapPage.getCenter().lng();
                        if (Longitude != undefined) {
                            $(".RealStateAddress").attr("Latitude", Latitude);
                            $(".RealStateAddress").attr("Longitude", Longitude);
                            DragLocation(Latitude, Longitude);
                        }
                    });
                }
                if (document.getElementById('DefaultMapShow') != null) {
                    map2 = new google.maps.Map(document.getElementById('DefaultMapShow'),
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
                if (document.getElementById('RentSingleMap') != null) {
                    map2 = new google.maps.Map(document.getElementById('RentSingleMap'),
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
                            that.data('win').open(map2);
                        });
                }
            }, 3000)
        }
        catch (ex) {
        }
    }

});