
var Is_pageLoaded = false;
var chatMessageChannel = "";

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
var app = angular.module("Offers", ['angular.filter']).config([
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

app.controller("OffersPage", function ($scope, $http, $timeout, $filter, $compile, $rootScope) {
    //setTimeout(function () {
    //    //initializepubnub();        
    //    //loadGoogleChartsAPI();
        
    //}, 2000);
    $scope.LoginUserImage = $("#user_image").val();
    var GlobalFeedChannelID = $("#user_FeedChannelID").val();
    var FeedChannelID = $("#user_FeedChannelID").val();
    var user_address = $("#user_address").val();
    $("#CreateOfferMap").html(user_address);
    var From = urlParam("From");
    var ListingID = urlParam("ListingID");
    if (From == "RealState") {
        $(".ForProject").addClass("hide");
        // $("#ProjectOffersList").modal("open");
        setTimeout(function () {
            $("#ProjectOffersList").modal("open");
        }, 10);
        var ProjectID = urlParam("ProjectID");
        GetOfferProject(ProjectID, "1");

    }
    else if (From == "Share") {
        GetOfferShare("0", ListingID, "0", "1", "1", "0", "");
        setTimeout(function () {
            $("#singlepage_offers").modal("open");
            
        }, 100);
    }
    else if (From == "Apply") {
        var ResponseByFeedChannelID = "0";
        var ListingID = urlParam("ListingID");
        GetOfferPageResponse("0", "2", ResponseByFeedChannelID, ListingID);

        setTimeout(function () {
            $("#offersmyresponses").modal("open");
        }, 100);
    }
    else if (From == "Status") {
        var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        var ListingID = "0";
        crm_feed_Get_FeedChannel_Details(ResponseByFeedChannelID);

        GetOfferPageResponse("0", "2", ResponseByFeedChannelID, ListingID);
        setTimeout(function () {
            $("#offers_userprofile").modal("open");
        }, 100);
    }
    
    
    else if (From == "Create") {
        setTimeout(function () {
            $("#createoffers").modal("open");
        }, 100);
    }
    else {
        if (From == "RealState") {
        }
        else {
            GetOffer("0", "0", "1", "1", "1", "1", "");//New added
            GetOffer("0", "0", "1", "1", "1", "0", "");//All Jobs
            BindListingOnPrefrences(FeedChannelID);//For you
        //LoadChat_Message_Partial();
        }
        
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
    function LoadAllPartials() {
        Getcrm_feed_ListTopic("3", "1", "0", "");
        crm_feed_ListingContractType();
        SingleUserStoriesPartial();
        loadGoogleChartsAPI();
        LoadChat_Message_Partial();
        FeedPopUps();
        SavedItems();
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
    function SingleUserStoriesPartial() {
        $.ajax({
            type: "GET",
            url: "/OxyzenCRM/SingleUserStoriesPartial",
            async: false,
            success: function (response) {
                var result = $compile(response)($scope);
                $("#Single_User_Story_Partial").html(result);
            }
        });
    }
    function FeedPopUps() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/FeedPopUps",
            data: {},
            async: true,
            success: function (response) {
                response = $compile(response)($scope);
                $("#FeedPopUps").append(response);
                basicModal($("#FeedPopUps").find(".modal"));
                //ReturnPartial("_WatchVideos");
                //basicModal();
            }
        });
    }
    function SavedItems() {
        $.ajax({
            type: "GET",
            url: "/PartialPage/SavedItems",
            data: {},
            async: true,
            success: function (response) {
                response = $compile(response)($scope);
                $("#SavedItems").append(response);
                basicModal($("#SavedItems").find(".modal"));
            }
        });
    }
    function crm_feed_ListingContractType() {
        $http.get("/workplace/Getcrm_feed_ListingContractType?FeedListCategoryID=2").then(function mySuccess(response) {
            $scope.crm_feed_ListingContractType_data = response.data;
            setTimeout(function () {
                $("#OfferContractType").formSelect();      
                $("#FilterContractType").formSelect();                
            }, 500);
        });
    }
    $(document).on("click", ".ManageOffer", function () {
        GetListing_user_preferences();
        var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
        if (FeedChannelID == undefined) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        GetOffer(FeedChannelID, "0", "0", "0", "0", "1", "");
    });
    
    $(document).on("click", ".iframeClose", function () {
        window.location.href = "https://www.grapevine.work/Grapevine/Index.html";
    });
    function GetOfferProject(CustomInt3, PageID) {
        $http.get("/workplace/GetAllProjectListingOffer?CustomInt3=" + CustomInt3 + "&CustomInt2=2&PageID=" + PageID).then(function mySuccess(response) {
            //$scope.ProjectOffers = response.data;
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.ProjectOffer = Data.table;
            $scope.ProjectOffer_Images = Data.table2;
            $scope.ProjectOffer_Location = Data.table3;
            $.each($scope.ProjectOffer, function (i) {
                var obj = $filter('filter')($scope.ProjectOffer_Images, { listingid: $scope.ProjectOffer[i].listingid });
                var FeedIDImage = obj[0].feedid;
                //var obj = $scope.ProjectOffer.filter(y => y.listingid == $scope.ProjectOffer[i].listingid);
                var index = $scope.ProjectOffer.findIndex(y => y.listingid == $scope.ProjectOffer[i].listingid);
                var index_Location = $scope.ProjectOffer_Location.findIndex(x => x.listingid == $scope.ProjectOffer[i].listingid);
                $scope.ProjectOffer[i].Location = $scope.ProjectOffer_Location[index_Location];
                Get_Feed_FileObjectPathJson(FeedIDImage, index, "Project");
                GetLikeCountOfFeed($scope.ProjectOffer[i].feedid, index, "Project");
            })
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)
        });
    }
    function Get_Feed_FileObjectPathJson(FeedID, index,Mode) {
        $http.get("/workplace/Get_Feed_FileObjectPathJson?FeedID=" + FeedID + "&ObjectID=&ActivityID=").then(function mySuccess(response) {
            if (Mode == "Project") {
                var obj = response.data;
                $scope.ProjectOffer[index].Bind_Images = obj[0];
            }
        });
    }
    function GetLikeCountOfFeed(FeedID, index,Mode) {
        $http.get("/workplace/GetLikeCountOfFeed?FeedID=" + FeedID + "&ObjectID=").then(function mySuccess(response) {
            if (Mode == "Project") {
                var obj = response.data;
                $scope.ProjectOffer[index]._Feed_Like_Reactions = obj._Feed_Like_Reactions;
            }
        });
    }

    
    function GetOfferShare(ListingByFeedChannelID, ListingID, IgnoreMyListings, OnlyNonExpiredListingID, IsPosted, SortOption, SearchString) {
        $http.get("/workplace/GetAllListingOffer?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=2&ListingID=" + ListingID + "&IgnoreMyListings=" + IgnoreMyListings + "&OnlyNonExpiredListingID=" + OnlyNonExpiredListingID + "&IsPosted=" + IsPosted + "&SortOption=" + SortOption + "&SearchString=" + SearchString).then(function mySuccess(response) {

            $scope.SinglePageDetails = response.data._BindJobListingValueUnit[0];
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
            var Data = $scope.SinglePageDetails;
            var FeedChannelID = Data.ListingByFeedChannelID;             
            $(".ForMyListingShowHide").addClass("hide");
            $(".ForOtherShowHide").removeClass("hide");
            $(".EditStatusShowHide").addClass("hide");
            if (GlobalFeedChannelID == undefined) {
                $(".ForOtherShowHide").addClass("hide");
            }
            $("#AvailOffer").attr("ListingID", Data.ListingID);
            $("#AvailOffer").attr("ListingByFeedChannelID", Data.ListingByFeedChannelID);
            crm_feed_Get_FeedChannel_Details(FeedChannelID);
            var Latitude = Data._BindJobFeedIDLocation.Latitude;
            var Longitude = Data._BindJobFeedIDLocation.Longitude;
            if (Latitude != "" && Latitude != undefined && Latitude != null) {
                initializeMap(Latitude, Longitude);
            }
            setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)
        });
    }
    function GetOffer(ListingByFeedChannelID, ListingID, IgnoreMyListings, OnlyNonExpiredListingID, IsPosted, SortOption, SearchString) {
        $http.get("/workplace/GetAllListingOffer?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=2&ListingID=" + ListingID + "&IgnoreMyListings=" + IgnoreMyListings + "&OnlyNonExpiredListingID=" + OnlyNonExpiredListingID + "&IsPosted=" + IsPosted + "&SortOption=" + SortOption + "&SearchString=" + SearchString).then(function mySuccess(response) {
            if (IgnoreMyListings == "0") {
                $scope.MyOffers = response.data;
            }
            else {
                if (SortOption == "1") {
                    $scope.NewAddedOffer = response.data;
                }
                else {
                    $scope.AllOffer = response.data;
                }
                
            }
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
            setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)
        });
    }
    function BindListingOnPrefrences(FeedChannelID) {
        //window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
        $http.get("/workplace/Get_listing_response_preferences?ActionType=Get&FeedChannelID=" + FeedChannelID + "&ListingCategoryID=2").then(function mySuccess(response) {
            $scope.ListingPreferences = response.data;
            if ($scope.ListingPreferences.length > 0) {
                var Data = $scope.ListingPreferences[0];
                var ListingTopicPreference = Data.ListingTopicPreference;
                var ListingContractTypeID = Data.ListingContractTypeID;
                var PreferredBrandFeedChannelIDs = Data.PreferredBrandFeedchannelIDs;
                var ListingValueFrom = Data.ListingValueFrom;
                var ListingValueTo = Data.ListingValueTo;
                var GlobalLocation = Data.Global;
                var RadiusKm = Data.DistanceinKM;
                var Lat = Data.Lat;
                var Lng = Data.Lng;
                if (GlobalLocation == "True") {
                    GlobalLocation = "1";
                }
                else {
                    GlobalLocation = "0";
                }
                var FilterOnPreferences = "1";//On Search internal Setting Preference
                InternalPrefrenceOffers("0", "0", ListingTopicPreference, PreferredBrandFeedChannelIDs, ListingContractTypeID, ListingValueFrom, ListingValueTo, GlobalLocation, RadiusKm, Lat, Lng, FilterOnPreferences, "1", "1", "1");
            }
            else {
                InternalPrefrenceOffers("0", "0", "", "", "0", "0", "1000000000000", "1", "1000", "", "", "1", "1", "1", "1");
            }
            
        });
    }
    function InternalPrefrenceOffers(ListingByFeedChannelID, ListingID, ListingTopicPreferences, PreferredBrandFeedChannelIDs, ListingContractTypeID, ListingValueFrom, ListingValueTo, GlobalLocation, RadiusKm, Lat, Lng, FilterOnPreferences, IgnoreMyListings, OnlyNonExpiredListingID, IsPosted) {
        $http.get("/workplace/GetAllListingOffer?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=2&ListingID=" + ListingID + "&ListingTopicPreferences=" + ListingTopicPreferences + "&PreferredBrandFeedChannelIDs=" + PreferredBrandFeedChannelIDs + "&ListingContractTypeID=" + ListingContractTypeID + "&ListingValueFrom=" + ListingValueFrom + "&ListingValueTo=" + ListingValueTo + "&GlobalLocation=" + GlobalLocation + "&RadiusKm=" + RadiusKm + "&Lat=" + Lat + "&Lng=" + Lng + "&FilterOnPreferences=" + FilterOnPreferences + "&IgnoreMyListings=" + IgnoreMyListings + "&OnlyNonExpiredListingID=" + OnlyNonExpiredListingID + "&IsPosted=" + IsPosted).then(function mySuccess(response) {

            $scope.PrefForYouOffers = response.data;
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
            setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)
        });
    }
    $(document).on("change", "#StarredResponse", function () {
        var ResponseStatus = $("#StarredResponse").attr("ResponseStatus");
        var ResponseStatusID = $("#StarredResponse").attr("ResponseStatusID");
        if ($(this).prop("checked")) {
            Starred = "1";
        }
        else {
            Starred = "0";
        }
        SaveUserResponse(ResponseStatusID, Starred, "", ResponseStatus);
    });
    $(document).on("click", ".UpdateResponsetatus", function () {
        var ResponseStatus = $(this).attr("ResponseStatus");
        var ResponseStatusID = $(this).attr("ResponseStatusID");
        var Starred = $("#StarredResponse").prop("checked");
        if (Starred == true) {
            Starred = "1";
        }
        else {
            Starred = "0";
        }
        SaveUserResponse(ResponseStatusID, Starred, "Notification", ResponseStatus);
    });
    function SaveUserResponse(ResponseStatusID, Starred, Mode, ResponseStatus) {
        var ListingID = $(".BindStatus").attr("ListingID");
        var ResponseButtonID = "22";
        var LabelID = "1";
        var ResponseText = "";
        var ResponseName = $(".BindStatus").attr("Name");
        var ResponseEmail = $(".BindStatus").attr("Email");
        var ResponseMobile = $(".BindStatus").attr("Mobile");
        var ResponseByFeedChannelID = $(".BindStatus").attr("FeedChannel_ID");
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
                    ResponseMobile: ResponseMobile
                },
                success: function (Response) {
                    if (Mode == "Notification") {
                            //var ListingByFeedChannelID = $(".BindStatus").attr("ListingByFeedChannelID");
                            var Title = $("#user_name").val();
                            var Photo = $("#user_image").val();
                            var FeedChannel_Detail = GetUserName(ResponseByFeedChannelID);
                            var FeedChannel_Name = FeedChannel_Detail.full_name;
                            var FeedChannel_email = FeedChannel_Detail.email;
                            var Profile_Pic = FeedChannel_Detail.Profile_Pic;
                            var From = "Status";
                            var Message = "Your request to Avail Offer, has been " + ResponseStatus + ", for the following listing!~" + ListingID + "~" + Response + "~" + From;
                            var UserFeedChannelID = ResponseByFeedChannelID;

                            var FeedChannelID = $("#user_FeedChannelID").val();
                            SendMessageNotification(FeedChannelID, UserFeedChannelID, Message, "Offers", "0", "0", Photo, Title);
                        
                            var ContactID = FeedChannel_Detail.ContactID;
                            var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
                            $("#SendMessage").attr("sendToFeedChannelID", ResponseByFeedChannelID);
                            $("#SendMessage").attr("sendToFeedChannelGroupID", ContactID);
                            $("#SendMessage").attr("participanttypeid", ParticipantTypeID);
                                             
                             Message = "You request to Avail Offer, has been " + ResponseStatus + ", for the following listing";
                            
                             SendgrapevineEmail(FeedChannel_email, FeedChannel_Name, ListingID, ResponseByFeedChannelID, Message, "Status");
                            //SinglePageApplyMessage("Status", MessageEmail);
                    }
                }
            });
        }
    }
    $(document).on("click", "#AvailOffer", function () {
        var ListingID = $(this).attr("ListingID");
        var ResponseButtonID = "22";
        var ResponseStatusID = "9";//Requested
        var ResponsebyListingID = "0";
        var ResponseByResponseStatusID = "0";
        var Starred = "0";
        var LabelID = "1";
        var ResponseText = "";
        var ResponseName = $("#user_name").val();
        var ResponseEmail = $("#user_email").val();
        var ResponseMobile = $("#user_mobile").val();
        var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        var LeadResponseStatusID = "44";//Checked Offer
        var ProjectID = $(this).attr("Project_id");
        var ResponseFeedChannelID = $("#user_FeedChannelID").val();
        //SaveProjectResponse("0", ProjectID, ResponseFeedChannelID, ResponseStatusID, "", "0", "", "");
        $.ajax({
            url: "/workplace/SaveProjectResponse",
            data: {
                ResponseID: "0", ProjectID: ProjectID, ResponseFeedChannelID: ResponseFeedChannelID, ResponseStatusID: LeadResponseStatusID, ResponseText: "",
                AssociateFeedChannelID: "0", ResponseChannelID: ""
            },
            success: function (Response) {
            }
        });
        if (ListingID == "" || ListingID == null || ListingID == undefined) {
            alert("Some Thing Wrong");
            return;
        }

        else {
            $.ajax({
                url: "/workplace/SaveUserResponse",
                data: { ListingID: ListingID, ResponseByFeedChannelID: ResponseByFeedChannelID, ResponsebyListingID: ResponsebyListingID, ResponseButtonID: ResponseButtonID, ResponseStatusID: ResponseStatusID, ResponseByResponseStatusID: ResponseByResponseStatusID, Starred: Starred, LabelID: LabelID, ResponseText: ResponseText, ResponseName: ResponseName, ResponseEmail: ResponseEmail, ResponseMobile: ResponseMobile },
                success: function (Response) {
                    var ListingByFeedChannelID = $("#AvailOffer").attr("ListingByFeedChannelID");
                    var Title = $("#user_name").val();
                    var Photo = $("#user_image").val();
                    var FeedChannel_Detail = GetUserName(ListingByFeedChannelID);
                    var FeedChannel_Name = FeedChannel_Detail.full_name;
                    var FeedChannel_email = FeedChannel_Detail.email;
                    var Profile_Pic = FeedChannel_Detail.Profile_Pic;
                    var Message = "You have received a request for Availing offer from " + ResponseName +" for the following listing!~" + ListingID + "~" + Response;

                    var UserFeedChannelID = $("#user_FeedChannelID").val();
                    SendMessageNotification(UserFeedChannelID, ListingByFeedChannelID, Message, "Offers", "0", "0", Photo, FeedChannel_Name);
                    //Message = Message.split("!");
                    //$("#TextMessage").val(Message[0]);
                    var ContactID = FeedChannel_Detail.ContactID;
                    var ParticipantTypeID = FeedChannel_Detail.ParticipantTypeID;
                    $("#SendMessage").attr("sendToFeedChannelID", ListingByFeedChannelID);
                    $("#SendMessage").attr("sendToFeedChannelGroupID", ContactID);
                    $("#SendMessage").attr("participanttypeid", ParticipantTypeID);
                    //PostFeed("SendMessage");
                    var MessageEmail = "You have received a request for Availing offer from " + ResponseName +" for the following listing:";
                    SendgrapevineEmail(FeedChannel_email, FeedChannel_Name, ListingID, ResponseByFeedChannelID, MessageEmail, "Apply");
                    SinglePageApplyMessage("Apply", MessageEmail);
                }
            });
        }

    });
    function SendgrapevineEmail(email, Name, ListingID, ResponseByFeedChannelID, Message, From) {
        $.ajax({
            type: "GET",
            url: "/workplace/SendEmailListingOffer",
            data: { Email: email, Name: Name, ListingID: ListingID, Message: Message, ResponseByFeedChannelID: ResponseByFeedChannelID, From: From },
            async: false,
            success: function (response) {
                //$("#GrapevineOTP").val(response);
                //$('#VerifyGrapeVineOTP').removeClass("disabled");
                //$("#loginnumber_otp").modal("open");
                //sessionStorage.setItem("OTP", response);
            }
        });
    }
    function SinglePageApplyMessage(From, Message) {
        var Data = $scope.SinglePageDetails;
        $("#TextMessage").val('<div>' + Message+'</div><div class="brds5px overflow_hidden border1pxinherit relative  orange-text text-darken-1 mb10px">'+
            '<a href="https://www.grapevine.work/workplace/JobsPage?ListingID=' + Data.ListingID + '&From=' + From +'" class= "absolute topleft0px wh100 waves-effect  modal-trigger"></a>'+
        '<div class="relative">'+        
        '  <img src="' + Data._BindImages[0].FeedObjectFilePath+'" dompx_prop="height" dompx_value="2" class="coversize w100  vam" style="height:180px;">'+
        '      <div class="absolute bg_trns_b_t_exlight white-text w100  bold padding10px f20px bottomleft0px">' + Data.ListingTitle+'</div></div>'+
        '  <div class="padding5px black-text">'+
        '      <div class="black-text">'+
        '          <div class=" f14px  mb5px   d-flex aligntop">'+
        '              <i class="fa fa-inr mr5px center-align f14px mw20px mt5  orange-text text-darken-1"></i>'+
            '              <div>' + Data.ListingContractType+''+
            '                  <span class="withdot_before">' + Data.ListingCommercial+'</span>'+
        '              </div>'+
        '          </div>'+
        '          <div class=" f14px  mb5px   d-flex aligntop   ">'+
        '              <i class="fa  fa-map-marker  center-align  mr5px f14px mw20px mt5  orange-text text-darken-1"></i>'+
            '              <div class="fg1">  ' + Data._BindJobFeedIDLocation.Locality + ',' + Data._BindJobFeedIDLocation.City +'</div>'+
        '              <i class="fa      fa-clock-o  center-align  mr5px f14px mw20px mt5 orange-text text-darken-1"></i>'+
            '              <div class="orange-text text-darken-1" >Expire : ' + Data.ExpiryDate+' </div>'+
        '          </div>'+
        '          <div class=" f14px  mb5px   d-flex aligntop   ">'+
        '              <i class="fa    fa-clock-o  center-align  mr5px f14px mw20px mt5  orange-text text-darken-1"></i>'+
            '              <div> ' + Data.DurationforSinglePage +'</div>'+
        '          </div>'+
        //'          <div class=" f14px  mb5px   d-flex aligntop   ">'+
        //'              <i class="fa  fa-thumb-tack  center-align  mr5px f14px mw20px mt5  orange-text text-darken-1"></i>'+
        //'              <a href="#!" class="orange-text waves-effect  fg1      bold4 whitespace_nowrap  f13px">'+
        //'                  Status : {{ x.ResponseStatus }}  <span class="mlr5px">|</span>  {{ x.StatusUpdateDateTime }}'+
        //    '</a></div>'+
            '</div > '+
            '</div>');
        PostFeed("SendMessage");
    }
    $(document).on("click", ".BindOnListingID", function (e) {
        var ListingID = $(this).attr("ListingID");
        $http.get("/workplace/GetAllListingOffer?ListingByFeedChannelID=0&ListingCategoryID=2&ListingID=" + ListingID + "&IgnoreMyListings=0&OnlyNonExpiredListingID=0&IsPosted=1").then(function mySuccess(response) {
            $scope.SinglePageDetails = response.data._BindJobListingValueUnit[0];
            //crm_feed_Get_FeedChannel_Details($scope.SinglePageApply.JobBrandbyFeedChannelID);
            //$(".ApplyShowHide").addClass("hide");
            var Latitude = $scope.SinglePageDetails._BindJobFeedIDLocation.Latitude;
            var Longitude = $scope.SinglePageDetails._BindJobFeedIDLocation.Longitude;
            if (Latitude != "" && Latitude != undefined && Latitude != null) {
                //initializeMap(Latitude, Longitude);
            }
            $(".ForMyListingShowHide").addClass("hide");
            $(".ForOtherShowHide").addClass("hide");
            $(".EditStatusShowHide").addClass("hide");
            setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)
        });
    });
    $(document).on("click", ".ResponseBindOnListingID", function (e) {
        var ListingID = $(this).attr("ListingID");
        $http.get("/workplace/GetAllListingOffer?ListingByFeedChannelID=0&ListingCategoryID=2&ListingID=" + ListingID + "&IgnoreMyListings=0&OnlyNonExpiredListingID=0&IsPosted=1").then(function mySuccess(response) {
            $scope.SinglePageDetails = response.data._BindJobListingValueUnit[0];
            var Latitude = $scope.SinglePageDetails._BindJobFeedIDLocation.Latitude;
            var Longitude = $scope.SinglePageDetails._BindJobFeedIDLocation.Longitude;
            if (Latitude != "" && Latitude != undefined && Latitude != null) {
                //initializeMap(Latitude, Longitude);
            }
            $(".ForMyListingShowHide").addClass("hide");
            $(".ForOtherShowHide").addClass("hide");
            $(".EditStatusShowHide").removeClass("hide");
            setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)
        });
        var Title = $(this).attr("Title");
        var mobile = $(this).attr("mobile");
        var email = $(this).attr("email");
        var FeedChnnelID = $(this).attr("FeedChnnelID");
        $(".BindStatus").attr("Name", Title);
        $(".BindStatus").attr("Email", email);
        $(".BindStatus").attr("Mobile", mobile);
        $(".BindStatus").attr("FeedChannel_ID", FeedChnnelID);
    });
    $scope.AllSingleOffer = function () {
        $scope.SinglePageDetails = this.x;
        $scope.SinglePageDetails.Location = this.y;
        if ($scope.SinglePageDetails.PromoCode != "") {
            $("#SinglePagePromo").prop("checked", false);
            $("#SinglePagePromoVal").addClass("hide");
        }
        if ($scope.SinglePageDetails.CustomInt2 == "2" && $scope.SinglePageDetails.CustomInt3 != '0') {
            OH_get_projects("", "1", $scope.SinglePageDetails.CustomInt3);
        }
        if ($scope.SinglePageDetails.CustomInt2 == "3" && $scope.SinglePageDetails.CustomInt3 != '0') {
            GetListingDetails($scope.SinglePageDetails.CustomInt3, "0");
        }
        $(".ForMyListingShowHide").addClass("hide");
        $(".ForOtherShowHide").removeClass("hide");
        $(".EditStatusShowHide").addClass("hide");
        $(".AddMediaShowHide").addClass("hide");
        $("#AvailOffer").attr("ListingID", $scope.SinglePageDetails.ListingID);
        $("#AvailOffer").attr("ListingByFeedChannelID", $scope.SinglePageDetails.ListingByFeedChannelID);
    }
    $scope.MySingleOffer = function () {
        $scope.SinglePageDetails = this.x;
        if ($scope.SinglePageDetails.PromoCode != "") {
            $("#SinglePagePromo").prop("checked", true);
            $("#SinglePagePromoVal").removeClass("hide");
        }
        if ($scope.SinglePageDetails.CustomInt2 == "2" && $scope.SinglePageDetails.CustomInt3 != '0') {
            OH_get_projects("", "1", $scope.SinglePageDetails.CustomInt3);
        }
        if ($scope.SinglePageDetails.CustomInt2 == "3" && $scope.SinglePageDetails.CustomInt3 != '0') {
            GetListingDetails($scope.SinglePageDetails.CustomInt3, "0");
        }
        $(".ForMyListingShowHide").removeClass("hide");
        $(".ForOtherShowHide").addClass("hide");
        $(".EditStatusShowHide").addClass("hide");
        $(".AddMediaShowHide").removeClass("hide");
        $(".BindStatus").attr("ListingID", $scope.SinglePageDetails.ListingID);
        $(".BindStatus").attr("ListingByFeedChannelID", $scope.SinglePageDetails.ListingByFeedChannelID);
    }
    $scope.ListingByDetails = function () {
        $scope.ListedDetails = this.x;
        var Data = $scope.ListedDetails;
        var FeedChannelID = Data.ListingByFeedChannelID;
        crm_feed_Get_FeedChannel_Details(FeedChannelID);
        GetOfferListedBy(FeedChannelID, "0", "0", "1", "1", "1", "");
    }
    function GetOfferListedBy(ListingByFeedChannelID, ListingID, IgnoreMyListings, OnlyNonExpiredListingID, IsPosted, SortOption, SearchString) {
        $http.get("/workplace/GetAllListingOffer?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=2&ListingID=" + ListingID + "&IgnoreMyListings=" + IgnoreMyListings + "&OnlyNonExpiredListingID=" + OnlyNonExpiredListingID + "&IsPosted=" + IsPosted + "&SortOption=" + SortOption + "&SearchString=" + SearchString).then(function mySuccess(response) {
                $scope.ListingByOffers = response.data;
            
           
                setTimeout(function () {
                    dom_pxvalue();
                }, 500);
            setTimeout(function () { screenlavel($("#singlecardcarousel")); }, 500)
        });
    }
    $(document).on("click", ".BindResponse", function (e) {
        var ResponseByFeedChannelID = $("#user_FeedChannelID").val();
        var ListingID = "0";
        var From = $(this).attr("From");
        if (From == "Profile") {
            ResponseByFeedChannelID = $("#user_FeedChannelID").val();
            crm_feed_Get_FeedChannel_Details(ResponseByFeedChannelID);
        }
        else {
            ResponseByFeedChannelID = "0";
            ListingID = $(this).attr("ListingID");
        }
        GetOfferPageResponse("0", "2", ResponseByFeedChannelID, ListingID);
    });

    function GetOfferPageResponse(ListingByFeedChannelID, ListingCategoryID, ResponseByFeedChannelID, ListingID) {
        $http.get("/workplace/GetOfferPageResponse?ListingByFeedChannelID=" + ListingByFeedChannelID + "&ListingCategoryID=" + ListingCategoryID + "&ResponseByFeedChannelID=" + ResponseByFeedChannelID + "&ListingID=" + ListingID).then(function mySuccess(response) {
            $scope.ResponseDetail = response.data;            
        });
    }
    $(document).on("click", ".BindStatus", function () {
        crm_get_feed_listing_Response_Status();
    });
    function crm_get_feed_listing_Response_Status() {
        $http.get("/workplace/crm_get_feed_listing_Response_Status?ListCategoryID=2").then(function mySuccess(response) {
            $scope.Response_Status = response.data;
        });
    }
    function crm_feed_Get_FeedChannel_Details(FeedChannelID) {
        $http.get("/workplace/crm_feed_Get_FeedChannel_Details?EntityFeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.FeedChannel_Details = response.data;
        });
    }
    $(document).on("change", "#OfferExpiryStatusRenew", function (e) {
        if ($(this).prop("checked")) {
            $(".ExpireDateShowHide").removeClass("hide");
        }
        else {
            $(".ExpireDateShowHide").addClass("hide");
        }
    });
    $(document).on("click", ".PostOfferListing", function (e) {
        var ListingID = $(this).attr("ListingID");
        var ActionId = $(this).attr("ActionId");
        var Active = "1";
        crm_update_feed_listing_for_job(ListingID, ActionId, Active, "", "", "");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".ExpireListing", function (e) {
        var ListingID = $(this).attr("ListingID");
        var ActionId = $(this).attr("ActionId");
        var Active = "0";
        crm_update_feed_listing_for_job(ListingID, ActionId, Active, "", "", "");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".StartStopOfferListing", function (e) {
        var ListingID = $(this).attr("ListingID");
        var ActionId = $(this).attr("ActionId");
        var Active = $(this).attr("Active");
        crm_update_feed_listing_for_job(ListingID, ActionId, Active, "", "", "");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SetRenew", function (e) {
        var ListingID = $(this).attr("ListingID");
        $(".RenewListing").attr("ListingID", ListingID);
    });
    $(document).on("click", ".RenewListing", function (e) {
        var ListingID = $(this).attr("ListingID");
        var RenewScheduleDate = $("#RenewScheduleDate").val();
        var RenewExpiryDate = $("#RenewExpiryDate").val();
        var ExpiryStatus = $("#ListingExpiryStatusRenew").prop("checked");
        if (ExpiryStatus == true) {
            ExpiryStatus = "1";
        }
        else {
            RenewExpiryDate = "";
            ExpiryStatus = "0";
        }
        var ActionId = "5";
        crm_update_feed_listing_for_job(ListingID, ActionId, "1", RenewScheduleDate, RenewExpiryDate, ExpiryStatus);
        $("#RenewListing").modal("close");
    });
    function crm_update_feed_listing_for_job(ListingID, ActionId, Active, RenewScheduleDate, RenewExpiryDate, ExpiryStatus) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_update_feed_listing_for_job",
            data: { ListingID: ListingID, ActionId: ActionId, Active: Active, RenewScheduleDate: RenewScheduleDate, RenewExpiryDate: RenewExpiryDate, ExpiryStatus: ExpiryStatus },
            success: function (data) {
                M.toast({ html: "Listing Updated." }, 1000);
                var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
                GetOffer(FeedChannelID, "0", "0", "0", "0", "1", "");
            }
        });
    }
    $(document).on("change", ".MarkComplete", function () {
        var Data = $scope.SinglePageDetails;
        var ListingID = Data.ListingID;
        var ListingTitle = Data.ListingTitle;
        var ScheduleDate = Data.ScheduleDateNormal;
        var ListingDescription = Data.ListingDescription;
        var ListingByFeedChannelID = Data.ListingByFeedChannelID;
        var FeedID = Data.FeedID;
        var Isposted = Data.Isposted;
        var AllowResponseDocument = Data.AllowResponseDocument;
        if (AllowResponseDocument == "True") {
            AllowResponseDocument = "1";
        }
        else {
            AllowResponseDocument = "0";
        }
        ScheduleDate = ScheduleDate.replace("/", " ");
        ScheduleDate = ScheduleDate.replace("/", " ");
        ScheduleDate = ScheduleDate.split(" ");
        ScheduleDate = ScheduleDate[2] + "-" + ScheduleDate[0] + "-" + ScheduleDate[1];
        if ($(this).prop("checked")) {
            var ExpiryDate = GetTodayDateTime();
            var Expires = "1";
            UpdateJobs(ListingID, FeedID, ListingByFeedChannelID, ListingTitle, ListingDescription, Isposted, ScheduleDate, Expires, ExpiryDate, "")
        }
        else {
            var ExpiryDate = "";
            var Expires = "0";
            UpdateJobs(ListingID, FeedID, ListingByFeedChannelID, ListingTitle, ListingDescription, Isposted, ScheduleDate, Expires, ExpiryDate, "")
        }
    });
    function UpdateJobs(ListingId, FeedID, FeedChannelID, ListingTitle, ListingDescription, Isposted, ScheduleDate, Expires, ExpiryDate, ListingTopicsIDList) {
        $.ajax({
            type: "GET",
            url: "/workplace/UpdateJobListing",
            async: false,
            data: {
                ListingId: ListingId, FeedID: FeedID, FeedChannelID: FeedChannelID, ListingCategoryID: "2", ListingTitle: ListingTitle, ListingHeadline: "",
                ListingDescription: ListingDescription, Isposted: Isposted, ScheduleDate: ScheduleDate, Expires: Expires, ExpiryDate: ExpiryDate, ListingTopicsIDList: ListingTopicsIDList
            },
            success: function (response) {
            }
        });
    }
    $(document).on("change", "#OfferContractType", function () {
        //var ListingCategoryID = $("#CommonJobsPages").attr("FeedListCategoryID");

        var typelist = $("#OfferContractType option:selected").attr("jobtypeattr");
        var ListingContractTypeID = $("#OfferContractType option:selected").attr("listingcontracttypeid");
            if (typelist == "Free Item or Service" || typelist == "Free Shipping" || typelist == "Custom") {
                $(".OfferValueShowHide").addClass("hide");
                $(".OfferValueTextShowhide").removeClass("hide");
                if (typelist == "Custom") {
                    $(".OfferValueTextShowhide").addClass("hide");
                }
            }
            else {
                if (typelist == "Percentage Off") {
                    $(".RupeesShowHide").addClass("hide");
                }
                else {
                    $(".RupeesShowHide").removeClass("hide");
                    $(".OfferValueShowHide").removeClass("hide");
                    $(".OfferValueTextShowhide").addClass("hide");
                }
                
            }
        

    });

    $(document).on("click", ".ChangeOfferSaleTypes", function () {
        var ChangeOfferSaleType = $(this).attr("changeoffersaletype");
        var value = $(this).attr("value");
        $("#RedeemOffer").val(ChangeOfferSaleType);
        $("#RedeemOffer").attr("Redeem", value);
        if (ChangeOfferSaleType == "In-Store Only") {
            $(".ReqWebsiteShowHide").addClass("hide");
            $(".OptionalWebsiteShowHide").removeClass("hide");
        }
        else if (ChangeOfferSaleType == "Online Only") {
            $(".ReqWebsiteShowHide").removeClass("hide");
            $(".OptionalWebsiteShowHide").addClass("hide");
        }
        else if (ChangeOfferSaleType == "In-Store and Online") {
            $(".ReqWebsiteShowHide").removeClass("hide");
            $(".OptionalWebsiteShowHide").addClass("hide");
        }
        M.updateTextFields();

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
    $(document).on("click", ".addjobquestion", function () {
        $("#jobtextarea").val('');
        $("#jobdone").attr("question", "addjobque");
    });
    $(document).on("click", "#jobdone", function () {
        var valueattr = $(this).attr("question");
        var QuestionID = $(this).attr("questionid");

        if (QuestionID == null || QuestionID == "" || QuestionID == undefined) {
            QuestionID = 0;
        }
        if (valueattr == "addjobque") {
            var addjobquestion = $("#jobtextarea").val();
            var QuesType = $(this).attr("QuesType");
            var length = $(".questionjobedit").find(".OpenQuesModal").length;
            $(".questionjobedit").append('<a href="#freetext_forquestion"  class="modal-trigger d-flex alignv paddingtb10px borderbottom1pxed avilablestartclass OpenQuesModal" QuesType="Edit" QuesTypeEdit=' + QuesType + ' length=' + length + ' addjobquestion=' + addjobquestion + '> <div class=" fg1 avilablestartclass "><span>' + addjobquestion + '</span></div><i class="material-icons c_black ">edit</i></a>');
        }
    });
    $(document).on("click", ".deletetempQues", function () {
        var Length = $(this).attr("length");
        $(".questionjobedit").find(".OpenQuesModal[length='" + Length + "']").remove();
    });
    $(document).on("change", "#OfferExpiryStatus", function () {
        if ($(this).prop("checked")) {
            $(".ExpireDateShowHide").removeClass("hide");
        }
        else {
            $(".ExpireDateShowHide").addClass("hide");
        }
    });
    $(document).on("change", "#OfferPhoto", function () {
        var fileUpload = $(this).get(0);
        var files = fileUpload.files;
        //$(this).parent().addClass("Image");
        $("#OfferPhotosrc").attr("src", URL.createObjectURL(files[0]));
    });
    $(document).on("change", ".SelectTopicCreate", function () {
        var FeedListTopicID = $(this).attr("FeedListTopicID");
        var FeedListTopic = $(this).attr("FeedListTopic");

        $("#OfferCategory").html(FeedListTopic);
        $("#OfferCategory").attr("FeedListTopicID", FeedListTopicID);
    });
    $(document).on("click", "#Getcurrentlocation", function (e) {
        window.location.href = "intent://CheckInFlag=0&FeedID=0#Intent;scheme=http;";
        ode_get_current_location();
    });
    $(document).on("click", ".SetProjData", function (e) {
        var ProjectLogo = $(this).attr("ProjectLogo");
        var Project_id = $(this).attr("Project_id");
        var Project_Name = $(this).attr("Project_Name");
        $(".OfferOnRb").prop("checked", false);
        $(".OfferOnRb[value='2']").prop("checked", true);
        $("#ProjectLogoOffer").attr("src", ProjectLogo);
        $("#ProjectNameOffer").attr("Project_id", Project_id);
        $("#ProjectNameOffer").html(Project_Name);
    });
    $(document).on("keyup", "#BindProjectList", function (e) {
        var Name = $(this).val();
        if (Name.length > 2) {
            OH_get_projects(Name,"1","0");

        }
    });
    $(document).on("change", ".ListCategoryOffer", function (e) {
        var FeedListCategoryID = $(this).attr("FeedListCategoryID");
        var FeedListCategory = $(this).attr("FeedListCategory");
        $(".CatName").attr("FeedListCategoryID", FeedListCategoryID);
        $(".CatName").html(FeedListCategory);
    });
    $(document).on("click", ".BindListCat", function (e) {
        ListCat();
    });
    function ListCat() {
        $http.get("/workplace/GetCommonJobListingPage").then(function mySuccess(response) {
            $scope.ListCategory = response.data;
        });
    }
    $(document).on("click", ".SetListingData", function (e) {
        var ListingLogo = $(this).attr("ListingLogo");
        var ListingID = $(this).attr("ListingID");
        var ListingTitle = $(this).attr("ListingTitle");
        var ListingDescription = $(this).attr("ListingDescription");
        $(".OfferOnRb").prop("checked", false);
        $(".OfferOnRb[value='3']").prop("checked", true);
        $("#ListingLogoOffer").attr("src", ListingLogo);
        $(".ListingNameID").attr("ListingID", ListingID);
        $(".ListingNameDesc").html(ListingTitle);
        //$(".ListingNameDesc").html(ListingDescription);
    });
    $(document).on("click", ".BindListingsList", function (e) {
        var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
        if (FeedChannelID == undefined) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var ListingCategoryID = $(".CatName").attr("FeedListCategoryID");
        AllListingsList(FeedChannelID, ListingCategoryID,"1","");
    });
    $(document).on("click", ".KeyupListingsList", function (e) {
        var SearchString = $(this).val();
        if (SearchString.length > 3) {
            var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
            if (FeedChannelID == undefined) {
                FeedChannelID = $("#user_FeedChannelID").val();
            }
            var ListingCategoryID = $(".CatName").attr("FeedListCategoryID");

            AllListingsList(FeedChannelID, ListingCategoryID, "1", SearchString);
        }        
    });

    function AllListingsList(FeedChannelID, ListingCategoryID, PageID, SearchString) {
        $http.get("/workplace/AllListingsList?FeedChannelID=" + FeedChannelID + "&ListingCategoryID=" + ListingCategoryID + "&PageID=" + PageID + "&SearchString=" + SearchString).then(function mySuccess(response) {
            $scope.ListingList = response.data;
            
        });
    }
    $(document).on("click", ".BindStockunits", function (e) {
        //var TopicID = $(this).val();
        var TopicID = $("#OfferCategory").attr("FeedListTopicID");
        if (TopicID != undefined && TopicID != "") {
            Getcrm_get_feed_stockunits("0", "", TopicID);
        }
        else {
            $("#Stock_UnitItems").modal("close");
            M.toast({ html: "select Category" }, 1000);
        }
    });
    $(document).on("click", "#KeyupStockunits", function (e) {
        var SearchString = $(this).val();
        if (SearchString.length > 2) {
            var TopicID = $("#OfferCategory").attr("FeedListTopicID");
            if (TopicID != undefined && TopicID != "") {
                Getcrm_get_feed_stockunits("0", SearchString, TopicID);
            }
        }
        
    });
    $(document).on("click", ".SelectStockUnit", function (e) {
        var StockUnitID = $(this).attr("StockUnitID");
        var StockUnitName = $(this).attr("StockUnitName");
        $("#OfferStockUnit").html(StockUnitName);
        $("#OfferStockUnit").attr("StockUnitID", StockUnitID);
        $(".OfferOnRb").prop("checked", false);
        $(".OfferOnRb[value='1']").prop("checked", true);
    });
    function Getcrm_get_feed_stockunits(FeedChannelID, SearchString, TopicID) {
        $http.get("/workplace/Getcrm_get_feed_stockunits?VendorFeedChannelID=" + FeedChannelID + "&SearchString=" + SearchString + "&TopicID=" + TopicID).then(function mySuccess(response) {
            $scope.StockUnitList = response.data;
            
        });
    }

    $(document).on("click", ".BindStockVariant", function (e) {
        //var TopicID = $(this).val();
        var StockUnitID = $("#OfferStockUnit").attr("StockUnitID");
        if (StockUnitID != undefined && StockUnitID != "") {
            crm_get_feed_stockunit_Variant(StockUnitID);
        }
    });
    $(document).on("click", ".SelectStockUnitVariant", function (e) {
        var StockUnitVariantID = $(this).attr("StockUnitVariantID");
        var StockUnitVariantText = $(this).attr("StockUnitVariantText");
        $("#OfferStockUnitVariant").html(StockUnitVariantText);
        $("#OfferStockUnitVariant").attr("StockUnitVariantID", StockUnitVariantID);
    });
    function crm_get_feed_stockunit_Variant(StockUnitID) {
        $http.get("/workplace/crm_get_feed_stockunit_Variant?StockUnitID=" + StockUnitID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            $scope.StockUnitVariantList = Data.table1;
        });
    }
    $(document).on("click", ".BindProjectList", function (e) {
        OH_get_projects("", "1","0");
    });
    function OH_get_projects(ProjectName, PageID, ProjectID,Mode) {
        $http.get("/workplace/OH_get_projects?ProjectName=" + ProjectName + "&PageID=" + PageID + "&ProjectID=" + ProjectID).then(function mySuccess(response) {
            var Data = $.parseJSON(response.data.ActionResult.result);
            if (ProjectID == "0") {
                $scope.ProjectList = Data.table;
            }
            else {
                $scope.ProjectData = Data.table;
                if (Mode == "Edit") {
                    $("#ProjectLogoOffer").attr("src", $scope.ProjectData[0].projectlogo);
                    $("#ProjectNameOffer").html($scope.ProjectData[0].project_name);
                }
            }
        });
    }
    function GetListingDetails(ListingID, ListingCategoryID,Mode) {
        $http.get("/workplace/GetListingDetails?ListingID=" + ListingID + "&ListingCategoryID=" + ListingCategoryID).then(function mySuccess(response) {
            $scope.ListingData = response.data;
            if (Mode == "Edit") {
                $(".CatName").html($scope.ListingData.ListingCategory);                
                $("#ListingLogoOffer").attr("src", $scope.ListingData.FeedObjectFilePath);
                $(".ListingNameDesc").html($scope.ListingData.ListingTitle);
            }
        });
    }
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
                $("#LocationAutoComplete").attr("Latitude", latitude);
                $("#LocationAutoComplete").attr("Longitude", longitude);
                $("#LocationAutoComplete").val(Address);
                $("#CreateOfferMap").html(Address);
                initializeMap(latitude, longitude);
            },
            error: function (response) {
            }
        })
    }
    $scope.EditOffer = function () {
        var Data = this.x;
        $scope.ListingID = Data.ListingID;
        var FeedChannelID = Data.FeedChannelID;
        var FeedID = Data.FeedID;
        //var ListingTitle = Data.ListingTitle;
        //var ListingHeadLine = Data.ListingHeadLine;
        //var ListingDescription = Data.ListingDescription;
        var ListingStatus = Data.ListingStatus;
        //var ListingContractType = Data.ListingContractType;
        //var ListingContractTypeId = Data.ListingContractTypeId;
        //var Websitelink = Data.Websitelink;
        
        //var ListingValueFrom = Data.ListingValueFrom;
        //var ListingValueTo = Data.ListingValueTo;
        var ListingByFeedChannelID = Data.ListingByFeedChannelID;
        //var CustomNvarchar1 = Data.CustomNvarchar1;
        //var CustomInt1 = Data.CustomInt1;
        //var CustomInt2 = Data.CustomInt2;
        //var CustomInt3 = Data.CustomInt3;
        //var ExpiryDate = Data.ExpiryDate;
        //var ScheduleDate = Data.ScheduleDate;

        

        var CustomNvarchar2 = Data.CustomNvarchar2;
        $("#RedeemOffer").attr("Redeem", CustomNvarchar2);
        if (CustomNvarchar2 == "1") {
            $("#RedeemOffer").val("In-Store Only");
            $(".ReqWebsiteShowHide").addClass("hide");
            $(".OptionalWebsiteShowHide").removeClass("hide");
        }
        else if (CustomNvarchar2 == "2") {
            $("#RedeemOffer").val("Online Only");
            $(".ReqWebsiteShowHide").removeClass("hide");
            $(".OptionalWebsiteShowHide").addClass("hide");
        }
        else if (CustomNvarchar2 == "3") {
            $("#RedeemOffer").val("In-Store and Online");
            $(".ReqWebsiteShowHide").removeClass("hide");
            $(".OptionalWebsiteShowHide").addClass("hide");
        }
        if ($(".ReqWebsiteShowHide").hasClass("hide")) {
            $("#AddwebsiteOptional").val(Data.Websitelink);
        }
        else {
            $("#Addwebsite").val(Data.Websitelink);
        }
        $("#OfferTitle").val(Data.ListingTitle);
        $("#OfferHeadline").val(Data.ListingHeadLine);
        $("#OfferContractType option[value='" + Data.ListingContractTypeId + "']").attr("selected", "selected");
        $("#OfferValueFrom").val(Data.ListingValueFrom);
        $("#OfferValueTo").val(Data.ListingValueTo);
        $("#OfferValueText").val(Data.CustomNvarchar1);
        $(".OfferUseType[value='" + Data.CustomInt1 + "']").prop("checked", true);
        var FeedObjectFilePath = Data._BindImages[0].FeedObjectFilePath;
        $("#OfferPhotosrc").attr("src", FeedObjectFilePath);

        var Latitude = Data._BindJobFeedIDLocation.Latitude;
        var Longitude = Data._BindJobFeedIDLocation.Longitude;
        //var LocalityID = Data._BindJobFeedIDLocation.LocalityID;
        //var PlaceID = Data._BindJobFeedIDLocation.PlaceID;
        //var City = Data._BindJobFeedIDLocation.City;
        //var Locality = Data._BindJobFeedIDLocation.Locality;
        var Place = Data._BindJobFeedIDLocation.Place;
        $("#LocationAutoComplete").attr("Latitude", Latitude);
        $("#LocationAutoComplete").attr("Latitude", Longitude);
        $("#LocationAutoComplete").val(Place);
        $("#CreateOfferMap").html(Place);
        initializeMap(Latitude, Longitude);

        $("#OfferScheduleDate").val(Data.ScheduleDate);
        $("#OfferExpiryDate").val(Data.ExpiryDate);
        var Expires = Data.Expires;
        if (Expires == 1) {
            $("#OfferExpiryStatus").prop("checked", true);
            $(".ExpireDateShowHide").removeClass("hide");
        }
        else {
            $("#OfferExpiryStatus").prop("checked", false);
            $(".ExpireDateShowHide").addClass("hide");
        }
        $("#AddionalOfferInfo").val(Data.ListingDescription);
        $("#TermsandConditons").val(Data.CancellationPolicy);
        $("#Promocode").val(Data.PromoCode);
        var CustomInt2 = Data.CustomInt2;
        var CustomInt3 = Data.CustomInt3;
        $(".OfferOnRb[value='" + CustomInt2 + "']").prop("checked", true);
        
        if (CustomInt2 != undefined) {
            if (CustomInt2 == "2") {
                $("#ProjectNameOffer").attr("Project_id", CustomInt3);
                OH_get_projects("", "1", CustomInt3, "Edit");
            }
            else if (CustomInt2 == "3") {
                $(".ListingNameID").attr("ListingID", CustomInt3);
                GetListingDetails(CustomInt3, "0","Edit");
            }
            else if (CustomInt2 == "1") {
                var ListingTopicID = Data._BindJobFeedIDTable3.ListingTopicID;
                var FeedListTopic = Data._BindJobFeedIDTable3.FeedListTopic;
                $("#OfferStockUnit").attr("StockUnitID", Data.StockUnitID);
                $("#OfferStockUnitVariant").attr("StockUnitVariantID", Data.StockUnitVariantID);
                $(".SelectTopicCreate:checked").attr("FeedListTopicID", ListingTopicID);
                $("#OfferCategory").html(FeedListTopic);
                $("#OfferCategory").attr("FeedListTopicID", ListingTopicID);
                $("#OfferStockUnit").html(Data.StockUnitName);
                $("#OfferStockUnitVariant").html(Data.StockUnitModel);
            }
        }
        M.updateTextFields();
    }
    $(document).on("click", "#SaveOffers", function () {
        var Mode = $(this).attr("Mode");
        var ListingId = "0";
        var FeedID = "0";
        var FeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannel_ID");
        if (FeedChannelID == undefined) {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        //var FeedChannelID = $("#selectedGroupPagesandWorkTeams").attr("feedchannel_id");

        if (Mode == "Edit") {
            ListingId = $(this).attr("ListingID");
            FeedID = $(this).attr("FeedID");
            FeedChannelID = $(this).attr("feedchannelid");
        }
        if (urlParam("From") == "Create") {
            FeedChannelID = urlParam("FeedChannelID");
        }
        var LoginID = $("#selectedGroupPagesandWorkTeams").attr("feedchannelcontactid");
        var ListingCategoryID = "2";

        var ListingTitle = $("#OfferTitle").val();
        var ListingHeadline = $("#OfferHeadline").val();
        var ListingDescription = $("#AddionalOfferInfo").val();
        //var ResponseContactFeedChannelID = $("#selectedGroupPagesandWorkTeams").attr("feedchannelcontactid");
        var ResponseContactFeedChannelID = $("#SelectResponsePageGroup").attr("FeedChannelContactID");
        if (ResponseContactFeedChannelID == undefined) {
            if (FeedChannelID == $("#user_FeedChannelID").val()) {
                ResponseContactFeedChannelID = $("#customer_applicant").val();
            }
            else {
                ResponseContactFeedChannelID = "";
            }
        }
        var insertmode = "0";
        var listingcontracttypeid = $("#OfferContractType option:selected").attr("listingcontracttypeid");
        
        var ActionButtonID = $("#selectedButtonID").attr("toolbarbuttonid");
        if (ActionButtonID == null || ActionButtonID == "" || ActionButtonID == undefined) {
            ActionButtonID = 22;
        }
        var ListingValueFrom = $("#OfferValueFrom").val();
        var ListingValueTo = $("#OfferValueTo").val();

        var CustomNvarchar2 = $("#RedeemOffer").attr("Redeem");
        var CustomInt1 = $(".OfferUseType:checked").attr("value");
        var CustomNvarchar1 = $("#OfferValueText").val();
        //var SellerNote = selectedoffertypevalue+":"+OfferUserType + ":" + OfferValueText;
        var Addwebsite = "";
        if ($(".ReqWebsiteShowHide").hasClass("hide")) {
            Addwebsite = $("#AddwebsiteOptional").val();
        }
        else {
            Addwebsite = $("#Addwebsite").val();
        }
        var TermsandConditons = $("#TermsandConditons").val();
        var PromoCode = $("#Promocode").val();
        var QuestionText = "";
        var ScheduleDate = $("#OfferScheduleDate").val();
        var ExpiryDate = $("#OfferExpiryDate").val();
        if (ScheduleDate == "") {
            M.toast({ html: "select Schedule Date." }, 1000);
            return false;
        }
        var Expires = 0;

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
        var CheckInFlag = 0;
        var place_id = getplaceId(Latitude, Longitude, '', '', '', '', '');
        if (place_id == undefined) {
            place_id = 0;
        }

        var LocalityID = GetLocalityID(Place);
        if (LocalityID == undefined) {
            LocalityID = 0;
        }
        var IsPosted = "0";
        if ($("#OfferExpiryStatus").prop("checked") == true) {
            Expires = 1;
        }
        else {
            Expires = 0;
            ExpiryDate = "";

        }
        Place = $("#LocationAutoComplete").val();
        var OfferApplicablityID = $(".OfferOnRb:checked").attr("value");
        var CustomInt3 = "0";
        var StockUnitID = "0";
        var StockUnitVariantID = "0";
        var ListingTopicsIDList = "0";
        if (OfferApplicablityID != undefined) {
            if (OfferApplicablityID == "2") {
                CustomInt3 = $("#ProjectNameOffer").attr("Project_id");
            }
            else if (OfferApplicablityID == "3") {
                CustomInt3 = $(".ListingNameID").attr("ListingID");
            }
            else if (OfferApplicablityID == "1") {
                StockUnitID = $("#OfferStockUnit").attr("StockUnitID");
                StockUnitVariantID = $("#OfferStockUnitVariant").attr("StockUnitVariantID");
                ListingTopicsIDList = $(".SelectTopicCreate:checked").attr("FeedListTopicID");
            }
        }
        //var StockUnitID = $("#OfferStockUnit").attr("StockUnitID");
        //var StockUnitVariantID = $(".SelectTopicCreate:checked").attr("FeedListTopicID");
        if (StockUnitID == "" || StockUnitID == null || StockUnitID == undefined) {
            StockUnitID = "0";
        }
        if (StockUnitVariantID == "" || StockUnitVariantID == null || StockUnitVariantID == undefined) {
            StockUnitVariantID = "0";
        }
        if (ListingTopicsIDList == "" || ListingTopicsIDList == null || ListingTopicsIDList == undefined) {
            ListingTopicsIDList = "0";
        }
        if (FeedChannelID == "" || FeedChannelID == null || FeedChannelID == undefined) {
            alert("Some Thing Wrong");
            return false;
        }        
        else if (listingcontracttypeid == "" || listingcontracttypeid == null || listingcontracttypeid == undefined) {
            alert("Please Offer Type");
            return false;
        }
        else {
            $.ajax({
                type: "POST",
                url: "/workplace/SaveOffer",
                data: {
                    ListingId: ListingId, FeedID: FeedID, FeedChannelID: FeedChannelID, ListingCategoryID: ListingCategoryID, ListingTitle: ListingTitle, ListingHeadline: ListingHeadline, ListingDescription: ListingDescription,
                    ResponseContactFeedChannelID: ResponseContactFeedChannelID, insertmode: insertmode, listingcontracttypeid: listingcontracttypeid, ActionButtonID: ActionButtonID,
                    QuestionText: QuestionText, ExpiryDate: ExpiryDate, Expires: Expires, ScheduleDate: ScheduleDate, ListingTopicsIDList: ListingTopicsIDList, Longitude: Longitude,
                    Latitude: Latitude, LocalityID: LocalityID, Place: Place, place_id: place_id, CheckInFlag: CheckInFlag, PlaceName: PlaceName, TermsandConditons: TermsandConditons, IsPosted: IsPosted,
                    ListingValueFrom: ListingValueFrom, ListingValueTo: ListingValueTo, WebsiteLink: Addwebsite, PromoCode: PromoCode, CustomInt1: CustomInt1, CustomNvarchar1: CustomNvarchar1,
                    CustomNvarchar2: CustomNvarchar2, CustomInt2: OfferApplicablityID, CustomInt3: CustomInt3, StockUnitID: StockUnitID, StockUnitVariantID: StockUnitVariantID
                },
                async: false,
                beforeSend: function () {
                },
                success: function (response) {
                    if (response.ListingId != null && response.FeedID != null) {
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
                        M.toast({ html: "Offer Saved." }, 1000);
                        $("#createofferfield").modal("close");
                        $("#createofferfield_secondpage").modal("close");
                        UpdateOfferPic(response.FeedID, ListingId);
                    }
                    else {
                        M.toast({ html: "Something Went Wrong." }, 1000);
                    }


                },
                error: function (data) {
                    alert("Something Went Wrong...");

                }
            });
        }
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
                //Place_ID = response;
            },
            error: function (data) {
                alert("Something Went Wrong...");
            }
        });
    }
    function UpdateOfferPic(FeedID, ListingId) {
        var fileUpload = $("#OfferPhoto").get(0);
        var FeedObjectFilePath = $(this).prev().attr("src");
        var FileName = "";
        var files = fileUpload.files;
        //   DeleteImageFromBucket(FeedchannelId, FeedObjectFilePath);
        if (window.FormData !== undefined) {

            var fileUpload = $("#OfferPhoto").get(0);
            var files = fileUpload.files;
            //var Propertyid = fileUpload.attributes[3].nodeValue
            // Create FormData object
            var fileData = new FormData();

            // Looping over all files and add it to FormData object
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);

                FileName = files[i].name;
            }
            $.ajax({
                cache: false,
                type: "POST",
                url: '/workplace/UploadJobImages?FeedID=' + FeedID + '&type=1&ObjectSourceID=2&ListingId=' + ListingId,
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (data) {

                }
            });
        }
        FileUploaderOffer("9", FeedID, FileName);        
    }

    function FileUploaderOffer(WebsiteID, FilePath, FileName) {
        {
            var fileUpload = $("#OfferPhoto").get(0);
            var files = fileUpload.files;
            var fileData = new FormData();
            for (var i = 0; i < files.length; i++) {
                fileData.append(files[i].name, files[i]);
            }
            $.ajax({
                url: "/workplace/SendFileToFTPByUser?FolderPath=" + FilePath + "&website_id=" + WebsiteID + "&FileName=" + FileName,
                type: "POST",
                contentType: false, // Not to set any content header
                processData: false, // Not to process data
                data: fileData,
                success: function (result) {

                },
                error: function (err) {
                    // alert(err.statusText);
                }
            });
        }
    }
    //Settings
    $(document).on("click", ".SaveSettings", function () {
        crm_insert_feed_listing_response_preferences();
    });
    function crm_insert_feed_listing_response_preferences() {
        var Global = $("#GlobalSearchOffer").prop("checked");
        var DistanceinKM = $("#OfferDistanceKm").val();
        var lat = $("#Latitude").val();
        var Lng = $("#Longitude").val();
        if (Global == true) {
            DistanceinKM = "0";
            Global = "1";
        }
        else {
            Global = "0";
            lat = $("#OfferPreferences").attr("Latitude");
            Lng = $("#OfferPreferences").attr("Longitude");
            if (lat == undefined || lat == "" || lat == "0" || lat == null) {
                lat = $("#Latitude").val();
                Lng = $("#Longitude").val();
            }
        }
        var FeedChannelID = $("#user_FeedChannelID").val();        
        var ListingTopicPreferences = "";
        $(".SelectTopicPreferences:checked").each(function () {
            if (ListingTopicPreferences == "") {
                ListingTopicPreferences = $(this).attr("value");
            }
            else {
                ListingTopicPreferences = ListingTopicPreferences + "," + $(this).attr("value");
            }
        });
        var ListingTitlePreferences = "";
        $(".DivSelectTitle").find(".AppendTitle").each(function () {
            if (ListingTitlePreferences == "") {
                ListingTitlePreferences = $(this).attr("value");
            }
            else {
                ListingTitlePreferences = ListingTitlePreferences + "," + $(this).attr("value");
            }
        });
        var ListingCategoryID = "2";
        var LastUsedFeedChannelID = $("#SelectResponsePageGroup").attr("feedchannel_id");
        if (LastUsedFeedChannelID == "null" || LastUsedFeedChannelID == "" || LastUsedFeedChannelID == undefined || LastUsedFeedChannelID == "0") {
            LastUsedFeedChannelID = $("#user_FeedChannelID").val();
        }

        var ListingContractType = [];
        $(".SelectJobTypePrefrences:checked").each(function () {
            var value = $(this).attr("listingcontracttypeid");
            ListingContractType.push(value);
        });
        var ListingContractTypeID = ListingContractType.join(",");
        var LocalityID = $("#OfferPreferences").attr("LocalityID");
        var CityID = $("#OfferPreferences").attr("CityID");        
        $.ajax({
            type: "GET",
            url: "/workplace/ode_Insert_Contact_CurrentLocation",
            data: {
                PlaceID: "", Formatted_address: "",
                Placename: "", CityID: "", LocalityID: "",
                ContactID: "", Latitude: lat, Longitude: Lng,
                Distance: "", LocationMode: "CurrentLocationMode",
                PlaceIDjson: "", FeedID: "", CheckINFlag: ""
            },
            async: false,
            success: function (response) {
                var result = $.parseJSON(response.ActionResult.result).table;
                CityID = result[0].cityid;
                LocalityID = result[0].localityid;
            }
        });
        var currentLocationFlag = $("#CurrentLocationSlider").prop("checked");
        if (currentLocationFlag == true) {
            currentLocationFlag = "1";
        }
        else {
            currentLocationFlag = "0";
        }
        $.ajax({
            url: "/workplace/crm_insert_feed_listing_response_preferences",
            type: "GET",
            data: {
                ActionType: "Insert", FeedChannelID: FeedChannelID, ListingTitlePreferences: ListingTitlePreferences, ListingTopicPreferences: ListingTopicPreferences,
                DistanceinKM: DistanceinKM, Global: Global, ListingCategoryID: ListingCategoryID, LastUsedFeedChannelID: LastUsedFeedChannelID,
                PreferredBrandFeedchannelIDs: "", ListingContractTypeID: ListingContractTypeID, ListingValueCurrency: 'INR', ListingValuefrom: "0",
                ListingValueTo: "10000000000", lat: lat, Lng: Lng, ListingValueUnit: "0", ProfileStatus: "", LocalityID: LocalityID, CityID: CityID, HideMyProfile: "0",
                MediaFeedID: "0", currentLocationFlag: currentLocationFlag
            },
            async: false,
            success: function (response) {
                M.toast({ html: "Setting Saved." }, 1000);
                //Get_ProfileStatuspreferences(FeedChannelID);
            }
        });
    }
    $(document).on("change", "#GlobalSearchOffer", function () {
        if ($(this).prop("checked") == true) {
            $(".GlobalSearchDistance").addClass("disabled-content");
            $("#OfferDistanceKm").val(0);
        }
        else {
            $(".GlobalSearchDistance").removeClass("disabled-content");
        }
    });
    $(document).on("keyup", ".SearchTitleSettings", function () {
        var Title = $(this).val();
        if (Title.length > 1) {
            OfferTitleFilter(Title);
        }
    });
    $(document).on("change", ".SettingSelectTitle", function () {
        var Text = $(this).attr("Title");
        var value = $(this).attr("Title");
        $(".DivSelectTitle").append("<div class='chip d-flex-inline alignv AppendTitle' value='" + value + "'><div>" + Text + "</div> <i class='material-icons ml5px close'>close</i></div>")

    });
    $(document).on("change", ".FilterSelectTitle", function () {
        var Title = "";
        if (Title == "") {
            $(".FilterSelectTitle:checked").each(function () {
                if (Title == "") {
                    Title = $(this).attr("Title");
                }
                else {
                    Title = Title + "," + $(this).attr("Title");
                }
            });
        }
        $(".FilterDivTitle").val(Title);
    });
    $(document).on("change", ".FilterSelectTopic", function () {
        var FeedListTopic = "";
        var FeedListTopicID = "";
        if (FeedListTopic == "") {
            $(".FilterSelectTopic:checked").each(function () {
                if (FeedListTopic == "") {
                    FeedListTopic = $(this).attr("FeedListTopic");
                    FeedListTopicID = $(this).attr("value");
                }
                else {
                    FeedListTopic = FeedListTopic + "," + $(this).attr("FeedListTopic");
                    FeedListTopicID = FeedListTopicID + "," + $(this).attr("value");
                }
            });
        }
        $(".DivTopic").html(FeedListTopic);
        $(".DivTopic").attr("FeedListTopicID", FeedListTopicID);
    });
    function OfferTitleFilter(SearchText) {
        $http.get("/workplace/JobTitleFilter?SearchText=" + SearchText + "&FeedListCategoryID=2").then(function mySuccess(response) {
            $scope.OfferTitleFilter_data = response.data;
        });
    }
    function Getcrm_feed_ListTopic(FeedListCategoryID, LeafLevelOnly, TopLevelOnly, SearchString) {
        $http.get("/workplace/Getcrm_feed_ListTopic?FeedListCategoryID=" + FeedListCategoryID + "&LeafLevelOnly=" + LeafLevelOnly + "&TopLevelOnly=" + TopLevelOnly + "&SearchString=" + SearchString).then(function mySuccess(response) {
            $scope.Feed_ListTopic = response.data;
            $scope.Getcrm_feed_ListTopic = response.data;
            setTimeout(function () {
                dom_pxvalue();
            }, 500);
        });
    }
    $(document).on("click", ".BindSettings", function (e) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        Get_preferences(FeedChannelID);
    });
    function Get_preferences(FeedChannelID) {
        $http.get("/workplace/Get_listing_response_preferences?ActionType=Get&FeedChannelID=" + FeedChannelID + "&ListingCategoryID=2").then(function mySuccess(response) {
            $scope.SettingPreferences = response.data;
            var Data = $scope.SettingPreferences;
            if (Data.length > 0) {
                var Global = Data[0].Global;
                var DistanceinKM = Data[0].DistanceinKM;
                if (Global == "True") {
                    $("#GlobalSearchOffer").prop("checked", true);
                    $(".GlobalSearchDistance").addClass("disabled-content");
                }
                else {
                    $("#GlobalSearchOffer").prop("checked", false);
                    $(".GlobalSearchDistance").removeClass("disabled-content");
                }
                var CurrentLocationFlag = Data[0].CurrentLocationFlag;
                if (CurrentLocationFlag == "0") {
                    $("#GlobalSearchVehicle").prop("checked", false);
                }
                else {
                    $("#GlobalSearchVehicle").prop("checked", true);
                }
                $("#OfferDistanceKm").val(DistanceinKM);
                $(".Offer_mxdistance").html(DistanceinKM);
                $("#OfferPreferences").attr("Latitude", Data[0].Lat);
                $("#OfferPreferences").attr("Longitude", Data[0].Lng);
                initializeMap(Data[0].Lat, Data[0].Lng);                            
                $.each(Data[0]._ListingTopicPreference, function (i) {
                    $(".SelectTopicPreferences[value='" + Data[0]._ListingTopicPreference[i].ListingTopicPreferences + "']").prop("checked", true);
                })
                if (Data[0].ListingContractTypeID != null) {
                    $(".SelectJobTypePrefrences[listingcontracttypeid='" + Data[0].ListingContractTypeID + "']").prop("checked", true);
                }

            }
        });
    }
    $(document).on("click", ".SelectGroupPageForManage", function () {
        var FeedChannelParticiapntTypeID = $(this).attr("feedchannelparticiapnttypeid");
        var FeedChannelContactID = $(this).attr("feedchannelcontactid");
        var FeedChannel_ID = $(this).attr("feedchannel_id");
        var FeedChannelTitle = $(this).attr("feedchanneltitle");
        var Logo = $(this).attr("Logo");
        var alt_firstleter = $(this).attr("firstleter");
        $("#SelectResponsePageGroup").html(FeedChannelTitle);
        $("#SelectResponsePageGroup").attr("FeedChannel_ID", FeedChannel_ID);
        $("#ChannelLogo").attr("src", Logo);
        $("#ChannelLogo").attr("alt_firstleter", alt_firstleter);
        InsertListing_user_preferences(FeedChannel_ID);
        $("#ShowAllGroupandPages").modal("close");
    });
    ////Channel end
    function InsertListing_user_preferences(ManageFeedChannelID) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/InsertListing_user_preferences?ActionType=insert&FeedChannelID=" + FeedChannelID + "&ListingCategoryID=2&ManageFeedChannelID=" + ManageFeedChannelID + "&ListingID=0").then(function mySuccess(response) {

        });
    }
    function GetListing_user_preferences() {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $.ajax({
            type: "GET",
            url: "/workplace/GetListing_user_preferences",
            data: { ActionType: "get", FeedChannelID: FeedChannelID, ListingCategoryID: "2", ManageFeedChannelID: "0", ListingID: "0" },
            async: false,
            success: function (response) {
                if (response.length > 0) {
                    $scope.UserPref = response;
                    var Data = $scope.UserPref;
                    $("#SelectResponsePageGroup").html(Data[0].Title);
                    $("#SelectResponsePageGroup").attr("FeedChannel_ID", Data[0].ManageFeedChannelID);
                    $("#ChannelLogo").attr("src", Data[0].Logo);
                }
                else {
                    var ManageFeedChannelID = $("#user_FeedChannelID").val();
                    var Title = $("#user_name").val();
                    var Logo = $("#user_image").val();
                    $("#SelectResponsePageGroup").html(Title);
                    $("#SelectResponsePageGroup").attr("FeedChannel_ID", ManageFeedChannelID);
                    $("#ChannelLogo").attr("src", Logo);
                }
            }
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
    $(document).on("click", ".DefaultSetMap", function (e) {
        $(".OfferOnRb").prop("checked", false);
        $(".OfferOnRb[value='4']").prop("checked", true);
        var Latitude = $("#Latitude").val();
        var Longitude = $("#Longitude").val();
        initializeMap(Latitude, Longitude);
    });
    function initializeMap(lat, long) {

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
        //Circle circle = map.addCircle(new CircleOptions()
        //    .center(new LatLng(latitude, longitude))
        //    .radius(10000)
        //    .strokeColor(Color.RED)
        //    .fillColor(Color.BLUE));
        setTimeout(function () {
            
            if (document.getElementById('mapPagePartialMap') != null) {
                map = new google.maps.Map(document.getElementById('mapPagePartialMap'),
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
            }
            if (document.getElementById('OfferSettingMap') != null) {
                map = new google.maps.Map(document.getElementById('OfferSettingMap'), mapOptions);
                marker.Circle = new google.maps.Circle({
                    center: new google.maps.LatLng(lat, long),
                    radius: 1000,
                    map: map,
                    color: 'Red'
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
            }
            if (document.getElementById('CreateOfferMapPage') != null) {
                map = new google.maps.Map(document.getElementById('CreateOfferMapPage'),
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
            }
            
        }, 3000)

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
   //Map end
    ///Message
    function GetAllMessages(FeedChannelID, SearchID, PageNo, SearchString, CustomFriendListID, FeedID, type) {
        var result = "";
        $.ajax({
            type: "GET",
            url: "/workplace/GetAllMessages",
            data: { FeedChannelID: FeedChannelID, SearchID: SearchID, PageNo: PageNo, SearchString: SearchString, CustomFriendListID: CustomFriendListID, FeedID: FeedID },
            //async: false,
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
                //MessageFeedLocation();
                setTimeout(function () {
                    seemoretext()
                    dom_pxvalue();
                    $('.materialboxed').materialbox();
                }, 500)
            }
        })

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

            // SendMessageNotification(User_FeedChannelID, FeedChannelID, TextMessage);
            $("#TextMessage").val("");
            $(".s_r_replybox").remove();
        }        
        $("#SendMessage").removeClass("disabled");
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
    function crm_Insert_Feed_Post(FeedChannelID, WorkTeamID, FormatText, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, MemberContactID, Type, VisibilityExceptFriendList, VisibilitySpecificFriendList, IsMessageFeed, Type, ActivityID, ListingID, CustomFriendListID, FeedID, IsPosted) {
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
                //async: false,
                success: function (response) {

                }
            });
            resolve(true);
        })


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
    //message end
    function GetTodayDateTime() {
        var tdate = new Date();
        var dd = tdate.getDate(); //yields day
        var MM = tdate.getMonth() + 1; //yields month
        var yyyy = tdate.getFullYear(); //yields year
        var Hours = tdate.getHours(); //yields year
        var Min = tdate.getMinutes(); //yields year
        var Sec = tdate.getSeconds(); //yields year
        if (parseInt(dd) < 10) {
            dd = "0" + dd;
        }
        if (parseInt(MM) < 10) {
            MM = "0" + MM;
        }
        Min = parseInt(Min) - 1;
        var currentDate = yyyy + "-" + MM + "-" + dd + " " + Hours + ":" + Min + ":" + Sec;

        return currentDate;
    }
    function GetTodayDate() {
        var tdate = new Date();
        var dd = tdate.getDate(); //yields day
        var MM = tdate.getMonth() + 1; //yields month
        var yyyy = tdate.getFullYear(); //yields year
        if (parseInt(dd) < 10) {
            dd = "0" + dd;
        }
        if (parseInt(MM) < 10) {
            MM = "0" + MM;
        }
        var currentDate = yyyy + "-" + (MM) + "-" + dd;

        return currentDate;
    }
    //Share
    $(document).on("click", ".ShareOffer", function () {
        var FeedID = $(this).attr("FeedID");
        var ListingID = $(this).attr("ListingID");
        $(".ShareFeed").attr("FeedID", FeedID);
        $(".SelectSharePostToEntities").attr("ListingID", ListingID);
        $(".ShareOfferMoreOption").attr("href", "intent://ShareToAnother&https://www.grapevine.work/workplace/OffersPage?ListingID=" + ListingID + "&From=Share#Intent;scheme=https;");
    });
    $(document).on("click", ".ShareFeed", function (e) {
        GetAllSuggested("", "1");
        e.stopImmediatePropagation();
    });
    $(window).scroll(function (e) {


        if ($(".friendscroll_event").hasClass("active")) {
            var windowheight = $(window).height();
            var documentheight = $(document).height();
            var scrolltop = $(window).scrollTop();

            var x = windowheight + scrolltop + 5;

            if (x == documentheight || x > documentheight) {
                $("body").addClass("bottomloader");
                var PageNo = $("#friends").find(".RemoveFriendDiv").last().attr("PageNo");
                PageNo = parseInt(PageNo) + 1;
                if (refreshsuggested == 0) {
                    refreshsuggested = 1;
                    GetAllSuggested("", PageNo);
                }
            } else {
            }

        }
    });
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
    });
    var refreshsuggested = 0;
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
                    FeedTypeID = $("#sharepostwithother").attr("FeedTypeID"),
                        ParticipantTypeID = $("#sharepostwithother").attr("ParticipantTypeID"),
                        ParticipantName = $("#sharepostwithother").attr("ParticipantName"),
                        From = $("#sharepostwithother").attr("From", From);
                }
                else {
                    ParticipantTypeID = $("#ShareToPostHeader").attr("ParticipantTypeID"), ParticipantName = $("#ShareToPostHeader").html().trim(),
                        From = $("#ShareToPostHeader").attr("From"), FeedTypeID = $("#ShareToPostHeader").attr("FeedTypeID");
                }
                GetAllSharePostToEntities(ParticipantTypeID, ParticipantName, From, FeedTypeID, "1", "", PageNo, "20");
            }
        }
    });

    function GetAllSharePostToEntities(ParticipantTypeID, ShareToPostHeader, From, FeedTypeID, WhereOneCanPostOnly, SearchString, PageNo, PageSize) {
        $http.get("/workplace/GetSharePostToEntities?ParticipantTypeID=" + ParticipantTypeID + "&Type=" + From + "&FeedTypeID=" + FeedTypeID + "&WhereOneCanPostOnly=" + WhereOneCanPostOnly + "&SearchString=" + SearchString + "&PageNo=" + PageNo + "&PageSize=" + PageSize).then(function mySuccess(response) {
            if (From == "Share") {
                $scope.ShareToEntity = response.data;
                //$("#ShareToEntity").html(response);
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
                // $("#SharePostToEntities").html(response);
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
    $(document).on("click", ".DatingMessageSend", function (e) {
        var ListingID = $(this).attr("ListingID");
        var TextMessage = "https://www.grapevine.work/workplace/OffersPage?ListingID=" + ListingID + "&From=Share";
        var FeedObjectTypeID = "15";
        var FeedByID = "1";
        var FeedVisibilityID = "4";
        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = "";
        var Type = "MeesageFeed";
        var ParticipantTypeID = "1";
        var FeedID = get_sequence_FeedID(1);
        $("#onfriendstimeline").find(".ShareToEntity:checked").each(function () {
            var FeedChannelID = $(this).attr("FeedChannelID");
            crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "Text", "0", "0", "", FeedID, "1");
        });
    });
    //Share end
    $(document).on("change", "#FilterGlobal", function () {
        if ($(this).prop("checked") == true) {
            $(".FilterGlobalSearchDistance").addClass("disabled-content");
            $("#FilterDistanceKm").val(0);
        }
        else {
            $(".FilterGlobalSearchDistance").removeClass("disabled-content");
        }
    });
    //PlayList or Bookmarks or save
    $(document).on("change", ".AddtoOfferCollection", function (e) {
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedID = $(this).attr("FeedID");
        var AlbumTypeID = "27";
        crm_get_feed_album_types(AlbumTypeID);
        $("#selected_item_move").modal("open");
        $("#selected_item_move").attr("SaveItem", "Add");
        $("#saveditem_recnet_more_option").attr("FeedID", FeedID);
        GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".CreateCollectionSaved", function (e) {
        var AlbumID = $(this).attr("AlbumID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var CreateMode = $(this).attr("CreateMode");
        if (CreateMode == "Home") {
            FeedChannelID = $("#user_FeedChannelID").val();
        }
        var AlbumName = $("#CollectionSavedName").val();
        var AlbumTypeID = "27";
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

                if (AlbumID == "0") {
                    if (CreateMode == "Page") {
                        FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
                    }
                    else {
                        FeedChannelID = "0";
                    }
                    GetAllAlbums("0", "0", "1", "", FeedChannelID, AlbumTypeID);
                }
                else {
                    GetAllAlbums(AlbumID, "0", "4", "", "0", AlbumTypeID);
                }
                $("#collection_create_new").modal("close");
            }
        });
        e.stopImmediatePropagation();
    });
    $(document).on("click", ".SavePostOnCollection", function (e) {
        var PageName = $(this).attr("PageName");
        var AlbumID = $(this).attr("AlbumID");
        var PrevAlbumID = $(this).attr("PrevAlbumID");
        var EventFeedChannelID = $(this).attr("FeedChannelID");
        var ActivityID = $(this).attr("ActivityID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        var FeedID = "";
        var CreateMode = $(".CreateCollectionSaved").attr("CreateMode");
        if (CreateMode == "Page") {
            FeedChannelID = $(".GotoPostPage").attr("FeedChannelID");
        }
        FeedID = $("#saveditem_recnet_more_option").attr("FeedID");
        var Mode = $("#selected_item_move").attr("SaveItem");
        if (Mode == "Move") {
            if (PageName == "EventSinglePage") {
                InsertFeedInCollection(EventFeedChannelID, AlbumID, $(this).attr("FeedID"), "Move", PageName, PrevAlbumID);
            }
            else {
                PrevAlbumID = $(".SingleAlbumDetail").attr("AlbumID");
                $(".SelectItemtoRemove:checked").each(function () {

                    InsertFeedInCollection(FeedChannelID, AlbumID, $(this).attr("FeedID"), "Move", PageName, PrevAlbumID);

                });
            }

        }
        else {
            InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, "Add", PageName, PrevAlbumID);
        }
        GetAllAlbums(PrevAlbumID, "0", "4", "", "0", "2", "1", "10", "", "0");
        if (Mode == "Move") {
            M.toast({ html: "Posts are moved." }, 1000);
        }
        else {
            M.toast({ html: "Offer added." }, 1000);
        }

        e.stopImmediatePropagation();
    });

    function AddContributors(FeedChannelID, FriendFeedChannelID, FeedVisibilityID, AlbumID) {

        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Feed_Album_Contributors",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, ContributorFeedChannelID: FriendFeedChannelID, ActionType: "Add", VisibilityID: FeedVisibilityID },
            async: false,
            success: function () {

            }
        })
    }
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

        })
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

    function InsertFeedInCollection(FeedChannelID, AlbumID, FeedID, ActionType, PageName, OldAlbumID) {
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_Album_Objects",
            data: { FeedChannelID: FeedChannelID, AlbumID: AlbumID, FeedID: FeedID, ObjectID: "0", ActionType: ActionType, AlbumTypeiD: "2", OldAlbumID: OldAlbumID },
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

                if (ActionType == "Delete" && PageName != "EventSinglePage") {
                    if (AlbumID == "0") {
                        GetAllAlbums("0", "0", "2", "", "0", "2");
                        GetAllAlbums("0", "0", "1", "", "0", "2");
                    }
                    else {
                        GetAllAlbums(AlbumID, "0", "4", "", "0", "2");
                    }
                }
            }
        });
    }
    $(document).on("click", ".GetAllSaved", function (e) {
        var AlbumTypeID = "27";
        GetAllAlbums("0", "0", "1", "", "0", AlbumTypeID, "1", "5", "", "0");
    });
    $(document).on("click", ".GetAlbumListing", function (e) {
        var AlbumTypeID = "27";
        var AlbumID = $(this).attr("AlbumID");
        var FeedChannelID = $("#user_FeedChannelID").val();
        GetSingleAlbumDetail(AlbumID, "0", "4", "", FeedChannelID, AlbumTypeID, "1", "10", "", "0");
        $(".ListTopicTitle").html("<i class='material-icons green-text text-accent-2 mr10px'>bookmark</i> Saved");
    });
    function GetSingleAlbumDetail(AlbumID, Uploads, AlbumMode, AlbumName, FeedChannelID, AlbumTypeID, PageID, PageSize, SearchString, IncludePublicAlbum, ExcludeMediaAlbum) {
        if (FeedChannelID == "0" || FeedChannelID == null || FeedChannelID == "null" || FeedChannelID == "") {
            FeedChannelID = $("#user_FeedChannelID").val();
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
        $http.get("/workplace/GetAlbumsListingOffer?FeedChannelID=" + FeedChannelID + "&AlbumID=" + AlbumID + "&Uploads=" + Uploads + "&AlbumMode=" + AlbumMode + "&AlbumName=" + AlbumName + "&AlbumTypeID=" + AlbumTypeID + "&PageID=" + PageID + "&PageSize=" + PageSize + "&SearchString=" + SearchString + "&IncludePublicAlbum=" + IncludePublicAlbum + "&ExcludeMediaAlbum=" + ExcludeMediaAlbum).then(function mySuccess(response) {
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
                $scope.SavedListing = response.data._SingleAlbumPhotos;
                $(".SavedItems").removeClass("hide");
            }
            $(".CreateNewPlayListShowHide").removeClass("hide");
            $(".ShowHideAddDiv").removeClass("hide");
        })
    }

    //End Bookmark

    //Media
    $(document).on("click", ".SetValueMedia", function () {
        var FeedID = $(this).attr("FeedID");
        var ListingId = $(this).attr("ListingId");
        $("#UploadOfferPics").attr("FeedID", FeedID);
        $("#UploadOfferPics").attr("ListingId", ListingId);
        $("#SendImages").attr("ListingId", ListingId);
        $("#PostSpinVideo").attr("ListingId", ListingId);
    });
    $(document).on("change", "#UploadOfferPics", function () {
        var name = [];
        var path = [];
        $(".BigImageShow").html("");
        $(".sliderimgshow").html("");
        var id = $(this).attr("id");

        $("#SendImages").attr("UploadTo", "Story");


        for (var i = 0; i < $(this).get(0).files.length; ++i) {
            name.push($(this).get(0).files[i].name);
            path.push(URL.createObjectURL(event.target.files[i]));
            draimgbig(URL.createObjectURL(event.target.files[i]));
            if (i == 0) {
                $(".BigImageShow").append("<img src='" + path[i] + "' class='galleryimgscreen'>");
            }
            $(".showon_galleryimgscreen").append("<img src='" + path[i] + "' org_src='" + path[i] + "' class='galleryimgscreen waves-effect'>");

            $(".showon_galleryimgscreen > img:first-child").addClass("active");
            //$(".useruploadpic").attr("src", path[i]);
        }
        $("#SendImages").attr("UploadTo", "OfferPhoto");
        var FeedID = $(this).attr("FeedID");
        var ListingId = $(this).attr("ListingId");
        $("#SendImages").attr("ListingId", ListingId);
        $("#SendImages").attr("FeedID", FeedID);
        $("#gallerysendpick").modal("open");

    });
    $(document).on("click", "#SendImages", function (e) {
        var TextMessage = $("#ImageText").html().trim();
        TextMessage = TextMessage.replace("<p><br></p>", "");
        var User_FeedChannelID = $("#user_FeedChannelID").val();
        var UploadTo = $(this).attr("UploadTo");
        var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
        var CustomListID = $("#SendMessage").attr("sendToCustomListID");
        var FeedChannelGroupID = $("#SendMessage").attr("sendToFeedChannelGroupID");
        if (UploadTo == "StoryWithMusic") {
            if ($(".showon_galleryimgscreen").find("img").length == 1) {
                M.toast({ html: "Please atleast one background image.!!" }, 1000);
                setTimeout(function () {
                    $("#toast-container").remove();
                }, 1000);
                return false;
            }
        }
        var pubnubchannel = "";
        var FeedVisibilityID = "4";
        if (CustomListID != undefined) {
            FeedChannelID = "0";
            FeedChannelGroupID = "0";
            pubnubchannel = CustomListID;
            FeedVisibilityID = "8";
        }
        else {
            if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
            }
            else {
                pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
            }

        }
        var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
        if (ParticipantTypeID != "1" && CustomListID == undefined) {
            pubnubchannel = FeedChannelID;
        }

        var FeedObjectTypeID = "1";
        var FeedObjectFilePath = "";
        var FeedByID = "1";

        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = "";
        var Type = "MeesageFeed";

        var FeedID = get_sequence_FeedID(1);
        var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
        var isPosted = "1";
        var IsMessageFeed = "1";
        //if (UploadTo == "Story" || UploadTo == "StoryWithMusic" || UploadTo == "StoryWithPoll") {
        //    FeedChannelID = User_FeedChannelID;
        //    TextMessage = "";
        //    FeedVisibilityID = "7";
        //    FeedByContactid = $("#customer_applicant").val();
        //    pubnubchannel = "";
        //    isPosted = "1";
        //    IsMessageFeed = "0";
        //}
        //if (UploadTo == "Story" || UploadTo == "StoryWithMusic" || UploadTo == "StoryWithPoll") {
        FeedChannelID = User_FeedChannelID;
        TextMessage = "";
        FeedVisibilityID = "3";
        FeedByContactid = $("#customer_applicant").val();
        pubnubchannel = "";
        isPosted = "1";
        IsMessageFeed = "0";
        var ListingID = $(this).attr("ListingId");
        //}
        if (UploadTo != "StoryWithPoll") {
            crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID, Target_ID, BOTID, FeedByContactid, "", Type, "", "", IsMessageFeed, "File", "0", ListingID, CustomListID, FeedID, isPosted, "0");
        }
        else {
            var ScheduledDatetime = new Date();

            var StartDate = ScheduledDatetime.toShortFormat();

            var FormatAmPm = formatAMPM(ScheduledDatetime);
            StartDate = StartDate + " " + FormatAmPm;


            var ExpiryDateTime = ScheduledDatetime.addDays(3);

            var EndTime = ExpiryDateTime.toShortFormat();

            var EndTimeFormatAmPm = formatAMPM(ExpiryDateTime);
            EndTime = EndTime + " " + EndTimeFormatAmPm;
            var top = $(".grpvStoryPollbox").css("top");
            var left = $(".grpvStoryPollbox").css("left");
            var ActivityQuestion = $("#gallerysendpick").find(".grpvStoryPollbox .grpv_pollquestion").html();

            setTimeout(function () {
                var ActivityDescription = dom_value(top.replace("px", "")) + "," + dom_value(left.replace("px", ""))



                insert_Feed_Poll_story(FeedChannelID, "1", ActivityDescription, "", "0", "", "0.00",
                    StartDate, EndTime, "0", "0", FeedVisibilityID, "",
                    "", "0", "0", "", "", "", "",
                    ActivityQuestion, "0", "", "1", "0", "", "1",
                    "0", "", "", FeedID);
            }, 1)
        }


        var url = uploadfiles(FeedID, FeedChannelID, "Image", pubnubchannel);

        if (UploadTo == "Story" || UploadTo == "StoryWithPoll" || UploadTo == "OfferPhoto" || UploadTo == "OfferAudio") {
            crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
        }
        if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
            if (TextMessage != "" && (isBlocked == "0" || isBlocked == undefined)) {
                SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID);
            }
            else {
                if (isBlocked == "0" || isBlocked == undefined) {
                    SendMessageNotification(User_FeedChannelID, pubnubchannel, "Images", "", FeedID);
                }
            }
        }
        else {
            if (TextMessage == "") {
                TextMessage = "Images";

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

        $("#TextMessage").val("");
        e.stopImmediatePropagation();
    });

    $(document).on("click", ".storycamera", function () {
        var TextMessage = "";
        if ($(this).hasClass("cameraMode_video")) {
            return;
        }
        var UploadTo = $(this).attr("UploadTo");


        var User_FeedChannelID = $("#user_FeedChannelID").val();
        var FeedChannelID = $("#SendMessage").attr("sendToFeedChannelID");
        var CustomListID = $("#SendMessage").attr("sendToCustomListID");
        var FeedChannelGroupID = $("#SendMessage").attr("sendToFeedChannelGroupID");

        var pubnubchannel = "";
        var FeedVisibilityID = "4";
        if (CustomListID != undefined) {
            FeedChannelID = "0";
            FeedChannelGroupID = "0";
            pubnubchannel = CustomListID;
            FeedVisibilityID = "8";
        }
        else {
            if (parseInt(FeedChannelID) > parseInt(User_FeedChannelID)) {
                pubnubchannel = User_FeedChannelID + "." + FeedChannelID;
            }
            else {
                pubnubchannel = FeedChannelID + "." + User_FeedChannelID;
            }

        }
        var ParticipantTypeID = $("#SendMessage").attr("participanttypeid");
        if (ParticipantTypeID != "1" && CustomListID == undefined) {
            pubnubchannel = FeedChannelID;
        }

        var FeedObjectTypeID = "1";
        var FeedObjectFilePath = "";
        var FeedByID = "1";

        var ApplicationFeedEventType_ID = "1";
        var Target_ID = "1";
        var BOTID = "0";
        var FeedByContactid = "";
        var Type = "MeesageFeed";

        var FeedID = get_sequence_FeedID(1);
        var isBlocked = crm_Feed_IsBlockedForMessage(User_FeedChannelID, FeedChannelID);
        var isPosted = "1";
        if (UploadTo == "Story") {
            FeedChannelID = User_FeedChannelID;
            TextMessage = "";
            FeedVisibilityID = "7";
            FeedByContactid = $("#customer_applicant").val();
            pubnubchannel = "";
            isPosted = "1";
        }
        crm_Insert_Feed_Post(FeedChannelID, "0", TextMessage, FeedObjectTypeID, FeedByID, FeedVisibilityID, ApplicationFeedEventType_ID,
            Target_ID, BOTID, FeedByContactid, "", Type, "", "", "1", "File", "0", "0", CustomListID, FeedID, isPosted);

        if (UploadTo == "Story") {
            crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
        }

        if (!$(this).hasClass("cameraMode_video")) {
            var url = uploadfiles(FeedID, FeedChannelID, "Image", pubnubchannel);
        }
        else {
            var fname = FeedID + "_" + Get_RandomNumber() + ".mp4";

            var FileSize = VideoRecordingBlobFile.size;
            var fileData = video_from_recording(VideoRecordingBlobFile, fname);
            SendRecordedVideo(FileSize, fname, fileData, FeedID, pubnubchannel);
        }

        if (ParticipantTypeID == "7" || ParticipantTypeID == "9" || ParticipantTypeID == "15") {
            if (TextMessage != "" && (isBlocked == "0" || isBlocked == undefined)) {
                SendMessageNotification(User_FeedChannelID, pubnubchannel, TextMessage, "", FeedID);
            }
            else {
                if (isBlocked == "0" || isBlocked == undefined) {
                    SendMessageNotification(User_FeedChannelID, pubnubchannel, "Video Recording", "", FeedID);
                }
            }
        }
        else {
            if (TextMessage == "" && $(this).hasClass("cameraMode_video")) {
                TextMessage = "Video Recording";

            }
            else if (TextMessage == "" && !$(this).hasClass("cameraMode_video")) {
                TextMessage = "Image";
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

    });
    var files_duration = [];
    var vid = document.createElement('video');
    function uploadfiles(FeedID, FeedChannelID, type, pubnubchannel) {
        var url = "";
        if (window.FormData !== undefined) {
            var extn = [];
            var fileUpload = "";
            var FileUploadExtra = "";
            var FileCameraPhoto = "";
            var SendImagesFromCamera = "";
            var files = [];
            var fileData = new FormData();
            var file_name = "";
            var FileSize = "";
            var fileCamerStoryPhoto = "";
            if (type == "Image") {
                fileUpload = $("#SendImagesToUser").get(0);
                if (pubnubchannel == "") {
                    fileUpload = $("#UploadOfferPics").get(0);
                }
                files = fileUpload.files;
                if (files.length != $(".galleryimgscreen").length) {
                    var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
                    var dataURL = $(".galleryimgscreen.active").attr("src");

                    if (dataURL.indexOf("data:image/png") != -1) {

                        var file = image_from_canvas(FeedChannelID);
                        fileData.append(fname, file);
                    }


                    files_duration.push("0.0");
                }
                if ($("#grapevine_camera").attr("UploadTo") == "Story") {
                    var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
                    var dataURL = $("#grapevine_camera").attr("capture_data");

                    if (dataURL.indexOf("data:image/png") != -1) {

                        var file = image_from_canvas(FeedChannelID);
                        fileData.append(fname, file);
                        files_duration.push("0.0");
                    }
                }
                for (var i = 0; i < files.length; i++) {
                    if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {
                        if (i == 0) {
                            files_duration = [];
                        }
                        var fileURL = URL.createObjectURL(files[i]);
                        vid.src = fileURL;
                        // wait for duration to change from NaN to the actual duration
                        vid.ondurationchange = function () {

                            files_duration.push(this.duration);
                            alert(this.duration);
                        };
                        fileData.append(files[i].name, files[i]);
                    }
                    else {
                        //var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
                        var dataURL = $($(".galleryimgscreen")[i]).attr("src");

                        if (dataURL.indexOf("data:image/png") != -1) {

                            var file = image_from_canvas(FeedChannelID);
                            fileData.append(files[i].name, file);
                        }
                        else {
                            fileData.append(files[i].name, files[i]);
                        }

                        files_duration.push("0.0");
                    }
                    //fileData.append(files[i].name, files[i]);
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
                FileCameraPhoto = $("#SendCameraToUser").get(0);

                SendImagesFromCamera = $("#SendImagesFromCamera").get(0);
            }
            else if (type == "Audio") {

                fileUpload = $("#SendAudioToUser").get(0);
                files = fileUpload.files;
                for (var i = 0; i < files.length; i++) {
                    if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {
                        if (i == 0) {
                            files_duration = [];
                        }
                        var fileURL = URL.createObjectURL(files[i]);
                        vid.src = fileURL;
                        // wait for duration to change from NaN to the actual duration
                        vid.ondurationchange = function () {

                            files_duration.push(this.duration);
                            alert(this.duration);
                        };
                    }
                    else {
                        files_duration.push("0.0");
                    }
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
            }
            else if (type == "Record Audio") {
                fileUpload = $("#SendRecordAudioToUser").get(0);
                files = fileUpload.files;
                for (var i = 0; i < files.length; i++) {
                    if (files[i].type.indexOf("video") != -1 || files[i].type.indexOf("audio") != -1) {
                        if (i == 0) {
                            files_duration = [];
                        }
                        var fileURL = URL.createObjectURL(files[i]);
                        vid.src = fileURL;
                        // wait for duration to change from NaN to the actual duration
                        vid.ondurationchange = function () {

                            files_duration.push(this.duration);
                            alert(this.duration);
                        };

                    }
                    else {
                        files_duration.push("0.0");
                    }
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
            }
            else {
                fileUpload = $("#SendFileToUser").get(0);
                files = fileUpload.files;
                for (var i = 0; i < files.length; i++) {

                    files_duration.push("0.0");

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
            }
            //var Propertyid = fileUpload.attributes[3].nodeValue
            // Create FormData object


            // Looping over all files and add it to FormData object

            if (FileUploadExtra != "") {
                var FilesExtra = FileUploadExtra.files;
                if (FilesExtra.length > 0) {
                    for (var i = 0; i < FilesExtra.length; i++) {
                        if (FilesExtra[i].type.indexOf("video") != -1 || FilesExtra[i].type.indexOf("audio") != -1) {
                            var fileURL = URL.createObjectURL(FilesExtra[i]);
                            vid.src = fileURL;
                            // wait for duration to change from NaN to the actual duration
                            vid.ondurationchange = function () {

                                files_duration.push(this.duration);
                                alert(this.duration);
                            };

                        }
                        else {
                            files_duration.push("0.0");
                        }
                        if (file_name == "") {
                            file_name = FilesExtra[i].name;
                            FileSize = FilesExtra[i].size;
                            ////if (files[i].type.indexOf("video") != -1) {
                            ////    get_img_fromvideo(files[i], $("#user_FeedChannelID").val());
                            ////}
                        }
                        else {
                            file_name = file_name + "," + FilesExtra[i].name;
                            FileSize = FileSize + FilesExtra[i].size;
                        }
                        fileData.append(FilesExtra[i].name, FilesExtra[i]);
                        extn.push(FilesExtra[i].name.split('.')[1]);
                    }
                }
            }
            if (FileCameraPhoto != undefined && FileCameraPhoto != "") {
                if (FileCameraPhoto.files != undefined) {
                    var FileCameraPhotoExtra = FileCameraPhoto.files;
                    if (FileCameraPhotoExtra.length > 0) {
                        for (var i = 0; i < FileCameraPhotoExtra.length; i++) {
                            for (var i = 0; i < files.length; i++) {

                                files_duration.push("0.0");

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
                            fileData.append(FileCameraPhotoExtra[i].name, FileCameraPhotoExtra[i]);
                            extn.push(FileCameraPhotoExtra[i].name.split('.')[1]);
                        }
                    }
                }
            }

            if (fileCamerStoryPhoto != undefined && fileCamerStoryPhoto != "") {
                if (fileCamerStoryPhoto.files != undefined) {
                    var FileCameraPhotoExtra = fileCamerStoryPhoto.files;
                    if (FileCameraPhotoExtra.length > 0) {
                        for (var i = 0; i < FileCameraPhotoExtra.length; i++) {
                            for (var i = 0; i < files.length; i++) {

                                files_duration.push("0.0");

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
                            fileData.append(FileCameraPhotoExtra[i].name, FileCameraPhotoExtra[i]);
                            extn.push(FileCameraPhotoExtra[i].name.split('.')[1]);
                        }
                    }
                }
            }

            if (SendImagesFromCamera != undefined && SendImagesFromCamera != "") {
                if (SendImagesFromCamera.files != undefined) {
                    var SendImagesFromCameraExtra = SendImagesFromCamera.files;
                    if (SendImagesFromCameraExtra.length > 0) {
                        for (var i = 0; i < SendImagesFromCameraExtra.length; i++) {
                            files_duration.push("0.0");

                            if (file_name == "") {
                                file_name = SendImagesFromCameraExtra[i].name;
                                FileSize = SendImagesFromCameraExtra[i].size;
                            }
                            else {
                                file_name = file_name + "," + SendImagesFromCameraExtra[i].name;
                                FileSize = FileSize + SendImagesFromCameraExtra[i].size;
                            }
                            fileData.append(SendImagesFromCameraExtra[i].name, SendImagesFromCameraExtra[i]);
                            extn.push(SendImagesFromCameraExtra[i].name.split('.')[1]);
                        }
                    }
                }
            }
            $(".pageloader").addClass("showloader");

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
                //url: '/workplace/UploadFiles?FeedID=' + FeedID + '&type=0&Picid=0',
                url: '/workplace/SendFileToFTP?FolderPath=' + FeedID + '&website_id=9',
                data: fileData,
                processData: false,
                contentType: false,
                complete: function (response) {
                    url = response;
                    response = JSON.parse(response.responseText);
                    $.each(response, function (i) {
                        url = response[i].FileUrl;
                        var duration = files_duration[i];
                        var ImageFileLength = response[i].ImageFileLength;
                        var FeedObjectTypeID = response[i].FeedObjectTypeID;
                        //FeedObjectTypeID = extn[i];
                        if (extn[i] == "jpg" || extn[i] == "jpeg" || extn[i] == "png") {
                            FeedObjectTypeID = "31";
                        }
                        else if (extn[i] == "mp4" || extn[i] == "mkv" || extn[i] == "gif" || extn[i] == "3gp" || extn[i] == "wmv" || extn[i] == "webm" || extn[i] == "m4v") {
                            FeedObjectTypeID = "31";
                        }
                        else if (extn[i] == "xlsx" || extn[i] == "xls" || extn[i] == "doc" || extn[i] == "docx" || extn[i] == "ppt" || extn[i] == "pptx" || extn[i] == "txt" || extn[i] == "pdf") {
                            FeedObjectTypeID = "10";

                        }
                        else if (extn[i] == "mp3" || extn[i] == "m4a") {
                            FeedObjectTypeID = "13";
                        }
                        if (response[i].FeedObjectTypeID == "5" || response[i].FeedObjectTypeID == "6") {
                            FeedObjectTypeID = "31";
                        }
                        if (duration == undefined || duration == "" || duration == null) {
                            duration = "0.0";
                        }

                        crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", duration);
                        UpdateCrmFeedObjectTypeID(FeedObjectTypeID, FeedID);
                        var uploadto = $("#SendImages").attr("UploadTo");
                        if (uploadto == "StoryWithMusic" && i == 0) {
                            UploadAudioStory(FeedID, url, "0", ImageFileLength);
                        }
                        if (uploadto == "OfferAudio") {
                            var ListingId = $("#SendImages").attr("ListingId");
                            UploadAudioStory(FeedID, url, "0", ImageFileLength);
                            UpdateTheJobActivityDetails(FeedID, ListingId);
                        }
                        if (uploadto == "OfferPhoto") {
                            UpdateTheJobActivityDetails(FeedID, ListingId);
                        }
                    });

                    $(".pageloader").removeClass("showloader");
                    var CustomFriendListID = $("#SendMessage").attr("sendToCustomListID");
                    var isBlocked = $("#SendMessage").attr("isBlocked");
                    var msgtype = "";
                    if (pubnubchannel == "") {
                        $("#gallerysendpick").modal("close");
                        //  crm_get_Feed_Stories("1", "1", "0", "1");
                        return false;
                    }
                    if (type == "Image") {
                        msgtype = "images";
                    }
                    else if (type == "Audio") {
                        msgtype = "Audio";

                    }
                    else if (type == "Record Audio") {
                        msgtype = "Record Audio";
                    }
                    else if (type == "File") {
                        msgtype = "Document";

                    }

                    if (CustomFriendListID != undefined) {
                        FeedChannelID = "0";

                    }
                    else {

                        SendMessage(pubnubchannel, msgtype, FeedID);

                    }
                    GetAllMessages(FeedChannelID, "0", "1", "", CustomFriendListID, "0");
                    $("#gallerysendpick").modal("close");
                }
            });
        }
        return url;

    }
    function crm_insert_feed_object(FeedID, FeedObjectFilePath, FileSize, ObjectSourceID, FeedObjectTypeID, PlayDuration
        , FeedObjectAccessTypeID, CloudApplicationID, VideoImagePath, Folder, CommentID, VideoHLSPath, VideoMPDPath, ObjectID, AudioReference) {
        var data = {
            FeedID: FeedID, FeedObjectFilePath: FeedObjectFilePath, FileSize: FileSize, ObjectSourceID: ObjectSourceID,
            FeedObjectTypeID: FeedObjectTypeID, PlayDuration: PlayDuration
            , FeedObjectAccessTypeID: FeedObjectAccessTypeID, CloudApplicationID: CloudApplicationID, VideoImagePath: VideoImagePath, Folder: Folder
            , CommentID: CommentID, VideoHLSPath: VideoHLSPath, VideoMPDPath: VideoMPDPath, ObjectID: ObjectID, AudioReference: AudioReference
        };
        $.ajax({
            type: "GET",
            url: "/workplace/crm_insert_feed_object",
            data: data,
            async: false,
            success: function (response) {

            }
        })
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
    function image_from_canvas(FeedChannelID) {


        var dataURL = $(".galleryimgscreen.active").attr("src");
        if ($("#grapevine_camera").attr("UploadTo") == "Story") {
            dataURL = $("#grapevine_camera").attr("capture_data");
        }
        var bytes = atob(dataURL.split(',')[1])
        var arr = new Uint8Array(bytes.length);
        for (var i = 0; i < bytes.length; i++) {
            arr[i] = bytes.charCodeAt(i);
        }
        //var fname = FeedChannelID + "_" + Get_RandomNumber() + ".jpg";
        var File = new Blob([arr], { type: 'image/png' });

        //var formdata = new FormData();
        //formdata.append(fname, File);
        return File;
        //send(new Blob([arr], { type: 'image/png', FileName: fname }));
    }
    function formatBytes(bytes, decimals) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
    function Get_RandomNumber() {
        return Math.floor(100000 + Math.random() * 900000);
    }
    function video_from_recording(File, fname) {

        var formdata = new FormData();
        formdata.append(fname, File);
        return formdata;
    }
    function UpdateTheJobActivityDetails(FeedID, ListingID) {
        $.ajax({
            type: "GET",
            url: "/workplace/UpdateTheJobActivityDetails",
            data: { FeedID: FeedID, ListingID: ListingID },
            async: false,
            success: function (response) {

            }
        })
    }
    function UploadAudioStory(FeedID, url, ObjectID, ImageFileLength) {
        var UploadTo = "Story";
        var FileName = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Audio Clip");
        FileName = $scope.SingleAudio._FeedObjectFilePath[FileName].FeedObjectFilePath;
        var PhotoPath = "";
        if (url != "") {
            PhotoPath = url.replace("https://cdn.grapevine.work/grapevine.work", "");
        }
        var AudioStartPoint = $("#getaudoduration").attr("rangestartpoint");
        var duration = $("#getaudoduration").attr("rangegappluspoint");
        var minutes, seconds;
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

        var FeedChannelID = $("#user_FeedChannelID").val();
        var FormatText = "";
        var VisibilityID = "7";
        var VisibilityExceptFriendList = "";
        var VisibilitySpecificFriendList = "";
        var CustomFriendListID = "0";
        crm_Insert_Feed_Post(FeedChannelID, "0", FormatText, "31", "1", VisibilityID, "1", "1",
            "0", "", "", "", VisibilityExceptFriendList, VisibilitySpecificFriendList, "0", "Text", "0", "0", CustomFriendListID, FeedID, "0");

        if (ObjectID != "0") {
            crm_insert_feed_object(FeedID, PhotoPath, ImageFileLength, "2", "5", "0.0"
                , "1", "0", "", "", "0", "", "", ObjectID, "");
        }

        var AudioObjectID = get_sequence_FeedID(3);
        var OutPutVideopath = "/" + FeedID + "/SPIN-" + AudioObjectID + ".mp3";

        //crm_insert_feed_object(FeedID, FeedObjectFilePath, FileSize, ObjectSourceID, FeedObjectTypeID, PlayDuration
        //, FeedObjectAccessTypeID, CloudApplicationID, VideoImagePath, Folder, CommentID, VideoHLSPath, VideoMPDPath, ObjectID, AudioReference);

        crm_insert_feed_object(FeedID, OutPutVideopath, "0.0", "2", "13", duration, "1", "0", "", "", "0", "", "", AudioObjectID, "");
        crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
        //if (UploadTo == "Story") {
        //    //crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
        //}

        var BacthFileName = "SPINAUDIO.bat";
        //var ffmpeg_path = "C:\\inetpub\\wwwroot\\cdn.grapevine.work\\www\\ffmpeg\\ffmpeg-4.3.1-2020-10-01-full_build\\bin\\ffmpeg.exe";
        var ffmpeg_path = $rootScope.CDN_PATH + $rootScope.ffmpegpath;
        var BatchFileParametres = '"' + ffmpeg_path + '"' + ' ' + '"' + AudioStartPoint + '"' + ' ' + '"' + duration + '"' + ' ' + '"' + $rootScope.CDN_PATH + '\\grapevine.work\\"' + ' ' + '"' + FileName + '"' + ' ' + '"' + FeedID + '"' + ' ' + '""' + ' ' + '""' + ' ' + '"' + AudioObjectID + '"';


        crm_insert_feed_video_process_jobs(FeedID, AudioObjectID, BacthFileName, BatchFileParametres);
        $.ajax({
            type: "GET",
            url: "https://cdn.grapevine.work/BatchFileApplication/Home/ExecuteBatchFile",
            data: { FeedID: FeedID, ObjectID: ObjectID },
            async: false,
            success: function (response) {
                var result = response;
            }
        });


        if (UploadTo == "Story") {
            //crm_get_Feed_Stories("1", "1", "0", "1");
        }
        $("#selectaudio_duration").modal("close");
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
    $scope.GetAudioDetail = function () {
        $scope.SingleAudio = [];
        var _FeedObjectFilePath = [];
        var id = "";
        var Text = "";
        if ($("#addmusic_uploads").hasClass("active")) {
            $scope.SingleAudio = this.x;
            id = this.x.FeedID;
            Text = this.x._FeedObjectFilePath[0].FeedText;
            if (Text == "") {
                Text = this.x._FeedObjectFilePath[0].FileName;
            }

            var index = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Photo");
            if (index == -1) {
                $scope.SingleAudio._FeedObjectFilePath.push({ FeedObjectType: "Photo", FeedObjectFilePath: "https://grapevine.work/workplace_resfile/images/mp3_play_img.gif" });
            }
            $scope.SingleAudio._FeedObjectFilePath.push({ Artists: "" })
        }
        else {
            _FeedObjectFilePath.push({ FeedText: this.x.TrackTitle });
            _FeedObjectFilePath.push({ FeedObjectType: "Audio Clip", FeedObjectFilePath: this.x.MediaURL });
            _FeedObjectFilePath.push({ FeedObjectType: "Photo", FeedObjectFilePath: this.x.TrackPic });
            var val = this.x._ArtistDetail.findIndex(x => x.MediaTagType == "Artist");
            var Artist = this.x._ArtistDetail[val].Artists;
            _FeedObjectFilePath.push({ FeedObjectType: "Artist", FeedText: Artist });
            $scope.SingleAudio._FeedObjectFilePath = _FeedObjectFilePath;
            id = this.x.TrackFeedID;
            Text = this.x.TrackTitle;
        }
        var Mode = $("#AddmusicMode").attr("Mode");
        if (Mode == "Spin") {
            $("#selectaudio_duration").modal("open");
            $(".audioclipdone").attr("actioncallbtnclass", "StoryWithMusic");
            //$(".audioclipdone").addClass("hide");
            $("#MyanthemDatingText").html(Text);
            $("#MyanthemDatingText").attr("AnthemID", id);
            $("#UploadImageForAudiotory").parent().removeClass("hide");
        }
        else if (Mode == "Anthem") {
            $("#addMusic").modal("close")
            $("#MyanthemDatingText").html(Text);
            $("#MyanthemDatingText").attr("AnthemID", id);
        }
    }
    $(document).on("keyup", ".SearchAudioFile", function () {
        //var SearchString = $(this).prev().val();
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
    $(document).on("change", "#UploadSpinVideo", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $("#UploadSpinVideo").attr("FeedChannelID", FeedChannelID);
        var UploadTo = $(this).attr("UploadTo");
        if (window.FormData !== undefined) {
            SearchGrapevineResult = 0;
            var fileUpload = $("#UploadSpinVideo").get(0);

            var file_name = "";
            var FileSize = "";
            var files = fileUpload.files;
            var files_duration = [];
            var fileData = new FormData();
            for (var i = 0; i < files.length; i++) {
                var fileURL = URL.createObjectURL(files[i]);

                priviewmodal("UploadTrimmedVideo", fileURL);


                $("#grapevine_camera").attr("capture_data", fileURL);
                $("#previewscreen").attr("previewactionclass", "shortvideocamera recorded_camera");
                $("#previewscreen").attr("SelectFrom", "FileUploader");
                $("#previewscreen").attr("UploadTo", UploadTo);
                $(".previewscreen_video").attr('src', fileURL)
                $("#previewscreen").modal('open');
            }

        }
    });
    $(document).on("click", ".SetListingfeed", function () {
        //var FeedID = $(this).attr("FeedID");
        //var ListingId = $(this).attr("ListingId");
        //$("#PostSpinVideo").attr("FeedID", FeedID);
        //$("#PostSpinVideo").attr("ListingId", ListingId);
        var FeedChannelID = $("#user_FeedChannelID").val();
        get_LoginUser_detail(FeedChannelID);
        GetAllHashTags("0", "", "100317", "1", "20", 0, 0);
        crm_insert_feed_media_user_settings("Get Settings", FeedChannelID, "0", "0", "50");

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
                GetAllHashTags("0", "", "100317", PageNo, "20", 0, 0);
            }
        } else { }
    });
    $scope.Remove_HashTag = function () {
        var HashTagID = this.x.HashTagID;
        $(".cbSpinHashtag[HashTagID='" + HashTagID + "']").removeAttr("checked");
        $(".cbSpinHashtag[HashTagID='" + HashTagID + "']").prop("checked", false);
        for (var i = 0; i < $scope.AllHashTagsPage.length; i++) {
            if ($scope.AllHashTagsPage[i].HashTagID == HashTagID) {
                $scope.AllHashTagsPage[i].status = false;
            }
        }

    }
    function crm_insert_feed_media_user_settings(ActionType, LoginFeedChannelID, LanguageIDList, HomeLocationLocalityID, FeedObjectTypeiD) {
        $http.get("/workplace/crm_insert_feed_media_user_settings?ActionType=" + ActionType + "&LoginFeedChannelID=" + LoginFeedChannelID + "&LanguageIDList=" + LanguageIDList + "&HomeLocationLocalityID=" + HomeLocationLocalityID + "&FeedObjectTypeiD=" + FeedObjectTypeiD).then(function mySuccess(response) {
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

    $(document).on("change", ".cbSpinLanguage", function () {
        var Language = $(this).attr("Language");
        var LanguageID = $(this).attr("LanguageID");
        $scope.Selected_Spin_Language = Language;
        $scope.Selected_Spin_LanguageID = LanguageID;
        $(".Selected_Spin_Language").html(Language);
    });
    function get_LoginUser_detail(FeedChannelID) {
        $http.get("/workplace/GetUserDetailOverFeedChannelID?FeedChannelID=" + FeedChannelID).then(function mySuccess(response) {
            $scope.ProfileDetail = response.data;
            $scope.isFollowing = GetFollowingGroupStatus(FeedChannelID);

        });
    }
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
    $(document).on("click", "#PostSpinVideo", function () {
        var FeedChannelID = $("#user_FeedChannelID").val();
        $("#UploadSpinVideo").attr("FeedChannelID", FeedChannelID);
        $("#select_workteam_group").modal("close");

        var SelectFrom = $("#previewscreen").attr("SelectFrom");
        var UploadTo = $("#previewscreen").attr("UploadTo");
        var FeedChannelID = $("#UploadSpinVideo").attr("FeedChannelID");
        var fileUpload = $("#UploadSpinVideo").get(0);
        var FeedID = get_sequence_FeedID(1);
        var ObjectID = get_sequence_FeedID(3);
        var files_duration = [];
        var fileData = new FormData();
        var FileSize;
        var file_name;
        if (SelectFrom == "FileUploader") {
            var files = fileUpload.files;
            for (var i = 0; i < files.length; i++) {
                var fileURL = URL.createObjectURL(files[i]);
                vid.src = fileURL;
                vid.ondurationchange = function () {
                    files_duration.push(this.duration);
                };
                file_name = files[i].name;
                fileData.append(files[i].name, files[i]);
                FileSize = files[i].size;
                FileSize = parseFloat(FileSize);
            }

        }
        else {
            file_name = FeedID + "_" + Get_RandomNumber() + ".mp4";

            FileSize = VideoRecordingBlobFile.size;
            fileData = video_from_recording(VideoRecordingBlobFile, file_name);
        }
        if (FileSize > 100000) {
            $("#filedownload_progress").modal("open");
        }

        FileSize = formatBytes(FileSize, 2);
        //alert(FileSize);
        $(".FileProgressFileName").html(file_name);
        $(".FileProgressSize").html(FileSize);
        $(".FileProgress[progresstype='Loading']").removeClass("d-none");
        $(".FileProgress[progresstype='Complete']").addClass("d-none");
        $(".FileProgress[progresstype='Error']").addClass("d-none");
        var FormatText = $("#PostSpinText").val();

        var Language = "#" + $scope.Selected_Spin_Language;

        var HashTags = "";
        var AllHashTagsPage = $filter('filter')($scope.AllHashTagsPage, { status: true });
        for (var i = 0; i < AllHashTagsPage.length; i++) {
            if (HashTags == "") {
                HashTags = AllHashTagsPage[i].HashTag + " ";
            }
            else {
                HashTags = HashTags + AllHashTagsPage[i].HashTag + " ";
            }
        }

        FormatText = FormatText + " " + Language + " " + HashTags;
        if (($scope.ProfileDetail != undefined && $scope.ProfileDetail != "" && $scope.ProfileDetail != null) && ($scope.ProfileDetail.HashTags != undefined && $scope.ProfileDetail.HashTags != "" && $scope.ProfileDetail.HashTags != null)) {
            FormatText = FormatText + " " + $scope.ProfileDetail.HashTags;
        }
        var VisibilityExceptFriendList = "";
        var VisibilitySpecificFriendList = "";
        var CustomFriendListID = "";
        var VisibilityID = $(".SpinPrivacy").attr("PrivacyID");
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
                if (CustomFriendListID == "") {
                    CustomFriendListID = $(this).attr("contactid");
                }
                else {
                    CustomFriendListID = CustomFriendListID + "," + $(this).attr("contactid");
                }
            });
        }
        if (VisibilityID == undefined) {
            VisibilityID = "3";
        }
        var LanguageID = $scope.Selected_Spin_LanguageID;
        $.ajax({
            cache: false,
            type: "POST",
            url: '/workplace/SendFileToFTP?FolderPath=' + FeedID,
            data: fileData,
            processData: false,
            contentType: false,
            complete: function (response) {
                response = JSON.parse(response.responseText);
                var url = response[0].FileUrl;
                var ImageFileLength = response[0].ImageFileLength;
                var FeedObjectTypeID = response[0].FeedObjectTypeID;
                var ListingID = $("#PostSpinVideo").attr("ListingId");

                crm_Insert_Feed_Post(FeedChannelID, "0", FormatText, "31", "1", VisibilityID, "1", "1",
                    "0", "", "", "", VisibilityExceptFriendList, VisibilitySpecificFriendList, "0", "Text", "0", ListingID, CustomFriendListID, FeedID, "0", LanguageID);
                //if (UploadTo == "Story") {
                //    crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");
                //}
                crm_insert_feed_stories("Insert", FeedChannelID, FeedID, "72", "0");

                Crm_update_Feed_string(FeedID);
                $(".FileProgressInPerc").css({ "width": "100%" });
                $(".FileProgressInPerc_").html("100%");
                //crm_insert_feed_objects(FeedID, url.replace("https://cdn.grapevine.work/grapevine.work", ""), "", ImageFileLength, "2", files_duration[0], "Spin Video");
                $(".FileProgress[progresstype='Loading']").addClass("d-none");
                $(".FileProgress[progresstype='Complete']").removeClass("d-none");
                $(".FileProgress[progresstype='Error']").addClass("d-none");
                $(".pageloader").removeClass("showloader");
                //alert(url);
                if (url == "" || url == null || url == undefined) {
                    return false;
                }
                var videoPath = url.replace("https://cdn.grapevine.work/grapevine.work", "");
                videoPath = videoPath.split("/");
                var Filename = videoPath[videoPath.length - 1];
                Filename = Filename.split('.').slice(0, -1).join('.');

                videoPath = videoPath.join("\\");
                var audioPath = "";
                var FeedObjectAccessTypeID = "0";
                var AudioReference = "";
                if ($scope.SingleAudio != undefined && $scope.SingleAudio._FeedObjectFilePath.length > 0) {
                    audioPath = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == 'Audio Clip');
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
                var OutPutVideopath = "/" + FeedID + "/SPIN-" + Filename + ".mp4";
                var VideoHLSPath = "/" + FeedID + "/" + Filename + ".m3u8";
                var VideoMPDPath = "/" + FeedID + "/" + Filename + ".mpd";
                //crm_insert_feed_objects(FeedID, OutPutVideopath, "", ImageFileLength, "2", files_duration[0], "Spin Video",ObjectID);

                var VideoImagePath = "/" + FeedID + "/thumbnail.jpg"
                crm_insert_feed_object(FeedID, OutPutVideopath, ImageFileLength, "2", FeedObjectTypeID, files_duration[0]
                    , "1", "0", VideoImagePath, "", "0", VideoHLSPath, VideoMPDPath, ObjectID, AudioReference);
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
                    ObjectID: ObjectID,
                    FeedObjectAccessTypeID: FeedObjectAccessTypeID,
                    Message: "",
                    FileSize: "0.0",
                    AudioReference: AudioReference
                }
                var BacthFileName = "SPIN.bat";
                //var BatchFileParametres = JSON.stringify(message);
                //var ffmpeg_path = "C:\\inetpub\\wwwroot\\cdn.grapevine.work\\www\\ffmpeg\\ffmpeg-4.3.1-2020-10-01-full_build\\bin\\ffmpeg.exe";
                var ffmpeg_path = $rootScope.CDN_PATH + $rootScope.ffmpegpath;
                var BatchFileParametres = '"' + ffmpeg_path + '"' + ' ' + '"' + VideoStartPoint + '"' + ' ' + '"' + VideoDuration + '"' + ' ' + '"' + $rootScope.CDN_PATH + '\\grapevine.work\\' + FeedID + '"' + ' ' + '"' + Filename + '.mp4"' + ' ' + '"' + AudioStartPoint + '"' + ' ' + '"' + AudioDuration + '"' + ' ' + '"' + audioPath + '"' + ' ' + '"' + ObjectID + '"';

                //SPIN.bat C:\inetpub\wwwroot\cdn.grapevine.work\www\ffmpeg\ffmpeg-4.3.1-2020-10-01-full_build\bin\ffmpeg.exe "00:00:00" "5" C:\inetpub\wwwroot\cdn.grapevine.work\www\grapevine.work\1216306 "SampleVideo_720x480_1mb.mp4" "00:00:00" "5" "" "48010" at 11-12-2020 01:17:35;
                crm_insert_feed_video_process_jobs(FeedID, ObjectID, BacthFileName, BatchFileParametres);
                $.ajax({
                    type: "GET",
                    url: "https://cdn.grapevine.work/BatchFileApplication/Home/ExecuteBatchFile",
                    data: { FeedID: FeedID, ObjectID: ObjectID },
                    async: false,
                    success: function (response) {
                        var result = response;
                    }
                });
                M.toast({ html: "Your video is under review and will be published in next 5-10  minutes.!!" }, 1000);
                setTimeout(function () {
                    $("#toast-container").remove();
                }, 1000)
                window.location.href = "intent://CheckInFlag=0&FeedID=" + FeedID + "#Intent;scheme=http;";
                $("#previewscreen").modal("close");
                $("#grapevine_camera").modal("close");
                $("#shortvedioopost").modal("close");

            },
            error: function (data) {
                alert("Something Went Wrong...");
                $(".FileProgress[progresstype='Loading']").addClass("d-none");
                $(".FileProgress[progresstype='Complete']").addClass("d-none");
                $(".FileProgress[progresstype='Error']").removeClass("d-none");
            }
        });
    })
    $(document).on("click", "#CancelSpinVideo", function () {
        //$("#grapevine_camera").modal("open");
        $("#select_workteam_group").modal("close");

    });


    function GetAllHashTags(HashtagID, SearchString, HashTagforFeedChannelID, PageID, PageSize, OnlyFeaturedHashTags, ExcludeZeroCount, type) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $http.get("/workplace/crm_get_feed_HashTags?LoginFeedChannelID=" + LoginFeedChannelID + "&HashtagID=" + HashtagID + "&ExcludeZeroCount=" + ExcludeZeroCount + "&OnlyFeaturedHashTags=" + OnlyFeaturedHashTags + "&SearchString=" + SearchString + "&HashTagforFeedChannelID=" + HashTagforFeedChannelID + "&PageID=" + PageID + "&PageSize=" + PageSize).then(function mySuccess(response) {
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
                if (PageID == "1") {
                    $scope.All_Featured_HashTagsPage = response.data;
                }
                else {
                    $scope.All_Featured_HashTagsPage = $scope.All_Featured_HashTagsPage.concat(response.data);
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

            }, 1000);

        });
    }

    $(document).on("click", ".StoryWithMusic", function () {
        //$("#SendImages").attr("UploadTo", "StoryWithMusic");
        $("#SendImages").attr("UploadTo", "OfferAudio");
        var Image = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Photo");
        Image = $scope.SingleAudio._FeedObjectFilePath[Image].FeedObjectFilePath;
        //Image ="../workplace_resfile/images/icons/musicdiskicon.png";
        var Artist = $scope.SingleAudio._FeedObjectFilePath.findIndex(x => x.FeedObjectType == "Artist");
        if (Artist > -1) {
            Artist = $scope.SingleAudio._FeedObjectFilePath[Artist].FeedText;
        }
        else {
            Artist = "";
        }
        var FeedText = $scope.SingleAudio._FeedObjectFilePath[0].FeedText;
        if (FeedText == "") {
            FeedText = $scope.SingleAudio._FeedObjectFilePath[0].FileName;
        }
        var path = "../workplace_resfile/images/music.png";
        //path=Image;
        draimgbig(path);


        $(".showon_galleryimgscreen").html("");
        $(".showon_galleryimgscreen").append("<img src='" + path + "' org_src='" + path + "' class='galleryimgscreen waves-effect'>");

        $(".showon_galleryimgscreen > img:first-child").addClass("active");
        $("#gallerysendpick").modal("open");

        storysongscreen(Image, FeedText, Artist);
    });
    $(document).on("click", ".GetAllAudioFeeds", function () {
        GetAllSpinVideosJson("0", "13", "", "0", "1", "");
    });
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
                $(".AddmusicMediaShowHide").addClass("hide");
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

    function GetAllSpinVideosJson(FeedChannelID, ObjectTypeID, ContactID, SearchID, PageNo, SearchString, GetType) {
        var LoginFeedChannelID = $("#user_FeedChannelID").val();
        $("#shortprofilevideo").attr("FeedChannelID", FeedChannelID);
        $("#shortprofilevideo").attr("ContactID", ContactID);

        $http.get("/workplace/GetAllFeedsDetailsForJson?SearchID=" + SearchID + "&WebsiteID=9&LoginContactID=" + $("#customer_applicant").val() + "&EntityTypeID=" + $("#EntityTypeID").val() + "&EntityID=" + $("#EntityID").val() + "&FeedChannelID=" + FeedChannelID + "&ContactID=" + ContactID + "&ActivityID=0&FeedBy=&PageNo=" + PageNo + "&FeedID=0&SearchString=" + SearchString + "&ParticipantTypeID=0&ObjectTypeID=" + ObjectTypeID + "&Isposted=1&ExcludeContactID=&DateUpto=0&LoginFeedChannelID=" + LoginFeedChannelID).then(function mySuccess(response) {
            refreshsuggested = 0;
            $("#shortvideos_single").attr("FeedChannelID", FeedChannelID);
            $("#shortvideos_single").attr("ObjectTypeID", ObjectTypeID);
            $("#shortvideos_single").attr("ContactID", ContactID);

            if (PageNo == "1" && SearchString == "") {
                $scope.AllSpinAudio = response.data;
                $(".AddmusicUploadsShowHide").addClass("hide");
            }
            else if (PageNo == "1" && SearchString != "") {
                $scope.AllSpinSearchedAudio = response.data;
            }
            else {
                $scope.AllSpinAudio._AllFeeds = $scope.AllSpinAudio._AllFeeds.concat(response.data._AllFeeds);
                $scope.AllSpinAudio.PageNo = PageNo;
            }
        });
    }
    $(document).on("click", ".UploadTrimmedVideo", function () {
        $("#grapevine_camera").modal("close");
        $("#shortvedioopost").modal("open");

        var SelectFrom = $("#previewscreen").attr("SelectFrom");
        var fileUpload = $("#UploadSpinVideo").get(0);
        if (SelectFrom == "FileUploader") {
            var files = fileUpload.files;
            for (var i = 0; i < files.length; i++) {
                var fileURL = URL.createObjectURL(files[i]);
                $("#sample_spin_video").attr("src", fileURL);

            }
        }
        else {
            var fileURL = URL.createObjectURL(VideoRecordingBlobFile);
            $("#sample_spin_video").attr("src", fileURL);
        }
        return false;
    });

});